#!/usr/bin/env node
/*
  check-citations.js — every citation's AUTHOR NAMES and YEAR, checked against Crossref.

    node .claude/check-citations.js [--prefix=wh-] [--card=wh-249] [--term=Fu_Hao]
                                   [--artefacts] [--all] [--verbose] [--refresh]

  Exit 1 on any mismatch, so it can guard a batch the way check-style.js does.
  Needs the network; with none it says so and exits 0 rather than failing a build
  for a fact it could not check.

  WHY IT EXISTS, which is the whole point of committing it.

  Europe PMC — the way into most of the paywalled literature from here — returns
  author lists as INITIALS: "Liu C, Sainsbury V", "Ding K, Li S, Ding A, Lu H".
  A Chicago note wants full given names, and expanding those initials by hand
  produces names that read perfectly and are wrong: Chunlin Liu for Cheng Liu,
  Vanessa Sainsbury for Victoria Sainsbury, Shuo Li for Siyang Li, Huayu Lu for
  Houyuan Lu.  In Aug 2026 EIGHT citations shipped that way across four cards and
  two glossary terms before anyone looked, and the same fault was caught in draft
  three more times in the same week.  A DOI composed from the shape of a
  publisher's identifier (s41598-020-75038-0 for the real s41598-020-75920-x)
  fails the same way and is caught here too, since Crossref simply has no record.

  NOTHING ELSE IN THE PIPELINE CAN SEE THIS.  `add-card.js` checks that a citation
  ENDS IN A URL; `source-audit.js` counts citations; `add-sources.js` checks that
  every source is pointed at by a marker.  All of them pass a citation whose author
  never wrote it.  A reader cannot see it either — the name is plausible, the DOI
  resolves, the paper is real — so it is exactly the silent failure a committed
  checker is for.  N4 of docs/glossary-citation-plan.md records the same fault
  arriving by the other route: content fetched without its metadata, and the
  metadata composed from what the prose sounded like.

  WHAT IT CHECKS, and what it deliberately does not:

  1. AUTHORS.  The names the CITATION lists must be Crossref's first authors, in
     order.  The test runs that way round on purpose: a citation is free to stop
     after three names and write "et al.", and demanding a fixed count would fail
     an honest citation for being short.  What it may never do is name somebody who
     did not write the paper, or put them out of order — which is exactly what
     expanding initials produces.  Names are read off the text before the article
     title, so the journal and the title cannot be mistaken for people.

  2. YEAR.  One of the years Crossref carries must appear in the citation.  ANY of
     them: an advance-access paper is issued online in one year and printed in the
     next, and a Chicago note cites the issue, so both are right.

  It does NOT check page numbers, volume, issue or the title's wording: Crossref's
  own records disagree with the published article often enough there that a checker
  would cry wolf.  Read those off the article.

  CROSSREF IS A RECORD, NOT AN AUTHORITY.  Three of its records are wrong about a
  name Folio has right — a dropped letter, a title-cased Dutch tussenvoegsel, a
  Catalan double surname parsed as a given name — so those three are DECLARED in
  CROSSREF_WRONG with their reasoning rather than re-derived on every run.  A row
  matches only when the DOI, the cited name AND Crossref's name all agree, so it
  can never quietly excuse a different fault on the same paper.

  A citation with no DOI and no PMC id is REPORTED AS UNCHECKED, never as passing —
  an out-of-copyright book on archive.org has no record to check against, and
  saying "ok" about it would be the checker lying.  Run with --verbose to list them.

  Answers are cached in .claude/.crossref-cache.json (gitignored) so a re-run costs
  nothing; --refresh throws the cache away.
*/
"use strict";
const fs = require("fs");
const path = require("path");
const https = require("https");

const ROOT = path.join(__dirname, "..");
const CACHE = path.join(__dirname, ".crossref-cache.json");
const CHECK_AUTHORS = 5;
const UA = "research-reader/1.0";

const argv = process.argv.slice(2);
const arg = (k) => { const a = argv.find((x) => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : null; };
const has = (k) => argv.includes(`--${k}`);

/* ---------- load the corpus ---------- */
global.window = {};
/* Card citations live in the LAZY data-extra/<prefix>.js, not in the eager data.js: a reader
   that requires data.js alone finds no sources at all and reports "0 works cited" over a fully
   cited corpus.  card-io.js is the one door that joins the halves — see its header. */
const CARDS = require(path.join(__dirname, "card-io.js")).loadCards().cards;
const { loadGlossary } = require(path.join(__dirname, "gloss-io.js"));
const G = loadGlossary();

let ART = [];
try {
  const w = {};
  // the citations live in the LAZY artefacts-extra.js, not in the eager index — see artefact-io.js
  w.ARTEFACTS = require("./artefact-io.js").loadArtefacts();
  ART = w.ARTEFACTS || [];
} catch (e) { /* artefacts are optional */ }

/* ---------- collect the citations we were asked about ---------- */
const prefix = arg("prefix");
const oneCard = arg("card");
const oneTerm = arg("term");
const all = has("all") || (!prefix && !oneCard && !oneTerm && !has("artefacts"));

const items = []; // { where, cite }
const push = (where, list) => (list || []).forEach((cite) => items.push({ where, cite }));

for (const c of CARDS) {
  if (oneCard) { if (c.id === oneCard) push(c.id, c.sources); continue; }
  if (prefix) { if (String(c.id).startsWith(prefix)) push(c.id, c.sources); continue; }
  if (all) push(c.id, c.sources);
}
const GS = G.GLOSSARY_SOURCES || {};
for (const k of Object.keys(GS)) {
  if (oneTerm) { if (k === oneTerm) push(k, GS[k]); continue; }
  if (oneCard || prefix) continue;
  if (all) push(k, GS[k]);
}
if (all || has("artefacts")) for (const a of ART) push(a.id || a.name, a.sources);

/* ---------- one row per distinct WORK, remembering where it is used ---------- */
const works = new Map(); // key -> { cite, where:Set }
for (const it of items) {
  const m = it.cite.match(/https?:\/\/[^\s,)\]]+/);
  const key = (m ? m[0] : it.cite).replace(/[.,]$/, "");
  if (!works.has(key)) works.set(key, { cite: it.cite, where: new Set() });
  works.get(key).where.add(it.where);
}

