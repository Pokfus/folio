# World History — the full audit of all 1,000 cards (Dec 2026)

**Report only.** Nothing on any card, in the glossary, in `app.js`, `CLAUDE.md`, `changelog.js` or `docs/README.md` was changed by
this audit; this file is the only thing it wrote. It is the work list for later fix threads, batch by batch, on the model of
`docs/greece-full-audit.md` (same sections, same finding format). It complements `docs/wh-refinement-audit.md` (the rules and the
Oct 2026 ledger) and `docs/wh-chronology.md`, and does not repeat their reasoning.

**Worked off, December 2026.** Every batch below has since been through the combined audit, card by card; the results are in
`wh-001-100.md` to `wh-901-1000.md` in this folder. Read this file as the state of 20 December 2026, not as a list of open work.

**What the Greece audit's "Fixed since" taught this one.** Its dead and withdrawn links were real; its server errors and "no answer"
links stayed *unconfirmed* on a second day, so they are listed here, not counted as faults. Its landing-page citations resolved and were
left alone, so they are listed as a decision (§6), not as faults. Its picture-width finding was settled by accepting any standard Commons
thumbnail (960, 1280 or 1920 px): **1280 and 1920 px are not findings here**; a full-size original, a 500 px thumbnail or a picture off
Commons is. Its D.order hits on "307/06", "October 336 – June 323" and "4 April 431 – … 404 BCE" were the parser, not the cards, so this
audit ran its own order parser and lists the rows `cardYears` reads differently as a tool note (§6). Its systemic glossary senses
were fixed once in the linker, not card by card, so §3 groups them the same way.

**Measured on 20 Dec 2026** against `main` at `6e597fa` (the branch had no other commit). Difficulty totals: **d1 248 · d2 346 · d3 306 ·
d4 87 · d5 13**. The whole collection went through the Oct 2026 refinement (`docs/wh-refinement-audit.md`) and every data section was
rewritten to the four-tidbits rule on 2026-12-19 (`docs/date-lines.md`), so most of the mechanical rules are already clean; what remains is
mostly sources, pictures, glossary senses and a few data-section rows.

**How to read a finding.** Each is one line under its card: the rule in code type, then what is wrong. A finding marked *unconfirmed* is
a lead the audit could not settle; never "fix" one without checking it. A rule ending in `?` is a lead by design. A finding the audit
judged to be the checker's mistake says **checker false positive** and is not a card fault. Nothing here is a proposed text: a fix
thread researches and sources its own correction.

## 0. What was run

