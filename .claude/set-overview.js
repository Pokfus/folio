#!/usr/bin/env node
/* SET THE OVERVIEW OF A BATTLE OR A WAR (Dec 2026, on request: "when a card is about a battle or war, between the
   main answer box and the background section, add an 'Overview' section … After adding these sections you can
   remove the troop estimates from the dating sections of these cards").

     node .claude/set-overview.js <file.json> [--dry]     file: { "<card id>": <overview>, … }
     node .claude/set-overview.js --check                verify the order of every shipped overview
     node .claude/set-overview.js --none <id>             remove a card's overview (its Troops row is NOT restored)

   An overview is the heavy field drawn by `cardOverviewHTML` in app.js:
     { winner: "<winning side's exact name>",   null only for an unresolved, drawn or disputed outcome
       sides: [ { name, states: ["…"], leaders: ["…"], troops: "…", casualties: "…" },     the first side
                { name, states: [...], leaders: [...], troops: "…", casualties: "…" } ],  the other side
       ended: "…",          the treaty (or the surrender, or "No treaty — …") that ended it
       consequences: "…" }  one or two sentences
   Use the result of this event. The writer puts the whole winning side first (blue, left), the loser second
   (red, right). To correct only the order of an existing overview, supply just { "winner": <name or null> }.
   Plain text everywhere — the renderer escapes it. A figure is an ESTIMATE and says so ("c.", "about", a range),
   and a figure nobody can source is written "Unknown" rather than guessed: the house rule against inventing
   numbers binds here as it binds a card. Only a card whose kind tags include `battle` or `war` is accepted.

   SINCE 2026-12-03 an overview also carries, all optional but expected (a cell with no citation is reported):
     side.cite = { states: [n], leaders: [n], troops: [n], casualties: [n] }   source numbers in the card's list
     side.troopsN, side.casualtiesN                                              the number a share bar is drawn from
                                                                                 (a range's midpoint; null = no bar)
     ov.cite = { ended: [n], consequences: [n] }
     ov.leaderStates = { "<leader as written>": "<state as written>" }   whose flag a leader wears, where a side has
                                                                          several states (a one-state side lends its own)
     ov.fell = ["<leader as written>", …]   the leaders who DIED in this battle (2026-12-10, on request: "if a commander died during the
                                            battle, put a small skull icon behind their name"); each must be a listed leader and the
                                            death must be in the card's own sourced text (the casualties cell or the Background)
     ov.glossOff = ["<glossary key>", …]   keys this table must not link (a namesake: Wellington the city, not the Duke)
     ov.flags = { "<state as written in states>": { src: "https://upload.wikimedia.org/…", credit: "…", alt?: "…" } }
                    a state with no flag (or none to be found) may wear its RULING DYNASTY's sigil or crest instead
                    (2026-12-05, on request); such an entry MUST carry `alt` naming it ("The crest of the Hōjō clan, …"),
                    so the picture never claims to be a flag (docs/war-cards.md "Glossary links, share bars, flags …")
   and an entry may bring `newSources: ["<Chicago citation>", …]`, APPENDED to the card's `sources` before the cite
   numbers are checked (so they continue the list: existing count + 1, + 2 …). Every cite number must name a source.

   WHEN A CARD GETS AN OVERVIEW its date line's "Troops" and "Forces" rows are removed (the estimate now lives in
   the overview's Troops subsection, per side), and so are its "Result" / "Results" rows (2026-12-04, on request:
   "Any information like Troops and Results are already in that overview section, so those lines can be removed
   entirely from the dating section" — the outcome is the overview's `ended` and `consequences`); every other row
   stays. `node .claude/set-overview.js --strip` applies that to every card that already has an overview. Goes through card-io like every writer. */
"use strict";
const fs = require("fs");
const { overviewOrderError } = require("./overview-order");
const { loadCards, writeCards } = require("./card-io");
const die = (m) => { console.error("set-overview: " + m); process.exit(1); };
const args = process.argv.slice(2);
const dry = args.includes("--dry");
const { cards, tree } = loadCards();
const byId = new Map(cards.map((c) => [c.id, c]));

function orderSides(id, ov) {
  if (ov.winner && ov.winner === ov.sides[1]?.name) ov.sides.reverse();
  const error = overviewOrderError(ov);
  if (error) die(id + ": " + error);
}

if (args[0] === "--check") {
  const withOverview = cards.filter((c) => c.overview);
  const errors = [];
  for (const c of withOverview) {
    const error = overviewOrderError(c.overview);
    if (error) errors.push(c.id + ": " + error);
  }
  if (errors.length) die(errors.join("\n"));
  console.log("set-overview: checked side order on " + withOverview.length + " overviews");
  process.exit(0);
}

