#!/usr/bin/env node
/* house-numbers.js — two house rules that kept coming back, ENFORCED rather than reported.

     node .claude/house-numbers.js                 list every card that breaks either rule
     node .claude/house-numbers.js --card=gr-677   one card
     node .claude/house-numbers.js --check         CI: fail when any card breaks a rule MORE than the ledger allows
     node .claude/house-numbers.js --baseline      rewrite the ledger from the corpus (only after a sweep that LOWERS it)

     const { houseFaults } = require("./house-numbers.js");   // [[rule, message], …] for one card (audit-gate.js)

   THE TWO RULES (2026-12-06, on request — both had been asked for "several times" and kept reappearing):
     N.number-word  a number from 11 upwards is a NUMERAL in a card's own prose: "aged 18", "about 20", "at 40",
                    "17 sons", never "eighteen", "twenty", "forty". Exceptions, masked before the scan: a count of
                    CENTURIES stays in words ("twelve centuries", check-style.js rule 6); a quotation in quotation
                    marks or a `.verbatim` / <blockquote> passage keeps its own words; a proper name keeps its
                    words (a capitalised number word followed by another capitalised word — the Twelve Tables,
                    the Thirty Tyrants, the Forty-Seven Ronin; and check-style.js's NUM_EXCLUDE titles).
     Q.translator   a card's book quotation (`quote.cite`) names no translator, translation or edition ("trans.
                    A. D. Godley", "Simson's translation as revised by …"): the Library's book row says whose
                    text it is; the cite is the passage's place in the work.

   WHY THE RULES KEPT SLIPPING (the owner asked). (1) The written rule ALLOWED it: docs/card-authoring.md said "round
   ones below 100 may be words", which licensed "twenty" and "forty", and said nothing of 11–19, so "eighteen" was never
   a fault anywhere. (2) No checker looked: check-style.js rule 1 flags only NON-ROUND compounds above twenty
   ("twenty-seven"), and check-style.js exits 0 whatever it finds (469 findings were standing on 2026-12-06), so CI's
   "gate" never failed. (3) The translator rule was never written down at all, so nothing could check it. (4) Edits
   through fix-field.js and the other one-field writers never pass add-card.js's gate. So: the rule is now written
   (docs/card-authoring.md), add-card.js refuses a new fault through audit-gate.js, and CI's --check fails on ANY card
   that gains a finding, whichever tool wrote it. The ledger (`house-numbers-ledger.json`) holds the backlog that was
   standing when the rule arrived, card by card; it may only go DOWN.

   Zero dependencies. Not part of the site. */
"use strict";
const fs = require("fs"), path = require("path");
const LEDGER = path.join(__dirname, "house-numbers-ledger.json");

const UNIT = "one|two|three|four|five|six|seven|eight|nine";
const W11 = "eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety";
const NUM_RE = new RegExp("(?<![\\p{L}-])(" + "(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-(?:" + UNIT + ")|" + W11 + ")(?![\\p{L}])(-odd)?", "giu");
const NAME_EXCLUDE = [/Twenty-Four Histories/gi, /Twenty-four Filial Exemplars/gi, /Twenty-One Demands/gi, /Sutra of Forty-two Sections/gi, /Ninety-five Theses/gi, /\b[Tt]he\s+(?:Thirty|Eleven)\b/g];