| check | result for the `wh-` cards |
|---|---|
| `node .claude/wh-audit.js --all` | 1000 cards, 155 with no finding. Counts per rule and difficulty in §1. `D.order`, `D.pin`, `D.era`, `D.c-in-range`, `D.label`, `D.rows`, `D.sort`, `Q.*` (every question rule) report **0** wh cards. `W.count` (801 cards with no Think-it-through questions) is the retired extras rule and is ignored, as in the Greece audit; the 199 cards that still carry `why` are measured by `W.length` and `W.overlap-high`. |
| `node .claude/check-cards.js --prefix=wh-` | 6 violations. `scholar-in-question` 5 — **all checker false positives**: "Shaft Scene" (`wh-077`, a scene at Lascaux), "Reviving Confucian" (`wh-533`), "David Livingstone" (`wh-739`, the explorer, named for what he did, which the rule allows), "Glasgow University" (`wh-780`), "Supreme Court" (`wh-817`). `over-cited` 1: `wh-004`, the Australian Museum in 3 of 26 sources. Notes: `one-institution` 19 (the `S.modern-cap` set), `no-picture` 201 (the `I.none` set). |
| `node .claude/check-style.js` | 42 findings in `data-extra/wh.js` and 9 in `data.js` that belong to wh cards, attributed to cards by their text (§1 rows `Y.`). The 11 `number-word` hits are all inside verbatim quotations (Herodotus, Xenophon, Livy, Ibn Battuta…) or the proper name "Thirty-Eight Years' War" (`wh-646`): exempt, **checker false positive**. The 3 `era BC` hits in `data.js` are in other collections' fields. |
| `node .claude/check-questions.js` | all question rules pass |
| `node .claude/house-numbers.js` (`--check` clean against the ledger) | **132 wh cards** carry a number from 11 up in words (`N.number-word`); **0** carry a translator in `quote.cite`. |
| `node .claude/scholar-names.js --list` | 0 cards site-wide name a modern scholar in a background (so 0 wh) |
| `node .claude/check-cite-authors.js --prefix=wh-` | 1,122 citations with a checkable record, 3 records unavailable, 8 to check by eye: **5 given names differ from the PMC record** (`S.author-name`, §2); the other 3 are a curly apostrophe (`wh-070`, `wh-071`, L’Engle) and a short form (Tim for Timothy) |
| `node .claude/check-question-data.js --prefix=wh-` | 192 cards whose question shares a word with the data section — leads, nearly all one generic word ("tool", "stone", "fossil"); not listed per card |
| `node .claude/source-audit.js` | 2 wh cards below their source bar: `wh-324` Pericles and `wh-403` *The Art of War*, 8 of 9 (the `S.bar` set) |
| `node .claude/apply-wiki-links.js --check` | fails site-wide on 40 `jp-` cards with no entry; **no wh line** |
| `node .claude/migrate-places.js --check`, `atlas-build/build-card-places.js --check` | in step |
| `node .claude/test-card-plans.js`, `node .claude/test-date-cites.js` | 580 and 10 passed, 0 failed |
| data sections (this audit's script over `cardYears` and `dateLineCites`, sliced from `app.js`) | an order parser that understands split years, month ranges and "years ago"/BP; every figure looked for in the card's own background; places on birth and death rows; the rows `dateLineCites` cannot cite; the BCE and pre-1500 years whose derived markers point only at an ancient or primary author. §1 rows `D.` |
| field coverage (one `loadCards()` script) | §1 rows `F.` |
| glossary auto-links (one Playwright page, 900 px, every wh card) | **18,827 links** dumped as [surface, key, where]: 14,255 in backgrounds, 3,548 in Think-it-through answers, 658 in Overviews, 363 in example tables, 3 in family trees. The old card's nodes were marked before each hash change and only the new card's links were read (a first run without that read each card's links twice, the old card lingering during the transition, and was discarded). Wrong senses in §3 and per card (`G.sense`). |
| every distinct source URL curled once (7,768 URLs in 9,313 citations), failures retried once later | §4 |
| 30-card source sample (seed `20261220`) | §5 |

**Checker false positives to fix in the tool, not on cards:** the 5 `scholar-in-question` hits above; the 11 `check-style` number words
above; 4 of the 11 `I.duplicate` hits (`wh-122`, `wh-217`, `wh-272`, `wh-767`), where the checker matched the generic name
"1920px-thumbnail.jpg" that Commons gives every long file name (the files differ); 22 `D.not-in-prose` years that the background gives as a
century, which `docs/wh-chronology.md` tells the data section to write as a range ("13th century" → `c. 1200 – 1300`), listed per card as
`D.not-in-prose (century)`; the 3 `check-style` `title-plain` hits inside data-section values (`wh-399`, `wh-401`) and a `quote.cite`
(`wh-403`), where a value cannot carry `<i>`; one `D.ancient-only` lead dropped because `check-cards.js`'s `ANCIENT` list matched the
modern co-author "Aristotle Kakaliagos" (`wh-686`).

## 1. Summary — cards with each finding, by difficulty

Each cell counts **cards**, not findings (a card with two `S.modern-cap` lines counts once). Rows marked *(coverage)* count cards
missing a field the collection does not yet require everywhere; they are not faults. Rows the audit judged checker false positives say so.

| rule | what it means | d1 | d2 | d3 | d4 | d5 | all |
|---|---|--:|--:|--:|--:|--:|--:|
| `B.length` | background outside 270–330 words | 0 | 2 | 1 | 0 | 0 | 3 |
| `B.sentence-length` | mean sentence length over the cap | 10 | 0 | 0 | 0 | 0 | 10 |
| `B.shape` | background not split 5 + 5 sentences | 3 | 0 | 0 | 0 | 0 | 3 |
| `C.over-cited` | one institution in 3 or more sources (check-cards FAIL) | 1 | 0 | 0 | 0 | 0 | 1 |
| `C.scholar-in-question` | check-cards reads a capitalised pair in the question as a modern scholar (all 5 are checker false positives, §0) | 2 | 1 | 2 | 0 | 0 | 5 |
| `D.ancient-only` | a BCE or pre-1500 data-section year whose derived markers point only at an ancient or primary author | 5 | 2 | 3 | 0 | 0 | 10 |
| `D.fig-not-in-prose` | a data-section figure (not a year) the background never states — this audit's check | 2 | 6 | 1 | 0 | 0 | 9 |
| `D.not-in-prose` | a data-section year the background never states (wh-audit) | 12 | 15 | 7 | 1 | 0 | 35 |
| `D.not-in-prose (century)` | wh-audit reads a century or millennium in a row as a year the background lacks, though the background names the century (checker false positive) | 8 | 6 | 6 | 1 | 1 | 22 |
| `D.order` | data-section rows not in chronological order (this audit's parser) | 0 | 1 | 1 | 0 | 0 | 2 |
| `D.place` | a place on a birth or death row the background never names | 2 | 0 | 0 | 0 | 0 | 2 |
| `D.uncited` | a data-section row with a figure that no background sentence or source title vouches for, so it prints with no marker | 23 | 30 | 17 | 4 | 1 | 75 |
| `D.unreadable` | a row written as a century or millennium alone: no sort year | 0 | 0 | 2 | 1 | 0 | 3 |
| `F.no-locator` | no locator at all (coverage) | 77 | 147 | 151 | 33 | 6 | 414 |
| `F.no-pin-row` | a data section but no row in `chronology-pins` | 6 | 13 | 6 | 0 | 0 | 25 |
| `F.no-places` | no Atlas `places` id (coverage) | 118 | 172 | 174 | 53 | 9 | 526 |
| `F.no-quote` | no quotation (coverage) | 163 | 293 | 274 | 85 | 13 | 828 |
| `F.no-table` | no example table (coverage; 18 cards have one) | 230 | 346 | 306 | 87 | 13 | 982 |
| `F.no-timeline` | no card timeline (coverage; only events, periods, wars and rulers take one) | 181 | 215 | 223 | 81 | 11 | 711 |
| `F.no-wiki` | no Wikipedia link (coverage; often an answer with no dedicated article) | 0 | 11 | 18 | 7 | 1 | 37 |
| `F.picture-original` | picture `src` is the full-size original, not a thumbnail | 27 | 32 | 22 | 6 | 2 | 89 |
| `F.picture-other` | picture `src` is a 500 px thumbnail or not on Commons | 4 | 2 | 9 | 3 | 1 | 19 |
| `F.undatable` | marked `undatable` (as intended; still carries a data section of facts) | 39 | 60 | 34 | 5 | 1 | 139 |
| `F.why` | carries Think-it-through questions (`why`), measured by W.* | 21 | 39 | 78 | 50 | 11 | 199 |
| `G.date` | the answer's glossary entry and the data section share no figure (lead) | 0 | 7 | 2 | 0 | 0 | 9 |
| `G.sense` | a glossary auto-link in the wrong sense (one card) | 8 | 18 | 11 | 4 | 1 | 42 |
| `G.sense (systemic)` | a glossary auto-link in the wrong sense that recurs across the collection | 27 | 45 | 45 | 8 | 1 | 126 |
| `I.caption-source` | the picture description names its source | 1 | 0 | 0 | 0 | 0 | 1 |
| `I.duplicate` | the picture is also on another card | 3 | 2 | 2 | 0 | 0 | 7 |
| `I.duplicate (false positive)` | the checker matched a generic thumbnail name (checker false positive) | 1 | 1 | 1 | 1 | 0 | 4 |
| `I.none` | no picture | 57 | 97 | 43 | 1 | 3 | 201 |
| `L.missing` | a place, building, battle, fossil or state card with no locator | 2 | 2 | 2 | 0 | 0 | 6 |
| `N.number-word` | a number from 11 up written in words (house-numbers.js) | 32 | 50 | 40 | 9 | 1 | 132 |
| `S.author-name` | a cited author whose given name differs from the record at the cited source (check-cite-authors) | 0 | 2 | 2 | 0 | 1 | 5 |
| `S.bar` | fewer sources than the difficulty's bar | 2 | 0 | 0 | 0 | 0 | 2 |
| `S.chip?` | a source that may be non-English with no language chip (lead) | 0 | 3 | 6 | 4 | 1 | 14 |
| `S.dead-link` | a cited URL that is gone (404 or 410) | 1 | 5 | 6 | 3 | 0 | 15 |
| `S.lang-cap` | two sources in one non-English language | 1 | 0 | 0 | 0 | 0 | 1 |
| `S.modern-cap` | one modern author or institution in more than 2 sources | 1 | 6 | 7 | 4 | 1 | 19 |
| `S.unreferenced` | a source that no marker points at | 98 | 94 | 57 | 8 | 0 | 257 |
| `W.length` | a Think-it-through answer over 120 words | 0 | 1 | 1 | 1 | 0 | 3 |
| `W.overlap-high` | a Think-it-through answer sharing ≥25% of its 4-grams with the background | 0 | 1 | 2 | 1 | 0 | 4 |
| `Y.centuries-numeral` | a count of centuries written as a numeral (check-style rule 6) | 0 | 1 | 0 | 0 | 0 | 1 |
| `Y.century-word` | a century or millennium written as a word (check-style rule 2) | 0 | 1 | 4 | 0 | 0 | 5 |
| `Y.number-word` | check-style rule 1 — all 11 hits are inside verbatim quotations or a proper name (exempt: checker false positive) | 3 | 6 | 2 | 0 | 0 | 11 |
| `Y.per-cent` | "per cent" / "percent" instead of % (check-style rule 7) | 1 | 1 | 1 | 0 | 1 | 4 |
| `Y.title-AMBIGUOUS` | check-style: a single-name title, person or book (report-only lead) | 3 | 2 | 3 | 0 | 0 | 8 |
| `Y.title-plain` | check-style: a title not italicised (lead; three are inside data-section values or a quote cite) | 3 | 1 | 0 | 0 | 0 | 4 |

## 2. Findings by card, in plan order (40 batches of 25)

Every card with a finding is listed with its answer and difficulty; a card with none is omitted. Under each batch, *coverage gaps* list the
cards missing a field the collection does not yet require everywhere (an example table, a locator off a place card, an Atlas `places` id) — a
gap is work for a later pass, not a fault in the card. Codes are those of §1; `G.sense (systemic)` marks a wrong sense §3 traces to one alias.

### Batch 1 — `wh-001`–`wh-025` (World · History / Human origins)

- **`wh-002`** Three-age system · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-003`** Stone Age · d1
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-004`** human evolution · d1
  - `S.modern-cap` smithsonian national museum of natural history in 9 sources (≤2)
  - `S.modern-cap` australian museum in 3 sources (≤2)
  - `C.over-cited` australian museum in 3 of 26 sources
- **`wh-005`** hominin · d3
  - `S.modern-cap` smithsonian national museum of natural history in 4 sources (≤2)
- **`wh-006`** Sahelanthropus · d4
  - `S.dead-link` source 13: https://www.scielo.org.za/pdf/sajs/v104n5-6/a0310406.pdf — 404
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-008`** Ardipithecus · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-009`** Australopithecus · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `S.modern-cap` smithsonian national museum of natural history in 3 sources (≤2)
- **`wh-010`** Lucy · d2
  - `F.picture-original` full-size original, not a thumbnail
  - `S.modern-cap` smithsonian national museum of natural history in 3 sources (≤2)
- **`wh-012`** Taung Child · d3
  - `L.missing` a fossil card with no locator
  - `S.modern-cap` smithsonian national museum of natural history in 4 sources (≤2)
- **`wh-013`** Paranthropus · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `S.modern-cap` smithsonian national museum of natural history in 4 sources (≤2)
- **`wh-014`** Lomekwi · d5
  - `S.modern-cap` smithsonian national museum of natural history in 3 sources (≤2)
- **`wh-016`** Oldowan · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-018`** Homo habilis · d2
  - `S.modern-cap` smithsonian national museum of natural history in 4 sources (≤2)
  - `W.overlap-high` answer 1 shares 25% of its 4-grams with the background (aim <25%)
- **`wh-019`** Homo erectus · d2
  - `S.modern-cap` smithsonian national museum of natural history in 3 sources (≤2)
- **`wh-020`** Homo ergaster · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the think-it-through: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `F.picture-original` full-size original, not a thumbnail
  - `S.modern-cap` smithsonian national museum of natural history in 4 sources (≤2)
  - `W.overlap-high` answer 2 shares 29% of its 4-grams with the background (aim <25%)
  - `W.overlap-high` answer 3 shares 33% of its 4-grams with the background (aim <25%)
- **`wh-021`** Turkana Boy · d3
  - `D.uncited` "Age at death: c. 8 – 9 years" — no background sentence or source title vouches for it, so it prints with no marker
  - `F.picture-original` full-size original, not a thumbnail
  - `S.modern-cap` smithsonian national museum of natural history in 3 sources (≤2)
- **`wh-022`** Out of Africa I · d3
  - `S.modern-cap` smithsonian national museum of natural history in 3 sources (≤2)
- **`wh-024`** Java Man · d3
  - `S.modern-cap` smithsonian national museum of natural history in 3 sources (≤2)
  - `W.overlap-high` answer 1 shares 33% of its 4-grams with the background (aim <25%)
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (23): 001, 002, 005, 006, 007, 008, 009, 010, 011, 012, 013, 014, 015, 016, 017, 018, 019, 020, 021, 022, 023, 024, 025
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (13): 002, 003, 005, 007, 009, 012, 013, 015, 016, 018, 019, 020, 022
  - no `places` id (20): 001, 002, 003, 004, 005, 006, 007, 008, 009, 012, 013, 014, 015, 016, 018, 019, 020, 021, 022, 024

### Batch 2 — `wh-026`–`wh-050` (World · History / Human origins)

- **`wh-027`** Acheulean · d3
  - `S.modern-cap` smithsonian national museum of natural history in 3 sources (≤2)
- **`wh-032`** Homo antecessor · d4
  - `S.chip?` may be non-English with no chip: Jackie Despriée et al., “Earliest Evidence of Human Occupations and Te
- **`wh-033`** Atapuerca Mountains · d4
  - `S.dead-link` source 10: https://www.eva.mpg.de/documents/Nature/Meyer_Mitochondrial_Nature_2014_1896606.pdf — 404
- **`wh-035`** Neanderthal · d1
  - `D.uncited` "Legacy: 1 – 4% of non-African DNA" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-037`** Mousterian · d4
  - `S.modern-cap` smithsonian national museum of natural history in 3 sources (≤2)
- **`wh-044`** Omo remains · d4
  - `S.modern-cap` smithsonian national museum of natural history in 3 sources (≤2)
- **`wh-046`** Palaeolithic · d2
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://collectionapi.metmuseum.org/api/collection/v1/iiif/754048/1814306/main-image
  - `S.modern-cap` smithsonian national museum of natural history in 4 sources (≤2)
- **`wh-048`** Middle Palaeolithic · d3
  - `G.sense (systemic)` "bison" → `American_bison` in the think-it-through: the Ice Age steppe bison of Europe and Beringia linked to the living American bison
  - `S.modern-cap` smithsonian national museum of natural history in 3 sources (≤2)
- **`wh-049`** Upper Palaeolithic · d3
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Venus_de_Brassempouy.jpg/500px-Venus_de_Brassempouy.jpg
  - `W.overlap-high` answer 1 shares 25% of its 4-grams with the background (aim <25%)
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (2): 029, 030
  - no example table (24): 026, 027, 028, 029, 030, 031, 032, 033, 034, 036, 037, 038, 039, 040, 041, 042, 043, 044, 045, 046, 047, 048, 049, 050
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (16): 027, 028, 029, 031, 032, 034, 036, 037, 038, 040, 045, 046, 047, 048, 049, 050
  - no `places` id (21): 027, 028, 029, 031, 032, 034, 035, 036, 037, 038, 040, 041, 042, 043, 044, 045, 046, 047, 048, 049, 050
  - no Wikipedia link (1): 031

### Batch 3 — `wh-051`–`wh-075` (World · History / The Palaeolithic)

- **`wh-052`** Last Glacial Period · d3
  - `S.dead-link` source 13: https://strati.ch/en/stratigraphic/eemian/weichselian — 404 (redirects to lexic.swissgeol.ch, which answers 404)
  - `G.sense (systemic)` "bison" → `American_bison` in the think-it-through: the Ice Age steppe bison of Europe and Beringia linked to the living American bison
- **`wh-053`** Last Glacial Maximum · d3
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Aridity_ice_age_vs_early_holocene_vs_modern.jpg/500px-Aridity_
- **`wh-054`** hunter-gatherer · d1
  - `N.number-word` number words from 11 up: Fourteen
- **`wh-056`** Late Stone Age · d3
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Pieza_foli%C3%A1cea_africana.jpg/500px-Pieza_foli%C3%A1cea_afr
- **`wh-057`** Ochre · d2
  - `W.length` answer 1 is 123 words (12–120)
  - `W.length` answer 2 is 121 words (12–120)
  - `S.author-name` PMC11447209: the citation names "Mahmoud M. Abdel-Azeem", the PMC record "Marwa M Abdel-Azeem" (check-cite-authors.js; verify on the article page)
- **`wh-060`** Aterian · d5
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/At%C3%A9rien_%28Djelfa%29.JPG/500px-At%C3%A9rien_%28Djelfa%29.
- **`wh-062`** shell beads · d3
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Shell_bead_necklace.webp/500px-Shell_bead_necklace.webp
  - `W.length` answer 1 is 121 words (12–120)
  - `S.author-name` PMC10599507: the citation names "Juliette Navas", the PMC record "Julien Navas"
- **`wh-063`** Palaeolithic burial · d3
  - `N.number-word` number words from 11 up: twelve
- **`wh-064`** Toba catastrophe theory · d4
  - `G.sense` "Stanley" → `Stanley,_Falkland_Islands` in the think-it-through: Stanley Ambrose (wh-064) and Stanley Baldwin (wh-915) linked to the Falklands capital
- **`wh-065`** Neanderthal extinction · d2
  - `D.uncited` "Legacy: 1 – 4% of non-African DNA" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-066`** Châtelperronian · d5
  - `S.chip?` may be non-English with no chip: Antoine Gicqueau et al., “Anatomically Modern Human in the Châtelperro
  - `S.author-name` PMC10403518: the citation names "Antoine Gicqueau", the PMC record "Arthur Gicqueau"
- **`wh-067`** Aurignacian · d4
  - `S.chip?` may be non-English with no chip: Édouard Lartet, “New Researches Respecting the Co-existence of Man wit
- **`wh-068`** Cro-Magnon · d2
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Cro-Magnon-male-skull.png/500px-Cro-Magnon-male-skull.png
  - `S.author-name` PMC7736346: the citation names "Antoine Mounier", the PMC record "Aurélien Mounier"
- **`wh-069`** Lion-man · d4
  - `W.length` answer 2 is 121 words (12–120)
- **`wh-070`** Gravettian · d4
  - `G.sense` "Pavlov" → `Ivan_Pavlov` in the think-it-through: Pavlov, the Moravian Upper Palaeolithic site, linked to the physiologist
- **`wh-071`** Venus figurines · d3
  - `S.dead-link` source 2: https://www.nhm.at/en/research/prehistory/research/venus-research — 404
- **`wh-072`** Venus of Willendorf · d3
  - `S.dead-link` source 2: https://www.nhm.at/en/research/prehistory/research/venus-research — 404
- **`wh-073`** Solutrean · d4
  - `G.sense` "newtons" → `Isaac_Newton` in the think-it-through: "100 newtons" (the unit of force) linked to Isaac Newton
  - `G.sense (systemic)` "touch" → `Somatosensory_system` in the abstract: "keep in touch" / "did not touch" (a verb) linked to the sense of touch
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Biface_feuille_de_laurier.JPG/500px-Biface_feuille_de_laurier.
- **`wh-074`** Magdalenian · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the think-it-through: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `G.sense (systemic)` "bison" → `American_bison` in the abstract: the Ice Age steppe bison of Europe and Beringia linked to the living American bison
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (22): 052, 053, 055, 056, 057, 058, 059, 060, 061, 062, 063, 064, 065, 066, 067, 068, 069, 070, 071, 072, 073, 074
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (16): 052, 053, 055, 056, 057, 060, 061, 062, 063, 065, 066, 067, 070, 071, 073, 074
  - no `places` id (22): 051, 052, 053, 054, 055, 056, 057, 059, 060, 061, 062, 063, 065, 066, 067, 069, 070, 071, 072, 073, 074, 075
  - no Wikipedia link (2): 064, 069
  - no chronology-pins row (has a data section) (1): 054

### Batch 4 — `wh-076`–`wh-100` (World · History / The Palaeolithic / Peopling the planet)

- **`wh-076`** Chauvet Cave · d3
  - `G.sense (systemic)` "bison" → `American_bison` in the think-it-through: the Ice Age steppe bison of Europe and Beringia linked to the living American bison
- **`wh-077`** Lascaux · d2
  - `G.sense (systemic)` "bison" → `American_bison` in the think-it-through: the Ice Age steppe bison of Europe and Beringia linked to the living American bison
  - `S.modern-cap` ministère de la culture in 7 sources (≤2)
  - `C.scholar-in-question` check-cards reads “Shaft Scene” in the question as a modern scholar
- **`wh-078`** Cave of Altamira · d3
  - `G.sense (systemic)` "bison" → `American_bison` in the think-it-through: the Ice Age steppe bison of Europe and Beringia linked to the living American bison
  - `N.number-word` number words from 11 up: twenty
- **`wh-089`** archaic human admixture · d4
  - `N.number-word` number words from 11 up: fourteen
- **`wh-092`** Sahul · d4
  - `S.dead-link` source 3: https://www.eva.mpg.de/documents/Nature/Malaspinas_Genomic_Nature_2016_2351078.pdf — 404
- **`wh-093`** Madjedbebe · d5
  - `N.number-word` number words from 11 up: twenty
- **`wh-097`** Beringia · d3
  - `G.sense (systemic)` "bison" → `American_bison` in the think-it-through: the Ice Age steppe bison of Europe and Beringia linked to the living American bison
- **`wh-099`** Monte Verde · d4
  - `S.chip?` may be non-English with no chip: Yan axel Gómez coutouly, “Un peuplement antérieur à 20 000 ans en Amér
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (2): 088, 093
  - no example table (23): 076, 077, 078, 079, 080, 081, 083, 085, 086, 087, 088, 089, 090, 091, 092, 093, 094, 095, 096, 097, 098, 099, 100
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (13): 079, 080, 081, 083, 085, 086, 088, 089, 090, 091, 095, 098, 100
  - no `places` id (18): 079, 080, 081, 082, 083, 084, 085, 086, 088, 089, 090, 091, 092, 093, 094, 095, 098, 100
  - no Wikipedia link (4): 080, 088, 089, 095
  - no chronology-pins row (has a data section) (1): 079

### Batch 5 — `wh-101`–`wh-125` (World · History / Peopling the planet / The Neolithic transition)

- **`wh-106`** Mesolithic · d3
  - `G.sense` "lime" → `Lime_(material)` in the think-it-through: the lime tree (linden) linked to lime the building material
- **`wh-107`** Epipalaeolithic · d5
  - `G.sense` "Geometric" → `Geometric_period` in the abstract: the Geometric Kebaran (a Levantine microlith industry) linked to Greek Geometric pottery
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `Y.per-cent` “…" data-fn="13"> Natufians had few cavities, 6.4 per cent of teeth, much like the first far…”
  - `Y.per-cent` “…6.4 per cent of teeth, much like the first farmers' 6.7 per cent. But…”
- **`wh-110`** Bhimbetka rock shelters · d3
  - `D.unreadable` "Last paintings": "6th – 7th century CE" (a century or millennium alone: no sort year)
- **`wh-111`** Neolithic · d2
  - `G.sense (systemic)` "millets" → `Millet_(Ottoman_Empire)` in the think-it-through: the grain linked to the Ottoman religious community
- **`wh-112`** Neolithic Revolution · d2
  - `Y.centuries-numeral` “…work and more violence as their town grew over nearly 12 centuries. Ye…”
- **`wh-113`** Holocene climatic optimum · d4
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/202006_KaufmanEtAl_Holocene_Temp_NH_Bond.png/500px-202006_Kauf
- **`wh-115`** Fertile Crescent · d2
  - `G.sense (systemic)` "Palestine" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
- **`wh-117`** domestication · d1
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-122`** Pre-Pottery Neolithic · d4
  - `I.duplicate (false positive)` the checker matched the generic thumbnail name "1920px-thumbnail.jpg" that Commons gives every long file name; the file is not on another card
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (24): 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 118, 119, 120, 121, 122, 123, 124, 125
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (14): 102, 104, 105, 106, 107, 111, 112, 113, 114, 118, 119, 120, 121, 122
  - no `places` id (18): 101, 102, 104, 105, 106, 107, 111, 112, 113, 114, 116, 117, 118, 119, 120, 121, 122, 124
  - no Wikipedia link (1): 119
  - no chronology-pins row (has a data section) (2): 115, 124

### Batch 6 — `wh-126`–`wh-150` (The Neolithic transition / Neolithic worlds)

- **`wh-128`** pottery · d1
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-130`** millet domestication · d3
  - `G.sense (systemic)` "Han" → `Han_system` in the think-it-through: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `G.sense (systemic)` "millets" → `Millet_(Ottoman_Empire)` in the abstract: the grain linked to the Ottoman religious community
- **`wh-132`** independent origins of agriculture · d3
  - `G.sense (systemic)` "millets" → `Millet_(Ottoman_Empire)` in the abstract: the grain linked to the Ottoman religious community
- **`wh-135`** lactase persistence · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-136`** secondary products revolution · d4
  - `D.unreadable` "Placed in": "4th – 3rd millennium BCE" (a century or millennium alone: no sort year)
- **`wh-138`** megalith · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `G.date` glossary Megalith dates it "in Europe from c. 4800 BCE"; the date line shares no figure
- **`wh-139`** Stonehenge · d1
  - `N.number-word` number words from 11 up: Fifty
- **`wh-140`** Ötzi · d2
  - `G.sense (systemic)` "cell" → `Cell_(biology)` in the think-it-through: a cold-storage cell, hermits' cells, prison cells or resistance cells linked to the biological cell
- **`wh-143`** Newgrange · d3
  - `N.number-word` number words from 11 up: forty
- **`wh-145`** Chalcolithic · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-146`** early metallurgy · d3
  - `G.sense` "Tal" → `Tala_(music)` in the abstract: Tal-i Iblis, a site in Iran, linked to the tala of Indian music
- **`wh-148`** Longshan culture · d3
  - `Y.century-word` “…hey for?","a":"The finest were made in Shandong in the third millennium BCE: tall cups of…”
- **`wh-150`** Mehrgarh · d4
  - `N.number-word` number words from 11 up: eleven
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (23): 126, 127, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (14): 127, 129, 130, 131, 132, 133, 134, 135, 136, 138, 141, 145, 146, 149
  - no `places` id (17): 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 141, 145, 146, 149
  - no Wikipedia link (5): 126, 130, 131, 132, 146
  - no chronology-pins row (has a data section) (1): 138

### Batch 7 — `wh-151`–`wh-175` (Neolithic worlds / Mesopotamia)

- **`wh-153`** African cattle pastoralism · d3
  - `S.chip?` may be non-English with no chip: Angela E. Close, “Sinai, Sahara, Sahel: The Introduction of Domestic C
- **`wh-156`** Austronesian expansion · d3
  - `S.dead-link` source 9: https://doi.org/10.15286/jps.124.4.419-443 — 404 (the DOI resolves to a Polynesian Society page that answers 404)
  - `S.dead-link` source 10: https://doi.org/10.15286/jps.123.1.9-28 — 404 (the DOI resolves to a Polynesian Society page that answers 404)
- **`wh-161`** Chinchorro mummies · d3
  - `Y.per-cent` “…arsenic. About 26 per cent of Chinchorro infants died.<sup class="fn"…”
- **`wh-162`** prehistoric warfare · d2
  - `N.number-word` number words from 11 up: twelve
- **`wh-163`** origins of social inequality · d2
  - `I.duplicate` the picture is also on art-032
- **`wh-164`** fibre technology · d3
  - `G.sense` "Pavlov" → `Ivan_Pavlov` in the think-it-through: Pavlov, the Moravian Upper Palaeolithic site, linked to the physiologist
  - `D.unreadable` "First looms": "late 6th millennium BCE, central Europe" (a century or millennium alone: no sort year)
- **`wh-167`** irrigation · d1
  - `Y.per-cent` “…ass="fn" data-fn="14"> Irrigated land holds 31 percent of the world's cereal area but grow…”
  - `Y.per-cent` “…holds 31 percent of the world's cereal area but grows 42 percent of its cereals.<sup class…”
- **`wh-168`** prehistoric trade · d2
  - `Y.per-cent` “…shara, 250 kilometres (155 miles) from Lake Van, over 80 percent. Fart…”
  - `G.date` glossary Prehistoric_trade dates it "attested from c. 25,000 BP"; the date line shares no figure
- **`wh-171`** Mesopotamia · d1
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-172`** Sumer · d2
  - `Y.century-word` “…nd temple singers performed Sumerian laments until the first century BCE or later.<sup cla…”
- **`wh-173`** Uruk · d3
  - `S.dead-link` source 14: https://doi.org/10.31338/0082-044x.swiatowit.62.7 — 404 (the DOI resolves to a journal page that answers 404)
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (21): 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 168, 169, 170, 172, 173, 174, 175
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (15): 151, 152, 153, 156, 157, 158, 160, 162, 163, 164, 168, 169, 170, 174, 175
  - no `places` id (18): 151, 152, 153, 156, 157, 158, 160, 162, 163, 164, 165, 166, 167, 168, 169, 170, 174, 175
  - no Wikipedia link (6): 153, 156, 160, 163, 164, 168
  - no chronology-pins row (has a data section) (5): 162, 163, 167, 168, 173

### Batch 8 — `wh-176`–`wh-200` (Mesopotamia)

- **`wh-176`** cylinder seal · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the think-it-through: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `S.chip?` may be non-English with no chip: Karen Radner, “The Delegation of Power: Neo-Assyrian Bureau Seals,” in
- **`wh-177`** ziggurat · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the think-it-through: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `Y.number-word` “…of this sacred enclosure a solid tower has been built, two hundred and twenty yards long a…”
- **`wh-178`** Eridu · d3
  - `S.dead-link` source 2: https://www.harrassowitz-verlag.de/ddo/artikel/84991/978-3-447-11367-0_Free%20Open%20Access%20Download.pdf — 410 Gone
  - `G.sense (systemic)` "altar" → `Greek_altar` in the abstract: a Sumerian, Mesopotamian, Egyptian, Persian, Carthaginian or Christian altar linked to the Greek altar
- **`wh-182`** Gilgamesh · d1
  - `G.sense (systemic)` "Greek" → `Greece` in the think-it-through: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-184`** Sargon of Akkad · d2
  - `G.sense (systemic)` "Mari" → `Mari_people` in the think-it-through: Mari, the Bronze Age city on the Euphrates (wh-569: Mandinka mari, "prince"), linked to the Finno-Ugric Mari people of the Volga
- **`wh-185`** Akkadian Empire · d2
  - `G.sense (systemic)` "Mari" → `Mari_people` in the think-it-through: Mari, the Bronze Age city on the Euphrates (wh-569: Mandinka mari, "prince"), linked to the Finno-Ugric Mari people of the Volga
  - `S.chip?` may be non-English with no chip: Aage Westenholz, “The Old Akkadian Period: History and Culture,” in Wa
- **`wh-186`** Third Dynasty of Ur · d3
  - `G.sense (systemic)` "Mari" → `Mari_people` in the think-it-through: Mari, the Bronze Age city on the Euphrates (wh-569: Mandinka mari, "prince"), linked to the Finno-Ugric Mari people of the Volga
  - `S.chip?` may be non-English with no chip: Walther Sallaberger and Aage Westenholz, Mesopotamien: Akkade-Zeit und
- **`wh-187`** Code of Ur-Nammu · d3
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Ur_Nammu_code_Istanbul_cropped.jpg/500px-Ur_Nammu_code_Istanbu
  - `S.chip?` may be non-English with no chip: Walther Sallaberger and Aage Westenholz, Mesopotamien: Akkade-Zeit und
- **`wh-188`** Old Babylonian period · d3
  - `G.sense (systemic)` "Mari" → `Mari_people` in the think-it-through: Mari, the Bronze Age city on the Euphrates (wh-569: Mandinka mari, "prince"), linked to the Finno-Ugric Mari people of the Volga
- **`wh-189`** Hammurabi · d2
  - `G.sense (systemic)` "Mari" → `Mari_people` in the abstract: Mari, the Bronze Age city on the Euphrates (wh-569: Mandinka mari, "prince"), linked to the Finno-Ugric Mari people of the Volga
  - `D.not-in-prose` the date line's 1810 is not in the background
  - `D.uncited` "Birth: c. 1810 BCE" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-190`** Code of Hammurabi · d2
  - `S.chip?` may be non-English with no chip: Mary Frazer and Selim Ferruh Adalı, “‘The Just Judgements That Ḫammu-r
- **`wh-191`** Babylon · d1
  - `G.sense (systemic)` "Greek" → `Greece` in the think-it-through: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-192`** Mesopotamian religion · d3
  - `G.sense (systemic)` "altar" → `Greek_altar` in the abstract: a Sumerian, Mesopotamian, Egyptian, Persian, Carthaginian or Christian altar linked to the Greek altar
- **`wh-193`** Enuma Elish · d4
  - `S.chip?` may be non-English with no chip: Stéphanie Anthonioz, “Human Creation and Mortality in Enūma eliš ,” St
  - `N.number-word` number words from 11 up: fifty
- **`wh-195`** Babylonian astronomy · d3
  - `N.number-word` number words from 11 up: twelve
- **`wh-196`** edubba · d4
  - `G.sense (systemic)` "Mari" → `Mari_people` in the think-it-through: Mari, the Bronze Age city on the Euphrates (wh-569: Mandinka mari, "prince"), linked to the Finno-Ugric Mari people of the Volga
- **`wh-199`** Elam · d3
  - `S.chip?` may be non-English with no chip: Mark Tamerus, “Archives from the Achaemenid Heartland,” Institut für A
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (22): 176, 177, 178, 179, 180, 181, 184, 185, 186, 187, 188, 189, 190, 192, 193, 194, 195, 196, 197, 198, 199, 200
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (12): 176, 179, 184, 187, 188, 190, 192, 193, 194, 195, 196, 197
  - no `places` id (16): 176, 178, 179, 180, 181, 184, 186, 187, 188, 190, 192, 193, 194, 195, 196, 197
  - no Wikipedia link (2): 179, 197
  - no chronology-pins row (has a data section) (2): 191, 192

### Batch 9 — `wh-201`–`wh-225` (Ancient Egypt / World History)

- **`wh-201`** Ancient Egypt · d1
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `I.duplicate` the picture is also on eg-091
  - `B.sentence-length` mean 29.4 words a sentence (≤28.5)
  - `S.unreferenced` source 3 is pointed at by no marker
- **`wh-202`** ancient Egyptian agriculture · d3
  - `S.unreferenced` source 2 is pointed at by no marker
  - `N.number-word` number words from 11 up: fourteen, sixteen
- **`wh-204`** Narmer Palette · d3
  - `N.number-word` number words from 11 up: twenty
- **`wh-205`** unification of Egypt · d2
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-206`** Egyptian hieroglyphs · d1
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-207`** Rosetta Stone · d1
  - `N.number-word` number words from 11 up: twenty
- **`wh-208`** papyrus · d1
  - `S.unreferenced` source 9 is pointed at by no marker
  - `N.number-word` number words from 11 up: twenty
- **`wh-209`** pharaoh · d1
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-210`** Old Kingdom · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-211`** Step Pyramid of Djoser · d2
  - `G.sense (systemic)` "Greeks" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `D.uncited` "Height: c. 62 m" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-212`** Great Pyramid of Giza · d1
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-213`** Great Sphinx of Giza · d1
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-214`** mummification · d1
  - `B.sentence-length` mean 30.4 words a sentence (≤28.5)
  - `S.unreferenced` source 2 is pointed at by no marker
- **`wh-215`** Book of the Dead · d1
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://images.metmuseum.org/CRDImages/eg/original/DT11633.jpg
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-216`** ancient Egyptian religion · d1
  - `G.sense (systemic)` "altar" → `Greek_altar` in the abstract: a Sumerian, Mesopotamian, Egyptian, Persian, Carthaginian or Christian altar linked to the Greek altar
  - `S.unreferenced` source 10 is pointed at by no marker
- **`wh-217`** First Intermediate Period · d3
  - `I.duplicate (false positive)` the checker matched the generic thumbnail name "1920px-thumbnail.jpg" that Commons gives every long file name; the file is not on another card
  - `S.unreferenced` source 6 is pointed at by no marker
  - `N.number-word` number words from 11 up: seventy
- **`wh-218`** Middle Kingdom · d2
  - `N.number-word` number words from 11 up: fifteen
- **`wh-219`** Hyksos · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `G.sense (systemic)` "Palestine" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
  - `I.duplicate` the picture is also on eg-221
  - `N.number-word` number words from 11 up: twelve
- **`wh-220`** New Kingdom · d2
  - `D.fig-not-in-prose` "Dynasties: 18th to 20th" — 20 not in the background
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-221`** Hatshepsut · d2
  - `D.not-in-prose` the date line's 1507 is not in the background
  - `D.uncited` "Born: c. 1507 BCE" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-222`** Thutmose III · d3
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: seventeen
- **`wh-223`** Akhenaten · d2
  - `G.sense (systemic)` "Palestinian" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
- **`wh-224`** Tutankhamun · d1
  - `G.sense (systemic)` "Palestine" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
  - `S.unreferenced` source 2 is pointed at by no marker
- **`wh-225`** Ramesses II · d1
  - `D.not-in-prose` the date line's 1303 is not in the background
  - `D.uncited` "Born: c. 1303 BCE" — no background sentence or source title vouches for it, so it prints with no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (1): 205
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (19): 202, 204, 205, 206, 208, 209, 210, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225
  - no `places` id (21): 201, 202, 203, 204, 205, 206, 208, 209, 210, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225
  - no chronology-pins row (has a data section) (1): 216

### Batch 10 — `wh-226`–`wh-250` (Ancient Egypt / The Indus and early China)

- **`wh-227`** Valley of the Kings · d1
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `N.number-word` number words from 11 up: sixty, twenty
- **`wh-228`** Karnak · d2
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: twelve
- **`wh-229`** Nubia · d2
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-230`** Third Intermediate Period · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-231`** Indus Valley Civilisation · d2
  - `G.sense (systemic)` "millets" → `Millet_(Ottoman_Empire)` in the abstract: the grain linked to the Ottoman religious community
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-232`** Harappa · d2
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-234`** Indus script · d3
  - `S.unreferenced` source 5 is pointed at by no marker
- **`wh-235`** Indus urban planning · d3
  - `S.unreferenced` source 4 is pointed at by no marker
- **`wh-236`** Dholavira · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-238`** decline of the Indus civilisation · d3
  - `G.sense (systemic)` "millets" → `Millet_(Ottoman_Empire)` in the abstract: the grain linked to the Ottoman religious community
- **`wh-239`** Indo-Aryan migrations · d3
  - `B.length` 269 words (270–330)
- **`wh-240`** Vedic period · d2
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: fifty
- **`wh-241`** Rigveda · d2
  - `I.duplicate` the picture is also on in-042, in-751
- **`wh-242`** Sanskrit · d1
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Junagadh_inscription_of_Rudradaman_%28portion%29.jpg/500px-Jun
- **`wh-243`** Erlitou culture · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-244`** Xia dynasty · d3
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `S.unreferenced` source 5 is pointed at by no marker
- **`wh-246`** oracle bone script · d3
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-249`** Fu Hao · d4
  - `D.not-in-prose` the date line's 1200 is not in the background
  - `D.uncited` "Died: c. 1200 BCE" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 2 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (13): 230, 231, 234, 235, 238, 239, 240, 241, 242, 244, 246, 248, 249
  - no `places` id (15): 230, 231, 232, 234, 235, 238, 239, 240, 241, 242, 243, 244, 246, 248, 249
  - no Wikipedia link (2): 235, 238
  - no chronology-pins row (has a data section) (1): 229

### Batch 11 — `wh-251`–`wh-275` (The Indus and early China / The Bronze Age world)

- **`wh-251`** Western Zhou · d3
  - `S.unreferenced` source 7 is pointed at by no marker
  - `N.number-word` number words from 11 up: twelve
- **`wh-252`** Mandate of Heaven · d2
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `Y.title-AMBIGUOUS` “…ory":"The Indus and early China","question":"Taught by Mencius as Heaven showing its will…”
  - `Y.title-AMBIGUOUS` “…the _____ was undercut by Xunzi’s constant Heaven.","answer":"Mandate of Hea…”
  - `Y.title-AMBIGUOUS` “…"3"> Later thinkers built a fuller theory, and Mencius taught that Heaven gives the throne…”
  - `Y.title-AMBIGUOUS` “…ople's response. Xunzi undercut the doctrine by denying its premise…”
- **`wh-254`** silk · d1
  - `G.sense` "Earth" → `Earth` in the abstract: "between Heaven and Earth" (Chinese cosmology) linked to the planet
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-255`** jade · d1
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-256`** Bronze Age · d1
  - `G.sense (systemic)` "Palestine" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
  - `B.shape` splits [5,6], not 5 + 5
  - `B.sentence-length` mean 29.7 words a sentence (≤25.9)
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-257`** bronze · d1
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-258`** Yamnaya culture · d3
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-259`** Indo-European languages · d2
  - `G.sense` "Italic" → `Italic_peoples` in the abstract: the Italic branch of Indo-European languages linked to the Italic peoples (low priority)
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-260`** domestication of the horse · d2
  - `G.sense (systemic)` "touch" → `Somatosensory_system` in the abstract: "keep in touch" / "did not touch" (a verb) linked to the sense of touch
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-261`** chariot · d1
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-262`** Minoan civilisation · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-263`** Mycenaean Greece · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-264`** Minoan eruption · d3
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Santorini%E2%80%99s_Hidden_Worlds_%28154523%29.jpg/500px-Santo
  - `S.unreferenced` source 3 is pointed at by no marker
- **`wh-265`** Linear B · d3
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-266`** Hittites · d2
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-267`** Hattusa · d3
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-268`** Ugarit · d4
  - `S.unreferenced` source 5 is pointed at by no marker
- **`wh-269`** Proto-Sinaitic script · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Proto-Sinaitic_inscription_number_345_%28cropped%29.jpg/500px-
  - `N.number-word` number words from 11 up: fifty
- **`wh-270`** Amarna letters · d3
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/EA_256_amarna_letter.jpg/500px-EA_256_amarna_letter.jpg
  - `N.number-word` number words from 11 up: forty
- **`wh-271`** Uluburun shipwreck · d4
  - `S.unreferenced` source 7 is pointed at by no marker
  - `N.number-word` number words from 11 up: eleven
- **`wh-272`** tin · d1
  - `G.sense (systemic)` "Mari" → `Mari_people` in the abstract: Mari, the Bronze Age city on the Euphrates (wh-569: Mandinka mari, "prince"), linked to the Finno-Ugric Mari people of the Volga
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Letter_sent_by_two_Assyrian_merchants_to_their_partner_discuss
  - `I.duplicate (false positive)` the checker matched the generic thumbnail name "1920px-thumbnail.jpg" that Commons gives every long file name; the file is not on another card
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-273`** Bell Beaker culture · d3
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-274`** Únětice culture · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-275`** Nebra sky disc · d3
  - `S.unreferenced` source 5 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (1): 252
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (14): 252, 253, 254, 255, 256, 257, 259, 260, 261, 263, 265, 269, 270, 272
  - no `places` id (20): 252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 263, 265, 268, 269, 270, 271, 272, 273, 274, 275

### Batch 12 — `wh-276`–`wh-300` (The Bronze Age world / Iron Age Near East and Persia / Iron Age Near East)

- **`wh-276`** Nordic Bronze Age · d3
  - `S.unreferenced` source 5 is pointed at by no marker
- **`wh-278`** Sea Peoples · d3
  - `S.unreferenced` source 5 is pointed at by no marker
- **`wh-279`** Late Bronze Age collapse · d3
  - `S.unreferenced` source 4 is pointed at by no marker
- **`wh-280`** ironworking · d2
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-282`** Neo-Assyrian Empire · d2
  - `G.sense` "Arbela" → `Battle_of_Gaugamela` in the abstract: Arbela the Assyrian city (Erbil) linked to the battle
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-283`** Nineveh · d2
  - `N.number-word` number words from 11 up: eighteen
- **`wh-284`** Ashurbanipal · d3
  - `D.not-in-prose` the date line's 685 is not in the background
  - `D.uncited` "Birth: c. 685 BCE" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-287`** Nebuchadnezzar II · d2
  - `D.not-in-prose` the date line's 642 is not in the background
  - `D.uncited` "Birth: c. 642 BCE" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-288`** Hanging Gardens of Babylon · d1
  - `D.not-in-prose` the date line's 605 is not in the background
  - `D.not-in-prose` the date line's 562 is not in the background
  - `D.uncited` "Builder: Nebuchadnezzar II, by tradition, 605 – 562 BCE" — no background sentence or source title vouches for it, so it prints with no marker
  - `B.sentence-length` mean 28.6 words a sentence (≤28.5)
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-290`** Israel and Judah · d2
  - `G.sense` "cosmopolitan" → `Cosmopolitan_distribution` in the abstract: "a more cosmopolitan society" linked to the biology term for a worldwide species range
- **`wh-291`** Hebrew Bible · d2
  - `N.number-word` number words from 11 up: eleven
- **`wh-292`** Judaism · d1
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-294`** Phoenician alphabet · d2
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-295`** founding of Carthage · d2
  - `S.unreferenced` source 3 is pointed at by no marker
- **`wh-296`** Urartu · d3
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-297`** Lydia · d2
  - `S.unreferenced` source 3 is pointed at by no marker
- **`wh-298`** coinage · d2
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: ninety
- **`wh-299`** Medes · d3
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-300`** Cyrus the Great · d2
  - `D.not-in-prose` the date line's 600 is not in the background
  - `D.uncited` "Birth: c. 600 BCE" — no background sentence or source title vouches for it, so it prints with no marker
  - `N.number-word` number words from 11 up: thirty
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (12): 276, 277, 278, 279, 280, 281, 285, 289, 291, 292, 294, 298
  - no `places` id (13): 276, 277, 278, 279, 280, 281, 285, 289, 291, 292, 294, 298, 300
  - no Wikipedia link (2): 295, 298

### Batch 13 — `wh-301`–`wh-325` (Iron Age Near East and Persia / Greece and the Hellenistic world)

- **`wh-302`** Persepolis · d2
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-303`** Darius the Great · d2
  - `D.not-in-prose` the date line's 550 is not in the background
  - `D.uncited` "Birth: c. 550 BCE" — no background sentence or source title vouches for it, so it prints with no marker
  - `N.number-word` number words from 11 up: twenty
- **`wh-304`** Royal Road · d3
  - `S.unreferenced` source 8 is pointed at by no marker
  - `Y.number-word` “…es","n":"5","text":"Thus the sum total of stages is one hundred and eleven. So many restin…”
  - `Y.number-word` “…d five hundred furlongs, the number of parasangs being four hundred and fifty. If each day…”
  - `Y.number-word` “…being four hundred and fifty. If each day's journey is one hundred and fifty furlongs, the…”
- **`wh-305`** Satrap · d3
  - `D.not-in-prose` the date line's 550 is not in the background
  - `D.not-in-prose` the date line's 330 is not in the background
  - `D.ancient-only` "Satraps’ Revolt: 362 – 361 BCE" rests only on source 6 Diodorus Siculus
  - `D.uncited` "Achaemenid era: c. 550 – 330 BCE" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-306`** Zoroastrianism · d2
  - `G.sense (systemic)` "altars" → `Greek_altar` in the abstract: a Sumerian, Mesopotamian, Egyptian, Persian, Carthaginian or Christian altar linked to the Greek altar
  - `D.not-in-prose` the date line's 700 is not in the background
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-307`** Behistun Inscription · d3
  - `S.unreferenced` source 2 is pointed at by no marker
- **`wh-308`** Xerxes I · d2
  - `D.not-in-prose` the date line's 518 is not in the background
  - `D.uncited` "Birth: c. 518 BCE" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 3 is pointed at by no marker
- **`wh-309`** Aramaic · d3
  - `S.unreferenced` source 7 is pointed at by no marker
  - `N.number-word` number words from 11 up: twelve
- **`wh-310`** Fall of the Achaemenid Empire · d3
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-314`** Homer · d1
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-315`** Greek alphabet · d1
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-316`** Sparta · d1
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
- **`wh-317`** Classical Athens · d1
  - `B.shape` splits [5,6], not 5 + 5
  - `B.sentence-length` mean 28.2 words a sentence (≤25.9)
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-318`** Athenian democracy · d1
  - `N.number-word` number words from 11 up: Thirty
- **`wh-320`** Battle of Marathon · d1
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-321`** Battle of Thermopylae · d1
  - `S.unreferenced` source 2 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
  - `S.unreferenced` source 10 is pointed at by no marker
- **`wh-322`** Battle of Salamis · d1
  - `B.shape` splits [5,6], not 5 + 5
  - `B.sentence-length` mean 29.5 words a sentence (≤25.9)
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-323`** Delian League · d2
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-324`** Pericles · d1
  - `S.bar` 8 sources, bar 9 (difficulty 1)
- **`wh-325`** Parthenon · d1
  - `D.fig-not-in-prose` "Base: 69.5 by 30.9 m" — 69.5, 30.9 not in the background
  - `D.uncited` "Base: 69.5 by 30.9 m" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 10 is pointed at by no marker
  - `N.number-word` number words from 11 up: seventeen
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (12): 303, 305, 306, 308, 309, 310, 312, 313, 314, 315, 319, 323
  - no `places` id (11): 303, 305, 306, 308, 309, 312, 313, 314, 315, 322, 323
  - no Wikipedia link (1): 310

### Batch 14 — `wh-326`–`wh-350` (Greece and the Hellenistic world / Ancient Greece / Ancient Rome)

- **`wh-326`** Greek theatre · d1
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-327`** Socrates · d1
  - `D.place` "Birth: c. 469 BCE, Athens" — place "Athens" not in the background
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 10 is pointed at by no marker
- **`wh-328`** Plato · d1
  - `S.unreferenced` source 6 is pointed at by no marker
  - `N.number-word` number words from 11 up: thirteen
- **`wh-329`** Aristotle · d1
  - `S.unreferenced` source 2 is pointed at by no marker
  - `S.unreferenced` source 3 is pointed at by no marker
- **`wh-330`** Peloponnesian War · d2
  - `G.sense` "Cyrus" → `Cyrus_the_Great` in the abstract: Cyrus the Younger (wh-330) and the financier Cyrus Field (wh-868) linked to Cyrus the Great
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: twelve
- **`wh-331`** Herodotus · d1
  - `D.not-in-prose` the date line's 425 is not in the background
  - `D.uncited` "Death: c. 425 BCE" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-332`** Philip II of Macedon · d2
  - `Y.number-word` “…text":"For Philip was king over the Macedonians for twenty-four years, and having started…”
- **`wh-333`** Alexander the Great · d1
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: twelve
- **`wh-334`** Hellenistic period · d3
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-336`** Ancient Rome · d1
  - `Y.number-word` “…ity of Rome, and that too within a period of not quite fifty-three years?","cite":"Book 1.…”
- **`wh-337`** Etruscan civilisation · d2
  - `N.number-word` number words from 11 up: twelve, twelve
  - `G.date` glossary Etruscan_civilisation dates it "c. 1000 – 1st century BCE"; the date line shares no figure
- **`wh-338`** founding of Rome · d1
  - `D.ancient-only` "Ancient dates: 813 – 728 BCE" rests only on source 5 Dionysius of Halicarnassus
  - `D.ancient-only` "Traditional date: 753 BCE, Varro’s reckoning" rests only on source 3 Velleius Paterculus; source 4 Plutarch
  - `S.unreferenced` source 6 is pointed at by no marker
  - `N.number-word` number words from 11 up: twelve
- **`wh-339`** Roman Kingdom · d2
  - `Y.number-word` “…uilding of the city to this period of its deliverance, two hundred and forty-four years. T…”
  - `Y.number-word` “…e","n":"1","text":"Lucius Tarquin the Proud reigned twenty-five years: the regal form of g…”
  - `Y.number-word` “…ity to this period of its deliverance, two hundred and forty-four years. Two consuls, viz.…”
- **`wh-340`** Roman Republic · d1
  - `F.picture-original` full-size original, not a thumbnail
  - `B.sentence-length` mean 28.8 words a sentence (≤28.5)
- **`wh-341`** Roman Senate · d1
  - `D.uncited` "Faded: c. 600 – 700 CE" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.not-in-prose (century)` the date line's 600 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 700 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-342`** Twelve Tables · d2
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-343`** Conflict of the Orders · d3
  - `S.unreferenced` source 5 is pointed at by no marker
- **`wh-344`** Roman legion · d1
  - `D.not-in-prose` the date line's 350 is not in the background
  - `D.uncited` "Maniples: from c. 350 BCE, replacing the phalanx" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-345`** Punic Wars · d2
  - `Y.number-word` “…e conditions on which the war was ended, after lasting twenty-four years continuously. It…”
- **`wh-346`** Hannibal · d1
  - `G.sense (systemic)` "altar" → `Greek_altar` in the abstract: a Sumerian, Mesopotamian, Egyptian, Persian, Carthaginian or Christian altar linked to the Greek altar
  - `D.ancient-only` "Cannae: 216 BCE, victory" rests only on source 1 Polybius
  - `D.ancient-only` "Zama: 202 BCE, defeat" rests only on source 10 Polybius
  - `F.picture-original` full-size original, not a thumbnail
  - `I.duplicate` the picture is also on rm-210
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-347`** Battle of Cannae · d2
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-348`** destruction of Carthage · d2
  - `S.unreferenced` source 9 is pointed at by no marker
  - `S.unreferenced` source 10 is pointed at by no marker
- **`wh-350`** Gracchi brothers · d3
  - `D.ancient-only` "Gaius died: 121 BCE" rests only on source 3 Livy; source 4 Livy; source 1 Appian
  - `S.unreferenced` source 9 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (6): 339, 342, 343, 344, 345, 349
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (9): 326, 330, 334, 342, 343, 344, 345, 349, 350
  - no `places` id (10): 326, 327, 329, 332, 334, 337, 342, 343, 344, 350
  - no Wikipedia link (1): 349

### Batch 15 — `wh-351`–`wh-375` (Ancient Rome / Rome)

- **`wh-351`** Marius and Sulla · d3
  - `D.ancient-only` "Marius consul: first 107 BCE, seventh 86 BCE" rests only on source 2 Plutarch; source 3 Plutarch
  - `D.ancient-only` "March on Rome: 88 BCE, by Sulla" rests only on source 1 Appian; source 3 Plutarch
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `Y.number-word` “…ever, called upon his soldiers (who were no fewer than thirty-five thousand legionaries) t…”
- **`wh-352`** Third Servile War · d3
  - `D.uncited` "Start: 73 BCE" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-353`** Julius Caesar · d1
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-354`** Gallic Wars · d2
  - `D.uncited` "Start: 58 BCE" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-355`** Caesar's civil war · d3
  - `S.unreferenced` source 5 is pointed at by no marker
- **`wh-356`** assassination of Julius Caesar · d1
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `Y.number-word` “…a multitude of wounds. For it is said that he received twenty-three; and many of the consp…”
- **`wh-357`** Augustus · d1
  - `S.unreferenced` source 4 is pointed at by no marker
- **`wh-358`** Roman Empire · d1
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
- **`wh-359`** Pax Romana · d2
  - `S.unreferenced` source 10 is pointed at by no marker
- **`wh-360`** Roman roads · d1
  - `S.unreferenced` source 9 is pointed at by no marker
  - `S.unreferenced` source 10 is pointed at by no marker
- **`wh-361`** Roman aqueduct · d1
  - `D.uncited` "Rome’s total: 11" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-362`** Colosseum · d1
  - `S.unreferenced` source 3 is pointed at by no marker
- **`wh-363`** Roman law · d1
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-366`** Nero · d1
  - `D.ancient-only` "Great Fire: 64 CE" rests only on source 7 Tacitus
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-367`** Trajan · d2
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-368`** Hadrian's Wall · d1
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
- **`wh-369`** Marcus Aurelius · d1
  - `S.unreferenced` source 4 is pointed at by no marker
- **`wh-370`** Crisis of the Third Century · d3
  - `N.number-word` number words from 11 up: thirty, nineteen
- **`wh-371`** Diocletian · d2
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-373`** Christianity · d1
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-374`** First Council of Nicaea · d2
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: twenty
- **`wh-375`** Fall of the Western Roman Empire · d1
  - `S.unreferenced` source 6 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (2): 351, 354
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (13): 351, 352, 354, 355, 359, 360, 361, 363, 364, 370, 371, 373, 375
  - no `places` id (13): 351, 352, 355, 359, 360, 361, 363, 364, 367, 370, 371, 373, 375
  - no Wikipedia link (1): 351

### Batch 16 — `wh-376`–`wh-400` (Ancient India / Ancient China)

- **`wh-376`** mahajanapadas · d4
  - `N.number-word` number words from 11 up: sixteen, sixteen
- **`wh-377`** Upanishads · d3
  - `N.number-word` number words from 11 up: Thirteen
- **`wh-380`** Gautama Buddha · d1
  - `D.not-in-prose` the date line's 480 is not in the background
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://images.metmuseum.org/CRDImages/as/original/DT237.jpg
  - `N.number-word` number words from 11 up: twenty
- **`wh-381`** Buddhism · d1
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-382`** Jainism · d2
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-383`** Maurya Empire · d3
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-384`** Chandragupta Maurya · d3
  - `D.not-in-prose` the date line's 350 is not in the background
  - `D.not-in-prose` the date line's 340 is not in the background
  - `D.uncited` "Birth: c. 350 – 340 BCE, possibly" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-385`** Arthashastra · d3
  - `N.number-word` number words from 11 up: fifteen
- **`wh-387`** Edicts of Ashoka · d3
  - `D.fig-not-in-prose` "Sites: more than 30" — 30 not in the background
  - `D.uncited` "Sites: more than 30" — no background sentence or source title vouches for it, so it prints with no marker
  - `N.number-word` number words from 11 up: thirty, fourteen
- **`wh-388`** spread of Buddhism · d2
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
- **`wh-389`** stupa · d3
  - `D.uncited` "Sanchi gateways: c. 100 BCE – 100 CE" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.not-in-prose (century)` the date line's 100 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 100 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-391`** Kushan Empire · d4
  - `N.number-word` number words from 11 up: eighty
- **`wh-394`** Hindu-Arabic numerals · d3
  - `N.number-word` number words from 11 up: sixty
- **`wh-396`** Eastern Zhou · d3
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `Y.title-AMBIGUOUS` “…data-fn="5"> It was also the age of Confucius, Mencius and the other Hundred Schools think…”
- **`wh-397`** Spring and Autumn period · d3
  - `Y.title-AMBIGUOUS` “…r> Tradition credits Confucius with the chronicle, and Mencius said the world had fallen i…”
- **`wh-398`** Warring States period · d3
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `N.number-word` number words from 11 up: Fourteen
- **`wh-399`** Confucius · d1
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
  - `Y.title-plain` “…class="dt-k">Sayingsthe Analects, compiled by disciples","tradit…”
  - `Y.title-AMBIGUOUS` “…the Mencius has him keeping granary accounts,…”
- **`wh-400`** Confucianism · d1
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `D.not-in-prose` the date line's 551 is not in the background
  - `D.not-in-prose` the date line's 479 is not in the background
  - `D.uncited` "Confucius: 551 – 479 BCE" — no background sentence or source title vouches for it, so it prints with no marker
  - `Y.title-AMBIGUOUS` “…/sup>  Mencius, born about a century after Confucius…”
  - `Y.title-AMBIGUOUS` “…nature good, and Xunzi, a fellow Confucian of the 3rd centur…”
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (14): 377, 378, 379, 381, 382, 385, 387, 388, 392, 394, 395, 397, 398, 400
  - no `places` id (19): 376, 377, 378, 379, 380, 381, 382, 384, 385, 387, 388, 389, 392, 394, 395, 397, 398, 399, 400
  - no chronology-pins row (has a data section) (2): 378, 379

### Batch 17 — `wh-401`–`wh-425` (Ancient China / Africa and the Americas in antiquity)

- **`wh-401`** Taoism · d1
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `Y.title-plain` “…ipsc. 300 BCE, part of the DaodejingReligion<s…”
  - `Y.title-plain` “…"dt-k">Founding booksthe Daodejing and the Zhuangzi…”
  - `Y.title-AMBIGUOUS` “…booksthe Daodejing and the ZhuangziKey idea<s…”
  - `Y.title-AMBIGUOUS` “…the Zhuangzi, named for <span class="ttip" d…”
  - `Y.title-AMBIGUOUS` “…o founding books are the Daodejing, ascribed to Laozi, and the <span class="ttip" data-k="…”
  - `Y.title-AMBIGUOUS` “…p> Sima Qian, whose account has been questioned, makes Laozi a native of <span class="ttip…”
  - `Y.title-AMBIGUOUS` “…"fn" data-fn="5"> Tradition says the deified Laozi appeared to Zhang Daoling in 142 CE and…”
- **`wh-402`** Legalism · d2
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: twenty
  - `Y.title-AMBIGUOUS` “…sup> Han Fei, said to have studied under the Confucian Xunzi, urged that laws be written d…”
- **`wh-403`** Art of War · d1
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `D.uncited` "Chapters: 13" — no background sentence or source title vouches for it, so it prints with no marker
  - `B.sentence-length` mean 30.2 words a sentence (≤28.5)
  - `S.bar` 8 sources, bar 9 (difficulty 1)
  - `N.number-word` number words from 11 up: thirteen
  - `Y.title-plain` “…lf, you will succumb in every battle.","cite":"The Art of War 3.18"},"wiki":"The Art of Wa…”
  - `Y.title-plain` “…battle.","cite":"The Art of War 3.18"},"wiki":"The Art of War"}, "wh-404": {"abstract":"Qi…”
- **`wh-404`** Qin Shi Huang · d1
  - `D.ancient-only` "Death: 210 BCE, at Shaqiu" rests only on source 1 Sima Qian
  - `N.number-word` number words from 11 up: Fourteen
- **`wh-405`** Qin dynasty · d2
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `D.ancient-only` "Founder died: 210 BCE" rests only on source 1 Sima Qian
  - `D.ancient-only` "Revolts began: 209 BCE" rests only on source 1 Sima Qian
- **`wh-406`** Terracotta Army · d1
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-407`** Great Wall of China · d1
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `D.ancient-only` "Qin river wall: 214 BCE" rests only on source 6 Sima Qian
- **`wh-408`** Han dynasty · d2
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
- **`wh-409`** Silk Road · d1
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-410`** scholar-official · d3
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-411`** Sima Qian · d3
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `Y.title-AMBIGUOUS` “…pan class="dt-k">Workthe Shiji, in 130 chapters…”
- **`wh-412`** papermaking · d2
  - `G.sense` "rags" → `Raga` in the abstract: "rags" (paper-making) and "coral rag" (a limestone) linked to the Indian raga
- **`wh-413`** fall of the Han dynasty · d3
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
- **`wh-414`** Three Kingdoms · d3
  - `Y.century-word` “…in the middle of the long line of Han. This was in the first century of the western era an…”
- **`wh-422`** Land of Punt · d3
  - `G.sense` "God" → `God` in the abstract: the Egyptians' "God's Land" (Punt) linked to the monotheist God
- **`wh-423`** trans-Saharan trade · d2
  - `D.not-in-prose` the date line's 500 is not in the background
  - `D.uncited` "Earliest trade: c. 500 BCE, by camel on one view" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.uncited` "Major highway: from c. 700 – 800 CE" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.not-in-prose (century)` the date line's 700 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 800 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (1): 414
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (13): 401, 402, 403, 409, 410, 411, 412, 413, 414, 415, 420, 423, 424
  - no `places` id (20): 401, 402, 403, 406, 407, 409, 410, 411, 412, 413, 414, 415, 417, 419, 420, 421, 422, 423, 424, 425
  - no chronology-pins row (has a data section) (1): 420

### Batch 18 — `wh-426`–`wh-450` (Africa and the Americas in antiquity / Byzantium and the Christian East)

- **`wh-426`** Mesoamerican ballgame · d2
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: twenty
- **`wh-428`** Maya civilisation · d1
  - `G.sense` "consolidation" → `Memory_consolidation` in the abstract: political or territorial consolidation linked to memory consolidation in the brain
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-429`** Maya script · d2
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-433`** Nazca Lines · d1
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-434`** Moche culture · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-437`** Constantinople · d1
  - `D.uncited` "Byzantion: c. 700 – 600 BCE, by tradition" — no background sentence or source title vouches for it, so it prints with no marker
  - `B.sentence-length` mean 29.9 words a sentence (≤28.5)
  - `D.not-in-prose (century)` the date line's 700 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 600 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-438`** Justinian I · d2
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-439`** Corpus Juris Civilis · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Vojin Nedeljković, “Justinian’s πάτριος φωνή,” Balcanica 47 (2016): 55
  - `N.number-word` number words from 11 up: eleven
- **`wh-441`** Theodora · d2
  - `D.not-in-prose` the date line's 490 is not in the background
  - `D.not-in-prose` the date line's 500 is not in the background
  - `D.uncited` "Birth: c. 490 – 500 CE" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-442`** Plague of Justinian · d3
  - `G.sense (systemic)` "Palestine" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
- **`wh-444`** Byzantine Iconoclasm · d3
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-445`** East–West Schism · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `G.sense (systemic)` "altar" → `Greek_altar` in the abstract: a Sumerian, Mesopotamian, Egyptian, Persian, Carthaginian or Christian altar linked to the Greek altar
  - `S.unreferenced` source 5 is pointed at by no marker
- **`wh-446`** Eastern Orthodox Church · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `S.unreferenced` source 7 is pointed at by no marker
  - `G.date` glossary Eastern_Orthodox_Church dates it "c. 500 CE – present"; the date line shares no figure
- **`wh-447`** Cyril and Methodius · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (13): 426, 428, 429, 430, 434, 439, 441, 442, 443, 444, 445, 446, 447
  - no `places` id (20): 426, 427, 428, 429, 430, 431, 432, 433, 434, 435, 438, 439, 441, 442, 443, 444, 445, 446, 447, 450
  - no chronology-pins row (has a data section) (1): 446

### Batch 19 — `wh-451`–`wh-475` (Byzantium and the Christian East / The Islamic world)

- **`wh-451`** Sack of Constantinople · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-452`** Fall of Constantinople · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-453`** Christianisation of Armenia · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-455`** Ethiopian Orthodox Church · d3
  - `N.number-word` number words from 11 up: eleven
- **`wh-457`** Muhammad · d1
  - `G.sense (systemic)` "Palestine" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
  - `S.unreferenced` source 10 is pointed at by no marker
  - `N.number-word` number words from 11 up: forty
- **`wh-458`** Hijra · d3
  - `N.number-word` number words from 11 up: twelve
- **`wh-460`** Islam · d1
  - `G.sense (systemic)` "Palestine" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
- **`wh-463`** early Muslim conquests · d3
  - `G.sense (systemic)` "Palestine" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
- **`wh-465`** Umayyad Caliphate · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-466`** Damascus · d1
  - `S.unreferenced` source 9 is pointed at by no marker
  - `D.not-in-prose (century)` the date line's 1500 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-468`** al-Andalus · d3
  - `L.missing` a state card with no locator
- **`wh-469`** Abbasid Caliphate · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `G.sense (systemic)` "Palestine" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
- **`wh-470`** Baghdad · d1
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-471`** House of Wisdom · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-472`** Islamic Golden Age · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `N.number-word` number words from 11 up: twenty
- **`wh-474`** Avicenna · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `G.sense (systemic)` "vizier" → `Vizier_(Ancient_Egypt)` in the abstract: a Samanid, Fatimid, Seljuk or Ottoman vizier linked to the Egyptian office
  - `N.number-word` number words from 11 up: eighteen
- **`wh-475`** Islamic medicine · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Bimaristan_of_nur_al-din%2C_damascus%2C_syria%2C_easter_2004_%
  - `N.number-word` number words from 11 up: thirty
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (14): 451, 452, 453, 455, 456, 458, 460, 461, 463, 464, 468, 471, 472, 475
  - no `places` id (15): 451, 452, 453, 455, 456, 458, 460, 461, 464, 467, 468, 471, 472, 474, 475
  - no Wikipedia link (1): 464
  - no chronology-pins row (has a data section) (2): 461, 471

### Batch 20 — `wh-476`–`wh-500` (The Islamic world / Medieval Europe)

- **`wh-476`** Islamic art · d2
  - `D.uncited` "Span: c. 600 CE to today" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.not-in-prose (century)` the date line's 600 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-478`** Fatimid Caliphate · d3
  - `G.sense (systemic)` "vizier" → `Vizier_(Ancient_Egypt)` in the abstract: a Samanid, Fatimid, Seljuk or Ottoman vizier linked to the Egyptian office
- **`wh-480`** Sufism · d2
  - `S.unreferenced` source 4 is pointed at by no marker
- **`wh-482`** Ibn Khaldun · d3
  - `S.unreferenced` source 5 is pointed at by no marker
- **`wh-483`** Seljuk Empire · d3
  - `G.sense (systemic)` "vizier" → `Vizier_(Ancient_Egypt)` in the abstract: a Samanid, Fatimid, Seljuk or Ottoman vizier linked to the Egyptian office
- **`wh-484`** Saladin · d1
  - `G.sense (systemic)` "vizier" → `Vizier_(Ancient_Egypt)` in the abstract: a Samanid, Fatimid, Seljuk or Ottoman vizier linked to the Egyptian office
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-485`** Mamluk Sultanate · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-488`** Ostrogoths and Visigoths · d2
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-489`** Clovis I · d2
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-490`** Anglo-Saxon England · d2
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-491`** Sutton Hoo · d2
  - `D.uncited` "Ship: about 27 m long" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 3 is pointed at by no marker
  - `N.number-word` number words from 11 up: eighteen
- **`wh-492`** Christian monasticism · d2
  - `G.sense (systemic)` "cells" → `Cell_(biology)` in the abstract: a cold-storage cell, hermits' cells, prison cells or resistance cells linked to the biological cell
  - `S.unreferenced` source 10 is pointed at by no marker
- **`wh-493`** Rule of Saint Benedict · d3
  - `G.sense (systemic)` "altar" → `Greek_altar` in the abstract: a Sumerian, Mesopotamian, Egyptian, Persian, Carthaginian or Christian altar linked to the Greek altar
- **`wh-494`** papacy · d2
  - `D.uncited` "Popes listed: cited c. 100 – 200 CE" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.not-in-prose (century)` the date line's 100 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 200 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-495`** Charlemagne · d1
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-497`** Holy Roman Empire · d2
  - `L.missing` a state card with no locator
- **`wh-498`** Vikings · d1
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 11 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (11): 476, 480, 486, 487, 488, 492, 493, 494, 496, 497, 498
  - no `places` id (17): 476, 477, 480, 484, 486, 487, 488, 491, 492, 493, 494, 495, 496, 497, 498, 499, 500
  - no Wikipedia link (2): 488, 499

### Batch 21 — `wh-501`–`wh-525` (Medieval Europe / East Asia)

- **`wh-501`** Vinland · d3
  - `G.sense` "Saga" → `Saga_(city)` in the abstract: the Norse saga linked to the Japanese city of Saga
- **`wh-502`** feudalism · d1
  - `D.not-in-prose` the date line's 900 is not in the background
  - `D.uncited` "Classic age: c. 900 CE – 1300" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.not-in-prose (century)` the date line's 1300 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-503`** manorialism · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: seventeen
- **`wh-504`** Norman Conquest · d1
  - `G.sense` "Hastings" → `Warren_Hastings` in the abstract: Hastings, the town of 1066, linked to Warren Hastings, governor of Bengal
- **`wh-505`** Domesday Book · d2
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-506`** Crusades · d1
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-508`** Knights Templar · d1
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-509`** castle · d1
  - `G.sense` "Hastings" → `Warren_Hastings` in the abstract: Hastings, the town of 1066, linked to Warren Hastings, governor of Bengal
  - `D.uncited` "Stone keeps: c. 1100 – 1200" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.uncited` "Concentric walls: c. 1200 – 1300, Dover first" — no background sentence or source title vouches for it, so it prints with no marker
  - `L.missing` a building card with no locator
  - `D.not-in-prose (century)` the date line's 1100 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 1200 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 1200 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 1300 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-510`** Gothic architecture · d1
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-511`** medieval university · d2
  - `S.unreferenced` source 7 is pointed at by no marker
  - `N.number-word` number words from 11 up: twenty
- **`wh-512`** Thomas Aquinas · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-514`** guild · d2
  - `G.sense` "merchant guilds" → `Merchant_guild_(Russian_Empire)` in the abstract: a medieval European merchant guild and the Canton guild (Cohong) linked to the Russian imperial estate
- **`wh-515`** Hanseatic League · d2
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-516`** Black Death · d1
  - `Y.number-word` “…while in Cairo and Old Cairo it reached the figure of twenty-four thousand a day.","cite"…”
- **`wh-517`** peasant revolt · d2
  - `N.number-word` number words from 11 up: twenty
- **`wh-519`** Joan of Arc · d1
  - `N.number-word` number words from 11 up: nineteen, thirteen
- **`wh-522`** Grand Canal · d2
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
- **`wh-523`** Tang dynasty · d2
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-524`** Chang'an · d3
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
- **`wh-525`** imperial examination · d3
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `F.picture-original` full-size original, not a thumbnail
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (10): 502, 503, 506, 509, 514, 516, 517, 518, 520, 525
  - no `places` id (10): 502, 503, 506, 509, 514, 516, 517, 520, 522, 525
  - no Wikipedia link (1): 517
  - no chronology-pins row (has a data section) (1): 503

### Batch 22 — `wh-526`–`wh-550` (East Asia / Technology / Philosophy / Dynasty / Person / Event / Era / Religion / Literature / South Asia)

- **`wh-526`** woodblock printing · d2
  - `D.uncited` "Likely began: c. 600 – 700 CE, in China" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.not-in-prose (century)` the date line's 600 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 700 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-529`** paper money · d1
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: sixteen, twenty
- **`wh-530`** gunpowder · d1
  - `D.uncited` "Early warning: c. 800 – 900 CE" — no background sentence or source title vouches for it, so it prints with no marker
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 9 is pointed at by no marker
  - `N.number-word` number words from 11 up: twenty
  - `D.not-in-prose (century)` the date line's 800 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 900 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-532`** movable type · d2
  - `S.dead-link` source 2: https://zh.wikisource.org/wiki/%E7%8E%8B%E7%A6%8E%E8%BE%B2%E6%9B%B8/%E5%8D%B7%E4%BA%8C%E5%8D%81%E4%BA%8C — 404 (Wikisource has no page by that title)
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: twenty
- **`wh-533`** Neo-Confucianism · d3
  - `N.number-word` number words from 11 up: nineteen
  - `C.scholar-in-question` check-cards reads “Reviving Confucian” in the question as a modern scholar
- **`wh-535`** Yuan dynasty · d2
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `Y.title-plain` “…tegory":"Dynasty","question":"Taking its name from the Book of Changes, the Mongol-led _…”
- **`wh-536`** Marco Polo · d1
  - `D.place` "Birth: c. 1254, at Venice" — place "Venice" not in the background
- **`wh-537`** Mongol invasions of Japan · d2
  - `S.dead-link` source 2: https://asia.isp.msu.edu/index.php/download_file/view/391/280 — 404
- **`wh-539`** Zen · d1
  - `D.not-in-prose` the date line's 550 is not in the background
  - `D.uncited` "To China: c. 500 – 550 CE, by tradition" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `D.not-in-prose (century)` the date line's 500 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-540`** Goryeo · d3
  - `I.duplicate` the picture is also on ko-291
- **`wh-541`** metal movable type · d3
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-543`** Tale of Genji · d2
  - `N.number-word` number words from 11 up: fifty
- **`wh-546`** Harsha · d3
  - `D.not-in-prose` the date line's 590 is not in the background
  - `D.uncited` "Birth: c. 590 CE" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-547`** Chola dynasty · d3
  - `D.not-in-prose` the date line's 1250 is not in the background
  - `D.uncited` "Tanjavur retaken: c. 900 CE, by Vijayalaya" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.uncited` "Faded: c. 1250 – 1300" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 5 is pointed at by no marker
  - `D.not-in-prose (century)` the date line's 900 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 1300 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-548`** Delhi Sultanate · d3
  - `Y.century-word` “…desc":"The tower begun at Delhi at the very end of the twelfth century by the first sultan…”
- **`wh-550`** bhakti · d3
  - `N.number-word` number words from 11 up: twelve
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (3): 530, 544, 550
  - no `places` id (4): 527, 530, 544, 550

### Batch 23 — `wh-551`–`wh-575` (South and Southeast Asia / Africa)

- **`wh-553`** Indian Ocean trade · d2
  - `D.not-in-prose` the date line's 1000 is not in the background
  - `D.uncited` "Geniza letters: c. 1000 – 1200" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.uncited` "Zheng He: early 1400s" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.not-in-prose (century)` the date line's 1200 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-555`** Majapahit · d4
  - `S.unreferenced` source 5 is pointed at by no marker
- **`wh-557`** Angkor Wat · d2
  - `D.fig-not-in-prose` "Height: 65 m" — 65 not in the background
  - `D.uncited` "Height: 65 m" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-558`** Pagan Kingdom · d3
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-560`** Indianisation · d4
  - `D.uncited` "Began: c. 100 – 200 CE" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.uncited` "Funan text: c. 400 – 500 CE" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.not-in-prose (century)` the date line's 100 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 200 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 400 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 500 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-561`** Borobudur · d2
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-563`** spice trade · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `D.uncited` "Terqa cloves: c. 1700 BCE" — no background sentence or source title vouches for it, so it prints with no marker
  - `N.number-word` number words from 11 up: fifteen
  - `D.not-in-prose (century)` the date line's 1700 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-564`** dhow · d3
  - `D.uncited` "Periplus: c. 1 – 100 CE" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.uncited` "Belitung wreck: c. 800 – 900 CE" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.not-in-prose (century)` the date line's 100 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 800 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 900 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-565`** Malacca Sultanate · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-566`** Ghana Empire · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-567`** Sijilmasa · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-569`** Sundiata Keita · d3
  - `G.sense (systemic)` "mari" → `Mari_people` in the abstract: Mari, the Bronze Age city on the Euphrates (wh-569: Mandinka mari, "prince"), linked to the Finno-Ugric Mari people of the Volga
  - `D.not-in-prose` the date line's 1217 is not in the background
  - `D.not-in-prose` the date line's 1235 is not in the background
  - `D.not-in-prose` the date line's 1255 is not in the background
  - `D.uncited` "Birth: c. 1217" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.uncited` "Kirina: c. 1235, beat the Susu" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.uncited` "Death: c. 1255" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-570`** Mansa Musa · d2
  - `D.not-in-prose` the date line's 1280 is not in the background
  - `D.uncited` "Birth: c. 1280, uncertain" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.chip?` may be non-English with no chip: Suzan B. Aradeon, “Al-Sahili: The Historian’s Myth of Architectural Te
- **`wh-572`** Songhai Empire · d2
  - `S.unreferenced` source 2 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-573`** Kanem-Bornu · d4
  - `N.number-word` number words from 11 up: fifteen, twenty
- **`wh-574`** Hausa Kingdoms · d3
  - `N.number-word` number words from 11 up: forty
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (4): 553, 560, 564, 569
  - no `places` id (5): 553, 557, 560, 564, 569

### Batch 24 — `wh-576`–`wh-600` (Africa / Steppe)

- **`wh-576`** Benin Bronzes · d2
  - `N.number-word` number words from 11 up: eleven
- **`wh-577`** Swahili coast · d3
  - `G.sense` "rag" → `Raga` in the abstract: "rags" (paper-making) and "coral rag" (a limestone) linked to the Indian raga
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-579`** Great Zimbabwe · d1
  - `D.not-in-prose (century)` the date line's 1500 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-580`** Kingdom of Kongo · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-581`** Zagwe dynasty · d4
  - `N.number-word` number words from 11 up: eleven
- **`wh-582`** Lalibela · d3
  - `D.not-in-prose` the date line's 1300 is not in the background
  - `D.uncited` "Churches cut: largely c. 1200 – 1300" — no background sentence or source title vouches for it, so it prints with no marker
  - `N.number-word` number words from 11 up: eleven
  - `D.not-in-prose (century)` the date line's 1200 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-583`** griot · d2
  - `D.ancient-only` "Ibn Battuta saw: 1352 – 1353" rests only on source 3 Ibn Battuta
- **`wh-584`** Ajami · d5
  - `D.uncited` "Earliest claim: c. 1000 – 1100, disputed" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.uncited` "Tuareg text: c. 1500 – 1600" — no background sentence or source title vouches for it, so it prints with no marker
  - `F.picture-original` full-size original, not a thumbnail
  - `D.not-in-prose (century)` the date line's 1000 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 1100 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 1500 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 1600 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-585`** Makuria · d5
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-588`** Xiongnu · d3
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-589`** Huns · d1
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
  - `N.number-word` number words from 11 up: eleven
- **`wh-590`** Attila · d1
  - `D.not-in-prose` the date line's 406 is not in the background
  - `D.uncited` "Birth: c. 406 CE" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-591`** Göktürks · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: seventeen
- **`wh-593`** Genghis Khan · d1
  - `I.duplicate` the picture is also on ru-091
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-594`** Mongol Empire · d1
  - `N.number-word` number words from 11 up: twelve
- **`wh-595`** Mongol conquests · d2
  - `G.sense` "Jin dynasty" → `Jin_dynasty_(266–420)` in the abstract: the Jurchen Jin (1115–1234) linked to the Jin of 266–420
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-596`** Pax Mongolica · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-600`** Chinggisids · d3
  - `F.picture-original` full-size original, not a thumbnail
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (3): 586, 587, 588
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (8): 583, 584, 587, 588, 589, 590, 596, 600
  - no `places` id (8): 583, 584, 587, 589, 590, 595, 596, 600

### Batch 25 — `wh-601`–`wh-625` (The Americas before Columbus / Renaissance, Reformation and the new science)

- **`wh-603`** Chichen Itza · d2
  - `G.sense` "Tula" → `Tula,_Russia` in the abstract: Tula in Hidalgo, Mexico (the Toltec city) linked to Tula in Russia
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-604`** Toltecs · d3
  - `G.sense` "Tula" → `Tula,_Russia` in the abstract: Tula in Hidalgo, Mexico (the Toltec city) linked to Tula in Russia
  - `N.number-word` number words from 11 up: sixteen
- **`wh-605`** Aztec Empire · d1
  - `G.sense` "consolidation" → `Memory_consolidation` in the abstract: political or territorial consolidation linked to memory consolidation in the brain
- **`wh-606`** Tenochtitlan · d2
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-607`** Aztec religion · d2
  - `D.not-in-prose` the date line's 1375 is not in the background
  - `D.uncited` "Templo Mayor: built in phases from c. 1375" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
  - `N.number-word` number words from 11 up: eighteen
- **`wh-609`** Chinampa · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-610`** Wari Empire · d3
  - `S.unreferenced` source 4 is pointed at by no marker
- **`wh-611`** Tiwanaku · d3
  - `N.number-word` number words from 11 up: twenty
- **`wh-612`** Inca Empire · d1
  - `S.unreferenced` source 9 is pointed at by no marker
  - `S.unreferenced` source 10 is pointed at by no marker
- **`wh-616`** Inca road system · d3
  - `D.uncited` "Greatest extent: c. 1400 – 1500" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.not-in-prose (century)` the date line's 1400 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
  - `D.not-in-prose (century)` the date line's 1500 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-618`** Cahokia · d3
  - `N.number-word` number words from 11 up: fourteen
- **`wh-623`** Florence · d1
  - `N.number-word` number words from 11 up: fourteen
- **`wh-624`** House of Medici · d2
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-625`** Renaissance humanism · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (3): 615, 616, 621
  - no `places` id (7): 602, 607, 610, 615, 616, 617, 621
  - no chronology-pins row (has a data section) (2): 608, 613

### Batch 26 — `wh-626`–`wh-650` (Renaissance, Reformation and the new science)

- **`wh-626`** Petrarch · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: twenty
- **`wh-627`** Leonardo da Vinci · d1
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-628`** Michelangelo · d1
  - `G.sense (systemic)` "altar" → `Greek_altar` in the abstract: a Sumerian, Mesopotamian, Egyptian, Persian, Carthaginian or Christian altar linked to the Greek altar
- **`wh-631`** Johannes Gutenberg · d1
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-632`** Northern Renaissance · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
  - `D.uncited` "Began: late 1300s, by one view" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-633`** Erasmus · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-636`** Martin Luther · d1
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-637`** Ninety-five Theses · d2
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 8 is pointed at by no marker
  - `Y.number-word` “…MASK1","places":["pl:q6837"],"quote":{"book":"luther-ninety-five-theses","n":"2","text":…”
- **`wh-638`** Protestantism · d1
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: fourteen, fourteen
- **`wh-639`** John Calvin · d1
  - `S.unreferenced` source 9 is pointed at by no marker
  - `N.number-word` number words from 11 up: twelve
- **`wh-640`** English Reformation · d2
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-642`** Counter-Reformation · d2
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: twelve
- **`wh-643`** Jesuits · d2
  - `S.unreferenced` source 10 is pointed at by no marker
  - `N.number-word` number words from 11 up: twenty, sixty
- **`wh-645`** Saint Bartholomew's Day massacre · d2
  - `S.unreferenced` source 2 is pointed at by no marker
  - `N.number-word` number words from 11 up: fifteen
- **`wh-646`** Thirty Years' War · d2
  - `F.picture-original` full-size original, not a thumbnail
  - `Y.number-word` “…n Sensō","translations":"","citation":"","answerText":"Thirty-Eight Years' War","tags":["w…”
- **`wh-648`** witch trials · d2
  - `N.number-word` number words from 11 up: twenty
- **`wh-649`** Scientific Revolution · d2
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-650`** Nicolaus Copernicus · d1
  - `F.picture-original` full-size original, not a thumbnail
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (3): 644, 648, 649
  - no `places` id (4): 636, 644, 648, 649

### Batch 27 — `wh-651`–`wh-675` (Renaissance, Reformation and the new science / Voyages, conquest and exchange)

- **`wh-651`** Galileo Galilei · d1
  - `G.sense (systemic)` "Hans" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
  - `N.number-word` number words from 11 up: twenty
- **`wh-654`** scientific method · d1
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-658`** caravel · d2
  - `D.uncited` "Size: 15 to 50 tons" — no background sentence or source title vouches for it, so it prints with no marker
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-660`** Vasco da Gama · d1
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-661`** Christopher Columbus · d1
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-663`** Magellan expedition · d2
  - `N.number-word` number words from 11 up: eighteen
- **`wh-664`** conquistador · d2
  - `D.uncited` "Era began: early 1500s" — no background sentence or source title vouches for it, so it prints with no marker
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-665`** Hernán Cortés · d2
  - `N.number-word` number words from 11 up: twenty
- **`wh-666`** fall of Tenochtitlan · d3
  - `N.number-word` number words from 11 up: thirteen
- **`wh-667`** Francisco Pizarro · d2
  - `D.not-in-prose` the date line's 1475 is not in the background
  - `D.uncited` "Birth: c. 1475, at Trujillo" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-669`** Columbian exchange · d2
  - `D.order` "Beans in Europe" (mid-1500s) comes after "Livestock depot" but is earlier
  - `D.uncited` "Beans in Europe: mid-1500s" — no background sentence or source title vouches for it, so it prints with no marker
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-670`** cocoliztli · d4
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-672`** piece of eight · d2
  - `N.number-word` number words from 11 up: fourteen, fifteen
- **`wh-673`** encomienda · d3
  - `G.sense` "New Laws" → `New_Policies_(Song_dynasty)` in the abstract: Spain's New Laws of 1542 linked to Wang Anshi's New Policies
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: fifty
- **`wh-675`** Portuguese Empire · d2
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (4): 654, 664, 669, 672
  - no `places` id (6): 653, 654, 664, 669, 670, 672
  - no chronology-pins row (has a data section) (1): 658

### Batch 28 — `wh-676`–`wh-700` (Voyages, conquest and exchange / The gunpowder empires)

- **`wh-677`** East India Company · d2
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 5 is pointed at by no marker
  - `N.number-word` number words from 11 up: twelve
- **`wh-679`** Jamestown · d2
  - `S.unreferenced` source 7 is pointed at by no marker
  - `N.number-word` number words from 11 up: sixty, twenty
- **`wh-682`** Russian conquest of Siberia · d3
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-684`** mercantilism · d2
  - `G.sense` "Commonwealth" → `Commonwealth_of_Nations` in the abstract: the English Commonwealth of the 1650s linked to the modern Commonwealth of Nations
  - `D.fig-not-in-prose` "Era began: 1500s" — 1500 not in the background
  - `D.uncited` "Era began: 1500s" — no background sentence or source title vouches for it, so it prints with no marker
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-686`** bombard · d4
  - `D.uncited` "Appeared: early 1400s, in Europe" — no background sentence or source title vouches for it, so it prints with no marker
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-687`** Ottoman Empire · d1
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-688`** Mehmed II · d2
  - `N.number-word` number words from 11 up: twelve
- **`wh-689`** janissary · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-690`** Suleiman the Magnificent · d2
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-691`** Siege of Vienna · d2
  - `S.unreferenced` source 3 is pointed at by no marker
- **`wh-693`** millet system · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the abstract: "Greek(s)" (the language or the ancient people) linked to the modern state Greece
- **`wh-694`** Battle of Vienna · d2
  - `G.sense (systemic)` "vizier" → `Vizier_(Ancient_Egypt)` in the abstract: a Samanid, Fatimid, Seljuk or Ottoman vizier linked to the Egyptian office
  - `S.unreferenced` source 5 is pointed at by no marker
- **`wh-696`** Abbas the Great · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: sixteen
- **`wh-698`** Twelver Shia Islam · d3
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: twelve
- **`wh-699`** Mughal Empire · d2
  - `N.number-word` number words from 11 up: twelve, fifteen
- **`wh-700`** Babur · d2
  - `N.number-word` number words from 11 up: eleven
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (5): 684, 685, 689, 693, 698
  - no `places` id (7): 680, 684, 685, 689, 692, 693, 698
  - no Wikipedia link (1): 686

### Batch 29 — `wh-701`–`wh-725` (The gunpowder empires / Ming and Qing China, Tokugawa Japan)

- **`wh-701`** Akbar · d2
  - `N.number-word` number words from 11 up: thirteen
- **`wh-704`** Aurangzeb · d3
  - `G.sense` "Dara" → `Dara_(Gaya)` in the abstract: Dara Shukoh, the Mughal prince, linked to Dara, a Gaya state of Korea
- **`wh-712`** Zheng He · d2
  - `D.not-in-prose` the date line's 1371 is not in the background
  - `D.not-in-prose` the date line's 1435 is not in the background
- **`wh-714`** haijin · d4
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-716`** Qing dynasty · d2
  - `G.sense (systemic)` "Han" → `Han_system` in the abstract: "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han"
- **`wh-717`** Kangxi Emperor · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 2 is pointed at by no marker
- **`wh-719`** Canton System · d4
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-722`** Unification of Japan · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-725`** Hangul · d2
  - `F.picture-original` full-size original, not a thumbnail
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (3): 705, 708, 709
  - no `places` id (3): 705, 708, 709
  - no Wikipedia link (1): 722

### Batch 30 — `wh-726`–`wh-750` (Slavery and the Atlantic world / World History)

- **`wh-727`** Middle Passage · d2
  - `D.uncited` "Death rate: about 25% early, 10% late" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-729`** Plantation economy · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-730`** Sugar plantations in the Caribbean · d2
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-731`** Chattel slavery · d2
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-732`** Slave codes · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-734`** Maroons · d2
  - `D.not-in-prose` the date line's 1740 is not in the background
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-735`** Asiento · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-736`** Royal African Company · d3
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-738`** Ashanti Empire · d3
  - `F.picture-other` src is neither a Commons original nor a 960/1280/1920 thumbnail: https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/The_First_Day_of_the_Yam_Custom_RMG_F5774.tiff/lossy-page1-192
- **`wh-739`** Indian Ocean slave trade · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `Y.century-word` “…African interior were sold, drawn in the middle of the nineteenth century.","credit":"Edwi…”
  - `C.scholar-in-question` check-cards reads “David Livingstone” in the question as a modern scholar
- **`wh-740`** Trans-Saharan slave trade · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-741`** abolitionism · d2
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: twelve
- **`wh-742`** Olaudah Equiano · d2
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: eleven
- **`wh-743`** Slave Trade Act 1807 · d2
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-744`** creolisation · d4
  - `G.sense` "whites" → `White_movement` in the abstract: "European and other whites" in Jamaica linked to the anti-Bolshevik Whites
  - `D.uncited` "Word creole: 1500s, Iberian colonies" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.uncited` "Palenquero: early 1600s" — no background sentence or source title vouches for it, so it prints with no marker
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-745`** African diaspora · d2
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-746`** Age of Enlightenment · d1
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-747`** John Locke · d2
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-748`** Montesquieu · d2
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-750`** Jean-Jacques Rousseau · d2
  - `N.number-word` number words from 11 up: sixteen
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (2): 731, 745
  - no `places` id (3): 731, 744, 745
  - no Wikipedia link (1): 731
  - no chronology-pins row (has a data section) (1): 728

### Batch 31 — `wh-751`–`wh-775` (World History)

- **`wh-751`** Encyclopédie · d2
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-752`** enlightened absolutism · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `G.date` glossary Enlightened_absolutism dates it "c. 1740 – 1790"; the date line shares no figure
- **`wh-753`** American Revolution · d1
  - `N.number-word` number words from 11 up: thirteen
- **`wh-754`** United States Declaration of Independence · d1
  - `N.number-word` number words from 11 up: thirteen, twelve
- **`wh-755`** American Revolutionary War · d2
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: thirteen
- **`wh-756`** United States Constitution · d1
  - `N.number-word` number words from 11 up: eleven
- **`wh-757`** French Revolution · d1
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-758`** Storming of the Bastille · d1
  - `G.sense (systemic)` "cells" → `Cell_(biology)` in the abstract: a cold-storage cell, hermits' cells, prison cells or resistance cells linked to the biological cell
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-759`** Declaration of the Rights of Man and of the Citizen · d2
  - `D.uncited` "Articles: 17" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-760`** Reign of Terror · d2
  - `N.number-word` number words from 11 up: twelve
- **`wh-764`** Napoleonic Code · d2
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-765`** Battle of Waterloo · d1
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-766`** Congress of Vienna · d2
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 2 is pointed at by no marker
- **`wh-767`** Haitian Revolution · d2
  - `I.duplicate (false positive)` the checker matched the generic thumbnail name "1920px-thumbnail.jpg" that Commons gives every long file name; the file is not on another card
- **`wh-770`** Simón Bolívar · d1
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
  - `N.number-word` number words from 11 up: fifteen, seventeen
- **`wh-771`** José de San Martín · d2
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-772`** Mexican War of Independence · d2
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-774`** liberalism · d1
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-775`** nationalism · d1
  - `F.picture-original` full-size original, not a thumbnail
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (4): 752, 763, 774, 775
  - no `places` id (6): 752, 759, 763, 765, 774, 775

### Batch 32 — `wh-776`–`wh-800` (World History / The Industrial Revolution)

- **`wh-776`** Industrial Revolution · d1
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-777`** British Agricultural Revolution · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-778`** enclosure · d3
  - `D.uncited` "First recorded: c. 1200" — no background sentence or source title vouches for it, so it prints with no marker
  - `D.not-in-prose (century)` the date line's 1200 is not in the background — the background gives it as a century, which the chronology writes as a range: checker false positive
- **`wh-779`** steam engine · d1
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-780`** James Watt · d1
  - `F.picture-original` full-size original, not a thumbnail
  - `C.scholar-in-question` check-cards reads “Glasgow University” in the question as a modern scholar
- **`wh-781`** spinning jenny · d2
  - `S.dead-link` source 6: https://knittingtogether.org.uk/industry-timeline/enterprise-and-innovation-1750-1810/early-cotton-spinners/ — 404 (redirects to leicestermuseums.org, which answers 404)
  - `N.number-word` number words from 11 up: sixteen
- **`wh-782`** factory system · d2
  - `S.dead-link` source 8: https://knittingtogether.org.uk/industry-timeline/enterprise-and-innovation-1750-1810/early-cotton-spinners/ — 404 (redirects to leicestermuseums.org, which answers 404)
- **`wh-788`** urbanisation · d2
  - `N.number-word` number words from 11 up: twenty
- **`wh-790`** Factory Acts · d2
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-791`** Luddite · d2
  - `S.dead-link` source 1: https://campus.murraystate.edu/academic/faculty/kBinfield/luddites/LudditeHistory.htm — 404
- **`wh-792`** Trade union · d1
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-794`** Communist Manifesto · d1
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-799`** Steamship · d1
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-800`** Suez Canal · d1
  - `S.unreferenced` source 8 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (1): 789
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (6): 776, 778, 782, 792, 796, 797
  - no `places` id (9): 776, 778, 781, 782, 783, 785, 792, 796, 797

### Batch 33 — `wh-801`–`wh-825` (Nations, ideologies and reform)

- **`wh-803`** Giuseppe Garibaldi · d2
  - `N.number-word` number words from 11 up: fifty
- **`wh-805`** Otto von Bismarck · d2
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-806`** Franco-Prussian War · d2
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-809`** Crimean War · d2
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
  - `S.unreferenced` source 10 is pointed at by no marker
- **`wh-811`** Emancipation reform of 1861 · d3
  - `D.uncited` "Redemption: 6% a year over 49 years" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-812`** American Civil War · d1
  - `N.number-word` number words from 11 up: eleven
- **`wh-813`** Abraham Lincoln · d1
  - `S.unreferenced` source 11 is pointed at by no marker
- **`wh-814`** Emancipation Proclamation · d2
  - `G.sense (systemic)` "touch" → `Somatosensory_system` in the abstract: "keep in touch" / "did not touch" (a verb) linked to the sense of touch
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-816`** manifest destiny · d2
  - `G.sense` "Providence" → `Providence` in the abstract: divine providence linked to Providence, Rhode Island
- **`wh-817`** Trail of Tears · d1
  - `N.number-word` number words from 11 up: seventy
  - `C.scholar-in-question` check-cards reads “Supreme Court” in the question as a modern scholar
- **`wh-819`** Mary Wollstonecraft · d2
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-824`** compulsory education · d2
  - `S.unreferenced` source 9 is pointed at by no marker
  - `N.number-word` number words from 11 up: thirteen, fourteen, sixteen, thirteen, thirteen
- **`wh-825`** penny press · d3
  - `S.unreferenced` source 6 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (12): 811, 812, 814, 815, 816, 817, 818, 820, 821, 823, 824, 825
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (9): 801, 810, 815, 816, 818, 820, 821, 824, 825
  - no `places` id (12): 801, 804, 810, 812, 815, 816, 818, 820, 821, 822, 824, 825

### Batch 34 — `wh-826`–`wh-850` (Empire and the colonised world)

- **`wh-826`** New Imperialism · d3
  - `D.order` "Peak" (1884 – 1900, one dating) comes after "Africa held" but is earlier
  - `G.date` glossary New_Imperialism dates it "c. 1870–1914"; the date line shares no figure
- **`wh-827`** Scramble for Africa · d2
  - `N.number-word` number words from 11 up: forty
- **`wh-828`** Berlin Conference · d3
  - `N.number-word` number words from 11 up: fourteen
- **`wh-829`** Congo Free State · d3
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-830`** Cecil Rhodes · d2
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-831`** Anglo-Zulu War · d3
  - `N.number-word` number words from 11 up: thirteen, eleven, thirteen
- **`wh-834`** Herero and Nama genocide · d3
  - `N.number-word` number words from 11 up: twenty
- **`wh-837`** British Raj · d2
  - `L.missing` a state card with no locator
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-839`** Indian National Congress · d2
  - `G.date` glossary Syndicate_Congress dates it "1969–1977"; the date line shares no figure
- **`wh-840`** Opium Wars · d2
  - `G.sense` "merchant guild" → `Merchant_guild_(Russian_Empire)` in the abstract: a medieval European merchant guild and the Canton guild (Cohong) linked to the Russian imperial estate
- **`wh-842`** Taiping Rebellion · d2
  - `N.number-word` number words from 11 up: fifty
- **`wh-847`** Russo-Japanese War · d2
  - `S.unreferenced` source 9 is pointed at by no marker
  - `S.unreferenced` source 10 is pointed at by no marker
- **`wh-849`** Indian indenture system · d3
  - `S.unreferenced` source 3 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (24): 826, 827, 828, 829, 831, 832, 833, 834, 835, 836, 837, 838, 839, 840, 841, 842, 843, 844, 845, 846, 847, 848, 849, 850
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (9): 826, 827, 832, 835, 837, 841, 845, 848, 849
  - no `places` id (9): 826, 827, 832, 834, 835, 841, 845, 848, 849

### Batch 35 — `wh-851`–`wh-875` (Empire and the colonised world / A connected world, 1850–1914 / The First World War)

- **`wh-854`** Treaty of Waitangi · d3
  - `S.author-name` PMC7348423: the citation names "Joanna Kidd", the PMC record "Jacquie Kidd" (its "Tim McCreanor" for Timothy McCreanor is a short form, not a fault)
- **`wh-857`** Overseas Chinese · d3
  - `G.sense (systemic)` "touch" → `Somatosensory_system` in the abstract: "keep in touch" / "did not touch" (a verb) linked to the sense of touch
- **`wh-864`** Chulalongkorn · d3
  - `N.number-word` number words from 11 up: twelve
- **`wh-866`** Zionism · d2
  - `G.sense` "Providence" → `Providence` in the abstract: divine providence linked to Providence, Rhode Island
  - `G.sense (systemic)` "Palestine" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
- **`wh-868`** transatlantic telegraph cable · d3
  - `G.sense` "Cyrus" → `Cyrus_the_Great` in the abstract: Cyrus the Younger (wh-330) and the financier Cyrus Field (wh-868) linked to Cyrus the Great
- **`wh-873`** assassination of Archduke Franz Ferdinand · d1
  - `S.unreferenced` source 7 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (24): 851, 852, 853, 854, 855, 856, 857, 858, 859, 860, 861, 862, 863, 865, 866, 867, 868, 869, 870, 871, 872, 873, 874, 875
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (14): 851, 852, 855, 856, 857, 860, 866, 867, 869, 870, 871, 872, 874, 875
  - no `places` id (16): 851, 852, 854, 855, 856, 857, 860, 866, 867, 868, 869, 870, 871, 872, 874, 875

### Batch 36 — `wh-876`–`wh-900` (The First World War / Between the wars)

- **`wh-876`** Western Front · d2
  - `G.sense (systemic)` "Memorial" → `Memorial_(society)` in the abstract: a war or September 11 memorial or the Holocaust Memorial Museum linked to Memorial, the Russian human-rights society
- **`wh-877`** trench warfare · d1
  - `G.sense (systemic)` "Memorial" → `Memorial_(society)` in the abstract: a war or September 11 memorial or the Holocaust Memorial Museum linked to Memorial, the Russian human-rights society
  - `D.uncited` "Front-line spell: 4 to 6 days" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-883`** unrestricted submarine warfare · d2
  - `G.sense` "tide" → `Tide` in the abstract: "helped turn the tide" (a figure of speech) linked to the ocean tide
- **`wh-885`** home front · d2
  - `G.sense` "Ministry of Munitions" → `Ministry_of_Munitions_(Japan)` in the abstract: the British Ministry of Munitions (1915) linked to the Japanese wartime ministry
- **`wh-886`** munitionettes · d3
  - `G.sense` "Ministry of Munitions" → `Ministry_of_Munitions_(Japan)` in the abstract: the British Ministry of Munitions (1915) linked to the Japanese wartime ministry
- **`wh-888`** Arab Revolt · d3
  - `G.sense (systemic)` "Palestine" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
  - `G.sense (systemic)` "Memorial" → `Memorial_(society)` in the abstract: a war or September 11 memorial or the Holocaust Memorial Museum linked to Memorial, the Russian human-rights society
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-889`** Sykes–Picot Agreement · d3
  - `G.sense (systemic)` "Palestine" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
- **`wh-890`** Balfour Declaration · d2
  - `G.sense (systemic)` "Palestine" → `State_of_Palestine` in the abstract: the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine
- **`wh-895`** Spanish flu · d1
  - `G.sense` "censorship" → `Roman_censor` in the abstract: modern press censorship linked to the Roman magistrate
- **`wh-900`** Soviet Union · d1
  - `D.uncited` "Republics: 15 at its end" — no background sentence or source title vouches for it, so it prints with no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (25): all
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (11): 876, 877, 882, 883, 884, 885, 886, 887, 895, 898, 899
  - no `places` id (13): 876, 877, 882, 883, 884, 885, 886, 887, 893, 895, 896, 898, 899
  - no Wikipedia link (1): 891

### Batch 37 — `wh-901`–`wh-925` (Between the wars / The Second World War)

- **`wh-901`** Joseph Stalin · d1
  - `D.not-in-prose` the date line's 1878 is not in the background
  - `D.not-in-prose` the date line's 1952 is not in the background
  - `D.not-in-prose` the date line's 1938 is not in the background
  - `D.uncited` "Birth: 18 December 1878 Gori, Russian Empire" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-902`** five-year plans · d2
  - `B.length` 269 words (270–330)
- **`wh-907`** Wall Street Crash · d1
  - `D.fig-not-in-prose` "Dow peak: 3 September 1929, at 381.17" — 381.17 not in the background
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-909`** New Deal · d2
  - `G.sense` "the Emergency" → `The_Emergency_(India)` in the abstract: the Emergency Banking Act (wh-909) and the UN Emergency Force (wh-977) linked to India's 1975–77 Emergency
- **`wh-911`** Benito Mussolini · d1
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-915`** Appeasement · d2
  - `G.sense` "Stanley" → `Stanley,_Falkland_Islands` in the abstract: Stanley Ambrose (wh-064) and Stanley Baldwin (wh-915) linked to the Falklands capital
  - `S.unreferenced` source 4 is pointed at by no marker
- **`wh-918`** invasion of Poland · d2
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-922`** Battle of Britain · d1
  - `L.missing` a battle card with no locator
  - `S.unreferenced` source 1 is pointed at by no marker
- **`wh-923`** Blitz · d1
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-924`** Operation Barbarossa · d2
  - `S.unreferenced` source 3 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (25): all
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (11): 902, 903, 908, 910, 914, 915, 916, 917, 919, 922, 924
  - no `places` id (16): 901, 902, 903, 905, 908, 910, 914, 915, 916, 917, 918, 919, 921, 922, 924, 925
  - no Wikipedia link (1): 913

### Batch 38 — `wh-926`–`wh-950` (The Second World War / The Cold War)

- **`wh-926`** Battle of Stalingrad · d1
  - `S.lang-cap` 2 sources in Russian (≤1)
  - `S.unreferenced` source 11 is pointed at by no marker
  - `S.unreferenced` source 12 is pointed at by no marker
- **`wh-929`** attack on Pearl Harbor · d1
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-933`** Second Battle of El Alamein · d2
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-935`** Auschwitz · d1
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-936`** Resistance movements · d2
  - `G.sense (systemic)` "cells" → `Cell_(biology)` in the abstract: a cold-storage cell, hermits' cells, prison cells or resistance cells linked to the biological cell
  - `S.unreferenced` source 6 is pointed at by no marker
  - `G.date` glossary Resistance_during_World_War_II dates it "1937–1945"; the date line shares no figure
- **`wh-937`** Normandy landings · d1
  - `S.dead-link` source 8: https://www.junobeach.org/canada-on-d-day-by-the-numbers/ — 404 (redirects to the address without the slash, which answers 404)
  - `G.sense (systemic)` "Memorial" → `Memorial_(society)` in the abstract: a war or September 11 memorial or the Holocaust Memorial Museum linked to Memorial, the Russian human-rights society
  - `S.unreferenced` source 10 is pointed at by no marker
  - `S.unreferenced` source 11 is pointed at by no marker
- **`wh-938`** Battle of the Bulge · d2
  - `D.fig-not-in-prose` "Casualties: about 19,250 American dead" — 19250 not in the background
  - `D.uncited` "Casualties: about 19,250 American dead" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-942`** Nuremberg trials · d1
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `N.number-word` number words from 11 up: Twelve
- **`wh-943`** displaced persons · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-944`** United Nations · d1
  - `D.uncited` "Founding members: 51" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-945`** Universal Declaration of Human Rights · d2
  - `D.uncited` "Articles: 30" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-949`** Marshall Plan · d1
  - `N.number-word` number words from 11 up: sixteen
- **`wh-950`** Berlin Blockade · d2
  - `D.fig-not-in-prose` "Cargo flown: about 2.3 million tons" — 2.3 not in the background
  - `D.uncited` "Cargo flown: about 2.3 million tons" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (25): all
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (13): 927, 930, 932, 934, 936, 941, 943, 944, 945, 946, 947, 948, 949
  - no `places` id (17): 927, 929, 930, 932, 933, 934, 936, 938, 941, 942, 943, 944, 945, 946, 947, 948, 949

### Batch 39 — `wh-951`–`wh-975` (The Cold War / Decolonisation and the new nations)

- **`wh-951`** NATO · d1
  - `D.uncited` "Founding states: 12" — no background sentence or source title vouches for it, so it prints with no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-954`** Mao Zedong · d1
  - `D.not-in-prose` the date line's 1943 is not in the background
- **`wh-955`** Korean War · d1
  - `S.unreferenced` source 3 is pointed at by no marker
- **`wh-956`** Nuclear arms race · d2
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-957`** Mutual assured destruction · d2
  - `G.date` glossary Mutual_assured_destruction dates it "1965–1991"; the date line shares no figure
- **`wh-958`** Hungarian Revolution of 1956 · d2
  - `S.unreferenced` source 9 is pointed at by no marker
  - `N.number-word` number words from 11 up: sixteen
- **`wh-959`** Berlin Wall · d1
  - `F.picture-original` full-size original, not a thumbnail
  - `I.caption-source` the description names its source: "photographed by"
  - `S.unreferenced` source 4 is pointed at by no marker
- **`wh-963`** Apollo 11 · d1
  - `B.sentence-length` mean 28.7 words a sentence (≤28.5)
- **`wh-965`** Prague Spring · d2
  - `G.sense` "censorship" → `Roman_censor` in the abstract: modern press censorship linked to the Roman magistrate
  - `G.sense (systemic)` "Memorial" → `Memorial_(society)` in the abstract: a war or September 11 memorial or the Holocaust Memorial Museum linked to Memorial, the Russian human-rights society
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
  - `S.unreferenced` source 10 is pointed at by no marker
  - `S.unreferenced` source 11 is pointed at by no marker
- **`wh-966`** Détente · d2
  - `S.unreferenced` source 10 is pointed at by no marker
  - `N.number-word` number words from 11 up: twelve
- **`wh-967`** Great Leap Forward · d2
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-968`** Cultural Revolution · d2
  - `D.fig-not-in-prose` "Deaths: 500,000 to 8 million, estimates differ" — 500000 not in the background
- **`wh-972`** Indian independence movement · d2
  - `S.unreferenced` source 9 is pointed at by no marker
  - `S.unreferenced` source 10 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (23): 951, 952, 953, 954, 955, 956, 957, 958, 960, 961, 962, 963, 964, 965, 966, 967, 968, 969, 970, 971, 972, 974, 975
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (11): 956, 957, 962, 966, 967, 968, 969, 971, 972, 974, 975
  - no `places` id (12): 955, 956, 957, 962, 966, 967, 968, 969, 971, 972, 974, 975

### Batch 40 — `wh-976`–`wh-1000` (Decolonisation and the new nations / The contemporary world)

- **`wh-977`** Suez Crisis · d2
  - `G.sense` "Emergency" → `The_Emergency_(India)` in the abstract: the Emergency Banking Act (wh-909) and the UN Emergency Force (wh-977) linked to India's 1975–77 Emergency
  - `S.unreferenced` source 10 is pointed at by no marker
  - `S.unreferenced` source 11 is pointed at by no marker
  - `S.unreferenced` source 12 is pointed at by no marker
- **`wh-979`** Year of Africa · d3
  - `D.uncited` "New states: 17" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-980`** Kwame Nkrumah · d2
  - `S.unreferenced` source 10 is pointed at by no marker
- **`wh-982`** Apartheid · d1
  - `G.sense` "Truth" → `Truth` in the abstract: the Truth and Reconciliation Commission linked to the philosophical concept of truth
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-983`** Nelson Mandela · d1
  - `G.sense` "Truth" → `Truth` in the abstract: the Truth and Reconciliation Commission linked to the philosophical concept of truth
  - `D.not-in-prose` the date line's 1999 is not in the background
  - `D.not-in-prose` the date line's 2013 is not in the background
  - `D.uncited` "Death: 5 December 2013 Johannesburg" — no background sentence or source title vouches for it, so it prints with no marker
  - `F.picture-original` full-size original, not a thumbnail
- **`wh-984`** Iranian Revolution · d2
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`wh-986`** Tiananmen Square protests · d1
  - `S.unreferenced` source 10 is pointed at by no marker
- **`wh-987`** Dissolution of the Soviet Union · d1
  - `N.number-word` number words from 11 up: fifteen, eleven
- **`wh-989`** European Union · d1
  - `D.uncited` "Members: 27" — no background sentence or source title vouches for it, so it prints with no marker
- **`wh-990`** Reform and opening up · d2
  - `B.length` 268 words (270–330)
  - `S.unreferenced` source 9 is pointed at by no marker
- **`wh-992`** Rwandan genocide · d1
  - `S.unreferenced` source 7 is pointed at by no marker
- **`wh-993`** globalisation · d1
  - `S.unreferenced` source 6 is pointed at by no marker
- **`wh-995`** September 11 attacks · d1
  - `G.sense (systemic)` "Memorial" → `Memorial_(society)` in the abstract: a war or September 11 memorial or the Holocaust Memorial Museum linked to Memorial, the Russian human-rights society
- *Coverage gaps in this batch (ids without the `wh-` prefix):*
  - no picture (24): 976, 977, 978, 979, 980, 981, 982, 984, 985, 986, 987, 988, 989, 990, 991, 992, 993, 994, 995, 996, 997, 998, 999, 1000
  - no example table (25): all
  - no locator on a card with somewhere to stand is in L.missing; no locator at all (11): 976, 979, 982, 985, 991, 993, 994, 996, 997, 998, 1000
  - no `places` id (15): 976, 978, 979, 980, 982, 983, 985, 987, 991, 993, 994, 996, 997, 998, 1000

## 3. Glossary auto-links in the wrong sense

One Playwright page at 900 px opened every wh card in turn (the hash changed, the old card’s nodes were marked and the dump waited for the
new `.abstract`, then read only unmarked links) and recorded each `.ttip[data-k]` with its surface, key, section and a stretch of the sentence:
18,827 links in 4,598 distinct surface → key pairs. `GLOSS_OFF_CARD` is respected, as the page applies it (it already opts out 23 wh cards’ wrong senses one by one, `wh-002` to `wh-985`).
Pairs were sorted into likely-wrong senses by surface and by reading the sentence; every hit below is listed under its card in §2
(`G.sense`). **Most of these come from an alias on a common word** (`altar`, `bison`, `touch`, `vizier`, `millets`, `Memorial`, `Mari`,
`Tal`, `cosmopolitan`, `Palestine`, `Han`, `merchant guild`, `Ministry of Munitions` are each an alias of the wrong key), so the systemic ones
are better fixed once — an alias removed, a key’s match rule or a sense rule in the linker — than by rows of `GLOSS_OFF_CARD`; that choice is in §6.

| surface → key | cards | which (ids without `wh-`) | why it is wrong |
|---|--:|---|---|
| "Greek", "Greeks" → `Greece` | 46 | 002, 003, 006, 008, 009, 013, 020, 074, 107, 138, 145, 171, 176, 177 … (every card in §2) | "Greek(s)" (the language or the ancient people) linked to the modern state Greece |
| "Han", "Hans" → `Han_system` | 26 | 130, 244, 252, 280, 358, 388, 396, 398, 399, 400, 402, 403, 405, 407 … (every card in §2) | "Han" (the Chinese dynasty, a Warring State, Han Fei, a Han canal, Hans Lipperhey) linked to the han, the domains of Tokugawa Japan — the key carries the alias "Han" |
| "Palestine", "Palestinian" → `State_of_Palestine` | 14 | 115, 219, 223, 224, 256, 442, 457, 460, 463, 469, 866, 888, 889, 890 | the historical region of Palestine (Bronze Age to the British Mandate) linked to the modern State of Palestine |
| "Mari", "mari" → `Mari_people` | 8 | 184, 185, 186, 188, 189, 196, 272, 569 | Mari, the Bronze Age city on the Euphrates (wh-569: Mandinka mari, "prince"), linked to the Finno-Ugric Mari people of the Volga |
| "bison", "Bison" → `American_bison` | 7 | 048, 052, 074, 076, 077, 078, 097 | the Ice Age steppe bison of Europe and Beringia linked to the living American bison |
| "altar", "altars" → `Greek_altar` | 8 | 178, 192, 216, 306, 346, 445, 493, 628 | a Sumerian, Mesopotamian, Egyptian, Persian, Carthaginian or Christian altar linked to the Greek altar |
| "Memorial" → `Memorial_(society)` | 6 | 876, 877, 888, 937, 965, 995 | a war or September 11 memorial or the Holocaust Memorial Museum linked to Memorial, the Russian human-rights society |
| "millets" → `Millet_(Ottoman_Empire)` | 5 | 111, 130, 132, 231, 238 | the grain linked to the Ottoman religious community |
| "vizier" → `Vizier_(Ancient_Egypt)` | 5 | 474, 478, 483, 484, 694 | a Samanid, Fatimid, Seljuk or Ottoman vizier linked to the Egyptian office |
| "cell", "cells" → `Cell_(biology)` | 4 | 140, 492, 758, 936 | a cold-storage cell, hermits' cells, prison cells or resistance cells linked to the biological cell |
| "touch" → `Somatosensory_system` | 4 | 073, 260, 814, 857 | "keep in touch" / "did not touch" (a verb) linked to the sense of touch |
| one-offs | 1–2 each | | "Ministry of Munitions" → `Ministry_of_Munitions_(Japan)` (`wh-885`, `wh-886`): the British Ministry of Munitions (1915) linked to the Japanese wartime ministry; "Saga" → `Saga_(city)` (`wh-501`): the Norse saga linked to the Japanese city of Saga; "rags", "rag" → `Raga` (`wh-412`, `wh-577`): "rags" (paper-making) and "coral rag" (a limestone) linked to the Indian raga; "merchant guilds", "merchant guild" → `Merchant_guild_(Russian_Empire)` (`wh-514`, `wh-840`): a medieval European merchant guild and the Canton guild (Cohong) linked to the Russian imperial estate; "New Laws" → `New_Policies_(Song_dynasty)` (`wh-673`): Spain's New Laws of 1542 linked to Wang Anshi's New Policies; "Jin dynasty" → `Jin_dynasty_(266–420)` (`wh-595`): the Jurchen Jin (1115–1234) linked to the Jin of 266–420; "Cyrus" → `Cyrus_the_Great` (`wh-330`, `wh-868`): Cyrus the Younger (wh-330) and the financier Cyrus Field (wh-868) linked to Cyrus the Great; "lime" → `Lime_(material)` (`wh-106`): the lime tree (linden) linked to lime the building material; "tide" → `Tide` (`wh-883`): "helped turn the tide" (a figure of speech) linked to the ocean tide; "Providence" → `Providence` (`wh-816`, `wh-866`): divine providence linked to Providence, Rhode Island; "Tal" → `Tala_(music)` (`wh-146`): Tal-i Iblis, a site in Iran, linked to the tala of Indian music; "Dara" → `Dara_(Gaya)` (`wh-704`): Dara Shukoh, the Mughal prince, linked to Dara, a Gaya state of Korea; "the Emergency", "Emergency" → `The_Emergency_(India)` (`wh-909`, `wh-977`): the Emergency Banking Act (wh-909) and the UN Emergency Force (wh-977) linked to India's 1975–77 Emergency; "Truth" → `Truth` (`wh-982`, `wh-983`): the Truth and Reconciliation Commission linked to the philosophical concept of truth; "Earth" → `Earth` (`wh-254`): "between Heaven and Earth" (Chinese cosmology) linked to the planet; "God" → `God` (`wh-422`): the Egyptians' "God's Land" (Punt) linked to the monotheist God; "Pavlov" → `Ivan_Pavlov` (`wh-070`, `wh-164`): Pavlov, the Moravian Upper Palaeolithic site, linked to the physiologist; "Stanley" → `Stanley,_Falkland_Islands` (`wh-064`, `wh-915`): Stanley Ambrose (wh-064) and Stanley Baldwin (wh-915) linked to the Falklands capital; "newtons" → `Isaac_Newton` (`wh-073`): "100 newtons" (the unit of force) linked to Isaac Newton; "Geometric" → `Geometric_period` (`wh-107`): the Geometric Kebaran (a Levantine microlith industry) linked to Greek Geometric pottery; "Arbela" → `Battle_of_Gaugamela` (`wh-282`): Arbela the Assyrian city (Erbil) linked to the battle; "cosmopolitan" → `Cosmopolitan_distribution` (`wh-290`): "a more cosmopolitan society" linked to the biology term for a worldwide species range; "censorship" → `Roman_censor` (`wh-895`, `wh-965`): modern press censorship linked to the Roman magistrate; "consolidation" → `Memory_consolidation` (`wh-428`, `wh-605`): political or territorial consolidation linked to memory consolidation in the brain; "Hastings" → `Warren_Hastings` (`wh-504`, `wh-509`): Hastings, the town of 1066, linked to Warren Hastings, governor of Bengal; "Tula" → `Tula,_Russia` (`wh-603`, `wh-604`): Tula in Hidalgo, Mexico (the Toltec city) linked to Tula in Russia; "Commonwealth" → `Commonwealth_of_Nations` (`wh-684`): the English Commonwealth of the 1650s linked to the modern Commonwealth of Nations; "whites" → `White_movement` (`wh-744`): "European and other whites" in Jamaica linked to the anti-Bolshevik Whites; "Italic" → `Italic_peoples` (`wh-259`): the Italic branch of Indo-European languages linked to the Italic peoples (low priority) |

**Not counted as wrong, left to §6.** "British", "French" and "German" link to the modern states (`United_Kingdom`, `France`,
`Germany`) on cards about earlier centuries, and "Egypt" links to the modern country's key on six cards about ancient Egypt (`wh-161`,
`wh-163`, `wh-167`, `wh-176`, `wh-202`, `wh-203`). Both are the linker's ordinary choice, used across the site, and Greece's audit did not
count them either; whether a period key should win on an ancient card is a decision. "Rome" linking to the city on cards about the Roman
state was read and judged acceptable.


## 4. Source links: every distinct URL curled once

The wh cards cite **7768 distinct URLs** in 9313 citations. Each was fetched once with `curl -sL`, a 60-second limit and the agent "FolioBot/1.0 (study site)"; every URL that failed for a reason other than 403 was tried a second time later in the run, except the Europe PMC REST calls, of which a 20-URL sample was retried (each answers its 500 only after about 33 seconds). No Wikimedia page was fetched for this section. A bot wall (403) or a busy server is **not** a dead link.

| outcome | URLs | citations | what it means |
|---|--:|--:|---|
| ok | 6259 | 7500 | answered 200 with content (one PubMed page answered 203) |
| blocked to bots (403, 401, or a bot challenge) | 558 | 601 | refused a script: doi.org 323, escholarship.org 39, www.iranicaonline.org 27, www.nber.org 17, www.nationalww2museum.org 16, www.worldhistory.org 12 — open in a browser; not dead |
| Europe PMC REST: server error or no answer | 750 | 972 | every one a `www.ebi.ac.uk/europepmc/webservices/rest/PMC…/fullTextXML` call; 500 after ~33 s on the first pass, 503 on the retry; 2 of a 20-URL retry sample answered 200 — unconfirmed, and see the note below |
| no answer: expired certificate | 114 | 145 | `penelope.uchicago.edu` (LacusCurtius) and `roman-emperors.sites.luc.edu` answered "SSL certificate problem: certificate has expired" on both tries — a reader’s browser will warn too; unconfirmed whether it lasts |
| server error (500, 502, 503) | 21 | 24 | on both tries: journals.uni-lj.si 8, doi.org 3, encyclopedia.ushmm.org 3, totenbuch.awk.nrw.de 1, archive.nyu.edu 1, odysseus.culture.gr 1, www.achemenet.com 1, tdr.lib.ntu.edu.tw 1 — unconfirmed |
| no answer | 40 | 42 | no answer on two tries: web.archive.org 7, doi.org 4, livrepository.liverpool.ac.uk 3, dialnet.unirioja.es 2, magnacarta.cmp.uea.ac.uk 2, newsarchive.berkeley.edu 1 — may be this network; unconfirmed |
| throttled (429) | 0 | 0 | doi.org rate limit on both tries — unconfirmed |
| other | 10 | 11 | 202 queued (Harvard UP, Calisphere, 3 DOIs), 302 loop (Darwin Online, 1 DOI), 405 refused (Open Book Publishers 2, Amherst) — unconfirmed |
| dead (404, 410) | 14 | 16 | gone on both tries — listed below and under their cards in §2 |
| extraction misread (this audit) | 2 | 2 | the URL as read from the citation text lost a closing `)` or kept `&amp;`; the true URL answers 200 — not a fault |

**Dead (listed under their cards in §2 as `S.dead-link`):**

- https://www.eva.mpg.de/documents/Nature/Meyer_Mitochondrial_Nature_2014_1896606.pdf — 404; cited by `wh-033 source 10`
- https://strati.ch/en/stratigraphic/eemian/weichselian — 404 (redirects to lexic.swissgeol.ch, which answers 404); cited by `wh-052 source 13`
- https://www.nhm.at/en/research/prehistory/research/venus-research — 404; cited by `wh-071 source 2`, `wh-072 source 2`
- https://www.scielo.org.za/pdf/sajs/v104n5-6/a0310406.pdf — 404; cited by `wh-006 source 13`
- https://www.eva.mpg.de/documents/Nature/Malaspinas_Genomic_Nature_2016_2351078.pdf — 404; cited by `wh-092 source 3`
- https://www.harrassowitz-verlag.de/ddo/artikel/84991/978-3-447-11367-0_Free%20Open%20Access%20Download.pdf — 410 Gone; cited by `wh-178 source 2`
- https://zh.wikisource.org/wiki/%E7%8E%8B%E7%A6%8E%E8%BE%B2%E6%9B%B8/%E5%8D%B7%E4%BA%8C%E5%8D%81%E4%BA%8C — 404; cited by `wh-532 source 2`
- https://asia.isp.msu.edu/index.php/download_file/view/391/280 — 404; cited by `wh-537 source 2`
- https://knittingtogether.org.uk/industry-timeline/enterprise-and-innovation-1750-1810/early-cotton-spinners/ — 404 (redirects to www.leicestermuseums.org, which answers 404); cited by `wh-781 source 6`, `wh-782 source 8`
- https://campus.murraystate.edu/academic/faculty/kBinfield/luddites/LudditeHistory.htm — 404; cited by `wh-791 source 1`
- https://doi.org/10.15286/jps.124.4.419-443 — 404 (redirects to thepolynesiansociety.org, which answers 404); cited by `wh-156 source 9`
- https://doi.org/10.15286/jps.123.1.9-28 — 404 (redirects to thepolynesiansociety.org, which answers 404); cited by `wh-156 source 10`
- https://doi.org/10.31338/0082-044x.swiatowit.62.7 — 404 (redirects to swiatowitwuw.pl, which answers 404); cited by `wh-173 source 14`
- https://www.junobeach.org/canada-on-d-day-by-the-numbers/ — 404 (redirects to www.junobeach.org, which answers 404); cited by `wh-937 source 8`

Not one of these is a 451 (withdrawn for legal reasons); `S.withdrawn` has no hit.

**Unconfirmed — re-try before acting** (server errors, no answer, throttled and other; not added to §2; the Europe PMC and expired-certificate groups are summarised, not listed):

- https://journals.uni-lj.si/DocumentaPraehistorica/article/download/35.1/1787/3393 (500) — `wh-051 source 18`, `wh-108 source 3`
- https://journals.uni-lj.si/DocumentaPraehistorica/article/download/37.21/1713 (500) — `wh-123 source 1`
- https://journals.uni-lj.si/DocumentaPraehistorica/article/download/42.25/5104 (500) — `wh-123 source 7`
- https://journals.uni-lj.si/DocumentaPraehistorica/article/download/13604/14506 (500) — `wh-123 source 5`
- https://journals.uni-lj.si/DocumentaPraehistorica/article/download/44.17/7352/17375 (500) — `wh-144 source 1`
- https://totenbuch.awk.nrw.de/projekt/das-totenbuch (503) — `wh-215 source 7`
- https://journals.uni-lj.si/as/article/download/13343/13754 (500) — `wh-252 source 1`
- https://journals.uni-lj.si/as/article/download/7001/7014 (500) — `wh-252 source 6`
- https://archive.nyu.edu/bitstream/2451/28263/2/D172-Alexandria%20Library%20of%20Dreams.pdf (503) — `wh-335 source 5`
- http://odysseus.culture.gr/h/3/eh351.jsp?obj_id=2369 (503) — `wh-262 source 3`
- http://www.achemenet.com/pdf/in-press/Rollinger-Iran.pdf (503) — `wh-299 source 2`, `wh-300 source 2`
- http://tdr.lib.ntu.edu.tw/jspui/handle/123456789/57017 (503) — `wh-535 source 5`
- https://journals.uni-lj.si/as/article/download/7523/7430/17522 (500) — `wh-716 source 5`
- https://festival.si.edu/past-program/1992/creativity-and-resistance-maroon-culture-in-the-americas (500) — `wh-734 source 3`
- https://doi.org/10.17746/1563-0110.2017.45.3.029-040 (503) — `wh-152 source 11`
- https://encyclopedia.ushmm.org/content/en/article/world-war-ii-in-depth (502) — `wh-916 source 1`
- http://www.scielo.org.co/scielo.php?script=sci_arttext&pid=S0120-338X2011000100001 (503) — `wh-744 source 3`
- https://encyclopedia.ushmm.org/content/en/article/blitzkrieg-lightning-war (502) — `wh-919 source 1`
- https://encyclopedia.ushmm.org/content/en/article/neville-chamberlain (502) — `wh-915 source 1`
- https://doi.org/10.33182/aijls.v2i1.2094 (500) — `wh-190 source 12`
- https://doi.org/10.15688/jvolsu4.2017.5.24 (503) — `wh-452 source 7`, `wh-688 source 3`
- https://doi.org/10.48738/2022.iss2.83 (no answer) — `wh-024 source 2`
- https://newsarchive.berkeley.edu/news/media/releases/2009/10/01_ardiskeleton.shtml (no answer) — `wh-008 source 6`
- https://animal-representation.cnrs.fr/s/bjc/item/6239 (no answer) — `wh-074 source 3`
- https://livrepository.liverpool.ac.uk/3004228/ (no answer) — `wh-163 source 12`
- https://livrepository.liverpool.ac.uk/3112952/ (no answer) — `wh-169 source 12`
- https://web.archive.org/web/20250219062110/https://www.penn.museum/sites/expedition/texts-tablets-and-teaching/ (no answer) — `wh-182 source 6`
- https://web.archive.org/web/20250217183407/https://www.penn.museum/sites/expedition/from-clay-to-computers/ (no answer) — `wh-182 source 8`
- https://web.archive.org/web/20241208031309/https://www.penn.museum/sites/expedition/trials-of-strength/ (no answer) — `wh-182 source 7`
- https://disegnarecon.univaq.it/ojs/index.php/disegnarecon/article/view/1103 (no answer) — `wh-267 source 5`
- https://web.archive.org/web/20260801011930/https://www.penn.museum/sites/journal/550/ (no answer) — `wh-183 source 2`
- https://web.archive.org/web/20241011150709/https://www.penn.museum/sites/expedition/mesopotamian-motifs-in-the-early-chapters-of-genesis/ (no answer) — `wh-183 source 7`
- https://web.archive.org/web/20230526062439/https://www.penn.museum/sites/expedition/the-uses-of-writing/ (no answer) — `wh-183 source 8`
- https://ccdl.claremont.edu/digital/api/collection/cce/id/806/download (no answer) — `wh-455 source 5`
- https://web.archive.org/web/20261208043029/https://www.penn.museum/sites/journal/1119/ (no answer) — `wh-191 source 7`
- https://buddhism.lib.ntu.edu.tw/FULLTEXT/JR-AN/102894.htm (no answer) — `wh-415 source 7`
- https://landesmuseum-mv.de/en/topic-in-timespan/politics-1350-up-to-1400/ (no answer) — `wh-515 source 5`
- https://www.worldtreeproject.org/exhibits/show/miscon/hornvikes (no answer) — `wh-498 source 7`
- https://livrepository.liverpool.ac.uk/3007141/ (no answer) — `wh-499 source 6`
- https://doi.org/10.31250/2618-8619-2019-3%285%29-142-163 (no answer) — `wh-128 source 15`
- https://folklore.elpub.ru/jour/article/download/240/208 (no answer) — `wh-568 source 4`
- https://zim.gov.zw/index.php/my-government/government-ministries/national-symbols/464-zimbabwe-bird (no answer) — `wh-579 source 9`
- https://chinajapan.org/articles/09.2/09.2chase13-23.pdf (no answer) — `wh-537 source 1`
- https://dialnet.unirioja.es/descarga/articulo/1977009.pdf (no answer) — `wh-621 source 1`
- https://numismatics.org/exhibits/the-medieval-west/ (no answer) — `wh-623 source 3`
- https://magnacarta.cmp.uea.ac.uk/read/magna_carta_1215/Clause_39?com=%21all (no answer) — `wh-513 source 2`
- https://magnacarta.cmp.uea.ac.uk/about/historical_intro (no answer) — `wh-513 source 3`
- https://publikationen.uni-tuebingen.de/xmlui/bitstream/10900/112615/1/Leppin_306.pdf (no answer) — `wh-637 source 4`
- https://koreascience.or.kr/article/JAKO200071663777112.page (no answer) — `wh-526 source 7`
- https://www.saet.ac.uk/Christianity/CouncilofTrent (no answer) — `wh-642 source 2`
- https://arts.st-andrews.ac.uk/philosophicaltransactions/brief-history-of-phil-trans/ (no answer) — `wh-655 source 3`
- https://bearingwitness.winterthur.org/coin-story/ (no answer) — `wh-672 source 4`
- https://www.chinajapan.org/articles/15/mizuno15.108-144.pdf (no answer) — `wh-723 source 7`, `wh-724 source 3`
- https://dialnet.unirioja.es/descarga/articulo/4467403.pdf (no answer) — `wh-771 source 4`
- https://wp.druid.dk/wp/20010005.pdf (no answer) — `wh-779 source 4`, `wh-780 source 8`
- https://jahis.law.nagoya-u.ac.jp/scapindb/docs/scapin-244 (no answer) — `wh-845 source 7`
- https://ped.muni.cz/en/research/research-and-development/publications/1170098 (no answer) — `wh-965 source 11`
- https://www.npr.org/sections/parallels/2014/05/20/313961978/25-years-on-mothers-of-tiananmen-square-dead-seek-answers (no answer) — `wh-986 source 7`
- https://www.cbc.ca/news/world/1960-the-year-of-africa-1.909381 (no answer) — `wh-979 source 1`
- https://doi.org/10.25965/dire.852 (no answer) — `wh-467 source 7`
- https://doi.org/10.22201/fesa.26832917e.2023.5.1.304 (no answer) — `wh-665 source 7`
- https://darwin-online.org.uk/content/contentblock?itemID=F937.1&viewtype=text&basepage=1&hitpage=214 (302) — `wh-004 source 8`, `wh-012 source 8`
- https://books.openbookpublishers.com/10.11647/obp.0219/ch7.xhtml (405) — `wh-456 source 1`
- https://doi.org/10.18814/epiiugs/2018/018016 (302) — `wh-114 source 8`
- https://doi.org/10.1515/opar-2022-0317 (202) — `wh-123 source 11`
- https://www.amherst.edu/system/files/Jackson%20Marco%20Polo.pdf (405) — `wh-536 source 1`
- https://www.hup.harvard.edu/books/9780674187467 (202) — `wh-550 source 1`
- https://books.openbookpublishers.com/10.11647/obp.0391.01.pdf (405) — `wh-585 source 1`
- https://calisphere.org/exhibitions/essay/4/gold-rush/ (202) — `wh-816 source 9`
- https://doi.org/10.22004/ag.econ.16053 (202) — `wh-167 source 14`
- https://doi.org/10.1515/jiqsa-2024-0012 (202) — `wh-459 source 5`

**Expired certificate** — 114 URLs in 145 citations on 68 cards (ids without `wh-`): 177, 202, 207, 209, 214, 288, 295, 306, 307, 308, 318, 320, 323, 324, 332, 334, 335, 336, 337, 338, 339, 340, 341, 342, 344, 345, 346, 347, 348, 349, 350, 351, 352, 353, 354, 355, 356, 357, 358, 359, 360, 361, 362, 363, 364, 365, 366, 367, 368, 369, 370, 371, 372, 373, 374, 375, 384, 390, 436, 438, 439, 440, 441, 442, 487, 488, 589, 590.

**Europe PMC REST links** — the wh cards cite 897 `fullTextXML` URLs in 1146 citations on 353 cards; 750 of them failed in this run. Whether or not the service answers, the link is the wrong one for a reader: it is a web-service call that returns raw JATS XML, not a page. The same article opens as a page at `https://europepmc.org/article/PMC/PMC…` (or `https://pmc.ncbi.nlm.nih.gov/articles/PMC…/`), the same PMC id. This is a decision for §6, not a dead link; Greece’s audit met the same calls on `gr-905` and listed them as no answer.

**Landing pages, not the cited page** (a decision, not a fault — Greece’s "Fixed since" left them to the owner): `archive.org/details/…` with no `/page/N` 341 URLs in 465 citations; whole Project Gutenberg books 212 URLs in 291 citations, where a chapter anchor would serve; OAPEN/DOAB records 12 URLs in 23 citations; GRBS article landing pages 10. One citation redirects to a home page: `wh-677 source 2`, a Cambridge library page that now lands on the libraries’ front page — unconfirmed whether the page moved or went.


## 5. The source sample: 30 cards, every table row and data-section row

**The draw.** Six cards per difficulty, from a linear congruential generator seeded with **`20261220`** (`s = (s × 1103515245 + 12345) mod
2³¹`, computed in BigInt, pools sorted by id): d1 `wh-361` `wh-366` `wh-571` `wh-636` `wh-817` `wh-983` · d2 `wh-282` `wh-330` `wh-537`
`wh-694` `wh-869` `wh-971` · d3 `wh-034` `wh-056` `wh-195` `wh-258` `wh-616` `wh-715` · d4 `wh-031` `wh-074` `wh-083` `wh-094` `wh-137`
`wh-277` · d5 `wh-014` `wh-060` `wh-066` `wh-093` `wh-096` `wh-585`.

**The method.** As for Greece: each card's data-section rows were given the markers `dateLineCites` derives at render time (the function
sliced from `app.js` and run under Node); the sampled cards carry no example table, so every row checked is a data-section row. For each
row the URLs of the sources its markers point at were fetched; the row's figures and proper names were looked for in their text (PDFs
through `pdftotext`), and some rows whose tokens were not all found were read by hand. **123 rows on 30 cards.**

