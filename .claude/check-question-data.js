#!/usr/bin/env node
/*
  Check questions for dates and data rows for chronological order.
  Non-date facts in the data section can be the best identifying clues.
    node .claude/check-question-data.js --prefix=wh- [--range=wh-001:wh-025] [--strict]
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

const { QUESTION_DATE } = require("./card-standards");
const ROW = /<span class="dt-k">([^<]*)<\/span><span class="dt-v">([^<]*)<\/span>((?:<span class="dt-v dt-sub">[^<]*<\/span>)*)/g;

let found = 0;
for (const c of cards) {
  const out = [];
  if (!c.map && !c.flagCard && !c.drawCard && !c.artwork && !c.locator?.ask) {
    const date = QUESTION_DATE.exec(String(c.question || "").replace(/<[^>]+>/g, ""));
    if (date) out.push("date in question: " + date[0]);
  }
  const dated = [];
  for (const m of String(c.answerDate || "").matchAll(ROW)) {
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
