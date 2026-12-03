#!/usr/bin/env node
/* eg-audit.js — every MECHANICAL rule of the Ancient Egypt refinement audit, per card. REPORT-ONLY.
 *
 *     node .claude/eg-audit.js [--range=eg-001:eg-010] [--card=eg-050] [--summary] [--all] [--worst]
 *
 *   --range / --card / --summary / --all   as in greece-audit.js
 *   --worst    one line per batch of ten (plan order), with its finding count, worst first
 *
 * THE RULES ARE THE GREECE AUDIT'S, AND SO IS THE CODE (Nov 2026). docs/egypt-refinement-audit.md adopts
 * the settled rules of docs/greece-refinement-audit.md unchanged, so this file hands greece-audit.js a
 * config (prefix, chronology file) and requires it, exactly as rm-audit.js and cnh-audit.js do. A rule
 * changed there is changed here. What Egypt adds is configured below:
 *
 *   Q.date     also deep time ("40,000 years", "BP", "years ago"), as wh-audit.js: Egypt has a prehistory.
 *   L.missing  also a STATE.
 *   G.none     the card's answer term has no glossary entry (key, display title or alias).
 *   G.date     the glossary entry's date and the card's date line share no year — a lead, read by eye.
 *   D.eg-single  a date-line value gives ONE year before 664 BCE with no "c." and no range: Egyptian
 *              chronology before the Late Period is a construct, so every such date is a range or carries
 *              "c." (docs/egypt-chronology.md, "Conventions"). 664 BCE itself, and later years, are fixed.
 *   D.eg-dynasty a dynasty, kingdom or period used AS a date — in a label ("Old Kingdom", "Dynasty 2") or in
 *              a value ("Old Kingdom, c. 2685 – 2100 BCE", "1st Dynasty c. 3100 – 2890 BCE"); a reign
 *              ("Sneferu's reign", "Djoser's serdab") the same way. The line dates the thing itself.
 *   D.eg-name? a label that looks like it names a man, a place or a text: a possessive, or a capitalised
 *              word after the first. A LEAD, read by eye ("Rosetta decree", "Aha succeeds" are caught;
 *              "Attested" and "Made" are not).
 *   D.eg-or    a value offering two dates as "X or Y": two rows instead (`Dated` / `Also dated`).
 *   D.eg-found-first  the FIRST row is a discovery, arrival or acquisition ("Found", "Excavated",
 *              "Reached Turin"): the thing's own date comes first, the find after it.
 *   D.eg-modern-row?  a row that looks like a modern edition, translation, reprint or listing — a lead.
 *   P.protected  the card is one of the PROTECTED individuals (the `protected-cards` block of
 *              docs/egypt-refinement-audit.md): its date line is refined in another thread, so the date
 *              line's own findings (D.shape, D.rows, D.label, D.era, D.not-a-date, D.c-in-range,
 *              D.dangling, D.sort and every D.eg-*) are set aside and this one note counts them.
 *              D.not-in-prose and D.pin still run: the background must carry every year on the line.
 *
 * China's Chinese-name checks (Z.*) are not carried: an eg- card keeps hanzi, traditional and pinyin empty.
 * Exits 0 whatever it finds. Zero dependencies. Not part of the site.
 */
"use strict";
const fs = require("fs"), path = require("path");
const { loadGlossary } = require("./gloss-io.js");

const PREFIX = "eg";
const G = loadGlossary();
const norm = (s) => String(s || "").replace(/<[^>]*>/g, "").replace(/_/g, " ").replace(/\s*\([^)]*\)\s*$/, "")
  .normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
const TERM = new Map();   // normalised surface → glossary key
for (const k of Object.keys(G.GLOSSARY || {})) {
  TERM.set(norm(k), k);
  const t = (G.GLOSSARY_TITLES || {})[k]; if (t) TERM.set(norm(t), k);
  ((G.GLOSSARY_ALIASES || {})[k] || []).forEach((a) => TERM.set(norm(a), k));
}
const years = (s) => new Set([...String(s || "").replace(/<[^>]*>/g, " ").matchAll(/\b\d+(?:\.\d+)?\b/g)].map((m) => m[0]));

/* ---------- the protected cards ---------- */
const AUDIT_DOC = path.join(__dirname, "..", "docs", "egypt-refinement-audit.md");
const PROTECTED = new Set();
if (fs.existsSync(AUDIT_DOC)) {
  const m = /```protected-cards\n([\s\S]*?)```/.exec(fs.readFileSync(AUDIT_DOC, "utf8"));
  if (m) m[1].split("\n").forEach((l) => { const r = /^(eg-\d{3,4})\b/.exec(l.trim()); if (r) PROTECTED.add(r[1]); });
}
global.AUDIT_PROTECTED = PROTECTED;   // precheck.js reads it: a protected card's patch may not carry its date line
const SET_ASIDE = /^D\.(shape|rows|label|era|not-a-date|c-in-range|dangling|sort|eg-[\w-]+\??)$/;

