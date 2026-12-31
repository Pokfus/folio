# Writing Folio cards — the complete spec (also the ChatGPT prompt)

**This file is self-contained on purpose.** It is what a Claude session reads before writing a card,
and it is what you paste into ChatGPT (or any other model) to write cards when Claude usage has run
out. The output is one JSON file that `node .claude/import-batch.js <file>` loads into the site.

---

## For you (the human): how to use this with ChatGPT

1. Open the collection's plan on GitHub (`docs/<collection>-card-plan.md`) and find the next unwritten
   cards. They look like this, under a heading that names the deck id:

       ### The high empire — `rm-high-empire`
           rm-501  Trajan's Parthian campaign
           rm-502  The greatest extent of the Roman Empire

   (A Claude session can print these cheaply with `node .claude/next-cards.js rm- 10`.)
2. In ChatGPT, use the strongest model with web search or browsing switched ON. Paste **this whole
   file**, then:

   > Write cards rm-501 to rm-505 for deck `rm-high-empire`, following the spec above exactly.
   > [paste the plan lines]

   Five to ten cards per message works best. Ask it to continue in the same chat for the next batch.
3. Save its reply as a `.json` file (e.g. on GitHub: Add file → Create new file →
   `batches/rm-501-505.json`, committed to a branch).
4. Later, in a Claude session (Sonnet is fine): *"Import `batches/rm-501-505.json` with
   import-batch.js, verify every citation, fix what is refused, then commit."* That is a short, cheap
   session compared with having Claude research and write the cards itself.

**The honest limitation:** ChatGPT invents plausible citations — real-looking authors, titles, DOIs and
URLs for works that do not exist or do not say what is claimed. The importer checks the SHAPE of a
citation, not its truth. Every citation must be opened and checked before the cards go live; that is
the one step that cannot be skipped. Telling ChatGPT to cite only what it has actually opened in its
browser cuts the rate a lot but does not remove it.

---

## For the model writing the cards: the task

You are writing study flashcards for **Folio**, a spaced-repetition history and science study site.
Accuracy is the first rule: **never invent a date, name, figure, quotation, citation, author, URL or
DOI.** If you are not sure of a fact, leave it out and say so in the card's `notes`. A card with
fewer, solid claims is always better than one with a confident invented one.

Reply with **ONE JSON object and nothing else** (no prose before or after, no code fence), in exactly
this shape:

```json
{
  "cards": [ { "deck": "<deck id>", "id": "rm-501", "...": "every card field below" } ],
  "glossary": [ { "slug": "Wikipedia_Article_Slug", "...": "every term field below" } ]
}
```

Every card's answer term must also have a glossary entry in `glossary` (unless told the term already
exists).

---

## Card fields

| field | what it is |
|---|---|
| `deck` | the deck id from the plan heading (e.g. `rm-high-empire`) |
| `id` | the plan id, e.g. `rm-501` |
| `num` | the number as a string, e.g. `"501"` |
| `category` | the collection's name, e.g. `"Ancient Rome"` |
| `question` | the clue — see **Questions** |
| `questions` | **leave it out** — a card asks ONE question since 2026-12-11; `add-card.js` refuses any extra phrasing |
| `answer` | the answer term, plain, **no leading "the", "a" or "an"** — the plan line's plain, most famous term; unique within the collection, but it MAY repeat a card of another collection (never steer away from the famous term for that) |
| `answerText` | the same term again as plain text |
| `answerDate` | the date line — see **Date line** — or `""` if the term has no date |
| `abstract` | the background — see **Background** |
| `sources` | 5 to 8 citations — see **Sources** |
| `tags` | 3–8 lowercase tags — see **Tags** |
| `difficulty` | integer 1–5 — see **Difficulty** |
| `why` | **leave it out** — only the owner's hand-curated sets ship (2026-11-29); see **Why** |
| `undatable` | `true` or `false` — see **Undatable** (required in some cases) |
| `locator` | optional — see **Locator** |
| `places` | optional — see **Places**; normally derived, not written |
| `notes` | optional — a list of strings: anything you were unsure of or left out |
| `traditional`, `hanzi`, `pinyin`, `translations`, `citation` | always `""` (except Chinese terms: `hanzi`/`traditional`/`pinyin` may be filled; `translations` stays `""`) |

### Tables, pictures and references

