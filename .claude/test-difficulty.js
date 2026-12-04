#!/usr/bin/env node
// Regression test for CARD DIFFICULTY and the minigames' pool filter (Aug 2026).
//
//   node .claude/test-difficulty.js
//
// No browser and no dependencies: the rule is arithmetic over the shipped data plus a few structural
// reads of app.js, which is the shape `test-date-line.js` and `test-scheduler.js` use. Everything below
// fails SILENTLY on the page, which is the whole reason the file exists — a wrongly-filtered game still
// deals a puzzle, still scores it and still turns the tile gold.
//
//  1. EVERY SHIPPED CARD IS RATED, 1–5. An unrated card is treated as too obscure for the games, so one
//     that arrives without a rating simply stops appearing in them — no error, no gap, nothing on screen.
//     add-card.js refuses one, and this is what says the refusal is still working over the whole corpus.
//
//  2. THE BAR IS READ FROM ONE PLACE. `GAME_MAX_DIFFICULTY` lives in app.js and `add-card-difficulty.js`
//     greps it rather than restating it; if that grep ever stops matching, the tool's coverage report and
//     the site's filter start describing different pools while both look right.
//
//  3. EVERY CARD-FED GAME GOES THROUGH `gameCardIdSet()`. This is the assertion that matters most and the
//     only one that can catch a sixth game added later reaching for `availableCardIdSet` out of habit:
//     that game would quietly deal `qa-si-re-u` and nobody would find out from a test.
//
//  4. THE FILTERED POOL CAN STILL DEAL. A filter that starves a game is the opposite failure and just as
//     quiet — the game shows its "Coming soon" placard, which looks like content that has not been written
//     rather than content that has been filtered away.
//
//  5. STUDY IS UNTOUCHED. The point of the feature is that obscure cards are still studied; if the study
//     path ever picked up the game filter, a reader's deck would silently shrink to 58 of 409 cards.
//
//  6. THE RATING SURVIVES A ROUND TRIP. `serializeCardData` is what the in-app editor's auto-save writes
//     data.js with, so a serializer that forgot `difficulty` would strip all 409 ratings from the file on
//     the next admin keystroke — every game's pool silently becoming empty.
//
//  7. THE WHAT YEAR? POOL. That game stopped drawing from the cards in Aug 2026 and has its own event
//     file; a year with fewer than five events is skipped in silence, and an entry carrying markup renders
//     its own tags because the clue list escapes.
//
//  8. TERMS THAT DO NOT HAPPEN AT A TIME stay out of Timeline (`card.undatable`, Aug 2026, on a bug
//     report about `human evolution` being ordered at the ape split). Both directions fail silently and
//     look identical from the other's side: a flag that stops being read puts a river back in a
//     chronological puzzle, and a flag applied too widely empties the game of the terms it is for — so
//     this asserts that the filter is on Timeline's pool AND on no other game's, that the flagged cards
//     really are flagged, and that what is left can still deal.
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const APP = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");

let pass = 0, fail = 0;
function ok(cond, what, detail) {
  if (cond) { pass++; console.log("ok    " + what + (detail ? "  " + detail : "")); }
  else { fail++; console.log("FAIL  " + what + (detail ? "  " + detail : "")); }
}

global.window = {};
require(path.join(ROOT, "data.js"));
require(path.join(ROOT, "whatyear.js"));
const CARDS = global.window.CARD_DATA;
const TREE = global.window.COLLECTION_TREE;
const EVENTS = global.window.WHATYEAR;

// ---- the constants, read out of app.js so this file cannot drift from the site ----
console.log("-- the scale --");
const grab = (re, what) => { const m = re.exec(APP); ok(!!m, what); return m; };
const mMin = grab(/const CARD_DIFFICULTY_MIN = (\d+), CARD_DIFFICULTY_MAX = (\d+);/, "app.js declares the 1–5 range");
const mBar = grab(/const GAME_MAX_DIFFICULTY = (\d+);/, "app.js declares GAME_MAX_DIFFICULTY");
const MIN = mMin ? +mMin[1] : 1, MAX = mMin ? +mMin[2] : 5, BAR = mBar ? +mBar[1] : 2;
ok(MIN === 1 && MAX === 5, "the scale is 1–5", MIN + "–" + MAX);
ok(BAR >= MIN && BAR < MAX, "the games' bar sits inside the scale and excludes something", "<= " + BAR);
// every rung is named, or the editor's picker and the tools' help print bare numbers
const labels = /const CARD_DIFFICULTY_LABELS = \{([^}]*)\}/.exec(APP);
ok(!!labels && [1, 2, 3, 4, 5].every((n) => new RegExp("\\b" + n + ":").test(labels[1])), "every rung of the scale is named in app.js");

