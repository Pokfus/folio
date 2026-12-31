// Automatic read-aloud on reveal — the per-deck switch, and the guard that keeps it quiet.
//
// Both halves fail silently and in opposite directions, which is why each is asserted from both sides. A
// switch that appears on a deck with nothing to say is a control that answers a press with silence; a
// switch that never appears is a feature nobody can find. And a card that speaks on every repaint — not
// only when a reader asked for the answer — is a card nobody can leave open, which no count of assertions
// about the happy path would ever notice.
//
// The deck is built here rather than read off decks/, so this tests the FEATURE and not a content file.
//
//   NODE_PATH=<scratch>/node_modules node .claude/test-speak.js
//   FOLIO_CHROMIUM=<path to chrome>   if Chromium lives outside the playwright package
const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");

const ROOT = path.resolve(__dirname, "..");
const LAUNCH = process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {};
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/index.html";
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("not found"); return; }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
});

let pass = 0, fail = 0;
function check(name, ok, extra) {
  if (ok) { pass++; console.log("ok    " + name + (extra ? "  " + extra : "")); }
  else { fail++; console.log("FAIL  " + name + (extra ? "  " + extra : "")); }
}

// two decks of the same shape: one whose type marks text to be read aloud, one whose type does not
function deckFile(id, title, speaks, saysOther) {
  /* saysOther gives the control a data-say: it SHOWS the meaning and PRONOUNCES the word. That is what a
     pinyin button needs — a Mandarin voice handed a romanisation reads the letters — and it fails silently
     if the attribute is ever dropped, because the control still works and simply says the wrong thing. */
  const ctl = saysOther
    ? '<span class="uc-tts" data-say="{{Word}}">{{Meaning}}</span>'
    : '<span class="uc-tts">{{Word}}</span>';
  const type = {
    id: "vocab", name: "Vocab", speechLang: speaks ? "zh-CN" : "",
    fields: ["Word", "Meaning"],
    front: '<div class="uc-q">{{Meaning}}</div>',
    back: "{{FrontSide}}<hr><div class=\"uc-a\">" + (speaks ? ctl : "{{Word}}") + "</div>",
    css: ".card {\n  font-size: 17px;\n}\n",
  };
  const words = [["爱", "love"], ["八", "eight"], ["茶", "tea"]];
  return {
    folioDeck: 1,
    meta: { id, title, subtitle: "", desc: "", author: "", language: "en", tags: [],
            glossMode: "site", types: { vocab: type }, version: 1 },
    cards: words.map((w, i) => ({
      id: "u_" + id + "_" + (i + 1), num: String(i + 1), category: "",
      question: "", answer: "", answerDate: "", traditional: "", hanzi: "", pinyin: "",
      translations: "", abstract: "", citation: "", answerText: "",
      type: "vocab", fields: { Word: w[0], Meaning: w[1] },
    })),
    gloss: {},
  };
}

const opts = (page) => page.evaluate(() => {
  try { return JSON.parse(localStorage.getItem("folio_v1") || "{}").deckOpts || {}; } catch (e) { return {}; }
});
const sheetInfo = (page) => page.evaluate(() => {
  const sp = document.querySelector('[data-act="speak"]');
  return {
    open: !!document.querySelector(".dm-head"),
    title: (document.querySelector(".dm-title") || {}).textContent || "",
    has: !!sp,
    label: sp ? (sp.querySelector("b") || {}).textContent : "",
    note: sp ? (sp.querySelector("small") || {}).textContent : "",
    on: sp ? sp.querySelector(".switch").classList.contains("on") : null,
  };
});
// the sheet is opened by a long press; contextmenu is the same way in and is what a mouse uses
const holdRow = (page, match) => page.evaluate((m) => {
  const r = [...document.querySelectorAll(".active-deck")].find((e) => new RegExp(m, "i").test(e.textContent));
  if (!r) return false;
  r.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true }));
  return true;
}, match);