Every difficulty gets a table. A cited `example.table` with `head` and `rows` takes precedence.
Otherwise the card displays a short history from its own cited background and date line. Review the result.
When it misses key events or the dates are sparse, write a table with `example.label` set to `History`,
column headings `Date or period` and `Development`, and at least two cited rows in chronological order.
Use documented stages when dates are unknown. Distinguish publication years from the events studied.
Run `node .claude/test-card-standards.js` to check coverage across the collection.

Inspect candidates from `review-card-images.js` and follow
`docs/combined-audit.md` for alternate sources and image review. Every source must have a reference on the card.
Reindex remaining markers, including dates, family, tables and overview, when removing an entry.

### Questions (`question` — one per card)

- **ONE question per card** (2026-12-11, on request). There are no second or third phrasings and no
  question variety; never write a `questions` array.
- **The question covers the answer term IN GENERAL**: what it is, its main significance within the
  collection's subject, and its chief achievements or features. **Never focus on one specific part,
  episode, anecdote or detail of it** — a reader who knows the term in outline must be able to answer.
- ONE sentence of **20–34 words** (aim ~28). The blank counts as one word.
- The answer term is replaced by exactly `<span class=\"blank\">_____</span>` (in JSON the quotes are
  escaped as shown).
- **The blank sits in the MIDDLE of the sentence** — the sentence must carry on after it, never end on it.
- The clue must be answerable from what the past was, **never from who studied it**: **never name a
  modern scholar, researcher or excavator** in a question. Ancient authors (Herodotus, Livy, Sima Qian)
  are fine. (Exception: Psychology `ps-` and Philosophy `ph-` cards may name researchers.)
- Include the most distinctive non-date clues, even when they appear in the data section.
- **No date in a question**: no year, century, millennium, decade, "BCE"/"CE" or figure of years ago.
  Period names ("the Bronze Age", "the Tang") are fine. Siblings are told apart by who, where and what.
- The question must be answerable from the background.
- Read the question back with the answer put in the blank. The answer never carries "the", so put
  "the" before the blank wherever the term needs one ("the founding of the _____").
- Use `<i>…</i>` for titles of works and for foreign (non-English) words that are not names. No other markup.

### Background (`abstract`)

- **Exactly 10 sentences, 270–330 words (aim ~300), in two blocks of five** joined by ` <br><br> `
  (space, two `<br>`, space). Sentences 1–5: what the term is, in general. Sentences 6–10: the point
  this card's question is about.
- The first mention of the answer term opens the background and takes the only authored bold:
  `The <b>Eleusinian Mysteries</b> were …` — the article goes OUTSIDE the `<b>`.
  Include other names and fuller forms used in the prose in the term’s glossary `aliases` when unambiguous.
  Folio bolds each name on first mention in both the card and the glossary.
- For a card about a language or dialect, check its exact answer against `LANGUAGE_TREES` in `app.js`.
  Reuse the family’s branches or add a sourced tree. Distinguish dialects and historical stages from
  descendants, and say when a language has no established relatives.
- **Cover the whole term**, not only the best-documented part of it. If the evidence is lopsided,
  say so.
- Every sentence ends with a footnote marker pointing at the source that supports it:
  `<sup class=\"fn\" data-fn=\"2\"></sup>` — written EMPTY, number = position in `sources` (1-based).
  Two sources on one claim: two markers side by side. Every source must be pointed at at least once.
  Put the marker after the full stop.
- **At most 2 of the 10 sentences may be about modern discovery or excavation**, and at most 3 about
  modern scholarly debate. The card is about the past, not the people who study it. Prefer "the older
  view that…" to "Smith argues that…".
- **Never name a modern historian or scholar (one born after 1800) in a background** (2026-12-04, on request,
  above all in the India collection): not "Macdonell dated…", "Percy Brown answered…", "Childe called it…".
  State the view ("the Vedic age may have begun…", "a change often called the Neolithic revolution") and let
  the footnote carry the name. The exceptions are the person who coined, devised or discovered the answer term
  itself (John Lubbock, who named the Neolithic; Eugène Dubois, who found *Pithecanthropus*), and a person
  named for what they did rather than argued (an explorer, a general, a witness). Writers of the period the card is about (Peter Mundy,
  Tavernier, Bernier) are sources of the past, not modern historians, and may be named.
  **History and geography collections only** (2026-12-05, on request): a Psychology, Philosophy, Biology,
  Palaeontology, Astronomy or Economics card may name the researcher. `add-card.js` refuses a background that
  names a modern author of one of the card's own sources (`B.modern-scholar`, `.claude/scholar-names.js`); a
  coiner or discoverer of the answer term, or a period writer it misreads, goes in `.claude/scholar-allow.json`
  (birth years from `.claude/scholar-births.json`; 📖 `docs/modern-scholars-audit.md`).