// the batch tool reads the bar rather than restating it — the two can never describe different pools
const TOOL = fs.readFileSync(path.join(__dirname, "add-card-difficulty.js"), "utf8");
const toolRe = /const m = \/const GAME_MAX_DIFFICULTY = \(\\d\+\);\/\.exec/;
ok(toolRe.test(TOOL), "add-card-difficulty.js greps the bar out of app.js rather than restating it");
{
  const m = /const GAME_MAX_DIFFICULTY = (\d+);/.exec(APP);
  ok(!!m && +m[1] === BAR, "…and that grep still matches", "found " + (m ? m[1] : "nothing"));
}

// ---- 1. every shipped card is rated ----
console.log("\n-- the corpus --");
const unrated = CARDS.filter((c) => !Number.isInteger(c.difficulty));
ok(!unrated.length, "every shipped card carries a difficulty",
  unrated.length ? unrated.slice(0, 8).map((c) => c.id).join(", ") + (unrated.length > 8 ? " …+" + (unrated.length - 8) : "") : CARDS.length + " cards");
const outOfRange = CARDS.filter((c) => Number.isInteger(c.difficulty) && (c.difficulty < MIN || c.difficulty > MAX));
ok(!outOfRange.length, "no rating falls outside the scale", outOfRange.map((c) => c.id + ":" + c.difficulty).slice(0, 6).join(", "));

const dist = {}; for (let i = MIN; i <= MAX; i++) dist[i] = 0;
CARDS.forEach((c) => { if (Number.isInteger(c.difficulty)) dist[c.difficulty]++; });
console.log("      distribution  " + Object.entries(dist).map(([k, n]) => k + ":" + n).join("  "));
/* A scale on which everything is a 3 is a scale nobody used. This is deliberately loose — it is a smell
   test, not an editorial rule — but a corpus where one rung holds 95% of the cards has stopped rating. */
const most = Math.max(...Object.values(dist));
ok(most < CARDS.length * 0.9, "the scale is actually used rather than collapsed onto one rung",
  "largest rung holds " + Math.round((most / CARDS.length) * 100) + "%");
ok(Object.values(dist).filter((n) => n > 0).length >= 4, "at least four of the five rungs are in use");

// ---- 2. the pool ----
const easy = CARDS.filter((c) => Number.isInteger(c.difficulty) && c.difficulty <= BAR);
console.log("      minigame pool " + easy.length + " of " + CARDS.length + " cards");
ok(easy.every((c) => c.difficulty <= BAR), "nothing above the bar is in the pool");

// ---- 3. every card-fed game goes through gameCardIdSet ----
console.log("\n-- the wiring --");
ok(/function gameCardIdSet\(\)/.test(APP), "app.js defines gameCardIdSet()");
/* Read each game's pool function out of app.js and check which set it asks for. A game reaching for
   `availableCardIdSet` is a game dealing the whole corpus — which is exactly what every one of them did
   before this feature, so it is the regression to expect. */
function poolBody(name, endAt) {
  const i = APP.indexOf("function " + name + "(");
  if (i < 0) return null;
  const j = APP.indexOf(endAt, i);
  return j < 0 ? APP.slice(i, i + 2000) : APP.slice(i, j);
}
/* THE CROSSWORD LEFT THIS TABLE IN SEP 2026, on the request that it stop using card questions as clues:
   its pool is `crossword.js` now, so there is no card for the difficulty bar to filter and asserting it
   draws through `gameCardIdSet()` would be asserting a rule that no longer applies to it. What replaces
   that assertion is the pair below — it draws from the bank, and it no longer reaches for the cards —
   which is exactly the shape What year? took when it stopped sharing Timeline's pool. */
