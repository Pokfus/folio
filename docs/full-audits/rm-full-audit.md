# Ancient Rome — the full audit of all 1,000 cards (Dec 2026)

**Report only** at first (a fix thread followed, see "Fixed since"). Nothing on any card, in the glossary, in `app.js`, `CLAUDE.md`, `changelog.js` or `docs/README.md` was changed by this
audit; other sessions were auditing other collections at the same time. This file is the work list for later fix threads, batch by batch. It
complements `docs/rome-refinement-audit.md` (the rules and the Oct–Dec 2026 ledger) and `docs/rome-chronology.md` (the dates and the
`chronology-pins` block), and does not repeat their reasoning. It is modelled on `docs/greece-full-audit.md`: the same sections, the same
finding format.

## Fixed since

### 2026-12-20, the fix thread (on request)

About 550 cards changed. `node .claude/rm-audit.js --summary` now reports no fault-rule finding beyond the leads named below.

- **Numbers:** number words from 11 up turned to numerals on about 150 cards (backgrounds, captions, rows). Left as words on purpose:
  `rm-459` "Twenty-first Rapax" (a legion's name), `rm-587` "seventy-second" (a fraction), and titles such as "the game of twelve marks"
  (`rm-885`) and the *Twelve Caesars* (`rm-967`). `house-numbers.js --check` is clean.
- **Data section and prose (§2 `D.*`):** every row's figure now stands in the background with a marker, or the row was dropped or
  softened; birth rows were sourced to Smith, Livius or Attalus or removed; years only an ancient writer gives say "per X". `rm-210`
  now states 221 and 218 BCE from Mulligan's Nepos commentary, ch. 3. The `chronology-pins` block of `docs/rome-chronology.md` was
  re-synced (808 rows).
- **Correction to §2's counts:** the audit's own checker missed a year at a sentence's end ("325."), so `D.not-in-prose` is 114 cards,
  not 153: 39 of its lines were false positives.
- **Correction to §5:** `rm-475`'s seating figure *is* on the Platner page; the card now gives 45,000 seats and about 5,000 standing.
- **Sort order (§0, §6):** `cardYears` in `app.js` now reads "June 168 – May 167 BCE" and "183 or 182 BCE" with the era of the later
  value. This moved 105 cards' years site-wide (Rome 73, China 21, Greece 5, World History 2, Russia 2, Historical States 2), and Greece's
  `D.order` leads fell from 4 to 2, China's from 39 to 31.
- **Glossary senses (§3):** a `GLOSS_OFF_CARD_RM` table (169 cards) takes off the wrong-sense links, and Rome's redirect table now sends
  Italy, Spain, Syria, Great Britain, Greece, Egypt and Earth to their ancient senses. A browser re-dump showed no wrong key left.
- **Links (§4):** `rm-018` gained the Jagiellonian repository copy, `rm-690`'s URL was fixed, `rm-275`'s dead source was dropped.
  `rm-768` keeps its DOI (the journal site is being rebuilt; the Wayback Machine could not be reached from here).
- **Wikipedia links:** 26 cards set by hand in `.claude/wiki-links.json` (`manual: true`), each title checked against the Wikipedia API.
- **Pictures:** 24 full-size originals wider than 960 px now load the 960 px thumbnail; 7 non-standard 500 px thumbnails of files
  under 960 px now load the original. Captions of `rm-037`, `rm-168` and `rm-210` no longer name the photographer in the description.
- **Locators:** `rm-631`, `rm-675` and `rm-768` gained one. `rm-485`, `rm-636`, `rm-756`, `rm-762` and `rm-923` have no primary
  coordinate on Wikipedia; `rm-761` (Hispania) was rate-limited and is still to do.
- **Spelling:** `rm-076`, `rm-143`.

**Still open:**

- `rm-044` (S7) and `rm-203` (S6) cite a source nothing in the text uses; no honest marker was found, and the sources were kept.
- `rm-210` shares its picture with `wh-346` (the Capua bust): a second likeness was not found. The other nine `I.duplicate` lines were a
  checker false positive (every 960 px thumbnail name read as one file), no longer reported after main's checker change of the same day.
- `G.date`: `rm-250` is the glossary term's pairing, and `rm-627`'s card is right; the glossary entries want a look.
- `L.missing` (24 after the locators above): most of them are building-type cards the checker wrongly expects a locator on.
- Kept as they were, after a second look: `undatable: true` on `rm-048`–`050` (the hills), `rm-179` and `rm-782`, which fit
  `mark-undatable.js`'s definition; `rm-326` "born about 115 BCE" (derived from Plutarch, while Smith gives about 105); `rm-950`'s
  citation of the Stanford Encyclopedia "Lucretius" entry wants a human look.
- Coverage is new content, not a fix: 826 cards without an example table, 438 without a picture, 509 without places, 217 without a quote.

### At the first snapshot

Nothing was fixed. What the Greece audit's own "Fixed since" (2026-12-19) showed about which kinds of finding were
real shaped how this one reports them:

- **Real, and fixed there:** the dead and withdrawn links (a 404 and a 451); full-size picture originals; query strings in a `src`;
  data-section figures missing from the background (117 sections rewritten); the systemic glossary senses (modern Greece, the wheel
  spoke, the Orthodox elder, the planet Earth, the American newspaper) and the one-card wrong senses. The same kinds are listed here as
  findings.
- **Not faults after all:** the server-error links (`odysseus.culture.gr` 503, the Perseids 502s) stayed *unconfirmed* on a second try;
  the landing-page citations (GRBS, archive.org, OAPEN) were left as they are; a modern nationality ("a French excavator") linked to the
  modern state was judged the right sense. Here too a server error or a refusal is never called dead, and a modern-context link to a
  modern state is not flagged.
- **The rule moved:** the picture rule now accepts any standard Commons thumbnail (960, 1280 or 1920 px, `docs/greece-refinement-audit.md`,
  Images), so the 1280 and 1920 px pictures are **not** findings here; only full-size originals and non-standard widths are.
- **Checker false positives proved real false positives:** Greece's `D.order` misreads were all month-and-range or split-year values
  (`gr-483`, `gr-521`, `gr-701`; "307/06" read as 6 BCE). This audit therefore re-parsed every Rome row with its own parser and lists
  every disagreement with `cardYears` (§0, §6) rather than trusting either.

**Measured on 20 Dec 2026** against `main` at `6e597fa` (after the Rome data-section batches 1–20 of 19 Dec 2026). Where the cards stand:
difficulty 1, 47 cards; difficulty 2, 128; difficulty 3, 361; difficulty 4, 377; difficulty 5, 87. Every card has a data section and meets
its source bar; every difficulty-1 and difficulty-2 card has an example table except `rm-053` (Romulus and Remus, d1).

**How to read a finding.** Each is one line under its card: the rule in code type, then what is wrong. A finding marked *unconfirmed* is a
lead the audit could not settle; never "fix" one without checking it. A rule ending in `?` is a lead by design, or a named checker false
positive. Nothing here is a proposed text: per the house rules, a fix thread researches and sources its own correction.

## 0. What was run

| check | result for the `rm-` cards |
|---|---|
| `node .claude/rm-audit.js --all` | 1000 cards, none with no finding (every card carries the expected `W.count`). Per rule: `B.length` 2, `B.sentence-length` 8, `D.not-in-prose` 56, `G.date` 2, `I.caption-source` 4, `I.duplicate` 10, `I.none` 438, `L.missing` 27, `S.chip?` 176, `S.unreferenced` 221, `W.count` 1000 (expected; ignored). **No** `D.order`, `D.pin`, `D.era`, `D.label`, `D.rows`, `D.sort`, `Q.date`, `Q.sibling`, `S.bar`, `S.modern-half`, `S.ancient-cap`, `G.none`. Of the 10 `I.duplicate`, 9 are a **checker false positive**: Commons names the thumbnail of a long file `960px-thumbnail.jpg`, so `rm-034`, `040`, `053`, `083`, `086`, `113`, `529`, `531` and `563` (and 13 cards in other collections) all look like one picture. The tenth, `rm-210` Hannibal, is a real twin of `wh-346`. |
| `node .claude/house-numbers.js` (and `--check`) | `--check` clean against the ledger. The full list has **149 rm cards** with a number from 11 up in words (`N.number-word`); `Q.translator` 0 |
| `node .claude/scholar-names.js --list` | 0 cards site-wide name a modern scholar in a background |
| `node .claude/check-cards.js --prefix=rm-` | exits 1 on one rule: `scholar-in-question` on 4 cards (`rm-036` "Mastarna Claudius", `rm-381` "Sextus Pompey's", `rm-814` "Quintus Cicero", `rm-844` "Pompeii's Mercury Street") — all four a **checker false positive** (ancient people and a street); note `no-picture` on 438 |
| `node .claude/check-style.js` | every rm hit (33 lines) is a `[number-word]` inside a verbatim quotation (`quote.text`: Plutarch, Livy, Polybius, the *Res Gestae*…) — quotations are exempt; no fix |
| `node .claude/check-questions.js` | all question rules pass |
| `node .claude/check-question-data.js --prefix=rm-` | 261 cards with a lead (a word shared by question and data section); only `rm-496` (king, Domitian, death) and `rm-743` (land, citizen, paid) share three or more — the rest are single generic words |
| `node .claude/check-cite-authors.js --prefix=rm-` | 20 checkable records, no given-name mismatch (26 records unavailable) |
| `node .claude/source-audit.js` | every rm card meets its source bar (`srcTargetFor`) |
| `node .claude/apply-wiki-links.js --check` | fails site-wide on 40 `jp-` cards; **no rm line** |
| `node .claude/migrate-places.js --check` | passes (the 32 rm failures the Greece audit saw on 19 Dec are gone) |
| `build-card-places.js --check`, `build-card-faces.js --check` | in step; ok |
| `node .claude/test-card-plans.js` | 580 passed, 0 failed |
| `node .claude/test-date-cites.js` | passes; site-wide 1459 uncited rows against a ceiling of 1553. Run over the rm cards alone (`dateLineCites` sliced from `app.js`): **200 uncited rows on 168 cards** (`D.uncited-row`) |
| grep of the rm backgrounds | no "Wikipedia", no `BC`/`AD`; spellings against `docs/rome-chronology.md`: "Tarquin the Proud" twice (`rm-076`, `rm-143`); "Boadicea" (`rm-443`) and "Tyrrhenians" (`rm-041`, `rm-478`) are a named old spelling and a Greek source's word — fine |
| field coverage (one `loadCards()` script) | table below, and the `F.` rows of §1 |
| data sections (own parser beside `cardYears`) | §1 `D.` rows; parser disagreements in §6 |
| glossary auto-links (one Playwright page, 900 px, every rm card) | 17,222 links dumped as [surface, key, where]; wrong senses in §3 and per card (`G.sense`) |
| every distinct source URL curled once (4,618), failures again at the end | §4 |
| 30-card source sample (seed `20261220`) | §5 |

**Field coverage, cards per difficulty** (read through `.claude/card-io.js`):

| field | d1 (47) | d2 (128) | d3 (361) | d4 (377) | d5 (87) | all |
|---|--:|--:|--:|--:|--:|--:|
| picture | 47 | 128 | 191 | 165 | 31 | 562 |
| quote | 47 | 117 | 287 | 278 | 54 | 783 |
| example table | 46 | 128 | 0 | 0 | 0 | 174 |
| sources at bar | 47 | 128 | 361 | 377 | 87 | 1000 |
| wiki | 47 | 119 | 305 | 280 | 56 | 807 |
| data section | 47 | 128 | 361 | 377 | 87 | 1000 |
| undatable mark | 6 | 20 | 27 | 24 | 1 | 78 |
| timeline | 15 | 31 | 98 | 97 | 8 | 249 |
| places | 34 | 97 | 171 | 157 | 32 | 491 |
| locator | 43 | 118 | 209 | 190 | 42 | 602 |
The data section is on every card; on the 78 cards marked `undatable` it is a list of facts with no date, as the 19 Dec rule allows ("a line
for a place with no start of its own … may carry no date at all"), except 11 cards whose rows do yield a sort year (`F.ns-and-undatable`).

**The parser, watched as asked.** No Rome row carries a split year ("307/06") or a "… –" open range; the three Greek shapes named in the brief do
not occur. What does occur, and what `cardYears` reads differently from the row, is listed in §6 ("Dates"): 34 reign rows in the form
"17 September 14 – 16 March 37 CE", where `cardYears` returns only the end year; 38 rows of the form "319 or 318 BCE", where it returns the
later year; and "late 40s CE" (`rm-758`), where it returns nothing. None of them hides an order fault: the audit's own parser finds **no dated
row out of order** in the collection, in agreement with `rm-audit.js`. Seven dated rows name only a century or millennium (`D.century-only`):
`rm-179`, `rm-278`, `rm-593`, `rm-764`, `rm-769`, `rm-834`, `rm-847`.

**Checker false positives to fix in the tool, not on cards:** the 9 `I.duplicate` on `960px-thumbnail.jpg` names; the 4
`scholar-in-question` hits. They are listed per card with a `?` so a fix thread can confirm and skip them.

## 1. Summary — cards with each finding, by difficulty

Counts are CARDS (a card with three dead links counts once). Difficulty totals: d1 47 · d2 128 · d3 361 · d4 377 · d5 87.

| rule | what it means | d1 | d2 | d3 | d4 | d5 | all |
|---|---|--:|--:|--:|--:|--:|--:|
| `B.length` | background outside 270–330 words | 0 | 0 | 2 | 0 | 0 | 2 |
| `B.sentence-length` | mean sentence length over the cap (28.5 words at 285 words) | 4 | 0 | 2 | 2 | 0 | 8 |
| `D.not-in-prose` | a data-section figure (year, day, count) that the background never states | 13 | 27 | 65 | 41 | 7 | 153 |
| `D.century-only` | a dated row that names only a century or millennium, so it yields no sort year | 1 | 1 | 4 | 0 | 1 | 7 |
| `D.uncited-row` | a data-section row no background sentence or source title vouches for (left uncited at render) | 9 | 23 | 76 | 50 | 10 | 168 |
| `D.ancient-only` | a BCE year whose only cited sources are ancient authors | 3 | 10 | 14 | 16 | 2 | 45 |
| `D.name-not-in-prose?` | a place or name in a row the background never mentions (lead) | 1 | 3 | 7 | 9 | 0 | 20 |
| `D.word-in-prose` | a row gives a figure from 11 up that the background writes in words | 0 | 1 | 17 | 17 | 2 | 37 |
| `D.timeline` | the `timeline` field holds a year the data section lacks | 0 | 0 | 2 | 0 | 0 | 2 |
| `F.ns-and-undatable` | marked `undatable` but the data section yields a sort year | 2 | 5 | 4 | 0 | 0 | 11 |
| `F.ns-year-not-pinned` | a data-section year missing from the card's `chronology-pins` row | 6 | 6 | 6 | 2 | 2 | 22 |
| `F.picture-original?` | picture `src` is the full-size original (fine only for files under 960 px; unconfirmed) | 1 | 9 | 19 | 15 | 4 | 48 |
| `F.picture-500` | picture is a 500px thumbnail | 0 | 0 | 3 | 2 | 2 | 7 |
| `F.table-row-no-marker?` | table rows with no marker (lead) | 0 | 1 | 0 | 0 | 0 | 1 |
| `G.date` | the glossary entry's date shares no year with the data section (lead) | 0 | 0 | 1 | 1 | 0 | 2 |
| `G.sense` | a glossary auto-link in the wrong sense (one card or a few) | 0 | 3 | 67 | 60 | 13 | 143 |
| `G.sense (systemic)` | a modern state linked for an ancient place or people (heuristic) | 0 | 8 | 85 | 97 | 16 | 206 |
| `I.caption-source` | the picture description names a source or licence | 1 | 0 | 1 | 2 | 0 | 4 |
| `I.duplicate` | the picture is also on another card (real) | 1 | 0 | 0 | 0 | 0 | 1 |
| `I.duplicate?` | rm-audit's I.duplicate on a `960px-thumbnail.jpg` name — checker false positive | 1 | 1 | 4 | 1 | 2 | 9 |
| `L.missing` | a place, building, battle or state card with no locator | 0 | 1 | 14 | 10 | 2 | 27 |
| `N.number-word` | a number from 11 up written in words (house-numbers.js) | 3 | 4 | 66 | 60 | 16 | 149 |
| `Q.scholar?` | check-cards.js `scholar-in-question` — all four are checker false positives | 0 | 0 | 0 | 3 | 1 | 4 |
| `S.chip?` | a source that may be non-English with no language chip (lead) | 8 | 18 | 55 | 75 | 20 | 176 |
| `S.contradicts` | a cited source states a different value from the row (sample) | 0 | 1 | 0 | 0 | 0 | 1 |
| `S.dead-link` | a cited URL that answers 404, 410 or 451 | 0 | 0 | 2 | 2 | 0 | 4 |
| `S.not-on-page` | a row's figure is not on the cited page (sample) | 1 | 0 | 0 | 0 | 0 | 1 |
| `S.unreferenced` | a source that no marker points at | 6 | 0 | 104 | 87 | 24 | 221 |
| `X.spelling` | a name against the chronology doc's house spelling | 0 | 0 | 1 | 1 | 0 | 2 |
| `F.no-table` | no example table (only difficulty 1–2 have them so far) | 1 | 0 | 361 | 377 | 87 | 826 |
| `F.no-picture` | no picture (rm-audit `I.none`) | 0 | 0 | 170 | 212 | 56 | 438 |
| `F.no-locator` | no locator at all (coverage) | 4 | 10 | 152 | 187 | 45 | 398 |
| `F.no-places` | no Atlas `places` id | 13 | 31 | 190 | 220 | 55 | 509 |
| `F.no-wiki` | no Wikipedia link (often an answer with no dedicated article) | 0 | 9 | 56 | 97 | 31 | 193 |
| `F.no-quote` | no quotation | 0 | 11 | 74 | 99 | 33 | 217 |
| `F.no-timeline` | no `timeline` field (only events, periods and rulers carry one) | 32 | 97 | 263 | 280 | 79 | 751 |
| `F.no-pin-row` | no `chronology-pins` row | 7 | 16 | 56 | 90 | 23 | 192 |
| `F.undatable` | marked `undatable` (a data section of facts with no date) | 6 | 20 | 27 | 24 | 1 | 78 |
| `W.count` | 0 Think-it-through questions (expected since the extras were retired; ignore) | 47 | 128 | 361 | 377 | 87 | 1000 |
`D.not-in-prose` here is wider than `rm-audit.js`'s (56 cards): that checker compares only three- and four-digit numbers, as substrings; this
audit compares every figure on the row as a whole number, and each day of the month, against the background (153 cards). Most of the extra
cards are days ("23 October 42 BCE" where the background says only 42 BCE) and two-digit years of the Principate ("Consul: 37 BCE").

## 2. Findings by card, in plan order (40 batches of 25)

Every card with a finding is listed with its answer and difficulty; a card with none is omitted. Under each batch, *coverage gaps* list the
cards missing a field the collection does not yet require everywhere (a table above difficulty 2, a picture, a locator off a place card, an
Atlas `places` id, a Wikipedia link, a quotation, a `chronology-pins` row) — a gap is work for a later pass, not a fault in the card.

Rule codes as in §1; `S.unreferenced`, `S.chip?`, `L.missing`, `I.caption-source`, `B.length`, `B.sentence-length` and `G.date` are
`rm-audit.js`'s own wording; `N.number-word` is `house-numbers.js`'s.


### Batch 1 — `rm-001`–`rm-025` (Italy before Rome)

- **`rm-001`** Ancient Italy · d2
  - `N.number-word` number words from 11 up: eleven
- **`rm-002`** Apennines · d2
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-004`** Latium · d3
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-005`** Alban Hills · d4
  - `D.word-in-prose` "Location" gives 30; the background writes it as "thirty"
  - `G.sense` "Roma" → `Romani_people` in the abstract: the goddess "Roma" (and the Roma-Colli Albani culture) linked to the Romani people
  - `N.number-word` number words from 11 up: thirty
- **`rm-006`** Bronze Age Italy · d3
  - `G.sense` "millets" → `Millet_(Ottoman_Empire)` in the abstract: "millets" (the grain) linked to the Ottoman religious communities
- **`rm-008`** Villanovan culture · d4
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-009`** Italic peoples · d3
  - `F.picture-500` `src` is a 500px thumbnail, not one of 960/1280/1920
- **`rm-010`** Latins · d3
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-011`** Latin League · d4
  - `N.number-word` number words from 11 up: thirty
- **`rm-016`** Iguvine Tables · d5
  - `F.ns-year-not-pinned` years not in chronology-pins: 1
  - `N.number-word` number words from 11 up: thirty
- **`rm-018`** Ligurians · d4
  - `G.sense (systemic)` "France" → `France` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.dead-link` source 7 answers 404: https://doi.org/10.61826/ig.vi18.449
- **`rm-019`** Veneti · d4
  - `N.number-word` number words from 11 up: sixteen
  - `S.unreferenced` source 4 is pointed at by no marker
- **`rm-021`** Cisalpine Gauls · d4
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-022`** Etruscan civilisation · d2
  - `F.table-row-no-marker?` 11 of 12 table rows carry no marker; the intro and the last row cite source 3 (lead: likely meant to cover the table)
- **`rm-023`** Etruscan origins · d3
  - `N.number-word` number words from 11 up: forty
- **`rm-025`** Etruscan league · d4
  - `D.word-in-prose` "Members" gives 12; the background writes it as "twelve"
  - `N.number-word` number words from 11 up: twelve, twelve, twelve, twelve
  - `S.unreferenced` source 4 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (21): 004, 005, 006, 007, 008, 009, 010, 011, 012, 013, 014, 015, 016, 017, 018, 019, 020, 021, 023, 024, 025
  - no picture (2): 010, 025
  - no locator (5): 006, 009, 010, 014, 021
  - no `places` id (13): 004, 006, 007, 008, 009, 010, 011, 012, 014, 021, 023, 024, 025
  - no Wikipedia link (4): 001, 006, 019, 025
  - no quotation (4): 006, 007, 008, 016
  - no chronology-pins row (4): 002, 003, 004, 005

### Batch 2 — `rm-026`–`rm-050` (Italy before Rome / Rome under the kings)

- **`rm-026`** Etruscan language · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 1
- **`rm-027`** Pyrgi Tablets · d5
  - `F.picture-500` `src` is a 500px thumbnail, not one of 960/1280/1920
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-028`** Etruscan religion · d3
  - `S.unreferenced` source 2 is pointed at by no marker
- **`rm-029`** haruspicy · d4
  - `N.number-word` number words from 11 up: sixteen, sixty
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-030`** Etrusca disciplina · d5
  - `G.sense` "Priscus" → `Priscus` in the abstract: Tarquitius, Tarquinius, Statius, Neratius or Helvidius Priscus linked to Priscus of Panion
  - `N.number-word` number words from 11 up: sixteen
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-031`** Etruscan tomb painting · d4
  - `F.picture-500` `src` is a 500px thumbnail, not one of 960/1280/1920
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-032`** Tarquinia · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "Gravisca colony: 181 BCE"
- **`rm-034`** Banditaccia necropolis · d5
  - `I.duplicate?` checker false positive: the thumbnail's file name is `960px-thumbnail.jpg` (Commons shortens long names), so every such card looks like a twin
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-035`** Veii · d4
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-036`** Vulci · d5
  - `F.picture-500` `src` is a 500px thumbnail, not one of 960/1280/1920
  - `Q.scholar?` check-cards.js reads "Mastarna Claudius" as a modern scholar in the question — checker false positive (an ancient person or a street)
  - `S.unreferenced` source 3 is pointed at by no marker
- **`rm-037`** Etruscan bronzework · d4
  - `G.sense (systemic)` "France" → `France` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `I.caption-source` the description names its source: "public domain"
- **`rm-038`** bucchero · d5
  - `G.sense (systemic)` "Spanish" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-040`** Etruscan Campania · d5
  - `I.duplicate?` checker false positive: the thumbnail's file name is `960px-thumbnail.jpg` (Commons shortens long names), so every such card looks like a twin
- **`rm-041`** Etruscan sea power · d4
  - `G.sense (systemic)` "France" → `France` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-042`** Battle of Alalia · d4
  - `D.word-in-prose` "Casualties" gives 40; the background writes it as "forty"
  - `D.word-in-prose` "Casualties" gives 60; the background writes it as "sixty"
  - `N.number-word` number words from 11 up: sixty, sixty, forty, twenty, sixty
  - `S.unreferenced` source 3 is pointed at by no marker
- **`rm-043`** Magna Graecia · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-044`** Cumae · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-045`** Etruscan influence on Rome · d3
  - `D.ancient-only` a BCE year cited only to an ancient author: "Tarquin king: 614 BCE, by Dionysius's tradition" (a traditional date: the ancient author gives the reckoning, a modern source the BCE conversion)
  - `N.number-word` number words from 11 up: twelve
- **`rm-046`** Roman Kingdom · d2
  - `D.ancient-only` a BCE year cited only to an ancient author: "Also dated: 751 – 507 BCE, by Dionysius" (a traditional date: the ancient author gives the reckoning, a modern source the BCE conversion)
- **`rm-047`** Forum Boarium · d4
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-048`** Seven Hills of Rome · d2
  - `F.ns-and-undatable` marked `undatable` but the data section yields a sort year (-1000, -800)
- **`rm-049`** Palatine Hill · d2
  - `F.ns-and-undatable` marked `undatable` but the data section yields a sort year (-775, -750)
- **`rm-050`** Capitoline Hill · d2
  - `F.ns-and-undatable` marked `undatable` but the data section yields a sort year (-1500, -600, -509, -390)
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (21): 026, 027, 028, 029, 030, 031, 032, 033, 034, 035, 036, 037, 038, 039, 040, 041, 042, 043, 044, 045, 047
  - no locator (1): 038
  - no `places` id (10): 026, 028, 029, 030, 031, 037, 038, 041, 043, 045
  - no Wikipedia link (7): 030, 031, 034, 037, 040, 041, 045
  - no quotation (7): 027, 029, 030, 031, 034, 036, 038

### Batch 3 — `rm-051`–`rm-075` (Rome under the kings)

- **`rm-051`** casa Romuli · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "Burnt: 38 BCE, during a rite"; "Burnt again: 12 BCE"
- **`rm-052`** founding of Rome · d1
  - `N.number-word` number words from 11 up: twelve
- **`rm-053`** Romulus and Remus · d1
  - `I.duplicate?` checker false positive: the thumbnail's file name is `960px-thumbnail.jpg` (Commons shortens long names), so every such card looks like a twin
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-055`** Aeneas · d1
  - `S.chip?` may be non-English with no chip: Heinz-Guenther Nesselrath, review of Parenti dei Romani: mito troiano 
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
  - `S.unreferenced` source 10 is pointed at by no marker
- **`rm-056`** Alba Longa · d3
  - `G.sense` "Roma" → `Romani_people` in the abstract: the goddess "Roma" (and the Roma-Colli Albani culture) linked to the Romani people
  - `N.number-word` number words from 11 up: thirty
- **`rm-057`** ab urbe condita · d3
  - `G.sense` "Roma" → `Romani_people` in the abstract: the goddess "Roma" (and the Roma-Colli Albani culture) linked to the Romani people
- **`rm-059`** Titus Tatius · d3
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-060`** Romulus · d1
  - `D.ancient-only` a BCE year cited only to an ancient author: "Founded Rome: 753 BCE, by Varro's reckoning" (a traditional date: the ancient author gives the reckoning, a modern source the BCE conversion)
  - `N.number-word` number words from 11 up: twelve, fifty
  - `S.unreferenced` source 10 is pointed at by no marker
- **`rm-061`** Numa Pompilius · d3
  - `D.ancient-only` a BCE year cited only to an ancient author: "Books burnt: 181 BCE"
  - `N.number-word` number words from 11 up: twelve
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-062`** calendar of Numa · d4
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-063`** Tullus Hostilius · d3
  - `D.ancient-only` a BCE year cited only to an ancient author: "Reigned: 672 – 640 BCE, by tradition" (a traditional date: the ancient author gives the reckoning, a modern source the BCE conversion)
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-064`** Horatii and Curiatii · d3
  - `D.ancient-only` a BCE year cited only to an ancient author: "Set in: Tullus's reign, 672 – 640 BCE, by tradition" (a traditional date: the ancient author gives the reckoning, a modern source the BCE conversion)
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-065`** Ancus Marcius · d3
  - `D.ancient-only` a BCE year cited only to an ancient author: "Made king: 638 BCE, by Dionysius's tradition" (a traditional date: the ancient author gives the reckoning, a modern source the BCE conversion)
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-066`** Tarquinius Priscus · d3
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-069`** Servius Tullius · d3
  - `D.ancient-only` a BCE year cited only to an ancient author: "Reigned: 578 – 534 BCE, by tradition"; "Also dated: 576 BCE, accession, in Dionysius" (a traditional date: the ancient author gives the reckoning, a modern source the BCE conversion)
  - `S.unreferenced` source 4 is pointed at by no marker
- **`rm-072`** Servian Wall · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Length: c. 11 km"
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-073`** Roman census · d2
  - `D.ancient-only` a BCE year cited only to an ancient author: "Augustus's first: 28 BCE, 4,063,000 citizens"
- **`rm-074`** Tarquinius Superbus · d3
  - `D.ancient-only` a BCE year cited only to an ancient author: "Reigned: 532 – 507 BCE, in Dionysius" (a traditional date: the ancient author gives the reckoning, a modern source the BCE conversion)
  - `F.picture-500` `src` is a 500px thumbnail, not one of 960/1280/1920
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-075`** Temple of Jupiter Optimus Maximus · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Base: c. 55 × 60 m"
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (18): 051, 053, 056, 057, 059, 061, 062, 063, 064, 065, 066, 067, 069, 070, 071, 072, 074, 075
  - no locator (4): 054, 057, 062, 064
  - no `places` id (4): 054, 057, 062, 064
  - no Wikipedia link (2): 062, 073
  - no chronology-pins row (1): 059

### Batch 4 — `rm-076`–`rm-100` (Rome under the kings / The early Republic)

- **`rm-076`** Sibylline Books · d3
  - `G.sense` "Priscus" → `Priscus` in the abstract: Tarquitius, Tarquinius, Statius, Neratius or Helvidius Priscus linked to Priscus of Panion
  - `N.number-word` number words from 11 up: fifteen
  - `X.spelling` "Tarquin the Proud" in the background; the house form is Tarquinius Superbus (`docs/rome-chronology.md`, Spellings)
- **`rm-077`** Lucretia · d3
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-078`** expulsion of the kings · d3
  - `G.sense` "commoners" → `Sangmin` in the abstract: Roman "commoners" linked to Korea's sangmin
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-080`** rex sacrorum · d4
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-081`** comitia curiata · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "Last trace: 63 BCE, lictors standing in"
  - `D.word-in-prose` "Units" gives 30; the background writes it as "thirty"
  - `N.number-word` number words from 11 up: thirty, thirty, thirty, thirty
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-082`** patres · d4
  - `D.word-in-prose` "First number" gives 100; the background writes it as "hundred"
  - `N.number-word` number words from 11 up: thirty, ninety
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-083`** patricians · d2
  - `G.sense` "Attus" → `Ainu_bark_cloth` in the card-example: the Sabine "Attus" Clausus linked to an Ainu textile
  - `I.duplicate?` checker false positive: the thumbnail's file name is `960px-thumbnail.jpg` (Commons shortens long names), so every such card looks like a twin
- **`rm-084`** plebeians · d2
  - `D.ancient-only` a BCE year cited only to an ancient author: "Traditional: 753 – 717 BCE, under Romulus"
- **`rm-085`** gens · d3
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Meaning: kin, a clan"; "Descent: down the male line"
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-086`** cognomen · d3
  - `G.sense` "nomen" → `Son_of_Ra` in the abstract: "nomen" (a Roman name) linked to a pharaoh's title
  - `G.sense` "Niger" → `Niger` in the abstract: the cognomen and the emperor Pescennius "Niger" linked to the modern Niger
  - `I.duplicate?` checker false positive: the thumbnail's file name is `960px-thumbnail.jpg` (Commons shortens long names), so every such card looks like a twin
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-087`** pomerium · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-089`** Lapis Niger · d4
  - `S.unreferenced` source 4 is pointed at by no marker
- **`rm-091`** Roman Republic · d1
  - `D.ancient-only` a BCE year cited only to an ancient author: "Conventional end: 27 BCE, Octavian named Augustus"
- **`rm-095`** fasces · d2
  - `D.not-in-prose` "State emblem: 1926, under Mussolini" — 1926 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Form: rods tied around an axe"
- **`rm-097`** Horatius Cocles · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Cocles means: one-eyed"
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (19): 076, 077, 078, 079, 080, 081, 082, 085, 086, 087, 089, 090, 093, 094, 096, 097, 098, 099, 100
  - no `places` id (1): 100
  - no Wikipedia link (2): 078, 093
  - no quotation (2): 085, 089
  - no chronology-pins row (2): 086, 094

### Batch 5 — `rm-101`–`rm-125` (The early Republic)

- **`rm-101`** Conflict of the Orders · d3
  - `G.sense` "marriage ban" → `Marriage_bar` in the abstract: the patrician–plebeian "marriage ban" linked to the modern bar on married women working
- **`rm-102`** first secession of the plebs · d3
  - `I.caption-source` the description names its source: "commons"
- **`rm-103`** tribune of the plebs · d2
  - `D.ancient-only` a BCE year cited only to an ancient author: "First chosen: 494 BCE, by tradition"; "Ten tribunes: 457 BCE, by tradition" (a traditional date: the ancient author gives the reckoning, a modern source the BCE conversion)
- **`rm-104`** sacrosanctity · d3
  - `G.sense` "plebiscite" → `Referendum` in the abstract: a Roman plebiscite (a vote of the plebeian council) linked to the modern referendum
  - `S.unreferenced` source 1 is pointed at by no marker
- **`rm-105`** concilium plebis · d4
  - `D.name-not-in-prose?` "Binding on all: 287 BCE, lex Hortensia" — Hortensia is not in the background (lead: a spelling or a variant may cover it)
  - `S.chip?` may be non-English with no chip: Eric J. Kondratieff, review of Thibaud Lanfranchi, Les tribuns de la p
- **`rm-109`** Roman dictator · d2
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Term: 6 months, by custom"
- **`rm-111`** decemvirate · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Task: to write down Rome's law"
  - `N.number-word` number words from 11 up: twelve
- **`rm-113`** Verginia · d3
  - `I.duplicate?` checker false positive: the thumbnail's file name is `960px-thumbnail.jpg` (Commons shortens long names), so every such card looks like a twin
- **`rm-114`** Valerio-Horatian laws · d4
  - `G.sense` "plebiscite" → `Referendum` in the abstract: a Roman plebiscite (a vote of the plebeian council) linked to the modern referendum
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-116`** consular tribunes · d4
  - `G.sense` "Licinius" → `Licinius` in the abstract: Licinius Macer, the tribune Licinius of 367, Licinius Crassus or Licinius Nerva linked to the emperor Licinius
- **`rm-118`** quaestorship · d3
  - `N.number-word` number words from 11 up: twenty, forty
- **`rm-119`** legion · d1
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Arms: each man's own"
- **`rm-120`** siege of Veii · d3
  - `G.sense` "townspeople" → `Chōnin` in the abstract: "townspeople/townsmen" linked to the merchant class of Edo Japan
  - `N.number-word` number words from 11 up: twelve
- **`rm-121`** Marcus Furius Camillus · d3
  - `D.not-in-prose` "Birth: c. 448 BCE" — 448 not in the background
  - `D.not-in-prose` "Death: c. 365 BCE" — 365 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 448 BCE"; "Death: c. 365 BCE"
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (18): 101, 102, 104, 105, 106, 111, 112, 113, 114, 115, 116, 117, 118, 120, 121, 122, 123, 125
  - no picture (3): 104, 105, 111
  - no Wikipedia link (1): 122

### Batch 6 — `rm-126`–`rm-150` (The early Republic / The conquest of Italy)

- **`rm-126`** geese of the Capitol · d2
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Sacred to: Juno"
- **`rm-128`** Licinio-Sextian laws · d3
  - `G.sense` "Licinius" → `Licinius` in the abstract: Licinius Macer, the tribune Licinius of 367, Licinius Crassus or Licinius Nerva linked to the emperor Licinius
- **`rm-131`** cursus honorum · d3
  - `G.sense` "plebiscites" → `Referendum` in the abstract: a Roman plebiscite (a vote of the plebeian council) linked to the modern referendum
- **`rm-132`** praetorship · d3
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-135`** Lex Hortensia · d4
  - `G.sense` "plebiscite" → `Referendum` in the abstract: a Roman plebiscite (a vote of the plebeian council) linked to the modern referendum
- **`rm-139`** Aqua Appia · d3
  - `N.number-word` number words from 11 up: sixty
- **`rm-140`** aes grave · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Design: a ship's prow and a god's head"
- **`rm-141`** Roman expansion in Italy · d3
  - `S.unreferenced` source 4 is pointed at by no marker
- **`rm-143`** Feriae Latinae · d4
  - `S.unreferenced` source 6 is pointed at by no marker
  - `X.spelling` "Tarquin the Proud" in the background; the house form is Tarquinius Superbus
- **`rm-144`** praefectura · d5
  - `D.ancient-only` a BCE year cited only to an ancient author: "First at Capua: 318 BCE"; "Capua made one: 211 BCE"
- **`rm-145`** Latin rights · d3
  - `N.number-word` number words from 11 up: twelve
- **`rm-148`** colonia · d3
  - `G.sense` "plebiscite" → `Referendum` in the abstract: a Roman plebiscite (a vote of the plebeian council) linked to the modern referendum
- **`rm-149`** Latin colony · d4
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (23): 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150
  - no picture (2): 135, 144
  - no locator (1): 146
  - no `places` id (2): 138, 146
  - no Wikipedia link (4): 126, 128, 129, 134
  - no quotation (1): 133
  - no chronology-pins row (1): 130

### Batch 7 — `rm-151`–`rm-175` (The conquest of Italy)

- **`rm-151`** Samnite Wars · d3
  - `G.sense` "unequal treaty" → `Unequal_treaties` in the abstract: Rome's "unequal treaty" with the Samnites linked to the East Asian unequal treaties
  - `S.chip?` may be non-English with no chip: Everett L. Wheeler, review of Roms Samnitenkriege: historische und his
- **`rm-152`** First Samnite War · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Result: Rome's success, the earlier peace restored"
  - `S.chip?` may be non-English with no chip: Everett L. Wheeler, review of Roms Samnitenkriege: historische und his
- **`rm-154`** Caudine Forks · d3
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-155`** maniple · d3
  - `N.number-word` number words from 11 up: fifteen
- **`rm-156`** Third Samnite War · d4
  - `S.chip?` may be non-English with no chip: Everett L. Wheeler, review of Roms Samnitenkriege: historische und his
- **`rm-158`** Roman conquest of Etruria · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "Ciminian forest: 310 BCE"
  - `G.sense (systemic)` "Germany" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-162`** Roman conquest of Cisalpine Gaul · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "Telamon won: 225 BCE"
- **`rm-164`** Pyrrhus of Epirus · d2
  - `F.ns-year-not-pinned` years not in chronology-pins: 319
- **`rm-167`** Pyrrhic victory · d2
  - `F.ns-and-undatable` marked `undatable` but the data section yields a sort year (-280, -279)
- **`rm-168`** Battle of Beneventum · d4
  - `D.name-not-in-prose?` "Location: near Maleventum, Samnium" — Samnium is not in the background (lead: a spelling or a variant may cover it)
  - `I.caption-source` the description names its source: "Commons"
- **`rm-170`** Roman confederation · d3
  - `D.not-in-prose` "Began: 338 BCE, after the Latin War" — 338 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Began: 338 BCE, after the Latin War"
  - `D.ancient-only` a BCE year cited only to an ancient author: "Manpower count: 225 BCE, 700,000 foot, per Polybius"
  - `F.ns-and-undatable` marked `undatable` but the data section yields a sort year (-338, -225, -90)
- **`rm-172`** formula togatorum · d5
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Shares fixed by: men able to bear arms"
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: eighteen, twelve
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (22): 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 165, 166, 168, 169, 170, 171, 172, 173, 174
  - no picture (2): 171, 172
  - no `places` id (4): 160, 161, 166, 174
  - no Wikipedia link (9): 152, 153, 156, 158, 159, 162, 163, 169, 170
  - no quotation (1): 173
  - no chronology-pins row (2): 171, 172

### Batch 8 — `rm-176`–`rm-200` (The conquest of Italy / The Punic Wars)

- **`rm-176`** Roman triumph · d2
  - `D.ancient-only` a BCE year cited only to an ancient author: "Paullus's: 167 BCE, over three days"
  - `F.ns-and-undatable` marked `undatable` but the data section yields a sort year (-753, -167, -19)
  - `S.chip?` may be non-English with no chip: Ida Östenberg, review of Tota illa pompa: Der Triumph in der römischen
- **`rm-179`** Latin · d1
  - `D.century-only` "Earliest text: c. 7th century BCE" names a century, which yields no sort year
  - `F.ns-and-undatable` marked `undatable` but the data section yields a sort year (-240, 1962)
- **`rm-181`** Carthage · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 814
- **`rm-183`** Carthaginian constitution · d3
  - `F.ns-and-undatable` marked `undatable` but the data section yields a sort year (-335, -196)
  - `G.sense` "council of elders" → `Gerousia` in the abstract: Carthage's council of elders linked to Sparta's gerousia
- **`rm-184`** Carthaginian navy · d3
  - `F.ns-and-undatable` marked `undatable` but the data section yields a sort year (-264, -241, -201)
- **`rm-185`** Roman-Carthaginian treaties · d4
  - `G.sense (systemic)` "Libya" → `Libya` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-186`** First Punic War · d2
  - `D.not-in-prose` "Indemnity: 2,200 talents, raised by 1,000" — 1000 not in the background
  - `D.name-not-in-prose?` "End: 241 BCE, the Treaty of Lutatius" — Treaty, Lutatius is not in the background (lead: a spelling or a variant may cover it)
- **`rm-188`** Messana · d3
  - `D.not-in-prose` "Founded: 757 BCE, as Zancle, by tradition" — 757 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Founded: 757 BCE, as Zancle, by tradition"
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-189`** Hiero II · d3
  - `D.not-in-prose` "Birth: c. 308 BCE" — 308 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 308 BCE"
  - `N.number-word` number words from 11 up: ninety
- **`rm-191`** first Roman fleet · d3
  - `D.word-in-prose` "Size" gives 20; the background writes it as "twenty"
  - `F.picture-500` `src` is a 500px thumbnail, not one of 960/1280/1920
  - `N.number-word` number words from 11 up: twenty
- **`rm-192`** corvus · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Gangway: about 11 m long, on a 7 m pole"
- **`rm-193`** battle of Mylae · d4
  - `D.word-in-prose` "Casualties" gives 50; the background writes it as "fifty"
  - `G.sense (systemic)` "Libya" → `Libya` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: thirty, fifty
  - `S.unreferenced` source 2 is pointed at by no marker
- **`rm-194`** battle of Cape Ecnomus · d4
  - `G.sense (systemic)` "Libya" → `Libya` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 4 is pointed at by no marker
- **`rm-195`** African expedition of 256 BCE · d4
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-197`** siege of Lilybaeum · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Result: the town held out to the war's end"
  - `G.sense` "townspeople" → `Chōnin` in the overview: "townspeople/townsmen" linked to the merchant class of Edo Japan
- **`rm-198`** Hamilcar Barca · d3
  - `D.not-in-prose` "Birth: c. 275 BCE, Carthage" — 275 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 275 BCE, Carthage"
  - `F.ns-year-not-pinned` years not in chronology-pins: 229
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-200`** Treaty of Lutatius · d4
  - `G.sense` "dominions" → `Dominion` in the abstract: "dominion" (rule) linked to a self-governing Dominion of the British Empire
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (19): 177, 178, 183, 184, 185, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200
  - no picture (4): 177, 183, 185, 200
  - no locator (8): 183, 184, 185, 187, 191, 192, 195, 200
  - no `places` id (15): 179, 183, 184, 185, 187, 190, 191, 192, 193, 194, 195, 196, 197, 199, 200
  - no Wikipedia link (6): 177, 183, 184, 191, 195, 197

### Batch 9 — `rm-201`–`rm-225` (The Punic Wars)

- **`rm-202`** provincia · d3
  - `G.sense` "dominion" → `Dominion` in the abstract: "dominion" (rule) linked to a self-governing Dominion of the British Empire
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-203`** Mercenary War · d3
  - `G.sense` "townsmen" → `Chōnin` in the abstract: "townspeople/townsmen" linked to the merchant class of Edo Japan
  - `G.sense (systemic)` "Libyan" → `Libya` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-204`** seizure of Sardinia and Corsica · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 238
- **`rm-207`** Ebro treaty · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Terms: no crossing of the Ebro in arms"
  - `G.sense` "dominion" → `Dominion` in the abstract: "dominion" (rule) linked to a self-governing Dominion of the British Empire
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-208`** Saguntum · d3
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-209`** Second Punic War · d2
  - `D.ancient-only` a BCE year cited only to an ancient author: "Start: 218 BCE"; "End: 201 BCE"
- **`rm-210`** Hannibal · d1
  - `D.not-in-prose` "Commander: 221 BCE, in Spain" — 221 not in the background
  - `D.not-in-prose` "Crossed the Alps: 218 BCE" — 218 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Commander: 221 BCE, in Spain"; "Crossed the Alps: 218 BCE"
  - `F.ns-year-not-pinned` years not in chronology-pins: 183, 182
  - `I.caption-source` the description names its source: "photographed by"
  - `I.duplicate` the picture is also on `wh-346` (the same Capua bust)
- **`rm-211`** Hannibal's crossing of the Alps · d2
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Crossing time: 15 days"; "Pass used: never identified"
- **`rm-214`** Battle of the Trebia · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Result: Carthaginian victory"
- **`rm-215`** Battle of Lake Trasimene · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-216`** Quintus Fabius Maximus · d3
  - `D.not-in-prose` "Birth: c. 280 BCE" — 280 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 280 BCE"
- **`rm-217`** Fabian strategy · d3
  - `G.sense (systemic)` "British" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-218`** Battle of Cannae · d2
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Result: Carthaginian victory"
- **`rm-220`** Rome after Cannae · d2
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Captives: left unransomed"
  - `D.ancient-only` a BCE year cited only to an ancient author: "Rome's response: 216 BCE"
- **`rm-221`** defection of Capua · d3
  - `N.number-word` number words from 11 up: eighty
- **`rm-222`** siege of Syracuse · d3
  - `D.name-not-in-prose?` "Location: Syracuse, Sicily" — Sicily is not in the background (lead: a spelling or a variant may cover it)
  - `N.number-word` number words from 11 up: sixty
- **`rm-223`** Spanish campaigns of the Scipios · d4
  - `G.sense` "dominion" → `Dominion` in the abstract: "dominion" (rule) linked to a self-governing Dominion of the British Empire
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (18): 201, 202, 203, 204, 205, 206, 207, 208, 213, 214, 215, 216, 217, 219, 221, 222, 223, 225
  - no picture (2): 202, 203
  - no locator (13): 201, 202, 203, 204, 205, 207, 216, 217, 219, 221, 222, 223, 225
  - no `places` id (19): 201, 202, 203, 204, 205, 206, 207, 208, 211, 213, 214, 215, 216, 217, 219, 221, 222, 223, 225
  - no Wikipedia link (10): 201, 204, 205, 206, 216, 220, 221, 222, 223, 225
  - no quotation (1): 202
  - no chronology-pins row (1): 219

### Batch 10 — `rm-226`–`rm-250` (The Punic Wars / Rome and the Mediterranean)

- **`rm-226`** Battle of Ilipa · d4
  - `G.sense (systemic)` "Spain" → `Spain`, "Libyans" → `Libya` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-227`** Hasdrubal's march into Italy · d4
  - `D.name-not-in-prose?` "Ended: 207 BCE, at the Metaurus" — Metaurus is not in the background (lead: a spelling or a variant may cover it)
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-230`** Masinissa · d4
  - `D.not-in-prose` "Birth: c. 238 BCE" — 238 not in the background
  - `D.not-in-prose` "Reigned: 202 – 148 BCE" — 202 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 238 BCE"
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: ninety
- **`rm-232`** peace of 201 BCE · d3
  - `N.number-word` number words from 11 up: twenty
- **`rm-233`** Italy after Hannibal · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Colonies spent: 12 of 30, per Livy"
- **`rm-236`** Conference of Naupactus · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Terms: each side kept what it held"
- **`rm-237`** Illyrian Wars · d4
  - `N.number-word` number words from 11 up: fifty
- **`rm-239`** Philip V · d3
  - `D.not-in-prose` "Birth: 238 BCE" — 238 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: 238 BCE"
  - `N.number-word` number words from 11 up: seventeen
- **`rm-240`** Second Macedonian War · d3
  - `G.sense` "Malian" → `Mali` in the abstract: the "Malian" Gulf in Greece linked to the modern Mali
- **`rm-241`** Battle of Cynoscephalae · d3
  - `G.sense` "King Philip" → `Metacom` in the abstract: "King Philip" V of Macedon linked to the Wampanoag leader
- **`rm-242`** Titus Quinctius Flamininus · d3
  - `D.not-in-prose` "Birth: c. 229 BCE" — 229 not in the background
  - `D.not-in-prose` "Death: 174 BCE" — 174 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 229 BCE"; "Death: 174 BCE"
  - `N.number-word` number words from 11 up: thirty
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-243`** freedom of the Greeks · d4
  - `G.sense` "shout" → `Ring_shout` in the abstract: a crowd's "shout" linked to the African American ring shout
- **`rm-244`** Antiochus III · d3
  - `D.not-in-prose` "Birth: c. 241 BCE" — 241 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 241 BCE"
  - `G.sense` "Jordan" → `Jordan` in the abstract: the river Jordan linked to the modern state
  - `G.sense` "Palestine" → `State_of_Palestine` in the abstract: Seleucid or Roman "Palestine" linked to the modern State of Palestine
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-245`** Roman-Seleucid War · d4
  - `D.name-not-in-prose?` "End: 188 BCE, Peace of Apamea" — Peace is not in the background (lead: a spelling or a variant may cover it)
  - `D.name-not-in-prose?` "Key battles: Thermopylae and Magnesia" — Thermopylae is not in the background (lead: a spelling or a variant may cover it)
- **`rm-248`** Treaty of Apamea · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Hostages: 20, aged 18 to 40"
  - `D.word-in-prose` "Hostages" gives 20; the background writes it as "twenty"
  - `N.number-word` number words from 11 up: twenty, fifty
- **`rm-249`** Third Macedonian War · d4
  - `F.picture-500` `src` is a 500px thumbnail, not one of 960/1280/1920
- **`rm-250`** Perseus · d4
  - `D.not-in-prose` "Birth: c. 212 BCE" — 212 not in the background
  - `D.not-in-prose` "Death: c. 166 BCE, held at Alba" — 166 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 212 BCE"; "Death: c. 166 BCE, held at Alba"
  - `G.date` glossary Perseus_(mythology) dates it "in Hesiod, c. 700 BCE"; the date line shares no figure
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (22): 226, 227, 228, 229, 230, 232, 233, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250
  - no locator (11): 227, 229, 230, 232, 233, 237, 240, 243, 245, 248, 249
  - no `places` id (10): 226, 227, 228, 229, 230, 231, 232, 233, 243, 248
  - no Wikipedia link (8): 227, 229, 232, 233, 236, 239, 243, 246

### Batch 11 — `rm-251`–`rm-275` (Rome and the Mediterranean)

- **`rm-252`** Lucius Aemilius Paullus · d4
  - `D.not-in-prose` "Birth: c. 229 BCE" — 229 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 229 BCE"
  - `D.ancient-only` a BCE year cited only to an ancient author: "Death: 160 BCE"
  - `N.number-word` number words from 11 up: twelve, seventy
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-254`** Day of Eleusis · d4
  - `G.sense` "Palestine" → `State_of_Palestine` in the abstract: Seleucid or Roman "Palestine" linked to the modern State of Palestine
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-255`** Achaean War · d3
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-256`** sack of Corinth · d3
  - `N.number-word` number words from 11 up: seventeen
  - `S.unreferenced` source 3 is pointed at by no marker
- **`rm-257`** province of Macedonia · d4
  - `N.number-word` number words from 11 up: eighteen
- **`rm-261`** Roman conquest of Spain · d3
  - `S.chip?` may be non-English with no chip: Benedict Lowe, review of Hibera in terra miles: les armées romaines et
  - `S.chip?` may be non-English with no chip: John Richardson, review of De la pacification à l’intégration des Hisp
- **`rm-262`** Celtiberian Wars · d4
  - `G.sense` "townsmen" → `Chōnin` in the abstract: "townspeople/townsmen" linked to the merchant class of Edo Japan
  - `G.sense (systemic)` "Spanish" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Benedict Lowe, review of Hibera in terra miles: les armées romaines et
  - `S.chip?` may be non-English with no chip: John Richardson, review of De la pacification à l’intégration des Hisp
- **`rm-263`** Lusitanian War · d4
  - `G.sense` "Lusitania" → `RMS_Lusitania` in the abstract: the Roman province of Lusitania linked to the liner sunk in 1915
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-264`** Viriathus · d4
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: eleven, fourteen
  - `S.chip?` may be non-English with no chip: Johanna Kaiser, review of Forschungen zur Gewalt in der römischen Anti
- **`rm-265`** Numantine War · d4
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-266`** Scipio Aemilianus · d3
  - `D.not-in-prose` "Birth: 185 BCE" — 185 not in the background
  - `D.not-in-prose` "Consul: 147 BCE, again 134 BCE" — 134 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: 185 BCE"
- **`rm-268`** publicani · d4
  - `G.sense` "dominion" → `Dominion` in the abstract: "dominion" (rule) linked to a self-governing Dominion of the British Empire
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-269`** provincial taxation · d3
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-270`** wealth of empire · d3
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: twelve
- **`rm-272`** philhellenism · d3
  - `G.sense` "taste" → `Taste` in the abstract: aesthetic "taste" linked to gustation
  - `S.chip?` may be non-English with no chip: Dylan Bloy, review of Titus Quinctius Flamininus: Untersuchungen zur r
- **`rm-273`** Cato the Elder · d2
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-275`** sumptuary law · d3
  - `S.dead-link` source 7 answers 404: https://www.gu.se/en/news/women-also-competed-for-status-superiority-in-mid-republican-rome
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (23): 251, 252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262, 263, 264, 265, 266, 267, 268, 269, 270, 272, 274, 275
  - no picture (5): 267, 268, 272, 274, 275
  - no locator (17): 252, 253, 254, 255, 256, 259, 260, 261, 262, 263, 264, 267, 268, 269, 270, 272, 275
  - no `places` id (18): 251, 252, 253, 254, 256, 257, 258, 259, 260, 264, 267, 268, 269, 270, 272, 273, 274, 275
  - no Wikipedia link (11): 252, 253, 254, 256, 259, 260, 267, 269, 270, 271, 274
  - no quotation (3): 257, 258, 264
  - no chronology-pins row (3): 269, 270, 272

### Batch 12 — `rm-276`–`rm-300` (The Republic in crisis)

- **`rm-278`** decline of the Italian smallholder · d3
  - `D.century-only` "Period: the 2nd century BCE" names a century, which yields no sort year
- **`rm-280`** First Servile War · d3
  - `G.sense (systemic)` "Syrian" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 4 is pointed at by no marker
- **`rm-281`** Tiberius Gracchus · d2
  - `D.ancient-only` a BCE year cited only to an ancient author: "Birth: c. 163 BCE"; "Quaestor: 137 BCE, at Numantia"
  - `S.chip?` may be non-English with no chip: Karl-J. Hölkeskamp, review of Die politische Führungsschicht der römis
  - `S.chip?` may be non-English with no chip: Saskia T. Roselaar, review of Der Kampf um die Lex Sempronia agraria: 
- **`rm-282`** lex Sempronia agraria · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Allotments: not to be sold"
  - `S.chip?` may be non-English with no chip: Karl-J. Hölkeskamp, review of Die politische Führungsschicht der römis
  - `S.chip?` may be non-English with no chip: Saskia T. Roselaar, review of Der Kampf um die Lex Sempronia agraria: 
- **`rm-283`** Gracchan land commission · d4
  - `G.sense` "Licinius" → `Licinius` in the abstract: Licinius Macer, the tribune Licinius of 367, Licinius Crassus or Licinius Nerva linked to the emperor Licinius
- **`rm-284`** death of Tiberius Gracchus · d3
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-287`** equestrian order · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Badge: a gold ring"
- **`rm-288`** extortion court · d4
  - `G.sense (systemic)` "Spanish" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-290`** death of Gaius Gracchus · d3
  - `G.sense` "Concord" → `Concord` in the abstract: the temple of Concord (and "in concord") linked to Concord, New Hampshire
  - `N.number-word` number words from 11 up: seventeen
- **`rm-291`** optimates and populares · d3
  - `D.ancient-only` a BCE year cited only to an ancient author: "Gracchan laws: 133 – 123 BCE"
  - `G.sense` "townsmen" → `Chōnin` in the abstract: "townspeople/townsmen" linked to the merchant class of Edo Japan
- **`rm-292`** Jugurthine War · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-293`** Jugurtha · d3
  - `D.not-in-prose` "Birth: c. 160 BCE" — 160 not in the background
  - `D.not-in-prose` "Reigned: 118 – 105 BCE" — 105 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 160 BCE"
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-294`** Gaius Marius · d2
  - `D.not-in-prose` "Death: 13 January 86 BCE" — day 13 January not in the background
- **`rm-295`** Marian reforms · d3
  - `S.chip?` may be non-English with no chip: David Rafferty, review of L’armée imaginaire: les soldats prolétaires 
- **`rm-296`** capite censi · d5
  - `S.chip?` may be non-English with no chip: David Rafferty, review of L’armée imaginaire: les soldats prolétaires 
- **`rm-297`** Cimbri and the Teutones · d3
  - `G.sense (systemic)` "Germans" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-298`** Battle of Arausio · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Result: Cimbrian victory"
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (21): 277, 278, 279, 280, 282, 283, 284, 286, 287, 288, 289, 290, 291, 292, 293, 295, 296, 297, 298, 299, 300
  - no picture (15): 277, 278, 279, 282, 284, 286, 287, 288, 289, 290, 291, 292, 293, 296, 298
  - no locator (16): 277, 278, 279, 282, 283, 284, 286, 287, 288, 289, 290, 291, 292, 295, 296, 297
  - no `places` id (21): 277, 278, 279, 280, 282, 283, 284, 286, 287, 288, 289, 290, 291, 293, 294, 295, 296, 297, 298, 299, 300
  - no Wikipedia link (7): 278, 279, 284, 286, 288, 290, 297
  - no quotation (1): 291
  - no chronology-pins row (3): 277, 279, 296

### Batch 13 — `rm-301`–`rm-325` (The Republic in crisis / The fall of the Republic)

- **`rm-302`** Saturninus · d4
  - `D.not-in-prose` "Birth: 133 or 132 BCE" — 133, 132 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: 133 or 132 BCE"
  - `N.number-word` number words from 11 up: twenty
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-303`** Second Servile War · d4
  - `G.sense` "Licinius" → `Licinius` in the abstract: Licinius Macer, the tribune Licinius of 367, Licinius Crassus or Licinius Nerva linked to the emperor Licinius
- **`rm-304`** Marcus Livius Drusus · d4
  - `D.not-in-prose` "Birth: c. 124 BCE" — 124 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 124 BCE"
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-306`** Italian demand for citizenship · d3
  - `S.chip?` may be non-English with no chip: Roman Roth, review of Herrschaft ohne Integration? Rom und Italien in 
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-307`** lex Julia · d4
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-310`** First Mithridatic War · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-312`** Asiatic Vespers · d4
  - `D.not-in-prose` "Casualties: 80,000 or 150,000, ancient reports" — 80000 not in the background
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-313`** Sulla's march on Rome · d3
  - `D.word-in-prose` "Outlawed" gives 12; the background writes it as "twelve"
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `N.number-word` number words from 11 up: twelve
  - `S.unreferenced` source 4 is pointed at by no marker
- **`rm-314`** Cinna · d4
  - `D.not-in-prose` "Birth: before 130 BCE" — 130 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: before 130 BCE"; "Deposed: 87 BCE, by the Senate"
- **`rm-315`** Marian terror · d4
  - `G.sense` "runaway slaves" → `Fugitive_slaves_in_the_United_States` in the abstract: Roman "runaway slaves" linked to the American article
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-316`** civil war of 83 BCE · d4
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-318`** proscription · d3
  - `G.sense` "assassins" → `Order_of_Assassins` in the abstract: Caesar's "assassins" and the Cornelian law on assassins linked to the Nizari Ismaili order
- **`rm-319`** Sulla's dictatorship · d3
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-320`** Sullan constitution · d4
  - `D.word-in-prose` "Offices" gives 20; the background writes it as "twenty"
  - `N.number-word` number words from 11 up: twenty
- **`rm-323`** Sertorius · d4
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-324`** Sertorian War · d4
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: John Richardson, review of De la pacification à l’intégration des Hisp
- **`rm-325`** Pompey · d1
  - `B.sentence-length` mean 28.8 words a sentence (≤28.5)
  - `D.not-in-prose` "Birth: 29 September 106 BCE" — day 29 September not in the background
  - `D.not-in-prose` "Death: 28 September 48 BCE, in Egypt" — day 28 September not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 55
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (22): 301, 302, 303, 304, 305, 306, 307, 308, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 322, 323, 324
  - no picture (14): 301, 302, 303, 304, 305, 306, 307, 308, 314, 315, 316, 318, 320, 322
  - no locator (7): 301, 302, 303, 306, 307, 308, 324
  - no `places` id (8): 301, 302, 303, 306, 307, 308, 316, 324
  - no Wikipedia link (12): 301, 302, 305, 306, 308, 313, 314, 315, 316, 319, 320, 322
  - no quotation (8): 303, 304, 305, 306, 307, 308, 311, 320

### Batch 14 — `rm-326`–`rm-350` (The fall of the Republic)

- **`rm-326`** Marcus Licinius Crassus · d2
  - `D.ancient-only` a BCE year cited only to an ancient author: "Birth: c. 115 BCE"
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-327`** Spartacus · d1
  - `B.sentence-length` mean 29.3 words a sentence (≤28.5)
  - `D.not-in-prose` "Birth: c. 103 BCE" — 103 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 103 BCE"
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-328`** Third Servile War · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Start: 73 BCE"
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-329`** consulship of 70 BCE · d5
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-330`** restoration of the tribunate · d4
  - `G.sense` "Licinius" → `Licinius` in the abstract: Licinius Macer, the tribune Licinius of 367, Licinius Crassus or Licinius Nerva linked to the emperor Licinius
- **`rm-331`** Cilician piracy · d3
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: twenty, fifty
- **`rm-332`** lex Gabinia · d4
  - `D.word-in-prose` "Grant" gives 15; the background writes it as "fifteen"
  - `N.number-word` number words from 11 up: fifteen, seventeen
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-334`** Lucullus · d3
  - `D.not-in-prose` "Birth: 118 BCE" — 118 not in the background
  - `D.not-in-prose` "Death: 57 or 56 BCE" — 57, 56 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: 118 BCE"; "Death: 57 or 56 BCE"
- **`rm-335`** Pompey's settlement of the East · d4
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-336`** Cicero · d1
  - `D.not-in-prose` "Birth: 3 January 106 BCE" — day 3 January not in the background
  - `D.not-in-prose` "Death: 7 December 43 BCE" — day 7 December not in the background
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-338`** consulship of Cicero · d3
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-339`** Catiline · d2
  - `D.not-in-prose` "Birth: c. 108 BCE" — 108 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 108 BCE"
- **`rm-340`** Catilinarian conspiracy · d2
  - `D.not-in-prose` "Executions: 5 December 63 BCE" — day 5 December not in the background
- **`rm-341`** debate on the conspirators · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Caesar's motion: confiscation and lifelong custody"
  - `G.sense` "cell" → `Cell_(biology)` in the abstract: a prison, slave or monk's "cell" (and a table cell) linked to the biological cell
- **`rm-343`** Julius Caesar · d1
  - `B.sentence-length` mean 28.9 words a sentence (≤28.5)
- **`rm-345`** Caesar's first consulship · d3
  - `D.word-in-prose` "Land law" gives 20; the background writes it as "twenty"
  - `N.number-word` number words from 11 up: twenty
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-346`** Publius Clodius Pulcher · d3
  - `D.not-in-prose` "Birth: c. 92 BCE" — 92 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 92 BCE"
- **`rm-347`** exile of Cicero · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-348`** political violence in the late Republic · d2
  - `S.chip?` may be non-English with no chip: Craige Champion, review of Contra arma verbis: Der Redner vor dem Volk
- **`rm-349`** conference at Luca · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Caesar's command: 5 more years"
  - `G.sense (systemic)` "Spain" → `Spain`, "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (15): 328, 329, 330, 331, 332, 333, 334, 335, 337, 338, 341, 345, 346, 347, 349
  - no picture (13): 328, 329, 330, 331, 332, 333, 334, 337, 341, 345, 346, 347, 349
  - no `places` id (1): 331
  - no Wikipedia link (10): 329, 330, 331, 335, 337, 338, 341, 345, 347, 348
  - no quotation (2): 330, 341

### Batch 15 — `rm-351`–`rm-375` (The fall of the Republic / Augustus)

- **`rm-351`** Commentarii · d3
  - `G.sense (systemic)` "Spanish" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-352`** Vercingetorix · d2
  - `D.not-in-prose` "Birth: c. 82 BCE, by tradition" — 82 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 82 BCE, by tradition"
- **`rm-353`** Alesia · d2
  - `F.ns-year-not-pinned` years not in chronology-pins: 1997
- **`rm-354`** British expeditions · d3
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: forty
- **`rm-355`** Parthian campaign · d3
  - `D.not-in-prose` "End: June 53 BCE" — 53 not in the background
  - `D.not-in-prose` "Troops: 7 legions, c. 4,000 horse, c. 4,000 light troops" — 7, 4000, 4000 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "End: June 53 BCE"; "Troops: 7 legions, c. 4,000 horse, c. 4,000 light troops"
  - `D.timeline` the timeline field starts in 55 BCE, which the data section does not carry (the background does)
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-356`** Carrhae · d3
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-358`** sole consulship · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "Held: 52 BCE"
- **`rm-359`** Rubicon · d1
  - `B.sentence-length` mean 28.6 words a sentence (≤28.5)
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Words: the die is cast"
  - `F.ns-year-not-pinned` years not in chronology-pins: 10
- **`rm-360`** Caesar's civil war · d1
  - `D.not-in-prose` "Pharsalus: 9 August 48 BCE" — day 9 August not in the background
  - `D.not-in-prose` "Thapsus: 6 April 46 BCE" — day 6 April not in the background
  - `D.not-in-prose` "End: 17 March 45 BCE" — day 17 March not in the background
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-361`** Battle of Dyrrhachium · d4
  - `D.not-in-prose` "Date: 10 July 48 BCE" — day 10 July not in the background
  - `D.name-not-in-prose?` "Location: Dyrrhachium, modern Durrës, Albania" — Durrës is not in the background (lead: a spelling or a variant may cover it)
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-362`** Battle of Pharsalus · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Result: Caesarian victory"
- **`rm-364`** Alexandrian War · d3
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense` "Ganymedes" → `Ganymede_(moon)` in the abstract: Arsinoe's tutor "Ganymedes" linked to Jupiter's moon
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-365`** Battle of Thapsus · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Result: Caesarian victory"
  - `G.sense` "Juba" → `Juba` in the abstract: King Juba of Numidia linked to Juba, the capital of South Sudan
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-366`** Battle of Munda · d4
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-369`** Ides of March · d1
  - `D.not-in-prose` "Caesar killed: 15 March 44 BCE" — day 15 March not in the background
  - `D.not-in-prose` "Amnesty: 17 March 44 BCE" — day 17 March not in the background
  - `D.not-in-prose` "Funeral: 20 March 44 BCE" — day 20 March not in the background
- **`rm-370`** Marcus Junius Brutus · d2
  - `D.not-in-prose` "Death: 23 October 42 BCE, by his own hand" — day 23 October not in the background
- **`rm-372`** will of Julius Caesar · d2
  - `G.sense` "cell" → `Cell_(biology)` in the card-example: a prison, slave or monk's "cell" (and a table cell) linked to the biological cell
- **`rm-375`** triumviral proscription · d3
  - `G.sense` "assassins" → `Order_of_Assassins` in the abstract: Caesar's "assassins" and the Cornelian law on assassins linked to the Nizari Ismaili order
  - `N.number-word` number words from 11 up: twelve, seventeen
  - `S.unreferenced` source 8 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (14): 351, 354, 355, 356, 357, 358, 361, 362, 364, 365, 366, 367, 373, 375
  - no picture (5): 354, 355, 357, 358, 375
  - no locator (8): 351, 354, 355, 358, 366, 367, 369, 375
  - no `places` id (19): 351, 352, 353, 354, 355, 356, 357, 358, 359, 361, 362, 365, 366, 367, 368, 369, 372, 374, 375
  - no Wikipedia link (7): 353, 354, 355, 358, 361, 367, 375

### Batch 16 — `rm-376`–`rm-400` (Augustus)

- **`rm-376`** death of Cicero · d2
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-377`** Battle of Philippi · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Result: Triumvir victory"
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-378`** Perusine War · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Start: 41 BCE"
- **`rm-380`** Sextus Pompey · d3
  - `D.not-in-prose` "Birth: c. 67 BCE" — 67 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 67 BCE"
  - `G.sense` "Menas" → `Menes` in the abstract: Sextus Pompey's freedman "Menas" linked to the pharaoh Menes
  - `G.sense` "runaway slaves" → `Fugitive_slaves_in_the_United_States` in the abstract: Roman "runaway slaves" linked to the American article
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-381`** Battle of Naulochus · d4
  - `N.number-word` number words from 11 up: seventeen
  - `Q.scholar?` check-cards.js reads "Sextus Pompey's" as a modern scholar in the question — checker false positive (an ancient person or a street)
- **`rm-382`** Marcus Agrippa · d2
  - `D.not-in-prose` "Consul: 37 BCE" — 37 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Consul: 37 BCE"
  - `G.sense` "Julia" → `Julia_the_Elder` in the abstract: the Aqua "Julia" linked to Augustus's daughter
- **`rm-383`** Mark Antony · d1
  - `D.not-in-prose` "Birth: 14 January 83 BCE" — day 14 January not in the background
  - `D.not-in-prose` "Actium: 2 September 31 BCE" — 31, day 2 September not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Actium: 2 September 31 BCE"
- **`rm-385`** Donations of Alexandria · d4
  - `G.sense (systemic)` "Libya" → `Libya`, "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-386`** will of Mark Antony · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Authenticity: disputed, perhaps forged"
- **`rm-387`** Battle of Actium · d1
  - `D.not-in-prose` "Date: 2 September 31 BCE" — day 2 September not in the background
  - `D.ancient-only` a BCE year cited only to an ancient author: "Date: 2 September 31 BCE"
- **`rm-388`** annexation of Egypt · d3
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `S.chip?` may be non-English with no chip: Giovanni Geraci, review of Die dreisprachige Stele des C. Cornelius Ga
- **`rm-389`** first settlement · d3
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense (systemic)` "Spain" → `Spain`, "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-390`** clipeus virtutis · d5
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-391`** princeps · d3
  - `D.ancient-only` a BCE year cited only to an ancient author: "Princeps senatus: 28 BCE – 14 CE"
- **`rm-392`** second settlement · d4
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-394`** imperium proconsulare maius · d5
  - `D.ancient-only` a BCE year cited only to an ancient author: "Granted: 23 BCE"
- **`rm-395`** Principate · d3
  - `G.sense` "dyarchy" → `Spartan_dual_kingship` in the abstract: the "dyarchy" of emperor and Senate linked to Sparta's two kings
  - `G.sense` "consolidation" → `Memory_consolidation` in the abstract: a revolution's "consolidation" linked to memory consolidation
- **`rm-396`** Res Gestae Divi Augusti · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 1555
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `N.number-word` number words from 11 up: nineteen
- **`rm-397`** imperial province · d3
  - `G.sense` "Lusitania" → `RMS_Lusitania` in the abstract: the Roman province of Lusitania linked to the liner sunk in 1915
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-398`** discharge gratuity · d4
  - `N.number-word` number words from 11 up: sixty
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (19): 377, 378, 379, 380, 381, 385, 386, 388, 389, 390, 391, 392, 393, 394, 395, 396, 397, 398, 400
  - no picture (1): 393
  - no locator (12): 386, 389, 390, 391, 392, 393, 394, 395, 397, 398, 399, 400
  - no `places` id (14): 376, 386, 389, 390, 391, 392, 393, 394, 395, 396, 397, 398, 399, 400
  - no Wikipedia link (10): 376, 379, 386, 388, 389, 392, 393, 394, 397, 398
  - no quotation (1): 381

### Batch 17 — `rm-401`–`rm-425` (Augustus / The Julio-Claudians)

- **`rm-401`** Temple of Apollo Palatinus · d4
  - `D.not-in-prose` "Size: c. 22.4 × 38.8 m" — 22.4, 38.8 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Size: c. 22.4 × 38.8 m"
- **`rm-402`** Forum of Augustus · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Wall height: c. 36 m"
  - `S.chip?` may be non-English with no chip: John Rich, review of Exemplaria principis: Untersuchungen zu Entstehun
  - `S.unreferenced` source 2 is pointed at by no marker
- **`rm-403`** Ara Pacis · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Screen height: c. 6 m"
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense` "Earth" → `Earth` in the abstract: the goddess (Tellus, Mother Earth) linked to the planet
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-404`** Mausoleum of Augustus · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Diameter: c. 87 m"
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-405`** Augustus of Prima Porta · d3
  - `G.sense` "Earth" → `Earth` in the abstract: the goddess (Tellus, Mother Earth) linked to the planet
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-406`** ludi saeculares · d4
  - `G.sense` "Earth" → `Earth` in the abstract: the goddess (Tellus, Mother Earth) linked to the planet
  - `N.number-word` number words from 11 up: fifteen
- **`rm-407`** ius trium liberorum · d4
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-408`** Julia the Elder · d3
  - `D.not-in-prose` "Birth: 30 October 39 BCE" — day 30 October not in the background
- **`rm-409`** Lares Augusti · d5
  - `D.word-in-prose` "Ward reform" gives 14; the background writes it as "fourteen"
  - `G.sense` "fire brigade" → `Hikeshi` in the abstract: Rome's "fire brigade" (the vigiles) linked to Edo Japan's firefighters
  - `N.number-word` number words from 11 up: fourteen
- **`rm-410`** princeps iuventutis · d4
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-412`** Agrippa Postumus · d4
  - `D.not-in-prose` "Banished: 7 CE, to Planasia" — 7 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Banished: 7 CE, to Planasia"
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-413`** Nero Claudius Drusus · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "Consul: 9 BCE"
- **`rm-414`** Battle of the Teutoburg Forest · d3
  - `D.name-not-in-prose?` "Location: Probably Kalkriese, Lower Saxony" — Lower Saxony is not in the background (lead: a spelling or a variant may cover it)
  - `G.sense (systemic)` "Germans" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: David B. Cuff, review of Die Schlacht im Teutoburger Wald: Arminius, V
- **`rm-417`** Tiberius · d2
  - `D.not-in-prose` "Reigned: 17 September 14 – 16 March 37 CE" — day 17 September not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 14
- **`rm-419`** Germanicus · d3
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: thirty
- **`rm-421`** Arminius · d2
  - `D.not-in-prose` "Birth: 18 – 17 BCE" — 18, 17 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: 18 – 17 BCE"
  - `N.number-word` number words from 11 up: twelve
  - `S.chip?` may be non-English with no chip: David B. Cuff, review of Die Schlacht im Teutoburger Wald: Arminius, V
- **`rm-422`** Gnaeus Calpurnius Piso · d5
  - `D.not-in-prose` "Birth: c. 44 – 43 BCE" — 44, 43 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 44 – 43 BCE"
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-423`** Sejanus · d3
  - `D.not-in-prose` "Birth: c. 20 BCE" — 20 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 20 BCE"
  - `S.chip?` may be non-English with no chip: John Lobur, review of Velleius Paterculus und das Interesse an der Ges
- **`rm-424`** Macro · d5
  - `D.not-in-prose` "Birth: 21 BCE" — 21 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: 21 BCE"
- **`rm-425`** Capreae · d3
  - `N.number-word` number words from 11 up: twelve
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (23): 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 418, 419, 420, 422, 423, 424, 425
  - no picture (4): 406, 420, 422, 424
  - no locator (7): 406, 407, 409, 410, 416, 418, 420
  - no `places` id (9): 406, 407, 408, 409, 410, 412, 416, 418, 420
  - no Wikipedia link (5): 409, 410, 418, 420, 424

### Batch 18 — `rm-426`–`rm-450` (The Julio-Claudians)

- **`rm-427`** Caligula · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 37
- **`rm-428`** Incitatus · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Owner's faction: the Greens"
  - `D.name-not-in-prose?` "Owner's faction: the Greens" — Greens is not in the background (lead: a spelling or a variant may cover it)
- **`rm-429`** Cassius Chaerea · d4
  - `N.number-word` number words from 11 up: thirty, thirty
- **`rm-430`** Claudius · d1
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Invaded Britain: 43 CE"
- **`rm-431`** donativum · d4
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-433`** Caratacus · d3
  - `D.not-in-prose` "Birth: c. 10 CE" — 10 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 10 CE"
  - `G.sense (systemic)` "British" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-434`** Pallas · d5
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 1 CE"
- **`rm-435`** Lyon Tablet · d5
  - `F.ns-year-not-pinned` years not in chronology-pins: 1528
  - `S.chip?` may be non-English with no chip: Jonas Scherr, review of Heinz Jakobsmeier, Die Gallier-Rede des Claudi
- **`rm-436`** Aqua Claudia · d4
  - `D.not-in-prose` "Length: c. 69 km" — 69 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Length: c. 69 km"
  - `S.unreferenced` source 2 is pointed at by no marker
- **`rm-437`** Messalina · d3
  - `G.sense (systemic)` "British" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: fifteen
- **`rm-438`** Agrippina the Younger · d3
  - `D.not-in-prose` "Death: 23 March 59 CE" — day 23 March not in the background
  - `G.sense` "Augusta" → `Augusta` in the abstract: the title "Augusta", the Third Augusta legion and the Historia Augusta linked to Augusta, Maine
- **`rm-439`** Nero · d1
  - `D.not-in-prose` "Reigned: 13 October 54 – 9 June 68 CE" — day 13 October, day 9 June not in the background
  - `D.not-in-prose` "Death: 9 June 68 CE" — day 9 June not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 54
- **`rm-440`** Burrus · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: 1 CE"
- **`rm-441`** Anicetus · d5
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-442`** Boudican revolt · d3
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 2 is pointed at by no marker
- **`rm-444`** Corbulo · d4
  - `D.not-in-prose` "Birth: c. 7 CE" — 7 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 7 CE"
  - `G.sense (systemic)` "Syrian" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: C. Damon et al., review of Personendarstellung bei Tacitus: am Beispie
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-445`** Rhandeia · d5
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-447`** Domus Aurea · d3
  - `S.chip?` may be non-English with no chip: Hariclia Brecoulaki, review of Le decorazioni dipinte e marmoree della
- **`rm-448`** Neronian persecution · d4
  - `D.name-not-in-prose?` "Main source: Tacitus's Annals" — Annals is not in the background (lead: a spelling or a variant may cover it)
- **`rm-449`** Pisonian conspiracy · d3
  - `D.word-in-prose` "Punished" gives 19; the background writes it as "nineteen"
  - `D.word-in-prose` "Punished" gives 13; the background writes it as "thirteen"
  - `N.number-word` number words from 11 up: nineteen, thirteen
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (20): 426, 428, 429, 431, 432, 433, 434, 435, 436, 437, 438, 440, 441, 442, 444, 445, 447, 448, 449, 450
  - no picture (3): 434, 440, 444
  - no locator (2): 434, 445
  - no `places` id (5): 434, 440, 443, 445, 449
  - no Wikipedia link (3): 445, 448, 450

### Batch 19 — `rm-451`–`rm-475` (The Julio-Claudians / Civil war and the Flavians)

- **`rm-452`** Vindex · d4
  - `D.not-in-prose` "Birth: c. 25 CE" — 25 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 25 CE"
  - `G.sense` "ROMA" → `Romani_people` in the abstract: the goddess "Roma" (and the Roma-Colli Albani culture) linked to the Romani people
  - `G.sense` "LIBERTAS" → `Libertus` in the abstract: "libertas" (liberty) linked to the freedman entry
- **`rm-453`** Nymphidius Sabinus · d5
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-454`** Hostis · d4
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-455`** Verginius Rufus · d4
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `N.number-word` number words from 11 up: eighty
- **`rm-456`** Year of the Four Emperors · d2
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-457`** Galba · d3
  - `B.sentence-length` mean 28.6 words a sentence (≤28.5)
  - `D.not-in-prose` "Reigned: 8 June 68 – 15 January 69 CE" — day 8 June not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Reigned: 8 June 68 – 15 January 69 CE"; "Death: 15 January 69 CE"
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-458`** Otho · d3
  - `B.sentence-length` mean 28.6 words a sentence (≤28.5)
  - `G.sense` "Lusitania" → `RMS_Lusitania` in the abstract: the Roman province of Lusitania linked to the liner sunk in 1915
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-459`** First Battle of Bedriacum · d4
  - `N.number-word` number words from 11 up: Twenty
- **`rm-460`** Vitellius · d3
  - `D.not-in-prose` "Proclaimed: 2 January 69 CE" — day 2 January not in the background
  - `D.not-in-prose` "Reigned: 19 April 69 – 20 December 69 CE" — day 19 April not in the background
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-461`** Second Battle of Bedriacum · d4
  - `G.sense (systemic)` "Britain" → `Great_Britain`, "Spain" → `Spain`, "Syrian" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-462`** Titus Flavius Sabinus · d4
  - `D.not-in-prose` "Consul: 47 CE" — 47 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Consul: 47 CE"; "Moesia: governed for 7 years"
  - `N.number-word` number words from 11 up: twelve
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-463`** arcanum imperii · d4
  - `S.unreferenced` source 4 is pointed at by no marker
- **`rm-464`** Revolt of the Batavi · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Start: 69 CE"
  - `G.sense (systemic)` "Germans" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-465`** Vespasian · d2
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Hailed in Egypt: 1 July 69 CE"
- **`rm-466`** Lex de imperio Vespasiani · d4
  - `D.not-in-prose` "To the Capitol: 1576" — 1576 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Senate's vote: 69 CE"
  - `F.ns-year-not-pinned` years not in chronology-pins: 1347
- **`rm-471`** Titus · d2
  - `D.not-in-prose` "Took Jerusalem: 70 CE" — 70 not in the background
  - `D.not-in-prose` "Reigned: 24 June 79 – 13 September 81 CE" — day 24 June not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Took Jerusalem: 70 CE"
  - `F.ns-year-not-pinned` years not in chronology-pins: 79
- **`rm-474`** Arch of Titus · d2
  - `D.not-in-prose` "Size: 15.4 m high, 13.5 m wide" — 15.4, 13.5 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Size: 15.4 m high, 13.5 m wide"
- **`rm-475`** Colosseum · d1
  - `S.not-on-page` Seating row "c. 45,000, with 5,000 standing": not stated on the cited Platner–Ashby page (§5) — *unconfirmed* elsewhere
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (16): 452, 453, 454, 455, 457, 458, 459, 460, 461, 462, 463, 464, 466, 467, 468, 473
  - no picture (3): 459, 468, 473
  - no locator (4): 463, 467, 468, 473
  - no `places` id (9): 451, 456, 459, 460, 462, 463, 467, 468, 473
  - no Wikipedia link (5): 459, 461, 462, 463, 468
  - no quotation (2): 455, 466

### Batch 20 — `rm-476`–`rm-500` (Civil war and the Flavians / The high empire)

- **`rm-476`** Liber Spectaculorum · d4
  - `N.number-word` number words from 11 up: twenty
  - `S.unreferenced` source 3 is pointed at by no marker
- **`rm-477`** Plinian eruption · d3
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-478`** Pompeii · d1
  - `D.not-in-prose` "Population: 10,000 to 15,000, one estimate" — 15000 not in the background
- **`rm-479`** Herculaneum · d2
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Ash depth: c. 15 m"
- **`rm-480`** Pliny the Elder · d2
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Death: 79 CE"
- **`rm-483`** Domitian's Dacian War · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Start: 85 CE"
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Valentin-Victor Bottez, review of Dacia felix: das antike Rumänien im 
- **`rm-484`** Agricola · d3
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-485`** Battle of Mons Graupius · d3
  - `D.not-in-prose` "Date: 83 CE, or 84 CE" — 84 not in the background
  - `D.name-not-in-prose?` "Location: well north of the Tay, Scotland" — Scotland is not in the background (lead: a spelling or a variant may cover it)
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense (systemic)` "British" → `Great_Britain`, "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `L.missing` a battle card with no locator
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-486`** Inchtuthil · d4
  - `D.not-in-prose` "In use: c. 83 – 87 CE" — 87 not in the background
  - `D.not-in-prose` "Demolished: 86 or 87 CE" — 87 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "In use: c. 83 – 87 CE"; "Demolished: 86 or 87 CE"
  - `F.ns-year-not-pinned` years not in chronology-pins: 1965
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense` "Richmond" → `Richmond` in the abstract: the excavator Richmond linked to Richmond, Virginia
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-487`** Flavian Palace · d4
  - `G.sense (systemic)` "French" → `France`, "Libyan" → `Libya` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-488`** damnatio memoriae · d3
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-492`** Nerva · d3
  - `D.not-in-prose` "Reigned: 18 September 96 – 27 January 98 CE" — day 27 January not in the background
  - `D.not-in-prose` "Death: 27 January 98 CE" — day 27 January not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 96
  - `G.sense` "LIBERTAS" → `Libertus` in the abstract: "libertas" (liberty) linked to the freedman entry
  - `S.unreferenced` source 3 is pointed at by no marker
- **`rm-493`** Plotina · d4
  - `G.sense` "Augusta" → `Augusta` in the abstract: the title "Augusta", the Third Augusta legion and the Historia Augusta linked to Augusta, Maine
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-494`** Trajan · d2
  - `D.not-in-prose` "Reigned: 28 January 98 – August 117 CE" — day 28 January not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 98
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Dennis Pausch, review of Plinius der Jüngere aus interdisziplinärer Pe
- **`rm-495`** Trajan's Dacian Wars · d3
  - `S.chip?` may be non-English with no chip: Valentin-Victor Bottez, review of Dacia felix: Das antike Rumänien im 
- **`rm-496`** Decebalus · d3
  - `S.chip?` may be non-English with no chip: Valentin-Victor Bottez, review of Dacia felix: Das antike Rumänien im 
- **`rm-497`** Trajan's Column · d2
  - `D.not-in-prose` "Saint Peter set: 1588" — 1588 not in the background
  - `S.chip?` may be non-English with no chip: Fred S. Kleiner, review of La colonne Trajane: édition illustrée avec 
- **`rm-498`** Forum of Trajan · d2
  - `S.chip?` may be non-English with no chip: Fred S. Kleiner, review of La colonne Trajane: édition illustrée avec 
- **`rm-499`** Trajan's Market · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 1934
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (17): 476, 477, 482, 483, 484, 485, 486, 487, 488, 489, 491, 492, 493, 495, 496, 499, 500
  - no picture (2): 482, 489
  - no locator (2): 476, 485
  - no `places` id (4): 476, 485, 494, 495
  - no Wikipedia link (2): 476, 484
  - no quotation (3): 485, 486, 499

### Batch 21 — `rm-501`–`rm-525` (The high empire)

- **`rm-501`** Trajan's Parthian campaign · d4
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `N.number-word` number words from 11 up: seventeen
- **`rm-502`** Arabia Petraea · d4
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-503`** Hadrian · d2
  - `D.not-in-prose` "Reigned: 11 August 117 – 10 July 138 CE" — day 11 August not in the background
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Anna Kouremenos, review of Zwischen Augustus und Antinoos: Tradition u
- **`rm-504`** Parthamaspates · d5
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "House: the Arsacids"
- **`rm-507`** Lambaesis · d5
  - `G.sense (systemic)` "Spanish" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-508`** Pantheon · d2
  - `S.chip?` may be non-English with no chip: Anna Kouremenos, review of Zwischen Augustus und Antinoos: Tradition u
- **`rm-509`** Hadrian's Villa · d3
  - `D.not-in-prose` "World Heritage: 1999" — 1999 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Area: c. 56 ha"
- **`rm-510`** Antinous · d3
  - `D.not-in-prose` "Birth: c. 111 CE, Bithynium" — 111 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 111 CE, Bithynium"
  - `S.chip?` may be non-English with no chip: Anna Kouremenos, review of Zwischen Augustus und Antinoos: Tradition u
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-511`** Bar Kokhba revolt · d3
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense (systemic)` "Britain" → `Great_Britain`, "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-512`** Aelia Capitolina · d4
  - `N.number-word` number words from 11 up: twelve
- **`rm-513`** Antoninus Pius · d3
  - `D.not-in-prose` "Reigned: 11 July 138 – 7 March 161 CE" — day 11 July not in the background
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-514`** Antonine Wall · d3
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Length: c. 60 km"; "Height: c. 3 m"
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-515`** Marcus Aurelius · d1
  - `D.not-in-prose` "Reigned: 7 March 161 – 17 March 180 CE" — day 7 March, day 17 March not in the background
  - `D.not-in-prose` "Death: 17 March 180 CE, on campaign" — day 17 March not in the background
  - `S.chip?` may be non-English with no chip: David J. DeVore, review of Marc Aurel: Philosophie und politische Mach
  - `S.chip?` may be non-English with no chip: Jörg Fündling, review of Faustina minor: Ehefrau eines Idealkaisers un
- **`rm-516`** Lucius Verus · d4
  - `D.not-in-prose` "Reigned: 7 March 161 – 169 CE" — day 7 March not in the background
- **`rm-517`** Roman–Parthian War of 161–166 · d5
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense` "Priscus" → `Priscus` in the abstract: Tarquitius, Tarquinius, Statius, Neratius or Helvidius Priscus linked to Priscus of Panion
  - `G.sense` "townspeople" → `Chōnin` in the abstract: "townspeople/townsmen" linked to the merchant class of Edo Japan
- **`rm-519`** Marcomannic Wars · d4
  - `G.sense (systemic)` "German" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-521`** Column of Marcus Aurelius · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-522`** Commodus · d2
  - `D.not-in-prose` "Sole emperor: 17 March 180 – 31 December 192 CE" — day 17 March not in the background
- **`rm-523`** secutor · d4
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-525`** Pax Romana · d2
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (18): 501, 502, 504, 505, 507, 509, 510, 511, 512, 513, 514, 516, 517, 518, 519, 521, 523, 524
  - no picture (2): 518, 524
  - no locator (2): 504, 518
  - no `places` id (8): 503, 504, 506, 509, 514, 518, 522, 524
  - no quotation (2): 509, 514
  - no chronology-pins row (1): 523

### Batch 22 — `rm-526`–`rm-550` (The high empire / The Severans and the third-century crisis)

- **`rm-527`** Timgad · d4
  - `D.not-in-prose` "World Heritage: 1982" — 1982 not in the background
- **`rm-528`** imperial cult · d3
  - `G.sense` "Roma" → `Romani_people` in the abstract: the goddess "Roma" (and the Roma-Colli Albani culture) linked to the Romani people
  - `N.number-word` number words from 11 up: eleven
- **`rm-529`** honestiores · d4
  - `I.duplicate?` checker false positive: the thumbnail's file name is `960px-thumbnail.jpg` (Commons shortens long names), so every such card looks like a twin
  - `S.chip?` may be non-English with no chip: Danielle Slootjes, review of Imperium Romanum: Geschichte der römische
  - `S.chip?` may be non-English with no chip: Carlos Sánchez-Moreno Ellart, review of Ordo und dignitas: Beiträge zu
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-530`** consilium principis · d4
  - `G.sense` "Priscus" → `Priscus` in the abstract: Tarquitius, Tarquinius, Statius, Neratius or Helvidius Priscus linked to Priscus of Panion
  - `N.number-word` number words from 11 up: Twelve
  - `S.chip?` may be non-English with no chip: Diederik Burgersdijk, review of Kommentar zur Vita Alexandri Severi de
- **`rm-531`** procurator · d3
  - `D.ancient-only` a BCE year cited only to an ancient author: "Salaried from: 27 BCE"
  - `I.duplicate?` checker false positive: the thumbnail's file name is `960px-thumbnail.jpg` (Commons shortens long names), so every such card looks like a twin
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-532`** curator rei publicae · d5
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-533`** Dio Chrysostom · d4
  - `D.not-in-prose` "Death: c. 120 CE" — 120 not in the background
  - `D.word-in-prose` "Speeches" gives 80; the background writes it as "eighty"
  - `N.number-word` number words from 11 up: Eighty
  - `S.chip?` may be non-English with no chip: Tønnes Bekker-Nielsen, review of Dion von Prusa: Der Philosoph und sei
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-534`** Monte Testaccio · d4
  - `D.not-in-prose` "Circuit: about 1 km" — 1 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Circuit: about 1 km"
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-535`** Forma Urbis Romae · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Size: c. 18 m by 13 m"
- **`rm-536`** Year of the Five Emperors · d3
  - `G.sense` "Niger" → `Niger` in the abstract: the cognomen and the emperor Pescennius "Niger" linked to the modern Niger
  - `G.sense (systemic)` "Britain" → `Great_Britain`, "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-537`** Pertinax · d4
  - `D.not-in-prose` "Reigned: 1 January 193 – 28 March 193 CE" — day 1 January not in the background
  - `G.sense (systemic)` "Syria" → `Syria`, "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-538`** Didius Julianus · d4
  - `D.not-in-prose` "Birth: 29 January 133 CE, at Mediolanum" — day 29 January not in the background
  - `D.not-in-prose` "Death: 1 or 2 June 193 CE, in the palace" — day 2 June not in the background
- **`rm-539`** Septimius Severus · d3
  - `G.sense` "frontier walls" → `Ming_Great_Wall` in the abstract: Britain's "frontier walls" linked to the Ming Great Wall
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-540`** Battle of Lugdunum · d4
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense` "Niger" → `Niger` in the abstract: the cognomen and the emperor Pescennius "Niger" linked to the modern Niger
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-541`** Legio II Parthica · d5
  - `G.sense` "Albanians" → `Albania` in the abstract: "Albanians", soldiers of the Alban legion, linked to the modern state
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-542`** Julia Domna · d3
  - `D.not-in-prose` "Birth: c. 160 CE, at Emesa" — 160 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 160 CE, at Emesa"
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-543`** Eboracum · d4
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-544`** Caracalla · d2
  - `D.not-in-prose` "Reigned: 4 February 211 – 8 April 217 CE" — day 4 February not in the background
- **`rm-546`** Baths of Caracalla · d3
  - `D.not-in-prose` "Begun: 211 – 212 CE" — 212 not in the background
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-547`** Elagabalus · d3
  - `D.not-in-prose` "Birth: c. 204 CE" — 204 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 204 CE"
  - `G.sense (systemic)` "Syrian" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-548`** Severus Alexander · d3
  - `D.not-in-prose` "Birth: 1 October 208 CE, at Arca" — day 1 October not in the background
  - `D.not-in-prose` "Reigned: 13 March 222 – March 235 CE" — day 13 March not in the background
  - `S.chip?` may be non-English with no chip: Diederik Burgersdijk, review of Kommentar zur Vita Alexandri Severi de
- **`rm-549`** Julia Mamaea · d4
  - `D.not-in-prose` "Birth: c. 182 – 192 CE, at Emesa" — 182, 192 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 182 – 192 CE, at Emesa"
  - `D.name-not-in-prose?` "Birth: c. 182 – 192 CE, at Emesa" — Emesa is not in the background (lead: a spelling or a variant may cover it)
  - `G.sense (systemic)` "Syrian" → `Syria`, "Libya" → `Libya` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: sixteen
- **`rm-550`** Crisis of the Third Century · d3
  - `G.sense (systemic)` "Germans" → `Germany`, "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (24): 526, 527, 528, 529, 530, 531, 532, 533, 534, 535, 536, 537, 538, 539, 540, 541, 542, 543, 545, 546, 547, 548, 549, 550
  - no locator (6): 529, 530, 531, 536, 545, 550
  - no `places` id (9): 529, 530, 531, 536, 537, 541, 545, 548, 550
  - no Wikipedia link (2): 529, 532
  - no quotation (7): 529, 532, 533, 543, 546, 549, 550
  - no chronology-pins row (2): 530, 532

### Batch 23 — `rm-551`–`rm-575` (The Severans and the third-century crisis / Diocletian and Constantine)

- **`rm-551`** Maximinus Thrax · d3
  - `D.not-in-prose` "Birth: c. 173 CE, in Thrace" — 173 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 173 CE, in Thrace"
  - `G.sense (systemic)` "Germans" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-552`** Philip the Arab · d3
  - `D.not-in-prose` "Birth: c. 204 CE, in Arabia" — 204 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 204 CE, in Arabia"
  - `S.chip?` may be non-English with no chip: Michael Meckler, review of Philippus Arabs: Ein Soldatenkaiser in der 
- **`rm-553`** Sasanian Empire · d3
  - `D.not-in-prose` "Ctesiphon taken: 226 CE" — 226 not in the background
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: M. Weiskopf, review of Römer und Perser: vom 3. Jahrhundert bis zum Ja
- **`rm-554`** Shapur I · d4
  - `D.not-in-prose` "Co-ruler: from c. 240 CE, with his father" — 240 not in the background
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense` "Iranians" → `Iran` in the abstract: ancient "Iranians" linked to the modern state (low priority)
  - `S.chip?` may be non-English with no chip: Michael Meckler, review of Philippus Arabs: ein Soldatenkaiser in der 
  - `S.chip?` may be non-English with no chip: Stefan Hauser, review of Rom und das Perserreich: zwei Weltmächte zwis
- **`rm-555`** Valerian · d3
  - `D.not-in-prose` "Birth: c. 199 CE" — 199 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 199 CE"
  - `S.chip?` may be non-English with no chip: Michael Sommer, review of Valerian: Kaisertum und Reformansätze in der
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-558`** Aurelian's coinage reform · d5
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `N.number-word` number words from 11 up: twenty, twenty
- **`rm-559`** Gallic Empire · d3
  - `G.sense (systemic)` "Germanies" → `Germany`, "Britain" → `Great_Britain`, "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-561`** Palmyrene Empire · d3
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense` "Augusta" → `Augusta` in the abstract: the title "Augusta", the Third Augusta legion and the Historia Augusta linked to Augusta, Maine
  - `G.sense (systemic)` "Syrian" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Simon Swain, “Greek into Palmyrene: Odaenathus as ‘Corrector Totius Or
  - `S.chip?` may be non-English with no chip: David Potter, “Palmyra and Rome: Odaenathus’ Titulature and the Use of
- **`rm-562`** Zenobia · d2
  - `D.not-in-prose` "Birth: c. 240 CE" — 240 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 240 CE"
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `S.chip?` may be non-English with no chip: Simon Swain, “Greek into Palmyrene: Odaenathus as ‘Corrector Totius Or
- **`rm-563`** Aurelian · d3
  - `D.not-in-prose` "Birth: c. 214 CE, Dacia Ripensis" — 214 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 214 CE, Dacia Ripensis"
  - `I.duplicate?` checker false positive: the thumbnail's file name is `960px-thumbnail.jpg` (Commons shortens long names), so every such card looks like a twin
- **`rm-564`** Aurelian Walls · d3
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Length: c. 19 km"; "Height: c. 8 m at first"
- **`rm-565`** Probus · d4
  - `D.not-in-prose` "Birth: 19 August 232 CE, at Sirmium" — 232 not in the background
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Peter C. Nadig, review of Statthalterliche Verwaltung in der römischen
- **`rm-566`** Diocletian · d2
  - `D.not-in-prose` "Birth: c. 242 – 243 CE" — 242, 243 not in the background
  - `D.not-in-prose` "Death: 311 or 313 CE" — 313 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 242 – 243 CE"
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `S.chip?` may be non-English with no chip: Thomas Banchich, review of Geschichte der römischen Kaiserzeit: Von Di
- **`rm-567`** Tetrarchy · d3
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-568`** Dominate · d4
  - `S.chip?` may be non-English with no chip: Chris Epplett, review of Herrscherideologie in der Spätantike , by Fra
- **`rm-569`** Laterculus Veronensis · d5
  - `G.sense (systemic)` "Libya" → `Libya` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: twelve
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-570`** Roman diocese · d4
  - `D.word-in-prose` "First listed" gives 12; the background writes it as "twelve"
  - `N.number-word` number words from 11 up: twelve
- **`rm-572`** Edict on Maximum Prices · d3
  - `N.number-word` number words from 11 up: forty
- **`rm-573`** Diocletianic Persecution · d3
  - `N.number-word` number words from 11 up: thirteen
- **`rm-574`** Galerius · d4
  - `D.not-in-prose` "Birth: c. 258 CE, near Serdica" — 258 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 258 CE, near Serdica"
- **`rm-575`** Diocletian's Palace · d3
  - `N.number-word` number words from 11 up: sixteen
  - `S.unreferenced` source 3 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (23): 551, 552, 553, 554, 555, 556, 557, 558, 559, 560, 561, 563, 564, 565, 567, 568, 569, 570, 571, 572, 573, 574, 575
  - no picture (1): 571
  - no locator (7): 557, 558, 567, 568, 569, 570, 571
  - no `places` id (8): 552, 557, 558, 567, 568, 569, 570, 571
  - no Wikipedia link (1): 558
  - no quotation (23): 551, 552, 554, 555, 556, 558, 559, 560, 561, 562, 563, 564, 565, 566, 567, 568, 569, 570, 571, 572, 573, 574, 575

### Batch 24 — `rm-576`–`rm-600` (Diocletian and Constantine / The Christian empire)

- **`rm-577`** Constantine the Great · d1
  - `D.not-in-prose` "Reigned: 25 July 306 – 22 May 337 CE" — day 22 May not in the background
  - `D.not-in-prose` "Death: 22 May 337 CE, near Nicomedia" — day 22 May not in the background
- **`rm-578`** Battle of the Milvian Bridge · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-579`** labarum · d4
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense (systemic)` "Germans" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-581`** Licinius · d4
  - `D.not-in-prose` "Reigned: 11 November 308 – 19 September 324 CE" — day 19 September not in the background
  - `D.not-in-prose` "Death: 325 CE, killed at Thessalonica" — 325 not in the background
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-582`** Battle of Chrysopolis · d4
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-586`** Constantinople · d2
  - `D.not-in-prose` "Dedicated: 11 May 330 CE" — 330 not in the background
  - `D.not-in-prose` "City prefect: from 359 CE" — 359 not in the background
  - `D.not-in-prose` "Taken: 29 May 1453, by the Ottoman Turks" — 1453 not in the background
- **`rm-587`** solidus · d3
  - `D.not-in-prose` "Lower standard: 1092, under Alexius I" — 1092 not in the background
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `N.number-word` number words from 11 up: seventy
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-590`** magister officiorum · d4
  - `G.sense` "rebus" → `Libu` in the abstract: "rebus" in agentes in rebus linked to the Libyan Libu
- **`rm-591`** colonate · d4
  - `G.sense` "Palestine" → `State_of_Palestine` in the abstract: Seleucid or Roman "Palestine" linked to the modern State of Palestine
- **`rm-592`** Lateran Basilica · d3
  - `D.not-in-prose` "Remodelled: 1650, by Borromini" — 1650 not in the background
- **`rm-593`** Old Saint Peter's Basilica · d3
  - `D.not-in-prose` "Demolished: 1506 – 1615" — 1615 not in the background
  - `D.century-only` "Built: 4th century CE, under Constantine" names a century, which yields no sort year
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense` "Vatican" → `Vatican_City` in the abstract: the ancient Vatican hill, its wine, necropolis or obelisk linked to the modern state (low priority)
- **`rm-594`** Arch of Constantine · d2
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-595`** Constantine II · d4
  - `B.sentence-length` mean 28.8 words a sentence (≤28.5)
  - `D.not-in-prose` "Made Caesar: 1 March 317 CE" — 317 not in the background
  - `D.name-not-in-prose?` "Birth: c. 316 CE, at Arelate" — Arelate is not in the background (lead: a spelling or a variant may cover it)
  - `G.sense (systemic)` "Spain" → `Spain`, "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-596`** Constantius II · d3
  - `D.name-not-in-prose?` "Birth: 7 August 317 CE, at Sirmium" — Sirmium is not in the background (lead: a spelling or a variant may cover it)
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense` "Amida" → `Amitābha` in the abstract: the city of Amida linked to the Buddha Amitābha
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-597`** Julian the Apostate · d3
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `S.unreferenced` source 3 is pointed at by no marker
- **`rm-598`** School Edict · d4
  - `G.sense` "odes" → `Classic_of_Poetry` in the abstract: "odes" linked to the Chinese Classic of Poetry
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-599`** Julian's Persian expedition · d4
  - `N.number-word` number words from 11 up: twelve
  - `S.chip?` may be non-English with no chip: Fabian Sieber, review of Hellenische Identität in der Spätantike , by 
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (19): 576, 578, 579, 581, 582, 585, 587, 588, 589, 590, 591, 592, 593, 595, 596, 597, 598, 599, 600
  - no picture (9): 582, 585, 588, 589, 590, 591, 598, 599, 600
  - no locator (8): 579, 585, 587, 588, 589, 590, 591, 598
  - no `places` id (9): 579, 585, 587, 588, 589, 590, 591, 595, 598
  - no Wikipedia link (2): 591, 598
  - no quotation (21): 576, 578, 579, 580, 581, 582, 583, 584, 585, 588, 589, 590, 591, 592, 593, 594, 595, 596, 597, 599, 600
  - no chronology-pins row (1): 588

### Batch 25 — `rm-601`–`rm-625` (The Christian empire / The end of the western empire)

- **`rm-601`** Tervingi · d4
  - `G.sense` "Socrates" → `Socrates` in the abstract: the church historian Socrates linked to the Athenian philosopher (Socrates_of_Constantinople exists and is used on five other cards)
- **`rm-602`** Battle of Adrianople · d3
  - `G.sense` "Socrates" → `Socrates` in the abstract: the church historian Socrates linked to the Athenian philosopher (Socrates_of_Constantinople exists and is used on five other cards)
- **`rm-603`** Theodosius I · d3
  - `D.not-in-prose` "Birth: 11 January 347 CE" — day 11 January not in the background
  - `G.sense` "Socrates" → `Socrates` in the abstract: the church historian Socrates linked to the Athenian philosopher (Socrates_of_Constantinople exists and is used on five other cards)
  - `G.sense (systemic)` "Spanish" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: sixty
  - `S.chip?` may be non-English with no chip: Chris Epplett, review of Theodosius der Große: Auf dem Weg zum christl
- **`rm-604`** foederati · d3
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Pierre Sánchez, review of Die Verträge der griechisch-römischen Welt v
  - `S.chip?` may be non-English with no chip: François Gauthier, review of Les auxiliaires de l’armée romaine: des a
  - `S.chip?` may be non-English with no chip: Chris Epplett, review of Theodosius der Große: Auf dem Weg zum christl
  - `S.chip?` may be non-English with no chip: Jeroen W. P. Wijnendaele, review of La fin de l’Empire romain d’Occide
- **`rm-605`** Edict of Thessalonica · d3
  - `G.sense` "Socrates" → `Socrates` in the abstract: the church historian Socrates linked to the Athenian philosopher (Socrates_of_Constantinople exists and is used on five other cards)
  - `S.chip?` may be non-English with no chip: Chris Epplett, review of Theodosius der Große: auf dem Weg zum christl
- **`rm-606`** Theodosian decrees · d4
  - `G.sense` "Socrates" → `Socrates` in the abstract: the church historian Socrates linked to the Athenian philosopher (Socrates_of_Constantinople exists and is used on five other cards)
  - `S.chip?` may be non-English with no chip: Chris Epplett, review of Theodosius der Große: auf dem Weg zum christl
- **`rm-608`** Ambrose · d3
  - `G.sense` "Socrates" → `Socrates` in the abstract: the church historian Socrates linked to the Athenian philosopher (Socrates_of_Constantinople exists and is used on five other cards)
  - `S.chip?` may be non-English with no chip: Robert Rollinger, review of Imperator christianissimus: Der christlich
- **`rm-609`** Massacre of Thessalonica · d3
  - `D.not-in-prose` "Date: 390 CE, or 391" — 391 not in the background
  - `S.chip?` may be non-English with no chip: Chris Epplett, review of Theodosius der Große: auf dem Weg zum christl
  - `S.chip?` may be non-English with no chip: Robert Rollinger, review of Imperator christianissimus: Der christlich
- **`rm-610`** Arcadius · d4
  - `B.sentence-length` mean 28.7 words a sentence (≤28.5)
  - `D.not-in-prose` "Made Augustus: 19 January 383 CE" — day 19 January not in the background
  - `G.sense` "Socrates" → `Socrates` in the abstract: the church historian Socrates linked to the Athenian philosopher (Socrates_of_Constantinople exists and is used on five other cards)
  - `S.chip?` may be non-English with no chip: Noel Lenski, review of Arcadius Apis Imperator: Synesios von Kyrene un
- **`rm-613`** Desert Fathers · d3
  - `G.sense` "Socrates" → `Socrates` in the abstract: the church historian Socrates linked to the Athenian philosopher (Socrates_of_Constantinople exists and is used on five other cards)
  - `G.sense` "cells" → `Cell_(biology)` in the abstract: a prison, slave or monk's "cell" (and a table cell) linked to the biological cell
- **`rm-616`** City of God · d3
  - `D.not-in-prose` "Completed: 426 CE" — 426 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Books: 22"
  - `N.number-word` number words from 11 up: twelve
- **`rm-618`** Council of Chalcedon · d3
  - `D.not-in-prose` "Bishops: 520 bishops, or 600 per Leo" — 600 not in the background
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-620`** Pope Leo I · d3
  - `D.not-in-prose` "Birth: c. 391 CE, in Tuscany" — 391 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 391 CE, in Tuscany"
- **`rm-622`** Stilicho · d3
  - `D.not-in-prose` "Birth: c. 359 CE" — 359 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 359 CE"
- **`rm-623`** Alaric I · d3
  - `D.not-in-prose` "Birth: c. 370 CE" — 370 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 370 CE"
  - `S.chip?` may be non-English with no chip: Jeroen W. P. Wijnendaele, review of La fin de l’Empire romain d’Occide
- **`rm-624`** Gothic sack of Rome · d2
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-625`** Crossing of the Rhine · d4
  - `G.sense (systemic)` "Britain" → `Great_Britain`, "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Jeroen W. P. Wijnendaele, review of La fin de l’Empire romain d’Occide
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (21): 601, 602, 603, 604, 605, 606, 607, 608, 609, 610, 611, 612, 613, 614, 616, 617, 618, 620, 622, 623, 625
  - no picture (20): 601, 602, 603, 604, 605, 606, 607, 608, 609, 610, 611, 612, 613, 614, 616, 617, 618, 620, 623, 625
  - no locator (7): 604, 605, 606, 611, 612, 616, 617
  - no `places` id (9): 604, 605, 606, 611, 612, 613, 616, 617, 623
  - no Wikipedia link (1): 624
  - no quotation (16): 601, 602, 603, 604, 605, 606, 610, 612, 614, 617, 618, 619, 620, 622, 623, 625

### Batch 26 — `rm-626`–`rm-650` (The end of the western empire / The Roman army)

- **`rm-626`** Visigothic Kingdom · d3
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Jeroen W. P. Wijnendaele, review of La fin de l’Empire romain d’Occide
- **`rm-627`** Vandal Kingdom · d3
  - `G.date` glossary Vandal_Kingdom dates it "435 – 534 CE"; the date line shares no figure
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-628`** Genseric · d3
  - `D.not-in-prose` "Birth: c. 389 CE" — 389 not in the background
  - `D.not-in-prose` "Death: 25 January 477 CE" — day 25 January not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 389 CE"
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Review of Vandalen, Barbaren und Arianer bei Victor von Vita , by Tank
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-629`** Flavius Aetius · d3
  - `D.not-in-prose` "Birth: c. 390 CE, at Durostorum" — 390 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 390 CE, at Durostorum"
  - `D.name-not-in-prose?` "Birth: c. 390 CE, at Durostorum" — Durostorum is not in the background (lead: a spelling or a variant may cover it)
  - `D.timeline` the timeline field starts in 433, a year neither the data section nor the background states
  - `G.sense (systemic)` "German" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-630`** Attila · d1
  - `D.not-in-prose` "Birth: by c. 400 CE" — 400 not in the background
  - `D.not-in-prose` "Joint rule: c. 434 – 445 CE" — 445 not in the background
- **`rm-631`** Battle of the Catalaunian Plains · d3
  - `D.not-in-prose` "Date: 20 June 451 CE" — day 20 June not in the background
  - `L.missing` a battle card with no locator
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-633`** Ricimer · d4
  - `D.not-in-prose` "Birth: c. 418 CE" — 418 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 418 CE"
  - `G.sense (systemic)` "German" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Jeroen W. P. Wijnendaele, review of La fin de l’Empire romain d’Occide
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-634`** Romulus Augustulus · d3
  - `D.not-in-prose` "Birth: c. 460 – 465 CE" — 460, 465 not in the background
  - `D.not-in-prose` "Reigned: 31 October 475 – 4 September 476 CE" — day 4 September not in the background
  - `D.not-in-prose` "Death: c. 511 – 530 CE" — 511, 530 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 460 – 465 CE"; "Death: c. 511 – 530 CE"
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-635`** Odoacer · d3
  - `D.not-in-prose` "Birth: c. 433 CE" — 433 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 433 CE"
  - `G.sense` "prefectures" → `Prefecture` in the abstract: "prefectures" (the offices) linked to an administrative division
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-636`** Ostrogothic Kingdom · d3
  - `D.not-in-prose` "Last king fell: 552 CE" — 552 not in the background
  - `G.sense` "concord" → `Concord` in the abstract: the temple of Concord (and "in concord") linked to Concord, New Hampshire
  - `L.missing` a state card with no locator
  - `S.chip?` may be non-English with no chip: Geoffrey Nathan, review of Un Occidente rivolto a Est: Dalla fine dell
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-637`** Eastern Roman Empire · d2
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `S.chip?` may be non-English with no chip: Hugh Elton, review of Barbarische Bürger: Die Isaurier und das Römisch
- **`rm-639`** Historiography of the fall of the Western Roman Empire · d4
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Danielle Slootjes, review of Imperium Romanum: Geschichte der römische
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-641`** Roman army · d1
  - `S.chip?` may be non-English with no chip: Patricia Baker, review of Militärgeschichte der Antike , by Leonhard B
  - `S.chip?` may be non-English with no chip: David Rafferty, review of L’armée imaginaire: les soldats prolétaires 
- **`rm-642`** Roman legion · d1
  - `S.chip?` may be non-English with no chip: Patricia Baker, review of Militärgeschichte der Antike , by Leonhard B
- **`rm-643`** cohort · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Per legion: ten"
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Patricia Baker, review of Militärgeschichte der Antike , by Leonhard B
- **`rm-644`** centurion · d2
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Per legion: 60"
  - `S.chip?` may be non-English with no chip: Mark Hebblewhite, review of L’aigle et le cep: les centurions légionna
  - `S.chip?` may be non-English with no chip: David B. Cuff, review of Die Schlacht im Teutoburger Wald: Arminius, V
- **`rm-645`** cohortal legion · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "First cohorts: 206 BCE, at Ilipa"
  - `N.number-word` number words from 11 up: thirty
  - `S.chip?` may be non-English with no chip: Patricia Baker, review of Militärgeschichte der Antike , by Leonhard B
- **`rm-646`** legionary · d2
  - `D.ancient-only` a BCE year cited only to an ancient author: "Terms fixed: 13 BCE, 16 years' service"
  - `S.chip?` may be non-English with no chip: David Rafferty, review of L’armée imaginaire: les soldats prolétaires 
- **`rm-647`** dilectus · d4
  - `S.chip?` may be non-English with no chip: David Rafferty, review of L’armée imaginaire: les soldats prolétaires 
- **`rm-648`** sacramentum · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "Oath reformed: 216 BCE"
  - `S.chip?` may be non-English with no chip: Everett Wheeler, review of Princeps und miles: Studien zum Bindungs- u
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-649`** legionary pay · d3
  - `N.number-word` number words from 11 up: twelve
  - `S.chip?` may be non-English with no chip: Mark Hebblewhite, review of L’aigle et le cep: les centurions légionna
- **`rm-650`** military diploma · d4
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (18): 626, 627, 628, 629, 631, 632, 633, 634, 635, 636, 638, 639, 643, 645, 647, 648, 649, 650
  - no picture (18): 626, 627, 628, 629, 631, 632, 633, 634, 635, 636, 638, 639, 643, 645, 647, 648, 649, 650
  - no locator (12): 631, 634, 636, 638, 639, 643, 644, 645, 646, 647, 648, 649
  - no `places` id (15): 629, 631, 634, 635, 636, 638, 639, 642, 643, 644, 645, 646, 647, 648, 649
  - no Wikipedia link (3): 645, 647, 649
  - no quotation (4): 633, 637, 640, 650
  - no chronology-pins row (6): 639, 640, 641, 642, 644, 647

### Batch 27 — `rm-651`–`rm-675` (The Roman army)

- **`rm-651`** auxilia · d3
  - `S.chip?` may be non-English with no chip: François Gauthier, review of Les auxiliaires de l’armée romaine: des a
- **`rm-652`** ala · d4
  - `G.sense (systemic)` "Spanish" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: François Gauthier, review of Les auxiliaires de l’armée romaine: des a
- **`rm-653`** urban cohorts · d4
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-654`** vigiles · d3
  - `G.sense` "fire brigade" → `Hikeshi` in the abstract: Rome's "fire brigade" (the vigiles) linked to Edo Japan's firefighters
  - `N.number-word` number words from 11 up: fourteen
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-657`** gladius · d2
  - `S.chip?` may be non-English with no chip: Hugh Elton, review of Abriß des Militärwesens , by Flavius Vegetius Re
- **`rm-658`** pilum · d3
  - `G.sense (systemic)` "Spain" → `Spain`, "Germany" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Hugh Elton, review of Abriß des Militärwesens , by Flavius Vegetius Re
- **`rm-660`** lorica segmentata · d3
  - `S.chip?` may be non-English with no chip: David B. Cuff, review of Die Schlacht im Teutoburger Wald: Arminius, V
- **`rm-661`** galea · d4
  - `S.chip?` may be non-English with no chip: Pieter W. van der Horst, review of Konstantin der Grosse zwischen Sol 
- **`rm-662`** caligae · d3
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-663`** signum · d4
  - `S.chip?` may be non-English with no chip: Everett Wheeler, review of Princeps und miles: Studien zum Bindungs- u
  - `S.chip?` may be non-English with no chip: J. Rich, review of Exemplaria Principis: Untersuchungen zu Entstehung 
- **`rm-664`** aquila · d3
  - `D.ancient-only` a BCE year cited only to an ancient author: "Others dropped: 104 BCE, by Marius"
- **`rm-665`** vexillum · d4
  - `N.number-word` number words from 11 up: sixteen
- **`rm-666`** marching camp · d3
  - `B.length` 269 words (270–330)
  - `D.ancient-only` a BCE year cited only to an ancient author: "Model taken: 275 BCE, from Pyrrhus"
- **`rm-667`** legionary fortress · d4
  - `G.sense (systemic)` "Britain" → `Great_Britain`, "Germany" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Tyler V. Franconi, review of Römische Legionslager in den Rhein- und D
- **`rm-669`** ballista · d3
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-670`** siege tower · d2
  - `D.not-in-prose` "Largest: 20 storeys, by Vitruvius" — 20 not in the background
- **`rm-671`** circumvallation · d3
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: thirteen
- **`rm-672`** testudo · d3
  - `N.number-word` number words from 11 up: sixty
- **`rm-673`** triplex acies · d4
  - `G.sense (systemic)` "Germans" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-674`** Roman military engineering · d3
  - `S.chip?` may be non-English with no chip: John F. Drinkwater, review of Römisch-germanische Begegnung in der spä
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-675`** Caesar's Rhine bridges · d3
  - `G.sense (systemic)` "Germans" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `L.missing` a building card with no locator
  - `N.number-word` number words from 11 up: twelve
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (21): 651, 652, 653, 654, 656, 658, 659, 660, 661, 662, 663, 664, 665, 666, 667, 669, 671, 672, 673, 674, 675
  - no picture (19): 651, 652, 653, 654, 656, 658, 659, 661, 662, 663, 664, 665, 666, 667, 671, 672, 673, 674, 675
  - no locator (19): 651, 652, 653, 654, 658, 659, 660, 661, 662, 663, 664, 665, 666, 669, 671, 672, 673, 674, 675
  - no `places` id (21): 651, 652, 653, 654, 658, 659, 660, 661, 662, 663, 664, 665, 666, 668, 669, 670, 671, 672, 673, 674, 675
  - no Wikipedia link (5): 652, 663, 667, 672, 673
  - no quotation (1): 669
  - no chronology-pins row (12): 653, 659, 661, 662, 663, 665, 667, 668, 669, 670, 672, 674

### Batch 28 — `rm-676`–`rm-700` (The Roman army / Government, law and citizenship)

- **`rm-676`** disciplina militaris · d4
  - `G.sense (systemic)` "Syria" → `Syria`, "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-678`** dona militaria · d4
  - `S.chip?` may be non-English with no chip: Lee Ann Riccardi, review of Der Kranz des Kaisers: Genese und Bedeutun
  - `S.chip?` may be non-English with no chip: Everett Wheeler, review of Princeps und miles: Studien zum Bindungs- u
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-679`** corona civica · d3
  - `N.number-word` number words from 11 up: fifteen
  - `S.chip?` may be non-English with no chip: Lee Ann Riccardi, review of Der Kranz des Kaisers: Genese und Bedeutun
  - `S.chip?` may be non-English with no chip: Fábio Duarte Joly, review of La cour sous l’empereur Claude: les enjeu
- **`rm-680`** ovation · d3
  - `G.sense` "runaway slaves" → `Fugitive_slaves_in_the_United_States` in the abstract: Roman "runaway slaves" linked to the American article
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-681`** primus pilus · d4
  - `D.word-in-prose` "Pay" gives 30; the background writes it as "thirty"
  - `N.number-word` number words from 11 up: thirty, fifteen
  - `S.chip?` may be non-English with no chip: Mark Hebblewhite, review of L'aigle et le cep: les centurions légionna
- **`rm-682`** Augusta Emerita · d4
  - `G.sense` "Lusitania" → `RMS_Lusitania` in the abstract: the Roman province of Lusitania linked to the liner sunk in 1915
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-683`** canabae · d5
  - `G.sense` "Egypt" → `Egypt` in the abstract: Roman Egypt linked to the modern state (Roman_Egypt exists)
  - `L.missing` a place card with no locator
  - `S.chip?` may be non-English with no chip: Chris Epplett, review of An der Nordgrenze des Römischen Reiches: ausg
  - `S.chip?` may be non-English with no chip: Tyler V. Franconi, review of Römische Legionslager in den Rhein- und D
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-684`** adlocutio · d4
  - `S.chip?` may be non-English with no chip: Everett Wheeler, review of Princeps und miles: Studien zum Bindungs- u
- **`rm-685`** donative · d4
  - `S.chip?` may be non-English with no chip: Everett Wheeler, review of Princeps und miles: Studien zum Bindungs- u
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-686`** annona militaris · d4
  - `G.sense` "Palestinian" → `State_of_Palestine` in the abstract: Seleucid or Roman "Palestine" linked to the modern State of Palestine
  - `S.chip?` may be non-English with no chip: Mark Hebblewhite, review of L’aigle et le cep: les centurions légionna
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-687`** valetudinarium · d4
  - `G.sense (systemic)` "Germany" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `L.missing` a building card with no locator
- **`rm-688`** horreum · d4
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `L.missing` a building card with no locator
- **`rm-689`** Vindolanda tablets · d3
  - `G.sense (systemic)` "Germans" → `Germany`, "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-690`** limitanei · d4
  - `D.not-in-prose` "Formalised: 337 – 378 CE, by one study" — 378 not in the background
  - `S.dead-link` source 5 answers 404: https://preo.ube.fr/hima/index.php?id=1811&lang=en
- **`rm-691`** laeti · d5
  - `N.number-word` number words from 11 up: twelve
- **`rm-692`** clibanarii · d5
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-694`** Vegetius · d4
  - `G.sense (systemic)` "Germans" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Hugh Elton, review of Vegetius: Abriss des Militärwesens , by Friedhel
- **`rm-695`** virtus · d4
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-696`** Roman constitution · d3
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-697`** Roman Senate · d2
  - `D.not-in-prose` "Augustan roll: cut to 600 members" — 600 not in the background
- **`rm-698`** senatus consultum · d4
  - `S.chip?` may be non-English with no chip: Armin Eich, review of Darstellung und Gebrauch der “senatus consulta” 
- **`rm-699`** senatorial order · d4
  - `S.chip?` may be non-English with no chip: Andrea Scheithauer, review of Herrschaft und Widerstand im augusteisch
  - `S.chip?` may be non-English with no chip: Stefan Rebenich, review of Monumenta virtutum titulique: Senatorische 
- **`rm-700`** comitia · d3
  - `S.chip?` may be non-English with no chip: Seth Bernard, review of Comitium Niger Lapis: Il comizio dei re e dell
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (24): 676, 677, 678, 679, 680, 681, 682, 683, 684, 685, 686, 687, 688, 689, 690, 691, 692, 693, 694, 695, 696, 698, 699, 700
  - no picture (24): 676, 677, 678, 679, 680, 681, 682, 683, 684, 685, 686, 687, 688, 689, 690, 691, 692, 693, 694, 695, 696, 698, 699, 700
  - no locator (21): 676, 677, 678, 679, 680, 681, 683, 684, 685, 686, 687, 688, 690, 691, 692, 693, 694, 695, 696, 698, 699
  - no `places` id (22): 676, 677, 678, 679, 680, 681, 683, 684, 685, 686, 687, 688, 689, 690, 691, 692, 693, 694, 695, 696, 698, 699
  - no Wikipedia link (5): 676, 678, 686, 687, 699
  - no quotation (11): 681, 683, 686, 687, 688, 689, 690, 691, 692, 693, 694
  - no chronology-pins row (16): 676, 678, 679, 680, 681, 683, 684, 685, 686, 687, 688, 695, 696, 697, 699, 700

### Batch 29 — `rm-701`–`rm-725` (Government, law and citizenship)

- **`rm-701`** comitia tributa · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-703`** Commentariolum Petitionis · d4
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-706`** suffect consul · d4
  - `S.unreferenced` source 2 is pointed at by no marker
- **`rm-707`** praetor · d3
  - `N.number-word` number words from 11 up: fourteen, sixteen, eighteen
- **`rm-708`** aedile · d3
  - `G.sense` "courtesan" → `Oiran` in the abstract: a Roman "courtesan" linked to the Japanese oiran
  - `S.chip?` may be non-English with no chip: Kaj Sandberg, review of “Suntoque aediles curatores urbis …”: Die Entw
- **`rm-709`** quaestor · d3
  - `D.word-in-prose` "Under Sulla" gives 20; the background writes it as "twenty"
  - `N.number-word` number words from 11 up: twenty, forty, twenty
- **`rm-711`** promagistrate · d3
  - `G.sense (systemic)` "Spanish" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-712`** auctoritas · d3
  - `S.chip?` may be non-English with no chip: Clément Bur, review of Der Senat im frühen Rom: Die Entwicklung des Ra
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-713`** dignitas · d3
  - `G.sense (systemic)` "Germany" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Carlos Sánchez-Moreno Ellart, review of Ordo und dignitas: Beiträge zu
  - `S.chip?` may be non-English with no chip: Angela Kühr, review of Salutationes: die Morgenbegrüßungen in Rom in d
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-714`** clientela · d3
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Angela Kühr, review of Salutationes: die Morgenbegrüßungen in Rom in d
  - `S.chip?` may be non-English with no chip: John Godwin, review of tali dignus amico: Die Darstellung des patronus
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-715`** novus homo · d3
  - `S.chip?` may be non-English with no chip: Chris Epplett, review of Senatus Populusque Romanus: Die politische Ku
  - `S.chip?` may be non-English with no chip: Karl-J. Hölkeskamp, review of Die politische Führungsschicht der römis
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-716`** Roman citizenship · d1
  - `S.chip?` may be non-English with no chip: Saskia T. Roselaar, review of Bürgerrechtsentzug oder Fremdenausweisun
- **`rm-718`** lex Plautia Papiria · d5
  - `S.chip?` may be non-English with no chip: Barbara Saylor Rodgers, review of Cicero und das römische Bürgerrecht:
- **`rm-719`** peregrinus · d4
  - `G.sense` "Lusitania" → `RMS_Lusitania` in the abstract: the Roman province of Lusitania linked to the liner sunk in 1915
  - `S.chip?` may be non-English with no chip: Saskia T. Roselaar, review of Bürgerrechtsentzug oder Fremdenausweisun
- **`rm-721`** ius civile · d4
  - `D.word-in-prose` "Set out by" gives 18; the background writes it as "eighteen"
  - `G.sense` "plebiscites" → `Referendum` in the abstract: a Roman plebiscite (a vote of the plebeian council) linked to the modern referendum
  - `N.number-word` number words from 11 up: eighteen
- **`rm-722`** ius gentium · d4
  - `S.chip?` may be non-English with no chip: Bruce Frier, review of Corpus der Römischen Rechtsquellen zur Antiken 
- **`rm-723`** edictum perpetuum · d4
  - `G.sense` "touch" → `Somatosensory_system` in the abstract: the verb "touch" linked to the sense of touch
- **`rm-724`** formulary procedure · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-725`** ius respondendi · d5
  - `S.chip?` may be non-English with no chip: Jakob Forunat Stagl, review of Les juristes écrivains de la Rome antiq
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (23): 701, 702, 703, 704, 705, 706, 707, 708, 709, 710, 711, 712, 713, 714, 715, 717, 718, 719, 721, 722, 723, 724, 725
  - no picture (23): 701, 702, 703, 704, 705, 706, 707, 708, 709, 710, 711, 712, 713, 714, 715, 717, 718, 719, 721, 722, 723, 724, 725
  - no locator (24): 701, 702, 703, 704, 705, 706, 707, 708, 709, 710, 711, 712, 713, 714, 715, 717, 718, 719, 720, 721, 722, 723, 724, 725
  - no `places` id (25): 701, 702, 703, 704, 705, 706, 707, 708, 709, 710, 711, 712, 713, 714, 715, 716, 717, 718, 719, 720, 721, 722, 723, 724, 725
  - no Wikipedia link (3): 706, 724, 725
  - no quotation (6): 703, 714, 718, 721, 724, 725
  - no chronology-pins row (12): 705, 712, 713, 714, 715, 716, 719, 720, 721, 722, 723, 725

### Batch 30 — `rm-726`–`rm-750` (Government, law and citizenship)

- **`rm-726`** Institutes of Gaius · d4
  - `S.chip?` may be non-English with no chip: Jakob Forunat Stagl, review of Les juristes écrivains de la Rome antiq
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-727`** Ulpian · d3
  - `D.not-in-prose` "Birth: c. 170 CE" — 170 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 170 CE Tyre in Phoenicia"
- **`rm-728`** Papinian · d4
  - `D.not-in-prose` "Birth: 142 CE" — 142 not in the background
  - `D.not-in-prose` "Guard prefect: 205 CE, under Septimius Severus" — 205 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: 142 CE Emesa, Syria"; "Guard prefect: 205 CE, under Septimius Severus"
- **`rm-729`** Digest · d3
  - `D.name-not-in-prose?` "Manuscript taken: 1406, to Florence" — Florence is not in the background (lead: a spelling or a variant may cover it)
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Jakob Forunat Stagl, review of Les juristes écrivains de la Rome antiq
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-731`** mancipatio · d4
  - `G.sense` "res" → `Ra` in the abstract: Latin "res" (res mancipi, res privata) linked to the Egyptian sun god
  - `S.chip?` may be non-English with no chip: Jakob Fortunat Stagl, review of Gradenwitz, Riccobono und die Entwickl
  - `S.chip?` may be non-English with no chip: Andrew M. Riggsby, review of La voix de la vérité: témoin et témoignag
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-732`** stipulatio · d4
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-733`** testamentum · d4
  - `G.sense` "Egypt" → `Egypt` in the abstract: Roman Egypt linked to the modern state (Roman_Egypt exists)
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Nicola Reggiani, review of I testamenti dei cittadini romani d’Egitto 
- **`rm-734`** lex Cornelia de sicariis et veneficis · d5
  - `G.sense` "assassins" → `Order_of_Assassins` in the abstract: Caesar's "assassins" and the Cornelian law on assassins linked to the Nizari Ismaili order
- **`rm-735`** quaestio perpetua · d4
  - `G.sense` "assassins" → `Order_of_Assassins` in the abstract: Caesar's "assassins" and the Cornelian law on assassins linked to the Nizari Ismaili order
  - `G.sense` "two orders" → `Yangban` in the abstract: the "two orders" (senators and knights) linked to Korea's yangban
  - `S.chip?` may be non-English with no chip: Carolina Ferraro, review of La lex Iulia de pecuniis repetundis nell’i
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-736`** poena cullei · d4
  - `G.sense` "touch" → `Somatosensory_system` in the abstract: the verb "touch" linked to the sense of touch
- **`rm-738`** rescript · d4
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-739`** appellatio · d4
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-741`** legatus · d4
  - `S.chip?` may be non-English with no chip: Daniëlle Slootjes, review of Le métier de gouverneur dans l’Empire rom
- **`rm-742`** portorium · d4
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-743`** tributum · d4
  - `G.sense (systemic)` "Syrians" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-744`** Census of Quirinius · d3
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-746`** patrimonium · d5
  - `G.sense` "res" → `Ra` in the abstract: Latin "res" (res mancipi, res privata) linked to the Egyptian sun god
- **`rm-747`** sestertius · d3
  - `B.length` 269 words (270–330)
  - `G.sense` "Roma" → `Romani_people` in the abstract: the goddess "Roma" (and the Roma-Colli Albani culture) linked to the Romani people
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-748`** denarius · d3
  - `D.word-in-prose` "Value" gives 16; the background writes it as "sixteen"
  - `G.sense` "Roma" → `Romani_people` in the abstract: the goddess "Roma" (and the Roma-Colli Albani culture) linked to the Romani people
  - `G.sense (systemic)` "Germans" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: sixteen
- **`rm-749`** vectigal · d5
  - `S.chip?` may be non-English with no chip: John F. Drinkwater, review of Neros Wirklichkeiten: zur Rezeption eine
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-750`** lex Julia de repetundis · d5
  - `S.chip?` may be non-English with no chip: Carolina Ferraro, review of La lex Iulia de pecuniis repetundis nell’i
  - `S.unreferenced` source 8 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (24): 726, 727, 728, 729, 730, 731, 732, 733, 734, 735, 736, 738, 739, 740, 741, 742, 743, 744, 745, 746, 747, 748, 749, 750
  - no picture (24): 726, 727, 728, 729, 730, 731, 732, 733, 734, 735, 736, 738, 739, 740, 741, 742, 743, 744, 745, 746, 747, 748, 749, 750
  - no locator (18): 730, 731, 732, 733, 734, 735, 736, 738, 739, 740, 741, 743, 744, 746, 747, 748, 749, 750
  - no `places` id (18): 730, 731, 732, 733, 734, 735, 736, 738, 739, 740, 741, 743, 744, 746, 747, 748, 749, 750
  - no Wikipedia link (5): 733, 739, 742, 746, 749
  - no quotation (10): 726, 729, 730, 731, 732, 733, 734, 735, 738, 750
  - no chronology-pins row (10): 732, 733, 737, 738, 741, 742, 743, 745, 746, 749

### Batch 31 — `rm-751`–`rm-775` (Provinces and frontiers)

- **`rm-751`** senatorial province · d3
  - `S.chip?` may be non-English with no chip: Sebastian Schmidt-Hofner, review of Hiérarchie des pouvoirs, délégatio
- **`rm-752`** limes · d3
  - `G.sense` "touch" → `Somatosensory_system` in the abstract: the verb "touch" linked to the sense of touch
- **`rm-753`** Lower Germanic Limes · d4
  - `G.sense (systemic)` "British" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-754`** Danubian Limes · d4
  - `G.sense (systemic)` "German" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Everett L. Wheeler, review of Die Verwaltung der kaiserzeitlichen römi
- **`rm-755`** Germania Superior · d4
  - `G.sense` "Limes" → `Lime_(material)` in the abstract: the Upper German–Raetian "Limes" linked to lime mortar
  - `G.sense (systemic)` "German" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Tyler V. Franconi, review of Römische Legionslager in den Rhein- und D
- **`rm-756`** Agri Decumates · d4
  - `G.sense (systemic)` "Germans" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `L.missing` a place card with no locator
- **`rm-757`** Roman Britain · d2
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-758`** Londinium · d2
  - `F.ns-year-not-pinned` years not in chronology-pins: 40
- **`rm-759`** Gallia Narbonensis · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "To the people: 22 BCE"
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Birgitta Hoffmann, review of Südgallien im 1. Jahrhundert vor Chr.: Ph
- **`rm-760`** Lugdunum · d3
  - `G.sense` "Roma" → `Romani_people` in the abstract: the goddess "Roma" (and the Roma-Colli Albani culture) linked to the Romani people
  - `N.number-word` number words from 11 up: sixty, ninety
  - `S.chip?` may be non-English with no chip: Jonas Scherr, review of Die Gallier-Rede des Claudius aus dem Jahr 48 
- **`rm-761`** Hispania · d3
  - `G.sense` "Lusitania" → `RMS_Lusitania` in the abstract: the Roman province of Lusitania linked to the liner sunk in 1915
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `L.missing` a place card with no locator
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-762`** Africa Proconsularis · d4
  - `G.sense` "dominions" → `Dominion` in the abstract: "dominion" (rule) linked to a self-governing Dominion of the British Empire
  - `G.sense` "Juba" → `Juba` in the abstract: King Juba of Numidia linked to Juba, the capital of South Sudan
  - `G.sense` "Augusta" → `Augusta` in the abstract: the title "Augusta", the Third Augusta legion and the Historia Augusta linked to Augusta, Maine
  - `L.missing` a place card with no locator
  - `S.chip?` may be non-English with no chip: Matthew M. McCarty, review of Die R&ouml;mer in Tunesien und Libyen: N
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-764`** Leptis Magna · d3
  - `D.century-only` "First attested: early 5th century BCE" names a century, which yields no sort year
  - `G.sense` "Juba" → `Juba` in the abstract: King Juba of Numidia linked to Juba, the capital of South Sudan
  - `S.chip?` may be non-English with no chip: Matthew M. McCarty, review of Die Römer in Tunesien und Libyen: Nordaf
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-765`** Roman Egypt · d2
  - `S.chip?` may be non-English with no chip: Peter C. Nadig, review of Statthalterliche Verwaltung in der römischen
- **`rm-766`** Alexandria · d1
  - `S.chip?` may be non-English with no chip: Mischa Meier, review of Gewalt und religiöser Konflikt , by Johannes H
- **`rm-767`** cura annonae · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "Pompey's command: 57 BCE, for 5 years"; "Augustus acted: 22 BCE, in great scarcity"
  - `N.number-word` number words from 11 up: fifteen
- **`rm-768`** Roman Syria · d3
  - `G.sense` "Palestine" → `State_of_Palestine` in the abstract: Seleucid or Roman "Palestine" linked to the modern State of Palestine
  - `G.sense (systemic)` "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `L.missing` a place card with no locator
  - `S.dead-link` source 8 answers 404: https://doi.org/10.61826/ig.vi17.437
- **`rm-769`** Palmyra · d2
  - `D.not-in-prose` "First attested: early 2nd millennium BCE" — 2 not in the background
  - `D.century-only` "First attested: early 2nd millennium BCE" names a century, which yields no sort year
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "First attested: early 2nd millennium BCE"
  - `G.sense (systemic)` "Syrian" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-771`** Herod the Great · d2
  - `D.not-in-prose` "Birth: c. 72 BCE" — 72 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 72 BCE"
  - `D.name-not-in-prose?` "Named king: 40 BCE, by the Senate" — Senate is not in the background (lead: a spelling or a variant may cover it)
- **`rm-772`** Roman–Parthian Wars · d3
  - `D.not-in-prose` "Start: 54 BCE" — 54 not in the background
  - `D.not-in-prose` "End: 217 CE, after Nisibis" — 217 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Start: 54 BCE"; "End: 217 CE, after Nisibis"
- **`rm-773`** Parthian Empire · d3
  - `G.sense` "Iranian" → `Iran` in the abstract: ancient "Iranians" linked to the modern state (low priority)
- **`rm-774`** Bithynia and Pontus · d4
  - `N.number-word` number words from 11 up: eleven, thirty
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (17): 751, 752, 753, 754, 755, 756, 759, 760, 761, 762, 764, 767, 768, 772, 773, 774, 775
  - no picture (17): 751, 752, 753, 754, 755, 756, 759, 760, 761, 762, 764, 767, 768, 772, 773, 774, 775
  - no locator (8): 751, 752, 756, 761, 762, 767, 768, 772
  - no `places` id (12): 751, 752, 753, 754, 756, 757, 761, 762, 767, 768, 772, 774
  - no Wikipedia link (1): 751
  - no quotation (3): 752, 756, 764
  - no chronology-pins row (2): 752, 754

### Batch 32 — `rm-776`–`rm-800` (Provinces and frontiers / Family, household and slavery)

- **`rm-776`** Pannonia · d3
  - `S.unreferenced` source 3 is pointed at by no marker
- **`rm-777`** Roman Dacia · d3
  - `S.chip?` may be non-English with no chip: Valentin-Victor Bottez, review of Dacia felix: Das antike Rumänien im 
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-778`** lex Hieronica · d4
  - `S.unreferenced` source 3 is pointed at by no marker
- **`rm-779`** concilium provinciae · d4
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Ching-Yuan Wu, review of Koina und Concilia: Genese, Organisation und 
  - `S.chip?` may be non-English with no chip: Florian Matei-Popescu, review of Kaiserkult in den Provinzen des Römis
- **`rm-780`** ius Italicum · d4
  - `G.sense` "Lusitania" → `RMS_Lusitania` in the abstract: the Roman province of Lusitania linked to the liner sunk in 1915
  - `G.sense` "Palestine" → `State_of_Palestine` in the abstract: Seleucid or Roman "Palestine" linked to the modern State of Palestine
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-781`** Calleva Atrebatum · d4
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-782`** Romanisation · d3
  - `D.not-in-prose` "In English: 1905, Francis Haverfield's paper" — 1905 not in the background
  - `F.ns-and-undatable` marked `undatable` but the data section yields a sort year (1885, 1905)
  - `G.sense (systemic)` "Greek" → `Greece`, "Britain" → `Great_Britain`, "Spain" → `Spain`, "Syria" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-783`** Tacfarinas · d4
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-784`** Muziris · d4
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-785`** Seres · d4
  - `G.sense` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, in the Hou Hanshu) linked to Japan's han domains
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-788`** pater familias · d3
  - `G.sense` "sui" → `Sui_dynasty` in the abstract: "sui" in sui iuris linked to the Chinese dynasty
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-789`** patria potestas · d3
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-790`** matrimonium · d3
  - `N.number-word` number words from 11 up: twelve
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-791`** conventio in manum · d4
  - `G.sense` "manus" → `Manus_(anatomy)` in the abstract: "manus", a husband's legal power in marriage, linked to the hand
- **`rm-792`** res uxoria · d5
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Gift called: the dos"
  - `S.chip?` may be non-English with no chip: Ulrike Roth, review of Servus dotalis: Der Sklave in der Ordnung des k
  - `S.chip?` may be non-English with no chip: M. Th. Tantalos, “On the Alienation of the Dowry: Remarks concerning t
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-793`** divortium · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "First divorce: 235 or 231 BCE, by tradition" (a traditional date: the ancient author gives the reckoning, a modern source the BCE conversion)
- **`rm-794`** matrona · d4
  - `S.chip?` may be non-English with no chip: Celia E. Schultz, review of Matronae tra novitas e mos maiorum: spazi 
- **`rm-795`** tutela mulierum · d5
  - `G.sense` "res" → `Ra` in the abstract: Latin "res" (res mancipi, res privata) linked to the Egyptian sun god
- **`rm-796`** bulla · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Worn: hung from the neck"
  - `N.number-word` number words from 11 up: fourteen
- **`rm-798`** adrogatio · d5
  - `S.chip?` may be non-English with no chip: Andrea Scheithauer, review of Herrschaft und Widerstand im augusteisch
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-799`** ludi magister · d4
  - `N.number-word` number words from 11 up: twelve
  - `S.chip?` may be non-English with no chip: Mark Joyal, review of L'éducation dans le monde romain: du début de la
- **`rm-800`** grammaticus · d4
  - `N.number-word` number words from 11 up: twelve
  - `S.chip?` may be non-English with no chip: Mark Joyal, review of L'éducation dans le monde romain: du début de la
  - `S.unreferenced` source 7 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (25): 776, 777, 778, 779, 780, 781, 782, 783, 784, 785, 786, 787, 788, 789, 790, 791, 792, 793, 794, 795, 796, 797, 798, 799, 800
  - no picture (25): 776, 777, 778, 779, 780, 781, 782, 783, 784, 785, 786, 787, 788, 789, 790, 791, 792, 793, 794, 795, 796, 797, 798, 799, 800
  - no locator (19): 779, 780, 782, 785, 786, 787, 788, 789, 790, 791, 792, 793, 794, 795, 796, 797, 798, 799, 800
  - no `places` id (21): 776, 779, 780, 782, 783, 785, 786, 787, 788, 789, 790, 791, 792, 793, 794, 795, 796, 797, 798, 799, 800
  - no Wikipedia link (9): 785, 787, 791, 792, 793, 794, 795, 797, 798
  - no quotation (10): 777, 778, 780, 781, 787, 788, 789, 790, 798, 800
  - no chronology-pins row (16): 779, 780, 784, 785, 786, 787, 788, 789, 790, 791, 792, 794, 796, 797, 798, 799

### Batch 33 — `rm-801`–`rm-825` (Family, household and slavery)

- **`rm-801`** declamation · d4
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: John Henderson, review of Retorica e storia: una lettura delle Suasori
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-802`** servus · d4
  - `N.number-word` number words from 11 up: sixteen
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-803`** sub corona · d5
  - `S.chip?` may be non-English with no chip: Noel Lenski, review of Sklaverei in der Antike: Alltag und Schicksal d
- **`rm-804`** catasta · d5
  - `S.chip?` may be non-English with no chip: Noel Lenski, review of Sklaverei in der Antike: Alltag und Schicksal d
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-806`** ergastulum · d4
  - `G.sense` "cells" → `Cell_(biology)` in the abstract: a prison, slave or monk's "cell" (and a table cell) linked to the biological cell
  - `L.missing` a building card with no locator
  - `S.chip?` may be non-English with no chip: Elizabeth Meyer, review of Sklaven und Freigelassene in der lateinisch
- **`rm-807`** manumission · d3
  - `D.not-in-prose` "First by rod: 509 BCE, by tradition" — 509 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "First by rod: 509 BCE, by tradition"; "Forms: the rod, the census, the will"
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-808`** libertus · d4
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-809`** senatus consultum Silanianum · d5
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-810`** ordo decurionum · d4
  - `G.sense` "townspeople" → `Chōnin` in the abstract: "townspeople/townsmen" linked to the merchant class of Edo Japan
  - `S.chip?` may be non-English with no chip: Jason Moralee, review of Die Stadt in der Spätantike: Niedergang oder 
- **`rm-811`** prefect of Egypt · d4
  - `S.chip?` may be non-English with no chip: Peter C. Nadig, review of Statthalterliche Verwaltung in der römischen
  - `S.chip?` may be non-English with no chip: Florian Matei-Popescu, review of Praefectus, procurator, praeses: gene
  - `S.chip?` may be non-English with no chip: Giovanni Geraci, review of Die dreisprachige Stele des C. Cornelius Ga
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-813`** collegium · d4
  - `S.chip?` may be non-English with no chip: Benedikt Eckhardt, review of Römische Kollegien und deutsche Geschicht
- **`rm-814`** salutatio · d4
  - `Q.scholar?` check-cards.js reads "Quintus Cicero" as a modern scholar in the question — checker false positive (an ancient person or a street)
  - `S.chip?` may be non-English with no chip: Angela Kühr, review of Salutationes: die Morgenbegrüßungen in Rom in d
  - `S.chip?` may be non-English with no chip: John Godwin, review of Tali dignus amico: Die Darstellung des patronus
- **`rm-815`** frumentatio · d4
  - `D.not-in-prose` "Roll cut: 46 BCE, 320,000 to 150,000" — 150000 not in the background
  - `D.ancient-only` a BCE year cited only to an ancient author: "Roll cut: 46 BCE, 320,000 to 150,000"
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-816`** puticuli · d5
  - `G.sense` "cells" → `Cell_(biology)` in the abstract: a prison, slave or monk's "cell" (and a table cell) linked to the biological cell
- **`rm-817`** tunica · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Material: mainly wool"
- **`rm-818`** toga · d2
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Material: wool, held by no pin"
- **`rm-819`** garum · d3
  - `G.sense (systemic)` "Greeks" → `Greece`, "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-820`** convivium · d4
  - `D.word-in-prose` "Usual maximum" gives 12; the background writes it as "twelve"
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: twelve
  - `S.chip?` may be non-English with no chip: Anastasios Nikolopoulos, review of Convivium: Form und Bedeutung arist
- **`rm-822`** Galen · d3
  - `D.not-in-prose` "Gladiator doctor: 157 CE" — 157 not in the background
  - `D.not-in-prose` "To Rome: 162 CE" — 162 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Gladiator doctor: 157 CE"; "To Rome: 162 CE"
  - `N.number-word` number words from 11 up: fourteen, sixteen
- **`rm-823`** Ulpian's life table · d5
  - `N.number-word` number words from 11 up: twenty, sixty, thirty, sixty
- **`rm-824`** imagines maiorum · d4
  - `N.number-word` number words from 11 up: twenty
  - `S.chip?` may be non-English with no chip: Harriet Flower, review of Ritualisierte Politik: Zeichen, Gesten und H
  - `S.chip?` may be non-English with no chip: Lisa Hughes, review of Stadtrömische Ehrenstatuen der republikanischen
- **`rm-825`** columbarium · d3
  - `L.missing` a building card with no locator
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (24): 801, 802, 803, 804, 805, 806, 807, 808, 809, 810, 811, 812, 813, 814, 815, 816, 817, 819, 820, 821, 822, 823, 824, 825
  - no picture (24): 801, 802, 803, 804, 805, 806, 807, 808, 809, 810, 811, 812, 813, 814, 815, 816, 817, 819, 820, 821, 822, 823, 824, 825
  - no locator (23): 801, 802, 803, 804, 805, 806, 807, 808, 809, 810, 811, 812, 813, 814, 815, 817, 818, 819, 820, 821, 823, 824, 825
  - no `places` id (23): 801, 802, 803, 804, 805, 806, 807, 808, 809, 810, 811, 812, 813, 814, 815, 817, 818, 819, 820, 821, 823, 824, 825
  - no Wikipedia link (10): 803, 809, 810, 811, 812, 815, 817, 820, 821, 824
  - no quotation (11): 801, 802, 804, 805, 810, 814, 816, 820, 822, 823, 825
  - no chronology-pins row (19): 801, 802, 803, 804, 805, 806, 808, 810, 812, 813, 814, 816, 817, 818, 819, 820, 823, 824, 825

### Batch 34 — `rm-826`–`rm-850` (The Roman city and daily life)

- **`rm-826`** Campus Martius · d3
  - `N.number-word` number words from 11 up: twelve
  - `S.chip?` may be non-English with no chip: Linda Zollschan, review of Campus Martius: die urbane Entwicklung des 
- **`rm-827`** Regionary Catalogues · d5
  - `N.number-word` number words from 11 up: fourteen
  - `S.chip?` may be non-English with no chip: Carlos Machado, review of La propriété immobilière à Rome et en Italie
- **`rm-828`** fourteen regions · d4
  - `N.number-word` number words from 11 up: fourteen, fourteen
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-829`** insula · d3
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `L.missing` a building card with no locator
- **`rm-830`** domus · d3
  - `L.missing` a building card with no locator
- **`rm-831`** atrium · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Side wings: the alae"
  - `L.missing` a building card with no locator
  - `N.number-word` number words from 11 up: thirty
- **`rm-832`** Roman villa · d2
  - `L.missing` a building card with no locator
  - `S.chip?` may be non-English with no chip: Ulrike Roth, review of Landwirtschaftliche Produktionsanlagen römische
- **`rm-834`** Tabula Heracleensis · d5
  - `D.century-only` "Greek face: late 4th century BCE" names a century, which yields no sort year
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-837`** Cloacina · d4
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-838`** forica · d4
  - `L.missing` a building card with no locator
  - `S.chip?` may be non-English with no chip: Ann Koloski-Ostrow, review of Die Pracht der Latrine: Zum Wandel öffen
- **`rm-839`** castellum aquae · d4
  - `N.number-word` number words from 11 up: fourteen
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-840`** hora · d4
  - `N.number-word` number words from 11 up: twelve
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-841`** Horologium Augusti · d4
  - `D.not-in-prose` "Re-erected: 1789, at Montecitorio" — 1789 not in the background
- **`rm-842`** macellum · d4
  - `L.missing` a building card with no locator
- **`rm-843`** taberna · d4
  - `L.missing` a building card with no locator
- **`rm-844`** fullonica · d4
  - `L.missing` a building card with no locator
  - `Q.scholar?` check-cards.js reads "Pompeii's Mercury Street" as a modern scholar in the question — checker false positive (an ancient person or a street)
- **`rm-846`** navicularius · d5
  - `S.chip?` may be non-English with no chip: “Piazzale delle Corporazioni (II,VII,4) (Square of the Corporations),”
- **`rm-847`** Ostia · d3
  - `D.century-only` "Building boom: 2nd century CE" names a century, which yields no sort year
- **`rm-849`** amphora · d3
  - `G.sense` "plebiscite" → `Referendum` in the abstract: a Roman plebiscite (a vote of the plebeian council) linked to the modern referendum
  - `G.sense (systemic)` "Greeks" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-850`** terra sigillata · d4
  - `G.sense (systemic)` "British" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (24): 826, 827, 828, 829, 830, 831, 833, 834, 835, 836, 837, 838, 839, 840, 841, 842, 843, 844, 845, 846, 847, 848, 849, 850
  - no picture (24): 826, 827, 828, 829, 830, 831, 833, 834, 835, 836, 837, 838, 839, 840, 841, 842, 843, 844, 845, 846, 847, 848, 849, 850
  - no locator (16): 827, 828, 829, 830, 831, 832, 837, 838, 840, 842, 843, 844, 845, 846, 849, 850
  - no `places` id (17): 827, 828, 829, 830, 831, 832, 836, 837, 838, 840, 842, 843, 844, 845, 846, 849, 850
  - no Wikipedia link (7): 827, 828, 836, 838, 839, 840, 846
  - no quotation (6): 827, 831, 832, 834, 839, 849
  - no chronology-pins row (14): 826, 829, 830, 831, 832, 833, 837, 838, 839, 840, 843, 844, 846, 849

### Batch 35 — `rm-851`–`rm-875` (The Roman city and daily life / Spectacle and leisure)

- **`rm-851`** glassblowing · d3
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-852`** as · d4
  - `N.number-word` number words from 11 up: sixteen
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-853`** argentarius · d4
  - `D.name-not-in-prose?` "Jucundus tablets: 52 – 62 CE, at Pompeii" — Pompeii is not in the background (lead: a spelling or a variant may cover it)
- **`rm-854`** Roman cursive · d4
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-855`** programma · d5
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-856`** wax tablet · d3
  - `S.chip?` may be non-English with no chip: Stefanie Hoss, review of Stilus: kulturhistorische, typologisch-chrono
- **`rm-857`** itinerarium · d4
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: eleven
- **`rm-858`** cursus publicus · d4
  - `N.number-word` number words from 11 up: forty
  - `S.chip?` may be non-English with no chip: Altay Coskun, review of Transport und Nachrichtentransfer im römischen
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-859`** popina · d4
  - `D.word-in-prose` "At Pompeii" gives 80; the background writes it as "eighty"
  - `G.sense` "runaway slaves" → `Fugitive_slaves_in_the_United_States` in the abstract: Roman "runaway slaves" linked to the American article
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `L.missing` a building card with no locator
  - `N.number-word` number words from 11 up: eighty
- **`rm-860`** De agri cultura · d4
  - `N.number-word` number words from 11 up: thirteen
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-861`** villa rustica · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Kitchen: high and safe from fire"
  - `L.missing` a building card with no locator
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-862`** Falernian wine · d4
  - `G.sense` "Vatican" → `Vatican_City` in the abstract: the ancient Vatican hill, its wine, necropolis or obelisk linked to the modern state (low priority)
  - `N.number-word` number words from 11 up: twenty
- **`rm-863`** trapetum · d5
  - `D.not-in-prose` "Cost: 724 sesterces, bought at Pompeii" — 724 not in the background
  - `G.sense (systemic)` "Libya" → `Libya` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: fifty
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-864`** Las Médulas · d4
  - `G.sense` "Lusitania" → `RMS_Lusitania` in the abstract: the Roman province of Lusitania linked to the liner sunk in 1915
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-865`** tegula · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Joint cover: the imbrex"
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-866`** lex Roscia theatralis · d5
  - `D.word-in-prose` "Rows reserved" gives 14; the background writes it as "fourteen"
  - `N.number-word` number words from 11 up: fourteen, fourteen
- **`rm-867`** ludi Romani · d4
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: David Potter, review of Ludi publici: Untersuchungen zur Entstehung un
- **`rm-868`** gladiator · d1
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Usual combat: a duel, one against one"
- **`rm-869`** Ludus Magnus · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Court: about 60 m by 90 m"
- **`rm-870`** retiarius · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Head: bare, no helmet"
- **`rm-871`** munus · d4
  - `S.chip?` may be non-English with no chip: Jesper Carlsen, review of Römische Gladiatorenbilder: Studien zu den G
- **`rm-873`** venatio · d4
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-875`** naumachia · d4
  - `N.number-word` number words from 11 up: thirty
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (23): 851, 852, 853, 854, 855, 856, 857, 858, 859, 860, 861, 862, 863, 864, 865, 866, 867, 869, 870, 871, 873, 874, 875
  - no picture (23): 851, 852, 853, 854, 855, 856, 857, 858, 859, 860, 861, 862, 863, 864, 865, 866, 867, 869, 870, 871, 873, 874, 875
  - no locator (17): 851, 852, 853, 854, 856, 857, 858, 859, 860, 861, 863, 865, 866, 870, 871, 873, 874
  - no `places` id (19): 851, 852, 853, 854, 856, 857, 858, 859, 860, 861, 862, 863, 865, 866, 870, 871, 873, 874, 875
  - no Wikipedia link (3): 853, 863, 871
  - no quotation (7): 854, 855, 857, 861, 863, 865, 869
  - no chronology-pins row (14): 854, 855, 856, 857, 859, 861, 862, 863, 864, 865, 867, 870, 872, 874

### Batch 36 — `rm-876`–`rm-900` (Spectacle and leisure / Roman religion and myth)

- **`rm-876`** chariot racing · d2
  - `N.number-word` number words from 11 up: twelve
  - `S.chip?` may be non-English with no chip: Valentina Di Napoli, review of L’organisation des spectacles dans le m
- **`rm-877`** Circus of Maxentius · d5
  - `N.number-word` number words from 11 up: twelve
- **`rm-878`** circus factions · d3
  - `G.sense` "Whites" → `White_movement` in the abstract: the circus faction of the "Whites" linked to the Russian Whites
  - `G.sense` "Greens" → `Green_armies` in the abstract: the circus faction of the "Greens" linked to the Russian Green armies
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Valentina Di Napoli, review of L’organisation des spectacles dans le m
- **`rm-879`** Gaius Appuleius Diocles · d5
  - `D.not-in-prose` "Birth: 104 CE" — 104 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: 104 CE Lusitania"
  - `G.sense` "Lusitania" → `RMS_Lusitania` in the abstract: the Roman province of Lusitania linked to the liner sunk in 1915
  - `G.sense` "Greens" → `Green_armies` in the abstract: the circus faction of the "Greens" linked to the Russian Green armies
  - `G.sense` "Whites" → `White_movement` in the abstract: the circus faction of the "Whites" linked to the Russian Whites
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Valentina Di Napoli, review of L’organisation des spectacles dans le m
- **`rm-880`** Theatre of Pompey · d3
  - `N.number-word` number words from 11 up: fourteen
- **`rm-882`** Decimus Laberius · d5
  - `D.not-in-prose` "Birth: c. 105 BCE" — 105 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 105 BCE"
  - `G.sense (systemic)` "Syrian" → `Syria` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-883`** thermae · d3
  - `L.missing` a building card with no locator
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-884`** Baths of Diocletian · d3
  - `D.not-in-prose` "Dedicated: 305 – 306 CE" — 306 not in the background
- **`rm-885`** ludus duodecim scriptorum · d4
  - `D.word-in-prose` "Board" gives 12; the background writes it as "twelve"
  - `N.number-word` number words from 11 up: twelve
- **`rm-886`** palaestra · d3
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `L.missing` a building card with no locator
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-889`** pulvinar · d4
  - `S.chip?` may be non-English with no chip: Eric M. Moormann, review of Römische Bilderwelten: Von der Wirklichkei
- **`rm-890`** Epistulae Morales ad Lucilium · d3
  - `N.number-word` number words from 11 up: twenty
- **`rm-891`** religio · d4
  - `G.sense` "separate system" → `Separate_system` in the abstract: "separate system" (of belief) linked to a prison regime
- **`rm-892`** pax deorum · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Formula: do ut des"
  - `S.chip?` may be non-English with no chip: Veit Rosenberger, review of Prodigien in der römischen Königszeit , by
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-893`** suovetaurilia · d4
  - `G.sense` "Priscus" → `Priscus` in the abstract: Tarquitius, Tarquinius, Statius, Neratius or Helvidius Priscus linked to Priscus of Panion
  - `S.chip?` may be non-English with no chip: Lisa Hughes, review of Mariage et suovetaurilia: étude sur le soi-disa
- **`rm-894`** Temple of Castor and Pollux · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-895`** quindecimviri sacris faciundis · d5
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: Fifteen, fifteen, twenty, fifteen
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-896`** pontifex maximus · d3
  - `D.not-in-prose` "Created: 715 – 672 BCE, by tradition" — 715, 672 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Created: 715 – 672 BCE, by tradition"
  - `D.ancient-only` a BCE year cited only to an ancient author: "Augustus elected: 6 March 12 BCE"
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-897`** College of Pontiffs · d4
  - `D.not-in-prose` "Founded: 715 – 672 BCE, by tradition" — 715, 672 not in the background
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Founded: 715 – 672 BCE, by tradition"
  - `N.number-word` number words from 11 up: fifteen
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-898`** augur · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Tenure: for life"
  - `N.number-word` number words from 11 up: fifteen
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`rm-900`** Spurinna · d5
  - `S.chip?` may be non-English with no chip: Jean MacIntosh Turfa, review of Prosopographie des haruspices romains 
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (23): 877, 878, 879, 880, 881, 882, 883, 884, 885, 886, 887, 889, 890, 891, 892, 893, 894, 895, 896, 897, 898, 899, 900
  - no picture (23): 877, 878, 879, 880, 881, 882, 883, 884, 885, 886, 887, 889, 890, 891, 892, 893, 894, 895, 896, 897, 898, 899, 900
  - no locator (18): 878, 881, 882, 883, 885, 886, 887, 888, 890, 891, 892, 893, 895, 896, 897, 898, 899, 900
  - no `places` id (19): 878, 879, 881, 882, 883, 885, 886, 887, 888, 890, 891, 892, 893, 895, 896, 897, 898, 899, 900
  - no Wikipedia link (4): 887, 889, 892, 900
  - no quotation (5): 877, 879, 884, 885, 887
  - no chronology-pins row (13): 876, 878, 883, 885, 886, 888, 889, 891, 892, 893, 895, 898, 899

### Batch 37 — `rm-901`–`rm-925` (Roman religion and myth)

- **`rm-902`** flamen · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Term: for life"
  - `D.word-in-prose` "Total" gives 15; the background writes it as "fifteen"
  - `N.number-word` number words from 11 up: fifteen
  - `S.chip?` may be non-English with no chip: Daniel Harmon, review of Die Götter der Römer , by Erika Simon, Bryn M
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-903`** Arval Brethren · d4
  - `S.chip?` may be non-English with no chip: William Slater, review of Romulus et ses frères: le collège des Frères
- **`rm-904`** Jupiter · d1
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Greek match: Zeus"; "Parents: Saturn and Ops"
  - `D.name-not-in-prose?` "Parents: Saturn and Ops" — Saturn, Ops is not in the background (lead: a spelling or a variant may cover it)
- **`rm-905`** Juno · d2
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Greek match: Hera"; "Parents: Saturn and Ops"
  - `D.name-not-in-prose?` "Parents: Saturn and Ops" — Saturn, Ops is not in the background (lead: a spelling or a variant may cover it)
- **`rm-907`** Capitoline Triad · d3
  - `S.chip?` may be non-English with no chip: Françoise Van Haeperen, review of La religion publique des colonies da
- **`rm-908`** Mars · d1
  - `F.ns-and-undatable` marked `undatable` but the data section yields a sort year (-500)
  - `N.number-word` number words from 11 up: twelve
- **`rm-909`** Venus · d1
  - `S.chip?` may be non-English with no chip: Christopher Smith, review of Religions de Rome: dans le sillage des tr
- **`rm-911`** Janus · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Month: the first, named after him"
  - `G.sense (systemic)` "Greece" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Daniel Harmon, review of Die Götter der Römer , by Erika Simon, Bryn M
- **`rm-912`** Saturn · d1
  - `S.chip?` may be non-English with no chip: Ioana Costa, review of La Romanisation des dieux: L'interpretatio roma
- **`rm-913`** Lares · d4
  - `S.chip?` may be non-English with no chip: Daniel Harmon, review of Die Götter der Römer , by Erika Simon, Bryn M
  - `S.chip?` may be non-English with no chip: Lauren Hackworth Petersen, review of Larari pompeiani: Iconografia e c
- **`rm-914`** Genius · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "For women: a Juno instead"
  - `S.chip?` may be non-English with no chip: Lauren Hackworth Petersen, review of Larari pompeiani: Iconografia e c
- **`rm-915`** lararium · d4
  - `G.sense` "Augusta" → `Augusta` in the abstract: the title "Augusta", the Third Augusta legion and the Historia Augusta linked to Augusta, Maine
  - `S.chip?` may be non-English with no chip: Lauren Hackworth Petersen, review of Larari pompeiani: Iconografia e c
  - `S.chip?` may be non-English with no chip: Birgitta Hoffmann, review of Götter und Lararien aus Augusta Raurica ,
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-916`** feriae · d5
  - `D.uncited-row` 3 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Meaning: holy days for the gods"; "Breach: atoned with a pig"; "Calendar mark: NP"
  - `S.chip?` may be non-English with no chip: Michael Peachin, review of Der Lauf des rollenden Jahres: Zeit und Kal
  - `S.chip?` may be non-English with no chip: Jan Bremer, review of Dieux, fêtes, sacré dans la Grèce et la Rome ant
  - `S.unreferenced` source 2 is pointed at by no marker
- **`rm-917`** Saturnalia · d3
  - `G.sense` "Palestine" → `State_of_Palestine` in the abstract: Seleucid or Roman "Palestine" linked to the modern State of Palestine
- **`rm-919`** Parentalia · d4
  - `G.sense` "Vatican" → `Vatican_City` in the abstract: the ancient Vatican hill, its wine, necropolis or obelisk linked to the modern state (low priority)
- **`rm-920`** prodigium · d4
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: forty
  - `S.chip?` may be non-English with no chip: Anthony Corbeill, review of Gezähmte Götter: Das Prodigienwesen der rö
- **`rm-922`** Magna Mater · d3
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-923`** Iseum Campense · d5
  - `L.missing` a building card with no locator
  - `N.number-word` number words from 11 up: sixteen
- **`rm-924`** Mithraism · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Shrine: a cave-like mithraeum"
  - `G.sense` "Iranian" → `Iran` in the abstract: ancient "Iranians" linked to the modern state (low priority)
  - `G.sense (systemic)` "Germany" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: eighteen
- **`rm-925`** Augustales · d5
  - `S.chip?` may be non-English with no chip: Françoise Van Haeperen, review of La religion publique des colonies da
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (17): 902, 903, 907, 911, 913, 914, 915, 916, 917, 918, 919, 920, 921, 922, 923, 924, 925
  - no picture (17): 902, 903, 907, 911, 913, 914, 915, 916, 917, 918, 919, 920, 921, 922, 923, 924, 925
  - no locator (20): 902, 903, 904, 905, 906, 907, 908, 911, 913, 914, 915, 916, 917, 918, 919, 920, 922, 923, 924, 925
  - no `places` id (22): 902, 903, 904, 905, 906, 907, 908, 909, 911, 912, 913, 914, 915, 916, 917, 918, 919, 920, 922, 923, 924, 925
  - no Wikipedia link (2): 915, 920
  - no quotation (2): 903, 919
  - no chronology-pins row (18): 901, 902, 904, 905, 906, 910, 911, 912, 913, 914, 915, 916, 918, 919, 920, 921, 923, 925

### Batch 38 — `rm-926`–`rm-950` (Roman religion and myth / Latin literature and thought)

- **`rm-926`** consecratio · d5
  - `G.sense (systemic)` "Greeks" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-927`** God-fearers · d4
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-928`** Dura-Europos church · d4
  - `D.not-in-prose` "Found: 1932, by Yale and French teams" — 1932 not in the background
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-930`** superstitio · d4
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-931`** Golden Age of Latin literature · d3
  - `G.sense` "Silver Age" → `Silver_Age_of_Russian_Poetry` in the abstract: the Latin "Silver Age" linked to Russian poetry
- **`rm-932`** Old Latin · d4
  - `G.sense (systemic)` "German" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-933`** Livius Andronicus · d4
  - `D.not-in-prose` "Birth: c. 284 BCE" — 284 not in the background
  - `D.not-in-prose` "Death: c. 204 BCE" — 204 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 284 BCE Tarentum, probably"; "Death: c. 204 BCE Rome"
- **`rm-934`** Ennius · d3
  - `D.word-in-prose` "Chief work" gives 18; the background writes it as "eighteen"
  - `N.number-word` number words from 11 up: eighteen
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-935`** fabula palliata · d5
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-936`** Plautus · d3
  - `D.word-in-prose` "Plays" gives 20; the background writes it as "twenty"
  - `N.number-word` number words from 11 up: Twenty
  - `S.unreferenced` source 4 is pointed at by no marker
- **`rm-937`** Terence · d3
  - `D.not-in-prose` "Birth: c. 195 – 185 BCE" — 195, 185 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 195 – 185 BCE Carthage"; "Plays: six, all surviving"
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-938`** satura · d4
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-939`** Gaius Lucilius · d4
  - `G.sense` "libertas" → `Libertus` in the abstract: "libertas" (liberty) linked to the freedman entry
- **`rm-940`** Quintus Fabius Pictor · d4
  - `D.not-in-prose` "Birth: c. 270 BCE" — 270 not in the background
  - `D.not-in-prose` "Death: c. 200 BCE, uncertain" — 200 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 270 BCE"; "Death: c. 200 BCE, uncertain"
- **`rm-941`** Philippicae · d3
  - `D.word-in-prose` "Survive" gives 14; the background writes it as "fourteen"
  - `N.number-word` number words from 11 up: fourteen, twelve, twelve
- **`rm-942`** Epistulae ad Atticum · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "First letters: 68 BCE"
- **`rm-944`** Rhetorica ad Herennium · d4
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Books: four"; "Author: unknown"
- **`rm-945`** De rerum natura · d3
  - `D.not-in-prose` "Rediscovered: 1417, by Poggio Bracciolini" — 1417 not in the background
- **`rm-946`** Catullus · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 84 BCE Verona"
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-947`** neoterics · d4
  - `D.ancient-only` a BCE year cited only to an ancient author: "Named: 50 BCE, from a joke of Cicero's"
  - `G.sense` "taste" → `Taste` in the abstract: aesthetic "taste" linked to gustation
  - `S.chip?` may be non-English with no chip: Jason S. Nethercut, review of Geschichte der römischen Literatur , by 
- **`rm-948`** Sallust · d3
  - `D.not-in-prose` "Birth: 1 October 86 BCE" — day 1 October not in the background
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-949`** Virgil · d2
  - `D.not-in-prose` "Death: 21 September 19 BCE" — day 21 September not in the background
- **`rm-950`** Aeneid · d2
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Books: 12"
  - `D.word-in-prose` "Books" gives 12; the background writes it as "twelve"
  - `N.number-word` number words from 11 up: twelve
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (23): 926, 927, 928, 929, 930, 931, 932, 933, 934, 935, 936, 937, 938, 939, 940, 941, 942, 943, 944, 945, 946, 947, 948
  - no picture (22): 926, 927, 928, 929, 930, 931, 932, 933, 934, 935, 936, 937, 938, 939, 940, 941, 942, 943, 944, 945, 946, 947
  - no locator (14): 926, 927, 929, 930, 931, 932, 935, 938, 941, 942, 943, 944, 945, 947
  - no `places` id (15): 926, 927, 929, 930, 931, 932, 935, 938, 941, 942, 943, 944, 945, 947, 948
  - no Wikipedia link (3): 926, 930, 938
  - no quotation (9): 928, 929, 935, 936, 937, 939, 943, 944, 947
  - no chronology-pins row (5): 926, 927, 930, 935, 938

### Batch 39 — `rm-951`–`rm-975` (Latin literature and thought / Art, architecture and engineering)

- **`rm-951`** Georgics · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Books: four, in hexameters"
- **`rm-952`** Horace · d2
  - `F.picture-original?` `src` is the full-size original; allowed only when the file is under 960 px wide — width not looked up (*unconfirmed*)
- **`rm-953`** Ovid · d2
  - `D.not-in-prose` "Birth: 20 March 43 BCE" — day 20 March not in the background
  - `S.contradicts` Birth row "20 March 43 BCE": the cited Harper's entry says "born March 21, B.C. 43" (§5) — the source does not carry the row
- **`rm-954`** Metamorphoses · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Books: 15"
  - `D.word-in-prose` "Books" gives 15; the background writes it as "fifteen"
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: fifteen
- **`rm-955`** Tristia · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Books: five"
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-957`** Propertius · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-958`** Cornelius Gallus · d5
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 70 BCE Forum Iulii"
  - `G.sense` "Vatican" → `Vatican_City` in the abstract: the ancient Vatican hill, its wine, necropolis or obelisk linked to the modern state (low priority)
  - `S.chip?` may be non-English with no chip: Giovanni Geraci, review of Die dreisprachige Stele des C. Cornelius Ga
- **`rm-960`** Musonius Rufus · d5
  - `D.not-in-prose` "Birth: c. 20 – 30 CE" — 20 not in the background
- **`rm-961`** Pharsalia · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Books: 10"
- **`rm-962`** Satyricon · d3
  - `G.sense` "taste" → `Taste` in the abstract: aesthetic "taste" linked to gustation
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-963`** Martial · d3
  - `D.not-in-prose` "Death: 102 – 104 CE" — 102 not in the background
  - `D.word-in-prose` "Epigrams" gives 12; the background writes it as "twelve"
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: twelve
- **`rm-964`** Juvenal · d3
  - `D.not-in-prose` "Birth: c. 55 CE" — 55 not in the background
  - `D.not-in-prose` "Death: c. 128 CE" — 128 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 55 CE Aquinum, probably"; "Death: c. 128 CE"
  - `D.word-in-prose` "Satires" gives 16; the background writes it as "sixteen"
  - `G.sense` "townsmen" → `Chōnin` in the abstract: "townspeople/townsmen" linked to the merchant class of Edo Japan
  - `N.number-word` number words from 11 up: sixteen, eighty
- **`rm-965`** Institutio Oratoria · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Books: 12"
  - `D.word-in-prose` "Books" gives 12; the background writes it as "twelve"
  - `G.sense (systemic)` "Spain" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: twelve
- **`rm-966`** Tacitus · d2
  - `D.not-in-prose` "Death: c. 120 CE" — 120 not in the background
- **`rm-967`** Lives of the Caesars · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Arranged: by topics, not by time"
  - `D.word-in-prose` "Lives" gives 12; the background writes it as "twelve"
- **`rm-968`** Golden Ass · d3
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Books: 11"; "Saved by: Isis"
  - `D.word-in-prose` "Books" gives 11; the background writes it as "eleven"
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: eleven
  - `S.unreferenced` source 8 is pointed at by no marker
- **`rm-969`** Ammianus Marcellinus · d4
  - `D.not-in-prose` "Death: c. 391 – 400 CE" — 400 not in the background
  - `G.sense` "Amida" → `Amitābha` in the abstract: the city of Amida linked to the Buddha Amitābha
  - `N.number-word` number words from 11 up: thirteen
  - `S.unreferenced` source 4 is pointed at by no marker
- **`rm-970`** Poggio Bracciolini · d4
  - `D.not-in-prose` "Birth: 11 February 1380" — day 11 February not in the background
  - `D.not-in-prose` "Death: 30 October 1459" — 1459, day 30 October not in the background
  - `G.sense (systemic)` "Germany" → `Germany`, "France" → `France` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-972`** Capitoline Brutus · d4
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Height: 69 cm"
- **`rm-973`** verism · d4
  - `G.sense` "taste" → `Taste` in the abstract: aesthetic "taste" linked to gustation
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.chip?` may be non-English with no chip: Musei Capitolini, Centrale Montemartini, “I volti della Repubblica,” a
- **`rm-974`** Cancelleria Reliefs · d5
  - `D.not-in-prose` "Found: 1937 – 1939" — 1939 not in the background
  - `G.sense` "Roma" → `Romani_people` in the abstract: the goddess "Roma" (and the Roma-Colli Albani culture) linked to the Romani people
  - `S.chip?` may be non-English with no chip: Vatican Museums, “Reliefs from the Palazzo della Cancelleria,” Gregori
  - `S.chip?` may be non-English with no chip: Thomas Runeckles, review of Katalog der Skulpturen IV: Historische Rel
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (20): 951, 954, 955, 957, 958, 960, 961, 962, 963, 964, 965, 967, 968, 969, 970, 971, 972, 973, 974, 975
  - no picture (20): 951, 954, 955, 957, 958, 960, 961, 962, 963, 964, 965, 967, 968, 969, 970, 971, 972, 973, 974, 975
  - no locator (11): 951, 954, 958, 961, 962, 965, 966, 967, 968, 972, 973
  - no `places` id (18): 951, 954, 956, 957, 958, 959, 960, 961, 962, 963, 964, 965, 966, 967, 968, 970, 972, 973
  - no quotation (12): 951, 952, 955, 957, 963, 964, 965, 969, 970, 971, 974, 975
  - no chronology-pins row (5): 954, 961, 962, 968, 973

### Batch 40 — `rm-976`–`rm-1000` (Art, architecture and engineering)

- **`rm-976`** House of the Vettii · d3
  - `G.sense` "taste" → `Taste` in the abstract: aesthetic "taste" linked to gustation
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-977`** Pompeian styles · d3
  - `D.not-in-prose` "Scheme set out: 1882, by August Mau" — 1882 not in the background
  - `S.chip?` may be non-English with no chip: Hariclia Brecoulaki, review of Le decorazioni dipinte e marmoree della
- **`rm-978`** Villa Romana del Casale · d3
  - `S.chip?` may be non-English with no chip: Benjamin Anderson, review of Statuen in der Spätantike , ed. Franz Alt
- **`rm-979`** Maison Carrée · d3
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Podium: 25 m by 12 m"
  - `D.word-in-prose` "Built" gives 20; the background writes it as "twenty"
  - `D.word-in-prose` "Columns" gives 30; the background writes it as "thirty"
  - `D.word-in-prose` "Columns" gives 20; the background writes it as "twenty"
  - `G.sense` "Roma" → `Romani_people` in the abstract: the goddess "Roma" (and the Roma-Colli Albani culture) linked to the Romani people
  - `G.sense (systemic)` "France" → `France` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: twenty
  - `S.unreferenced` source 3 is pointed at by no marker
- **`rm-980`** opus caementicium · d3
  - `S.chip?` may be non-English with no chip: Christof Berns, review of Die Architektur des römischen Kleinasien , b
- **`rm-981`** voussoir · d4
  - `G.sense (systemic)` "Britain" → `Great_Britain`, "Germany" → `Germany` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-982`** barrel vault · d3
  - `S.unreferenced` source 6 is pointed at by no marker
- **`rm-983`** Composite order · d4
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-984`** Basilica Aemilia · d4
  - `S.chip?` may be non-English with no chip: Dominik Maschek, review of Die Basilica Aemilia auf dem Forum Romanum 
- **`rm-985`** forum · d3
  - `G.sense (systemic)` "Greek" → `Greece`, "Spanish" → `Spain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `L.missing` a building card with no locator
  - `S.chip?` may be non-English with no chip: Karl Galinsky, review of Fora augusta: Das Augustusforum und seine Rez
- **`rm-986`** Arch of Septimius Severus · d3
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Height: 23 m"; "Width: 25 m"
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-987`** Column of Antoninus Pius · d4
  - `G.sense` "Roma" → `Romani_people` in the abstract: the goddess "Roma" (and the Roma-Colli Albani culture) linked to the Romani people
- **`rm-988`** Roman aqueduct · d1
  - `D.uncited-row` 1 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Total at Rome: 11"
- **`rm-989`** Pont du Gard · d3
  - `D.word-in-prose` "Tiers" gives 11; the background writes it as "eleven"
  - `G.sense (systemic)` "France" → `France` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `N.number-word` number words from 11 up: eleven
- **`rm-990`** Frontinus · d4
  - `G.sense (systemic)` "Britain" → `Great_Britain` — a modern state for an ancient place or people (context heuristic; read the sentence)
  - `S.unreferenced` source 7 is pointed at by no marker
- **`rm-993`** Pons Fabricius · d4
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Length: 62 m"; "Arches: two, each over 24 m"
- **`rm-994`** centuriation · d4
  - `S.chip?` may be non-English with no chip: Saskia T. Roselaar, review of Sur quelques notices des arpenteurs roma
  - `S.unreferenced` source 5 is pointed at by no marker
- **`rm-995`** groma · d4
  - `G.sense (systemic)` "Greek" → `Greece` — a modern state for an ancient place or people (context heuristic; read the sentence)
- **`rm-996`** Vitruvius · d3
  - `D.not-in-prose` "Birth: c. 80 – 70 BCE" — 80, 70 not in the background
  - `D.not-in-prose` "Death: after 15 BCE" — 15 not in the background
  - `D.uncited-row` 2 data-section row(s) no background sentence or source vouches for (`dateLineCites` leaves them uncited): "Birth: c. 80 – 70 BCE"; "Death: after 15 BCE"
- **`rm-997`** fabri tignarii · d5
  - `G.sense` "fire brigade" → `Hikeshi` in the abstract: Rome's "fire brigade" (the vigiles) linked to Edo Japan's firefighters
  - `N.number-word` number words from 11 up: sixteen
  - `S.chip?` may be non-English with no chip: Markus Oehler, review of Romanisierung und Verbrüderung: Das Vereinswe
  - `S.chip?` may be non-English with no chip: Timothy Smith, review of I collegia e le relazioni clientelari: studio
- **`rm-998`** Barbegal mills · d5
  - `N.number-word` number words from 11 up: Sixteen, sixteen
- **`rm-1000`** Four Books of Architecture · d4
  - `D.not-in-prose` "French edition: 1650" — 1650 not in the background
- *Coverage gaps in this batch (ids without the `rm-` prefix):*
  - no example table (24): 976, 977, 978, 979, 980, 981, 982, 983, 984, 985, 986, 987, 989, 990, 991, 992, 993, 994, 995, 996, 997, 998, 999, 1000
  - no picture (23): 976, 977, 978, 979, 980, 981, 982, 983, 984, 985, 986, 987, 989, 990, 991, 992, 993, 994, 995, 997, 998, 999, 1000
  - no locator (10): 977, 980, 981, 982, 983, 985, 990, 994, 995, 1000
  - no `places` id (13): 977, 980, 981, 982, 983, 985, 988, 990, 994, 995, 998, 999, 1000
  - no Wikipedia link (2): 997, 1000
  - no quotation (15): 976, 979, 981, 982, 983, 984, 985, 987, 989, 990, 994, 995, 996, 998, 1000
  - no chronology-pins row (9): 976, 980, 981, 982, 983, 985, 994, 995, 997

## 3. Glossary auto-links in the wrong sense

One Playwright page at 900 px opened every rm card in turn (the hash changed, the old card's `.abstract` was marked, and the dump waited for
the new one before reading) and recorded each `.ttip[data-k]` on the card — the abstract, the example table, the Overview and the family
explorer: 17,222 links, 2,300-odd distinct surface–key pairs. Every distinct key was read with its surfaces, and every suspicious key with each
of its sentences. "Written by hand" counts the cards whose own HTML carries the `data-k` (a fix edits the card); the rest come from the linker
(a fix is an alias, a sense rule or `GLOSS_OFF_CARD`). Every hit is also listed under its card in §2 (`G.sense`).

**Wrong senses, one key at a time** (143 cards; 58 keys):

| surface → key | cards | written by hand | why it is wrong |
|---|--:|--:|---|
| "Roma", "ROMA" → `Romani_people` | 11 | 0 | the goddess "Roma" (and the Roma-Colli Albani culture) linked to the Romani people (`rm-005`, `rm-056`, `rm-057`, `rm-452`, `rm-528`, `rm-747`, `rm-748`, `rm-760`, `rm-974`, `rm-979`, `rm-987`) |
| "Lusitania" → `RMS_Lusitania` | 9 | 0 | the Roman province of Lusitania linked to the liner sunk in 1915 (`rm-263`, `rm-397`, `rm-458`, `rm-682`, `rm-719`, `rm-761`, `rm-780`, `rm-864`, `rm-879`) |
| "townspeople", "townsmen" → `Chōnin` | 8 | 0 | "townspeople/townsmen" linked to the merchant class of Edo Japan (`rm-120`, `rm-197`, `rm-203`, `rm-262`, `rm-291`, `rm-517`, `rm-810`, `rm-964`) |
| "Socrates" → `Socrates` | 8 | 0 | the church historian Socrates linked to the Athenian philosopher (Socrates_of_Constantinople exists and is used on five other cards) (`rm-601`, `rm-602`, `rm-603`, `rm-605`, `rm-606`, `rm-608`, `rm-610`, `rm-613`) |
| "plebiscite", "plebiscites" → `Referendum` | 7 | 0 | a Roman plebiscite (a vote of the plebeian council) linked to the modern referendum (`rm-104`, `rm-114`, `rm-131`, `rm-135`, `rm-148`, `rm-721`, `rm-849`) |
| "Palestine", "Palestinian" → `State_of_Palestine` | 7 | 0 | Seleucid or Roman "Palestine" linked to the modern State of Palestine (`rm-244`, `rm-254`, `rm-591`, `rm-686`, `rm-768`, `rm-780`, `rm-917`) |
| "dominions", "dominion" → `Dominion` | 6 | 0 | "dominion" (rule) linked to a self-governing Dominion of the British Empire (`rm-200`, `rm-202`, `rm-207`, `rm-223`, `rm-268`, `rm-762`) |
| "Priscus" → `Priscus` | 5 | 0 | Tarquitius, Tarquinius, Statius, Neratius or Helvidius Priscus linked to Priscus of Panion (`rm-030`, `rm-076`, `rm-517`, `rm-530`, `rm-893`) |
| "Licinius" → `Licinius` | 5 | 0 | Licinius Macer, the tribune Licinius of 367, Licinius Crassus or Licinius Nerva linked to the emperor Licinius (`rm-116`, `rm-128`, `rm-283`, `rm-303`, `rm-330`) |
| "taste" → `Taste` | 5 | 0 | aesthetic "taste" linked to gustation (`rm-272`, `rm-947`, `rm-962`, `rm-973`, `rm-976`) |
| "cell", "cells" → `Cell_(biology)` | 5 | 0 | a prison, slave or monk's "cell" (and a table cell) linked to the biological cell (`rm-341`, `rm-372`, `rm-613`, `rm-806`, `rm-816`) |
| "Augusta" → `Augusta` | 5 | 0 | the title "Augusta", the Third Augusta legion and the Historia Augusta linked to Augusta, Maine (`rm-438`, `rm-493`, `rm-561`, `rm-762`, `rm-915`) |
| "runaway slaves" → `Fugitive_slaves_in_the_United_States` | 4 | 0 | Roman "runaway slaves" linked to the American article (`rm-315`, `rm-380`, `rm-680`, `rm-859`) |
| "assassins" → `Order_of_Assassins` | 4 | 0 | Caesar's "assassins" and the Cornelian law on assassins linked to the Nizari Ismaili order (`rm-318`, `rm-375`, `rm-734`, `rm-735`) |
| "Vatican" → `Vatican_City` | 4 | 0 | the ancient Vatican hill, its wine, necropolis or obelisk linked to the modern state (low priority) (`rm-593`, `rm-862`, `rm-919`, `rm-958`) |
| "Niger" → `Niger` | 3 | 0 | the cognomen and the emperor Pescennius "Niger" linked to the modern Niger (`rm-086`, `rm-536`, `rm-540`) |
| "Juba" → `Juba` | 3 | 0 | King Juba of Numidia linked to Juba, the capital of South Sudan (`rm-365`, `rm-762`, `rm-764`) |
| "Earth" → `Earth` | 3 | 0 | the goddess (Tellus, Mother Earth) linked to the planet (`rm-403`, `rm-405`, `rm-406`) |
| "fire brigade" → `Hikeshi` | 3 | 0 | Rome's "fire brigade" (the vigiles) linked to Edo Japan's firefighters (`rm-409`, `rm-654`, `rm-997`) |
| "LIBERTAS", "libertas" → `Libertus` | 3 | 0 | "libertas" (liberty) linked to the freedman entry (`rm-452`, `rm-492`, `rm-939`) |
| "Iranians", "Iranian" → `Iran` | 3 | 0 | ancient "Iranians" linked to the modern state (low priority) (`rm-554`, `rm-773`, `rm-924`) |
| "touch" → `Somatosensory_system` | 3 | 0 | the verb "touch" linked to the sense of touch (`rm-723`, `rm-736`, `rm-752`) |
| "res" → `Ra` | 3 | 0 | Latin "res" (res mancipi, res privata) linked to the Egyptian sun god (`rm-731`, `rm-746`, `rm-795`) |
| "Concord", "concord" → `Concord` | 2 | 0 | the temple of Concord (and "in concord") linked to Concord, New Hampshire (`rm-290`, `rm-636`) |
| "Amida" → `Amitābha` | 2 | 0 | the city of Amida linked to the Buddha Amitābha (`rm-596`, `rm-969`) |
| "Egypt" → `Egypt` | 2 | 0 | Roman Egypt linked to the modern state (Roman_Egypt exists) (`rm-683`, `rm-733`) |
| "Whites" → `White_movement` | 2 | 0 | the circus faction of the "Whites" linked to the Russian Whites (`rm-878`, `rm-879`) |
| "Greens" → `Green_armies` | 2 | 0 | the circus faction of the "Greens" linked to the Russian Green armies (`rm-878`, `rm-879`) |
| "millets" → `Millet_(Ottoman_Empire)` | 1 | 0 | "millets" (the grain) linked to the Ottoman religious communities (`rm-006`) |
| "commoners" → `Sangmin` | 1 | 0 | Roman "commoners" linked to Korea's sangmin (`rm-078`) |
| "Attus" → `Ainu_bark_cloth` | 1 | 0 | the Sabine "Attus" Clausus linked to an Ainu textile (`rm-083`) |
| "nomen" → `Son_of_Ra` | 1 | 0 | "nomen" (a Roman name) linked to a pharaoh's title (`rm-086`) |
| "marriage ban" → `Marriage_bar` | 1 | 0 | the patrician–plebeian "marriage ban" linked to the modern bar on married women working (`rm-101`) |
| "unequal treaty" → `Unequal_treaties` | 1 | 0 | Rome's "unequal treaty" with the Samnites linked to the East Asian unequal treaties (`rm-151`) |
| "council of elders" → `Gerousia` | 1 | 0 | Carthage's council of elders linked to Sparta's gerousia (`rm-183`) |
| "Malian" → `Mali` | 1 | 0 | the "Malian" Gulf in Greece linked to the modern Mali (`rm-240`) |
| "King Philip" → `Metacom` | 1 | 0 | "King Philip" V of Macedon linked to the Wampanoag leader (`rm-241`) |
| "shout" → `Ring_shout` | 1 | 0 | a crowd's "shout" linked to the African American ring shout (`rm-243`) |
| "Jordan" → `Jordan` | 1 | 0 | the river Jordan linked to the modern state (`rm-244`) |
| "Ganymedes" → `Ganymede_(moon)` | 1 | 0 | Arsinoe's tutor "Ganymedes" linked to Jupiter's moon (`rm-364`) |
| "Menas" → `Menes` | 1 | 0 | Sextus Pompey's freedman "Menas" linked to the pharaoh Menes (`rm-380`) |
| "Julia" → `Julia_the_Elder` | 1 | 1 | the Aqua "Julia" linked to Augustus's daughter (`rm-382`) |
| "dyarchy" → `Spartan_dual_kingship` | 1 | 0 | the "dyarchy" of emperor and Senate linked to Sparta's two kings (`rm-395`) |
| "consolidation" → `Memory_consolidation` | 1 | 0 | a revolution's "consolidation" linked to memory consolidation (`rm-395`) |
| "Richmond" → `Richmond` | 1 | 0 | the excavator Richmond linked to Richmond, Virginia (`rm-486`) |
| "frontier walls" → `Ming_Great_Wall` | 1 | 0 | Britain's "frontier walls" linked to the Ming Great Wall (`rm-539`) |
| "Albanians" → `Albania` | 1 | 0 | "Albanians", soldiers of the Alban legion, linked to the modern state (`rm-541`) |
| "rebus" → `Libu` | 1 | 0 | "rebus" in agentes in rebus linked to the Libyan Libu (`rm-590`) |
| "odes" → `Classic_of_Poetry` | 1 | 0 | "odes" linked to the Chinese Classic of Poetry (`rm-598`) |
| "prefectures" → `Prefecture` | 1 | 0 | "prefectures" (the offices) linked to an administrative division (`rm-635`) |
| "courtesan" → `Oiran` | 1 | 0 | a Roman "courtesan" linked to the Japanese oiran (`rm-708`) |
| "two orders" → `Yangban` | 1 | 0 | the "two orders" (senators and knights) linked to Korea's yangban (`rm-735`) |
| "Limes" → `Lime_(material)` | 1 | 0 | the Upper German–Raetian "Limes" linked to lime mortar (`rm-755`) |
| "Han" → `Han_system` | 1 | 0 | "Han" (the Chinese dynasty, in the Hou Hanshu) linked to Japan's han domains (`rm-785`) |
| "sui" → `Sui_dynasty` | 1 | 0 | "sui" in sui iuris linked to the Chinese dynasty (`rm-788`) |
| "manus" → `Manus_(anatomy)` | 1 | 0 | "manus", a husband's legal power in marriage, linked to the hand (`rm-791`) |
| "separate system" → `Separate_system` | 1 | 0 | "separate system" (of belief) linked to a prison regime (`rm-891`) |
| "Silver Age" → `Silver_Age_of_Russian_Poetry` | 1 | 0 | the Latin "Silver Age" linked to Russian poetry (`rm-931`) |

| surface → key | cards (heuristic) | written by hand | why it is wrong |
|---|--:|--:|---|
| "spanish", "spain" → `Spain` | 78 | 0 | "Spain" meaning Roman Hispania linked to the modern state (`Hispania` exists) |
| "greek", "greeks", "greece" → `Greece` | 39 | 0 | "Greek(s)" meaning the ancient Greeks linked to the modern state (`Ancient_Greece` exists) |
| "syria", "syrian", "syrians" → `Syria` | 37 | 0 | Seleucid or Roman "Syria" linked to the modern state (`Roman_Syria`, `Seleucid_Empire` exist) |
| "britain", "british" → `Great_Britain` | 35 | 0 | Roman "Britain" linked to the modern island-state article (`Roman_Britain` exists) |
| "germany", "germans", "german", "germanies" → `Germany` | 27 | 0 | the ancient "Germans"/"Germany" linked to the modern state |
| "libya", "libyan", "libyans" → `Libya` | 10 | 0 | ancient "Libya" (Carthage's African hinterland) linked to the modern state |
| "france", "french" → `France` | 7 | 0 | an ancient region described as "southern France" etc. linked to the modern state (low priority) |
The systemic rows are a **heuristic**: a link counts when its sentence has no "modern", "now", "today", a museum, an excavation or a modern
year near it. "Spain", "Syria", "Britain" in "Hannibal in Spain", "Antiochus of Syria" or "the invasion of Britain" mean the Roman lands, and the
collection already has `Hispania`, `Roman_Syria` and `Roman_Britain` for them; "Greeks" has `Ancient_Greece`. Read each sentence before acting.

**Not flagged, but worth a decision:**
- "senate" goes to the generic `Senate` ("a senate is a council of elders …") on 258 cards and to `Roman_Senate` on 49; "republic" to the generic
  `Republic` on 95 and to `Roman_Republic` on 40; "colony" to the generic `Colony` on 48 and to `Colonia_(Roman)` on 21. The generic sense is
  not wrong, but on a Rome card the Roman entry is the one a reader wants.
- "Sulla" goes to the joint entry `Marius_and_Sulla` on 52 cards and to `Lucius_Cornelius_Sulla` on 15.
- "truth" (7 cards) links the philosophical entry `Truth` in ordinary sentences ("the truth is unknown"); "pottery", "bronze", "silver",
  "gold", "water" and "horse" are linked very often in their right sense — whether a common noun deserves a link on every card is a style choice.
- Psychology-collection entries reach ordinary words: "forgetting" → `Forgetting` (`rm-488`), "perceptions" → `Perception` (`rm-043`),
  "psychology" → `Psychology` (`rm-234`). The sense is not wrong; low priority.

## 4. Source links: every distinct URL curled once

Every distinct URL in the collection's `sources` (4,618 URLs, cited 7,633 times) was asked once with `curl -I` and, failing that, a ranged `GET`, user agent `FolioBot/1.0 (study site)`, following redirects; every URL that did not answer 200/206 was asked once more at the end of the run (Perseus and LacusCurtius spaced 1.5 s apart, one request at a time). No Wikimedia page was fetched for this section. The final class is the retry's answer.

| class | URLs | citations | cards |
|---|--:|--:|--:|
| answers (200/206, or a redirect that lands) | 3825 | 6055 | 1000 |
| answers, but is a landing page (an archive.org `details/` page or a Gutenberg `ebooks/N` page — the cited page or line is not what opens) | 174 | 374 | 187 |
| **dead** (404 or 410, on the first try and the retry) | 4 | 4 | 4 |
| refused to a script (403, 429, 401 or 405) — not judged dead: these hosts refuse automated clients and open in a browser | 59 | 70 | 55 |
| server error (5xx on both tries) — **unconfirmed** | 58 | 93 | 70 |
| TLS certificate failure (curl 60) — the host's own certificate, see below | 429 | 965 | 494 |
| TLS handshake failure (curl 35) — **unconfirmed** | 67 | 70 | 61 |
| no answer (timeout or no connection on both tries) — **unconfirmed** | 2 | 2 | 2 |

### 4.1 Dead and withdrawn links (each a `S.dead-link` finding in §2)

| URL | answer | cited by |
|---|---|---|
| `https://doi.org/10.61826/ig.vi18.449` | 404 | `rm-018` s7 |
| `https://www.gu.se/en/news/women-also-competed-for-status-superiority-in-mid-republican-rome` | 404 | `rm-275` s7 |
| `https://preo.ube.fr/hima/index.php?id=1811&lang=en` | 404 | `rm-690` s5 |
| `https://doi.org/10.61826/ig.vi17.437` | 404 | `rm-768` s8 |

The two `doi.org` 404s are **not** bad identifiers: both DOIs are registered (`doi.org/api/handles/…` answers responseCode 1) and point to `ingremium.pl/index.php/IG/article/view/437` and `/449`, the journal *In Gremium*'s own pages, which answer 404 themselves (checked again directly). The journal's site has moved under its DOIs; the citation is right and a reader still lands on a 404. The fix is a second link to the article where it now lives, or a wait for the journal to repair its DOI records; never a guessed replacement. The `gu.se` news item and the `preo.ube.fr` page answer 404 directly — gone, or moved without a redirect.

### 4.2 The expired certificate: LacusCurtius

`penelope.uchicago.edu` (Bill Thayer's LacusCurtius: Plutarch, Dio, Polybius, Appian, Platner and Ashby, Smith's *Dictionary*) is cited by **427 URLs** (963 citations on 493 cards). Over HTTPS every one fails certificate verification: the host's certificate ran out on 19 Dec 2026, 23:59:59 GMT (`openssl s_client`, read on 20 Dec). It is the host's fault, not the links', and a reader's browser now shows a security warning on every one of them. Over plain `http://` 427 of the 427 asked answer 200. **Not counted as dead.** Whether to wait for the renewal or to change the scheme is §6's decision.

Other certificate failures (**unconfirmed** — a proxy or the host): `https://waters.iath.virginia.edu/Journal4Hopkins.pdf` (`rm-067` s2); `https://spotlight.vatlib.it/latin-paleography/feature/3-before-books-the-origins-of-latin-writing` (`rm-179` s4).

### 4.3 Unconfirmed: server errors, handshake failures and silence

None of these is a finding: a host that errors twice in one afternoon may be up tomorrow. Grouped by host:

- **server error (5xx on both tries)**: `www.ebi.ac.uk` 41, `cts.perseids.org` 6, `www.edr-edr.it` 3, `vindolanda.csad.ox.ac.uk` 3, `doi.org` 2, `www.perseus.tufts.edu` 1, `archive.nyu.edu` 1, `fgh.perseids.org` 1.
- **TLS handshake failure (curl 35)**: `numismatics.org` 59, `architectura.univ-tours.fr` 2, `opus.uleth.ca` 1, `dspace.ncl.ac.uk` 1, `reunido.uniovi.es` 1, `journaloneuropeanhistoryoflaw.eu` 1, `www.sino-platonic.org` 1, `theses.fr` 1.
- **no answer (timeout or no connection on both tries)**: `doi.org` 1, `dcp-production-container.library.cornell.edu` 1.
  - `https://doi.org/10.25205/1818-7919-2026-25-1-9-23` — curl 52 — `rm-399` s4
  - `https://dcp-production-container.library.cornell.edu/catalog/ss:172829` — curl 56 — `rm-973` s6

`numismatics.org` (CRRO and OCRE, the coin types) reset every TLS connection on both tries, and this session's outbound proxy reported its own tunnel closing mid-exchange for that host: the failure may be the proxy's, not the site's. Not a finding.

`www.ebi.ac.uk` (Europe PMC's API) answers 500 to HEAD and ranged GET from a script; its article pages are served by `europepmc.org`. Perseus (`www.perseus.tufts.edu`) throttles: its 503s cleared on the retry where they cleared at all.

### 4.4 Refused to a script (not judged)

`doi.org` 45, `www.worldhistory.org` 3, `hdl.handle.net` 2, `revistas.uned.es` 2, `www.british-history.ac.uk` 2, `research.vu.nl` 1, `www.studietruschi.org` 1, `escholarship.org` 1, `www.ebsco.com` 1, `helios.eie.gr` 1. `doi.org` itself resolves; the 403 is the publisher's page behind it (JSTOR, Cambridge, Brill, De Gruyter, Wiley and the like refuse non-browser clients), so the identifier is fine.

### 4.5 Landing pages

**174 URLs** (374 citations on 187 cards) open a book's catalogue page rather than the page cited: 166 archive.org `details/` pages and 8 Project Gutenberg `ebooks/N` pages. The citation's page number is in its label, so the claim is checkable, but only by opening the whole book; in the §5 sample every row cited to one of them stayed **unconfirmed** for that reason. A `details/<id>/page/<n>/` link (archive.org) or the HTML file's anchor (Gutenberg) would land on the page.

### 4.6 BCE years cited only to an ancient author

The task asked for a list of BCE years whose only citation (as `dateLineCites` derives it) is an ancient author. There are **52 rows on 45 cards**; 10 of them already say in the row that the year is the tradition's ("by Dionysius's tradition", "per Livy"), which is the house way of stating a traditional date. The rest give a bare year on an ancient author's word alone. That is not wrong in itself — for the early Republic Livy and Dionysius *are* the evidence — but the Rome chronology doc asks that a date resting on tradition say so, and a modern handbook beside the ancient author would show the year is the accepted one.

| card | row | value | cited to |
|---|---|---|---|
| `rm-032` | Gravisca colony | 181 BCE | Livy, History of Rome 40.29 |
| `rm-045` | Tarquin king | 614 BCE, by Dionysius's tradition | Dionysius of Halicarnassus, Roman Antiqu |
| `rm-046` | Also dated | 751 – 507 BCE, by Dionysius | Dionysius of Halicarnassus, Roman Antiqu |
| `rm-051` | Burnt | 38 BCE, during a rite | Cassius Dio, Roman History 48.43 |
| `rm-051` | Burnt again | 12 BCE | Cassius Dio, Roman History 54.29 |
| `rm-060` | Founded Rome | 753 BCE, by Varro's reckoning | Velleius Paterculus, Roman History 1.8,  |
| `rm-061` | Books burnt | 181 BCE | Plutarch, Numa, in The Parallel Lives, t |
| `rm-063` | Reigned | 672 – 640 BCE, by tradition | Livy, Livy, vol. 1, Books I and II, tran; Dionysius of Halicarnassus, Roman Antiqu |
| `rm-064` | Set in | Tullus's reign, 672 – 640 BCE, by tradition | Livy, Livy, vol. 1, Books I and II, tran |
| `rm-065` | Made king | 638 BCE, by Dionysius's tradition | Dionysius of Halicarnassus, Roman Antiqu; Livy, Livy, vol. 1, Books I and II, tran |
| `rm-069` | Reigned | 578 – 534 BCE, by tradition | Livy, Livy, vol. 1, Books I and II, tran; Dionysius of Halicarnassus, Roman Antiqu; Dionysius of Halicarnassus, Roman Antiqu |
| `rm-069` | Also dated | 576 BCE, accession, in Dionysius | Livy, Livy, vol. 1, Books I and II, tran; Dionysius of Halicarnassus, Roman Antiqu; Dionysius of Halicarnassus, Roman Antiqu |
| `rm-073` | Augustus's first | 28 BCE, 4,063,000 citizens | Augustus, Res Gestae Divi Augusti 8, Loe |
| `rm-074` | Reigned | 532 – 507 BCE, in Dionysius | Dionysius of Halicarnassus, Roman Antiqu; Dionysius of Halicarnassus, Roman Antiqu |
| `rm-081` | Last trace | 63 BCE, lictors standing in | Cicero, De Lege Agraria 2.26–31, in Pro  |
| `rm-084` | Traditional | 753 – 717 BCE, under Romulus | Livy, Livy, vol. 1, Books I and II, tran |
| `rm-091` | Conventional end | 27 BCE, Octavian named Augustus | Augustus, Res Gestae Divi Augusti 34, Lo |
| `rm-103` | First chosen | 494 BCE, by tradition | Livy, The History of Rome 2.33 |
| `rm-103` | Ten tribunes | 457 BCE, by tradition | Livy, The History of Rome 3.30 |
| `rm-144` | First at Capua | 318 BCE | Livy, The History of Rome, vol. 4, Books |
| `rm-144` | Capua made one | 211 BCE | Livy, The History of Rome, vol. 7, Books |
| `rm-158` | Ciminian forest | 310 BCE | Livy, From the Founding of the City, vol |
| `rm-162` | Telamon won | 225 BCE | Polybius, The Histories, book 2, in vol. |
| `rm-170` | Manpower count | 225 BCE, 700,000 foot, per Polybius | Polybius, Histories 2.23 |
| `rm-176` | Paullus's | 167 BCE, over three days | Plutarch, Life of Aemilius Paulus 16–35, |
| `rm-209` | Start | 218 BCE | Polybius, The Histories 3.1–3.33 and 3.1 |
| `rm-209` | End | 201 BCE | Polybius, The Histories 3.1–3.33 and 3.1 |
| `rm-220` | Rome's response | 216 BCE | Polybius, The Histories 6.58; Gaius Stern, “Regulus, Hannibal, and Why |
| `rm-252` | Death | 160 BCE | Polybius, The Histories 31.22–30; Plutarch, Aemilius Paulus 2–6, 10–11, 22 |
| `rm-281` | Birth | c. 163 BCE | Plutarch, Tiberius Gracchus 1–15 |
| `rm-281` | Quaestor | 137 BCE, at Numantia | Plutarch, Tiberius Gracchus 1–15 |
| `rm-291` | Gracchan laws | 133 – 123 BCE | Cicero, Pro Sestio 96–104, in The Speech |
| `rm-326` | Birth | c. 115 BCE | Plutarch, Crassus 1–7 |
| `rm-358` | Held | 52 BCE | Cassius Dio, Roman History 40.46–51, tra |
| `rm-387` | Date | 2 September 31 BCE | Cassius Dio, Roman History 51.1, in Dio' |
| `rm-391` | Princeps senatus | 28 BCE – 14 CE | Cassius Dio, Roman History 53.1, in Dio' |
| `rm-394` | Granted | 23 BCE | Cassius Dio, Roman History 53.32 |
| `rm-413` | Consul | 9 BCE | Cassius Dio, Roman History 55.1–2, trans |
| `rm-531` | Salaried from | 27 BCE | Cassius Dio, Roman History 53.15, in Dio |
| `rm-645` | First cohorts | 206 BCE, at Ilipa | Polybius, The Histories 11.23 |
| `rm-646` | Terms fixed | 13 BCE, 16 years' service | Cassius Dio, Roman History 54.25 and 55. |
| `rm-648` | Oath reformed | 216 BCE | Livy, The History of Rome 22.38; Polybius, The Histories 6.21 |
| `rm-664` | Others dropped | 104 BCE, by Marius | Pliny the Elder, Natural History 10.16,  |
| `rm-666` | Model taken | 275 BCE, from Pyrrhus | Frontinus, Stratagems 4.1.14 |
| `rm-759` | To the people | 22 BCE | Cassius Dio, Roman History 52.42, 53.12, |
| `rm-767` | Pompey's command | 57 BCE, for 5 years | Cicero, Letters to Atticus 4.1, in The L |
| `rm-767` | Augustus acted | 22 BCE, in great scarcity | Augustus, Res Gestae Divi Augusti 5, tra |
| `rm-793` | First divorce | 235 or 231 BCE, by tradition | Aulus Gellius, Attic Nights 4.3.1–2, tra; Aulus Gellius, Attic Nights 17.21.44, tr |
| `rm-815` | Roll cut | 46 BCE, 320,000 to 150,000 | Suetonius, The Life of Julius Caesar 41, |
| `rm-896` | Augustus elected | 6 March 12 BCE | Augustus, Res Gestae Divi Augusti 10, tr |
| `rm-942` | First letters | 68 BCE | Cornelius Nepos, Atticus 13, 16, in Luci; Cicero, Letters to Atticus, vol. 1, intr |
| `rm-947` | Named | 50 BCE, from a joke of Cicero's | Cicero, Letters to Atticus 7.2.1 |

Uncited data-section rows (no source at all, as `dateLineCites` derives it, and no `dateCites` override): **200 rows on 168 cards** — each a `D.uncited-row` finding in §2.

## 5. The source sample: 30 cards, every data-section row

**The draw.** Six cards per difficulty, from a linear congruential generator seeded with **`20261220`** (`s = (s × 1103515245 + 12345) mod
2³¹`, index `s mod n`, pools sorted by id, repeats skipped): d1 `rm-179` `rm-427` `rm-430` `rm-446` `rm-475` `rm-868` · d2 `rm-002`
`rm-048` `rm-073` `rm-583` `rm-670` `rm-953` · d3 `rm-142` `rm-295` `rm-331` `rm-346` `rm-768` `rm-936` · d4 `rm-093` `rm-440` `rm-527`
`rm-610` `rm-684` `rm-723` · d5 `rm-571` `rm-792` `rm-827` `rm-846` `rm-863` `rm-923`.

**The method.** For each card the row's markers were computed exactly as the page computes them (`dateLineCites`, sliced from `app.js`), and
the URLs of the sources those markers point at were fetched once each (115 URLs; PDFs through `pdftotext`). Each row's figures and proper
names were looked for in the text of its own sources; every row with a token missing was then read by hand. LacusCurtius
(`penelope.uchicago.edu`) answers HTTPS with an expired certificate (§4), so its pages were read over plain HTTP — the same text, but a reader's
browser warns on the link as cited. 121 rows on 30 cards. A "found" token is a loose match (the figure is on the page), not proof the page
states the row in so many words.

**The result.** 96 rows had every figure and name on a cited page, or were confirmed by reading (`rm-179` "1962 – 65" against "1962–5";
`rm-048` "the Palatine and the Capitoline" against Strabo's "Palatium" and "Capitolium"; `rm-953` "Tomis" against "Tomi"). **One row is
contradicted by its source** and the rest could not be confirmed:

| card | row | what the cited page says, or why it could not be confirmed |
|---|---|---|
| `rm-953` Ovid | Birth, 20 March 43 BCE, Sulmo | **contradicted:** the cited Harper's entry (Perseus) says "born March 21, B.C. 43, at Sulmo" — the row needs a source that gives 20 March, or the other date |
| `rm-475` Colosseum | Seating, c. 45,000 with 5,000 standing | not on the cited Platner–Ashby page (LacusCurtius) — **unconfirmed** |
| `rm-475` | Begun c. 70 CE | Suetonius gives no year; the ISPRS paper (source 8) states none on its landing text — **unconfirmed** |
| `rm-048` Palatine settlement | Settlement grows, c. 1000 – 800 BCE | the PLOS paper gives subphases 1050–950, 950–880, 880–800 and 800–725 BCE, not this range — **unconfirmed** as written |
| `rm-142` Latin War | Battles: Veseris, Trifanum, Pedum and the Astura | the Livy URL opens one chapter (Veseris only); the other battles are in later chapters — **unconfirmed on the page cited** |
| `rm-936` Plautus | Dated plays 200 – 191 BCE; Death 184 BCE | both sources are Project Gutenberg catalogue pages (`ebooks/16564`, `ebooks/9776`), not the text — **unconfirmed** |
| `rm-768` Roman Syria | Divided, c. 198 CE | source 8, `doi.org/10.61826/ig.vi17.437`, answers 404 (§4) — **unconfirmed**; the DOI is registered, but the journal page it points to answers 404 |
| `rm-684` adlocutio | Valentinian I, chosen at a tribunal, Nicaea | an archive.org `details` page (catalogue record) for Ammianus — **unconfirmed** |
| `rm-571` capitatio-iugatio | Indiction cycle, 15 years, from 312 CE | an archive.org `details` page — **unconfirmed** |
| `rm-179` Latin | Earliest text, c. 7th century BCE | source 4 (Vatican Library Spotlight) did not answer on two tries; source 5 was read — **partly unconfirmed** |
| `rm-430`, `rm-346`, `rm-440`, `rm-868`, `rm-792` | Invaded Britain 43 CE; Birth c. 92 BCE; Birth 1 CE; Usual combat; Gift called the dos | **uncited**: no background sentence vouches for the row, so it renders with no marker (`D.uncited-row`); `rm-346`'s and `rm-440`'s birth years are also missing from the background (`D.not-in-prose`) |
| `rm-073`, `rm-093`, `rm-142`, `rm-331`, `rm-583`, `rm-936` | BCE years cited to Livy, Dionysius, the *Res Gestae* or Plutarch only | an ancient text cannot state a BCE year; on these rows a modern source among the markers carries it, except `rm-073`'s "28 BCE, 4,063,000 citizens" (*Res Gestae* 8 only, `D.ancient-only`) |

**What the sample says about the whole collection (not measured card by card):**
- **LacusCurtius is cited on half the cards.** 427 distinct URLs, 963 citations on 493 cards (`penelope.uchicago.edu`) serve an expired certificate since 20
  Dec 2026 (§4). The pages are there over HTTP; whether to wait for the host or to rewrite the links is a decision (§6).
- **Landing pages cited as if they were the text.** archive.org `details/` URLs, Project Gutenberg `ebooks/<n>` catalogue pages and DOIs that
  resolve to an abstract page cannot show the cited claim without a second click. Pointing each at the text (`/stream/…_djvu.txt`, the HTML
  file, the PDF) would make them checkable.
- **A day in the data section that the background never states** is the commonest data-section fault: 39 cards carry a day of the month
  ("23 October 42 BCE") whose prose says only the year, so the row's day is cited to a sentence that does not give it.

## 6. Needs a human decision

### Wikipedia links (`.claude/wiki-links.json`; none edited, Wikipedia not fetched)

Every rm entry's status was read; the 125 marked `redirect-broader` or `section-redirect` and the 29 marked `disambiguation` were read against
the card. Most redirects are honest (comitia centuriata → Centuriate assembly, Via Appia → Appian Way). These look wrong or too broad:

| card | answer | linked article | the doubt |
|---|---|---|---|
| `rm-356` | Carrhae (the battle, 53 BCE) | Harran | the modern town; the glossary itself links "Carrhae" to `Battle_of_Carrhae` — **likely wrong** |
| `rm-154` | Caudine Forks (the pass and the surrender of 321 BCE) | Valle Caudina | a modern valley article — **likely wrong** |
| `rm-124` | Gallic sack of Rome | Battle of the Allia | the battle before the sack; the glossary has `Sack_of_Rome_(390_BC)` — **likely wrong** |
| `rm-878` | circus factions | Demes in the Byzantine Empire | the later, Byzantine form only |
| `rm-881` | pantomimus | Mime artist | a modern profession article |
| `rm-372` | will of Julius Caesar | Assassination of Julius Caesar | broader; the glossary has `Will_of_Julius_Caesar` |
| `rm-283` | Gracchan land commission | Lex Sempronia agraria | the law, not the board |
| `rm-120` | siege of Veii | Battle of Veii | plausible redirect — check |
| `rm-415` | Divus Augustus | Roman imperial cult | broad |
| `rm-808`, `rm-805` | libertus, verna | Slavery in ancient Rome | broad; the glossary has `Libertus` |
| `rm-814` | salutatio | Patronage in ancient Rome | broad |
| `rm-899` | auspices | Augury | the glossary has a separate `Auspices` |
| `rm-931` | Golden Age of Latin literature | Classical Latin | the language, not the literary period |
| `rm-606` | Theodosian decrees | Persecution of pagans under Theodosius I | a slanted redirect; acceptable? |

**193 cards have no link** (§1 `F.no-wiki`). Many answers are Latin terms or descriptive phrases with no article. But 29 are marked
`disambiguation` where the glossary's own key names the article, so the resolver very probably stopped one step short (all **unconfirmed**):
`rm-353` Alesia (glossary `Siege_of_Alesia`), `rm-305` Social War (`Social_War_(91–87_BCE)`), `rm-239` Philip V (`Philip_V_of_Macedon`),
`rm-252` Lucius Aemilius Paullus (`Lucius_Aemilius_Paullus_Macedonicus`), `rm-302` Saturninus (`Lucius_Appuleius_Saturninus`), `rm-314`
Cinna (`Lucius_Cornelius_Cinna`), `rm-216` Quintus Fabius Maximus (`Quintus_Fabius_Maximus`), `rm-361` Battle of Dyrrhachium, `rm-424` Macro
(`Naevius_Sutorius_Macro`), `rm-462` Titus Flavius Sabinus, `rm-484` Agricola (`Gnaeus_Julius_Agricola`), `rm-019` Veneti, `rm-163` Tarentum,
`rm-197` siege of Lilybaeum, `rm-206` New Carthage, `rm-222` siege of Syracuse, `rm-900` Spurinna (`Spurinna_(haruspex)`), `rm-652` ala
(`Ala_(Roman_cavalry_unit)`), `rm-672` testudo (`Testudo_formation`), and the Latin common nouns `rm-663` signum, `rm-785` Seres, `rm-787`
familia, `rm-794` matrona, `rm-817` tunica, `rm-820` convivium, `rm-821` medicus, `rm-840` hora, `rm-871` munus, `rm-889` pulvinar. The 130
`none` entries are mostly Latin terms; a thread with `docs/wikipedia-links-audit.md` decides each.

### Dates

- **The parser (`cardYears`, in `app.js`), not the cards.** It reads "17 September 14 – 16 March 37 CE" as 37 alone (34 reign rows: Tiberius,
  Caligula, Nero, Galba, Titus, Nerva, Trajan, Hadrian, Antoninus Pius, Marcus Aurelius, Commodus, Septimius Severus, Caracalla, Elagabalus,
  Severus Alexander, Philip, Valerian, Diocletian, Galerius, Constantine, Licinius, Constantine II, Constantius II, Julian, Valentinian I,
  Theodosius I, Arcadius, Leo I, Romulus Augustulus and others); it reads "319 or 318 BCE" as the later year (38 rows), which moves the sort
  year of 20 cards by one to five years (`rm-164`, `rm-181`, `rm-204`, `rm-260`, `rm-263`, `rm-302`, `rm-310`, `rm-311`, `rm-324`, `rm-333`,
  `rm-382`, `rm-442`, `rm-443`, `rm-480`, `rm-519`, `rm-590`, `rm-691`, `rm-763`, `rm-793`, `rm-835`); and "late 40s CE" (`rm-758`) not at all.
  No order fault is hidden. A fix belongs in `cardYears` (an `app.js` change with its own test), or the rows are rewritten — decide which.
- **Century rows (7 cards, `D.century-only`).** The chronology's conventions say "a century alone yields no sort year" and ask for
  `c. 700 – 600 BCE`; the 19 Dec batches wrote "c. 7th century BCE", "late 4th century BCE", "early 2nd millennium BCE". Rewrite to a range, or
  rule that a row of the four tidbits may name a century.
- **`undatable` and a dated data section (11 cards, `F.ns-and-undatable`):** `rm-048`, `rm-049` and nine others carry the mark and a row that
  yields a year. Drop the mark, or the year.
- **Pins.** 192 cards have no `chronology-pins` row and 22 print a year their row lacks — nearly all the other half of an "or" pair ("814 or
  813 BCE" pinned as 813) or a modern excavation year. Decide whether the pins follow the data sections mechanically.
- **Days the background does not give** (39 cards): add the day to the background with its source, or drop it from the row.
- **The timeline field** of `rm-629` starts in 433, a year no sentence states, and `rm-355`'s in 55 BCE, which the data section does not carry.

### Unsourced or uncheckable claims

- The §5 rows marked *unconfirmed* and the one contradicted row (`rm-953`).
- 200 uncited data-section rows on 168 cards (`D.uncited-row`): a figure no sentence states stays uncited by design, and a fact row whose words
  no sentence names does too. Each wants its fact in the background with a marker, or out of the section.
- 52 BCE rows on 45 cards whose only sources are ancient authors (`D.ancient-only`); 12 of them are traditional dates ("by tradition", "by
  Varro's reckoning"), where the ancient author is the right source for the reckoning but a modern source should carry the BCE conversion.
- **LacusCurtius over HTTPS.** 427 URLs, 963 citations on 493 cards, fail certificate verification since the host's certificate ran out on
  19 Dec 2026 (§4.2); every page answers over `http://`. Either wait for the host to renew it (nothing to do, and the links come back by
  themselves), or rewrite the scheme to `http://`, which would also need the citation checkers to accept it. The audit recommends waiting a
  week and curling again before deciding.
- The two `G.date` leads: `rm-250` Perseus's row reaches the mythical Perseus's entry (`Perseus_(mythology)`), a wrong key for the king of
  Macedon; `rm-627` Vandal Kingdom (the entry dates it 435 – 534 CE, the card another span).

### Style and policy

- **The glossary senses** (§3): fix the systemic ones once in the linker or the glossary (an alias, a sense rule, a narrower key: `Hispania`,
  `Roman_Syria`, `Roman_Britain`, `Ancient_Greece`, `Roman_Senate`), or card by card in `GLOSS_OFF_CARD`. Several wrong keys come from other
  collections' entries matching ordinary words site-wide (`Chōnin` "townspeople", `Referendum` "plebiscite", `Dominion` "dominion",
  `Augusta`, `Concord`, `Juba`, and `Richmond`, which sends the excavator Richmond on `rm-486` to the Virginian city) — a fix in the linker helps every collection.
- **Picture originals (48 cards).** The rule allows the original only for a file under 960 px; this audit did not query Commons for widths
  (Wikimedia's shared rate limit). Seven pictures are 500 px thumbnails (`rm-009`, `027`, `031`, `036`, `074`, `191`, `249`) — allowed only if
  the file is that small. 69 pictures are on `thumb.wikimedia.org`, the rest on `upload.wikimedia.org`; both serve.
- **`locator.plain`.** 108 concept, institution, title or practice cards have a locator that is not `plain`; the Greece audit could not confirm
  that rule either (`docs/map-cards.md` defines `plain` as a per-card colour choice), so it is not listed per card here.
- **Example tables cite per row, not per cell.** 66 tables put one marker at the end of each row; the Greece audit's per-cell rule would flag
  them all. Only `rm-022`, with 11 rows and no marker in them, is listed.

## 7. A suggested order for the fix threads

1. **Cheap, mechanical, card-only (one thread, all batches):** `S.dead-link` (§4), `S.contradicts` (`rm-953`), `I.duplicate` (`rm-210`),
   `L.missing` (27), `B.length` (2), `B.sentence-length` (8), `I.caption-source` (4), `X.spelling` (2), `N.number-word` (149 cards; fix the
   words — the ledger then goes down). `add-card.js --replace` refuses no new fault, so each is one patch.
2. **Glossary senses (one thread, after the §6 decision):** the many-card keys first (`Romani_people`, `RMS_Lusitania`, `Chōnin`, `Socrates`,
   `Referendum`, `State_of_Palestine`, `Dominion`, `Augusta`), then the one-offs, then the systemic modern states. Re-dump with the Playwright
   script to prove each is gone; several are site-wide linker fixes that help other collections too.
3. **Dates (batch by batch, with `docs/rome-chronology.md` open):** the parser decision first (it changes no card), then `D.century-only` (7),
   `F.ns-and-undatable` (11), `D.not-in-prose` (153 cards — days, birth years, counts), `D.uncited-row` (168 cards), the pins sync.
4. **Sources (batch by batch, 25 cards at a time — the batches in §2):** `S.unreferenced` (221 cards: point a marker at the source or drop it,
   keeping the bar), `S.chip?` (176 leads), `D.ancient-only` (45 cards), landing pages → the text, and the LacusCurtius decision. Curl every URL a
   batch touches.
5. **Links:** the Wikipedia decisions in §6, then the `disambiguation` entries.
6. **Coverage, last and largest:** tables for difficulty 3–5 (825 cards) and `rm-053`, pictures (438 without one), `places` ids (509),
   locators where there is somewhere to stand (398 without one), quotations (217 without one).

Each fix thread appends a ledger entry to `docs/rome-refinement-audit.md` as before; this file is a snapshot and is not kept current.