- **Never mention Wikipedia in a background** (2026-12-05, on request) — not as a source, a comparison or
  a date ("Wikipedia gives…"); it is a checklist only.
- **Mean sentence length ≤ 25 words** (up to 28.5 where the word floor forces it): split a long sentence.
- Do not end a sentence on a lone capital letter or abbreviation ("the letters A and N."); reword.
- Never put a double space inside the background.

### Style (every text field)

- Reading level: **a bright 17-year-old** — precise, upper-secondary vocabulary, never academic,
  never childish. Gloss genuinely specialist words briefly on first use. Keep hedges on contested
  facts ("scholars still disagree about…").
- **British spelling** (colour, civilisation, centre, defence, practise as a verb).
- **BCE / CE, never BC / AD**; the numeral leads ("301 CE").
- **Spell out prehistoric dates throughout cards and glossary entries**, including data sections,
  tables, headings and prose. Write `4.5 billion years ago` for `4.5 Bya` or `4.5 Gya` and
  `2.6 million years ago` for `2.6 Mya`. Multiply values in `kya` by 1,000 and group thousands
  with a full stop. Write `625.000 years ago` for `625 kya` and `625.000 – 500.000 years ago`
  for `625 – 500 kya`. Preserve the wording of original citation titles.
- **A century named is a numeral ordinal**: "11th century", "2nd millennium BCE" (a COUNT of centuries is in words, below).
- **Every number from 11 upwards is a numeral** (2026-12-06, on request — it replaces "round ones below 100 may be
  words"): "aged 18", "about 20", "at 40", "13 letters", "27 chapters", never "eighteen", "twenty" or "forty". One to
  ten may be words. A count of centuries stays in words (below), and quotations and proper names keep theirs (the
  Twelve Tables, the Thirty Tyrants). Write "32,000", never "32 thousand". `add-card.js` refuses a new one and CI's
  `house-numbers.js --check` fails on any card that gains one.
- **A card's book quotation (`quote.cite`) never names its translator, translation or edition** (2026-12-06, on
  request, after it was asked before): "Histories 1.32", never "Histories 1.32, trans. A. D. Godley" — the Library's
  book says whose text it is. Enforced the same way.
- **Troop numbers and army sizes are always numerals** (2026-11-13, on request): "10,000 men", "300 hoplites",
  "1 million soldiers", never "ten thousand men".
- **Every number of a hundred or more is a numeral** (2026-11-28, on request): "600", "5,000", "100 ships",
  "1,000 years", "2 million", "1.5 million", never "six hundred", "five thousand", "a hundred ships" or "a
  million". A range keeps both ends as numerals ("4,000 to 5,000", "2 to 3 million"). Proper names and
  titles keep their words (the Hundred Days, the Thousand Character Classic), and so do quotations,
  translated phrases and glossary terms; so does a fraction of one ("half a million") and an idiom ("one in a thousand").
