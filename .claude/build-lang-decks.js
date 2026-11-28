#!/usr/bin/env node
/*
  build-lang-decks.js — writes `lang-decks.js`, the EAGER catalogue of the language decks in `decks/`.

    node .claude/build-lang-decks.js

  WHY A CATALOGUE EXISTS AT ALL.  The decks in `decks/` are 181 MB across 44 files and nothing on the
  site linked to one until Aug 2026 ("ensure that all our language collections are visible on the
  Collections page in their own Languages section").  A section that listed them by FETCHING them would
  cost a reader the whole shelf to draw a list, so what ships is the metadata — a title, a subtitle, a
  card count and a size, a few hundred bytes each — and the file itself is fetched only when somebody
  presses Add.  It is the Library's own arrangement: `BOOKS` is eager so the shelf can paint and a
  book's text is lazy.

  IT IS GENERATED, NEVER HAND-EDITED.  Every figure here is read off the deck file it describes, so a
  rebuilt deck cannot come to disagree with the row that offers it — which is the failure this shape is
  chosen to prevent, and it would be silent: a row claiming 500 words over a deck that now holds 700
  looks exactly like a row.

  THE LANGUAGE IS MATCHED FROM THE FILE NAME AGAINST A DECLARED LIST, AND AN UNMATCHED FILE IS AN ERROR
  rather than a file quietly left out.  The names do not follow one pattern — `DELE-A1-Spanish`,
  `French-Phrases`, `Italian-Core-Vocabulary`, `Mandarin-Idioms` — so a rule about position would drop
  three of them; what every one of them does carry is the language's own name somewhere in it.  Matching
  TWO languages is an error too: a deck the catalogue could file under either is a deck nobody would
  find twice.

  IT CARRIES THE SUBDECK TREE and not merely a count of one, so the page can draw a deck's own decks
  as a curated collection draws its subdecks.  A node's count is CARDS rather than notes, for the reason
  the deck's own count is.

  IT CARRIES A CONTENT REVISION, `rev`, AND THAT IS WHAT LETS A DOWNLOADED DECK BE UPDATED (Sep 2026,
  on a bug report that a card repaired weeks earlier still read the old pinyin).  A deck file is fetched
  once and written to IndexedDB, and `langDeckDownload` returns early for a deck already mounted — so
  before this every content repair reached only readers who had not yet downloaded the deck.  `rev` is
  the first 12 hex of a SHA-256 over the deck's CARDS, GLOSSARY and NOTE TYPES (the types since 2026-11-28,
  so a change of layout alone is offered too), canonically keyed, and deliberately
  NOT over the file's bytes: `exportedAt`, key order and whitespace all move without a word changing,
  and a row that says "update available" when nothing has changed is one a reader learns to ignore.
  The site compares it against the copy it holds; see `langDeckStale` in app.js.

  THE ORDER IS THE ORDER THE ROWS ARE DRAWN IN, and it is by TOTAL SPEAKERS (see `total` below) and then by the level the
  exam itself names, because a learner reads a ladder from the bottom.  A deck that is not a level
  (phrases, a core vocabulary) sorts last within its language, that being where a learner reaches it.
*/
"use strict";
const fs = require("fs");
const formsTable = require("./decks/forms-table-fix.js");
const path = require("path");
const crypto = require("crypto");
const ROOT = path.join(__dirname, "..");
const DIR = path.join(ROOT, "decks");
const OUT = path.join(ROOT, "lang-decks.js");

