# The card date line

**Read this before opening a batch of date lines.** `CLAUDE.md` keeps the rules — the key/value shape,
the labels, the compact deep-span notation, and the three ways a date line can yield the wrong sort year.
This file carries the account behind them, moved out of CLAUDE.md verbatim.

The authoring field `answerDate` supplies derivative questions, dates for sorting and source
references. Since 2026-12-31 the answer box omits the data rows and figure boxes. Keep adding
sourced values with the same tools. Each row, including its continuation, is checked by
`.claude/test-world-dates.js`.

## The three parsing faults, with the cards they were found on (2026-09-12)

- **The century**: caught by `test-date-line.js` on `rm-047`, whose two rows both read "7th century BCE".
- **The era marker reaching only the year it follows**: found on `wh-268` (Aug 2026), where
  `1188 or 1177 BCE` parsed as 1188 CE beside 1177 BCE and ran a Bronze Age deck's coverage to the 12th
  century CE.
- **The `c.` inside a range**: found on `wh-284` (Aug 2026).

## The whole-deck conversion (2026-08-03)

**The whole deck was converted with `set-date-line.js`** — 11 batches, 112 cards: the date line had grown
into a summary of the card, sometimes three sentences under a one-word label, and is now the dates alone.
Two things worth keeping from that pass. **The sort order improved as a side effect** — fifteen cards
changed sort year and every one was a correction, because the old paragraphs carried excavation and
publication years that `cardYears` read as the card's own date (Atapuerca sorted at **1978 CE**, Denisova
Cave at 1977, Omo at 1967, Dolní Věstonice at 2016). **A card that states no era of its own needs the
sort year putting back by hand**: `wh-063` Paleo-Indians lost its only deep date when the Clovis figures
went, and sorted 5,000 years late until the Clovis row was restored — so run the before/after comparison
over `cardStartYear`, not just the eye, after a batch.

## The bullet as it stood in CLAUDE.md

