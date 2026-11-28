#!/usr/bin/env node
/* verify-import.js — imports a built Power Instruments part into a real (headless) Folio page through the
 * Studio's own file picker, studies the deck card by card and checks that EVERY card renders its question,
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
const plain = (h) => String(h).replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
let fail = 0; const bad = (m) => { fail++; console.log("FAIL  " + m); };
(async () => {
  await new Promise((r) => server.listen(5661, r));
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(String(e).slice(0, 200)));
  await page.route(/supabase\.co/, (r) => r.abort());
  await page.goto("http://127.0.0.1:5661/#studio", { waitUntil: "load" });
  await page.waitForTimeout(900);
  const [fc] = await Promise.all([page.waitForEvent("filechooser"), page.click("#stImport")]);
  await fc.setFiles(file);
  await page.waitForTimeout(2500);
  const listed = await page.evaluate(() => [...document.querySelectorAll(".collection-row")].map((e) => e.textContent.replace(/\s+/g, " ").trim()));
  console.log("deck list:", listed.filter((t) => /Power Instruments/.test(t)));
  if (!listed.some((t) => t.indexOf(deck.meta.title) >= 0 && t.indexOf(deck.cards.length + " card") >= 0)) bad("deck not listed with " + deck.cards.length + " cards");
  await page.click("text=" + deck.meta.title.split(" · ")[0]).catch(() => {});
  await page.waitForTimeout(1800);
  const want = new Map(deck.cards.map((c) => [plain(c.question), c]));
  const seen = new Set();
  for (let i = 0; i < deck.cards.length + 5; i++) {
    const q = await page.evaluate(() => { const e = document.querySelector(".q-text, .card-question, .question"); return e ? e.innerText : ""; });
    let qtext = plain(q);
    if (!want.has(qtext)) {
      // fall back to the page text: find which wanted question appears
      const body = plain(await page.evaluate(() => document.body.innerText));
      qtext = [...want.keys()].find((k) => body.indexOf(k) >= 0) || qtext;
    }
    const c = want.get(qtext);
    if (!c) { if (i < deck.cards.length) bad("card " + (i + 1) + ": question on screen is not in the deck: " + qtext.slice(0, 70)); break; }
    seen.add(qtext);
    await page.click("text=Reveal answer", { timeout: 4000 }).catch(() => bad("no Reveal answer for " + qtext.slice(0, 50)));
    await page.waitForTimeout(120);
    // the Background (abstract) is collapsible: open it if it is closed
    const body = plain(await page.evaluate(() => document.body.innerText));
    if (body.indexOf(plain(c.answer).slice(0, 40)) < 0) bad("answer missing: " + qtext.slice(0, 50));
    if (body.indexOf(plain(c.abstract).slice(0, 40)) < 0) bad("background missing: " + qtext.slice(0, 50));
    if (!c.sources.every((s) => body.indexOf(plain(s).slice(0, 30)) >= 0)) bad("sources missing: " + qtext.slice(0, 50));
    if (shots && (i === 0 || i === 7 || i === Math.floor(deck.cards.length / 2))) await page.screenshot({ path: path.join(shots, "card-" + (i + 1) + ".png"), fullPage: true });
    await page.click("text=Good", { timeout: 4000 }).catch(() => bad("no Good button for " + qtext.slice(0, 50)));
    await page.waitForTimeout(120);
  }
  console.log("rendered " + seen.size + " of " + deck.cards.length + " cards");
  if (seen.size !== deck.cards.length) bad("not every card was reached (" + seen.size + "/" + deck.cards.length + ")");
  if (errs.length) bad("page errors: " + [...new Set(errs)].join(" | "));
  await b.close(); server.close();
  console.log(fail ? fail + " failure(s)" : "ALL OK");
  process.exit(fail ? 1 : 0);
})();