- **Distances, measurements and time spans are always numerals** (2026-11-13, on request): "14 miles",
  "8 metres", "3 years", "a 5-day battle", "100 years", never "fourteen miles" or "three years". The one
  exception is a span of ONE, which stays a word ("one day", "one year"). Proper names keep their words
  (the Seven Years' War, the Hundred Days), and so do quotations and translations.
- **A count of centuries is in words** (2026-11-16, on request): "two centuries", "twelve to fifteen
  centuries", never "2 centuries". The singular stays a numeral ordinal: "21st century", "the 5th century
  BCE". A Roman century the voting or army UNIT keeps its numeral ("the 80 centuries of the first class").
  `check-style.js` rule 6 enforces it; `--fix --only=6` converts.
- **A span counted back from today runs from old to new** (2026-11-13, on request): "16,000 to 11,000 years
  ago", "between 50 and 40 million years ago", never the larger number second.
- **A percentage takes the sign** (2026-11-20, on request): "35%", "5%", "between 15 and 20%", never
  "35 per cent", "35 percent" or "five per cent". A quotation keeps its own words.
- **Times of day are numerals with a colon and AM / PM** (2026-11-13, on request): "11:15 AM", "5:00 PM",
  never "five o'clock", "6.00", "11 am" or a 24-hour "13:32". Quotations keep their own wording.
- **Saint is written in full in a name** (2026-11-13, on request): Saint Petersburg, Saint Louis, Saint Paul's
  Cathedral — never St or St.; French names take the hyphen (Saint-Malo, Saint-Mihiel), and a person's surname keeps its own
  form (Barry St Leger), and so does a ship's name (MS St. Louis). **Genghis Khan** is spelled so everywhere; Chinggis only inside a source's own title.
- **Never name a website in a background** (2026-11-13, on request): not Livius.org, not "a history website"
  as an authority. Say what the source is ("a modern chronology", "the museum") and let the footnote name it.
- **Measurements metric first, imperial in brackets**, rounded to the source's precision:
  "about 2,400 kilometres (1,500 miles)". Temperatures as `−4 °C (25 °F)` (use the − sign, not
  "minus"). A temperature DIFFERENCE converts ×1.8 with no +32. This is the ONLY allowed use of
  parentheses — **no other parenthetical asides**.
- Titles of works in `<i>…</i>`, always — so is every foreign (non-English) word that is not a name: <i>shinobi</i>,
  <i>khadar</i>, <i>sinan</i> (2026-12-13, on request); a name (Iga, Kōka) stays roman. A word mentioned as a word, or the English translation of a foreign
  word, name or phrase, goes in CURLY single quotes ‘…’ (U+2018 / U+2019), never straight `'` and never
  “…”: "its name means ‘hollow rock’", "<i>senex</i>, Latin for ‘old man’". Drop an article the gloss
  does not need ("Latin for ‘old man’", not "for an old man"); a sentence's comma or full stop stays
  outside the closing ’. The site shows these as “…” to a reader who chose American spelling
  (`usQuotesTree` in `app.js`), which works only on the curly pair.
- No glossary links, no other HTML than `<b>` (once), `<i>`, `<br><br>`, `<sup class="fn">`, and the
  blank span.

### Date line (`answerDate`)

Choose the four key facts a beginner should remember. Non-numeric facts are welcome. Order dated
rows chronologically, using day, month and year wherever the sources support them. Check all collections,
the glossary, chronology pins and timelines. Correct conflicting data including administrator edits.
Use a short label (up to 16 characters) and a value of up to 64 characters and ten words.

```html
<div class="dt"><span class="dt-k">Built</span><span class="dt-v">447 – 432 BCE</span><span class="dt-k">Destroyed</span><span class="dt-v">1687 CE</span></div>
```

- The label says WHAT the date is (Born, Died, Reigned, Built, In use, Fought, Founded, Written), never
  the card's category, and never the date of an excavation unless the card is about the dig itself.
- **Write `BCE` or `CE` on every year before 1000**, and on both halves of "X or Y" ("1188 BCE or
  1177 BCE"). Put `c.` at the front of a range (`c. 668 – 631 BCE`), not in the middle.
- **Every year the date line prints also appears in the background.**
- Write a century as the span it means (`c. 700 – 600 BCE`), never "7th century" alone — the site
  sorts cards by the year it can read here. Never "1930s".
- Spell out deep time as `4.5 billion years ago`, `c. 4.2 – 2 million years ago` or `625.000 years ago`.
  Keep dates measured from 1950 in BP, such as `115,000 – 11,700 BP`.
- No date at all → `""`.
- **A card about one individual person uses the person template** (Nov 2026), up to 6 rows, in date
  order: `Birth` date, its place beneath (an empty-label continuation row, drawn dimmer); the reign or
  career (accession or start only when service ended at death, otherwise the range); the biggest moment (its own label, date, `(age N)`);
  `Death` date `(age N)`, its place beneath. Use credible sources and retain uncertainty. Write it
  with `node .claude/set-person-dates.js <batch.json>`, which computes ages and order.
  Use `moment: [label, date, place]` and `untilDeath: true` when appropriate. Keep the full period on the timeline.
  `node .claude/person-cards.js` lists which cards are individuals. Legendary figures keep their line.
- **Wars, battles and history-collection cities have templates too** (Nov 2026). War: `Start` date with
  the opening event beneath, `End` date (its duration added in brackets by the writer) with the peace treaty beneath, `Casualties` (total), `Result`.
  Battle: `Date`, `Location`, `Casualties`, `Result`. City: `Founding`, `Peak` (year or period),
  `Population` (historical estimate). Group every number of four digits or more with commas ("1,500"),
  or the site reads it as a year. Write them with `node .claude/set-template-dates.js <batch.json>`;
  `node .claude/template-cards.js` lists the cards of each kind.
  For a battle or war overview, check the event’s result against the sources. Give `node .claude/set-overview.js`
  the winning side’s exact name in `winner` so it goes first (blue, left) and the losing side second (red, right).
  Use `null` when there is no clear winner. See “The Overview” in `docs/war-cards.md`.

### Sources

- **The number is set by `difficulty`** (the tiered bar, `SRC_TARGET_BY_DIFFICULTY` in app.js):
  **1 → 9, 2 → 8, 3 → 7, 4 → 6, 5 → 5** citations at least. Chicago **note** form, each **ending in a
  URL** the reader can open, as plain text, then optionally ` [Open access]` or ` [Paywalled]`. Most of a
  card's sources should be open access.
- Real scholarship: a journal article (DOI link), a museum or excavation report, an open-access book,
  an ancient author in a published translation (Perseus, LacusCurtius, archive.org), a peer-reviewed
  encyclopedia that cites its own sources (e.g. the Stanford Encyclopedia of Philosophy). **Never
  Wikipedia.** **No modern author in more than 2 of one card's sources; no ancient author in more than 2**
  (3 where the card is about that author or work). **At least half the sources are modern scholarship**
  (an ancient text in translation is not).
- **Cite only works you have actually opened, at a URL you have actually seen work.** Never compose a
  DOI or URL from a pattern; never expand an author's initials into a guessed first name. If you
  cannot reach the bar with real sources, give fewer and say so in `notes` — never pad (the card is
  then not ready to add).
- A translated ancient work is cited by its ancient author:
  `Livy, <i>The History of Rome</i> 2.1, trans. Canon Roberts (London: Dent, 1905), https://….`
- A non-English source keeps its own title and adds ` [in French]` (or the language) before the
  access tag. Any language may be declared (`[in Malay]`, `[in Old Norse]`). **English first; at most one source per non-English language.**
- Examples of the form:
  - `Author Name, “Article Title,” <i>Journal</i> 12, no. 3 (2017): 289–92, https://doi.org/10.xxxx/yyyy. [Open access]`
  - `Author Name, <i>Book Title</i> (Place: Publisher, 2012), 84–86, https://archive.org/details/xxxx. [Open access]`

### Tags

3–8 lowercase tags. **Tag 1 is the KIND** and must be one other cards also use: `era`, `event`,
`battle`, `war`, `person`, `ruler`, `place`, `city`, `state`, `dynasty`, `empire`, `people`,
`culture`, `object`, `building`, `text`, `concept`, `practice`, `institution`, `deity`, `creature`,
`religion`, `technology`, `animal`, `plant`, `fossil`, `industry`, `theory`, `title`. Then subject
areas (`history`, `archaeology`, `religion`, `warfare`, `politics`, `science`, `art`, `geography`,
`literature`, `philosophy`, …), then specifics (a country or region, a period: `rome`, `greece`,
`china`, `athens`, `republic`, `bronze age`). Always include the collection's own place tag where it
has one (`rome`, `greece`, `china`, `united states`, …).

### Difficulty

How well known the **answer term** is to the general public — not how hard the card is:
**1** household name (Sparta, Homer, Stone Age) · **2** familiar from school (Neolithic, Knossos,
phalanx) · **3** known to the interested (Linear B, hoplite, helots) · **4** specialist (Gravettian,
megaron) · **5** obscure (Nichoria, Iguvine Tables). Most cards are 3–5.

### Undatable

`true` when the term is not located at a moment in time (a concept, a material, a practice found in
every age, a god, a river, an office). **Required** (true or false) whenever `difficulty` is 1 or 2
AND tag 1 is one of: concept, practice, deity, creature, religion, title, place, animal, plant,
school of thought, technology, object, people, institution. Otherwise omit it.

### Why (`why`)

**Do not write a `why` set for a new card (2026-11-29, on request: "only cards with personally curated TiT
sections should have them").** Every generated set was removed; the only sets shipped are the owner's
newcomer rewrite (`wh-001`–`wh-070`, below), and `add-card.js` no longer requires one. When the owner asks
for a set on a card, it follows the shape and the newcomer rule below.

Exactly 3 items `{ "q": "Why …?", "a": "Because …" }`. Each `q` is 4–24 words and ends in `?`; each
`a` is 12–120 words and is not a question. The three ask about different things. **Answers say only
what the card's own cited sources say**, each claim carrying a marker into the card's source list.

**The newcomer rewrite (Oct 2026, on request, card by card from `wh-001`)**: the owner is replacing the
sets one card at a time. For each card, ten questions a complete newcomer would ask are offered, the owner
picks three, and each answer is written in plain, simple language at about 100–120 words (twice the old
60-word cap), every sentence footnoted to a source checked for that claim. **Each answer cites at least
three different sources, and at least one of them is NEW** — added to the card's list for this answer, not
already on the card before the rewrite. A question need not open "Why".

### Locator (optional)

If there is a place a reader could stand on for this card (where it happened, where it was found,
where a people lived), give the English Wikipedia article whose coordinates should be used — the
importer fetches the real coordinates, so **never write coordinates**:

```json
"locator": { "title": "Eleusis", "zoom": 8 }
```

- `name` (optional) is the map label if it differs from the article title; it must be a PLACE, never
  the card's answer term, and must not start with "The".
- For a battle add `"kind": "battle"`; for a river `"kind": "river"` (and, where the river's name in
  `rivers.js` differs from the answer, `"rivers": ["<that name>"]`). Leave regions and ranges out
  (they need hand-drawn shapes).
- A concept, a technique or a word gets no locator.

### Places (optional)

`places` is the Atlas v2 field (Phase 3a): a sorted list of ids into the **places registry** — the gazetteer
(`atlas/data/gazetteer.js`: `adm0:…` countries, `adm1:…` provinces, `city:…`, `sea:…`, `lake:…`, `river:…`,
`reg:…`), the places the cards need beyond it (`atlas/data/places.js`: `pl:q<Wikidata number>` — ancient
cities and sites, caves, battlefields, mountains, historical regions) and the polity entities of the history
file (`pol:<key>`: Rome, the Ottoman Empire…). It is a heavy field (data-extra/) and nothing reads it until
Phase 3b, when the Personal Atlas is derived from it by id instead of by name-matching.

**Do not write it in a batch.** It is DERIVED from the card's `locator`, `war` and `map` by
`node .claude/migrate-places.js` (additive, idempotent, Wikidata-checked; its report is
`docs/atlas-places-report.md`), and corrected per card with the tool:

```
node .claude/add-places.js --find "Knossos"              # which ids exist for a name
node .claude/add-places.js gr-008 pl:q173527             # add a place to a card
node .claude/add-places.js gr-008 -pl:q173527            # remove one (a derived place cannot be removed)
node .claude/add-places.js gr-008 --list
```

A place the registry lacks is added first, by its Wikidata item, with a reason — the coordinate and the kind
come from the service, never from a keyboard:

```
node .claude/atlas-build/add-place.js --qid Q121378 --kind island --reason "Corfu: gr-612's temple is on it"
```

An id that resolves to nothing fails `check-cards.js` (rule 9) and `migrate-places.js --check` in CI.

---

## Glossary entry fields

Every card's answer term gets one, keyed by its English Wikipedia article slug.

| field | what it is |
|---|---|
| `slug` | the Wikipedia article slug, spaces → underscores, diacritics kept (`Eleusinian_Mysteries`) |
| `description` | **3–5 sentences, 100–120 rendered words**, each ending with a footnote marker |
| `date` | check the popup heading and paired cards. Give the most precise supported date or period, naming the phase or event where needed. Spell out prehistoric dates as in the description. Omit for undatable subjects. |
| `tags` | at least 3, same vocabulary as card tags |
| `aliases` | optional — other spellings or the card's exact answer if it differs from the title |
| `sources` | at least 3 independently verified works, a majority open, same rules as card sources; every one pointed at by a marker |

Define the subject immediately. Explain what distinguishes it, how it works or what happened, and
why that matters. Use only as many sentences as help. Prefer four or five clear sentences to three
overloaded ones. Count rendered English words with `.claude/gloss-length.js`, excluding conversions.
If essential information genuinely will not fit, flag the problem and propose a change before exceeding
the range. Support every sentence with one or more matching footnotes, including after a sentence split.

The description must be **impartial and self-contained**: define the term on its own, as a neutral
encyclopedia would — never in terms of a particular card, never by comparing it to another glossary
term ("unlike X", "the opposite of X"). A general term (a tool, a concept) is described generally,
with no single country attached. Same style rules as cards.

---

## A worked example (a real shipped card, lightly trimmed)

```json
{
  "cards": [
    {
      "deck": "gr-cult",
      "id": "gr-990",
      "num": "990",
      "category": "Ancient Greece",
      "question": "Open to any Greek who wished, women and slaves included, the <span class=\"blank\">_____</span> promised the initiate a better lot after death.",
      "answer": "Eleusinian Mysteries",
      "answerText": "Eleusinian Mysteries",
      "answerDate": "<div class=\"dt\"><span class=\"dt-k\">In Herodotus</span><span class=\"dt-v\">c. 430 BCE</span><span class=\"dt-k\">Profaned</span><span class=\"dt-v\">415 BCE</span></div>",
      "abstract": "The <b>Eleusinian Mysteries</b> were the annual initiation rites of Demeter and Persephone at their sanctuary at Eleusis in Attica, the most famous and the longest-lived of all the Greek mystery cults.<sup class=\"fn\" data-fn=\"4\"></sup> They were open to any Greek who wished, women and slaves included, which made them far wider in reach than most of the cults of a Greek city.<sup class=\"fn\" data-fn=\"2\"></sup> What the initiate gained was a better lot after death, and the promise is already stated in the <i>Homeric Hymn to Demeter</i>.<sup class=\"fn\" data-fn=\"1\"></sup> The goddess teaches her rites to Triptolemus, Diocles, Eumolpus and Celeus, awful mysteries which no one may transgress or pry into or utter.<sup class=\"fn\" data-fn=\"1\"></sup> Happy is he among men upon earth who has seen them, the hymn says, while the uninitiate has no share of like good things once he is dead.<sup class=\"fn\" data-fn=\"1\"></sup> <br><br> The secret held for a thousand years, and nothing certain is known of what was said, shown or done on the final night inside the great hall built to hold the initiates.<sup class=\"fn\" data-fn=\"4\"></sup> Initiates walked the twenty-odd kilometres (fourteen miles) of road from Athens to Eleusis in procession, crying the name Iacchus as they went.<sup class=\"fn\" data-fn=\"2\"></sup> Herodotus makes that cry the centre of a story told after the invasion, in which a dust cloud and the Iacchus shout rise from empty Eleusis and move towards Salamis.<sup class=\"fn\" data-fn=\"2\"></sup> He has an exile explain to a Spartan that the Athenians hold the festival every year for the Mother and the Maiden, and that any Greek who wishes may be initiated.<sup class=\"fn\" data-fn=\"2\"></sup> How seriously Athens took the secret is clear from 415, when men were accused of performing the mysteries in mockery in private houses and the charge helped to ruin Alcibiades.<sup class=\"fn\" data-fn=\"3\"></sup><sup class=\"fn\" data-fn=\"5\"></sup>",
      "sources": [
        "<i>Homeric Hymn</i> 2, <i>To Demeter</i> 473–482, trans. Hugh G. Evelyn-White, Loeb Classical Library (London: William Heinemann, 1914), Perseus Digital Library, https://www.perseus.tufts.edu/hopper/text?doc=HH%202.470. [Open access]",
        "Herodotus, <i>The Histories</i> 8.65, trans. A. D. Godley, Loeb Classical Library (Cambridge, MA: Harvard University Press, 1920), Perseus Digital Library, https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0126%3Abook%3D8%3Achapter%3D65. [Open access]",
        "Thucydides, <i>The History of the Peloponnesian War</i> 6.28, trans. Thomas Hobbes (London: Bohn, 1843), Perseus Digital Library, https://www.perseus.tufts.edu/hopper/text?doc=Thuc.%206.28. [Open access]",
        "Dobrinka Chiekova, review of <i>Greek Mysteries: The Archaeology and Ritual of Ancient Greek Secret Cults</i>, ed. Michael B. Cosmopoulos, Bryn Mawr Classical Review 2004.06.35, https://bmcr.brynmawr.edu/2004/2004.06.35/. [Open access]",
        "Corinne Bonnet, review of <i>Polytheism and Society at Athens</i>, by Robert Parker, Bryn Mawr Classical Review 2007.07.34, https://bmcr.brynmawr.edu/2007/2007.07.34/. [Open access]"
      ],
      "tags": ["event", "religion", "history", "greece", "athens"],
      "difficulty": 2,
      "locator": { "title": "Eleusis", "zoom": 8 },
      "traditional": "", "hanzi": "", "pinyin": "", "translations": "", "citation": ""
    }
  ],
  "glossary": [
    {
      "slug": "Eleusinian_Mysteries",
      "description": "The Eleusinian Mysteries were the initiation rites of Demeter and Persephone at Eleusis in Attica, the most famous of the Greek mystery cults.<sup class=\"fn\" data-fn=\"2\"></sup> Admission was open to any Greek who wished, women and slaves included, and what the initiate was promised was a better lot after death, a promise already stated in the <i>Homeric Hymn to Demeter</i>.<sup class=\"fn\" data-fn=\"1\"></sup> The initiates were bound to secrecy, and the surviving accounts leave much about the final night uncertain.<sup class=\"fn\" data-fn=\"2\"></sup> Scholars disagree over whether initiates returning for a higher degree of initiation took part in a separate ritual or experienced the same ceremony a second time.<sup class=\"fn\" data-fn=\"3\"></sup>",
      "tags": ["event", "religion", "history", "greece", "athens"],
      "sources": [
        "<i>Homeric Hymn</i> 2, <i>To Demeter</i> 473–482, trans. Hugh G. Evelyn-White, Loeb Classical Library (London: William Heinemann, 1914), Perseus Digital Library, https://www.perseus.tufts.edu/hopper/text?doc=HH%202.470. [Open access]",
        "Dobrinka Chiekova, review of <i>Greek Mysteries: The Archaeology and Ritual of Ancient Greek Secret Cults</i>, ed. Michael B. Cosmopoulos, Bryn Mawr Classical Review 2004.06.35, https://bmcr.brynmawr.edu/2004/2004.06.35/. [Open access]",
        "Hugh Bowden, review of <i>Initiation into the Mysteries of the Ancient World</i>, by Jan N. Bremmer, discussion of chapter 1, Bryn Mawr Classical Review 2014.12.24, https://bmcr.brynmawr.edu/2014/2014.12.24/. [Open access]"
      ]
    }
  ]
}
```

---

## Checklist before replying

- [ ] Valid JSON, nothing outside it; every `"` inside an HTML string escaped as `\"`.
- [ ] Each question: one sentence, 20–34 words, blank mid-sentence, no modern scholar named, no date.
- [ ] ONE question, no `questions` array; it covers the term in general (its significance and chief features), never one narrow part.
- [ ] `answer` has no leading article and no other card of the SAME collection answers it (other collections may); bold in the background is the term only, article outside.
- [ ] Background: 10 sentences, 5 + ` <br><br> ` + 5, 270–330 words, mean ≤25 words a sentence, a
      marker on every sentence.
- [ ] Sources at the difficulty's bar (1 → 9 … 5 → 5), each ending in a URL you have actually opened;
      every source pointed at; no author in more than 2; at least half modern; at most one per
      non-English language; no Wikipedia; nothing invented.
- [ ] Date line ≤4 rows, every year before 1000 marked BCE/CE, `c.` never inside a range, every year
      also in the background — or `""`.
- [ ] Card and glossary dates use full units and full year counts such as `625.000 years ago`.
- [ ] 3–8 tags, kind first; difficulty 1–5; `undatable` set where required.
- [ ] No `why` set (only the owner's curated sets ship).
- [ ] One glossary entry per answer term: 3–5 sentences, 100–120 rendered words, ≥3 works, a majority open, markers on every sentence and a checked date or reason for omission.
- [ ] British spelling, BCE/CE, metric first, numerals for centuries, no parentheses except
      measurements.
- [ ] Anything uncertain listed in `notes`.
