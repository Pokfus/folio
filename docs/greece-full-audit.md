# Ancient Greece — the full audit of all 1,000 cards (Dec 2026)

**Report only.** Nothing on any card, in the glossary or in `app.js` was changed by this audit (a separate thread is reworking the
difficulty-2 cards, so `data.js`, `data-extra/` and `app.js` were not touched). This file is the work list for later fix threads, batch by
batch. It complements `docs/greece-refinement-audit.md` (the rules and the Sep–Oct 2026 ledger) and does not repeat its reasoning.

## Fixed since (2026-12-19, on request)

The owner asked for the picture rule to be made "whatever is most practical" and for the citation failures, the data sections
(chronology consistency) and every glossary issue below to be fixed. The 118 difficulty-2 cards still waiting for the rework thread
(no example table) were left alone throughout; their findings below still stand.

- **Pictures.** The rule (`docs/greece-refinement-audit.md`, Images) now accepts any standard Commons thumbnail (960, 1280 or 1920 px);
  a new picture takes 960 px, or the original when the file is narrower. The full-size originals of §2 were moved to the 960-pixel
  thumbnail, the files under 960 px keep their original, and the three `?utm_source` links lost the query string.
- **Citations.** The dead Pechatnova PDF (`gr-663`, `gr-665`) now points at the journal's own copy, checked to be the same article;
  `gr-874`'s withdrawn chapter PDF (HTTP 451) is cited as the printed book with its catalogue record. The server-error links were
  tried again: `odysseus.culture.gr` fails at this session's proxy (a connection timeout), and the Perseids CTS server still answers 502,
  so both stay **unconfirmed**, not faults. The landing-page citations (GRBS, archive.org, OAPEN) resolve and were left as they are.
  §5: `gr-445`'s length row is in the prose with its marker; the Acropolis Museum and YSMA pages refuse every automated fetch, so
  `gr-494` and `gr-644` stay unconfirmed; Perseus confirms Acropolis 654 as "ca. 560 BC" with "a broad, v-shaped, archaic smile" (`gr-334`);
  `gr-593`'s 440 – 430 BCE is in BMCR 2021.04.10, and its 460 – 450 BCE is stated on none of its pages (BMCR 2013.04.06 has "the late
  460s and early 450s") — **still to decide**.
- **Data sections.** D.order and D.pin are clear outside the pending cards, except `gr-483`, `gr-521` and `gr-701`, whose rows are in
  order but whose month-and-range values the sort parser misreads. D.not-in-prose went from 118 cards to the pending ones and the size
  rows: 117 data sections were rewritten from their own background (every figure now in the prose, ages and places the prose does not
  state removed), 18 cards that had none got one, short split years are written in full ("307/306", which the parser read as 6 BCE),
  and the `chronology-pins` block was re-synced to the data sections (`docs/greece-chronology.md`).
- **Glossary.** "Greek(s)" opens Ancient Greece and "Earth" the goddess across the collection; "elder", "spoke", "liberator" and
  "Pilgrims" no longer reach the Russian, wheel, American-newspaper and Plymouth terms outside their collections; the one-card
  wrong senses are opted out in `GLOSS_OFF_CARD_GR` (`app.js`). Medea's links were already right (hand-written); its Learn-more link now
  opens the figure, not the play. The French / German / British links were left: they are the modern states, the right sense.

**Measured on 19 Dec 2026** against `main` at `fed77e0`. Where the cards stand: difficulty 1, 86 cards, all reworked (each has a table);
difficulty 2, 144 cards, 26 with a table (the brief said 28 reworked — the two-card gap is unconfirmed: either two reworked cards carry no
table or the figure is off), the other 118 belong to the rework thread and every finding on them is labelled **"d2, pending rework"**;
difficulty 3, 319; difficulty 4, 297; difficulty 5, 154 — none reworked.

**How to read a finding.** Each is one line under its card: the rule in code type, then what is wrong. A finding marked *unconfirmed* is a
lead the audit could not settle; never "fix" one without checking it. A rule ending in `?` is a lead by design (the checker cannot be sure).
Nothing here is a proposed text: per the house rules, a fix thread researches and sources its own correction.

## 0. What was run

| check | result for the `gr-` cards |
|---|---|
| `node .claude/greece-audit.js` | 1000 cards; counts per rule and difficulty in §1. Against the last run in the brief: `D.not-in-prose` 118, `S.unreferenced` 349, `I.none` 196, `S.chip?` 120, `D.pin` 9, `Q.date` 13, `Q.sibling` 22, `L.missing` 6, `B.length` 4, `I.duplicate` 1 — the same. **Changed:** `D.era` 17 → 12, `D.not-a-date` 20 → 0, and a new rule `D.order` (21 cards, the 2026-12-19 rule that dated rows run in order). `W.count` 1000 (expected; ignored). |
| `node .claude/check-cards.js --prefix=gr-` | all card rules pass; one note, `no-picture` on 196 cards (the `I.none` set) |
| `node .claude/check-style.js` | one gr hit: a `[number-word]` inside the verbatim Thucydides 1.96 quotation on `gr-451`, `gr-452`, `gr-454` — quotations are exempt; no fix |
| `node .claude/check-questions.js` | all question rules pass |
| `node .claude/house-numbers.js --check` | clean against the ledger (it only goes down). The full list (`node .claude/house-numbers.js`) has **126 gr cards** with a number from 11 up in words (`N.number-word`) and **no** translator in a `quote.cite` (`Q.translator` 0). Numbers *under* 11 written as digits are not checked by any tool; this audit's heuristic lead is `N.digit-under-11?` (227 cards, many fine — "6 kilometres", "Book 3"). |
| `node .claude/scholar-names.js --list` | 0 cards name a modern scholar in a background |
| `node .claude/check-cite-authors.js --prefix=gr-` | 12 citations with a checkable record, no given-name mismatch |
| `node .claude/source-audit.js` | every gr card meets its source bar (`srcTargetFor`); 0 below it |
| `node .claude/apply-wiki-links.js --check` | fails site-wide on 40 `jp-` cards with no entry; **no gr line** |
| `node .claude/migrate-places.js --check` | 32 failures, all `rm-`; **no gr line** |
| `node .claude/atlas-build/build-card-places.js --check` | in step |
| `node .claude/atlas-build/build-card-faces.js --check` | ok (980 map cards resolve) |
| `node .claude/test-card-plans.js` | 580 passed, 0 failed |
| grep of the gr backgrounds | no "Wikipedia"; number words from 11 up — see `N.number-word` |
| field coverage (one `loadCards()` script) | §1 rows starting `F.` |
| glossary auto-links (one Playwright page, 900 px, every gr card) | 17,768 links dumped (`GLOSS_OFF_CARD` respected, as the page applies it); wrong senses in §3 and per card (`G.sense`) |
| every distinct source URL curled once (4,349) | §4 |
| 30-card source sample (seed `20261219`) | §5 |

