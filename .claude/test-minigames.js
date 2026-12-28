#!/usr/bin/env node
/* Folio — the minigames: Crossword, Picture round, What year?, Common Thread and Who said it?
   ==================================================================================
   Every failure this file guards is SILENT. None of it throws, none of it shows up in a screenshot of one
   state, and each one has either happened already or is one edit away:

     · **THE CROSSWORD GRID'S TRACK SIZING.** A grid item's automatic minimum is its content's, and the
       content of a square is an `<input>` — about 150px of intrinsic width. Written `repeat(N,1fr)` the
       board runs to some 2,000px and hangs off the side of a phone, which reads as a board too big for the
       screen rather than as a rule that never fired. It shipped that way for an hour.
     · **MARKING A CROSSING SQUARE TWICE.** A crossing belongs to two entries, so anything that marks one
       entry at a time has to answer for both at once, and the square comes out carrying whichever verdict
       ran last — green from a solved entry, red from a wrong one, or in the old check-button version both
       at once. The score reads correctly either way, so nothing else could have caught it.
     · **THE GRID NOT SURVIVING A VISIT.** It marks itself as it is filled and reveals nothing, so it stays
       open all day and a reader may leave it half done — which only works if the letters are kept and the
       played-today gate holds off until the thing is actually solved. Both fail silently: one loses the
       work, the other locks the reader out of a puzzle they could still finish.
     · **A GRID THAT MAKES WORDS NOBODY CLUED.** The adjacency rule in the layout search is what stops two
       parallel entries touching down their whole length. Relax it and the board fills with unclued
       two-letter runs; it still renders, still checks, and is simply not a crossword.
     · **THE YEAR RAIL'S SPAN.** The first cut took the largest step that left four ticks, which for a Late
       Bronze Age puzzle meant a rail running 1600 BCE to 1600 CE. Half the rail was the Renaissance and
       the guess was trivial in one direction.
     · **THE ANSWER NOT BEING ON A TICK.** The rail is a lattice precisely so a guess can be exactly right.
       Change how the step is derived and the puzzle silently becomes unwinnable — the reader just loses
       every day and cannot tell why.
     · **THE PICTURE ROUND LEAKING ITS OWN ANSWER.** The picture's title, description and credit all name
       the subject, and the credit is a URL that often spells it out. They are held back until the guess is
       in. Put any of them on the page early and the game still works perfectly and teaches nothing.
     · **A NEW GAME NOT JOINING THE SWEEP.** DAILY_GAMES drives the Clean Sweep badge and the daily chest.
       A game on the grid but not in that list means a sweep claiming something it never measured.
     · **WHO SAID IT'S DECOY LADDER.** The three wrong names are ranked to share the answer's family and
       period. Revert the ranking to a random draw and the game deals, scores and reads exactly as it did,
       and is won by spotting which of the four names is a thousand years out of place. Its round count
       moved from five to three in the same batch, and every figure on the page is derived from
       `rounds.length` — so a literal left behind shows up on one screen and nowhere else.

   TODAY'S ANSWERS ARE GENERATED HERE, in Node, and handed to the browser (`crosswordForPage`). They used
   to be read off the check button's reveal, and there is no reveal any more — which is a better position
   anyway: the Node build and the page are given nothing but the date and must produce the identical grid,
   so the seeding is proved by the two agreeing rather than by two browser contexts agreeing with each
   other. What Year? still runs its answer twice, once played badly and once played right, since its rail
   has to be shown to be able to express the answer at all.

   Run:  NODE_PATH=<playwright>/node_modules node .claude/test-minigames.js
   Env:  FOLIO_CHROMIUM=<path to chrome> if Chromium lives outside the playwright package. */

const path = require("path");
const http = require("http");
const fs = require("fs");
const { chromium } = require("playwright");
const { isNoise } = require("./test-noise.js");

const ROOT = path.join(__dirname, "..");
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
const PHONE = { width: 390, height: 844 };

let pass = 0, fail = 0;
function check(name, ok, extra) {
  if (ok) { pass++; console.log("ok    " + name + (extra ? "  " + extra : "")); }
  else { fail++; console.log("FAIL  " + name + (extra ? "  " + extra : "")); }
}

function serve() {
  const s = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split("?")[0]);
    if (p === "/") p = "/index.html";
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("not found"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((r) => s.listen(0, () => r([s, "http://127.0.0.1:" + s.address().port])));
}

/* ---------- the registry, read out of app.js by text ----------
   The three games are wired in five places and a miss in any one of them is invisible: a route not in
   `valid` is a deep link that goes home, a missing PAGE_META row inherits the home page's title into the
   browser tab and every link preview, and a game missing from DAILY_GAMES is one the sweep does not
   measure. Sliced rather than re-listed here so this cannot drift from what ships. */
function registry() {
  const src = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  /* DAILY_GAMES is DERIVED since 2026-11-28 — the grid's full order (DAILY_GAMES_ALL) less DORMANT_GAMES, the one switch —
     so the registry derives it the same way rather than reading a literal that no longer exists. */
  const all = /const DAILY_GAMES_ALL = \[([^\]]*)\]/.exec(src);
  const dormant = /const DORMANT_GAMES = \[([^\]]*)\]/.exec(src);
  const valid = /const valid = \[([^\]]*)\]/.exec(src);
  const list = (m) => (m ? m[1].split(",").map((s) => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean) : []);
  return {
    daily: list(all).filter((k) => list(dormant).indexOf(k) < 0),
    dormant: list(dormant),
    valid: list(valid),
    meta: ["crossword", "picture", "whatyear", "whoisthis"].filter((k) => new RegExp("\\n\\s*" + k + ":\\s*\\[\"[^\"]+ — Folio\"").test(src)),
    names: ["crossword", "picture", "whatyear", "whoisthis"].filter((k) => new RegExp(k + ": \\[\"[^\"]+\", ICON\\." + k).test(src)),
  };
}

// the crossword went dormant on 2026-11-28, What year? and Who is this? on 2026-12-10 (see DORMANT_GAMES below): their wiring
// (route, title, placard) stays and is checked; the tile checks run on two games still in play
const WIRED_GAMES = ["whatyear", "whoisthis"];
const NEW_GAMES = [
  { key: "howfar", title: "How far?", id: "g-howfar" },
  { key: "pie", title: "What share?", id: "g-pie" },
];

/* ---------- two years of puzzles, generated in Node ----------
   The browser sections below play ONE day. A generator can be perfect on the day it was written and
   degenerate on a date nobody tried, and both of this file's real bugs were of that kind: the year rail
   spanning 3,200 years, and the answer clumping twice into one week. So the two daily builders are sliced
   out of app.js by text — the technique `test-daily-quote.js` uses on `quoteRunningOrder` — stood on the
   real `data.js`, and walked over 730 days with no browser at all.
   The shims are the smallest thing that will do: no admin overlay, every card available, and the localiser
   an identity, which is what the site does anyway while MULTILANG is off. */
/* `builder()` returns "give me a day, get that day's puzzles" — used both by the 730-day sweep below and
   by the crossword's browser section, which needs TODAY'S ANSWERS and can no longer read them off the
   page: the grid marks itself as it is filled and never reveals anything, which is the whole point of it. */
function builder() {
  const src = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const sl = (a, b) => { const i = src.indexOf(a); if (i < 0) throw new Error("test-minigames: can't find " + a); const j = src.indexOf(b, i); if (j < 0) throw new Error("test-minigames: no end for " + a); return src.slice(i, j); };
  const body = [
    sl("const DEEP_MAG =", "// start year of a card"),
    sl("function cardStartYear", "function cardSpanYears"),
    sl("  function hashStr(s) {", "  function dailyChronoSet"),
    sl("  const XW_ENTRIES =", "  PAGES.crossword = function"),
    sl("  const WY_EVENTS = 5", "  PAGES.whatyear = function"),
    sl("  function dayPick(key, arr, n) {", "\n  PAGES.challenge"),
    // the three that draw through dayPick in the page itself (the 400-day sweep below)
    sl("  const WS_ROUNDS = 5;", "  PAGES.whosaid = function"),
    sl("  function truefalsePool() {", "  PAGES.truefalse = function"),
    sl("  function cardQuestions(c) {", "  // the \u2039 1 / 3 \u203a phrasing chevrons"),
    sl("  function answerType(card) {", "  /* ---------- ONE PLAY A DAY"),
    // the spelling pass's text half, so the sweep can name every quotation it would rewrite
    sl("  const SPELL_PAIRS = [", "  function spellSkip(p, foreign) {"),
  ].join("\n");
  /* `gameCardIdSet` is shimmed to the REAL rule — the available cards at or below GAME_MAX_DIFFICULTY,
     with the bar read out of app.js rather than written down here — because the whole value of the
     730-day sweep is that it deals from the pool the site deals from. Shimming it to "every card", the
     way `availableCardIdSet` is shimmed, would sweep two years of puzzles the reader never sees and
     would go on passing on the day the filter starved a game.
     A MAP CARD IS EXCLUDED HERE TOO, and the shim went a fortnight without it: `cardMapSpec` joined the
     real rule when the Geography collection landed (a map card's clue IS its picture, so dealt cold it
     asks "the state shaded on the map is ____" with no map beside it), and until this line the Node
     builder drew from a pool five cards wider than the page's — so `crosswordForPage` compared two
     genuinely different grids and reported "no matching day", which reads as a SEEDING fault rather
     than as a stale shim. A shim of a rule is a copy of it, and it goes stale the day the rule grows. */
  const GAME_MAX = (() => { const m = /const GAME_MAX_DIFFICULTY = (\d+);/.exec(src); if (!m) throw new Error("test-minigames: no GAME_MAX_DIFFICULTY in app.js"); return +m[1]; })();
  const shim = `
    const ADMIN_EDITS = {};
    const cardLocalized = (c) => c;
    const GAME_MAX_DIFFICULTY = ${GAME_MAX};
    const availableCardIdSet = () => new Set(CARDS.map((c) => c.id));
    const difficultyOK = (c) => typeof (c && c.difficulty) === "number" && c.difficulty >= 1 && c.difficulty <= GAME_MAX_DIFFICULTY;
    // an artwork, flag or draw-the-flag card is out of the cold games too (its question IS the picture, so
    // 'question' is empty) — read off the flag fields; the real specs also demand a usable 'src', which
    // only ever excludes MORE, so this errs towards sweeping a card the page might not deal
    const gameCardIdSet = () => new Set(CARDS.filter((c) => difficultyOK(c) && !cardMapSpec(c) && c.artwork !== true && c.flagCard !== true && c.drawCard !== true).map((c) => c.id));
    const cardMapSpec = (c) => (c && c.map && c.map.layer ? c.map : null);   // a map card may carry no key (its places say it, 2026-11-15)
    const CARD_BY_ID = Object.fromEntries(CARDS.map((c) => [c.id, c]));
    const ALL_CARD_IDS = CARDS.map((c) => c.id);
    const quoteLocalized = (x) => x, tfLocalized = (x) => x;
    const S = { settings: {} };
    const localStorage = { getItem: () => null, setItem: () => {} };
    // the draws seed on gameDayStr() — the games archive's day while one is played, else today (THE GAMES ARCHIVE)
    const GAME_DAY = null;
    const gameDayStr = () => todayStr();
    const chronoYear = (c) => { const y = cardStartYear(c); return y ? y : null; };
    const chronoPool = () => CARDS.filter(difficultyOK).map((c) => ({ id: c.id, name: c.answerText, year: chronoYear(c) })).filter((x) => x.year != null && x.name);
  `;
  // data.js and whatyear.js assign onto `window`; require() caches, so only prime the global if unloaded
  if (!(global.window && global.window.CARD_DATA)) { global.window = global.window || {}; require(path.join(ROOT, "data.js")); }
  if (!global.window.WHATYEAR) require(path.join(ROOT, "whatyear.js"));
  // …and the crossword's own bank, which since Sep 2026 is where its clues come from rather than the cards
  if (!global.window.CROSSWORD) require(path.join(ROOT, "crossword.js"));
  if (!global.window.QUOTEGAME) require(path.join(ROOT, "quotes.js"));
  if (!global.window.TRUEFALSE) require(path.join(ROOT, "truefalse.js"));
  const CARDS = global.window.CARD_DATA;
  const make = new Function("CARDS", "todayStr", "window", "return (function(){" + shim + body + "; return {dailyCrossword, dailyWhatYear, dayPick, buildWhoSaidRounds, whoSaidPool, truefalsePool, buildChallengeQuestions, spellText};})()");
  return (day) => make(CARDS, () => day, global.window);
}
function simulate(days) {
  const build = builder();
  const out = { xw: [], wy: [] };
  const d0 = Date.UTC(2026, 0, 1);
  for (let i = 0; i < days; i++) {
    const day = new Date(d0 + i * 86400000).toISOString().slice(0, 10);
    const M = build(day);
    out.xw.push(M.dailyCrossword());
    out.wy.push(M.dailyWhatYear());   // five rounds a day since Nov 2026, or null
  }
  return out;
}
/* The page's grid, generated here so the test knows its answers. The site's day runs on the reader's own
   clock with a settable boundary, which need not be Node's UTC date, so the neighbouring days are tried
   too and the one whose grid MATCHES the rendered one is the one the page is showing — which also
   re-proves the seeding the two-context run used to prove: a browser and a bare Node process, given only
   the date, deal the identical grid.

   IT IS MATCHED ON THE SQUARES, NOT ON THE CLUE NUMBERS, and that is the whole of a fault this file
   carried for weeks. The fingerprint used to be the set of `n + dir` — "1d,2d,3a,4d,5d,6a,7a,8a,9a" —
   which is not an identity at all: the layout search fills a nine-entry grid the same shape most days, so
   consecutive days routinely share it. When they did, the FIRST candidate won and everything below was
   computed against another day's geometry; the first thing it did was ask the page for a square that grid
   does not have, and the suite died there — taking every check after it with it, which is how a stale
   matcher reads as a broken game.
   The squares are the right key because they are exactly what the checks below go on to address, and
   because they survive what the clue TEXT does not: the page rewrites its own prose as it renders
   (British or American spelling, metric or imperial), so a text fingerprint would fail on a reader
   setting rather than on a real mismatch. */
