#!/usr/bin/env node
/*
  The question against the DATA SECTION (2026-12-19, on request): "ensure that card questions don't mention
  any information that is already in the data section", and "when the data section includes dates or
  events, those dates are always listed chronologically".

    node .claude/check-question-data.js --prefix=wh- [--range=wh-001:wh-025] [--strict]

  Report only. For each card it prints
    - the content words its question shares with its data section (labels and values, a word of four letters
      or more, not a stopword, not a word of the answer term itself, a plural folded to its singular) — a
      shared word is a LEAD to read, not proof: "walked upright" in a question and "Gait: walked upright" in
      the data section is the fault, "early" in both is not;
    - a data section whose DATED rows (a row whose own value yields a year through `cardYears`) do not run
      in chronological order of their earliest year. Rows with no date may sit anywhere.
  `--strict` exits 1 when anything is found (a batch can gate on it once its leads are cleared).
*/
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const m = /^--([^=]+)(?:=(.*))?$/.exec(a); return m ? [m[1], m[2] == null ? true : m[2]] : [a, true]; }));

// cardYears, lifted out of app.js so the order is read exactly as the site reads it
const src = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
const a = src.indexOf("  const DEEP_MAG"), b = src.indexOf("  // start year of a card");
if (a < 0 || b < 0) { console.error("ERROR: could not find cardYears in app.js"); process.exit(1); }
const cardYears = new Function(src.slice(a, b) + "; return cardYears;")();

global.window = {};
require(path.join(ROOT, "data.js"));
let cards = window.CARD_DATA;
if (args.prefix) cards = cards.filter((c) => c.id.startsWith(args.prefix));
if (args.range) {
  const [lo, hi] = String(args.range).split(":"), num = (id) => +String(id).replace(/^\D+/, "");
  cards = cards.filter((c) => num(c.id) >= num(lo) && num(c.id) <= num(hi) && c.id.replace(/\d+$/, "") === lo.replace(/\d+$/, ""));
}

const STOP = new Set("about above after again also among around been before being below between both came could does down during each early first found from further have here probably usually into just known large later less like made make many more most much must near only other over same since some such than that their them then there these they this those through under until upon very were what when where which while whose with within would your years year".split(" "));
const plain = (s) => String(s || "").replace(/<span class="blank">[^<]*<\/span>/g, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ");
const words = (s) => (plain(s).toLowerCase().match(/[a-zà-ÿ’']{4,}/g) || []).map((w) => w.replace(/[’']s$/, "").replace(/(?<=[a-z]{3})s$/, ""));
const ROW = /<span class="dt-k">([^<]*)<\/span><span class="dt-v">([^<]*)<\/span>((?:<span class="dt-v dt-sub">[^<]*<\/span>)*)/g;

let found = 0;
for (const c of cards) {
  if (!c.answerDate || !c.question) continue;
  const out = [];
  const ans = new Set(words(c.answer));
  const dw = new Set(words(c.answerDate));
  const shared = [...new Set(words(c.question))].filter((w) => !STOP.has(w) && !ans.has(w) && dw.has(w));
  if (shared.length) out.push("shares with the data section: " + shared.join(", "));
  const dated = [];
  for (const m of c.answerDate.matchAll(ROW)) {
    const ys = cardYears({ answerDate: m[2] });
    // "N years ago" and "N BP" count back from the present, BCE from year 1: compare them on one scale
    if (ys.length) dated.push({ label: m[1], y: Math.min(...ys) + (/\b(?:BP|years ago)\b/.test(m[2]) && !/\b(?:BCE|CE)\b/.test(m[2]) ? 1950 : 0) });
  }
  for (let i = 1; i < dated.length; i++) {
    if (dated[i].y < dated[i - 1].y) out.push("out of order: “" + dated[i].label + "” (" + dated[i].y + ") comes after “" + dated[i - 1].label + "” (" + dated[i - 1].y + ")");
  }
  if (out.length) { found++; console.log(c.id + "  " + c.answer + "\n    " + out.join("\n    ")); }
}
console.log("check-question-data: " + cards.length + " card(s), " + found + " with a lead");
if (args.strict && found) process.exit(1);
