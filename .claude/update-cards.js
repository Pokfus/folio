#!/usr/bin/env node
// Update existing cards in ../data.js IN PLACE by id — merges the given fields into each matching
// card object (keeping id, num, category, answer, and the Chinese/citation fields), leaving every
// other card and the collection tree untouched. Mirrors add-card.js's serialization.
//
//   node .claude/update-cards.js <updates.json>
//
// <updates.json> is an ARRAY of objects, each { "id": "wh-001", ...fields to overwrite... }.
// Typical fields: question, answerDate, abstract, answerText, i18n. Only the keys present are
// overwritten; "id" selects the card and is never changed.
const fs = require("fs"), path = require("path");
const dataPath = path.join(__dirname, "..", "data.js");
function loadWindow(file) { const win = {}; new Function("window", fs.readFileSync(file, "utf8"))(win); return win; }

const updFile = process.argv[2];
if (!updFile) { console.error("usage: node .claude/update-cards.js <updates.json>"); process.exit(1); }
const updates = JSON.parse(fs.readFileSync(updFile, "utf8"));
if (!Array.isArray(updates)) { console.error("ERROR: updates file must be a JSON array"); process.exit(1); }

const { loadCards, writeCards } = require("./card-io");
const { cards, tree } = loadCards();
const { normalizeEvents, chronology, lostPrecision, QUESTION_DATE } = require("./card-standards");
const byId = new Map(cards.map(c => [c.id, c]));
const applied = [];
for (const u of updates) {
  if (!u.id) { console.error("ERROR: an update entry has no id"); process.exit(1); }
  require("./date-line").checkDeepTime(u, u.id);
  const card = byId.get(u.id);
  if (!card) { console.error("ERROR: no card with id", u.id); process.exit(1); }
  const before = { ...card };
  for (const k of Object.keys(u)) { if (k === "id") continue; card[k] = u[k]; }
  if ("answerDate" in u) card.answerDate = normalizeEvents(card);
  const errors = lostPrecision(before, card);
  if (errors.length) throw Error(u.id + ": " + errors[0][1]);
  if ("question" in u) {
    if (QUESTION_DATE.test(String(u.question || "").replace(/<[^>]*>/g, ""))) throw Error(u.id + ": date in question");   // a question is ONE short clue, ~28 words (see CLAUDE.md); warn only, this script also does maintenance edits
    const n = String(u.question || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().split(" ").filter(Boolean).length;
    if (n < 20 || n > 34) console.warn("WARNING: " + u.id + " question is " + n + " words — aim for 20–34 (~28).");
  }
  applied.push(u.id);
}

const compare = chronology(cards);
for (const id of new Set(applied)) {
  const c = byId.get(id);
  for (const [rule, message] of compare(c)) {
    if (rule.endsWith("?")) console.warn(id, message);
    else throw Error(id + ": " + message);
  }
  const removed = require("./card-references").prune(c);
  if (removed) console.log(id, "removed uncited sources:", removed);
}
writeCards(cards, tree);
loadWindow(dataPath);   // re-parse to confirm valid JS
console.log("updated " + applied.length + " cards: " + applied.join(", ") + " | total cards: " + cards.length);