function crosswordForPage(cells) {
  const build = builder();
  const want = cells.slice().sort().join("|");
  for (let off = -1; off <= 1; off++) {
    const day = new Date(Date.now() + off * 86400000).toISOString().slice(0, 10);
    const p = build(day).dailyCrossword();
    if (!p) continue;
    const letters = {};
    p.entries.forEach((e) => {
      for (let i = 0; i < e.w.length; i++) letters[(e.dir === "a" ? e.x + i : e.x) + "," + (e.dir === "a" ? e.y : e.y + i)] = e.w[i];
    });
    if (Object.keys(letters).sort().join("|") !== want) continue;
    return { puz: p, letters: letters, day: day };
  }
  return null;
}

(async () => {
  const [srv, base] = await serve();
  const browser = await chromium.launch({ executablePath: process.env.FOLIO_CHROMIUM || undefined });
  const errs = [];
  const watch = (p, tag) => {
    p.on("pageerror", (e) => errs.push(tag + " pageerror: " + e.message));
    /* `net::ERR_*` is the TRANSPORT failing — DNS, TLS, a refused connection — which in a sandbox means
       the webfont host and Supabase are simply unreachable, and says nothing about the site. Everything
       that matters still fails this: a JS error arrives on `pageerror`, and a same-origin file that is
       missing reports "the server responded with a status of 404", which carries no `net::` at all. */
    p.on("console", (m) => { const t = m.text(); if (m.type() === "error" && !isNoise(t)) errs.push(t); });
  };
  /* THE DORMANT GAMES ARE STILL PLAYED HERE (2026-11-28): Timeline, True or False, Who said it? and the crossword went dormant
     on request, and the whole point of dormancy is that each comes back by deleting its key from DORMANT_GAMES. So the sections
     that play them serve app.js with exactly that edit made — every dormant game revived in that context alone — and go on
     proving the code still works; the DORMANT_GAMES section below proves that, as shipped, a reader cannot reach them. */
  const SRC_APP = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const REVIVED_APP = SRC_APP.replace(/const DORMANT_GAMES = \[[^\]]*\];/, 'const DORMANT_GAMES = ["picture", "challenge", "whatlang"];');
  if (REVIVED_APP === SRC_APP) check("[dormant] the revive patch found DORMANT_GAMES in app.js", false);
  const revive = (c) => c.route(/\/app\.js(\?|$)/, (rt) => rt.fulfill({ status: 200, contentType: "text/javascript", body: REVIVED_APP }));
  // a fresh browser context each time, so "played today" from one section cannot gate the next
  const fresh = async (viewport, revived) => { const c = await browser.newContext({ viewport: viewport || PHONE }); if (revived) await revive(c); const p = await c.newPage(); return [c, p]; };

  /* ============================ 0. two years of puzzles ============================ */
  {
    const DAYS = 730;
    // read the target off app.js rather than writing 9 here, so raising it is one edit and not two
    const XW_TARGET = +(/const XW_ENTRIES = (\d+)/.exec(fs.readFileSync(path.join(ROOT, "app.js"), "utf8")) || [])[1];
    check("[sim] the crossword names how many entries it aims for", XW_TARGET >= 5, String(XW_TARGET));
    const sim = simulate(DAYS);
    // the crossword must deal a full grid EVERY day, not merely on the day this was written
    const nulls = sim.xw.filter((x) => !x).length;
    const grids = sim.xw.filter(Boolean);
    check("[sim] the crossword deals a grid on every one of " + DAYS + " days", nulls === 0, nulls + " blank days");
    check("[sim] …always the full set of entries", grids.every((g) => g.entries.length === XW_TARGET),
      "min " + Math.min(...grids.map((g) => g.entries.length)));
    check("[sim] …never outgrowing the board cap", grids.every((g) => g.w <= 13 && g.h <= 13),
      "max side " + Math.max(...grids.map((g) => Math.max(g.w, g.h))));
    /* VARIETY, and it is a BOUND rather than "all distinct" (relaxed Aug 2026 when the minigames were
       narrowed to well-known terms — see gameCardIdSet). This asserted 730 of 730 distinct back when the
       crossword drew from all 409 cards, and with a pool of ~134 usable words that held; the filtered pool
       is 30 words, and choosing nine of thirty over two years collides however good the shuffle is, so
       demanding uniqueness would be demanding something arithmetic forbids.
       The bound is what still catches the failure this is FOR. When the filter first landed the draw cap
       stopped sampling — every day drew the whole pool and only the layout RNG differed — and the count
       fell to 60 in 730, a repeat every fortnight, with every grid still full and nothing thrown. 60 fails
       this; the 577 the fixed cap gives passes. Raise the floor if the pool grows, don't lower it. */
    const distinctGrids = new Set(grids.map((g) => g.entries.map((e) => e.w).sort().join("|"))).size;
    check("[sim] …and enough different grids that it reads as daily", distinctGrids >= grids.length * 0.5,
      distinctGrids + " distinct in " + grids.length + " days");
    // …and no run of squares anywhere in two years that no clue accounts for
    let bad = 0;
    grids.forEach((g) => {
      let runs = 0;
      for (let y = 0; y < g.h; y++) { let n = 0; for (let x = 0; x <= g.w; x++) { if (x < g.w && g.filled.has(x + "," + y)) n++; else { if (n > 1) runs++; n = 0; } } }
      for (let x = 0; x < g.w; x++) { let n = 0; for (let y = 0; y <= g.h; y++) { if (y < g.h && g.filled.has(x + "," + y)) n++; else { if (n > 1) runs++; n = 0; } } }
      if (runs !== g.entries.length || g.entries.some((e) => e.n == null)) bad++;
    });
    check("[sim] …with no unclued run and no unnumbered entry in " + DAYS + " grids", bad === 0, bad + " bad grids");

    const days = sim.wy.filter((d) => Array.isArray(d) && d.length === 5);
    check("[sim] What year? deals five rounds every day", days.length === DAYS, days.length + " of " + DAYS);
    check("[sim] …five different years each day", days.every((d) => new Set(d.map((p) => p.year)).size === 5));
    const wys = [].concat(...days);   // the rounds in the order they are played, day after day
    /* THE ANSWER MUST BE ON A TICK — off the lattice the rail cannot express it and the puzzle is
       unwinnable every day, with nothing on screen to say so. */
    check("[sim] …the answer always on a tick of its own rail",
      wys.every((p) => p.from + p.at * p.step === p.year));
    /* THE RAIL MUST NOT SPAN THE WHOLE OF HISTORY (the bug: 1600 BCE → 1600 CE for a Bronze Age set), and
       a BCE answer's rail must not reach across year 0, which the calendar has not got. */
    const ratios = wys.map((p) => (p.step * (p.ticks - 1)) / Math.abs(p.year));
    check("[sim] …its span kept to about the answer's own age", Math.max(...ratios) <= 1.001,
      "worst " + Math.max(...ratios).toFixed(2) + "×");
    check("[sim] …and never reaching across year 0",
      wys.every((p) => p.year >= 0 || p.from + (p.ticks - 1) * p.step < 0));
    check("[sim] …five distinct things every time", wys.every((p) => p.events.length === 5 && new Set(p.events.map((e) => e.id)).size === 5));
    // Dec 2026, on request: a one-year rail every round, and no state named by two of a round's five events
    check("[sim] …a rail of one-year steps every round", wys.every((p) => p.step === 1), [...new Set(wys.map((p) => p.step))].join(","));
    check("[sim] …and no state named twice in a round", wys.every((p) => { const all = [].concat(...p.events.map((e) => e.s || [])); return new Set(all).size === all.length; }),
      (() => { const b = wys.find((p) => { const all = [].concat(...p.events.map((e) => e.s || [])); return new Set(all).size !== all.length; }); return b ? b.year + ": " + b.events.map((e) => (e.s || []).join("/")).join(" | ") : ""; })());
    /* THE ROTATION'S WHOLE POINT: no answer may come round again inside half a cycle. Random selection put
       two of them two days apart, and a guard on the cycle JOIN alone did not fix it — see wyRotation. */
    const seq = wys.map((p) => p.year), pool = new Set(seq).size;
    let closest = Infinity;
    for (let i = 1; i < seq.length; i++) for (let j = i - 1; j >= 0 && i - j < pool; j--) if (seq[j] === seq[i]) { closest = Math.min(closest, i - j); break; }
    check("[sim] …and no answer repeating inside half a cycle", closest >= Math.ceil(pool / 2),
      "closest repeat " + closest + " rounds apart over a pool of " + pool);
    // …spread evenly over the pool rather than clumping: the busiest year within a couple of turns of the quietest
    const hits = {};
    seq.forEach((y) => { hits[y] = (hits[y] || 0) + 1; });
    const counts = Object.values(hits);
    check("[sim] …and every answer taking roughly its share", Math.max(...counts) - Math.min(...counts) <= 2,
      Math.min(...counts) + "–" + Math.max(...counts) + " turns each");
  }

  /* ============================ 0b. four hundred days of the dealt games ============================
     (Oct 2026.) On 2026-10-19 this suite went red on every commit, including ones that had passed the day
     before: nothing in the code had changed, the DATE had — the day's Who said it? deal reached a
     quotation (King's "colour of their skin") that the page's spelling pass rewrote, so the round on
     screen no longer matched its own entry. The 730-day sweep above only covers the two puzzle builders;
     the three games that deal through `dayPick` were looked at on one day each, which is how a fault
     that depends on WHICH quotation comes up could sit unseen until the draw reached it.
     So every day of the window is dealt in Node, from the shipped builders, and each round is asserted to
     be a playable round. A failure names the DAY NUMBER and the date, because "a round was broken" is
     useless when the fault lives on one date in four hundred. */
  const SWEEP_FROM = Date.UTC(2026, 9, 1), SWEEP_DAYS = 400;
  const sweepDay = (i) => new Date(SWEEP_FROM + i * 86400000).toISOString().slice(0, 10);
  /* Every pool quotation the shipped spelling pass would rewrite, each with the first day on which it is
     dealt as ROUND ONE. Round one is the one that matters: the pass runs when the PAGE is rendered, and
     rounds two to five are painted afterwards by the game itself, outside `render()`, where a British
     reader's pass is not watching — so a rewritten quotation reached the reader only on the days it led,
     which is why this took a date change to show. */
  const spelledQuotes = new Map();
  {
    const build = builder();
    const pool = build(sweepDay(0)).whoSaidPool();
    const want = new Set(pool.filter((x) => build(sweepDay(0)).spellText(x.q, false) !== x.q).map((x) => x.q));
    for (let i = 0; i < 3000 && spelledQuotes.size < want.size; i++) {
      const first = build(sweepDay(i)).buildWhoSaidRounds()[0].it.q;
      if (want.has(first) && !spelledQuotes.has(first)) spelledQuotes.set(first, { day: sweepDay(i), round: 0, i });
    }
    want.forEach((q) => { if (!spelledQuotes.has(q)) spelledQuotes.set(q, { day: null, round: 0, i: -1 }); });
  }
  {
    const build = builder();
    const bad = { ws: [], tf: [], mc: [], xw: [], wy: [] };
    const note = (list, i, why) => { if (list.length < 5) list.push("day " + i + " (" + sweepDay(i) + "): " + why); else if (list.length === 5) list.push("…"); };
    let wsRounds = 0;
    for (let i = 0; i < SWEEP_DAYS; i++) {
      const day = sweepDay(i), M = build(day);

      // ---- Who said it? ----
      const POOL = M.whoSaidPool();
      const meta = new Map();
      POOL.forEach((x) => { if (!meta.has(x.who)) meta.set(x.who, { cat: x.cat || "", era: x.era || "" }); });
      let rounds = [];
      try { rounds = M.buildWhoSaidRounds(); } catch (e) { note(bad.ws, i, "threw " + e.message); }
      if (rounds.length !== 5) note(bad.ws, i, rounds.length + " rounds");
      rounds.forEach((rd, k) => {
        wsRounds++;
        const it = rd.it, o = rd.options || [];
        if (!it || !String(it.q || "").trim() || !String(it.who || "").trim()) return note(bad.ws, i, "round " + (k + 1) + " has no question or speaker");
        if (o.length !== 4 || new Set(o).size !== 4 || o.some((x) => !String(x || "").trim())) return note(bad.ws, i, "round " + (k + 1) + " (" + it.who + ") options " + JSON.stringify(o));
        if (!o.includes(it.who)) return note(bad.ws, i, "round " + (k + 1) + " has no answer among " + JSON.stringify(o));
        const mine = meta.get(it.who);
        const tier = (w) => { const m = meta.get(w) || { cat: "", era: "" }; const c = !!mine.cat && m.cat === mine.cat, e = !!mine.era && m.era === mine.era; return c && e ? 0 : c ? 1 : e ? 2 : 3; };
        const counts = [0, 0, 0, 0];
        [...meta.keys()].forEach((w) => { if (w !== it.who) counts[tier(w)]++; });
        let need = 0, run = 0;
        while (need < 3 && run + counts[need] < 3) { run += counts[need]; need++; }
        const worst = Math.max(...o.filter((x) => x !== it.who).map(tier));
        if (worst > need) note(bad.ws, i, "round " + (k + 1) + " (" + it.who + ") has a tier-" + worst + " decoy where tier " + need + " would do");
      });

      // ---- True or False: five distinct, answerable statements ----
      const tf = M.truefalsePool(), idx = M.dayPick("truefalse", tf.map((_, j) => j), 5).map((j) => tf[j]);
      if (idx.length !== 5 || new Set(idx).size !== 5 || idx.some((x) => !x || !String(x.q || "").trim() || typeof x.a !== "boolean"))
        note(bad.tf, i, "five answerable statements were not dealt");

      // ---- Multiple Choice: five cards, four distinct options holding the answer ----
      let mc = [];
      try { mc = M.buildChallengeQuestions(); } catch (e) { note(bad.mc, i, "threw " + e.message); }
      if (mc.length !== 5) note(bad.mc, i, mc.length + " questions");
      mc.forEach((q, k) => {
        if (!q.card || !String(q.card.question || "").trim() || !q.correct) return note(bad.mc, i, "question " + (k + 1) + " has no question or answer");
        if (q.options.length !== 4 || new Set(q.options).size !== 4 || !q.options.includes(q.correct)) note(bad.mc, i, "question " + (k + 1) + " options " + JSON.stringify(q.options));
      });

      // ---- the two puzzle builders, over this same window ----
      const xw = M.dailyCrossword();
      if (!xw || !xw.entries || xw.entries.length < 5) note(bad.xw, i, "no full crossword");
      const wyd = M.dailyWhatYear();
      if (!Array.isArray(wyd) || wyd.length !== 5) note(bad.wy, i, "What year? has not five rounds");
      else wyd.forEach((wy, k) => { if (!wy || !wy.events || wy.events.length !== 5 || wy.from + wy.at * wy.step !== wy.year) note(bad.wy, i, "What year? round " + (k + 1) + " unplayable"); });
    }
    check("[sweep] Who said it? deals " + SWEEP_DAYS + " days of five playable rounds, the answer among four and the ladder obeyed",
      bad.ws.length === 0, bad.ws.join("\n         "));
    check("[sweep] …that is " + SWEEP_DAYS * 5 + " rounds", wsRounds === SWEEP_DAYS * 5, String(wsRounds));
    check("[sweep] True or False deals " + SWEEP_DAYS + " days of five answerable statements", bad.tf.length === 0, bad.tf.join("\n         "));
    check("[sweep] Multiple Choice deals " + SWEEP_DAYS + " days of five questions with four options and the answer among them", bad.mc.length === 0, bad.mc.join("\n         "));
    check("[sweep] the crossword deals a full grid on each of the " + SWEEP_DAYS + " days", bad.xw.length === 0, bad.xw.join("\n         "));
    check("[sweep] What year? deals a winnable puzzle on each of the " + SWEEP_DAYS + " days", bad.wy.length === 0, bad.wy.join("\n         "));
  }

  /* ============================ 1. the registry ============================ */
  {
    const r = registry();
    WIRED_GAMES.forEach((k) => {
      check("[wiring] " + k + " is a route", r.valid.indexOf(k) >= 0);
      check("[wiring] " + k + " has its own page title", r.meta.indexOf(k) >= 0);
      check("[wiring] " + k + " has a played-today placard name and mark", r.names.indexOf(k) >= 0);
    });
    /* The sweep must name every game ON THE GRID — asserted against the tiles the home page actually
       paints rather than against a list copied into this file, so a tenth game added later fails on the
       RULE and not on a stale copy of it. */
    const [ctx, page] = await fresh();
    watch(page, "[home]");
    await page.addInitScript(() => localStorage.setItem("folio_v1", JSON.stringify({ active: ["egypt"] })));  // returning dashboard
    await page.goto(base, { waitUntil: "load" });
    await page.waitForTimeout(1400);
    const home = await page.evaluate(() => ({
      tiles: [...document.querySelectorAll(".game-tile")].map((t) => ({
        id: t.id, title: (t.querySelector(".gt-title") || {}).textContent, sub: !!t.querySelector(".gt-sub"),
        colour: getComputedStyle(t).getPropertyValue("--tile").trim(),
      })),
      cols: getComputedStyle(document.querySelector(".game-grid")).gridTemplateColumns.split(/\s+/).length,
      docW: document.documentElement.scrollWidth, winW: innerWidth,
    }));
    const titles = home.tiles.map((t) => t.title);
    check("[home] unplayed games including What share? have white titles", await page.evaluate(() =>
      [...document.querySelectorAll(".game-tile .gt-title")].every((t) => getComputedStyle(t).color === "rgb(255, 255, 255)")));
    check("[home] a locked chest follows the daily games goal",
      await page.isVisible(".games-count #gamesChest:disabled .lock-svg") && await page.isVisible("#gamesChest .chest-svg"));
    NEW_GAMES.forEach((g) => check("[home] a tile for " + g.title, titles.indexOf(g.title) >= 0, titles.join(" | ")));
    check("[home] the sweep names every game on the grid",
      home.tiles.length === r.daily.length && home.tiles.every((t) => r.daily.indexOf(t.id.replace(/^g-/, "")) >= 0),
      home.tiles.length + " tiles vs " + r.daily.length + " in DAILY_GAMES");
    // The four daily games have shared a two-column phone grid since December 2026.
    check("[home] …two to a row on a phone, no taglines, nothing overflowing",
      home.cols === 2 && !home.tiles.some((t) => t.sub) && home.docW <= home.winW,
      JSON.stringify({ cols: home.cols, subs: home.tiles.filter((t) => t.sub).length, docW: home.docW, winW: home.winW }));
    // one colour per tile: two games washing the same hue read as one game the reader has already played
    const cols = home.tiles.map((t) => t.colour.toLowerCase());
    check("[home] …and no two tiles share a colour", new Set(cols).size === cols.length, cols.join(","));
    /* ---- A PLAYED TILE WEARS ITS STATE (Sep 2026, on request: design 8 of eight) ----
       Every part of this fails SILENTLY. A tile whose accent has stopped switching is a perfectly good
       tile in the game's own colour; a watermark that has stopped being drawn leaves a tile that looks
       merely unplayed; and the mark that CARRIES THE STATE IN WORDS is now clipped to 1px, so losing it
       altogether would take the fact off the page for a screen reader while changing nothing anyone can
       see. All three are asserted on the computed style of the real tiles. */
    {
      const [c2, p2] = await fresh();
      watch(p2, "[home]");
      await p2.addInitScript(() => {
        const d = new Date();
        const t = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
        localStorage.setItem("folio_v1", JSON.stringify({ active: ["egypt"], games: { thread: { date: t, played: true, won: false }, pie: { date: t, played: true, won: true } } }));
      });
      await p2.goto(base, { waitUntil: "load" });
      await p2.waitForTimeout(1400);
      check("[home] the chest stays locked after some games are finished", await p2.isVisible("#gamesChest:disabled .lock-svg"));
      const st = await p2.evaluate(() => {
        const read = (id) => {
          const el = document.getElementById(id); if (!el) return null;
          const cs = getComputedStyle(el), af = getComputedStyle(el.querySelector(".gt-face"), "::after");
          const mark = el.querySelector(".gt-check, .gt-seal");
          return {
            accent: cs.getPropertyValue("--gt-accent").trim(),
            tile: cs.getPropertyValue("--tile").trim(),
            bar: cs.borderLeftColor,
            tick: parseFloat(af.width) || 0,
            named: mark ? (mark.getAttribute("aria-label") || "") : "",
            markW: mark ? mark.getBoundingClientRect().width : -1,
            glyph: getComputedStyle(el.querySelector(".gt-glyph")).display,
          };
        };
        return { played: read("g-thread"), perfect: read("g-pie"), idle: read("g-findit") };   // Timeline and True or False are dormant (2026-11-28)
      });
      const same = (a, b) => a && b && a.toLowerCase() === b.toLowerCase();
      check("[home] an untouched tile keeps the game's own hue", same(st.idle.accent, st.idle.tile), JSON.stringify(st.idle));
      check("[home] …a played one takes the state's instead", !!st.played.accent && !same(st.played.accent, st.played.tile), JSON.stringify({ a: st.played.accent, t: st.played.tile }));
      check("[home] …a perfect one a different colour again", !same(st.perfect.accent, st.played.accent), st.played.accent + " / " + st.perfect.accent);
      // the left bar is painted FROM that property — the half of the request that is not the wash
      check("[home] …and the left bar is painted from it", st.played.bar !== st.idle.bar && st.perfect.bar !== st.played.bar,
        [st.idle.bar, st.played.bar, st.perfect.bar].join(" / "));
      /* THE MARK IS A REAL TICK AT THE RIGHT OF THE LIST-TILE (Oct 2026 redesign): the watermark went with
         the letterbox tile, and an untouched tile carries an empty ring there instead. */
      check("[home] the tick is drawn on both", st.played.markW >= 18 && st.perfect.markW >= 18, st.played.markW + " / " + st.perfect.markW);
      check("[home] …and not on an untouched tile", st.idle.markW === -1, String(st.idle.markW));
      check("[home] the icon disc stays on a played tile", st.played.glyph !== "none" && st.idle.glyph !== "none", st.played.glyph + " / " + st.idle.glyph);
      /* CLIPPED, NOT REMOVED: the tick is decoration and says nothing to a screen reader, so the state
         has to keep the one element that names it. */
      check("[home] the state is still stated in words", /played/i.test(st.played.named) && /perfect/i.test(st.perfect.named),
        st.played.named + " / " + st.perfect.named);
      // A taller completed tile stretches its unplayed neighbour too, so compare across modes.
      const heights = () => p2.locator(".game-tile.done").evaluateAll(tiles => tiles.map(t => t.offsetHeight));
      const light = await heights();
      await p2.emulateMedia({ colorScheme: "dark" });
      await p2.waitForSelector("body.night");
      const night = await heights();
      check("[home] played and perfect tiles keep their height in night mode on a phone",
        light.length === 2 && light.every((h, i) => h === night[i]), JSON.stringify({ light, night }));
      await c2.close();
    }
    for (const g of NEW_GAMES) {
      await page.click("#" + g.id);
      await page.waitForTimeout(700);
      const at = await page.evaluate(() => location.hash);
      check("[home] the " + g.title + " tile routes to its page", at === "#" + g.key, at);
      await page.goBack(); await page.waitForTimeout(500);
    }
    await ctx.close();
  }

  /* Spark shows a different study summary on a phone. Resize a live page so
     swapping between them also exercises the grid directly below it. */
  {
    const [ctx, page] = await fresh();
    watch(page, "[spark]");
    await page.addInitScript(() => localStorage.setItem("folio_v1", JSON.stringify({
      settings: { theme: "spark", animations: false }, active: ["col-8"],
    })));
    await page.goto(base);
    await page.waitForSelector(".active-decks");
    for (const width of [PHONE.width, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      const layout = await page.evaluate(async () => {
        await document.fonts.ready;
        const box = (el) => el.getBoundingClientRect();
        const summaries = [...document.querySelectorAll(".home-week, .home-trio")].filter((el) => el.offsetHeight);
        const tiles = [...document.querySelectorAll(".game-tile")];
        return {
          // the games stand directly below the quote and the totals close the collections: 6c13ef09, 2026-12-21, after 36fa2ac8 the same day put them the other way round (2026-12-22)
          ordered: summaries.length === 1 && box(document.querySelector(".games-sec")).bottom <= box(document.querySelector(".active-decks")).top &&
            box(document.querySelector(".active-decks")).bottom <= box(summaries[0]).top,
          inline: tiles.length > 0 && tiles.every((tile) => {
            const icon = box(tile.querySelector(".gt-glyph")), title = box(tile.querySelector(".gt-title"));
            return icon.right <= title.left && icon.top < title.bottom && title.top < icon.bottom &&
              title.right <= box(tile).right && box(tile).height < 90;
          }),
        };
      });
      check("[spark] games, then collections, then the study summary at " + width, layout.ordered);
      check("[spark] short tiles with icons beside their titles at " + width, layout.inline);
    }
    await ctx.close();
  }

  /* ============================ 2. the crossword (dormant since 2026-11-28; played revived) ============================ */
  {
    const [ctx, page] = await fresh(null, true);
    watch(page, "[xw]");
    await page.goto(base + "#crossword", { waitUntil: "load" });
    await page.waitForTimeout(1200);

    const built = await page.evaluate(() => {
      const g = document.querySelector(".xw-grid");
      if (!g) return { none: true, text: document.querySelector("#view").textContent.slice(0, 160) };
      const sq = [...document.querySelectorAll(".xw-sq")].map((s) => s.dataset.k);
      const clues = [...document.querySelectorAll(".xw-clue")].map((li) => ({
        e: li.dataset.e,
        len: +(/\((\d+)\)\s*$/.exec(li.querySelector(".xw-len").textContent) || [])[1],
        text: li.querySelector(".xw-ct").textContent.trim(),
        blank: !!li.querySelector(".blank"),
      }));
      return {
        cells: sq, clues: clues,
        cols: getComputedStyle(g).gridTemplateColumns.split(/\s+/).length,
        gridW: Math.round(g.getBoundingClientRect().width),
        pageW: Math.round(document.querySelector(".page").getBoundingClientRect().width),
        docW: document.documentElement.scrollWidth, winW: innerWidth,
        nums: [...document.querySelectorAll(".xw-n")].map((n) => +n.textContent),
        across: document.querySelectorAll("#xwAcross .xw-clue").length,
        down: document.querySelectorAll("#xwDown .xw-clue").length,
        cur: (document.querySelector("#xwCur") || {}).textContent.trim(),
      };
    });
    check("[xw] the deck deals a grid", !built.none, built.none ? built.text : "");
    if (!built.none) {
      check("[xw] …of at least five entries, across and down", built.clues.length >= 5 && built.across > 0 && built.down > 0,
        built.across + " across, " + built.down + " down");
      check("[xw] …fitting its column at 390px, with no sideways scroll",
        built.gridW <= built.pageW + 1 && built.docW <= built.winW,
        JSON.stringify({ grid: built.gridW, page: built.pageW, doc: built.docW, win: built.winW }));
      check("[xw] …with a numbered square for every entry and none spare",
        built.nums.length === new Set(built.nums).size && built.nums.length > 0 && built.nums.length <= built.clues.length,
        built.nums.join(","));
      /* THE CLUES ARE THE GAME'S OWN NOW, NOT CARD QUESTIONS (Sep 2026, on request), so this asserts the
         opposite of what it used to about the blank: a clue must carry its enumeration and must NOT
         carry `<span class="blank">`, which is the cloze marker a card question is written around. A
         reversion to the card pool would put 28-word sentences with a gap in the middle under a grid,
         and that is exactly what the second half of this catches. */
      check("[xw] …every clue carrying its enumeration and no card cloze",
        built.clues.every((c) => c.len >= 4 && c.len <= 11 && !c.blank),
        JSON.stringify(built.clues.map((c) => c.len)) + (built.clues.some((c) => c.blank) ? "  (a clue still carries a card's blank)" : ""));
      check("[xw] …and the clue being typed pinned above the grid", /across|down/i.test(built.cur), built.cur.slice(0, 40));

      /* THE GRID MUST CONTAIN NO WORD NOBODY CLUED. Every maximal run of two or more filled squares, in
         both directions, has to be an entry with a clue — which is what the layout's adjacency rule buys
         and the only check that can see it going. */
      const set = new Set(built.cells);
      const xy = built.cells.map((k) => k.split(",").map(Number));
      const W = Math.max(...xy.map((p) => p[0])) + 1, H = Math.max(...xy.map((p) => p[1])) + 1;
      const runs = [];
      for (let y = 0; y < H; y++) { let n = 0; for (let x = 0; x <= W; x++) { if (x < W && set.has(x + "," + y)) n++; else { if (n > 1) runs.push(["a", x - n, y, n]); n = 0; } } }
      for (let x = 0; x < W; x++) { let n = 0; for (let y = 0; y <= H; y++) { if (y < H && set.has(x + "," + y)) n++; else { if (n > 1) runs.push(["d", x, y - n, n]); n = 0; } } }
      const lens = built.clues.map((c) => c.len).sort((a, b) => a - b).join(",");
      check("[xw] …and no run of squares that no clue accounts for",
        runs.length === built.clues.length && runs.map((r) => r[3]).sort((a, b) => a - b).join(",") === lens,
        runs.length + " runs vs " + built.clues.length + " clues");
      // a chain of words meeting end to end is a word list; the crossings are the game
      check("[xw] …the entries genuinely crossing", built.cells.length < built.clues.reduce((s, c) => s + c.len, 0),
        built.cells.length + " squares for " + built.clues.reduce((s, c) => s + c.len, 0) + " letters");

      /* ---- IT MARKS ITSELF AS IT IS FILLED (Aug 2026) ----
         There is no check button any more, so the answers cannot be read off a reveal; they are generated
         here instead (see `crosswordForPage`, which also re-proves that browser and bare Node deal the
         same grid from the date alone). Everything below fails silently: an entry that never turns colour
         is a game with no feedback, red squares that lock are a game that cannot be retried, and a grid
         that forgets itself between visits is one a reader cannot finish. */
      const today = crosswordForPage(built.cells);
      check("[xw] the page's grid is the one the date deals", !!today, today ? today.day : "no matching day");
      if (today) {
        const first = today.puz.entries[0];
        const firstCells = Array.from({ length: first.w.length }, (_, i) =>
          (first.dir === "a" ? first.x + i : first.x) + "," + (first.dir === "a" ? first.y : first.y + i));
        // one entry, every letter wrong
        const wrong = await page.evaluate((cells) => {
          cells.forEach((k) => {
            const el = document.querySelector('.xw-cell[data-k="' + k + '"]');
            el.focus(); el.value = "Z"; el.dispatchEvent(new Event("input", { bubbles: true }));
          });
          return {
            bad: cells.filter((k) => document.querySelector('.xw-cell[data-k="' + k + '"]').classList.contains("bad")).length,
            ok: document.querySelectorAll(".xw-cell.ok").length,
            both: document.querySelectorAll(".xw-cell.ok.bad").length,
            editable: cells.every((k) => !document.querySelector('.xw-cell[data-k="' + k + '"]').readOnly),
            noCheck: !document.querySelector("#xw-check"),
            clearShown: !document.querySelector("#xw-clear").hidden,
            result: (document.querySelector("#xwResult") || {}).textContent.trim(),
          };
        }, firstCells);
        check("[xw] a filled-in wrong answer turns red at once, with no check button anywhere",
          wrong.bad === firstCells.length && wrong.ok === 0 && wrong.noCheck, JSON.stringify(wrong));
        check("[xw] …its letters still typeable, so it can be guessed again", wrong.editable && wrong.clearShown);
        check("[xw] …and nothing is scored for it", wrong.result === "", wrong.result.slice(0, 60));

        // …and the red letters can be swept away in one press
        await page.click("#xw-clear");
        await page.waitForTimeout(120);
        const cleared = await page.evaluate((cells) => ({
          bad: document.querySelectorAll(".xw-cell.bad").length,
          empty: cells.every((k) => !document.querySelector('.xw-cell[data-k="' + k + '"]').value),
          hidden: document.querySelector("#xw-clear").hidden,
        }), firstCells);
        check("[xw] …and 'Clear the wrong letters' empties exactly those", cleared.bad === 0 && cleared.empty && cleared.hidden, JSON.stringify(cleared));

        // the same entry, right this time: green, locked, and counted
        const right = await page.evaluate((arg) => {
          arg.cells.forEach((k) => {
            const el = document.querySelector('.xw-cell[data-k="' + k + '"]');
            el.focus(); el.value = arg.letters[k]; el.dispatchEvent(new Event("input", { bubbles: true }));
          });
          return {
            ok: arg.cells.filter((k) => document.querySelector('.xw-cell[data-k="' + k + '"]').classList.contains("ok")).length,
            locked: arg.cells.every((k) => document.querySelector('.xw-cell[data-k="' + k + '"]').readOnly),
            bad: document.querySelectorAll(".xw-cell.bad").length,
            done: document.querySelectorAll(".xw-clue.done").length,
            result: (document.querySelector("#xwResult") || {}).textContent.trim(),
          };
        }, { cells: firstCells, letters: today.letters });
        check("[xw] a right answer turns green the moment it is filled", right.ok === firstCells.length && right.bad === 0, JSON.stringify(right));
        check("[xw] …its squares locked and its clue struck through", right.locked && right.done === 1);
        check("[xw] …and the score written up as it rises", /^1 of \d+ answers found/.test(right.result), right.result.slice(0, 50));

        /* THE GRID IS STILL THERE TOMORROW MORNING — that is, after a reload. The whole point of marking
           as you go is that nothing is revealed, so nothing is spent by coming back; a reader who leaves a
           grid half done must not meet the played-today gate. */
        await page.reload({ waitUntil: "load" });
        await page.waitForTimeout(900);
        const back = await page.evaluate(() => ({
          grid: !!document.querySelector(".xw-grid"),
          placard: !!document.querySelector(".placard"),
          ok: document.querySelectorAll(".xw-cell.ok").length,
          result: (document.querySelector("#xwResult") || {}).textContent.trim(),
        }));
        check("[xw] an unfinished grid is still open on the next visit", back.grid && !back.placard, JSON.stringify(back));
        check("[xw] …with the answers already found still on it", back.ok === firstCells.length && /^1 of /.test(back.result), JSON.stringify(back));

        // …and filling the rest correctly wins
        const won = await page.evaluate((letters) => {
          [...document.querySelectorAll(".xw-cell")].forEach((el) => {
            if (el.readOnly) return;
            el.focus(); el.value = letters[el.dataset.k] || ""; el.dispatchEvent(new Event("input", { bubbles: true }));
          });
          return {
            win: !!document.querySelector(".chrono-result.win"),
            title: (document.querySelector(".cr-title") || {}).textContent || "",
            bad: document.querySelectorAll(".xw-cell.bad").length,
            locked: [...document.querySelectorAll(".xw-cell")].every((el) => el.readOnly),
            clear: !document.querySelector("#xw-clear") || document.querySelector("#xw-clear").hidden,
          };
        }, today.letters);
        check("[xw] a completed grid wins", won.win && /solved/i.test(won.title) && won.bad === 0, JSON.stringify(won));
        check("[xw] …and the finished board is put beyond editing", won.locked && won.clear);

        // …and NOW the day is spent
        await page.reload({ waitUntil: "load" });
        await page.waitForTimeout(800);
        const gate = await page.evaluate(() => ({ placard: !!document.querySelector(".placard"), txt: (document.querySelector("#view") || {}).textContent.replace(/\s+/g, " ") }));
        check("[xw] …and only a SOLVED grid spends the day", gate.placard && /played today/i.test(gate.txt) && /crossword/i.test(gate.txt), gate.txt.slice(0, 90));
      }
    }
    await ctx.close();
  }

  /* ============================ 3. what year? ============================ */
  let wyYear = null, wyRail = null;
  {
    const [ctx, page] = await fresh(null, true);   // dormant since 2026-12-10; played revived
    watch(page, "[wy]");
    await page.goto(base + "#whatyear", { waitUntil: "load" });
    await page.waitForTimeout(1200);
    const start = await page.evaluate(() => {
      const r = document.querySelector("#wyRange");
      if (!r) return { none: true, text: document.querySelector("#view").textContent.slice(0, 160) };
      return {
        events: [...document.querySelectorAll(".wy-events li")].map((l) => l.textContent.trim()),
        min: +r.min, max: +r.max, val: +r.value,
        lo: (document.querySelector("#wyLo") || {}).textContent, hi: (document.querySelector("#wyHi") || {}).textContent,
        dots: document.querySelectorAll("#wyTries .th-dot").length,
        answerMark: !!document.querySelector(".wy-answer"),
        docW: document.documentElement.scrollWidth, winW: innerWidth,
      };
    });
    check("[wy] the deck deals a puzzle", !start.none, start.none ? start.text : "");
    if (!start.none) {
      check("[wy] …of five distinct things", start.events.length === 5 && new Set(start.events).size === 5, start.events.join(" | "));
      /* The rail marks where the answer was — but only once the puzzle is OVER. Drawn a moment early it is
         the same failure as the picture round showing its caption: the game still works and asks nothing. */
      check("[wy] …and the rail does not show where the answer is", !start.answerMark, "answer mark on screen before a guess");
      check("[wy] …on a rail of three guesses that fits the phone", start.dots === 3 && start.docW <= start.winW, JSON.stringify({ dots: start.dots, docW: start.docW }));
      /* THE RAIL MUST NOT SPAN THE WHOLE OF HISTORY. Both ends in the same era is the readable form of
         "the span is capped at about the answer's own age", and a BCE puzzle whose rail reaches into CE
         would also be offering a tick reading "0 CE", a year the calendar has not got. */
      const era = (s) => (/BCE/.test(s) ? "BCE" : /Mya|kya|Gya/.test(s) ? "deep" : "CE");
      check("[wy] …ruled in one era rather than across the whole of history", era(start.lo) === era(start.hi),
        start.lo + " → " + start.hi);

      // three wrong guesses at the low end: each must narrow the rail upwards and mark where it was tried
      const state = () => page.evaluate(() => {
        const r = document.querySelector("#wyRange");
        return { min: +r.min, max: +r.max, marks: document.querySelectorAll(".wy-mark").length, answerMark: !!document.querySelector(".wy-answer"),
                 res: (document.querySelector("#wyResult") || {}).textContent || "", disabled: r.disabled };
      });
      let prev = { min: start.min };
      let narrowed = true;
      for (let i = 0; i < 3; i++) {
        await page.evaluate(() => { const r = document.querySelector("#wyRange"); r.value = r.min; r.dispatchEvent(new Event("input", { bubbles: true })); });
        const b = await page.$("#wy-guess"); if (!b) break;
        await b.click(); await page.waitForTimeout(220);
        const s = await state();
        if (i < 2 && s.min <= prev.min) narrowed = false;
        prev = s;
      }
      const end = await state();
      check("[wy] a guess that is too early rules out everything at or below it", narrowed, "min ended at " + end.min);
      check("[wy] …three misses end the round and name the year", end.disabled && /it was/i.test(end.res) && end.marks === 3, end.res.slice(0, 60));
      check("[wy] …and only THEN does the rail show where it was", end.answerMark);
      /* FIVE ROUNDS (Nov 2026, on request): the round's end offers the next one, and the head counts them. */
      const r2 = await page.evaluate(async () => {
        const h1 = () => (document.querySelector(".page-head h1") || {}).textContent || "";
        const first = h1(), b = document.querySelector("#wy-next");
        if (!b) return { first: first, next: false };
        b.click(); await new Promise((r) => setTimeout(r, 200));
        return { first: first, next: true, second: h1(), fresh: !!document.querySelector("#wy-guess") && !document.querySelector(".wy-answer") };
      });
      check("[wy] …a round of five, and the next round follows", /Round 1\s*\/\s*5/.test(r2.first) && r2.next && /Round 2\s*\/\s*5/.test(r2.second) && r2.fresh, JSON.stringify(r2));
      wyYear = (/It was ([^A-Z]*[\d.,]+\s*(?:BCE|CE|kya|Mya|Gya))/.exec(end.res) || [])[1];
      wyRail = { lo: start.lo, hi: start.hi, max: start.max };
      check("[wy] …and the answer is a readable year", !!wyYear, String(wyYear));
    }
    await ctx.close();
  }
  /* THE ANSWER MUST BE ON A TICK. If it is not, the rail cannot express it and the puzzle is unwinnable
     every day with nothing on screen to say so. Handed yesterday's answer, a fresh reader must be able to
     land on it exactly — and win on the first guess. */
  if (wyYear) {
    const [ctx, page] = await fresh(null, true);
    watch(page, "[wy2]");
    await page.goto(base + "#whatyear", { waitUntil: "load" });
    await page.waitForTimeout(1200);
    const hit = await page.evaluate((want) => {
      const r = document.querySelector("#wyRange"), read = document.querySelector("#wyRead");
      const norm = (s) => String(s).replace(/\s+/g, " ").trim();
      for (let i = +r.min; i <= +r.max; i++) {
        r.value = i; r.dispatchEvent(new Event("input", { bubbles: true }));
        if (norm(read.textContent) === norm(want)) return { found: i, ticks: +r.max + 1 };
      }
      return { found: -1, ticks: +r.max + 1 };
    }, wyYear);
    check("[wy] the answer sits ON a tick of its own rail", hit.found >= 0, wyYear + " over " + hit.ticks + " ticks");
    if (hit.found >= 0) {
      await page.click("#wy-guess");
      await page.waitForTimeout(300);
      const res = await page.evaluate(() => ({ txt: (document.querySelector("#wyResult") || {}).textContent || "", win: !!document.querySelector(".chrono-result.win") }));
      check("[wy] …and landing on it first go is a win", res.win && /first guess/i.test(res.txt), res.txt.slice(0, 70));
    }
    await ctx.close();
  }

  /* ====================== 3a. Timeline, True or False, Who said it? and the crossword are dormant (2026-11-28, on request); What year? and Who is this? too (2026-12-10) ======================
     ONE SWITCH: each is in DORMANT_GAMES, so it is out of the sweep (DAILY_GAMES is derived), has no tile, and its address —
     followed mid-session or at boot — lands on home. Its page and pool stay, which the revived sections above prove. */
  {
    const r = registry();
    const FOUR = [["chrono", "#chrono", ".chrono-item"], ["truefalse", "#truefalse", "#tfopts .opt"], ["whosaid", "#whosaid", ".ws-quote"], ["crossword", "#crossword", ".xw-grid"], ["whatyear", "#whatyear", "#wy-guess"], ["whoisthis", "#whoisthis", ".wit-game"]];
    for (const [k, hash, sel] of FOUR) {
      check("[dormant] " + k + " is in DORMANT_GAMES and out of the sweep", r.dormant.indexOf(k) >= 0 && r.daily.indexOf(k) < 0);
      const [ctx, page] = await fresh();
      watch(page, "[dormant]");
      await page.goto(base, { waitUntil: "load" });
      await page.waitForTimeout(900);
      check("[dormant] " + k + ": no tile on the home grid", !(await page.evaluate((id) => !!document.getElementById(id), "g-" + k)));
      await page.evaluate((h) => { location.hash = h; }, hash);
      await page.waitForTimeout(700);
      const at = await page.evaluate((s) => ({ hash: location.hash, game: !!document.querySelector(s) }), sel);
      check("[dormant] " + hash + " followed mid-session lands on home", at.hash === "" && !at.game, JSON.stringify(at));
      await page.goto(base + hash, { waitUntil: "load" });
      await page.reload({ waitUntil: "load" });
      await page.waitForTimeout(900);
      const at2 = await page.evaluate((s) => ({ hash: location.hash, game: !!document.querySelector(s), home: !!document.querySelector(".welcome-subjects, .game-grid") }), sel);
      check("[dormant] a " + hash + " link at boot lands on home", !at2.game && at2.home, JSON.stringify(at2));
      await ctx.close();
    }
    // The daily chest unlocks without playing dormant games.
    const [ctx, page] = await fresh({ width: 1280, height: 900 });
    watch(page, "[dormant]");
    await page.addInitScript((keys) => {
      const d = new Date();
      const t = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      const games = {}; keys.forEach((k) => { games[k] = { date: t, played: true, won: false }; });
      localStorage.setItem("folio_v1", JSON.stringify({ active: ["egypt"], games: games }));
    }, r.daily);
    await page.goto(base, { waitUntil: "load" });
    await page.waitForTimeout(1400);
    const sw = await page.evaluate(() => ({
      played: document.querySelectorAll(".game-grid .game-tile.done, .game-grid .game-tile.won").length,
      ready: !!document.querySelector("#chestSlot #cbOpen")
    }));
    check("[dormant] completing the active games unlocks the daily chest", sw.played === r.daily.length && sw.ready, JSON.stringify(sw));
    check("[home] finishing every game removes the padlock and enables the chest",
      await page.isVisible(".games-count #gamesChest:enabled .chest-svg") && !await page.$("#gamesChest .lock-svg"));
    for (const button of ["#gamesChest", "#cbOpen"]) {
      if (button === "#cbOpen") await page.reload();   // the init script restores the same four finishes
      await page.click(button);
      await page.waitForSelector("#chestBtn");
      check("[home] " + button + " claims one daily chest and disables the icon", await page.evaluate(() => {
        const state = JSON.parse(localStorage.folio_v1);
        return state.playChest && state.chestSrc.play === 1 && !!document.querySelector("#gamesChest.claimed:disabled")
          && !document.querySelector("#gamesChest .lock-svg");
      }));
    }
    await ctx.close();
  }

  /* ====================== 3b. Multiple Choice is dormant (2026-10-31, on request) ======================
     No tile, not in DAILY_GAMES, not a route, and #challenge lands on home — as the Picture round below. Its page and
     its dealer stay (the Node sweep above still deals it), so reviving it is the app.js change plus this block's removal. */
  {
    const r = registry();
    check("[mc] dormant: not in DAILY_GAMES and not a route", r.daily.indexOf("challenge") < 0 && r.valid.indexOf("challenge") < 0);
    const [ctx, page] = await fresh();
    watch(page, "[mc]");
    await page.goto(base, { waitUntil: "load" });
    await page.waitForTimeout(1000);
    check("[mc] dormant: no tile on the home grid", !(await page.evaluate(() => !!document.querySelector("#g-challenge"))));
    await page.evaluate(() => { location.hash = "#challenge"; });
    await page.waitForTimeout(700);
    const at = await page.evaluate(() => ({ hash: location.hash, mc: !!document.querySelector("#opts .opt, #mc-next") }));
    check("[mc] dormant: #challenge followed mid-session lands on home", at.hash === "" && !at.mc, JSON.stringify(at));
    await ctx.close();
  }

  /* ============================ 4. the picture round ============================ */
  /* DORMANT since 2026-10-30 (on request): no tile, not in DAILY_GAMES, and #picture lands on home. The game's
     own checks below are kept, skipped, so reviving it is flipping PICTURE_DORMANT with the app.js change. */
  const PICTURE_DORMANT = true;
  if (PICTURE_DORMANT) {
    const r = registry();
    check("[pic] dormant: not in DAILY_GAMES and not a route", r.daily.indexOf("picture") < 0 && r.valid.indexOf("picture") < 0);
    const [ctx, page] = await fresh();
    watch(page, "[pic]");
    await page.goto(base, { waitUntil: "load" });
    await page.waitForTimeout(1000);
    const tile = await page.evaluate(() => !!document.querySelector("#g-picture"));
    check("[pic] dormant: no tile on the home grid", !tile);
    await page.evaluate(() => { location.hash = "#picture"; });
    await page.waitForTimeout(700);
    const at = await page.evaluate(() => ({ hash: location.hash, pic: !!document.querySelector(".pic-img, #picOpts") }));
    check("[pic] dormant: #picture followed mid-session lands on home", at.hash === "" && !at.pic, JSON.stringify(at));
    await page.goto(base + "#picture", { waitUntil: "load" });
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(1000);
    const at2 = await page.evaluate(() => ({ hash: location.hash, pic: !!document.querySelector(".pic-img, #picOpts") }));
    check("[pic] dormant: a #picture link at boot lands on home", !at2.pic, JSON.stringify(at2));
    await ctx.close();
  }
  if (!PICTURE_DORMANT) {
    /* The shipped corpus carried ONE picture when this game was written and now carries hundreds, so
       this asserts the PAIR rather than either state — see the check's own comment below. */
    const [ctx, page] = await fresh();
    watch(page, "[pic]");
    await page.goto(base + "#picture", { waitUntil: "load" });
    await page.waitForTimeout(1000);
    const shipped = await page.evaluate(() => ({
      placard: !!document.querySelector(".placard"),
      round: !!document.querySelector(".pic-frame"),
      txt: (document.querySelector("#view") || {}).textContent.replace(/\s+/g, " ").trim(),
    }));
    /* Either state is correct and which one shows is a fact about the CONTENT, so this asserts the pair
       rather than one of them: with pictures it deals a round, without them it says so. What must never
       happen is a round with no picture in it. */
    check("[pic] the shipped corpus either deals a round or says why not",
      shipped.round || (shipped.placard && /picture|illustrat/i.test(shipped.txt)), shipped.txt.slice(0, 90));

    // …and with a pool planted the way an admin batch would, it deals
    await page.goto(base, { waitUntil: "load" });
    await page.waitForTimeout(900);
    /* THE PLANTED POOL MUST BE THE WHOLE POOL, not ten entries added on top of it.  `picturePool`
       gathers every card, glossary and artefact picture, so once the corpus gained real pictures a
       seeded draw of five reached the real ones and every assertion below — which is about the
       PLANTED captions and credits — failed on content rather than on behaviour.  Replacing one
       table and clearing the other two makes the draw deterministic at any corpus size.
       IT IS PLANTED ON THE ARTEFACTS, AND THAT IS THE ONE HALF OF THE POOL A FILTER CANNOT REACH.
       Since Aug 2026 a CARD's picture is admitted only under `gameCardIdSet()` and a GLOSSARY term's
       only under `threadEasyKeys()`, and either may then be refused by `PIC_ABSTRACT_KINDS` — so a
       fixture planted on the first ten glossary keys yields NO POOL AT ALL, which is what this
       section reported the day those filters landed.  An artefact is a photograph of one object,
       carries no difficulty and is filed under no kind, so `picturePool` takes it unconditionally
       and says so in its own comment; planting here asserts the ROUND rather than re-asserting the
       pool rules, which are checked over the shipped corpus above and in `test-difficulty.js`. */
    const planted = await page.evaluate(() => {
      const arts = (window.ARTEFACTS || []).slice(0, 10);
      arts.forEach((a, i) => {
        /* Every planted src RESOLVES.  The rotted-link case below is driven by firing the error event
           at the frame on the page, so a genuinely 404 src here buys nothing and costs a real console
           error that the end-of-run "no page errors" watcher counts against the whole file. */
        a.image = { src: "/icon.svg", title: "Plate " + i, desc: "A description naming " + a.name + ".", credit: "https://example.org/" + a.id };
      });
      (window.ARTEFACTS || []).slice(10).forEach((a) => { delete a.image; });
      window.GLOSSARY_IMAGES = {};
      window.GLOSSARY_VIDEOS = {};
      (window.CARD_DATA || []).forEach((c) => { delete c.image; });
      location.hash = "#picture";
      return arts.map((a) => a.name);
    });
    await page.waitForTimeout(1000);
    const round = await page.evaluate(() => ({
      opts: [...document.querySelectorAll("#picOpts .opt")].map((b) => b.textContent.replace(/^[ABCD]/, "").trim()),
      img: (document.querySelector(".pic-img") || {}).getAttribute ? document.querySelector(".pic-img").getAttribute("src") : null,
      alt: (document.querySelector(".pic-img") || {}).alt,
      body: (document.querySelector("#view") || {}).textContent.replace(/\s+/g, " "),
      html: (document.querySelector("#view") || {}).innerHTML,
      pips: document.querySelectorAll(".tf-pip").length,
    }));
    check("[pic] a planted pool deals five rounds of four", round.opts.length === 4 && round.pips === 5, round.opts.join(" | "));
    check("[pic] …with a picture and a text alternative that does not name it", !!round.img && !!round.alt && !/plate/i.test(round.alt), round.alt);
    /* THE ANSWER MUST NOT BE ON THE PAGE BEFORE THE GUESS. The title, the description and the credit URL
       all name the subject; showing any of them early leaves a game that works perfectly and teaches
       nothing, which is the one failure here that nobody would report. */
    check("[pic] …and nothing on the page names the subject yet",
      !/Plate \d/.test(round.body) && !/A description naming/.test(round.body) && !/example\.org/.test(round.html),
      round.body.slice(0, 80));

    /* THE PICTURE IS NOT ENLARGEABLE BEFORE THE GUESS (Sep 2026, on request), and the reason is the same
       one that holds the caption back: the viewer's own meta bar carries the title and the credit, both of
       which name the subject, so a frame that opened here would hand the answer over in one tap. Clicked
       for real rather than inspected for a class — a handler wired in the wrong place would leave the
       class off and still open the viewer. */
    await page.click(".pic-frame");
    await page.waitForTimeout(250);
    check("[pic] …and the picture cannot be enlarged until the answer is out",
      await page.evaluate(() => !document.querySelector(".img-viewer") && !document.querySelector(".pic-frame.pic-open")));

    await page.click("#picOpts .opt");
    await page.waitForTimeout(300);
    const rev = await page.evaluate(() => ({
      verdict: (document.querySelector(".tf-verdict") || {}).textContent || "",
      cap: (document.querySelector(".pic-cap") || {}).textContent || "",
      shows: (document.querySelector(".pic-shows") || {}).textContent || "",
      credit: !!document.querySelector(".pic-credit"),
      marked: document.querySelectorAll("#picOpts .opt.correct").length,
      dead: !!document.querySelector(".pic-frame.pic-dead"),
    }));
    check("[pic] …the guess reveals the answer and marks the option chosen",
      /correct|not quite/i.test(rev.verdict) && /Plate \d/.test(rev.cap) && rev.marked === 1,
      JSON.stringify({ cap: rev.cap, marked: rev.marked }));
    /* THE REVEAL CARRIES NO CREDIT, AND THIS ASSERTION USED TO DEMAND ONE. It read `.pic-credit a` and
       wanted the planted `example.org` href, which is what the round shipped until Sep 2026, when the
       credit line was removed on request ("still shows the credits of the image … delete these, they're
       already available when the user clicks on the image") — so the check went on failing against a
       deliberate change, which is a suite guarding the opposite of the rule. Both halves are asserted
       here because taking `.pic-credit` away was only half of the change: half the pool repeats the
       attribution INSIDE the caption, and `picCaption` cuts that tail, so the credit must be absent from
       `.pic-shows` as well as from an element of its own. */
    check("[pic] …and no credit with it, the caption having lost its repeated attribution too",
      !rev.credit && !/example\.org/.test(rev.shows), JSON.stringify({ credit: rev.credit, shows: rev.shows.slice(0, 60) }));
    /* …BECAUSE IT IS ONE TAP FURTHER IN, which is what makes the removal a move rather than a loss. The
       picture became enlargeable at the guess (the check above asserts it is not before), and the
       viewer's own meta bar is where the title and the credit live. Asserting the credit's ABSENCE alone
       would pass just as happily on a round that had quietly dropped the attribution altogether. */
    await page.click(".pic-frame");
    await page.waitForTimeout(300);
    const ivw = await page.evaluate(() => {
      const a = document.querySelector(".iv-credit a");
      return { open: !!document.querySelector(".img-viewer"), href: a ? a.getAttribute("href") : "" };
    });
    check("[pic] …and the credit is one tap in, on the enlarged picture",
      ivw.open && /^https:\/\/example\.org\//.test(ivw.href), JSON.stringify(ivw));
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);
    /* THE ARTEFACT'S OWN FIVE SENTENCES, AND THE WORKS THEY REST ON (Sep 2026, on request: "below it
       should show that Artefacts background paragraph with citations"). Three things have to be true at
       once and each fails on its own: the paragraph is there, the fold under it lists the artefact's real
       sources, and the markers in the prose have been NUMBERED by `wireFootnotes` — an unwired marker is
       an empty superscript that prints its own `data-fn` through a stylesheet rule, which looks right and
       links nowhere. */
    const cite = await page.evaluate(() => {
      const note = document.querySelector(".pic-note");
      const marks = [...document.querySelectorAll(".pic-note sup.fn")];
      return {
        note: !!note && note.textContent.trim().length > 80,
        items: document.querySelectorAll("#picReveal .src-item").length,
        marks: marks.length,
        linked: marks.filter((m) => m.textContent.trim() || m.querySelector("a, button")).length,
      };
    });
    check("[pic] …with the artefact's own paragraph and the works it rests on",
      cite.note && cite.items >= 3 && cite.marks > 0 && cite.linked === cite.marks, JSON.stringify(cite));
    /* …AND NOW THE PICTURE OPENS, with the three things the request names on it. */
    await page.click(".pic-frame");
    await page.waitForTimeout(300);
    const viewer = await page.evaluate(() => {
      const v = document.querySelector(".img-viewer");
      const out = { open: !!v, title: (document.querySelector(".iv-title") || {}).textContent || "",
                    desc: (document.querySelector(".iv-desc") || {}).textContent || "",
                    credit: (document.querySelector(".iv-credit") || {}).textContent || "" };
      const c = document.querySelector(".iv-close"); if (c) c.click();
      return out;
    });
    check("[pic] …and the picture now enlarges, with its title, description and source",
      viewer.open && /Plate \d/.test(viewer.title) && /A description naming/.test(viewer.desc) && /example\.org/.test(viewer.credit),
      JSON.stringify(viewer));

    /* A ROUND ANSWERED STAYS ANSWERED (Sep 2026, on a bug report: leaving the game half way and coming
       back dealt the same questions again with the answers now known). The reader leaves WITHOUT pressing
       Next, which is the case a record kept only on the way out of a round would miss. */
    await page.evaluate(() => { location.hash = "#home"; });
    await page.waitForTimeout(700);
    await page.evaluate(() => { location.hash = "#picture"; });
    await page.waitForTimeout(800);
    const back = await page.evaluate(() => ({
      h1: (document.querySelector("h1") || {}).textContent.replace(/\s+/g, " ").trim(),
      answered: document.querySelectorAll(".tf-pip.ok, .tf-pip.no").length,
      stored: (((JSON.parse(localStorage.getItem("folio_v1") || "{}").games) || {}).picture || {}).prog,
    }));
    check("[pic] …and leaving half way resumes where it left off rather than dealing it again",
      /Round 2 \/ 5/.test(back.h1) && back.answered === 1 && Array.isArray(back.stored) && back.stored.length === 1,
      JSON.stringify(back));

    /* A LINK THAT HAS ROTTED. There is no upload path here — every picture is somebody else's URL — so a
       404 is a certainty rather than an edge case, and it must read as a broken link rather than as an
       empty frame the reader is being asked to name. Driven by firing the event at the frame on the page
       rather than by hoping the seeded draw deals the dead one: a check that only fires on a lucky deal
       passes on days it was never made. */
    const dead = await page.evaluate(() => {
      const img = document.querySelector(".pic-img");
      if (!img) return { none: true };
      img.dispatchEvent(new Event("error"));
      const f = img.closest(".pic-frame");
      return { marked: f.classList.contains("pic-dead"), hidden: getComputedStyle(img).display === "none" };
    });
    check("[pic] …and a picture that will not load says so rather than showing an empty frame",
      dead.marked && dead.hidden, JSON.stringify(dead));

    /* Play it out from wherever the resume left us: answer if a round is open, advance if a reveal is.
       Written as a pair rather than as "next then answer" because the run is resumed mid-way now and the
       first thing on the page is a question rather than a reveal. */
    for (let i = 0; i < 12; i++) {
      const o = await page.$("#picOpts .opt:not([disabled])");
      if (o) { await o.click(); await page.waitForTimeout(200); }
      const n = await page.$("#pic-next");
      if (!n) break;
      await n.click(); await page.waitForTimeout(250);
    }
    const done = await page.evaluate(() => ({
      h1: (document.querySelector("h1") || {}).textContent.replace(/\s+/g, " ").trim(),
      rows: document.querySelectorAll(".tf-sum-row").length,
      tomorrow: !!document.querySelector(".tf-tomorrow"),
      again: /play again/i.test((document.querySelector("#view") || {}).textContent),
    }));
    check("[pic] …five rounds end on a score, a summary and no second go",
      /\/ 5/.test(done.h1) && done.rows === 5 && done.tomorrow && !done.again, JSON.stringify(done));
    await ctx.close();
  }

  /* ===================== COMMON THREAD: the pool is restricted, and must still deal =====================
     Since Aug 2026 the grid is built only from terms that are the answer of a card rated 1 or 2 (on
     request — it was "too challenging"), which takes the pool from ~680 terms to about ninety. That is a
     large enough cut to STARVE THE GENERATOR: on the first attempt 271 days of 730 produced no puzzle at
     all — a blank page, silently, on more than a third of days — and it took a lower THREAD_GROUP_MIN and
     a retry loop to reach none. Both failure directions are checked here, because they look identical from
     one side: a grid that will not build says "not enough terms", and a grid built from the WHOLE glossary
     looks perfectly healthy while being the puzzle nobody could do.

     There is deliberately no 730-day sweep of this one. `dailyThreadPuzzle` resolves each card's answer
     through the real glossary index — plurals and aliases and all — so slicing it into a bare Node harness
     the way the crossword's sweep is sliced would mean reimplementing the very resolution under test. The
     sweep was run against a browser page while the restriction was being tuned and is recorded in
     CLAUDE.md with its numbers; what is committed here is the cheap guard that fires on the day the pool
     is starved, which is the thing that would otherwise reach a reader. */
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage();
    watch(page);
    // Inspect the dealt rows only in this test, so the near miss stays valid on any day.
    await page.route(/\/app\.js(?:\?|$)/, async (route) => {
      const response = await route.fetch();
      const body = (await response.text()).replace("const puzzle = dailyThreadPuzzle();",
        "const puzzle = dailyThreadPuzzle(); window.dealtRows = puzzle?.map(g => g.terms.map(t => t.key));");
      await route.fulfill({ response, body });
    });
    await page.goto(base + "#thread", { waitUntil: "load" });
    await page.waitForTimeout(1100);
    const th = await page.evaluate(() => ({
      tiles: [...document.querySelectorAll(".th-tile")].map((b) => b.dataset.k),
      placard: !!document.querySelector(".placard"),
      txt: (document.querySelector("#view") || {}).textContent.replace(/\s+/g, " ").trim(),
    }));
    check("[ct] the restricted pool still deals a full grid", th.tiles.length === 16,
      th.tiles.length + (th.placard ? " — placard: " + th.txt.slice(0, 80) : ""));
    check("[ct] …with no term repeated in it", new Set(th.tiles).size === th.tiles.length);

    /* EVERY TILE IS A WELL-KNOWN CARD'S ANSWER. Read against the real corpus rather than against a list
       written down here: a term is admissible when some card at or below GAME_MAX_DIFFICULTY answers with
       it. Resolution goes through the same index the game uses, so an answer that is the plural of its key
       counts exactly as the game counts it — which is the point, and is why this is asserted in the page
       rather than reimplemented outside it. */
    const bad = await page.evaluate(() => {
      const keys = [...document.querySelectorAll(".th-tile")].map((b) => b.dataset.k);
      const max = 1;   // Common Thread's own bar since 2026-11-28 (THREAD_MAX_DIFFICULTY: household names only), re-derived below from the shipped cards
      const norm = (s) => String(s || "").trim().toLowerCase();
      const easy = new Set();
      (window.CARD_DATA || []).forEach((c) => {
        if (typeof c.difficulty !== "number" || c.difficulty < 1 || c.difficulty > max) return;
        if (c.answerText) easy.add(norm(c.answerText));
      });
      // a key matches when its own title, or any of its aliases, is one of those answers (singular or plural)
      const hit = (k) => {
        const cand = [k.replace(/_/g, " "), ...((window.GLOSSARY_ALIASES || {})[k] || [])];
        return cand.some((s) => {
          const n = norm(s);
          return easy.has(n) || easy.has(n + "s") || easy.has(n + "es") || easy.has(n.replace(/y$/, "ies")) ||
            [...easy].some((a) => a === n || a.replace(/s$/, "") === n);
        });
      };
      return keys.filter((k) => !hit(k));
    });
    check("[ct] …every term on it is a well-known card's answer", bad.length === 0, bad.join(", "));

    const groups = await page.evaluate(() => {
      // the four hidden groups are what the tiles are drawn from; a grid of 16 with fewer than four
      // distinct group tags behind it is a puzzle with a group nobody can separate
      const t = (document.querySelector("#view") || {}).textContent;
      return { lives: document.querySelectorAll(".th-dot").length, mentions: /mistakes remaining/i.test(t) };
    });
    check("[ct] …and four mistakes to spare", groups.lives === 4 && groups.mentions, JSON.stringify(groups));

    const rows = await page.evaluate(() => window.dealtRows);
    const select = (keys) => page.evaluate((ks) => {
      const tiles = [...document.querySelectorAll(".th-tile")];
      for (const k of ks) tiles.find((b) => b.dataset.k === k).click();
    }, keys);
    const first = page.locator(".th-tile").first();
    await first.focus();
    await page.keyboard.press("Space");
    check("[ct] keyboard focus and pressed state stay on the selected tile",
      await first.evaluate((b) => document.activeElement === b && b.getAttribute("aria-pressed") === "true"));
    await page.keyboard.press("Space");
    const wrong = rows[0].slice(0, 3).concat(rows[1][0]);
    await select(wrong);
    await page.dblclick("#th-submit");
    check("[ct] a double click costs one life and keeps the near miss",
      await page.locator(".th-dot.gone").count() === 1 && await page.locator(".th-tile.on").count() === 4 &&
      /One away/.test(await page.textContent("#thHint")));
    await page.reload();
    await page.waitForSelector(".th-tile");
    check("[ct] a miss survives a reload", await page.locator(".th-dot.gone").count() === 1 &&
      await page.locator(".th-tile.on").count() === 4);
    await page.click("#th-clear");
    await select([...wrong].reverse());
    check("[ct] the same four in a different order cannot be resubmitted", await page.isDisabled("#th-submit"));
    await select([wrong[3], rows[0][3]]);
    await page.click("#th-submit");
    await page.click("#th-shuffle");
    const order = () => page.locator(".th-tile").evaluateAll((bs) => bs.map((b) => b.dataset.k).join("|"));
    const shuffled = await order();
    await page.reload();
    await page.waitForSelector(".th-tile");
    check("[ct] shuffled order and solved group persist", await order() === shuffled && await page.locator(".th-solved").count() === 1);
    for (const keys of rows.slice(1, 3)) {
      await select(keys);
      await page.click("#th-submit");
    }
    await page.click("#th-last");
    const record = () => page.evaluate(() => JSON.parse(localStorage.folio_v1).games.thread);
    const result = await record();
    check("[ct] reveal finishes the board without a perfect score", result.s === 4 && !result.won && await page.locator(".th-note").count() === 4);
    await page.reload();
    await page.click(".daily-review");
    await page.click("#th-retry");
    await select(wrong);
    await page.click("#th-submit");
    check("[ct] practice leaves the scored board alone", JSON.stringify(await record()) === JSON.stringify(result));

    /* A TERM MAY ONLY STAND FOR A GROUP IT WOULD BE FILED UNDER (Sep 2026, on request: "genealogy should
       not be in the 'asia' category, and 'water' should not be in biology"). Two rules do that — a KIND
       group takes only a term whose own kind it is, and a declared table names the judgements no pattern
       can make (see THREAD_KINDS / THREAD_NOT in app.js). Both fail SILENTLY: the grid is sixteen tiles,
       four groups, nothing throws, and what the reader meets is a category with a tile in it they could
       not possibly have placed.
       This asserts the rules against the SHIPPED tag data rather than against today's grid, which would
       only exercise four of the sixty-odd groups. It reads both tables out of app.js by text — a second
       copy of a sixty-row judgement table goes stale in a file nobody editing the game has reason to open
       — and STOPS if either slice fails rather than silently checking nothing. */
    const src = require("fs").readFileSync(require("path").join(__dirname, "..", "app.js"), "utf8");
    const a = src.indexOf("const THREAD_KINDS = new Set([");
    const b = src.indexOf("  // may this term stand FOR this group?", a);
    /* …AND, SINCE OCT 2026, THE WHOLE RULE AS WRITTEN (on request: "a term should only be in a category
       if that category describes the term specifically, and there is not just a relation. I.e.
       'Feudalism' is not a law, but is in the Law category; Ancient Rome is in the culture category").
       `threadFits` itself is sliced out with every table it reads — THREAD_FAMILY's building code, the
       kinds, THREAD_NARROWS, THREAD_DESCRIBES, THREAD_NOT — and asked the user's own two questions against
       the shipped tags, so the answer is the function's and not a paraphrase of it. */
    const fa = src.indexOf("  const THREAD_FAMILY = {};");
    const fb = src.indexOf("  const THREAD_GROUP_MIN =", fa);
    const ba = src.indexOf("  const THREAD_BROAD = new Set([");
    const bb = src.indexOf("]);", ba);
    if (a < 0 || b < 0 || fa < 0 || fb < 0 || ba < 0 || bb < 0) { console.log("FAIL  [ct] could not slice THREAD_KINDS / THREAD_NOT / threadFits out of app.js"); fail++; }
    else {
      const T = new Function(src.slice(a, b) + "\nreturn { THREAD_KINDS, THREAD_NOT, THREAD_NARROWS, THREAD_DESCRIBES };")();
      const F = new Function(src.slice(fa, fb) + "\nreturn { threadFits, THREAD_FAMILY };")();
      const BROAD = new Function(src.slice(ba, bb + 3) + "\nreturn THREAD_BROAD;")();
      const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const p2 = await ctx2.newPage();
      watch(p2);
      await p2.goto(base + "#home", { waitUntil: "load" });
      await p2.waitForTimeout(1400);
      const tagsOf = await p2.evaluate(() => window.GLOSSARY_TAGS || {});
      // the user's own two examples, pinned by name: the rules exist for these
      const gen = (tagsOf["Genealogy"] || []), wat = (tagsOf["Water"] || []);
      check("[ct] the reported pair are still tagged the way the rules assume",
        gen.includes("asia") && wat.includes("biology"), JSON.stringify({ Genealogy: gen, Water: wat }));
      check("[ct] …and neither may stand for that group now",
        T.THREAD_NOT.asia.includes("Genealogy") && T.THREAD_NOT.biology.includes("Water"));
      // every declared exclusion names a term that really carries that tag — a row matching nothing is a
      // typo that reads exactly like a rule doing its job
      const dead = [];
      for (const g of Object.keys(T.THREAD_NOT))
        for (const k of T.THREAD_NOT[g])
          if (!(tagsOf[k] || []).includes(g)) dead.push(g + "/" + k);
      check("[ct] …and every declared exclusion still matches a term that carries the tag", dead.length === 0, dead.join(", "));
      // the kind rule, over the whole glossary: no term is filed under a kind that is not its own
      const kindBad = await p2.evaluate((kinds) => {
        const K = new Set(kinds), T = window.GLOSSARY_TAGS || {}, out = [];
        for (const k of Object.keys(T)) {
          const tg = T[k] || [];
          tg.forEach((g, i) => { if (K.has(g) && i > 1) out.push(k + "/" + g); });
        }
        return out.length;
      }, [...T.THREAD_KINDS]);
      check("[ct] …and the kind rule has something to do", kindBad > 0, "terms carrying a late kind tag: " + kindBad);

      // the Oct 2026 strictness pass, pinned on the user's own examples
      const fits = (k, tag) => F.threadFits({ key: k, tags: tagsOf[k] || [] }, tag);
      check("[ct] Cultures is no longer a category", BROAD.has("culture") && !T.THREAD_DESCRIBES.culture);
      check("[ct] …Feudalism is tagged law and is a concept, as the rule assumes",
        (tagsOf["Feudalism"] || []).includes("law") && (tagsOf["Feudalism"] || [])[0] === "concept", JSON.stringify(tagsOf["Feudalism"]));
      check("[ct] …and Feudalism may not stand for Laws, while the Napoleonic Code may",
        !fits("Feudalism", "law") && fits("Napoleonic_Code", "law"));
      check("[ct] …Patrician (people, institution) is out of Institutions; Troy (place, city) stays in Cities",
        !fits("Patrician", "institution") && fits("Troy", "city"), JSON.stringify({ p: tagsOf["Patrician"], t: tagsOf["Troy"] }));
      check("[ct] …a subject tag with no row is not a category (society)",
        !T.THREAD_DESCRIBES.society && !F.THREAD_FAMILY.society && !fits("Feudalism", "society"));
      check("[ct] …Pax Romana is not Warfare and a hominin is a Hominin",
        !fits("Pax_Romana", "warfare") && fits("Neanderthal", "hominin"));
      // every kind a subject row names is a kind some term actually opens with — a misspelt kind admits nothing, silently
      const kinds0 = new Set(Object.keys(tagsOf).map((k) => (tagsOf[k] || [])[0]).filter(Boolean));
      const deadKinds = [];
      for (const g of Object.keys(T.THREAD_DESCRIBES)) {
        const d = T.THREAD_DESCRIBES[g];
        if (d !== "*") d.forEach((k) => { if (!kinds0.has(k)) deadKinds.push(g + "/" + k); });
      }
      check("[ct] …and every kind a subject row names is a kind some term opens with", deadKinds.length === 0, deadKinds.join(", "));
      const deadNarrow = Object.keys(T.THREAD_NARROWS).filter((k) => !T.THREAD_KINDS.has(k) || !kinds0.has(T.THREAD_NARROWS[k]));
      check("[ct] …and every narrowing names a kind and a parent kind", deadNarrow.length === 0, deadNarrow.join(", "));
      await ctx2.close();
    }
    await ctx.close();
  }

  /* ============ WHO SAID IT: five rounds, and decoys that share a family and a period ============
     Two silent failures, and the second is the whole point of the change. THE ROUND COUNT was cut from
     five to three in Aug 2026 and put back to five later the same month, both on request — and every
     figure the page shows (the header, the pips, the score, the closing line, the tile) is derived from
     `rounds.length`, so a stray literal would show up in exactly one of them and nowhere else. That is
     what this asserts, rather than the number itself. AND THE DECOY RANKING is a strict ladder: a name sharing the answer's category AND
     era first, then the category, then the era, then anybody. Revert it to random and the game still
     deals, still scores and still looks right — it is simply won by noticing which of the four names is
     two thousand years older than the other three, which is what the ladder exists to stop.

     The ladder's outcome is EXACT rather than a preference, so it can be asserted exactly: with the pool
     sorted into those four tiers, the greedy fill uses tiers 0..t for the smallest t whose cumulative
     count reaches three, and every decoy must come from one of them. That is computed from the shipped
     `window.QUOTEGAME` rather than from a list written down here, so a pool edit cannot make this stale —
     and it degrades honestly on a thin cell, where t simply lands further down the ladder. */
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await revive(ctx);   // Who said it? is dormant since 2026-11-28; played revived (see `revive`)
    const page = await ctx.newPage();
    watch(page);
    await page.goto(base + "#whosaid", { waitUntil: "load" });
    await page.waitForTimeout(700);

    const head = await page.evaluate(() => ({
      h1: (document.querySelector("h1") || {}).textContent.replace(/\s+/g, " ").trim(),
      pips: document.querySelectorAll(".tf-pip").length,
      opts: document.querySelectorAll("#opts .opt").length,
      pool: (window.QUOTEGAME || []).length,
      era: (window.QUOTEGAME || []).filter((x) => x.era).length,
    }));
    check("[ws] the game deals five rounds", /\/ 5\b/.test(head.h1) && head.pips === 5, JSON.stringify(head));   // cut to three in Sep 2026 and raised back to five on request
    check("[ws] …with four options on the round", head.opts === 4, String(head.opts));
    check("[ws] …and every quotation in the pool carries a period", head.pool > 90 && head.era === head.pool, JSON.stringify(head));

    /* Walk all five rounds, answering each so the page moves on. The tier check is made per round from
       the quote's own entry — the pool is keyed on the English `q`, and the site is English-only. */
    const rows = [];
    for (let i = 0; i < 5; i++) {
      const row = await page.evaluate(() => {
        const q = (document.querySelector(".ws-quote") || {}).textContent.trim();
        const opts = [...document.querySelectorAll("#opts .opt")].map((b) => b.textContent.replace(/^[ABCD]/, "").trim());
        const pool = window.QUOTEGAME || [];
        const mine = pool.find((x) => x.q.trim() === q);
        if (!mine) return { q: q.slice(0, 50), missing: true };
        const meta = new Map();
        pool.forEach((x) => { if (!meta.has(x.who)) meta.set(x.who, { cat: x.cat || "", era: x.era || "" }); });
        const tier = (w) => {
          const m = meta.get(w) || { cat: "", era: "" };
          const c = !!mine.cat && m.cat === mine.cat, e = !!mine.era && m.era === mine.era;
          return c && e ? 0 : c ? 1 : e ? 2 : 3;
        };
        // how far down the ladder the greedy fill has to reach for three decoys
        const counts = [0, 0, 0, 0];
        [...meta.keys()].forEach((w) => { if (w !== mine.who) counts[tier(w)]++; });
        let need = 0, run = 0;
        while (need < 3 && run + counts[need] < 3) { run += counts[need]; need++; }
        const decoys = opts.filter((o) => o !== mine.who);
        return { who: mine.who, need, worst: Math.max(...decoys.map(tier)), decoys, hasAnswer: opts.includes(mine.who) };
      });
      rows.push(row);
      await page.evaluate(() => document.querySelector("#opts .opt").click());
      await page.waitForTimeout(120);
      await page.evaluate(() => { const b = document.querySelector("#ws-next"); if (b) b.click(); });
      await page.waitForTimeout(200);
    }
    check("[ws] …the answer is always among the four", rows.every((r) => r.hasAnswer), JSON.stringify(rows.map((r) => r.who)));
    check("[ws] …and no decoy comes from further down the ladder than the pool forces",
      rows.every((r) => !r.missing && r.worst <= r.need),
      JSON.stringify(rows.map((r) => ({ who: r.who, need: r.need, worst: r.worst, decoys: r.decoys }))));

    const end = await page.evaluate(() => ({
      h1: (document.querySelector("h1") || {}).textContent.replace(/\s+/g, " ").trim(),
      rows: document.querySelectorAll(".tf-sum-row").length,
      tomorrow: (document.querySelector(".tf-tomorrow") || {}).textContent || "",
      again: /play again/i.test((document.querySelector("#view") || {}).textContent),
    }));
    check("[ws] …five rounds end on a score out of five and no second go",
      /\/ 5\b/.test(end.h1) && !end.again, JSON.stringify(end));
    check("[ws] …and the closing line counts the same five",
      /^Five fresh voices/.test(end.tomorrow.trim()), end.tomorrow);
    await ctx.close();

    /* A QUOTATION REACHES THE READER AS IT IS STORED. The spelling pass turns American spellings into
       British ones across the page, and a quotation is not Folio's prose: King never said "colour". It is
       checked on the real page, on a day it LEADS (see spelledQuotes) rather than on the day this suite
       runs, which is how the fault was found a day late. The list is derived (every pool quotation the
       shipped `spellText` would change), so a new quotation with an American spelling is covered the day it is added. */
    const shown = [];
    for (const [q, at] of spelledQuotes) {
      if (!at.day) { shown.push({ q: q.slice(0, 50), ok: false, on: "never dealt as round one in 3000 days" }); continue; }
      const c2 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await revive(c2);
      const p2 = await c2.newPage();
      watch(p2, "ws-verbatim");
      await p2.clock.setFixedTime(new Date(at.day + "T12:00:00"));
      await p2.goto(base + "#whosaid", { waitUntil: "load" });
      await p2.waitForSelector(".ws-quote");
      for (let k = 0; k < at.round; k++) {
        await p2.evaluate(() => document.querySelector("#opts .opt").click());
        await p2.evaluate(() => document.querySelector("#ws-next").click());
        await p2.waitForTimeout(80);
      }
      const on = await p2.evaluate(() => (document.querySelector(".ws-quote") || {}).textContent);
      /* …and on the results screen, which prints every quotation again */
      for (let k = at.round; k < 5; k++) {
        await p2.evaluate(() => document.querySelector("#opts .opt").click());
        await p2.evaluate(() => document.querySelector("#ws-next").click());
        await p2.waitForTimeout(80);
      }
      const sum = await p2.evaluate(() => [...document.querySelectorAll(".tf-sum-q")].map((e) => e.textContent.replace(/^\u201c|\u201d$/g, "")));
      shown.push({ day: at.day, round: at.round + 1, ok: (on || "").trim() === q && sum.includes(q), on: (on || "").slice(0, 90) });
      await c2.close();
    }
    check("[ws] …and a quotation with an American spelling is shown exactly as it is stored (" + spelledQuotes.size + " in the pool)",
      spelledQuotes.size > 0 && shown.every((x) => x.ok), JSON.stringify(shown.filter((x) => !x.ok)));
  }


  /* ---- THE DAY'S DRAW IS THE SAME FOR EVERY READER (Aug 2026, on a bug report) ----
     Two readers comparing True or False scores found they had been answering different statements:
     Multiple Choice, True or False and Who said it? drew through `pick`, which is Math.random, while the
     other six were seeded off the day. The failure is invisible from inside one browser — every reader
     gets five well-formed rounds, scored correctly, on a page that says nothing is wrong — so the only
     thing that can see it is TWO READERS, which is what this does: two browser contexts, independent
     storage, no shared state but the date, asked for the same game.

     Each pair is compared on the QUESTIONS RENDERED and on the OPTION ORDER where a game has options,
     because both are part of "the same questions in the same order" and only the first would catch a
     seed shared between a round's two draws. The contexts are opened fresh rather than reloaded in one
     page: a reload proves the draw is stable within a browser, which a Math.random draw already fails,
     but it cannot tell a per-day seed from a per-install one.

     It is asserted on all THREE at once rather than on the reported game alone — the report named True
     or False and the same fault sat in two of its neighbours, and a test written to the report would
     have left both live. */
  {
    /* Each reader is walked TWO rounds rather than one, and the pair is compared on the whole trace —
       the first question, the order its options came up in, and the SECOND question. One round would
       only prove the two readers were handed the same set; it is the sequence the report is about
       ("the same questions every day in the same order"), and the second round is what measures it.
       The options are folded into the same trace rather than asserted separately: True or False's two
       are static markup, so a check of its option order alone is a check that cannot fail, which reads
       as coverage and is not. */
    const trace = async (hash, sel) => {
      const [ctx, page] = await fresh({ width: 1280, height: 900 }, true);   // both games are dormant since 2026-11-28; played revived
      watch(page);
      await page.goto(base + hash, { waitUntil: "load" });
      await page.waitForTimeout(700);
      const read = () => page.evaluate((s) => ({
        q: ((document.querySelector(s.q) || {}).textContent || "").replace(/\s+/g, " ").trim(),
        opts: [...document.querySelectorAll(s.o)].map((b) => b.textContent.replace(/\s+/g, " ").trim()),
      }), sel);
      const r1 = await read();
      await page.click(sel.o);                    // answer round 1 however it falls; the reveal is what matters
      await page.waitForTimeout(250);
      await page.click(sel.next);                 // …and on to round 2
      await page.waitForTimeout(400);
      const r2 = await read();
      await ctx.close();
      return { r1: r1, r2: r2, key: JSON.stringify([r1.q, r1.opts, r2.q]) };
    };
    const GAMES = [
      ["True or False",   "#truefalse", { q: ".qtext", o: "#tfopts .opt", next: "#tf-next" }],
      // Multiple Choice is dormant since 2026-10-31 (#challenge lands on home); its row returns with the game
      ["Who said it?",    "#whosaid",   { q: ".ws-quote", o: "#opts .opt", next: "#ws-next" }],
    ];
    for (const [name, hash, sel] of GAMES) {
      const a = await trace(hash, sel), b = await trace(hash, sel);
      check("[seed] " + name + " deals two readers the same two rounds, in the same order",
        !!a.r1.q && !!a.r2.q && a.r1.q !== a.r2.q && a.key === b.key,
        a.key + "\n         vs " + b.key);
    }
  }

  /* …and the same draw is a DIFFERENT draw tomorrow, which is the half a FIXED seed would also pass —
     the two-context check above cannot tell a per-day seed from a per-install one. That half is done in
     NODE rather than in the browser, and deliberately: the site's day runs on the READER'S own clock
     with a settable boundary capped at noon, so from mid-afternoon onwards there is no setting that
     rolls a live page back into yesterday at all, and a browser version of this would pass every
     morning and be unrunnable every afternoon. Here the day is simply an argument.

     `dayPick` is sliced out of app.js by the same builder that runs the crossword and What year?, so
     what is measured is the shipped function rather than a restatement of it. */
  {
    const dp = (day) => builder()(day).dayPick;
    const idx = Array.from({ length: 178 }, (_, i) => i);   // a pool's worth of positions; the values do not matter
    const set = (day, key) => dp(day)(key, idx, 5).join(",");

    check("[seed] the same day and key deal the same five",
      set("2026-08-30", "truefalse") === set("2026-08-30", "truefalse"), set("2026-08-30", "truefalse"));

    /* Distinctness over a long run rather than over one pair: two consecutive days colliding is a
       one-in-many coincidence a fixed seed would also produce, where 90 days collapsing to a handful is
       a seed that is not reading the date. */
    const days = [];
    for (let d = 0; d < 90; d++) days.push(new Date(Date.UTC(2026, 7, 30 + d)).toISOString().slice(0, 10));
    const sets = days.map((d) => set(d, "truefalse"));
    check("[seed] …and 90 days deal 90 different sets", new Set(sets).size === 90,
      new Set(sets).size + " distinct");
    check("[seed] …each of them five distinct statements",
      sets.every((x) => new Set(x.split(",")).size === 5));

    /* THE KEY NAMES THE DRAW, NOT THE GAME. Two draws inside one round handed the same seed shuffle in
       step, which on a four-option round puts the right answer in the same position every round of the
       day — the bug the suffixes exist to prevent, and one that reads as a game being easy rather than
       as a seeding fault. */
    const day = "2026-08-30";
    check("[seed] …and two draws on one day do not shuffle in step",
      set(day, "truefalse") !== set(day, "truefalse-o") && set(day, "challenge") !== set(day, "challenge-d"),
      [set(day, "truefalse"), set(day, "truefalse-o")].join(" / "));
  }

  /* ---- FIND IT (Phase 5: the blocks that stood here are DELETED) ----
     They drove the earlier Find it board — the Atlas page in game mode: its `canvas`, `#gzIn` / `#gzOut`, a globe centred through `S.settings.home` on the label point read out of `WORLD_GEO`, and a country
     panel (`#countryPop`, `.cp-cardback`) — none of which exists any more: Find it is the engine's board (`#findit2`, `#fi2Board`, atlas/atlas-windows.js). Each assertion has its counterpart there:
       · "a tap selects rather than guessing", "the button names nothing", "a way to withdraw it", "Clear withdraws the pick" → test-atlas-embed.js section 6 (a tap only PICKS: Guess appears with its bare word and the
         score has not moved; Clear hides both buttons);
       · "a wrong guess spends a try and says how far off it was", "a correct SECOND guess counts towards the score", "the round is over rather than offering a third try" → section 6 ("N km away — one more try!",
         "a second try that is right counts as FOUND", "after two tries there is no third: Next is showing and Guess is gone");
       · the [fi-atlas] rows: a day is five rounds in the fixed order (country, state or people, country, state or people, place), a state is found on the Full Atlas in its year (the cartouche), every round
         played to its end, the game ends on a score → section 6 (the kinds are asserted as entity,area,entity,area,point on two fixed dates; "FULL ATLAS · <year>"; the score line). A round no longer ends on a panel of cards (removed Oct 2026).
     The daily door (`g-findit`) is still read in this file's daily-games section; "Played today" is test-atlas-embed.js section 6. */

  check("[all] no page errors anywhere", errs.length === 0, errs.slice(0, 4).join(" | "));

  await browser.close();
  srv.close();
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
