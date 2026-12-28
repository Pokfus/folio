#!/usr/bin/env node
/* test-learning.js — the learning-science batch (Sep 2026).
 *
 * WHAT THIS GUARDS, AND WHY EACH OF IT IS SILENT. Everything in this batch changes how a reader MEETS a
 * card, and not one of the failures throws:
 *
 *   · THE CRITERION (CRIT_DAYS) writes a day key on a correct first attempt. If it stops writing, every
 *     card reads "recalled on 0 of 3 days" for ever, the Learned tile reads 0, and the site looks like a
 *     reader who never gets anything right. If it writes TWICE in a day, the criterion means nothing and
 *     says so in gold pips.
 *   · THE DIFFICULTY ORDER OPENS ON THE DECK'S EASIEST CARD, with nothing asked first. The deck pretest
 *     that used to stand before it (twelve questions, Sep 2026) was removed in Oct 2026 on request, and
 *     the day's new pile is sorted before it is cut — sliced first, the first card could be a 3 while the
 *     deck's 1s sat beyond the slice. Nothing throws either way; the reader just meets the wrong card.
 *   · THE ORDER PICKER intercepts the FIRST study of a deck. Asked twice it is a wall; asked never it is a
 *     feature nobody meets. Both look like "working" from one side.
 *   · ANSWER BEFORE REVEALING has three doors (the button, Enter, Space) and one guard. A guard that
 *     misses one door is a policy that silently does nothing on a keyboard.
 *   · THE ELABORATION BUDGET is one prompt per session. Two prompts a card is prompt fatigue; zero is a
 *     feature that shipped inert.
 *   · THE CONFUSION REGISTER reads the typed guess `gradeCloze` used to discard. If the capture breaks,
 *     the register stays empty for ever and reads exactly like a reader who never confuses anything.
 *
 * Two halves. Sections 1–5 need no browser: the pure functions are sliced out of app.js by text, which is
 * the trick every no-browser suite here uses and what keeps them from drifting from what ships. Sections
 * 6+ drive a real browser, because the rest of it is a closure.
 *
 *     node .claude/test-learning.js
 *     Env: FOLIO_CHROMIUM=<path to chrome>, NODE_PATH=<playwright's node_modules>
 *
 * Not part of the site.
 */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
const css = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");

let pass = 0, fail = 0;
const check = (m, c, d) => { if (c) { pass++; console.log("  \x1b[32mok\x1b[0m    " + m); } else { fail++; console.log("  \x1b[31mFAIL\x1b[0m  " + m + (d ? "  \x1b[2m" + d + "\x1b[0m" : "")); } };
const head = (t) => console.log("\n\x1b[1m" + t + "\x1b[0m\n");

// slice a top-level function (or const) out of app.js by name, up to its closing two-space brace
function fn(name) {
  const i = src.indexOf("function " + name + "(");
  if (i < 0) throw new Error("could not find function " + name + " in app.js");
  const j = src.indexOf("\n  }\n", i);
  return src.slice(i, j + 4);
}
function konst(decl) {
  const i = src.indexOf(decl);
  if (i < 0) throw new Error("could not find `" + decl + "` in app.js");
  return src.slice(i, src.indexOf("\n", i) + 1);
}

head("1) the relearning criterion is a set of DAYS, not a count");
{
  const env = new Function("todayStr",
    konst("const CRIT_DAYS = ") + konst("const critDays = ") + fn("critMark") +
    "\nreturn { CRIT_DAYS, critDays, critMark };");
  let today = "2026-09-05";
  const M = env(() => today);
  const c = {};
  M.critMark(c);
  check("a correct first attempt records the day", M.critDays(c).length === 1, JSON.stringify(c.crit));
  M.critMark(c);
  check("a SECOND correct answer the same day records nothing", M.critDays(c).length === 1, JSON.stringify(c.crit));
  today = "2026-09-06"; M.critMark(c);
  today = "2026-09-07"; M.critMark(c);
  check("three separate days reach the criterion", M.critDays(c).length === M.CRIT_DAYS, JSON.stringify(c.crit));
  today = "2026-09-08"; M.critMark(c);
  check("it never grows past the criterion", M.critDays(c).length === M.CRIT_DAYS, JSON.stringify(c.crit));
  check("the criterion is three, which is where the evidence flattens", M.CRIT_DAYS === 3, String(M.CRIT_DAYS));
  check("a record with no crit array reads as zero, not as a crash", M.critDays({}).length === 0);
  check("grade() marks it only on a correct FIRST attempt of the day",
    /else if \(firstToday\) critMark\(c\);/.test(src));
  check("grade() empties the record on any miss — the three days must be consecutive successes",
    /if \(g === "again"\) c\.crit = \[\];\s*else if \(firstToday\) critMark\(c\);/.test(src));
  check("schedAnswer is not involved — the scheduler stays pure",
    src.indexOf("critMark") > src.indexOf("function schedAnswer") &&
    !/function schedAnswer[\s\S]{0,4000}critMark/.test(src));
}