const FED = [
  ["buildChallengeQuestions", "return chosen.map", "Multiple Choice"],
  ["chronoPool", "function hashStr", "Timeline"],
  ["whoIsThisPool", "function whoIsThisPeople", "Who is this? (answers)"],
  ["whoIsThisPeople", "function whoIsThisDecoys", "Who is this? (decoys)"],
];
for (const [fn, end, label] of FED) {
  const body = poolBody(fn, end);
  ok(!!body, label + ": " + fn + " found in app.js");
  if (!body) continue;
  ok(/gameCardIdSet\(\)/.test(body), label + " draws from gameCardIdSet()");
  ok(!/availableCardIdSet\(\)/.test(body), label + " does NOT draw the unfiltered set");
}
/* THE PICTURE ROUND LEFT THIS TABLE IN SEP 2026, on the request that it use artefact pictures alone, and
   half of it came back in Sep 2026 on the request that the artworks appear there too. The rule it is held
   to is therefore no longer "it does not draw from the cards" — that assertion would now pass for the
   wrong reason — but the narrower one the two requests together make: it draws from the artefacts AND
   from the ARTWORK cards, whose picture IS their own answer (`cardArtSpec`), and from nothing else. A
   card's or a term's ordinary illustration DEPICTS nothing in particular — a flag under a country, a
   hand-axe under `Acheulean` — and that is what must not come back.
   IT DELIBERATELY DOES NOT GO THROUGH `gameCardIdSet()`, which is the difficulty door: that bar exists
   because the games behind it deal a term cold with nothing on screen, where here the picture is on
   screen and the answer is one of four. The artefact half has no rating to filter on either, so filtering
   one half and not the other would deal two kinds of round. */
{
  const body = poolBody("picturePool", "function dailyPictureRounds");
  ok(!!body && /artefactsMerged\(\)/.test(body), "Picture round draws from artefactsMerged()");
  ok(!!body && /cardArtSpec\(/.test(body) && /availableCardIdSet\(\)/.test(body), "…and from the artwork cards beside them");
  ok(!!body && !/gameCardIdSet\(\)/.test(body), "Picture round does not go through the difficulty door");
  ok(!!body && !/threadEasyKeys\(\)/.test(body) && !/glossImage\(/.test(body), "Picture round does not draw from the glossary");
}
/* …and the other side of that pair: an ARTWORK card is out of every game `gameCardIdSet` feeds, for the
   reason a map card is — those games deal the question cold, and this question is a picture. */
{
  const m = /function gameCardIdSet\(\)\s*\{[\s\S]*?\n  \}/.exec(APP);
  ok(!!m && /!cardArtSpec\(c\)/.test(m[0]), "gameCardIdSet keeps artwork cards out of the card-fed games");
}
/* Timeline and What year? once shared `chronoPool`. What year? has its own pool now, so the assertion is
   that it no longer reaches for the cards at all — a silent reversion would bring back a game that asks
   about the same year every day. */
{
  const body = poolBody("dailyWhatYear", "PAGES.whatyear");
  ok(!!body && /wyPool\(\)/.test(body), "What year? draws from wyPool()");
  ok(!!body && !/chronoPool\(\)/.test(body), "What year? no longer draws from the cards");
}
/* …and the crossword, for the same reason and in the same shape (Sep 2026). A silent reversion here
   would bring back a grid clued with 28-word cloze sentences carrying `<span class="blank">` markup. */
{
  const body = poolBody("xwPool", "/* The layout search");
  ok(!!body && /window\.CROSSWORD/.test(body), "Crossword draws from window.CROSSWORD");
  ok(!!body && !/gameCardIdSet\(\)/.test(body) && !/CARDS\.forEach/.test(body), "Crossword no longer draws from the cards");
}
{
  // …and the bank itself is really there and really usable, which no regex over app.js can say
  const w = {};
  new Function("window", require("fs").readFileSync(require("path").join(ROOT, "crossword.js"), "utf8"))(w);
  ok(Array.isArray(w.CROSSWORD) && w.CROSSWORD.length >= 120, "the crossword bank is loaded  " + (w.CROSSWORD || []).length + " entries");
  const bad = (w.CROSSWORD || []).filter((e) => !/^[A-Z]{4,11}$/.test(String(e && e.a)) || !String(e && e.c).trim() || /[<>&]/.test(String(e.c)));
  ok(!bad.length, "every bank entry is one 4-11 letter answer with a markup-free clue" + (bad.length ? "  " + JSON.stringify(bad[0]) : ""));
  const seen = new Set(), dup = (w.CROSSWORD || []).filter((e) => { const k = String(e.a); if (seen.has(k)) return true; seen.add(k); return false; });
  ok(!dup.length, "no two bank entries share an answer" + (dup.length ? "  " + dup[0].a : ""));
  // a clue that contains its own answer is a clue already solved
  const gives = (w.CROSSWORD || []).filter((e) => new RegExp("\\b" + e.a + "\\b", "i").test(String(e.c)));
  ok(!gives.length, "no clue names its own answer" + (gives.length ? "  " + gives[0].a : ""));
}

// ---- 4. the filtered pool can still deal ----
console.log("\n-- can each game still deal? --");
const sy = (() => {
  const a = APP.indexOf("const DEEP_MAG = {"), b = APP.indexOf("// start year of a card's answer term");
  const { cardYears } = new Function(APP.slice(a, b) + "\nreturn { cardYears };")();
  return (c) => { const y = cardYears(c); return y.length ? Math.min(...y) : null; };
})();

const answers = new Set(easy.map((c) => c.answerText).filter(Boolean));
ok(answers.size >= 4, "Multiple Choice can fill a round", answers.size + " distinct answers (needs the correct one + 3 decoys)");
ok(easy.length >= 5, "Multiple Choice has five cards to ask about", easy.length + " cards");

/* Timeline's pool is the easy cards MINUS the ones whose term does not happen at a time — see section 8.
   Measured against `easy` alone this would go on passing on a day the flag had swallowed the game. */
const datable = easy.filter((c) => !c.undatable);
const years = new Set(datable.map(sy).filter((y) => y != null));
ok(years.size >= 5, "Timeline can order five different years", years.size + " distinct years");

const XW_MIN = +(/const XW_MIN_LEN = (\d+), XW_MAX_LEN = (\d+);/.exec(APP) || [])[1] || 4;
const XW_MAX = +(/const XW_MIN_LEN = (\d+), XW_MAX_LEN = (\d+);/.exec(APP) || [])[2] || 11;
const XW_N = +(/const XW_ENTRIES = (\d+);/.exec(APP) || [])[1] || 9;
const xwNorm = (s) => String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z]/g, "");
const xwSeen = new Set();
easy.forEach((c) => {
  const raw = String(c.answerText || "").trim();
  if (!raw || /\s/.test(raw)) return;
  const w = xwNorm(raw);
  if (w.length >= XW_MIN && w.length <= XW_MAX) xwSeen.add(w);
});
/* A grid needs more candidates than it has slots or the layout search has nothing to choose between and
   the same grid comes round every few days — which is what happened when the filter first landed and the
   draw cap stopped sampling. Twice the entry count is the floor this asserts. */