- `answerDate` (the date line) — **the dates worth memorising beside the answer term, and nothing else**
(Aug 2026, on request). It is a KEY/VALUE LIST, not a paragraph: alternating `dt-k` / `dt-v` spans
inside ONE `<div class="dt">`, which is a two-column grid, so the labels align down the left and each
date sits beside the word naming what it is. A `<span class="dt-v dt-sub">` line continues under a
value with no label of its own — the place under a birth date.
```html
<div class="dt"><span class="dt-k">Born</span><span class="dt-v">12 February 1809</span><span class="dt-v dt-sub">LaRue County, Kentucky</span><span class="dt-k">Died</span><span class="dt-v">15 April 1865</span></div>
```
**The label names WHAT the date is** — `Era`, `Lived`, `In use`, `Occupied`, `Found`, `Named`,
`Coined`, `Painted`, `Born`, `Died`, `World Heritage` — and NOT the card's category, which is what the
old one-word key said (`Site`, `Species`, `Industry`) above a paragraph explaining the term all over
again. That paragraph is what this replaced: the background is where prose belongs, and a date line a
reader has to read is one they will not memorise.
**If the card has no obvious date, leave the field `""`.** An empty section is the right answer there —
it collapses to nothing (`.av-row:empty`), and a sentence apologising for the absence is not a date.
Write it with **`node .claude/set-date-line.js <batch.json>`** rather than by hand (`[[label, value], …]`
per card; the script builds the markup, so the shape cannot drift card to card). Both it and
`add-card.js` hold the field to `.claude/date-line.js`: at most 4 rows, a label of at most 16
characters, a value of at most 64 characters and 10 words, a number in every labelled row, and no
sentence. **Spell out deep time** as `c. 4.5 billion years ago`, `c. 4.2 – 2 million years ago`
or `625.000 years ago`. The length check counts “million years ago” or “billion years ago” as
one unit. Keep BP and BCE dates in their own units, as in `115,000 – 11,700 BP` and
`c. 2.6 million years ago – 9700 BCE`.
**A CENTURY IS NOT A DATE `cardYears` CAN READ**, and a date line whose ONLY dates are centuries
therefore yields no sort year at all — the card falls to 0, "timeless", which on a deck running in
BCE puts it after every other card (Aug 2026, caught by `test-date-line.js` on `rm-047`, whose two
rows both read "7th century BCE"). Write the span the century MEANS — `c. 700 – 600 BCE` — which
asserts no precision the source has not got, since that interval IS the 7th century; a second row
may then say "7th century" in words. **The fix is in the DATE LINE, not in `cardYears`**: 52 of the
447 shipped date lines carry a century form beside a plain year, so teaching that function to read
centuries would silently move their sort years too.
**AND AN ERA MARKER ONLY REACHES THE YEAR IT FOLLOWS**, so a row naming two alternative years —
`1188 or 1177 BCE` — is read as 1188 **CE** beside 1177 BCE (Aug 2026, on `wh-268`). Write the era
on both: `1188 BCE or 1177 BCE`. The sort year is usually unaffected, which is why nothing reports
it: `cardStartYear` takes the MINIMUM, so the stray positive hides there and surfaces only in
`cardSpanYears`, where it runs a Bronze Age deck's coverage to the 12th century CE.
**AND A `c.` INSIDE A RANGE BREAKS THE ERA'S LEFTWARD CARRY** (Aug 2026, on `wh-284`). A range writes
the era once and lets it carry back to the first number — `668 – 631 BCE` yields −668 and −631 — but
`668 – c. 631 BCE` yields only **−631**, the approximation mark standing between the two. The failure
is the opposite way round from the one above and LOUDER, since the lost year is usually the EARLIER
one and `cardStartYear` takes the minimum: the card silently sorts by whatever else its date line
happens to name. Write the era twice (`668 BCE – c. 631 BCE`) or move the `c.` to the front
(`c. 668 – 631 BCE`) — both parse. **Read the sort year back after writing a date line**, which is
two lines of Node against `cardYears` and is the only thing that can see this.

## The four tidbits (2026-12-19, on request)