/* The languages a deck may be filed under. The `word` is what is looked for in the file name; `name` is
   what a reader is shown. Adding a language is one row plus its deck files.

   `l1` IS FIRST-LANGUAGE SPEAKERS IN MILLIONS, and it is what the languages are ORDERED by (Aug 2026,
   on request: "Order the language decks by number of native speakers"). It is a rounded published
   figure rather than a precise one — the sources differ by a few million and nothing here turns on the
   difference, since all it decides is which banner is drawn above which. NATIVE speakers, deliberately:
   counting second-language speakers would put Indonesian, which perhaps forty million people grow up
   with and two hundred million use, above four of the languages above it, and a shelf ordered on a
   figure nobody can check reads as no order at all.

   `total` IS FIRST- PLUS SECOND-LANGUAGE SPEAKERS IN MILLIONS, and since Nov 2026 IT is what orders the
   languages (on request: "all active language collections are always sorted by the amount of speakers in
   the world", then "I meant speakers in the world for both lists" — this shelf and the Active decks list,
   which follows LANG_DECKS' order). The figures are Ethnologue's 2026 totals as tabled in Wikipedia's "List
   of languages by total number of speakers", read 2026-11-09, except where that table splits a language
   the shelf treats as one: Arabic is all varieties (Ethnologue 28th ed., 411 L1 + 70 L2, Wikipedia's infobox),
   Persian is Farsi + Dari + Tajik (Ethnologue 28th ed., 127, infobox), Polish, Ukrainian and Czech are their
   infobox totals (43, 39 and 12), and Romanian and Greek, whose infoboxes give no second-language figure, are their L1
   (22, 13.5). Tagalog is the 2026 table's 87; Dutch, Zulu and Swedish are their infobox totals (30, 28, 13), Irish the census figures in its row (2.1);
   Hungarian, Serbian, Danish, Finnish, Norwegian and Icelandic, with no second-language figure, are their L1 (12, 8.2, 5.5, 5, 4.3, 0.39). Hebrew is its infobox total (9, Ethnologue 2018). Latin and Old English stay 0. `l1` is kept beside it, and a language
   added with no `total` falls back to its `l1` (and is reported) rather than sorting as NaN. */