/* ---------- resolve each key to a DOI ---------- */
function doiFromKey(key) {
  let m = key.match(/doi\.org\/(10\.[^\s]+)$/i);
  if (m) return { doi: decodeURIComponent(m[1]), via: "doi" };
  m = key.match(/(PMC\d+)/i);
  if (m) return { pmc: m[1].toUpperCase(), via: "pmc" };
  return null;
}


/* ---------- the names a citation actually lists ----------
   The author region is everything before the article title (which house style opens
   with a curly quote) or, for a book, before the italicised title.  Splitting that on
   commas and "and" gives the names; the role words are dropped, "et al." simply ends
   the list, and anything with no space in it is not a person's full name. */
const ROLE = /^(trans|ed|eds|comp|rev)\.?$/i;
function citedAuthors(plain) {
  let head = plain.split(/[\u201c"]/)[0];
  const cut = head.search(/\bet al\.?/i);
  if (cut >= 0) head = head.slice(0, cut);
  return head
    .split(/,| and /)
    .map((s) => s.trim().replace(/[.,;]+$/, "").trim())
    .filter((s) => s && !ROLE.test(s) && /\s/.test(s) && /^[A-Z\u00C0-\u024F]/.test(s));
}

/* Comparing a name to a Crossref record, in the two ways it can go wrong.
   Crossref is inconsistent about given names — "F. Diez-Martin" for one paper,
   "Fernando Diez-Martin" for the next — so the test has to be in two tiers.
   A SURNAME that differs, or a FULL given name that differs from a full given
   name, is an error.  A citation that spells out a name Crossref abbreviates
   cannot be verified from here at all: that is reported for the eye, because it
   is the one place a fabricated given name can hide. */
const ENT = { amp:"&", lt:"<", gt:">", quot:'"', apos:"'", nbsp:" ", eacute:"é", Eacute:"É", egrave:"è",
  agrave:"à", aacute:"á", Aacute:"Á", uacute:"ú", iacute:"í", oacute:"ó", ntilde:"ñ", ccedil:"ç",
  uuml:"ü", ouml:"ö", auml:"ä", euml:"ë", iuml:"ï", ocirc:"ô", ecirc:"ê", acirc:"â", ucirc:"û", icirc:"î",
  aring:"å", oslash:"ø", szlig:"ß", scaron:"š", ccaron:"č", zcaron:"ž", rsquo:"\u2019", lsquo:"\u2018" };
const unent = (s) => s.replace(/&(#x?[0-9a-f]+|[a-zA-Z]+);/gi, (m, k) =>
  k[0] === "#" ? String.fromCodePoint(parseInt(k[1] === "x" || k[1] === "X" ? k.slice(2) : k.slice(1), k[1] === "x" || k[1] === "X" ? 16 : 10)) : (ENT[k] !== undefined ? ENT[k] : m));

/* Crossref writes a hyphenated surname with U+2010 (Marie‐Helene Moncel) where the
   citation has an ASCII hyphen, and both spellings are the same name.  Fold the
   dash family together, or three good citations are reported as three wrong ones. */
/* AND THE SAME FAULT ONE LETTER OVER: a legacy record writes í as a DOTLESS ı
   (U+0131) carrying a combining acute, so stripping the accent leaves "Jirı
   Svoboda" against our "Jiri Svoboda" and a good citation is reported as a wrong
   one.  Fold the dotless pair onto their dotted forms.  It cannot mask a real
   difference, because the diacritic strip above has already merged every accented
   i with a plain one — this only finishes the job on the base letter. */
const fold = (s) => unent(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/\u0131/g, "i").replace(/\u0237/g, "j")
  .replace(/[\u2010\u2011\u2012\u2013\u2014\u2212]/g, "-")
  .replace(/[.\u2019'\u2018]/g, "").replace(/\s+/g, " ").trim().toLowerCase();

/* SUFFIXES are a Crossref field of their own, so a citation carrying "Jr" is not
   disagreeing with a record that omits it. */
const SUFFIX = /^(jr|sr|ii|iii|iv)$/;
/* "G.M. MacDonald", "I.S.O. Matero" and "J.C Long" are Crossref writing several
   initials as one token; split them so they compare against a spelled-out name
   letter by letter.  THE TEST IS PER TOKEN, ON THE RAW TEXT — decided from the
   whole string (does this NAME contain an initials cluster anywhere?) it splits
   every short surname into letters as soon as an initial appears beside one, so
   "Jeffrey C. Long" and "J.C Long" compared as different people and Long, Wang,
   Chen and Ma were all reported wrong. */
const CLUSTER = /^(?:[A-Za-z]\.){1,4}[A-Za-z]?\.?$/;
function words(s) {
  return unent(s).split(/\s+/).flatMap((raw) => {
    const w = fold(raw);
    return CLUSTER.test(raw.trim()) ? w.split("") : [w];
  }).filter((w) => w && !SUFFIX.test(w));
}
const parts = (s) => { const w = words(s); return { given: w.slice(0, -1), family: w[w.length - 1] || "" }; };
const isInitial = (w) => w.length === 1;
/* CROSSREF IS A RECORD, NOT AN AUTHORITY, and three of its records are wrong about
   a name Folio has right.  A checker that cries wolf on them is a checker nobody
   runs, so they are DECLARED, with the reason and the evidence, rather than left to
   be re-derived every time.  A row is (DOI, what the citation says, what Crossref
   says): all three must match, so it can never quietly excuse a different fault on
   the same paper.  Add one only after reading the article's own byline. */
const CROSSREF_WRONG = [
  // The byline puts surnames first. The author contributions under "Drafting
  // the Article" give the corresponding author as Marieke Dewitte (PMC7261674).
  ["10.1016/j.esxm.2020.02.008", "Marieke Dewitte", "Dewitte Marieke"],
  // The byline at https://pmc.ncbi.nlm.nih.gov/articles/PMC2722355/ puts the CBOL Plant
  // Working Group first. Crossref starts with the first individual contributor (bio-458).
  ["10.1073/pnas.0905845106", "CBOL Plant Working Group", "Peter M. Hollingsworth"],
  // The article byline and author metadata at https://pmc.ncbi.nlm.nih.gov/articles/PMC4033271/
  // spell Johannes Müller with ü. Crossref misdecodes its two UTF-8 bytes (bio-375, 376 and 399).
  ["10.3389/fgene.2014.00138", "Johannes Müller", "Johannes M\u00c3\u00bcller"],
  // This IAU Transactions commission report is in French, and its byline "M. F. Schlesinger" is
  // "Monsieur F. Schlesinger" (the co-authors are "MM." Bosler and the rest): Crossref deposited the
  // honorific as an initial. Read Nov 2026 for astro-065.
  ["10.1017/S0251107X00016345", "F. Schlesinger", "M. F. Schlesinger"],
  // Ecosystem Transformation publishes its bylines in LATIN and deposits the RUSSIAN ones:
  // Crossref carries \u0421.\u0410. \u041b\u0438\u0442\u0432\u0438\u043d\u0441\u043a\u0430\u044f and her six co-authors in Cyrillic, where the article's own
  // first page prints "S.A. Litvinskaya, S.N. Gorbov, S.S. Tagiverdiev, N.V. Salnik, D.A. Kozyrev,
  // P.N. Skripnikov, A.Yu. Matetskaya" above the abstract and repeats each beside an ORCID.
  ["10.23859/estr-240206", "S. A. Litvinskaya", "\u0421.\u0410. \u041b\u0438\u0442\u0432\u0438\u043d\u0441\u043a\u0430\u044f"],
  ["10.23859/estr-240206", "S. N. Gorbov", "\u0421.\u041d. \u0413\u043e\u0440\u0431\u043e\u0432"],
  ["10.23859/estr-240206", "S. S. Tagiverdiev", "\u0421.\u0421. \u0422\u0430\u0433\u0438\u0432\u0435\u0440\u0434\u0438\u0435\u0432"],
  ["10.23859/estr-240206", "N. V. Salnik", "\u041d.\u0412. \u0421\u0430\u043b\u044c\u043d\u0438\u043a"],
  ["10.23859/estr-240206", "D. A. Kozyrev", "\u0414.\u0410. \u041a\u043e\u0437\u044b\u0440\u0435\u0432"],
  ["10.23859/estr-240206", "P. N. Skripnikov", "\u041f.\u041d. \u0421\u043a\u0440\u0438\u043f\u043d\u0438\u043a\u043e\u0432"],
  ["10.23859/estr-240206", "A. Yu. Matetskaya", "\u0410.\u042e. \u041c\u0430\u0442\u0435\u0446\u043a\u0430\u044f"],
  // Science & Technique (sat.bntu.by) deposits this byline exactly as it prints its own preferred
  // citation line — "Grakhov V.P., Kislyakov M.A., Kislyakov \u0410.\u0410." — with the THIRD author's
  // initials in CYRILLIC beside a Latin surname, where the first two authors carry Latin initials.
  // That is a mixed-script artefact of the deposit rather than two different alphabets in one byline,
  // and a Cyrillic homoglyph inside a Latin name is the one thing a citation must not ship: it breaks
  // search and reads as corruption. The citation writes all three sets of initials in Latin.
  ["10.21122/2227-1031-2025-24-4-307-316", "A. A. Kislyakov", "\u0410. \u0410. Kislyakov"],
  // Elsevier deposited this 1999 J. Hum. Evol. byline with spacing acute accents AFTER the vowel
  // ("Ferna\u00b4ndez-Jalvo", "D\u0131\u00b4ez", "Ca\u00b4ceres"), a typesetting artefact; PubMed 10497001 prints the
  // byline as "Fern\u00e1ndez-Jalvo Y, Carlos D\u00edez J, C\u00e1ceres I, Rosell J". Read Oct 2026.
  ["10.1006/jhev.1999.0324", "Yolanda Fern\u00e1ndez-Jalvo", "Yolanda Ferna\u00b4ndez-Jalvo"],
  ["10.1006/jhev.1999.0324", "J. Carlos D\u00edez", "J. Carlos D\u0131\u00b4ez"],
  ["10.1006/jhev.1999.0324", "Isabel C\u00e1ceres", "Isabel Ca\u00b4ceres"],
  // The NArFU Vestnik deposit reverses the name fields — Crossref carries given "Ushakov",
  // family "M.V." — and files the institute as a first author beside it. The article's own
  // landing page for the DOI prints the byline "Ушаков, М.В." (Ushakov Mikhail Vilorevich),
  // so the Chicago form "M. V. Ushakov" is right and the record is the thing that is wrong.
  ["10.17238/issn2227-6572.2016.2.24", "M. V. Ushakov", "Ushakov M.V."],
  // Humanitarian Vector reverses the name fields on this record — Crossref carries given "Tsyrenov",
  // family "Chingis Ts." — beside an empty phantom author entry. The article's own first page prints
  // the byline "Chingis Ts. Tsyrenov" in English and "Цыренов Ч. Ц." in its copyright line, so
  // Tsyrenov is the surname and the record is the thing that is wrong.
  ["10.21209/1996-7853-2020-15-6-189-197", "Chingis Ts. Tsyrenov", "Tsyrenov Chingis Ts."],
  // Renwen Zhongguo xuebao deposits this byline in characters only, given "希清" before family "張",
  // so a romanised citation can never match it. The journal's own page prints "張希清 (ZHANG Xiqing)";
  // the citation gives the pinyin name in Chinese order with the characters beside it (cnh-426).
  ["10.24112/sinohumanitas.142503", "Zhang Xiqing 張希清", "希清 張"],
  // Kavkazologiya deposits its bylines surname-first with no family/given split, so
  // Crossref carries "Yakhutl Yuri A." The journal's own English article page
  // (caucasology.ru/jour/article/view/588?locale=en_US) prints "Yuri A. Yakhutl".
  ["10.31143/2542-212X-2025-2-52-62", "Yuri A. Yakhutl", "Yakhutl Yuri A."],
  // The deposited given name has lost its first letter: Crossref carries "nga Alexandrovna
  // Druzhinina". The journal's own article page (journals.urfu.ru, adsv/article/view/7325)
  // prints the author block as "Victor Nikolaevich Chkhaidze, Inga Alexandrovna Druzhinina".
  ["10.15826/adsv.2023.51.009", "Inga Alexandrovna Druzhinina", "nga Alexandrovna Druzhinina"],
  // The New Research of Tuva publishes English titles and bylines and deposits the RUSSIAN
  // ones: Crossref carries Иванна Витальевна Отрощенко for the author the journal's own
  // English metadata (and DOAJ, which takes it from the journal) names Ivanna V. Otroshchenko.
  ["10.25178/nit.2019.4.17", "Ivanna V. Otroshchenko", "\u0418\u0432\u0430\u043d\u043d\u0430 \u0412\u0438\u0442\u0430\u043b\u044c\u0435\u0432\u043d\u0430 \u041e\u0442\u0440\u043e\u0449\u0435\u043d\u043a\u043e"],
  // Kavkazologiya deposited this byline surname-first with no family/given split, so
  // Crossref carries "Dzarakhov Magomed M." The article's own PDF prints the full Russian
  // form, Магомед Макшарипович Дзарахов, above the abstract.
  ["10.31143/2542-212X-2024-3-432-446", "Magomed M. Dzarakhov", "Dzarakhov Magomed M."],
  // Kavkazologiya again, the same surname-first deposit with no family/given split, so
  // Crossref carries "Zhansitov Osman A." The journal's own English article page
  // (caucasology.ru/jour/article/view/91?locale=en_US) prints "Osman A. Zhansitov".
  ["10.31143/2542-212X-2024-3-133-142", "Osman A. Zhansitov", "Zhansitov Osman A."],
  // Kavkazologiya a fourth time, the same surname-first deposit, so Crossref carries
  // "Akopyan Zaven V." The journal's own English article page
  // (caucasology.ru/jour/article/view/325?locale=en_US) prints "Zaven V. Akopyan" twice over,
  // in its author block and again in its citation line.
  ["10.31143/2542-212X-2023-1-108-123", "Zaven V. Akopyan", "Akopyan Zaven V."],
  // The New Research of Tuva again, the same split as the Otroshchenko row above: the journal
  // publishes English titles and bylines and deposits the RUSSIAN ones, so Crossref carries
  // \u0410\u044f\u043d\u0430 \u0410\u043d\u0430\u0439-\u043e\u043e\u043b\u043e\u0432\u043d\u0430 \u0421\u0430\u043c\u0434\u0430\u043d for the author its own English metadata (and DOAJ, which takes it
  // from the journal) names Ayana A. Samdan \u2014 the form gru-076 already cites her under for a
  // different article in a different journal.
  ["10.25178/nit.2017.4.9", "Ayana A. Samdan", "\u0410\u044f\u043d\u0430 \u0410\u043d\u0430\u0439-\u043e\u043e\u043b\u043e\u0432\u043d\u0430 \u0421\u0430\u043c\u0434\u0430\u043d"],
  // Vestnik KRAUNC deposits the RUSSIAN byline where the article itself is set in Latin script:
  // Crossref carries \u0410.\u0412. \u0428\u0438\u0442\u043e\u0432, and the paper's own first page prints "A.V. Shitov D.P. Dolgov
  // A. A. Barsukov" above the abstract, with the same Latin form in its copyright line and in
  // the "For citation" line at its foot.
  ["10.26117/2079-6641-2019-29-4-223-231", "A. V. Shitov", "\u0410.\u0412. \u0428\u0438\u0442\u043e\u0432"],
  ["10.26117/2079-6641-2019-29-4-223-231", "D. P. Dolgov", "\u0414.\u041f. \u0414\u043e\u043b\u0433\u043e\u0432"],
  ["10.26117/2079-6641-2019-29-4-223-231", "A. A. Barsukov", "\u0410.\u0410. \u0411\u0430\u0440\u0441\u0443\u043a\u043e\u0432"],
  // Kemerovo deposited this byline with a CYRILLIC Е (U+0415) as the middle initial, which
  // defeats the initials comparison, so the record reads as a differing given name rather
  // than as an abbreviation. The journal's own author page prints Гульнара Е. Мамаева.
  ["10.21603/2078-8975-2017-4-63-69", "Gulnara E. Mamaeva", "G. \u0415. Mamaeva"],
  // Arkheologiya Evraziyskikh Stepey publishes English titles and bylines and deposits the
  // RUSSIAN ones: Crossref carries Анна Алексеевна Пайзерова and Ольга Львовна Швец for the
  // authors the journal's own English metadata names Anna A. Paizerova and Olga L. Shvets.
  ["10.24852/2587-6112.2023.4.124.128", "Anna A. Paizerova", "\u0410\u043d\u043d\u0430 \u0410\u043b\u0435\u043a\u0441\u0435\u0435\u0432\u043d\u0430 \u041f\u0430\u0439\u0437\u0435\u0440\u043e\u0432\u0430"],
  ["10.24852/2587-6112.2023.4.124.128", "Olga L. Shvets", "\u041e\u043b\u044c\u0433\u0430 \u041b\u044c\u0432\u043e\u0432\u043d\u0430 \u0428\u0432\u0435\u0446"],
  // Quaestio Rossica deposited this byline with a CYRILLIC А (U+0410) in place of the Latin A,
  // and spelled the given name "Aleksandr" where the journal prints "Aleksander", so Crossref
  // carries "Аleksandr Uzhankov". The article's own page at qr.urfu.ru prints "Aleksander
  // Uzhankov" under Authors, in Latin script; the deposit is the one that is wrong, on both counts.
  ["10.15826/qr.2019.4.425", "Aleksander Uzhankov", "Аleksandr Uzhankov"],
  // Springer's own article page for this paper prints the byline "Széll, György" in its
  // citation metadata, but the deposit reached Crossref in ASCII, where ö became "oe" and
  // é lost its accent, giving "Gyoergy Szell". The journal is the one that is right.
  ["10.1186/s40856-017-0014-5", "György Széll", "Gyoergy Szell"],
  // Routledge deposited this editor's name with the two halves swapped, so Crossref carries
  // given "Westra" and family "Richard". Crossref's OWN record for a review of the same book
  // (10.1111/j.1944-8287.2008.01011.x) prints "Richard Westra" in its title, which settles it.
  ["10.4324/9781315249612", "Richard Westra", "Westra Richard"],
  // The USGS Publications Warehouse catalogue record for this open-file report misspells
  // its first author, and Crossref relays the deposit. The report itself prints "by D. G.
  // Jordan and O. J. Cosner" on its title page, and its own Selected References list a
  // 1963 paper by "Ward, P. E., and Jordan, D.G." — two places inside the document, both
  // Jordan. The catalogue is the one that is wrong.
  ["10.3133/ofr72201", "D. G. Jordan", "D.G. Jordon"],
  // DergiPark deposited this byline in Turkish CAPITALS, and the all-caps form cannot keep
  // the dotless i: Crossref carries "GOKBAYIR" with a dotted I, where the journal's own
  // article metadata (citation_author) prints "Gokmen Gunay Gokbayir" with the dotless one.
  ["10.48146/odusobiad.1288135", "Gökmen Günay Gökbayır", "Gökmen Günay GÖKBAYIR"],
  // Erdem deposited this byline in ASCII, writing the Danish o-with-stroke as a plain o,
  // so Crossref carries "Jens Hoyrup". The article's own title page prints "JENS HØYRUP",
  // and Ø is a letter in its own right rather than an accent, so the diacritic fold cannot
  // reach it.
  ["10.32704/erdem.1986.5.445", "Jens Høyrup", "Jens Hoyrup"],
  // Filozofija i drustvo deposited this byline in ASCII, transliterating the Serbian
  // D-with-stroke as "Dj" and dropping the acute, so Crossref carries "Drago Djuric".
  // The article's own title page and its running head both print "Drago Đurić".
  ["10.2298/FID1301277D", "Drago Đurić", "Drago Djuric"],
  // Theological Reflections deposited this byline in caps with a CYRILLIC Н (U+041D) in
  // place of the Latin H, so Crossref carries "KНARLAMOV". The article itself prints the
  // name in Latin script in its own copyright line ("© V. Kharlamov, 2016").
  ["10.29357/issn.2521-179X.2016.16.120", "Vladimir Kharlamov", "Vladimir KНARLAMOV"],
  // Persee deposited the PUBLISHER in the author field for this CRAI communication:
  // "E. J Brill" appears in its bibliography, and the article's own first page reads
  // "par m. claude rilly". Crossref relays the deposit, so the record is wrong and the
  // citation is right.
  ["10.3406/crai.2019.96830", "Claude Rilly", "E. J Brill"],
  // Crossref has parsed three Chinese bylines given surname-first, so the family
  // names land in the given-name field: the article's own byline is Yuxin Feng,
  // Yunxia Tian and Xiaoyu Lv.
  ["10.1371/journal.pone.0299286", "Yuxin Feng", "Feng Yuxin"],
  ["10.1371/journal.pone.0299286", "Yunxia Tian", "Tian Yunxia"],
  ["10.1371/journal.pone.0299286", "Xiaoyu Lv", "Lv Xiaoyu"],
  // Crossref has transposed given and family for both authors of this paper: it
  // holds given "Borowska" / family "Anna". The journal's own article page lists
  // "Anna Borowska" and "Elzbieta Rzeszutko" with their affiliations, and its own
  // How-to-Cite block renders them "Borowska, A., & Rzeszutko, E. (2014)".
  ["10.7494/csci.2014.15.4.365", "Anna Borowska", "Borowska Anna"],
  ["10.7494/csci.2014.15.4.365", "Elzbieta Rzeszutko", "Rzeszutko Elzbieta"],
  // The article's own title page spells it Jacques; Crossref has dropped the c.
  ["10.14430/arctic1218", "Jacques Cinq-Mars", "Jaques Cinq-Mars"],
  // Radiocarbon's own page gives van der Plicht, a Dutch tussenvoegsel Crossref has
  // both title-cased and misspelt.
  ["10.1017/S0033822200030666", "Johannes van der Plicht", "Johannes Van Der Plight"],
  // Crossref has parsed the Catalan double surname as a given name, giving
  // "Autuori Josep Cervello"; the article is by Josep Cervello-Autuori.
  ["10.3406/arnil.2005.896", "Josep Cervelló-Autuori", "Autuori Josep Cervelló"],
  // Family name first and the Polish diacritics stripped: the byline is Sławomir Karaś.
  ["10.12691/ajcea-5-6-3", "Sławomir Karaś", "Karas Slawomir"],
  // Crossref has dropped the c: the sinologist is Léon Vandermeersch.
  ["10.3406/oroc.1986.927", "Léon Vandermeersch", "Léon Vandermeersh"],
  // Crossref has split the hyphenated surname and abbreviated the given names.
  ["10.1038/srep45027", "Juan Antonio Ballesteros-Cánovas", "J. A. Ballesteros Cánovas"],
  // A transliteration variant of one archaeologist: Elena Efimovna Kuz'mina.
  ["10.3406/arasi.1983.1162", "Elena E. Kuz'mina", "Elen Efimovna Kuz'mina"],
  // Crossref has captured the honorific where the given name belongs; the paper is A. P. Laurie's.
  ["10.9750/psas.057.41.45", "A. P. Laurie", "Principal Laurie"],
  // Crossref carries the shorter of a two-part surname: Aubin Nzeukou Nzeugang.
  ["10.1016/j.heliyon.2021.e07608", "Aubin Nzeukou Nzeugang", "A.N. Nzeukou"],
  // Zograf files its bylines surname-first and Crossref has relayed the deposit as
  // given "Teteriatnikov", family "Natalia". The article's own footnotes cite her as
  // N. Teteriatnikov, and Dumbarton Oaks publishes her as Natalia Teteriatnikov.
  ["10.2298/ZOG0530009T", "Natalia Teteriatnikov", "Teteriatnikov Natalia"],
  // Crossref has Stephen; the article's own byline is Steven P. Ashby, and the ORCID
  // it carries on that byline (0000-0003-1420-2108) registers Steven Paul Ashby.
  // Crossref itself spells him Steven on 10.3176/arch.2020.1.01, under the same ORCID.
  ["10.11141/ia.30.3", "Steven P. Ashby", "Stephen P. Ashby"],
  // Persee’s metadata for this article is OCR-derived and mangles the byline twice over:
  // its reference block reads "Skydou Christian" and Crossref relays it. The article’s own
  // first page prints "CHRISTIANE SEYDOU" above the title, and the Journal des africanistes
  // published her under that name throughout.
  ["10.3406/jafr.1988.2246", "Christiane Seydou", "Christian Skydou"],
  // Slovene deposited this byline in a different romanisation of the Cyrillic surname
  // Флоря than the journal itself prints: Crossref carries "Boris Floria", where the
  // article's own first page heads it "Boris N. Florya" and its own recommended citation
  // reads "Florya B. N. (2018)". Neither form is a misspelling, so this row is not a
  // claim that Crossref is wrong about the man — it is a note that Folio follows the
  // spelling a reader will meet at the top of the PDF the citation points at.
  ["10.31168/2305-6754.2018.7.2.19", "Boris N. Florya", "Boris Floria"],
  // China Perspectives' deposit, and OpenEdition's own author metadata for the page, spell the
  // author "Zeming Chen", but the issue's editorial introduction on the same page names him four
  // times as Chen Ziming (陈子明), the historian of 1957 and former political prisoner. "Zeming" is a
  // mis-romanisation of 子明 in the metadata; the citation follows the name the journal prints.
  ["10.4000/chinaperspectives.2553", "Chen Ziming", "Zeming Chen"],
  // ICCT's deposit carries the author as "Meryl Demuynk", but the policy brief's own title page
  // (and ICCT's author page) read "Méryl Demuynck": Crossref has dropped the accent and a letter.
  // Folio follows the spelling a reader meets on the PDF the citation points at (gga-022).
  ["10.19165/2021.2.08", "Méryl Demuynck", "Meryl Demuynk"],
  // BIPPA deposits Liu Jun's byline as "Jun LIU" (given name first, family name capitalised), but the
  // 1985 paper's own first page prints "Liu Jun, Zhejiang Provincial Museum" in the Chinese order
  // (cnh-803). Folio follows the spelling on the page the citation points at.
  ["10.7152/bippa.v6i0.11235", "Liu Jun", "Jun LIU"],
  // J-STAGE's Crossref record for Newhall (Indogaku Bukkyogaku Kenkyu 66, no. 3) has the given and
  // family fields swapped ("NEWHALL" as the given name, "Thomas" as the family name). J-STAGE's own
  // article page prints the byline "NEWHALL Thomas", surname first in capitals: Thomas Newhall (cnh-886).
  ["10.4259/ibk.66.3_1157", "Thomas Newhall", "NEWHALL Thomas"],
];
/* The same, for a YEAR Crossref states in a published-print record and gets wrong.
   A row is (DOI, the year the citation gives, the year Crossref gives). */
const CROSSREF_YEAR_WRONG = [
  // Sprague et al. print "2017, 3(2), 86-100" on the journal's first page.
  // https://journals.lub.lu.se/jpor/article/download/20390/18328/48602
  ["10.17505/jpor.2017.08", 2017, 2018],
  // Studia Białorutenistyczne numbers volume 10 as its 2016 volume — the journal's own article
  // page gives 2016 and the DOI itself is minted `sb.2016.10.55` — while Crossref carries a
  // published-print date of 11 January 2017, the day the volume was deposited. The Vestnik VolSU
  // rows below are the same fault: a January deposit of the previous year's volume.
  ["10.17951/sb.2016.10.55", 2016, 2017],
  // Numdam registered DOIs for the Revue d'histoire des mathematiques back catalogue in 2018
  // and deposited the REGISTRATION date as published-print, so the record carries no volume,
  // no issue and no pages either. The articles print their own reference at the head of the
  // first page: "Revue d'histoire des mathematiques, 4 (1998), p. 261-288" and "12 (2006),
  // p. 169-197". Read Sep 2026 off the numdam PDFs.
  ["10.24033/rhm.76", 1998, 2018],
  ["10.24033/rhm.39", 2006, 2018],
  // OpenEdition deposits a DOI for an OLD article at the moment of registration, and the
  // "print" year Crossref carries is that registration rather than the article's own date.
  // Brussels Studies states its own: "Collection générale, document 78, mis en ligne le
  // 23 juin 2014"; Crossref has published-print 2016 and created 2017-01-11.
  ["10.4000/brussels.1227", 2014, 2016],
  // The same journal, the same fault the other way: document 185 says 15 octobre 2023 and
  // Crossref has 2022. Worth knowing that a draft citation AGREED with Crossref here and
  // both were wrong — only the journal's own "Pour citer cet article" line settles it.
  ["10.4000/brussels.7085", 2023, 2022],
  // A third OpenEdition journal, the same fault: VertigO's own "Référence électronique" line
  // reads "10-3 | Décembre 2010, mis en ligne le 20 décembre 2010", and Crossref carries
  // published-print 2011 with the record created 2011-04-02.
  ["10.4000/vertigo.10594", 2010, 2011],
  // Tyche: Beiträge zur Alten Geschichte, Band 7 is 1992; Crossref prints 1993.
  ["10.15661/tyche.1992.007.20", 1992, 1993],
  // Vestnik VolSU dates volume 24, issue 6 to 2019 on the article's own first page
  // and in the citation line it prints ("2019, vol. 24, no. 6, pp. 81-89"); Crossref
  // carries the issue's January 2020 print deposit instead.
  ["10.15688/jvolsu4.2019.6.6", 2019, 2020],
  // The same issue of Vestnik VolSU (24.6), same reason.
  ["10.15688/jvolsu4.2019.6.22", 2019, 2020],
  // Routledge deposits a chapter DOI months before the volume appears, so Crossref
  // carries a print date one year earlier than the book's own imprint. Romans at War
  // (ed. Armstrong and Fronda) says "First published 2020" on its copyright page and
  // Crossref dates its chapters 1 October 2019.
  ["10.4324/9781351063500-2", 2020, 2019],
  ["10.4324/9781351063500-3", 2020, 2019],
  ["10.4324/9781351063500-4", 2020, 2019],
  ["10.4324/9781351063500-11", 2020, 2019],
  // Same again: Running Rome and Its Empire (ed. Lopez Garcia) says "First published
  // 2024" and carries a 2024 copyright line; Crossref dates its chapters 30 Oct 2023.
  ["10.4324/b23090-16", 2024, 2023],
  // Golden Growth (Gill and Raiser, World Bank): Crossref carries a published-print date of 18 April
  // 2011 on a record it created in April 2012. The book was launched in 2012 (Bruegel's report page
  // for the launch event is dated 19 July 2012) and the World Bank prints 2012. Read Oct 2026.
  ["10.1596/978-0-8213-8965-2", 2012, 2011],
];
const yearAllowed = (doi, plain, years) => CROSSREF_YEAR_WRONG.some(
  (r) => r[0].toLowerCase() === String(doi).toLowerCase() && plain.includes(String(r[1])) && years.includes(r[2]));
const allowed = (doi, cited, real) => CROSSREF_WRONG.some(
  (r) => r[0].toLowerCase() === String(doi).toLowerCase() && fold(r[1]) === fold(cited) && fold(r[2]) === fold(real));
function compareName(cited, real) {
  const a = parts(cited), b = parts(real);
  if (a.family !== b.family) return "wrong";
  const n = Math.min(a.given.length, b.given.length);
  let expanded = false;
  for (let i = 0; i < n; i++) {
    const x = a.given[i], y = b.given[i];
    if (x === y) continue;
    if (isInitial(y) && x[0] === y) { expanded = true; continue; }   // citation spells out what Crossref abbreviates
    if (isInitial(x) && y[0] === x) continue;                        // and the other way round is safe
    return "wrong";
  }
  return expanded ? "expanded" : "ok";
}
/* ---------- network, with a cache ---------- */
let cache = {};
const CACHE_REV = 2; // bump when the shape of a cached record changes
if (!has("refresh")) { try { const c = JSON.parse(fs.readFileSync(CACHE, "utf8")); if (c._rev === CACHE_REV) cache = c; } catch (e) {} }
cache._rev = CACHE_REV;
let netFailed = false;

function get(url) {
  return new Promise((res) => {
    const req = https.get(url, { headers: { "User-Agent": UA } }, (r) => {
      let d = "";
      r.setEncoding("utf8");
      r.on("data", (c) => (d += c));
      r.on("end", () => res({ code: r.statusCode, body: d }));
    });
    req.on("error", () => res({ code: 0, body: "" }));
    req.setTimeout(30000, () => { req.destroy(); res({ code: 0, body: "" }); });
  });
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* does doi.org lead anywhere? cached like the rest */
async function resolves(doi) {
  const k = "live:" + doi.toLowerCase();
  if (cache[k] !== undefined) return cache[k];
  const r = await new Promise((res) => {
    const req = https.request("https://doi.org/" + encodeURI(doi), { method: "HEAD", headers: { "User-Agent": UA } }, (x) => res(x.statusCode));
    req.on("error", () => res(0));
    req.setTimeout(20000, () => { req.destroy(); res(0); });
    req.end();
  });
  const ok = r >= 200 && r < 400;
  cache[k] = ok;
  return ok;
}

async function pmcToDoi(pmc) {
  const k = "pmc:" + pmc;
  if (cache[k]) return cache[k];
  const u = "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=" +
            encodeURIComponent("PMCID:" + pmc) + "&format=json&pageSize=1&resultType=core";
  for (let a = 0; a < 3; a++) {
    await sleep(a ? 2000 : 0);
    const r = await get(u);
    if (r.code !== 200) continue;
    try {
      const doi = JSON.parse(r.body).resultList.result[0].doi;
      if (doi) { cache[k] = doi; return doi; }
    } catch (e) {}
  }
  return null;
}

async function crossref(doi) {
  const k = "doi:" + doi.toLowerCase();
  if (cache[k] && (cache[k].missing || cache[k].years)) return cache[k];
  const u = "https://api.crossref.org/works/" + encodeURI(doi);
  for (let a = 0; a < 4; a++) {
    await sleep(a ? 2500 : 600);
    const r = await get(u);
    if (r.code === 404) { cache[k] = { missing: true }; return cache[k]; }
    if (r.code !== 200) continue;
    try {
      const m = JSON.parse(r.body).message;
      const yr = (k) => (m[k] && m[k]["date-parts"] && m[k]["date-parts"][0] || [])[0] || null;
      const rec = {
        /* A MONONYM is a person's whole name — Mongolian and Indonesian bylines carry
           them — and citedAuthors() drops any token with no space in it, so a record
           keeping one would push every later author one place out of step and report
           three good names as wrong.  Drop them from BOTH sides, not from one. */
        authors: (m.author || []).map((a) => ((a.given || "") + " " + (a.family || "")).trim())
          .filter((n) => n && /\s/.test(n)),
        title: (m.title || [])[0] || "",
        years: [...new Set(["issued", "published-print", "published-online"].map(yr).filter(Boolean))],
        print: !!yr("published-print"),
      };
      cache[k] = rec;
      return rec;
    } catch (e) {}
  }
  netFailed = true;
  return null;
}

/* ---------- run ---------- */
(async () => {
  const bad = [];
  const eyes = [];
  let declared = 0;
  const unchecked = [];
  let checked = 0;

  for (const [key, w] of works) {
    const id = doiFromKey(key);
    if (!id) { unchecked.push({ key, w, why: "no DOI or PMC id" }); continue; }
    const doi = id.doi || (await pmcToDoi(id.pmc));
    if (!doi) { unchecked.push({ key, w, why: "PMC id did not resolve to a DOI" }); continue; }
    const rec = await crossref(doi);
    if (!rec) { unchecked.push({ key, w, why: "Crossref unreachable" }); continue; }
    if (rec.missing) {
      /* Crossref is not the only registration agency. A DOI it has never heard of may
         still resolve — DataCite registers PaleoAnthropology and the Journal of
         Anthropological Sciences among others — so ask doi.org before calling it an
         error. A DOI that resolves is simply unCHECKABLE here; one that does not is. */
      const live = await resolves(doi);
      if (live) unchecked.push({ key, w, why: "the DOI resolves, but Crossref holds no metadata for it" });
      else bad.push({ w, doi, problem: "this DOI resolves nowhere and Crossref has no record of it" });
      continue;
    }
    checked++;

    const plain = w.cite.replace(/<[^>]*>/g, "");
    const listed = citedAuthors(plain);
    if (!rec.authors.length) { unchecked.push({ key, w, why: "Crossref lists no authors" }); continue; }
    if (!listed.length) { unchecked.push({ key, w, why: "no author names could be read from the citation" }); continue; }

    /* A DOI pointing at a DIFFERENT PAPER shows up as a wrong first author, which
       sends the repair the wrong way — the names are not the thing to fix. Compare
       the titles first so the two are told apart. */
    if (rec.title) {
      /* A title can carry quotation marks of its own — “The “I” in egalitarianism: …” —
         and a matcher that stops at the first closing quote captures four characters and
         then reports a perfectly good DOI as a DIFFERENT PAPER.  Chicago ends an article
         title with a comma or full stop INSIDE the closing quote, so look for that; fall
         back to the simple form for a citation punctuated some other way. */
      const q = plain.match(/[\u201c"]([\s\S]{12,}?)[,.][\u201d"]/) ||
                plain.match(/[\u201c"]([^\u201d"]{12,})[\u201d"]/);
      if (q) {
        /* Crossref titles carry markup and are often TRUNCATED at the first tag —
           "Diet of", "When did", "Metopic suture of Taung (" — so a head-to-head
           comparison would call half the corpus a wrong DOI. Strip the markup, accept
           either title being a prefix of the other, and otherwise measure how many of
           the shorter title's words the longer one carries. */
        const flat = (s) => fold(s.replace(/<[^>]*>/g, " ")).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
        const a = flat(q[1]), b = flat(rec.title);
        let same = a.startsWith(b) || b.startsWith(a);
        if (!same) {
          const A = a.split(" "), B = b.split(" ");
          const [short, long] = A.length <= B.length ? [A, new Set(B)] : [B, new Set(A)];
          same = short.filter((x) => long.has(x)).length / short.length >= 0.5;
        }
        /* A journal that publishes bilingually registers ONE of its two titles, so a
           Croatian chapter title against its English original, or a Slovenian one
           against the English, looks like a wrong DOI and is not.  Where the FIRST
           AUTHOR still matches, the DOI is almost certainly right and the titles are
           two names for one paper — that is a judgement, so it goes to the eye rather
           than being called an error or waved through. */
        if (!same && rec.authors.length && listed.length &&
            compareName(listed[0], rec.authors[0]) !== "wrong") {
          eyes.push({ w, doi, names: [`title: Crossref registers this as "${rec.title}"; the author matches, so read the two against each other`] });
        } else if (!same) { bad.push({ w, doi, problem: "this DOI is a DIFFERENT PAPER", real: rec.title }); continue; }
      }
    }

    let clash = null, expanded = [];
    for (let i = 0; i < Math.min(listed.length, rec.authors.length); i++) {
      const verdict = compareName(listed[i], rec.authors[i]);
      if (verdict === "wrong" && allowed(doi, listed[i], rec.authors[i])) { declared++; continue; }
      if (verdict === "wrong") { clash = `author ${i + 1} is "${listed[i]}"; Crossref has "${rec.authors[i]}"`; break; }
      if (verdict === "expanded") expanded.push(`${listed[i]} (Crossref: ${rec.authors[i]})`);
    }
    if (clash) {
      bad.push({ w, doi, problem: clash, real: rec.authors.slice(0, Math.max(3, listed.length) + 1).join(", ") });
      continue;
    }
    /* A YEAR CROSSREF CANNOT ADJUDICATE IS NOT AN ERROR, and where a record has no
       published-print date it cannot adjudicate at all: all it holds is when the
       record went online, which is a DEPOSIT date and may fall either side of the
       issue.  It runs late — Nature Human Behaviour 7, no. 2 is Feb 2023 for a paper
       Crossref dates 2022 — and it runs years early, because a society digitising its
       back catalogue deposits a 1995 volume in 1996 and a 2010 one in 2017.  Chicago
       cites the ISSUE.  So a record with no print date is reported FOR THE EYE and
       never as a mismatch; only a print year the citation does not carry is an error,
       and the three good citations that produced (PSAS 125, PSAS 145, BGSG 43) were
       every one of them a back-catalogue deposit. */
    if (rec.years.length && !rec.years.some((y) => plain.includes(String(y)))) {
      if (rec.print && !yearAllowed(doi, plain, rec.years)) {
        bad.push({ w, doi, problem: `Crossref gives the year as ${rec.years.join(" or ")}, which the citation does not carry` });
        continue;
      }
      eyes.push({ w, doi, names: [`year: Crossref has ${rec.years.join("/")} and the citation cites another issue year`] });
    }
    if (expanded.length) eyes.push({ w, doi, names: expanded });
  }

  try { fs.writeFileSync(CACHE, JSON.stringify(cache)); } catch (e) {}

  console.log("Citation authors and years, against Crossref\n");
  console.log(`  works cited   ${works.size}`);
  console.log(`  checked       ${checked}`);
  console.log(`  unchecked     ${unchecked.length}`);
  console.log(`  mismatched    ${bad.length}`);
  if (declared) console.log(`  declared      ${declared}   (rows of CROSSREF_WRONG — Crossref is the one that is wrong)`);
  console.log(`  to check by eye ${eyes.length}   (a given name Crossref only abbreviates)\n`);

  if (has("verbose") && unchecked.length) {
    console.log("UNCHECKED — no record to check against, which is not the same as correct:");
    for (const u of unchecked) console.log(`  ${[...u.w.where].join(", ")}  (${u.why})\n    ${u.w.cite.replace(/<[^>]*>/g, "").slice(0, 120)}`);
    console.log("");
  }

  if (has("verbose") && eyes.length) {
    console.log("TO CHECK BY EYE — the citation spells out a name Crossref abbreviates, which cannot be");
    console.log("verified from here and is where a fabricated given name hides:");
    for (const e of eyes) console.log(`  ${[...e.w.where].join(", ")}  ${e.doi}\n    ${e.names.join("; ")}`);
    console.log("");
  }

  if (bad.length) {
    console.log("MISMATCHED:");
    for (const b of bad) {
      console.log(`  ${[...b.w.where].join(", ")}  ${b.doi || ""}`);
      console.log(`    ${b.problem}`);
      if (b.real) console.log(`    Crossref: ${b.real}`);
      console.log(`    cite:     ${b.w.cite.replace(/<[^>]*>/g, "").slice(0, 140)}`);
    }
    console.log("\nNEVER EXPAND AN AUTHOR'S INITIALS AND NEVER COMPOSE A DOI — look both up.");
    process.exit(1);
  }

  if (netFailed && !checked) {
    console.log("Crossref could not be reached, so nothing was checked. Not a failure.");
    process.exit(0);
  }
  console.log("every checkable citation matches its record.");
})();
