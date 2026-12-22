// THE LIBRARY'S READ-ALOUD PLAYER (Dec 2026, listen/listen.js; docs/library-feature.md "The read-aloud player").
//
//   NODE_PATH=<scratch>/node_modules node .claude/test-listen.js [--shots]
//
// Headless Chromium has no speech voice, so a FAKE speechSynthesis is installed before the page boots: two English
// voices and one Chinese, a speak() that records each utterance's text, lang, rate and voice and then fires onstart,
// one boundary event and onend after `window.__ttsMs` ms. What is asserted is therefore the PLAYER (what it hands the
// engine, when, and what the page does around it) — never how a real voice sounds. Nothing here prints book text:
// every comparison of words is made inside the page and only its verdict comes back.
//
// --shots also writes docs/mockups/library-audiobook/shots/built-desktop.png and built-phone.png.
//
// Re-run after touching listen/listen.js, wireBookCtxMenu, the book's Listen button (PAGES.book's `listenCtx`,
// markPos's guard, the attachKeys hook, paint's `listenPaint`) or any `ls-` rule in styles.css.
const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const SHOTS = process.argv.includes("--shots");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };
const SUPA = /^https:\/\/[a-z0-9]+\.supabase\.co/;
let lateSegment = false;   // §1b holds segment.js back, so listen.js runs first
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/index.html";
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("not found"); return; }
    if (p === "/listen/segment.js" && lateSegment) { setTimeout(() => { res.writeHead(200, { "Content-Type": TYPES[".js"] }); res.end(data); }, 1000); return; }   // §1b
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
});
let pass = 0, fail = 0;
function check(name, ok, extra) {
  if (ok) { pass++; console.log("ok    " + name); }
  else { fail++; console.log("FAIL  " + name + (extra ? "  " + extra : "")); }
}
const wait = (page, ms) => page.waitForTimeout(ms);

function fakeSpeech() {
  try {
    ["folio_library_tour_v1", "folio_book_tour_v1", "folio_marker_tour_v1"].forEach((k) => localStorage.setItem(k, "1"));
  } catch (e) {}
  const voices = [
    { name: "Fake Daniel", lang: "en-GB", voiceURI: "fake-daniel", localService: true, default: true },
    { name: "Fake Aria Natural", lang: "en-US", voiceURI: "fake-aria", localService: false, default: false },
    { name: "Fake Xiaoxiao", lang: "zh-CN", voiceURI: "fake-zh", localService: true, default: false },
  ];
  const log = [];
  window.__ttsLog = log;
  window.__ttsMs = 300;
  let q = [], cur = null, timer = 0;
  const fake = {
    speaking: false, pending: false, paused: false,
    getVoices() { return voices; },
    speak(u) { q.push(u); if (!cur) run(); },
    cancel() {
      q = []; clearTimeout(timer);
      const c = cur; cur = null; fake.speaking = false;
      if (c && c.onerror) c.onerror({ error: "interrupted" });
    },
    pause() {}, resume() {},
    addEventListener() {}, removeEventListener() {},
  };
  function run() {
    cur = q.shift();
    if (!cur) { fake.speaking = false; return; }
    fake.speaking = true;
    const u = cur;
    log.push({ text: u.text, lang: u.lang, rate: u.rate, voice: u.voice && u.voice.voiceURI, t: Date.now() });
    setTimeout(() => {
      if (cur !== u) return;
      if (u.onstart) u.onstart({});
      if (u.onboundary) u.onboundary({ name: "word", charIndex: 0, charLength: 3 });
    }, 5);
    timer = setTimeout(() => {
      if (cur !== u) return;
      cur = null; fake.speaking = false;
      if (u.onend) u.onend({});
      run();
    }, window.__ttsMs);
  }
  Object.defineProperty(window, "speechSynthesis", { value: fake, configurable: true });
  window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = ""; this.rate = 1; this.voice = null; };
}

