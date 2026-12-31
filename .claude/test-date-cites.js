#!/usr/bin/env node
// Regression test for the DATE LINE'S CITATIONS — the footnote markers each row of a card's date line
// passes to its derivative questions (`dateLineCites` / `derivativeCitesHTML` in app.js, the "DATE LINE CITATIONS" block).
//
//   node .claude/test-date-cites.js            # the checks, and the count of rows still uncited
//   node .claude/test-date-cites.js --list     # also writes every uncited row to date-cites-uncited.txt
//                                              # in the scratch directory given by $SCRATCH (else cwd)
//
// What it guards:
//  1. The markers are DERIVED AT RENDER TIME and never stored: no shipped `answerDate` holds a `sup.fn`.
//     A stored marker would print as a bare number on every surface without a source list.
//  2. The derivation keeps working on the real corpus: a row cites only numbers that exist in the card's
//     source list, the worked examples cite what their background cites, and the number of rows left
//     uncited never RISES above the ceiling below (lower it when content work closes rows).
//  3. buildBack uses the tested row's citations on derivative answers.
//
// No browser: the block is sliced out of app.js by its markers and run against the real corpus through
// card-io (data.js alone has empty abstracts and no sources, and would report everything uncited).
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const { loadCards } = require("./card-io.js");

// rows a background sentence or a source cannot vouch for: these need a source found by hand
const UNCITED_CEILING = 1553;   // Dec 2026: 32 rows of the in-701–800 batch closed; five new rows stay (astro-112 Orbital period and Circumference, the births/death of in-646, in-717, in-734 — no sentence or source title on those cards states them)

const src = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
const a = src.indexOf("const DATE_CITE_STOP = ");
const e = src.indexOf("/* ---------- END DATE LINE CITATIONS ---------- */");
if (a < 0 || e < 0) { console.error("could not find the DATE LINE CITATIONS block in app.js"); process.exit(1); }
const { dateLineCites, dateLineRowCites, derivativeCitesHTML } = new Function("cardSources",
  src.slice(a, e) + "\nreturn { dateLineCites, dateLineRowCites, derivativeCitesHTML };")((c) => (c && c.sources) || []);

let pass = 0, fail = 0;
function ok(cond, what, detail) {
  if (cond) { pass++; console.log("ok    " + what + (detail ? "  " + detail : "")); }
  else { fail++; console.log("FAIL  " + what + (detail ? "  " + detail : "")); }
}

const { cards } = loadCards();
const dated = cards.filter((c) => c.answerDate);

console.log("-- nothing stored --");
const stored = dated.filter((c) => /<sup class="fn"/.test(c.answerDate));
ok(!stored.length, "no answerDate stores a footnote marker", stored.slice(0, 5).map((c) => c.id).join(" "));
ok(src.includes("html += derivativeCitesHTML(c, question)"), "buildBack attaches the tested fact's citations");

console.log("-- the corpus --");
let rows = 0, bad = 0;
const how = {}, uncited = [];
dated.forEach((c) => {
  const n = (c.sources || []).length;
  // Count the citations the reader sees, including an editor’s explicit
  // dateCites. Check the stored indexes too, before the renderer filters them.
  if (c.dateCites?.some(row => row?.some(x => !Number.isInteger(x) || x < 1 || x > n))) bad++;
  dateLineRowCites(c, c.answerDate).forEach((r) => {
    rows++;
    how[r.how || "uncited"] = (how[r.how || "uncited"] || 0) + 1;
    if (r.nums.some((x) => !(x >= 1 && x <= n))) bad++;
    if (!r.nums.length) uncited.push(c.id + "\t" + r.label + "\t" + r.value.replace(/<[^>]+>/g, ""));
  });
});
console.log("      " + dated.length + " cards with a date line, " + rows + " rows: " + JSON.stringify(how));
ok(rows > 20000, "the date lines parse into rows", String(rows));
ok(!bad, "every cited number is inside the card's source list", String(bad));
ok(uncited.length <= UNCITED_CEILING, "rows left uncited stay at or under the ceiling",
  uncited.length + " / " + UNCITED_CEILING);

console.log("-- worked examples --");
const byId = (id) => cards.find((c) => c.id === id);
const amistad = byId("us-500");
if (amistad) {
  const r = dateLineCites(amistad.answerDate, amistad.abstract, amistad.sources);
  ok(r[1] && r[1].how === "year" && r[1].nums.join() === "1,3", "us-500 'Revolt at sea, early July 1839' cites the sentence that says it", JSON.stringify(r[1] && r[1].nums));
  ok(r[2] && r[2].nums.join() === "1,2", "us-500 'Decided, 9 March 1841' cites the decision", JSON.stringify(r[2] && r[2].nums));
  const html = derivativeCitesHTML(amistad, { citeIndex: 1 });
  ok(html === '<sup class="fn" data-fn="1"></sup><sup class="fn" data-fn="3"></sup>',
    "us-500's derivative answer carries only the revolt's markers", html);
  ok(!derivativeCitesHTML(amistad) && !derivativeCitesHTML(amistad, { kind: "figure" }),
    "original cards and figures do not inherit an unrelated citation");
}
const kazarma = byId("gr-100");
if (kazarma) {
  const r = dateLineCites(kazarma.answerDate, kazarma.abstract, kazarma.sources);
  ok(r[0] && r[0].nums.indexOf(2) >= 0, "gr-100 'Kazarma bridge, c. 1300 BCE' cites the Odysseus entry on the bridge", JSON.stringify(r[0] && r[0].nums));
}
ok(!derivativeCitesHTML({ answerDate: '<div class="dt"><span class="dt-k">Born</span><span class="dt-v">1900</span></div>',
  abstract: "No year here.", sources: [] }, { citeIndex: 0 }), "a row nothing vouches for is left uncited");
for (const [id, value, expected] of [["wh-003", "3300 BCE", [13]], ["wh-004", "300,000", [2]], ["ru-505", "21 January 1924"]]) {
  const c = byId(id);
  const citeIndex = dateLineCites(c.answerDate, c.abstract, c.sources).findIndex(r => r.value.includes(value));
  const html = derivativeCitesHTML(c, { citeIndex });
  const nums = Array.from(html.matchAll(/data-fn="(\d+)"/g), m => Number(m[1]));
  ok(nums.length && (!expected || expected.join() === nums.join()), id + " " + value + " carries its own source numbers", nums);
}

if (process.argv.includes("--list")) {
  const out = path.join(process.env.SCRATCH || process.cwd(), "date-cites-uncited.txt");
  fs.writeFileSync(out, "card\tlabel\tvalue\n" + uncited.join("\n") + "\n");
  console.log("      wrote " + uncited.length + " uncited rows to " + out);
}

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