const LANGS = [
  { word: "Mandarin", name: "Mandarin Chinese", l1: 941, total: 1183 },
  { word: "Spanish", name: "Spanish", l1: 486, total: 561 },
  // Ethnologue 28th ed. (2020–2024 figures), via Wikipedia's infobox, read 2026-11-09: native speakers of ALL
  // varieties. The decks teach Modern Standard Arabic, which almost nobody speaks as a first language, but the
  // figure is what orders a language on this shelf and every other row counts a language's speakers too.
  { word: "Arabic", name: "Arabic", l1: 411, total: 481 },
  { word: "Hindi", name: "Hindi", l1: 345, total: 611 },          // Census of India 2011, via Wikipedia's infobox, read 2026-11-09
  { word: "Bengali", name: "Bengali", l1: 242, total: 274 },      // Wikipedia's infobox (Ethnologue 28th ed. and the 2011 census, 2011–2023), read 2026-11-09
  { word: "Portuguese", name: "Portuguese", l1: 236, total: 269 },
  { word: "Russian", name: "Russian", l1: 145, total: 210 },     // Ethnologue 28th ed. (2026), via Wikipedia, read 2026-10-30
  { word: "Japanese", name: "Japanese", l1: 124, total: 126 },  // Ethnologue (29th ed., 2026), via Wikipedia's list, read 2026-10-30
  { word: "Persian", name: "Persian (Farsi)", l1: 91, total: 127 }, // Farsi + Dari + Tajik, Ethnologue 28th ed., via Wikipedia's infobox, read 2026-11-09
  { word: "Vietnamese", name: "Vietnamese", l1: 86, total: 97 },
  /* CANTONESE (Nov 2026): Wikipedia's Cantonese article gives no speaker figure in its infobox, so the row is
     Yue Chinese's, of which standard Cantonese is by far the largest variety: 85 million L1 (Ethnologue 28th
     ed., via the Yue Chinese infobox) and 86 total (the "List of languages by total number of speakers"
     table), both read 2026-11-15. The word "Cantonese" files no Mandarin deck: those are named "Mandarin-". */
  { word: "Cantonese", name: "Cantonese", l1: 85, total: 86 },  // Ethnologue 28th ed., via Wikipedia's infobox, read 2026-11-09
  { word: "Turkish", name: "Turkish", l1: 85, total: 94 },        // Wikipedia's infobox (Ethnologue 2022 says 77.6)
  { word: "Telugu", name: "Telugu", l1: 83, total: 96 },          // Census of India 2011 (82.97 million), via Wikipedia's infobox, read 2026-11-09
  { word: "Korean", name: "Korean", l1: 81, total: 82 },          // Wikipedia's infobox (81.2 million, as of 2020), read 2026-11-09
  { word: "Tamil", name: "Tamil", l1: 79, total: 86 },          // Ethnologue 28th ed., via Wikipedia's infobox (78.7 million, 2011–2019), read 2026-11-09
  { word: "Urdu", name: "Urdu", l1: 78, total: 246 },            // Ethnologue 28th ed., via Wikipedia's infobox (77.7), read 2026-11-09
  { word: "German", name: "German", l1: 76, total: 133 },
  { word: "French", name: "French", l1: 74, total: 334 },
  { word: "Italian", name: "Italian", l1: 65, total: 66 },
  { word: "Hausa", name: "Hausa", l1: 58, total: 94 },            // Ethnologue 28th ed., via Wikipedia's infobox, read 2026-11-09
  { word: "Yoruba", name: "Yoruba", l1: 48, total: 53 },         // Wikipedia's "List of languages by total number of speakers" (Ethnologue 2026: 48 L1 + 5 L2), read 2026-11-15; the infobox gives 47.9 L1, 49.9 total (Ethnologue 28th ed., 2023)
  { word: "Amharic", name: "Amharic", l1: 35, total: 60 },       // Ethnologue 28th ed. (34.9 L1, 2020; 60.0 total, 2019–2020), via Wikipedia's infobox, read 2026-11-15
  { word: "Somali", name: "Somali", l1: 24, total: 24 },         // Wikipedia's infobox (Ethnologue, 23.8 million, 2019–2024), read 2026-11-16; no second-language figure, so `total` is its L1
  { word: "Indonesian", name: "Indonesian", l1: 43, total: 255 },
  { word: "Polish", name: "Polish", l1: 40, total: 43 },          // Ethnologue (27th ed., 2021), via Wikipedia's infobox, read 2026-11-09
  { word: "Tagalog", name: "Tagalog", l1: 33, total: 87 },      // Wikipedia's infobox (32.8 million, Ethnologue 28th ed.), read 2026-11-09
  { word: "Ukrainian", name: "Ukrainian", l1: 32, total: 39 },    // Ethnologue 28th ed. (2023 figure), via Wikipedia's infobox, read 2026-11-09
  { word: "Dutch", name: "Dutch", l1: 25, total: 30 },              // Wikipedia's infobox (2021 figure), read 2026-11-09
  { word: "Thai", name: "Thai", l1: 27, total: 71 },              // Ethnologue 28th ed., via Wikipedia's infobox, read 2026-11-09
  { word: "Romanian", name: "Romanian", l1: 22, total: 22 },    // Wikipedia's infobox (22.2 million, Ethnologue 27th ed., 2020), read 2026-11-09
  { word: "Khmer", name: "Khmer (Cambodian)", l1: 19, total: 21 }, // Ethnologue 28th ed. (19.5 L1, 2019; 20.5 total, 2019–2024), via Wikipedia's infobox, read 2026-11-15
  { word: "Greek", name: "Greek", l1: 13.5, total: 13.5 },          // Wikipedia's infobox (2015 figure), read 2026-11-09
  { word: "Zulu", name: "Zulu", l1: 12, total: 28 },            // Wikipedia's infobox (Ethnologue), 12.1 million, read 2026-11-09
  { word: "Hungarian", name: "Hungarian", l1: 12, total: 12 },    // Wikipedia's infobox (12 million, 2021–2023), read 2026-11-09
  /* CZECH (Nov 2026): Wikipedia's infobox (read 2026-11-16) gives L1 9.8 million (2021) and a total of 12 million
     (L1 + L2, 2012–2021), both Ethnologue 28th ed. */
  { word: "Czech", name: "Czech", l1: 9.8, total: 12 },
  { word: "Swedish", name: "Swedish", l1: 9.9, total: 13 },      // Ethnologue 25th ed. (2012–2021 figures), via Wikipedia's infobox, read 2026-11-09
  { word: "Serbian", name: "Serbian", l1: 8.2, total: 8.2 },      // Wikipedia's infobox (8.2 million, Ethnologue 28th ed., 2022–23), read 2026-11-16; no second-language figure
  { word: "Bulgarian", name: "Bulgarian", l1: 6.8, total: 7.9 },   // Wikipedia's infobox (Ethnologue 28th ed. and the 2021 census, 2019–2023: 6.76 L1, 1.16 L2, 7.92 total), read 2026-11-16
  { word: "Danish", name: "Danish", l1: 5.5, total: 5.5 },        // Wikipedia's infobox (5.52 million, Ethnologue 18th ed., 2012), read 2026-11-15; no second-language figure
  { word: "Hebrew", name: "Hebrew", l1: 5, total: 9 },         // Wikipedia's infobox (Ethnologue 2018: 9 million speakers of Modern Hebrew, 5 million native), read 2026-11-12
  { word: "Swahili", name: "Swahili", l1: 5, total: 95 },       // Wikipedia's infobox, 5.3 million L1 (Ethnologue 27th ed.; 92 million L2), read 2026-11-09
  { word: "Finnish", name: "Finnish", l1: 5, total: 5 },        // Wikipedia's infobox ("5.0 million", Finland 4.75 million in 2023), read 2026-11-15
  { word: "Mongolian", name: "Mongolian", l1: 5, total: 5 },    // Wikipedia's infobox (Ethnologue 28th ed.: 5.05 million, 2020–2022), read 2026-11-16; no second-language figure
  { word: "Lao", name: "Lao", l1: 3.7, total: 4.5 },          // Wikipedia's infobox (Ethnologue 27th ed.: 3.69 million L1, 2015; 0.80 million L2), read 2026-11-15
  /* NORWEGIAN (Nov 2026): Wikipedia's infobox (read 2026-11-15) gives 4.32 million native speakers (2012, De Smedt et
     al., The Norwegian Language in the Digital Age) and no second-language figure, so `total` is its L1, as Hungarian's. */
  { word: "Norwegian", name: "Norwegian", l1: 4.3, total: 4.3 },
  /* IRISH (Nov 2026): Wikipedia's infobox (read 2026-11-12) gives no first-language figure ("unknown"); `l1` is
     its daily speakers outside the education system, 71,968 (Republic, census 2022) + 43,557 (Northern Ireland,
     census 2021), and `total` those stating they can speak it, 1,873,997 (Republic, 2022) + 228,600 (NI, 2021). */
  { word: "Irish", name: "Irish", l1: 0.12, total: 2.1 },
  /* ICELANDIC (Nov 2026): Wikipedia's infobox (read 2026-11-15) gives 388,720 speakers (Ethnologue 26th ed.) and no
     second-language figure, so `total` is its L1, as Norwegian's. */
  { word: "Icelandic", name: "Icelandic", l1: 0.39, total: 0.39 },
  /* NAVAJO (Nov 2026): Wikipedia's infobox (read 2026-11-16) gives 170,000 speakers (2019 census figure) and no
     separate second-language figure, so `total` is its L1, as Icelandic's. */
  { word: "Navajo", name: "Navajo", l1: 0.17, total: 0.17 },
  /* LATIN HAS NO NATIVE SPEAKERS, so its l1 is 0 and it sorts last — the honest place for a language
     nobody grows up with, and the one a figure cannot argue with. Not a guess at a number. */
  { word: "Latin", name: "Latin", l1: 0, total: 0 },
  /* OLD ENGLISH (Nov 2026) has no native speakers — it was last spoken about nine hundred years ago — so its
     figure is 0 and it sorts after every living language, which is also where a reader looks for it. The
     word is "Old-English" with the hyphen, so no future deck with "English" in its name is filed under it. */
  { word: "Old-English", name: "Old English", l1: 0, total: 0 },
];
const L1 = {};
LANGS.forEach((L) => {
  if (typeof L.total !== "number") console.warn("build-lang-decks: " + L.name + " has no `total` speakers figure; ordering it by its l1");
  L1[L.name] = typeof L.total === "number" ? L.total : L.l1;
});