const ROW_RX = /<span class="dt-k">(?:Troops|Forces|Results?)<\/span><span class="dt-v">[\s\S]*?<\/span>(?:<span class="dt-v dt-sub">[\s\S]*?<\/span>)*/g;
function dropTroops(c) {
  const before = String(c.answerDate || "");
  const after = before.replace(ROW_RX, "");
  if (after !== before) c.answerDate = after;
  return after !== before;
}

if (args[0] === "--strip") {
  const done = cards.filter((c) => c.overview && dropTroops(c)).map((c) => c.id);
  if (!dry && done.length) writeCards(cards, tree);
  console.log("set-overview: stripped the Troops / Forces / Result rows of " + done.length + " card(s)" + (done.length ? ": " + done.join(", ") : ""));
  process.exit(0);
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
if (!file) die("usage: <file.json> [--dry] | --none <id> | --strip [--dry] | --check");
const input = JSON.parse(fs.readFileSync(file, "utf8"));

const str = (v) => typeof v === "string" && v.trim() && !/[<>]/.test(v);
const list = (v) => Array.isArray(v) && v.length && v.every(str);
function check(id, ov, nSrc) {
  const errs = [];
  const nums = (v) => Array.isArray(v) && v.every((n) => Number.isInteger(n) && n >= 1 && n <= nSrc);
  if (!ov || typeof ov !== "object") return ["not an object"];
  if (!Array.isArray(ov.sides) || ov.sides.length !== 2) errs.push("needs exactly two sides");
  else ov.sides.forEach((s, i) => {
    const w = "side " + (i + 1) + " ";
    if (!str(s.name)) errs.push(w + "needs a name");
    if (!list(s.states)) errs.push(w + "needs states (a list of plain names)");
    if (!list(s.leaders)) errs.push(w + "needs leaders (a list of plain names)");
    if (!str(s.troops)) errs.push(w + "needs troops (an estimate, or Unknown)");
    if (!str(s.casualties)) errs.push(w + "needs casualties (an estimate, or Unknown)");
    if (s.cite != null) {
      if (typeof s.cite !== "object") errs.push(w + "cite must be an object");
      else for (const [k, v] of Object.entries(s.cite)) {
        if (!["states", "leaders", "troops", "casualties"].includes(k)) errs.push(w + "cite has unknown key " + k);
        else if (!nums(v)) errs.push(w + "cite." + k + " must be a list of source numbers 1.." + nSrc);
      }
    }
    for (const k of ["troopsN", "casualtiesN"]) if (s[k] != null && !(typeof s[k] === "number" && s[k] > 0)) errs.push(w + k + " must be a positive number or null");
    const extra = Object.keys(s).filter((k) => !["name", "states", "leaders", "troops", "casualties", "cite", "troopsN", "casualtiesN"].includes(k));
    if (extra.length) errs.push(w + "has unknown keys " + extra.join(", "));
  });
  if (!str(ov.ended)) errs.push("needs ended (what ended it)");
  if (!str(ov.consequences)) errs.push("needs consequences");
  if (ov.cite != null) {
    if (typeof ov.cite !== "object") errs.push("cite must be an object");
    else for (const [k, v] of Object.entries(ov.cite)) {
      if (!["ended", "consequences"].includes(k)) errs.push("cite has unknown key " + k);
      else if (!nums(v)) errs.push("cite." + k + " must be a list of source numbers 1.." + nSrc);
    }
  }
  if (ov.flags != null) {
    if (typeof ov.flags !== "object") errs.push("flags must be an object");
    else {
      const named = new Set((ov.sides || []).flatMap((s) => (s && s.states) || []));
      for (const [k, f] of Object.entries(ov.flags)) {
        if (!named.has(k)) errs.push("flag for " + k + ", which no side names");
        else if (!f || !/^https:\/\/upload\.wikimedia\.org\//.test(f.src || "") || !str(f.credit)) errs.push("flag for " + k + " needs an upload.wikimedia.org src and a credit");
        else if (f.alt != null && (!str(f.alt) || !/\b(crest|sigil|emblem|mon|seal|banner|standard)\b/i.test(f.alt))) errs.push("flag for " + k + ": an `alt` names the dynasty's crest, sigil or emblem it shows");
      }
    }
  }
  const extra = Object.keys(ov).filter((k) => !["winner", "sides", "ended", "consequences", "cite", "flags", "newSources", "glossOff", "leaderStates", "fell"].includes(k));
  if (ov.fell != null) {
    if (!list(ov.fell)) errs.push("fell must be a list of leaders");
    else (ov.sides || []).length === 2 && ov.fell.forEach((l) => { if (!ov.sides.some((sd) => (sd.leaders || []).includes(l))) errs.push("fell names " + l + ", whom no side lists"); });
  }
  if (ov.leaderStates != null) {
    if (typeof ov.leaderStates !== "object") errs.push("leaderStates must be an object");
    else (ov.sides || []).length === 2 && Object.entries(ov.leaderStates).forEach(([l, st]) => {
      const side = ov.sides.find((sd) => (sd.leaders || []).includes(l));
      if (!side) errs.push("leaderStates names " + l + ", whom no side lists");
      else if (!(side.states || []).includes(st)) errs.push("leaderStates gives " + l + " the state " + st + ", which his side does not list");
    });
  }
  if (ov.glossOff != null && !list(ov.glossOff)) errs.push("glossOff must be a list of glossary keys");
  if (extra.length) errs.push("unknown keys " + extra.join(", "));
  return errs;
}

let n = 0, rows = 0, bad = 0;
for (const [id, ov] of Object.entries(input)) {
  const c = byId.get(id);
  if (!c) { console.error("  " + id + ": no such card"); bad++; continue; }
  if (c.overview && Object.keys(ov).length === 1 && Object.hasOwn(ov, "winner")) {
    c.overview.winner = ov.winner;
    orderSides(id, c.overview);
    n++;
    continue;
  }
  const tags = c.tags || [];
  if (!tags.includes("battle") && !tags.includes("war")) { console.error("  " + id + ": not tagged battle or war"); bad++; continue; }
  const add = Array.isArray(ov.newSources) ? ov.newSources : [];
  if (!add.every((x) => typeof x === "string" && /https?:\/\//.test(x))) { console.error("  " + id + ": newSources must be citations with a URL"); bad++; continue; }
  const have = (c.sources || []).map((x) => typeof x === "string" ? x : (x && x.text) || "");
  const fresh = add.filter((x) => !have.includes(x));
  const nSrc = have.length + fresh.length;
  const errs = check(id, ov, nSrc);
  if (errs.length) { console.error("  " + id + ": " + errs.join("; ")); bad++; continue; }
  if (fresh.length) { c.sources = (c.sources || []).concat(fresh); console.log("  " + id + ": " + fresh.length + " source(s) appended"); }
  const trimList = (v) => (v || []).slice();
  c.overview = {
    winner: ov.winner,
    sides: ov.sides.map((s) => {
      const o = { name: s.name.trim(), states: s.states.map((x) => x.trim()), leaders: s.leaders.map((x) => x.trim()), troops: s.troops.trim(), casualties: s.casualties.trim() };
      if (s.troopsN != null) o.troopsN = s.troopsN;
      if (s.casualtiesN != null) o.casualtiesN = s.casualtiesN;
      if (s.cite) { o.cite = {}; for (const k of ["states", "leaders", "troops", "casualties"]) if (s.cite[k] && s.cite[k].length) o.cite[k] = trimList(s.cite[k]); }
      return o;
    }),
    ended: ov.ended.trim(),
    consequences: ov.consequences.trim(),
  };
  orderSides(id, c.overview);
  if (ov.cite) { c.overview.cite = {}; for (const k of ["ended", "consequences"]) if (ov.cite[k] && ov.cite[k].length) c.overview.cite[k] = trimList(ov.cite[k]); }
  if (ov.leaderStates && Object.keys(ov.leaderStates).length) c.overview.leaderStates = Object.assign({}, ov.leaderStates);
  if (Array.isArray(ov.fell) && ov.fell.length) c.overview.fell = ov.fell.slice();
  if (ov.glossOff && ov.glossOff.length) c.overview.glossOff = ov.glossOff.slice();
  if (ov.flags && Object.keys(ov.flags).length) c.overview.flags = Object.fromEntries(Object.entries(ov.flags).map(([k, f]) => [k, Object.assign({ src: f.src.trim(), credit: f.credit.trim() }, f.alt ? { alt: f.alt.trim() } : {})]));
  const uncited = [];
  c.overview.sides.forEach((s, i) => { for (const k of ["states", "leaders", "troops", "casualties"]) if (!(s.cite && s.cite[k])) uncited.push("side " + (i + 1) + " " + k); });
  for (const k of ["ended", "consequences"]) if (!(c.overview.cite && c.overview.cite[k])) uncited.push(k);
  if (uncited.length) console.log("  " + id + ": WARNING uncited: " + uncited.join(", "));
  if (dropTroops(c)) rows++;
  n++;
  console.log("  " + id + " " + (c.answerText || "") + ": overview set");
}
if (bad) die(bad + " entr" + (bad === 1 ? "y" : "ies") + " refused; nothing written");
if (!dry) writeCards(cards, tree);
console.log("set-overview: " + n + " overview" + (n === 1 ? "" : "s") + (dry ? " checked (dry run)" : " written") + ", " + rows + " Troops/Forces row" + (rows === 1 ? "" : "s") + " removed from the date line");
