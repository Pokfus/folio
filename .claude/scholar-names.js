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
 * which is where a coiner whose name is not in the answer goes ({ "<cardId>": { "<Surname>": "<why>" } }, or a plain list).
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

let ALLOW = null;
function allowList() {
  if (!ALLOW) try { ALLOW = JSON.parse(fs.readFileSync(path.join(__dirname, "scholar-allow.json"), "utf8")); } catch (e) { ALLOW = {}; }
  return ALLOW;
}
const plain = (s) => String(s || "").replace(/<sup[^>]*>.*?<\/sup>/g, "").replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ");

/* The surnames of a citation's personal authors, or [] for a translation, an institution or an anonymous record. */
/* The cited printing's year: the first year inside parentheses, else the latest year outside the URL and
   the "accessed" date. null when the citation prints none. */
function printYear(raw) {
  const t = raw.replace(/<[^>]+>/g, "").replace(/https?:\/\/\S+/g, "").replace(/accessed [^.,;]*?\d{4}/gi, "");
  const par = /\([^()]*?\b(1[5-9]\d\d|20[0-2]\d)\b[^()]*\)/.exec(t);
  if (par) return +par[1];
  const all = t.match(/\b(1[5-9]\d\d|20[0-2]\d)\b/g);
  return all ? Math.max(...all.map(Number)) : null;
}

/* The personal authors of a citation, [{ full, surname, year }], or [] for a translation, an institution or an
   anonymous record. */