**The result. No row was found contradicted by its source.** 77 rows had every figure and name in at least one cited source's text. One more was confirmed by hand:
`wh-094` (Lake Mungo burial) "c. 40,000 years ago" matches the source's 40 ± 2 kyr. Two were half confirmed: `wh-060` (Aterian) 145,000 BP
is the source's 145 ka and `wh-031` (cooking hypothesis) 1.9 Mya is in its source, but the other end of each range is not. The other 45 rows
could not be confirmed, for these reasons:

| card | row | why it could not be confirmed |
|---|---|---|
| `wh-361` *(d1)* | Rome’s total, 11 | no marker: no background sentence or source title vouches for it (`D.uncited`) |
| `wh-366` *(d1)* | Great Fire, 64 CE | its only marker points at Tacitus on LacusCurtius (`penelope.uchicago.edu`), which answered with an expired certificate |
| `wh-983` *(d1)* | Birth, 18 July 1918, Mvezo | the cited Nobel biography gives the date and Transkei but not Mvezo — **the place is unconfirmed by its marker** |
| `wh-983` *(d1)* | Death, 5 December 2013, Johannesburg | no marker (`D.uncited`) |
| `wh-282` *(d2)* | Empire c. 912 – 609 BCE; Heartland; Extent | not found in the fetched source's text (machine search; not read by hand); the other markers are Europe PMC REST calls that did not answer |
| `wh-537` *(d2)* | Result, both repelled | no marker (`D.uncited`) |
| `wh-694` *(d2)* | Troops, up to 200,000 Ottomans, c. 70,000 – 85,000 relief army | source 1 gives about 70,000 for the relief army, not 85,000; source 6 is an `archive.org` catalogue page with no text — **85,000 unconfirmed** |
| `wh-694` *(d2)* | Result, Christian coalition victory | no marker (`D.uncited`) |
| `wh-034` *(d3)* | Status, ‘the muddle in the middle’ | source 4 returned a short page with no article text |
| `wh-195` *(d3)* | Diaries kept 652 – 61 BCE; Paid by Esagila | not found in the fetched sources' text (machine search; not read by hand) |
| `wh-258` *(d3)* | In use c. 3300 – 2500 BCE; Widest extent by 3000 BCE | not found in the fetched sources' text (machine search; not read by hand); Europe PMC REST markers did not answer |
| `wh-616` *(d3)* | Greatest extent, c. 1400 – 1500 | no marker (`D.uncited`) |
| `wh-715` *(d3)* | Beijing taken 25 April 1644; Qing entered 6 June 1644 | cited to an `archive.org` catalogue page (no text) — unconfirmed |
| `wh-031` *(d4)* | Shift placed c. 1.7 Mya; Secure fire; Proposed 1999, by Richard Wrangham; Evidence | 1.7 not in source 1 or 2; the PMC pages for sources 3, 6 and 7 returned short pages; the given name is not in source 1 |
| `wh-074` *(d4)* | In use c. 20,500 – 14,000 BP; Named after; Range | not found in the fetched sources (sources 2 and 7, machine search); source 3 did not answer |
| `wh-083` *(d4)* | Size, often under 40 mm | not found in sources 1 and 5 (machine search) |
| `wh-137` *(d4)* | Lasted; Region; Status; Hallmarks | every marker points at a PMC page that returned a short page without the article |
| `wh-014` *(d5)* | Found 2011, west of Lake Turkana | the PMC page returned a short page |
| `wh-060` *(d5)* | Hallmark; Region; the 30,000 of In use | no marker for Hallmark; source 2 (a Europe PMC REST call) did not answer |
| `wh-066` *(d5)* | all four rows | the one source the markers point at answered 403 |
| `wh-093` *(d5)* | Location | source 2 answered 503 |
| `wh-096` *(d5)* | all four rows | sources 2–4 answered 503 (Europe PMC REST); source 1 a short page |
| `wh-585` *(d5)* | Baqt pact 651 or 652 CE; Capital, Old Dongola | the source is an Open Book Publishers chapter, which answered 405 to a script |

