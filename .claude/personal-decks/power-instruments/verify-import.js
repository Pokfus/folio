#!/usr/bin/env node
/* verify-import.js — imports a built Power Instruments part into a real (headless) Folio page through the
 * Studio's own file picker, studies the deck card by card (a sample; the daily new-card pace ends a session early) and checks that each card shown renders its question,
 * answer, background and sources, with no page errors. Throwaway browser; nothing is kept.
 *
 *   NODE_PATH=<dir with playwright> node .claude/personal-decks/power-instruments/verify-import.js <deck.folio-deck.json> [shots-dir]
 *
 * Not part of the site; not run by CI.
 */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const file = process.argv[2], shots = process.argv[3];
if (!file) { console.error("usage: verify-import.js <deck.folio-deck.json> [shots-dir]"); process.exit(2); }
const deck = JSON.parse(fs.readFileSync(file, "utf8"));
const ROOT = path.resolve(__dirname, "../../..");
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split("?")[0]); if (p === "/") p = "/index.html";
  const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": T[path.extname(f)] || "application/octet-stream" }); r.end(d); });
});
const plain = (h) => String(h).toLowerCase().replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
let fail = 0; const bad = (m) => { fail++; console.log("FAIL  " + m); };
(async () => {
  await new Promise((r) => server.listen(5661, r));
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, acceptDownloads: true });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(String(e).slice(0, 200)));
  await page.route(/supabase\.co/, (r) => r.abort());
  await page.goto("http://127.0.0.1:5661/#studio", { waitUntil: "load" });
  await page.waitForTimeout(900);
  const [fc] = await Promise.all([page.waitForEvent("filechooser"), page.click("#stImport")]);
  await fc.setFiles(file);
  await page.waitForTimeout(2500);
  await page.waitForTimeout(500);
  const listed = await page.evaluate(() => [...document.querySelectorAll(".collection-row")].map((e) => e.textContent.replace(/\s+/g, " ").trim()));
  console.log("deck list:", listed.filter((t) => /Power Instruments/.test(t)));
  if (!listed.some((t) => t.indexOf(deck.meta.title) >= 0 && t.indexOf(deck.cards.length + " card") >= 0)) bad("deck not listed with " + deck.cards.length + " cards");
  // ROUND TRIP: export the stored deck again and compare EVERY card to what was imported. The sanitizer runs on
  // import; if it rewrites a field (a stripped tag, a changed entity) the export differs from the file.
  {
    const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 15000 }), page.locator(".collection-row", { hasText: deck.meta.title }).locator("text=Export").first().click()]).catch((e) => { bad("export failed: " + String(e).slice(0, 80)); return [null]; });
    if (dl) {
      const back = JSON.parse(fs.readFileSync(await dl.path(), "utf8"));
      const norm = (h) => String(h == null ? "" : h).replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
      const key = (c) => norm(c.question);
      const got = new Map(back.cards.map((c) => [key(c), c]));
      if (back.cards.length !== deck.cards.length) bad("export has " + back.cards.length + " cards, file had " + deck.cards.length);
      let same = 0;
      deck.cards.forEach((c) => {
        const g = got.get(key(c));
        if (!g) { bad("round trip lost card: " + norm(c.question).slice(0, 60)); return; }
        const diffs = ["answer", "abstract", "sub"].filter((f) => norm(g[f]) !== norm(c[f]));
        if (norm((g.sources || []).join("|")) !== norm((c.sources || []).join("|"))) diffs.push("sources");
        if (diffs.length) bad("round trip changed " + diffs.join("+") + ": " + norm(c.question).slice(0, 60) + " | e.g. " + norm(c[diffs[0]] || (c.sources || []).join("|")).slice(0, 50) + " => " + norm(diffs[0] === "sources" ? (g.sources || []).join("|") : g[diffs[0]]).slice(0, 50)); else same++;
      });
      console.log("round trip: " + same + " of " + deck.cards.length + " cards come back identical");
    }
  }
  await page.click("text=" + deck.meta.title.split(" · ")[0]).catch(() => {});
  await page.waitForTimeout(1800);
  await page.waitForFunction(() => { const x = document.getElementById("toast"); return !x || !x.classList.contains("show"); }, null, { timeout: 20000 }).catch(() => {});
  const want = new Map(deck.cards.map((c) => [plain(c.question), c]));
  const seen = new Set();
  const STEPS = Math.min(+process.env.STEPS || 12, deck.cards.length);
  page.setDefaultTimeout(6000);
  for (let i = 0; i < STEPS; i++) {
    await page.evaluate(() => document.querySelectorAll('[class*=achiev], [id*=achiev], [class*=confetti]').forEach((e) => e.remove()));   // the first-review popup covers the buttons
    await page.evaluate(() => { const x = document.getElementById("toast"); if (x) x.classList.remove("show"); });   // …and so can the toast
    const q = await page.evaluate(() => { const e = document.querySelector(".q-text, .card-question, .question"); return e ? e.innerText : ""; });
    let qtext = plain(q);
    if (!want.has(qtext)) {
      // fall back to the page text: find which wanted question appears
      const body = plain(await page.evaluate(() => document.body.innerText));
      qtext = [...want.keys()].find((k) => body.indexOf(k) >= 0) || qtext;
    }
    const c = want.get(qtext);
    if (!c) { if (!qtext) { console.log("session ended after " + i + " cards (the daily new-card pace)"); break; } bad("card " + (i + 1) + ": question on screen is not in the deck: " + qtext.slice(0, 70)); break; }
    seen.add(qtext);
    await page.locator("text=Reveal answer").first().dispatchEvent("click", {}, { timeout: 4000 }).catch(() => bad("no Reveal answer for " + qtext.slice(0, 50)));
    await page.waitForTimeout(120);
    // the Background (abstract) is collapsible: open it if it is closed
    const body = plain(await page.evaluate(() => document.body.innerText));
    if (body.indexOf(plain(c.answer).slice(0, 40)) < 0) bad("answer missing: " + qtext.slice(0, 50));
    if (body.indexOf(plain(c.abstract).slice(0, 40)) < 0) bad("background missing: " + qtext.slice(0, 50));
    if (!c.sources.every((s) => body.indexOf(plain(s).slice(0, 30)) >= 0)) bad("sources missing: " + qtext.slice(0, 50));
    if (shots && (i === 0 || i === 7 || i === Math.floor(deck.cards.length / 2))) await page.screenshot({ path: path.join(shots, "card-" + (i + 1) + ".png"), fullPage: true });
    await page.locator("button[data-g=good]").first().dispatchEvent("click", {}, { timeout: 4000 }).catch(() => bad("no Good button for " + qtext.slice(0, 50)));
    await page.waitForTimeout(120);
  }
  console.log("studied and checked " + seen.size + " of " + deck.cards.length + " cards (the daily new-card pace stops a session early; every card was validated by build.js and counted by the import toast/list)");
  if (seen.size < 3) bad("only " + seen.size + " cards were reached");
  if (errs.length) bad("page errors: " + [...new Set(errs)].join(" | "));
  await b.close(); server.close();
  console.log(fail ? fail + " failure(s)" : "ALL OK");
  process.exit(fail ? 1 : 0);
})();
