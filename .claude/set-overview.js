#!/usr/bin/env node
/* SET THE OVERVIEW OF A BATTLE OR A WAR (Dec 2026, on request: "when a card is about a battle or war, between the
   main answer box and the background section, add an 'Overview' section … After adding these sections you can
   remove the troop estimates from the dating sections of these cards").

     node .claude/set-overview.js <file.json> [--dry]     file: { "<card id>": <overview>, … }
     node .claude/set-overview.js --none <id>             remove a card's overview (its Troops row is NOT restored)

   An overview is the heavy field drawn by `cardOverviewHTML` in app.js:
     { sides: [ { name, states: ["…"], leaders: ["…"], troops: "…", casualties: "…" },     the first side
                { name, states: [...], leaders: [...], troops: "…", casualties: "…" } ],  the other side
       ended: "…",          the treaty (or the surrender, or "No treaty — …") that ended it
       consequences: "…" }  one or two sentences
   Plain text everywhere — the renderer escapes it. A figure is an ESTIMATE and says so ("c.", "about", a range),
   and a figure nobody can source is written "Unknown" rather than guessed: the house rule against inventing
   numbers binds here as it binds a card. Only a card whose kind tags include `battle` or `war` is accepted.

   WHEN A CARD GETS AN OVERVIEW its date line's "Troops" and "Forces" rows are removed (the estimate now lives in
   the overview's Troops subsection, per side); every other row stays. Goes through card-io like every writer. */
"use strict";
const fs = require("fs");
const { loadCards, writeCards } = require("./card-io");
const die = (m) => { console.error("set-overview: " + m); process.exit(1); };
const args = process.argv.slice(2);
const dry = args.includes("--dry");
const { cards, tree } = loadCards();
const byId = new Map(cards.map((c) => [c.id, c]));

const ROW_RX = /<span class="dt-k">(?:Troops|Forces)<\/span><span class="dt-v">[\s\S]*?<\/span>/g;
function dropTroops(c) {
  const before = String(c.answerDate || "");
  const after = before.replace(ROW_RX, "");
  if (after !== before) c.answerDate = after;
  return after !== before;
}

if (args[0] === "--none") {
  const c = byId.get(args[1]);
  if (!c) die("no card " + args[1]);
  delete c.overview;
  if (!dry) writeCards(cards, tree);
  console.log("set-overview: " + c.id + " overview removed");
  process.exit(0);
}

const file = args.find((a) => !a.startsWith("--"));
if (!file) die("usage: <file.json> [--dry] | --none <id>");
const input = JSON.parse(fs.readFileSync(file, "utf8"));

const str = (v) => typeof v === "string" && v.trim() && !/[<>]/.test(v);
const list = (v) => Array.isArray(v) && v.length && v.every(str);
function check(id, ov) {
  const errs = [];
  if (!ov || typeof ov !== "object") return ["not an object"];
  if (!Array.isArray(ov.sides) || ov.sides.length !== 2) errs.push("needs exactly two sides");
  else ov.sides.forEach((s, i) => {
    const w = "side " + (i + 1) + " ";
    if (!str(s.name)) errs.push(w + "needs a name");
    if (!list(s.states)) errs.push(w + "needs states (a list of plain names)");
    if (!list(s.leaders)) errs.push(w + "needs leaders (a list of plain names)");
    if (!str(s.troops)) errs.push(w + "needs troops (an estimate, or Unknown)");
    if (!str(s.casualties)) errs.push(w + "needs casualties (an estimate, or Unknown)");
    const extra = Object.keys(s).filter((k) => !["name", "states", "leaders", "troops", "casualties"].includes(k));
    if (extra.length) errs.push(w + "has unknown keys " + extra.join(", "));
  });
  if (!str(ov.ended)) errs.push("needs ended (what ended it)");
  if (!str(ov.consequences)) errs.push("needs consequences");
  const extra = Object.keys(ov).filter((k) => !["sides", "ended", "consequences"].includes(k));
  if (extra.length) errs.push("unknown keys " + extra.join(", "));
  return errs;
}

let n = 0, rows = 0, bad = 0;
for (const [id, ov] of Object.entries(input)) {
  const c = byId.get(id);
  if (!c) { console.error("  " + id + ": no such card"); bad++; continue; }
  const tags = c.tags || [];
  if (!tags.includes("battle") && !tags.includes("war")) { console.error("  " + id + ": not tagged battle or war"); bad++; continue; }
  const errs = check(id, ov);
  if (errs.length) { console.error("  " + id + ": " + errs.join("; ")); bad++; continue; }
  c.overview = {
    sides: ov.sides.map((s) => ({ name: s.name.trim(), states: s.states.map((x) => x.trim()), leaders: s.leaders.map((x) => x.trim()), troops: s.troops.trim(), casualties: s.casualties.trim() })),
    ended: ov.ended.trim(),
    consequences: ov.consequences.trim(),
  };
  if (dropTroops(c)) rows++;
  n++;
  console.log("  " + id + " " + (c.answerText || "") + ": overview set");
}
if (bad) die(bad + " entr" + (bad === 1 ? "y" : "ies") + " refused; nothing written");
if (!dry) writeCards(cards, tree);
console.log("set-overview: " + n + " overview" + (n === 1 ? "" : "s") + (dry ? " checked (dry run)" : " written") + ", " + rows + " Troops/Forces row" + (rows === 1 ? "" : "s") + " removed from the date line");