ok(xwSeen.size >= XW_N * 2, "the Crossword has a real choice of entries",
  xwSeen.size + " usable words for a " + XW_N + "-entry grid");

const withImage = easy.filter((c) => c.image && c.image.src).length;
ok(withImage > 0, "the Picture round still has illustrated cards in the pool", withImage + " cards");

// ---- 5. study is untouched ----
console.log("\n-- study is untouched --");
/* The rule is that every card is studiable at every rating. `availableCardIdSet` is what the review, the
   deck rows and the card of the day all read, so the assertion is that it knows nothing about difficulty. */
// end the slice at the COMMENT above gameCardIdSet, not at the function: that comment is about the
// difficulty filter, so including it makes this assertion pass on its own explanation
const availBody = poolBody("availableCardIdSet", "/* THE CARDS A MINIGAME MAY DEAL");
ok(!!availBody && !/difficult/i.test(availBody), "availableCardIdSet knows nothing about difficulty");
const hardStudiable = CARDS.filter((c) => c.difficulty > BAR).length;
ok(hardStudiable > 0 && hardStudiable + easy.length === CARDS.length,
  "every card above the bar is still in the corpus", hardStudiable + " cards study-only");
// the tree is the study path's own source and must still hold every card, rated or not
const inTree = new Set();
(function walk(n) { (n.cardIds || []).forEach((i) => inTree.add(i)); (n.children || []).forEach(walk); })({ children: TREE.collections });
const missing = CARDS.filter((c) => !inTree.has(c.id) && c.difficulty > BAR).length;
ok(missing === 0 || inTree.size > easy.length, "the decks still carry the obscure cards", inTree.size + " ids in the tree");