head("2) the warm-up defers rather than shuffles");
{
  const seen = new Set(["a", "b", "c"]);
  const M = new Function("isSeen", konst("const WARMUP_N = ") + fn("warmUpFirst") + "\nreturn { warmUpFirst, WARMUP_N };")((id) => seen.has(id));
  let q = ["n1", "n2", "n3", "a", "b"];
  M.warmUpFirst(q);
  check("the session opens on cards the reader has met", q[0] === "a" && q[1] === "b", JSON.stringify(q));
  check("nothing is lost or duplicated", q.length === 5 && new Set(q).size === 5, JSON.stringify(q));
  check("the rest keeps its order", q.slice(2).join(",") === "n1,n2,n3", JSON.stringify(q));
  q = ["n1", "n2", "n3"];
  M.warmUpFirst(q);
  check("a first-ever session is left exactly as it was", q.join(",") === "n1,n2,n3", JSON.stringify(q));
  q = ["a", "b", "n1"];
  M.warmUpFirst(q);
  check("a queue whose first two are already met is untouched", q.join(",") === "a,b,n1", JSON.stringify(q));
  q = ["a", "n1", "b", "n2"];
  M.warmUpFirst(q);
  check("it fills BOTH warm-up places, not just the first", q[0] === "a" && q[1] === "b", JSON.stringify(q));
  q = ["n1", "n2", "a"];
  M.warmUpFirst(q);
  check("with only one met card it takes the one and stops", q[0] === "a" && q.length === 3, JSON.stringify(q));
  check("it runs BEFORE the sibling pass, which is the one that can fix what it moves",
    src.indexOf("warmUpFirst(queue);") < src.indexOf("spreadNoteSiblings(queue);"));
}

