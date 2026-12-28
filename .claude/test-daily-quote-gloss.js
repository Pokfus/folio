#!/usr/bin/env node
/* The home page's daily quote links its author and its source text to the glossary — EVERY quote, not only
   the ones with an original to flip to (Dec 2026, on request: "ensure that the authors and source texts of all
   daily quotes have gloss links"). `wireDailyQuote` used to return for a quote with no `o` block BEFORE the
   caption was linked, so 23 of 52 quotes (Bacon, Newton, Tolkien…) linked nothing.

   Walks the whole running order (a fake clock advances the quote 20 seconds at a time) and asserts, per quote:
     A  the author line carries a glossary link (unless listed in NO_AUTHOR_TERM, with the reason)
     B  the source line carries a link (unless listed in NO_SOURCE_TERM, with the reason)
     C  no caption links a known wrong term (a word of a title matching a different term)
     D  every link's key is a real glossary key
   Re-run after touching `wireDailyQuote`, `dailyQuoteHTML`, `dqCaptionGloss`, a quote's `g`, or a quote's caption.

     NODE_PATH="$SCRATCH/pw/node_modules" node .claude/test-daily-quote-gloss.js */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const LAUNCH = process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {};
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".bin": "application/octet-stream" };
const PORT = 5679;
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); if (p === "/") p = "/index.html";
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => { if (err) { res.writeHead(404); res.end("not found"); return; } res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Content-Length": data.length }); res.end(data); });
});
let pass = 0, fail = 0;
const check = (name, ok, extra) => { if (ok) { pass++; console.log("  \x1b[32mok\x1b[0m    " + name + (extra ? "  \x1b[2m" + extra + "\x1b[0m" : "")); } else { fail++; console.log("  \x1b[31mFAIL\x1b[0m  " + name + (extra ? "  — " + extra : "")); } };

/* the honest gaps: no English Wikipedia article and no sourceable term (Dec 2026) */
const NO_AUTHOR_TERM = {
  "Paarthurnax": "the Skyrim dragon has no article (the title is a fossil reptile's) and only fan-wiki sources",
};
const NO_SOURCE_TERM = {
  "Ibn al-Haytham": "Doubts Concerning Ptolemy has no article",
  "Sima Qian": "Letter to Ren An has no article",
  "Swami Vivekananda": "a letter in the Complete Works",
  "Helen Keller": "the essay Optimism has no article",
  "Al-Kindi": "On First Philosophy has no article",
  "Al-Ghazali": "Ayyuha'l-Walad has no article",
};
// These individual citations have no dedicated work to link. Other works by the same author still have to link.
const UNLINKED_CITATIONS = new Set([
  "Letter to Carl Seelig, 11 March 1952",
  "West India Emancipation, Canandaigua (1857)",
  "Anonymous variant in The Dodge Idea, reprinted in 1914",
]);
const WRONG = ["Helen_of_Troy", "Nu_(mythology)", "Starets", "Scroll", "Republic", "Philosophy", "Ptolemy_I_Soter", "Treaty_of_Canandaigua", "India", "Krishna"];

