/* audit-gate.js — the refinement audit's mechanical rules, run by add-card.js on every card it writes.
 *
 *     const { gateCard } = require("./audit-gate.js");
 *     const { faults, leads } = gateCard(card, corpus, { before });
 *
 * WHY (2026-12-04, on request: "whenever new cards are added these rules are automatically applied so I
 * won't need to audit"). The tiered source bar was already a refusal in add-card.js; the other settled rules
 * of docs/greece-refinement-audit.md (the author caps, at least half modern scholarship, no date in a
 * question, one source per non-English language, the date line's era / dash / in-prose rules, the
 * chronology pins, the mean sentence length, no picture on two cards, a caption that names no source …)
 * were only ever REPORTED, by greece-audit.js and its per-collection wrappers, after the card had shipped.
 *
 * THE RULES ARE NOT COPIED. This loads the collection's own audit — `wh-audit.js`, `rm-audit.js`,
 * `cnh-audit.js`, `eg-audit.js`, or `greece-audit.js` itself — in its gate mode (`global.AUDIT_GATE`), so
 * a collection's extra rules come with it and a rule changed in the audit is changed here. A collection
 * with no wrapper gets the shared rules under its own prefix (its chronology pins are read from
 * docs/<prefix>-chronology.md if that file exists — none does today, so no pins).
 *
 * FAULTS refuse; LEADS (greece-audit.js `isLead`: the "?" rules, the sibling score, the picture, locator
 * and glossary entry a card gets in a later step) are printed and do not.
 *
 * `before` is the shipped card on a --replace: a fault it ALREADY had is reported as a lead, not refused,
 * so a one-field fix to a card written before these rules is not blocked by its whole backlog — but a patch
 * can never ADD a fault. A new card has no `before`, so it ships clean.
 *
 * A map, artwork, flag or draw card, and a locator that asks, carry no prose questions: their Q rules are
 * skipped. The Think-it-through rules run only on a card that carries a set (none is required since
 * 2026-11-29). Zero dependencies. Not part of the site.
 */
"use strict";
const path = require("path");

const WRAPPERS = { gr: "greece-audit.js", wh: "wh-audit.js", rm: "rm-audit.js", cnh: "cnh-audit.js", eg: "eg-audit.js" };

function gateCard(card, corpus, opts) {
  const before = (opts && opts.before) || null;
  const m = /^([a-z0-9]+)-\d+$/.exec(String(card.id || ""));
  if (!m) return { faults: [], leads: [], name: null };
  const prefix = m[1];
  const merged = corpus.filter((c) => c.id !== card.id).concat([card]);
  global.AUDIT_GATE = { cards: merged };
  if (!WRAPPERS[prefix] || prefix === "gr") {
    global.AUDIT_CFG = prefix === "gr" ? undefined : { prefix, chronology: prefix + "-chronology.md", name: prefix + "-audit (shared rules)", max: 9999 };
  }
  const log = console.log; console.log = () => {};   // a wrapper may print on load; the gate prints its own lines
  let eng;
  try {
    if (WRAPPERS[prefix] && prefix !== "gr") require(path.join(__dirname, WRAPPERS[prefix]));
    eng = require(path.join(__dirname, "greece-audit.js"));
  } finally { console.log = log; delete global.AUDIT_GATE; }
  const special = !!(card.map || card.artwork || card.flagCard || card.drawCard || (card.locator && card.locator.ask));
  const hasWhy = Array.isArray(card.why) && card.why.length > 0;
  const keep = ([rule]) => !(special && /^Q\./.test(rule)) && !(!hasWhy && /^W\./.test(rule));
  /* B.modern-scholar (2026-12-05): no modern scholar named in a history or geography background
     (scholar-names.js; science and philosophy collections are out of its scope). */
  const { scholarFaults } = require(path.join(__dirname, "scholar-names.js"));
  const scholarRule = (c) => { const n = scholarFaults(c); return n.length ? [["B.modern-scholar", "the background names a modern scholar: " + n.join(", ") + " — state the view and let the footnote carry the name (docs/card-authoring.md); a coiner of the answer term or a writer of the period goes in .claude/scholar-allow.json"]] : []; };
  /* N.number-word, Q.translator (2026-12-06): numerals from 11 up, no translator in a quotation's cite (house-numbers.js, whose header says why they kept slipping) */
  const { houseFaults } = require(path.join(__dirname, "house-numbers.js"));
  const found = eng.audit(card).filter(keep).concat(scholarRule(card), houseFaults(card));
  const had = before ? new Set(eng.audit(before).filter(keep).concat(scholarRule(before), houseFaults(before)).map(([r]) => r)) : new Set();
  if (before) found.push(...require("./card-standards").lostPrecision(before, card));
  const strict = new Set(["Q.date", "D.precision", "D.conflict", "D.layout", "S.invalid", "S.unreferenced"]);
  const faults = [], leads = [];
  for (const [rule, msg] of found) {
    if (eng.isLead(rule)) leads.push([rule, msg]);
    else if (!strict.has(rule) && had.has(rule)) leads.push([rule, msg + " (already on the shipped card)"]);
    else faults.push([rule, msg]);
  }
  return { faults, leads, name: eng.name };
}

module.exports = { gateCard };