head("2b) a note's sides are spaced apart at random, and a paired deck's new word has a random direction");
{
  /* Oct 2026, on request: a word asked one way and then the other a card or two later is answered out of
     short-term memory. The pass now keeps a note's sides a third of the session apart (2..10 cards),
     moving a too-close side to a RANDOM later place; on a "both directions together" deck (the default
     on every language deck) a new word's two sides also trade places half the time. */
  const make = (pairNew, seenIds) => new Function("isCommunityCard", "uCardBaseId", "cardEntryId", "deckPairNew", "isSeen",
    konst("const SIB_GAP_MIN") + konst("function sibGap(") + fn("spreadNoteSiblings") + "\nreturn { spreadNoteSiblings, sibGap };")(
    (id) => id.startsWith("u_"), (id) => id.split("~")[0], () => "u:d", () => pairNew, (id) => (seenIds || []).includes(id)).spreadNoteSiblings;
  const minGap = (q) => { let m = Infinity; q.forEach((a, i) => q.forEach((b, j) => { if (j > i && a.split("~")[0] === b.split("~")[0]) m = Math.min(m, j - i); })); return m; };
  const run = (f, base, n) => { const out = []; for (let t = 0; t < n; t++) { const q = base.slice(); f(q); out.push(q); } return out; };
  const pairedQ = ["u_1", "u_1~2", "u_2", "u_2~2", "u_3", "u_3~2"];   // what pairOrder deals: side by side
  const P = run(make(true), pairedQ, 400);
  check("a paired deck's sides are no longer side by side", P.every((q) => minGap(q) >= 2), JSON.stringify(P.find((q) => minGap(q) < 2)));
  check("…nothing is lost or doubled", P.every((q) => q.length === 6 && new Set(q).size === 6));
  const fwdFirst = P.filter((q) => q.indexOf("u_1") < q.indexOf("u_1~2")).length;
  check("…and a new word's direction is drawn at random (both orders, roughly evenly)", fwdFirst > 120 && fwdFirst < 280, fwdFirst + " of 400 forward first");
  const S = run(make(true, ["u_1", "u_1~2"]), pairedQ, 200);
  check("…but a word already met keeps the order its branch dealt", S.every((q) => q.indexOf("u_1") < q.indexOf("u_1~2")));
  const long = ["c1", "u_1", "u_1~2", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10"];
  const L = run(make(false), long, 400);
  check("a longer session spaces them a third of its length apart", L.every((q) => minGap(q) >= 4), JSON.stringify(L.find((q) => minGap(q) < 4)));
  check("…at a random place, not a fixed one", new Set(L.map((q) => q.indexOf("u_1~2"))).size > 3);
  check("…and an unpaired deck keeps forward first", L.every((q) => q.indexOf("u_1") < q.indexOf("u_1~2")));
  check("…and every other card keeps its order", L.every((q) => q.filter((x) => x[0] === "c").join() === "c1,c2,c3,c4,c5,c6,c7,c8,c9,c10"));
  const tm = ["u_1", "u_2", "u_3", "u_4", "u_1~2", "u_2~2", "u_3~2"];
  const T = run(make(false), tm, 50);
  check("a template-major queue already far enough apart is left exactly as it was", T.every((q) => q.join() === tm.join()), JSON.stringify(T[0]));
  const two = ["u_1", "u_1~2"]; make(true)(two);
  check("a queue of two is left alone", two.length === 2);
}

head("3) the one-slip matcher forgives a slip and nothing more");
{
  const M = new Function(fn("nearMiss") + fn("editDistanceLE1") + "\nreturn { nearMiss };")();
  const t = (a, b) => M.nearMiss(a, b);
  check("exact", t("mousterian", "mousterian"));
  check("one transposition — the commonest typing slip there is", t("mousterain", "mousterian"));
  check("one substitution", t("mousterien", "mousterian"));
  check("one deletion", t("mousteran", "mousterian"));
  check("one insertion", t("mousteriann", "mousterian"));
  check("two slips are a miss", !t("moustarein", "mousterian"));
  check("a different term is a miss", !t("acheulean", "mousterian"));
  check("the deck pretest is gone — no page, no offer, no register (Oct 2026)", !/PAGES\.pretest|pretestOffer|pretestPick|pretestMatch|S\.pretest/.test(src));
  check("the difficulty order is a pure sort by rank", /function sortByDifficulty\(list\) \{\s*\n\s*return list\.slice\(\)\.sort\(\(a, b\) => \(cardDifficultyRank\(a\) - cardDifficultyRank\(b\)\)\);\s*\n\s*\}/.test(src));
  check("…and a deck's day of new cards is cut AFTER that sort, so the first card is the deck's easiest",
    /const fresh = \(deckByDifficulty\(sd\.id\) \? sortByDifficulty\(unseen\) : unseen\)\.slice\(0, Math\.max\(deckNewRemaining\(sd\.id\), 0\)\);/.test(src));
}

head("4) the defining sentence, lifted safely");
{
  const M = new Function(fn("cardFirstSentence") + "\nreturn { cardFirstSentence };")();
  const s = M.cardFirstSentence({ abstract: 'The <b>polis</b> was a citizen state.<sup class="fn" data-fn="1"></sup> It had walls. <br><br> Second block.' });
  check("it takes the first sentence of block one", /^The <b>polis<\/b> was a citizen state\.$/.test(s), s);
  check("footnote markers are stripped — an empty sup prints its own digit", s.indexOf("<sup") < 0, s);
  check("an abstract with no block break still yields a sentence",
    M.cardFirstSentence({ abstract: "One sentence only." }) === "One sentence only.");
  check("no abstract yields nothing rather than throwing", M.cardFirstSentence({}) === "");
}

head("5) the wiring that cannot be seen from the page");
{
  /* The list is asserted by MEMBERSHIP, not as a literal: a check pinned to the whole array fails on any
     addition. "Eased in" (`hybrid`) was removed in Oct 2026, on request — Ordered now deals Folio's own
     collections one subdeck at a time, which is the blocked half it offered, and asserted below. */
  check("the deck orders are the three originals, in cycle order, and no longer the hybrid",
    /DECK_ORDERS = \["ordered", "random", "difficulty"[,\]]/.test(src) && !/HYBRID_N|"hybrid"/.test(src));
  check("every order has a label", ["ordered", "random", "difficulty"].every((k) => new RegExp(k + ':\\s*"').test(src.slice(src.indexOf("DECK_ORDER_LABEL"), src.indexOf("DECK_ORDER_LABEL") + 300))));
  check("every order has a note", ["ordered", "random", "difficulty"].every((k) => new RegExp("^\\s+" + k + ":", "m").test(src.slice(src.indexOf("const DECK_ORDER_NOTE"), src.indexOf("function deckOrdersFor")))));
  check("Ordered deals Folio's own collections front to back, not round-robin",
    /function studyOrder[\s\S]{0,1400}deckOrderMode\(entryId\) === "ordered" && !ids\.some\(isCommunityCard\)\) return pair \? pairOrder\(ids\) : ids;\s*\n\s*return robinOrder/.test(src));
  check("`attempt` is one switch for every deck, not a per-deck policy (Oct 2026)", !/DECK_OPT_INHERIT = \[[^\]]*"attempt"/.test(src));
  check("the two registers are in PROGRESS_FIELDS (pretest dropped, Oct 2026)",
    /PROGRESS_FIELDS = \[[^\]]*"confused"[^\]]*"orderPicked"/.test(src) && !/PROGRESS_FIELDS = \[[^\]]*"pretest"/.test(src));
  check("the two registers have defaults", /confused: \{\}/.test(src) && !/pretest: \{\}/.test(src) && /orderPicked: \{\}/.test(src));
  check("the new routes are in the `valid` list, and #pretest is not", /valid = \[[^\]]*"order"[^\]]*"how"/.test(src) && !/valid = \[[^\]]*"pretest"/.test(src));
  check("each new route has a PAGE_META row", /\n    order:\s+\[/.test(src) && !/\n    pretest:\s+\[/.test(src) && /\n    how:\s+\[/.test(src));
  check("the answer index is busted with the other derived caches", /function uCacheBust\(\)[^\n]*_answerIdx = null/.test(src));
  check("…and is DECLARED with them, not beside the function that fills it (temporal dead zone)",
    src.indexOf("let _answerIdx = null;") < src.indexOf("function uCacheBust"));
  check("gradeCloze hands the typed guess back", /function gradeCloze\(qEl, answer\) \{\s*\n\s*if \(!qEl\) return \[\];/.test(src));
  check("the order page goes straight to studying, whatever was picked", /setOrderPicked\(entry, mode\);\s*\n\s*route\("study", \{ scope \}\);/.test(src));
  check("styles exist for every new block",
    [".crit-pip", ".op-card", ".elab", ".leadsto", ".confuse-row", ".fg-track", ".how-claim", ".reveal-hint"]
      .every((c) => css.indexOf(c) >= 0));
  // the ad-blocker trap: never name a class `ad-…` (see CLAUDE.md)
  const newClasses = ["crit-row", "op-card", "elab", "leadsto", "lt-go", "confuse-row", "fg-col", "how-claim"];
  check("no new class is one an ad blocker hides", newClasses.every((c) => !/^ads?[-_]/.test(c)));
}

head("5b) the two readings of the review log");
{
  /* THE STATISTICS LIVE ON THE SIGNED-IN ACCOUNT PAGE, which needs a session token to reach — so the two
     builders are exercised HERE, as functions, and only their PLACEMENT is checked statically. That split
     is deliberate: what can go wrong in them is arithmetic and a threshold, and neither needs a browser. */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const S = { marker: "the reader's own progress object" };
  const M = new Function("esc", "revRead", "cardById", "cardLocalized", "CRIT_DAYS", "S",
    konst("const CURVE_MIN_ROWS = ") +
    src.slice(src.indexOf("const CURVE_BUCKETS = ["), src.indexOf("];", src.indexOf("const CURVE_BUCKETS = [")) + 3) +
    fn("forgettingCurveHTML") + fn("seenOnceIds") + konst("const SEEN_ONCE_MAX = ") + fn("seenOnceHTML") +
    "\nreturn { forgettingCurveHTML, seenOnceIds, seenOnceHTML };")(
      esc,
      (row) => ({ id: row[0], t: row[1], g: row[2], prevDays: row[4] / 1440 }),
      (id) => ({ id, answerText: "Term " + id }),
      (c) => c, 3, S);
  const DAY = 1440;
  const rows = [];
  // 12 reviews in each of two buckets, one bucket with a miss; and 3 reviews in a third, which is too few
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1].forEach((d, i) => rows.push(["a", 0, i === 0 ? 1 : 3, 3, d * DAY, 0, 250, 30]));
  for (let i = 0; i < 12; i++) rows.push(["b", 0, 3, 3, 20 * DAY, 0, 250, 30]);
  for (let i = 0; i < 3; i++) rows.push(["c", 0, 1, 3, 60 * DAY, 0, 250, 30]);
  const curve = M.forgettingCurveHTML({ revlog: rows });
  check("the curve is drawn from the reader's own rows", /rs-curve/.test(curve));
  check("a bucket with enough rows behind it is plotted", (curve.match(/fg-col/g) || []).length === 2, String((curve.match(/fg-col/g) || []).length));
  check("…and one with too few is left out rather than guessed at", curve.indexOf("1\u20133 months") < 0);
  check("the arithmetic is right — 11 of 12 correct reads 92%", /92%/.test(curve), curve.slice(0, 200));
  check("one plotted point is not a curve", M.forgettingCurveHTML({ revlog: rows.slice(0, 12) }) === "");
  check("an empty log draws nothing at all", M.forgettingCurveHTML({ revlog: [] }) === "");
  const prog = { cards: { a: { crit: ["d1"], last: 3 }, b: { crit: ["d1"], last: 1 }, c: { crit: ["d1", "d2"], last: 2 },
                          d: { crit: ["d1"], last: 2 }, e: { crit: [], last: 9 } }, suspended: {} };
  const once = M.seenOnceIds(prog);
  check("recalled-once counts exactly one separate day", once.join(",") === "b,d,a", once.join(","));
  check("…so a card at two days is not in it", once.indexOf("c") < 0);
  check("…nor one never recalled at all", once.indexOf("e") < 0);
  check("a suspended card is left out", M.seenOnceIds({ cards: prog.cards, suspended: { b: 1 } }).indexOf("b") < 0);
  const mineProg = Object.assign(S, prog);
  check("the card offers to study them, on your OWN page", /soStudy/.test(M.seenOnceHTML(mineProg)));
  check("…and a FRIEND's copy offers no button — it is a fact about them, not a session anybody else can start",
    !/soStudy/.test(M.seenOnceHTML(prog)));
  check("under three cards it says nothing rather than nagging",
    M.seenOnceHTML({ cards: { a: { crit: ["d1"], last: 1 } }, suspended: {} }) === "");
  check("both are placed in the statistics grid", /forgettingCurveHTML\(prog\)[\s\S]{0,80}seenOnceHTML\(prog\)/.test(src));
}

if (!process.env.FOLIO_SKIP_BROWSER) {
  (async () => {
    let chromium;
    try { chromium = require("playwright").chromium; }
    catch (e) { console.log("\n  (playwright not installed — sections 6+ skipped)"); done(); return; }
    const { watchErrors } = require("./test-noise.js");
    const FILE = "file://" + path.join(ROOT, "index.html");
    const browser = await chromium.launch({ executablePath: process.env.FOLIO_CHROMIUM || undefined });
    const page = await browser.newPage();
    const errs = watchErrors(page);
    const clearOverlays = () => page.evaluate(() => {
      document.querySelectorAll(".levelup-pop, .chest-pop, .chest-ov, .ach-pop, .page-help, .folio-tour").forEach((e) => e.remove());
    });
    /* Seeding has to land on the HOME page, and that is not automatic: a study session survives a
       reload (see STUDY_KEY), so reloading while the hash is still `#study` resumes the session instead
       of drawing the page every section below starts from. Clearing sessionStorage and the hash first is
       what makes each section independent of the one before it. */
    const seed = async (patch) => {
      await page.evaluate((p) => {
        const st = JSON.parse(localStorage.getItem("folio_v1") || "{}");
        Object.assign(st, p);
        localStorage.setItem("folio_v1", JSON.stringify(st));
        try { sessionStorage.clear(); } catch (e) { /* private mode */ }
        location.hash = "";
      }, patch);
      await page.reload(); await page.waitForTimeout(1200);
      await page.click("#b-tour-no").catch(() => {});
      await clearOverlays();
    };
    await page.goto(FILE); await page.waitForTimeout(1500);

    head("6) the first-session order picker");
    /* It is asked on a DECK, not on the pooled review — see orderAskEntry — so the session has to be
       started from the deck's own row on the home page rather than from the Daily study banner. */
    const studyDeck = async () => {
      const row = await page.$(".active-deck[data-review], [data-review]:not(.banner)");
      if (!row) return false;
      await row.click(); await page.waitForTimeout(750);
      return true;
    };
    await seed({ active: ["wh-evolution"], cards: {}, orderPicked: {}, confused: {} });
    check("a deck row is on the home page to study", await studyDeck());
    check("the first study of a deck asks how to study it", (await page.evaluate(() => location.hash)) === "#order");
    check("all three orders are offered (Eased in was removed, Oct 2026)", (await page.$$(".op-card")).length === 3);
    /* Dec 2026 (on request): the page introduces the collection first — difficulty ring, chips, decks, time,
       kinds — then the daily load and the order, a segmented control explained underneath, and Start. */
    check("the chosen order is explained in a real sentence, not a label",
      (await page.$eval("#oiOrderNote", (e) => e.textContent.length)) > 80);
    check("the current default is selected", (await page.$$(".op-card.on")).length === 1);
    check("it says how to change it later", /press(ing)? and hold/i.test(await page.$eval(".oi", (e) => e.textContent)));
    check("every section title is the one style (on request)", await page.$$eval(".oi-panel > h3", (hs) => hs.length >= 2 && hs.every((h) => h.classList.contains("oi-h")) &&
      new Set(hs.map((h) => { const c = getComputedStyle(h); return c.fontFamily + c.fontSize + c.fontWeight; })).size === 1));
    check("the introduction shows the cards by difficulty, and a daily load", !!(await page.$(".oi-ring")) && !!(await page.$("#oiN")) && !!(await page.$("#oiR")));
    check("and offers a way past it in one press", !!(await page.$("#opSkip")));
    await page.click("#opSkip"); await page.waitForTimeout(700);
    check("skipping goes straight to studying", (await page.evaluate(() => location.hash)) === "#study");
    await page.evaluate(() => (location.hash = "")); await page.waitForTimeout(600);
    await studyDeck();
    check("it is asked ONCE, not on every session", (await page.evaluate(() => location.hash)) === "#study");
    /* "the pooled daily review is never interrupted by it" was asserted here by pressing the banner; the
       banner starts nothing since Oct 2026 (on request) and no control reaches the pooled review, so the
       sections below start their sessions from the deck's own row, past the picker if it is asked. */
    const startStudy = async () => {
      await page.evaluate(() => (location.hash = "")); await page.waitForTimeout(600);
      await studyDeck();
      if (await page.$("#opSkip")) { await page.click("#opSkip"); await page.waitForTimeout(700); }
    };

    head("7) the difficulty order opens on the deck's easiest card, with no pretest first");
    await seed({ active: ["wh-evolution"], cards: {}, orderPicked: {} });
    await studyDeck();
    await page.click('.op-card[data-order="difficulty"]'); await page.click("#opGo"); await page.waitForTimeout(900);
    check("choosing the difficulty order starts studying at once — no twelve questions", (await page.evaluate(() => location.hash)) === "#study" && !!(await page.$(".question")));
    const first = await page.evaluate(() => {
      const node = (function find(list) { for (const n of list || []) { if (n.id === "wh-evolution") return n; const c = find(n.children); if (c) return c; } return null; })(window.COLLECTION_TREE.collections);
      const byId = new Map(window.CARD_DATA.map((c) => [c.id, c]));
      const ranks = (node ? node.cardIds : []).map((id) => (byId.get(id) || {}).difficulty || 99);
      const el = document.querySelector('[aria-label^="Difficulty "]');
      const m = el && /Difficulty (\d) of/.exec(el.getAttribute("aria-label"));
      return { shown: m ? +m[1] : null, easiest: Math.min.apply(null, ranks), label: el ? el.getAttribute("aria-label") : "" };
    });
    check("the first card dealt carries the deck's LOWEST difficulty rating", first.shown != null && first.shown === first.easiest, JSON.stringify(first));
    check("…and nothing was recorded before it", (await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("folio_v1")).cards || {}).length)) === 0);

    head("8) answer before revealing");
    await seed({ active: ["wh-evolution"], cards: {}, deckOpts: { "wh-evolution": { answerMode: "write" } },
                 orderPicked: { "review:all": "" }, settings: Object.assign({}, await page.evaluate(() => JSON.parse(localStorage.getItem("folio_v1")).settings), { attemptFirst: true }) });
    await startStudy();
    check("Reveal is held back", await page.$eval("#reveal-btn", (e) => e.disabled));
    check("Reveal is the only action", await page.locator("#actions button").count() === 1);
    check("the hint asks for a typed answer", await page.locator("#revealHint").textContent() === "Type your answer to reveal the card.");
    await page.keyboard.press("Space"); await page.waitForTimeout(250);
    check("Space does not get past it either", !(await page.$eval("#reveal", (e) => e.classList.contains("show"))));
    await page.keyboard.press("Enter"); await page.waitForTimeout(250);
    check("nor does Enter", !(await page.$eval("#reveal", (e) => e.classList.contains("show"))));
    await page.click(".question .blank-input");
    await page.type(".question .blank-input", "Stone Age");
    await page.waitForTimeout(200);
    check("typing anything opens it — an ATTEMPT, not the right answer", !(await page.$eval("#reveal-btn", (e) => e.disabled)));
    await page.click("#reveal-btn"); await page.waitForTimeout(500);
    check("a missed card draws no \"Not quite\" box (removed 2026-11-22)", !(await page.$(".miss-lead")));

    head("9) the confusion register, and an elaboration prompt on every card");
    await seed({ active: ["wh-evolution"], cards: {}, confused: {}, orderPicked: { "review:all": "" },
                 settings: Object.assign({}, await page.evaluate(() => JSON.parse(localStorage.getItem("folio_v1")).settings), { attemptFirst: false }) });
    await startStudy();
    const elab = [];
    for (let i = 0; i < 6; i++) {
      await clearOverlays();
      const f = await page.$(".question .blank-input");
      if (f) { await f.click(); await f.type("Stone Age"); }
      await page.click("#reveal-btn").catch(() => {});
      await page.waitForTimeout(280);
      elab.push((await page.$$(".elab")).length);
      await page.click('.grade[data-g="good"]').catch(() => {});
      await page.waitForTimeout(320);
    }
    check("at most one elaboration prompt is drawn per card", elab.every((n) => n <= 1), JSON.stringify(elab));
    /* EVERY CARD SINCE SEP 2026, on request — the per-session budget is gone (see elabPromptHTML): every
       card in this deck carries an authored `why`, so every revealed card draws its section. */
    check("every revealed card draws its Think-it-through section", elab.length > 0 && elab.every((n) => n === 1), JSON.stringify(elab));
    const conf = await page.evaluate(() => JSON.parse(localStorage.getItem("folio_v1")).confused || {});
    check("typing one card's answer into another's blank is recorded", Object.keys(conf).length > 0, JSON.stringify(conf));
    check("…and a repeated pair is counted, not just noted", Object.values(conf).some((n) => n >= 2), JSON.stringify(conf));
    await page.evaluate(() => (location.hash = "")); await page.waitForTimeout(700);
    check("the home page offers to drill the pair", !!(await page.$("#confuseRow")));
    await page.click("#confuseRow"); await page.waitForTimeout(700);
    check("and the drill is a real session", (await page.evaluate(() => location.hash)) === "#study" && !!(await page.$(".question")));

    head("10) the criterion, the causal strip and the explanation page");
    await seed({ active: ["wh-evolution"], cards: {}, orderPicked: { "review:all": "" } });
    await startStudy();
    await page.click("#reveal-btn"); await page.waitForTimeout(300);
    check("a card met for the first time shows no pips", (await page.$$(".crit-pip")).length === 0);
    await page.click('.grade[data-g="good"]'); await page.waitForTimeout(400);
    await clearOverlays();
    const crit = await page.evaluate(() => {
      const st = JSON.parse(localStorage.getItem("folio_v1"));
      return Object.values(st.cards || {}).map((c) => (c.crit || []).length);
    });
    check("a correct answer records one separate day", crit.length === 1 && crit[0] === 1, JSON.stringify(crit));
    await page.evaluate(() => (location.hash = "how")); await page.waitForTimeout(600);
    check("the explanation page names four beliefs to correct", (await page.$$(".how-claim")).length === 4);
    check("each says what Folio does about it", (await page.$$(".how-so")).length === 4);
    check("it is reachable from Settings", src.indexOf('id="howLink"') > 0 && /howLink[\s\S]{0,120}route\("how"\)/.test(src));

    head("11) the criterion row in the header, and Think it through");
    /* BOTH OF THESE ARE SILENT WHEN THEY BREAK. The pips moved out of `buildBack` and into the study
       card's header row: left in both places they are drawn twice, left in neither they simply are not
       there, and both read as a layout that was never touched. And the elaboration block is three
       authored questions with their answers behind buttons — a button wired to nothing still looks like
       a button, and an answer that starts revealed looks exactly like one the reader has just uncovered. */
    await seed({ active: ["wh-evolution"], cards: { "wh-015": { due: Date.now() - 86400000, ivl: 5, ease: 2.5,
                   status: "review", reps: 4, lapses: 0, first: "2026-01-01", crit: ["2026-01-01", "2026-01-02"],
                   seen: 4, last: 3 } }, orderPicked: { "review:all": "" } });
    await startStudy();
    const hd = await page.evaluate(() => {
      const qh = document.querySelector(".study-card .q-head");
      if (!qh) return { none: true };
      const mid = (e) => { const b = e.getBoundingClientRect(); return (b.left + b.right) / 2; };
      const cr = qh.querySelector(".crit-row");
      return { order: [...qh.children].map((e) => e.className.split(" ")[0]),
               pips: qh.querySelectorAll(".crit-pip").length,
               on: qh.querySelectorAll(".crit-pip.on").length,
               words: cr ? cr.innerText.replace(/\s+/g, " ").trim() : "",
               aria: cr ? cr.getAttribute("aria-label") : "",
               off: cr ? Math.abs(mid(cr) - mid(qh)) : 999,
               lines: Math.round(qh.getBoundingClientRect().height) };
    });
    check("the criterion row is in the study card's header", hd.pips === 3, JSON.stringify(hd));
    check("…between the question label and the difficulty stars",
      hd.order.join(",") === "q-lead,crit-row,card-stars", JSON.stringify(hd.order));
    check("…reading the days this card has actually been recalled on", hd.on === 2, String(hd.on));
    check("…and centred on the card rather than pushed off by the state dot", hd.off <= 1, String(hd.off));
    check("the header stays one line, counter and all", hd.lines < 26, String(hd.lines));
    check("the words are there on a desktop", /RECALLED ON 2 OF 3 DAYS/i.test(hd.words), hd.words);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    const ph = await page.evaluate(() => {
      const cr = document.querySelector(".study-card .q-head .crit-row");
      const l = cr && cr.querySelector(".crit-lbl");
      return { pips: cr ? cr.querySelectorAll(".crit-pip").length : 0,
               lbl: l ? getComputedStyle(l).display : "gone", aria: cr ? cr.getAttribute("aria-label") : "" };
    });
    check("on a phone the three dots stay", ph.pips === 3, JSON.stringify(ph));
    check("…and the words go, since the line has no room for them", ph.lbl === "none", JSON.stringify(ph));
    check("…with the whole sentence still on the row for a reader who cannot see dots",
      /Recalled on 2 of 3 separate days/.test(ph.aria || ""), ph.aria);
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.waitForTimeout(200);
    check("the row is NOT also drawn under the answer — one place, not two",
      (await page.$$(".reveal .crit-row")).length === 0);
    // reveal, stepping on until the session spends its one elaboration prompt on an authored card
    let why = null;
    for (let i = 0; i < 8 && !why; i++) {
      await clearOverlays();
      await page.click("#reveal-btn").catch(() => {});
      await page.waitForTimeout(320);
      why = await page.evaluate(() => {
        const e = document.querySelector('.elab[data-elab="why"]');
        if (!e) return null;
        const items = [...e.querySelectorAll(".elab-item")];
        return { kind: e.querySelector(".elab-kind").textContent,
                 qs: items.map((i) => (i.querySelector(".elab-q") || {}).textContent || ""),
                 tags: items.map((i) => i.tagName),
                 open: items.map((i) => !!i.open),
                 chev: items.map((i) => !!i.querySelector(".elab-chev")),
                 btns: [...e.querySelectorAll(".elab-show")].map((b) => b.textContent.trim()),
                 /* SHOWN IS `checkVisibility`, AND NEITHER OF THE TWO OBVIOUS PROBES WORKS. The answers
                    are no longer hidden by an attribute — Chrome wraps a closed `<details>`'s content in
                    a `::details-content` pseudo-element carrying `content-visibility:hidden`, so the
                    paragraph still HAS a layout box: `hidden` is false and `getClientRects()` returns 1
                    on an answer nobody can see. Measuring the item against its own summary fails too, an
                    `.elab-item` being 11px taller than its summary from its own padding and border alone.
                    `checkVisibility({contentVisibilityAuto:true})` answers it outright — verified in this
                    browser to be false closed and true open. */
                 shown: items.map((i) => {
                   const a = i.querySelector(".elab-a");
                   return !!a && a.checkVisibility({ contentVisibilityAuto: true, opacityProperty: true, visibilityProperty: true });
                 }),
                 answered: [...e.querySelectorAll(".elab-a")].map((a) => a.textContent.trim().length) };
      });
      if (why) break;
      await page.click('.grade[data-g="good"]').catch(() => {});
      await page.waitForTimeout(320);
    }
    check("a card with authored questions draws the Think it through block", !!why);
    if (why) {
      check("it reads THREE why-questions about the answer term", why.qs.length === 3, JSON.stringify(why.qs));
      check("…each a real question, not a statement", why.qs.every((q) => /\?$/.test(q.trim())), JSON.stringify(why.qs));
      check("…and no two of them are the same", new Set(why.qs).size === 3);
      /* A CHEVRON, NOT A BUTTON (Sep 2026, on request) — see elabPromptHTML. Each item is a native
         `<details>` whose whole question row is the summary, so the disclosure semantics come from the
         platform and there is no `.elab-show` on an ordinary card at all: the assertion that there is
         NONE is what would catch the button quietly coming back. */
      check("each question is a fold with a chevron behind it",
        why.tags.join(",") === "DETAILS,DETAILS,DETAILS" && why.chev.every(Boolean),
        JSON.stringify({ tags: why.tags, chev: why.chev }));
      check("…and no Show answer button anywhere in it", why.btns.length === 0, JSON.stringify(why.btns));
      check("*** every answer starts CLOSED — an uncovered one is not a self-check ***",
        !why.open.some(Boolean) && !why.shown.some(Boolean),
        JSON.stringify({ open: why.open, shown: why.shown }));
      check("…and each really carries a paragraph rather than an empty box",
        why.answered.every((n) => n > 40), JSON.stringify(why.answered));
      await page.click(".elab .elab-item:nth-of-type(2) .elab-qrow");
      await page.waitForTimeout(260);
      const read = () => page.evaluate(() => ({
        open: [...document.querySelectorAll(".elab-item")].map((i) => !!i.open),
        // `checkVisibility`, for the reason in the note beside `shown` above
        shown: [...document.querySelectorAll(".elab-item")].map((i) => {
          const a = i.querySelector(".elab-a");
          return !!a && a.checkVisibility({ contentVisibilityAuto: true, opacityProperty: true, visibilityProperty: true }); }),
      }));
      const after = await read();
      check("opening one reveals ITS answer and nobody else's",
        after.open.join(",") === "false,true,false" && after.shown.join(",") === "false,true,false",
        JSON.stringify(after));
      /* AND IT CLOSES AGAIN, which the button deliberately would not: a chevron is the mark that says
         there are two states, and a fold that will not fold is the one thing it must not be. */
      await page.click(".elab .elab-item:nth-of-type(2) .elab-qrow");
      await page.waitForTimeout(260);
      const shut = await read();
      check("…and closes again — a chevron that will not close is not a chevron",
        !shut.open.some(Boolean) && !shut.shown.some(Boolean), JSON.stringify(shut));
    }

    check("no console or page errors throughout", errs.length === 0, errs.slice(0, 4).join(" | "));
    await browser.close();
    done();
  })().catch((e) => { console.error(e); process.exit(1); });
} else { done(); }

function done() {
  console.log("\n" + pass + " passed, " + fail + " failed\n");
  process.exit(fail ? 1 : 0);
}