// ---- 6. the rating survives a serializer round trip ----
console.log("\n-- the round trip --");
const ser = poolBody("serializeCardData", "const countIds = (node)");
ok(!!ser && /o\.difficulty = /.test(ser), "serializeCardData emits difficulty (an admin auto-save would otherwise strip every rating)");
ok(/CARD_BY_ID\[id\]\.difficulty = p\.difficulty;/.test(APP), "revertCard restores the rating with the rest of the card");
ok(!!ser && /o\.undatable = /.test(ser), "serializeCardData emits undatable (an admin auto-save would otherwise strip every flag)");
ok(/CARD_BY_ID\[id\]\.undatable = p\.undatable;/.test(APP), "revertCard restores the flag with the rest of the card");

// add-card.js refuses an unrated card
const ADD = fs.readFileSync(path.join(__dirname, "add-card.js"), "utf8");
ok(/Number\.isInteger\(card\.difficulty\)/.test(ADD), "add-card.js refuses a new card with no difficulty");
{
  const m = /const DIFF_MIN = (\d+), DIFF_MAX = (\d+);/.exec(ADD);
  ok(!!m && +m[1] === MIN && +m[2] === MAX, "…on the same 1–5 scale app.js declares", m ? m[1] + "–" + m[2] : "not found");
}

/* The batch tool validates the WHOLE batch before writing anything — a half-applied batch is worse than a
   refused one — so a bad rating must leave data.js untouched. Run it for real and compare the bytes. */
const dataPath = path.join(ROOT, "data.js");
const before = fs.readFileSync(dataPath);
const tmp = path.join(require("os").tmpdir(), "folio-diff-bad-" + process.pid + ".json");
fs.writeFileSync(tmp, JSON.stringify({ cards: { [CARDS[0].id]: 2, "no-such-card-xyz": 3, [CARDS[1].id]: 9 } }));
const r = require("child_process").spawnSync(process.execPath, [path.join(__dirname, "add-card-difficulty.js"), tmp], { encoding: "utf8" });
fs.unlinkSync(tmp);
ok(r.status !== 0, "add-card-difficulty.js refuses a batch with a bad id or an out-of-range rating");
ok(/no such card/.test(r.stderr) && /not an integer/.test(r.stderr), "…and says which entries were wrong");
ok(Buffer.compare(before, fs.readFileSync(dataPath)) === 0, "…and wrote nothing at all");

// ---- 7. the What year? event pool ----
console.log("\n-- the What year? pool --");
const WY_N = +(/const WY_EVENTS = (\d+),/.exec(APP) || [])[1] || 5;
ok(Array.isArray(EVENTS) && EVENTS.length > 0, "whatyear.js ships an event pool", EVENTS.length + " events");
const shape = EVENTS.filter((x) => !x || typeof x.y !== "number" || typeof x.e !== "string" || !x.e.trim());
ok(!shape.length, "every entry is { y: <number>, e: <sentence> }", shape.length ? JSON.stringify(shape[0]) : "");
const byYear = new Map();
EVENTS.forEach((x) => { const a = byYear.get(x.y) || []; a.push(x.e); byYear.set(x.y, a); });
const usable = [...byYear.entries()].filter(([, a]) => a.length >= WY_N);
const short = [...byYear.entries()].filter(([, a]) => a.length < WY_N);
/* A year short of WY_EVENTS is dropped in silence — the game never picks it and nothing says why — so a
   half-finished year reads as a year nobody added. */
