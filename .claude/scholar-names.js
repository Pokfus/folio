#!/usr/bin/env node
/* scholar-names.js — no modern scholar named in a background, in the history and geography collections.
 *
 *     node .claude/scholar-names.js --list [prefix]   every card that breaks the rule, by collection
 *     const { scholarFaults } = require("./scholar-names.js");   scholarFaults(card) → ["Parker", …]
 *
 * THE RULE (2026-12-04, on request; repeated 2026-12-05 after Egypt and India cards still named them): a
 * card's background never names a modern (post-1800) Western historian or scholar — "Parker combined it
 * with…", "Krauss put it…", "Childe called it…". State the view and let the footnote carry the name. The
 * one exception is the person who coined or originated the answer term (John Lubbock, who named the
 * Neolithic). Writers of the period the card is about (Herodotus, Bernier, Tavernier) are sources of the
 * past, not modern scholars, and may be named. docs/card-authoring.md "Background" has the rule.
 *
 * SCOPE (2026-12-05, on request): history and geography collections ONLY. Naming the researcher is the
 * point of a Psychology, Philosophy, Biology, Palaeontology, Astronomy or Economics card, so those are
 * exempt, and so are the collections that are neither history nor geography (Visual Art, Architecture,
 * Middle-earth, Westeros, Flags). `IN_SCOPE` below is the list; a new history or geography collection
 * joins it.
 *
 * HOW IT FINDS A NAME. A modern scholar a background names is almost always one its own sources cite, so
 * the check reads the AUTHORS of the card's sources: a citation that opens with a personal name (two to
 * four capitalised words, before the title) is a modern author, unless the citation is a translation
 * ("trans.") — then the name is the ancient or period writer's, which may be named. Institutions are
 * skipped (a word such as Museum, University, Institute, Ministry, Society or Library, or a lower-case
 * "of"). Each author's SURNAME is then looked for, whole-word and case-sensitive, in the background's
 * plain text. A surname that appears in the card's answer is allowed (the coiner, or the card about the
 * scholar), and so is one listed for the card in `.claude/scholar-allow.json` ({ "<cardId>": ["Lubbock"] }),
 * which is where a coiner whose name is not in the answer goes, with a reason beside it.
 *
 * WHAT IT CANNOT SEE: a scholar named in the background whom no source of the card cites (rare: the rule's own
 * examples were all cited), and a modern scholar whose book is cited in translation (Erman, "trans. Tirard"),
 * read as an ancient text. WHAT IT OVER-READS: an author who is a period writer the rule allows (Paul Le Jeune,
 * a Jesuit of the 1630s), a source's author whose surname is also a place or a dynasty (Anzick, Gupta), a
 * modern author who is not Western. It cannot tell those apart, so `--list` is a list TO READ, not a verdict,
 * and a card refused for a name the rule allows gets that name in `.claude/scholar-allow.json`.
 *
 * Run by add-card.js through audit-gate.js as the fault `B.modern-scholar` (a --replace may keep one the
 * shipped card already had, as a lead; it may never add one). Zero dependencies. Not part of the site.
 */
"use strict";
const fs = require("fs"), path = require("path");