**Checker false positives to fix in the tool, not on cards:** all 12 `D.era` findings are measurements or troop counts ("c. 115 × 46 m",
"353 Greek, 600 Persian") read as years; all 13 `Q.date` findings are counts in the question ("300 picked men", "200 measures", "over 700
books") read as years. They are listed per card so a fix thread can confirm and skip them.

## 1. Summary — cards with each finding, by difficulty

Counts are CARDS (a card with three dead links counts once). Difficulty totals: d1 86 · d2 144 (26 with a table, 118 pending rework) · d3 319 · d4 297 · d5 154.

| rule | what it means | d1 | d2 | d3 | d4 | d5 | all |
|---|---|--:|--:|--:|--:|--:|--:|
| `B.length` | background outside 270–330 words | 0 | 0 | 0 | 3 | 1 | 4 |
| `D.era` | a year under 1000 without an era (all 12 are measurements or counts: checker false positive) | 0 | 0 | 7 | 5 | 0 | 12 |
| `D.not-in-prose` | a data-section year that the background never states (on 5 cards — gr-202, 505, 506, 507, 804 — the number is a measurement: checker false positive) | 0 | 15 | 52 | 44 | 7 | 118 |
| `D.order` | data-section rows not in chronological order (mostly an "Also dated" row after the main one) | 3 | 1 | 6 | 5 | 6 | 21 |
| `D.pin` | a chronology-pins year missing from the data section | 1 | 2 | 5 | 1 | 0 | 9 |
| `F.cell-no-marker` | a table cell (after the first column) with no footnote marker | 11 | 2 | 0 | 0 | 0 | 13 |
| `F.locator-not-plain` | a concept, practice or people card whose locator is not `plain` | 5 | 2 | 8 | 7 | 3 | 25 |
| `F.no-locator` | no locator at all (coverage) | 3 | 59 | 155 | 171 | 78 | 466 |
| `F.no-ns-undatable` | no data section, marked `undatable` (as intended) | 12 | 25 | 33 | 29 | 16 | 115 |
| `F.no-ns-unmarked` | no data section and not marked `undatable` | 0 | 1 | 7 | 9 | 3 | 20 |
| `F.no-pin-row` | a data section but no row in `chronology-pins` | 5 | 5 | 10 | 11 | 5 | 36 |
| `F.no-places` | no Atlas `places` id (coverage) | 12 | 67 | 186 | 186 | 86 | 537 |
| `F.no-table` | no example table (coverage; only difficulty 1 is meant to have one so far) | 0 | 118 | 319 | 297 | 154 | 888 |
| `F.no-wiki` | no Wikipedia link (often an answer with no dedicated article) | 1 | 14 | 59 | 105 | 67 | 246 |
| `F.ns-year-not-pinned` | a data-section year missing from the card's `chronology-pins` row | 15 | 20 | 67 | 62 | 9 | 173 |
| `F.picture-1280` | picture is the 1280px thumbnail, not 960px | 0 | 14 | 17 | 11 | 0 | 42 |
| `F.picture-1920` | picture is the 1920px thumbnail, not 960px | 0 | 73 | 166 | 172 | 98 | 509 |
| `F.picture-original` | picture `src` is the full-size original, not a thumbnail | 4 | 11 | 47 | 43 | 26 | 131 |
| `G.sense` | a glossary auto-link in the wrong sense (one card) | 2 | 1 | 15 | 8 | 6 | 32 |
| `G.sense (systemic)` | a glossary auto-link in the wrong sense that recurs across the collection | 4 | 30 | 66 | 51 | 35 | 186 |
| `I.duplicate` | the picture is also on another card | 0 | 1 | 0 | 0 | 0 | 1 |
| `I.none` | no picture | 0 | 16 | 81 | 69 | 30 | 196 |
| `L.missing` | a place, site, building or battle card with no locator | 0 | 1 | 3 | 1 | 1 | 6 |
| `N.digit-under-11?` | a digit 1–10 before a non-unit word in prose (lead; many are fine) | 25 | 27 | 89 | 70 | 16 | 227 |
| `N.number-word` | a number from 11 up written in words (house-numbers.js) | 3 | 11 | 34 | 53 | 25 | 126 |
| `Q.date` | a number in the question read as a date (all 13 are counts: checker false positive) | 0 | 0 | 6 | 7 | 0 | 13 |
| `Q.sibling` | the question shares ≥40% of its content words with another gr card | 2 | 2 | 12 | 4 | 2 | 22 |
| `S.chip?` | a source that may be non-English with no language chip (lead) | 4 | 13 | 37 | 39 | 27 | 120 |
| `S.dead-link` | a cited URL that is gone (404) or legally unavailable (451) | 1 | 0 | 1 | 0 | 1 | 3 |
| `S.unreferenced` | a source that no marker points at | 0 | 52 | 130 | 112 | 55 | 349 |
| `W.count` | 0 Think-it-through questions (expected since the extras were retired; ignore) | 86 | 144 | 319 | 297 | 154 | 1000 |

## 2. Findings by card, in plan order (40 batches of 25)

Every card with a finding is listed with its answer and difficulty; a card with none is omitted. Under each batch, *coverage gaps* list the
cards missing a field the collection does not yet require everywhere (a table below difficulty 1, a locator off a place card, a Wikipedia link,
an Atlas `places` id, a picture, the 960px width, a `chronology-pins` row) — a gap is work for a later pass, not a fault in the card.

Rule codes: `S.dead-link` a cited URL gone · `G.sense` a glossary link in the wrong sense · `D.pin` a pinned year missing from the data
section · `D.order` rows out of order · `D.not-in-prose` a data-section year the background never states · `F.ns-year-not-pinned` a
data-section year missing from the card's `chronology-pins` row · `F.no-ns-unmarked` no data section and no `undatable` mark ·
`F.cell-no-marker` a table cell with no footnote marker · `F.locator-not-plain` a concept/practice/people locator not `plain` ·
`F.picture-original` the full-size original as `src` · `I.duplicate`, `L.missing`, `B.length`, `Q.sibling`, `S.unreferenced`, `S.chip?` as in
`greece-audit.js` · `N.number-word` from `house-numbers.js`.


### Batch 1 — `gr-001`–`gr-025` (Crete and the Cyclades)

- **`gr-001`** Aegean Bronze Age · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.ns-year-not-pinned` years not in chronology-pins: 1900, 1200
  - `N.number-word` number words from 11 up: fifty
- **`gr-002`** Cycladic civilisation · d4
  - `D.not-in-prose` the date line's 1000 is not in the background
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-003`** Cycladic figurines · d4
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-004`** Keros · d5
  - `B.length` 269 words (270–330)
- **`gr-005`** Early Minoan Crete · d4
  - `N.number-word` number words from 11 up: fifty
- **`gr-007`** Arthur Evans · d3
  - `G.sense (systemic)` "British" → `Great_Britain` in the background: a nationality adjective linked to the modern state (low priority)
  - `F.ns-year-not-pinned` years not in chronology-pins: 1884, 1908, 1900
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-008`** Knossos · d2
  - `F.ns-year-not-pinned` years not in chronology-pins: 6900, 6600, 1878
- **`gr-009`** Minoan palace · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 1375
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-013`** Zakros · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: eleven
- **`gr-014`** Gournia · d5
  - `N.number-word` number words from 11 up: fifty, fifty
- **`gr-015`** Protopalatial period · d5
  - `D.order` "Also dated" comes after "Protopalatial" but is earlier
- **`gr-016`** Neopalatial period · d5
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `N.number-word` number words from 11 up: twenty
- **`gr-017`** Palace storerooms and pithoi · d5
  - `N.number-word` number words from 11 up: twenty, twelve
- **`gr-018`** Minoan palace economy · d4
  - `F.locator-not-plain` kind concept with a locator that is not plain (`locator.plain: true` expected)
- **`gr-020`** Linear A · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: twenty
- **`gr-021`** Phaistos Disc · d3
  - `N.number-word` number words from 11 up: nineteen
- **`gr-022`** Minoan frescoes · d3
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-023`** Bull-leaping fresco · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (23): 001, 002, 003, 004, 005, 007, 009, 010, 011, 012, 013, 014, 015, 016, 017, 018, 019, 020, 021, 022, 023, 024, 025
  - picture is the 1920px thumbnail (see the decision on widths) (19): 001, 002, 004, 005, 009, 010, 011, 012, 014, 015, 016, 017, 018, 019, 021, 022, 023, 024, 025
  - no chronology-pins row (has a data section) (2): 002, 003
  - no locator (3): 003, 019, 020
  - no `places` id (4): 003, 007, 019, 020
  - no Wikipedia link (8): 005, 010, 015, 016, 017, 018, 022, 024
  - digit under 11 in prose (lead, unconfirmed) (1): 008

### Batch 2 — `gr-026`–`gr-050` (Crete and the Cyclades)

- **`gr-026`** Marine Style pottery · d5
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: fifteen
- **`gr-027`** Minoan sealstones · d5
  - `N.number-word` number words from 11 up: fourteen
- **`gr-029`** Cretan cult caves · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-030`** Horns of consecration · d4
  - `G.sense` "Sanctuary" → `Sanctuary` in the background: a place name linked to the generic word
  - `F.no-ns-unmarked` no data section and not marked `undatable`
- **`gr-031`** Labrys · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
  - `N.number-word` number words from 11 up: eighteen
- **`gr-032`** Minoan religion · d4
  - `F.locator-not-plain` kind practice with a locator that is not plain (`locator.plain: true` expected)
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-036`** Minoan roads · d5
  - `N.number-word` number words from 11 up: twelve
- **`gr-038`** Mochlos · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-039`** Pseira · d5
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-041`** Petras · d5
  - `N.number-word` number words from 11 up: thirteen
- **`gr-042`** Akrotiri · d3
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-045`** Theran tephra · d5
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-047`** Keftiu · d5
  - `D.order` "Mari records" comes after "Tomb paintings" but is earlier
  - `F.locator-not-plain` kind people with a locator that is not plain (`locator.plain: true` expected)
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 3 is pointed at by no marker
- **`gr-048`** Minoan thalassocracy · d4
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 3 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (25): 026, 027, 028, 029, 030, 031, 032, 033, 034, 035, 036, 037, 038, 039, 040, 041, 042, 043, 044, 045, 046, 047, 048, 049, 050
  - picture is the 1920px thumbnail (see the decision on widths) (19): 027, 028, 029, 030, 033, 034, 035, 036, 037, 038, 040, 041, 042, 043, 044, 046, 048, 049, 050
  - no locator (2): 046, 048
  - no `places` id (6): 033, 035, 042, 044, 046, 048
  - no Wikipedia link (12): 026, 029, 033, 035, 036, 037, 044, 045, 046, 048, 049, 050

### Batch 3 — `gr-051`–`gr-075` (Crete and the Cyclades / Mycenaean Greece)

- **`gr-051`** Mycenaean Knossos · d4
  - `S.unreferenced` source 2 is pointed at by no marker
- **`gr-052`** Knossos Linear B archive · d5
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-053`** Postpalatial Crete · d5
  - `S.chip?` may be non-English with no chip: Anna P. Judson, review of Louis Godart and Anna Sacconi, Supplemento a
- **`gr-054`** Eteocretan · d5
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `F.locator-not-plain` kind concept with a locator that is not plain (`locator.plain: true` expected)
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`gr-055`** Idaean Cave · d5
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: M. Mikrakis, "Idaean Cave," Dizionario Enciclopedico della Civiltà Fen
- **`gr-057`** Heinrich Schliemann · d2
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "British" → `Great_Britain` in the background: a nationality adjective linked to the modern state (low priority)
  - `G.sense (systemic)` "German" → `Germany` in the background: a nationality adjective linked to the modern state (low priority)
  - `F.ns-year-not-pinned` years not in chronology-pins: 1870, 1873
  - `F.cell-no-marker` table cells without a marker: 1.2, 2.2, 3.2, 4.2, 5.2, 6.2, 7.2, 8.2
- **`gr-058`** Mycenae · d2
  - `F.cell-no-marker` table cells without a marker: 1.2, 2.2, 3.2, 4.2, 5.2, 6.2, 7.2, 8.2
- **`gr-059`** Lion Gate · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 1841
  - `S.unreferenced` source 9 is pointed at by no marker
- **`gr-060`** Grave Circle A · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 1876
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: nineteen
- **`gr-061`** Grave Circle B · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `D.order` "Also dated from" comes after "In use" but is earlier
  - `F.ns-year-not-pinned` years not in chronology-pins: 1952, 1955
  - `N.number-word` number words from 11 up: Fourteen, fourteen
- **`gr-062`** Mask of Agamemnon · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.ns-year-not-pinned` years not in chronology-pins: 1876
- **`gr-063`** shaft grave · d4
  - `S.unreferenced` source 5 is pointed at by no marker
  - `N.number-word` number words from 11 up: twenty, fourteen, nineteen
- **`gr-064`** tholos tomb · d4
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-065`** Treasury of Atreus · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 1878
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-066`** Cyclopean masonry · d4
  - `B.length` 267 words (270–330)
- **`gr-067`** Tiryns · d4
  - `G.sense (systemic)` "German" → `Germany` in the background: a nationality adjective linked to the modern state (low priority)
- **`gr-068`** Palace of Nestor · d4
  - `S.unreferenced` source 10 is pointed at by no marker
  - `N.number-word` number words from 11 up: fifteen, thirty, forty
- **`gr-069`** Mycenaean Thebes · d4
  - `N.number-word` number words from 11 up: twelve
- **`gr-074`** Linear B · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 10 is pointed at by no marker
  - `N.number-word` number words from 11 up: ninety
  - `Q.date (checker false positive)` phrasing 1 carries a date: "100" — a count in the question, not a year
- **`gr-075`** decipherment of Linear B · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "British" → `Great_Britain` in the background: a nationality adjective linked to the modern state (low priority)
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: fifty
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (22): 051, 052, 053, 054, 055, 059, 060, 061, 062, 063, 064, 065, 066, 067, 068, 069, 070, 071, 072, 073, 074, 075
  - picture is the 1920px thumbnail (see the decision on widths) (19): 051, 053, 054, 055, 059, 060, 061, 062, 063, 064, 065, 066, 067, 068, 069, 070, 071, 072, 073
  - no locator (8): 062, 063, 064, 066, 072, 073, 074, 075
  - no `places` id (9): 057, 062, 063, 064, 066, 072, 073, 074, 075
  - no Wikipedia link (6): 051, 052, 053, 069, 073, 075
  - digit under 11 in prose (lead, unconfirmed) (3): 057, 068, 075

### Batch 4 — `gr-076`–`gr-100` (Mycenaean Greece)

- **`gr-076`** Linear B scribes · d5
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
  - `N.number-word` number words from 11 up: thirty
- **`gr-077`** Pylos tablets · d5
  - `D.order` "Palace burned" comes after "First found" but is earlier
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-078`** wanax · d5
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-079`** lawagetas · d5
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-080`** qa-si-re-u · d5
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-081`** damos · d5
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`gr-084`** Mycenaean land tenure · d5
  - `S.unreferenced` source 9 is pointed at by no marker
- **`gr-085`** Mycenaean gods in Linear B · d5
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-086`** Potnia · d5
  - `G.sense` "Horses" → `Horse` in the background: the Linear B title linked to the animal
  - `G.sense` "Asia" → `Asia` in the background: the Linear B title "Lady of Asia" linked to the continent
- **`gr-088`** Dendra panoply · d5
  - `N.number-word` number words from 11 up: thirteen
- **`gr-089`** boar's tusk helmet · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `N.number-word` number words from 11 up: sixty
- **`gr-090`** figure-of-eight shield · d5
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-091`** stirrup jar · d5
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 9 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Anna P. Judson, review of Louis Godart and Anna Sacconi, Supplemento a
- **`gr-092`** Vapheio cups · d5
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-093`** Mycenaean trade · d4
  - `N.number-word` number words from 11 up: fourteen
- **`gr-094`** Uluburun shipwreck · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: eleven
- **`gr-095`** Ahhiyawa · d5
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-098`** Mycenaean Miletus · d5
  - `G.sense` "Wolf" → `Wolf` in the background: a surname linked to the animal
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "German" → `Germany` in the background: a nationality adjective linked to the modern state (low priority)
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-099`** drainage of Lake Copais · d5
  - `G.sense (systemic)` "British" → `Great_Britain` in the background: a nationality adjective linked to the modern state (low priority)
  - `G.sense (systemic)` "French" → `France` in the background: a nationality adjective linked to the modern state (low priority)
  - `F.picture-original` full-size original, not a thumbnail
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (25): 076, 077, 078, 079, 080, 081, 082, 083, 084, 085, 086, 087, 088, 089, 090, 091, 092, 093, 094, 095, 096, 097, 098, 099, 100
  - picture is the 1920px thumbnail (see the decision on widths) (19): 076, 079, 080, 081, 082, 083, 084, 085, 086, 087, 088, 089, 090, 093, 095, 096, 097, 098, 100
  - no locator (22): 076, 077, 078, 079, 080, 081, 082, 083, 084, 085, 086, 087, 088, 089, 090, 091, 092, 093, 094, 095, 096, 097
  - no `places` id (23): 076, 077, 078, 079, 080, 081, 082, 083, 084, 085, 086, 087, 088, 089, 090, 091, 092, 093, 094, 095, 096, 097, 100
  - no Wikipedia link (17): 076, 077, 079, 081, 082, 083, 084, 085, 087, 090, 092, 093, 095, 097, 098, 099, 100
  - digit under 11 in prose (lead, unconfirmed) (2): 077, 092

### Batch 5 — `gr-101`–`gr-125` (Mycenaean Greece / Early Iron Age)

- **`gr-102`** Troy · d1
  - `F.cell-no-marker` table cells without a marker: 1.2, 2.2, 3.2, 4.2, 5.2, 6.2, 7.2, 8.2
- **`gr-103`** Troy VIIa · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 2 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-107`** Late Bronze Age collapse · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-108`** Sea Peoples · d3
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-110`** Postpalatial Greece · d5
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-111`** Greek Dark Ages · d3
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-112`** Submycenaean period · d5
  - `S.unreferenced` source 4 is pointed at by no marker
  - `N.number-word` number words from 11 up: thirty
- **`gr-114`** Geometric period · d4
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-116`** Lefkandi · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "British" → `Great_Britain` in the background: a nationality adjective linked to the modern state (low priority)
- **`gr-117`** Toumba building at Lefkandi · d5
  - `G.sense (systemic)` "British" → `Great_Britain` in the background: a nationality adjective linked to the modern state (low priority)
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-119`** Zagora on Andros · d5
  - `D.order` "Earliest, by 14C" comes after "Settlement" but is earlier
- **`gr-120`** iron metallurgy · d3
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-121`** cremation burial · d2
  - `S.chip?` may be non-English with no chip: Anna Lagia, Anastasia Papathanasiou, Zoi Malakasioti, and Foteini Tsio
  - `S.chip?` may be non-English with no chip: John K. Papadopoulos, review of Kerameikos: Ergebnisse der Ausgrabunge
  - `S.chip?` may be non-English with no chip: Heleni Palaiologou, "Late Helladic IIIC Cremation Burials at Chania of
- **`gr-122`** cist grave · d4
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: John K. Papadopoulos, review of Kerameikos: Ergebnisse der Ausgrabunge
  - `S.chip?` may be non-English with no chip: Heleni Palaiologou, "Late Helladic IIIC Cremation Burials at Chania of
  - `S.chip?` may be non-English with no chip: Anna Lagia, Anastasia Papathanasiou, Zoi Malakasioti, and Foteini Tsio
- **`gr-123`** Kerameikos · d4
  - `G.sense (systemic)` "German" → `Germany` in the background: a nationality adjective linked to the modern state (low priority)
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: John K. Papadopoulos, review of Kerameikos: Ergebnisse der Ausgrabunge
  - `S.chip?` may be non-English with no chip: Anna Lagia, Anastasia Papathanasiou, Zoi Malakasioti, and Foteini Tsio
- **`gr-124`** Dipylon Amphora · d5
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (21): 101, 103, 104, 106, 107, 108, 109, 110, 111, 112, 113, 114, 116, 117, 118, 119, 120, 122, 123, 124, 125
  - picture is the 1920px thumbnail (see the decision on widths) (18): 101, 104, 106, 108, 109, 110, 111, 112, 113, 116, 117, 118, 119, 120, 122, 123, 124, 125
  - no locator (11): 107, 108, 110, 111, 112, 113, 114, 120, 122, 124, 125
  - no `places` id (11): 107, 108, 110, 111, 112, 113, 114, 120, 122, 124, 125
  - no Wikipedia link (9): 101, 103, 104, 109, 110, 112, 117, 119, 121
  - digit under 11 in prose (lead, unconfirmed) (1): 107

### Batch 6 — `gr-126`–`gr-150` (Early Iron Age)

- **`gr-126`** hero cult at Bronze Age tombs · d5
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-127`** aoidos · d5
  - `G.sense` "Horse" → `Horse` in the background: the Wooden Horse linked to the animal
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 3 is pointed at by no marker
- **`gr-128`** Homer · d1
  - `F.cell-no-marker` table cells without a marker: 1.2, 2.2, 3.2, 4.2, 5.2, 6.2, 7.2, 8.2
- **`gr-129`** Homeric Question · d3
  - `G.sense` "Wolf" → `Wolf` in the background: a surname linked to the animal
- **`gr-131`** Odyssey · d1
  - `F.cell-no-marker` table cells without a marker: 1.2, 2.2, 3.2, 4.2, 5.2, 6.2, 7.2, 8.2, 9.2, 10.2
- **`gr-133`** formulaic composition · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-135`** Homeric society · d4
  - `G.sense (systemic)` "elders" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
- **`gr-136`** oikos · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-137`** xenia · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-138`** kleos · d4
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
- **`gr-139`** basileus · d4
  - `N.number-word` number words from 11 up: twelve
- **`gr-141`** Theogony · d3
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
  - `F.picture-original` full-size original, not a thumbnail
  - `S.chip?` may be non-English with no chip: Carolina López-Ruiz, review of Cosmologies et cosmogonies dans la litt
- **`gr-142`** Works and Days · d3
  - `N.number-word` number words from 11 up: twelve
- **`gr-143`** Ascra · d5
  - `S.chip?` may be non-English with no chip: John Bintliff, "The Archaeological Survey of the Valley of the Muses a
- **`gr-144`** Greek alphabet · d1
  - `F.cell-no-marker` table cells without a marker: 1.2, 1.3, 2.2, 2.3, 3.2, 3.3, 4.2, 4.3, 5.2, 5.3, 6.2, 6.3
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-145`** Phoenician alphabet · d3
  - `S.chip?` may be non-English with no chip: Michela Piccin, review of Avventure della scrittura: documenti dal Med
- **`gr-146`** Dipylon inscription · d5
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-147`** Nestor's Cup · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-149`** Al Mina · d5
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-150`** Euboean trade · d5
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (21): 126, 127, 129, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 145, 146, 147, 148, 149, 150
  - picture is the 1920px thumbnail (see the decision on widths) (16): 126, 129, 132, 134, 135, 136, 137, 138, 140, 142, 143, 145, 146, 148, 149, 150
  - no locator (17): 126, 127, 129, 132, 133, 134, 135, 136, 137, 138, 139, 141, 142, 145, 146, 147, 150
  - no `places` id (21): 126, 127, 128, 129, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 145, 146, 147, 148, 149, 150
  - no Wikipedia link (5): 126, 133, 135, 147, 150
  - digit under 11 in prose (lead, unconfirmed) (1): 130
  - no picture (I.none) (1): 139

### Batch 7 — `gr-151`–`gr-175` (Early Iron Age / Polis and colonisation)

- **`gr-151`** Phoenicians in the Aegean · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 9 is pointed at by no marker
- **`gr-152`** Ionian migration · d4
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `S.chip?` may be non-English with no chip: Jacek Rzepka, review of “Troianer sind wir gewesen”: Migrationen in de
  - `N.number-word` number words from 11 up: Twelve, twelve
- **`gr-153`** Aeolian migration · d5
  - `G.sense` "Archelaus" → `Archelaus_(general)` in the background: Penthilus' son, an Aeolian leader of legend, linked to Mithridates' general
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: eleven
- **`gr-154`** Dorian invasion · d3
  - `S.unreferenced` source 9 is pointed at by no marker
- **`gr-155`** Return of the Heracleidae · d5
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-156`** Greek dialects · d3
  - `G.sense` "Aeolic" → `Aeolians` in the background: the Aeolic dialect or poets linked to the people (cf. "Aeolic" → Aeolians)
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: M. J. C. Scarborough, review of Ἑλληνικὲς διάλεκτοι στὸν ἀρχαῖο κόσμο 
  - `S.chip?` may be non-English with no chip: Lucien van Beek, review of Formes et fonctions des langues littéraires
- **`gr-157`** Arcadocypriot · d5
  - `S.unreferenced` source 2 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: M. J. C. Scarborough, review of Ἑλληνικὲς διάλεκτοι στὸν ἀρχαῖο κόσμο 
- **`gr-158`** Cypriot city-kingdoms · d5
  - `S.chip?` may be non-English with no chip: Christian Körner, review of La naissance des cités-royaumes cypriotes 
- **`gr-159`** Cypriot syllabary · d5
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Andreas Willi, review of Le dialecte grec ancien de Chypre. Tome I: Gr
- **`gr-160`** synoecism · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.chip?` may be non-English with no chip: Marek Wecowski, review of La naissance de la ville dans l'antiquité , 
- **`gr-161`** polis · d3
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- **`gr-162`** ethnos · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-165`** Heraion of Samos · d5
  - `G.sense (systemic)` "German" → `Germany` in the background: a nationality adjective linked to the modern state (low priority)
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Daniel J. Pullen, review of Ausgrabungen in der frühbronzezeitlichen S
- **`gr-166`** Perachora · d5
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `S.unreferenced` source 2 is pointed at by no marker
  - `S.unreferenced` source 10 is pointed at by no marker
- **`gr-167`** votive dedication · d4
  - `S.unreferenced` source 9 is pointed at by no marker
  - `S.unreferenced` source 10 is pointed at by no marker
  - `N.number-word` number words from 11 up: twelve
- **`gr-168`** bronze tripod cauldrons · d5
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-169`** warrior burial · d4
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Vyron Antoniadis, review of Kreta in der geometrischen und archaischen
- **`gr-171`** Dreros · d5
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Maria S. Youni, “Polis and Legislative Procedure in Early Crete,” in S
  - `N.number-word` number words from 11 up: Twenty
- **`gr-172`** chora · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-174`** agora · d2
  - `S.chip?` may be non-English with no chip: Maria S. Youni, “Polis and Legislative Procedure in Early Crete,” in S
- **`gr-175`** polites · d5
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (21): 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 165, 166, 167, 168, 169, 170, 171, 172, 175
  - picture is the 1920px thumbnail (see the decision on widths) (17): 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 165, 166, 167, 170, 171, 172
  - no locator (17): 151, 152, 153, 154, 155, 156, 157, 159, 160, 161, 162, 167, 168, 169, 170, 172, 175
  - no `places` id (17): 151, 152, 153, 154, 155, 156, 157, 159, 160, 161, 162, 167, 168, 169, 170, 172, 175
  - no Wikipedia link (10): 151, 152, 153, 158, 162, 167, 168, 169, 170, 172
  - digit under 11 in prose (lead, unconfirmed) (3): 163, 164, 171
  - no picture (I.none) (2): 169, 175

### Batch 8 — `gr-176`–`gr-200` (Polis and colonisation)

- **`gr-176`** phyle · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `N.number-word` number words from 11 up: fifty
- **`gr-179`** archaic aristocracy · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `F.picture-original` full-size original, not a thumbnail
  - `S.chip?` may be non-English with no chip: Timothy Power, review of Le Prestige des élites: Recherches sur les mo
- **`gr-180`** hoplite · d3
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-182`** aspis · d5
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-183`** Corinthian helmet · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-184`** hoplite reform · d5
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-185`** Chigi vase · d5
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-186`** tyrannos · d4
  - `G.sense (systemic)` "liberators" → `The_Liberator_(newspaper)` in the background: "liberator" linked to the abolitionist newspaper
- **`gr-187`** Cypselus · d5
  - `D.not-in-prose` the date line's 627 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 627
  - `S.chip?` may be non-English with no chip: Alden Mosshammer, review of Il POxy. 664 di Eraclide Pontico e la cron
- **`gr-188`** Periander · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.chip?` may be non-English with no chip: Alden Mosshammer, review of Il POxy. 664 di Eraclide Pontico e la cron
- **`gr-191`** Cleisthenes of Sicyon · d5
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-192`** Polycrates of Samos · d4
  - `S.chip?` may be non-English with no chip: Heinz-Günther Nesselrath, review of Die Träume des Xerxes: Zum Handeln
  - `N.number-word` number words from 11 up: fifty, forty
- **`gr-193`** Tunnel of Eupalinos · d5
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-194`** Pheidon of Argos · d5
  - `F.picture-original` full-size original, not a thumbnail (src carries a query string: utm_source=commons.wikimedia.org&utm_cam)
  - `S.unreferenced` source 3 is pointed at by no marker
- **`gr-195`** Archaic Argos · d4
  - `D.not-in-prose` the date line's 5000 is not in the background
  - `D.not-in-prose` the date line's 700 is not in the background
  - `D.not-in-prose` the date line's 600 is not in the background
- **`gr-196`** Aegina · d4
  - `D.not-in-prose` the date line's 900 is not in the background
  - `D.not-in-prose` the date line's 800 is not in the background
  - `N.number-word` number words from 11 up: twenty
- **`gr-197`** Chalcis and Eretria · d5
  - `S.chip?` may be non-English with no chip: Adolfo Domínguez, review of Untersuchungen zum Lelantischen Krieg und 
- **`gr-198`** Lelantine War · d5
  - `S.chip?` may be non-English with no chip: Adolfo Domínguez, review of Untersuchungen zum Lelantischen Krieg und 
  - `S.chip?` may be non-English with no chip: Natasha Bershadsky, "Impossible Memories of the Lelantine War," in Dos
- **`gr-199`** Archaic Miletus · d4
  - `S.chip?` may be non-English with no chip: Margarit Damyanov, review of Mégarika: nouvelles recherches sur Mégare
- **`gr-200`** Ionia · d3
  - `N.number-word` number words from 11 up: twelve
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (23): 176, 177, 178, 179, 180, 182, 183, 184, 185, 186, 187, 188, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200
  - picture is the 1920px thumbnail (see the decision on widths) (12): 180, 185, 186, 190, 191, 192, 195, 196, 197, 198, 199, 200
  - no chronology-pins row (has a data section) (2): 195, 196
  - no locator (12): 176, 177, 178, 179, 180, 182, 183, 184, 185, 186, 194, 198
  - no `places` id (12): 176, 177, 178, 179, 180, 182, 183, 184, 185, 186, 194, 198
  - no Wikipedia link (5): 179, 184, 195, 197, 199
  - digit under 11 in prose (lead, unconfirmed) (3): 189, 193, 197
  - no picture (I.none) (4): 176, 177, 178, 187

### Batch 9 — `gr-201`–`gr-225` (Polis and colonisation)

- **`gr-201`** Panionion · d5
  - `S.chip?` may be non-English with no chip: Floris van den Eijnde, review of Kult-Politik-Ethnos: Überregionale He
  - `N.number-word` number words from 11 up: twelve, thirteen, thirteen
- **`gr-202`** Artemision at Ephesus · d3
  - `G.sense (systemic)` "British" → `Great_Britain` in the background: a nationality adjective linked to the modern state (low priority)
  - `S.chip?` may be non-English with no chip: Frederick G. Naerebout, review of Die Archäologie der ephesischen Arte
  - `D.era (checker false positive)` "c. 115 × 46 m (377 × 151 ft)" has a year under 1000 with no era — a measurement or count, not a year; no card fix
  - `D.not-in-prose (checker false positive)` the date line's 115 is not in the background — the number is a measurement or count, not a year; no card fix
  - `D.not-in-prose (checker false positive)` the date line's 377 is not in the background — the number is a measurement or count, not a year; no card fix
  - `D.not-in-prose (checker false positive)` the date line's 151 is not in the background — the number is a measurement or count, not a year; no card fix
- **`gr-204`** apoikia · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 3 is pointed at by no marker
- **`gr-205`** oikist · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Stefanos Gimatzidis, review of Zwischen Ansässigkeit und Mobilität: di
- **`gr-206`** Cyrene · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Eric Robinson, review of Schiedsrichter, Gesetzgeber und Gesetzgebung 
- **`gr-207`** Battus · d5
  - `D.not-in-prose` the date line's 600 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 600
  - `S.chip?` may be non-English with no chip: Adolfo Domínguez, review of Mythe et histoire dans l'Antiquité grecque
- **`gr-208`** Syracuse · d2
  - `S.chip?` may be non-English with no chip: José M. González, review of Syrakus unter Agathokles und Hieron II.: D
- **`gr-210`** Gela and Acragas · d5
  - `G.sense (systemic)` "elder" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `S.chip?` may be non-English with no chip: Mischa Meier, review of Tirannidi arcaiche in Sicilia e Magna Grecia: 
- **`gr-211`** Selinus · d5
  - `F.ns-year-not-pinned` years not in chronology-pins: 500
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-212`** Sybaris · d4
  - `D.not-in-prose` the date line's 550 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 550
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-213`** Croton · d4
  - `D.not-in-prose` the date line's 500 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 500
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Thomas Nielsen, review of Athlet und Polis im archaischen und frühklas
- **`gr-214`** Taras · d5
  - `D.not-in-prose` the date line's 706 is not in the background
  - `D.not-in-prose` the date line's 500 is not in the background
- **`gr-215`** Cumae · d4
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Renate Kurzmann, review of Magna Mater-Kult und Sibyllinen: Kulttransf
- **`gr-217`** Emporion · d5
  - `G.sense` "Ionian" → `Ionians` in the background: the Ionic dialect linked to the people
- **`gr-218`** Black Sea colonisation · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.chip?` may be non-English with no chip: Margarit Damyanov, review of Mégarika: nouvelles recherches sur Mégare
  - `N.number-word` number words from 11 up: ninety
- **`gr-219`** Byzantium · d2
  - `S.chip?` may be non-English with no chip: Margarit Damyanov, review of Mégarika: nouvelles recherches sur Mégare
- **`gr-220`** Olbia · d5
  - `D.not-in-prose` the date line's 600 is not in the background
- **`gr-221`** Naucratis · d5
  - `S.chip?` may be non-English with no chip: Marek Wecowski, review of La naissance de la ville dans l’antiquité , 
- **`gr-222`** Greek mercenaries in Egypt · d4
  - `F.picture-original` full-size original, not a thumbnail (src carries a query string: utm_source=commons.wikimedia.org&utm_cam)
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: eleven
- **`gr-223`** Magna Graecia · d3
  - `L.missing` a place card with no locator
- **`gr-225`** Lydian electrum coinage · d4
  - `F.picture-original` full-size original, not a thumbnail (src carries a query string: utm_source=commons.wikimedia.org&utm_cam)
  - `S.unreferenced` source 5 is pointed at by no marker
  - `N.number-word` number words from 11 up: ninety, twenty
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (22): 201, 202, 203, 204, 205, 206, 207, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 220, 221, 222, 223, 225
  - picture is the 1920px thumbnail (see the decision on widths) (15): 201, 202, 203, 204, 209, 210, 211, 212, 213, 214, 215, 216, 217, 221, 223
  - no chronology-pins row (has a data section) (2): 214, 220
  - no locator (8): 203, 204, 205, 207, 218, 222, 223, 225
  - no `places` id (8): 203, 204, 205, 207, 218, 222, 223, 225
  - no Wikipedia link (11): 202, 204, 207, 208, 210, 213, 214, 218, 222, 224, 225
  - digit under 11 in prose (lead, unconfirmed) (1): 202
  - no picture (I.none) (3): 205, 207, 220

### Batch 10 — `gr-226`–`gr-250` (Polis and colonisation / Sparta)

- **`gr-226`** Croesus · d3
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-227`** weight standard · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `N.number-word` number words from 11 up: seventy
- **`gr-228`** Panhellenic sanctuary · d4
  - `L.missing` a place card with no locator
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-229`** Olympic Games · d1
  - `F.cell-no-marker` table cells without a marker: 1.2, 1.3, 2.2, 2.3, 3.2, 3.3, 4.2, 4.3, 5.2, 5.3, 6.2, 6.3, 7.2, 7.3, 8.2, 8.3, 9.2, 9.3, 10.2, 10.3
- **`gr-230`** Olympic truce · d3
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-234`** Herakleidai · d5
  - `S.unreferenced` source 5 is pointed at by no marker
  - `N.number-word` number words from 11 up: twenty
- **`gr-235`** Messenian Wars · d4
  - `D.not-in-prose` the date line's 743 is not in the background
  - `D.not-in-prose` the date line's 373 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 743
  - `S.unreferenced` source 9 is pointed at by no marker
- **`gr-236`** First Messenian War · d5
  - `S.chip?` may be non-English with no chip: Hans van Wees, review of Aristokraten und Damoden: Untersuchungen zur 
- **`gr-237`** Second Messenian War · d5
  - `F.picture-original` full-size original, not a thumbnail
  - `S.chip?` may be non-English with no chip: Hans van Wees, review of Aristokraten und Damoden: Untersuchungen zur 
  - `N.number-word` number words from 11 up: twenty, twenty
- **`gr-238`** Tyrtaeus · d5
  - `G.sense (systemic)` "elders" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `F.picture-original` full-size original, not a thumbnail
  - `S.chip?` may be non-English with no chip: Hans van Wees, review of Aristokraten und Damoden: Untersuchungen zur 
  - `S.chip?` may be non-English with no chip: A. Sebastian Anderson, review of Tyrtée et Kallinos: la diction des an
- **`gr-239`** helots · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-240`** perioikoi · d5
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-243`** Lycurgus · d4
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `S.chip?` may be non-English with no chip: Stefania Giombini, review of Licurgo di Sparta nella letteratura greca
  - `S.chip?` may be non-English with no chip: Adolfo Domínguez, review of Lakedaimonion Politeia: Die Entstehung der
  - `N.number-word` number words from 11 up: thirty
- **`gr-244`** Great Rhetra · d5
  - `G.sense (systemic)` "elders" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `S.chip?` may be non-English with no chip: Adolfo Domínguez, review of Lakedaimonion Politeia: Die Entstehung der
  - `N.number-word` number words from 11 up: thirty, thirty
- **`gr-245`** Spartan dual kingship · d4
  - `G.sense (systemic)` "elders" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `S.unreferenced` source 9 is pointed at by no marker
  - `N.number-word` number words from 11 up: thirty
- **`gr-246`** Agiads and Eurypontids · d5
  - `G.sense (systemic)` "elder" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-247`** gerousia · d5
  - `G.sense (systemic)` "elders" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `S.chip?` may be non-English with no chip: Adolfo Domínguez, review of Lakedaimonion Politeia: Die Entstehung der
- **`gr-248`** ephors · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.chip?` may be non-English with no chip: Thomas Figueira, review of Les éphores: Études sur l'histoire et sur l
  - `S.chip?` may be non-English with no chip: Adolfo Domínguez, review of Lakedaimonion Politeia: Die Entstehung der
- **`gr-249`** apella · d5
  - `G.sense (systemic)` "elders" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `S.chip?` may be non-English with no chip: Adolfo Domínguez, review of Lakedaimonion Politeia: Die Entstehung der
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (23): 226, 227, 228, 230, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250
  - picture is the 1920px thumbnail (see the decision on widths) (10): 226, 228, 230, 232, 233, 234, 235, 236, 241, 243
  - no chronology-pins row (has a data section) (1): 231
  - no locator (19): 227, 228, 230, 234, 235, 236, 237, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250
  - no `places` id (16): 227, 228, 230, 234, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250
  - no Wikipedia link (4): 227, 234, 245, 246
  - digit under 11 in prose (lead, unconfirmed) (2): 229, 235
  - no picture (I.none) (7): 227, 242, 244, 245, 247, 249, 250

### Batch 11 — `gr-251`–`gr-275` (Sparta)

- **`gr-251`** syssitia · d4
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `N.number-word` number words from 11 up: thirty, fifteen, fifteen
- **`gr-252`** kleros · d4
  - `G.sense (systemic)` "elders" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `S.unreferenced` source 6 is pointed at by no marker
  - `N.number-word` number words from 11 up: seventy, twelve
- **`gr-256`** mora · d4
  - `N.number-word` number words from 11 up: sixteen, twelve
- **`gr-257`** hippeis · d4
  - `S.unreferenced` source 7 is pointed at by no marker
  - `N.number-word` number words from 11 up: thirty
- **`gr-258`** iron money · d3
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-259`** Hyacinthia · d4
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: John Franklin, review of Agoni poetico-musicali nella Grecia antica , 
- **`gr-260`** Menelaion · d4
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-261`** Artemis Orthia · d3
  - `G.sense (systemic)` "British" → `Great_Britain` in the background: a nationality adjective linked to the modern state (low priority)
  - `S.chip?` may be non-English with no chip: John Franklin, review of Agoni poetico-musicali nella Grecia antica , 
- **`gr-262`** Laconian pottery · d4
  - `G.sense (systemic)` "British" → `Great_Britain` in the background: a nationality adjective linked to the modern state (low priority)
- **`gr-263`** Alcman · d3
  - `S.chip?` may be non-English with no chip: John Franklin, review of Agoni poetico-musicali nella Grecia antica , 
- **`gr-264`** Spartan mirage · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "French" → `France` in the background: a nationality adjective linked to the modern state (low priority)
- **`gr-266`** Chilon of Sparta · d4
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `D.not-in-prose` the date line's 556 is not in the background
  - `D.not-in-prose` the date line's 555 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 556, 555
  - `F.picture-original` full-size original, not a thumbnail
  - `S.chip?` may be non-English with no chip: Adolfo Domínguez, review of Lakedaimonion Politeia: Die Entstehung der
  - `S.chip?` may be non-English with no chip: Håkan Tell, review of Die sieben Weisen: Leben, Lehren und Legenden , 
- **`gr-267`** Cleomenes I · d3
  - `G.sense (systemic)` "elder" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
- **`gr-268`** Demaratus · d4
  - `D.not-in-prose` the date line's 515 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 515, 491
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Adolfo Domínguez, review of Lakedaimonion Politeia: Die Entstehung der
- **`gr-269`** Thornax · d5
  - `L.missing` a place card with no locator
- **`gr-270`** Socles · d5
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
- **`gr-271`** Battle of the Fetters · d4
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-272`** Battle of the Champions · d3
  - `Q.date (checker false positive)` phrasing 1 carries a date: "300" — a count in the question, not a year
- **`gr-273`** Battle of Sepeia · d4
  - `N.number-word` number words from 11 up: fifty
- **`gr-274`** Spartan burial custom · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-275`** Spartan divination · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 5 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (21): 251, 252, 256, 257, 258, 259, 260, 261, 262, 263, 264, 266, 267, 268, 269, 270, 271, 272, 273, 274, 275
  - picture is the 1920px thumbnail (see the decision on widths) (9): 260, 261, 262, 263, 264, 271, 272, 273, 275
  - no locator (12): 251, 252, 256, 257, 258, 259, 262, 264, 269, 270, 274, 275
  - no `places` id (12): 251, 252, 256, 257, 258, 259, 262, 264, 269, 270, 274, 275
  - no Wikipedia link (9): 252, 254, 258, 262, 269, 270, 272, 274, 275
  - digit under 11 in prose (lead, unconfirmed) (3): 259, 267, 274
  - no picture (I.none) (11): 251, 252, 256, 257, 258, 259, 267, 268, 269, 270, 274

### Batch 12 — `gr-276`–`gr-300` (Athens)

- **`gr-277`** Synoecism of Attica · d4
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: twelve, twelve
- **`gr-278`** Athenian autochthony · d4
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-279`** Archon · d3
  - `G.sense` "Council" → `Council` in the background: the Areopagus council linked to the generic word
  - `S.chip?` may be non-English with no chip: Z. Ambrose, review of Die Eumeniden des Aischylos und der Areopag , by
- **`gr-280`** Areopagus · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 390
  - `S.chip?` may be non-English with no chip: Z. Ambrose, review of Die Eumeniden des Aischylos und der Areopag , by
- **`gr-282`** Cylon · d3
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: P. J. Rhodes, review of Aristote, Constitution d’Athènes: Le régime po
- **`gr-285`** Hektemoroi · d4
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Giovanni Geraci, review of Vocabulaire et expression de l’économie dan
- **`gr-287`** Seisachtheia · d4
  - `S.chip?` may be non-English with no chip: Christopher J. Joyce, review of Leges Draconis et Solonis (LegDrSol): 
- **`gr-288`** Solon's property classes · d3
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-289`** Pentakosiomedimnoi · d4
  - `B.length` 268 words (270–330)
  - `S.chip?` may be non-English with no chip: Nathan T. Arrington, review of Die Elite Athens auf der attischen Luxu
- **`gr-290`** Zeugitai · d4
  - `B.length` 268 words (270–330)
  - `N.number-word` number words from 11 up: Eleven
  - `Q.date (checker false positive)` phrasing 1 carries a date: "200" — a count in the question, not a year
- **`gr-291`** Thetes · d4
  - `S.chip?` may be non-English with no chip: Miriam Valdés Guía, “The ζευγήσιον τέλος and the ‘χωρίον ἀτελές’ (Aris
  - `Q.date (checker false positive)` phrasing 1 carries a date: "200" — a count in the question, not a year
- **`gr-292`** Council of Four Hundred · d4
  - `N.number-word` number words from 11 up: fifty, forty
  - `Q.date (checker false positive)` phrasing 1 carries a date: "100" — a count in the question, not a year
- **`gr-294`** Solon's poems · d3
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-297`** Peisistratus · d3
  - `D.not-in-prose` the date line's 600 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 600
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `N.number-word` number words from 11 up: nineteen
- **`gr-298`** Peisistratus' three bids for power · d4
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-300`** Hippias · d3
  - `D.not-in-prose` the date line's 570 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 570
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (22): 277, 278, 279, 280, 281, 282, 284, 285, 287, 288, 289, 290, 291, 292, 293, 294, 295, 296, 297, 298, 299, 300
  - picture is the 1920px thumbnail (see the decision on widths) (10): 279, 280, 282, 284, 287, 291, 293, 295, 299, 300
  - no locator (18): 277, 278, 279, 281, 284, 285, 287, 288, 289, 290, 291, 292, 293, 294, 295, 296, 298, 299
  - no `places` id (18): 277, 278, 279, 281, 284, 285, 287, 288, 289, 290, 291, 292, 293, 294, 295, 296, 298, 299
  - no Wikipedia link (14): 277, 278, 283, 284, 288, 289, 290, 291, 292, 294, 295, 296, 298, 299
  - digit under 11 in prose (lead, unconfirmed) (3): 279, 295, 296
  - no picture (I.none) (8): 281, 285, 288, 289, 290, 292, 296, 297

### Batch 13 — `gr-301`–`gr-325` (Athens / Archaic art, verse and thought)

- **`gr-301`** Hipparchus · d4
  - `G.sense (systemic)` "elder" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `D.not-in-prose` the date line's 528 is not in the background
  - `D.not-in-prose` the date line's 527 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 528, 527
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: fifty
- **`gr-302`** Harmodius and Aristogeiton · d3
  - `G.sense (systemic)` "liberators" → `The_Liberator_(newspaper)` in the background: "liberator" linked to the abolitionist newspaper
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-303`** Tyrannicides · d3
  - `G.sense (systemic)` "German" → `Germany` in the background: a nationality adjective linked to the modern state (low priority)
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Sheila Dillon, review of Bildnisse griechischer Herrscher und Staatsmä
- **`gr-305`** Fall of the Peisistratids · d4
  - `G.sense (systemic)` "liberators" → `The_Liberator_(newspaper)` in the background: "liberator" linked to the abolitionist newspaper
- **`gr-306`** Spartan intervention at Athens · d4
  - `Q.date (checker false positive)` phrasing 1 carries a date: "700" — a count in the question, not a year
- **`gr-307`** Isagoras · d4
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Adolfo Domínguez, review of Volk und Verfassung im vorhellenistischen 
- **`gr-308`** Cleisthenes of Athens · d3
  - `D.not-in-prose` the date line's 570 is not in the background
  - `D.not-in-prose` the date line's 525 is not in the background
  - `D.not-in-prose` the date line's 524 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 570, 525, 524
  - `S.chip?` may be non-English with no chip: Carol Atack, review of Clisthène et Lycurgue d’Athènes: autour du poli
  - `N.number-word` number words from 11 up: fifty
- **`gr-310`** deme · d4
  - `N.number-word` number words from 11 up: eighteen
- **`gr-311`** trittys · d5
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 4 is pointed at by no marker
  - `N.number-word` number words from 11 up: thirty, twelve
- **`gr-312`** Council of Five Hundred · d3
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: fifty, fifty
- **`gr-313`** isonomia · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "Liberator" → `The_Liberator_(newspaper)` in the background: "liberator" linked to the abolitionist newspaper
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-314`** ostracism · d2
  - `S.chip?` may be non-English with no chip: Minna Jensen, review of Fra tirannide e democrazia: Ipparco figlio di 
- **`gr-315`** naukrary · d5
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `F.picture-original` full-size original, not a thumbnail
  - `S.chip?` may be non-English with no chip: P. J. Rhodes, review of Aristote, Constitution d’Athènes: Le régime po
  - `N.number-word` number words from 11 up: twelve, fifty, fifty
- **`gr-316`** Peisistratid building programme · d4
  - `S.chip?` may be non-English with no chip: Seraphina Vasilodimitrakis-Hart, “ἄριστον μέν ὕδωρ: An Examination of 
- **`gr-317`** Old Temple of Athena · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: twelve
- **`gr-318`** Laurion · d3
  - `S.unreferenced` source 1 is pointed at by no marker
- **`gr-319`** Athenian owls · d3
  - `G.sense` "Birds" → `Bird` in the background: Aristophanes' play Birds linked to the animal
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-320`** enmity between Athens and Aegina · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-322`** Orientalising period · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `S.chip?` may be non-English with no chip: Carolina López-Ruiz, review of Un art citoyen: recherches sur l’orient
- **`gr-323`** Corinthian pottery · d3
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-324`** black-figure technique · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-325`** Exekias · d3
  - `D.not-in-prose` the date line's 545 is not in the background
  - `D.not-in-prose` the date line's 525 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 545, 525
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `N.number-word` number words from 11 up: fourteen, thirty
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (23): 301, 302, 303, 304, 305, 306, 307, 308, 309, 310, 311, 312, 313, 315, 316, 317, 318, 319, 320, 322, 323, 324, 325
  - picture is the 1920px thumbnail (see the decision on widths) (12): 301, 302, 303, 309, 310, 312, 316, 318, 320, 322, 323, 324
  - no locator (17): 302, 303, 304, 305, 306, 307, 309, 310, 311, 312, 313, 315, 316, 319, 320, 322, 324
  - no `places` id (18): 302, 303, 304, 305, 306, 307, 309, 310, 311, 312, 313, 315, 316, 318, 319, 320, 322, 324
  - no Wikipedia link (9): 305, 306, 309, 315, 316, 319, 320, 323, 324
  - digit under 11 in prose (lead, unconfirmed) (4): 302, 305, 306, 318
  - no picture (I.none) (6): 304, 305, 306, 307, 308, 313

### Batch 14 — `gr-326`–`gr-350` (Archaic art, verse and thought)

- **`gr-326`** François Vase · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-327`** Kleitias · d4
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-328`** Amasis Painter · d4
  - `D.not-in-prose` the date line's 550 is not in the background
  - `D.not-in-prose` the date line's 510 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 550, 510
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-329`** Attic pottery trade · d4
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Adolfo Domínguez, review of Vasen für Etrurien: Verbreitung und Funkti
  - `N.number-word` number words from 11 up: forty
- **`gr-330`** red-figure technique · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-331`** Andokides Painter · d4
  - `D.not-in-prose` the date line's 515 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 515
  - `Q.sibling` a phrasing shares 50% of its content words with gr-653
- **`gr-333`** kore · d3
  - `S.unreferenced` source 9 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Catherine Keesling, review of Die Akropolis von Athen: Eine Kunst- und
- **`gr-334`** archaic smile · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 9 is pointed at by no marker
- **`gr-335`** Peplos Kore · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-336`** Anavysos Kouros · d4
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-337`** Moschophoros · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Brunilde Ridgway, review of Statuarische Gruppen in der frühen griechi
  - `S.chip?` may be non-English with no chip: Catherine Keesling, review of Die Akropolis von Athen: Eine Kunst- und
- **`gr-339`** Doric order · d2 *(d2, pending rework)*
  - `N.number-word` number words from 11 up: twenty, twenty
- **`gr-341`** peripteral plan · d4
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: eleven, sixteen, thirteen, seventeen
- **`gr-342`** Heraion of Olympia · d4
  - `G.sense (systemic)` "German" → `Germany` in the background: a nationality adjective linked to the modern state (low priority)
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: sixteen
- **`gr-343`** Temple of Artemis at Corfu · d4
  - `G.sense (systemic)` "German" → `Germany` in the background: a nationality adjective linked to the modern state (low priority)
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Daniel S. Weiss, review of Wilhelm II: Archäologie und Politik um 1900
  - `N.number-word` number words from 11 up: seventeen
  - `D.era (checker false positive)` "c. 47.9 × 22.4 m (157 × 73 ft)" has a year under 1000 with no era — a measurement or count, not a year; no card fix
- **`gr-344`** Siphnian Treasury · d4
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-345`** treasuries at Delphi · d3
  - `S.chip?` may be non-English with no chip: Lennart Gilhaus, review of Die Polis als Sieger: Kriegsdenkmäler im ar
  - `N.number-word` number words from 11 up: thirty
- **`gr-346`** pediment sculpture · d3
  - `N.number-word` number words from 11 up: twelve
- **`gr-349`** lost-wax casting · d3
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Carol C. Mattusch, review of Pratiques d’ateliers dans la Grèce et l’É
- **`gr-350`** lyric poetry · d2 *(d2, pending rework)*
  - `G.sense` "Aeolic" → `Aeolians` in the background: the Aeolic dialect or poets linked to the people (cf. "Aeolic" → Aeolians)
  - `S.unreferenced` source 8 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (24): 326, 327, 328, 329, 330, 331, 332, 333, 334, 335, 336, 337, 339, 340, 341, 342, 343, 344, 345, 346, 347, 348, 349, 350
  - picture is the 1920px thumbnail (see the decision on widths) (16): 328, 329, 330, 331, 332, 333, 336, 339, 340, 342, 343, 344, 345, 346, 347, 350
  - no locator (19): 326, 327, 329, 330, 331, 332, 333, 334, 335, 336, 337, 339, 340, 341, 346, 347, 348, 349, 350
  - no `places` id (21): 326, 327, 329, 330, 331, 332, 333, 334, 335, 336, 337, 338, 339, 340, 341, 343, 346, 347, 348, 349, 350
  - no Wikipedia link (9): 329, 330, 336, 338, 341, 342, 343, 345, 348
  - no picture (I.none) (1): 348

### Batch 15 — `gr-351`–`gr-375` (Archaic art, verse and thought)

- **`gr-351`** elegy · d2 *(d2, pending rework)*
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-352`** iambus · d3
  - `S.unreferenced` source 9 is pointed at by no marker
- **`gr-353`** Archilochus · d3
  - `D.not-in-prose` the date line's 680 is not in the background
  - `D.not-in-prose` the date line's 645 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 680, 645
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-354`** Sappho · d2 *(d2, pending rework)*
  - `D.not-in-prose` the date line's 630 is not in the background
  - `D.not-in-prose` the date line's 570 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 630, 570
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-355`** Alcaeus · d3
  - `D.not-in-prose` the date line's 625 is not in the background
  - `D.not-in-prose` the date line's 620 is not in the background
  - `D.not-in-prose` the date line's 580 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 625, 620, 580
  - `F.picture-original` full-size original, not a thumbnail
  - `S.chip?` may be non-English with no chip: Hendrik Selle, review of Poeti e società: comunicazione poetica e form
- **`gr-356`** Lesbos · d2 *(d2, pending rework)*
  - `F.picture-original` full-size original, not a thumbnail
  - `S.chip?` may be non-English with no chip: Hendrik Selle, review of Poeti e società: comunicazione poetica e form
- **`gr-358`** Theognis · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `Q.date (checker false positive)` phrasing 1 carries a date: "400" — a count in the question, not a year
- **`gr-359`** Anacreon · d3
  - `D.not-in-prose` the date line's 573 is not in the background
  - `D.not-in-prose` the date line's 495 is not in the background
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-360`** Ibycus · d4
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-361`** Stesichorus · d4
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-362`** Simonides · d3
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-363`** symposium · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-364`** skolion · d5
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-365`** Aesop · d1
  - `F.cell-no-marker` table cells without a marker: 1.2, 2.2, 3.2, 4.2, 5.2, 6.2, 7.2
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-366`** Presocratic philosophy · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-367`** Thales · d2 *(d2, pending rework)*
  - `D.not-in-prose` the date line's 626 is not in the background
  - `D.not-in-prose` the date line's 623 is not in the background
  - `D.not-in-prose` the date line's 548 is not in the background
  - `D.not-in-prose` the date line's 545 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 626, 623, 548, 545
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-368`** Anaximander · d3
  - `D.not-in-prose` the date line's 610 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 610
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-369`** Anaximenes · d4
  - `D.not-in-prose` the date line's 586 is not in the background
  - `D.not-in-prose` the date line's 585 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 586, 585
  - `S.unreferenced` source 3 is pointed at by no marker
- **`gr-371`** Pythagoras · d1
  - `F.cell-no-marker` table cells without a marker: 1.2, 2.2, 3.2, 4.2, 5.2
  - `N.number-word` number words from 11 up: forty
- **`gr-372`** Pythagoreanism · d3
  - `S.unreferenced` source 9 is pointed at by no marker
- **`gr-373`** Xenophanes · d3
  - `D.not-in-prose` the date line's 570 is not in the background
  - `D.not-in-prose` the date line's 478 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 570, 478
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 3 is pointed at by no marker
- **`gr-374`** Heraclitus · d2 *(d2, pending rework)*
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-375`** Parmenides · d3
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 9 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (23): 351, 352, 353, 354, 355, 356, 357, 358, 359, 360, 361, 362, 363, 364, 366, 367, 368, 369, 370, 372, 373, 374, 375
  - picture is the 1920px thumbnail (see the decision on widths) (6): 360, 361, 363, 370, 372, 375
  - no chronology-pins row (has a data section) (2): 359, 365
  - no locator (9): 351, 352, 358, 363, 364, 366, 369, 370, 372
  - no `places` id (18): 351, 352, 353, 354, 357, 358, 359, 360, 361, 362, 363, 364, 366, 369, 370, 372, 373, 375
  - no Wikipedia link (2): 352, 369
  - no picture (I.none) (6): 352, 357, 362, 364, 366, 369

### Batch 16 — `gr-376`–`gr-400` (Archaic art, verse and thought / Persian Wars)

- **`gr-376`** Zeno of Elea · d2 *(d2, pending rework)*
  - `D.not-in-prose` the date line's 490 is not in the background
  - `D.not-in-prose` the date line's 430 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 490, 430
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Christian Vassallo, review of Zenon von Elea: Studien zu den ‘Argument
- **`gr-378`** Empedocles · d3
  - `D.not-in-prose` the date line's 494 is not in the background
  - `D.not-in-prose` the date line's 434 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 494, 434
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-379`** Hecataeus of Miletus · d4
  - `D.not-in-prose` the date line's 550 is not in the background
  - `D.not-in-prose` the date line's 494 is not in the background
  - `D.not-in-prose` the date line's 476 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 550, 494, 476
- **`gr-380`** Alcmaeon of Croton · d4
  - `D.not-in-prose` the date line's 510 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 510
  - `S.unreferenced` source 2 is pointed at by no marker
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-381`** Achaemenid Empire · d3
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Matthew P. Canepa, review of L’archive des fortifications de Persépoli
- **`gr-382`** Cyrus the Great · d2 *(d2, pending rework)*
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-384`** Persian conquest of Ionia · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-385`** Cambyses II · d3
  - `G.sense (systemic)` "elder" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-386`** Darius I · d2 *(d2, pending rework)*
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-387`** Satrapy · d3
  - `S.unreferenced` source 2 is pointed at by no marker
- **`gr-388`** Royal Road · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `L.missing` a place card with no locator
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Matthew P. Canepa, review of L’archive des fortifications de Persépoli
- **`gr-389`** Persian army · d2 *(d2, pending rework)*
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-390`** Immortals · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-391`** Scythian campaign · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-392`** Aristagoras · d4
  - `G.sense` "Artaphernes" → `Artaphernes_(nephew_of_Darius_I)` in the background: the elder Artaphernes, satrap at Sardis, linked to his nephew
- **`gr-393`** Histiaeus · d4
  - `G.sense` "Artaphernes" → `Artaphernes_(nephew_of_Darius_I)` in the background: the elder Artaphernes, satrap at Sardis, linked to his nephew
  - `D.not-in-prose` the date line's 493 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 493
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-394`** Ionian Revolt · d3
  - `G.sense` "Artaphernes" → `Artaphernes_(nephew_of_Darius_I)` in the background: the elder Artaphernes, satrap at Sardis, linked to his nephew
- **`gr-395`** burning of Sardis · d3
  - `G.sense` "Artaphernes" → `Artaphernes_(nephew_of_Darius_I)` in the background: the elder Artaphernes, satrap at Sardis, linked to his nephew
  - `D.order` "Also dated" comes after "Burned" but is earlier
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-396`** Battle of Lade · d3
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `D.era (checker false positive)` "353 Greek, 600 Persian, per Herodotus" has a year under 1000 with no era — a measurement or count, not a year; no card fix
- **`gr-397`** sack of Miletus · d3
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-398`** Phrynichus · d4
  - `G.sense (systemic)` "elders" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
- **`gr-399`** Mardonius' campaign · d4
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-400`** earth and water · d3
  - `G.sense` "Artaphernes" → `Artaphernes_(nephew_of_Darius_I)` in the background: the elder Artaphernes, satrap at Sardis, linked to his nephew
  - `D.order` "Also dated" comes after "Darius’ heralds" but is earlier
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 2 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (25): 376, 377, 378, 379, 380, 381, 382, 383, 384, 385, 386, 387, 388, 389, 390, 391, 392, 393, 394, 395, 396, 397, 398, 399, 400
  - picture is the 1920px thumbnail (see the decision on widths) (15): 376, 377, 379, 380, 381, 382, 386, 387, 390, 392, 394, 396, 397, 398, 399
  - no locator (15): 377, 383, 384, 385, 386, 387, 388, 389, 390, 391, 394, 395, 397, 399, 400
  - no `places` id (17): 376, 377, 378, 382, 384, 385, 386, 387, 388, 389, 390, 391, 394, 395, 397, 399, 400
  - no Wikipedia link (6): 383, 384, 390, 395, 397, 399
  - digit under 11 in prose (lead, unconfirmed) (5): 391, 395, 396, 398, 399
  - no picture (I.none) (2): 383, 393

### Batch 17 — `gr-401`–`gr-425` (Persian Wars)

- **`gr-401`** Datis and Artaphernes · d4
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-402`** sack of Eretria · d3
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-403`** Battle of Marathon · d1
  - `F.cell-no-marker` table cells without a marker: 1.2, 2.2, 3.2, 4.2, 5.2, 6.2, 7.2, 8.2
- **`gr-404`** Miltiades · d3
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `D.not-in-prose` the date line's 550 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 550, 523
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-405`** Callimachus of Aphidnae · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-406`** Pheidippides · d3
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Tim Rood, review of Marathon: Siedlungskammer und Schlachtfeld – Somme
- **`gr-407`** Soros · d4
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-408`** shield signal · d4
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-409`** Themistocles · d3
  - `D.not-in-prose` the date line's 524 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 524, 492
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-410`** naval bill · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 482
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `Q.date (checker false positive)` phrasing 1 carries a date: "200" — a count in the question, not a year
- **`gr-411`** Laurion strike · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 482
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-412`** Aristides · d3
  - `D.not-in-prose` the date line's 530 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 530, 482
  - `S.chip?` may be non-English with no chip: Erich Merkel, review of Aristide ‘le Juste’: L’art et la manière de fa
  - `Q.date (checker false positive)` phrasing 1 carries a date: "000" — a count in the question, not a year
- **`gr-413`** ostracism of Aristides · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 482
  - `F.picture-original` full-size original, not a thumbnail
  - `S.chip?` may be non-English with no chip: Erich Merkel, review of Aristide ‘le Juste’: L’art et la manière de fa
- **`gr-414`** Xerxes I · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "elder" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `Q.sibling` a phrasing shares 44% of its content words with gr-417
- **`gr-415`** Hellespont bridges · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-416`** Athos canal · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-417`** invasion of 480 · d3
  - `Q.sibling` a phrasing shares 44% of its content words with gr-414
- **`gr-418`** Hellenic League · d3
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: John Dayton, review of Marathon und Plataiai: Zwei Perserschlachten al
- **`gr-419`** congress at the Isthmus · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-420`** wooden wall oracle · d3
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-421`** Tempe expedition · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-423`** Leonidas I · d1
  - `G.sense (systemic)` "German" → `Germany` in the background: a nationality adjective linked to the modern state (low priority)
  - `F.cell-no-marker` table cells without a marker: 1.2, 2.2, 3.2, 4.2, 5.2
- **`gr-424`** Ephialtes of Trachis · d3
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-425`** Thespians · d3
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (22): 401, 402, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417, 418, 419, 420, 421, 424, 425
  - picture is the 1920px thumbnail (see the decision on widths) (16): 401, 402, 404, 406, 407, 408, 409, 410, 412, 414, 417, 418, 419, 420, 424, 425
  - no locator (14): 401, 402, 405, 408, 410, 411, 413, 414, 417, 418, 419, 420, 421, 425
  - no `places` id (17): 401, 402, 405, 408, 409, 410, 411, 412, 413, 414, 417, 418, 419, 420, 421, 424, 425
  - no Wikipedia link (14): 401, 402, 405, 408, 410, 411, 413, 415, 417, 418, 419, 420, 421, 425
  - digit under 11 in prose (lead, unconfirmed) (18): 401, 402, 403, 404, 405, 408, 409, 411, 412, 413, 415, 416, 417, 418, 420, 422, 423, 424

### Batch 18 — `gr-426`–`gr-450` (Persian Wars)

- **`gr-426`** Battle of Artemisium · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 21
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
  - `D.era (checker false positive)` "271 – 280 Greek" has a year under 1000 with no era — a measurement or count, not a year; no card fix
- **`gr-427`** evacuation of Athens · d3
  - `S.unreferenced` source 3 is pointed at by no marker
- **`gr-429`** sack of the Acropolis · d3
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Catherine Keesling, review of Die Akropolis von Athen: Eine Kunst- und
- **`gr-431`** Eurybiades · d3
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-432`** Artemisia I of Caria · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-433`** Persian retreat · d2 *(d2, pending rework)*
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-434`** Mardonius in Greece · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-435`** Battle of Plataea · d2 *(d2, pending rework)*
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Andreas Konecny and Ron Marchese, “The History of Plataiai: A Short Su
- **`gr-436`** Pausanias the regent · d3
  - `G.sense` "Bronze" → `Bronze` in the background: Athena of the Bronze House linked to the metal
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-437`** Battle of Mycale · d3
  - `Q.sibling` a phrasing shares 42% of its content words with gr-446
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-439`** Histories · d2 *(d2, pending rework)*
  - `F.ns-year-not-pinned` years not in chronology-pins: 420
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-441`** Persians · d3
  - `G.sense (systemic)` "elders" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
- **`gr-442`** Medism · d3
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-443`** epigram · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: David Sider, review of Gli epigrammi di Simonide e le vie della tradiz
- **`gr-444`** Themistoclean Wall · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 478
- **`gr-445`** Piraeus wall · d4
  - `D.pin` the chronology pins "87" and the date line does not carry it
  - `D.pin` the chronology pins "86" and the date line does not carry it
  - `F.ns-year-not-pinned` years not in chronology-pins: 492
- **`gr-446`** Battle of Himera · d3
  - `Q.sibling` a phrasing shares 47% of its content words with gr-447
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-447`** Gelon · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `Q.sibling` a phrasing shares 47% of its content words with gr-446
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-448`** Carthaginian invasion of Sicily · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Randall Souza, review of Tra le rive del Mediterraneo: relazioni diplo
- **`gr-449`** tropaion · d4
  - `S.unreferenced` source 3 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (22): 426, 427, 428, 429, 431, 432, 433, 434, 435, 436, 437, 438, 439, 441, 442, 443, 444, 445, 446, 447, 448, 449
  - picture is the 1920px thumbnail (see the decision on widths) (15): 427, 428, 429, 433, 434, 435, 436, 437, 438, 441, 442, 444, 445, 446, 449
  - no locator (16): 427, 428, 429, 431, 432, 433, 434, 438, 439, 441, 442, 443, 447, 448, 449, 450
  - no `places` id (17): 426, 427, 428, 429, 431, 432, 433, 434, 437, 438, 439, 441, 442, 443, 447, 449, 450
  - no Wikipedia link (7): 427, 428, 429, 433, 434, 445, 448
  - digit under 11 in prose (lead, unconfirmed) (10): 427, 431, 434, 438, 439, 441, 445, 446, 447, 448
  - no picture (I.none) (1): 431

### Batch 19 — `gr-451`–`gr-475` (Athenian Empire)

- **`gr-451`** Delian League · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `F.ns-year-not-pinned` years not in chronology-pins: 477
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 3 is pointed at by no marker
- **`gr-452`** Hellenotamiai · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 477
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-453`** phoros · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 477, 424
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-454`** assessment of Aristides · d4
  - `G.sense` "Artaphernes" → `Artaphernes_(nephew_of_Darius_I)` in the background: the elder Artaphernes, satrap at Sardis, linked to his nephew
  - `F.ns-year-not-pinned` years not in chronology-pins: 477
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-455`** Cimon · d3
  - `D.not-in-prose` the date line's 510 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 510
- **`gr-456`** siege of Eion · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 475
- **`gr-457`** Scyros · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 475, 373
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-458`** Battle of the Eurymedon · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 469
  - `D.era (checker false positive)` "200 Greek, 350 or 600 Persian" has a year under 1000 with no era — a measurement or count, not a year; no card fix
- **`gr-459`** revolt of Naxos · d4
  - `D.not-in-prose` the date line's 471 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 471
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-460`** revolt of Thasos · d4
  - `D.not-in-prose` the date line's 463 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 463
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-461`** Third Messenian War · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 457
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-462`** Spartan earthquake · d4
  - `D.order` "Also dated" comes after "Struck" but is earlier
- **`gr-463`** dismissal from Ithome · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-464`** ostracism of Cimon · d4
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-465`** Ephialtes · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 461
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-466`** reform of the Areopagus · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 461
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Z. Ambrose, review of Die Eumeniden des Aischylos und der Areopag , by
- **`gr-467`** Pericles · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 495
  - `F.cell-no-marker` table cells without a marker: 1.2, 2.2, 3.2, 4.2, 5.2, 6.2, 7.2, 8.2
- **`gr-468`** radical democracy · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 461
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
  - `N.number-word` number words from 11 up: Thirty
- **`gr-469`** ecclesia · d3
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-470`** prytaneis · d3
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-471`** dikasteria · d4
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `F.ns-year-not-pinned` years not in chronology-pins: 320
- **`gr-472`** misthos · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 450
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-473`** strategos · d3
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `F.ns-year-not-pinned` years not in chronology-pins: 500
- **`gr-474`** Pericles' citizenship law · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 450
  - `F.picture-original` full-size original, not a thumbnail
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (24): 451, 452, 453, 454, 455, 456, 457, 458, 459, 460, 461, 462, 463, 464, 465, 466, 468, 469, 470, 471, 472, 473, 474, 475
  - picture is the 1920px thumbnail (see the decision on widths) (16): 452, 455, 456, 457, 458, 459, 460, 461, 462, 463, 465, 466, 469, 470, 471, 475
  - no locator (20): 451, 452, 453, 454, 456, 459, 460, 461, 462, 463, 464, 466, 468, 469, 470, 471, 472, 473, 474, 475
  - no `places` id (20): 451, 452, 453, 454, 456, 458, 459, 460, 462, 463, 464, 466, 468, 469, 470, 471, 472, 473, 474, 475
  - no Wikipedia link (11): 454, 456, 459, 460, 461, 462, 463, 464, 466, 472, 474
  - digit under 11 in prose (lead, unconfirmed) (15): 453, 454, 456, 458, 459, 461, 462, 463, 464, 465, 469, 470, 471, 472, 473
  - no picture (I.none) (1): 473

### Batch 20 — `gr-476`–`gr-500` (Athenian Empire)

- **`gr-476`** Battle of Tanagra · d4
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-477`** Battle of Oenophyta · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-479`** transfer of the treasury · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 453
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-480`** Peace of Callias · d4
  - `D.order` "Also dated" comes after "Agreed" but is earlier
  - `S.unreferenced` source 3 is pointed at by no marker
- **`gr-481`** Thirty Years' Peace · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 445
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-482`** cleruchy · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 377
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-483`** Athenian tribute lists · d4
  - `D.order` "By region from" comes after "First stone" but is earlier
  - `F.ns-year-not-pinned` years not in chronology-pins: 453, 442, 438, 431
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-484`** Coinage Decree · d4
  - `G.sense` "Birds" → `Bird` in the background: Aristophanes' play Birds linked to the animal
  - `F.ns-year-not-pinned` years not in chronology-pins: 440, 420
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-485`** revolt of Samos · d4
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-486`** Athenian empire · d2 *(d2, pending rework)*
  - `F.ns-year-not-pinned` years not in chronology-pins: 445
  - `S.unreferenced` source 2 is pointed at by no marker
- **`gr-487`** Piraeus · d3
  - `G.sense` "Republic" → `Republic` in the background: Plato's Republic linked to the form of government
  - `F.ns-year-not-pinned` years not in chronology-pins: 492, 329
- **`gr-488`** Long Walls · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 393, 391
  - `Q.sibling` a phrasing shares 44% of its content words with gr-580
- **`gr-489`** Hippodamus of Miletus · d4
  - `D.not-in-prose` the date line's 480 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 480
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-492`** liturgy · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 410
  - `S.unreferenced` source 2 is pointed at by no marker
- **`gr-493`** nautikos ochlos · d5
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `S.unreferenced` source 3 is pointed at by no marker
- **`gr-494`** Periclean building programme · d2 *(d2, pending rework)*
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-495`** Parthenon · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 1923
  - `Q.sibling` a phrasing shares 50% of its content words with gr-500
- **`gr-496`** Phidias · d2 *(d2, pending rework)*
  - `D.not-in-prose` the date line's 480 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 480
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-497`** Athena Parthenos · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 437
  - `S.unreferenced` source 2 is pointed at by no marker
- **`gr-498`** Parthenon frieze · d2 *(d2, pending rework)*
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-499`** Parthenon metopes · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-500`** Ictinus and Callicrates · d3
  - `D.order` "Nike decree" comes after "Parthenon built" but is earlier
  - `Q.sibling` a phrasing shares 50% of its content words with gr-495
  - `S.unreferenced` source 7 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (24): 476, 477, 478, 479, 480, 481, 482, 483, 484, 485, 486, 487, 488, 489, 490, 491, 492, 493, 494, 496, 497, 498, 499, 500
  - picture is the 1920px thumbnail (see the decision on widths) (16): 478, 480, 481, 482, 483, 484, 487, 488, 490, 492, 494, 496, 497, 498, 499, 500
  - no locator (20): 476, 477, 478, 479, 480, 481, 482, 483, 484, 485, 486, 490, 491, 492, 493, 494, 497, 498, 499, 500
  - no `places` id (21): 476, 477, 478, 479, 480, 481, 482, 483, 484, 485, 486, 488, 490, 491, 492, 493, 494, 497, 498, 499, 500
  - no Wikipedia link (8): 476, 478, 479, 484, 485, 493, 494, 500
  - digit under 11 in prose (lead, unconfirmed) (15): 477, 478, 480, 482, 483, 485, 487, 488, 489, 490, 492, 495, 497, 498, 499
  - no picture (I.none) (3): 486, 491, 493

### Batch 21 — `gr-501`–`gr-525` (Athenian Empire / Peloponnesian War)

- **`gr-501`** Propylaea · d3
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Eleni Bastéa, review of Τα Προπύλαια της Αθηναϊκής Ακρόπολης κατά τον 
- **`gr-502`** Erechtheion · d2 *(d2, pending rework)*
  - `D.order` "Also begun" comes after "Built" but is earlier
  - `F.ns-year-not-pinned` years not in chronology-pins: 424, 408
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-503`** caryatid · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 408
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-504`** Temple of Athena Nike · d3
  - `D.pin` the chronology pins "2000" and the date line does not carry it
  - `D.pin` the chronology pins "2010" and the date line does not carry it
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-505`** Hephaisteion · d3
  - `D.order` "Also dated" comes after "Built" but is earlier
  - `L.missing` a building card with no locator
  - `S.unreferenced` source 4 is pointed at by no marker
  - `D.era (checker false positive)` "31.78 × 13.71 m (104 × 45 ft)" has a year under 1000 with no era — a measurement or count, not a year; no card fix
  - `D.not-in-prose (checker false positive)` the date line's 104 is not in the background — the number is a measurement or count, not a year; no card fix
- **`gr-506`** Odeon of Pericles · d4
  - `S.chip?` may be non-English with no chip: Richard Hamilton, review of Die musischen Agone der Panathenäen in arc
  - `N.number-word` number words from 11 up: Thirty
  - `D.era (checker false positive)` "62.4 × 68.6 m (205 × 225 ft)" has a year under 1000 with no era — a measurement or count, not a year; no card fix
  - `D.not-in-prose (checker false positive)` the date line's 205 is not in the background — the number is a measurement or count, not a year; no card fix
  - `D.not-in-prose (checker false positive)` the date line's 225 is not in the background — the number is a measurement or count, not a year; no card fix
- **`gr-507`** Telesterion · d4
  - `D.not-in-prose (checker false positive)` the date line's 167 is not in the background — the number is a measurement or count, not a year; no card fix
- **`gr-508`** Pericles' funeral oration · d2 *(d2, pending rework)*
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-509`** Aspasia · d3
  - `D.not-in-prose` the date line's 470 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 470
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-510`** metic · d3
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `N.number-word` number words from 11 up: Thirty
- **`gr-512`** poletai · d5
  - `F.ns-year-not-pinned` years not in chronology-pins: 366
- **`gr-513`** grain trade · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 354
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-514`** Athenian Agora · d2 *(d2, pending rework)*
  - `F.ns-year-not-pinned` years not in chronology-pins: 507, 479
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-515`** Stoa Poikile · d4
  - `S.unreferenced` source 5 is pointed at by no marker
  - `N.number-word` number words from 11 up: Thirty
- **`gr-517`** Thucydides son of Melesias · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 443
- **`gr-518`** Old Oligarch · d4
  - `D.order` "Also dated" comes after "Written" but is earlier
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-519`** treasury of the Other Gods · d5
  - `F.ns-year-not-pinned` years not in chronology-pins: 432, 422
- **`gr-520`** Kleinias decree · d5
  - `F.ns-year-not-pinned` years not in chronology-pins: 424
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-521`** Peloponnesian War · d1
  - `D.order` "Archidamian War" comes after "War" but is earlier
  - `F.ns-year-not-pinned` years not in chronology-pins: 421, 413
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-522`** Thucydides · d1
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-523`** prophasis · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-524`** Epidamnus · d4
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-525`** Battle of Sybota · d4
  - `S.unreferenced` source 2 is pointed at by no marker
  - `S.unreferenced` source 3 is pointed at by no marker
  - `D.era (checker false positive)` "150 Corinthian, 110 Corcyraean, 10 Athenian" has a year under 1000 with no era — a measurement or count, not a year; no card fix
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (22): 501, 502, 503, 504, 505, 506, 507, 508, 509, 510, 512, 513, 514, 515, 516, 517, 518, 519, 520, 523, 524, 525
  - picture is the 1920px thumbnail (see the decision on widths) (16): 501, 502, 503, 504, 505, 506, 507, 508, 510, 512, 514, 515, 517, 519, 524, 525
  - no locator (11): 503, 505, 508, 510, 512, 513, 517, 518, 519, 520, 523
  - no `places` id (13): 503, 505, 508, 510, 512, 513, 516, 517, 518, 519, 520, 523, 525
  - no Wikipedia link (5): 512, 517, 518, 519, 520
  - digit under 11 in prose (lead, unconfirmed) (21): 501, 502, 503, 504, 505, 507, 508, 509, 510, 511, 512, 513, 514, 515, 516, 517, 519, 520, 522, 524, 525
  - no picture (I.none) (1): 516

### Batch 22 — `gr-526`–`gr-550` (Peloponnesian War)

- **`gr-526`** Potidaea · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 429
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-527`** Megarian Decree · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 431
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-528`** Spartan ultimatum · d3
  - `S.unreferenced` source 2 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-529`** Archidamian War · d3
  - `S.chip?` may be non-English with no chip: Edith Foster, review of Nikias und das Volk von Athen im Archidamische
- **`gr-530`** Archidamus II · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 431
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-531`** Periclean strategy · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Tobias Joho, review of Das Meer als Versprechen: Bedeutung und Funktio
- **`gr-532`** Acharnae · d4
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `N.number-word` number words from 11 up: Thirty
- **`gr-533`** plague of Athens · d2 *(d2, pending rework)*
  - `F.ns-year-not-pinned` years not in chronology-pins: 426
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Maryline Parca, review of Mes vœux les meilleurs et santé continuelle:
- **`gr-534`** first citizen · d5
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-536`** Mytilene · d3
  - `D.not-in-prose` the date line's 1100 is not in the background
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-537`** Mytilenean Debate · d4
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-538`** siege of Plataea · d3
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `D.era (checker false positive)` "400 Plataean and 80 Athenian defenders" has a year under 1000 with no era — a measurement or count, not a year; no card fix
- **`gr-539`** Battle of Pylos · d3
  - `Q.sibling` a phrasing shares 53% of its content words with gr-540
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-540`** Sphacteria · d4
  - `Q.sibling` a phrasing shares 53% of its content words with gr-539
  - `S.unreferenced` source 2 is pointed at by no marker
- **`gr-541`** Brasidas · d3
  - `G.sense (systemic)` "liberator" → `The_Liberator_(newspaper)` in the background: "liberator" linked to the abolitionist newspaper
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 2 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Matthew Dillon, review of Héros et héroïnes dans les mythes et les cul
- **`gr-542`** Amphipolis · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 436
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-543`** Battle of Amphipolis · d4
  - `S.unreferenced` source 2 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-544`** Eion · d5
  - `F.ns-year-not-pinned` years not in chronology-pins: 475
- **`gr-545`** Peace of Nicias · d3
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-546`** Nicias · d3
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `F.ns-year-not-pinned` years not in chronology-pins: 470, 421
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Edith Foster, review of Nikias und das Volk von Athen im Archidamische
- **`gr-547`** Alcibiades · d2 *(d2, pending rework)*
  - `F.ns-year-not-pinned` years not in chronology-pins: 450
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-549`** Argive alliance · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 417
  - `S.unreferenced` source 5 is pointed at by no marker
  - `Q.date (checker false positive)` phrasing 1 carries a date: "100" — a count in the question, not a year
- **`gr-550`** Melian Dialogue · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (25): 526, 527, 528, 529, 530, 531, 532, 533, 534, 535, 536, 537, 538, 539, 540, 541, 542, 543, 544, 545, 546, 547, 548, 549, 550
  - picture is the 1920px thumbnail (see the decision on widths) (10): 526, 527, 528, 533, 536, 537, 539, 540, 543, 548
  - no chronology-pins row (has a data section) (1): 536
  - no locator (11): 527, 528, 529, 531, 533, 534, 537, 538, 545, 549, 550
  - no `places` id (11): 527, 528, 529, 531, 533, 534, 537, 538, 545, 549, 550
  - no Wikipedia link (7): 528, 529, 531, 534, 548, 549, 550
  - digit under 11 in prose (lead, unconfirmed) (11): 526, 529, 530, 534, 535, 536, 539, 542, 545, 547, 548
  - no picture (I.none) (8): 529, 532, 535, 538, 544, 545, 549, 550

### Batch 23 — `gr-551`–`gr-575` (Peloponnesian War)

- **`gr-551`** siege of Melos · d4
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-552`** Sicilian Expedition · d2 *(d2, pending rework)*
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-553`** Egesta · d5
  - `D.not-in-prose` the date line's 580 is not in the background
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-554`** mutilation of the Herms · d3
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-556`** siege of Syracuse · d3
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-557`** Gylippus · d4
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-558`** Battle of the Great Harbour · d4
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-559`** Demosthenes · d3
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-560`** Assinarus · d5
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-561`** Decelean War · d4
  - `S.chip?` may be non-English with no chip: Ralf Behrwald, review of Athens Weg in die Niederlage: Die letzten Jah
- **`gr-562`** epiteichismos · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.chip?` may be non-English with no chip: Henry George Liddell, Robert Scott and Henry Stuart Jones, “ἐπιτειχισμ
- **`gr-563`** Amorges · d5
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-564`** Tissaphernes · d3
  - `D.not-in-prose` the date line's 445 is not in the background
  - `D.not-in-prose` the date line's 415 is not in the background
  - `D.not-in-prose` the date line's 408 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 445, 415, 408
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Gauthier Liberman, review of Geschichte und Personen bei Thukydides: E
- **`gr-565`** Pharnabazus · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 387
  - `S.chip?` may be non-English with no chip: Ralf Behrwald, review of Athens Weg in die Niederlage: Die letzten Jah
- **`gr-566`** Lichas · d5
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-567`** Colonus · d4
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-568`** Four Hundred · d3
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Gauthier Liberman, review of Geschichte und Personen bei Thukydides: E
- **`gr-569`** Five Thousand · d4
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Ralf Behrwald, review of Athens Weg in die Niederlage: Die letzten Jah
- **`gr-570`** Athenian fleet at Samos · d4
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Ralf Behrwald, review of Athens Weg in die Niederlage: Die letzten Jah
- **`gr-571`** Battle of Cynossema · d5
  - `Q.sibling` a phrasing shares 43% of its content words with gr-574
  - `S.chip?` may be non-English with no chip: Tobias Joho, review of Das Meer als Versprechen: Bedeutung und Funktio
- **`gr-573`** decree of Demophantus · d5
  - `F.ns-year-not-pinned` years not in chronology-pins: 409
  - `S.unreferenced` source 2 is pointed at by no marker
  - `N.number-word` number words from 11 up: Thirty
- **`gr-574`** Battle of Arginusae · d4
  - `Q.sibling` a phrasing shares 43% of its content words with gr-571
  - `S.unreferenced` source 7 is pointed at by no marker
  - `D.era (checker false positive)` "Over 150 Athenian, 120 Peloponnesian" has a year under 1000 with no era — a measurement or count, not a year; no card fix
- **`gr-575`** decree of Cannonus · d5
  - `S.unreferenced` source 6 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (25): 551, 552, 553, 554, 555, 556, 557, 558, 559, 560, 561, 562, 563, 564, 565, 566, 567, 568, 569, 570, 571, 572, 573, 574, 575
  - picture is the 1920px thumbnail (see the decision on widths) (9): 551, 552, 553, 554, 555, 556, 560, 563, 571
  - no chronology-pins row (has a data section) (1): 553
  - no locator (16): 551, 552, 554, 555, 556, 557, 561, 562, 563, 565, 566, 568, 569, 570, 573, 575
  - no `places` id (19): 551, 553, 554, 555, 556, 557, 558, 559, 562, 563, 564, 565, 566, 568, 569, 570, 571, 573, 575
  - no Wikipedia link (11): 554, 556, 558, 561, 562, 565, 566, 569, 570, 573, 575
  - digit under 11 in prose (lead, unconfirmed) (12): 551, 555, 558, 564, 565, 566, 567, 568, 569, 571, 574, 575
  - no picture (I.none) (10): 557, 559, 561, 562, 566, 567, 569, 570, 573, 575
  - picture is the 1280px thumbnail (see the decision on widths) (2): 572, 574

### Batch 24 — `gr-576`–`gr-600` (Peloponnesian War / Classical arts and thought)

- **`gr-576`** Lysander · d2 *(d2, pending rework)*
  - `D.not-in-prose` the date line's 454 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 454
  - `F.picture-original` full-size original, not a thumbnail
  - `Q.sibling` a phrasing shares 42% of its content words with gr-661
  - `S.unreferenced` source 9 is pointed at by no marker
- **`gr-577`** Battle of Aegospotami · d3
  - `S.unreferenced` source 7 is pointed at by no marker
  - `D.era (checker false positive)` "180 Athenian" has a year under 1000 with no era — a measurement or count, not a year; no card fix
- **`gr-578`** siege of Athens · d3
  - `Q.sibling` a phrasing shares 46% of its content words with gr-661
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Thomas Blank, review of Memoria e oblio della guerra civile: strategie
- **`gr-579`** surrender of Athens · d3
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-580`** demolition of the Long Walls · d4
  - `Q.sibling` a phrasing shares 44% of its content words with gr-488
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-581`** Thirty Tyrants · d3
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Roger S. Fisher, review of Kritias und die Dreissig Tyrannen: Untersuc
  - `S.chip?` may be non-English with no chip: Thomas Blank, review of Memoria e oblio della guerra civile: strategie
- **`gr-582`** Critias · d4
  - `D.not-in-prose` the date line's 460 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 460
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `N.number-word` number words from 11 up: Thirty, Thirty, Thirty
- **`gr-583`** Thrasybulus · d4
  - `D.not-in-prose` the date line's 455 is not in the background
  - `D.not-in-prose` the date line's 441 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 455, 441, 403
  - `N.number-word` number words from 11 up: Thirty, Thirty
- **`gr-584`** Battle of Munychia · d5
  - `N.number-word` number words from 11 up: Thirty, Thirty, Thirty, Thirty
- **`gr-585`** amnesty of 403 · d4
  - `N.number-word` number words from 11 up: Thirty, Eleven, Thirty, Eleven, Thirty
- **`gr-586`** Classical period · d2 *(d2, pending rework)*
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-587`** Greek tragedy · d1
  - `S.chip?` may be non-English with no chip: Robert Schmiel, review of Phalloslied und Dithyrambos: Aristoteles übe
- **`gr-588`** City Dionysia · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 472
- **`gr-589`** tragic chorus · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `S.chip?` may be non-English with no chip: Henry George Liddell, Robert Scott and Henry Stuart Jones, “κορυφαῖος,
- **`gr-590`** Thespis · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 532
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-591`** Aeschylus · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 525, 524, 455
- **`gr-595`** Sophocles · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 497, 440, 405
  - `S.chip?` may be non-English with no chip: Gil H. Renberg, review of Asklepios: Heiligtümer und Kulte , by Jürgen
- **`gr-596`** Oedipus Tyrannus · d2 *(d2, pending rework)*
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-597`** Antigone · d1
  - `G.sense (systemic)` "Elders" → `Starets` in the table: "elder(s)" linked to Starets, an Orthodox monk
- **`gr-598`** Ajax · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-599`** Philoctetes · d4
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (20): 576, 577, 578, 579, 580, 581, 582, 583, 584, 585, 586, 588, 589, 590, 592, 593, 594, 596, 598, 599
  - picture is the 1920px thumbnail (see the decision on widths) (11): 580, 583, 584, 586, 588, 589, 592, 593, 594, 596, 599
  - no locator (15): 578, 579, 580, 581, 585, 586, 587, 588, 589, 592, 593, 594, 596, 598, 599
  - no `places` id (16): 578, 579, 580, 581, 585, 586, 587, 588, 589, 590, 592, 593, 594, 596, 598, 599
  - no Wikipedia link (5): 578, 579, 580, 585, 588
  - digit under 11 in prose (lead, unconfirmed) (20): 576, 577, 578, 579, 581, 583, 584, 585, 587, 588, 589, 590, 591, 592, 593, 594, 595, 596, 598, 600
  - no picture (I.none) (5): 578, 579, 581, 582, 585
  - picture is the 1280px thumbnail (see the decision on widths) (2): 577, 598

### Batch 25 — `gr-601`–`gr-625` (Classical arts and thought)

- **`gr-606`** Old Comedy · d3
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `S.unreferenced` source 6 is pointed at by no marker
  - `N.number-word` number words from 11 up: Eleven
- **`gr-608`** Clouds · d3
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-609`** Lysistrata · d2 *(d2, pending rework)*
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-611`** Birds · d3
  - `N.number-word` number words from 11 up: eleven
- **`gr-612`** Theatre of Dionysus · d2 *(d2, pending rework)*
  - `N.number-word` number words from 11 up: sixty
- **`gr-613`** theatron · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.chip?` may be non-English with no chip: Henry George Liddell and Robert Scott, A Greek-English Lexicon , rev. 
- **`gr-614`** skene · d4
  - `G.sense` "Birds" → `Bird` in the background: Aristophanes' play Birds linked to the animal
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-615`** tragic mask · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-617`** historiē · d5
  - `G.sense` "Ionian" → `Ionians` in the background: the Ionic dialect linked to the people
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-618`** ktēma es aei · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-619`** Xenophon · d2 *(d2, pending rework)*
  - `F.ns-year-not-pinned` years not in chronology-pins: 430, 355, 354
- **`gr-620`** Hellenica · d4
  - `S.chip?` may be non-English with no chip: Stefan Stanke, review of Fiktion als Geschichte: Neue Studien zum Auto
- **`gr-622`** sophist · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-623`** Protagoras · d3
  - `G.sense` "Truth" → `Truth` in the background: a book title linked to the abstract noun
  - `D.not-in-prose` the date line's 443 is not in the background
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: seventy
- **`gr-624`** Gorgias · d3
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `D.not-in-prose` the date line's 107 is not in the background
  - `D.not-in-prose` the date line's 108 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 483, 375
  - `F.picture-original` full-size original, not a thumbnail
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Anna Novokhatko, review of Gorgias’ “Lobrede auf Helena”: literaturges
- **`gr-625`** Prodicus · d4
  - `D.not-in-prose` the date line's 465 is not in the background
  - `D.not-in-prose` the date line's 395 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 465, 395
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: ninety
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (24): 601, 602, 603, 604, 605, 606, 608, 609, 610, 611, 612, 613, 614, 615, 616, 617, 618, 619, 620, 621, 622, 623, 624, 625
  - picture is the 1920px thumbnail (see the decision on widths) (11): 601, 603, 604, 605, 611, 612, 613, 616, 617, 619, 621
  - no chronology-pins row (has a data section) (1): 623
  - no locator (19): 601, 602, 603, 604, 605, 606, 608, 609, 610, 611, 613, 614, 615, 616, 617, 618, 620, 621, 622
  - no `places` id (22): 601, 602, 603, 604, 605, 606, 608, 609, 610, 611, 613, 614, 615, 616, 617, 618, 620, 621, 622, 623, 624, 625
  - no Wikipedia link (3): 615, 617, 618
  - no picture (I.none) (7): 606, 608, 609, 610, 618, 620, 622
  - picture is the 1280px thumbnail (see the decision on widths) (3): 602, 614, 615

### Batch 26 — `gr-626`–`gr-650` (Classical arts and thought)

- **`gr-626`** Antiphon · d4
  - `G.sense` "Truth" → `Truth` in the background: a book title linked to the abstract noun
  - `F.ns-year-not-pinned` years not in chronology-pins: 480
- **`gr-628`** elenchus · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-629`** trial of Socrates · d2 *(d2, pending rework)*
  - `I.duplicate` the picture is also on phi-016
  - `N.number-word` number words from 11 up: Thirty, thirty, thirty
- **`gr-630`** Apology · d2 *(d2, pending rework)*
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-632`** Hippocrates · d1
  - `Q.sibling` a phrasing shares 47% of its content words with gr-633
  - `N.number-word` number words from 11 up: sixty, sixty
- **`gr-633`** Hippocratic Corpus · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `Q.sibling` a phrasing shares 47% of its content words with gr-632
  - `N.number-word` number words from 11 up: sixty, sixty
- **`gr-634`** Hippocratic Oath · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 40
- **`gr-635`** humoral theory · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-636`** incommensurability · d4
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-637`** Hippocrates of Chios · d5
  - `D.not-in-prose` the date line's 470 is not in the background
  - `D.not-in-prose` the date line's 421 is not in the background
- **`gr-638`** Anaxagoras · d3
  - `S.unreferenced` source 3 is pointed at by no marker
  - `N.number-word` number words from 11 up: twenty
- **`gr-639`** Democritus · d2 *(d2, pending rework)*
  - `D.not-in-prose` the date line's 370 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 370
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-640`** Leucippus · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-641`** atomism · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-643`** Severe style · d4
  - `S.chip?` may be non-English with no chip: Nino Luraghi, review of Städte und Bauten der Westgriechen: Von der Ko
- **`gr-644`** Kritios Boy · d4
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Brunilde Ridgway, review of Statuarische Gruppen in der frühen griechi
- **`gr-645`** Charioteer of Delphi · d3
  - `G.sense (systemic)` "French" → `France` in the background: a nationality adjective linked to the modern state (low priority)
  - `D.pin` the chronology pins "474" and the date line does not carry it
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-647`** Myron · d3
  - `D.not-in-prose` the date line's 485 is not in the background
  - `D.not-in-prose` the date line's 440 is not in the background
- **`gr-649`** Polykleitos · d3
  - `D.not-in-prose` the date line's 420 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 420
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (22): 626, 628, 629, 630, 631, 633, 635, 636, 637, 638, 639, 640, 641, 642, 643, 644, 645, 646, 647, 648, 649, 650
  - picture is the 1920px thumbnail (see the decision on widths) (9): 629, 630, 640, 643, 644, 645, 646, 648, 650
  - no chronology-pins row (has a data section) (6): 637, 638, 646, 647, 648, 650
  - no locator (14): 628, 629, 630, 631, 633, 635, 636, 641, 642, 643, 644, 645, 648, 650
  - no `places` id (23): 626, 627, 628, 629, 630, 631, 632, 633, 634, 635, 636, 637, 638, 639, 641, 642, 643, 644, 645, 646, 647, 648, 650
  - digit under 11 in prose (lead, unconfirmed) (2): 636, 646
  - no picture (I.none) (10): 626, 628, 631, 635, 636, 637, 638, 639, 641, 647
  - picture is the 1280px thumbnail (see the decision on widths) (3): 633, 642, 649

### Batch 27 — `gr-651`–`gr-675` (Classical arts and thought / Fourth century and Macedon)

- **`gr-651`** symmetria · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-652`** contrapposto · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 3 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-653`** Euthymides · d5
  - `D.not-in-prose` the date line's 515 is not in the background
  - `Q.sibling` a phrasing shares 50% of its content words with gr-331
- **`gr-654`** Euphronios · d4
  - `D.not-in-prose` the date line's 535 is not in the background
  - `D.not-in-prose` the date line's 470 is not in the background
  - `N.number-word` number words from 11 up: twelve
- **`gr-655`** white-ground lekythos · d4
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-658`** Battle of Nemea · d5
  - `N.number-word` number words from 11 up: sixteen
- **`gr-659`** Battle of Coronea · d4
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-660`** Battle of Cnidus · d4
  - `N.number-word` number words from 11 up: fifty
- **`gr-661`** Conon · d3
  - `D.not-in-prose` the date line's 389 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 389
  - `Q.sibling` a phrasing shares 46% of its content words with gr-578
  - `N.number-word` number words from 11 up: fifty
- **`gr-663`** Agesilaus II · d3
  - `S.dead-link` source 5: dead — https://pureportal.spbu.ru/files/115151896/Pechatnova._King_Agesilaus_and_the_Trial_of_Phoebidas._SAA_29_1._2023.pdf
  - `D.not-in-prose` the date line's 445 is not in the background
  - `D.not-in-prose` the date line's 444 is not in the background
  - `D.not-in-prose` the date line's 360 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 445, 444, 400, 360
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-665`** seizure of the Cadmea · d5
  - `S.dead-link` source 3: dead — https://pureportal.spbu.ru/files/115151896/Pechatnova._King_Agesilaus_and_the_Trial_of_Phoebidas._SAA_29_1._2023.pdf
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-666`** liberation of Thebes · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 8
  - `N.number-word` number words from 11 up: twelve, twenty
- **`gr-667`** Second Athenian League · d3
  - `D.order` "Naxos won" comes after "Decree voted" but is earlier
  - `F.ns-year-not-pinned` years not in chronology-pins: 7
  - `N.number-word` number words from 11 up: seventy
- **`gr-668`** Epaminondas · d2 *(d2, pending rework)*
  - `D.not-in-prose` the date line's 419 is not in the background
  - `D.not-in-prose` the date line's 411 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 419, 411
  - `N.number-word` number words from 11 up: fifty
- **`gr-669`** Pelopidas · d3
  - `D.not-in-prose` the date line's 378 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 378
- **`gr-671`** battle of Leuctra · d2 *(d2, pending rework)*
  - `S.unreferenced` source 6 is pointed at by no marker
  - `N.number-word` number words from 11 up: fifty, twelve, twelve, fifty
- **`gr-673`** liberation of Messenia · d4
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-674`** Megalopolis · d4
  - `N.number-word` number words from 11 up: forty, twenty
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (25): 651, 652, 653, 654, 655, 656, 657, 658, 659, 660, 661, 662, 663, 664, 665, 666, 667, 668, 669, 670, 671, 672, 673, 674, 675
  - picture is the 1920px thumbnail (see the decision on widths) (12): 653, 654, 655, 657, 658, 659, 660, 667, 670, 671, 673, 675
  - no chronology-pins row (has a data section) (2): 653, 654
  - no locator (10): 651, 652, 654, 655, 656, 657, 662, 667, 670, 672
  - no `places` id (14): 651, 652, 654, 655, 656, 657, 659, 660, 662, 667, 670, 671, 672, 673
  - no Wikipedia link (4): 651, 665, 666, 673
  - no picture (I.none) (12): 651, 652, 656, 661, 662, 663, 664, 665, 666, 668, 669, 672
  - picture is the 1280px thumbnail (see the decision on widths) (1): 674

### Batch 28 — `gr-676`–`gr-700` (Fourth century and Macedon)

- **`gr-676`** Social War · d4
  - `S.unreferenced` source 6 is pointed at by no marker
  - `N.number-word` number words from 11 up: seventy
- **`gr-680`** theory of Forms · d3
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-685`** Nicomachean Ethics · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-686`** History of Animals · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `S.chip?` may be non-English with no chip: N. G. Wilson, review of Friederike Berger, Die Textgeschichte der Hist
- **`gr-687`** Diogenes of Sinope · d2 *(d2, pending rework)*
  - `D.not-in-prose` the date line's 413 is not in the background
  - `D.not-in-prose` the date line's 403 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 413, 403
- **`gr-688`** Cynicism · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-689`** Isocrates · d3
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
- **`gr-690`** Attic orators · d3
  - `F.picture-original` full-size original, not a thumbnail
  - `N.number-word` number words from 11 up: twelve
- **`gr-691`** Lysias · d3
  - `D.not-in-prose` the date line's 445 is not in the background
  - `D.not-in-prose` the date line's 380 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 445, 380
  - `S.unreferenced` source 5 is pointed at by no marker
  - `N.number-word` number words from 11 up: Thirty, fifteen, Thirty, Thirty, Thirty
- **`gr-692`** Demosthenes · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 384
- **`gr-694`** Aeschines · d3
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `D.not-in-prose` the date line's 389 is not in the background
  - `D.not-in-prose` the date line's 314 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 389, 314
- **`gr-695`** Philip II · d2 *(d2, pending rework)*
  - `D.not-in-prose` the date line's 382 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 382
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
  - `N.number-word` number words from 11 up: eighteen
- **`gr-696`** Macedonian phalanx · d3
  - `S.unreferenced` source 3 is pointed at by no marker
- **`gr-700`** League of Corinth · d3
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (21): 676, 678, 680, 681, 683, 684, 685, 686, 687, 688, 689, 690, 691, 693, 694, 695, 696, 697, 698, 699, 700
  - picture is the 1920px thumbnail (see the decision on widths) (11): 678, 681, 683, 685, 686, 694, 695, 696, 697, 698, 699
  - no chronology-pins row (has a data section) (1): 679
  - no locator (13): 676, 680, 681, 684, 685, 686, 688, 690, 693, 696, 697, 698, 700
  - no `places` id (15): 680, 681, 682, 684, 685, 686, 688, 690, 693, 695, 696, 697, 698, 699, 700
  - digit under 11 in prose (lead, unconfirmed) (7): 676, 682, 686, 689, 691, 696, 697
  - no picture (I.none) (3): 676, 693, 700
  - picture is the 1280px thumbnail (see the decision on widths) (2): 684, 689

### Batch 29 — `gr-701`–`gr-725` (Alexander the Great)

- **`gr-701`** Alexander the Great · d1
  - `D.order` "Won Gaugamela" comes after "Reigned" but is earlier
  - `F.ns-year-not-pinned` years not in chronology-pins: 331
- **`gr-702`** Olympias · d3
  - `D.not-in-prose` the date line's 375 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 375
- **`gr-705`** destruction of Thebes · d2 *(d2, pending rework)*
  - `S.unreferenced` source 2 is pointed at by no marker
- **`gr-707`** Companion cavalry · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-709`** Parmenion · d3
  - `D.not-in-prose` the date line's 400 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 400
  - `Q.sibling` a phrasing shares 53% of its content words with gr-732
- **`gr-710`** crossing of the Hellespont · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-713`** siege of Halicarnassus · d4
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-714`** Gordian Knot · d2 *(d2, pending rework)*
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-716`** Darius III · d3
  - `D.not-in-prose` the date line's 380 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 380
- **`gr-719`** Memphis · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `D.not-in-prose` the date line's 3100 is not in the background
- **`gr-720`** founding of Alexandria · d1
  - `F.cell-no-marker` table cells without a marker: 3.4
- **`gr-721`** oracle of Ammon · d3
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-724`** Susa · d3
  - `G.sense (systemic)` "French" → `France` in the background: a nationality adjective linked to the modern state (low priority)
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (23): 702, 703, 704, 705, 706, 707, 708, 709, 710, 711, 712, 713, 714, 715, 716, 717, 718, 719, 721, 722, 723, 724, 725
  - picture is the 1920px thumbnail (see the decision on widths) (13): 703, 704, 705, 706, 710, 711, 714, 715, 717, 719, 721, 723, 725
  - no chronology-pins row (has a data section) (1): 719
  - no locator (5): 702, 706, 707, 708, 716
  - no `places` id (7): 702, 706, 707, 708, 711, 716, 722
  - no Wikipedia link (8): 703, 704, 705, 706, 710, 720, 721, 723
  - digit under 11 in prose (lead, unconfirmed) (6): 701, 712, 717, 718, 722, 725
  - no picture (I.none) (6): 707, 708, 709, 712, 713, 718
  - picture is the 1280px thumbnail (see the decision on widths) (3): 702, 716, 724

### Batch 30 — `gr-726`–`gr-750` (Alexander the Great)

- **`gr-726`** burning of Persepolis · d3
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-727`** death of Darius III · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-728`** Bessus · d4
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-730`** proskynesis · d4
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-731`** Philotas · d4
  - `D.not-in-prose` the date line's 365 is not in the background
  - `D.not-in-prose` the date line's 336 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 365, 336
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-732`** Parmenion · d3
  - `D.not-in-prose` the date line's 400 is not in the background
  - `D.not-in-prose` the date line's 356 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 400, 356
  - `Q.sibling` a phrasing shares 53% of its content words with gr-709
- **`gr-733`** Cleitus the Black · d4
  - `D.not-in-prose` the date line's 375 is not in the background
  - `D.not-in-prose` the date line's 334 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 375, 334
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-734`** Pages' Conspiracy · d4
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
- **`gr-735`** Callisthenes · d3
  - `D.not-in-prose` the date line's 360 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 360, 334
- **`gr-737`** Roxana · d3
  - `F.ns-year-not-pinned` years not in chronology-pins: 323
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-739`** Battle of the Hydaspes · d3
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-740`** Porus · d3
  - `N.number-word` number words from 11 up: fifteen
- **`gr-741`** Hyphasis · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-742`** Gedrosia · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-743`** Nearchus · d4
  - `D.not-in-prose` the date line's 360 is not in the background
  - `D.not-in-prose` the date line's 300 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 360, 300
- **`gr-744`** Susa weddings · d4
  - `G.sense (systemic)` "elder" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-745`** mutiny at Opis · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-746`** Hephaestion · d3
  - `G.sense` "vizier" → `Vizier_(Ancient_Egypt)` in the background: a Persian official linked to the Egyptian vizier
  - `D.not-in-prose` the date line's 356 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 356
- **`gr-748`** Alexandria Eschate · d4
  - `N.number-word` number words from 11 up: seventeen, twelve, seventy
- **`gr-749`** Alexander historians · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-750`** Hellenisation · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `N.number-word` number words from 11 up: seventy
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (25): 726, 727, 728, 729, 730, 731, 732, 733, 734, 735, 736, 737, 738, 739, 740, 741, 742, 743, 744, 745, 746, 747, 748, 749, 750
  - picture is the 1920px thumbnail (see the decision on widths) (14): 727, 729, 730, 732, 736, 738, 739, 741, 742, 743, 744, 746, 748, 749
  - no locator (11): 727, 729, 730, 731, 733, 734, 738, 740, 745, 749, 750
  - no `places` id (17): 727, 729, 730, 731, 733, 734, 735, 736, 738, 739, 740, 741, 742, 743, 745, 749, 750
  - no Wikipedia link (7): 726, 727, 729, 734, 738, 745, 749
  - digit under 11 in prose (lead, unconfirmed) (10): 727, 733, 735, 736, 740, 741, 744, 745, 746, 747
  - no picture (I.none) (7): 733, 734, 735, 740, 745, 747, 750
  - picture is the 1280px thumbnail (see the decision on widths) (1): 728

### Batch 31 — `gr-751`–`gr-775` (Successor kingdoms)

- **`gr-752`** Partition of Babylon · d4
  - `N.number-word` number words from 11 up: thirty
- **`gr-753`** Perdiccas · d4
  - `D.not-in-prose` the date line's 355 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 355
- **`gr-754`** Antipater · d3
  - `D.not-in-prose` the date line's 400 is not in the background
  - `D.not-in-prose` the date line's 321 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 400, 321
- **`gr-757`** Calauria · d5
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-758`** Eumenes of Cardia · d4
  - `D.not-in-prose` the date line's 361 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 361
  - `N.number-word` number words from 11 up: fifty
- **`gr-759`** Triparadisus · d5
  - `D.order` "High chronology" comes after "Low chronology" but is earlier
- **`gr-760`** Cassander · d3
  - `D.not-in-prose` the date line's 355 is not in the background
  - `D.not-in-prose` the date line's 316 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 355, 316, 297
- **`gr-761`** Antigonus Monophthalmus · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 382
- **`gr-762`** Demetrius Poliorcetes · d4
  - `F.ns-year-not-pinned` years not in chronology-pins: 337, 283
- **`gr-766`** Ptolemy I Soter · d3
  - `D.not-in-prose` the date line's 369 is not in the background
  - `D.not-in-prose` the date line's 368 is not in the background
  - `D.not-in-prose` the date line's 321 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 369, 368, 321
- **`gr-767`** Ptolemaic Egypt · d3
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-768`** Seleucus I Nicator · d4
  - `D.not-in-prose` the date line's 358 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 358
- **`gr-769`** Seleucid Empire · d3
  - `S.unreferenced` source 7 is pointed at by no marker
  - `N.number-word` number words from 11 up: sixteen
- **`gr-771`** Lysimachus · d4
  - `D.not-in-prose` the date line's 360 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 360
- **`gr-774`** ruler cult · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-775`** basilissa · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (25): 751, 752, 753, 754, 755, 756, 757, 758, 759, 760, 761, 762, 763, 764, 765, 766, 767, 768, 769, 770, 771, 772, 773, 774, 775
  - picture is the 1920px thumbnail (see the decision on widths) (14): 752, 755, 756, 757, 762, 764, 766, 767, 768, 769, 770, 771, 774, 775
  - no locator (5): 751, 759, 773, 774, 775
  - no `places` id (8): 751, 759, 765, 768, 772, 773, 774, 775
  - no Wikipedia link (2): 773, 774
  - digit under 11 in prose (lead, unconfirmed) (4): 753, 756, 762, 772
  - no picture (I.none) (10): 751, 753, 754, 758, 759, 760, 761, 763, 765, 772
  - picture is the 1280px thumbnail (see the decision on widths) (1): 773

### Batch 32 — `gr-776`–`gr-800` (Successor kingdoms)

- **`gr-776`** Arsinoe II · d4
  - `D.not-in-prose` the date line's 316 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 316
- **`gr-777`** Berenice II · d4
  - `D.not-in-prose` the date line's 267 is not in the background
  - `D.not-in-prose` the date line's 266 is not in the background
  - `D.not-in-prose` the date line's 222 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 267, 266, 222
- **`gr-778`** dioiketes · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `N.number-word` number words from 11 up: forty
- **`gr-779`** Seleucid colonisation · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.locator-not-plain` kind practice with a locator that is not plain (`locator.plain: true` expected)
  - `N.number-word` number words from 11 up: sixteen
- **`gr-780`** Antioch · d2 *(d2, pending rework)*
  - `D.not-in-prose` the date line's 300 is not in the background
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-785`** Menander I · d3
  - `D.not-in-prose` the date line's 180 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 180
- **`gr-786`** Milindapanha · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-788`** Galatians · d3
  - `F.locator-not-plain` kind people with a locator that is not plain (`locator.plain: true` expected)
- **`gr-789`** Attalid dynasty · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-790`** Pergamon Altar · d3
  - `G.sense (systemic)` "German" → `Germany` in the background: a nationality adjective linked to the modern state (low priority)
  - `D.era (checker false positive)` "c. 36 × 34 m (118 × 112 ft)" has a year under 1000 with no era — a measurement or count, not a year; no card fix
- **`gr-792`** Antiochus III · d3
  - `D.not-in-prose` the date line's 241 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 241
- **`gr-793`** Syrian Wars · d3
  - `D.not-in-prose` the date line's 106 is not in the background
- **`gr-797`** Aratus of Sicyon · d3
  - `D.not-in-prose` the date line's 271 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 271
  - `N.number-word` number words from 11 up: twenty, sixteen, seventeen, forty
- **`gr-798`** Cleomenes III · d3
  - `D.not-in-prose` the date line's 265 is not in the background
  - `D.not-in-prose` the date line's 260 is not in the background
  - `D.not-in-prose` the date line's 219 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 265, 260, 219
  - `S.unreferenced` source 5 is pointed at by no marker
  - `Q.date (checker false positive)` phrasing 1 carries a date: "000" — a count in the question, not a year
- **`gr-799`** Agis IV · d4
  - `D.not-in-prose` the date line's 265 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 265
  - `N.number-word` number words from 11 up: twenty
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (25): 776, 777, 778, 779, 780, 781, 782, 783, 784, 785, 786, 787, 788, 789, 790, 791, 792, 793, 794, 795, 796, 797, 798, 799, 800
  - picture is the 1920px thumbnail (see the decision on widths) (17): 776, 777, 778, 779, 783, 784, 787, 788, 789, 790, 792, 795, 796, 797, 798, 799, 800
  - no chronology-pins row (has a data section) (1): 780
  - no locator (3): 778, 786, 800
  - no `places` id (5): 778, 781, 786, 794, 800
  - no Wikipedia link (2): 779, 787
  - digit under 11 in prose (lead, unconfirmed) (4): 782, 786, 794, 796
  - no picture (I.none) (4): 781, 786, 791, 793
  - picture is the 1280px thumbnail (see the decision on widths) (2): 780, 794

### Batch 33 — `gr-801`–`gr-825` (Alexandria and Hellenistic science)

- **`gr-801`** Alexandria · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 323, 30
- **`gr-803`** Mouseion · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-804`** Pharos of Alexandria · d2 *(d2, pending rework)*
  - `D.not-in-prose (checker false positive)` the date line's 103 is not in the background — the number is a measurement or count, not a year; no card fix
  - `D.not-in-prose (checker false positive)` the date line's 118 is not in the background — the number is a measurement or count, not a year; no card fix
  - `D.not-in-prose (checker false positive)` the date line's 338 is not in the background — the number is a measurement or count, not a year; no card fix
  - `D.not-in-prose (checker false positive)` the date line's 387 is not in the background — the number is a measurement or count, not a year; no card fix
- **`gr-805`** Demetrius of Phalerum · d3
  - `D.not-in-prose` the date line's 350 is not in the background
  - `D.not-in-prose` the date line's 280 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 350, 280
  - `F.picture-original` full-size original, not a thumbnail
- **`gr-806`** Zenodotus · d4
  - `D.not-in-prose` the date line's 280 is not in the background
- **`gr-807`** Callimachus · d2 *(d2, pending rework)*
  - `D.not-in-prose` the date line's 310 is not in the background
  - `D.not-in-prose` the date line's 240 is not in the background
  - `N.number-word` number words from 11 up: sixty
- **`gr-809`** Apollonius of Rhodes · d3
  - `G.sense` "Hymn" → `Hymn` in the background: a named poem linked to the generic word
- **`gr-811`** Theocritus · d3
  - `D.not-in-prose` the date line's 300 is not in the background
  - `D.not-in-prose` the date line's 260 is not in the background
- **`gr-813`** Hellenistic epigram · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.chip?` may be non-English with no chip: Ewen Bowie, “Athenaeus and Hellenistic Epigram,” in Φαιδιμος Εκτωρ: St
- **`gr-814`** Pinakes · d5
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-815`** Aristarchus of Samothrace · d4
  - `D.not-in-prose` the date line's 220 is not in the background
  - `D.not-in-prose` the date line's 143 is not in the background
- **`gr-816`** Septuagint · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "elders" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `N.number-word` number words from 11 up: seventy
- **`gr-817`** Euclid · d1
  - `S.chip?` may be non-English with no chip: Reviel Netz, “Deuteronomic Texts: Late Antiquity and the History of Ma
  - `S.chip?` may be non-English with no chip: Sonja Brentjes, “An Exciting New Arabic Version of Euclid’s Elements: 
- **`gr-818`** Euclid's Elements · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.chip?` may be non-English with no chip: Sonja Brentjes, “An Exciting New Arabic Version of Euclid’s Elements: 
  - `S.chip?` may be non-English with no chip: Reviel Netz, “Deuteronomic Texts: Late Antiquity and the History of Ma
- **`gr-819`** Archimedes · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 287
- **`gr-820`** Archimedes' principle · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-822`** Apollonius of Perga · d3
  - `D.not-in-prose` the date line's 240 is not in the background
  - `D.not-in-prose` the date line's 190 is not in the background
- **`gr-824`** Eratosthenes · d2 *(d2, pending rework)*
  - `D.not-in-prose` the date line's 195 is not in the background
- **`gr-825`** Earth's circumference · d2 *(d2, pending rework)*
  - `F.locator-not-plain` kind concept with a locator that is not plain (`locator.plain: true` expected)
  - `S.unreferenced` source 5 is pointed at by no marker
  - `N.number-word` number words from 11 up: fifty
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (21): 803, 804, 805, 806, 807, 808, 809, 810, 811, 812, 813, 814, 815, 816, 818, 820, 821, 822, 823, 824, 825
  - picture is the 1920px thumbnail (see the decision on widths) (1): 810
  - no chronology-pins row (has a data section) (8): 802, 806, 807, 811, 815, 817, 822, 824
  - no locator (9): 808, 810, 812, 813, 814, 816, 818, 820, 823
  - no `places` id (9): 808, 810, 812, 813, 814, 816, 818, 820, 823
  - no Wikipedia link (1): 813
  - digit under 11 in prose (lead, unconfirmed) (3): 808, 810, 818
  - no picture (I.none) (17): 803, 806, 807, 808, 809, 811, 812, 813, 814, 815, 816, 820, 821, 822, 823, 824, 825
  - picture is the 1280px thumbnail (see the decision on widths) (2): 804, 818

### Batch 34 — `gr-826`–`gr-850` (Alexandria and Hellenistic science / Greece under Rome)

- **`gr-826`** Aristarchus of Samos · d3
  - `D.not-in-prose` the date line's 310 is not in the background
  - `D.not-in-prose` the date line's 230 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 310, 230
- **`gr-827`** heliocentrism · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-828`** Hipparchus of Nicaea · d3
  - `D.not-in-prose` the date line's 190 is not in the background
  - `D.not-in-prose` the date line's 120 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 190, 120
- **`gr-830`** Ctesibius · d4
  - `D.not-in-prose` the date line's 300 is not in the background
  - `D.not-in-prose` the date line's 285 is not in the background
  - `D.not-in-prose` the date line's 222 is not in the background
- **`gr-831`** Philo of Byzantium · d4
  - `D.not-in-prose` the date line's 280 is not in the background
  - `D.not-in-prose` the date line's 220 is not in the background
- **`gr-832`** Herophilus · d4
  - `D.not-in-prose` the date line's 335 is not in the background
  - `D.not-in-prose` the date line's 280 is not in the background
- **`gr-833`** Erasistratus · d4
  - `D.not-in-prose` the date line's 304 is not in the background
  - `D.not-in-prose` the date line's 250 is not in the background
- **`gr-834`** human dissection · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.locator-not-plain` kind practice with a locator that is not plain (`locator.plain: true` expected)
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-836`** oikoumene · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-837`** Pytheas · d3
  - `D.not-in-prose` the date line's 350 is not in the background
  - `D.not-in-prose` the date line's 320 is not in the background
  - `D.not-in-prose` the date line's 306 is not in the background
- **`gr-838`** Stoicism · d1
  - `F.locator-not-plain` kind concept with a locator that is not plain (`locator.plain: true` expected)
- **`gr-839`** Zeno of Citium · d3
  - `D.not-in-prose` the date line's 334 is not in the background
  - `D.not-in-prose` the date line's 262 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 334, 262
  - `N.number-word` number words from 11 up: thirty
- **`gr-840`** Chrysippus · d4
  - `D.not-in-prose` the date line's 279 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 279
  - `Q.date (checker false positive)` phrasing 1 carries a date: "700" — a count in the question, not a year
- **`gr-841`** Epicureanism · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 06
  - `F.locator-not-plain` kind concept with a locator that is not plain (`locator.plain: true` expected)
- **`gr-842`** Epicurus · d1
  - `D.order` "Death" comes after "Back at Athens" but is earlier
  - `F.ns-year-not-pinned` years not in chronology-pins: 06
  - `N.number-word` number words from 11 up: eighteen
- **`gr-843`** Garden of Epicurus · d4
  - `D.order` "Founder died" comes after "Opened" but is earlier
  - `F.ns-year-not-pinned` years not in chronology-pins: 06
- **`gr-844`** Pyrrhonism · d3
  - `F.locator-not-plain` kind concept with a locator that is not plain (`locator.plain: true` expected)
- **`gr-846`** Pyrrhus of Epirus · d2 *(d2, pending rework)*
  - `D.not-in-prose` the date line's 319 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 319
- **`gr-848`** symploke · d5
  - `F.locator-not-plain` kind concept with a locator that is not plain (`locator.plain: true` expected)
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (22): 826, 827, 828, 829, 830, 831, 832, 833, 834, 835, 836, 837, 839, 840, 843, 844, 845, 846, 847, 848, 849, 850
  - picture is the 1920px thumbnail (see the decision on widths) (4): 835, 839, 840, 845
  - no chronology-pins row (has a data section) (5): 830, 831, 832, 833, 837
  - no locator (3): 827, 829, 836
  - no `places` id (4): 827, 829, 836, 849
  - no Wikipedia link (1): 848
  - digit under 11 in prose (lead, unconfirmed) (4): 837, 841, 842, 849
  - no picture (I.none) (17): 826, 827, 828, 829, 830, 831, 832, 833, 834, 836, 837, 843, 844, 847, 848, 849, 850
  - picture is the 1280px thumbnail (see the decision on widths) (1): 846

### Batch 35 — `gr-851`–`gr-875` (Greece under Rome)

- **`gr-851`** Philip V · d3
  - `D.not-in-prose` the date line's 238 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 238
- **`gr-853`** Battle of Cynoscephalae · d3
  - `G.sense` "Dogs" → `Dog` in the background: Cynoscephalae ("Dogs' Heads") linked to the animal
- **`gr-854`** Titus Quinctius Flamininus · d3
  - `G.sense (systemic)` "liberator" → `The_Liberator_(newspaper)` in the background: "liberator" linked to the abolitionist newspaper
  - `D.not-in-prose` the date line's 229 is not in the background
  - `D.not-in-prose` the date line's 196 is not in the background
  - `D.not-in-prose` the date line's 174 is not in the background
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Dylan Bloy, review of Titus Quinctius Flamininus: Untersuchungen zur r
  - `N.number-word` number words from 11 up: thirty
- **`gr-858`** Treaty of Apamea · d4
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-860`** Perseus · d4
  - `D.not-in-prose` the date line's 212 is not in the background
  - `D.not-in-prose` the date line's 166 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 212, 166
- **`gr-865`** Polybius · d3
  - `D.not-in-prose` the date line's 200 is not in the background
  - `D.not-in-prose` the date line's 118 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 200, 118
  - `N.number-word` number words from 11 up: forty, thirty, forty
- **`gr-869`** Mithridatic Wars · d3
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-874`** Battle of Actium · d1
  - `S.dead-link` source 5: unavailable (451) — https://erep.lit.auth.gr/wp-content/uploads/2024/11/2024-The-Literary-Testimonia-Zachos-ed.-The-Victory-Monument-of-Augustus-at-Nicopolis.pdf
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (24): 851, 852, 853, 854, 855, 856, 857, 858, 859, 860, 861, 862, 863, 864, 865, 866, 867, 868, 869, 870, 871, 872, 873, 875
  - picture is the 1920px thumbnail (see the decision on widths) (9): 851, 854, 860, 861, 864, 867, 870, 871, 875
  - no locator (5): 854, 855, 856, 859, 866
  - no `places` id (7): 854, 855, 859, 861, 866, 869, 872
  - no Wikipedia link (3): 855, 864, 868
  - digit under 11 in prose (lead, unconfirmed) (7): 853, 866, 868, 870, 872, 873, 874
  - no picture (I.none) (14): 852, 853, 855, 856, 857, 858, 859, 862, 863, 866, 868, 869, 872, 873
  - picture is the 1280px thumbnail (see the decision on widths) (1): 865

### Batch 36 — `gr-876`–`gr-900` (Greece under Rome / Olympians and cosmogony)

- **`gr-876`** Cleopatra VII · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 70, 69
- **`gr-877`** province of Achaea · d3
  - `D.order` "Corinth colony" comes after "Created" but is earlier
- **`gr-878`** Carneades · d4
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `D.not-in-prose` the date line's 214 is not in the background
  - `D.not-in-prose` the date line's 213 is not in the background
  - `D.not-in-prose` the date line's 128 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 214, 213, 128
- **`gr-879`** Second Sophistic · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-880`** Manuel Chrysoloras · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `D.not-in-prose` the date line's 1350 is not in the background
  - `F.ns-year-not-pinned` years not in chronology-pins: 1350
- **`gr-882`** cosmogony · d3
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
- **`gr-883`** Chaos · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
- **`gr-884`** Gaia · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
- **`gr-885`** Uranus · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
- **`gr-886`** Titans · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
  - `N.number-word` number words from 11 up: twelve, thirteen, twelve, twelve
- **`gr-887`** Cronus · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
- **`gr-888`** Titanomachy · d3
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
  - `N.number-word` number words from 11 up: fifty, nineteen
- **`gr-889`** Rhea · d3
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
- **`gr-894`** Hestia · d2 *(d2, pending rework)*
  - `D.pin` the chronology pins "700" and the date line does not carry it
- **`gr-896`** Athena · d1
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `D.pin` the chronology pins "566" and the date line does not carry it
- **`gr-897`** Apollo · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 700, 675, 431
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (13): 877, 878, 879, 880, 882, 883, 884, 885, 886, 887, 888, 889, 894
  - picture is the 1920px thumbnail (see the decision on widths) (5): 877, 884, 888, 889, 894
  - no locator (9): 879, 881, 882, 883, 885, 886, 887, 888, 894
  - no `places` id (10): 879, 881, 882, 883, 885, 886, 887, 888, 894, 895
  - no Wikipedia link (1): 877
  - digit under 11 in prose (lead, unconfirmed) (2): 888, 893
  - no picture (I.none) (5): 879, 880, 882, 883, 886
  - picture is the 1280px thumbnail (see the decision on widths) (2): 878, 887

### Batch 37 — `gr-901`–`gr-925` (Olympians and cosmogony / Heroes and the epic cycle)

- **`gr-904`** Twelve Olympians · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `D.pin` the chronology pins "700" and the date line does not carry it
  - `F.no-ns-unmarked` no data section and not marked `undatable`
  - `N.number-word` number words from 11 up: thirteen, twelve, twelve, twelve, twelve, twelve, twelve
- **`gr-905`** Mount Olympus · d1
  - `G.sense (systemic)` "Greek" → `Greece` in the table: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-907`** Homeric Hymn to Demeter · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 4 is pointed at by no marker
- **`gr-909`** narthex · d4
  - `G.sense (systemic)` "elder" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
- **`gr-910`** Pandora · d1
  - `S.chip?` may be non-English with no chip: E. F. Beall, review of Der Pandoramythos bei Hesiod und seine Rezeptio
- **`gr-911`** Ages of Man · d3
  - `S.unreferenced` source 4 is pointed at by no marker
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-912`** Deucalion · d2 *(d2, pending rework)*
  - `S.unreferenced` source 5 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-913`** Gigantomachy · d3
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
- **`gr-914`** Typhon · d3
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
  - `D.pin` the chronology pins "700" and the date line does not carry it
  - `Q.date (checker false positive)` phrasing 1 carries a date: "100" — a count in the question, not a year
- **`gr-916`** Moirai · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "French" → `France` in the background: a nationality adjective linked to the modern state (low priority)
  - `D.pin` the chronology pins "700" and the date line does not carry it
  - `F.no-ns-unmarked` no data section and not marked `undatable`
- **`gr-917`** Erinyes · d3
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
  - `D.pin` the chronology pins "700" and the date line does not carry it
  - `S.chip?` may be non-English with no chip: Z. Ambrose, review of Die “Eumeniden” des Aischylos und der Areopag , 
- **`gr-918`** nymph · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
  - `S.unreferenced` source 8 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Jorrit Kelder, review of Ithake: Die Polis-Höhle, Odysseus und die Nym
- **`gr-920`** Greek underworld · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "French" → `France` in the background: a nationality adjective linked to the modern state (low priority)
  - `L.missing` a place card with no locator
- **`gr-921`** hero · d1
  - `F.locator-not-plain` kind concept with a locator that is not plain (`locator.plain: true` expected)
- **`gr-923`** Labours of Heracles · d2 *(d2, pending rework)*
  - `N.number-word` number words from 11 up: twelve, twelve, eleven
- **`gr-924`** Nemean lion · d2 *(d2, pending rework)*
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-925`** Lernaean Hydra · d2 *(d2, pending rework)*
  - `S.unreferenced` source 6 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (14): 904, 907, 909, 911, 912, 913, 914, 916, 917, 918, 920, 923, 924, 925
  - picture is the 1920px thumbnail (see the decision on widths) (6): 912, 914, 916, 920, 923, 925
  - no locator (8): 904, 907, 909, 911, 916, 917, 920, 923
  - no `places` id (10): 902, 904, 907, 909, 911, 916, 917, 919, 920, 923
  - no Wikipedia link (1): 913
  - digit under 11 in prose (lead, unconfirmed) (3): 912, 920, 923
  - no picture (I.none) (2): 911, 913
  - picture is the 1280px thumbnail (see the decision on widths) (6): 904, 907, 909, 917, 918, 924

### Batch 38 — `gr-926`–`gr-950` (Heroes and the epic cycle)

- **`gr-926`** Perseus · d2 *(d2, pending rework)*
  - `S.unreferenced` source 3 is pointed at by no marker
- **`gr-928`** Theseus · d1
  - `F.ns-year-not-pinned` years not in chronology-pins: 700
- **`gr-931`** Daedalus · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-932`** Jason · d1
  - `G.sense` "Medea" → `Medea_(play)` in the background: the mythical Medea linked to Euripides' play
- **`gr-933`** Argonauts · d2 *(d2, pending rework)*
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-935`** Medea · d1
  - `G.sense` "Medea" → `Medea_(play)` in the background: the mythical Medea linked to Euripides' play
- **`gr-936`** Bellerophon · d2 *(d2, pending rework)*
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.chip?` may be non-English with no chip: Michael Clarke, review of Poétique des mythes dans la Grèce antique , 
- **`gr-940`** Amphiaraus · d3
  - `G.sense` "Pilgrims" → `Pilgrims_(Plymouth_Colony)` in the background: pilgrims at a Greek shrine linked to the Plymouth colonists
- **`gr-941`** Epigoni · d3
  - `F.locator-not-plain` kind people with a locator that is not plain (`locator.plain: true` expected)
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 7 is pointed at by no marker
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (14): 926, 930, 931, 933, 934, 936, 937, 939, 940, 941, 942, 947, 948, 950
  - picture is the 1920px thumbnail (see the decision on widths) (12): 926, 930, 931, 933, 934, 936, 937, 939, 940, 942, 947, 950
  - no locator (5): 933, 937, 939, 947, 948
  - no `places` id (6): 927, 933, 937, 939, 947, 948
  - digit under 11 in prose (lead, unconfirmed) (10): 929, 932, 935, 936, 941, 944, 946, 947, 949, 950
  - no picture (I.none) (1): 941
  - picture is the 1280px thumbnail (see the decision on widths) (1): 948

### Batch 39 — `gr-951`–`gr-975` (Heroes and the epic cycle / Cult, oracles and festivals)

- **`gr-953`** Epic Cycle · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-954`** Nostoi · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-961`** Scylla · d2 *(d2, pending rework)*
  - `S.unreferenced` source 6 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-962`** Calypso · d2 *(d2, pending rework)*
  - `S.unreferenced` source 7 is pointed at by no marker
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-964`** Telemachus · d2 *(d2, pending rework)*
  - `S.unreferenced` source 5 is pointed at by no marker
- **`gr-966`** Greek religion · d1
  - `F.locator-not-plain` kind concept with a locator that is not plain (`locator.plain: true` expected)
- **`gr-967`** polis religion · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `F.locator-not-plain` kind concept with a locator that is not plain (`locator.plain: true` expected)
- **`gr-969`** cult image · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-970`** Greek altar · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-971`** animal sacrifice · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-972`** hecatomb · d3
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.locator-not-plain` kind practice with a locator that is not plain (`locator.plain: true` expected)
  - `S.unreferenced` source 6 is pointed at by no marker
  - `N.number-word` number words from 11 up: twelve, fifty
- **`gr-973`** libation · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "elder" → `Starets` in the background: "elder(s)" linked to Starets, an Orthodox monk
  - `S.unreferenced` source 8 is pointed at by no marker
- **`gr-974`** Greek priesthood · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-975`** temenos · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (19): 953, 954, 955, 956, 957, 958, 959, 960, 961, 962, 964, 967, 969, 970, 971, 972, 973, 974, 975
  - picture is the 1920px thumbnail (see the decision on widths) (11): 953, 955, 956, 957, 960, 962, 964, 967, 970, 971, 973
  - no locator (11): 953, 954, 957, 958, 959, 960, 961, 962, 971, 973, 975
  - no `places` id (11): 953, 954, 957, 958, 959, 960, 961, 962, 971, 973, 975
  - no Wikipedia link (5): 957, 962, 967, 970, 974
  - digit under 11 in prose (lead, unconfirmed) (9): 953, 956, 957, 958, 961, 962, 963, 967, 969
  - no picture (I.none) (1): 954
  - picture is the 1280px thumbnail (see the decision on widths) (6): 958, 959, 961, 972, 974, 975

### Batch 40 — `gr-976`–`gr-1000` (Cult, oracles and festivals)

- **`gr-976`** votive offering · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-977`** oracle · d1
  - `F.locator-not-plain` kind practice with a locator that is not plain (`locator.plain: true` expected)
- **`gr-979`** Pythia · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "Earth" → `Earth` in the background: the goddess Earth (Gaia) linked to the planet
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `G.sense (systemic)` "French" → `France` in the background: a nationality adjective linked to the modern state (low priority)
- **`gr-980`** Delphic maxims · d3
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.locator-not-plain` kind concept with a locator that is not plain (`locator.plain: true` expected)
- **`gr-981`** omphalos · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "French" → `France` in the background: a nationality adjective linked to the modern state (low priority)
- **`gr-982`** Dodona · d3
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
- **`gr-983`** Delphic amphictyony · d4
  - `S.chip?` may be non-English with no chip: Christopher J. Joyce, review of La cité des Delphiens: une communauté 
  - `N.number-word` number words from 11 up: twelve
- **`gr-984`** divination · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greeks" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-986`** Panathenaia · d3
  - `S.unreferenced` source 7 is pointed at by no marker
- **`gr-987`** Greek festival calendar · d4
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `G.sense (systemic)` "French" → `France` in the background: a nationality adjective linked to the modern state (low priority)
- **`gr-988`** Thesmophoria · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `S.unreferenced` source 6 is pointed at by no marker
- **`gr-990`** Eleusinian Mysteries · d2 *(d2, pending rework)*
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
- **`gr-992`** mystery cult · d3
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.locator-not-plain` kind practice with a locator that is not plain (`locator.plain: true` expected)
- **`gr-993`** Orphism · d4
  - `G.sense` "Republic" → `Republic` in the background: Plato's Republic linked to the form of government
  - `G.sense (systemic)` "Greek" → `Greece` in the background: "Greek(s)" linked to the modern state Greece, not Ancient_Greece
  - `F.locator-not-plain` kind concept with a locator that is not plain (`locator.plain: true` expected)
- **`gr-994`** Dionysiac mysteries · d4
  - `F.locator-not-plain` kind practice with a locator that is not plain (`locator.plain: true` expected)
- **`gr-997`** incubation · d4
  - `F.locator-not-plain` kind practice with a locator that is not plain (`locator.plain: true` expected)
- **`gr-998`** hero cult · d3
  - `F.locator-not-plain` kind practice with a locator that is not plain (`locator.plain: true` expected)
- **`gr-999`** Greek funerary practice · d3
  - `G.sense (systemic)` "spoke" → `Spoke` in the background: the verb "spoke" linked to a wheel spoke
  - `F.locator-not-plain` kind practice with a locator that is not plain (`locator.plain: true` expected)
- **`gr-1000`** curse tablet · d3
  - `G.sense` "Republic" → `Republic` in the background: Plato's Republic linked to the form of government
- *Coverage gaps in this batch (ids without the `gr-` prefix):*
  - no example table (23): 1000, 976, 979, 980, 981, 982, 983, 984, 985, 986, 987, 988, 989, 990, 991, 992, 993, 994, 995, 996, 997, 998, 999
  - picture is the 1920px thumbnail (see the decision on widths) (19): 1000, 979, 981, 982, 983, 984, 985, 986, 989, 990, 991, 992, 993, 994, 995, 996, 997, 998, 999
  - no locator (4): 984, 985, 987, 988
  - no `places` id (4): 984, 985, 987, 988
  - no Wikipedia link (4): 985, 987, 994, 999
  - digit under 11 in prose (lead, unconfirmed) (2): 976, 999
  - picture is the 1280px thumbnail (see the decision on widths) (3): 976, 987, 988

## 3. Glossary auto-links in the wrong sense

One Playwright page at 900 px opened every gr card in turn (the hash changed, the old card's nodes were marked and the dump waited for the
new ones) and recorded each `.ttip[data-k]` inside the card: 17,768 links. Pairs were then sorted into likely-wrong senses by surface and
context. Every hit below is listed under its card in §2 (`G.sense`). **The systemic ones are better fixed once — an alias, a key's match
rule or a sense rule in the linker — than by 200 rows of `GLOSS_OFF_CARD`; that choice is in §6.**

| surface → key | cards | why it is wrong |
|---|--:|---|
| "Greek", "Greeks" → `Greece` | 110 | `Greece` is the modern state (its text opens "a country of 131,957 km²"); the same word goes to `Ancient_Greece` on 460-odd other cards, so the choice depends on the sentence. `GLOSS_OFF_CARD` already turns it off on 24 gr cards one by one. |
| "spoke", "spoken" → `Spoke` | 29 | the verb linked to a wheel spoke |
| "elder", "elders" → `Starets` | 20 | Sparta's council of elders, a chorus of elders, an elder brother, linked to an Orthodox monk |
| "Earth" → `Earth` | 17 | the goddess (Gaia, mother of the Titans, first at Delphi) linked to the planet; `gr-043`'s "on Earth" is right and excluded |
| "liberator(s)", "Liberator" → `The_Liberator_(newspaper)` | 6 | tyrants posing as liberators, Zeus the Liberator, Lysander "liberator of Hellas", linked to Garrison's abolitionist paper |
| "Artaphernes" → `Artaphernes_(nephew_of_Darius_I)` | 6 | where the text means the ELDER Artaphernes, Darius' brother and satrap at Sardis (`gr-392`–`395`, `400`, `454`); `gr-401`, `gr-403` (Datis and Artaphernes, 490) are right |
| "Birds" → `Bird` | 3 | Aristophanes' play (`gr-319`, `gr-484`, `gr-614`); `gr-720`'s real birds are right |
| "Republic" → `Republic` | 3 | Plato's *Republic* (`gr-487`, `gr-993`, `gr-1000`) |
| "Medea" → `Medea_(play)` | 2 | the mythical Medea (`gr-932`, `gr-935`); `gr-600`'s production row is right |
| "Truth" → `Truth` | 2 | Protagoras' and Antiphon's book titles (`gr-623`, `gr-626`) |
| "Aeolic" → `Aeolians`, "Ionian" (the dialect) → `Ionians` | 2 + 2 | a dialect or a group of poets linked to the people (`gr-156`, `gr-350`; `gr-217`, `gr-617`) — the "Aeolic" → Aeolians kind |
| one-offs | 1 each | "Wooden Horse" → `Horse` (`gr-127`); "Lady of Horses" → `Horse` and "Lady of Asia" → `Asia`, Linear B titles (`gr-086`); "Bronze House" → `Bronze`, Athena Chalkioikos (`gr-436`); "Dogs' Heads" → `Dog`, Cynoscephalae (`gr-853`); "Sanctuary of the Horns" → `Sanctuary` (`gr-030`); "Council of the Areopagus" → `Council` (`gr-279`); "Hymn to Apollo" → `Hymn` (`gr-809`); a Persian vizier → `Vizier_(Ancient_Egypt)` (`gr-746`); pilgrims at Oropos → `Pilgrims_(Plymouth_Colony)` (`gr-940`); Penthilus' son Archelaus → Mithridates' general `Archelaus_(general)` (`gr-153`); surnames "Wolf-Dietrich Niemeier", "Friedrich August Wolf" → `Wolf` (`gr-098`, `gr-129`) |
| "French", "German", "British" → the modern state | 26 | a modern nationality (an excavator, a firm) linked to the country — low priority, listed for a decision rather than as a fault |

**Not flagged, but worth a decision:** the materials and animals are linked very often — "bronze" (126 cards), "gold" (113), "silver"
(96), "pottery" (92), "clay" (78), "water" (72), "horse" (65) — in their right sense. Whether a common noun deserves a link on every card is
a style choice (§6), not a fault. "Asia" (about 60 cards) means the Persian king's Asia or Asia Minor and is linked to the continent; it is
defensible and not flagged per card.

## 4. Source links: every distinct URL curled once

The gr cards cite **4349 distinct URLs** in 7420 citations (every source carries one). Each was fetched once with `curl -sL` and the agent "FolioBot/1.0 (study site)", Perseus with a cookie jar and, after "Perseus is busy" (503), again later at two requests at a time; the URLs that failed for another reason were tried a second time. A bot wall (403) or a busy server is **not** a dead link.

| outcome | URLs | what it means |
|---|--:|---|
| ok | 4109 | answered 200 with content |
| blocked to bots (403) | 145 | refused a script (Cloudflare and similar: worldhistory.org 46, iranicaonline.org 28, the Acropolis Museum 17, some DOIs) — open in a browser; not dead |
| server error (503) | 59 | nearly all odysseus.culture.gr (56), down for the whole run — unconfirmed |
| no answer | 15 | no answer on two tries (bsa.ac.uk, griffinwarrior.org, Europe PMC REST calls…) — may be this network; unconfirmed |
| server error (502) | 13 | cts.perseids.org and fgh.perseids.org proxy errors on both tries — unconfirmed |
| server error (500) | 4 | Perseus errors on valid references, and one Utrecht repository PDF — unconfirmed |
| perseus busy | 1 | Perseus answered "busy" on every try — not dead |
| status 202 | 1 | Semantic Scholar PDF queued — unconfirmed |
| dead | 1 | 404: gone |
| unavailable (451) | 1 | 451: withdrawn for legal reasons |

**Dead or withdrawn (listed under their cards in §2):**

- https://pureportal.spbu.ru/files/115151896/Pechatnova._King_Agesilaus_and_the_Trial_of_Phoebidas._SAA_29_1._2023.pdf — dead; cited by `gr-663 source 5`, `gr-665 source 3`
- https://erep.lit.auth.gr/wp-content/uploads/2024/11/2024-The-Literary-Testimonia-Zachos-ed.-The-Victory-Monument-of-Augustus-at-Nicopolis.pdf — unavailable (451); cited by `gr-874 source 5`

**Unconfirmed — re-try before acting** (server errors and no answer; not added to §2):

- https://fgh.perseids.org/read/pdlrefwk/viaf88890045/003/perseus-eng1/A.aristophanes_1 (server error (502)) — `gr-607 source 4`
- https://cts.perseids.org/read/pdlrefwk/viaf88890045/003/perseus-eng1/G.gorgias_2 (server error (502)) — `gr-624 source 6`
- https://cts.perseids.org/read/pdlrefwk/viaf88890045/003/perseus-eng1/P.prodicus_1 (server error (502)) — `gr-625 source 5`
- https://cts.perseids.org/read/pdlrefwk/viaf88890045/003/perseus-eng1/D.dareius_4 (server error (502)) — `gr-716 source 6`
- https://cts.perseids.org/read/pdlrefwk/viaf88890045/003/perseus-eng1/D.deinocrates_3 (server error (502)) — `gr-720 source 9`
- https://cts.perseids.org/read/pdlrefwk/viaf88890045/003/perseus-eng1/P.philotas_3 (server error (502)) — `gr-731 source 7`
- https://cts.perseids.org/read/pdlrefwk/viaf88890045/003/perseus-eng1/P.parmenion_1 (server error (502)) — `gr-732 source 7`
- https://cts.perseids.org/read/pdlrefwk/viaf88890045/003/perseus-eng1/C.callisthenes_1 (server error (502)) — `gr-735 source 7`
- https://cts.perseids.org/read/pdlrefwk/viaf88890045/003/perseus-eng1/R.oxana_1 (server error (502)) — `gr-737 source 4`
- https://cts.perseids.org/read/pdlrefwk/viaf88890045/003/perseus-eng1/C.callicrates_4 (server error (502)) — `gr-859 source 5`
- https://cts.perseids.org/read/pdlrefwk/viaf88890045/003/perseus-eng1/P.perseus_4 (server error (502)) — `gr-860 source 5`
- https://cts.perseids.org/read/greekLit/tlg0548/tlg001/perseus-eng2/1.7.1-1.7.3 (server error (502)) — `gr-909 source 6`
- https://cts.perseids.org/read/pdlrefwk/viaf88890045/003/perseus-eng1/P.pegasus_2 (server error (502)) — `gr-937 source 5`
- https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0160%3Abook%3D2%3Achapter%3D25 (server error (500)) — `gr-066 source 6`, `gr-067 source 2`, `gr-070 source 3`
- https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0136%3Abook%3D6%3Acard%3D303 (server error (500)) — `gr-072 source 3`
- https://dspace.library.uu.nl/bitstream/handle/1874/22154/app.pdf (server error (500)) — `gr-729 source 4`
- https://www.perseus.tufts.edu/hopper/text?doc=Hes.%20Th.%20820 (server error (500)) — `gr-914 source 1`
- https://www.bsa.ac.uk/2019/05/06/evidence-for-advanced-architectural-planning-at-the-early-prehistoric-site-of-dhaskalio-in-the-aegean/ (no answer) — `gr-004 source 3`
- https://www.bsa.ac.uk/wp-content/uploads/2023/05/Legacy-and-Donation-Case-Studies.pdf (no answer) — `gr-007 source 5`
- http://www.decf-cnr.org/images/archivio/lettera-i/Idaean_Cave.pdf (no answer) — `gr-055 source 1`
- https://griffinwarrior.org/griffin-warrior-tomb/ (no answer) — `gr-068 source 7`, `gr-089 source 6`
- https://publikationen.uni-tuebingen.de/xmlui/bitstream/handle/10900/73558/StTrMonograph5_Rose.pdf (no answer) — `gr-104 source 4`, `gr-106 source 3`
- https://www.bsa.ac.uk/2019/01/24/lefkandi-textile-on-display-in-the-national-archaeological-museum/ (no answer) — `gr-117 source 2`
- https://museoarcheologicoreggiocalabria.cultura.gov.it/bronzi-di-riace/ (no answer) — `gr-646 source 1`
- https://iris.unimo.it/retrieve/e31e124b-6dce-987f-e053-3705fe0a095a/2016_atene_riace_S2780-Jones%20et%20al.pdf (no answer) — `gr-646 source 3`
- https://numismatics.org/bigr/id/bigr.menander_i.23.1 (no answer) — `gr-784 source 7`, `gr-785 source 7`
- https://doi.org/10.37493/2409-1030.2025.2.1 (no answer) — `gr-794 source 5`
- https://archive.nyu.edu/bitstream/2451/28263/2/D172-Alexandria%20Library%20of%20Dreams.pdf (no answer) — `gr-802 source 5`, `gr-803 source 3`, `gr-805 source 7`
- https://revistas.unisinos.br/index.php/filosofia/article/view/5334 (no answer) — `gr-838 source 9`
- https://www.ebi.ac.uk/europepmc/webservices/rest/PMC5237553/fullTextXML (no answer) — `gr-905 source 1`
- https://www.ebi.ac.uk/europepmc/webservices/rest/PMC10294803/fullTextXML (no answer) — `gr-905 source 3`
- https://www.ebi.ac.uk/europepmc/webservices/rest/PMC7909545/fullTextXML (no answer) — `gr-905 source 4`
- https://pdfs.semanticscholar.org/95b0/f13e7e899d3f0f7e644f8ed19ab97cb525ff.pdf (status 202) — `gr-252 source 7`, `gr-799 source 4`
- odysseus.culture.gr and others answering 503 (59 URLs) — cited by 62 cards; re-try another day.

**Redirects:** the 200s that changed domain were read; all are DOI → publisher, a handle → its repository, or a site moving its own files. None lands on an unrelated page or a home page in place of the article. Only a few land on a site's home page because the citation itself is to the home page (`gournia.org`, `lefkandi.classics.ox.ac.uk`).

## 5. The source sample: 30 cards, every table row and data-section row

**The draw.** Six cards per difficulty, from a linear congruential generator seeded with **`20261219`** (`s = (s × 1103515245 + 12345) mod
2³¹`, pools sorted by id): d1 `gr-130` `gr-450` `gr-838` `gr-902` `gr-908` `gr-922` · d2 `gr-057` `gr-121` `gr-494` `gr-670` `gr-955`
`gr-958` · d3 `gr-334` `gr-417` `gr-427` `gr-590` `gr-593` `gr-721` · d4 `gr-309` `gr-445` `gr-551` `gr-569` `gr-644` `gr-967` · d5
`gr-079` `gr-143` `gr-244` `gr-523` `gr-566` `gr-618`.

**The method.** Each card was rendered and every row's markers read from the page (the data section's markers are derived at render time
by `dateLineCites`). For each row, the URLs of the sources its markers point at were fetched; the row's figures and proper names were looked
for in their text (PDFs through `pdftotext`), and every row whose tokens were not all found was read by hand against the source.
117 rows on 27 cards (`gr-523`, `gr-618`, `gr-967` are undatable and have no table).

**The result. No row was found contradicted by its source.** 73 rows had every figure and name in a cited source's text; others were
confirmed by reading (`gr-121` "about 1,660 g" against the source's 1,662 g; `gr-590` the Suda's 536–532 against the Suda's note
"536/5–533/2"; `gr-593` "440 – 430" in the BMCR review; `gr-908` "Philocles" spelt Philokles; `gr-922` the late-7th-century deification
in BMCR 2012.09.52). 11 rows retell a book of the *Iliad* (`gr-130`) or a passage of the *Homeric Hymn to Hermes* (`gr-902`) and match the
poem, but their URL opens only Book 1 line 1 or line 1 of the hymn. The rest could not be confirmed, for these reasons:

| card | row | why it could not be confirmed |
|---|---|---|
| `gr-057` *(d2, pending rework)* | Birth, 6 January 1822, Neubukow; 1869 citizenship, "claimed … California in 1850"; 1890 death at Naples, 26 December; 1870 Hisarlik "in April" (the sources name Hisarlik and Calvert, not the month) | cited to a GRBS landing page (abstract only), a BMCR review that does not give them, and an archive.org catalogue page — **unconfirmed** |
| `gr-494` | Parthenon built 447 – 432 BCE; Propylaea built 437 – 432 BCE | Plutarch gives no years; the BMCR review does not state them; the Acropolis Museum and YSMA pages refuse curl (Cloudflare) — **unconfirmed** |
| `gr-593` | Dated 460 – 450 BCE | the two GRBS articles cited are landing pages with no text — **unconfirmed** |
| `gr-644` | Height 1.22 m; torso found 1865 – 1866; head found 1888; made after 480 BCE | the Acropolis Museum page refuses curl — **unconfirmed** |
| `gr-445` | Begun 493/492 BCE; pulled down 404 BCE; **Length c. 11 km carries no marker at all** | Thucydides (no BCE years) and an archive.org catalogue page of Frazer's commentary — **unconfirmed**; the uncited row is a fault |
| `gr-334` | Early example c. 560 BCE | Perseus artifact page busy on every try — **unconfirmed** |
| `gr-922` | Herodotus 2.44 summary | Perseus busy on every try; the summary matches the passage as known — **unconfirmed by fetch** |
| `gr-670`, `gr-417`, `gr-427`, `gr-309`, `gr-566`, `gr-569`, `gr-143` | a BCE year (375, 371, 483, 480, 508/507, 411, 411 – 410, c. 700) | the row's markers point only at an ancient author (Plutarch, Herodotus, Thucydides, Hesiod) or a catalogue page; an ancient text cannot state a BCE year, so the year rests on no cited modern source |

**What the sample says about the whole collection (not measured card by card):**
- **Landing pages cited as if they were the text.** 82 distinct GRBS `article/view/<n>` URLs (118 citations) open an abstract page with
  "[site under construction]" and a PDF link; 112 archive.org `details/` URLs with no `/page/` (382 citations) open a catalogue record; 23
  OAPEN/DOAB records (150 citations) likewise. A reader (or a checker) cannot find the claim behind them. Pointing each at the PDF or the
  page would make them checkable.
- **Whole-work links for a cited passage.** 13 Perseus URLs (15 citations) end `card=1` — the first lines of a work — while the card cites a
  later book.
- **A data-section year cited only to an ancient author.** Because `dateLineCites` takes the markers of the background sentence that holds
  the year, a sentence citing only Herodotus gives its BCE year no modern source. A fix adds a modern source's marker to that sentence.
- **Two uncited rows** in the sample (`gr-445` Length; `gr-057`'s place sub-rows). An uncited data-section row is not measured by any tool.

## 6. Needs a human decision

### Wikipedia links (`.claude/wiki-links.json`; none edited)

Every gr entry's title was compared with its answer; the 141 whose title differs (spelling variants aside) were read. Most are honest
redirects (Aegean Bronze Age → Aegean civilization, tholos tomb → Beehive tomb). Nothing as far off as `gr-321`'s old Archaic period of North
America remains. These look wrong or too broad:

| card | answer | linked article | the doubt |
|---|---|---|---|
| `gr-935` | Medea (the mythical figure, heroes deck) | Medea (play) | the same link as `gr-601`, Euripides' play — the figure has her own article (Medea) — **likely wrong** |
| `gr-148` | Pithekoussai | Ischia | the island today, not the Greek settlement — too broad |
| `gr-115` | depopulation (after the palaces fell) | Population decline | a modern demography article |
| `gr-389` | Persian army | Military history of Iran | far broader than the Achaemenid army |
| `gr-120` | iron metallurgy | Ferrous metallurgy | a modern metallurgy article |
| `gr-834` | human dissection (Herophilus, Erasistratus) | Dissection | generic |
| `gr-843` | Garden of Epicurus | Epicurus | the man, not the school — a redirect |
| `gr-907` | Homeric Hymn to Demeter | Homeric Hymns | whether the hymn has its own article — **unconfirmed** (Wikipedia not fetched) |
| `gr-483` | Athenian tribute lists | Members of the Delian League | plausible (the list), but not the inscriptions |
| `gr-978` | Delphic oracle | Pythia | the priestess, not the oracle — acceptable redirect |

**246 cards have no link** (§1 `F.no-wiki`). Most answers are descriptive phrases with no article ("Spartan austerity", "naval bill") — an
answer, not a fault. But 29 are marked `disambiguation` and a few dozen `none` where an article very probably exists; all **unconfirmed**
(Wikipedia was not fetched): `gr-369` Anaximenes, `gr-283` Draco, `gr-207` Battus, `gr-208` Syracuse, `gr-213` Croton, `gr-214` Taras,
`gr-390` Immortals, `gr-418` Hellenic League, `gr-425` Thespians, `gr-476` Battle of Tanagra, `gr-548` Battle of Mantinea, `gr-556` siege of
Syracuse, `gr-565` Pharnabazus, `gr-962` Calypso, `gr-272` Battle of the Champions, `gr-147` Nestor's Cup, `gr-352` iambus, `gr-224`
coinage, `gr-081` damos, `gr-162` ethnos, `gr-172` chora, `gr-204` apoikia, `gr-270` Socles; and among the `none`: `gr-417` invasion of 480,
`gr-738` Indian campaign, `gr-787` Gallic invasion of Greece, `gr-864` sack of Corinth, `gr-877` province of Achaea, `gr-913` Gigantomachy,
`gr-994` Dionysiac mysteries, `gr-324` black-figure technique, `gr-330` red-figure technique, `gr-336` Anavysos Kouros, `gr-342` Heraion of
Olympia, `gr-343` Temple of Artemis at Corfu, `gr-202` Artemision at Ephesus, `gr-405` Callimachus of Aphidnae, `gr-484` Coinage Decree,
`gr-517` Thucydides son of Melesias, `gr-024` Snake Goddess figurines, `gr-033` Ayia Triada sarcophagus. The resolver's
`docs/wikipedia-links-audit.md` lists the same entries; a thread there decides each.

### Dates

- **`D.pin` — the pins and the data section disagree (9 cards).** `gr-445` pins 87 and 86 (Sulla's siege) that the four-row line does not
  carry; `gr-504` pins 2000 and 2010 (the modern rebuilding); `gr-645` pins 474 inside its 478 – 470 range; `gr-894`, `gr-904`, `gr-914`,
  `gr-916`, `gr-917` pin c. 700 (the *Theogony*) and `gr-896` pins 566 (the Panathenaia) on cards whose line dates something else or nothing.
  Each wants a ruling: change the pin, or the line (≤ 4 rows).
- **`D.order` — "Also dated" rows (about half of the 21).** The 2026-12-19 rule runs dated rows in order, but the chronology's convention puts
  a disputed date as `Dated` / `Also dated` in that order. Where the alternative is earlier the two rules collide (`gr-015`, `gr-061`,
  `gr-395`, `gr-400`, `gr-462`, `gr-480`, `gr-502`, `gr-505`, `gr-518`, `gr-759`). Decide which wins; the rest of the 21 (`gr-047`,
  `gr-077`, `gr-119`, `gr-483`, `gr-500`, `gr-521`, `gr-667`, `gr-701`, `gr-842`, `gr-843`, `gr-877`) look like plain order faults, though
  `gr-701` ("Reigned" 336 – 323 then "Won Gaugamela" 331) and `gr-521` (a war, then its first phase) may be the checker comparing a range's
  end — **unconfirmed**.
- **173 cards print a year their `chronology-pins` row lacks** (`F.ns-year-not-pinned`), and 36 cards with a data section have no row.
  The pins were written for the Sep 2026 lines; the Dec 2026 data-section rework added rows. Decide whether the pins follow the lines (a
  mechanical sync) or each year is checked against `docs/greece-chronology.md` first.
- **20 cards have no data section and no `undatable` mark** (`F.no-ns-unmarked`): either the line was lost or the mark is missing.
- `gr-593` *Prometheus Bound*: the line gives 460 – 450 and also 440 – 430; only the second is confirmed (§5).

### Unsourced or uncheckable claims

- The §5 rows marked unconfirmed (`gr-057`, `gr-494`, `gr-593`, `gr-644`, `gr-445`, `gr-334`, `gr-922`) and the BCE years resting on an
  ancient author alone.
- The landing-page citations (GRBS, archive.org `details`, OAPEN) — 650 citations a reader cannot check without a second click or a search.
- `gr-445`'s uncited "Length" row; an uncited data-section row is measured by nothing.

### Style and policy

- **Picture width.** The brief asks for the 960px thumbnail; the refinement ledger (Pictures for `gr-901`–`gr-1000`) defines the standard as
  "the largest of 1920, 1280 and 960 pixels that does not exceed the file". 509 cards use 1920px and 42 use 1280px. Which rule stands decides
  whether 551 cards need a new `src`. (The 131 full-size originals are faults under either rule; three (`gr-194`, `gr-222`, `gr-225`) carry a `?utm_source` query string.)
- **The systemic glossary senses** (§3): fix in the linker or glossary (an alias, a sense rule — touches `app.js` or `glossary.js`, so after
  the difficulty-2 rework lands) or card by card in `GLOSS_OFF_CARD` (about 200 entries). And whether materials and animals should be linked
  on every card at all.
- **`locator.plain`** (25 cards): the brief expects a concept, practice or people card's locator to be plain; `docs/map-cards.md` defines
  `plain` as a colour choice made on request for one card (rm-350). Confirm the rule before a thread applies it.
- **The 26 vs 28** reworked difficulty-2 cards (the header).

## 7. A suggested order for the fix threads

1. **Wait for the difficulty-2 rework to land**, then re-run `node .claude/greece-audit.js` and this file's coverage script before starting:
   every count above moves when 118 cards are rewritten.
2. **Cheap, mechanical, card-only (one thread, all batches):** `S.dead-link` (3), `F.picture-original` → the thumbnail (131, after the width
   decision), `I.duplicate` (1), `L.missing` (6), `B.length` (4), `F.cell-no-marker` (13, all difficulty 1–2), `F.no-ns-unmarked` (20),
   `N.number-word` (126 cards; fix the words — the ledger then goes down). `add-card.js --replace` refuses no new fault, so each is one patch.
3. **Glossary senses (one thread, after the §6 decision):** the systemic five ("Greek" → `Greece`, "spoke", "elders", "Earth",
   "liberator") first — they are 169 cards — then the 32 one-offs. Re-dump with the Playwright script to prove each is gone.
4. **Dates (batch by batch, with `docs/greece-chronology.md` open):** `D.pin` (9) and `D.order` (21) after the §6 ruling, then
   `D.not-in-prose` (118, five of them measurement false positives: add the year to the background or drop it from the line) and the pins sync (`F.ns-year-not-pinned` 173,
   `F.no-pin-row` 36).
5. **Sources (batch by batch, 25 cards at a time — the batches in §2):** `S.unreferenced` (349 cards: point a marker at the source or drop
   it, keeping the bar and the modern half), `S.chip?` (120 leads), landing pages → the PDF or page, and the BCE years cited only to an
   ancient author. Curl every URL a batch touches; Perseus answers in the end at two requests at a time.
6. **Links:** the Wikipedia decisions in §6, then the `disambiguation` entries.
7. **Coverage, last and largest:** tables for difficulty 2–5 (888 cards — the rework's own job), `places` ids (537), locators where
   there is somewhere to stand (466 without one), pictures (196 without one), `Q.sibling` (22, by eye).

Each fix thread appends a ledger entry to `docs/greece-refinement-audit.md` as before; this file is a snapshot and is not kept current.
