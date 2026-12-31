#!/usr/bin/env node
"use strict";
// Offline checks. Run with --timelines to list periods needing historical
// judgement (e.g. Alexander's reigns in Macedon and Egypt began years apart).
const assert = require("node:assert/strict");
const { QUESTION_DATE, startOnly, normalizeEvents, chronology, lostPrecision } = require("./card-standards");
const { references, prune } = require("./card-references");
const { rowsFor } = require("./set-person-dates");
const { buildDateLine, isDateList } = require("./date-line");
const { retryDelay } = require("./image-api");
const { selected } = require("./review-card-images");

for (const date of ["44 BCE", "the 1860s", "9 July", "June 3rd", "4th century", "2000 years ago"]) {
  assert(QUESTION_DATE.test(date), date);
}
assert(!QUESTION_DATE.test("He crossed the Rubicon and started a civil war."));
assert.deepEqual(startOnly("Reigned", "16 March 37 – 24 January 41 CE", "24 January 41 CE"), ["Accession", "16 March 37 CE"]);
assert.deepEqual(startOnly("Reigned", "c. 600 – 580 BCE", "580 BCE", true), ["Accession", "c. 600 BCE"]);
assert.equal(startOnly("Reigned", "1830 – 1840", "16 May 1840"), null);
assert.equal(startOnly("Reigned", "1830 – 2 May 1840", "16 May 1840", true), null);
const person = rowsFor("test", {
  birth: ["31 August 12 CE", "Antium"], career: ["Reigned", "16 March 37 – 24 January 41 CE"],
  moment: ["Consul", "1 January 39 CE", "Rome"], death: ["24 January 41 CE", "Rome"]
});
assert.deepEqual(person.slice(2, 5), [["Accession", "16 March 37 CE"], ["Consul", "1 January 39 CE (age 26)"], ["", "Rome"]]);
const line = rows => buildDateLine("test", rows, assert.fail);
assert(isDateList(line(person)));
for (const v of ["7 May 1810, Paris, aged 30", "7 May 1810, aged 30, Paris", "7 May 1810 (age 30), Paris"]) {
  assert.equal(normalizeEvents({ answerDate: line([["Elected", v]]) }), line([["Elected", "7 May 1810 (age 30)"], ["", "Paris"]]));
}

const dated = (id, value) => ({ id, answerText: "Ada", answerDate: line([["Born", value]]) });
const birth = dated("one-001", "10 December 1815");
birth.wiki = "Ada Lovelace";
const check = chronology([birth]);
assert.equal(check(dated("two-001", "1815"))[0][0], "D.precision");
assert.equal(check(dated("two-001", "1816"))[0][0], "D.conflict");
assert.equal(check({ ...dated("two-002", "1900"), wiki: "Another Ada" }).length, 0);
assert.equal(lostPrecision(birth, dated("one-001", "December 1815")).length, 1);
const cited = {
  sources: ["unused", "text", "table", "date", "overview"],
  abstract: '<sup class="fn" data-fn="2"></sup>',
  example: { table: { rows: [['<sup class="fn" data-fn="3"></sup>']] } },
  dateCites: [[4]], overview: { sides: [{ cite: { troops: [5] } }] }
};
assert.equal(prune(cited), 1);
assert.deepEqual([...references(cited)].sort(), [1, 2, 3, 4]);
assert.equal(prune(cited), 0);
assert.equal(retryDelay("72", 0), 72000);
assert.equal(retryDelay("Thu, 01 Jan 1970 00:01:00 GMT", 0), 60000);
assert(selected(["gr-001:gr-100"], { id: "gr-095" }));
assert(!selected(["gr-001:gr-100"], { id: "rm-095" }));
assert(!selected(["gr-095"], { id: "gr-095", image: { src: "exists" } }));
assert(selected(["gr-095", "--replace"], { id: "gr-095", image: { src: "exists" } }));

const { cards } = require("./card-io").loadCards();
const compare = chronology(cards);
let batch = 0;
const errors = [];
for (const c of cards) {
  const count = (c.sources || []).length;
  const refs = references(c);
  if (refs.size !== count || [...refs].some(n => n < 1 || n > count)) errors.push(c.id + ": check source numbering");
  for (const [rule, msg] of compare(c, process.argv.includes("--timelines"))) {
    if (rule.endsWith("?")) console.log(c.id, msg);
    else errors.push(c.id + " " + rule + " " + msg);
  }
  if (!/^(wh|rm|gr|cnh|us|eg)-/.test(c.id) || +c.id.split("-")[1] > 600) continue;
  batch++;
  if (QUESTION_DATE.test(String(c.question || "").replace(/<[^>]*>/g, ""))) errors.push(c.id + ": date in question");
  if (normalizeEvents(c) !== c.answerDate) errors.push(c.id + ": check event rows");
}
assert.deepEqual(errors, []);
console.log("Checked citations and shared dates on " + cards.length + " cards, questions and layout on " + batch + " audited cards.");

// Exercise the actual history builder offline, including cards whose
// backgrounds have no calendar dates. Authored tables always take precedence.
const src = require("node:fs").readFileSync(require.resolve("../app.js"), "utf8");
function part(from, to) {
  const start = src.indexOf(from), end = src.indexOf(to, start);
  assert(start >= 0 && end > start, from);
  return src.slice(start, end);
}
const { cardHistoryRows, historyDate } = new Function("cardSources", [
  part("const DEEP_MAG =", "// start year of a card"),
  part("const WORLD_DATE_RX =", "const worldDateCache"),
  part("const TL_MONTHS =", "const TL_MON3"),
  part("const DATE_CITE_STOP =", "function derivativeCitesHTML("),
  part("function historyDate(text)", "function cardHistoryHTML(c)"),
  "return { cardHistoryRows, historyDate };"
].join("\n"))(c => c.sources || []);
assert.equal(historyDate("625.000 years ago").year, -625000);
assert.equal(historyDate("4.5 billion years ago").year, -4500000000);
assert(historyDate("44 BCE").order < historyDate("30 BCE").order);
assert(historyDate("2 May 1945").order < historyDate("8 May 1945").order);
assert.equal(historyDate("NGC 2264 lies 1700 light years away"), null);
assert(historyDate("3,000 years ago").order > historyDate("2000 BCE").order);
let histories = 0, authored = 0;
for (const c of cards) {
  const ex = c.example;
  if (ex?.table?.rows?.length) {
    if (ex.label === "History") {
      assert(ex.table.rows.length >= 2, c.id);
      for (const [period, event] of ex.table.rows) {
        assert(period && event && /<sup class="fn" data-fn="\d+"><\/sup>/.test(event), c.id);
      }
      authored++;
    }
    continue;
  }
  const rows = cardHistoryRows(c);
  assert(rows.length >= 2 && rows.length <= 5, c.id + " needs a cited history table");
  assert.equal(new Set(rows.map(r => r.date)).size, rows.length, c.id);
  assert.equal(new Set(rows.map(r => r.text)).size, rows.length, c.id);
  for (const row of rows) {
    assert(row.date && row.text && row.nums.length && row.nums.every(n => c.sources[n - 1]), c.id);
  }
  const years = rows.filter(r => r.year != null).map(r => r.order);
  assert.deepEqual(years, years.slice().sort((a, b) => a - b), c.id);
  histories++;
}
console.log("Checked " + histories + " generated and " + authored + " authored card histories.");