ok(!short.length, "every year in the pool has at least " + WY_N + " events",
  short.length ? short.map(([y, a]) => y + " has " + a.length).join(", ") : usable.length + " years");
ok(usable.length >= 10, "the pool covers at least ten days before a year repeats", usable.length + " years");
/* Dec 2026, on request: a round's five events name five different states, so every entry lists the states it
   names in `s`, and every year must hold at least one set of five whose lists share no name — a year that
   cannot is never dealt, in silence (wyDisjoint). */
const noS = EVENTS.filter((x) => !Array.isArray(x.s) || x.s.some((k) => typeof k !== "string" || !k.trim()));
ok(!noS.length, "every entry lists the states it names in `s`", noS.length ? noS[0].e : "");
const disjointFive = (a) => { const used = new Set(), pick = []; const go = (i) => { if (pick.length === WY_N) return true; for (let j = i; j < a.length; j++) { const s = a[j].s || []; if (s.some((k) => used.has(k))) continue; s.forEach((k) => used.add(k)); pick.push(a[j]); if (go(j + 1)) return true; pick.pop(); s.forEach((k) => used.delete(k)); } return false; }; return go(0); };
const byYearFull = new Map();
EVENTS.forEach((x) => { const a = byYearFull.get(x.y) || []; a.push(x); byYearFull.set(x.y, a); });
const noSet = [...byYearFull.entries()].filter(([, a]) => !disjointFive(a)).map(([y]) => y);
ok(!noSet.length, "every year holds five events from five different states", noSet.join(", "));
/* A duplicated sentence inside one year would let the day's five contain the same clue twice — the game
   draws five at random from the year and has no reason to look for it. Across years it is just as wrong:
   the same event cannot have happened twice. */
const dupe = (() => {
  const seen = new Map();
  return EVENTS.filter((x) => { const k = x.e.toLowerCase(); const had = seen.has(k); seen.set(k, 1); return had; });
})();
ok(!dupe.length, "no event appears twice in the pool", dupe.length ? dupe[0].e : "");
// the clue list renders through esc(), so markup would print as its own tags
const markup = EVENTS.filter((x) => /[<>]/.test(x.e));
ok(!markup.length, "no entry carries markup", markup.length ? markup[0].e : "");
// an entry naming its own year hands the reader the answer
const gives = EVENTS.filter((x) => new RegExp("\\b" + Math.abs(x.y) + "\\b").test(x.e));
ok(!gives.length, "no entry names the year it is asking about", gives.length ? gives[0].e : "");
// …and every entry is one sentence, since the list is one line per clue
const multi = EVENTS.filter((x) => /[.!?]\s+[A-Z]/.test(x.e.replace(/\b([A-Z])\.\s/g, "$1 ")));
ok(!multi.length, "every entry is a single sentence", multi.length ? multi[0].e : "");
const noStop = EVENTS.filter((x) => !/[.!?]$/.test(x.e.trim()));
ok(!noStop.length, "…and ends on a full stop", noStop.length ? noStop[0].e : "");
// whatyear.js is a lazy bundle since Nov 2026 (docs/eager-path.md): small, off the eager path, registered in DATA_BUNDLES
const wySize = fs.statSync(path.join(ROOT, "whatyear.js")).size;
ok(wySize < 120 * 1024, "whatyear.js stays small", Math.round(wySize / 1024) + " KB");
ok(!/<script src="whatyear\.js"><\/script>/.test(fs.readFileSync(path.join(ROOT, "index.html"), "utf8")) &&
  /whatyear: \{ files: \["whatyear\.js"\] \}/.test(fs.readFileSync(path.join(ROOT, "app.js"), "utf8")),
  "whatyear.js is the lazy `whatyear` bundle, not an eager script");

// ---- 8. terms that do not happen at a time ----
console.log("\n-- terms with no single date --");
const flagged = CARDS.filter((c) => c.undatable);
console.log("      flagged " + flagged.length + " of " + CARDS.length + " cards  |  " +
  flagged.filter((c) => Number.isInteger(c.difficulty) && c.difficulty <= BAR).length + " of them inside the games' pool");