The owner asked that **every data section list the four main tidbits of brief factual information a
beginning student would need about the card's topic**: for a person the dates of birth, death and reign and
their title or chief achievement; for a god the main temple, aspect and genealogy; for a war or battle its
dates, numbers and outcome; for a building its dates of construction and size — whatever a young learner new
to the topic would choose to memorise beside the answer term. The same day the owner added: **"numbers
sections may include information without numbers"** — so `.claude/date-line.js` no longer asks a labelled row
for a number (a species, a range, an outcome, a god's aspect are all rows), and `greece-audit.js` retired
`D.not-a-date`; `D.era` now passes a figure with its unit (`c. 610 cm³`, `546 – 730 cm³`). Choose the four by
importance, not by whether they hold a number. Every figure must already be in the card's
background (`D.not-in-prose` still checks), group four-digit figures with commas so `cardYears` never reads
them as a year, and update the card's line in `docs/wh-chronology.md`'s pins when its figures change.

**Renamed, and two more rules (2026-12-19, on request).** The section is the **data section** wherever a
reader or the owner sees it ("to avoid confusion"). **Its dated rows run in chronological order** — a row
whose own value yields a year through `cardYears` never stands above an earlier one; rows with no date may
sit anywhere (the batch puts them after the dated rows). `greece-audit.js` reports `D.order`, so `add-card.js`
refuses a new card that breaks it. **The question may repeat any non-date clue in the data section.**
Choose the most distinctive clues. Keep dates out, including years, centuries and named calendar dates.
`node .claude/check-question-data.js --prefix=wh- --range=wh-001:wh-100 --strict` checks dates and order.

Use the fullest supported date, including day and month. Compare other collections, older versions, glossary
entries and timelines. Correct administrator edits on the same basis as any other entry. If a reign or career
ended at death, give its start and a separate death date. Keep the full timeline period. With
`set-person-dates.js` pass `untilDeath: true` for confirmed partial endpoints. A shared year alone is
inconclusive. For a moment pass `[label, date, place]`. The row displays `date (age N)` followed by
`<span class="dt-v dt-sub">place</span>` on its own muted line with the same citation index.

**Done:** World History `wh-001`–`wh-025` (the first audit batch) `wh-026`–`wh-050` (the second) `wh-051`–`wh-100` (the third) `wh-101`–`wh-150` (the fourth) `wh-151`–`wh-200` (the fifth) `wh-201`–`wh-250` (the sixth) `wh-251`–`wh-300` (the seventh) `wh-301`–`wh-350` (the eighth) `wh-351`–`wh-400` (the ninth) `wh-401`–`wh-450` (the tenth) `wh-451`–`wh-500` (the eleventh) `wh-501`–`wh-550` (the twelfth) `wh-551`–`wh-600` (the thirteenth) `wh-601`–`wh-650` (the fourteenth) `wh-651`–`wh-700` (the fifteenth) `wh-701`–`wh-750` (the sixteenth) `wh-751`–`wh-800` (the seventeenth) `wh-801`–`wh-850` (the eighteenth) `wh-851`–`wh-900` (the nineteenth) `wh-901`–`wh-950` (the twentieth) and `wh-951`–`wh-1000` (the twenty-first), 2026-12-19. Ancient Rome `rm-001`–`rm-050` (the first Rome batch) `rm-051`–`rm-100` (the second) `rm-101`–`rm-150` (the third), `rm-151`–`rm-200` (the fourth), `rm-201`–`rm-250` (the fifth), `rm-251`–`rm-300` (the sixth), `rm-301`–`rm-350` (the seventh), `rm-351`–`rm-400` (the eighth), `rm-401`–`rm-450` (the ninth), `rm-451`–`rm-500` (the tenth), `rm-501`–`rm-550` (the eleventh), `rm-551`–`rm-600` (the twelfth), `rm-601`–`rm-650` (the thirteenth), `rm-651`–`rm-700` (the fourteenth), `rm-701`–`rm-750` (the fifteenth), `rm-751`–`rm-800` (the sixteenth), `rm-801`–`rm-850` (the seventeenth), `rm-851`–`rm-900` (the eighteenth), `rm-901`–`rm-950` (the nineteenth) and `rm-951`–`rm-1000` (the twentieth), 2026-12-19: a traditional date says so on its row ("509 BCE, by tradition"), and a line for a place with no start of its own (a river, a hill range, a region) may carry no date at all. Ancient Egypt `eg-001`–`eg-050` (the first Egypt batch), `eg-051`–`eg-100` (the second), `eg-101`–`eg-150` (the third), `eg-151`–`eg-200` (the fourth), `eg-201`–`eg-250` (the fifth), `eg-251`–`eg-300` (the sixth), `eg-301`–`eg-350` (the seventh), `eg-351`–`eg-400` (the eighth), `eg-401`–`eg-450` (the ninth), `eg-451`–`eg-500` (the tenth), `eg-501`–`eg-550` (the eleventh), `eg-551`–`eg-600` (the twelfth), `eg-601`–`eg-650` (the thirteenth), `eg-651`–`eg-700` (the fourteenth) and `eg-701`–`eg-750` (the fifteenth), 2026-12-19: dates follow the house conventional chronology, any other dating named as such in the background. The order checks count "years ago" and BP from 1950 when comparing them with BCE rows (`c. 6,000 years ago` comes after `c. 5000 BCE`). A line of facts with no date yields no sort year, and `D.sort` (like `test-date-line.js`) no longer faults it. **Still to audit:** the rest A row's fact may come from any credible source — an encyclopaedia, a museum, a scholarly article — not Wikipedia only (2026-12-19, on request); a person's birth and death stay on the line whenever such a source gives them.
of World History and every other collection.