/* ---------- the date line, Egypt's way ---------- */
const rowsOf = (ad) => {
  const out = []; const re = /<span class="dt-k">([^<]*)<\/span><span class="dt-v">([^<]*)<\/span>/g; let m;
  while ((m = re.exec(String(ad || "")))) out.push({ k: m[1].trim(), v: m[2].replace(/&nbsp;/g, " ").trim() });
  return out;
};
const DYN = /\b(?:Dynasty|Dynasties|Kingdom|Intermediate|Predynastic|Early Dynastic|Late Period|Ptolemaic|Naqada [IV]+|reign)\b|\b\d+(?:st|nd|rd|th) Dynasty\b/;
const LABEL_WORDS = /^(?:Attested|Dated|Also dated|Made|Built|Carved|Written|Copied|Composed|In use|Occupied|Lived|Flourished|Reigned|Ruled|Founded|Founding|Abandoned|Found|Excavated|Traditional|Conventional|Radiocarbon|Modelled|Spanned|Began|Ended|Named|First|Last|Peak|Height|Cast|Painted|Buried|Burial|Quarried|Mined|Settled|Dedicated|Inscribed|Compiled|Interval|Humid|Wet|Dry|Domesticated|Introduced)\b/;
function egDateChecks(c, finding) {
  const rows = rowsOf(c.answerDate);
  rows.forEach((r, i) => {
    const v = r.v, k = r.k;
    // one year before 664 BCE, no c., no range
    if (/BCE/.test(v) && !/\bc\.|–|-|\bBP\b|years ago/.test(v)) {
      const ys = [...v.matchAll(/(?<![\d,.])(\d{3,4})(?![\d,.])/g)].map((m) => +m[1]);
      if (ys.some((y) => y > 664)) finding("D.eg-single", "\"" + k + " " + v + "\" gives one year before 664 BCE with no c. and no range");
    }
    if (DYN.test(k)) finding("D.eg-dynasty", "label \"" + k + "\" names a dynasty, kingdom, period or reign");
    else if (DYN.test(v)) finding("D.eg-dynasty", "value \"" + v + "\" names a dynasty, kingdom, period or reign");
    const nameish = /['’]s\b/.test(k) || /^\S+\s.*\b[A-Z][a-z]/.test(k)
      || (!LABEL_WORDS.test(k) && /^[A-Z][a-z]+\s+(?:succeeds|accession|reign|serdab|decree|burials?|tomb|annals?)\b/i.test(k));
    if (nameish) finding("D.eg-name?", "label \"" + k + "\" may name a man, a place or a text");
    if (/\bor\b/.test(v)) finding("D.eg-or", "\"" + v + "\" offers two values: two rows (Dated / Also dated)");
    if (i === 0 && /^(?:Found|Excavated|Discovered|Unearthed|Reached|Acquired|Bought|Identified|Deciphered)\b/.test(k) && rows.length > 0)
      finding("D.eg-found-first", "the first row \"" + k + "\" is a find, not the thing's own date");
    if (/^(?:Published|Edition|Edited|Translated|Reprinted|Listed|Catalogued|Exhibited)\b/.test(k))
      finding("D.eg-modern-row?", "row \"" + k + "\" looks like a modern edition, translation or listing");
  });
}

function extraChecks(c, finding) {
  const key = TERM.get(norm(c.answerText || c.answer)) || TERM.get(norm(c.answer));
  if (!key) finding("G.none", "no glossary entry for \"" + norm(c.answer) + "\"");
  else {
    const gd = (G.GLOSSARY_DATES || {})[key];
    if (gd && c.answerDate) {
      const a = years(gd), b = years(c.answerDate);
      if (a.size && b.size && ![...a].some((y) => b.has(y))) finding("G.date", "glossary " + key + " dates it \"" + gd + "\"; the date line shares no figure");
    }
  }
  egDateChecks(c, finding);
}

function filter(c, out) {
  if (!PROTECTED.has(c.id)) return out;
  const kept = out.filter(([r]) => !SET_ASIDE.test(r));
  const n = out.length - kept.length;
  if (n) kept.push(["P.protected", "date line protected (another thread): " + n + " date-line finding(s) set aside"]);
  return kept;
}

global.AUDIT_CFG = {
  prefix: PREFIX, chronology: "egypt-chronology.md", name: "eg-audit", max: 1000,
  extraQDate: /\b\d[\d,.]*\s*(?:million|thousand|billion)?\s*years\b|\b(?:Mya|kya|BP|Ma)\b|\byears ago\b/i,
  extraPlaceKinds: ["state"],
  extraChecks, filter,
};

if (process.argv.includes("--worst")) {
  const log = console.log; const lines = [];
  console.log = (...a) => lines.push(a.join(" "));
  process.argv = process.argv.filter((a) => a !== "--worst" && a !== "--summary");
  require("./greece-audit.js");
  console.log = log;
  const per = {}; let cur = null;
  const ID = new RegExp("^(" + PREFIX + "-\\d+)\\s");
  for (const l of lines) {
    const m = ID.exec(l); if (m) { cur = m[1]; per[cur] = 0; continue; }
    if (cur && /^\s{4}\S/.test(l) && !/^\s{4}P\.protected/.test(l)) per[cur]++;
  }
  const batches = {};
  Object.keys(per).forEach((id) => { const b = Math.ceil(+id.slice(PREFIX.length + 1) / 10); batches[b] = (batches[b] || 0) + per[id]; });
  Object.keys(batches).sort((a, b) => batches[b] - batches[a] || a - b).forEach((b) => {
    const lo = (b - 1) * 10 + 1, hi = b * 10, p = (n) => PREFIX + "-" + String(n).padStart(3, "0");
    log("B" + String(b).padEnd(4) + p(lo) + "–" + p(hi) + "  " + batches[b] + " finding(s)");
  });
} else {
  require("./greece-audit.js");
}