/* A level inside a language, lowest first. Anything unmatched sorts after every level — a phrase book is
   not a rung on the ladder and a learner meets it once the words are in hand. */
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
function levelRank(title) {
  /* AN ALPHABET COMES BEFORE EVERY LEVEL (Oct 2026, Russian): its level decks carry no
     transliteration, so the alphabet is the first thing a learner opens, not a phrase book after them. */
  if (/\bAlphabet\b/.test(title)) return -1;
  /* MANDARIN'S THREE BEGINNER DECKS (Nov 2026, docs/mandarin-review.md "The beginner pass"). Pinyin and
     tones is the rung below everything: every card's reading is written in it. The character parts sit
     between it and Level 1, whose characters they are; the first phrases follow Level 1, whose words they
     are made of. Tested BEFORE the level rule below, which would read the "Level 1" in a title and file
     the parts deck beside Level 1 itself. */
  if (/\bPinyin and tones\b/.test(title)) return -2;
  /* BOPOMOFO (Nov 2026, on request) is the other way the cards write a reading: beside Pinyin and tones,
     just after it, and before the character parts. */
  if (/\bBopomofo\b/.test(title)) return -1.5;
  if (/\bCharacter parts for Level 1\b/.test(title)) return -1;
  if (/\bFirst phrases\b/.test(title)) return 0.5;
  /* ZULU'S NOUN CLASSES AND SOUNDS COME BEFORE A1 (Nov 2026): Zulu is written in the Latin alphabet, so its
     first deck is the classes and clicks every word card names, Hindi's alphabet's counterpart. */
  if (/\bNoun Classes\b/.test(title)) return -1;
  /* CANTONESE'S JYUTPING AND TONES COME BEFORE A1 (Nov 2026): Chinese characters are not an alphabet, so the
     collection's first deck is the romanisation and the six tones every word card prints. */
  if (/\bJyutping\b/.test(title)) return -1;
  /* SPANISH'S SOUNDS AND SPELLING COME BEFORE A1 (Nov 2026, docs/lang-decks.md "The Spanish beginner pass"):
     the alphabet is the reader's own, but ñ, ll, rr, j, the silent h, c and g before e and i, and the
     written accent are not, and no word card says how they are read. */
  /* RUSSIAN'S SOUNDS AND SPELLING COME AFTER ITS ALPHABET (Nov 2026, docs/lang-decks.md "The Russian beginner
     pass"): the deck says how the letters are read, so it stands between the alphabet (-1) and A1 (0). */
  if (/^Russian — Sounds and spelling$/.test(title)) return -0.5;
  if (/\bSounds and spelling\b/.test(title)) return -1;
  const m = /\b([ABC][12])\b/.exec(title);
  if (m) return LEVELS.indexOf(m[1]);
  /* THE KANA COME BEFORE EVERY LEVEL: Japanese cannot be read at all until hiragana and katakana are learnt, so
     those two decks are the rung below N5, not a phrase book after the ladder. Hiragana first, as it is taught. */
  if (/\bHiragana\b/.test(title)) return -2;
  if (/\bKatakana\b/.test(title)) return -1;
  /* THEN THE FIRST WORDS AND THE FIRST LEVEL'S KANJI (Nov 2026), both below N5: the greetings and particles the
     JLPT lists file at N3 and above, and the kanji N5's fronts are written with. A kanji deck sits just below
     the level it is for; the ranks are fractions because only their order is read. */
  if (/\bFirst Words\b/.test(title)) return -0.5;
  const kj = /\bKanji for JLPT N([1-5])\b/.exec(title);
  if (kj) return 5 - Number(kj[1]) - 0.5;
  /* THE JLPT COUNTS DOWNWARD — N5 is the first level and N1 the last — so its number is inverted, as UKBI's
     peringkat would be. Left to the rules below, "JLPT N5" matches none, ranks 90 and the shelf sorts the five
     alphabetically: N1 first, upside down, with nothing to say so. */
  const j = /\bJLPT N([1-5])\b/.exec(title);
  if (j) return 5 - Number(j[1]);
  /* KOREAN'S STAGES ARE LETTERED — the NIKL list's A, B and C — and "Stage A" matches no rule below it. */
  const k = /\bStage ([ABC])\b/.exec(title);
  if (k) return "ABC".indexOf(k[1]);
  const u = /\bUKBI (\d)\b/.exec(title);          // Indonesian's own seven predicates, numbered from the bottom
  if (u) return Number(u[1]) - 1;
  /* THE LEVEL IS TESTED BEFORE THE STANDARD, and the order is load-bearing: every Mandarin title reads
     "HSK 3.0 Level N", so a rule that looks for the standard first ranks all seven of them on the 3 and
     the shelf falls back to sorting them alphabetically — Level 1, Level 2, Levels 7–9, Level 3. */
  const l = /\bLevels? (\d)\b/.exec(title);
  if (l) return Number(l[1]) - 1;
  const h = /\bHSK (\d)\b/.exec(title);
  if (h) return Number(h[1]) - 1;
  return 90;
}