So the sample's shortfall is access, not error: the d4 and d5 prehistory cards lean on Europe PMC REST calls (§4) that would not answer, and
seven rows carry no marker at all. Two place or figure claims (`wh-983` Mvezo, `wh-694` 85,000) are not in the source their marker names.

## 6. Needs a human decision

1. **The glossary's common-word aliases (§3).** The wrong senses on 126 of the 162 affected cards come from 11 keys whose aliases catch ordinary words or another
   thing of the same name: `Han_system` ("Han", 26 cards — even `wh-408`, the Han dynasty card), `Greece` ("Greek", 46), `State_of_Palestine`
   ("Palestine", 14), `Mari_people`, `American_bison`, `Greek_altar`, `Memorial_(society)`, `Millet_(Ottoman_Empire)`,
   `Vizier_(Ancient_Egypt)`, `Cell_(biology)`, `Somatosensory_system`. Removing or narrowing those aliases fixes every collection at once;
   rows in `GLOSS_OFF_CARD` fix one card at a time (it already carries 23 wh rows). Which? And should "Greek" point at `Ancient_Greece` or
   at no key? The same decision covers "British"/"French"/"German" and ancient "Egypt" (§3, last paragraph).
2. **Europe PMC REST links (§4).** 1,146 citations on 353 wh cards (and some on Greece's) link to 897
   `www.ebi.ac.uk/europepmc/webservices/rest/PMC…/fullTextXML` URLs: a web-service call that returns raw XML, and that failed in this run
   for 750 of them. Rewrite them all to the reader page of the same PMC id (`europepmc.org/article/PMC/PMC…` or
   `pmc.ncbi.nlm.nih.gov/articles/PMC…/`)? It is a mechanical change, but it touches 353 cards' sources.
3. **Expired certificates (§4).** 145 citations on LacusCurtius (`penelope.uchicago.edu`) and *De Imperatoribus Romanis*
   (`roman-emperors.sites.luc.edu`) fail with "certificate has expired". Wait and re-check, or move the ancient texts to another host
   (Perseus, the Latin Library)?
4. **Landing pages (§4).** 465 citations open an `archive.org` record with no page and 291 a whole Gutenberg book. Greece's "Fixed since"
   left this to the owner; the same choice stands here — add `/page/N` and chapter anchors, or accept landing pages.
5. **Birth and death rows against "every figure in the background".** The four-tidbit data section asks for a person's birth and death; the
   refinement audit's rule asks that the background state every data-section year. Cards whose birth or death row has a year the background
   never gives (`D.not-in-prose`), e.g. `wh-189`, `wh-221`, `wh-225`, `wh-284`, `wh-287`, `wh-300`, `wh-303`, `wh-308`, `wh-331`, `wh-546`,
   `wh-569`, `wh-570`, `wh-590`, `wh-667`, `wh-712`, `wh-901`, `wh-954`, `wh-983`: add the year to the background, or relax the rule for
   birth and death rows? The 22 "century" hits of `D.not-in-prose` are checker false positives and want a fix in `wh-audit.js`, not cards.
6. **`cardYears` and "years ago" / BP.** The parser reads "c. 2,000 BP" as −2000 and "N years ago" without the 1950 (or present-day) offset
   (`wh-153`, `wh-175`, `wh-391` and the deep-time cards). For deep time the error is negligible; for the Holocene cards it moves a pin by
   about 2,000 years. Teach the parser the offset, or keep BP rows out of the order checks?
7. **Wikipedia links (unconfirmed).** Six links resolve to a broader article than the answer: `wh-063` Palaeolithic burial → *Paleolithic
   religion*, `wh-644` wars of religion → *Religious war*, `wh-648` witch trials → *Witch hunt*, `wh-943` displaced persons → *Forced
   displacement*, and `wh-205`, `wh-277`. Ten cards have no link though an article seems to exist: `wh-069` (Lion-man), `wh-126` ('Ain
   Ghazal), `wh-499` (Lindisfarne raid), `wh-686` (bombard), `wh-298` (coinage), `wh-088`, `wh-351`, `wh-722`, `wh-891`, `wh-913`. Each wants
   a glance and, if right, a `manual` entry in `wiki-links.json`.
8. **Two rows out of chronological order (`D.order`).** `wh-669` puts "Beans in Europe, mid-1500s" after a later row and `wh-826` "Peak
   1884 – 1900" likewise. Reorder, or are these deliberately grouped by theme?
9. **Rows with no sort year (`D.unreadable`).** `wh-110`, `wh-136`, `wh-164` date a row by a century or millennium alone, so the pin and the
   order check cannot read it. Give a year (c. …), or accept it?
10. **Cited authors' given names (`S.author-name`).** `wh-057`, `wh-062`, `wh-066`, `wh-068`, `wh-854`: a given name differs from the record
    at the cited source (e.g. a first name where the article prints another). Confirm against the article before correcting.
11. **Pictures.** 89 cards load the full-size original (Greece's "Fixed since" accepts 960, 1280 and 1920 px thumbnails only); 15 load a 500
    px thumbnail; three Met Museum images (`wh-046`, `wh-215`, `wh-380`) and one TIFF-derived 1920 px JPEG (`wh-738`) are fine as they are.
    201 cards have no picture at all — a fill-in thread, not a fix.
12. **Cross-collection duplicate pictures (`I.duplicate`).** `wh-163`/`art-032`, `wh-201`/`eg-091`, `wh-219`/`eg-221`, `wh-241`/`in-042`,
    `in-751`, `wh-346`/`rm-210`, `wh-540`/`ko-291`, `wh-593`/`ru-091` share a file. Allowed across collections, or replace?

## 7. A suggested order for the fix threads

1. **Glossary aliases** (decision 1): one small thread in `glossary.js` (or the linker's sense rules) clears the recurring wrong links on 126 wh
   cards and the same words elsewhere; then the 42 one-off wrong senses as `GLOSS_OFF_CARD` rows.
2. **Dead links** (15 cards, 16 citations, §4): replace or drop each source; re-check the 24 server errors and 42 no-answers first.
3. **Europe PMC REST → reader pages** (decision 2): mechanical, one script, 353 cards' sources; then re-run the §5 sample's
   prehistory cards, whose rows could not be checked because of it.
4. **Data sections**: the 75 cards with uncited rows (`D.uncited`), then `D.ancient-only` (10), `D.not-in-prose` (35, after decision 5),
   `D.fig-not-in-prose` (9), `D.place` (2), `D.order` (2), `D.unreadable` (3), and the 25 missing `chronology-pins` rows.
5. **Sources**: 257 cards with a source no marker points at (`S.unreferenced`) — cite it or drop it; the two under the bar (`wh-324`,
   `wh-403`); the 19 `S.modern-cap` cards and `wh-004`'s over-cited Australian Museum; the five author names (decision 10).
6. **House style**: 132 cards with number words from 11 up (`N.number-word`, the ledger), the four "per cent", five century words, one
   centuries numeral, the background shape and length leads (`B.*`, 16), `W.*` (7).
7. **Pictures and maps**: the 89 originals to 1280 px thumbnails, the 15 500 px thumbnails, then the six missing locators (`L.missing`)
   and, as a separate fill-in, the 201 cards with no picture.
8. **Leads to read, not fix**: `G.date` (9), `S.chip?` (14), `Y.title-*` (12), `I.caption-source` (1).

## 8. Fixed since (2026-12-20)

The fix thread for this report ran in the same branch (PR #1109). What it changed, what it corrected
in this report, and what it left for a human.

**Fixed**
- Number words to numerals on 125 cards; six sentence-initial numbers reworded; "per cent" to "%"; century words to numerals; `wh-535`'s *Book of Changes* in italics; three data-section ranges spaced.
- Five author names that the citations had wrong (`wh-057`, `062`, `066`, `068`, `854`).
- 1,146 Europe PMC REST links rewritten to the PMC reader page, PubMed or doi.org.
- 45 pictures resized to standard thumbnails: originals over 1,280 px now use a 1,280 px thumbnail, and 500 px thumbnails went up to 960 px.
- Glossary wrong senses: 99 cards get `GLOSS_OFF_CARD` entries; `Han_system` is case-sensitive (lowercase "han" still links), and `Greece` no longer claims "Greek(s)". None of the 175 senses in §3 remain in a browser check.
- Twelve Wikipedia links corrected in `wiki-links.json` (manual); `wh-063`, `205`, `277` and `351` kept and marked manual.
- Locators added to `wh-012`, `468`, `497`, `509`, `837` and `922`; places and indexes regenerated.
- The research slices (§2 and §5): unsupported data-section rows and background claims sourced, softened or dropped; dead links replaced; sources supporting nothing dropped, with markers renumbered. Notable: `wh-937` now gives 340 dead in the 3rd Canadian Division; `wh-983` drops Mvezo; `wh-902` says "50 or 100"; `wh-557`'s height row is replaced by the moat's width; the modern scholars on `wh-632` and `wh-511` are removed.
- Chronology pins added for 11 dated cards (`docs/wh-chronology.md`).
- Tools: `greece-audit.js` `D.not-in-prose` accepts a round year at the edge of a century the background names, and `I.duplicate` compares a thumbnail's file name; five non-scholar phrases added to `check-cards.js` `NOT_A_SCHOLAR`.

**Corrections to this report**
- `wh-694`'s 85,000 is confirmed: Malden p. 77 gives it. The §5 finding was wrong.
- The 74 originals of 1,280 px or less are fine as they are: no heavier than a thumbnail.
- `F.no-pin-row` over-counted: the 13 undated data sections need no pin.
- `D.order` on `wh-669` and `wh-826` were parser false positives.
- `wh-593`'s "probably 1167" is confirmed on the Columbia page.

**Left for a human**
- Pinned birth or death rows still without a source: `wh-189`, `221`, `225`, `249`, `284`, `287`, `338` (813 – 728), `350`, `384`, `569`, `570`, `590`, `667`, `712` (1435), `734`, `901` (16 Oct 1952), `954` (1943). `wh-667`'s pin may be wrong: Prescott gives 1471.
- Sources that cannot be reached from a script (Iranica, the UCLA Encyclopedia of Egyptology, escholarship, MUSE, the National WWII Museum): `wh-205`, `206`, `214`, `216`, `228`, `230`, `244`, `307`, `539`, `809`, `837`, `936`.
- Sources that support nothing on cards already at their source bar: `wh-213` s8, `221` s7, `257` s6, `267` s6.
- Still over the per-host caps: `wh-077` (7 Ministère de la Culture), `wh-004` (Smithsonian 6, Australian Museum 3).
- Dead links: `wh-071` and `072` (NHM Vienna), `wh-537` s2, and `wh-781`, `782`, `791` (Wayback snapshots exist, but web.archive.org refuses this network).
- Not attempted: the expired certificates (penelope, luc.edu); the landing-page links (archive.org, Gutenberg); the 201 cards with no picture; the 7 pictures shared with other collections; the `cardYears` BP offset in `app.js`; the three `title-plain` false positives in data values and cites; `wh-318`'s "Thirty", a proper name that `house-numbers.js` flags.
