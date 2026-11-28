#!/usr/bin/env node
/* build.js — assemble the personal "Power Instruments" deck (NOT a Folio collection; see
 * docs/power-instruments-deck-plan.md) from its card batches into a `.folio-deck.json` file.
 *
 *   node .claude/personal-decks/power-instruments/build.js --from 1 --to 100 --part 1 --of 3 --out <file>
 *   node .claude/personal-decks/power-instruments/build.js --full --from 1 --to 300 --out <file>   (one deck, all cards)
 *
 * Reads batches/*.json (arrays of {n, question, answer, abstract, sources[]}), keeps the cards whose plan
 * number n is in [from, to], validates them against the deck's own rules, and writes the deck file.
 * Zero dependencies. Exit 1 on any rule failure — nothing is written then.
 *
 * WHY EACH PART IS ITS OWN DECK: Folio's importer never overwrites — a second import of a deck with the same id
 * takes a fresh id and fresh card ids, so a re-import of a longer file would be a second copy with none of the
 * first copy's study progress. So the deck is handed over in parts (1–100, 101–200, 201–300), each with its own id.
 */
"use strict";
const fs = require("fs"), path = require("path");
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const FULL = process.argv.indexOf("--full") > 0;
const FROM = +arg("from", 1), TO = +arg("to", 300), PART = +arg("part", 1), OF = +arg("of", 3);
const OUT = arg("out", path.join(__dirname, FULL ? "power-instruments-all-300.folio-deck.json" : "power-instruments-part" + PART + ".folio-deck.json"));

// plan number -> subdeck (the deck table in docs/power-instruments-deck-plan.md)
const SUBS = [
  [1, 62, "1 · Context and concepts of power"],
  [63, 107, "2 · Soft power and public diplomacy"],
  [108, 157, "3 · Hard power and military instruments"],
  [158, 207, "4 · Sharp power, hybrid warfare and Article 5"],
  [208, 252, "5 · Economic statecraft"],
  [253, 280, "6 · New frontiers: technology and power"],
  [281, 300, "0 · The course and the exam"],
  [301, 400, "7 · The power of personality"],
];
const subOf = (n) => (SUBS.find(([a, b]) => n >= a && n <= b) || [])[2];

const dir = path.join(__dirname, "batches");
let all = [];
fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort().forEach((f) => {
  JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")).forEach((c) => all.push(Object.assign({ _f: f }, c)));
});
all = all.filter((c) => c.n >= FROM && c.n <= TO).sort((a, b) => a.n - b.n);

const errs = [];
const words = (h) => String(h || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").split(/\s+/).filter(Boolean).length;
const seenN = new Set(), seenQ = new Set();
for (let n = FROM; n <= TO; n++) if (!all.some((c) => c.n === n)) errs.push("pi-" + String(n).padStart(3, "0") + ": missing");
all.forEach((c) => {
  const id = "pi-" + String(c.n).padStart(3, "0");
  const bad = (m) => errs.push(id + " (" + c._f + "): " + m);
  if (seenN.has(c.n)) bad("duplicate number"); seenN.add(c.n);
  ["question", "answer", "abstract"].forEach((k) => { if (typeof c[k] !== "string" || !c[k].trim()) bad(k + " empty"); });
  if (!Array.isArray(c.sources) || !c.sources.length || c.sources.length > 3) bad("sources must be 1-3");
  (c.sources || []).forEach((s) => { if (!/ \[Course material\]$/.test(s)) bad("source does not end ' [Course material]': " + s.slice(0, 60)); });
  [c.question, c.answer, c.abstract, ...(c.sources || [])].forEach((h) => {
    const tags = String(h || "").match(/<\/?[a-z][^>]*>/gi) || [];
    tags.forEach((t) => { if (!/^<\/?(b|i|br)\s*\/?>$/i.test(t)) bad("disallowed tag " + t); });
    if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(h || "")) bad("emoji");
    if (/\bCHECK:|\[CHECK|\bTODO\b|note to owner/i.test(h || "")) bad("editing marker in card text: " + String(h).slice(0, 50));
    if (/&(?!amp;|lt;|gt;|quot;|#\d+;)/.test(h || "")) bad("bare ampersand in: " + String(h).slice(0, 50));
  });
  const aw = words(c.answer), bw = words(c.abstract), qw = words(c.question);
  if (aw > 45) bad("answer " + aw + " words (>45)");
  if (bw < 35 || bw > 100) bad("abstract " + bw + " words (35-100)");
  if (qw > 60) bad("question " + qw + " words");
  if (!/Exam use:/.test(c.abstract || "")) bad("abstract has no 'Exam use:' sentence");
  const qk = String(c.question).toLowerCase().replace(/\W+/g, " ").trim();
  if (seenQ.has(qk)) bad("duplicate question"); seenQ.add(qk);
  if (!subOf(c.n)) bad("no subdeck for n");
});
if (errs.length) { console.error(errs.join("\n")); console.error("\n" + errs.length + " problem(s); nothing written."); process.exit(1); }

const stamp = new Date().toISOString();
const titles = ["", "Part 1", "Part 2", "Part 3"];
const deck = {
  folioDeck: 1, exportedAt: stamp,
  meta: {
    id: FULL ? "powerinstr" : "powerinstr" + PART,
    title: FULL ? "Power Instruments" : "Power Instruments · Part " + PART + " of " + OF,
    subtitle: "Leiden · Minor Global Affairs · " + (FULL ? "all " + all.length + " cards" : "cards " + FROM + "–" + TO),
    desc: "A personal study deck for the Leiden minor course Power Instruments (2026), written from the course's own lecture slides, speaker notes, set readings and syllabus only. " + (FULL ? "The whole deck" : "Part " + PART + " of " + OF) + " (plan numbers pi-" + String(FROM).padStart(3, "0") + " to pi-" + String(TO).padStart(3, "0") + "), filed under one subdeck per lecture. Lines the lecturer's AI-drafted speaker notes carry are worded as 'the lecture's reading of…'. Not an official Folio collection and not fact-checked beyond the course texts.",
    author: "", language: "en", color: "#2F5D8A", tags: ["power instruments", "international relations", "leiden"],
    glossMode: "off", version: 1, createdAt: stamp, updatedAt: stamp, forkedFrom: null,
  },
  cards: all.map((c) => ({
    id: "u_powerinstr" + (FULL ? "" : PART) + "_" + c.n, sub: subOf(c.n),
    question: c.question, answer: c.answer, abstract: c.abstract, sources: c.sources,
  })),
  gloss: {},
};
fs.writeFileSync(OUT, JSON.stringify(deck));
const per = {}; all.forEach((c) => { per[subOf(c.n)] = (per[subOf(c.n)] || 0) + 1; });
console.log("wrote " + OUT + " — " + all.length + " cards");
Object.keys(per).sort().forEach((k) => console.log("  " + String(per[k]).padStart(3) + "  " + k));