const IN_SCOPE = new Set([
  // history
  "wh", "gr", "rm", "us", "ru", "in", "cnh", "eg", "ww2", "ww1", "cw", "vk", "jp", "ko", "fr", "me",
  // geography
  "geo", "gw", "gc", "gru", "gin", "hs",
]);
const INSTITUTION = /\b(Museum|Museo|Musée|Museen|University|Universit|Institute|Institut|Ministry|Society|Library|Bibliotheca|Survey|Department|Press|Centre|Center|Council|Foundation|Academy|Office|Service|Trust|Gallery|Archive|Archives|Agency|Commission|Organization|Organisation|Forum|Project|Collection|Kunsthistorisches|Staatliche|Encyclop|Britannica|Corporation|Company|Bureau|Unesco|UNESCO|Government|Republic|Kingdom|Authority|Administration|National|Royal|Ägyptisches|Senate|Union|Assembly|Congress|Watch|Committee|Party|Court|Parliament|Nations|Temples|Bank|Board|Times|News|Post|Review|Journal|Magazine|Herald|Gazette|Guardian|Telegraph|Records|Papers|Studies|Network|Association|Federation|Group|Programme|Program|Station|Observatory|Laboratory|Navy|Army|Force|Command|States|Embassy|Mission|Church|Abbey|Cathedral|Temple|Council|Party|Press|Archive|Database|Atlas|Map|Maps|Confederacy|Online|Museums|Memorial|Secretariat|Resources|Heritage|Statistics|Census|Étude|Karnak)\b/;
const NAME = /^[A-ZÀ-ÖØ-Þ][\p{L}’'\-]+\.?$|^[A-Z]\.$|^(?:[A-Z]\.){2,3}$/u;
const PARTICLE = new Set(["de", "van", "von", "der", "den", "da", "di", "du", "la", "le", "al", "el", "ibn", "bin", "ten", "ter"]);

/* A surname that is a glossary PERSON's — a ruler, a politician, a writer of the past whose own words a card
   cites (Lenin, Lincoln, Nehru, Sima Qian) — is a subject of history, not a modern scholar, and is skipped,
   unless the person is tagged a historian or archaeologist AND lived past 1800. */
let PEOPLE = null;
function glossPeople() {
  if (PEOPLE) return PEOPLE;
  PEOPLE = new Set();
  try {
    const w = require("./gloss-io.js").loadGlossary();
    const T = w.GLOSSARY_TAGS || {}, D = w.GLOSSARY_DATES || {};
    for (const k of Object.keys(T)) {
      const tags = T[k] || [];
      if (!tags.includes("person")) continue;
      const years = (String(D[k] || "").match(/\d{3,4}/g) || []).map(Number);
      const modern = years.length && Math.max(...years) > 1800 && !/BCE/.test(String(D[k] || ""));
      if (modern && tags.some((t) => /historian|historiography|archaeolog|scholar|egyptolog|sinolog|indolog|linguist/.test(t))) continue;
      const last = k.replace(/_\(.*\)$/, "").split("_").pop();
      if (last) PEOPLE.add(last);
    }
  } catch (e) { /* no glossary — check everything */ }
  return PEOPLE;
}

function allowList() {
  try { return JSON.parse(fs.readFileSync(path.join(__dirname, "scholar-allow.json"), "utf8")); } catch (e) { return {}; }
}
const plain = (s) => String(s || "").replace(/<sup[^>]*>.*?<\/sup>/g, "").replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ");

/* The surnames of a citation's personal authors, or [] for a translation, an institution or an anonymous record. */
function sourceSurnames(src) {
  const raw = String(src || "");
  if (/\btrans\.|\btranslated by\b/i.test(raw)) return [];
  const ends = ["“", "\"", "‘", "<i>"].map((q) => raw.indexOf(q)).filter((i) => i > 0);
  if (!ends.length) return [];
  const head = raw.slice(0, Math.min(...ends)).replace(/<[^>]+>/g, "").replace(/\bet al\.?/g, "").replace(/[,\s]+$/, "");
  if (!head || INSTITUTION.test(head) || /\b(of|the|for|on|in)\b/.test(head)) return [];
  const out = [];
  for (const person of head.split(/,|\band\b|&/)) {
    const toks = person.trim().split(/\s+/).filter(Boolean);
    if (toks.length < 2 || toks.length > 5) continue;
    if (!toks.every((t) => NAME.test(t) || PARTICLE.has(t))) continue;
    const last = toks[toks.length - 1].replace(/[.’']+$/, "");
    if (last.length >= 3 && !/^[A-Z]\.?$/.test(last)) out.push(last);
  }
  return out;
}

/* The modern scholars' surnames a card's background names; [] when none, or when the card is out of scope. */
function scholarFaults(card, allow) {
  const m = /^([a-z0-9]+)-/.exec(String((card && card.id) || ""));
  if (!m || !IN_SCOPE.has(m[1])) return [];
  allow = allow || allowList();
  const ok = new Set(allow[card.id] || []);
  const answer = String(card.answerText || card.answer || "");
  const text = plain(card.abstract);
  const hit = new Set();
  for (const src of card.sources || []) {
    for (const sur of sourceSurnames(src)) {
      if (ok.has(sur) || answer.includes(sur) || glossPeople().has(sur)) continue;
      const re = new RegExp("(^|[^\\p{L}])" + sur.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}])", "u");
      if (re.test(text)) hit.add(sur);
    }
  }
  return [...hit];
}

module.exports = { scholarFaults, sourceSurnames, IN_SCOPE };

if (require.main === module) {
  const args = process.argv.slice(2);
  if (!args.includes("--list")) { console.error("usage: node .claude/scholar-names.js --list [prefix]"); process.exit(1); }
  const only = args.find((a) => a !== "--list") || null;
  const { cards } = require("./card-io.js").loadCards();
  const allow = allowList(), by = {};
  for (const c of cards) {
    const p = (/^([a-z0-9]+)-/.exec(c.id) || [])[1];
    if (only && p !== only) continue;
    const f = scholarFaults(c, allow);
    if (f.length) (by[p] = by[p] || []).push(c.id + "  " + f.join(", "));
  }
  let n = 0;
  for (const p of Object.keys(by).sort()) { console.log("## " + p + " — " + by[p].length + " card(s)"); by[p].forEach((l) => console.log("  " + l)); n += by[p].length; }
  console.log(n + " card(s) name a modern scholar in the background (history and geography collections).");
}