function plain(html) {
  return String(html || "")
    .replace(/<span class="verbatim"[\s\S]*?<\/span>/g, " ")
    .replace(/<blockquote[\s\S]*?<\/blockquote>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ");
}
/* the number words in one stretch of prose, quotations and names masked */
function numberWords(html) {
  let t = plain(html);
  t = t.replace(/“[^”]*”/g, " ").replace(/‘[^’]{12,}’/g, " ").replace(/"[^"]*"/g, " ");   // a quotation keeps its words (a ‘…’ shorter than 12 is a gloss, not a quote)
  for (const re of NAME_EXCLUDE) t = t.replace(re, " ");
  const out = [];
  let m; NUM_RE.lastIndex = 0;
  while ((m = NUM_RE.exec(t))) {
    const after = t.slice(m.index + m[0].length, m.index + m[0].length + 40);
    if (/^\s+(?:to\s+[a-z-]+\s+)?centur(?:y|ies)\b/i.test(after)) continue;   // a count of centuries stays in words
    if (/^\s+(?:or|to|and)\s+[a-z-]+\s+centur/i.test(after)) continue;
    if (/^[A-Z]/.test(m[0]) && /^[\s-]+(?:[A-Z]|of the [A-Z])/.test(after)) continue;   // a proper name: the Thirty Tyrants, the Twelve Tables
    out.push(m[0]);
  }
  return out;
}
function cardProse(c) {
  const parts = [c.question, c.abstract].concat(Array.isArray(c.questions) ? c.questions : []);
  if (Array.isArray(c.why)) for (const w of c.why) parts.push(typeof w === "string" ? w : w && (w.q || "") + " " + (w.a || "") + " " + (w.text || ""));
  return parts.filter(Boolean);
}
const TRANS_RE = /\btrans(?:\.|lat(?:ed|ion|or)s?\b)|\brevised by\b|\brendered by\b|\bed\.\s/i;
function houseFaults(c) {
  const f = [];
  const words = [].concat(...cardProse(c).map(numberWords));
  if (words.length) f.push(["N.number-word", "a number from 11 upwards is written in words — use numerals (\"18\", \"20\", \"40\"; a count of centuries, a quotation and a proper name excepted): " + words.join(", ")]);
  if (c.quote && TRANS_RE.test(String(c.quote.cite || ""))) f.push(["Q.translator", "the quotation's cite names a translator or edition — give the passage's place only: " + c.quote.cite]);
  return f;
}
module.exports = { houseFaults, numberWords };

if (require.main === module) {
  const { loadCards } = require("./card-io");
  const cards = loadCards().cards;
  const arg = (n) => { const a = process.argv.find((x) => x.startsWith("--" + n + "=")); return a ? a.split("=")[1] : null; };
  const one = arg("card");
  const counts = {};
  let total = 0;
  for (const c of cards) {
    if (one && c.id !== one) continue;
    const f = houseFaults(c);
    if (!f.length) continue;
    const n = f.reduce((s, [r, msg]) => s + (r === "N.number-word" ? msg.split(": ").pop().split(", ").length : 1), 0);
    counts[c.id] = n; total += n;
    if (!process.argv.includes("--check") && !process.argv.includes("--baseline")) for (const [r, msg] of f) console.log(c.id + "  [" + r + "] " + msg);
  }
  if (process.argv.includes("--baseline")) {
    fs.writeFileSync(LEDGER, JSON.stringify({ note: "house-numbers.js: findings per card standing when the rules arrived (2026-12-06). May only go down; --check fails on any card above its row.", total, cards: counts }, null, 0).replace(/,"/g, ",\n\"") + "\n");
    console.log("ledger written: " + Object.keys(counts).length + " cards, " + total + " findings");
  } else if (process.argv.includes("--check")) {
    const L = JSON.parse(fs.readFileSync(LEDGER, "utf8")).cards || {};
    const over = Object.keys(counts).filter((id) => counts[id] > (L[id] || 0));
    if (over.length) {
      console.log("house-numbers: " + over.length + " card(s) gained a number word or a translator in a quotation's cite:");
      for (const id of over) for (const [r, msg] of houseFaults(cards.find((c) => c.id === id))) console.log("  " + id + " [" + r + "] " + msg);
      process.exit(1);
    }
    const down = Object.keys(L).filter((id) => (counts[id] || 0) < L[id]).length;
    console.log("house-numbers: clean against the ledger (" + total + " standing findings on " + Object.keys(counts).length + " cards" + (down ? "; " + down + " card(s) now below their row — run --baseline to lower it" : "") + ")");
  } else console.log("\n" + Object.keys(counts).length + " card(s), " + total + " finding(s)");
}