const SHIPPED = (() => { const a = fs.readFileSync(path.join(ROOT, "app.js"), "utf8"); const i = a.indexOf("const SHIPPED_QUOTES = ["), j = a.indexOf("\n  ];", i); return new Function("return " + a.slice(a.indexOf("[", i), j + 4))(); })();

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch(LAUNCH);
  const page = await browser.newPage({ viewport: { width: 1000, height: 900 } });
  await page.clock.install();
  await page.addInitScript(() => localStorage.setItem("folio_v1", JSON.stringify({ active: ["egypt"] })));  // returning dashboard
  await page.goto("http://localhost:" + PORT + "/index.html#home");
  await page.clock.runFor(3000);
  await page.waitForSelector(".daily-quote figcaption");
  const quote = page.locator(".daily-quote blockquote .dq-live");
  check("the quote countdown lasts 20 seconds", await page.locator(".daily-quote figcaption").evaluate(
    (caption) => getComputedStyle(caption, "::before").animationDuration === "20s"));
  const heights = new Set();
  const seen = new Map();
  for (let i = 0; i < SHIPPED.length + 10 && seen.size < SHIPPED.length; i++) {
    const r = await page.evaluate(() => {
      const c = document.querySelector(".daily-quote figcaption"); if (!c) return null;
      const author = c.querySelector(":scope > .dq-live"), src = c.querySelector(".dq-src");
      const keys = (el) => el ? [...el.querySelectorAll(".ttip[data-k]")].map((e) => e.dataset.k) : [];
      return { q: document.querySelector(".daily-quote blockquote .dq-live").textContent, a: author ? author.textContent : "",
        translate: !!c.querySelector(":scope > button.dq-translate"),
        s: src ? (src.querySelector(".dq-live") || src).textContent : "", ak: keys(author), sk: keys(src),
        bad: [...c.querySelectorAll(".ttip[data-k]")].map((e) => e.dataset.k).filter((k) => !(k in (window.GLOSSARY || {}))) };
    });
    heights.add(await page.locator(".daily-quote").evaluate((el) => el.offsetHeight));
    if (r) seen.set(r.q, r);
    // Sample once per quote. An extra second per step eventually skips a quote as the pool grows.
    await page.clock.runFor(20000);
  }
  check("the running order showed every shipped quote", seen.size === SHIPPED.length, seen.size + " of " + SHIPPED.length);
  check("only quotes with a documented original offer translation", SHIPPED.every((q) => seen.get(q.t)?.translate === !!q.o));
  check("every quote occupies the same height", heights.size === 1);
  const order = [...seen.keys()];
  const i = order.indexOf(await quote.textContent());
  await page.locator(".daily-quote blockquote").dblclick();
  await page.clock.runFor(750);
  check("a double tap advances exactly one quote", await quote.textContent() === order[(i + 1) % order.length]);
  const fig = page.locator(".daily-quote");
  const translate = fig.locator("button.dq-translate");
  for (let step = 0; step < order.length && !await translate.count(); step++) {
    await fig.press("ArrowRight");
    await page.clock.runFor(500);
  }
  const english = await quote.textContent();
  const original = SHIPPED.find((q) => q.t === english).o;
  check("the small grey translate symbol keeps its larger tap target", await translate.evaluate((button) => {
    const icon = button.querySelector("svg");
    const [r, g, b] = getComputedStyle(icon).color.match(/\d+/g).map(Number);
    return icon.clientWidth <= 12 && icon.clientHeight <= 12 && Math.min(r, g, b) >= 150 &&
      Math.max(r, g, b) - Math.min(r, g, b) <= 16 && button.clientWidth >= 28 && button.clientHeight >= 28;
  }));
  await fig.locator("blockquote").click();
  await page.clock.runFor(750);
  check("a single tap on the quote leaves it alone", await quote.isVisible() && await quote.textContent() === english);
  await translate.click();
  await page.clock.runFor(500);
  check("the translate button shows the original quote and author", !await quote.isVisible() &&
    await fig.locator("blockquote .dq-orig:visible").textContent() === original.t &&
    await fig.locator("figcaption > .dq-orig:visible").textContent() === original.a &&
    await translate.getAttribute("aria-label") === "Show the translation");
  await translate.press("Enter");
  await page.clock.runFor(500);
  check("the keyboard switches back to the same translation", await quote.isVisible() && await quote.textContent() === english &&
    await translate.getAttribute("aria-label") === "Show the original");
  const noA = [], noS = [], wrong = [], unknown = [];
  for (const r of seen.values()) {
    if (!r.ak.length && !NO_AUTHOR_TERM[r.a]) noA.push(r.a);
    if (r.s && !r.sk.length && !NO_SOURCE_TERM[r.a] && !UNLINKED_CITATIONS.has(r.s)) noS.push(r.a + " | " + r.s);
    r.ak.concat(r.sk).filter((k) => WRONG.includes(k)).forEach((k) => wrong.push(r.a + " → " + k));
    r.bad.forEach((k) => unknown.push(r.a + " → " + k));
  }
  check("A  every author is a glossary link", !noA.length, noA.join(", "));
  check("B  every source text is a glossary link", !noS.length, noS.join("; "));
  check("C  no caption links a wrong term", !wrong.length, wrong.join("; "));
  check("D  every link opens a real term", !unknown.length, unknown.join("; "));
  await browser.close(); server.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