/* A GITIGNORED DECK FILE IS SKIPPED, and that is not tidiness: a combined file (`All-Languages`,
   `French-A1-C2`, the five per-language ones) is an ARTEFACT of the decks it combines, regenerable
   and deliberately uncommitted — so it is present on the machine that built it and absent on the
   deployed site. Catalogued, it would be a row whose Add fetches a 404 for every reader but one,
   and `test-lang-decks.js` asserts no catalogued deck is gitignored. The names are read out of
   `.gitignore` rather than guessed at from a pattern, since "combined" is not a shape a file name
   carries. */
const IGNORED = new Set(
  fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8").split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.indexOf("decks/") === 0 && l.endsWith(".folio-deck.json"))
    .map((l) => l.slice("decks/".length))
);
const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".folio-deck.json") && !IGNORED.has(f)).sort();
if (!files.length) { console.error("no deck files in decks/"); process.exit(1); }

const rows = [];
for (const f of files) {
  const hits = LANGS.filter((L) => f.indexOf(L.word) >= 0);
  if (hits.length !== 1) {
    console.error("! " + f + " matches " + hits.length + " languages (" + hits.map((h) => h.word).join(", ") + ") — add a row to LANGS or rename the file");
    process.exit(1);
  }
  const bytes = fs.statSync(path.join(DIR, f)).size;
  const d = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
  // the content revision — see the header. Keys are sorted at every level so that a re-serialisation
  // that moves them cannot move the hash. The note types (templates and CSS) are in it since
  // 2026-11-28: a layout-only change (the forms table) reached nobody who already held the deck.
  const canon = (v) => Array.isArray(v) ? v.map(canon)
    : (v && typeof v === "object") ? Object.keys(v).sort().reduce((o, k) => (o[k] = canon(v[k]), o), {}) : v;
  const rev = crypto.createHash("sha256")
    .update(JSON.stringify(canon({ cards: d.cards || [], gloss: d.gloss || {}, types: (d.meta || {}).types || {} })))
    .digest("hex").slice(0, 12);
  const m = d.meta || {};
  /* A WORD'S FORMS ARE A TABLE (2026-11-28, on request). A generator re-run writes its own card CSS,
     which lays the Forms row out as a wrapping line; refuse the deck until forms-table-fix.js has
     appended the table block again. */
  for (const t of Object.values(m.types || {})) {
    const css = (t && t.css) || "";
    if ((/\.uc-forms\b/.test(css) || /\.uc-cjl\b/.test(css)) && css.indexOf(formsTable.BEGIN) < 0) {
      console.error("! " + f + " shows a word's forms without the table layout — run node .claude/decks/forms-table-fix.js");
      process.exit(1);
    }
  }
  if (!m.id || !m.title) { console.error("! " + f + " has no meta.id or meta.title"); process.exit(1); }
  const notes = (d.cards || []).length;
  /* CARDS, NOT NOTES. A deck asks a word both ways from ONE note by giving its type two templates, so a
     count of rows is half what the reader will study — and the DELE decks do it the other way, one note
     per direction, so the two figures coincide there. Counting templates is what makes the two shapes
     comparable, and it is what every count on the site already means by "cards". */
  const tpl = {};
  const types = m.types || {};
  Object.keys(types).forEach((k) => { tpl[k] = Math.max(1, ((types[k] || {}).cards || []).length || 1); });
  let cards = 0;
  for (const c of (d.cards || [])) cards += (c.type && tpl[c.type]) ? tpl[c.type] : 1;
  /* THE SUBDECK TREE, so the Collections page can draw a deck's own decks the way a curated
     collection draws its subdecks (Aug 2026, on request: "when I open the Mandarin Chinese collection,
     I should see the 9 decks inside it, and any subdecks if there are"). It was a COUNT, which is all a
     one-line row needed and which a fold cannot draw anything from.

     A path nests on `::`, exactly as `card.sub` does in app.js, and a node's count is the CARDS its
     whole subtree holds rather than the notes — the figure the deck row above it has always shown, so
     a parent and its children cannot come to disagree about what a card is. A node is created for every
     PREFIX of a path a card names, so an intermediate level exists exactly when something sits under
     it — the tree app.js derives at study time, taken here at build time from the same paths. */
  /* WHAT A DECK TEACHES, MEASURED OFF THE FILE (Sep 2026, on request). A reader deciding whether to
     spend 20 MB could see a title, a card count and a size, and none of those says whether the deck
     carries EXAMPLE SENTENCES or whether its words can be HEARD — the two things that most decide
     whether a vocabulary deck is worth studying, and the two that vary most across this shelf (example
     coverage runs from 16% to 100%, and eight of the fifty-three decks have no speech control at all).
     Both are read off the deck, like every other figure here, so a rebuilt deck cannot come to disagree
     with the row that offers it.
     WHAT IS NOT CARRIED IS "asked both ways": every deck on the shelf has two templates, so the fact is
     true of all of them and tells a reader choosing between two decks nothing. */
  const hasEx = (c) => String((c.fields || {}).Examples || "").trim().length > 0;
  const exPct = notes ? Math.round(((d.cards || []).filter(hasEx).length / notes) * 100) : 0;
  const say = /\buc-tts\b/.test(JSON.stringify(types));
  const tree = [];
  const at = (path) => {
    const parts = path.split("::");
    let list = tree, node = null;
    for (let i = 0; i < parts.length; i++) {
      const name = parts[i];
      node = list.find((x) => x.n === name);
      if (!node) { node = { n: name, c: 0, e: 0, t: 0, k: [] }; list.push(node); }
      list = node.k;
    }
    return node;
  };
  for (const c of (d.cards || [])) {
    const sub = String(c.sub || "");
    if (!sub) continue;
    const mult = (c.type && tpl[c.type]) ? tpl[c.type] : 1;
    const parts = sub.split("::");
    const ex = hasEx(c) ? 1 : 0;
    for (let i = 0; i < parts.length; i++) {
      const node = at(parts.slice(0, i + 1).join("::"));
      node.c += mult; node.t += 1; node.e += ex;
    }
  }
  /* A NODE CARRIES ITS OWN EXAMPLE COVERAGE, not the file's, because on an UNWRAPPED deck the rows a
     reader sees are these nodes — the nine Mandarin levels are one file, and a file-level figure would
     print the same percentage on all nine while they in fact ran from 21% to 99%. */
  const pct = (x) => (x.t ? Math.round((x.e / x.t) * 100) : 0);
  const prune = (list) => list.map((x) => (x.k.length ? { n: x.n, c: x.c, x: pct(x), k: prune(x.k) } : { n: x.n, c: x.c, x: pct(x) }));
  /* UNWRAP: whether the Collections page draws this deck's own top-level subdecks as the LANGUAGE's decks
     rather than drawing the deck and folding them inside it (Aug 2026, on request: "The Mandarin Chinese
     collection should only contain its nine subdecks, not the combined folder … i.e. unwrap them", and
     "for indonesian, unwrap 'Indonesian Phrases and Expressions'").

     THE TEST IS WHETHER THE TOP LEVEL IS A DIRECTION PAIR, and it is a heuristic on the TITLES because
     nothing else in a deck file distinguishes the two cases: a subdeck is a `sub` string either way, and
     the arrow is the only thing that says one of them means "the same words asked the other way round"
     rather than "a different part of the syllabus". A direction pair must stay wrapped — unwrapped, the
     Spanish shelf would be seven identical pairs of "Spanish → English" rows with nothing to say which
     level each belongs to.

     WHAT IT CATCHES IS THREE DECKS AND NOT THE TWO THE REQUEST NAMES: Mandarin's nine levels, Indonesian's
     three phrase groups, and — by the same rule — Portuguese's Expressions and Proverbs. That third one is
     the rule doing exactly what it says rather than an oversight, and is recorded here so it is not later
     read as one. */
  const flat = tree.length > 0 && !tree.some((n) => n.n.indexOf("\u2192") >= 0);
  rows.push({
    lang: hits[0].name, file: f, id: m.id, title: m.title, sub: m.subtitle || "",
    notes: notes, cards: cards, subs: tree.length, tree: prune(tree), flat: flat, bytes: bytes, rev: rev,
    ex: exPct, say: say, rank: levelRank(m.title),
  });
}