ok(/function cardUndatable\(/.test(APP), "app.js defines cardUndatable()");
const badType = CARDS.filter((c) => "undatable" in c && c.undatable !== true);
ok(!badType.length, "the flag is only ever written as true, never as a note or a falsy leftover",
  badType.map((c) => c.id + ":" + JSON.stringify(c.undatable)).join(", "));
ok(flagged.length > 0, "the corpus carries the flag at all", flagged.map((c) => c.answerText).slice(0, 4).join(", ") + " …");

/* The filter is on TIMELINE and on nothing else. The other games ask what a term IS, which a process
   answers perfectly well — so a `cardUndatable` appearing in one of their pools has narrowed a game for a
   reason that does not apply to it, and nothing on screen would say so. */
{
  const chrono = poolBody("chronoPool", "function hashStr");
  ok(!!chrono && /cardUndatable\(/.test(chrono), "Timeline's pool skips the undatable terms");
  for (const [fn, end, label] of FED) {
    if (fn === "chronoPool") continue;
    const body = poolBody(fn, end);
    ok(!!body && !/cardUndatable\(/.test(body), label + " does NOT apply Timeline's date filter");
  }
}
/* The deck's own chronological order is untouched: `human evolution` still files at 8 Mya among its
   neighbours, which is where a reader studying it expects to meet it. Only the game refuses to ask WHEN. */
{
  const body = poolBody("cardStartYear", "// years bounding a card's historical era");
  ok(!!body && !/undatable/i.test(body), "cardStartYear knows nothing about the flag (the deck's order is unchanged)");
}
// the reported card itself, by name — the example the rule was written from
{
  const he = CARDS.find((c) => c.id === "wh-004");
  ok(!!he && he.undatable === true, "human evolution — the card this was reported about — is flagged");
  ok(!!he && sy(he) != null, "…and still carries a sort year, so its place in the deck is unaffected",
    he ? String(sy(he)) : "");
}
// and the two named in the Sep 2026 request that widened it to every abstract term the games can reach
for (const [id, name] of [["gr-984", "divination"], ["ww2-128", "sphere of influence"]]) {
  const c = CARDS.find((x) => x.id === id);
  ok(!!c && c.undatable === true, name + " — named in the request — is flagged");
}
// and add-card.js refuses a game-reachable card of a usually-timeless kind that has not decided
ok(/TIMELESS_KINDS/.test(fs.readFileSync(path.join(__dirname, "add-card.js"), "utf8")), "add-card.js makes a timeless-kind card state its Timeline decision");
/* A flag applied too widely is the opposite failure and just as quiet: the game falls back to a placard
   that reads as content nobody has written. Five distinct years is what a round needs; the floor here is
   well above it so that a batch which starts flagging conventional onsets fails before a reader meets it. */
ok(datable.length >= 40, "the Timeline pool is still comfortably larger than a round",
  datable.length + " datable cards of " + easy.length + " in the games' pool");

// the batch tool refuses a flag with no reasoning behind it, and writes nothing when it does
{
  const MARK = fs.readFileSync(path.join(__dirname, "mark-undatable.js"), "utf8");
  ok(/GAME_MAX_DIFFICULTY = \(\\d\+\)/.test(MARK), "mark-undatable.js greps the games' bar out of app.js rather than restating it");
  const before2 = fs.readFileSync(dataPath);
  const tmp2 = path.join(require("os").tmpdir(), "folio-undatable-bad-" + process.pid + ".json");
  fs.writeFileSync(tmp2, JSON.stringify({ undatable: { [CARDS[0].id]: "too short" } }));
  const r2 = require("child_process").spawnSync(process.execPath, [path.join(__dirname, "mark-undatable.js"), tmp2], { encoding: "utf8" });
  fs.unlinkSync(tmp2);
  ok(r2.status !== 0, "mark-undatable.js refuses a flag with no reason behind it");
  ok(Buffer.compare(before2, fs.readFileSync(dataPath)) === 0, "…and wrote nothing at all");
}

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