function sourceAuthors(src) {
  const raw = String(src || "");
  if (/\btrans\.|\btranslated by\b/i.test(raw)) return [];
  const ends = ["“", "\"", "‘", "<i>"].map((q) => raw.indexOf(q)).filter((i) => i > 0);
  if (!ends.length) return [];
  const head = raw.slice(0, Math.min(...ends)).replace(/<[^>]+>/g, "").replace(/\bet al\.?/g, "").replace(/[,\s]+$/, "");
  if (!head || INSTITUTION.test(head) || /\b(of|the|for|on|in)\b/.test(head)) return [];
  const year = printYear(raw), out = [];
  for (const person of head.split(/,|\band\b|&/)) {
    const toks = person.trim().split(/\s+/).filter(Boolean);
    if (toks.length < 2 || toks.length > 5) continue;
    if (!toks.every((t) => NAME.test(t) || PARTICLE.has(t))) continue;
    const last = toks[toks.length - 1].replace(/[.’']+$/, "");
    if (last.length >= 3 && !/^[A-Z]\.?$/.test(last)) out.push({ full: toks.join(" "), surname: last, year });
  }
  return out;
}
const sourceSurnames = (src) => sourceAuthors(src).map((a) => a.surname);

/* BORN AFTER 1800 (2026-12-05, on request: "with 'modern scholars' I meant those born after 1800"). The birth
   year comes from .claude/scholar-births.json (scholar-births.js, Wikidata); where it has none, a work printed
   before 1830 is taken to be by someone born before 1800. */
let BIRTHS = null;
function bornAfter1800(a) {
  if (!BIRTHS) { try { BIRTHS = JSON.parse(fs.readFileSync(path.join(__dirname, "scholar-births.json"), "utf8")); } catch (e) { BIRTHS = {}; } }
  const b = BIRTHS[a.full];
  if (typeof b === "number") return { modern: b > 1800, why: "born " + b };
  if (a.year && a.year < 1830) return { modern: false, why: "cited work printed " + a.year };
  return { modern: true, why: b === null ? "birth year not found" : "not looked up" };
}

/* WHO COINED, INVENTED OR DISCOVERED THE ANSWER TERM may be named (2026-12-05, on request: Thomsen and Lubbock
   invented the three-age system, Dubois discovered Java Man, Wrangham set out the cooking hypothesis). Read
   off the sentence that names the person: a discovery verb, or a coining verb with the answer term, or a
   word such as "name", "term", "concept", in the same sentence. ONLY A HINT, printed beside a flagged name:
   it misread "found" (judged) and "called" (described as) too often to let anything through on its own
   (2026-12-05). Who coined or discovered the answer is decided by a reader and recorded in
   .claude/scholar-allow.json, as are the non-scholars (explorers, officials, witnesses) and false matches. */
const DISCOVER = /\b(discover(?:ed|er|ers|y)|found(?! that)|unearthed|uncovered|finders?|first identified|first described|first recogni[sz]ed)\b/i;
const COIN = /\b(named|coined|introduced|invented|devised|proposed|set out|set it out|called|termed|dubbed|gave (?:it|them|the \w+) (?:its|their|the) names?|first used|formulated|put forward|originated|defined)\b/i;
const ABOUT = /\b(names?|terms?|words?|concepts?|ideas?|hypothes[ie]s|theor(?:y|ies)|schemes?|systems?|models?|labels?)\b/i;
function sentenceOf(text, sur) {
  const re = new RegExp("(^|[^\\p{L}])" + sur.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}])", "u");
  return text.split(/(?<=[.!?])\s+(?=[A-Z‘“"])/).filter((x) => re.test(x));
}
function originator(sents, answer) {
  const head = answer.toLowerCase().replace(/^(the|a|an) /, "").split(/[\s,()]+/).filter((w) => w.length > 3);
  for (const s of sents) {
    if (DISCOVER.test(s)) return "discovered: " + s.match(DISCOVER)[0];
    if (COIN.test(s) && (ABOUT.test(s) || head.some((w) => s.toLowerCase().includes(w)))) return "coined: " + s.match(COIN)[0];
  }
  return null;
}

/* Every modern scholar a card's background names, with the sentence, and every name let through, with why. */
function scholarReport(card, allow) {
  const rep = { flagged: [], allowed: [] };
  const m = /^([a-z0-9]+)-/.exec(String((card && card.id) || ""));
  if (!m || !IN_SCOPE.has(m[1])) return rep;
  allow = allow || allowList();
  const av = allow[card.id] || [], ok = new Set(Array.isArray(av) ? av : Object.keys(av));
  const answer = String(card.answerText || card.answer || "").replace(/<[^>]+>/g, "");
  const text = plain(card.abstract).trim();
  const seen = new Set();
  for (const src of card.sources || []) {
    for (const a of sourceAuthors(src)) {
      const sur = a.surname;
      if (seen.has(sur)) continue;
      const sents = sentenceOf(text, sur);
      if (!sents.length) continue;
      seen.add(sur);
      const out = (why) => rep.allowed.push({ name: a.full, why, sentence: sents[0] });
      if (ok.has(sur)) { out("in scholar-allow.json"); continue; }
      if (answer.includes(sur)) { out("in the answer"); continue; }
      if (glossPeople().has(sur)) { out("a historical figure in the glossary"); continue; }
      const born = bornAfter1800(a);
      if (!born.modern) { out(born.why); continue; }
      const orig = originator(sents, answer);   // a hint only: never lets a name through (see below)
      rep.flagged.push({ name: a.full, why: born.why + (orig ? "; may have " + orig.replace(":", " —") : ""), sentence: sents[0] });
    }
  }
  return rep;
}

/* The modern scholars' surnames a card's background names; [] when none, or when the card is out of scope. */
function scholarFaults(card, allow) {
  return scholarReport(card, allow).flagged.map((f) => f.name.split(" ").pop().replace(/[.’']+$/, ""));
}

module.exports = { scholarFaults, scholarReport, sourceAuthors, sourceSurnames, IN_SCOPE };

if (require.main === module) {
  const args = process.argv.slice(2);
  if (!args.includes("--list")) { console.error("usage: node .claude/scholar-names.js --list [prefix] [--md]"); process.exit(1); }
  const md = args.includes("--md");
  const only = args.find((a) => !a.startsWith("--")) || null;
  const { cards } = require("./card-io.js").loadCards();
  const allow = allowList(), flagged = {}, allowed = {};
  let nf = 0, na = 0;
  for (const c of cards) {
    const p = (/^([a-z0-9]+)-/.exec(c.id) || [])[1];
    if (only && p !== only) continue;
    const r = scholarReport(c, allow);
    const ans = String(c.answerText || c.answer || "").replace(/<[^>]+>/g, "");
    if (r.flagged.length) { (flagged[p] = flagged[p] || []).push({ id: c.id, ans, items: r.flagged }); nf++; }
    if (r.allowed.length) { (allowed[p] = allowed[p] || []).push({ id: c.id, ans, items: r.allowed }); na++; }
  }
  const bold = (sent, name) => { const sur = name.split(" ").pop().replace(/[.’']+$/, ""); return sent.replace(new RegExp("(^|[^\\p{L}])(" + sur.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![\\p{L}])", "gu"), "$1**$2**"); };
  const dump = (by, title) => {
    for (const p of Object.keys(by).sort()) {
      console.log((md ? "### " : "## ") + p + " — " + by[p].length + " card(s)" + (md ? "\n" : ""));
      for (const e of by[p]) {
        if (md) { console.log("- **" + e.id + "** " + e.ans + " — " + e.items.map((x) => x.name + " (" + x.why + ")").join("; ")); e.items.forEach((x) => console.log("  - " + bold(x.sentence, x.name))); }
        else console.log("  " + e.id + "  " + e.items.map((x) => x.name + " [" + x.why + "]").join(", "));
      }
      if (md) console.log("");
    }
  };
  console.log((md ? "## " : "# ") + "Flagged: " + nf + " card(s) name a modern scholar (born after 1800) in the background\n");
  dump(flagged);
  if (md || args.includes("--allowed")) { console.log((md ? "## " : "# ") + "Let through: " + na + " card(s) name someone the rule allows\n"); dump(allowed); }
}