/* Languages by total speakers (L1 + L2), most first; a language's own decks by the level the exam itself
   names, because a learner reads a ladder from the bottom. */
rows.sort((a, b) => (a.lang === b.lang ? (a.rank - b.rank || a.title.localeCompare(b.title))
                                       : (L1[b.lang] - L1[a.lang] || a.lang.localeCompare(b.lang))));

const s = (v) => JSON.stringify(v);
let out = "/* lang-decks.js — the catalogue of the language decks in decks/, GENERATED by\n" +
  "   .claude/build-lang-decks.js. Never hand-edited: every figure is read off the deck file it\n" +
  "   describes, so a rebuilt deck cannot come to disagree with the row that offers it.\n" +
  "   Metadata only — a few hundred bytes a deck — so the Collections page can paint its Languages\n" +
  "   section without fetching " + Math.round(rows.reduce((n, r) => n + r.bytes, 0) / 1048576) + " MB of decks. The file itself is fetched on Add. */\n" +
  "window.LANG_DECKS = [\n";
for (const r of rows) {
  out += "  { lang: " + s(r.lang) + ", file: " + s(r.file) + ", id: " + s(r.id) +
    ", title: " + s(r.title) + ", sub: " + s(r.sub) +
    ", notes: " + r.notes + ", cards: " + r.cards + (r.subs ? ", subs: " + r.subs : "") +
    (r.tree.length ? ", tree: " + s(r.tree) : "") + (r.flat ? ", flat: true" : "") +
    ", ex: " + r.ex + (r.say ? "" : ", say: false") +
    ", bytes: " + r.bytes + ", rev: " + s(r.rev) + " },\n";
}
out += "];\n";
fs.writeFileSync(OUT, out);

const byLang = {};
rows.forEach((r) => { byLang[r.lang] = (byLang[r.lang] || 0) + 1; });
console.log("lang-decks.js: " + rows.length + " decks, " + Object.keys(byLang).length + " languages, " +
  Math.round(fs.statSync(OUT).size / 1024) + " KB");
Object.keys(byLang).sort().forEach((k) => console.log("  " + k + ": " + byLang[k]));