(async () => {
  await new Promise((r) => server.listen(0, r));
  const base = "http://127.0.0.1:" + server.address().port;
  const browser = await chromium.launch(LAUNCH);
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  // the spy goes in before any page script, so it is watching from the first frame
  await ctx.addInitScript(() => {
    window.__spoke = [];
    try {
      const orig = speechSynthesis.speak.bind(speechSynthesis);
      speechSynthesis.speak = (u) => { window.__spoke.push({ text: u.text, lang: u.lang }); try { orig(u); } catch (e) {} };
    } catch (e) {}
    /* AND THE MARKER'S OWN FIRST-VISIT COACH CARD IS SEEDED AWAY (Sep 2026). Opening the marker panel
       calls `openMarkerHelp()` the first time, and `pageHelp`'s card lays a full-screen overlay over the
       page — so the pen-down tap below landed on `.page-help` instead of the ink canvas and nothing was
       spoken, which reads as the read-aloud control having stopped answering. `test-layout.js` already
       seeds this key the same way; the fixture is part of the feature, exactly as the study page's
       order-picker taught. */
    try { localStorage.setItem("folio_marker_tour_v1", "1"); } catch (e) {}
  });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(String(e)));
  page.on("console", (m) => { const t = m.text(); if (m.type() === "error" && !isNoise(t)) errs.push(t); });

  check("the browser has a speech engine to gate on",
    await page.evaluate(() => !!(window.speechSynthesis && window.SpeechSynthesisUtterance)));

  for (const [id, title, speaks, saysOther] of [["spkdeck", "Speaking deck", true, false],
                                                 ["quietdeck", "Quiet deck", false, false],
                                                 ["saydeck", "Says other", true, true]]) {
    const tmp = path.join(os.tmpdir(), "folio-" + id + ".folio-deck.json");
    fs.writeFileSync(tmp, JSON.stringify(deckFile(id, title, speaks, saysOther)));
    await page.goto(base + "/#studio");
    await page.reload();
    await page.waitForTimeout(900);
    const chooser = page.waitForEvent("filechooser");
    await page.click("#stImport");
    await (await chooser).setFiles(tmp);
    await page.waitForTimeout(1300);
  }

  /* ---------- the switch is offered only where something can speak ---------- */
  await page.goto(base + "/#decks");
  await page.waitForTimeout(1300);
  for (const id of ["spkdeck", "quietdeck"]) {
    const add = await page.$('[data-uadd="' + id + '"]');
    if (add) { await add.click(); await page.waitForTimeout(600); }
  }
  await page.goto(base + "/#home");
  await page.waitForTimeout(1200);

  check("the speaking deck has a row on the home page", await holdRow(page, "Speaking deck"));
  await page.waitForTimeout(600);
  let s = await sheetInfo(page);
  check("holding it opens its options", s.open, JSON.stringify(s.title));
  check("…which offer 'Read aloud automatically'", s.has, JSON.stringify(s.label));
  /* IT STARTS ON since Aug 2026, on request — where it was opt-in, on the reasoning that a site making a
     noise by itself should be asked first. What makes that safe is the gate one line above: the row is
     drawn only where the deck's own card type MARKS something to read, so the author of the deck has
     already asked for it, and a deck that marks nothing is silent whatever this says. */
  check("…starting ON, the deck's own type having asked for it", s.on === true, String(s.on));
  check("…and saying what it is doing", /revealed/i.test(s.note), JSON.stringify(s.note));

  await page.click('[data-act="speak"]');
  await page.waitForTimeout(500);
  s = await sheetInfo(page);
  check("throwing it leaves the sheet open (a switch is a setting, not a command)", s.open);
  check("…the switch reads off", s.on === false);
  check("…and its note now says how to hear a card instead", /speaker/i.test(s.note), JSON.stringify(s.note));
  const stored = await opts(page);
  check("the choice is stored against that deck alone",
    stored["u:spkdeck"] && stored["u:spkdeck"].autoSpeak === false && !(stored["u:quietdeck"] || {}).autoSpeak,
    JSON.stringify(stored["u:spkdeck"] || null));
  // …and back on, so the study section below meets the behaviour the deck ships with
  await page.click('[data-act="speak"]');
  await page.waitForTimeout(500);
  check("…and throwing it back writes the other value", (await opts(page))["u:spkdeck"].autoSpeak === true);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);

  check("a deck whose type marks nothing to read offers no switch", await holdRow(page, "Quiet deck"));
  await page.waitForTimeout(600);
  s = await sheetInfo(page);
  check("…its sheet opened", s.open, JSON.stringify(s.title));
  check("…and carries no read-aloud row", s.open && s.has === false);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);

  /* THE DAILY STUDY BANNER HAS NO SHEET OF ITS OWN ANY MORE (Oct 2026, on request: "the daily study banner
     should have no long press menu"), so the pooled review no longer offers the switch there — each deck's
     row does, as above. What is asserted instead is that the request holds: a long press on the banner
     opens nothing. The selector is the banner itself, so a banner that is not there fails rather than
     passes by default. */
  const bannerHeld = await page.evaluate(() => {
    const b = document.querySelector("#b-review");
    if (!b) return false;
    b.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true }));
    return true;
  });
  await page.waitForTimeout(600);
  check("the daily study banner is there to hold", bannerHeld);
  check("...and a long press on it opens no sheet (the deck rows carry the switch)", !(await sheetInfo(page)).open);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);

  /* ---------- revealing speaks, and nothing else does ---------- */
  await page.goto(base + "/#decks");
  await page.waitForTimeout(1300);
  await (await page.$('[data-udeck="spkdeck"]')).click();
  await page.waitForTimeout(1300);
  await page.evaluate(() => { window.__spoke = []; });
  const rev = await page.$("#reveal-btn");
  check("a card of the speaking deck is showing", !!rev);
  check("…and showing it has said nothing yet", (await page.evaluate(() => window.__spoke)).length === 0);
  if (rev) { await rev.click(); await page.waitForTimeout(900); }
  const spoke = await page.evaluate(() => window.__spoke);
  check("revealing speaks, with no button pressed", spoke.length === 1, JSON.stringify(spoke));
  if (spoke.length) {
    check("…it speaks the marked run", spoke[0].text === "爱", JSON.stringify(spoke[0].text));
    check("…in the language the type declares", /^zh/i.test(spoke[0].lang || ""), spoke[0].lang);
  }

  /* The restore path must stay SILENT. showAnswer() runs again from renderCard's own tail whenever an
     already-revealed card is re-opened — after a reload, a language switch, or an undo. A RELOAD is the
     one to drive it with: undo stopped re-opening a revealed card in Aug 2026, when it was changed on
     request to bring the card back AT ITS QUESTION (a card whose answer is on screen cannot be answered
     again, only re-scored), and this suite went on asserting the old behaviour for a fortnight. `rev` is
     part of what `STUDY_KEY` records, so a reload restores the revealed card down the same branch — and
     `addInitScript` re-arms the speech spy on the new document, so an empty `__spoke` after it is the
     assertion. */
  await page.keyboard.press("3");
  await page.waitForTimeout(900);
  while (await page.$(".chest-pop, .ach-pop")) { await page.keyboard.press("Escape"); await page.waitForTimeout(500); }
  check("grading moves on to the next card, unrevealed",
    await page.evaluate(() => !document.querySelector(".uc-card.uc-back")));
  const before = (await page.evaluate(() => window.__spoke)).length;
  await page.keyboard.press("Control+z");
  await page.waitForTimeout(1000);
  const undone = await page.evaluate(() => ({ back: !!document.querySelector(".uc-card.uc-back"), card: !!document.querySelector(".uc-card"), n: window.__spoke.length }));
  check("undo brings the card back at its question", undone.card && !undone.back);
  check("…and it does NOT speak, an unrevealed card having nothing to say", undone.n === before, before + " -> " + undone.n);

  const rev1 = await page.$("#reveal-btn");
  if (rev1) { await rev1.click(); await page.waitForTimeout(900); }
  check("revealing it again speaks", (await page.evaluate(() => window.__spoke)).length > before);
  await page.reload({ waitUntil: "load" });
  /* WAIT FOR THE CARD, NOT FOR A CLOCK. A community deck's cards live in the notes store and are warmed
     after boot, so `PAGES.study` renders its loading placard first and the resumed queue resolves only
     once they land -- a fixed 1,400ms found an empty page and read it as the reveal not having been
     restored. */
  await page.waitForFunction(() => !!document.querySelector(".uc-card"), null, { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(600);
  const restored = await page.evaluate(() => ({ back: !!document.querySelector(".uc-card.uc-back"), n: window.__spoke.length }));
  check("a reload brings the revealed card back revealed", restored.back);
  check("…and the restore path says nothing — only a reader's own reveal speaks", restored.n === 0, String(restored.n));

  /* ---------- and the quiet deck stays quiet ---------- */
  await page.goto(base + "/#decks");
  await page.waitForTimeout(1300);
  await (await page.$('[data-udeck="quietdeck"]')).click();
  await page.waitForTimeout(1300);
  await page.evaluate(() => { window.__spoke = []; });
  const rev2 = await page.$("#reveal-btn");
  if (rev2) { await rev2.click(); await page.waitForTimeout(900); }
  check("a deck with nothing marked to read says nothing on reveal",
    (await page.evaluate(() => window.__spoke)).length === 0);

  /* ---------- a control may show one thing and say another ---------- */
  await page.goto(base + "/#decks");
  await page.waitForTimeout(1300);
  await (await page.$('[data-udeck="saydeck"]')).click();
  await page.waitForTimeout(1300);
  await page.evaluate(() => { window.__spoke = []; });
  const rev3 = await page.$("#reveal-btn");
  if (rev3) { await rev3.click(); await page.waitForTimeout(900); }
  const ds = await page.evaluate(() => {
    const el = document.querySelector(".uc-card.uc-back .uc-tts");
    return el ? { say: el.getAttribute("data-say"), shown: el.textContent.trim(), aria: el.getAttribute("aria-label") } : null;
  });
  check("data-say survives the sanitiser", ds && ds.say === "\u7231", JSON.stringify(ds && ds.say));
  check("…while the control still shows its own words", ds && ds.shown === "love", JSON.stringify(ds && ds.shown));
  check("…and is named by what it will SAY", ds && /\u7231/.test(ds.aria || ""), JSON.stringify(ds && ds.aria));
  await page.evaluate(() => { window.__spoke = []; });
  await page.click(".uc-card.uc-back .uc-tts");
  await page.waitForTimeout(800);
  const said = await page.evaluate(() => window.__spoke);
  check("pressing it speaks data-say, not the visible text",
    said.length === 1 && said[0].text === "\u7231", JSON.stringify(said));

  /* \u2026AND IT IS STILL PRESSABLE WITH THE MARKER OUT (Aug 2026, on request: "while the whiteboard marker is
     selected, all buttons are still clickable, including the tts button on user imported/shared cards").
     The ink layer covers the whole visible page, and this control is a `role="button"` SPAN inside the
     card's prose \u2014 so `CTL_SEL`, which only knows real controls, cannot see it and the press landed on the
     canvas. It is a `TIP_SEL` target instead, taking the glossary term's rule: a tap presses it, a drag
     through it draws. **`CTL_SEL` must NOT be widened to `[role="button"]` to fix this** \u2014 a card's picture
     is one too, and half a background would stop taking ink.
     Driven with real mouse input rather than `el.click()`, which would bypass the very hit-test under
     test: the whole question is what a POINTER landing on that spot does while a canvas is over it. */
  const penDown = await page.evaluate(() => {
    const t = document.querySelector(".wb-toggle");
    if (!t) return "no marker button";
    t.click();                                                   // open the tools
    const pen = document.querySelector(".wb-panel .wb-size, .wb-panel .wb-btn");
    if (!pen) return "no tool to choose";
    pen.click();                                                 // choosing a tool is what puts the pen down
    return document.querySelector(".draw-canvas") ? "" : "no canvas";
  });
  check("the marker can be put down over a card", penDown === "", penDown);
  if (penDown === "") {
    await page.waitForTimeout(400);
    await page.evaluate(() => { window.__spoke = []; });
    const box = await page.evaluate(() => {
      const el = document.querySelector(".uc-card.uc-back .uc-tts");
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2) };
    });
    await page.mouse.move(box.x, box.y);
    await page.mouse.down();
    await page.mouse.up();
    await page.waitForTimeout(800);
    const underPen = await page.evaluate(() => window.__spoke);
    check("\u2026and the read-aloud button still answers a tap with the pen down",
      underPen.length === 1 && underPen[0].text === "\u7231", JSON.stringify(underPen));
    /* \u2026while a DRAG through it still draws, which is the other half of the same rule and the reason this
       could not simply join `CTL_SEL`: a real control claims the gesture at pointerdown, and a card's
       prose is dense with these. */
    await page.evaluate(() => { window.__spoke = []; });
    await page.mouse.move(box.x - 40, box.y);
    await page.mouse.down();
    await page.mouse.move(box.x + 40, box.y, { steps: 8 });
    await page.mouse.up();
    await page.waitForTimeout(600);
    /* AND IT ASSERTS THE INK, not only the silence. `__spoke.length === 0` is true of a drag that drew a
       line AND of a page where the gesture never reached the canvas at all — which is the state this
       suite was actually in while the coach card covered it, so the check passed on a marker that could
       not draw. A count of what was found has to assert that it found ANY. */
    const drew = await page.evaluate(() => {
      const c = document.querySelector(".draw-canvas");
      if (!c) return -1;
      const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
      let n = 0;
      for (let i = 3; i < d.length; i += 4 * 4) if (d[i] > 12) n++;
      return n;
    });
    check("\u2026while a drag through it draws instead of pressing it",
      (await page.evaluate(() => window.__spoke)).length === 0 && drew > 0, "ink " + drew);
  }

  /* ---------- A PRESS MUST NEVER COME BACK AS SILENCE (Aug 2026, on a bug report) ----------
     Reported as "TTS is not working at all when studying Spanish", and the reason nothing anywhere caught
     it is that nothing FAILED: a browser can carry `speechSynthesis` and `SpeechSynthesisUtterance` and
     have no voice installed behind them, and then `speak()` returns without a sound, without an error and
     without firing `onstart`. Every guard passed, the control drew itself as a live button, and the press
     produced nothing whatever — which from the reader's side is a broken site.
     The three cases are asserted together because the danger is symmetrical. Refusing up front on an
     empty voice list was the first fix written and is wrong twice: `getVoices()` arrives asynchronously,
     so the same list is empty at boot and full a second later, and on some engines it is empty while
     speech works — so case 1 asserts that the attempt is still MADE. Case 3 is the other side: an engine
     that really speaks must never be nagged, and a check that only tested the failure would pass happily
     while toasting at every reader on earth.
     Each case installs its own stub rather than using the suite's `__spoke` recorder, because what is
     being measured here is the reported OUTCOME — what the reader was told — and that needs an "engine"
     that can be made to start or not start on demand. */
  const pressTts = (mode, waitMs) => page.evaluate(async ([mode, waitMs]) => {
    document.querySelectorAll("#ttsprobe").forEach((e) => e.remove());
    const h = document.createElement("div");
    h.id = "ttsprobe";
    h.setAttribute("lang", "es-ES");
    // exactly what the shipped language decks put on a card: an EMPTY span carrying data-say
    h.innerHTML = '<span class="uc-tts uc-say" data-say="hablar"></span>';
    document.body.appendChild(h);
    const t = document.getElementById("toast"), seen = [];
    const mo = new MutationObserver(() => {
      const v = (t.textContent || "").trim();
      if (v && seen[seen.length - 1] !== v) seen.push(v);
    });
    if (t) mo.observe(t, { childList: true, subtree: true, characterData: true });
    const spoke = [], orig = speechSynthesis.speak.bind(speechSynthesis);
    speechSynthesis.speak = (u) => {
      spoke.push({ text: u.text, lang: u.lang, voice: u.voice ? u.voice.name : null });
      if (mode === "engine" && typeof u.onstart === "function") setTimeout(() => u.onstart({}), 10);
    };
    document.querySelector("#ttsprobe .uc-tts").click();
    await new Promise((r) => setTimeout(r, waitMs));
    speechSynthesis.speak = orig;
    mo.disconnect();
    h.remove();
    return { toasts: seen, spoke };
  }, [mode, waitMs]);
  const setVoices = (list) => page.evaluate((l) => {
    Object.defineProperty(speechSynthesis, "getVoices", { configurable: true, value: () => l });
  }, list);

  // 1. no voices at all — headless Chromium's real state, and a real reader's on a machine with none
  check("the test browser has no voices, which is the reported reader's case",
    await page.evaluate(() => speechSynthesis.getVoices().length === 0));
  const dead = await pressTts("dead", 1600);
  check("a press still ATTEMPTS to speak rather than refusing up front",
    dead.spoke.length === 1, JSON.stringify(dead.spoke));
  /* …and the message must be ACTIONABLE, not merely true. "Speech isn't available on this device" was
     both, and a dead end: the fix is in the operating system rather than in Folio, so the note names the
     voice and where to add it. Asserted on both halves — a wording that drops either is a wording that
     has quietly gone back to telling a reader something they can do nothing with. */
  check("\u2026and one that produced nothing tells the reader why",
    dead.toasts.some((x) => /voice/i.test(x)), JSON.stringify(dead.toasts));
  check("\u2026and what to do about it", dead.toasts.some((x) => /settings/i.test(x)), JSON.stringify(dead.toasts));

  // 2. voices present, none for the card's language — the commonest real case
  await setVoices([{ name: "French Test", lang: "fr-FR", voiceURI: "fr-test", localService: true, default: true }]);
  const other = await pressTts("dead", 1600);
  check("with voices present it speaks the data-say text",
    other.spoke.length === 1 && other.spoke[0].text === "hablar", JSON.stringify(other.spoke));
  check("\u2026in the card's own language", !!other.spoke[0] && other.spoke[0].lang === "es-ES");
  check("\u2026without forcing a voice of the wrong language on it",
    !!other.spoke[0] && other.spoke[0].voice === null);
  check("\u2026and a silent engine that HAS voices gets the other message",
    other.toasts.some((x) => /could not read that aloud/i.test(x)), JSON.stringify(other.toasts));

  // 3. a working engine must never be nagged
  const live = await pressTts("engine", 1600);
  check("an engine that actually starts says the words",
    live.spoke.length === 1 && live.spoke[0].text === "hablar", JSON.stringify(live.spoke));
  check("\u2026and the reader is told nothing at all", live.toasts.length === 0, JSON.stringify(live.toasts));

  // 4. the Question / Answer / Background headphones: every curated collection (not language or community decks)
  await page.evaluate(() => {
    window.__spoken = [];
    window.__queue = [];
    // Simulate a device where native pause and resume do nothing. Only the first queued chunk starts.
    speechSynthesis.pause = speechSynthesis.resume = () => {};
    speechSynthesis.cancel = () => { window.__queue = []; };
    speechSynthesis.speak = (u) => {
      window.__spoken.push(u.text);
      window.__utterance = u;
      if (window.__queue.push(u) === 1) setTimeout(() => u.onstart?.({}), 20);
    };
  });
  const sectionBtns = async (id) => {
    await page.evaluate((c) => { location.hash = "#card/" + c; }, id);
    await page.waitForTimeout(1500);
    return page.evaluate(() => [...document.querySelectorAll(".tts-play[data-tts]")].map((b) => b.dataset.tts));
  };
  for (const id of ["wh-001", "ps-001", "gw-001", "geo-001", "phi-001", "art-001"]) {
    const got = await sectionBtns(id);
    if (!got.length && /^(ph|art)-/.test(id)) continue;   // an empty collection has no such card
    check("section play buttons on " + id, got.join() === "question,answer,background", got.join());
  }
  await sectionBtns("wh-001");
  check("each section uses the headphones icon", await page.evaluate(() =>
    [...document.querySelectorAll("[data-tts]")].every((b) => b.querySelector('svg[fill="none"] path') && !b.querySelector("polygon"))));
  const bgSpoken = await page.evaluate(() => { window.__spoken = []; document.querySelector('.tts-play[data-tts="background"]').click(); return new Promise((r) => setTimeout(() => r(window.__spoken.slice()), 400)); });
  check("the Background button reads the background aloud in English", bgSpoken.length > 0 && /Prehistory/.test(bgSpoken[0]), (bgSpoken[0] || "").slice(0, 60));

  // 4a. a card with a book quotation between its two background paragraphs reads all three, in order
  await sectionBtns("gr-130");
  const bgQuote = await page.evaluate(() => { window.__spoken = []; document.querySelector('.tts-play[data-tts="background"]').click(); return new Promise((r) => setTimeout(() => r(window.__spoken.join(" ")), 600)); });
  // the three openings are read off the card itself: gr-130 was rewritten with another quotation, and the phrases pinned here were the old one's (2026-12-22)
  const loaded = require("./card-io.js").loadCards(), all = Array.isArray(loaded) ? loaded : loaded.cards;
  const il = all.find((c) => c.id === "gr-130");
  const opening = (h) => String(h || "").replace(/<sup[^>]*>.*?<\/sup>/g, "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, 24);
  const at = (h) => (opening(h).length > 10 ? bgQuote.indexOf(opening(h)) : -1);
  const paras = il.abstract.split(/<br>\s*<br>/);
  const iA = at(paras[0]), iQ = at(il.quote.text), iB = at(paras[1]);
  check("the Background reads the quotation and the second paragraph too", iA >= 0 && iQ > iA && iB > iQ, [iA, iQ, iB].join());

  // 4b. Only the player offers pause and resume. The headphones still stop a playing section.
  await sectionBtns("wh-001");
  const dock = page.locator(".tts-dock");
  const toggle = dock.locator(".ls-play");
  const slider = dock.getByRole("slider", { name: "Reading position" });
  const queued = () => page.evaluate(() => window.__queue.map(u => u.text).join(" "));
  const playerGone = () => page.evaluate(() =>
    !document.querySelector(".tts-dock, .tts-playing, .tts-paused, body.tts-listening"));
  await page.click('.tts-play[data-tts="answer"]');
  await page.waitForSelector('[data-tts="answer"].tts-playing');
  check("no inline pause controls while reading", await page.locator(".tts-pause").count() === 0);
  const answer = await queued();
  check("Answer reads just the term without data or citation numbers", answer === "Prehistory", answer);
  await toggle.click();
  check("the player pauses speech and offers to resume", !await queued() &&
    await toggle.getAttribute("aria-label") === "Resume");
  await toggle.click();
  await page.waitForSelector('[data-tts="answer"].tts-playing');
  check("the player actually requeues the answer on resume", !!answer && await queued() === answer &&
    await toggle.getAttribute("aria-label") === "Pause");
  await page.click('.tts-play[data-tts="answer"]');
  check("the headphones stop the reading and close the player", await playerGone());

  // 4c. The player belongs to the current section until its last utterance finishes.
  await page.locator('[data-tts="question"]').press("Enter");
  await page.waitForSelector(".tts-dock .ls-play:enabled");
  check("the player names the current section", await dock.locator(".ls-where-t").textContent() === "Question");
  const word = await page.evaluate(() => {
    const u = window.__old = window.__utterance;
    const charIndex = u.text.lastIndexOf(" ", Math.floor(u.text.length / 2)) + 1;
    u.onboundary({ charIndex, name: "word" });
    return { pct: charIndex * 100 / u.text.length, rest: u.text.slice(charIndex) };
  });
  check("a speech boundary advances the player", word.pct > 0 && Math.abs(Number(await slider.inputValue()) - word.pct) < 2);
  await toggle.click();
  check("pause in the player also pauses the headphones", await page.locator('[data-tts="question"].tts-paused').count() === 1);
  const frozen = await slider.inputValue();
  await page.evaluate(() => { window.__old.onend(); window.__old.onerror({ error: "canceled" }); });
  await page.waitForTimeout(300);
  check("pause freezes progress even when cancelled speech reports an end", await slider.inputValue() === frozen && !await queued());
  await page.click('[data-tts="question"]');
  await page.waitForSelector('[data-tts="question"].tts-playing');
  check("the headphones resume at the paused word", await queued() === word.rest && await toggle.getAttribute("aria-label") === "Pause");
  await toggle.click();
  await slider.press("Home");
  await slider.press("ArrowRight");
  await toggle.click();
  await page.waitForSelector('[data-tts="question"].tts-playing');
  check("an arrow key moves a short question by one word", await page.evaluate(() =>
    window.__utterance.text === window.__old.text.slice(window.__old.text.indexOf(" ") + 1)));
  await page.click('[data-tts="answer"]');
  await page.waitForSelector('[data-tts="answer"].tts-playing');
  await page.evaluate(() => { window.__old.onstart(); window.__old.onend(); });
  check("late speech events cannot replace the new section", await dock.count() === 1 &&
    await dock.locator(".ls-where-t").textContent() === "Answer" && await page.locator("[data-tts].tts-playing").count() === 1);
  await page.evaluate(() => { window.__utterance.onend(); window.__spoken = []; });
  check("a short answer closes the player automatically", await playerGone());
  await page.click('[data-tts="answer"]');
  await page.waitForSelector('[data-tts="answer"].tts-playing');
  await dock.locator('[data-act="restart"]').click();
  await page.waitForSelector('[data-tts="answer"].tts-playing');
  check("the headphones can play the answer again and restart still works", await page.evaluate(() =>
    window.__spoken.length === 2 && window.__spoken[0] === window.__spoken[1]));
  await dock.locator(".ls-close").click();
  check("closing the player clears the headphones", await playerGone());
  await page.click('[data-tts="background"]');
  await page.waitForSelector('[data-tts="background"].tts-playing');
  await page.waitForTimeout(320);
  check("progress moves even without word events and shows estimated time", Number(await slider.inputValue()) > 0 &&
    /of about \d+:\d\d/.test(await slider.getAttribute("aria-valuetext")));
  const full = await queued();
  const drag = async (from, to) => {
    const box = await slider.boundingBox(), y = box.y + box.height / 2;
    await page.mouse.move(box.x + box.width * from, y);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * to, y, { steps: 6 });
    const preview = Number(await slider.inputValue()) / 100;
    check("dragging previews the new time without queuing speech", !await queued() && Math.abs(preview - to) < .05 &&
      await dock.locator(".tts-elapsed").textContent() !== "0:00");
    await page.mouse.up();
    return full.slice(full.lastIndexOf(" ", Math.floor(preview * full.length)) + 1);
  };
  const forward = await drag(.1, .7);
  await page.waitForSelector('[data-tts="background"].tts-playing');
  check("dragging ahead resumes from a whole word in a later chunk", await queued() === forward && forward.length < full.length / 2);
  await toggle.click();
  const back = await drag(.7, .2);
  await page.waitForTimeout(200);
  check("seeking backwards while paused leaves speech paused", !await queued() && await toggle.getAttribute("aria-label") === "Resume");
  await toggle.click();
  await page.waitForSelector('[data-tts="background"].tts-playing');
  check("resume reads the rest from the chosen earlier word", await queued() === back && back.length > forward.length);
  const second = await page.evaluate(() => {
    window.__queue[1].onstart();
    return window.__queue.slice(1).map(u => u.text).join(" ");
  });
  check("chunk starts after a seek use the full reading for progress",
    Math.abs(Number(await slider.inputValue()) - 100 * (1 - second.length / full.length)) < 1);
  await dock.locator('[data-act="restart"]').click();
  await page.waitForSelector('[data-tts="background"].tts-playing');
  check("restart after seeking reads the entire section", await queued() === full);
  const chunks = await page.evaluate(() => {
    const queue = window.__queue;
    queue.slice(0, -1).forEach(u => u.onend?.());
    return queue.length;
  });
  check("the player stays open across background chunks", chunks > 1 && await dock.count() === 1);
  await toggle.focus();
  await page.evaluate(() => window.__utterance.onend());
  check("the last chunk closes the player and returns its focus to the headphones", await playerGone() &&
    await page.locator('[data-tts="background"]:focus').count() === 1);
  await page.click('[data-tts="answer"]');
  await page.waitForSelector('[data-tts="answer"].tts-playing');
  await page.evaluate(() => window.__utterance.onerror({ error: "synthesis-failed" }));
  check("a speech error clears the player and headphones", await playerGone());
  await page.evaluate(() => { document.getElementById("toast").textContent = ""; });
  await page.evaluate(() => { window.__working = speechSynthesis.speak; speechSynthesis.speak = () => {}; });
  await page.click('[data-tts="answer"]');
  await page.waitForTimeout(1200);
  check("a silent engine leaves a message and no stuck player", await dock.count() === 0 &&
    /voice|read that aloud/i.test(await page.locator("#toast").textContent()));
  await page.evaluate(() => { speechSynthesis.speak = window.__working; });

  // 5. with the whiteboard marker down the section play buttons still answer a real pointer, the Background one
  //    (inside the .bg-head button) without folding the section
  await page.evaluate(() => { try { localStorage.setItem("folio_marker_tour_v1", "1"); } catch (e) {} });
  await sectionBtns("wh-001");
  await page.click("#cpgStudy");
  await page.waitForTimeout(1500);
  await page.click("text=Reveal answer");
  await page.waitForTimeout(800);
  const pen2 = await page.evaluate(() => {
    const t = document.querySelector(".wb-toggle");
    if (!t) return "no marker button";
    t.click();
    const pen = document.querySelector(".wb-panel .wb-size, .wb-panel .wb-btn");
    if (!pen) return "no tool to choose";
    pen.click();
    return document.querySelector(".draw-canvas") ? "" : "no canvas";
  });
  check("the marker is down over a study card", pen2 === "", pen2);
  if (pen2 === "") {
    await page.waitForTimeout(400);
    for (const k of ["question", "answer", "background"]) {
      const box = await page.evaluate((kind) => {
        const el = document.querySelector('.tts-play[data-tts="' + kind + '"]');
        el.scrollIntoView({ block: "center" });
        return new Promise((r) => setTimeout(() => { const b = el.getBoundingClientRect(); r({ x: b.x + b.width / 2, y: b.y + b.height / 2 }); }, 300));
      }, k);
      await page.evaluate(() => { window.__spoken = []; });
      await page.mouse.move(box.x, box.y);
      await page.mouse.down();
      await page.mouse.up();
      await page.waitForTimeout(400);
      const got = await page.evaluate(() => window.__spoken.length);
      check("with the pen down, a tap on the " + k + " play button reads it", got > 0, String(got));
    }
    // The Background tap above left the player open above the grades.
    const pbox = await page.evaluate(() => {
      const el = document.querySelector(".tts-dock .ls-play");
      if (!el || getComputedStyle(el).display === "none") return null;
      const b = el.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
    });
    check("with the pen down the pause button is showing", !!pbox);
    if (pbox) {
      await page.mouse.move(pbox.x, pbox.y);
      await page.mouse.down();
      await page.mouse.up();
      await page.waitForTimeout(300);
      check("\u2026and a tap on it pauses", !await queued() && await toggle.getAttribute("aria-label") === "Resume");
    }
    check("\u2026and the Background tap did not fold the section",
      await page.evaluate(() => !document.querySelector(".bg-collapse.collapsed")));
    const player = await dock.locator(".ls-desk").boundingBox(), grades = await page.locator("#gradebar").boundingBox();
    check("the player sits above the grades", player && grades && player.y + player.height <= grades.y);
  }

  // 6. Settings → Audio: the buttons switch, the voice list, the speed and a sample
  await page.evaluate(() => {
    Object.defineProperty(speechSynthesis, "getVoices", { configurable: true, value: () => [
      { name: "Test GB", lang: "en-GB", voiceURI: "gb", localService: true },
      { name: "Test US", lang: "en-US", voiceURI: "us", localService: true },
      { name: "Fr", lang: "fr-FR", voiceURI: "fr", localService: true }] });
    window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
    speechSynthesis.speak = (u) => { window.__spoken.push({ text: u.text, rate: u.rate, voice: u.voice && u.voice.name }); setTimeout(() => u.onstart && u.onstart({}), 20); };
    location.hash = "#settings";
  });
  await page.waitForTimeout(1200);
  const voiceOpts = await page.evaluate(() => [...document.querySelectorAll("#ttsVoiceSel option")].map((o) => o.textContent));
  check("leaving the card closes the player", await dock.count() === 0);
  check("Settings lists Automatic plus the English voices only", voiceOpts.length === 3 && /Automatic/.test(voiceOpts[0]) && !voiceOpts.some((o) => /Fr/.test(o)), voiceOpts.join(" | "));
  // choosing a voice previews it at once, and the utterance carries the VOICE'S language, not a fixed en-US
  await page.evaluate(() => {
    window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
    speechSynthesis.speak = (u) => { window.__spoken.push({ text: u.text, rate: u.rate, lang: u.lang, voice: u.voice && u.voice.name }); setTimeout(() => u.onstart && u.onstart({}), 20); };
    window.__spoken = [];
  });
  await page.selectOption("#ttsVoiceSel", "gb");
  await page.waitForTimeout(400);
  const gbSample = await page.evaluate(() => window.__spoken.splice(0));
  check("choosing a voice plays the sample with that voice",
    gbSample.length === 1 && gbSample[0].voice === "Test GB", JSON.stringify(gbSample));
  check("\u2026and the utterance's language is the voice's own (en-GB)", gbSample.length === 1 && gbSample[0].lang === "en-GB", JSON.stringify(gbSample));
  await page.selectOption("#ttsVoiceSel", "us");
  await page.waitForTimeout(400);
  const usSample = await page.evaluate(() => window.__spoken.splice(0));
  check("switching to another voice switches the sample to it (en-US)",
    usSample.length === 1 && usSample[0].voice === "Test US" && usSample[0].lang === "en-US", JSON.stringify(usSample));
  await page.click('[data-ttsrate="fast"]');
  await page.waitForTimeout(400);
  const fastSample = await page.evaluate(() => window.__spoken.splice(0));
  check("Settings samples do not open the card player", await dock.count() === 0);
  check("the speed applies to the sample", fastSample.length === 1 && fastSample[0].rate > 0.85 && fastSample[0].voice === "Test US", JSON.stringify(fastSample));
  await page.click("#ttsTry");
  await page.waitForTimeout(300);
  check("Play sample stops a sample that is playing", (await page.evaluate(() => window.__spoken.length)) === 0);
  await page.click("#sw-tts");
  const auto = page.getByRole("switch", { name: "Read cards automatically" });
  check("automatic reading is off by default", await auto.getAttribute("aria-checked") === "false");
  await auto.press("Space");
  check("automatic reading saves independently and keeps the voice and speed controls",
    await auto.getAttribute("aria-checked") === "true" && await page.locator("#ttsVoiceSel").isVisible() &&
    await page.locator("#ttsRatePick").isVisible() && await page.evaluate(() => JSON.parse(localStorage.folio_v1).settings.ttsAutoRead));
  await page.evaluate(() => { speechSynthesis.speak = window.__working; window.__spoken = []; });
  await page.evaluate(() => { location.hash = "#card/wh-001"; });
  await page.waitForTimeout(1200);
  check("switching the buttons off in Settings removes them from cards",
    (await page.evaluate(() => document.querySelectorAll(".tts-play").length)) === 0);

  // 7. A real study reveal interrupts the question, then only the completed term starts the prose.
  check("the already open card page stays quiet", await page.evaluate(() => !window.__spoken.length));
  await page.click("#cpgStudy");
  await page.waitForSelector(".tts-dock .ls-play:enabled");
  check("the question reads the blank without giving away the answer", /\bblank\b/.test(await queued()) &&
    !(await queued()).includes(answer) && await dock.locator(".ls-where-t").textContent() === "Question");
  await page.evaluate(() => { window.__question = window.__utterance; });
  await page.click("#reveal-btn");
  await page.waitForSelector(".tts-dock .ls-play:enabled");
  await page.evaluate(() => window.__question.onend());
  check("reveal replaces the question with just the main term at the chosen voice and speed",
    await queued() === answer && await dock.locator(".ls-where-t").textContent() === "Answer" &&
    await page.evaluate(() => window.__utterance.voice.name === "Test US" && window.__utterance.rate > 0.85));
  await page.click(".bg-head .label");
  await toggle.click();
  check("pausing the answer clears the queue", !await queued());
  await toggle.click();
  await page.waitForFunction(() => window.__queue.length);
  await page.evaluate(() => window.__utterance.onend());
  await page.waitForSelector(".tts-dock .ls-play:enabled");
  const prose = await page.locator("#revealInner .abstract, #revealInner .card-quote blockquote").evaluateAll(blocks =>
    blocks.map(el => {
      const copy = el.cloneNode(true);
      copy.querySelectorAll(".fn").forEach(fn => fn.remove());
      return copy.textContent.trim();
    }).join(" ").replace(/\s+/g, " "));
  check("after pause and resume the term leads into the folded Background, skipping its table",
    await dock.locator(".ls-where-t").textContent() === "Background" &&
    await page.locator(".bg-collapse.collapsed .card-example table").count() === 1 &&
    await queued() === prose);
  await page.evaluate(() => window.__utterance.onend());
  check("the player closes after the Background", await playerGone());
  await page.reload();
  await page.waitForSelector("#reveal.show");
  await page.waitForTimeout(300);
  check("restoring a revealed card reads neither side again", await playerGone() && await page.evaluate(() => !window.__spoke.length));

  const own = errs.filter((e) => !/fonts\.googleapis|gstatic|ERR_CONNECTION_RESET/.test(e));
  check("no same-origin console errors", own.length === 0, own.slice(0, 3).join(" | "));

  console.log("\n" + pass + " passed, " + fail + " failed");
  await browser.close();
  server.close();
  process.exit(fail ? 1 : 0);
})();