async function open(browser, base, viewport, opts) {
  const ctx = await browser.newContext(Object.assign({ viewport: viewport }, opts || {}));
  await ctx.route((url) => SUPA.test(url.toString()), (r) => {
    const u = r.request().url(), cors = { "access-control-allow-origin": "*" };
    if (u.includes("/rpc/")) return r.fulfill({ status: 204, body: "", headers: cors });
    return r.fulfill({ status: 200, contentType: "application/json", body: "[]", headers: cors });
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(fakeSpeech);
  await page.goto(base + "#book/three-kingdoms/4", { waitUntil: "load" });
  await page.waitForSelector(".bk-prose", { timeout: 30000 });
  // opening a first book earns a badge, whose pop-up would sit over the controls
  await page.addStyleTag({ content: ".ach-pop{display:none !important}" });
  await wait(page, 1200);
  return { ctx, page, errors };
}
const st = (page) => page.evaluate(() => window.FolioListen ? FolioListen._state() : null);
const logLen = (page) => page.evaluate(() => window.__ttsLog.length);
const deskBtn = (page, act) => page.click('.ls-desk [data-act="' + act + '"]');

(async () => {
  await new Promise((r) => server.listen(0, r));
  const browser = await chromium.launch({ args: ["--host-resolver-rules=MAP folio.test 127.0.0.1"] });
  const base = "http://folio.test:" + server.address().port + "/";

  /* ================= 1b. the bundle's files in the other order (2026-12-22: listen.js kept window.FolioSegment from load time, and the button did nothing) ================= */
  {
    lateSegment = true;
    const { ctx, page, errors } = await open(browser, base, { width: 1440, height: 900 }, {});
    await page.click("#bkListen");
    await page.waitForSelector(".ls-dock", { timeout: 10000 }).catch(() => {});
    await wait(page, 400);
    const late = await page.evaluate(() => ({ dock: !!document.querySelector(".ls-dock"), n: __ttsLog.length }));
    check("the player opens and speaks when segment.js lands after listen.js", late.dock && late.n >= 1 && !errors.length, JSON.stringify({ late, errors }));
    lateSegment = false;
    await ctx.close();
  }

  /* ================= 1. desktop ================= */
  console.log("1. The dock, on a desktop");
  {
    const { ctx, page, errors } = await open(browser, base, { width: 1440, height: 900 }, { deviceScaleFactor: SHOTS ? 2 : 1 });
    check("the chapter bar has a Listen button", await page.$("#bkListen") !== null);
    await page.click("#bkListen");
    await page.waitForSelector(".ls-dock", { timeout: 10000 }).catch(() => console.log("   errors: " + errors.join(" | ")));
    await wait(page, 400);
    let s = await st(page);
    const first = await page.evaluate(() => ({ n: __ttsLog.length, head: /\bChapter 4\b/.test((__ttsLog[0] || {}).text || ""),
      hl: !!(CSS.highlights && CSS.highlights.has("ls-now")), btn: document.querySelector("#bkListen").getAttribute("aria-pressed") }));
    check("pressing it opens the dock and speaks the chapter heading first", first.n >= 1 && first.head && s.cur <= 1, JSON.stringify(first));
    check("...the sentence is lit with a CSS highlight", first.hl);
    check("...and the button says it is on", first.btn === "true");
    check("every control in the dock is a labelled button", await page.evaluate(() =>
      [...document.querySelectorAll(".ls-desk button")].every((b) => (b.getAttribute("aria-label") || b.textContent.trim()).length > 0)));
    check("the dock is a region named Read aloud", await page.evaluate(() => {
      const d = document.querySelector(".ls-dock"); return d.getAttribute("role") === "region" && d.getAttribute("aria-label") === "Read aloud"; }));
    await wait(page, 1200);
    s = await st(page);
    check("utterances advance sentence by sentence", s.cur >= 2 && (await logLen(page)) >= 3, JSON.stringify(s));
    check("the lexicon respells a name for the English voice (Zhuo said Jwaw)",
      await page.evaluate(async () => {
        // walk forward until a sentence holding the printed name has been spoken
        for (let k = 0; k < 40; k++) {
          if (__ttsLog.some((e) => /\bJwaw\b/.test(e.text))) return true;
          document.querySelector('.ls-desk [data-act="fwd"]').click();
          await new Promise((r) => setTimeout(r, 120));
        }
        return false;
      }));

    // pause = cancel and remember; resume restarts the same sentence
    await page.evaluate(() => { window.__ttsMs = 3000; });
    await page.keyboard.press("]");
    await wait(page, 300);
    const before = await page.evaluate(() => ({ t: __ttsLog[__ttsLog.length - 1].text, n: __ttsLog.length }));
    s = await st(page);
    await deskBtn(page, "toggle");
    await wait(page, 600);
    const paused = await st(page);
    check("pause stops the voice", !paused.playing && (await logLen(page)) === before.n, JSON.stringify(paused));
    await deskBtn(page, "toggle");
    await wait(page, 300);
    const res = await page.evaluate((t) => ({ same: __ttsLog[__ttsLog.length - 1].text === t, n: __ttsLog.length }), before.t);
    const s2 = await st(page);
    check("resume restarts the same sentence from its start", res.same && s2.cur === s.cur && s2.playing && res.n === before.n + 1, JSON.stringify(s2));

    // stepping
    let c0 = (await st(page)).cur;
    await deskBtn(page, "fwd"); await wait(page, 200);
    check("↻ steps one sentence forward", (await st(page)).cur === c0 + 1);
    await deskBtn(page, "back"); await wait(page, 200);
    check("↺ inside the first 2 s goes to the sentence before", (await st(page)).cur === c0);
    await page.keyboard.press("]"); await page.keyboard.press("]"); await wait(page, 200);
    check("] steps forward", (await st(page)).cur === c0 + 2);
    await page.keyboard.press("["); await wait(page, 200);
    check("[ steps back", (await st(page)).cur === c0 + 1);
    const b0 = (await st(page)).block;
    await page.keyboard.press("}"); await wait(page, 200);
    s = await st(page);
    check("} goes to the next paragraph", s.block === b0 + 1, JSON.stringify(s));
    await page.evaluate(() => document.activeElement && document.activeElement.blur());   // Space on a focused button is the button's
    await page.keyboard.press("Space"); await wait(page, 200);
    check("Space pauses", !(await st(page)).playing);
    await page.keyboard.press("Space"); await wait(page, 200);
    check("...and plays", (await st(page)).playing);

    // tap a later sentence
    await wait(page, 900);   // let the follow scroll settle
    const target = await page.evaluate(() => {
      const s = FolioListen._state();
      for (let i = 0; i < s.n; i++) if (i !== s.cur && i !== s.cur + 1) {
        const r = FolioListen._rect(i);
        if (r && r.y > 130 && r.y < innerHeight - 170 && r.w > 30) return { i, x: r.x + 6, y: r.y + r.h / 2 };
      }
      return null;
    });
    if (target) {
      await page.mouse.click(target.x, target.y);
      await wait(page, 250);
      s = await st(page);
      check("a tap on a later sentence moves the voice there", s.cur === target.i && s.playing, JSON.stringify(s) + " want " + target.i);
    } else check("a tap on a later sentence moves the voice there", false, "no sentence on screen to tap");

    // the reading place follows the voice
    const placeOf = () => page.evaluate(() => ((JSON.parse(localStorage.getItem("folio_v1") || "{}").reading || {})["three-kingdoms"] || {}));
    const p1 = await placeOf();
    for (let k = 0; k < 6; k++) await page.keyboard.press("}");
    await wait(page, 700);
    const p2 = await placeOf();
    check("the reading place moves with the voice", p2.ch === 4 && p2.y > (p1.y || 0), JSON.stringify({ a: p1.y, b: p2.y, ch: p2.ch }));

    // speed
    await page.click(".ls-desk .ls-rate");
    check("the speed pill opens the options", await page.isVisible(".ls-pop"));
    await page.click('.ls-pop [data-set="rate"][data-v="1.5"]');
    await page.evaluate(() => { window.__ttsMs = 200; });
    await page.keyboard.press("]");
    await wait(page, 300);
    check("a speed of 1.5× is the utterance's rate", await page.evaluate(() => __ttsLog[__ttsLog.length - 1].rate === 1.5));
    check("...and the pill says so", (await page.textContent(".ls-desk .ls-rate")).trim() === "1.5×");
    check("the Read row is offered for a book with a speakable original", await page.isVisible('.ls-pop [data-set="mode"][data-v="or"]'));

    if (SHOTS) {
      await page.evaluate(() => { window.__ttsMs = 60000; });
      await page.keyboard.press("]");
      await wait(page, 600);
      await page.screenshot({ path: path.join(ROOT, "docs/mockups/library-audiobook/shots/built-desktop.png") });
      await page.evaluate(() => { window.__ttsMs = 200; });
    }

    // the original
    await page.click('.ls-pop [data-set="mode"][data-v="or"]');
    await page.waitForSelector(".bk-bi", { timeout: 15000 });
    await wait(page, 1200);
    const zh = await page.evaluate(() => ({ lang: __ttsLog[__ttsLog.length - 1].lang, voice: __ttsLog[__ttsLog.length - 1].voice, mode: FolioListen._state().mode }));
    check("Read: the original speaks with the Chinese voice", /^zh/.test(zh.lang) && zh.voice === "fake-zh" && zh.mode === "or", JSON.stringify(zh));
    await page.evaluate(() => { window.__ttsMs = 25; });
    await page.click('.ls-pop [data-set="mode"][data-v="alt"]');
    await wait(page, 1500);
    // this chapter is one paired row (the shelf pairs it whole), so its original comes first and then its English
    const alt = await page.evaluate(() => ({ now: __ttsLog[__ttsLog.length - 1].lang.slice(0, 2), mix: FolioListen._state().mix }));
    check("Alternate reads the original and then the English", alt.now === "zh" && alt.mix.or > 0 && alt.mix.en > 0, JSON.stringify(alt));
    await page.click('.ls-pop [data-set="mode"][data-v="en"]');
    await wait(page, 600);
    check("...and back to English", await page.evaluate(() => /^en/.test(__ttsLog[__ttsLog.length - 1].lang)));
    // the original was turned on by the player's choice; leave the stored switch as the reader had it
    await page.evaluate(() => localStorage.setItem("folio_book_orig_v1", "0"));

    // sleep: end of chapter
    await page.click('.ls-pop [data-set="sleep"][data-v="ch"]');
    await page.evaluate(() => { window.__ttsMs = 25; });
    await page.evaluate(() => { const segs = document.querySelectorAll(".ls-desk [data-bar] .ls-seg-b"); segs[segs.length - 1].dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, clientX: segs[segs.length - 1].getBoundingClientRect().left + 1 })); segs[segs.length - 1].parentNode.dispatchEvent(new PointerEvent("pointerup", { bubbles: true })); });
    await wait(page, 300);
    s = await st(page);
    check("a click on the last paragraph's segment jumps to it", s.block >= 0 && s.cur > s.n - 30, JSON.stringify(s));
    await page.waitForFunction(() => !FolioListen._state().playing, null, { timeout: 15000 }).catch(() => {});
    s = await st(page);
    const tab = await page.evaluate(() => (document.querySelector(".bk-tab.on") || {}).dataset.ch);
    check("Sleep: End of ch. stops after the chapter's last sentence", !s.playing && s.cur === s.n - 1 && tab === "4", JSON.stringify(s) + " tab " + tab);

    // the next chapter follows on by itself
    await page.evaluate(() => { window.__ttsMs = 25; });
    await deskBtn(page, "toggle");
    await page.waitForFunction(() => (document.querySelector(".bk-tab.on") || {}).dataset.ch === "5", null, { timeout: 15000 }).catch(() => {});
    await wait(page, 900);
    s = await st(page);
    check("at a chapter's end the voice goes on into the next", s.playing && await page.evaluate(() => (document.querySelector(".bk-tab.on") || {}).dataset.ch === "5" && __ttsLog.some((e) => /\bChapter 5\b/.test(e.text))), JSON.stringify(s));
    await page.evaluate(() => { window.__ttsMs = 300; });

    // Escape-free close and reopen from the selection menu
    await deskBtn(page, "close");
    await wait(page, 200);
    check("✕ closes the dock and stops the voice", !(await page.$(".ls-dock")) && !(await page.evaluate(() => FolioListen.isOpen())));
    const sel = await page.evaluate(() => {
      const ps = [...document.querySelectorAll(".bk-prose p")].filter((p) => { const r = p.getBoundingClientRect(); return r.top > 150 && r.bottom < innerHeight - 50; });
      const p = ps[1] || ps[0];
      const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); const t = w.nextNode();
      const r = document.createRange(); r.setStart(t, 0); r.setEnd(t, Math.min(8, t.length));
      getSelection().removeAllRanges(); getSelection().addRange(r);
      const b = r.getBoundingClientRect();
      return { x: b.left + 3, y: b.top + b.height / 2 };
    });
    // the menu is the page's own contextmenu handler; a synthetic event reaches it as a right click does. Read and
    // pressed in one go: any scroll closes the menu.
    const items = await page.evaluate((p) => {
      const el = document.elementFromPoint(p.x, p.y);
      el.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: p.x, clientY: p.y }));
      const bs = [...document.querySelectorAll(".ctx-menu button, .ctx-menu .ctx-swlabel")].filter((b) => !b.classList.contains("ctx-sw"));
      const labels = bs.map((b) => b.textContent.trim());
      const go = bs.find((b) => b.textContent.trim() === "Read from here");
      if (go) go.click();
      return labels;
    }, sel);
    check("the selection menu offers Read from here first and Read just this", items[0] === "Read from here" && items.includes("Read just this") && !items.includes("Read aloud"), JSON.stringify(items));
    await page.waitForSelector(".ls-dock", { timeout: 5000 });
    await wait(page, 300);
    check("Read from here starts at the sentence holding the selection", await page.evaluate(() => {
      const s = FolioListen._state(), r = FolioListen._rect(s.cur);
      return s.playing && s.cur > 0 && !!r;
    }));

    // leaving the page stops it
    await page.evaluate(() => { location.hash = "#library"; });
    await wait(page, 800);
    const n1 = await logLen(page);
    await wait(page, 900);
    check("leaving the book stops the voice and takes the dock away",
      !(await page.$(".ls-dock")) && (await logLen(page)) === n1 && !(await page.evaluate(() => FolioListen.isOpen())) &&
      !(await page.evaluate(() => document.body.classList.contains("ls-on"))));
    check("no page errors on the desktop", errors.length === 0, errors.join(" | "));
    await ctx.close();
  }

  /* ================= 2. phone ================= */
  console.log("\n2. The strip and the sheet, on a phone");
  {
    const { ctx, page, errors } = await open(browser, base, { width: 390, height: 844 }, { hasTouch: true, isMobile: true, deviceScaleFactor: SHOTS ? 3 : 1 });
    await page.evaluate(() => localStorage.setItem("folio_book_orig_v1", "0"));
    await page.click("#bkListen");
    await page.waitForSelector(".ls-strip", { state: "visible", timeout: 10000 });
    await wait(page, 500);
    check("the phone gets the floating strip, not the desktop dock", await page.isVisible(".ls-strip") && !(await page.isVisible(".ls-desk")));
    const strip = await page.evaluate(() => {
      const s = document.querySelector(".ls-strip").getBoundingClientRect(), t = document.querySelector(".tabbar, #tabbar, .bottom-tabs");
      return { bottom: s.bottom, top: s.top, tab: t ? t.getBoundingClientRect().top : innerHeight };
    });
    check("...standing clear of the tab bar", strip.bottom <= strip.tab + 1, JSON.stringify(strip));
    check("...and speaking", (await logLen(page)) >= 1);
    await page.tap(".ls-snip");
    await wait(page, 400);
    check("a tap on the strip opens the sheet", await page.isVisible(".ls-sheet"));
    check("...with speed, sleep and voice", await page.isVisible('.ls-sheet [data-set="rate"]') && await page.isVisible('.ls-sheet [data-set="sleep"]') && await page.isVisible(".ls-sheet .ls-voice"));
    if (SHOTS) await page.screenshot({ path: path.join(ROOT, "docs/mockups/library-audiobook/shots/built-phone.png") });
    await page.tap(".ls-grab");
    await wait(page, 300);
    check("the grab handle closes the sheet", !(await page.isVisible(".ls-sheet")));
    // a tap on prose waits out the double tap on a book with an original. The fake voice is slowed first, or
    // ordinary playback can reach the target sentence on its own inside the wait and pass for an early jump.
    await page.evaluate(() => { window.__ttsMs = 5000; });
    await wait(page, 400);
    const t = await page.evaluate(() => {
      const s = FolioListen._state();
      for (let i = 0; i < s.n; i++) if (i !== s.cur && i !== s.cur + 1) { const r = FolioListen._rect(i); if (r && r.y > 150 && r.y < innerHeight - 210 && r.w > 30) return { i, x: r.x + 4, y: r.y + r.h / 2 }; }
      return null;
    });
    if (t) {
      await page.mouse.click(t.x, t.y);
      await wait(page, 120);
      const early = (await st(page)).cur;
      await wait(page, 400);
      const late = (await st(page)).cur;
      check("a phone's tap waits out the double tap, then jumps", early !== t.i && late === t.i, JSON.stringify({ early, late, want: t.i }));
    } else check("a phone's tap waits out the double tap, then jumps", false, "no sentence to tap " + JSON.stringify(await page.evaluate(() => { const s = FolioListen._state(); return { s, sy: scrollY, r: [0, 1, 2, 3, 4, 5].map((k) => FolioListen._rect(s.cur + k)) }; })));
    check("no page errors on the phone", errors.length === 0, errors.join(" | "));
    await ctx.close();
  }

  await browser.close();
  server.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
