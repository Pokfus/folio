# The community and language decks

Moved out of CLAUDE.md (Aug 2026). **Read this before rebuilding, adding to or
editing anything under `decks/`, before touching a generator in `.claude/`, and
before changing `lang-decks.js` or its builder.**

A deck under `decks/` is USER-UPLOADED content that nothing on the site links to
or serves as its own — it is imported through the Studio like a stranger's. **A
community deck is not a change to Folio: it gets no changelog line and no version
bump.** What DOES belong in the changelog is a change to the APP that a deck
happened to force, worded as a fact about deck files rather than about any deck.

The standing discipline for every generator here: **re-running it must reproduce
the shipped deck byte for byte, on EVERY level, in order** — the stages are
shared, so a change made for one level reaches the others, and a level is built
on the shipped decks below it. Read the diff rather than glancing at it: a file
that changes is not automatically a regression, and more than once the file that
changed was the one that had been wrong all along.

- `decks/*.folio-deck.json` — **the community decks**, files a reader imports through the Studio. Not part
  of the site and never loaded by it: a deck file is somebody else's content that happens to have been
  written here, and it goes through `uDeckNormalize` on import exactly as a stranger's would.
  **A THIRTEENTH, `Mandarin Chinese — Bopomofo` (`hsk30bpm`, 62 notes), WAS ADDED ON 2026-11-16 ON REQUEST** ("add
  another deck to learn bopomofo"), by the same `build-beginner.js` from `beginner-bopomofo.json`: the five tone
  marks, the 37 symbols in use (ㄪ ㄫ ㄬ ㄭ are not carded) and 20 two-symbol combinations; origins, IPA, pinyin
  and notes quoted from Wikipedia's "Bopomofo" at a named revision, the sound descriptions shared with the
  pinyin deck's table, every example word a Level 1 to 3 card's own Bopomofo field. Its reading field is
  named `In pinyin`, not `Pinyin`, so `check-decks.js` does not take it for a vocabulary deck. `levelRank`
  files it at -1.5, after Pinyin and tones.
  **THE MANDARIN SET IS TWELVE FILES SINCE THE BEGINNER PASS (Nov 2026, on request, after an audit of what a
  learner with no Chinese meets; reasoning and measurements in `docs/mandarin-review.md`, "The beginner
  pass").** Three decks were added below and beside Level 1 — **Pinyin and tones** (`hsk30pin`, 68 notes),
  **Character parts for Level 1** (`hsk30cmp`, 42) and **First phrases** (`hsk30fst`, 80) — written by
  `.claude/decks/build-beginner.js` from files in this repo only (the shipped Level 1 to 3 decks,
  `beginner-pinyin.json`, `beginner-phrases.json`); `--check` says whether they are current, and it must be
  re-run after `mandarin-fix.js` changes Level 1, 2 or 3, which they quote. The rules a later change must
  keep: **A CARD ID IS PINNED TO ITS NOTE** in `.claude/decks/mandarin-ids.json` (deck → headword or key →
  number). The ids were positional and the Update press merges by id; never delete or renumber a row, a new
  note takes the next free number, and `mandarin-fix.js --check` fails a deck that disagrees with the pin.
  **THE ORDER A DECK IS DEALT IN IS `mandarin-order.json`**, a full list of headwords per deck applied by
  `mandarin-fix.js`, which moves a note with its id and rewrites `num` only. Level 1's first 74 notes are
  written by hand in `mandarin-order.js` (courtesies, the first sentence, pronouns, question words, numbers,
  function words, days); everything else is by how often the nine decks' own sentences use the word, and
  the Everyday phrases are tiered by the level that can read them. **THE SETS ARE AN ORDER INSIDE ONE LIST,
  NEVER SUBDECKS** (the app deals subdecks in parallel). **NOTHING IN THE THREE DECKS IS COMPOSED**: a First
  phrases row is a CC-CEDICT entry captured verbatim or a sentence a shipped card already carries, a sound's
  description is a quotation, an example word is a shipped card. `build-lang-decks.js`'s `levelRank` puts
  the sounds first, the parts next, Level 1, then the first phrases. **The in-app "By frequency" order was
  NOT made the default**: it counts only notes in memory, so on a downloaded deck it acts only after
  something has loaded the whole deck — the count is baked into the file order instead.
  The other nine are 11,532 notes / 23,064 cards, 20.5 MB: the seven HSK 3.0 levels of
  the 2026 standard plus the two the syllabus leaves out, **Everyday phrases** (159) and **Idioms**
  (477 chengyu). **It was ONE file of nine subdecks until Aug 2026 and was split on a bug report**: "why
  are the file sizes in the Mandarin Chinese collection all the same? It shouldn't download the whole
  collection at once, its cards should be divided into decks the same as the other collections." Nine
  rows each reading 20.6 MB is what a catalogue built on FILES says about a deck that is one file, and it
  is true rather than a display fault — a reader adding Level 1 fetched the whole of HSK 7–9 with it —
  so the fix is in the SHELF and not in the row: nine files, each fetched on its own, each row stating
  what it actually costs (0.3–8.9 MB). The catalogue's `flat` unwrapping (below) becomes inert for this
  language, the nine now being decks rather than subdecks of one; nothing else on the page changed,
  because a language's decks were always drawn from the catalogue's rows. **The HSK1 and HSK2 decks were
  DELETED on request earlier in Aug 2026**: they are the 2012 standard's first two levels at 150 and 151
  words, which HSK 3.0's own Level 1 and Level 2 cover — so on the Collections page they were two more
  rows in the Mandarin collection saying what two of its neighbours already said. The **DELE
  Spanish set** (seven files) sits beside it and the **German set** (six) beside that, and neither is
  wholly generated here: `.claude/dele/` makes A1–B2 and `.claude/goethe/` A1 and A2, while the Spanish
  C1, C2 and phrases decks and the German B1, B2, C1, C2 and phrases decks were supplied ready-made in
  their generators' own shape — see those two bullets, which say what each pipeline would OVERWRITE.
  The **CAPLE Portuguese set** (all six CEFR levels, plus a seventh deck of phrases and expressions) is
  built by `.claude/caple/`, the **French set** — DELF A1–B2,
  DALF C1–C2 and a seventh of **common phrases and expressions** (402), seven files plus a **combined
  `French-A1-C2`** (7,648 notes / 15,296 cards, a subdeck per level and one of idiom) — by
  `.claude/delf/`, and the **UKBI Indonesian set** — all seven predicates plus an eighth deck of
  phrases, idioms and proverbs (228) — by `.claude/ukbi/`: see their own bullets below. The Indonesian
  one is the odd one out and its bullet says why: **its exam board publishes no word list at all**, so
  unlike every other deck here its vocabulary is assembled rather than read, and the deck's own
  description states that in those words. The **Japanese set** (Oct 2026) is in the same position, the
  JLPT having published no list since 2010: five JLPT levels, hiragana, katakana, phrases and idioms, and
  since Nov 2026 a first-words deck and the N5 kanji, built by `.claude/jlpt/` (its own bullet below). **A COMBINED FILE IS GITIGNORED**, French, Spanish, Italian
  and Indonesian alike: it is an artefact of the levels it combines rather than another deck, so
  committing it duplicates every megabyte the repo already carries for them, and its own `combine.py`
  regenerates it byte for byte.
  · **THE NINE WERE ONE DECK AND ARE NINE AGAIN, and both moves were the reader's** — which is worth
    keeping as a pair rather than as a correction, because the two requests are not in conflict and the
    thing that changed between them is what Add MEANT. Combining them ("three files was three imports and
    three rows on the Collections page for one subject") was right while a language's decks were separate
    rows a reader imported one at a time; once the shelf drew a language as a COLLECTION with its decks
    folded inside it and Add stopped fetching anything, one file was no longer what made them one subject
    — it was only what made every row quote the same 20.6 MB. **`build-mandarin.js` is the ONE entry
    point** and writes all nine; `build-extra.js` is a **library** (`module.exports = { noteOf, phrases,
    idioms, PHRASE_BAR, IDIOM_BAR }`) and no longer writes decks on its own, because both paths would
    otherwise write the same words under two different deck ids — which for a reader who has installed one
    is a silent swap to another deck. The titles, ids and descriptions live in `hsk30-meta.js`, where both
    halves read them.
  · **A SUBDECK NAME IS A STRING AND A MANGLED ONE IS A NEW SUBDECK.** An intermediate build of the
    combined file wrote one note's `sub` as `Levels 7<U+FFFD><U+FFFD><U+FFFD>9` — three replacement characters where the
    en-dash should be — and the deck drew a phantom eighth level holding a single word. **Nothing throws,
    the note count is right, and the only symptom is a row nobody put there**; it was caught before it
    shipped, and no released deck has ever carried it (swept, all nine on main, zero replacement
    characters). So: **count the DISTINCT subs after a build and read the list**, rather than checking the
    note total — a count of notes cannot see it, and a count of subdecks only helps if you know what the
    number should be.
  · **EVERY WORD IS ONE NOTE WITH TWO CARDS** (Aug 2026, once the reverse-cards feature landed on main).
    Each deck used to write a word out twice, once per direction, and the two rows were identical field for
    field — the same characters, reading, character breakdown and three example sentences, which between
    them are nine tenths of a row. The eleven HSK 3.0 files were 44.7 MB and are 19.3. What matters more
    than the bytes is that a word is now one RECORD: a definition corrected or a better example found is
    corrected in both directions at once, where two rows drift with nothing to say so. Each direction keeps
    its own schedule, which is the point of a reverse card.
  · **THE SUBDECK AXIS WENT TO THE LEVEL, and that is what let HSK 3.0 become one deck.** The old combined
    files spent their one `sub` axis on the study DIRECTION — two subdecks, Chinese → English and English →
    Chinese — and that is exactly what the two templates now express, so the axis came free for the thing a
    learner actually works along. **A note's `sub` is per note, so direction can never be a `sub` again**
    while the two directions are one note; that was the trade, and it was worth making.
    **AND THEN THE DIRECTIONS CAME BACK AS ROWS WITHOUT COSTING THE FILE ANYTHING** (Aug 2026, on request —
    see "A DIRECTION IS A LEVEL BELOW THE SUBDECK" under community decks). The thing `sub` could not name,
    the TEMPLATE already does, so each of the nine subdecks now lists **Chinese → English** and **English →
    Chinese** as rows of its own. **The deck file did not change by a byte** — the two templates were always
    in its one type — which is the answer to the paragraph above: the halving stands and the directions are
    separable, because they were separated at the level where they actually differ. Adding the deck brings
    the nine levels and NOT their eighteen directions; a level already deals both ways, forward first.
  · **THE OLD "TOO BIG FOR ONE DECK" MEASUREMENT WAS RE-TAKEN RATHER THAN CARRIED FORWARD.** The 7–9 band
    shipped as five files because level 6 alone (3,554 rows, 7.4 MB) measured 3.6s to import and 2.7s to the
    first card. Measured again on the whole of 3.0 at 10,896 notes: **JSON.parse 81 ms, import 10.0s once,
    the Studio 3.2s, adding a subdeck 0.8s, home → first card 1.1s** — faster to a card than one level was,
    because the study path touches a subdeck rather than the deck. **A conclusion drawn from a measurement
    expires when the thing it measured changes**, and this one has since: the store was split in Aug 2026 so
    a deck's cards live one record per note, which moved the cost squarely onto the import — **the deck is
    visible in ~6.8s and fully written in ~19s, against 6.6s and 10.7s before** — and took it off every
    load after it (boot 501 ms → 213, 18.19 MB resident → 1.01). See the Persistence bullet under COMMUNITY
    DECKS for the whole table; the case for one file rather than five is only stronger.
  · **THE TWO NEW DECKS ARE DERIVED, NOT WRITTEN.** Candidates are CC-CEDICT entries not already carded in
    any HSK deck; whether one is an IDIOM is CC-CEDICT's own `(idiom)` marker; how common each is comes from
    the OpenSubtitles 2018 frequency list (hermitdave/FrequencyWords, CC BY-SA 4.0) and from counting the
    Tatoeba corpus. **The two measure different things and neither replaces the other**: the frequency list
    is SEGMENTED, so it counts a four-character idiom (which every segmenter treats as one token) and cannot
    see a free phrase like 对我来说 at all, while Tatoeba reads running text and can.
  · **WHAT COUNTS AS A PHRASE RATHER THAN A WORD is the hardest judgement in the two decks**, and the
    generous version of the rule was tried and measured and thrown away — see `.claude/`'s `phrasepick.js`
    for the whole of it. The short version: the test is on the entry's FIRST sense (奶油 is "cream" and
    carries "(coll.) effeminate" third), it is case-SENSITIVE (run blind it matched the "US" in "United
    States" and the "i" in "i.e."), a `(coll.)` marker is NOT a third test (it admits a colloquial WORD as
    readily as a phrase), and **length is no guide at all** — "a three-character headword is more often a
    construction" took the candidate list from 472 to 37,681, Chinese having an enormous stock of
    three-character nouns. Recall is stated rather than guessed: on a probe of thirty-six expressions a
    beginner meets, 24 are already carded in the HSK decks, 5 are not in CC-CEDICT, 2 are idioms, and the
    rule takes 4 of the remaining 5.
  · **THE STRUCTURE LINE IS A CAPTION, NOT A HEADING** (`.uc-exst`, Aug 2026, on request). The formula above
    each example sentence — "PRONOUN + MEASURE WORD + VERB + NOUN" — was set at 9.5px/600, which over an 18px
    sentence reads as a heading for it; that is the wrong way round, since the sentence is the thing and this
    only says what shape it is. It is 9px/400 now, with the marked term at 500 so a weight as well as the
    vermilion still finds it. **The CSS lives in `deckcore.js` and is COPIED into every built deck file**, so
    a change there does not reach a reader until the decks are rebuilt — or, as here, until each shipped
    deck's `meta.types.<id>.css` is patched to match. That patch was made as a string replacement on the raw
    JSON rather than by re-serialising it, which is what keeps the 20 MB file's diff to the one line it
    should be; all three Mandarin decks carried byte-identical CSS to `deckcore.js` beforehand, so the two
    are provably the same edit.
  · **THE THIRD TONE HAS TO BE ASKED FOR BY NAME** (`PINYIN_FONT` in `deckcore.js`; Aug 2026, on a bug
    report: "the letter ǒ appears larger than other pinyin letters"). The card inherits the site's body
    serif and **Newsreader — the default — has none of the ten pinyin characters at issue**: ǎ ǐ ǒ ǔ (third
    tone on a, i, o, u, but NOT ě, which it does have, and which is why one letter was named), ǖ ǘ ǚ ǜ, and
    ǹ ḿ. Measured in a browser against every family the stylesheet imports, not assumed.
    **THE QUIET PART IS WHY IT RENDERS AT ALL rather than as a blank**: Google Fonts declares Newsreader's
    latin-ext face with `unicode-range: U+0100-02BA, …`, which COVERS U+01D2 — **a unicode-range is a
    promise about the subset, not about the glyphs in it** — so the browser picks that face, finds nothing,
    and falls back per character to whatever last-resort font the operating system keeps, whose design size
    has nothing to do with the page.
    **THE OBVIOUS FIX DOES NOTHING, WHICH IS THE THING TO CARRY.** Fallback is per character, so appending a
    covering face after `var(--serif)` ought to leave every working letter alone and catch only these ten.
    It cannot: `--serif` is `"Newsreader", Georgia, "Times New Roman", serif`, so appending puts **a generic
    family in the MIDDLE of the list**, and a generic matches everything — the browser resolves the caron
    against the system default and never reaches the name after it. Measured on the rendered card before and
    after: identical ink height, 9px both ways. A `@font-face` with a `unicode-range` of exactly those ten
    codepoints is the textbook way to have both, and **a deck may not have one** — `cssScoped` drops
    `@font-face` from deck CSS deliberately, a src URL in a stranger's deck being a per-character call home.
    So the covering face goes FIRST, with the theme's serif behind it.
    **EB GARAMOND IS CHOSEN ON MEASUREMENT.** Of the thirteen imported families exactly four carry all ten —
    Cormorant Garamond, EB Garamond, Inter, Noto Sans SC — and **the two sans candidates are the wrong
    answer for this bug in particular**, Inter's x-height being 123% of Newsreader's and Noto Sans SC's
    125%: either would have swapped one oversized glyph for another. EB Garamond is 95%, is a serif, and is
    already in the single `@import` because the academy theme sets it, so it costs no new request and its
    latin-ext subset is fetched only by a reader who meets one of these characters.
    **IT IS ON THE THREE PINYIN RUNS AND NOT ON `.card`**, counted over the 11,532-note deck: 13,365 of the
    carons are in the character breakdown (`.uc-ptp`), 3,709 in the reading (`.uc-pinyin`), 145 in the
    measure word (`.uc-mwp`) — and **six in an English gloss**, all six the "chǔ — " reading printed at the
    head of a two-reading word. Setting the whole card would catch those six at the price of restyling every
    definition; they are left, and they are the one place this bug survives. **The site's own corpus has
    zero** of these characters, so `--serif` and `.tr-pin` are deliberately untouched.
  · **AN IDIOM MOSTLY HAS NO EXAMPLE SENTENCE, and that is the subject rather than a gap**: of 5,227
    non-syllabus idioms only 361 appear in the Tatoeba corpus even once, an idiom being literary and the
    corpus conversational. What stands in for it is CC-CEDICT's own lit./fig. gloss and the character
    breakdown, which for a chengyu is most of the explanation.
- `docs/units-plan.md` — **metric first, imperial in parentheses**: the rule, the one imperial-first figure in the whole
  corpus (fixed), and the 360 metric figures still to gain their equivalents. Not part of the site.
- `docs/audit-2026-08-08.md` — a whole-project sweep for bugs, obsolete code and inconsistency: what was fixed
  (the `check-style --fix` citation corruption above all), four planned batches (**A** stale translations,
  **B** content outside its own length bar, **C** the changelog drifting back into transcripts, **D** deck-title
  casing), the eager-payload measurement, and the suggestions that came out of it. **Its "where the site is
  strong" section is measured on purpose** — 4,028 citations all carrying a URL and an access label, clean data
  integrity, `PAGE_META` covering all 20 routes — so a later pass does not go "fixing" what is already right.
  Not part of the site.
- `docs/user-decks-plan.md` — the design plan for **community decks** (user-created decks, sharing,
  ratings, an optional per-deck glossary, and a later paid tier). Phases 0–1 have shipped; see the bullet
  in "How the app is wired". Not part of the site.
- `data.js` (~2.9 MB) — `window.CARD_DATA` and `window.COLLECTION_TREE`. **Currently 560 cards** (measured
  2026-08-15; this line said 99 for weeks and then 409 for days, so **count them rather than quoting it**:
  `node -e "global.window={};require('./data.js');console.log(window.CARD_DATA.length)"`) — **200 in World
  History** (`col-8`, scattered across the first subdecks of its 1000-slot plan), **305 in Ancient Greece**
  (`gr-001`…`gr-305`), **50 in Ancient Rome** (`rm-001`…`rm-050`) and **5 in Geography** — **each carrying its
  full pool of 3
  question phrasings** (`question` + 2 `questions` extras — **except a MAP CARD, which carries exactly one**,
  see the map-card bullet) **and a `difficulty` of 1–5** (all rated on
  2026-08-10; see the card-difficulty bullet under "How the app is wired") **and, on 14 of them, an
  `undatable: true`** (the terms Timeline must not ask a reader to place — see the bullet beside that one),
  **in ENGLISH ONLY: the per-card `i18n` blocks were removed on 2026-08-08, on
  request** — 2.06 MB, 58% of the file, that `MULTILANG = false` put beyond every reader's reach, and the
  file went 4.32 MB → 1.64 MB with them. `add-card.js` now DROPS a supplied `i18n` block with a warning and
  `test-i18n-lang.js` fails if one reappears, so the eager path cannot silently regain it; both collections are grown one card at a time (see "Generating cards & glossary
  entries" below). **The old single `wh-prehistory` deck and the empty `col-44`…`col-64` period decks
  are gone** (2026-08-04) — World History's tree is now the one in `docs/world-history-card-plan.md`,
  and card ids follow that plan's numbering. **`col-40` Ancient Rome gained its 7 decks and 25 leaf
  subdecks, `col-42` Russia its 9 decks and 29 leaf decks, and `col-43` India its 9 decks and 31 leaf
  subdecks, on 2026-08-06** from `docs/rome-card-plan.md`, `docs/russia-card-plan.md` and
  `docs/india-card-plan.md`, all empty; all three stay under "Coming soon" until their first card ships,
  since a collection with no cards is coming-soon whatever its `placeholder` says. **`egypt` is new — the
  collection itself was created on 2026-08-06** by `docs/egypt-card-plan.md`, with 9 decks and 26 leaf
  subdecks and a `COLL_THEME` row of its own. **`ww2` is new the same way — created on 2026-08-07** by
  `docs/ww2-card-plan.md`, with 8 decks and 30 leaf decks and its own `COLL_THEME` row; it and Egypt are
  the only two collections a plan has had to bring into existence. **`col-41` United States gained its 9
  decks and 33 leaf decks on 2026-08-07** from `docs/us-card-plan.md` — it was a leaf node with an empty
  `cardIds` and is now a branch, keeping its `total`, its `placeholder` and its nine translated titles.
  **`japan` is new the same day** from `docs/japan-card-plan.md`, with 9 decks and 34 leaf decks, its own
  `COLL_THEME` row and the first new `COLLECTION_NUMERALS` entry since China; it, Egypt and the Second
  World War are the three collections a plan has had to bring into existence. **`china` was the one
  collection that already had a tree**, and on the same day `docs/china-card-plan.md` made four changes to
  it — dropping the duplicate `col-9 Xin`, retitling `col-30 Jin` → `Jurchen Jin` and `col-2 Xia` →
  `Neolithic China and the Xia`, and adding the `cn-state` / `cn-belief` / `cn-culture` thematic decks —
  taking it to 7 decks and 39 leaf decks. Its `placeholder: true` was left alone by that plan and
  **cleared on request in Aug 2026**, once forty cards had shipped into `cn-myth`.
  **`geo-us` is new — the collection was created on 2026-08-15** by `docs/geography-card-plan.md`, with
  two leaf decks (`geo-us-states`, `geo-us-capitals`), a
  `COLL_THEME` hue and a `COLLECTION_ICON` compass rose of its own. **It shipped as a `geography` collection
  holding one deck called The United States and was FLATTENED on request in Aug 2026** ("Put a section
  directly below it titled Geography, and put there a collection titled United States, with the states and
  state capitals decks inside it"): Geography is now a heading on the Collections page — `COLLECTION_SECTION`
  in app.js, a declared table rather than a level in the tree — so the wrapper node was promoted to the
  collection rather than a third level being added under it, and a second country would be a collection
  beside this one. The card-bearing leaves keep their ids, so nobody's schedule moved; a reader who had
  added the old `geography` entry simply loses it, `activeEntryIds` filtering an id the tree no longer has.
  It is the fourth collection a plan has
  had to bring into existence, after Egypt, the Second World War and Japan — and the FIRST that ships with
  cards rather than empty: **five**, `geo-001`–`geo-004` and `geo-504`. Its cards carry two fields no other
  card has, **`map` and `facts`**, so `serializeCardData` and `revertCard` had to learn both — the
  documented whitelist trap, and the reason `test-map-cards.js` asserts them in the file rather than on the
  page. See the map-card bullet under "How the app is wired".
- `glossary.js` — `window.GLOSSARY` plus `window.GLOSSARY_DATES`, `GLOSSARY_TITLES`, `GLOSSARY_ALIASES`,
  `GLOSSARY_CASESENSITIVE`, `GLOSSARY_TAGS` (per-term category tags — the admin glossary's left-bar
  filter), `GLOSSARY_IMAGES` (per-term illustration, **771 of the 836 terms** since Aug 2026 — see the
  "Glossary image" bullet below and the picture-pass scripts in this map) and
  `GLOSSARY_SOURCES` (per-term citations — see the "Source footnotes" bullet).
  **A DATE LINE MAY RUN TO SEVERAL LINES** (`glossDatesHTML` / `glossDatesFlat`, Aug 2026, on request). It
  was written into the popup with `textContent`, so a term wanting a birth on one line and a death on the
  next had no way to say so — a typed `<br>` printed as the characters and a typed newline collapsed to a
  space. Two entry forms mean the same thing now, an explicit `<br>` and a plain newline, and the result
  goes through `sanitizeHTML` exactly as a description does, since the popup writes it with `innerHTML`.
  **`glossDatesFlat` is the single-line reading, and everything that is NOT the popup wants that one**: the
  "By date" sort's year parser (`glossStartYear`), the discovered-terms list (one row, one line), the
  `stripDupDates` comparison against a parenthetical in the prose, and the read-aloud text — none has
  anywhere to put a break and all would otherwise be handed markup. Both editors' date boxes are
  `<textarea>`s (`.af-glossdates`) so a plain Enter can be typed; `el.value` reads the same either way, so
  the Studio's `data-gf` wiring needed no change.
  **`add-sources.js` and `add-glossary.js` REBUILD this file from a fixed list of tables**, so a
  `window.GLOSSARY_*` table neither of them carries is silently dropped on the next content batch — which is
  what happened to `GLOSSARY_PLACES`/`GLOSSARY_MAP_COUNTRY` the day they were added. **Add a new table to
  both serializers in the same commit.**
  Trimmed to the single `Sima_Qian` template entry on 2026-07-23 and **regrown since to 401 terms**
  (every country in the world, plus prehistory/paleoanthropology vocabulary), one fully-formed entry at a time
  (description + date + tags + all 9 translations); the full pre-trim glossary (2,165 terms) and its partial
  translations are backed up in `.claude/backup/`.
- ~~`glossary-wikipedia.js`~~ — **REMOVED 2026-10-06, on request.** It `Object.assign`ed Wikipedia summaries onto
  `window.GLOSSARY` and had been an empty stub since the glossary was hand-written; its 2.4 MB fetch cache
  (`glossary-wikipedia.json`) and `fetch-glossary.js` went with it, because Cloudflare Pages served the cache
  (CC BY-SA text, uncredited) to anyone who guessed the URL.
- ~~`i18n/gloss-<lang>.js`~~ — **REMOVED 2026-08-08, on request**, together with the card `i18n` blocks: the
  site ships in English (`MULTILANG = false`) and the nine files were 3.1 MB of repo weight no reader could
  reach. `glossText()` falls back to the English, so every reader now sees the English glossary. **The
  machinery is deliberately intact** — `GLOSSARY_I18N`, the `glossI18nIngest` queue drain, `PRISTINE_GLOSS_I18N`,
  the per-language `glossaryI18n` overlay and `serializeGlossaryI18n` are all still there — so restoring the
  languages is a matter of putting the files back, not rebuilding the layout. What is NOT still there is the
  fetch: `loadLangData` no longer requests the bundle, because a bundle pointing at a deleted file is a 404
  per language (it was, for the hour between deleting the files and cutting that line, and `test-i18n-lang.js`
  is what caught it). `add-glossary.js` drops a `translations` block with a warning rather than recreating them.
- `i18n/ui-<lang>.js` — the site-chrome translation tables for one language (`window.I18N` exact strings /
  `I18N_RULES` regex patterns / `I18N_HTML` whole prose blocks, keyed by English source text) consumed by
  app.js's localisation engine. **Lazy** (bundle `uiI18n:<lang>`) — an English reader never fetches any of
  them. See the "Language picker + i18n" bullet below.
- `world.js` (~1.6 MB) — `window.WORLD_GEO`, country-border polygons (Natural Earth 110m, ~117k verts) for the
  Atlas globe.
- `us-states.js` (~600 KB) — `window.US_STATES = [ { n, a, c:[lon,lat], p:[rings] } ]`, the 50 US states and the
  District of Columbia (Natural Earth 10m admin-1), for the **map cards** in the Geography collection. `n` is the
  name a card's `map.key` addresses it by, `a` the postal abbreviation, `c` Natural Earth's own published label
  point (what the card centres on). Same SHAPE as `world.js`, so `startCardGlobe` draws a state with the code
  that draws a country. **Lazy** (bundle `usstates`), generated by `.claude/build-us-states.js`, never hand-edited.
  **It is traced TEN TIMES FINER than world.js (Douglas–Peucker 0.002, 3dp against 0.02, 2dp), and that is a
  decision rather than an oversight.** The first cut copied world.js's figures, on the reasoning that two traces
  drawn into one canvas should match — which is a rule about a WORLD map, and this is not one: world.js is seen at
  zoom 1–10 and a state card opens at whatever zoom frames its state, 79× for Rhode Island. At 0.02/2dp Rhode
  Island came out as **49 points** — Narragansett Bay three triangular spikes, Block Island a triangle — and
  nothing was WRONG with it, which is why no count could see it and it took looking at the card. The tolerance is
  derived from the card's own zoom ceiling instead (see the builder), and the disagreement with world.js's coarser
  shore is answered in the RENDERER, which fills the states as land. `test-map-cards.js` asserts a floor on the
  vertex count, so a re-coarsening fails there rather than shipping a hexagon.
- `uk.js` (~47 KB) — `window.UK_SUBUNITS = [ { n, p:[rings], c:[mask] } ]`, the UK's constituent countries (England,
  Scotland, Wales, Northern Ireland) + Ireland (the whole island, for the pre-1922 all-Ireland UK), from Natural Earth
  10m admin-0 **map subunits** (matched by `SU_A3`, since the NAME field abbreviates "Northern Ireland" → "N. Ireland").
  Built by `.claude/build-uk.js`. The `c` mask marks each edge `'0'` internal land border (England–Scotland, England–Wales —
  drawn light by `drawUKConstituents`) or `'1'` coast (the island edges + the UK–Ireland international border, left to
  `world.js`). Double-clicking the UK on the globe drills into the constituent under the cursor (see the Atlas section).
- `heightmap.js` (~3.5 MB) + `heightmap-ultra.js` (~8.9 MB) — `window.HEIGHTMAP` / `window.HEIGHTMAP_ULTRA = { w, h, lo, hi, png }`,
  the **global terrain-relief raster** as two LOD levels: a **base 6144×3072** (terrarium z=5) and a sharper **ultra 10240×5120**
  (terrarium z=6). Each is an equirectangular grayscale PNG (data-URI; pixel 0..255 → elevation `[lo,hi]` m) baked from the **AWS
  open Terrain Tiles** (the data behind tangrams.github.io/heightmapper) by `.claude/build-heightmap.js` (`node build-heightmap.js
  [Z] [OUTW] [OUTH] [outFile] [varName]` — key-free build-time tile fetch + a minimal zlib PNG codec, zero runtime deps).
  Both are **lazy-loaded** (NOT in `index.html`): enabling the **Heightmap** legend toggle (default off) loads the base via
  `loadHeightmap()`; the ultra loads only once zoomed past `HMULTRA_Z`. `drawHeightmap` reprojects the active level onto the globe
  over **land AND ocean floor (bathymetry)** — clipped only to the disk (cheap) — **blended with an `"overlay"` composite** (not a
  flat image paste) at strength `HM_OPACITY = 0.7`, so the grey relief **modulates the map's own colours** (lows/ocean-floor darken,
  peaks lighten; sea level = mid-grey 128 = neutral). Borders/rivers/cities still draw on top, **the same in every era** (physical
  layer, not in `PRESENT_ONLY`). The grey is
  baked into a **per-pixel alpha** that is **theme-aware**: on `body.night` it adds opacity to the DARK (ocean / low) end so the
  darks go darker over the dark map; on day it adds opacity to the BRIGHT (high-land) end so peaks go brighter — keeping the other
  end at the faint base. (So the ocean bathymetry is visible mainly on dark themes; tune via `aBase`/`aBoost`.) The reprojection
  buffer cap is **low while moving** (stays visible without lag — no blink) and **up to full canvas resolution when settled +
  zoomed in** (crispest the data allows at deep zoom); settled renders are cached. (Crisper-than-z=6 deepest-zoom detail would
  need runtime tile streaming, which would break the offline-first design and is imperceptible at this opacity, so it's not done.)
  An older `elevation.js`/three-globe attempt was replaced.
- `truefalse.js` (~56 KB) — `window.TRUEFALSE = [ { q, a, why, cat } ]`, the statement pool for the **True or False** home-page
  minigame (`a` is a boolean, `why` the explanation, `cat` the category). Generated and
  **adversarially fact-checked** for accuracy (`q` statement, `a` true|false, `why` reality).
  **CURRENTLY 130, AND IT IS NO LONGER A HISTORY POOL** (Aug 2026, on request: "add more possible questions.
  They needn't only be about history, but any science"). It was 79 historical myths and misconceptions; the
  51 added are physics, chemistry, astronomy, biology, earth science, mathematics and medicine, each written
  to the same shape — a statement a general reader would confidently answer, and a `why` that says what is
  actually the case. **The widening is a fact about the POOL and not about the game**, which never knew what
  its statements were about: nothing in `PAGES.truefalse` changed. Two rules for adding more: a statement
  must be settled rather than merely current (a guessing game cannot rest on a live scientific argument), and
  a misconception is worth more than a fact nobody would doubt — the point of the game is the surprise.
  **Not translated**; when translations resume they belong in `i18n/games-<lang>.js`, keyed by the English
  `q`, never inline (the `quotes.js` mistake: 27 KB → 312 KB for every visitor).
- `i18n/places-<lang>.js` — place names translated into one language (English name → local name): the
  countries in `world.js` plus the era territories and era capitals in `timeline.js`, **1,744 distinct names**.
  **Lazy** (bundle `placeI18n:<lang>`); the `after` hook `placeI18nIngest` drains `window.PLACE_I18N_IN` into
  `window.PLACE_I18N[englishName][lang]`, which **`placeName(n)`** reads. They live outside `world.js` /
  `timeline.js` because those are multi-megabyte geometry files. **`placeName` is called at CANVAS DRAW TIME**
  (`drawCountryNames`, `drawEraNames`, `drawCities`, `drawEraCities`) as well as in the DOM — the map labels are
  `ctx.fillText`, which the `localizeTree` walker can never reach, so this is the only route to translating them.
  Era names are localised **before** the two-line wrap, or the wrap measures the English. The Settings home
  picker localises only the option LABEL: the `value` stays the English name, since it keys `countryCenter()`
  and is stored in `S.settings.home`. Not routed through the I18N exact table, and for the same reason as
  `nodeTitle` — most of these names are also glossary terms and card answers. A file ships for every language
  so an untranslated one can't 404 on each page load.
  **Coverage — es 609 / fr 555 / de 547 / it 517 / nl 516 / ru 922 / ar 924 / zh 924 / ja 924.** The gap
  between the Latin and non-Latin counts is structural, not a backlog: **a name identical to the English is
  deliberately NOT written** (`placeName` falls back), so `Madrid` needs no Spanish row while every name needs
  a Russian one. Three things stay English on purpose and should not be "finished": the **~750 ethnonyms**
  among the era territories (Wiradjuri, Kwakwaka'wakw, Yukagir) — an endonym keeps its own form in every
  language; the uninhabited **banks, reefs, glaciers and military zones** (Bajo Nuevo Bank, Siachen Glacier);
  and the **obscure historical seats** (Bal Batsinâng, Danamombe, Xieng Dong Xieng Thong). None has an
  established form in Spanish or Japanese, and inventing a transliteration would be fabrication.
- `i18n/games-<lang>.js` — the two daily-game pools translated into one language, keyed by each item's
  **English `q`** (unique in both pools, and stable against reordering in a way an array index is not).
  **Lazy** (bundle `gamesI18n:<lang>`); the `after` hook `gamesI18nIngest` drains `window.GAMES_I18N_IN`
  into `GAMES_I18N[pool][englishQ][lang]`, which `tfLocalized()` / `quoteLocalized()` read. **These must
  NOT go inline into `truefalse.js` / `quotes.js`** — both are in the EAGER load path, and nine languages
  inline took `quotes.js` from 27 KB to 312 KB downloaded by every visitor to flip a card. `PAGES.truefalse`
  and `PAGES.whosaid` hold on a loading line (`gamesI18nPending`) until it lands so they never paint English
  and flip. Both pools are complete in all 9.
- `quotes.js` — `window.QUOTEGAME = [ { q, who, context, cat } ]`, the pool for the **Who said it?** home-page minigame (64 famous,
  well-documented quotations by distinct historical figures; `who` = the speaker, `context` = a 2-sentence explanation shown on
  reveal). **Adversarially fact-checked** for correct attribution (quote misattribution is rampant). The 4 answer options are the
  correct speaker + 3 other `who` names from the pool (all real people → plausible). Loaded before app.js (after `truefalse.js`).
  **`cat` IS REQUIRED ON A NEW ENTRY** (Aug 2026, on request): one of **philosophy / statecraft / science /
  reform / letters**, and it is what makes the three wrong options the same KIND of speaker as the right one
  (see the Picture round bullet under "How the app is wired" — the same request widened both games).
  Add to the five rather than coining a sixth unless a real family is missing: a category holding two people
  cannot supply three distractors and the game falls back to the whole pool, which is where it started.
- `whatyear.js` (~14 KB) — `window.WHATYEAR = [ { y, e } ]`, the pool for the **What year?** minigame: a year
  (negative for BCE) and a ONE-SENTENCE description of something that happened in it. **Currently 98 events
  across 15 years**, 1066 to 1989, each verified against a reference source when it was written.
  **The game drew from the CARDS until Aug 2026 and was moved off them on request**, for two reasons worth
  keeping. A card names a TERM where this game wants an EVENT — Timeline has the same mismatch and calls its
  terms "events" in its own prose. And the game needs FIVE things sharing one exact year, which a corpus of
  terms almost never supplies: of 409 cards only 19 years carried five, and once the minigames were narrowed
  to well-known terms (see the difficulty bullet under "How the app is wired") exactly **one** did — the game
  would have asked about c. 700 BCE every day for ever. **Timeline still draws from the cards and should**:
  it asks for an ORDER, which terms give perfectly well.
  Four rules for an entry, all forced by the game or by the rendering, and all in the file's own header:
  **no markup** (the clue list renders through `esc()`, so an `<i>` around a book title prints as the
  characters — this is the one place on the site where a title is not italicised, and it is a rendering fact
  rather than a change of house style); **it may not name its own year or a nearby one**, the year being the
  answer; **the dating is not in dispute**, since a guessing game cannot rest on a contested date; and **it
  is recognisable**, which is the same argument `card.difficulty` makes one file over — a round dealt cold
  has to be answerable cold. **A year needs at least `WY_EVENTS` (5) entries or it is skipped in silence**,
  and a sixth and seventh are not waste: the game draws five at random, so the extras are what stop a
  repeated year being a repeated puzzle. Eager, like the two pools it sits beside. **Not translated** —
  when translations resume it belongs in `i18n/games-<lang>.js` beside them, keyed by its English sentence,
  never inline (the `quotes.js` mistake: 27 KB → 312 KB for every visitor). Guarded by `test-difficulty.js`.
- `artefacts.js` — `window.ARTEFACTS = [ { id, name, rarity, date, origin, image?, desc, sources } ]`, the pool a
  level-up chest draws from (see THE RELIQUARY under "How the app is wired"). **Eager**, and it can stay
  eager because it is metadata only: a picture is a LINK, never an upload, exactly as a card's is, so an
  artefact costs a few hundred bytes however many are added. Every entry is a REAL object and the content
  rules are the cards' — nothing invented, five sentences, ~200 words (±10%), metric first with the
  imperial in brackets.
  **A DESCRIPTION ASSUMES NO CONTEXT AND NAMES WHAT IT MEANS** (Aug 2026, on a report that the Dressel 20
  said "the empire" without saying which). An artefact is dealt cold out of a chest, so a bare definite
  reference — *the empire*, *the dynasty*, *the war* — is a claim the reader has no way to resolve. **What
  makes the rule bearable is the `origin` field the plate prints directly under the name**: "The Roman
  empire", "The Inca empire", "Qing China", so a noun the origin already names needs no re-qualifying, and
  the rule is about the ones nothing on the plate settles. Swept over all 100 with a regex for a definite
  article before an entity word: 23 matched, every one read, and only TWO were genuinely bare. **Sweep
  rather than fixing the one that was reported.**
  **The `id` is permanent**: the reader's own inventory (`S.artefacts`) is keyed by
  it, so renaming one takes the artefact out of every collection that holds it, and the Admin editor locks
  the field once an artefact exists. Written and edited in **Admin → Artefacts**, which also hands the
  whole file back as a JS literal (`serializeArtefacts`); an `ADMIN_EDITS.artefacts` overlay sits over it,
  keyed by id, exactly as the daily quotes' does over `SHIPPED_QUOTES`.
  **Currently 100 — 4 legendary, 13 epic, 27 rare, 56 common** (98 added on 2026-08-08 on request, to the
  two the feature shipped with). **92 of the 100 carry a picture** since the Aug 2026 picture pass (see
  `.claude/search-images.js --artefacts` in the File map); the eight without are ones whose Commons
  candidates were reviewed and rejected as not being the object — `gladius` matches *Xiphias gladius*, the
  swordfish. That is a fact rather than a backlog: a `src` is somebody else's URL and a `credit` is
  required beside it, so an invented one would be a fabricated source holding up a real object, and the
  rarity-coloured placeholder is what the shape was designed for. **An artefact's image was three fields —
  `src`, `credit`, `alt`** — not the card's five, on the reasoning that the entry already carries the name,
  date, origin and five-sentence description, so `credit` was the only place the attribution could go and is
  written there in full, URL included. **IT IS FIVE SINCE AUG 2026, on request** ("some images don't contain
  titles or descriptions"): the plate's picture OPENS the site's fullscreen viewer, and with no `desc` all 99
  of them opened it with the object's name over a blank caption. They gained `title` and `desc`, and NEITHER
  composes anything — the title is the artefact's own name and the description is the `alt` this corpus
  already wrote plus the attribution `credit` already carries, re-punctuated (see `.claude/fix-image-text.js`).
  **FOUR places had to learn the two fields or the next write would strip them**: `artefactSanitize`,
  `serializeArtefacts`, `add-artefacts.js`'s own emitter and — found in Aug 2026, a fortnight after the other
  three — **`add-images.js`'s**, which is a FOURTH writer of this file and rewrites every artefact in it. One
  run to replace one picture silently stripped `title` and `desc` from all 99: nothing threw, no count could
  see it, and the only symptom was a caption bar that had gone blank again. **Ask which writers rewrite a file
  WHOLE before adding a field to it** — the ones that touch the entry you are editing are not the whole list.
  All four write the pair only where it exists, so an entry without them is byte-identical to what they
  always wrote, which is the check to run after touching any of them.
  **THE PLATE ITSELF NO LONGER PRINTS THE CREDIT** (`.ar-wcredit`, deleted Aug 2026 on request): the viewer
  carries it a tap away from the picture it belongs to, where on the plate it was a grey line under five
  sentences it is not about. **The field is still REQUIRED** — `add-artefacts.js` and Admin → Artefacts both
  refuse a `src` with no `credit`, and the viewer is what shows it — so this changes where the attribution
  is read, never whether it exists.
  A batch is added with `node .claude/add-artefacts.js <batch.json>`, which enforces the
  content rules the file's own header states (exactly five sentences, 180–220 words with the imperial
  conversion NOT charged against the budget, a bolded first mention, a credit on any picture, an id that
  is a fresh lowercase slug) and **rewrites the file in `serializeArtefacts`'s exact output format**, so a
  hand edit and the next Admin save cannot drift apart. Its imperial pattern is add-card.js's plus VOLUME
  (gallons, pints, quarts), which the card corpus never needed and a corpus of jars and cauldrons does.
  **AN ARTEFACT IS CITED, at `ARTEFACT_SRC_TARGET` (3) works** (Aug 2026, on request), each ending in the
  URL a reader can open and each pointed at by a `<sup class="fn" data-fn="N"></sup>` marker written EMPTY
  in the description — the card's apparatus exactly, so the numbering, the links, the access chips and the
  jump both ways all come free. Three sits between the glossary's two and a card's five because a
  description is five sentences. **It is a REFUSAL rather than a target the editor reports against**:
  `add-artefacts.js` and Admin → Artefacts both turn away an artefact under the bar, one with a citation
  carrying no URL, one whose description points at nothing, or one whose marker runs past the end of its
  list (`wireFootnotes` deletes those at render, so the claim silently loses its source). An artefact
  ALREADY in the file is cited with **`node .claude/add-artefact-sources.js <batch.json>`**, and the markers
  are placed by **`node .claude/mark-artefact-sources.js <plan.json> <batch.json>`** from a plan of
  `{ id: { sources, marks: { "<sentence>": [srcNums] } } }` — never by hand, which is how a marker ends up
  inside a tag or a sentence loses its full stop. That plan takes an optional `desc`, so a CORRECTION and
  its markers land in one diff where a source turns out not to bear the prose out.
  **ALL 100 ARE CITED** (batches 1–15, completed 2026-08-08); `docs/artefact-citation-plan.md` holds the
  batch table, the reachable-host survey the pass is built on, and its findings. **What keeps it true is
  the refusal, not the count** — a new artefact cannot be written below the bar — so re-run
  `.claude/test-artefacts.js` after any batch, since it reports coverage and re-checks every shipped list.
- `lang-decks.js` (~11 KB) — `window.LANG_DECKS = [ { lang, file, id, title, sub, notes, cards, subs?, tree?, flat?, bytes } ]`,
  the CATALOGUE of the language decks in `decks/`, which is what the Collections page's **Languages**
  section is drawn from (Aug 2026, on request: "ensure that all our language collections are visible on
  the Collections page in their own Languages section", and then "ensure the language collections are
  presented as official curated collections, with the same type of banners on the Collections page as the
  history collections … there should be one section titled Languages; it should contain one collection
  for each language; each collection should have all decks for that language inside it").
  Generated by `.claude/build-lang-decks.js`, **never hand-edited**. Eight things about it are decisions
  rather than plumbing.
  · **A LANGUAGE IS A COLLECTION AND CANNOT BE A TREE NODE, which is what the catalogue is FOR.** It is
    drawn with the curated banner — the same `.collection-row`, `.collection-deco` wash, `coll-ic` icon,
    title row and `deckProgMarkup` bar as Ancient Greece — and its decks are the curated tree's own
    `.node` rows inside its fold (`langCollectionsHTML` / `langCollectionHTML` / `langDeckRowHTML` /
    `wireLangDecks` in app.js, wired through `wireExpander` so the chevron and the entrance stagger
    cannot drift from the collections'). What it may NOT be is a real `COLLECTION_TREE` node: a tree
    node's cards live in `data.js`, which every visitor downloads before flipping a card, and these
    decks are 181 MB. **Its hues are in `COLL_THEME` under `lang-<slug>` keys**, and the id is BUILT from
    the language name by `langCollId` rather than written down, so a language added to the catalogue
    needs one row in `COLL_THEME` and nothing else. **SIX OF THE SEVEN ARE NAMED RATHER THAN MEASURED**
    (Aug 2026, on request: "make Mandarin red, Spanish orange, Portuguese green, German brown, Italian
    green, Indonesian red"). They were swept in CIELAB and handed out alphabetically, on the reasoning
    that a flag colour would be a claim — Spanish is not Spain's and French is spoken on five
    continents — and **that reasoning was overruled**, which is the site owner's call about their own
    shelf; French was not named and keeps the blue it was measured into. **WHAT IS STILL MEASURED IS
    WHICH red, orange, green and brown**: each was swept inside its own hue window AND inside the
    shelf's band (L 28–55, chroma 7–62), then taken greedily as far as possible from every hue already
    placed. The request puts two reds where China's vermilion and Russia's lacquer already sit and two
    greens where Egypt's malachite and Geography's olive do, so the clearances are tighter than the
    alphabetical sweep managed — the worst is **17.4** (Indonesian against Russia) against a tightest
    EXISTING pair of 12.9 (China against Russia), with the two reds clearing each other by 17.5 and the
    two greens by 24.8, so every one is still further from its neighbour than the closest pair the page
    already carries. **Nothing here is a flag**, and Mandarin's resemblance to the CHINA collection's
    vermilion is left rather than avoided: those two genuinely are about one place, and the kinship test
    forbids a false claim rather than a true one.
    **THE SEVEN SHARE ONE ICON** (`COLLECTION_ICON._lang`, a speech bubble), which is the one place they
    cannot match the history shelf: every curated icon says what its collection is ABOUT, and a language
    cannot be drawn — a letter needs a font where these are bare paths, and a flag or a landmark would
    be a claim about a NATION where the deck is for a language several nations speak.
    **AND THE BANNER CARRIES A `+` SINCE AUG 2026** (`data-langadd`, on request: "language collections
    should be able to be added as one complete package, the same way as History collections"). This bullet
    said the opposite for a fortnight and the reasoning was two halves, of which one had already expired:
    a curated collection's + adds its whole subtree, there is no study scope for "several community decks
    at once", **and Add used to mean DOWNLOAD**, so a language's + would have fetched 181 MB off one press.
    The split of Add from Download answered that half — pressing + writes entries into `S.active` and
    fetches nothing, so adding seven levels costs a reader exactly what adding one does — and the second
    half is answered by the entries themselves: what is added is not a scope over the collection but the
    DECK ROWS the shelf is drawing, each on its own account, which is what a curated collection's + does
    one level up. **THE ENTRY LIST IS CARRIED ON THE BUTTON** rather than re-derived when it is pressed, so
    the control and the rows under it can never disagree about what "the whole language" is — an unwrapped
    deck contributes its subdecks and a wrapped one contributes itself, judged once, where the shelf is
    built (a comma is safe as the separator, `uSubEntry` percent-encoding the path it carries) — and the
    button is **on only when EVERY deck of that language is**, so a language half added reads as not added
    and pressing it completes the set rather than undoing the half that is there. **The bar is honest on a
    deck that is not here yet**: the total is the catalogue's card count and the studied figure is summed
    over the decks actually installed, so an untouched language reads 0 of 23,064 rather than claiming a
    denominator it has no cards for.
  · **A DECK'S OWN SUBDECKS FOLD OPEN LIKE A COLLECTION'S** (`tree` / `langSubRowsHTML`, Aug 2026, on
    request: "when I open the Mandarin Chinese collection, I should see the 9 decks inside it, and any
    subdecks if there are, displayed in the same way as History decks and subdecks"). The catalogue
    carried a `subs` COUNT, which is all a one-line row needed and which a fold can draw nothing from, so
    the builder now emits the whole nested `tree` — a node is `{ n, c, k? }`, its count in CARDS for the
    reason the deck's own is, and a node exists for every PREFIX of a path a card names, which is the
    tree app.js derives at study time taken at build time from the same `::` paths. Four things about the
    rendering are decisions rather than plumbing.
    **A SUBDECK ROW IS THE CURATED `.node`, IN THE CURATED FOLD**, wired through the same `wireExpander`,
    so the chevron, the open class, the row's Enter/Space and the children's entrance stagger are the
    collections' own and cannot drift from them — which is the whole of what was asked for, and is why
    almost no CSS was needed (`.node.lang-sub` takes `.node`'s single-line box back, a subdeck having
    none of the two quiet lines a deck row carries).
    **A SUBDECK ROW MUST NEVER WEAR `.lang-deck`**: that class is how the page counts a language's
    DECKS, so a subdeck carrying it would inflate every tally silently (Spanish would read 21 for its
    seven levels and their fourteen directions). It wears `.lang-sub` instead, and `langRowHTML` decides
    which from its own `depth` argument rather than from where it was called.
    **IT DOES CARRY AN ADD, since Aug 2026** — it used to carry none, on the reasoning that a deck is ONE
    file and a subdeck has nothing of its own to fetch, which stopped being the objection the moment Add
    stopped fetching anything: a subdeck is a perfectly good STUDY SCOPE (`u:<deck>/<path>`), it is what
    a reader wanting HSK Level 3 and not the other eight actually means, and the file it needs is
    downloaded once from the row it then grows in Daily study.
    **A DECK WITH SUBDECKS BECOMES PRESSABLE AND ONE WITHOUT STAYS FLAT.** A row click on a branch
    toggles the fold and costs nothing; on a leaf it could only ever mean Add, i.e. a 21 MB download off
    a stray tap, so a deck with nothing inside it keeps the unpressable row it has always had.
    **AND A DIRECTION IS NOT DRAWN HERE.** A two-way deck's directions come from its card TYPE's
    templates, which the catalogue does not carry and could not honestly state, so what a reader sees on
    this shelf is the subdecks the deck's own cards name — the directions appear once the deck is on the
    device, under its row in the daily study, where `uEntryTemplates` can see them.
    `wireLangDecks` uses `:scope >` throughout for this: a deck's fold now sits INSIDE the collection's,
    so a loose descendant query would reach past its own row into the rows below it.
  · **A DECK ROW SAYS ITS SIZE AND ITS CARD COUNT UNDER ITS TITLE** (`.node-meta`, Aug 2026, on request:
    "language decks should say the card number and file size below their title, the same way history
    decks do"). The two figures were on the row's own line and are a quiet second line now, which is the
    shape a curated deck row already had — and the wording still differs from the history shelf's for the
    reason recorded above: a language deck's figure is what pressing Download will FETCH, where a curated
    deck's is what the reader already has.
  · **A DECK DOES NOT REPEAT ITS LANGUAGE'S NAME** (`langShortTitle`, Aug 2026, on request: "language
    decks do not need to name the language in their title, since its already mentioned in the collection
    name"). Every deck file titles itself "Spanish — DELE A1", which under a banner reading **Spanish** is
    the word said twice on every row. Three things about the trim, all of which are about not taking a
    word that is doing work. **It removes the LANGUAGE'S OWN NAME and the separator left dangling beside
    it**, never a word that merely looks like one. **A title that is ONLY the language is left alone** —
    trimmed it would be a row saying nothing — and the first letter is re-capitalised only where the trim
    took the first word off, so an acronym and a proper noun are left as the deck's author wrote them.
    And **a title naming only the shorter half of a two-word language keeps it**: `Mandarin Chinese` is
    stripped whole, where "Chinese" alone is a different claim. The trim is applied at DISPLAY and the
    catalogue keeps the full title, so a deck imported by hand still names its own language.
  · **A LANGUAGE GETS ITS OWN CONTAINER IN THE DAILY-STUDY LIST** (`langCtxId` / `isLangCtxId` /
    `langCtxName` / `langCtxHue`, Aug 2026, on request: "When i add only several decks from a collection
    to my active decks, they should still automatically appear grouped together in the active decks list
    under their respective collection, the same way they would if you added the whole deck"). Four things.
    **THE CURATED SIDE GETS THIS FREE and that is why nothing had to be built there**: a curated deck is a
    TREE NODE, so the list walks its ancestors and draws its collection above it as a quiet signpost
    whether or not that collection was ever added. A language is a row in a generated catalogue and has no
    ancestors, so its decks went into the top-level run flat — seven "A1" rows in a line with nothing to
    say which language each belonged to, which is exactly what a reader who added three levels of two
    languages met.
    **SO THE CONTAINER IS SYNTHESISED, AND IS DELIBERATELY NOT A GROUP HEADER.** A group is tappable,
    counted and studiable, and offering "study all of Spanish" from a row the reader never asked for is
    the `asGroup` rule's own objection one store over. It is the same CONTEXT row an unadded curated
    collection gets: a name, a hue and a chevron, claiming nothing.
    **THE ID CARRIES A COLON**, like `COTD_ENTRY` and `REVIEW_ENTRY`, so it can never collide with a node
    id (plain slugs) or with one of the reader's own decks (`u:`).
    **AND THE NAME IS RECOVERED FROM THE CATALOGUE rather than remembered as the id is minted** — the slug
    is lossy, and an id read back out of the reader's own order or off the page has to resolve whenever it
    is asked about rather than only during the render that made it, which is what `repaintReviewHues`
    needs, running long after. Its hue is `langCtxHue`, the same `COLL_THEME` row the banner wears, so the
    two pages cannot come to disagree about what colour a language is.
    **AND IT NOW READS AS A HEADER RATHER THAN AS A SIGNPOST** (`r.langhead` / `.dk-langhead` /
    `langCtxEntries`, Aug 2026, on a bug report: "the languages collection headers in the active decks
    section looks greyed out and lacks the colored numbers on the left"). It fell through to the quiet
    `context` template at the foot of that list, which paints `--paper-2` under a 14px `--ink-faint` title —
    right for an ancestor signpost the reader never chose, and wrong here: a language IS one of the
    reader's collections, drawn with the same banner as a curated one on the Collections page, so on this
    page it should read as a header rather than as a row apologising for itself. It takes the group
    header's wash (its `.deck-group` rules gained a `.dk-langhead` twin, **and so did the `body.night`
    pair** — `body.night .active-deck` is (0,2,1) and outranks a (0,2,0) rule whatever the source order,
    which is the trap `.active-deck.context` already records) plus the three coloured piles and the
    progress bar every other row carries.
    **WHICH IT CAN ONLY ANSWER FOR BECAUSE `entryCardIds` LEARNT TO UNION ITS MEMBERS** — a header stating
    figures the rows beneath it contradict is the one thing a container must not do. That branch reads
    `langCtxEntries(id)`, derived from `S.active` rather than from the map the render happens to be
    building, so it answers long after that render is over (`repaintReviewHues`' own requirement), and it
    carries the cycle guard every other container branch does. A pending deck contributes nothing and needs
    no special case: its own `entryCardIds` is already empty.
    **IT IS STILL NOT A GROUP**: no `data-review`, no `role`, no tab stop, because "study all of Spanish"
    is a scope the reader never asked for. The LOOK is what was reported, not the behaviour.
  · **A CATALOGUE EXISTS BECAUSE THE SHELF IS 181 MB.** Nothing on the site linked to a deck in `decks/`
    until this shipped — they are files a reader imports through the Studio — and a section that listed
    them by FETCHING them would cost the whole shelf to draw a list. What ships is the metadata, a few
    hundred bytes a deck; the deck file itself is fetched only when somebody presses **Download**. It is
    the Library's own arrangement (`BOOKS` eager so the shelf can paint, a book's text lazy).
  · **ADD AND DOWNLOAD ARE TWO PRESSES, AND THE SPLIT IS THE WHOLE OF WHY A DECK REACHES A SECOND DEVICE**
    (`entryPending` / `langCatalogById` / `langCatalogNode` / `langDeckDownload`; the `.dk-pending` row and
    its `[data-langdl]` button in `PAGES.home`. Aug 2026, on request: "Adding a deck from the collections
    page shouldn't download anything; it should merely move the decks to the active decks list, where a
    download button in the banner (with file size) can be clicked to download the deck's cards"). Add
    writes the entry into `S.active` and stops; Download fetches `decks/<file>`. **`S.active` is in
    `PROGRESS_FIELDS` and the cards are in IndexedDB**, so a deck added on the phone arrives on the laptop
    as a row with a Download button on it rather than as cards that turned up by themselves — which is the
    asymmetry the feature is built out of rather than a limitation worked around.
    **A PENDING ENTRY YIELDS NO CARDS, AND THAT NEARLY TOOK THE DOWNLOAD BUTTON AWAY.** `fresh` — the home
    page's first-run test — was `S.cards` empty **and** `activeCardIds()` empty, both of which are true of
    a reader whose only choice so far is a language deck they have not downloaded; the hero it draws HIDES
    the deck list, and with it the one control that can turn that entry into cards. `fresh` now also
    requires that no active entry is pending. It is the same failure the reset-progress clause beside it
    was written for, one step further along: **a state that is empty for a REASON is not a state that has
    never been used.**
    **THE FILE KEEPS ITS OWN DECK ID** — `uDeckImportText(text, false)` — which is what makes the whole
    thing join up: the entry written by Add on one device names `u:hsk30l1`, and an import that minted a
    fresh id would leave that entry pointing at nothing for ever, on every device but the one that
    downloaded it.
    **AND ONE PENDING ROW IS DRAWN PER FILE, NOT PER ENTRY.** A file may carry several entries, which is
    what the catalogue's `flat` unwrapping produces — Indonesian's three phrase groups and Portuguese's
    Expressions and Proverbs are each one file drawn as several rows — so a reader who adds all of one of
    those has several pending entries and one download. Rows each offering the same file are several
    answers to one question, so `emit` collapses them (`pendingSeen`) and names the row after the deck the
    file holds. Once it lands the entries draw their own rows in the ordinary way. (It bit hardest on
    Mandarin, whose nine levels were one 20.6 MB file until Aug 2026; they are nine files now and each
    pending row is its own, which is the same rule with nothing left to collapse.)
  · **A DECK ON THIS DEVICE IS NOT A DECK THIS READER HOLDS** (`DECK_OWN_KEY` / `deckOwnerKey` /
    `uDeckOwned` / `uDeckOwnedByAnyone` / `uDeckClaim` / `uDeckDisown` / `deckOwnBackfill` /
    `uDeckUnmountAll` / `communityRemount`; Aug 2026, on request: "Ensure that downloaded decks are only
    visible to the user who downloaded them (even on the same device)"). Community decks live in one
    IndexedDB store shared by every account that signs in on the device, so what separates them is a
    REGISTER — `folio_deck_own_v1`, account id → deck id → when — read by `communityBoot`, which mounts
    only what the current reader owns. Four things about it.
    **THE GATE IS ONE LINE AT THE MOUNT, and that is why nothing else had to be told.** `UDECKS` /
    `UCARDS` / `UGLOSS` are what every count, row, session and glossary scope reads, so a deck that never
    mounts is invisible everywhere without a single caller learning about ownership.
    **`guest` IS A KEY LIKE ANY OTHER**, so a reader who downloads decks before ever making an account
    keeps them and does not hand them to the first account that signs in there.
    **AN ABSENT REGISTER MEANS "EVERYTHING IS YOURS", ONCE.** `uDeckOwned` answers true while no register
    exists and `deckOwnBackfill` claims the whole store for whoever is here now, inside `communityBoot`
    and before the mount — because reading an unrecorded deck as nobody's would hide every deck a reader
    already had behind a re-download they never asked for.
    **AND A DECK YOU WROTE IN THE STUDIO IS CLAIMED BY `uDeckCreate` ITSELF**, which is the one path into
    `UDECKS` that does not go through `uDeckMount`: unclaimed, such a deck survives the session it was
    written in and is gone on the next load, mounted from nothing. `test-community.js` is what caught it.
  · **UNWRAPPING: A DECK FILE IS NOT ALWAYS A ROW** (`flat` in the catalogue, `langRowSpecs` /
    `langNodeSpecs` in app.js. Aug 2026, on request: "The Mandarin Chinese collection should only contain
    its nine subdecks, not the combined folder … i.e. unwrap them", and "for indonesian, unwrap
    'Indonesian Phrases and Expressions'"). A deck marked `flat` contributes its top-level subdecks as the
    language's own decks and draws no row for the file: for those the file is a container and nothing
    more, where for a DELE level the file IS the level and its two subdecks are directions of it.
    **THE TEST IS A HEURISTIC ON THE TITLES AND HAS TO BE**, since nothing else in a deck file
    distinguishes the two — a subdeck is a `sub` string either way, and the arrow is the only thing that
    says one of them means "the same words asked the other way round". So a top level carrying no `→` is
    unwrapped. **It catches THREE decks and not the two the request names**: Mandarin's nine levels,
    Indonesian's three phrase groups and, by the same rule, Portuguese's Expressions and Proverbs — which
    is the rule doing what it says rather than an oversight, and is recorded so it is not later read as
    one. A direction pair must stay wrapped, or the Spanish shelf would be seven identical pairs of
    "Spanish → English" rows with nothing to say which level each belongs to.
    **AND THE SIZE ON AN UNWRAPPED ROW IS THE WHOLE FILE'S**, so its title says so ("These decks are in one
    20.6 MB file — downloading any of them brings them all") rather than leaving nine rows reading 20.6 MB
    to be added up.
  · **IT IS EAGER, ON `artefacts.js`'s PRECEDENT AND MEASUREMENT.** The documented rule is that only the
    study-critical files load eagerly, and the documented exception is a metadata-only file: an artefact's
    picture is a LINK, so `artefacts.js` stays eager whatever is added to it, and the same holds here —
    9 KB raw against a 5.90 MB eager path is 0.15%. What being lazy would buy is that fraction; what it
    would cost is a placard and a reflow on every visit to one of the site's main pages, for a file that
    is already on disk. **Re-measure rather than assuming it stays small**: it grows by ~250 bytes a deck.
  · **EVERY FIGURE IS READ OFF THE DECK FILE IT DESCRIBES**, which is the whole reason it is generated: a
    row claiming 500 words over a deck that now holds 700 looks exactly like a row, and nothing on the
    page could report it. **`cards` is CARDS and not notes** — a deck may ask a word both ways from ONE
    note by giving its type two templates (HSK, CILS, DELF) or from TWO notes (DELE), so the count
    multiplies each note by its type's template count, which is what makes the two shapes comparable and
    what every other count on the site already means by "cards".
  · **THE LANGUAGE IS MATCHED FROM THE FILE NAME AGAINST A DECLARED LIST, AND AN UNMATCHED FILE IS AN
    ERROR.** The names follow no one pattern (`DELE-A1-Spanish`, `French-Phrases`,
    `Italian-Core-Vocabulary`, `Mandarin-HSK-3.0-Level-1`), so a rule about position drops three of them; what
    they all carry is the language's own name somewhere in the name. Matching TWO is an error too — a
    deck the catalogue could file under either is one nobody would find twice. **A new language is one
    row in `LANGS` plus its deck files**, and the build refuses rather than quietly leaving a file out.
  Currently **44 deck FILES across 7 languages** — French 7, German 6, Indonesian 8, Italian 8, Mandarin
  Chinese 1, Portuguese 7, Spanish 7 — **136,222 cards over 76,502 notes**, 181 MB. **A file is not a row
  since the unwrapping**: the shelf draws French 7, German 6, Indonesian 10, Italian 8, Mandarin 9,
  Portuguese 8, Spanish 7, and a collection's "N decks" counts ROWS. Count them rather than quoting
  either: `node .claude/build-lang-decks.js` prints the file tally on every run and
  `.claude/test-lang-decks.js` derives the row tally from the catalogue's own `flat` flags.
  **WHAT THEY DELIBERATELY DO NOT CARRY IS THE ADMIN GRIP**, and that is a gap rather than an oversight. A
  curated row's `libGripHTML` drags a TREE NODE and writes the new order into `ADMIN_EDITS`, the editor's
  overlay over `data.js`; a language row has no tree node behind it at all, and its order comes from
  `.claude/build-lang-decks.js`, which sorts by the level the exam names and is regenerated from `decks/`
  — so a dragged order would be thrown away by the next rebuild unless it were given a store of its own.
  That is a decision about where a language deck's order lives, so it is left for whoever wants it.
- `.claude/build-lang-decks.js` — the generator above: `node .claude/build-lang-decks.js`. Zero deps, reads
  `decks/*.folio-deck.json` and writes `lang-decks.js`. It sorts by language — **by total speakers, L1 + L2**
  (each row's `total`, Nov 2026, on request; `l1` is kept and is the fallback) — and then by the level the exam
  itself names (A1…C2, UKBI 1–7, HSK 1–6), with anything that is not a level — a phrase book, a core
  vocabulary — sorting last within its language, that being where a learner reaches it. **Re-run it after
  adding, rebuilding or removing a deck in `decks/`**, or the Languages section goes on offering the figures
  the deck used to have. Not part of the site.
  **The Active decks list follows the same order** (Nov 2026, on request): its languages' slots are refilled in
  `LANG_DECKS` order, as the curated collections' are in the Collections page's (`langsInOrder` in app.js), so a
  dragged or stale arrangement cannot reorder them.
- `changelog.js` — `window.CHANGELOG = [ { d:"YYYY-MM-DD", label?, t, items:[…] } ]`, the day-grouped release notes
  rendered as the **About** page's collapsible changelog (`PAGES.mission`, hash `#mission` — the nav tab is LABELLED
  "About" but the route/hash stay `mission`; section order: intro prose + forgetting-curve SVG → "How to use Folio"
  walkthrough + feature blurbs → FAQ (collapsible `.faq-item`s) → **beta feedback form** → changelog →
  credits/licenses). See the golden rule: append to today's entry on every ship, in ONE sentence.
  **A 0fr GRID ROW ONLY COLLAPSES A CHILD WHOSE OWN MINIMUM IS ZERO, AND PADDING COUNTS TOWARDS THAT
  MINIMUM** (Aug 2026, on a report from a phone: "collapsible sections don't collapse fully"). Both folds
  here are the standard `display:grid; grid-template-rows:0fr → 1fr` with `min-height:0` on the child — and
  the child was the padded `<ul>` / `<p>` itself, so a shut fold stayed ~16–18px tall and showed a CLIPPED
  LINE of its own first sentence through that padding. It reads as a fold that half-works, and it was true
  at every width; a phone is only where it was noticed. The fix is an unpadded wrapper (`.clog-in` /
  `.faq-in`, `overflow:hidden`) between the grid and the padded content: the wrapper is what the row sizes,
  and it really does go to 0. **Reach for the wrapper whenever a 0fr fold's content carries padding.**
  It also carries **`window.FOLIO_VERSION = { v, released }`** at the top — the shipped version, printed in the
  top-left corner of the home page by `versionLineHTML()` (see the golden rule above, and the bullet under
  "How the app is wired"). Nothing rewrites this file programmatically, so both are hand-edited together.
- `mission.js` — `window.MISSION = { title, paras:[…] }`, the About-page intro copy (raw HTML; **deliberately
  jargon-free and written at a low reading level — NO glossary auto-linking on this page**, `autoLinkGlossary` is not
  called). **Admins click the title or a paragraph on the page to edit it in place** (Esc cancels, Ctrl+Enter/blur
  saves): edits overlay via `ADMIN_EDITS.mission` (merged at render by `missionMerged()`, so undo/reload need no
  special handling) and bake back into this file through auto-save / "Save to project" / `folioSave.files`
  (`serializeMission`). The walkthrough / FAQ / forgetting-curve SVG are hardcoded in `PAGES.mission`, not in this
  file. **The About page is TTS-free**: no read-aloud button, and `openGlossWin` skips its play button + auto-read
  when `current.name === "mission"`.
- `lakes.js`, `rivers.js`, `water.js`, `ranges.js`, `admin1.js`, `cities.js` — extra
  Natural-Earth layers for the Atlas globe (lakes, rivers, water-body labels, mountain ranges,
  admin-1 borders, city pins); built by the `.claude/build-*.js` dev scripts. (A Forests layer
  was removed; `forests.js`/`build-forests.js` remain on disk but are no longer loaded or rendered.)
  The **Mountains layer was likewise removed** from the globe: its legend toggle + `wire("#rangesToggle",…)` are
  gone and `rangesOn` defaults `false` with no way to enable it, so `drawRanges` is never called. **`ranges.js` and
  `admin1.js` are no longer loaded by `index.html`** (~1.7 MB less per page load; `drawRanges`/`drawAdmin` remain as
  inert dead code over the empty fallbacks) — the files stay on disk for a future heightmap-style lazy revival.
  `lakes.js` = `window.LAKES` (**~302 major inland seas & lakes**, NE 10m), kept by `build-lakes.js` when
  `scalerank ≤ 4 OR area ≥ 0.1 deg² OR` a well-known name (a `FAMOUS` regex ensures the Alpine lakes,
  Dead Sea, rift lakes, etc.). **Outer rings only** (island holes dropped) so every lake fills solid — otherwise an
  island-heavy lake (e.g. Manicouagan) renders as a confusing thin "ring". Rendered as ocean-coloured fills on top of
  the land (present-day shape in every era), with **no shore stroke** — lakes are covered by the country fill and just
  re-filled as water, so inland seas & lakes read clean (no outline) on the 2026 map too, matching the historical maps
  (don't reintroduce the per-lake border stroke). The **Caspian Sea is NOT in this layer** — no country polygon covers
  it, so it shows through as ocean (its shore is still drawn as a coastline, same on present-day + historical). Rivers
  (`rivers.js`) are stroked in the **ocean colour** (`riverCol = ocean`) so they read as water continuous with the sea.
- `timeline.js` — `window.TIMELINE`, historical border *eras* for the globe timeline (past-year
  political maps, **borders only**). Starts empty; eras are added in **Edit → Timeline** (see
  "Generating timeline eras").
- `countries.js` — `window.COUNTRY_INFO`, a map of *lowercased country/territory name* → 5-sentence
  description, shown in the Atlas click popup. Covers present-day countries (`world.js`) **and** every
  historical-era territory (`timeline.js`); a missing entry just yields a "no description yet" fallback.
  **Regenerated (from the accurate source summaries) + adversarially fact-checked** so each is exactly **5 clean,
  general, TIMELESS sentences free of number-grid figures** (population/area/GDP live in the stat tiles, not the prose) —
  including the 20 former Wikipedia disambiguation stubs (Oyo Empire, Kong Empire, Kuba/Luba/Lunda, Vatican City, etc.),
  which were researched into real descriptions of the entity the map means. Don't reintroduce grid figures or year-pinned
  facts into these; keep them general (the per-year specifics belong in `country-years.js`).
- `country-stats.js` — `window.COUNTRY_STATS`, *lowercased country name* → `{ pop, area, gdp, gdppc }`
  present-day figures (Wikidata, formatted strings) for the popup's stat tiles, shown **at the present year**. It also holds
  `window.COUNTRY_STATS_YEARS`, *name* → `{ "<map-year>": { pop, area, gdp } }` — **year-specific** figures shown at a historical
  map-year (`countryStatsYear()`; GDP-per-capita computed at render). Missing → a long dash, never fabricated.
- `country-spans.js` — `window.COUNTRY_SPANS`, *lowercased state/iteration name* → the years that iteration existed
  (e.g. `"1815 – Present"`, `"1636 – 1912"`), shown in **thin grey under the popup title** (`countrySpan()`; missing → the line
  collapses). Keyed by the name as it appears on the map (present-day name, or the era iteration name). Grown per timeline year.
- `country-years.js` — `window.COUNTRY_YEARS`, *lowercased state name* → `{ "<year>": "<2–3 sentence
  description of that state in that map-year>" }`, for the popup's middle "year" column (`countryYear()`).
  Keyed by the name as it appears on each era's map (e.g. `british raj`, `ussr`, `france`) and the map-years
  (1900/1920/1938/1960/1994/2000/2010/present). Built by a verified generation pass; **only fact-checked
  entries are added — a missing one shows a dash, never a fabricated fact.**
- `country-sources.js` — `window.COUNTRY_SOURCES` (*lowercased place name* → `[citations]`, the works behind the
  general description) and `window.COUNTRY_YEAR_SOURCES` (*name* → `{ "<year>": [citations] }`, the works behind that
  map-year's paragraph). The panel merges the two into **one** numbered list, general first, de-duplicated. **Currently
  empty** — the UI and the pipeline ship, the citations do not (see "Source footnotes"). Written by
  `node .claude/add-country-sources.js <batch.json>`, which refuses a place name that is in neither `countries.js` nor
  `country-years.js` (a citation filed under a name the panel never looks up is a citation nobody will ever see).
- `fetch-glossary.js` — standalone Node helper, run manually, that backfills missing glossary
  terms from Wikipedia. Not loaded by the site.
- `.claude/fetch-place-coords.js` — writes `window.GLOSSARY_PLACES` (slug → `[lon, lat]`, fetched from each
  Wikipedia article's own published primary coordinate) and `window.GLOSSARY_MAP_COUNTRY` (slug → the name
  world.js uses) into glossary.js, so a glossary term can put itself on the Atlas. **One title per request** —
  batching looked economical and quietly lost most of them, because `prop=coordinates` paginates and a
  single-response reader records a handful and reports the rest as having no coordinate, which is
  indistinguishable from the truth. Rate-limited hard: it backs off and retries rather than recording a 429 as
  "no coordinate". Not part of the site.
- `.claude/build-us-states.js` — builds `us-states.js` from Natural Earth 10m admin-1: `node
  .claude/build-us-states.js [--refetch]`, caching the 40 MB source in `.claude/ne-cache/` (gitignored).
  Zero deps. It **asserts exactly 51 shapes and unique postal abbreviations** and re-parses the file it
  writes, on `add-card.js`'s discipline — a builder that quietly drops a state produces a card whose key
  names nothing, which paints an empty window and throws. Its header carries the tolerance arithmetic, which
  is the part worth reading before touching it: the figures are derived from the map card's own zoom ceiling
  and **must not be re-synced to world.js's**, which is where they started and which produced a 49-point
  Rhode Island. Filters on `adm0_a3 === "USA"` and `type_en === "State"`, plus DC by name — that last is a
  named exception because Natural Earth does not type it as a state and the layer would otherwise be 50.
  Not part of the site.
- `.claude/fetch-images.js` → `.claude/search-images.js` → `.claude/pick-images.js` → `.claude/add-images.js`
  — the four-step **picture pass** that put an illustration on 233 cards and 547 glossary terms (Aug 2026, on
  request; the site had exactly ONE picture before it). Standalone Node helpers, zero deps, resumable, cache
  in `.claude/image-cache/` (gitignored). Not part of the site. Read them in that order — each header carries
  what it found.
  · **THE BAR IS "FREE TO USE COMMERCIALLY", because Folio may sell premium accounts.** It began as public
    domain only, on the request's wording, and was **widened to CC BY and CC BY-SA on request** once the
    price of the narrow reading had been measured — 133 terms had a usable CC picture and no public-domain
    one. Two facts make the wider bar safe and both are worth knowing before anyone narrows it again.
    **Wikimedia Commons only accepts licences permitting commercial use AND derivatives**, so NC and ND are
    outside its scope entirely and the corpus is past the hard part before this pass starts (the NC/ND test
    in `licenceClass` is belt and braces, and finds nothing). And **share-alike does not reach the site**:
    CC BY-SA's copyleft binds ADAPTATIONS of the picture, while a page showing one beside prose is a
    COLLECTION — CC 4.0 says the licence "does not apply to the other parts of the Collection" — and
    resizing to a thumbnail is a format change rather than an adaptation. So a CC BY-SA illustration does
    not oblige Folio to license Folio under CC BY-SA and does not stand in the way of charging.
    **GFDL, the Free Art Licence and the one-off national open licences are still refused**: GFDL permits
    commercial use but wants its full text shipped with the work and a "transparent copy" made available,
    which a card frame cannot do, and the others would each need reading on their own terms for a few dozen
    files. **A CC FILE WHOSE AUTHOR CANNOT BE ESTABLISHED IS REFUSED TOO** (`attributableAuthor`) — naming
    the creator is the condition of the grant, not a courtesy, so "Unknown author" is a fine answer for a
    public-domain scan and no answer at all for a CC one. 501 files are dropped on that rule alone.
  · **THE CAPTION IS THE ATTRIBUTION.** A CC picture's `desc` ends "<Author>, <licence>, via Wikimedia
    Commons" and its `credit` is the Commons file page, which together carry creator, licence and source;
    a public-domain one says "Public domain, via Wikimedia Commons" and needs none of it. An ARTEFACT has
    no `desc` field (its entry already has name, date, origin and five sentences), so the whole attribution
    goes in `credit`, which renders as plain text — hence the URL is written into it rather than linked.
  · **THE LEAD IMAGE ALONE IS NOT ENOUGH.** Taking Wikipedia's `pageimages` gave 128 usable pictures out of
    836 terms; reading EVERY file on the article and ranking them gave 628, for the same number of requests.
    An article routinely illustrates a public-domain OBJECT with a modern copyrighted PHOTOGRAPH of it.
  · **`imlimit=max` IS A CAP ON THE WHOLE QUERY, NOT PER PAGE**, so batching twenty titles returns the first
    article's files and silently nothing for most of the rest — 221 terms came back "no-image" that way,
    France and Homo erectus among them. A truncation that reports as an absence is the worst shape a bug can
    take here. One title per request.
  · **`incategory:"PD-old-100"|incategory:…` RETURNS NOTHING AT ALL** — the OR form is not supported the way
    it looks, and it fails by matching zero rather than by erroring, so it reads as "Commons has no
    public-domain picture of the Venus of Willendorf". `haswbstatement:P6216=Q19652` is the working filter.
  · **THE MACHINE RANKS AND A READER CHOOSES.** The scorer is a name match and a name match is confidently
    wrong: the top candidate for `Jason_E._Lewis`, the palaeoanthropologist, was the official portrait of a
    United States congressman of the same name — public domain, high resolution, no watermark, wrong man.
    Every one of the 547 was read against its file name, its article and its Commons description before it
    shipped. The rejects are the other half of the work: `Polis` matched Governor Jared Polis, `Levallois`
    the Paris suburb, `Malia` the president's daughter, `Corinth` the painter Lovis Corinth, and
    `Eighth-century_revival` resolved through the search fallback to *Futurama*.
  · **A CAST IS NOT THE THING, and metadata cannot always tell you.** The best public-domain picture of the
    Venus of Willendorf is a white plaster cast on a mounting block with an accession number inked on it, and
    nothing in its Commons record says so — it was found by LOOKING at it. `--build` drops a file whose NAME
    or CATEGORIES say cast/replica while its caption does not (the description is deliberately not read:
    Hayes's biography mentions votes *cast*), and a labelled cast is kept, since in palaeoanthropology the
    originals are rarely photographed and "museum replica" in the caption is honest. **The residual risk is
    real**: a dozen were checked by eye, one was wrong, and it is the kind of error only a reader will find.
  · **ONE PICTURE MAY NOT STAND FOR TWO TERMS** — sibling terms share a Wikipedia article, so the same file
    ranks top for all of them, and a reader meeting the identical photograph under "Minoan civilisation" and
    "Minoan trade with Egypt" learns that Folio is guessing. First claimant keeps it.
  · **A CARD TAKES ITS ANSWER TERM'S PICTURE**, which is not a shortcut: the pairing rule already says every
    card ships with a glossary entry for its own answer, so the term IS the card's subject. 394 of the 409
    cards resolve to a term.
  · **A COUNTRY TAKES ITS FLAG** (178 of them, plus Ireland by hand, whose article is the island). The
    alternative is a photograph, and a photograph of a country is a photograph of one thing in it — the top
    public-domain candidate for Georgia was a US Navy destroyer visiting Batumi and for Tanzania a giraffe.
    An SVG flag is unambiguous, public domain everywhere, watermark-free and sharp at any zoom.
  · **THE THREE TEXT FIELDS COME FROM THREE PLACES**: `title` is the TERM (what the picture is of), `alt` is
    the cleaned FILE NAME (what the picture shows), `desc` is Commons' own English description — never a
    sentence composed here, since a composed sentence about somebody else's photograph is a fabricated fact.
    Every `desc` ends with the licence and "via Wikimedia Commons", so the corpus states its own copyright
    status where the reader can see it.
  · **`src` is the 1600px rendering for a raster and the original for an SVG.** The card frame caps at 680
    CSS px, so that is high-resolution with room to open fullscreen, and it spares the reader a 40 MB scan.
  · **A REVIEWED PICK IS FROZEN BY FILE NAME, NEVER BY INDEX** (`chosen-0-frozen.json`). The review lists
    record an index into a RANKED candidate list, and widening the licence bar re-ranked every one of them
    — so the second pass would have silently swapped the picture on terms already reviewed and shipped.
    The shipped choices are resolved back to their `File:` titles from `glossary.js` and frozen; only a
    list reviewed against the CURRENT ranking may stay an index. `chosen-0-frozen.json` also sorts first,
    which matters because the first claimant of a file keeps it — and note that `chosen-10` sorts before
    `chosen-2`.
  · **ARTEFACTS HAVE NO ARTICLE TO WALK**, so they are searched by name (`search-images.js --artefacts`),
    first for public domain and then `--wide` for CC. Half their names are a KIND rather than a thing
    ("Flint scraper", "Roman gold aureus"), which cuts both ways: a kind is hard to search and almost
    impossible to get wrong, a named object is easy to search and easy to get wrong by finding a replica —
    the top hit for the Portland Vase is the Wedgwood copy and for the Mask of Agamemnon an electrotype.
    Both were caught by eye. `gladius` matched *Xiphias gladius*, the swordfish, in both sweeps.
  · **A HAND-WRITTEN QUERY IS THE LAST RESORT AND IT HAS TO EXIST** (`search-images.js --queries=<file>`,
    a `{ "<key>": "<query>" }` map whose results are cached under a `|q` suffix). The automatic query is
    the subject's own NAME, and a name is sometimes the worst search term there is: CirrusSearch ANDs its
    terms, so "Roman bronze as" matches nothing at all, and "Gladius" matches *Xiphias gladius*. What works
    is naming the thing the way a MUSEUM catalogues it — "Roman sword Mainz", "Kangxi Tongbao", "Post
    Medieval pewter spoon" — and that is a judgement no rule makes. Seven of the eight artefacts the two
    automatic sweeps could not serve went through on one hand-written query each.
  · **A CAPTION IN A SCRIPT THE READER CANNOT READ IS NOT A CAPTION.** Where the uploader wrote the
    description only in their own language there is no English part for `englishPart` to take, and the raw
    text arrives under an English term as a line of Belarusian or Arabic; translating it here would be
    composing a sentence about somebody else's photograph, which is the one thing this pipeline must not
    do. So the description is dropped and the cleaned FILE NAME carries the caption — and where the file
    name is in that script too, the pick is dropped outright, since `alt` is the one field that exists for
    the reader who cannot see the picture at all.
  · **THE HAND-WRITTEN QUERY IS WHERE THE LAST THIRD CAME FROM, and it needs a `--tag`.** Four rounds of
    them took the glossary from 684 to 771: the automatic sweep had already been run over every one of
    those terms and found nothing usable, and naming the subject the way a museum or an excavation report
    names it found a picture for a third of them (`Acragas` → "Temple of Concordia Agrigento",
    `Mycenaean_road_network` → "Arkadiko Mycenaean bridge", `Ledi-Geraru` → "LD 350-1 mandible"). **A
    second round for the same subject needs `--tag=q2`**, because `searchTerms` skips a key already in the
    cache — which is what makes the whole pass resumable, and which means a better query re-run under the
    same key does nothing at all, silently, and reads as the better query having found no more than the
    worse one.
  · Coverage today: **771 of 836 glossary terms, 360 of 409 cards, 99 of 100 artefacts.** The 65 terms
    still without one are not a backlog: **41 are ABSTRACT** — Greek institutional vocabulary (`Apella`,
    `Gerousia`, `Phratry`, `Synoecism`, `Xenia`), the Linear B titles (`Lawagetas`, `Qa-si-re-u`), the
    chronozones (`Boreal`, `Atlantic_period`, `Chronozone`) and the theories (`Cooking_hypothesis`,
    `Mosaic_evolution`, `Southern_dispersal_route`) — and **10 are living or recent scholars** with no
    freely licensed portrait (`Sonia_Harmand`, `Mark_Collard`, `Todd_Whitelaw`). The remaining 14 are
    places and cultures Commons genuinely does not illustrate freely (`Madjedbebe`, `Nyayanga`,
    `Wonderwerk_Cave`, `Al_Mina`, the Ahrensburg, Bromme and Pitted Ware cultures — the last three
    photographed only in Swedish and Danish museum uploads whose file names and captions are in those
    languages, which the Latin-script rule above refuses). **Say which of those a later attempt is for**:
    a term with no picture because none exists is finished, and a term with no picture because the caption
    was unreadable is not. The one artefact without a picture is the Lord of Sipán's turquoise ear
    ornaments: Commons holds no free photograph of them at all.
  · **A CARD'S ANSWER IS OFTEN THE PLURAL OF ITS TERM, and matching only the exact surface loses the
    picture the pairing rule already paid for.** "Denisovans", "Mesara tholos tombs", "bronze tripod
    cauldrons" and `Lucy` (whose key is `Lucy_(Australopithecus)`) all resolve now — the site's own
    auto-linker pluralises a key when it scans prose, and this is that rule read backwards. A COMPOUND
    answer is deliberately not resolved to its head noun: "Euboean trade" is not Euboea and "Chalcis and
    Eretria" is neither of them. Those **8 cards are reported by name** at the end of a build rather than
    passed over, since an answer naming no term is a break in the card→glossary pairing rule and this is
    where it shows up first.
  · **A NEW ITEM NO LONGER WAITS FOR A SWEEP.** This pipeline is a BATCH over the whole corpus, which is
    the right shape for 836 terms at once and the wrong shape for the one term written this morning — it
    is how the corpus went from one picture to several hundred in a day and then began drifting out of
    date the next. `.claude/suggest-image.js` is the single-item version, and `add-card.js`,
    `add-glossary.js` and `add-artefacts.js` each call it at the end of a successful add.
- `.claude/fix-image-text.js` — the repair pass over the words that travel WITH a picture (Aug 2026, on
  request: "some images don't contain titles or descriptions, and some of those that do contain grammatical
  errors or spelling mistakes"). A picture's caption is ASSEMBLED rather than written — Commons' own English
  description where there is one, the cleaned FILE NAME where there is not, plus the attribution the licence
  requires — and that leaves residue a reader meets in the viewer's caption bar. Run it after a picture batch;
  it is IDEMPOTENT for cards and the glossary (the hand-checked table is keyed on the exact text as it ships,
  so an entry that has already been applied is REPORTED rather than silently doing nothing) and skips an
  artefact that already has its two fields. Four things it settled:
  · **AN ATTRIBUTION IS NOT A DESCRIPTION, and 56 captions were only that** — "Michael Gunther, CC BY-SA 4.0,
    via Wikimedia Commons." and nothing else, where Commons carried no usable English and the file name
    cleaned down to nothing. The repair composes NOTHING: those pictures already carry a full hand-written
    `alt`, which is a description of the picture by definition, so the alt is PROMOTED to the caption.
  · **A COLON IS NOT PUNCTUATION TO BE TIDIED.** The first cut spaced out every `,;:` with nothing after it,
    which turned every URL in the corpus into "http: //", every wiki namespace into "en: William" and an
    aspect ratio into "1.7477: 1". It is the one mark here as often structural as grammatical, and it is left
    alone in both directions.
  · **THE ELLIPSIS HAS TO BE NORMALISED BEFORE THE DOUBLED STOP**, or `\.{2}` eats the tail of one and leaves
    a caption ending in two dots — the rule that exists to fix "12 by 19 cm.." breaking the truncation mark
    that `pick-images.js` puts on a caption it cut at 300 characters.
  · **AND THE HAND-CHECKED TABLE IS THE HONEST HALF.** A mechanical rule cannot know that "MeadowcroftPA" is
    a rockshelter in Pennsylvania, that "afarensisIMG 2930" is a camera number welded to a species, or that a
    flag file's caption is the SVG author's construction notes rather than anything about the flag. 35
    captions and 9 alts are read by hand, each entry recording what the file name actually said. Not part of
    the site.
- `.claude/suggest-image.js` — the SINGLE-ITEM half of that pass, and the reason the corpus should not
  drift out of date again: `add-card.js`, `add-glossary.js` and `add-artefacts.js` each call
  `report(kind, key, subject)` at the end of a successful add, so a new card, term or artefact looks for
  its picture the moment it is written, exactly as it ships with its own citations. It **suggests and
  never installs** — the candidate list is a name match, and a name match is confidently wrong in a way
  nothing downstream can catch (the top public-domain hit for `Jason_E._Lewis`, the palaeoanthropologist,
  is a United States congressman of the same name), so it prints candidates, their licences, their sizes
  and their Commons pages, and a person picks. It applies the same last-gate bar `pick-images.js --build`
  applies, so a candidate it shows is one that could actually ship. It is **best-effort and never fatal**:
  it runs after the content has been written and it needs the network, so a failure prints one line and
  leaves the exit status alone — a content tool must not start failing because Commons is slow.
  `--no-image` skips it. Run it directly with `node .claude/suggest-image.js "<subject>" [--slug=<key>]`.
  Not part of the site.
- `.claude/caple/` — the generator behind the six `decks/CAPLE-<level>-Portuguese.folio-deck.json`
  files, **all six CEFR levels** (A1: 498 notes / 996 cards, 1.8 MB; A2: 500 / 1,000, 2.0 MB;
  B1: 998 / 1,996, 3.4 MB; B2: 1,400 / 2,800, 4.1 MB; C1: 999 / 1,998, 3.0 MB; C2: 700 / 1,400,
  2.0 MB) **and, since Aug 2026, a seventh deck that is not a level**
  (`decks/Portuguese-Phrases-and-Expressions.folio-deck.json`; 1,342 notes / 2,684 cards, 2.2 MB),
  community decks rather than site content:
  `python3 .claude/caple/run.py [--level c2] [--no-fetch] [--variety-check]`. Seven stages, run by
  `run.py`, caching its corpora in `.claude/caple-cache/` (~750 MB, gitignored). PYTHON, like
  `.claude/dele/` and `.claude/goethe/` and for the same reason: a further level is a re-run against
  the next inventory rather than a rebuild. **ONE LEVEL PER RUN** (`caple_level` reads the level once,
  at import), and a level is taught on top of the ones below it, read out of the SHIPPED deck files —
  the DELE and Goethe arrangement exactly. It takes the **Goethe SHAPE** rather than the DELE one: one
  note with two card templates, so a corrected gloss is corrected both ways at once and each direction
  still keeps a schedule of its own.
  · **EVERY HAND EDIT IS IN A RECORD, EVERY NOTE ID IS PINNED AND A1 AND THE PHRASES HAVE AN ORDER (Nov
    2026, "The Portuguese beginner pass" below).** A rebuild is `run.py --level <x>` → `paradigm-fix.js` →
    `portuguese-fix.js` → `build-portuguese-sounds.js` → `.claude/build-lang-decks.js`. `portuguese-fix.js`
    applies `portuguese-fixes.json` (the 48 cards A1 gains, the cards a higher deck gives up, the repaired
    meanings, the sentences taken off), puts back each note's pinned number (`portuguese-ids.json`: the
    generator numbers by position and the Update press merges progress by id), applies
    `portuguese-order.json` and recounts every figure the descriptions state. The figures at the head of
    this entry are the generator's; the decks now hold 534, 497, 997, 1,386, 999, 698 and 1,332 notes, and
    an eighth deck, `Portuguese — Sounds and spelling`, is not built here. 📖 `.claude/decks/README.md`
    "The Portuguese decks" has the table of files.
  · **THE PHRASES DECK IS THE SEVENTH AND IT IS NOT A CEFR LEVEL** (`--level phr`; `parse_phrases.py`,
    and `PHRASES` / `SUBS` / `headwords_below` in `caple_level.py`. Aug 2026, on request: "add a deck
    with common phrases and expressions"). **It is the Mandarin set's own arrangement** — that deck
    teaches the seven HSK levels and then two subdecks carry Phrases and Idioms, "the two the syllabus
    leaves out" — and the reason is the same here: a Referencial level is an inventory of WORDS, so a
    set expression reaches those decks only where the inventory happens to name one, and what the six
    between them teach is **17 of the 1,342 this pool holds**. Eight things are decisions rather than
    plumbing.
    **IT REUSES EVERY STAGE THAT IS ABOUT PORTUGUESE AND REPLACES THE FOUR THAT ARE ABOUT THE
    REFERENCIAL.** `examples.py` and `build_deck.py` are the same code with the same European filters
    and the same card type; `parse_phrases.py` stands in for parse_referencial + supplement +
    extract_kaikki + select, because none of the cascade those run applies when the pool IS the deck —
    that cascade exists to stop the closed classes competing with nouns on raw frequency while choosing
    500 words from several thousand, and here nothing is being chosen.
    **WHAT COUNTS AS AN EXPRESSION IS TWO TESTS, and each misses what the other catches**: a part of
    speech only a phrase can have (`phrase`, `proverb`, `prep_phrase`, `intj`) OR an `idiomatic` tag on
    any sense. `de vez em quando` is an ADVERB and `pão e circo` a NOUN, so the POS test alone loses
    both; `não sei` and `com certeza` are filed as phrases and carry no tag, so the tag alone loses
    those. **What the pair keeps OUT is the point** — `cartão de crédito`, `fim de semana` and `banda
    desenhada` are all in the dump, all multi-word, and none is in this deck, being nouns that happen
    to be spelled with a space.
    **THE ORDER IS THE CORPUS COUNT, and it has to be**: hermitdave's frequency lists are SEGMENTED, so
    `de vez em quando` appears in them as four ordinary words and the phrase has no rank at all.
    `select.py` solves that for the handful of phrases in a word deck by counting them in Tatoeba and
    calibrating onto the subtitle scale through the single words that carry both; here every entry is a
    phrase, there is nothing to calibrate against, and the calibration would be monotone in the count
    anyway. **Counted on WORD BOUNDARIES** — the pipeline's own `poder com` / `poder comprar` fault,
    worth more here because a short phrase is common: `a par` matches 7,847 times as a substring
    (almost all `a parte` and `a partir`) and 21 on boundaries.
    **715 OF THE 1,342 ARE IN NO CORPUS AT ALL, and that is the subject rather than a gap** — an idiom
    is literary where a sentence-pair corpus is conversational, and the Mandarin deck records exactly
    the same of its chengyu (361 of 5,227 appear even once). Stated in the deck's own description and
    NOT repaired by truncating to what the corpus can rank, which would let the corpus choose the
    syllabus — the DELE pipeline's own finding.
    **THE BRAZIL FILTER IS ENTRY-LEVEL HERE where the word decks demote a SENSE**, and the difference
    follows from what is being taught: a word usually means the same thing on both sides of the
    Atlantic and differs in one sense, so the sense is demoted and the word ships, while an idiom is
    the whole of what is being taught and one whose every recorded meaning is marked Brazil is not said
    in Portugal at all. **178 go that way — much the largest filter here**, which is what a corpus of
    idioms should look like, set expressions being the most regionally divided part of a language.
    **…AND THE TAG CANNOT SEE AN EXPRESSION THAT IS BRAZILIAN IN ITS WORDS**, which is a second filter
    and was nearly missed: `a grama do vizinho é sempre mais verde` is filed as Portuguese generally,
    so nothing marks it, and in Portugal a lawn is `relva` while a `grama` is a gram. The first hand
    table was swept with **the seven shibboleth PAIRS `run.py` checks the corpora with**, and every
    leak turned on a word outside that list — so the sweep is now against the **whole frequency list**
    (`variety_report`, printed on every run) and the table names **15**. **THE LINE IS ZERO EUROPEAN
    HITS**: a word common in Brazil and wholly absent from a European list of the same size is a
    variety marker rather than a rarity, and that took nine (`sumiço`, `mané`, `eita`, `cê`, `capim`,
    `pingando`, `oras`, and `cômico`, which is a SPELLING — Wiktionary's own `cómico` entry glosses
    itself "European Portuguese standard spelling of cômico"). The rest were read: `grama` at 9.5×
    against `relva`'s 0.23, `fumaça` 16.7× against Portugal's `fumo`, `paletó` 19.4×.
    **AND THE REST IS REPORTED AND LEFT, WHICH IS `select.py`'S OWN RULE.** 78 shipped phrases still
    carry a word said ≥8× more often in Brazil and taking them wholesale would cost more than it
    saved: `em suma` is flagged for the coincidence of `suma` and `grão a grão enche a galinha o papo`
    for `papo`, both of them Portugal's own, and they sit in the same band as the real Brazilianisms
    (`tô ligado`, four on `botar`, `chutar o balde`). **Read the report, do not automate it.**
    **AND `headwords_below` IS A SECOND FUNCTION RATHER THAN A WIDER `words_below` — BUT IT RETURNS
    BOTH FORMS, AND SHIPPED RETURNING ONE.** A level asks "is this WORD already taught?" and strips a
    leading article, so `a distância` goes into its exclusion set as `distância`; this deck asks "is
    this PHRASE already taught?", and the two answers differ at BOTH ends. Keeping the unstripped form
    is what saves the adverbial locutions (`a par`, `a seco`, `a pé`), which stripped would enter as
    `par`, `seco` and `pé` and match nothing. Keeping the STRIPPED form is what was missing: **a noun
    is keyed WITH its article**, so C1's `o peso morto` never matched the candidate `peso morto` and
    the deck taught one lexeme twice under one gloss. A noun's article there is the deck's own
    typography — it is what colours the gender — and no part of the headword. Widening the shared
    `words_below` is still refused: it would drop six adverbial locutions from C1 and C2, which ship
    correctly. Widening THIS one is safe because only `parse_phrases` imports it, and measured over
    the pool the union excludes exactly one phrase the old rule kept — that duplicate.
    **TWO SUBDECKS, READ AND NOT GUESSED**: Wiktionary files a proverb under a part of speech of its
    own, so **Expressions (1,127)** and **Proverbs (215)** are split on the record rather than on the
    shape of the words. `build_deck.py` writes the `sub` string; the deck's subdecks are the distinct
    values its cards name, which is what makes them cost the file nothing.
    **A BOUNDARY MATCH FINDS THE WORDS AND NOT ALWAYS THE EXPRESSION**, which is `poder com` /
    `poder comprar` one level deeper — there the boundary rule fixed it, and here the boundaries are
    already right. `que foi` is the exclamation "what's the matter?" and also the two words in `a
    primeira vez que foi preso`, so the card came up glossed as an interjection over three sentences
    in which it is a relative clause: **teaching the wrong thing rather than nothing**, which is worse
    than an empty fold. **What separates them is the ENGLISH** — `reflexives.py`'s own answer to the
    same question, where `KEYWORDS` requires the translation to carry a word the reflexive means — and
    here the keyword set is free, being the entry's own gloss. It is scored as a **PREFERENCE and not
    a filter**: an idiom translates loosely (`bater as botas` is "to kick the bucket" and its sentence
    may say "he died"), so a hard test would drop good sentences to remove bad ones. Measured on the
    pool as it then stood, it took the mismatches from 149 of 445 to 108, and `que foi` now opens on
    "Que foi que eu fiz de errado?".
    The rest is stated in the deck's own description rather than repaired. **Gated on `PHRASES`** for
    the ordinary reason: it changes which sentence is chosen, so ungated it would re-pick examples
    across all six word decks for a problem those decks barely have, their entries being single words
    where an inflected form is its own evidence of which word it is.
    **AND THE BOLDER MATCHED AGAINST ALREADY-ESCAPED TEXT**, found by the same assertion that caught
    `poder com` (a card with examples must have a bolded term in them): the pattern is built from the
    raw form and was applied to `esc(pt)`, so a form carrying an escapable character matched nothing
    and its sentences shipped with no bold at all. **One form on the whole shelf does** —
    `tempestade em copo d'água`, whose apostrophe becomes `&#x27;` — which is why it went unseen and
    why the fix is provably inert on the six: swept over every level's examples, no other form
    contains `'`, `&`, `<` or `>`. Matched on the raw sentence and escaped afterwards now.
    **ITS LOUDEST FAULT WAS TWO MISSING KEYS IN `POS_NAME`** — `recs_of` keeps a record only if its
    `pos` is a key there, and `proverb` and `prep_phrase` were not, so all 218 proverbs and 19
    prepositional phrases arrived with no records, no senses and no meaning. **The guard caught it
    outright** ("cards with no meaning at all") rather than shipping, which is the failure shape this
    pipeline wants. Both were added UNCONDITIONALLY because they are **provably inert** — swept over
    all six shipped word lists, not one word has such a record — where `name` was NOT in that position
    (B1's `terra` and C2's `ártico` each have one) and is therefore added only under `PHRASES`, rather
    than quietly re-picking the primary record of two cards in decks nobody was editing.
  · **THE BUILD WAS NOT DETERMINISTIC, FOR THREE LEVELS, AND ONLY THE BYTE-FOR-BYTE RULE COULD SEE IT**
    (Aug 2026, found while adding B2). `examples.py` banked its per-sentence findings in a SET of
    `(word, form)` pairs and then iterated it — and Python randomises string hashing per process, so
    the order varied between runs. It decides which candidate a word banks FIRST, which decides which
    of its sentences survive the scoring, so **A2 rebuilt twice from an unchanged cache produced two
    different decks**. It shows only where one sentence carries two forms of the same word — `Ele
    ganha o dobro do que eu ganho` banked as `ganha` on one run and `ganho` on the next, so the card
    bolded a different word and chose a different third sentence — which is why A1, B1 and B2 all
    reproduced and A2 did not. **Every deck was correct either way**, which is exactly why nothing but
    the rebuild-and-diff discipline was ever going to find it. Sorted at the point of use, and
    verified the strong way: **all four levels built under two different `PYTHONHASHSEED` values are
    byte-identical**, which is a better check than two ordinary runs and is the one to repeat.
  · **B2 IS WHERE THE TABLE'S OWN GUESSES CAME DUE** (Aug 2026). Three of them, and each was corrected
    by measurement rather than by judgement. **ITS TARGET WAS WRONG**: `TARGET` said 2,000, written
    when only A1 existed, and the Referencial's levels are not a widening syllabus — B2's Noções
    section has the same 162 headings as B1's and largely repeats its bullets, so what B2 ADDS once
    the 2,216 words below are removed is a pool of **1,491**. `select.py` REFUSES a level short of its
    target rather than taking what it can get, so the guess announced itself on the first build; it is
    1,400 now, with the margin a corpus refresh needs. **ITS REFLEXIVES ARE 78 NAMED AND 41 GLOSSED**
    — and the second test grew a third family, the phrase-bound `dever-se`, which occurs only ever as
    `dever-se a` and so is a headword the inventory has not got, exactly as `ir-se embora` is at A2.
    **AND 206 OF ITS 1,400 WORDS HAVE NO EXAMPLE SENTENCE**, against B1's 40 in 1,000: B2's inventory
    is a fifth multi-word phrases and its single words are rarer, and Tatoeba's Portuguese does not
    reach them. That figure is stated in the deck's own description rather than repaired, because
    repairing it means letting the corpus choose the syllabus — the DELE pipeline's own rule.
  · **C2 COMPLETES THE SIX AND ITS FINDING IS THE SHAPE OF THE LADDER** (Aug 2026). Measured the way
    the guard forces, the levels ADD **500, 500, 1,000, 1,400, 1,054, 741** — it rises to B2 and then
    falls away, so the two C levels together are smaller than B2 alone. That is not the Referencial
    running out of language: it describes what a speaker can DO at each level, and by C1 most of the
    doing is done with vocabulary the lower levels have already given, so the top of the ladder
    contributes the specialised words and little else. **Its own two drops are one of each kind the
    pass has met, and neither could have been found by the ratio report.** `parabenizar` occurs
    exactly ONCE in the whole document and it is inside a worked example — a word the Referencial
    USES rather than one it LISTS, which is `segurar-se`'s test — so it is in `BLOCK` rather than
    `BRAZILIAN`, even though it is also Brazilian and posted the highest ratio the pass has produced
    (814×); **a word the inventory does not name has no place in the deck whichever side of the
    Atlantic says it.** And `cesta básica` is `varal`'s case — listed alone, with `cabaz` nowhere in
    the document — but it is **the first PHRASE in that table, so it carries no frequency count and
    the ratio report is blind to it**; it was found by reading the level's own no-example list, which
    is where the rare and the foreign both end up. **293 of its 700 words have no example sentence**,
    42% against B2's 15%, which is the same curve seen from the corpus's side and is stated in the
    deck rather than repaired. Two smaller things: `concernir` is the shelf's first **defective**
    verb — used only in the third person, so it has no imperative for a reason that is not
    impersonality — and it renders honestly, dashes in the persons it has not got; and `linhagem` is
    the sense ranking's one remaining shape, below.
  · **A WORD MAY HAVE TWO NOUN RECORDS WITH THE ODD SENSE FILED FIRST, AND NO TAG SEPARATES THEM**
    (Aug 2026, C2). `o comboio`'s "convoy" is fixed by scoring a European tag negatively; here
    neither of `linhagem`'s two records carries a tag at all, so the pick is pure Wiktionary record
    ORDER and it led with "burlap" for a word that means lineage. **Measured before it was treated as
    a class**: 177 shipped words across the six levels carry two or more noun records, and reading
    C2's seventeen by eye this is the only one the order gets wrong — `coração`, `bar`, `canto`,
    `gota`, `pilha` and `teto` all lead with their central sense. So it is an `AUTHORED` entry rather
    than a rule, and **the next one is found the same way: read the level's own multi-record nouns
    when adding a level**, which is a list of seventeen rather than a corpus.
  · **C1 CORRECTED 108 CARDS IN THE FOUR DECKS ALREADY SHIPPED, AND ADDED NONE OF ITS OWN FINDINGS TO
    ITS OWN DECK** (Aug 2026). That is the rebuild-every-level rule paying for itself: nothing in C1
    needed a new stage, and the three faults it surfaced were all in shared code, all silent, and all
    older than the level that found them. **THE `-s` DROP BEFORE `vos` WAS A RULE APPLIED ONE TENSE TOO
    WIDE**, and it is the one that was not merely archaic but wrong: `enclitic` dropped a final `-s`
    before `vos` on every form, where that belongs to the FORMATION of the affirmative imperative
    (`chamais` → `chamai`), which the source hands over already formed — so the present became
    `chamai-vos` for `chamais-vos`, the personal infinitive `chamarde-vos`, and the preterite
    **`chamaste-vos`, which is the second person SINGULAR verb carrying a plural pronoun** and reads as
    an ordinary word. Measured on two sources that do not know about each other before it was touched:
    Tatoeba's Portuguese is unanimous on the 1pl drop (129 `-mo-nos` against 0) while every `-vos` token
    but one is an imperative and says nothing either way, and the single informative one,
    `lembrais-vos`, keeps its `-s`; Wiktionary's own generated pronominal table keeps it in all four
    non-imperative tenses and drops it in the imperative. 103 reflexive cards across A1–B2. **THE
    LESSON IS THAT ONE FIX MADE TWO CARDS OF ONE DECK SPELL THE SAME CONSTRUCTION TWO WAYS**, which is
    what forced the measurement — see the next bullet.
  · **A VERB THAT IS INHERENTLY PRONOMINAL COMES WITH ITS PRONOUN ALREADY IN THE TABLE** (Aug 2026, C1;
    `is_pronominal` / `remark` in build_deck.py). `arrepender` is only ever used as `arrepender-se`, so
    Wiktionary's `pt-conj` generated it in the pronominal form — every cell reads `arrependo-me`,
    `arrepender-me-ei`, `me arrependa` — and the reflexive branch attached a SECOND pronoun, so 29 rows
    of one card printed the word twice. Nothing threw, the paradigm was the right shape and the right
    length, and the only symptom was the pronoun twice; **`check-caple.js`'s existing sweep for a still
    hyphenated clitic would have caught it, and there was no `c1` PROBE row yet to run**. One card of
    3,397 on the shelf. **THE FORMS ARE RE-MARKED RATHER THAN STRIPPED AND REBUILT**: inverting the
    source's transformation means guessing which `-s` it dropped, the table IS the reflexive paradigm,
    and all it needs is the hyphen turned into a colour. **AND THE TWO CONVENTIONS AGREE EVERYWHERE
    ELSE**, which is the closest thing to an independent check the clitic module has — the generated
    table puts the pronoun after the verb, inside the future and the conditional, before the verb in
    the conjuntivo and after `não` in the negative imperative, cell for cell what `TENSES` says. It is
    also what exposed the `vos` rule above, by putting the source's spelling and ours on two cards of
    one deck.
  · **AN ARTICLE IS COLOURED ONLY WHERE THE PIPELINE PUT ONE** (Aug 2026, found while adding C1;
    `headword_html`). It re-derived the article by matching a leading `a`/`o` in the STRING, and the
    Referencial names adverbial locutions built on the preposition `a` — so five B2 cards set `a fim
    de`, `a menos que`, `a não ser que`, `a distância` and `a seco` with their first word in the
    FEMININE-ARTICLE colour, contradicting the part of speech printed two lines below. On a deck whose
    whole visual grammar is that the article's colour teaches the gender, that is the Goethe deck's own
    fault the other way round. Nothing threw and every count was right; the symptom was a colour.
    **THE COLLISION IT ALSO EXPLAINS IS NOT A DUPLICATE**: `a distância` is taught at A2 as a feminine
    noun and at B2 as an adverb, which `words_below` cannot see because it strips the article from the
    lower deck's headword and the upper candidate carries it as a preposition. Six such candidates
    exist across the four levels (`a pé`, `a seguir`, `a princípio`, `a distância`, `a seco`) and
    **every one is an adverb**, so they ship: the noun colours its article and the locution does not,
    which with the part of speech under it is how the two cards say which they are. A NOUN doing the
    same thing would be two identical headwords, so `select.py` reports that case and is silent today.
    · **AND ONE REDUNDANCY IS RECORDED RATHER THAN REPAIRED, because the repair is the riskier
      change.** The same sweep finds three words taught both alone and as the feminine half of a noun
      pair — `menina` and `senhora` in A1, `corretora` in C1 — because `merges_with` folds a feminine
      onto its masculine's card only where the two entries point at each other, and these do not. That
      guard is what keeps a real noun that merely LOOKS like a feminine from being swallowed, and the
      shelf is full of them: `a cara` beside `caro, cara`, `a curva` beside `curvo, curva`, `a física`
      beside `físico, física`, `a corretora` ("brokerage") beside `o corretor, a corretora`
      ("corrector"). Loosening it to catch three notes in 4,395 would put all of those at risk of
      losing a card, and a swallowed word is a worse fault than a word taught twice — both cards being
      correct Portuguese under correct glosses.
  · **THE SOURCE ALSO LISTS A BRAZILIAN WORD ON ITS OWN, WHICH IS NOT THE SLASH CASE** (Aug 2026, B2).
    `xícara` arrives beside `chávena` and the drop swaps one word for another; `varal` and `coquetel`
    appear with no European alternative anywhere in the document — `estendal` and `cocktail` are not
    in it — so the drop **loses the concept** rather than swapping it. Deliberately not repaired by
    adding the European word, which would be the pipeline writing the syllabus instead of reading it.
    `o varal` also showed the two faults compounding: Wiktionary glosses it "shaft (of a cart)", the
    sense European Portuguese does keep, so the card was a Brazilian word under a meaning the
    inventory does not mean.
  · **THE 1990 ORTHOGRAPHIC REFORM IS WHY THE VARIETY RATIO CAN NEVER BE AUTOMATIC** (Aug 2026, B2),
    and it is a far stronger case than B1's four false positives. The European subtitle corpus largely
    predates the reform, so **the correct modern European spellings all look Brazilian**: `extrato`,
    `incorreto`, `ótica`, `indireta`, `exatidão`, `subjetivo`, `redator`, `direto`, `reto`, `adotivo`
    — ten of B2's twenty-eight flagged words are one family, and every one of them is right.
    **AND THE REFORM ALSO DEFEATS THE BETWEEN-LEVELS EXCLUSION**: `words_below` is a string match, so
    B1's `atual` does not exclude B2's `actual`, which shipped as a second card with the same meaning.
    Swept over all four decks there are exactly two pairs differing by a reform consonant, and **the
    other one is why this is a hand table and not a rule** — `facto` (A1) and `fato` (A2) look
    identical in shape and are two different words, a fact and a suit. Hence `SPELLING` in select.py,
    one entry, naming the level below that already teaches it.
  · **B1 IS THE LEVEL WHERE THE LOWER DECKS STOP BEING SPECTATORS, and that is what to expect of B2**
    (Aug 2026). A2 was a re-run and a table row; B1 needed no new stage either, and its whole cost was
    in the three places a level is built ON something else. **THE REFLEXIVES STOP BEING A HANDFUL**:
    its inventory names **56** `-se` strings against A2's 32, and `reflexives.py` glosses 31 of them by
    hand — the rest being inflected forms out of the Referencial's own example sentences (`pode-se`,
    `sente-se`, `formaram-se`) or the impersonal `se` (`como se escreve?`), which is a construction
    rather than a verb. **A missing gloss is SILENT**: the word is simply not offered, the cascade
    takes the next one, and the deck builds at exactly its target — so read the inventory rather than
    waiting for a warning, and note that a gloss added here is offered at EVERY level whose inventory
    names it, so check the lower candidate lists before writing one (none of B1's 31 is named at A1 or
    A2 — measured, not assumed). **AND A WORD WHOSE ENTRY IS A POINTER MAY POINT AT NOTHING**:
    `vários` reads "masculine plural of vário" and `vário` has no Wiktionary entry at all, so it is
    written into `AUTHORED`. That one is loud — `build_deck` refuses a card with no meaning — which is
    the shape to want and the reason that refusal exists.
  · **THE REFERENCIAL DESCRIBES PORTUGUESE, NOT ONLY EUROPEAN PORTUGUESE** (`BRAZILIAN` / `BR_RATIO` in
    select.py; Aug 2026, found by B1). Where the two varieties differ it writes both with a slash —
    `uma chávena/xícara de` — and `segments` splits on that slash, so the Brazilian half arrives as an
    ordinary candidate: B1 shipped a Brazilian teacup in a deck for an exam set in Lisbon until it was
    caught. **The slash cannot simply be read left-to-right**: measured over the whole document it
    holds **1,553 distinct pairs**, almost all of them antonyms and near-synonyms (`alto/baixo`,
    `abrir/fechar`, `achar/pensar`), so a rule taking the left-hand side would throw away a good word
    in nearly every case.
    **THE MEASUREMENT IS AUTOMATIC AND THE DROP IS BY HAND, and the arithmetic is why.** A word
    markedly commoner in the Brazilian frequency list than the European one is the obvious test and it
    separates the known pairs cleanly (xícara 19×, trem 18×, ônibus 31×, celular 25×, banheiro 26×
    against chávena 0.1×, comboio 0.2×, autocarro 0.1×). Run as an automatic DROP over the three
    finished word lists it takes **one right answer and four wrong ones** — `você`, which is ordinary
    European Portuguese and which this deck teaches on purpose; `hidratar`, absent from a small
    subtitle corpus rather than from Portugal; and `policial` and `conexão`, both standard here and
    merely commoner there. **A ratio measures how often Brazilians say a word, which is not the same
    question as whether the word is Brazilian.** So `select.py` prints the flagged words on every run
    and drops only what `BRAZILIAN` names, each entry naming the European word it stands for. The
    Brazilian list is now a normal source rather than `--variety-check`'s alone.
  · **A DISPLAY CHANGE BROKE THE EXCLUSION BETWEEN LEVELS, AND IT SHIPPED** (Aug 2026; `words_below`).
    Colouring the clitic took the hyphen out of the printed headword, and `words_below` read that
    field — so A1's `sentir-se` entered A2's exclusion set as `sentirse`, matched nothing A2 offered,
    and **the A2 deck re-taught `chamar-se`, `levantar-se` and `sentir-se`**, pushing three real A2
    nouns out. Both decks looked perfect: a duplicated word is a well-formed card. It reads
    `question` now — the plain lemma the whole pipeline is keyed on, which a rendering decision cannot
    move. **The lesson is the coupling rather than the field**: a deck FILE is an input to the next
    level, so anything that changes what is printed in it has to be checked against what reads it, and
    the check is to rebuild every level and diff — which is what found this.
  · **A PHRASE IS MATCHED ON WORD BOUNDARIES, NEVER AS A BARE SUBSTRING** (`PH_RX` in examples.py; Aug
    2026, found by B1's `poder com`). `if p in low` gave that phrase three sentences about `poder
    comprar` — real Portuguese, correctly translated, on a card of the right shape, about a different
    phrase. **What caught it is the BOLDER**, which does anchor on boundaries and so refused to mark a
    term it could not find, and `check-caple.js`'s assertion that a card with examples has a bolded
    word in them. The two now share one boundary class, so a phrase that is FOUND can be MARKED.
  · **A2 WAS A RE-RUN AND A TABLE ROW, WHICH IS WHAT THE PIPELINE WAS BUILT FOR** — the Referencial's
    six levels are siblings in one HTML file and every node carries `id="nivel<LEVEL>-…"`, so the
    parser was already level-scoped and the A2 inventory is a genuinely different and larger one
    (3,036 candidates against A1's 1,646, sharing 841). **What it did cost is a REFLEXIVE PASS**: the
    A2 inventory names thirty-two `-se` verbs where A1 names eleven, and since Wiktionary has a record
    for none of them the twenty worth teaching had to be glossed by hand in `reflexives.py`. Adding a
    level means reading its inventory for those; nothing warns, because a reflexive with no gloss is
    simply not offered and the deck builds cleanly at exactly 500 words without it.
  · **A REFLEXIVE'S BASE VERB IS FETCHED FOR ITS PARADIGM AND MUST NOT JOIN THE WORD LIST BY ITSELF.**
    `run.py` adds every reflexive's base to the Wiktionary lookup, and `select.py`'s pool is
    everything with a record — so once `reflexives.py` covered two levels at once, A2's twenty bases
    (`voltar`, `casar`, `tornar`, `divertir`, …) entered **A1's** pool and pushed nineteen real A1
    nouns out of its top 500, with A1 still building cleanly at exactly 500 words. The guard is one
    `if k in cands`: fetch a base only where this level's inventory names the reflexive.
  · **CAPLE PUBLISHES NO VOCABULARY LIST, and that was established rather than assumed** — its site
    carries exam specifications and nothing else, checked page by page, and the one PDF that looks like
    a syllabus is an image-only scan of a brochure. So the words come from the reference description
    **CAPLE's own Recursos page links to**: the Referencial Camões PLE, the Instituto Camões'
    level-by-level account of Portuguese. That is the DELE pipeline's relationship with the Cervantes
    *Plan curricular* with one difference worth having — **here the exam board points at the source
    rather than being it**, so the choice is the board's rather than this repo's. Only the inventory of
    WORDS is taken; the Referencial's own prose is not reproduced, exactly as the Goethe pipeline takes
    the Wortliste and leaves the Goethe-Institut's example sentences alone.
  · **THE DECK IS EUROPEAN PORTUGUESE, AND THAT REACHES INTO FOUR STAGES RATHER THAN SITTING IN THE
    DESCRIPTION.** CAPLE sets its exams on the European standard, so: the frequency ordering comes from
    the European half of the subtitle corpus (`pt_50k.txt`, **not** `pt_br_50k.txt`); Wiktionary's
    Brazil-tagged verb FORMS are dropped (5,464 of the 6,511 verbs carrying a table have one, so
    without it almost every -ar verb shows `falamos` beside `falámos` with nothing to say which is
    which); Brazil-tagged SENSES are outranked; and an example sentence carrying a Brazilian marker is
    rejected. **Nothing in either frequency file says which variety it is**, so `--variety-check`
    re-proves it on fourteen shibboleths (comboio/trem, autocarro/ónibus, telemóvel/celular…) and exits
    non-zero if they come out the wrong way round — a measurement that can be re-run rather than a
    comment that can rot.
  · **THE SENSE RANKING IS THE BUG THIS DECK IS MOST LIKELY TO GET WRONG AGAIN.** `o comboio` shipped
    for an hour glossed **"convoy"**: Wiktionary's "train" sense is tagged `Portugal` *and* `Africa`,
    and any ranking that merely penalises Brazil scores it worse than the untagged "convoy" — so a
    European tag has to score NEGATIVELY, and only the best-ranked senses survive. Every count was
    healthy throughout and the card read perfectly. `check-caple.js` pins five of these glosses.
  · **WHERE THE PRONOUN GOES IS FOUR RULES, NOT ONE, AND A WRONG ONE RENDERS AS A PERFECTLY REGULAR
    TABLE.** European Portuguese's default is enclisis (`chamo-me`, where Brazil writes `me chamo`),
    with the first person plural dropping its -s before `-nos` (`chamamo-nos`) — but the **conjuntivo**
    is subordinate by nature and takes proclisis (`que eu me chame`), a **negative imperative** takes
    proclisis after `não` (`não te chames`), and the **future and conditional take MESOCLISIS**, the
    pronoun going INSIDE the verb between its stem and its ending: `chamar-me-ei`, `chamar-nos-emos`,
    `chamar-me-ia`. That last one shipped as ordinary enclisis for a session — `chamarei-me`, which is
    not Portuguese at all — on all eleven reflexives, twelve rows apiece, with the table the right
    shape and the right length throughout. The split is found by **stripping the ending** rather than
    by assuming the stem is the infinitive (the irregular futures are irregular in the stem: `dizer` →
    `direi` → `dir-me-á`), the ending list is **sorted by length** (the conditional's `íeis` must beat
    the future's `eis`, or `chamaríeis` comes out `chamarí-vos-eis`), and a form matching no ending is
    reported at the end of the run rather than falling back silently.
  · **…AND THE PRONOUN IS PRINTED AS A COLOUR RATHER THAN WITH A HYPHEN** (`marked` / `clitic_html` /
    `CL_A` / `.uc-cl`; Aug 2026, on request). The card shows `sintome`, `sentirmeei` and `me sinta`
    with the pronoun in indigo, where standard orthography writes `sinto-me`, `sentir-me-ei` and
    `me sinta`. **The trade is real and is recorded rather than smoothed over**: the hyphen is not
    decoration a learner can do without, it is how the form is SPELLED, so the card teaches the right
    word in the wrong orthography — and the example sentences under the table are Tatoeba's own
    Portuguese and keep their hyphens, so a reflexive card shows both spellings a few lines apart.
    What it buys is that the three parts of `sentir·me·ei` read as three parts at a glance. The deck's
    own description says which way round it is, so a learner meeting `chamo-me` in a book is not left
    thinking one of the two is a misprint.
    **THE COLOUR IS VERMILION**, where it was indigo for a day (Aug 2026, on request): it is the
    colour the mood headings and the example bolding already use, so the card says one thing in one
    colour, and the two cannot be confused — a mood heading is 10px letterspaced capitals on a line of
    its own and the pronoun is two letters inside a word.
    **THE MARK IS A SENTINEL, NOT A TAG**, because every one of these strings goes through `esc()` on
    its way onto the card and a `<span>` built in the builder would arrive as visible angle brackets:
    two control characters no source text can contain survive the escape and become the span after it.
    It is a **weight as well as a colour** — with the hyphen gone, a `chamome` whose mark did not land
    is simply a misspelling, so the one channel that can fail for a reader (high contrast, bright sun,
    these two hues being one colour to them) is not the only one. And it reaches the **headword** too:
    `chamar-se` at the top of the card over `chamome` in the table would show both spellings with
    nothing to say which is the rule. The stored key keeps its hyphen — this is the printed form only,
    and the word is still looked up, spoken and matched as `chamar-se`.
  · **A BRACKET CAN CONTAIN A BRACKET, AND EVERY CUT CAN LAND INSIDE ONE** (`strip_parens` /
    `split_top` / `debracket`). Three faults, one shape, and all three were found by LOOKING at a
    rendered card rather than by any count. A gloss is split on `;` and `,` to make the meaning lines,
    and a separator INSIDE a parenthesis is not a separator — `to feel (well, ill, tired)` came out as
    three lines reading `to feel (well`, `ill`, `tired)`. A parenthetical is stripped to find a
    definition's head, and `\([^)]*\)` ends at the FIRST `)` — which on `our (… of us, excluding the
    person(s) being addressed)` is the one inside `person(s)`, leaving the gloss **`our being
    addressed`**: not a shortened meaning but a different and wrong one that reads as ordinary English.
    And the 92-character cut simply stops, leaving a bracket that never closes. So the splitting and
    the stripping both count depth, and whatever is still half-open at the end is dropped whole — a
    parenthetical is a qualifier, so losing it entirely is honest where losing half of it is not.
    Every count stayed healthy throughout: the glosses were non-empty strings of the right shape on
    cards of the right length.
  · **WIKTIONARY HAS NO RECORD FOR ANY PORTUGUESE REFLEXIVE**, so `reflexives.py` carries all
    thirty-one by hand — eleven attested in the A1 Referencial and twenty in the A2 one — and the
    paradigm is built from the base verb, which is why `run.py` adds a reflexive's base to the lookup
    set before the extraction runs. **Four of A2's thirty-two are deliberately absent and the file
    says why**: `ir-se` and `vir-se` are named only inside `ir-se/vir-se embora`, where the unit is
    the phrase, and `ver-se` and `dizer-se` mean what their base verbs mean with a pronoun on them —
    which is the test, and the reason the table is not simply every `-se` string in the source.
  · **`se` IS BOTH THE THIRD-PERSON CLITIC AND THE CONJUNCTION `IF`, AND NOTHING STRUCTURAL TELLS THEM
    APART.** `KEYWORDS` in `reflexives.py` is what does — the English translation has to carry a word
    the reflexive means — and it existed unused for a session while the docstring claimed
    `examples.py` applied it. Wired in, it replaced a `sentir-se` example that was actually
    `sentar-se` ("Por favor sente-se" / "Please sit") and an `apresentar-se` one that meant
    "volunteered". **Proclisis is also ADJACENT** in European Portuguese, so the two-token window that
    let `Me deixa voltar a dormir` count as `voltar-se` is now one. The cost is honest and stated in
    each deck's own description: A2 has eight words the corpus cannot illustrate at all, where a
    looser rule gave them wrong sentences.
  · **A PORTUGUESE INFINITIVE IS VERY OFTEN A NOUN**, so a verb record alone is not grounds for
    printing a paradigm: `o jantar` is dinner and `jantar` is to dine, `a colher` a spoon and `colher`
    to harvest, `o colar` a necklace and `colar` to glue. Four cards printed a noun's headword and
    gloss over a conjugation of the other word — `o prazer` "pleasure" over the defective paradigm of
    `prazer` "to please" — and the table was correct in every case, simply about something the card
    does not claim to teach. The paradigm is now gated on the card's PRIMARY part of speech, and those
    four gained their plural line instead.
  · **A PARENTHESIS IN THE INVENTORY MEANS FOUR DIFFERENT THINGS** (`unparen`): `segunda(-feira)` is one
    word with an optional tail, `irmã(o)` is TWO words, `pequeno(a)` is a feminine ending, and a
    trailing gloss is neither — so both readings are returned and the junk (`pequenoa`) dies harmlessly
    at the Wiktionary lookup rather than being guessed at.
  · **THE CORPUS DOES NOT GET A VOTE ON THE WORD LIST.** One word (`arrendar`) has no Tatoeba sentence
    at all and is kept: the syllabus is set by the inventory and by frequency, and dropping a word
    because the corpus cannot illustrate it would be letting the corpus set the syllabus — the DELE
    pipeline's own finding, where that rule fired on 117 of 2,000 B2 words. The count is stated in the
    deck's description instead.
  · **ITS HONEST LIMITATION IS TATOEBA, and the description says so rather than implying otherwise**:
    the corpus's Portuguese is overwhelmingly Brazilian (measured at about 10:1), so the filter rejects
    16,732 sentences outright and what remains is mostly variety-NEUTRAL rather than positively
    European. That is a limit of the corpus and not something a filter can repair.
  · **`node .claude/caple/check-caple.js [a1|a2|b1|b2|c1|c2|phr]` is the browser half**, and it exists because
    `check-decks.js` skips the card-level checks for a deck that is not Mandarin — so everything
    Portuguese this deck is FOR is unchecked by anything until there. It splits its assertions on
    purpose: what is EUROPEAN is checked in the FILE, exactly, over every card (a wrong clitic on one
    verb in eleven would never be reached by a walk through a session), and what is RENDERED is checked
    in the BROWSER. **Its Brazilian sweep is written by hand and is deliberately not the generator's**
    — re-using `examples.py`'s pattern would pass by construction on whatever it let through — and it
    runs over the PORTUGUESE half of each example only, since the English beside it says "next time"
    and `time` is also the Brazilian word for a football team. It writes screenshots to look at.
    **Its probes are PER LEVEL** (`PROBE`), because the assertions are about European Portuguese and
    have to be asked about a word the level teaches — `o comboio` is in A1 and in no other deck — and
    the expected verb forms are written out rather than derived from the infinitive, since a
    derivation here could share a bug with `build_deck.py` and the two would then be wrong together.
    A level's row also states what only that level can lose: B1 carries a `minReflexives` floor,
    since a gloss missing from `reflexives.py` drops a word in silence, and a `noBrazilian` list,
    since the inventory's `chávena/xícara` pairs arrive split; B2 a `plainArticle` list, since its
    preposition-led locutions are the ones the headword used to colour; **C1's reflexive is an
    -ER verb and the shelf's only already-pronominal table**, so its row is what pins the endings
    every other level's -ar probe cannot reach and what would catch the re-marking and our own rules
    drifting apart; and **C2's is an IRREGULAR -er verb** (`abster`, which conjugates like `ter`), so
    its 2pl forms end `-des` and `-stes` and are the sharpest case of the rule below.
    **EVERY LEVEL NOW PINS THE `-vos` ENCLISIS, which nothing did until C1 corrected it** — a
    `presVos` and a `pretVos` row apiece, because the present is the common case and the preterite is
    where dropping the `-s` produced the second person SINGULAR verb under a plural pronoun, a real
    Portuguese word in the wrong cell. **A rule corrected is a rule to add a probe for**; that one had
    been wrong on every reflexive on the shelf and no assertion was looking at it.
    A probe verb also has to be one THAT level teaches, which is not automatic once a level is built
    on the ones below: C2's preterite probe was written as `preparar` and C2 has no such card,
    `preparar` being an A1 word.
    **Each expected form is asserted TWICE, as text and as HTML** (`clText` / `clHtml`, the clitic
    written between pipes): the text says WHERE the pronoun sits and the HTML says that it is actually
    marked up, and with the hyphen gone the markup is the only thing separating the pronoun from the
    letters around it — so a text-only assertion passes on `chamarmeei` with the span dropped, which
    on the page is a misspelling. The text side is **space-blind**, since `txt` turns every tag into a
    space and a pronoun in a span of its own reads `chamar se ei` however tightly the card sets it.
    The browser half then asserts the colour LANDS — a deck's CSS is scoped per (deck, type) at
    install, so a rule that stopped matching would leave every reflexive flat and correct-looking —
    and that a reflexive is recognised by **having coloured pronouns** rather than by a headword
    ending `-se`, which is exactly the hyphen this change removed: read the old way, no reflexive is
    ever found, the screenshot is never taken and the walk reports nothing wrong.
    **A marker in its Brazilian sweep must be a word Portugal does not use in that sense at all**:
    `calçada` and `grama` were in the list and came out, a *calçada* being an ordinary paved street
    in Portugal and a *grama* a gram.
    **THE `phr` ROW ASKS A DIFFERENT SET OF QUESTIONS, and half the file is SKIPPED there rather than
    loosened** — there is no article to colour, no gendered pair and no reflexive lemma, and the
    European question is about whole idioms rather than about lexis. Three things it pins that nothing
    else can: **an ordinary compound is NOT in the deck** (`cartão de crédito`, `fim de semana`), which
    is the whole of what the idiomatic test buys and which no count can see — a filter that stopped
    firing leaves a deck of perfectly good cards that is no longer a deck of idioms; **the commonest
    expressions come first**, the corpus ordering being the only one there is and its loss leaving a
    deck that is still complete and still well formed; and **no expression is given an article**, which
    is the stronger form of the word decks' own colour assertion. Two of its skips are ACTIVE rather
    than passive: the three mesoclisis sweeps run over an empty list there and would report a clean
    pass on nothing, so they are gated off — **three ticks proving nothing is worse than three missing
    lines** — and the impersonal-verb list becomes a printed COUNT, since a verb phrase nobody can be
    told to do (`bater as botas`) is the rule rather than the exception there.
  Re-running it must reproduce the shipped decks byte for byte, **and ALL SIX levels plus `phr` have to
  be re-run, IN ORDER**: the stages are shared, so a change made for C2 reaches A1, and a level is built
  on the shipped decks BELOW it, so a stale file lower down is a higher level quietly teaching the
  same word twice. **Build them under two different `PYTHONHASHSEED` values** rather than twice the
  ordinary way — that is what caught the set-iteration non-determinism above, which two default runs
  would have found only by luck. This is the check to make after any edit, since every fault above is
  silent, and it is not a formality: it has now caught a level re-teaching three of the level below,
  three levels' worth of builds that could not be reproduced at all, and — adding C1 — **108 cards
  across the four decks already shipped**, corrected by two shared-stage fixes that C1 found and that
  nothing in C1's own deck would have shown. **It reports the other answer just as usefully**: C2
  touched no shared stage and all five earlier decks came back byte-identical, which is how a level
  is known to have cost the ones below it nothing. **Adding the phrases deck reported it a third way**:
  it changed three shared stages and the six word decks still came back byte-identical, because each
  change was either gated on `PHRASES` or provably inert (see the `POS_NAME` note above) — which is the
  cheaper half of the discipline and the half to reach for whenever two readings could ever collide.
  Not part of the site.
- `.claude/dele/` — the generator behind the four `decks/DELE-<level>-Spanish.folio-deck.json` files
  (A1, A2, B1, B2), community decks rather than site content.
  **THE SPANISH SET IS EIGHT FILES SINCE THE BEGINNER PASS (Nov 2026; reasoning and measurements in "The
  Spanish beginner pass" below).** The rules a later change must keep: **A CARD ID IS PINNED TO ITS NOTE** in
  `.claude/decks/spanish-ids.json` (deck → headword → number; the sounds deck → row key → number), seeded
  from the decks as shipped. `spanish-fix.js` APPLIES the pin as its last step, so a deck rebuilt by
  `run.py` (which numbers by position) is numbered back; a note with no row takes the next free number, a
  note the record removes moves to `_retired`, and `--check` fails on anything else. A RENAME renames the
  pin's key in the same commit. **THE ORDER A DECK IS DEALT IN IS `spanish-order.json`** (DELE A1 and the
  phrases; A2 to C2 have no entry and keep the generator's frequency order), computed by
  `spanish-order.js` from the PINNED NUMBER, never from the file, and applied by `spanish-fix.js`.
  A1's first 66 notes are written by hand; its closed sets are an ORDER INSIDE ONE LIST, never subdecks.
  **`spanish-fix.js` SELECTS ITS DECKS BY CARD TYPE (`dele`)**, not by the `DELE-` file name, so
  `Spanish-Phrases` is in the record now. **`Spanish — Sounds and spelling`** (`essounds`, type `essound`)
  is written by `.claude/decks/build-spanish-sounds.js` from `spanish-sounds.json` and the shipped A1 deck
  and nothing else: re-run it after `spanish-fix.js` changes A1, then `build-lang-decks.js`. **A REBUILD
  (`run.py`) READS THE LIVE kaikki AND Tatoeba EXPORTS, so it refreshes glosses and sentences across the
  whole level**, not only what was asked for; every edit of this pass is in the record, the order file or
  the pin, so it survives one, and C1, C2 and the phrases cannot be rebuilt at all. `levelRank` puts the
  sounds deck first. All of it is in CI: `spanish-fix.js --check`, `build-spanish-sounds.js --check`.
  **THREE MORE SPANISH DECKS SHIP THAT IT DOES NOT MAKE** (Aug 2026, on the request to add the missing
  Spanish decks): **`DELE-C1-Spanish`** (1,998 words), **`DELE-C2-Spanish`** (2,000) and
  **`Spanish-Phrases`** (400 expressions), supplied ready-made. They wear this pipeline's own shape — the
  `es-to-en` / `en-to-es` pair, its two subdecks, its subtitle wording — and `dele_level.py`'s `DECK_FILES`,
  `BELOW` and `TARGET` name **a1, a2, b1 and b2 and nothing else**, so nothing here can rebuild them and a
  C1 row added to those tables would land on `DELE-C1-Spanish.folio-deck.json` and overwrite one. **Look at
  the file names in `decks/` before adding a level** — the Goethe entry records the same trap on the German
  shelf, where a supplied B1 already sits on the path `--level b1` writes to.
  **AND THE THREE FIGURES A DECK STATES ARE THREE DIFFERENT THINGS HERE**: this shape is TWO NOTES PER WORD,
  one per direction, so C1's "1,998 more words" is 3,996 notes and 3,996 cards, where the Goethe shape's one
  note carries two templates and its 3,000 words are 3,000 notes and 6,000 cards. `lang-decks.js` counts
  CARDS on both, which is what makes the two comparable; a count of rows is half a deck on one shelf and a
  whole one on the other.
  `python3 .claude/dele/run.py [--level a2|b1|b2] [--no-fetch]`. Seven stages, run by `run.py`, caching
  its corpora in `.claude/dele-cache/` (~1.2 GB, gitignored). **It is PYTHON where every other helper here
  is Node** — a deliberate exception, committed on request so a further level is a re-run against the next
  column rather than a rebuild, which is exactly what B1 and B2 turned out to be.
  **ONE LEVEL PER RUN** (`dele_level` reads the level once, at import), and **a level is taught on top of
  the ones below it**: a level excludes every word the SHIPPED decks below it contain, read out of the
  deck files rather than a working file, so they cannot drift and a rebuilt level cannot start teaching a
  word a lower one already covers — **both halves of a paired headword**, so A2 cannot re-teach a feminine
  A1 already shows (that exclusion is what took four feminine adjectives out of A2 and let four new words
  in). The intermediates are level-suffixed so all four can sit in one cache. **A level is four table
  rows in `dele_level`** — its title, deck id and file, which levels are below it, how many words it
  teaches (`TARGET`: 500, 500, 1,000, 2,000) and which pair of inventory pages its column is printed on
  (`PAGES`: A1 and A2 share a page, B1 and B2 share another) — plus a supplement list and a batch of
  reflexives. **`select.py` REFUSES a level whose pool is short of its TARGET**, since a short list is the
  one failure that stage can have that looks like success: the deck builds, every card is well formed, and
  the level quietly teaches fewer words than it says it does.
  **THE CARDS SHIP IN FREQUENCY ORDER, AND THAT IS A SEPARATE QUESTION FROM WHICH WORDS ARE CHOSEN**
  (Aug 2026, on request). `select.py`'s cascade decides WHICH words a level teaches — it exists to stop
  the closed classes and the verbs competing with nouns on raw frequency, a 500-word A1 list without `yo`
  and `tú` not being an A1 list — and it deliberately does not rank the result, which left `uno` as A1's
  first card and `de`, `que` and `no` several hundred cards in. The chosen list is now re-sorted for
  OUTPUT, most frequent first, and **nothing about the selection moves**: the same 500/500/1,000/2,000
  words ship, so the exclusion sets the higher levels are built against are untouched and a rebuilt level
  cannot come out teaching something else. Two classes of word need repairing, because `es_50k.txt` counts
  SURFACE FORMS rather than lemmas. A **reflexive** takes its BASE VERB's rank (`llamarse` is 14,131st
  where `llamar` is 580th, and the paradigm the card teaches is the base's anyway). And **a PHRASE cannot
  appear in a segmented list at all, where the obvious fallback is wrong in a way worth recording**: giving
  `por consiguiente` the rank of its RAREST COMPONENT is a true ceiling on how often it can be said and a
  hopeless estimate of it, since a phrase built out of very common words gets a very low ceiling — tried,
  and `si bien`, `con todo`, `es más` and `ahora bien` all led the B2 deck ahead of `razón` and `problema`.
  So a phrase is COUNTED in the Tatoeba corpus this pipeline already downloads for its examples, and that
  count is calibrated onto the subtitle list's own scale through the level's single words, which carry both
  a count and a rank; it puts `es más` 307th and `en la medida en que` last, which is the right shape.
  **What is NOT done is summing a lemma's inflected forms**, which looks like the rigorous answer and is
  worse: a paradigm routinely holds a form that is common for another reason entirely, and `comer` would
  inherit the 1.6 million hits of `como` — overwhelmingly "as, like" and not "I eat" — and lead the deck.
  The cost of the change is that the thematic runs the cascade produced are now scattered, the numbers and
  the days no longer arriving together; that is what ordering by frequency MEANS, and the deck's own
  description says which order it is in.
  **`combine.py` is the ONE-FILE version of all four** (`python3 .claude/dele/combine.py [out.json]`), on
  request: 7,986 cards under a fresh deck id `deleall`, whose subdecks **NEST** — a level, with its two
  directions inside it (`A1`, then `A1::Spanish → English` and `A1::English → Spanish`) — so the levels
  stay separable inside one file rather than being poured together. Nesting is the `::` path app.js grew
  for this in Aug 2026 (see the SUBDECKS bullet under "How the app is wired"); it was `A1 · Spanish →
  English` as eight flat subdecks for a day. Three things it has to get right and two of them are silent.
  **A CARD ID MUST CARRY THE DECK** — every card is renumbered `u_deleall_N`, since a deck FILE import only
  mints fresh ids when the DECK id already exists, so reusing `u_delea1_1` would collide with an installed
  A1 in the shared `UCARDS` store and study the wrong card. **THE TYPE BLOCK IS ASSERTED IDENTICAL** across
  the four rather than assumed, a level rebuilt against a changed template otherwise having its cards
  rendered silently by another level's. And **THE WORD COUNT IS NOT DERIVABLE FROM THE FILES**: a pair card
  teaches two headwords where both were selected and one where only the masculine was, and the shipped
  files do not record which, so the 4,000 comes from `TARGET` and only the CARD counts are counted. It reads
  no clock (the timestamps come from the newest source), so the same inputs write the same bytes.
  **The combined file is deliberately NOT committed** — it duplicates ~27 MB already in the repo and this
  regenerates it. **Combining EVERY deck in `decks/` IS possible and is `.claude/combine-decks.py`** — this
  line said it was not, on the caps as they then stood, and **a legitimate deck that will not fit is what
  moves a cap** (it has moved three of them since, twice over this very file),
  which is what happened. See that file's own bullet below. **Re-measure rather than quoting any of it** —
  the same line has said 19,819 notes and 50.4 MB, which was true of nine decks and is now six short.
  The stage headers carry what the build found, and ten of those findings are the ones to read before
  touching it.
  **THE EXAMPLE CORPUS DOES NOT GET A VOTE ON WHICH WORDS A LEVEL TEACHES**, and the rule that said
  otherwise survived three levels because it was firing on five words in a thousand. A word Tatoeba could
  not illustrate used to be swapped for the next word in the ranked order — which comes from the RARE TAIL
  by construction — and at B2 it fired on **117 of 2,000**: it proposed dropping `matizar`, `constatar`,
  `vincular` and `incidir`, the argumentative verbs the level is examined on, along with seven of the
  connectives it is built around (`por consiguiente`, `en conclusión`, `en la medida en que`), and putting
  `sopera`, `gomina` and `colorete` in their place. The loop is gone; a word the corpus cannot illustrate
  ships without sentences and the deck's own description states how many do. **Removing it changed B1 by
  five words**, restoring `asesino`, `delta`, `bufete`, `nublarse` and `pintado`.
  **ONE ITEM PER LINE WHERE AN ITEM MAY BE A PHRASE, and this is the fault B1 introduced and caught in one
  run.** Every supplement list is a triple-quoted block ending in `.split()`, which is right for single
  words and silently tears a phrase into its pieces: B1's discourse layer is half phrases (`sin embargo`,
  `a pesar de`, `de vez en cuando`), and `o sea` became `o` and `sea` — where `sea` is the present
  subjunctive of `ser`, which the closed-class escape hatch then waved past the inflection test, so the
  deck grew a card for a verb form with no meaning on it. It was loud rather than quiet only because
  `build_deck` refuses to write a card with no meaning. `_lines()` keeps the phrases whole; the rest of
  the pipeline already handled them (`PHRASES` in `examples.py` matches them as substrings), so the 44
  that survive are the best cards in the deck.
  **A PAST PARTICIPLE IS FILED BEFORE THE NOUN IT SHARES ITS SPELLING WITH** (`FORCE_POS`), which is a
  handful of words at A1 and a whole class once the vocabulary gets past A2: `hecho` came out as "done,
  completed" rather than "the fact", `sentido` as "deeply felt", `vestido` as "dressed" rather than "a
  dress", `atentado` as "moderate, prudent" rather than "an attack". Each is a well-formed adjective card
  carrying a real sense of the word and the wrong one for a learner. **The test cannot be mechanical** —
  `preparado`, `ocupado`, `perdido`, `mojado` and thirty more of the same shape genuinely want the
  adjective — so the thirty that do not are named, and forcing the noun IMPROVES the gendered pairing for
  free (`el ciudadano, la ciudadana`, `el aficionado, la aficionada`). Watch for the tag as well as the
  order: `hecho`'s "fact" sense is tagged **archaic** in Wiktionary, which is wrong and which the sense
  filter obeys, so that one is authored.
  **A CARD ID MUST CARRY ITS DECK, and this is the loudest silent fault the generator has had** (Aug 2026).
  Both levels wrote `u_delea1_N`, because the id was a literal in a file first written for A1 — and a deck
  FILE import only mints fresh card ids when the DECK id already exists, which `delea2` does not. So
  installing both decks put two different cards under one key in the shared `UCARDS` store, and **studying
  the A1 subdeck dealt A2's cards — all twenty-five of a twenty-five-card probe.** Both decks were on the
  shelf, both had their full card counts on disk, and nothing threw. The check to run after any change to
  the emitter is to import BOTH levels into one device and study the lower one.
  **A MALE/FEMALE PAIR IS ONE WORD WEARING TWO ENDINGS, AND NOTHING ABOUT IT MAY BE DERIVED**
  (`fem_forms` / `merges_with` / `pair_for` in `build_deck.py`). The naive rule — swap a final `-o` for
  `-a`, add `-a` to a consonant — gets `señor` wrong ("señoa") and every suppletive pair wrong
  (padre/madre, rey/reina, caballo/yegua). It does not have to be derived at all: kaikki has already
  expanded Wiktionary's own template arguments into the record's `forms`, tagged `['feminine']` and
  `['feminine','plural']`, so the four costumes the argument wears — an explicit word, `+` for the default
  derivation, `#` for the headword itself, `#a` for the headword plus `-a` — are resolved before this code
  sees them. **Read the record the CARD teaches, not the first one carrying a feminine**: `mano` has a
  masculine record meaning "bro" whose feminine is "mana", and the card is about the hand. And **a real
  feminine FORM is very often a different WORD as well**, which is what decides whether the two share a
  card: `caro`/`cara` (dear/face), `medio`/`media` (half/stocking), `político`/`política` and
  `chino`/`china` are all genuine feminines and all separately nouns the deck teaches. Two signals
  separate them and either will do — the feminine's own entry points back (`señora` carries `señor` as its
  masculine) or the masculine names the feminine outright rather than deriving it (`rey` names `reina`) —
  and every false pair is a bare `+` with no back-link. Measured: 63 pairs in A1 and 70 in A2, of which 4
  and 1 fold two cards into one.
  **A LETTER HAS A NOUN ENTRY, AND WIKTIONARY FILES IT FIRST** (`FORCE_POS`). `de`, `te` and `ese` — the
  preposition, the object pronoun and the demonstrative — came out as `la de`, `la te` and `la ese`,
  glossed "the name of the Latin script letter D/d", each a perfectly well-formed noun card with an
  article and a plural, which is why nothing downstream complained.
  **A WORD THAT IS ANOTHER WORD WEARING AN ENDING IS NOT A CARD, AND THE TEST FOR IT IS THE SUBTLEST
  THING HERE** (`is_inflection` in `select.py`). `flores`, `roja`, `clases` and `mala` are the plural or
  the feminine of words already taught, and they get past the lemma test because Wiktionary records some
  marginal homonym for each — `roja` is "the Chile national football team" and `mala` "a suitcase", which
  is what the card would have shown. But the obvious test, *some record calls it an inflection*, is
  **wrong in exactly the way this file already warns about**: nearly every Spanish noun collides with a
  verb form, so it read `casa` as the third person of `casar` and **threw `la casa`, `el libro` and `el
  agua` out of A1** while letting `el jersey` in. A word goes only when its entry OPENS by declaring
  itself an inflection of a word the decks actually teach, or when it declares itself one anywhere and
  has no showable meaning of its own at all. **A derivation is not an inflection**: `peor` is the
  comparative of `malo`, `quizás` an alternative form of `quizá` and `moto` a clipping of `motocicleta`,
  and none of the three has a single clean sense in Wiktionary, so a test on usable senses would have
  kept `roja` and thrown out `peor`.
  **A CROSS-REFERENCE IS NOT A TRANSLATION, and it arrives three ways**: as a `form_of` field, as a tag,
  and — the one that got through — as plain prose inside the gloss (`niña` is "girl, female equivalent of
  niño", `santa` is "saintess; female equivalent of santo"). All three are stripped, the meaning is
  recovered from the tail of the gloss or from the entry it points at, and `build_deck` now REFUSES to
  write a card with no meaning at all rather than shipping a blank one. **A CONJUGATION TABLE CANNOT BE A `<table>`**:
  `SANITIZE_TAGS` has no `table`/`tr`/`td`, and an unknown tag is UNWRAPPED rather than dropped, so the whole
  paradigm arrives as one run-on line of words — it is a CSS grid of divs. **A REFLEXIVE'S FORMS ARE ITS BASE
  VERB'S**, so matching a sentence on the form alone teaches the wrong word (every `llamarse` example came
  back as `llamar` "to phone"), and requiring the pronoun merely to be NEARBY is not enough either, since
  "él me llamará por teléfono" is a dative object of a third-person verb — the clitic has to AGREE.
  **NEARLY EVERY SPANISH NOUN COLLIDES WITH SOME VERB FORM** (`libro` is a book and the 1sg of `librar`,
  `vino` is wine and the preterite of `venir`), so a word is only an inflected form when NOT ONE of its
  records carries a sense of its own; the naive test threw out `hablar` and `estar` while `libro` survived on
  kaikki's key order alone. And **TATOEBA IS A GENERAL CORPUS**, which a deck for exam candidates cannot deal
  out unfiltered — `millón` first came back offering "Would you have sex with me for a million dollars?".
  **A STAGE RUN BY HAND CAN SHIP A DECK NO CLEAN RUN REPRODUCES** (found Aug 2026, reordering the four).
  Rebuilding B2 swapped one word — `ilusionado, ilusionada` out, `flexible` in — and the reorder was
  innocent: checking the OLD `select.py` out and running it against the same cache produced the swap too,
  so the shipped B2 was built on a cache that a full `run.py` no longer produces. The cause is that
  `run.py` refreshes `lookup` and `wikt` on every run while a stage invoked directly does not, and B2's
  last stages were driven by hand while its `AUTHORED` entry was being sorted out. It is one word out of
  2,000, both of them B2-appropriate adjectives, and the fix is to keep the clean run's answer rather than
  pin the deck to a cache nobody can reconstruct. **Drive a rebuild through `run.py`, not through the
  stage you are debugging** — and note the check below could not have caught this by itself, since it
  compares a rebuild against a shipped file that was already unreproducible.
  **Re-running it must reproduce the shipped deck byte for byte**; that is the check to make after any edit,
  since every fault above is silent. Not part of the site.
- `.claude/goethe/` — the generator behind the Goethe decks: `decks/Goethe-A1-German.folio-deck.json`
  (**785 notes / 1,570 cards**), an **A2** built the same way (**1,072 notes / 2,144 cards**, the one deck
  on the shelf DELIBERATELY NOT COMMITTED — see the last sub-bullet) and a **B1**.
  **READ THIS FIRST (2026-11-16, the German beginner pass — its section is near the foot of this file).**
  **GOETHE A2 IS SHIPPED, AND IT IS 689 NOTES, NOT 1,072.** The 1,072 above was a deck that carded 342 of
  A1's headwords over again: `words_below()` read the lower deck's `German` field, which for a noun is
  markup (`<span class="uc-art uc-f">die</span> Hand`), so no noun was ever recognised as taught. It now
  reads `Word`. Eight more words were carded twice inside A2 itself (the Wortgruppenliste prints `Musik`,
  the alphabet `die Musik`), which `.claude/dedupe-glosses.py` refuses, so the deck could not be written
  at all once that pass existed; `select.py` keeps the alphabet's entry (gated off for A1). `emit.py`'s
  description was A1's sentences for every level and is now the level's own; the A2 Wortliste's address had
  moved (404); `build_deck.py` wrote the category `Goethe A1` on every level; and `case-order.py` refused a
  file straight out of `emit.py`, which is not compact JSON. The run writes 713 notes and the German
  record takes 24 more out (A1's words spelled another way: gern beside gern(e), jeder beside jed-, the
  seven reflexives). **EVERY GERMAN DECK IS NOW EDITED THROUGH `.claude/decks/german-fixes.json`, NUMBERED
  FROM `german-ids.json` AND ORDERED BY `german-order.json`** (📖 `.claude/decks/README.md` "The German
  decks"). **THE ORDER OF A REBUILD: `run.py --level a2` → `case-order.py` → `german-fix.js` →
  `build-german-sounds.js` → `build-lang-decks.js`.** A rebuild of A2 refreshes every meaning, form and
  sentence of that deck from the day's Wiktionary extraction and Tatoeba export (about 1.3 GB fetched) and
  nothing else; the record is then re-applied and the ids are numbered back. **NEVER RUN `--level a1`**
  (the deck must stay what the record expects: its inserts, its repairs and its order are keyed to the
  committed headwords) **OR `--level b1`** (it overwrites a deck this generator did not make). Goethe A1
  is 797 notes since the pass, twelve of them not the exam board's.
  **THE SHIPPED B1 IS NOT THIS GENERATOR'S OUTPUT AND `run.py --level b1` WOULD OVERWRITE IT** (Aug 2026,
  on the request to add the missing German decks). This entry said 2,525 notes / 5,050 cards, which is what
  the pipeline builds; the file in `decks/` is **1,786 notes / 3,572 cards**, supplied ready-made, and it
  lands on the very path `DECK_FILES['b1']` names. So the two claims had been contradicting each other on
  disk with nothing to say so — the catalogue reads whatever is there and reports it correctly either way.
  **Check a deck file's own counts against this entry before believing either**, and where they differ say
  which of the two the reader is actually being offered.
  **AND FOUR MORE GERMAN DECKS SHIP THAT THIS GENERATOR DOES NOT MAKE** (same request):
  `German-B2-Vocabulary` (3,000 notes / 6,000 cards), `German-C1-Vocabulary` (3,000 / 6,000),
  `German-C2-Vocabulary` (3,000 / 6,000) and `German-Phrases-Expressions` (976 / 1,952). They wear this
  pipeline's own shape — the `goethe` card type, its two templates, its subtitle wording and its `#8A5A2B`
  — and `goethe_level.py`'s `TITLES` / `DECK_IDS` / `DECK_FILES` name **a1, a2 and b1 and nothing else**,
  so nothing here can rebuild them and they are not named after the exam board, being levels the
  Goethe-Institut publishes no Wortliste for. Adding a B2 row to those tables would put a fifth German
  deck beside `German-B2-Vocabulary` rather than replacing it; **look at the file names in `decks/` before
  adding a level.**
  **EVERY CASE TABLE RUNS NOMINATIV, GENITIV, DATIV, AKKUSATIV** (Sep 2026, on request: the German school
  order, not the Nom/Akk/Dat/Gen the pipeline first printed). The source is `CASES` in `build_deck.py`,
  and the composed pronoun tables follow it with the genitive left out (Nominativ, Dativ, Akkusativ; the
  reflexive's Dativ, Akkusativ). **The shipped files were reordered by `.claude/goethe/case-order.py`
  rather than rebuilt**, for two reasons: four of the six are not this generator's output at all, and the
  two that are cannot be rebuilt byte for byte, the Wiktionary extraction being fetched fresh. That script
  moves whole rows and cells and nothing else, refuses a table it cannot read, and proves the untouched
  file round-trips first; 8,783 cards changed over the six decks. **`python3 .claude/goethe/case-order.py
  --check` exits 1 on a table out of order**, so run it after any rebuild or any new German deck.
  `python3 .claude/goethe/run.py [--level a1|a2|b1] [--no-fetch]`. Seven stages, caching its corpora and the
  Goethe-Institut's own PDFs in `.claude/goethe-cache/` (~1.3 GB, gitignored). PYTHON, like `.claude/dele/`
  and unlike every other helper here, and for the same reason: a further level is a re-run against the next
  Wortliste rather than a rebuild. **ONE LEVEL PER RUN** (`goethe_level` reads the level once, at import),
  and a level is taught on top of the ones below it, read out of the SHIPPED deck files so they cannot
  drift — the DELE arrangement exactly (A2's list REPEATS 330 A1 words and B1 repeats 571 of both, which is
  what `BELOW` removes). B2 has a published Wortliste of its own and would take a row in each of that
  module's tables plus a `BELOW` entry.
  **THE SECOND LEVEL IS WHERE THE PIPELINE'S ASSUMPTIONS WERE TESTED, and almost every one of them was a
  fact about A1's TYPESETTING rather than about German.** Six things it settled are worth carrying.
  · **THE PAGE GEOMETRY IS A TABLE, NOT A CONSTANT.** A1 is ONE pair of columns and A2 is TWO pairs side by
    side, so a page reads down the left pair and then down the right; a reader written for one finds half
    of the other. `HEAD_COLUMNS` / `LIST_PAGES` / `SUB_INDENT` / `GROUP_PAGES` / `FURNITURE` are per level,
    each measured off that PDF's own x-histogram. A1 also indents "ableitbare Nebeneinträge" and A2 has no
    such level at all, which is why `SUB_INDENT` may be None.
  · **A RULE THAT CANNOT BE MADE GENERAL IS GATED PER LEVEL RATHER THAN MADE CLEVERER** (`BRACKET_CONT`).
    In A2, eighteen lines OPENING on a bracket are continuations of the line above (`(Sg.)`, `(sich),`) and
    four are headwords; in A1 every one is a headword — the eight `(sich) anziehen` reflexives and
    `(Kredit)-Karte`. Two attempts at a single predicate each swallowed one of A1's shapes, so the rule is
    declared per list and is **inert on A1 by construction rather than by a re-run**.
  · **THE REFLEXIVE MARKER SITS ON EITHER SIDE OF THE VERB, and which side is a fact about the LIST.** A1
    writes `(sich) anziehen` and A2 writes `anziehen (sich)`, for the same word — nine prefixed against
    twenty-five suffixed. A prefix-only rule leaves twenty-five A2 verbs looked up under a lemma with
    `(sich)` on the end, which Wiktionary has not got; nothing throws and the cards come out bare.
  · **A2 PRINTS A VERB'S PRINCIPAL PARTS AND AN ADJECTIVE'S COMPARISON UNDER THE HEADWORD** and A1 does
    not (`besichtigen, besichtigt, hat besichtigt`; `gut, besser, am besten`), which is what most of
    `split_entry`'s new work is for — the deck builds both from Wiktionary, so what is wanted off the page
    is the first part. Two tests, because a paradigm is not always three parts: a part opening on an
    auxiliary, or more than one comma on an entry that is not a noun.
  · **THE ONE FAULT THAT COST REAL WORK WAS `der/das`** (`ART` in parse_goethe.py). A slash between two
    articles is ONE noun with two genders; the pair rule matches a slash before an article, so `der/das
    Blog` was split into halves and shipped as a card headed **`der`** with `Blog` filed as its partner.
    Three A2 entries. Inventoried over both lists rather than guessed.
  · **AND THE A2 WORK FOUND SIXTEEN FAULTY GENDER LABELS IN THE SHIPPED A1 DECK** — the argument for
    running a change across the SIBLING that the Library's importer already records. `der Erwachsene` was
    labelled "noun, feminine" (Wiktionary files the nominalised adjectives under the feminine) and twelve
    cards carried a raw two-letter code, "noun, mn". On a deck whose whole point is that the article's
    colour teaches the gender, a label contradicting the article teaches the opposite of what it shows.
    **THE LABEL NOW FOLLOWS THE ARTICLE THE CARD PRINTS** and Wiktionary is the fallback, and `by_article`
    narrows a merged homograph by the list's own article — which also stopped `der See` and `die See`
    rendering as the same card twice, both glossed "lake, sea, ocean", and took "momentum" off `der Moment`
    and "twig" off `der Reis` (those are `das Moment` and `das Reis`). 26 A1 notes changed, every one a
    correction. Two guards keep it honest: a record tagged with TWO genders answers to both (testing only
    its first tag cost `das Viertel` the meaning "quarter"), and the narrowed set must still carry a gloss
    (narrowing on gender alone left eight cards with no meaning at all).
  · **UNLIKE THE DELE, THERE IS NOTHING TO SELECT: the exam board publishes the word list, and the deck
    teaches it.** So `select.py` does no choosing — it settles which Wiktionary LEMMA each headword is and
    orders the result by frequency, where the Spanish pipeline's whole difficulty is deciding which 500
    words a level should hold. What replaces that difficulty is reading a two-column PDF (pdfplumber word
    x-coordinates, `COLUMN_X = 236` measured off the whole histogram rather than guessed — a threshold of
    230 silently truncated `die Sehenswürdigkeit, -en`, whose `-en` sits at 233) and building the German a
    card needs: the gender, the plural, the feminine, the paradigm. **The Wortgruppen — the numbers, days,
    months and colours the alphabetical list omits — are declared and then ASSERTED against the PDF's own
    pages 5–7**; that check is what found `der Monat`, which is in no list at all, and the gap is the exam
    board's and is recorded rather than filled.
  · **WHAT IS TAKEN FROM THE PDF IS THE WORD LIST AND NOTHING ELSE.** It prints an example sentence under
    almost every entry and not one is reproduced: those are the Goethe-Institut's own authored prose, where
    this deck's sentences come from Tatoeba and its meanings from Wiktionary. They ARE read while the
    pipeline is written — they are the evidence for which sense of `aus` or `laut` the list means, and for
    the `FORCE_POS` table's 83 multi-POS entries — but they do not travel into the deck, and
    `check-goethe.js` asserts no card text quotes the document.
  · **A FEMININE IS READ AND THEN CHECKED, because Wiktionary lists one wherever German CAN make one and
    not only where it uses one.** Read straight, `der Mann` shipped with `die Männin` beside it. Nothing in
    the tags separates that from `die Lehrerin` — all of them are a bare `['feminine']`, and Männin's entry
    carries an ordinary gloss whose only marks are a `Bible` CATEGORY on one sense and `rare` on the other.
    What does separate them is CURRENCY, measured on the frequency list the ordering already uses: **a
    feminine of a common masculine that appears not once in 50,000 words is not a word in use.** Mann
    222,707/Männin 0, Fisch 6,038/Fischin 0, Gast 5,053/Gästin 0 all fall; `die Doktorin` at 64 hits
    survives, and so do `die Absenderin` and `die Empfängerin`, ordinary words whose masculines are
    themselves too rare for the list to say anything about. Two more go for reasons that are not about
    frequency: a feminine equal to the headword is not a feminine (`Mensch` gave its own name, meaning the
    neuter `das Mensch`), and a STEM has none (`Lieblings-` gave `die Lieblingin`). 23 → 18.
  · **A GERMAN NOUN IS CAPITALISED, WHICH CUTS BOTH WAYS — AND AT THE HEAD OF A SENTENCE IT CUTS NEITHER.**
    The first two rules are what keep `fernsehen` off "dass Fernsehen schlecht für Kinder ist" and the
    adverb `morgen` off "heute Morgen"; the hole they leave is position 0, where every word is capitalised
    and the capital is therefore no evidence of a noun at all. `die Bitte` came out illustrated by "**Bitte**
    erklären Sie, warum Sie nicht kommen können", which is the particle `bitte` — **the other entry in this
    very deck**. So where the deck also teaches a lowercase word of the same spelling, the noun reading is
    declined in first position and the lowercase one keeps the sentence; it bites on the handful of words
    that are two words (bitte/Bitte, essen/Essen, morgen/Morgen) and separates all three cleanly.
  · **A TWO-TOKEN FORM IS A SEPARABLE VERB ONLY WHERE IT IS FINITE, and the rule had to be positive.**
    Blacklisting the shapes was tried twice and is the wrong shape: 4,779 of the deck's 5,301 distinct
    multiword forms are not separable pairs at all, in at least four families — Wiktionary's
    `includes-article` declensions (`der gute`, 8,288 of them), the two-word superlative (`am besten`),
    compound tenses (`hat gesagt`, which also made the build unreproducible, since a sentence then hit one
    key under two forms and which was recorded came off a set), and **names leaking out of citation
    metadata into `forms`** (`Sebastian Brant`, filed under `sein`). Requiring a finite tag keeps 522 and
    every one is `lade ein`, `höre auf`, `stelle vor`. The article ones bit hardest: the adjective `best-`
    resolves to the lemma `gut`, so its card came out with three sentences bolding `am`, `das` and `Die`
    and never `besten` — every count healthy, since the sentences really do contain the word.
  · **WIKTIONARY'S OWN SENSE ORDER IS THE SIGNAL** — the DELE ranks a sense by how SHORT its gloss is, which
    is a fair proxy in Spanish and gave `das Haus` as "theatre" and `gehen` as "to leave" here. The only
    reordering is to push a sense labelled obsolete or dialectal behind the plain ones, **and one more: a
    gloss that describes a grammatical FUNCTION rather than translating.** `haben` opened on "forms the
    perfect aspect" and gave "to have" second. **The tag `auxiliary` is the wrong test and was tried**: on
    the modals the auxiliary sense IS the meaning, so demoting it gave `müssen` Wiktionary's mangled
    intransitive reading ("to have to do something implied") ahead of "must". The gloss is what separates
    them, and swept over the deck all 21 glosses opening on "Used…" are usage notes and not one is a
    meaning. Where no rule can settle it the answer is written down and read off the list's own example:
    Wiktionary opens `werden` on the future auxiliary and the Goethe example is `Mein Sohn will Arzt
    werden`, so that one joins `möchten`, `geboren`, `lieber` and `der Lkw` in `AUTHORED`.
  · **A STEM ENTRY IS ILLUSTRATED BY ITS OWN FORM OR NOT AT ALL** (`own_stem_only`), a BAR and not a
    penalty, which is this pipeline's standing rule that under-marking beats mis-marking: as a penalty
    `Lieblings-` still took "**Liebling**, ich kann es dir erklären!", which is the noun and a different
    word from the prefix. Measured over all fifteen stems it costs NOTHING — barring the wrong sentence let
    a lower-scoring right one through.
  · **THE CARD IS ONE NOTE AND TWO TEMPLATES**, the Mandarin shape rather than the DELE's two-notes-per-word:
    785 notes, 1,570 cards, 1.59 MB. A corrected gloss is corrected in both directions at once and each
    direction keeps a schedule of its own. Its `.uc-field` needs a `min-width` the Mandarin decks do not,
    because German's commonest words gloss in ONE word and `ich` → `I` left an 80px stamp adrift in a 680px
    card under a rule spanning the whole of it.
  · **`check-goethe.js` is the browser half** and exists because `check-decks.js` skips the card-level
    checks for a deck that is not Mandarin — so everything German this deck is FOR is unchecked by anything
    until here. It studies the deck and asserts what the PAGE says (a coloured article and a plural, a
    paradigm with Präsens/Perfekt/Imperativ and its auxiliary, a comparative and superlative, der/die/das in
    three distinct colours) and **writes four screenshots to look at** — front, back, noun, verb, adjective
    — which is where the bolding fault and the `bitte` sentences were actually found. Two things it has to
    keep doing: **grade EASY** (a new card graded Good requeues as a learning step and the walk stands
    still) and **raise the day's allowance**, since five new cards is five function words and no noun, verb
    or adjective is ever reached. It takes the level as its argument (`node check-goethe.js b1`).
  **THE THIRD LEVEL IS WHERE THE LIST'S OWN TYPESETTING BECAME THE WHOLE JOB.** B1 is 2,529 headwords
  against A2's 1,300, set in a narrower column with two or three numbered example sentences under each, so
  it wraps constantly and in every direction — and a wrapped line read as a headword is a card for a word
  that does not exist. Seven things it settled are worth carrying.
  · **A LINE IS A CLUSTER OF TOPS, NOT A ROUNDED ONE, AND THAT CHANGE BROKE A1 IN A PLACE NOTHING WAS
    WATCHING.** B1 sets the regional-variant arrow 1.42 points above the headword it belongs to, which
    `round` files in the next bucket down, so `→` became a row of its own and — a row ending in an arrow
    being a continuation — swallowed the real headword under it. Clustering fixed that and merged two A1
    lines the rounding had kept apart: the running head at x 17 and the section letter at 143 sit on ONE
    line, so `Alphabetische A` and `wortliste ab` became entries and `ab` was lost. **The column, not the
    line grouping, is what should have separated them** — A1's `HEAD_COLUMNS` opened at 0 and now opens at
    140, with `SUB_INDENT` moved from 146 to 6 to stay relative to it.
    **AND IT WENT UNNOTICED FOR A SESSION BECAUSE THE BASELINE WAS THE CACHE.** `wortliste-a1.json` in
    `.claude/goethe-cache/` was already carrying the fault when it was copied as the "before"; the only
    honest baseline is **the committed deck rebuilt from the committed code**, which is what `git stash` and
    an md5 give in two commands.
  · **A VERB PARADIGM RUNS TO FOUR PARTS AND THE LINE OFTEN ENDS BEFORE IT DOES**, 58 times, and the break
    falls anywhere in it — after the auxiliary (`baden, badet, badete, hat` over `gebadet`, 25 of those),
    after a finite form whose separable prefix or reflexive pronoun wrapped (`sich amüsieren, amüsiert` over
    `sich, amüsierte sich, …`), inside a word (`hat geant-` over `wortet`). So the test is **the paradigm's
    own arithmetic** rather than the shape of the break: four comma-parts, the last not a bare auxiliary.
    Gated per level (`VERB_WRAP`) because A2 prints a bare `abholen` as a headword and the rule joins it.
  · **THE UMLAUT MARK COMES BACK AS A CURLY QUOTE ON ONE ROW IN THREE HUNDRED** (`die Angst, “-e`) and the
    marker's hyphen is set clear of its ending on two more (`der Klick, - s`). Both are repaired in
    `fix_glyphs`, before anything reads the row — a mark that is not a mark is a noun shipped under a lemma
    no dictionary has, and the count of nouns stays perfect throughout.
  · **A FEMININE IS RECOGNISED BY COMPARISON, NOT BY CONSTRUCTION.** Adding `-in` to the masculine catches
    `Absender`/`Absenderin` and misses every noun that umlauts (`Anwalt`/`Anwältin`, `Arzt`/`Ärztin`) and
    every weak masculine in `-e` (`Kollege`/`Kollegin`) — eight adjacent pairs, each of which then ships as
    a card of its own with **no meaning at all**, Wiktionary glossing a feminine "female equivalent of X".
    Fixing it also gave A2's `der Partner` the feminine it had been missing.
  · **A LEMMA WHOSE EVERY SENSE IS A POINTER HAS NO MEANING TO CARD, AND THE MEANING IS AT THE OTHER END.**
    Nineteen B1 words are filed as inflections or variants — `Früchte` "plural of Frucht", `ausgebildet`
    "past participle of ausbilden", `die Mail` "alternative form of E-Mail", `Bub` "alternative form of
    Bube", `Coiffeuse` "female equivalent of Coiffeur". `extract_kaikki` now takes a **third pass** to fetch
    the pointer targets and `pointed_glosses` follows them **only when there is nothing else**, so every
    earlier level is inert. It is the general form of what the `STEM` table does by hand.
  · **THE REGIONAL NOTE IS THE LIST'S OWN COLUMN AND IT WRAPS FIVE DIFFERENT WAYS** — before the arrow,
    after it, on a country code and a comma (`→ A,` over `CH: Pension`), with the whole bracket on the next
    line (`(D) → A: e-card`), and once at the very tail of a phrase the note has already named. Each was
    inventoried before it was written; the last is a single row, and left alone it ships a card for the bare
    verb `gehen/sein`.
  · **WHAT WIKTIONARY CANNOT GLOSS IS AUTHORED, NEVER DROPPED.** B1's residue is 40 words — the
    compound-forming prefixes (`Bio-`, `Schwieger-`, `Sonder-`), the correlative conjunctions (`weder …
    noch`, `je … desto …`), the phrases (`sich scheiden lassen`, `in Rente gehen/sein`) and the Austrian and
    Swiss words the list gives entries of their own (`der Führerausweis`, `die e-card`, `der Zivilstand`) —
    and each is written into `AUTHORED` with its country where the country is the point. `build_deck` still
    REFUSES a card with no meaning, which is what keeps that list honest.
  · **A1, B1, B2, C1, C2 AND THE PHRASES ARE IN THE REPO AND A2 IS NOT** (Aug 2026; **A2 WAS BUILT AND
    COMMITTED ON 2026-11-16**, with the rule below kept: its `.gitignore` line is gone and the file is in
    the repo, so nothing in `decks/` is present and ignored), and the reasoning
    changed under it. It was A1 alone, on the request that these are files to hand a reader for import
    rather than something the site should carry, and `.gitignore` named the rest so a `git add -A` could
    not sweep one in. **THE LANGUAGES SECTION MADE THAT UNTENABLE FOR ANY DECK THAT IS ON DISK**: the
    catalogue is built by READING `decks/`, so a deck that is present and ignored is one the shelf offers
    and the deployed site cannot fetch — an Add button that 404s on the live site and nowhere else, seen
    by nobody but the reader who presses it. It happened to the B1 deck, which was ignored as a build
    artefact and then catalogued the day it was asked for by name. **So the rule is now that anything in
    `decks/` is either committed or absent**: A2 stays ignored and is not built by default, and
    `test-lang-decks.js` asserts no catalogued deck is gitignored. Nothing on the site LINKS to a deck
    file — the Languages section fetches one on Add — and a community deck is still user content, which
    is why none of them goes in the changelog.
  **Re-running it must reproduce the shipped deck byte for byte**; that is the check to make after any edit,
  since every fault above is silent — **and it has to be run on every level, since the parser is shared**:
  A1 must stay byte-identical to what is committed, and A2 and B1 must reproduce themselves. Not part of
  the site.
- `.claude/delf/` — the generator behind the French decks, **all six levels plus the expressions**:
  `decks/DELF-A1-French.folio-deck.json` (**446 notes / 892 cards**, 0.78 MB),
  `decks/DELF-A2-French.folio-deck.json` (**589 / 1,178**, 1.37 MB),
  `decks/DELF-B1-French.folio-deck.json` (**895 / 1,790**, 2.34 MB),
  `decks/DELF-B2-French.folio-deck.json` (**1,654 / 3,308**, 3.96 MB),
  `decks/DALF-C1-French.folio-deck.json` (**3,231 / 6,462**, 5.91 MB) and
  `decks/DALF-C2-French.folio-deck.json` (**431 / 862**, 0.53 MB), community decks rather than site
  content: `python3 .claude/delf/run.py [--level a1|a2|b1|b2|c1|c2|phrases] [--no-fetch]`.
  **THE FRENCH SET IS EIGHT FILES SINCE THE BEGINNER PASS (Nov 2026; reasoning and measurements in "The
  French beginner pass" below), and the counts above are the generator's, not the shelf's** (A1 is 476
  notes, A2 584, B1 893, the phrases 395). The rules a later change must keep: **A CARD ID IS PINNED TO
  ITS NOTE** in `.claude/decks/french-ids.json` (deck → headword → number; the sounds deck → row key →
  number), and `french-fix.js` APPLIES the pin, so a deck rebuilt by `run.py` (which numbers by position)
  is numbered back; a removed note's row moves to `_retired`, a rename renames the key. **A DECK FILE IS
  EDITED ONLY THROUGH A RECORD**: `paradigm-fixes.json` (the folds; `paradigm-fix.js`, first) and
  `french-fixes.json` (inserts, moves, genders, senses, hints, descriptions; `french-fix.js`, second),
  both re-applied after a rebuild. **THE ORDER IS A FILE** (`french-order.json`, written by
  `french-order.js`): DELF A1's teaching order and the phrases' reading-level tiers. **THE SOUNDS DECK
  IS BUILT, NOT WRITTEN** (`build-french-sounds.js` from `french-sounds.json` and the shipped A1), reads
  no live source, and is of card type `frsound`, so every French tool selects its decks by card type
  (`delf`) and never by file name. `french-fix.js --check` and `build-french-sounds.js --check` run in CI
  (`paradigm-fix.js --check` does not: run it by hand). After a rebuild:
  `paradigm-fix.js`, `french-fix.js`, `build-french-sounds.js`, `../build-lang-decks.js`. Six stages, run by
  `run.py`,
  caching its corpora in `.claude/delf-cache/` (~760 MB, gitignored). PYTHON, like `.claude/dele/` and
  `.claude/goethe/` and unlike every other helper here, and for the same reason: a further level is a
  re-run against the next page rather than a rebuild. **ONE LEVEL PER RUN** (`delf_level` reads the level
  once, at import), and a level is taught on top of the ones below it, read out of the shipped deck FILES
  so they cannot drift — the DELE and Goethe arrangement exactly. The ladder is complete, so `LISTS` and
  `BELOW` name every level the source publishes.
  · **THE DIPLOMA CHANGES ITS NAME AT C1, AND THE DECK HAS TO CHANGE WITH IT** (`EXAM` in
    `delf_level.py`). The **DELF** covers A1–B2; C1 and C2 are the **DALF**, the *diplôme approfondi de
    langue française* — a different diploma under the same authority — so those two files are
    `DALF-C1-French` and `DALF-C2-French` with deck ids `dalfc1` / `dalfc2`, and the exam name is a
    TABLE rather than a literal in the prose (two sites in the description read it). A level above B2
    calling itself a DELF would be telling its reader something false about the exam it is for. **The
    GENERATOR keeps its own name** (`.claude/delf/`, `delf_level`) — that is what the pipeline is
    called, and renaming it would churn every stage for nothing. The four existing titles, ids and
    filenames are derived from the same table and were verified unchanged.
  · **THE WORD LIST IS NOT AN EXAM BOARD'S, AND THAT CHANGES WHAT THE PIPELINE MAY DO WITH IT.** The
    Goethe deck teaches the Goethe-Institut's own published Wortliste, and its standing rule is that the
    list IS the syllabus — a word the sentence corpus cannot illustrate still ships, because the board
    sets the scope and the corpus gets no vote. **France Éducation international publishes no such list
    for the DELF or the DALF**: it publishes a syllabus of THEMES, and the reference that turns those
    into words
    (Beacco et al., *Niveau A1 pour le français*, Didier) is a commercially published book. So the list
    here is a third party's — the six pages of minddory.com at 384, 554, 893, 1,673, 3,220 and 376 words
    — and **a
    compilation with typos in it has no authority to defer to**. Its defects are repaired, every repair
    is declared in `REPAIRS_BY_LEVEL` with the reason, and the deck's own description tells the reader
    whose list it is.
    **AND THE LIST IS GRADED BY FREQUENCY, WHICH WAS MEASURED RATHER THAN TAKEN ON TRUST** — the check
    to run before building a level nobody has looked at. Ranked against the OpenSubtitles list the six
    pages' medians run **700 / 1,754 / 4,861 / 15,490 / 18,538 / 21,194**, and the share falling in the
    commonest five thousand runs **88% / 80% / 50% / 11% / 6% / 4%** — monotone both ways, so each page
    really is rarer vocabulary than the one below it and "is C1 junk?" is a measured no.
    **BUT THE CORPUS BEHIND THAT RANKING IS FILM AND TELEVISION SUBTITLES, AND THE HIGHER THE BAND THE
    MORE ITS CHARACTER DOMINATES.** At A1 the commonest words are the commonest words whatever the
    corpus; by C2 the corpus's own character is all that is left, and its 376 words are Star Trek
    (*hyperespace*, *téléportation*, *symbiote*, and among the dropped entries *cardassien*,
    *romulien*, *phaseur*, *réplicateurs*), hospital drama (*anévrisme*, *défibrillateur*,
    *pneumothorax*), crime procedural (*légiste*, *perquisition*, *macchabée*) and the occult
    (*exorcisme*, *grimoire*) — **rare French worth knowing, and not the abstract argumentative register
    a DALF C2 candidate is examined on**. The answer is neither to withhold the deck nor to let its name
    make a claim it cannot keep: **`LIST_NOTE` in `emit.py` is a per-level paragraph, written only for
    c1 and c2**, telling the reader exactly that in the deck's own description. The lower four need
    none.
  · **AND THE PAGES ARE ADDED TO, WHICH IS A DIFFERENT ACT FROM REPAIRING THEM AND NEEDS ITS OWN
    WARRANT** (`SUPPLEMENT_BY_LEVEL` in `wordlist.py`; Aug 2026, on request — "add more core words or
    less common ones where appropriate"). Everything in `REPAIRS_BY_LEVEL` is a correction: the list
    printed something and the something was defective. An addition is not, and the pipeline's standing
    position is that the list is somebody else's. **The warrant is that a frequency cut is not a
    language, and it fails at BOTH ends — measured, over all six shipped decks against the same
    50,000-word list.**
    **AT THE TOP THE CLOSED CLASSES COME THROUGH WITH HOLES IN THEM, because a frequency cut has no
    notion of a paradigm.** The A1 deck taught **`pas` and not `ne`** — a learner could not form a
    negative sentence — and taught `je`, `tu`, `il`, `elle`, `nous` and `vous` but not **`on`**, which
    is how French says *we*. Absent from all six: `ne` (rank 17), `on` (21), `ça` (22), `si` (38), `du`
    (39), `y` (40), `au` (50), `moi` (52), `comme` (63), `toi` (69), `lui` (72) — **eleven of the
    hundred commonest words in the language**, plus the demonstratives, the relatives and the
    contracted articles. The DELE pipeline reached this first and states it in one line: a 500-word A1
    list without `yo` and `tú` is not an A1 list.
    **AT THE BOTTOM THE CORPUS SIMPLY DOES NOT CONTAIN THE REGISTER**, which is the C2 finding above
    arriving from the other side: no amount of counting subtitles turns up the connectives and abstract
    vocabulary of argument, because they are not in the thing being counted. So **the two halves have
    two different warrants and are kept apart on purpose** — the lower levels' additions are DERIVED
    (the commonest words no deck taught, read off the same frequency list that orders the cards, then
    hand-filtered for the proper nouns, English and swearing a subtitle corpus is full of) and C1's and
    C2's are **AUTHORED**. 253 words in all: 67 / 44 / 9 / 8 / 53 / 72.
    Four things about it are decisions rather than lists.
    **FREQUENT IS NOT THE SAME TEST AS EVERYDAY, and at A1 the difference is the whole filter.** The
    subtitle corpus puts `meurtre`, `prison`, `arme` and `capitaine` inside the first eight hundred
    words of French — frequent because of what films are about, not because a beginner needs them — so
    the A1 additions are the ones that are frequent AND ordinary, and those are left for the levels
    whose own pages print them.
    **A GROUP CARRIES THE REASON IT IS THERE, and the reader is told**: the table is keyed by a phrase
    finishing "the level's own list does not print …", and `emit.py` reads those back into the
    description, with a different sentence for the derived half and the authored half. A deck that says
    "the list is a third party's" and then quietly teaches two hundred words the third party never
    printed has told the reader something false about its own scope.
    **`page` AND `raw` ARE NOT THE SAME LIST**, which is the one thing here that would have gone wrong
    silently: the description says "Of its 384 entries, 3 are misspelt", which is a claim about the
    PAGE, and counting the supplement into `repairs.json`'s `raw` would have every level report a page
    longer than the one anybody can go and read.
    **AND A PHRASE IS SEPARATED BY `|`, NOT BY A SPACE** — the B1 lesson in another coat, and it bites
    harder here, since half of what C1 and C2 add IS a phrase (`dans la mesure où`, `quand bien même`,
    `si tant est que`). A group whose value carries a `|` is a list of phrases; anything else splits on
    whitespace as before.
    Its own supporting changes: **six `FORCE_POS` rows** where the dump's first record is a different
    part of speech from the word being taught (`voici`/`voilà` are filed as VERBS and would be sent to
    the conjugation builder for a paradigm they have not got; `sauf` leads as the adjective *safe* and
    `envers` as the noun *the reverse*; `or` leads as *gold* and `partant` as a runner in a race), and
    **`AUTHORED` glosses for the contracted articles**, which are the clearest case in that table of a
    gloss that has to be written — `du`, `au` and `aux` are pointer-only records pointing at `de` and
    `à`, so the pointer walk hands back the meaning of the OTHER half of the contraction and says
    nothing about the word in front of the reader.
    **`CLOSED_FORMS` in `build_deck.py` is the other half, and it is what stopped the supplement being
    four cards where one will do.** `forms_html` reads the dictionary, which supplies a feminine for a
    noun and an agreement for an adjective and **nothing at all for a pronoun or a determiner** — so
    `celui` came out taught alone, its `celle`, `ceux` and `celles` being bare pointers back to it with
    no meaning of their own, and `mon` was carded without `ma` or `mes`. Hand-written, because these
    ARE the closed classes: enumerable, unchanging, and precisely the exceptions any derived rule would
    be about. One trap it hit: **`mien`/`tien`/`sien` are filed as ADJECTIVES**, so the adjective branch
    already reads `mienne` off the dictionary and a `feminine` row here printed the feminine twice on
    one card; what the dictionary cannot say is that the word takes an article, which is the whole
    difference between `mon livre` and `le mien`.
  · **`combine.py` IS THE SIX IN ONE IMPORTABLE FILE** (`python3 .claude/delf/combine.py`, Aug 2026, on
    request), a subdeck per level: **7,249 notes / 14,498 cards, 13.9 MB**, inside app.js's caps
    (12,000 NOTES — what the file holds — and 48 MB), both of which it restates and refuses to exceed
    rather than leaving the failure to be found on a phone.
    **THE TREE IS FLAT, AND THAT IS THE DIFFERENCE FROM THE SPANISH ONE.** `dele/combine.py` nests a
    direction inside each level, because a DELE deck writes the study direction into the card's own
    `sub` — it is two notes per word, one each way. A French deck is ONE note with TWO TEMPLATES, so
    the direction is not a subdeck and **cannot be made one**: `sub` is a property of the note, and the
    note is both directions. What replaces it is better and costs nothing, since app.js already draws a
    level's two templates as rows of their own beneath it — so the reader gets `A1` → `French →
    English` / `English → French` out of a file with one `sub` per level and no `::` in it anywhere.
    **THE EXAM NAME CHANGES AT C1 AND THE TITLE HAS TO SAY SO** — `DELF A1–B2 & DALF C1–C2 — French`,
    built by walking `delf_level.EXAM` rather than typed, so it cannot drift from the six files it is
    made of; a combined deck called `DELF A1–C2` would be making a claim about the exam that is false
    for a third of it. The rest is the Spanish version's discipline unchanged: ids renumbered
    `u_delfall_N` (a combined deck reusing `u_delfa1_1` collides with an installed A1 in the shared
    `UCARDS` store and studies the wrong card), the type block **asserted** identical across the six
    rather than assumed, every figure in the description COUNTED off the cards, and no clock read, so
    the same inputs write the same bytes and a diff means something. Here the note count IS the word
    count, which the Spanish version cannot say — a pair card there may teach two words, so how many
    WORDS a level teaches is not derivable from its shipped file at all.
    **IT IS GITIGNORED, like the Spanish one**: a combined deck is an ARTEFACT of the levels it
    combines, so committing it duplicates every megabyte the repo already carries for them, and one
    command regenerates it byte for byte.
    **`check-combined.js` is its browser half** and exists because everything `check-delf.js` asserts
    about a French card is true of this file by construction — the cards are copied over unchanged —
    while everything `combine.py` BUILDS fails silently: an id collision studies the wrong card with
    both decks on the shelf and their full counts showing, a lost `sub` lands seven thousand words in
    one undivided pile, a mismatched type block renders one level with another's templates, and a file
    over the note cap is refused with a message about the file rather than about the deck. So it
    imports the real file through the real picker, asserts the six subdecks and the direction rows
    underneath them, adds A1, studies it, and checks **the word dealt is one of A1's**.
    **THE REPAIR TABLE IS PER LEVEL, AND SO IS EVERY SENTENCE WRITTEN ABOUT IT.** A repair is a statement
    about ONE page, so a flat table shared across levels fires a merge on a list with nothing to merge —
    silently, since a repair whose source word is absent does nothing and reports nothing — and, worse,
    applies one page's correction to another nobody has read. The same fault had already been made twice
    in prose: `check-delf.js` hard-coded A1's five broken entries and three duplicate pairs as literals
    and **failed on A2 over `cinéma`, a word that page does not print**, and the deck's own DESCRIPTION
    told an A2 reader about `chaussures` while saying nothing about its own seven duplicates. Both are
    derived now — the checker parses `REPAIRS_BY_LEVEL` out of `wordlist.py`, and `wordlist.py` writes a
    `repairs.json` the description reads back. **A level-parameterised thing with one level's answers
    baked into it does not guard the rule, it pins a stale copy of it.**
  · **THE DEFECTS WERE FOUND BY A MEASUREMENT, NOT BY EYE.** Looking every entry up in the dump, **four
    of the 384 have no French record at all** — `exercise` (the English spelling of *exercice*), `france`
    (uncapitalised), `cinema` (the accent dropped, and `cinéma` is on the list too) and `loud`, which is
    an English word — and **four more are the same word printed twice** (`chaussure`/`chaussures`,
    `parent`/`parents`, `salle de bain`/`salle de bains`). Four in 384 is a sharp test rather than a
    suggestive one, and all four are the ones a reader would flinch at. `loud` is DROPPED rather than
    guessed at: `lourd` is the obvious near-miss and choosing it would be composing a syllabus entry out
    of a typo. **`renter` is the one repair the dictionary does not make for us and is marked as such** —
    it IS a French word, meaning to yield an income, so the no-record test walks past it; what gives it
    away is that it lands LAST of 379 in the frequency ordering, among `regarder` and `rester`, in a list
    with no word for coming home. **What is deliberately NOT repaired is the harder half**: `chaussettes`,
    `sandales` and `devoirs` are printed only in the plural and stay there, since each is a real word in a
    real form and normalising them would be editing a syllabus rather than correcting an error.
    **THE A2 PAGE HAS THE SAME TWO DEFECTS AT THE SAME RATE, WHICH IS THE ARGUMENT FOR RUNNING BOTH
    MEASUREMENTS ON EVERY NEW LIST** rather than trusting that a longer page was compiled more carefully:
    one accent dropped off a word the list also prints correctly (`temperature` beside `température`) and
    four nouns printed in both numbers (`cheveu`, `loisir`, `personne`, `quelque`). **A COLLISION IS NOT A
    DUPLICATE UNTIL IT HAS BEEN READ**: `âge`/`âgé` collide within A2 and are the noun and the adjective,
    and `salé`/`sale`, `sucré`/`sucre` and `sûr`/`sur` collide ACROSS the levels and are six different
    words — nothing has to be done about those, since `words_below()` excludes by exact spelling.
    **AND A THIRD SHAPE OF DUPLICATE IS INVISIBLE TO BOTH SWEEPS: the same word printed in both GENDERS.**
    Neither the no-record test nor the accent sweep nor the singular/plural sweep can see `joli`/`jolie`
    or `voisin`/`voisine`, because all four are real words in real forms. What shows it is **a card whose
    Forms row names another card** — which `parti`/`partie` (party against part) and `surpris`/`surprise`
    (surprised against a surprise) also do and deliberately are not. Read all four before merging any.
    **AND A FOURTH: the bare infinitive beside its pronominal.** A2 prints `promener` AND `se promener`,
    `sentir` AND `se sentir`. Those are NOT merged — they are different verbs — but they came out sharing
    glosses and an example; see the two entries below.
    **THE B1 PAGE ADDS A FIFTH SHAPE AND IT IS THE ONE THE EARLIER RULE FORBIDS: an INFLECTED FORM
    printed as a headword.** `aspects` and `profondes` are a plural noun and a feminine-plural adjective,
    so both build a card headed `l'aspects` / `un aspects` — ungrammatical French on a card whose whole
    subject is the article a word takes. **It looks exactly like A1's `chaussettes`, which is deliberately
    NOT repaired**, and what separates them is whether the list ALSO prints the citation form: A1 prints
    `chaussettes` alone, so the plural is that syllabus's entry and normalising it would be editing a
    syllabus; B1 prints neither `aspect` nor `profond`, so those are not a choice about scope but a slip
    that leaves the level without the word at all. **Ask what the list would look like if the entry were
    deliberate**, rather than matching the shape. Its other defects are the two already met — two letters
    dropped (`implquer`, `questioner`, both beside the correct spelling) and four nouns printed in both
    numbers (`étude`, `média`, `sentiment`, `solde`).
    **THE B2 PAGE HAS THIRTY-THREE DEFECTS AND THAT IS THE SAME RATE, WHICH IS THE MEASUREMENT WORTH
    TAKING RATHER THAN THE COUNT**: 33 of 1,673 is 2.0% against A1's 8 of 384 at 2.1%, so a list four
    times longer is not four times worse and the sweeps simply have four times as much to find. What
    makes it far easier to read than the count suggests is that **the page is ALPHABETICAL and every
    defect sits immediately beside its own correct spelling** — `aboroder` after `aborder`, `emettre`
    before `émettre`, `tenacité` before `ténacité` — which is better evidence of what was meant than any
    inference, and which makes nineteen of the thirty-three merges rather than corrections. **Read the
    NEIGHBOURS of a defect before deciding what it was.** Four things it settled beyond that:
    · **A COLLISION IS STILL NOT A DUPLICATE, and at B2 the ratio flips.** Stripping the accents finds
      eight twins and only three are duplicates: `contraste`/`contrasté`, `controverse`/`controversé`,
      `enthousiasme`/`enthousiasmé` and `stéréotype`/`stéréotypé` are a noun beside an adjective in each
      case, as `contrainte`/`contraint` and `étendue`/`étendu` are, and `composant`/`composante` and
      `dominant`/`dominante` are two nouns with real independent records. **Eight of the thirteen
      collisions are two words**; a rule applied to the shape would have merged them all.
    · **THE DANGEROUS ONES ARE THE ENTRIES WITH A SECOND, RARER RECORD**, because a bare form-of record
      loses to the next and the card then teaches the rarity. `volatile` would card as *a fowl* rather
      than as the feminine of `volatil`, `revenue` as *the action of game leaving the forest to graze*
      rather than as the noun beside it, and `explicit` — which IS French, for the closing words of a
      medieval manuscript — as that, beside `explicite` on the same page. **No sweep here can see one**:
      the word has a record, so the no-record test passes it, and the record is not a pointer, so the
      only-pointer test passes it too. They were found by reading the collisions.
    · **THE PARTICIPLE-AS-ADJECTIVE CLASS SCALES WITH THE LEVEL AND GAINS A SECOND SHAPE.** 27 of B2's
      entries have nothing but a pointer against B1's 11, and after the merges fourteen need `FORCE_POS`
      + `AUTHORED` — including two PRESENT participles (`contrastant`, `convergent`), which B1 had none
      of and which need it for the same reason, `convergent` also being the third-person plural of
      `converger`.
    · **AND `déchets` IS WHERE A1 AND B1 STOP LOOKING LIKE THEY CONTRADICT EACH OTHER.** A1 keeps
      `chaussettes` and B1 repairs `aspects`, and the test that separates them is a fact about the WORD:
      is the plural how the word is normally met? French says *les déchets* for waste, so it stays — and
      staying means writing it into **`PLURAL_ONLY` in `build_deck.py`**, which is hand-written for
      exactly this reason. A word in that table cards as `les chaussettes` and one outside it as
      `l'aspects`, which is the whole of B1's justification and is worth knowing before trusting it: the
      Wiktionary records of the two are identical.
    **THE C1 PAGE'S DEFECTS ARE THE SAME FIVE SHAPES AT 3,220 ENTRIES**, which is the point: fifty-odd
    rows, and not one of them a shape the four levels below had not already met — nine accents dropped,
    twelve duplicates, fourteen feminines and three plurals standing in for their citation form, and
    fourteen with no record at all. **Only the LIGATURE is new** (`manoeuvre` for *manœuvre*, `écoeurant`
    for *écœurant*), and it is the accent case wearing another coat: `œ` is a single letter, so a page
    that types it as two has misspelt the word exactly as one that drops a circumflex has. Its
    participle-as-adjective class is B2's at three times the size — **46 rows of `FORCE_POS` +
    `AUTHORED`** — and `PLURAL_ONLY` gained `oreillons`, `ossements` and `pourparlers`, three more words
    French does not have a singular for in ordinary use.
    **AND THE C2 PAGE IS THE ONE WHOSE DEFECTS ARE MOSTLY NOT DEFECTS.** Seventeen rows against C1's
    fifty on a page a ninth the size, and sixteen of them are drops: `cardassien`, `romulien`,
    `excalibur`, `prométhée`, `phaseur`, `métamorphe`, `nobel`, `sapiens`, `mystic`, `maxim`, `serial`.
    A proper noun and an English word are what the no-record test is for, and finding eleven of them in
    376 entries is the same finding as the subtitle-corpus measurement above, arriving from the other
    side. **The one repair is an accent** (`eventreur` beside `éventreur`, a duplicate). What that means
    for the pipeline is that a page can be clean and still be wrong for its name — the defect count says
    nothing about whether the list is the right list, which is why `LIST_NOTE` exists and is not a
    repair.
  · **WIKTIONARY'S OWN RECORD ORDER IS THE SIGNAL, and a preference list is not** — the Goethe build
    reaches this about SENSES (a commoner sense is not a shorter one) and it holds one level up, about
    which PART OF SPEECH an entry leads with. Measured: a fixed order (noun, then verb, then adjective…)
    disagrees with the first record on **73 of the 379 words**, and reading all 73 the first record is
    right almost every time — `être`, `avoir`, `aller`, `parler` and `dire` are verbs that happen to have
    a noun record, `grand`, `beau`, `petit` and `vieux` adjectives that happen to have one. French
    nominalises so freely that preferring `noun` makes two thirds of the deck a noun, which is how the
    first build came out with **245 nouns and 35 verbs** against the true 195 and 43.
  · **A FORCED CLASS MUST WIN EVEN WHERE THE DICTIONARY HAS NO RECORD FOR IT.** `une` is the indefinite
    article, which Wiktionary files under `un` as a bare form-of with no senses of its own — so the only
    record for `une` carrying a real sense is the NOUN, *la une*, a newspaper's front page. Read with
    `FORCE_POS` as a mere preference, the entry fell through to that noun, took the feminine article,
    elided it, and the card came out reading **`l'une`** with a forms row offering *une une*. The table is
    hand-written and every row was read off the page, so where it names a class the dump has no record
    for, the class stands and the meaning comes from `AUTHORED` — and a forced class with no record is
    now REPORTED on the run, because otherwise the build dies at the blank-meaning guard with no clue why.
  · **…AND ON A2 THE PIPELINE ALREADY HANDLED THE FAMILY THAT LOOKED WORST, which is worth measuring
    before writing a table.** Swept over all **159** of that list's multi-record entries, a record whose
    every gloss is a form-of pointer already loses to the next, so `produit`, `tapis`, `fermé`,
    `amusant`, `pressé`, `bruyant`, `surprise` and `droite` come out right untouched. **Ten do not, and
    they are two shapes.** A DEVERBAL NOUN FILED AHEAD OF ITS VERB — `devenir` glosses "future" and
    `toucher` "the act of touching, a way of touching, the sense of touch", both real nouns and neither
    what a learner means by the word; nothing structural separates those from a word that genuinely is a
    noun first, so they were found by reading. And A RARE SENSE FILED AHEAD OF THE EVERYDAY ONE, which is
    the A1 table's own `journal`/`menu` shape at greater length: `pendant` leads with the participle
    "hanging" where the word is *during*, `parti` with a heraldic adjective and "drunk" where it is the
    political party, `cher` with the vocative "dear, honey, hon" where it is *expensive*, `reçu` with
    "accomplished" where it is a receipt, `général` with the military rank, and `devoir` with the noun
    "duty, homework" — **which A1 already teaches as `devoirs`, so at A2 the word left to learn is the
    verb *must***.
  · **…AND ON B1 THAT FAMILY IS A SINGLE CLASS OF ELEVEN: the PAST PARTICIPLE used as an adjective.**
    `reconnu`, `lié`, `énervé`, `guéri`, `examiné`, `soulagé`, `amélioré`, `estimé`, `équilibré`,
    `dominé` and `découragé` are all printed by the list without their verbs, and Wiktionary files each
    as "past participle of X" — a record with no meaning of its own, so the card came out glossed as the
    BASE VERB (`reconnu` as "to recognise") on a level that does not teach the verb. Forced to `adj` and
    given an `AUTHORED` gloss apiece, which is the `une` rule at eleven times the scale: **a forced class
    the dump has no record for is REPORTED on the run**, and the eleven lines it prints are the check
    that the table has not drifted from the list.
    **THEIR EXAMPLES ARE COMPOUND TENSES AND THAT IS CORRECT, NOT A COLLISION.** A participle mostly
    appears after an auxiliary, so `estimé` is illustrated by "Nous avons estimé les dommages à mille
    dollars" — the verb, on a card glossed "estimated, valued", which shows the reader exactly that
    meaning in use. The `été` rule does not fire here and must not: there the noun and the participle are
    DIFFERENT WORDS, where these are one word in two classes.
  · **A FEMININE TAKES ITS OWN ARTICLE, NOT THE HEADWORD'S** — the sharpest fault of the A2 batch and it
    was in the SHIPPED A1 deck too. The forms row was written `'la ' + fem`, so it printed **`la
    étudiante`**, `la amie`, `la employée`: ungrammatical French, on a card whose entire subject is which
    article a word takes, directly under a headword correctly reading `l'étudiant`. It survives because a
    feminine begins with the same letter as its masculine and so gets it right often enough to look like
    an exception rather than a rule — the elision has to be recomputed for the feminine, and `elides()`
    was already sitting there unused by that line. One A1 card changed (`ami`).
  · **`œ` AND `æ` ARE VOWELS**, and leaving them out of the elision set is how **`le œuf`** reached a
    card. They are single letters rather than the two-letter sequences they look like, so a set written
    out of the ASCII vowels plus the accents misses them — and `œuf`, `œil` and `sœur` are exactly the
    words a beginners' list carries.
  · **A MONTH TAKES NO ARTICLE AND A DAY WITH ONE MEANS SOMETHING ELSE.** `le janvier` is not French;
    `le lundi` is French and means "on Mondays", so an article there changes the card from the NAME of the
    day into a habit. Both groups print bare and the gender still shows in the label line. The SEASONS
    keep theirs, because that is how they are said (`le printemps`, `l'été`).
  · **THE ELIDED ARTICLE HIDES THE ONE THING IT IS THERE TO TEACH**, which is the French problem the
    German deck never had: `le` and `la` both become `l'`, so `l'arbre` and `l'année` print the same
    article and say nothing about gender — and the words it happens to are not marginal (`l'eau`,
    `l'homme`, `l'école`, `l'hôtel`, `l'argent`). `un` and `une` do not elide, so those **25** cards carry
    the indefinite form as well, on exactly the words that need it rather than on all of them.
  · **A NOUN'S EXAMPLES MUST NOT BE SENTENCES WHERE THE SAME STRING IS A PARTICIPLE** — the German deck's
    `essen`/`das Essen` collision in a language with no capitalisation to settle it. `l'été` is the summer
    AND the past participle of `être`, so the card teaching *summer* was illustrated with "Tout le monde a
    **été** invité sauf moi", which is grammatical, correctly translated and about the wrong word. The
    ambiguity penalty cannot help, because every occurrence of `été` is ambiguous and the penalty falls on
    all of them equally. What separates the readings is POSITION: a participle follows a conjugated
    `avoir` or `être`, where a noun would need a determiner in between (`a été invité` against `a un été
    chaud`). **Written as "the token before it", the rule caught that sentence and walked straight past
    `n'ai jamais été`** — French puts adverbs between the auxiliary and the participle — so the fault
    survived its own fix and the card simply showed a different wrong sentence. It is a short scan back
    that stops at a determiner; it changes two cards, `été` and `marché` (the participle of *marcher*,
    which nobody had spotted), and both were wrong before.
  · **A HYPHEN EITHER ATTACHES A CLITIC OR BUILDS A COMPOUND WORD, and the tokeniser cannot tell them
    apart** — `-` is not a word character, exactly as the apostrophe is not, which is right half the time.
    `Donnez-moi`, `pensez-vous`, `Amuse-toi` and `adresse-t-il` are the verb the card teaches with its
    pronoun stuck on and a learner wants to see them; `passe-temps`, `porte-monnaie`, `couvre-feu`,
    `sèche-linge`, `après-midi`, `centre-ville` and `sous-entends` are single words meaning what their
    halves do not, so the `temps` card was illustrated twice over by a HOBBY. Measured before the rule was
    written: **72 hyphen-adjacent matches across both decks, about fifteen of them compounds.** What
    separates them is a CLOSED CLASS — everything a hyphen legitimately attaches is a clitic pronoun or a
    deictic particle, two dozen words that have not changed since the seventeenth century — so a match
    beside a hyphen is kept when either side of it is one of them. Deliberately a test on the NEIGHBOUR
    rather than on the compound: asking whether `passe-temps` "is a word" needs a dictionary of compounds,
    and the one to hand holds only the five hundred headwords being taught. Every compound goes; the two
    documented false accepts are `monsieur-je-sais-tout` and `ras-le-bol`, whose second halves really do
    follow a clitic.
  · **…AND THE MIRROR OF THAT RULE IS WHY EIGHT CARDS HAD NO EXAMPLES AT ALL.** A hyphenated HEADWORD is
    not a token either, and it is not a `phrase` — that test is a space — so `là-bas`, `grand-mère`,
    `grand-père`, `après-midi`, `peut-être`, `rendez-vous`, `petit-déjeuner` and `micro-ondes` could never
    match anything, silently, since a word with no examples simply prints none. They are matched against
    the TEXT like a phrase: `compound_here` stops a HALF of a compound matching and this lets the WHOLE of
    one match.
  · **WHERE THE LIST TEACHES BOTH MEMBERS OF A PAIR, A PRONOMINAL SENTENCE BELONGS TO THE PRONOMINAL
    CARD** — and the two cards came out sharing an example word for word ("Ils se promenèrent le long de
    la plage" sat on both `promener` and `se promener`), because a reflexive occurrence matches the bare
    verb's forms as readily as the pronominal's. `reflexive_here` already existed to REQUIRE the pronoun
    for the pronominal card; this is the same test read backwards to EXCLUDE it from the plain one. **It
    is safe only because the pronominal is on the list**: where it is not, `se` before a plain verb is
    very often the ordinary passive-reflexive ("la porte se ferme", "ça se voit"), which illustrates that
    verb perfectly well and is deliberately left alone — measured, and the alternative would remove good
    examples with the poor ones. **The same rule applies to the GLOSSES**, one file over: a sense tagged
    `reflexive` is dropped from the bare verb's card, which took "to walk (leisurely), to go for a walk"
    off `promener` and, on A1, "to use" off `aider`, "to wonder" off `demander`, "to wash oneself" off
    `laver` and "to be read" off `lire` — four cards that had been quietly glossing `s'aider`, `se
    demander`, `se laver` and `se lire`.
  · **THAT TEST WAS BLIND IN THREE PLACES AND EACH IS A DIFFERENT FACT ABOUT FRENCH.** **A PAST PARTICIPLE
    CARRIES NO PERSON**, so there is nothing for the pronoun to agree with and `Il s'est senti mis à
    l'écart` was invisible — the docstring had CLAIMED compound tenses worked, which is worse than an
    unstated limit; on a participle the window test now runs alone. **IN AN IMPERATIVE THE PRONOUN
    FOLLOWS, HYPHENATED, AND IS A DIFFERENT WORD**: `Lave-toi` is `se laver`, and `toi` and `moi` are the
    STRESSED forms, in no reflexive table — kept in `ENCL_PN` of their own rather than added to `REFL_PN`,
    because before a verb `moi` and `toi` mark nothing (`c'est à moi de jouer`). And **AN ESSENTIALLY
    PRONOMINAL VERB CARRIES ITS PRONOUN INSIDE ITS OWN FORMS**: `se souvenir` does not exist without one,
    so kaikki conjugates it `me souviens`, `te souviens`, `se souvient` — and every form-reader here drops
    anything containing a space, so all six persons were thrown away and that card had no examples while
    the corpus held a thousand sentences. The pronoun is stripped back off and the bare form indexed,
    which costs no precision because `reflexive_here` then demands it back.
  · **…AND PAIRING IT WITH ITSELF IS HOW THAT CARD STAYED EMPTY AFTER THE FIX.** `se souvenir`'s own lemma
    IS `se souvenir`, so the plain-key → pronominal-key map mapped it to itself, every occurrence read as
    "belongs to the other card", and the card came out empty a second time. **A pair must be two DIFFERENT
    entries**, which is not the tautology it looks like.
  · **AND THE EUPHONIC `-t-` IS NOT THE PRONOUN `t'`** — the fourth blind spot, found on B1's `se
    préparer`, which came out illustrated by "Le dîner **a-t-il** été préparé ?": a PASSIVE, and not the
    pronominal verb at all. French inserts a meaningless `t` between a verb ending in a vowel and an
    inverted `il`/`elle`/`on`, the tokeniser sees the bare letter `t`, and the reflexive test read it as
    an elided `te`. What separates them is the HYPHEN BEFORE IT, which the euphonic one always carries
    and the clitic never does, so the scan skips a `t` whose preceding character is `-` and keeps
    looking. Note the two facts it turns on: the test had only just learned to accept a participle with
    no person (the bullet above), which is what let this sentence through at all, and the character
    before a token is reachable only because the loop keeps its `spans`.
  · **TATOEBA CARRIES THE SAME SENTENCE SEVERAL TIMES OVER, AND AN EXACT-TEXT CHECK CANNOT SEE IT.** The
    corpus is contributed sentence by sentence, so it is full of tu/vous pairs, masculine/feminine
    agreement pairs and punctuation variants: `la raison` was illustrated by "Je ne suis pas sûr de la
    raison." and "Je ne suis pas sûre de la raison.", both translated "I'm not sure why.", which spends
    one of a card's three examples saying nothing new. **Measured over all three decks: 174 near-duplicate
    pairs across about a tenth of the cards** — and found by LOOKING at a card, since every count in this
    pipeline reads healthy either way.
    **TWO TESTS, AND THE PAIR WAS CHOSEN BY MEASURING WHAT EACH REJECTS rather than by picking a
    threshold that sounded right.** A SIGNATURE — accents and punctuation gone, every token cut to three
    letters, the second-person pronouns and determiners folded to one symbol — collapses 74 of the pairs
    and not one sentence pair that is less than 80% alike, so it costs nothing. A character ratio catches
    the mechanical variants the signature misses, and **0.90 is where it stops being safe**: at 0.86 it
    begins rejecting "Le film était un peu décevant" beside "Le concert était un peu décevant", and at
    0.82 "Elle était en train de faire du thé" beside "Il est en train de boire du thé", which are
    different sentences about different things. It runs in the FALLBACK pass as well as the preferred one,
    because two good sentences is the better card. **111 cards changed across the three levels and every
    substitution was read**; the one that came out worse is `surpris`, which lost a duplicate and took
    "Ma journée entière a été pleine de surprises" in its place — the NOUN, which A2 teaches as its own
    card. That is the homograph hazard rather than this rule: the +12 ambiguity penalty had been
    outvoting it all along and stopped once the two duplicates went. **It is recorded rather than fixed,
    because French has no cheap positional rule for it** — the `été` fix works because a participle
    follows an auxiliary, where an adjective and a noun both follow a determiner ("un bon film" against
    "de surprises"), so the rule that would catch this would reject a fifth of the adjective cards.
  · **A TRANSLATION IS SHORT AND A DEFINITION IS LONG**, and Wiktionary writes both in the same field:
    `l'eau` came out glossed "water, a liquid that is transparent, colorless, odorless, and tasteless in
    its pure form…", and sixteen more did the same. Only 15 of 508 leading glosses run past 80 characters,
    so the trim bites where it should; the head is salvaged (`water`, `a sponge cake`, `banana`) and the
    definition dropped where the card already has a meaning. **A SUB-SENSE OPENS ON A DISCOURSE MARKER
    AND THE COMMA AFTER IT IS NOT A LIST COMMA** — "In particular, rain" was split into two lines, so the
    card offered "water", "In particular" and "rain" as three meanings, one of which is not a word.
  · **A PRONOMINAL VERB'S MEANING IS IN THE SENSES TAGGED `reflexive`, and the entry's first sense is
    usually the opposite of it**: `se lever` came out "to raise, lift", which is what `lever` means, where
    the word means to get up. Four of the five have such senses; `brosser` has none, so `se brosser` is
    the one AUTHORED there. **Three forms are COMPOSED and they are the only ones** — the passé composé
    (the auxiliary's own présent plus the participle, with the agreement printed as `je suis allé(e)` so
    the bracket teaches the rule), the pronominal finite forms, and the pronominal imperative, where the
    pronoun moves behind the verb and `te` becomes `toi` (`lève-toi`). Which auxiliary a verb takes is
    **read** off Wiktionary's own `avoir + past participle` row, never guessed.
  · **kaikki INTERLEAVES THE PRONUNCIATION INTO THE CONJUGATION TABLE**, with the same tags as the
    spelling it belongs to (`paʁl` beside `parle`, on four verbs). The obvious test — look for IPA
    characters — is wrong: it also throws away `sœurs` and `œufs`, because `œ` is a French letter. So the
    test is positive, that every character be one French orthography uses; it keeps 4,023 forms and drops
    the 8 that are pronunciations. **A REGION TAG ON A PRONUNCIATION IS NOT ONE ON A SENSE**, either:
    rejecting `['Belgium','France']` the way a regional sense is rejected left `le chien` with no
    transcription at all, when that tag marks the ordinary European one against Quebec's.
  · **THE DECK'S OWN DESCRIPTION IS GENERATED PROSE AND HAS TO BE READ AT EVERY LEVEL'S NUMBERS, because
    a count of one and a count of zero are where generated prose goes wrong** (Aug 2026, adding B2 — and
    two of the three faults were already SHIPPING on A2 and B1). A clause built by concatenation reads
    perfectly at the numbers it was written against and stops being true at somebody else's.
    **A CLAUSE FOR A FEATURE THE DECK HAS NONE OF IS NOT PRINTED**: "the few that change before a vowel
    carry that form too (0: un bel homme, un vieil ami)" promises something and then says there is none
    of it, and it went out on A2 and B1 as well as B2, A1 being the only level with any.
    **A COUNT OF ONE IS NOT A PLURAL**: B2 teaches a single pronominal verb and no level below it does,
    so "The 1 pronominal verbs carry their pronouns" had never been reachable before.
    **AND A TRAILING CLAUSE ATTACHES TO WHATEVER ENDS UP LAST**: "chosen where possible to show three
    different inflected forms" was appended after the sentence, so on a level with words the corpus
    cannot illustrate it landed after "the corpus has nothing at all for the other 223" and read as
    though those words had been chosen — on B1's 7 as well. It belongs to the sentences, so it is now
    written inside the branch that talks about them rather than glued on after.
    **C1 AND C2 THEN FOUND THREE MORE, and two of them are the same fault as the first three: a claim
    that was true where it was written and is false somewhere else.** **A COUNT OF ZERO IS THE
    BEFORE-VOWEL FAULT ONE CLAUSE ALONG** — "whether a verb takes avoir or être has to be learnt with
    the verb (0 of them take être)" is a bracket promising a figure and then saying there is none of it,
    and on a deck whose six verbs all take avoir the sentence before it teaches a distinction the reader
    will not meet; it says "here they all take avoir" instead, and bites at C2 alone, the être verbs
    being common ones the lower levels take. **AND A SIZE CLAIM NOBODY MEASURED IS NOT MADE AT ALL**:
    "a third party's compilation **of roughly the right size for** C2" is an assertion about the exam's
    own scope that this pipeline has no way to check, and which the `LIST_NOTE` two sentences later
    flatly contradicts — so it says where the list came from and stops. The third is about what a DROP
    means: "are not French words in any spelling" is true of `loud` and `worldview` and **false of
    `argus`** (a real noun, the used-car guide), `goder`, `intraçable` and B2's `relevant`, all of them
    real French the extraction simply has no record of. The honest claim is the one the pipeline can
    make — "could not be matched to a French dictionary entry". **A generated sentence must state the
    TEST that was actually run, not the conclusion it feels like.**
  · **`check-delf.js` is the browser half** and exists because `check-decks.js` skips the card-level
    checks for a deck that is not Mandarin — so everything French this deck is FOR is unchecked by
    anything until here. It studies the deck and asserts what the PAGE says (the coloured article, the
    elided `l'` with its `un`/`une`, all five tenses in six persons, the auxiliary, `je` eliding before a
    vowel, the agreement table's cells on one line and not overlapping) and **writes seven screenshots to
    look at** — which is how the `été` sentence was found, every assertion having passed. It takes the
    level as its argument (`node .claude/delf/check-delf.js b1`) and reads that level's repairs out of
    `wordlist.py` rather than carrying a copy, so a list defect met on one page cannot be asserted on
    another that does not print it.
    **EVERYTHING ELSE LEVEL-SPECIFIC IN IT IS DERIVED THE SAME WAY, AND C1 IS WHY** (Aug 2026). The
    deck's FILENAME, its ID and the LADDER below it were literals — right for the four DELF levels and
    wrong the moment C1 became a DALF and the ladder five deep — so all three are now parsed out of
    `delf_level.py` (`EXAM`, `BELOW`). That is the fifth time this file has recorded the same lesson,
    after the repairs table, the checker's repairs, the deck description and the exam name: **a
    level-parameterised thing with one level's answers baked into it does not guard the rule, it pins a
    stale copy of it.**
    **AND THE ÊTRE ASSERTION IS THREE-WAY, because a deck may honestly have no être verb at all.** It
    was "the walk reached a verb taking être", which C1 failed with 2 of 428 and C2 with 0 of 6 — a
    healthy deck reported as broken. Made proportional it would go quiet on C2 exactly when the
    auxiliary machinery could be broken and nothing would say so, so: walked one → assert it agrees with
    the deck; **many and none walked** → fail; some but few → read off the deck file; **NONE IN THE DECK
    AT ALL** → assert the deck teaches no verb from a closed list of 19 motion verbs, which is the only
    reading under which zero is the truth rather than a bug.
    Two harness notes: the grade button is `.grade[data-g='easy']` and NOT `.grade [data-g='easy']`, since the class
    and the attribute are on the same element and the descendant form silently clicks nothing and reports
    a deck with no nouns, verbs or adjectives in it; and **a walk this long levels the reader up**, which
    opens an artefact chest over the card and swallows the click on Reveal.
  · **A SEVENTH DECK THAT IS NOT A SEVENTH LEVEL** (`.claude/delf/phraselist.py`,
    `decks/French-Phrases.folio-deck.json` — **402 expressions / 804 cards**, Aug 2026, on request).
    The six levels teach WORDS and a set expression is not one: `avoir` is on the A1 page, `faim` is
    on the A2 page and `avoir faim` is on neither, because a vocabulary syllabus enumerates the
    vocabulary and leaves the reader to assemble it — which for `avoir faim`, `tout de suite` and
    `du coup` is exactly what cannot be done. It is built by the same six stages with the FIRST one
    swapped, and `run.py` branches on whether the level has a `LISTS` row rather than on its name.
    **IT TAKES EXPLICIT ROWS RATHER THAN AN `EXAM` ENTRY**, which is the whole of why it is a
    separate thing: `EXAM['phrases'] = 'DELF'` would title it "DELF PHRASES — French", naming a
    diploma that has no such paper. `TITLES`/`DECK_IDS`/`DECK_FILES` are given it directly, `BELOW`
    excludes all six, and `combine.py` keeps `LEVELS` and `PARTS` apart for the same reason — every
    per-level figure walks the first and every per-subdeck one the second, so the title cannot ask
    `EXAM` for a row that does not exist.
    Six things it settled are worth carrying.
    **THE CANDIDATES ARE THE DICTIONARY'S OWN MULTI-WORD ENTRIES**, which is `phrasepick.js`'s
    precedent: a lexicographer has already judged that a string is worth an entry, and that is better
    evidence than any rule about shape or length. **`noun` IS THE FIRST CUT AND IT IS 12,177 OF THE
    66,000** — a French compound noun is a WORD wearing a space (`pomme de terre`, `chemin de fer`,
    `homme d'affaires`), met with a gender and an article rather than explained as an expression, and
    it is what the six levels are already for.
    **THE FILTERS RUN PER SENSE AND NOT PER ENTRY**, and the difference is 14 ordinary expressions:
    `ça marche`, `au fond`, `sans faute` and `péter un câble` each carry a "used other than
    figuratively or idiomatically" sense beside the idiom, so testing the ENTRY throws the idiom away
    to remove a sense nobody would card.
    **…AND A FILTER THAT RUNS ONLY AT SELECTION TIME DOES NOT REACH THE CARD**, which is the quietest
    fault of the batch. `phraselist.py` chose which ENTRIES to teach and `build_deck.py` then read the
    record again and merged whatever senses it found — so every sense refused here arrived on the card
    anyway, and **`ça marche` shipped glossed "OK; see ça, marche"**, which is the literal reading the
    filter exists to drop. It bit on all ~36 entries a per-sense rule saved, i.e. on exactly the
    entries the rule was written for. The surviving senses are written to `phrase-senses.json` and
    read back, so the card shows what was actually judged usable; they are READ rather than written,
    so they are kept apart from `AUTHORED`. **Ask where a filtered value is next read from**, not only
    whether the filter is right.
    **AND A CLASS OVERRIDE HAS TO REACH `FORCE_POS`, NOT ONLY THE ENTRY.** `pick_pos` falls back to
    the dictionary's own record when the class asked for has none — its `une` rule, stated in its own
    docstring — so of the four hand-set classes `au fait` came out right (it HAS an adverb record) and
    **`en dehors` went on printing "adjectival phrase" over "outside"** (it has none), with the
    corrected gloss sitting under a contradicting label. The class and the meaning are one decision
    and are written in one row.
    **THE FREQUENCY MEASUREMENT IS A SORT KEY AND NOT A VERDICT, because substring counting
    over-counts a phrase that is also an ordinary word sequence**: `pas que` scores 2,692 and is
    almost entirely `je ne pense pas que`, `de par` matches *de partir* and *de parler*, `être à`
    matches every *est à* in the corpus. So everything above the floor is READ — `pick-images.js`'s
    rule, that the machine ranks and a reader chooses — and **64 of 466 are refused under four
    declared reasons** (`DROP` in phraselist.py: an ordinary run of words or a fragment of a longer
    phrase; a first dictionary sense that is not the ordinary one; a person-variant or near-synonym
    of one already kept; a whole sentence; an inflected form). **A DROP THAT MATCHES NOTHING IS
    REPORTED**, since a refusal stops working silently the day Wiktionary re-glosses an entry and the
    expression simply comes back.
    **ITS ONE REAL LIMITATION IS THE CONJUGATION AND IT IS MEASURED RATHER THAN ASSUMED**: kaikki
    carries **zero inflected forms for every multi-word verb** on the shelf (`avoir faim`, `faire la
    vaisselle`, `prendre soin`, `laisser tomber` — all ten probed), the paradigm belonging to the head
    verb, which the levels already card in full. Composing thirty forms out of a lemma the entry never
    names is the composition this pipeline refuses everywhere else, so there is no table and the
    deck's own first screen says so.
    **THE TWO `build_deck.py` GATES KEY ON THE DECK, NOT ON `e['phrase']`** — and that is the
    shared-stage discipline biting exactly as it is meant to. **63 entries across the six levels carry
    that flag** (`salle de bains`, `par exemple`, `mettre en cause`), so keyed on it, adding this deck
    would have relabelled all 63 and changed six shipped files as a side effect of adding a seventh.
    On a word list `salle de bains` is a noun with a gender and an article and `noun` is the right
    label; here the distinction between a word and an expression is the point. (The paradigm gate was
    provably inert on those seven multi-word verbs — every one is already 0 characters — and is gated
    anyway, or a level that later gained one WITH forms would lose its table in silence.)
    **THE SIBLING DIFF THEN FOUND ONE REGRESSION AND ONE FIX, which is why it is read rather than
    glanced at.** The regression: rewriting `EX_NOTE`'s empty branch from `' '` to `''` closed
    "colour." up against "Word list:" on **every deck the corpus illustrates entirely**, which is A2
    and nothing else — a lost space, invisible except in a byte diff. The fix: adding `prep_phrase`
    and `proverb` to `POS_NAME` corrected **C2's `en filigrane`**, which had been printing the raw
    internal token `prep_phrase` as its class since the day it shipped, the table's `.get(pos, pos)`
    fallback returning the key. A shared-stage change reaches decks nobody is looking at, in both
    directions.
    **AND A DESCRIPTION MUST NOT BE BUILT ON A DECK IT IS NOT FOR.** Both paragraphs were plain
    assignments, so each was evaluated on every level: the levels' one asks `EXAM[LEVEL]` and died on
    the phrases build, and the phrases one calls `_and(_ref_bits)` on an empty list and **broke all
    six**. Both are conditional expressions now, so only the branch that is used is built. Its own
    prose also produced the **one-is-not-a-plural fault for the third time in this file** — "the other
    1", "The 1 adjectival phrases", "16 because it is the dictionary's first sense is not…" — so the
    refusal list is worded as `N for <noun phrase>`, a form that cannot make the mistake at any count,
    and the singular cases are branched.
    **`check-phrases.js` is its browser half and is a file of its own**, because `check-delf.js`'s
    stated premise is that its assertions are about FRENCH rather than about a level — and this deck
    breaks it, having none of the article, elision, paradigm or agreement that checker exists to
    verify. Its sharpest assertions are NEGATIVE and run on every card walked: **no article** (the
    fault `pos_hint` would produce, and `le à peu près` is ungrammatical French rendered beautifully)
    and **no paradigm**, the latter checked against the description promising there is none, since
    those fail in opposite directions. It reads the deck's name, its refusals and its written-in
    meanings out of `delf_level.py` and `phraselist.py` rather than carrying copies.
  · **WHAT CONJUGATES IS SET IN BOLD RED, AND WHICH CHARACTERS THOSE ARE IS MEASURED**
    (`common_prefix` / `mark_tail` / `.uc-cj-e`; Aug 2026, on request — the expressions deck
    deliberately keeps no conjugation at all, see the bullet above). The obvious implementation is a
    table of `-e -es -e -ons -ez -ent` per group and it is wrong twice over: it says nothing about
    the second and third groups, and it is silent about the verbs a learner most needs warning of,
    whose STEM moves as well. What is actually being asked is *which characters differ within this
    tense*, and that is arithmetic — **the longest prefix all six forms share is the part that does
    not change**. It lands on the textbook analysis wherever there is one (`parl|e … parl|ons`,
    `parler|ai … parler|ont`) and tells the truth where there is not: `être` shares no prefix across
    suis/es/est/sommes/êtes/sont, so the whole of every form is marked, which is exactly the fact
    about `être` a beginner needs. Measured **per tense**, not over the verb — a stem constant
    through the présent may still move in the futur (`je b|ois` against `nous b|uvons`, `j'ir|ai`).
    Five things about it.
    **THE PREFIX IS CAPPED SO EVERY FORM KEEPS AT LEAST ONE MARKED CHARACTER, and that is a repair
    rather than a tidying rule.** The `-ger` verbs soften their stem before `-ons`, so `mange` is a
    PREFIX of `mangeons` and the raw common prefix of the présent came out as the whole of `je
    mange` — that row marked nothing at all while `nous mange|ons` marked three letters, which read
    beside `je parl|e` on the next card is a contradiction rather than an oddity. One character back
    gives `mang|e … mang|eons`, the textbook analysis, and the cap can only bite where one form is
    spelled inside another: measured over all six decks, **8 verbs move and every one is `-ger`**.
    **THE PASSÉ COMPOSÉ MARKS THE AUXILIARY AND NOT THE PARTICIPLE**, which is the tense's whole
    point — `je SUIS allé(e)`, `nous SOMMES allé(e)s` — and because avoir and être are suppletive the
    mark covers all of it.
    **ONE MECHANISM SERVES EVERY ROW BECAUSE THE MARK IS A TAIL**: the subject and any pronominal
    pronoun are composed onto the FRONT and elision only ever shortens the pronoun, so the ending is
    always the last *n* characters of whatever `finite` returns, whatever stands before it. The
    imperative is the one exception — its pronoun is composed onto the END, hyphenated — so there the
    form is marked before `-toi` is appended.
    **THE COLOUR IS `var(--zh, #C8453C)`, the one the tense heading already uses**, so the panel gains
    no new colour; keep the hex fallback, a deck file being readable outside the site.
    **AND IT EXPOSED A SHIPPED FAULT NOTHING ELSE HAD SEEN**: `se souvenir` was rendering **"je me me
    souviens"** and **"souviens-toi-toi"**. An essentially pronominal verb carries its pronoun inside
    its own dictionary forms (`me souviens`, `nous souvenons`) — which `examples.py` already records
    and strips for its own indexing — and `finite` was composing a second one onto the front. The
    doubled word had been on the card for months; the red run is what made it legible, and the common
    prefix of `me souviens … nous souvenons` being EMPTY is what made it impossible to ignore.
    Stripped in `conj_rows` and `imperative_rows`, gated on `reflexive`, which is as narrow as the
    evidence: **one card in 7,648**.
  · **THE GLOSS SCAN, AND WHY A COLON IS A DECLARED TABLE RATHER THAN A RULE** (`COLON_GLOSS` /
    `colon_fix` / `colon_sweep`; Aug 2026, on request to scan the deck for mistakes — and the scan ran
    over all seven, since the pipeline is shared). Wiktionary uses a colon for two opposite things:
    `<usage label>: <gloss>` (`Sports game: away`, `Exclamation of surprise…: crap!`) and
    `<gloss>: <definition>` (`friction: the rubbing`, `A hardware store: a store where…`). `head_of`
    already carries a colon branch and it is **gated on the part running past `MAX_LINE`**, so it
    never sees any of these, a label being short. **Ungating it was tried and is worse than useless**:
    of the twelve it gets four right, five wrong, and leaves two shipping whole through the no-meaning
    fallback. Length does not separate them either — `Sports game: away` and `all the way: totally`
    have identical head lengths and opposite answers. So each was read once and written down, which is
    this file's own answer at this size, and **any colon line NOT in the table is REPORTED on the
    run**. A thirteenth row DROPS rather than replaces: `dernier` was carding "see: ce dernier" as a
    fourth meaning — a cross-reference to an entry the deck has not got. **The staleness check lives in
    `combine.py`, not in `build_deck.py`**: a level carries only some of the thirteen, so a per-level
    check fires every run and becomes a warning nobody reads, where the combined build has all seven
    decks in hand and can see both failures at once — a KEY still on a card (the fix did not fire) and
    a replacement on no card (the source has reworded it).
  · **FOUR MORE LIST DEFECTS THE SAME SCAN TURNED UP, and each was found by a sweep rather than by
    eye.** **A PLURAL PRINTED AS THE HEADWORD RENDERS AS UNGRAMMATICAL FRENCH** — sweeping every card
    for an article disagreeing in number with its noun found `le vœux`, `l'achats`, `le gants`,
    `le degrés` and `le confins`. They divide on the test `déchets` is already here on: a wish and a
    purchase are made one at a time, so those are slips and are repaired; gloves come in pairs and
    `aux confins de` is the only way the last is ever said, so those go to `PLURAL_ONLY`. **A LIGATURE
    TYPED AS `oe` SURVIVES THE NO-RECORD TEST WHERE WIKTIONARY DOCUMENTS THE `oe` FORM** — which is
    why `manoeuvre` and `écoeurant` were caught and `voeu` was not: it HAS a record, the
    pointer-follower resolves it to the real word's gloss, and C1 shipped `le vœu` and `le voeu` with
    identical meanings. Normalise the ligature and read the collisions; the no-record sweep cannot see
    it. **A PLURAL ALSO HIDES A CROSS-LEVEL DUPLICATE**: `words_below()` excludes by EXACT spelling,
    so B1's `degrés` slipped past A2's `degré` — repaired, B1 ships 895 rather than 896, and there is
    no back-fill, because this pipeline teaches the page rather than selecting a quota from it. **AND
    A LEADING RECORD MAY BE A VERB THE LANGUAGE DOES NOT USE ALONE**: Wiktionary leads `souvenir` with
    the verb, so B1 was teaching a bare `souvenir` nobody says AND teaching A2's `se souvenir` a
    second time under another spelling; `FORCE_POS` makes it the noun and the two cards are two
    different words again.
  **Re-running it must reproduce the shipped deck byte for byte, ON EVERY LEVEL AND ON THE EXPRESSIONS
  DECK**; that is the check to
  make after any edit, since every fault above is silent — and the stages are SHARED, so a change made for
  one level has to be run across the OTHERS and its diff READ rather than glanced at. That is what found
  the `la amie` elision and the five reflexive senses on A1's bare verbs (seven A1 cards changed while A2
  was being built), it is what the near-duplicate rule's 111 changed cards were read out of while B1 was,
  and it is what turned B2's three description faults into fixes for A2 and B1 as well. **Every one of
  those was an improvement except the one named above**, which is the point of reading them: a
  shared-stage change reaches decks nobody is looking at. **Diff the CARDS and the DESCRIPTION
  separately** — B2's fixes changed two levels' prose and not one card, and a whole-file md5 cannot tell
  that from a level whose cards have quietly moved. Verified across `PYTHONHASHSEED`. **And rebuild the
  COMBINED file with them** (`combine.py`), or it goes on carrying the previous build's cards under the
  current description. The browser checkers are `check-delf.js <level>` for a level,
  **`check-phrases.js`** for the expressions and `check-combined.js` for the combined file. Not part of
  the site.
- `.claude/cils/` — the generator behind the eight Italian decks of card type `cils` (Aug–Oct 2026; **this entry
  was written on 2026-11-16, by the Italian beginner pass: until then no doc described the generator, only
  its own file headers**): `decks/CILS-A1-Italian.folio-deck.json` to `CILS-C2-Italian`, the six bands;
  `decks/Italian-Core-Vocabulary.folio-deck.json` (level `core`) and
  `decks/Italian-Phrases-Expressions.folio-deck.json` (level `phrases`). Community decks, not site content:
  `python3 .claude/cils/run.py [--level a2|b1|b2|c1|c2|core|phrases] [--no-fetch]`, ONE LEVEL PER RUN
  (`cils_level.py` reads the level once, at import), caching about a gigabyte in `.claude/cils-cache/`
  (gitignored; the Wiktionary dump alone is 762 MB). PYTHON, like `.claude/dele/` and `.claude/delf/`.
  **Read `cils_level.py`'s header before anything else**: it is where the word list is defined and measured.
  - **THE STAGES**, each writing into the cache for the next: `parse_cils.py` (the band's page → headwords;
    it asserts the count against the page's own title AND against `cils_level.EXPECT`), `extract_kaikki.py`
    (the Wiktionary record of every candidate lemma), `select.py` (lemma, part of speech, the order by a
    subtitle frequency list), `examples.py` (three Tatoeba sentences), `build_deck.py` (articles by
    spelling and gender, plurals, feminines, the paradigm with the auxiliary), `emit.py` (the file, its
    card type and its description, whose counts are measured off the cards). `italian.py` holds the
    spelling rules (Wiktionary's stress marks are taken off; the article is computed), `wikt.py` the
    reading of a record, `build_phrase_list.py` the derivation of the phrases' list, `combine.py` the
    one-file deck of seven subdecks (not shipped), `check-cils.js <level>` and `check-combined.js` the
    browser checks.
  - **THE WORD LIST IS A THIRD PARTY'S, AND IT HAS BEEN REVISED UNDER THE DECKS.** CILS publishes no word
    list; the six bands are MindDory's (minddory.com/italian-vocabulary-list/<level>), a subtitle frequency
    gradient with CEFR labels, strictly disjoint. `EXPECT` records what each page's title said when its
    deck was built: 961 / 995 / 970 / 1,011 / 2,842 / 429. **Read on 2026-11-16 the same titles say 1,074 /
    1,524 / 1,531 / 1,338 / 2,902 / 469**, so `parse_cils.py` now stops on its own assertion for every
    band ("the list has been revised"). That is the assertion doing its job. It means **the six band
    decks cannot be rebuilt as they are**: raising `EXPECT` would rebuild a band on a different word list
    (113 to 561 more words) and would also refresh every meaning and sentence from the live Wiktionary
    and Tatoeba exports. Nothing in the Nov 2026 pass ran the generator, and nothing should without a
    decision to take the new list.
  - **WHY C2 HOLDS 417 NOTES AGAINST C1'S 2,784.** The deck teaches the whole band (`select.py`: "there is
    nothing to select"), and the bands are what the list's author cut: C1 was published at 2,842 words and
    C2 at 429. `build_deck.REFUSED` turns away the entries that are not Italian (film titles and surnames
    a subtitle corpus sweeps in) and `words_below` the words a lower band already teaches, which took C2
    from 429 to 417. It is the tail of a frequency list, not a sixth of a syllabus.
  - **`core` IS DERIVED**: every word of De Mauro's *nuovo vocabolario di base* (via pettarin/nvdb, whose
    extraction does not carry De Mauro's three strata) that the six bands never reach, ordered by the same
    frequency list — which ranks 31% of them by another word's count (`credo`, `faro`, `pero`), as its
    description says. **`phrases` IS DERIVED** too: the multiword Italian entries of English Wiktionary
    that are expressions, counted in Tatoeba (`PHRASE_MIN = 2`).
  - **A WORD OF THESE DECKS IS ONE NOTE WITH TWO CARD TEMPLATES** (`emit.py`), unlike DELE's two notes: a
    card id is the note id, plus `~2` for English → Italian. So pinning a note pins both schedules.
  - **AFTER A BUILD, THE RECORDS** (2026-11-16): `run.py` writes a deck numbered by position, with none of
    the hand edits. Then, in this order: `node .claude/decks/paradigm-fix.js` (one card per paradigm:
    articles, possessives, demonstratives, lui / lei; SHARED with the French and Portuguese decks, and
    for that reason not edited by the Italian pass), `node .claude/decks/italian-fix.js` (the Italian
    record `italian-fixes.json`: the 47 cards CILS A1 gains, the cards other decks lose to it, the 28
    feminine adjectives that were a second card for one word, fields rebuilt on a card, each
    description; then the order `italian-order.json`, then the pinned ids `italian-ids.json`, APPLIED),
    `node .claude/decks/build-italian-sounds.js`, `node .claude/build-lang-decks.js`. All three have
    `--check`; the two Italian ones are in CI. `words_below` reads the SHIPPED lower decks, so a band rebuilt after this
    pass leaves out by itself what CILS A1 now carries, and the record's `dropDup` finds it already gone.
    📖 `.claude/decks/README.md` "The Italian decks" has the table of files; "The Italian beginner pass"
    below has the reasoning.
  - **`check-cils.js` DID NOT FINISH ON 2026-11-16, ON THE UNCHANGED DECKS EITHER**: its ten file-level
    assertions pass, then it waits for `.studio-deck` after a Studio import and never sees it (five
    minutes, on `main` and on the branch alike). It is not in CI. Not repaired here.
- `.claude/jlpt/` — the generator behind the **Japanese** set (Oct 2026, on request; the plan, the owner's
  answers and what building it changed are in `docs/japanese-decks-plan.md`): **five JLPT levels**
  `JLPT-N5…N1-Japanese.folio-deck.json`, **two kana decks** `Japanese-Hiragana` and `Japanese-Katakana`,
  `Japanese-Phrases-and-Expressions` and `Japanese-Idioms` (four-character idioms and proverbs), and since
  Nov 2026 `Japanese-First-Words` and `Japanese-Kanji-N5` (the beginner pass, its own point below). The counts are
  in each deck's own subtitle and in `lang-decks.js`. PYTHON, like `.claude/ukbi/`. `run.py` runs every
  stage in order, and **re-running it must reproduce every shipped file byte for byte**.
  `PYTHONPATH=<fugashi + unidic_lite> python3 .claude/jlpt/run.py [--no-extract]` (about 20 minutes).
  **Unpack `links.tar.bz2` to `links.csv` in the cache before `extract.py`** (it reads the CSV).
  **The downloads** go into `.claude/jlpt-cache/` (gitignored, ~450 MB unpacked):
  `https://www.edrdg.org/pub/Nihongo/JMdict_e.gz`, `https://www.edrdg.org/kanjidic/kanjidic2.xml.gz`, Tatoeba's
  `per_language/jpn/jpn_sentences.tsv.bz2`, `per_language/eng/eng_sentences.tsv.bz2` and `links.tar.bz2`,
  `JmdictFurigana.json` (its GitHub release), and git clones of `KanjiVG/kanjivg` and
  `stephenmk/yomitan-jlpt-vocab` into `jlpt-cache/src/`. **fugashi and unidic-lite** are pip-installed
  OUTSIDE the repo. unidic-lite's wheel fails to build under the current setuptools, so unpack its sdist and
  put `unidic_lite/` on the same `PYTHONPATH`.
  · **THE JLPT PUBLISHES NO WORD LIST** (its own FAQ, read 2026-10-30), so the membership is Jonathan Waller's
    lists (CC BY), as joined to JMdict by stephenmk/yomitan-jlpt-vocab (CC BY-SA 4.0). Every level's
    description says the list is unofficial. A JMdict entry is ONE note per deck (いく / ゆく are one card,
    with "also"), and an entry carded at a lower level is not carded again. The lower levels are read out of
    the SHIPPED decks' `jmdict` key on every note.
  · **THE JOIN IS CHECKED, NOT TRUSTED** (`resolve.py`). コップ was joined to "cop", これ to "hey" and ボタン
    to the tree peony: nothing fails on a wrong join, and the card simply teaches another word. **Waller's own
    definition is sometimes the mistake** (そっと "face of the earth", どうか "copper coin", せめて
    "offense"), so a row moves only when its definition shares no word with the joined entry, another entry
    with the same spelling and reading does share one, and that entry is marked common for the spelling while
    the joined one is not. Ten rows move. Read the list `resolve.py` prints before trusting a change to it.
  · **THE FREQUENCY ORDER IS MADE HERE.** hermitdave's `ja_full.txt` (there is no `ja_50k.txt`) splits verbs
    and adjectives from their kana endings; its top rows include 言, 多 and 始. So `extract.py` segments
    Tatoeba's Japanese with MeCab + UniDic and counts dictionary forms.
  · **THE ANALYSER IS TRUSTED FOR SEGMENTATION, NOT FOR READINGS.** It reads the 母 of お母さん as はは and
    the 日 of 月曜日 as ひ. So the headword inside an example carries JMdict's furigana (`_sentence_html`), and
    a kanji spelling matches without a reading check, except the `HOMO` spellings that two common words share
    (一日 いちにち / ついたち, 165 of them), where a reading mismatch is a different word. A word written in
    kana is matched against UniDic's LEMMA, which carries the kanji: いる "to need" (要る) must not collect the
    sentences of いる "to be" (居る). It did, until the lemma check was added. いる / ある / みる / おく after
    て/で are auxiliaries, not the word (`AUX_TE`). 私 is read わたくし by UniDic everywhere, so example
    sentences show わたし (`PLAIN_READING`). The readings over example sentences are still the machine's,
    and every description says so.
  · **ROMAJI IS ALWAYS SHOWN** (the owner's answer) and is Hepburn from the kana. A long vowel is marked only
    where the KANA marks it: ー becomes a macron, but おう stays "ou", because kana alone cannot tell
    とうきょう (one long ō) from おもう (o-mo-u). A particle は / へ / を is "wa" / "e" / "o", but only
    where the segmentation's kana agree with the reading (`romaji_phrase`). こんにちは and こんばんは are a
    two-row table, since no segmenter splits their fused particle.
  · **THE BACK RENDERS {{FrontSide}} AND HIDES IT.** A back without `{{FrontSide}}` makes the study shell
    draw the question above it, so the word appeared twice. Card 1's back wraps `{{FrontSide}}` in
    `.uc-back`, the CSS hides the bare word inside it, and the furigana headword stands in its place.
  · **A FRONT TWO NOTES SHARE SHOWS ITS FURIGANA** (私 わたし and 私 わたくし are separate JMdict entries):
    a front that cannot say which word it asks is unanswerable. Every other front is bare.
  · **THE IDIOMS DECK LEAVES OUT JMdict's `id` TAG**: 花が咲く, 頭が痛い and 手を出す have literal twins, and
    the corpus's sentences for them are nearly all literal. **THE PHRASES DECK LEAVES OUT pure particle +
    auxiliary chunks** (には, ですか, だった), which a substring count would put at the top.
  · **THE BEGINNER PASS (Nov 2026, on request, after an audit of what a learner with no Japanese meets).**
    The reasoning and the measurements are in `docs/japanese-decks-plan.md` §11; the rules a later change must
    keep are these. **A CARD ID IS PINNED TO ITS NOTE** in `.claude/jlpt/ids.json` (`common.note_ids`: deck →
    JMdict entry, kana or kanji → number). The number used to be the note's POSITION, so any re-ordering — or a
    newer Tatoeba export moving two frequency counts past each other — would have handed every reader's
    progress to another word through the Update press, which merges by id. Never delete a row of ids.json; a
    new note takes the next free number; `seed_ids.py` rebuilt the file from the decks shipped on 2026-10-30
    and is kept only for the day the file is lost. `num` is the position, the id is not. **THE FIRST-WORDS
    DECK IS THE LOWEST DECK** (`build_start.py`, `Japanese-First-Words`, id `jafirst`): a table of JMdict
    sequence numbers — greetings, the copula and polite endings, the particles, a few words for people, time
    and money — each checked against its spelling and reading, built FIRST and read by every level as the
    deck below it. Waller's lists put こんにちは at N3 and おはよう at N2 and have no です, が or を at all;
    those words are carded there once and the level that listed them skips them (N3 lost 9, N2 6, N1 6). An
    entry N5 or N4 cards is refused. What JMdict has no entry for (でした, ました) is not carded. The
    particles' examples are matched by PART OF SPEECH (`_match(pos1=…)`: は the particle, not は the tooth),
    their senses print JMdict's own sense notes (`english_html(notes=True)`: で is "at; in" three times over
    and the note is what tells them apart), and **the speaker says は as わ and へ as え** (the type's `Say`
    field; every other note says its reading). **AT N5 AND N4 A WORD WHOSE KANJI ARE ABOVE THE LEVEL IS ASKED
    IN KANA** (`words.beyond`, `KANJI_FLOOR`): the measure is KANJIDIC2's former JLPT level (`j` in
    `kanji.json`; 103 kanji at the old level 4, 181 more at level 3), the pre-2010 specification Waller's
    lists come from. 343 of N5's 502 kanji fronts became kana, and about two thirds of N4's; the back still
    writes the word in kanji with furigana and the kanji rows. Nothing is gated from N3 on (the old level 2
    was split between N3 and N2 with no list saying how). The romaji of a gated word is made from its KANJI
    spelling: the tagger handed a bare はし is as likely to cut it は + し and spell the は "wa". **TWO KANA
    WORDS SPELLED ALIKE carry their kanji small beside the front** (`resolve_fronts`: いる（居る） /
    いる（要る） were two identical fronts before). **A VERB SHOWS ITS POLITE, て, NEGATIVE AND PAST FORMS**
    (`Conj`, `words.conjugate`): derived from the JMdict verb class as romaji is from kana, for the classes
    whose forms follow from the class (ichidan, the nine godan endings, 行く, ある, 来る, する, the -aru and
    問う classes) and for no other — a class not in the table gets no forms rather than a guess. **THE
    REVERSE CARD ASKS WITH THE FIRST SENSE ALONE** (`Prompt`, the rest in `More`), and two notes whose first
    gloss is the same word each name the other in the part-of-speech line (`label_prompts`, "not やる" —
    `dedupe-glosses.py`'s own "named" layer applied to the question; it asserts every question is unique).
    **N5 IS NOT IN PLAIN FREQUENCY ORDER** (`build_level.sequence`): the closed sets of `SETS` are dealt as
    one run where their commonest member stood (the numbers were at 29, 112, 216 … 480), two notes sharing a
    first gloss or a written form are kept `GAP` = 40 notes apart, and `AFTER` puts わたし before わたくし
    and いい before よい, the two places the corpus count is known to mislead. A name in `SETS` that does not
    find exactly one N5 note stops the build. N4–N1 stay in frequency order. **THE N5 KANJI DECK**
    (`build_kanji.py`, `Japanese-Kanji-N5`, id `jakanji5`, type `kanji`) is the 103 kanji of the old level
    4, in the order the first-words deck and then N5 first write them; its reverse card asks with the
    meanings AND the readings. **THE KANA DECKS** show their example word in kana with the kana picked out
    (83 of 98 hiragana examples had the kana only in the furigana over a kanji), never a word where a small
    ゃゅょ follows a single kana (き was "as in 今日"), carry a back-only `Tip` (は, へ, う, い) and `Like`
    (look-alikes, a judgement of shape), and deal the chart, the voiced kana, っ / ー, the combinations, then
    the rare ones (ぢ づ ヲ and the combinations no JLPT word contains). **`romaji_phrase` romanises the kana
    between two particles as ONE run**: token by token, 行ってきます came out "itekimasu", the small っ at
    the end of a token having nothing to double. **A TATOEBA PAIR THAT SAYS THE OPPOSITE** is listed by id in
    `words.BAD_PAIRS` (one so far). **The catalogue ranks** First Words −0.5 and "Kanji for JLPT N5" just
    below its level (`levelRank`). **No app change was needed**, so there is no changelog line; a suggested
    daily pace is only prose in the kana descriptions, because a deck cannot set its own limit.
  · **`node .claude/jlpt/check-jlpt.js [first|n5…n1|kanji|hiragana|katakana|phrases|idioms]` is the browser
    half.** It runs the file assertions (unique ids that are the ones `ids.json` pins, every English side and
    every question unique, no JMdict entry in two of the first-words and level decks, the verb forms, N5's
    sets, the kana examples), imports
    the deck through the Studio, studies it at phone width, and asserts **`<rt>` on the rendered card**.
    Furigana that the sanitizer strips leaves a card that still reads, with the reading beside the kanji
    instead of over them.
- `.claude/ukbi/` — the generator behind the UKBI Indonesian decks: **level 1
  `UKBI-1-Terbatas-Indonesian.folio-deck.json`** (500 notes / 1,000 cards, 533 KB), **level 2
  `UKBI-2-Marginal-Indonesian.folio-deck.json`** (750 / 1,500, 789 KB), **level 3
  `UKBI-3-Semenjana-Indonesian.folio-deck.json`** (1,000 / 2,000, 925 KB), **level 4
  `UKBI-4-Madya-Indonesian.folio-deck.json`** (1,500 / 3,000, 1.09 MB), **level 5
  `UKBI-5-Unggul-Indonesian.folio-deck.json`** (2,000 / 4,000, 1.10 MB), **level 6
  `UKBI-6-Sangat-Unggul-Indonesian.folio-deck.json`** (2,500 / 5,000, 1.14 MB) and **level 7
  `UKBI-7-Istimewa-Indonesian.folio-deck.json`** (1,500 / 3,000, 618 KB — smaller than the level below it,
  for the reason its own bullet gives).
  **READ THIS FIRST (2026-11-19, the Indonesian beginner pass — its section is near the foot of this file).**
  The sizes above are the generator's: the shipped UKBI 1 is 506 notes, UKBI 2 748, UKBI 3 999 and the
  phrases 226, because every hand edit since is in a RECORD applied after `run.py`
  (`.claude/decks/indonesian-fixes.json`, `indonesian-ids.json`, `indonesian-order.json`, by
  `indonesian-fix.js`, which finds its decks by the card type `ukbi`), and a ninth deck, `Indonesian — Sounds
  and spelling`, is written by `build-indonesian-sounds.js`. **A note id is PINNED to its headword** and is
  no longer its position. **A re-run is not byte for byte the shipped deck** (measured that day: 76 of level
  1's cards came back with other sentences), and **a level reads the shipped decks below it**, so never
  rebuild a level as a side effect; after any rebuild run `indonesian-fix.js`. 📖 `.claude/decks/README.md`
  "The Indonesian decks" has the table of files.
  `python3 .claude/ukbi/run.py [--level 1..7] [--no-fetch]`. Six stages, caching its
  corpora in `.claude/ukbi-cache/` (~180 MB, gitignored). PYTHON, like `.claude/dele/` and `.claude/goethe/`
  and unlike every other helper here, for the same reason: a further level is a re-run rather than a rebuild.
  **ONE LEVEL PER RUN** (`ukbi_level` reads the level once, at import), and a level is taught on top of the
  ones below it, read out of the SHIPPED deck files so they cannot drift — the DELE arrangement exactly.
  **THE LEVELS ARE NUMBERED FROM THE BOTTOM, which is the opposite of how UKBI prints them.** UKBI reports a
  *peringkat* I–VII from the TOP down, so Istimewa is I and **Terbatas is VII, score 251–325, the lowest**. A
  learner meets them the other way up, so the decks are numbered in the order they are studied and the
  predicate's own name is carried in the title. Level 1 is Terbatas, level 2 Marginal (peringkat VI, score
  326–404), level 3 Semenjana (V, 405–481), level 4 Madya (IV, 482–577), level 5 Unggul (III, 578–640),
  level 6 Sangat Unggul (II, 641–724) and level 7 Istimewa (I, 725–800). **All seven are built.**
  **A PREDICATE'S NAME MAY BE TWO WORDS AND A FILE NAME MAY NOT HAVE A SPACE IN IT** — the first five are
  single words, so `DECK_FILES` went five levels before Sangat Unggul wrote `UKBI-6-Sangat Unggul-….json`,
  a name that works on disk, breaks any shell command typed without quoting it, and is what every reader
  who saves the deck gets. The hyphen is applied to all seven, which leaves levels 1–5 byte-identical
  because a name with no space cannot change.
  **A LEVEL'S SCOPE IS ITS OWN DESCRIPTOR, AND THE DESCRIPTOR EXCLUDES AS WELL AS INCLUDES.** Terbatas is
  "keperluan **sintas**", survival, so `SECTIONS_1` is greetings, numbers, days, food, money, the body and the
  closed classes. Marginal is everyday and community life **and its official descriptor says outright that a
  candidate at this level cannot yet use Indonesian for professional or academic purposes** — so `SECTIONS_2`
  is feelings, the home, clothes, errands, travel, narration and opinion, and deliberately carries no office,
  no contract and no essay vocabulary. **Semenjana is where that door opens**: "keperluan **keprofesian yang
  tidak kompleks**", non-complex professional purposes, so `SECTIONS_3` is precisely the list level 2 refused
  to write — a job, a rota, a colleague, a payslip, a bank, a government counter — plus the abstract and
  connective vocabulary a paragraph is built out of. **The same list is wrong one level down and right one
  level up, and the descriptor is what says which**, which is why the two section headers should be read
  together. `keilmiahan` (academic) is still shut at Semenjana, so there is no `hipotesis`, `metodologi` or
  `analisis` in it either.
  **MADYA IS THE FIRST LEVEL WHOSE DESCRIPTOR ADDS NO NEW DOMAIN, AND THAT HAD TO BE READ RATHER THAN
  ASSUMED.** Every step so far opened a door — survival, then community life, then the non-complex
  professions — so the obvious reading of a fourth level is a fourth subject area. Madya's descriptor says
  something else: "berkomunikasi untuk keperluan sintas dan kemasyarakatan **dengan baik**", the SAME
  purposes as the levels below, done WELL, with the professional ones still short of the complex end and
  academic communication still out of reach. So `SECTIONS_4` is not a new field but the vocabulary that
  doing the old ones well takes — the shape of an organisation, how work is planned and checked, a formal
  letter, a meeting, rules and what breaks them, and above all the `ke-…-an` abstractions and the hedges a
  formal sentence is built out of. **Ask what the descriptor's ADVERB is doing before writing the next
  inventory**; here it is carrying the whole of the difference.
  **AND UNGGUL'S DOOR IS NAMED BY THE LEVEL BELOW IT, IN AS MANY WORDS.** Madya's descriptor ends "tetapi
  masih mengalami kendala dalam hal keprofesian yang **kompleks**"; Unggul's says the candidate "tidak
  terkendala … untuk keperluan keprofesian, baik keprofesian yang sederhana **maupun kompleks**". So `SECTIONS_5`
  is not a subject area chosen here — it is the one thing the level below states it cannot do, lifted:
  contracts, the papers a complex job turns on, accounts and the money markets, what a company is and who
  governs it, courts, specifications, the standard Indonesian of computing, and the vocabulary of integrity
  and its failures. **Read the next level's descriptor against the current one's LIMIT clause**; three times
  now the two have fitted together exactly.
  **AND SANGAT UNGGUL'S DOOR IS OPENED BY AN ADJECTIVE.** Its descriptor grants survival, social and
  professional purposes outright and then says "Untuk kepentingan akademik yang **kompleks**, yang
  bersangkutan masih memiliki kendala" — and **constraining the HARD case is a statement that the ordinary
  one is within reach**, so this is where `keilmiahan` begins and only its hardest end waits for Istimewa,
  whose descriptor is the first to list academic purposes among the things with no kendala at all. So
  `SECTIONS_6` is the STUDENT'S register rather than the professor's: doing a piece of research and writing
  it up, the parts of a paper, the apparatus of citation, the university and its degrees, argument and the
  evidence under it, the words for judging a claim, and the language a test of Indonesian uses to talk about
  Indonesian — not the internal terminology of any one field. **Much of the obvious list had already been
  taught**: `penelitian`, `hipotesis`, `teori`, `metode`, `analisis`, `sampel`, `populasi` and some seventy
  more arrived on frequency alone at lower levels, because film dialogue talks about science. What is left
  for an inventory at this level is the part a corpus of SPEECH never says aloud — the apparatus.
  **AND ISTIMEWA'S DESCRIPTOR IS THE ONLY ONE OF THE SEVEN THAT NAMES NO LIMIT AT ALL**, which is where the
  chain of "read the next level's descriptor against the current one's LIMIT clause" finally stops: it says
  the candidate "memiliki kemahiran yang **sempurna**" and lists survival, social, professional AND
  `keilmiahan` among the purposes with no kendala whatever, where every level below names something it
  cannot yet do. So there is no door left for `SECTIONS_7` to open, and the level is not a subject area but
  a REGISTER — the derived morphology a formal Indonesian sentence is built out of (`-isme`, `-itas`,
  `ke-…-an`, `peN-…-an`), the doctrines and disciplines a scholarly argument names, argument itself and the
  language used to talk about language, and the administrative and legal vocabulary. **Ask what is left when
  a descriptor states no limit**; the answer here is the WORDS rather than the topics.
  **THE ACADEMIC DOOR IS THE LAST ONE, AND THE MADYA HEADER GUESSED IT WRONG.** That header said `keilmiahan`
  "is Unggul's", written while building level 4 from the reasonable assumption that a ladder opens one door
  per rung. The board's own descriptors say otherwise: Unggul's does not mention `keilmiahan` at all, and
  **Sangat Unggul's — one rung higher still — says "Untuk kepentingan akademik yang kompleks, yang
  bersangkutan masih memiliki kendala"**. Academic communication opens at Istimewa. The wrong sentence is
  left in `supplement.py` with the correction under it, because its shape is the one to remember: **a claim
  about the NEXT level, made while writing the current one, from a pattern rather than from the source.**
  Read the descriptor of the level you are naming, not the one you are building. **IT WAS THEN MADE A SECOND
  TIME, IN THE VERY NEXT HEADER, BY SOMEBODY WHO HAD JUST CORRECTED IT** — level 5's said writing about the
  literature "is Istimewa's" — so it is a pattern with a structural cause rather than a slip: an inventory is
  written by deciding what the level does NOT cover, and the shortest way to say that is to name the level
  that does, which is the one thing not yet read. Both wrong sentences are left in `supplement.py` with
  their corrections under them.
  `supplement.LEVELS` maps the level to its inventory and `supplement.sections()` reads it; a level with no
  inventory contributes nothing rather than falling back to another level's, which would fill Marginal with
  words level 1 has already taught.
  **THE ONE FACT THE WHOLE GENERATOR RESTS ON: UKBI PUBLISHES NO VOCABULARY LIST.** It is a proficiency test
  rather than a syllabus — it reports a score and a predicate, and the Badan Bahasa publishes descriptors of
  what a candidate at each predicate can DO, never the words they should know. Neither does BIPA:
  Permendikbud 27/2017 sets the Standar Kompetensi Lulusan in competences. **This was checked before anything
  was built**, because the alternative was to imply an official list that does not exist. That is the
  substantial difference from the siblings — the Goethe decks read the exam board's own printed Wortliste and
  the DELE decks the Instituto Cervantes' Plan curricular, so in both the board chooses the vocabulary and the
  generator only reads it. **Here the generator chooses it, and the deck's own description says outright that
  it does.** What keeps that from being arbitrary is that both inputs are stated: the level's SCOPE is UKBI's
  own descriptor — Terbatas is "berkomunikasi untuk keperluan **sintas**", survival communication — which is
  what `supplement.py` is an inventory of, and the ORDER and the fill are corpus frequency. **Ask whether an
  exam board publishes a word list before assuming the sibling's shape transfers.**
  What it settled is below, and there is **deliberately no count in front of it** — this bullet said
  "fifteen things" while carrying eighteen, having been written at level 2 and added to at every level
  since. A tally in prose is a tally nobody re-counts; the findings are the thing.
  **A DESCRIPTION IS PROSE, AND PROSE WRITTEN ONCE FOR ONE LEVEL GOES ON BEING PRINTED FOR EVERY LEVEL AFTER
  IT.** `emit.py` was written for level 1 and templated only the NAME and the NUMBERS, so **levels 2 and 3
  shipped calling themselves "the first and most basic level of the UKBI", saying each was "the lowest of
  them", and quoting Terbatas's descriptor verbatim under their own names** — "untuk keperluan sintas",
  survival, against predicates whose own descriptors say something else entirely — over a topic list that
  was level 1's inventory and an example of phrases (`terima kasih`, `apa kabar`) that those decks do not
  contain. Nothing threw and every count was right. **A deck's description is the one place that has to state
  true things about the deck**, so every claim in it now comes from `SCOPE` in `ukbi_level.py` (rank, the
  short verbatim phrase of that predicate's own descriptor, its plain-English reading, and what that level's
  inventory actually covers) or is derived from the built deck — the inventory/frequency split is carried
  through `wordlist.json` because it moves from 378-of-500 to 200-of-1,000, and the phrase examples are the
  deck's own first four. **Templating the name is not the same as templating the claims.**
  **AND A DERIVED SENTENCE HAS TO SURVIVE ITS OWN QUANTITY GOING TO ZERO**, which is the same lesson one
  level down. The phrase sentence is built from a count and a sample, and at level 6 the count was 0, so the
  deck shipped saying "0 of the entries are phrases rather than single words —  — which a list of single
  words cannot see at all": a sentence about nothing, with an empty sample between two dashes. It is gated
  on there being phrases now. **Read a derived clause at both ends of its range**, not only at the value the
  level in hand happens to have.
  **THE AFFIX FAMILY IS INDONESIAN'S ANSWER TO A PARADIGM, AND IT IS THE WHOLE POINT OF THE CARD.** The
  siblings spend their card on morphology a learner cannot guess — German's gender and plural, Spanish's
  conjugation, Mandarin's character breakdown — and Indonesian has none of that: no gender, no agreement, no
  conjugation, no tense. What it has instead is a family of derived words around a root, so the card carries
  `lihat` / `melihat` / `dilihat` labelled **root, active and passive** (67 of level 1 and 89 of level 2; 42
  and 63 show a passive, which Indonesian uses far more readily than English). **The forms are READ from the
  dictionary and never derived by stripping affixes**, because `meN-` assimilates and swallows the root's
  first consonant: `tulis` → `menulis` but `nanti` → `menanti`, and no rule can undo that without a
  dictionary.
  **THE RELATION IS OFTEN IN THE TAGS RATHER THAN IN THE WORDING, and reading only the wording left a fifth
  of the rows with a cell that had no label against it** (21 of level 1's and 10 of level 2's, measured).
  Wiktionary states a VERB's relation in the gloss — "active of lihat" — and nearly everything else's in the
  sense's own tags: `terbaik` is glossed "superlative degree of baik: best" and TAGGED `superlative`, `sebaik`
  `equative`, `pergilah` `jussive`, `raja-raja` `plural`, `siswi` `feminine`. **An unlabelled cell is worse
  than no cell**: it asserts that the word is a form of the headword without saying which form, on a row whose
  whole purpose is to name the relation. So the tags are read first, the gloss second, and anything still
  unnamed is dropped from the row and REPORTED rather than printed bare.
  **TWO KINDS OF RELATIVE ARE REAL AND ARE STILL NOT SHOWN** (`FORM_HIDE`). A **colloquial respelling** —
  `udah` for `sudah`, `malem` for `malam`, `dapet` for `dapat` — contradicts the deck's own promise on the
  card itself, and is not an affix family at all: `udah` is not derived from `sudah` by any affix, it is the
  same word with a syllable knocked off. And **the word plus a possessive clitic** — `hatiku`, `hatinya`,
  `sakitnya` — is mechanical and reversible with no sound change, which is why `read_frequency` already strips
  it; `hati` was showing four cells, three of them `hati` with a pronoun on the end. **Hidden from the ROW,
  not removed from the FAMILY**: freeing them would promote each to a headword whose only gloss is a
  cross-reference.
  **A PARADIGM ARGUMENT LIST IS NOT PURELY LABEL/VALUE.** The id-adj template writes `superlative | paling
  aman | or | teraman` — the periphrastic superlative as a proper pair, then the literal word `or`
  introducing the affixed alternative — and id-verb writes `used in the form | menyanyi`. Read as pairs those
  label `teraman` "or" and `menyanyi` "used in the form", and both reached the card. A label the file cannot
  NAME is now held back and the sense's own tags and gloss are asked instead (superlative; active of nyanyi);
  an unrecognised label is still used where nothing else names the form, and is reported when it is.
  **THE CLITICS ARE THE ONE THING THAT CAN SAFELY BE STRIPPED**, and doing it recovers a fifth of the
  frequency list: Indonesian writes `-ku`, `-mu`, `-nya` onto the word, so a surface list counts `ayahku`
  apart from `ayah` and 342 of the top 1,500 are absent from the dictionary largely because of it. Those are
  pure suffixes with no sound change, which is exactly what the prefixes are not.
  **THE FAMILY RELATION POINTS BOTH WAYS IN THE SOURCE, so it is a UNION-FIND and not a walk.** `mengirim`'s
  paradigm names `kirim` as its base and `kirim`'s own entry is glossed "infinitive, imperative and colloquial
  of mengirim" — a two-element cycle — and chains occur too (`kata` → `katakan` → `mengatakan`). Union-find
  flattens both without having to decide which arrow is true, and **the headword is then the family's most
  frequent member**, which is what stops the deck teaching `erti`: it is used nineteen times in the corpus
  against 47,243 for `mengerti`, and it is Malay rather than Indonesian.
  **AN AFFIXED VERB OFTEN HAS NO ENTRY OF ITS OWN AND ITS ROOT DOES**, which is a fact about Wiktionary's
  Indonesian coverage rather than about the language, and it bites hardest on an intermediate inventory: of
  level 3's list, `mengurus`, `menyetujui`, `membandingkan`, `menyebutkan`, `mengharapkan`, `membutuhkan`,
  `mengalami`, `menghadapi`, `melibatkan`, `melapor` and `menandatangani` are all absent while `urus`,
  `setuju`, `banding`, `sebut`, `harap`, `butuh`, `hadap` and `lapor` are all there and correctly glossed.
  The affixed form is how a learner meets the verb and the root is what the dictionary can teach, so the
  inventory is written in roots — and the ones whose root teaches something ELSE are dropped rather than
  substituted (`alam`/`alami` for `mengalami` is nature and natural, not to experience). Level 2 hit the same
  wall and it is a standing step: **write the inventory, run it, and read the "the dictionary does not carry"
  report before believing the list.** Three more went for the sibling reason — `satpam` is glossed only as
  the expansion of its own abbreviation, `diskon` is tagged colloquial, `rawat` says only "basic form of
  merawat" — which is `build_deck.py`'s meaning test doing its job at the inventory rather than at the card.
  **A RELATION IS QUALIFIED AS OFTEN AS NOT, and a family that fails to form is INVISIBLE.** `menjaga` is
  glossed "**transitive** active of jaga", and a pattern anchored hard at the start misses it — so the word
  never joins its root's family, gets no forms row, and gets no MEANING either, since the meaning lives on the
  root. It was found from the other end, by `build_deck.py` refusing to write a card for a common verb: a word
  whose family fails to form simply ships alone, looking exactly like a word that has no relatives.
  `build_deck.py`'s own pattern already allowed the modifier and the two had drifted apart.
  **…AND WIDENING IT THEN BUILT FALSE FAMILIES, which is the other half of the same lesson.** With an
  optional leading word, "**syllabic** abbreviation of kepala bagian" matched, and `kabag` (a head of
  division) was carded as a form of `kepala` (head) — with `warnet` under `warung`, `miras` under `minuman`
  and `toserba` under `toko`. Two fixes, and both are statements about what an affix family IS. **Inflection
  only**: an abbreviation, an ellipsis, a contraction and an alternative spelling are LEXICAL VARIANTS rather
  than morphological forms, and the row exists to show a root and what is derived from it by prefix and
  suffix. And **a multi-word target is taken whole or not at all**: reducing "kepala bagian" to its first word
  invents a kinship that does not exist.
  **A WORD WITH ANY LIVE ENTRY OF ITS OWN IS A HEADWORD, and that single line saves `mereka`.** It carries
  two entries — the third-person plural pronoun, and a verb form glossed "active of reka" — and a rule that
  merged on the existence of any derived entry would have filed **"they" under the root "to devise"** and
  deleted the commonest plural pronoun in the language from a beginners' deck. Measured: 128 of the top 1,500
  carry a derived reading and eleven of those also carry an unrelated live one.
  **`informal` AND `colloquial` ARE NOT THE SAME TAG AND MUST NOT BE TREATED ALIKE.** UKBI tests bahasa baku,
  so the nonstandard family is dropped (`nggak`, `gue`, `banget`, `dimana`) — but `kamu` and `aku` are tagged
  `informal`, which is the familiar register OF the standard language, and they are the first and thirty-first
  commonest words there are. The blanket rule took `kamu`, `aku`, `saya` and `Anda`; the narrow one drops 584
  words of 50,000 and keeps all four. **And it must read EVERY sense, not the first**: `bumi`, `kereta`,
  `pasukan`, `ratu` and `tangkap` all open on an alt-of and carry the ordinary meaning further down.
  **`Anda` IS CAPITALISED AND THAT IS NOT A TYPO** — the dictionary files the lowercase form as an
  alternative letter-case spelling — so the frequency lookup is case-insensitive or the standard formal
  pronoun ranks on nothing. It also earns `Minggu` (Sunday) and `minggu` (week) as two separate cards.
  **THE SAME EXCLUSION IS RIGHT AT ONE STAGE AND WRONG AT THE NEXT.** `select.py` excludes proper nouns —
  2,153 of the dictionary's entries are names and a frequency-ranked pool fills with them — and carrying that
  into the GLOSSING stage refused **all twelve months and two days** for having no meaning, Wiktionary filing
  `April`, `Mei` and half the week as names. A survival deck with no word for Monday is the exact failure
  `supplement.py` exists to prevent, reintroduced one stage further down. Choosing and glossing are different
  questions; ask which one a filter is answering.
  **A WORD CAN INHERIT A FREQUENCY FROM A FORM THE DECK REFUSES TO TEACH, and this has now happened three
  times.** `tau` is the nineteenth of the top 19,125 words of the corpus, because in speech it is the
  colloquial form of `tahu`, "to know" — and that reading is tagged colloquial and correctly refused, which
  leaves the entry Wiktionary files for the **Greek letter Τ** standing alone. So level 2 taught a Greek
  letter on the strength of an Indonesian colloquialism's frequency. It is the `kan` / `ku` / `mu` / `nya`
  shape already in `EXCLUDE` — "the frequency belongs to a form the deck does not teach and the surviving
  sense does not deserve it" — and there the answer was to widen `LETTER_NAME` rather than name `tau` by hand,
  which leaves it with no meaning at all and lets the pool's own meaning test refuse it. Swept before it was
  widened: **31 senses are newly dropped and every one defines a letter of an alphabet**; `es` (ice) and `ha`
  (an interjection) both carry a letter sense and both keep their real meanings, which is why the sweep was
  the check rather than the pattern.
  **A CARD MAY BE DEFINED IN INDONESIAN, AND 62 OF THEM WERE** (Aug 2026, on request: "check the deck
  for any mistakes or inconsistencies"). Wiktionary writes `synonym of paham` where it means "to
  understand", and `synonym of` is **not a form-of relation** — the target is a different lexeme rather
  than a member of this word's affix family — so `REL`, which drops `active of` and `plural of`, never
  saw it and the pointer shipped as the meaning. **Eighteen of the 62 carried no English anywhere at
  all**: the reader was shown a word they do not know and told it means another word they do not know
  (`perkosaan` → "synonym of pemerkosaan"). Every count was healthy throughout and the cards were well
  formed. **TWO THINGS ARE READ RATHER THAN COMPOSED, in this order**: the dictionary usually writes
  the meaning into the gloss itself — `synonym of beri (“to give”)` — and that parenthetical IS the
  English, sitting two characters from where it was needed; where there is none, the TARGET is looked
  up and its own glosses are taken, one hop. Where neither works the word is refused, which is how
  `momod` (an internet clipping of `moderator`) left the decks. **THE PARENTHETICAL CLOSES WITH TWO
  CHARACTERS**, `”` and `)`, and a pattern allowing one matched nothing at all — silently, since the
  caller then falls through to the lookup and usually finds something. **A cross-reference may also be
  a CLAUSE inside a gloss** (`a dance; synonym of tari`), where the tail is cut and the meaning kept —
  and **`see` is not one of the words that may introduce such a tail**, which it was for a run:
  `arrivederci` is glossed "farewell, goodbye, see you later" and cutting there leaves a greeting with
  no greeting in it. Swept over the whole dictionary, allowing `see` touches eleven glosses and gets
  two wrong.
  **THE TWO WORST CARDS IN THE STACK WERE BOTH ON LEVEL 1 AND BOTH MEANT "TO GIVE".** `memberi` was
  glossed **"berry (a small succulent fruit, of any one of many varieties)"** and `memberikan`
  **"have a fish; full of fish"**, on a 500-word survival deck. Two independent causes, and each is a
  general rule:
  · **A SENSE THE DICTIONARY ITSELF CALLS `formal` IS STANDARD, whatever else it is tagged.** `beri`
    ("to give") is tagged `['dialectal', 'formal']`, `dialectal` is in `NONSTANDARD`, so the register
    filter refused it and left the English loanword for a berry as the only surviving `beri` entry —
    and both verbs take their meaning from it. The filter was doing exactly what it was written to do.
    `formal` and `dialectal` together is the source disagreeing with itself, and the tag naming the
    register UKBI actually examines is the one to believe. **Measured before it was kept: twelve senses
    in the whole dictionary carry a nonstandard tag beside `formal`**, half of them alt-of forms `REL`
    drops anyway, so it cannot reach far enough to do damage. The same line is in `select.py`'s
    `entry_nonstandard` and **the two have to be kept in step** — the stages would otherwise disagree
    about whether `beri` is a word at all.
  · **A FAMILY MEMBER'S MEANING COMES FROM THE ENTRY THAT CLAIMS THE WORD.** `memberikan` falls back to
    `berikan`, which has three entries: two are `ber-` + `ikan` and mean fish, one is `beri` + `-kan`
    and means to give. Wiktionary's own order — which this generator otherwise trusts — puts the fish
    first. **The source separates them cleanly and the separator was already extracted**: the third
    entry's head template reads `active: memberikan, passive: diberikan`, so the entry naming the word
    we came from is the entry the word belongs to. Exact rather than heuristic, and no etymology
    parsing. A `pos_hint` backs it up where no entry names the word, so a verb cannot be answered with
    a homograph noun.
  **AND A WORD WHOSE ONLY SURVIVING GLOSS SAYS THE HEADWORD IS NOT USED IS NOT TAUGHT.** `kejam`'s two
  adjective senses (brutal, violent, vicious, ruthless, cruel) are both tagged `colloquial` and both
  refused, leaving a verb entry glossed "to close (eyes) **(used in the form mengejamkan)**" — a sense
  the gloss itself says belongs to a different word. The card taught a Semenjana candidate that a very
  common adjective means to close one's eyes. It is the `tau` shape with the opposite outcome: there
  the refused sense left a Greek letter and the word fell out, here it left a rarer homograph and the
  word stayed with the wrong meaning. Dropped, after which `kejam` has no standard meaning in this
  dictionary and is refused — the honest reading of a source that tags every sense a reader wants as
  outside the standard language.
  **TWO NONSTANDARD FORMS CARRY NO NONSTANDARD TAG AND WERE FOUND BY AUDITING THE GLOSSES RATHER THAN
  THE WORDS**: `enggak` (the written-out `nggak`, tagged `informal`, which this generator deliberately
  keeps because `aku`, `kamu` and `Anda` are tagged the same) and `momod` (tagged nothing at all).
  Neither is reachable by any rule — what gave them away is that their only gloss named another
  Indonesian word, which is what a variant's entry looks like — so both go in `EXCLUDE` by hand.
  **The synonym resolution is exactly why they needed naming**: it turns their glosses into ordinary
  English and makes them look like ordinary words.
  **What the audit found NOTHING wrong with is worth recording too**, since it is what a later pass
  need not re-check: no word is taught on two levels, no card has an empty field, every forms row's
  labels match its cells, the HTML balances in every field of all 9,750 cards, and every card id
  follows its deck.
  **`kayak` AT LEVEL 3 IS THE SAME SHAPE AND SHOWS WHY IT CANNOT BE AUTOMATED.** It is very common as the
  colloquial preposition "like, such as"; that sense is refused, leaving the untagged noun — `kayak`, the
  boat. `tau` was reachable by a rule because its surviving sense was recognisably not an Indonesian word at
  all, where this one is a perfectly good Indonesian noun, so no rule can see it and the exclusion is by hand.
  **The harm is worse than a useless card**: the sentences come from a corpus in which nearly every `kayak` is
  the preposition, so the card would gloss it "a canoe" and print three sentences meaning "like". Found by
  `check-ukbi.js`, which lists it among the colloquial forms that must never be taught — the assertion
  catching a word the deck arrived at from the other direction.
  **A DEEPER POOL REACHES JUNK THE SHALLOW ONES NEVER TOUCHED, AND TWO GENERAL RULES CLEARED IT — one about
  LENGTH and one about CASE.** Level 4 draws 1,357 words off the frequency list where level 1 drew 122, so it
  is the first level to meet the corpus's tail, and what came up was not rare Indonesian but two kinds of
  thing that are not Indonesian words at all. **A SINGLE CHARACTER IS NOT A WORD THIS DECK TEACHES**:
  Indonesian's shortest are two letters (`di`, `ke`, `ya`), so a length floor of 2 can never refuse a real
  one — and it catches what `LETTER_NAME` cannot, a letter that ALSO carries a live non-letter sense the
  meaning test therefore lets through (`P` arrived glossed "used to ping or otherwise start a text messaging
  conversation", its `character` entry correctly ignored and its interjection entry perfectly good).
  **AND A CAPITALISED HEADWORD MUST NOT RANK ON ITS LOWERCASE HOMOGRAPH'S COUNT**, which is the `Anda` fold
  paying for itself twice over: that fold exists so the formal pronoun can be ranked on `anda`, and run
  blind it also handed `Maya` the count of `maya`, `Nabi` the count of `nabi`, `BA` the count of `ba` and
  `Insinyur` the count of `insinyur`. `freq` now returns the capitalised form's OWN count wherever the
  lowercase spelling is itself a live word (`live_lower`), and falls back to the fold only where it is not —
  so `Anda` still ranks and the four impostors fall out. **Both rules are general, so both reached back into
  the SHIPPED levels**: level 3 lost `B`, `C`, `D` and `E` — carded as American academic grades and Roman
  numerals — and `Bapa` ("God, the father of Creation"), and level 2 lost `Bu` and `Nyonya`. **A filter
  written for the level in hand is a filter the levels below it have been missing all along**, so re-run and
  diff every level after adding one rather than shipping the new deck alone.
  **THE DECKS HAD BEEN SLOWLY FILLING UP WITH ARITHMETIC** (`compound_numeral`). A multi-word cardinal —
  `delapan puluh sembilan`, eighty-nine — is generated from parts a learner has had since level 1, so a card
  for it teaches nothing; the dictionary states the part of speech (`num`) and multi-word is the whole of the
  test, so `sepuluh` and `seratus` are untouched. What makes it worth a rule rather than a tidy-up is the
  measurement: level 2 had one, level 3 four, level 4 **nine** — including `puluh ribu`, which is not even a
  number but "tens of thousands" — level 5 seven more and level 6 two. **Twenty-five cards of counting
  practice, arriving a few at a time and never enough at once to be noticed.** It is applied to the POOL and not to the
  supplement, which is what lets it be this blunt: level 1's inventory asks for `sebelas`, `dua belas` and
  `dua puluh` deliberately, as the PATTERN rather than as a run, and a hand-written entry is forced in without
  consulting a frequency — so what goes is precisely the numbers nobody chose, the ones a film said aloud.
  **ONE OCCURRENCE IS NOT A FREQUENCY, AND AT 2,000 WORDS THE PHRASE ESTIMATOR WAS RUNNING ON HAPAXES**
  (`PHRASE_MIN`). A phrase cannot appear in a segmented frequency list, so it is counted in Tatoeba and
  calibrated onto the subtitle scale — sound in the middle of the range and worthless at the bottom, because
  a count of 1 says only that the phrase exists somewhere in 28,192 sentences and **every hapax then gets the
  SAME estimate**, 245. They therefore do not spread along the ranking: they arrive together, as one block,
  sorted alphabetically. Measured — of the 579 multi-word entries Tatoeba contains at all, **263 occur exactly
  once**, and at level 5 those filled **234 of the deck's 360 phrases**, a run of cards from about rank 1200
  reading `air putih, air tenang menghanyutkan, akal imitasi, aksi terorisme, alat bantu` straight down the
  alphabet — visibly not the frequency ordering the deck's own description promises. Not one of them is a bad
  Indonesian word (`bola voli`, `burung hantu`, `bawang merah`); what is missing is any evidence they belong
  at THIS rank rather than three levels on. **The floor costs the shipped levels nothing** — 0, 1, 0 and 0 of
  levels 1–4's phrases rest on a single occurrence, and the one is `hari raya`, which is in level 2's
  inventory and forced in regardless — and it takes level 5 from 360 phrases to 124, which is the sane
  progression 19, 31, 56, 100, 124.
  **…AND AT LEVEL 6 IT TOOK THE PHRASES TO NOTHING AT ALL, WHICH IS THE FLOOR WORKING AND THE INVENTORY
  FAILING.** Every earlier level got its phrases free — `estimate_phrases` finds them in the corpus — so no
  inventory had ever needed to write one down, and `SECTIONS_6` was drafted the same way and contained not a
  single multi-word line. A film corpus does not say `daftar pustaka`, so the estimator found none above the
  floor and **the level shipped with zero phrases**. Nothing in the build could see it: 2,500 single words is
  a perfectly ordinary-looking deck. `check-ukbi.js` caught it, on the file assertion that a deck carries at
  least ten multi-word entries, and it caught it twice over, since the walk then had no phrase to reach.
  **TWO SIGNS WERE ALREADY IN THE FILE AND NEITHER WAS READ AS ONE**: the inventory carried bare `tolok`,
  which outside `tolok ukur` is a word almost nobody uses, and bare `pustaka` — **a HALF of a set phrase
  standing alone in an inventory is what the missing whole looks like** — and the section header above them
  already PROMISED `daftar pustaka`, prose describing a list it had drifted out of. Sixteen were written in,
  each confirmed present in the dictionary and absent from levels 1–5 first, which is where the finding
  repeats itself: eight of the obvious candidates (`hak cipta`, `ilmu pengetahuan`, `sumber daya`, `tata
  bahasa`, `kata kerja`, `kata benda`, `kata ganti`, `di samping itu`) had already arrived on frequency at a
  lower level. **The register's set phrases have to be written down from the level a hand-written inventory
  starts carrying the vocabulary** — expect the same of level 7. **And level 7 did the same thing again**,
  which is what makes it a rule rather than one level's mistake: `SECTIONS_7` was drafted from the dictionary
  (see below) and a mined inventory is a list of HEADWORDS, so it contained no multi-word line either — the
  same zero, from a different cause. Twenty-two were written in before the build was run, so the assertion
  never had to fire; the deck ships 29 phrases, the extras being the few the corpus supplies at this depth.
  **THE `kayak` SHAPE A FOURTH TIME, AND TWO RULES FOR IT WERE MEASURED AND REFUSED.** Level 5 goes 2,000
  words into a corpus of film subtitles, and a subtitle file is full of English — so a word spelled like a
  common English one collects that word's count and the reader is shown whatever marginal Indonesian sense
  the dictionary files under the spelling: `station` glossed as an obstetric measurement, `cup` as "sound of
  something immersed in water", `along` as "abundant catch of fishermen", `lukas` as a fish species ranked on
  the name Lucas. **The obvious automations both cost more than they save.** Dropping Wiktionary's "unadapted
  borrowing" etymology takes `bank`, `si`, `laptop`, `tank`, `tsunami` and `siku` to catch four; dropping
  anything spelled like a common English word takes `digital`, `legal`, `formal`, `vitamin`, `stadium`,
  `diagnosis` and `proposal` — ordinary Indonesian, and several of them this level's own subject matter.
  Indonesian has borrowed too well for either test to separate a borrowing from an intruder, so this stays a
  hand list and will grow by a few at every level. **The test is not whether the count is borrowed but
  whether the CARD teaches something false**: `bridge` (the card game), `port` (port wine) and `flat` (an
  apartment) are ranked by their English homographs too and are deliberately KEPT, because their glosses are
  true and only their rank is inflated — which the deck's description already warns about.
  **A PHRASE MUST BE WRITTEN ON A LINE OF ITS OWN, NEVER INFERRED FROM A LINE OF SINGLE WORDS.** The
  supplement reader scanned each line for the longest run that happened to be a dictionary entry, and
  Indonesian compounds freely: `kopi teh susu` resolved as `kopi` plus `teh susu`, which is a real entry
  meaning milk tea, so the deck silently lost its words for tea and for milk. It shipped at rank 500 with a
  frequency of zero, **which is the only reason it was seen**. The opposite failure is the DELE's own — a bare
  `.split()` tore `o sea` in two — and here it would break `terima kasih`, `rumah sakit`, `di mana`,
  `dua belas` and `kamar mandi`, a fifth of the survival core.
  **A PHRASE CANNOT APPEAR IN A SEGMENTED FREQUENCY LIST AT ALL**, so all nineteen scored zero and sorted
  last, behind `sialan` — `terima kasih` among the very last cards of a survival deck. They are counted in the
  Tatoeba corpus the pipeline already downloads and calibrated onto the subtitle scale through the single
  words, which carry both, on the MEDIAN ratio so that one wildly disagreeing word cannot drag the scale.
  `terima kasih` lands at rank 276 and `di sini` at 91. The DELE's rejected fallback — giving a phrase the
  rank of its rarest component — is rejected here for its own reason: it is a true ceiling and a hopeless
  estimate.
  **AND ITS REAL LIMITATION IS THE CORPUS THE FILL COMES FROM, which is stated rather than smoothed over.**
  The 123 words not in the survival inventory are the commonest words of film dialogue, so `membunuh` (to
  kill) outranks `air` (water) and `sialan`, `bodoh` and `polisi` all arrive before a word for food or a day
  of the week. That is an accurate description of what people say in films and a poor one of what a beginner
  needs, which is why 378 of the 500 come from the inventory instead; the deck's description says which half
  is which. **The higher the level, the more of it the corpus decides** — level 2 is 313 from its inventory
  and 437 by frequency, level 3 **199 against 801**, level 4 **143 against 1,357**, level 5 **196 against
  1,804**, level 6 **152 against 2,348**, level 7 **279 against 1,221** — the first level whose inventory
  share RISES, because it was mined from the dictionary rather than recalled — so the caveat gets
  heavier as the levels climb, not lighter, and the description now derives the split rather than restating
  level 1's. **AND ONCE THE CORPUS IS CHOOSING MOST OF THE LIST THE DESCRIPTION SAYS SO IN AS MANY WORDS**,
  which is a clause of its own added at level 4 and fired **on the measurement rather than on the level
  number** — it appears wherever the corpus supplies the majority, so it reaches back into levels 2 (58%),
  3 (80%), 5 (90%) and 6 (94%) and stays silent at level 1 (24%). The reason to state it is that the earlier sentence — "the
  commonest words of everyday Indonesian, taken from a frequency list built from film and television
  subtitles" — is equally true at every level and stops being the WHOLE truth at the point where the
  inventory has run out and the subtitles are picking nine words in ten. What that produces at level 4 is
  overwhelmingly ordinary vocabulary (`orbit`, `karbon`, `reputasi`, `pengelolaan`, `musyawarah`,
  `sutradara`) with a handful of marginal-but-real dictionary entries in the tail (`bong`, `dom`, `ken`,
  `bedebah`) — none invented, all glossed from Wiktionary, and exactly what a film corpus yields.
  **THERE ARE THREE SENTENCE SOURCES AND THE ORDER THEY GO IN IS THE WHOLE DESIGN** (Aug 2026, on
  request: "add example sentences for as many as you can that don't have any yet"). Tatoeba is a
  pair bank of everyday sentences written and translated by people, and it runs out — 22,008
  Indonesian sentences with an English pair covers a survival vocabulary almost completely and an
  academic one hardly at all. **Two things were measured and REFUSED before a source was added**, and
  both are the obvious moves: **raising the length cap does nothing** (110 characters already admits
  99% of that corpus — p99 is 102 — so lifting it to 150 recovers 55 words across the whole stack and
  to 180 recovers 79, each a longer sentence on a card), and **the matcher was already correct** (a
  re-implementation with no limits found no extra matches at all). What is missing is not long
  sentences, it is the words. So two sources were added, strictly in order of how much they can be
  trusted, and each word takes the best three it can get:
  **1. Tatoeba** (CC BY 2.0 FR), human-written pairs; **2. Wiktionary's own usage examples**
  (CC BY-SA 4.0, the same source and licence as the definitions already on the card, carried through
  `extract_kaikki.py` — 1,257 usable of 2,583 raw, the rest being `Near-synonyms:` lists, collocations
  written with an em-dash gloss, and literary quotations in older orthography); **3. Global Voices news
  articles via OPUS** (CC BY 3.0).
  **THE THIRD IS A DELIBERATE TRADE AND ITS COST IS STATED RATHER THAN HIDDEN.** OPUS aligns Global
  Voices sentence by sentence with SOFTWARE, and software drifts: reading thirty random pairs by hand
  found one where the two sides were different sentences from the same article — both real, both
  fluent, neither a translation of the other. A wrong English under a right Indonesian teaches a wrong
  meaning, which is worse than teaching nothing. Four things make it acceptable, and the first is the
  one that matters: **it is reached ONLY where the other two have nothing**, so the risk falls on
  exactly the words that would otherwise have no example at all; it is filtered hard (see `gv_pairs` —
  two complete sentences, no URL, a length ratio inside a factor of two, and **where both sides state
  a number they must state the same one**); where several of its sentences carry the word, the one
  whose English contains the word's own dictionary gloss is preferred, which raised the confirmed rate
  of what is actually chosen from 52% to **64%**; and the deck's own description says it used an
  automatically aligned source and that a few sentences may not line up.
  **THE PROPER-NOUN VERSION OF THAT NUMBER CHECK WAS TRIED AND THROWN AWAY**, which is the finding:
  a translated proper noun changes form — `Korea Utara` against `North Korea`, `Eropa` against
  `Europe`, `Islam` against `Islamic` — so a rule keyed on them rejected **28% of the corpus, of
  which seven in eight were correctly aligned**. Numbers survive translation and names do not.
  **THE LICENCE WAS READ RATHER THAN RECALLED**, which is this file's standing rule and mattered here:
  OPUS's own LICENSE file says only "the same license as the original sources", so it settles nothing
  — Global Voices' attribution policy is what states CC BY 3.0, and it was fetched. **TED2020 and
  WikiMatrix were checked and refused**: TED is CC BY-NC-**ND**, which the site's own bar rules out
  (Folio may sell premium accounts), and WikiMatrix is machine-MINED rather than human-translated, so
  its misalignment rate is far worse than the one being weighed here.
  **THE RESULT: 1,528 words gained an example**, and the stack went from 5,602 words with no sentence
  to 4,074. Per level, "with none" went 2 → 1, 33 → 11, 180 → 46, 591 → 271, 1,313 → 849, 2,096 →
  1,643 and 1,387 → 1,253. **The bulk of the remainder is not recoverable from any corpus**: level 7's
  vocabulary is the `-isme`/`-itas`/`ke-…-an` morphology, which no sentence bank of any size contains.
  **THE CLITIC WAS A REAL MATCHER BUG AND IS WORTH 72 WORDS ON ITS OWN.** Indonesian writes `-ku`,
  `-mu` and `-nya` onto the end of the word, so a sentence about `peradangannya` is a sentence about
  `peradangan` — and a whole-word match refuses it. `select.py`'s `read_frequency` had stripped those
  for exactly this reason since level 1 and `examples.py` had not. **The fix has a second half that
  fails silently**: `build_deck.bold` picks the word out of the sentence with its own pattern, and
  left demanding the bare form it marked NOTHING in precisely the sentences the clitic rule had just
  admitted — the card renders, the sentence is there, the English is there, and the word is simply no
  longer picked out. Caught by an assertion counting `<b>` against sentences, not by eye. Nothing is
  ever stripped off the FRONT anywhere in this generator, because `meN-` assimilates and eats the
  root's first consonant.
  Tatoeba's Indonesian is
  small — 28,192 sentences, 22,023 with an English pair, against hundreds of thousands for Spanish — and was
  **measured before each level was built rather than assumed**: 494 of level 1's cards carry three sentences
  and one carries none; at level 2 it is 703 and 11; at level 3, whose words are rarer again, **814 with three
  and 46 with none**; at level 4, **779 with three and 271 with none**, 18% of the deck; at
  level 5, **382 with three and 849 with none**, which is 42%; at level 6, **174 with three and 1,643 with
  none**, 66%; at level 7, **28 with three and 1,253 with none**, which is 84%. Those are kept: a word is chosen for being
  worth knowing and not for
  being well covered by a sentence bank, and each deck's own description states its own figure. **That
  figure is the honest output of a small corpus meeting a large deck, and the answer is to print it rather
  than to filter the words down to the ones the sentence bank happens to cover** — which would let Tatoeba
  choose the vocabulary, and Tatoeba is not a syllabus either. **At level 5 the same argument settles the
  TARGET as well**: 2,000 words is a statement about what the level teaches, and cutting it because the
  sentence bank is small would let Tatoeba choose the deck's SIZE — and the professional vocabulary this
  level exists for (`wanprestasi`, `arus kas`, `pemutusan hubungan kerja`) is exactly what a conversational
  sentence bank will never contain, so filtering on coverage would produce a level 5 that is a level 2 with
  rarer words in it.
  **AND AT LEVEL 6 THE FREQUENCY SOURCE IS EXHAUSTED, WHICH IS A FACT ABOUT THE CORPUS RATHER THAN ABOUT THE
  LEVEL AND IS THE MEASUREMENT TO TAKE BEFORE BUILDING LEVEL 7.** Dictionary headwords with a subtitle count
  of 200 or more number **5,770**; levels 1–5 already teach **5,750**. So level 6 is the first whose fill is
  drawn almost entirely from the tail, and the shape of that shows in every figure at once: the MEDIAN
  subtitle count per level runs 22,238 / 5,640 / 2,042 / 720 / 250 / **76**, the share of a level's words
  counted under 100 runs 4% / 4% / 5% / 8% / 10% / **68%**, and sentence coverage runs 99% / 95% / 82% / 60%
  / 34% / **16%**. Under a hundred occurrences the count cannot rank one word against another with any
  confidence, so **the deck is still frequency-ordered and the ordering has stopped meaning much**, and the
  hand-written inventory items — which have no corpus frequency at all — sort to the very end (median
  position 2,404 of 2,500). **THE ANSWER IS TO SAY SO RATHER THAN TO FILTER OR RE-SORT** (`THIN_PCT` in
  `emit.py`): a second derived clause fires at 50% thin and tells the reader to treat the sequence as a rough
  guide and not a ranking. Filtering to the well-counted words would let a film corpus decide what an
  academic-register level teaches, and a two-group sort was measured and declined — only ~50 words have a
  frequency of exactly zero, so the re-sort would move almost nothing while claiming the order meant more
  than it does.
  **AT LEVEL 7 BOTH SOURCES RUN OUT, DIFFERENTLY, AND THE HONEST ANSWER WAS TO SIZE THE LEVEL FROM THEM
  RATHER THAN FROM THE SEQUENCE.** `TARGET` was 500 / 750 / 1,000 / 1,500 / 2,000 / 2,500 and had **3,000
  tabled for Istimewa** when level 1 was written; the level ships **1,500**, which is smaller than the level
  below it and is the only one of the seven derived rather than chosen. Two measurements, taken before
  anything was drafted.
  · **THE CORPUS IS EXHAUSTED, which level 6's own paragraph above predicted.** Levels 1–6 teach 8,250 words;
    the subtitle list holds 11,364 the dictionary can gloss, of which the cascade leaves **1,344** free — and
    every one of those 1,344 is counted **fewer than 50 times** (median 26, maximum 39). Within a count band
    the ordering is therefore alphabetical (`peradangan, prefek, proporsional, provokatif, rampung,
    salamander`), which is level 6's finding taken to its conclusion: the corpus has stopped measuring
    anything at all.
  · **AND THE DICTIONARY CANNOT REACH THE REGISTER THE DESCRIPTOR NAMES**, which is the new one and the
    binding constraint. English Wiktionary's Indonesian is excellent on everyday words and thin on exactly
    the scholarly vocabulary Istimewa is about: `metodologi`, `paradigma`, `epistemologi`, `kutipan`,
    `merujuk`, `mengutamakan` and `normatif` are ordinary Indonesian and are simply not in it. **A
    hand-written inventory of 352 recalled candidates yielded 61 usable.**
  **SO THE INVENTORY WAS MINED RATHER THAN RECALLED, AND THAT IS THE METHOD TO CARRY.** Every earlier level's
  `SECTIONS_n` is written from the descriptor and then checked against the dictionary; at this level that
  loop returns almost nothing, so the direction was inverted — sweep the dictionary for the suffix families
  the register is MADE of (`-isme`, `-is`, `-itas`, `ke-…-an`, `peN-…-an`, `-if`/`-al`/`-er`), take what is
  actually there, and let the descriptor decide which of it belongs. **The quality filter is pedagogical and
  is what made it usable**: a derivation whose ROOT the reader has already been taught teaches almost nothing
  (`keadaan` beside `ada`), so those are dropped, which cut 1,717 raw hits to **435** good ones and yielded
  **254 usable, of which 201 are not already in the corpus pool**. 1,344 + 201 = 1,545 is the whole of what
  the two sources support, and 1,500 is that with a small margin. **This is not a claim that Istimewa needs
  fewer words than Sangat Unggul** — it is the point at which the sources run out, and `emit.py` gained a
  derived clause (gated on this level's target being below the one below it) so the deck's own description
  says so in those words rather than leaving a reader to wonder.
  **AND THE AFFIX FAMILY ALL BUT DISAPPEARS AT THIS LEVEL, WHICH IS THE LEVEL RATHER THAN A FAULT.** The
  family row is the centrepiece of every card below — 67 at level 1, 89 at level 2 — and level 7 carries
  **15, of which 4 show a passive**. It is arithmetic rather than a dropped rule: this level's vocabulary IS
  the derived morphology, so its headwords are the `-isme`, `-itas` and `ke-…-an` forms themselves and the
  ROOTS they are built on were taught three levels ago. The share of a level's words carrying a full family
  runs 13.4 / 11.9 / 8.4 / 5.3 / 4.0 / 2.8 / **1.0%** — no cliff anywhere, so no ratio threshold could name
  it — and `emit.py` states it in the description on the **categorical** test (zero full families with a
  passive: 42/62/70/59/42/29 at levels 1–6 and **0** at level 7). `check-ukbi.js` takes it as a declared
  per-level EXCEPTION rather than a skip — `FAM_RANGE` is a two-sided range (`[50, ∞)` below, `[5, 40]` here)
  and `WANT` drops the family specimen from the walk — because a silent skip and a broken extractor look the
  same. **The one that had to be read rather than assumed** was `keandalan`, whose family is `['keandalan']`
  alone: Wiktionary lists it as a headword in its own right rather than as a derivation of `andal`, so the
  count is TRUE and the fix is the range, not the reader.
  **`node .claude/ukbi/check-ukbi.js [1..7]` is the browser half** (49 assertions at level 1, 53 at level 2,
  57 at level 3, 61 at level 4, 67 at level 5, 73 at level 6, 74 at level 7), and it exists because
  `check-decks.js` skips the card-level checks for a deck that is not Mandarin — so everything Indonesian the
  deck is FOR is unchecked by anything until there. Every fault it hunts is quiet: a dropped forms row leaves
  a good card that has stopped teaching the hard part, a colloquial form that slips the filter looks exactly
  like a word, and a torn phrase leaves two ordinary cards. So it asserts the closed SETS whole (all seven
  days, all twelve months, one to ten, the question words), that no colloquial form is taught while every
  standard one is, that tea and milk survived as two words, and — on the page, after walking to a card that
  has one — that the family row renders with its labels and marks which form is being asked for. **It runs
  under `reducedMotion`**, or every screenshot is a card caught half way through its fade.
  **A LEVEL'S CLOSED SETS ARE ASSERTED AGAINST THE WHOLE STACK, NOT AGAINST THAT DECK** (`CORE`, keyed by
  level; `taught` is this deck's words plus every lower deck's, read off the shipped files exactly as
  `words_below()` reads them). Checking only the deck in hand reported level 2 as having no word for Monday —
  which is TRUE and is the entire point of `words_below()` — and dropping a lower level's sets once past them
  would stop watching the thing they were written to watch, so a level-1 regression now fails a level-2 run
  as well. Level 2 adds three sets of its own, clothes being the cleanest (not one of the five is in level 1);
  level 3 adds the workplace, money at a bank and the abstract nouns — **the set that would have been WRONG
  one level down**, which is the descriptor doing its work in the test as well as in the inventory; level 4
  adds the shape of an organisation, the running of a meeting and the `ke-…-an` abstractions, which is where
  a descriptor that opens no new door instead takes the vocabulary; level 5 adds contracts, the books, the
  courts, the standard Indonesian of computing — and **a set of professional COMPOUNDS** (`arus kas`, `tata
  kelola`, `pemangku kepentingan`, `pemutusan hubungan kerja`), which is that level's own finding: at this
  register a great deal of the vocabulary is multi-word, so an assertion on single words alone would miss the
  half that matters; level 6 adds research and its writing-up, the apparatus of citation, the university, the
  words for judging a claim, and the language a test of Indonesian uses to talk about Indonesian; level 7
  adds the doctrines, the measurable qualities, the abstractions, the processes and the formal compounds —
  **five MORPHOLOGICAL sets rather than topical ones**, which is that level's own finding restated as an
  assertion, since a set of subject vocabulary would say nothing about a level whose subject is the
  derivation itself.
  **Every member of a new set is checked to
  be in that level AND in none below it**, or the assertion passes on a lower level's word and says nothing
  about the one being added — and it names the HEADWORD the deck actually teaches (`mengunggah`, whose root
  `unggah` is shown in its forms row) rather than the root a reader might expect.
  **And a new assertion the stack needed: no word is taught again from a level below**, whose failure is not
  an error but a duplicate — the learner meets one word on two decks with two schedules and nothing says so.
  **THREE ASSERTIONS COME FROM THE AUG 2026 AUDIT AND EACH GUARDS A FAULT THAT LOOKED LIKE A WORKING
  CARD.** **No card is defined by naming another Indonesian word** — a sweep for `synonym of` /
  `basic form of` / `used in the form` in the rendered English, which is what the 62 bad cards had in
  common and what no count could see. **The words for giving are glossed as giving** — asserted by
  MEANING rather than by presence, since `memberi` and `memberikan` were on the deck all along and it
  was their definitions that were fruit and fish. And **`kejam` is not taught**, which is the one place
  the check asserts an ABSENCE for a content reason rather than a register one. Two more cover the new
  sentence sources, and they assert the property all three must share rather than which source a row
  came from: **every sentence is paired with an English and has its word marked**, and **every sentence
  contains the form it is credited to** — a row with no pair is what a half-read corpus leaves behind
  and a sentence without the word is what an over-eager matcher leaves behind, and both render as an
  ordinary card. The second tolerates a clitic on purpose, for the reason the matcher does.
  **THE SPECIMENS ARE SEEDED AS DUE RATHER THAN WALKED TO, AND THAT IS THE THIRD ANSWER TO A QUESTION
  THIS CHECK KEPT GETTING WRONG** (`SPECIMENS` / `WANT` / `seedIds`). The walk exists to prove that a card carrying an
  affix family, one carrying a phrase and one carrying three sentences all RENDER, and it used to reach them
  by grading real cards under a cap written down as a number. **The cap was wrong twice for the same reason**:
  all three are properties of the WORD, the deck is frequency-ordered, so the higher the level the later the
  first falls. 240 cleared level 3's family at note 167 by 73 and **did not clear level 4's at 383**,
  reporting a deck carrying 79 families as having none; 600 then did not clear **level 6's at 886**. And the
  first PHRASE went from note 14 at level 1 to **2,445 at level 6**, because that level's phrases are all
  hand-written inventory items with no corpus frequency and the deck sorts them last — so the honest cap
  became 2,485, or eight minutes and fifty artefact chests to prove something about markup.
  **A DUE CARD IS IN THE QUEUE WHATEVER THE DAY'S NEW-CARD ALLOWANCE IS**, and that — rather than any claim
  about order — is what the seeding rests on: a session is at most `ALLOW` cards plus the seeds, so a walk of
  `ALLOW + 40` reaches them at every level however deep they sit. **It does NOT put them first**, which was
  the first guess and was wrong: the review's Ordered presentation re-sorts the whole queue into in-deck
  order, so a specimen from the end of the deck is dealt at the end of the SESSION — which is why the cap is
  derived from the allowance rather than being a small number. What it gives up is the incidental proof that
  a reader working the deck normally will meet them, so the positions are PRINTED on every run instead.
  **A specimen the deck does not contain AT ALL is still a failure**, and never a skip — that is what caught
  level 6 shipping with no phrases in it. Verified by removing the seed and watching level 6 fail exactly the
  two assertions it is for; and the seeding itself is asserted, count included, since `every` over an empty
  list passes vacuously and a seed that never landed would hand the walk silently back to the natural queue.
  **WHICH IS WHY THE ONE LEVEL THAT GENUINELY HAS NO FAMILY SPECIMEN DROPS IT FROM `WANT` RATHER THAN
  FAILING QUIETLY**: `WANT` is per level, `seedIds.length === WANT.length` still has to hold, and the walk's
  family assertion is skipped only where the level has declared it has none — so a family specimen going
  missing at any of levels 1–6 still fails, and level 7 is asserted on its own `FAM_RANGE` instead. **A
  per-level exception is a DECLARATION, not a condition tested at run time**; written the other way round it
  would pass on a deck whose families had stopped being built.
  Three more things that bit: `.grade` carries `data-g` ITSELF, so a descendant selector matches nothing and
  the walk stands still at zero cards; **studying several hundred cards levels the reader up, and a level
  buys an artefact chest** whose modal overlay intercepts the pointer and stops the walk on a timeout naming
  an SVG (levels 4–7 dismiss eight of them); and the
  sandbox's Chromium is not where Playwright looks for it, so it needs
  `FOLIO_CHROMIUM=/opt/pw-browsers/chromium-<n>/chrome-linux/chrome`.
  **`combine.py` is the ONE-FILE version of the lot** (`python3 .claude/ukbi/combine.py [out.json]`), on
  request — `decks/Indonesian-UKBI-1-7-and-Expressions.folio-deck.json`: 9,978 notes / 19,956 cards under a
  fresh deck id `ukbiall`, with **a subdeck per level plus the phrases deck nested under one parent of its
  own** (the seven predicates are flat and the expressions are not, which is the tree saying that the eighth
  row is not an eighth level) — and
  the DIRECTIONS come free as a level below that, which is the one substantial difference from the DELE
  combiner beside it. There a word is TWO notes, one per direction, so the direction can be written into
  `sub`; **here a word is ONE note carrying two card TEMPLATES, and `sub` is a property of the NOTE**, so it
  cannot name a direction at all — and does not need to, since app.js draws a DIRECTION ROW under any level
  whose notes are all filed directly in it. So each of the seven levels lists `Indonesian → English` and
  `English → Indonesian` beneath it and the deck row above them correctly gets none, a second pair over the
  whole deck being the same cards offered twice under a name that says nothing new. **Nesting the directions
  the DELE way would mean two notes per word, which is the duplication the one-note shape was adopted to
  remove.** Five more things it has to get right, four of them silent.
  **A CARD ID MUST CARRY THE DECK** — every note is renumbered `u_ukbiall_N`, since a deck FILE import mints
  fresh ids only when the deck id is already taken, so an id left reading `u_ukbi1_1` would collide with an
  installed level 1 in the shared `UCARDS` store and study the wrong card, with both decks on the shelf
  showing their full counts.
  **THE FILE HOLDS NOTES AND THE CAP COUNTS NOTES, which is why this fits at all**: 9,978 notes against
  `UDECK_MAX_CARDS` (12,000) is comfortable, where the 19,956 cards they carry would not be — see the note
  beside that constant, which says the bound is on what the FILE holds. At 7.5 MB it is far inside the
  48 MB one.
  **THE TYPE BLOCK, THE COLOUR AND THE TEMPLATE COUNT ARE ASSERTED RATHER THAN ASSUMED.** A level rebuilt
  against a changed template would otherwise have its cards silently rendered by another level's; a level
  that had quietly stopped carrying two templates would give up its two direction rows in silence, and the
  deck would import, study and count perfectly with half of what was asked for.
  **THE COUNTS IN THE DESCRIPTION ARE COUNTED** off the notes, never added up from the seven descriptions —
  only the per-level word counts come from `TARGET`, a level's size being a decision the shipped file cannot
  report. It reads no clock (the stamp comes from the newest source), so the same inputs write the same
  bytes.
  **AND ITS OUTPUT IS GITIGNORED, like every other combined file's.** It was committed for a fortnight, on
  the reasoning that it had been asked for as a download and so wanted a permanent home beside the seven it
  is made of — and that is the whole shelf's rule the other way round: a combined deck is an ARTEFACT of the
  decks it combines, every byte of it already in the repo, so committing one duplicates ~7.5 MB for nothing
  a re-run cannot produce. See the `.gitignore` block naming all five.
  **`node .claude/ukbi/check-combined.js` is the browser half** (16 assertions): it RUNS `combine.py` first,
  so it needs no committed artefact and works on a fresh clone, then imports the file through the real
  Studio picker and reads the page — 31 rows, ten card-holding subdecks with their directions plus the one
  parent that correctly gets none, a level counting both directions and a direction counting one, adding the
  deck bringing the subdecks and **not** the twenty directions, and a card rendering its word, its meaning
  and its speaker. `check-ukbi.js` asserts what is on an Indonesian
  CARD and `check-nesting.js` the subdeck/direction machinery in app.js; what is left, and what this covers,
  is the JOIN — seven decks poured into one file.
  **THE EIGHTH DECK IS PHRASES, IDIOMS AND PROVERBS, AND IT IS NOT AN EIGHTH PREDICATE**
  (`phrases.py` → `examples.py` → `build_deck.py` → `emit_phrases.py`, driven by
  `python3 .claude/ukbi/run.py --phrases`; `decks/Indonesian-Phrases-and-Expressions.folio-deck.json`, **228
  expressions — 84 Phrases, 111 Idioms, 33 Proverbs** — Aug 2026, on request). There are seven predicates and
  this is not one of them, so the deck's own description says so in those words: a row sitting beside
  `UKBI 1 Terbatas` … `UKBI 7 Istimewa` will be read as an eighth level unless it states otherwise, and in
  the combined file the seven are FLAT while this one NESTS under a parent of its own, which is the tree
  saying the same thing without prose. **WHY THE LEVELS CANNOT REACH THESE EXPRESSIONS is the reason it
  exists**: a phrase cannot appear in a segmented frequency list at all, so the whole cascade — which ranks
  on that list — is blind to them, and `PHRASE_MIN` additionally floors a phrase at two corpus occurrences
  precisely because one occurrence is not a frequency. Everything here is a phrase, so none of it could ever
  have arrived by the ordinary route.
  **THE SELECTION IS THE DICTIONARY'S OWN CLASSIFICATION AND NEVER A JUDGEMENT MADE HERE**, which is the
  house rule against inventing content applied to CHOOSING it: a candidate is taken because Wiktionary files
  it under a phrase part of speech, puts it in `Indonesian proverbs` or `Indonesian phrasebook`, or tags a
  sense `idiomatic` / `figuratively` — and is dropped because the dictionary says it is a misspelling, a
  borrowing, or a form of something else. Six things it settled are worth carrying.
  **THE `phrase` PART OF SPEECH IS A TRAP: most of its entries are LATIN AND FRENCH.** `de facto`,
  `s'il vous plaît`, `en route`, `ad hominem`, `force majeure`, `primus inter pares` — all filed as
  Indonesian phrases, all useless to a candidate, and a deck that shipped them would be teaching the wrong
  language under the right heading. The dictionary marks them itself, two ways, and both are needed: the
  etymology's "Unadapted borrowing" / "Learned borrowing" (159), and the `Indonesian internationalisms`
  category (19). **`in situ` still leaked**, its etymology reading only "Borrowed from Latin" with no
  qualifier and no category, so a third rule matches the plain form for six source languages —
  **guarded on `calque`**, since a calque is made of Indonesian words and is exactly what the deck wants
  (`kambing hitam` is one).
  **WIKTIONARY CARRIES MISSPELLINGS AS ENTRIES** — `terimah kasih`, `selamat tinngal` — and this is a deck
  for a test that marks `dimana` wrong, so 107 go on the tag alone. **And a gloss reading "passive of X" or
  "synonym of Y" is a cross-reference rather than a meaning**: `diberi tahu` and `direka ulang` are the same
  fault one level down, dropped at selection so the counts agree, since `build_deck` refuses a card with no
  meaning and a candidate refused there leaves the wordlist and the deck disagreeing about their own size.
  **THE CENTRAL FINDING IS THAT A MARKED EXPRESSION MAY NOT BE FILTERED ON USE.** Measured over both corpora
  (28,192 Tatoeba sentences and 16,043 Global Voices pairs), only **9 of 38 idioms and 8 of 46 proverbs occur
  even once** — an idiom being literary and a corpus of subtitles and news conversational. Filtering on
  occurrence would delete the deck's subject, which is the Mandarin deck's own recorded finding at a smaller
  scale (of 5,227 non-syllabus chengyu only 361 are in Tatoeba). **So what the dictionary MARKS is taken
  whatever the corpus says, and what only the POS suggests must be shown in use** — that second rule costs
  89 of 110 and 86 of 120, and every one of them is a string nobody says.
  **A PROVERB DEDUPLICATES ITSELF, THROUGH THE DICTIONARY AGAIN**: `di mana bumi dipijak, di situ langit
  dijunjung` has seven spellings on the wiki, six of them glossed "synonym of" the seventh, so the
  cross-reference rule that drops a form-of gloss leaves exactly one card per proverb rather than seven.
  **THE `figuratively` INTRUDERS WERE A GLOSS-ORDER PROBLEM, NOT A SELECTION ONE, and the fix is DATA.**
  `kambing hitam` is genuinely idiomatic and belongs here; what was wrong is that Wiktionary lists "black
  goat" before "scapegoat", so the card taught the literal reading. `phrases.py` rewrites `wikt-p.json` with
  the marked sense first — **never `build_deck.py`, which is shared with all seven levels** and where the
  same change would re-order glosses in decks nobody was editing. Its diagnostic reports the STATE ("N
  entries carry both a literal and a figurative sense; the figurative one is put first") rather than the
  number it moved, since the file is rewritten in place and a count of moves reads 0 on the second run —
  which looks exactly like a rule that has stopped firing.
  **A DOMAIN-CATEGORY FILTER WAS MEASURED AND REFUSED**, which is the finding to read before adding one: 37
  chosen entries carry a subject category (law, medicine, computing), and most of them are precisely what a
  Semenjana-and-above candidate needs — so a term-of-art rule would have deleted `atas nama`, `balik kanan`,
  `saham gorengan` and `kuda troya`. The subdeck was renamed `Everyday expressions` → **`Phrases`** instead,
  a label everything under it answers to, which is the honest fix for a heading that had grown narrower than
  its contents.
  **`deck_type.py` IS THE CARD TYPE, DEFINED ONCE**, lifted out of `emit.py` when this deck gave it a second
  emitter: copied into each they would drift invisibly, which is the `deckcore.js` fault this file already
  records one directory over. **Verified inert: all seven level decks rebuild byte-for-byte identical.**
  **`node .claude/ukbi/check-phrases.js` is the browser half** (23 assertions), and almost every one guards a
  silent fault — a foreign phrase, a misspelling or a compound noun in this deck looks exactly like an entry
  somebody chose. It asserts each named intruder is absent AND that a marked noun is KEPT (`kambing hitam`,
  `lintah darat`), which fail in opposite directions; one card per proverb rather than one per spelling; no
  cross-reference gloss anywhere; the three subdecks with 9 rows and their directions; and — on the page —
  that `kambing hitam` shows "scapegoat" before "black goat", which is the only place the gloss order can
  actually be seen.
  **Re-running it must reproduce the shipped deck byte for byte** (a fixed `STAMP`, no clock read anywhere);
  that is the check to make after any edit, since every fault above is silent — **and it has to be run on
  EVERY level, since the stages are shared**: most of the fixes above were found while adding level 2 and
  every one of them changed level 1 as well. **A community deck is not a change to Folio**, so these get no
  changelog line and no version bump. Not part of the site.
- `.claude/torfl/` — the generator behind the **Russian** decks (Oct 2026).
  **READ THIS FIRST (2026-11-19, the Russian beginner pass — its section is near the foot of this file).** The
  figures in the rest of this entry are the decks AS THE GENERATOR WROTE THEM. Since the pass the Russian decks
  carry a record, an order and pinned ids (`.claude/decks/russian-fix.js`, `russian-fixes.json`,
  `russian-ids.json`, `russian-order.js` / `.json`; `.claude/decks/README.md` "The Russian decks"): TORFL A1 is
  549 notes in a teaching order, A2 737, the phrases 474 tiered by reading level, the alphabet is written by
  `.claude/decks/build-russian-sounds.js` from a sourced table (`alphabet.py` is gone) and a ninth deck,
  `Russian-Sounds-and-Spelling`, stands between the alphabet and A1. **NEVER run `run.py --level <x>` to refresh a
  deck**: a rebuild on a fresh fetch is not byte for byte (A1 moved four notes, the phrases 92, measured
  2026-11-19) and the generator numbers by position. `extra.py` builds cards for NAMED words with the
  generator's own stages, for the record. The entry as written in Oct 2026:
  `decks/Russian-Alphabet.folio-deck.json`
  (33 letters, `alphabet.py`, hand-written, no sources), `decks/TORFL-A1-Russian.folio-deck.json` (500 notes /
  1,000 cards) `decks/TORFL-A2-Russian.folio-deck.json` (750 / 1,500) `decks/TORFL-B1-Russian.folio-deck.json` (1,000 / 2,000) `decks/TORFL-B2-Russian.folio-deck.json` (1,500 / 3,000), `decks/TORFL-C1-Russian.folio-deck.json` (1,500 / 3,000) and `decks/TORFL-C2-Russian.folio-deck.json` (1,000 / 2,000) — C1 and C2 mostly hand-written inventory, on the owner's decision — and `decks/Russian-Phrases-and-Expressions.folio-deck.json` (482 / 964, `--level phr`). `python3 .claude/torfl/run.py [--level a2] [--no-fetch]`, cache `.claude/torfl-cache/` (gitignored,
  ~1.3 GB), checker `node .claude/torfl/check-torfl.js a1|a2|b1|b2|c1|c2|phrases|alphabet`. PYTHON and ONE LEVEL PER RUN, like UKBI, and
  ASSEMBLED like UKBI: TORFL's lexical minimum is a copyrighted book, so a hand-written inventory of the level's
  topics (`supplement.py`) is topped up by LEMMA frequency — the subtitle list's word-form counts summed over each
  Wiktionary paradigm, since the list ranks `книгу` above `книга`. An aspect pair is one note (`де́лать / сде́лать`),
  stress is printed on every headword and form and stripped from everything spoken or compared, ё is folded for
  matching only. **📖 `docs/russian-decks-plan.md` — READ BEFORE TOUCHING ANY RUSSIAN DECK**: the plan, the owner's
  decisions and §10's as-built findings (the homograph rules, the pronouns' shared table, the refused film words).
- `.claude/arabic/` — the generator behind the **Arabic** decks (Nov 2026, on request: "Add an Arabic language
  collection."): `decks/Arabic-Alphabet.folio-deck.json` (54 notes since the beginner pass of 2026-11-19 — 31
  letters, 16 signs, 7 rules, every sound a quotation: `alphabet_table.py`, `build-arabic-alphabet.js`; it was
  31 notes from a hand-written `alphabet.py`) and `decks/Arabic-A1.folio-deck.json` (519 notes, Modern Standard
  Arabic). **EVERY NOTE ID IS PINNED AND THE GENERATOR'S OUTPUT IS THE INPUT OF A RECORD** (`arabic-ids.json`,
  `arabic-fixes.json`, `arabic-order.json`, applied by `node .claude/arabic/arabic-fix.js` after any rebuild; "The
  Arabic beginner pass" below and `docs/arabic-decks-plan.md` §7). `python3 .claude/arabic/run.py [--no-fetch]`, cache `.claude/arabic-cache/` (gitignored,
  ~1.4 GB), checks `node .claude/arabic/check-arabic.js` and `node .claude/arabic/render-arabic.js a1|alphabet`
  (imports through the Studio and asserts the rendered direction is `rtl`); a re-run followed by `arabic-fix.js` is
  byte-identical, from a fresh fetch too, the sentence corpus being pinned by id (`examples.TATOEBA_MAX`). ASSEMBLED:
  no Arabic exam publishes a word list, so the inventory is written for the A1 topics (`inventory.py`, with
  hand-written English glosses) and dealt by subtitle frequency. Headwords fully vowelled, sentences as written,
  romanisation on the back, every Arabic run `dir="rtl"` — and the deck CSS hooks on `[dir="rtl"]`, never
  `[lang="ar"]`, because the card wrapper carries `lang` from `speechLang`. **📖 `docs/arabic-decks-plan.md` — READ
  BEFORE TOUCHING ANY ARABIC DECK**: the fold, the clitic-aware count, the sentence rules and their faults.
- `.claude/turkish/` — the generator behind the Turkish decks (Oct 2026, on request: "Use the program's
  vocabulary. Fold B1 plus into B1. Use English names for the collections and decks. Proceed with the first
  deck." then "proceed with A2."). **Built: A1, `decks/Turkish-A1.folio-deck.json`** (500 notes /
  1,000 cards, 0.7 MB) **A2, `decks/Turkish-A2.folio-deck.json`** (600 / 1,200, 0.8 MB) **B1 (with the programme's B1+),
  `decks/Turkish-B1.folio-deck.json`** (999 / 1,998, 1.4 MB) **B2, `decks/Turkish-B2.folio-deck.json`**
  (1,197 / 2,394, 1.6 MB) **C1, `decks/Turkish-C1.folio-deck.json`** (997 / 1,994, 1.4 MB) — all five
  levels the programme has — **and the phrases deck, `decks/Turkish-Phrases-and-Expressions.folio-deck.json`**
  (483 / 966, 0.35 MB; 118 phrases, 304 idioms, 61 proverbs, `run.py --level phr`).
  `python3 .claude/turkish/run.py [--level a1] [--no-fetch]`; four stages (`extract_kaikki.py`, `select.py`,
  `examples.py`, `build_deck.py`), caching in `.claude/turkish-cache/` (~800 MB, gitignored), one level per
  run, a level built on top of the SHIPPED decks below it; `node .claude/turkish/check-turkish.js` is its
  check; a re-run is byte-identical. The plan, the sources checked and the open steps are
  📖 `docs/turkish-decks-plan.md`. The Goethe/CAPLE shape: one note, two templates.
  **THE SCOPE IS A SYLLABUS, NOT AN EXAM.** TYS publishes no word list, so each level's inventory is read
  from the vocabulary columns of the Maarif programme's secondary-school tables (`supplement.py`, a theme at
  a time with its page) — 405 of A1's 500 words; the rest is subtitle frequency. The programme is all
  rights reserved: only headwords are read, the PDF stays in the cache, and no outcome, theme text or
  example sentence of it reaches a card. Its multi-column tables interleave under `pdftotext -layout`; a
  crop to the column (`pdftotext -x -y -W -H` at the "Söz Varlığı" header's position, which moves page to
  page) extracts it cleanly — widen the crop where a word comes out clipped (`eyze` for `teyze`).
  **AND FROM A2 THE PROGRAMME GIVES NO WORDS AT ALL**: its A2 table says the vocabulary column was left out
  "so as not to limit" the level, and B1–C1 have none. A2's inventory (260 words) is therefore Folio's,
  written for the topics each A2 theme suggests, plus 17 closed-class words its grammar list names; the
  description says so in those words, and its first sentence was templated so as not to say an unlisted
  level's tables "list vocabulary" (`SCOPE[...]["listed"]`). Every level from here is the UKBI shape.
  **THE VERB TABLE'S PERSON TAGS ARE SHIFTED BY ONE ROW in the kaikki extract** — `giderim` tagged third
  person singular, `gidersin` first plural — while the TENSE tags are right and the table is the same
  949-cell template for every verb. So a tense's 3sg is the THIRD row of the first block carrying that
  tense tag and no other (`verb_row`), and every cell is checked against its tense's shape (`-yor`, `-r`,
  `-DI`, `-AcAk`) before it is printed; none failed at A1. Noun case tags are right and are read as tags.
  **THE FREQUENCY LIST IS SURFACE FORMS AND TURKISH IS AGGLUTINATIVE**, so each surface is credited to the
  words whose INVERTED inflection tables contain it. Three rules came out of reading the ranking, each for a
  fault it produced: (1) an ambiguous surface is split IN PROPORTION to each word's unambiguous count — an
  equal split made `banmak` "to dip" a top-100 word on the strength of `bana` "to me"; (2) a surface that is
  a live headword's own spelling is that headword's first — `var` "there is" had gone to `varmak`, `eğer`
  "if" to `eğmek`, `ile` "with" to `ilmek`; (3) the circumflex is folded only as a fallback — folding it
  always made `ama` "but" a count for `âmâ` "blind". An inflected pronoun (`bana`, `beni`, `benim`) has an
  entry of its own and is folded into its pronoun, whose card shows it.
  **A2's subtitle fill brought the forms-as-words fault in bulk**, and two rules came of it.
  (4) A fill word that is an IMPERATIVE, PAST, PARTICIPLE or PREDICATIVE cell of a commoner word's table,
  or a case of a pronoun, is skipped (`gitme`, `yapma`, `bak`, `oldu`, `değilim`, `gelen`, `neyi` — 26 at
  A2) — **the slot decides, not the count**: skipping every cell of a commoner table first lost `işte` (a
  locative), `bile` and `diye` (optatives), `olarak`, `gerek` and `getirmek`, and a word with an adverb,
  conjunction, postposition, determiner or numeral entry is kept as lexicalised. (5) A table cell shorter
  than two letters or not starting with its headword's first letter is dropped (`tr.table_forms(e, word)`):
  `santur`'s table carries a bare `u`, which made a Persian dulcimer one of the commonest words. Hand
  exclusions, each with its reason in `select.EXCLUDE`: swearing (`bok`, `ulan`, `kahretmek`, `lanet`),
  counts that belong to another form (`azı`, `un`, `bırak`), `sensin`, `adamım`, and `karı`. These changed
  A1's fill by six words (`bak`, `oldu`, `yapma` out; `bayan`, `hemen`, `inanmak` in) before A2 was built
  on it; A1 had not yet been merged.
  **B1's fill is two-thirds of the deck, and reading it found the `tau` shape a dozen times over.** Three more
  rules: (6) a word whose live entries are all nouns is skipped when it is ANY case cell of a commoner noun
  — `kanı` "opinion" was counted from `kan` "blood"'s accusative, `testi` "water jug" from `test`'s, `hale`
  "halo" from `hal`'s dative, and A2 lost `adım` "step" to `ad`'s "my name" by the same rule; (7) a spelling
  listed as another word's "alternative" is that word's; (8) **an aorist cell is checked against the
  corpus** — `değmek`'s table says `değir` (5 in the subtitles) where Turkish says `değer` (20,762), so an
  aorist under 50 whose other vowel is ten times commoner is dropped and reported (`aorist_doubtful`). The
  grammatical-gloss pattern now reads "second/third-person …" (`anlamına`, `haline`). And the hand list grew
  by the cases no rule can see: a missing circumflex (`hal` for hâl, `aşık` for âşık, `hakim`), a rarer
  homograph (`geleni` "ground squirrel"), a dictionary that carries only the uncommon sense (`dahil`
  "involvement", `açılmak` "to leave port", `vurulmak` "to fall in love" — its count is "to be shot"),
  English and names in the subtitles (`is`, `ten`, `don`, `sara`, `han`), and slurs and insults (`zenci`,
  `piç`, `fahişe`). None changed A1; A2 lost `adım` and gained `fırsat`.
  **B2: the forms rows needed two more checks, each a rule of Turkish rather than a list.** (9) A vowel-final
  noun's case cell must carry a consonant before its case vowel (`kapı-y-ı`, `havalimanı-n-ı`, `su-y-un`):
  Wiktionary's table gives `belirtii`, `komploa`, `ezgii`, and those cells are dropped and reported — a
  first draft demanded the REGULAR consonant (`y` / `n`) and refused every lexicalised possessive
  (`havalimanını`, `birisine`, `hangisini`) and `suyun`, so the rule is only "not a vowel". (10) The aorist
  check has a SECOND WITNESS, the closed rule — a one-syllable consonant stem takes -Ar except thirteen (`al`,
  `bil`, `bul`, `dur`, `gel`, `gör`, `kal`, `ol`, `öl`, `san`, `var`, `ver`, `vur`) that take -Ir — so a rare
  aorist the rule contradicts goes too (`burır`); and the corpus witness no longer counts an alternative
  that is ANOTHER verb's cell, after it dropped the correct `incelir` because `inceler` (incelemek's aorist)
  is common. Neither changed A1–B1 by a byte. "dated spelling of X" is a pointer (`özgeçmiş`). The hand
  list took B2's subtitle fragments (`me` "baa", `do`, `si`, `mars`), aorists filed as nouns (`tutar`,
  `geçer`, `keser` — not a rule, since A1's `olur` "OK" and A2's `yeter` "enough!" have the same shape and
  are real interjections), possessive and instrumental forms with entries (`içim`, `babamla`, `hocam`), and
  slurs and slang (`ibne`, `şerefsiz`, `gerizekâlı`, `kanka`).
  **C1** added no rule and changed no lower deck by a byte. Its grammar list names register topics, not
  words, except three loanwords given as spelling examples (`gayrimenkul`, `hıfzıssıha`, `fakruzaruret`;
  only the first is in the dictionary). A dated English term inside a sound gloss is dropped, not shown
  (`siyahi`, the neutral Turkish word, was glossed "black person of African descent, Negro";
  `DATED_TERMS`). The description's "N more are words its grammar list names" clause left a bare
  semicolon when N was zero — the derived-clause-at-zero lesson once more. Hand list: `amcık`, `yavşak`,
  `oha`; English in the subtitles (`story`, `bank`, `post`, `has`, `men`, `jeday`); forms with entries
  (`çekmen`, `araştırman`, `iple`, `bitmez`).
  **THE PHRASES DECK** (`phrases.py`; `--level phr` switches `build_deck.py` to the phrase parts of speech,
  the `sub` field and `tr_level.meta_phrases`) is the Indonesian arrangement: Phrases / Idioms / Proverbs,
  the shelf unwrapping them as three rows. Four things are findings, not plumbing.
  (a) **An expression ending in a verb is matched with that verb in any of its forms** (`Fransız kaldım`,
  `ziyaret ettik`) — in `examples.py` for every deck, which gave B1's `ziyaret etmek` and B2's `farz etmek`
  inflected sentences and changed nothing else — **but only when the expression IS a verb**: `ne demek`
  ("you're welcome") ends in a verb-shaped word and was matched to "Ne dediniz" ("what did you say?").
  (b) **A set phrase is often a whole two-word sentence** ("Bol şans!"), so the phrases deck alone admits
  them, and an expression is tokenised before matching (`bir varmış, bir yokmuş` carried its comma).
  (c) **Wiktionary's "phrase" category is a phrasebook plus a junk drawer**: mnemonics, a pangram, a
  tongue-twister, advertising slogans, an internet meme ("we're so Barack"), a game's name, Arabic
  honorifics and curses sit beside `afiyet olsun`, so `phrases.EXCLUDE` is long and every line has its
  reason; templates ("... yaşındayım") go by rule. Some sayings are filed as plain phrases rather than
  idioms, and the description says so rather than calling every Phrases card an everyday formula.
  (d) **"Used other than figuratively or idiomatically: see X, Y."** is appended to many an idiom's meaning
  and to A2's `yoksa` and B1's `öncelikle` — a pointer to the literal words, cut from every gloss
  (`LITERAL_SEE`); and the grammatical-gloss pattern is now case-insensitive, takes "person" after a
  space, and a target of up to three words (`yemin et`: "Second person singular imperative tense of yemin
  etmek."). Known, left: a fixed phrase's example may show its LITERAL twin (`ne demek` beside "What does
  'Tatoeba' mean?"), which no sentence matcher can tell apart; 202 of the 483 have no Tatoeba sentence.
  **The description must not claim a table says what only another table says**: B1's first draft read "its
  B1 table says the vocabulary section was left out" — only A2's says so; B1's simply has none.
  The Arabic letters' names are dropped like the Latin ones (`nun`, `be`, `ha`); `possessive` joined the
  grammatical-gloss pattern (`beyin` carried "possessive second singular of bey"), and a gloss that is a
  pointer AND a meaning joined by a semicolon keeps the meaning (`hepimiz` "… of hep; all of us",
  `tr.GRAM_HEAD`). A verb whose first entry has no table takes the first verb entry that has one
  (`dokunmak`). `check-turkish.js`'s pointer test is anchored at the gloss's start: "sides (Arabized plural
  of taraf)" is English with a note.
  **A FORMS ROW COMES FROM THE WORD'S MAIN ENTRY ONLY.** Taken from any entry with a table, `hayır` "no"
  showed the cases of `hayır` "charity" and `en` (the superlative) those of `en` "width"; a noun row is
  also withheld where the word has any closed-class reading (`önce`, `sonra`, `olur`). A compound's table is
  generated and one is wrong (`diş ağrısıları`), so compounds get none.
  **A GLOSS THAT NAMES A GRAMMATICAL RELATION IS A POINTER EVEN UNTAGGED** — `ağrısı` is glossed
  "third-person singular single-possession possessive of ağrı" with no form-of tag, and shipped as a card
  until `tr.GRAM_GLOSS` caught it; a split compound (`kulak ağrısı`, not in the dictionary) now resolves such
  a word to its target. Letter names are dropped (`ve` opened on "the name of the Latin script letter V").
  **THE COUNTER WORD IS A PART OF SPEECH OF ITS OWN** in the extract (`classifier`), and leaving it out lost
  `tane`'s "piece" — the sense the programme lists it for.
  **THE DOTTED AND DOTLESS I**: every fold is `tr.fold` (`İ → i`, `I → ı`, then lower), never bare `lower()`.
  The `l1` row is Wikipedia's 85 million (Ethnologue 2022, as relayed, says 77.6; either sorts it above
  German). The collection's hue is MEASURED, French's way, not named: first `#780F75` (27.2 from its nearest of 41) — which Japanese's parallel sweep also chose, so on merging Turkish was re-swept with Japanese on the shelf: `#D5519F`, 25.0 from its nearest of 43. **Two sessions measuring the same shelf find the same hue; re-sweep after merging.**
  Known, left: `ben` and `biz` also show their noun homographs (birthmark, awl); `şurası` / `orası` both
  gloss "that place" and are told apart only by the shared "not …" label; `misafir` opens on Wiktionary's
  first sense, "leucoma", before "guest"; and A2's fill carries the subtitles' crime-drama vocabulary
  (`cinayet`, `ceset`, `katil`, `silah`) on frequency, as every subtitle-ordered deck on the shelf does.
  **THE BEGINNER PASS (2026-11-26) — the generator is no longer the last word on a deck.** "The Turkish
  beginner pass" below is the reasoning; the rules it left are these. (1) **A deck is the generator's output
  with a RECORD applied** (`.claude/decks/turkish-fixes.json`, `turkish-ids.json`, `turkish-order.json`,
  applied by `turkish-fix.js`; `.claude/decks/README.md`, "The Turkish decks"): ids are PINNED, never
  positions, so `run.py` alone leaves a deck numbered wrongly and unordered — always follow it with
  `inserts.py`, `turkish-fix.js`, `turkish-order.js`, `turkish-fix.js`, `build-turkish-sounds.js`,
  `turkish-fix.js`. (2) **"A re-run is byte-identical" is true of the code, not of the sources**: with every
  source fetched fresh on 2026-11-26 the six decks came out with 3 sentences and 11 phrase positions other
  than shipped, each traced to Tatoeba's export (a sentence that gained its full stop, a new sentence, counts
  that moved). The pin and the order file make the positions harmless. (3) **`tr.words_below` reads the
  record**, for `select.taught_below` and `phrases.taught`: a card the record moved down is still dealt to
  the level it was generated in, and `turkish-fix.js` moves it again. (4) **The forms row is longer**: a noun
  ends with `my` and `his, her` (the nominative, one thing owned: the cells whose tags are exactly those),
  a verb with `negative` (the third row of the `negative`+`continuative` block), `imperative` and
  `imperative (siz)` (the first and third rows of the `imperative` block, which has no first person); a
  pronoun shows its plural where that is no live headword (`o`: `onlar`). Each is checked by shape, and the
  command to `siz` against the corpus (`siz_doubtful`: the table gives `diyin` for `demek`, 391 in the
  subtitles against `deyin` 4,004 — dropped and reported). (5) **A sentence is found by the word's forms
  MINUS other words' spellings** (`examples.forms_of(strict=True)`): a form that is another live headword's
  own spelling, a cell of a pronoun's table, or — for a verb whose stem is a word (`var`, `et`, `geç`) — a
  cell of that word's table, finds no sentence. A pronoun's own card keeps every cell. What it cannot see is
  a word whose own spelling is two words (`bin`, `hala` for `hâlâ`). (6) **A sense tagged `formal` or
  `informal` prints the tag after its gloss** (`nasılsınız`: "how are you? (formal)"), which is what tells
  sen from siz on the English → Turkish card. (7) **The programme's PDF moved** in Nov 2026 (the 2024 URL is
  a 404); `run.py` names the new one, the same edition and ISBN, and the phrases deck rebuilt from it
  counts the same 43 phrases. (8) **`mi`, `de` and the one-word formulas are cards of A1 by the record**,
  not by `select.py`, whose exclusion of `mi` and `de` stands for the frequency fill.
- `.claude/korean/` — the generator behind the **Korean decks** (Nov 2026, on request: "And a Korean language
  collection."). **Built, five files**: `Korean-Alphabet-Hangul` (40 letters), `Korean-Stage-A` (922 notes),
  `Korean-Stage-B` (2,063), `Korean-Stage-C` (2,806) and `Korean-Phrases-and-Expressions` (517: 41 phrases, 316
  idioms, 160 proverbs, three subdecks). `PYTHONPATH=<xlrd + kiwipiepy> python3 .claude/korean/run.py [--no-extract]`
  (its header lists every download), cache in `.claude/korean-cache/` (~1 GB, gitignored);
  `node .claude/korean/check-korean.js` is its check; a re-run is byte-identical. The note type is `korean`
  (one note, two templates, `ko-KR`), the hue `lang-korean` (`#365442`, measured and re-swept on merging after Hindi took the same first answer — see its COLL_THEME comment).
  **THE LIST IS THE STATE'S, NOT AN EXAM'S.** TOPIK publishes no vocabulary list. The National Institute of the
  Korean Language's `한국어 학습용 어휘 목록` (2003, KOGL Type 1 — free use with the source named) grades 5,965
  words in three stages, A 982 / B 2,111 / C 2,872, each row with a part of speech, a NOTE and a corpus rank. The
  decks are its stages, titled "Korean — Stage A/B/C" (`levelRank` ranks `Stage [ABC]`); the order within a deck
  is the list's own rank, commonest first. A headword listed twice (가까이 adverb and noun) is one note at its
  lower stage, so the stages partition the list and `check-korean.js` asserts no NIKL headword is carded twice.
  **THE JOIN TO A DICTIONARY IS THE WHOLE JOB** (`resolve.py`). The list numbers homographs as the Standard
  Dictionary does (눈01 "eye", 눈04 "snow") and Wiktionary files them by etymology, so a row is joined by part of
  speech, then HANJA (the note's hanja against the entry's, a Unihan variant counting — 强調 is 強調, 秘 is 祕;
  the list writes KS X 1001 compatibility ideographs, folded by NFC in `extract.py`), then the note's PHRASE in
  the entry's examples (~이 내리다), then `picks.json` — **375 rows decided by hand (337 picks, 38 refusals), reading both sides**, some
  down to the sense (쪽02 "page", 쪽03 "piece" are two senses of one Wiktionary entry). Anything still
  ambiguous is REFUSED, never guessed. A note in hanja that NO candidate's hanja match is refused too (관리
  官吏 "official" is not Wiktionary's 管理 "management"): checking every hanja note against its join found 20
  wrong joins. Two list
  homographs Wiktionary files as one entry are one note (뛰다01/02).
  **THE FALLBACK IS KRDICT** (`한국어기초사전`, NIKL, CC BY-SA 2.0 KR; its full JSON is a public download, no
  key). 423 rows had no Wiktionary entry — mostly transparent derivatives, 가까워지다, -되다, -적 — and KRDict,
  built on this very list, takes them by the same steps (part of speech, its `origin` hanja, a single
  candidate): refusals went from 468 to 67. Only KRDict's English equivalents are read; its Korean examples
  have no English and are not used. **A KRDICT WORD'S ROMANIZATION IS COMPUTED from its standard pronunciation**
  (`rr_from_pron` in `ko.py`): RR spells the sound changes the pronunciation shows, except tensification
  (학교 [학꾜] hakgyo) and ㅢ, which come from the spelling; ㅎ after a final is written h, as Wiktionary does
  (착하다 chakhada). Measured against Wiktionary's own romanization on the 4,888 words both have: **4,874
  agree**; the 14 that do not are RR's own exceptions (가져 jyeo against Wiktionary's jeo, ㄴ-insertion in 별일).
  A Wiktionary pointer gloss that carries its own English is a meaning ("contraction of 이야기: talk; story" is
  얘기's whole entry — refusing it lost 뭐, 얘기 and 드리다 from Stage A); one without English is not.
  **THE CARD**: the front is hangul alone, plus a CUE where the list has two words spelled alike — the hanja,
  else the list's phrase with the word put in (눈이 내리다), else its hint (463 cards). The back: Revised
  Romanization, the pronunciation in hangul where it differs ("said [학꾜]"), the hanja, the meanings, a verb's
  or adjective's polite / past / formal forms read from Wiktionary's table, one row per hanja (Unihan's English,
  Wiktionary's eumhun, up to three other list words written with it, lower stages first), and sentences.
  **SENTENCES**: Tatoeba's (10,701 Korean sentences with English), found with Kiwi — a verb by its lemma (듣 for
  들어요), a verb Kiwi splits (가까워지다) by a whole word that is a cell of its Wiktionary table, anything else
  as a token or a run of tokens inside one word, never a substring. **A WORD WITH A HOMOGRAPH IN THE LIST, or
  with senses picked by hand, takes only Wiktionary's examples**, which sit under the sense they illustrate — a
  corpus sentence cannot say which 눈 it means. Coverage is what Tatoeba's small Korean corpus allows and the
  descriptions say so: Stage A 87%, B 65%, C 41%.
  **THE PHRASES DECK**: everyday formulas picked by hand from Wiktionary's phrases (`PHRASES`; slang, dialect,
  profanity, forum jargon out), Wiktionary's idioms and proverbs (`SKIP` drops dialect and pointer entries),
  then KRDict's 관용구 and 속담 whose every content word is a stage word (by Kiwi), commonest first, capped at 260
  and 120; an expression with optional or alternative parts ("안면(을) 바꾸다") has no one form and is left out.
  A KRDict expression's English is its definition, with its English rendering in italics beneath (`.uc-lit`) —
  KRDict gives no romanization for these, so those cards have none. A corpus sentence is sought for a PHRASE
  only: an idiom's words also occur literally (말이 있다 found "The boy has a horse").
  Known, left: some first senses are Wiktionary's order rather than the commonest (교수 opens on "instruction"
  before "professor"); 6 KRDict renderings run several English proverbs together; the alphabet's tense
  consonants are described phonetically in one line, not taught.
- `.claude/hindi/` — the generator behind the Hindi decks (Nov 2026, on request: "Add a Hindi language
  collection", then the owner's answers: CEFR A1–C1 assembled, a Devanagari deck, romanisation on every card).
  **READ THIS FIRST (2026-11-19, the Hindi beginner pass — its section is near the foot of this file).** The
  counts below are the generator's; the shipped decks are the generator's output WITH A RECORD APPLIED
  (`hindi-fixes.json` → `node .claude/hindi/hindi-fix.js`, the order `hindi-order.json` ←
  `hindi-order.js`, the pin `hindi-ids.json`): A1 524, A2 733, B1 999, B2 1,497, the phrases 281, the alphabet
  71 (60 letters, 11 reading rules of card type `hi-read`). **Every note id is pinned to its headword and
  applied**, so a rebuild, which numbers by position, is numbered back. A rebuild is `run.py --level <x>`
  (any level alone: `hindi_level.words_below` undoes the record's moves) → `alphabet.py` → `hindi-fix.js` →
  `build-lang-decks.js`, and reproduces the committed files byte for byte (proved 2026-11-19, 280 MB
  fetched). A fault that is the generator's goes in the generator; a hand judgement goes in the record.
  **Built: the alphabet, `decks/Hindi-Alphabet.folio-deck.json`** (59 notes) **and A1,
  `decks/Hindi-A1.folio-deck.json`** (500 notes / 1,000 cards) **and A2, `decks/Hindi-A2.folio-deck.json`**
  (750 notes) **and B1, `decks/Hindi-B1.folio-deck.json`** (1,000 notes)
  **and B2, `decks/Hindi-B2.folio-deck.json`** (1,500 notes) **and C1, `decks/Hindi-C1.folio-deck.json`**
  (1,500 notes) **and the phrases deck, `decks/Hindi-Phrases-and-Expressions.folio-deck.json`** (288
  expressions in Phrases / Idioms / Proverbs, 2026-11-12). `python3 .claude/hindi/run.py [--level a1|…|c1|phr]`,
  `python3 .claude/hindi/alphabet.py`, `node .claude/hindi/check-hindi.js`; a re-run is byte-identical. The
  UKBI / TORFL shape: no exam board publishes a Hindi list, so a level is a topic inventory plus lemma
  frequency, and the description says so. The plan, the sources and every finding (the nukta / chandrabindu
  fold, the three frequency rules — an indeclinable word keeps its own spelling, a verb's feminine infinitive
  claims nothing (`पानी` had been dealt last), multi-word lemmas — one etymology per card, the untagged
  "nuqtaless form of" senses) are 📖 `docs/hindi-decks-plan.md`. The `l1` row is the 2011 census's 345 million
  (via Wikipedia); the hue is measured, `#9F51B4`.
- `.claude/bengali/` — the generator behind the Bengali decks (Nov 2026, on request: "Add a Bengali language
  collection"; the Hindi set's decisions taken for its sister).
  **READ THIS FIRST (2026-11-19, the Bengali beginner pass — its section is below, after the Arabic
  one).** The figures in this entry are the decks as first built; they are now A1 511, A2 751, B1 998,
  the phrases 101 and the alphabet 80 notes. **A CARD ID IS PINNED TO ITS NOTE**
  (`.claude/decks/bengali-ids.json`) and no longer a position; **the generator's output is not what
  ships**: after any `run.py`, `node .claude/decks/bengali-fix.js --pin`, `bengali-order.js`,
  `bengali-fix.js`, `build-bengali-alphabet.js` (which REPLACED `alphabet.py`), then
  `node .claude/build-lang-decks.js`. A card's content is changed in the generator, which still rebuilds
  every level byte for byte; its number, its place and the sentences of a description that state an order
  or a pace are the record's. Every card carries Wiktionary's pronunciation (the field `IPA`) under the
  romanisation. 📖 `.claude/decks/README.md` "The Bengali decks" has the table of files. **Built: the alphabet,
  `decks/Bengali-Alphabet.folio-deck.json`** (56 notes) **and A1, `decks/Bengali-A1.folio-deck.json`** (500
  notes / 1,000 cards) **and A2, `decks/Bengali-A2.folio-deck.json`** (750 notes) **and B1, `decks/Bengali-B1.folio-deck.json`** (1,000 notes) **and B2, `decks/Bengali-B2.folio-deck.json`** (1,500 notes) **and C1, `decks/Bengali-C1.folio-deck.json`** (622 notes — the sources ran out, the owner chose small over padded) **and the phrases deck, `decks/Bengali-Phrases-and-Expressions.folio-deck.json`** (107 expressions in three subdecks, a hand-chosen list in `phrases.py`). `python3 .claude/bengali/run.py [--level a1|a2|b1|b2|c1|phr]`, `python3 .claude/bengali/alphabet.py`,
  `node .claude/bengali/check-bengali.js`; a re-run is byte-identical. `.claude/hindi/` adapted: no gender, the
  sadhu conjugations skipped, kaikki's garbled noun-table cells cleaned and romanised by ending, the y-stem
  template's doubled য় dropped, form-of pointers of any part of speech kept for the inventory (`আছে`). Every
  finding is 📖 `docs/bengali-decks-plan.md`. The `l1` row is 242 million (Wikipedia's infobox); the hue is
  measured, `#574518` (re-swept at the merge, Arabic and Greek having taken its first two).
- `.claude/telugu/` — the generator behind the Telugu decks (Nov 2026, on request: "Add a Telugu language
  collection"), the Hindi pipeline adapted, with the Hindi collection's decisions carried over.
  **Built: the alphabet, `decks/Telugu-Alphabet.folio-deck.json`** (52 notes) **and A1,
  `decks/Telugu-A1.folio-deck.json`** (500 notes / 1,000 cards). `python3 .claude/telugu/run.py [--level a1]`,
  `python3 .claude/telugu/alphabet.py`, `node .claude/telugu/check-telugu.js`; a re-run is byte-identical.
  The sources are thinner than Hindi's — Wiktionary lacks many everyday modern words, the subtitle list is
  machine-translated English, Tatoeba has 314 pairs — and the description says so. The findings (the -ము / -ం
  fold and the spelling a card prints with its own romanisation, the pronoun-case homographs `నాకు` / `మాకు` /
  `వారి`, the tenseless verb tables) are 📖 `docs/telugu-decks-plan.md`. The `l1` row is the 2011 census's 83
  million (via Wikipedia); the hue is measured, `#9D0D6C` (re-swept at the merge, Arabic having taken the green).
- `.claude/greek/` — the generator behind the Greek decks (Nov 2026, on request: "Add a Greek language
  collection"; the levels, the alphabet deck and the romanisation follow the Hindi owner's answers, the owner
  not asked again). **READ THIS FIRST (2026-11-27, the Greek beginner pass — its section is near the foot of
  this file): A DECK FILE IS NO LONGER WHAT `run.py` WRITES.** After the generator comes a record:
  `python3 .claude/greek/run.py` → `alphabet.py` → `inserts.py` → `node .claude/decks/greek-fix.js` →
  `greek-order.js` → `greek-fix.js` → `node .claude/build-lang-decks.js`. **A card id is PINNED to its note**
  (`.claude/decks/greek-ids.json`; never delete or renumber a row), a card added to A1 is a row of
  `greek-fixes.json` built by `inserts.py`, and the counts below are the generator's, before the record
  (shipped: alphabet 50 notes with ten reading rules of card type `el-read`, A1 529). A fault the generator
  can fix is fixed in the generator; `.claude/decks/README.md` "The Greek decks" has the table of files. The
  card type has a ninth field, `IPA`. `.claude/greek/` imports nothing from `.claude/hindi/` and nothing
  imports it. **Built: the alphabet, `decks/Greek-Alphabet.folio-deck.json`** (39 notes) **and A1,
  `decks/Greek-A1.folio-deck.json`** (500 notes / 1,000 cards). `python3 .claude/greek/run.py [--level a1]`,
  `python3 .claude/greek/alphabet.py`, `node .claude/greek/check-greek.js`; a re-run is byte-identical. Hindi's
  pipeline adapted: no graded list for the Certificate of Attainment in Greek was found published, so a level
  is a topic inventory plus lemma frequency, and the description says so. Nouns carry their article. The plan
  and every finding (the accent-keeping fold, the verb-table romaniser measured at 0.26 % disagreement, the
  capitalised days and months, a noun's headword against an adjective's cell, the article's forms filed as
  pronouns, alternative spellings with full entries) are 📖 `docs/greek-decks-plan.md`. The `l1` row is
  Wikipedia's 13.5 million; the hue is measured, `#6F69D2` (re-swept at the merge with Arabic and Telugu on the shelf).
- `.claude/urdu/` — the generator behind the Urdu decks (Nov 2026, on request: "Add an Urdu language
  collection"; Hindi's answers of the same day taken: CEFR A1–C1 assembled, a script deck, romanisation on
  every card). **READ THIS FIRST (2026-11-19, the Urdu beginner pass — its section is near the foot of this
  file): A DECK FILE IS NO LONGER WHAT `run.py` WRITES.** After the generator comes a record:
  `python3 .claude/urdu/run.py --level <x>` for all five levels → `alphabet.py` → `inserts.py` →
  `node .claude/decks/urdu-fix.js` → `urdu-order.js` → `urdu-fix.js` → `node .claude/build-lang-decks.js`.
  **A card id is PINNED to its note** (`.claude/decks/urdu-ids.json`; never delete or renumber a row), a card
  moved between decks or added to one is a row of `urdu-fixes.json`, and the counts below are the
  generator's, before the record (shipped: alphabet 60, A1 537, A2 806, B1 994, B2 1,457, phrases 41). A
  fault the generator can fix is fixed in the generator; `.claude/decks/README.md` "The Urdu decks" has the
  table of files. `.claude/urdu/` imports nothing from `.claude/hindi/` and nothing imports it. **Built: the alphabet, `decks/Urdu-Alphabet.folio-deck.json`** (56 notes), **A1,
  `decks/Urdu-A1.folio-deck.json`** (500 notes / 1,000 cards), **A2, `decks/Urdu-A2.folio-deck.json`**
  (750 / 1,500), **B1, `decks/Urdu-B1.folio-deck.json`** (1,000 / 2,000) **and B2,
  `decks/Urdu-B2.folio-deck.json`** (1,500 / 3,000; all three 2026-11-12, on request — B2 reaches the end of
  what Wiktionary's Urdu supports, the plan's §9) **and the phrases deck,
  `decks/Urdu-Phrases-and-Expressions.folio-deck.json`** (49 expressions, `--level phr`). **No C1**: the
  source has nothing left for one (§10), and the owner chose the phrases deck instead. `python3 .claude/urdu/run.py [--level a1]`
  (the first fetch needs `wordfreq` on `PYTHONPATH`), `python3 .claude/urdu/alphabet.py`,
  `node .claude/urdu/check-urdu.js`; a re-run is byte-identical. Adapted from `.claude/hindi/`: the shelf's
  FIRST RIGHT-TO-LEFT decks (every Urdu span carries `dir="rtl"`, the face is the device's Nastaliq), two
  frequency lists averaged (subtitles and wordfreq's written Urdu), a Perso-Arabic fold, and three shapes of
  Wiktionary verb table. 📖 `docs/urdu-decks-plan.md`. The `l1` row is Ethnologue's 78 million (via
  Wikipedia); the hue is measured, `#58288A` (re-swept on merging: Greek had taken `#6F69D2`).
- `.claude/romanian/` — the generator behind the Romanian decks (Nov 2026, on request: "Add a Romanian language
  collection"; the decisions copy Hindi's). **Built: A1, `decks/Romanian-A1.folio-deck.json`** (500 notes /
  1,000 cards) **A2, `decks/Romanian-A2.folio-deck.json`** (750 / 1,500) **B1, `decks/Romanian-B1.folio-deck.json`** (1,000 / 2,000), **B2** (1,500 / 3,000), **C1** (1,500 / 3,000), **C2** (1,500 / 3,000) **and the phrases deck, `decks/Romanian-Phrases-and-Expressions.folio-deck.json`** (372 / 744 in three subdecks, `run.py --level phr`; all five 2026-11-12). `python3 .claude/romanian/run.py [--level a1]`, `node .claude/romanian/check-romanian.js`; a
  re-run is byte-identical. Hindi's pipeline with IPA in place of romanisation and no script deck; a level is a
  topic inventory plus lemma frequency, and the description says so. The plan, the sources and every finding
  (the cedilla fold, the bare spelling that yields to its accented twin, closed-class headwords that are a
  verb's form, grammar notes as glosses) are 📖 `docs/romanian-decks-plan.md`. The `l1` row is Wikipedia's
  22.2 million (Ethnologue 2020); the hue is measured, `#757839` (re-swept at the merge: Arabic had taken `#2A8424`).
- `.claude/vietnamese/` — the generator behind the Vietnamese decks (Nov 2026, on request: "Add a Vietnamese
  language collection"; the Hindi set's decisions taken as the default). **Built: the alphabet and tones,
  `decks/Vietnamese-Alphabet-and-Tones.folio-deck.json`** (35 notes) **and A1, `decks/Vietnamese-A1.folio-deck.json`**
  (500 notes / 1,000 cards) **and A2, `decks/Vietnamese-A2.folio-deck.json`** (750 / 1,500) **B1, `decks/Vietnamese-B1.folio-deck.json`** (1,000 / 2,000)
  **B2, `decks/Vietnamese-B2.folio-deck.json`** (1,500 / 3,000) **C1, `decks/Vietnamese-C1.folio-deck.json`** (1,500 / 3,000)
  **and the phrases deck, `decks/Vietnamese-Phrases-and-Expressions.folio-deck.json`** (542 / 1,084, three subdecks; `--level phr`,
  `phrases.py`; all 2026-11-12, findings in the plan's §7–§11). `python3 .claude/vietnamese/run.py [--level a1]`, `python3 .claude/vietnamese/tones.py`,
  `node .claude/vietnamese/check-vietnamese.js`; a re-run is byte-identical. The UKBI / Hindi shape (no published
  list: a topic inventory plus frequency). **What is new: Vietnamese spaces syllables, not words**, so the frequency
  is counted by segmenting the OPUS subtitles against Wiktionary's headwords rather than read off hermitdave's list
  of syllables; the card names each syllable's tone and shows a noun's classifier and a Sino-Vietnamese word's
  characters. The plan and every finding (the tone fold, decomposed subtitles, one etymology per card) are
  📖 `docs/vietnamese-decks-plan.md`. The `l1` row is Ethnologue's 86 million (via Wikipedia); the hue is measured,
  `#14659F` (re-swept at the merge: Greek had taken the first sweep's periwinkle).
- `.claude/swahili/` — the generator behind the Swahili decks (Nov 2026, on request: "Add a Swahili language
  collection"; no levels named, so Hindi's answers were taken — CEFR A1–C1 assembled). **Built: A1,
  `decks/Swahili-A1.folio-deck.json`** (500 notes / 1,000 cards) **, A2, `decks/Swahili-A2.folio-deck.json`**
  (750 / 1,500) **, B1, `decks/Swahili-B1.folio-deck.json`** (1,000 / 2,000) **, B2,
  `decks/Swahili-B2.folio-deck.json`** (1,500 / 3,000) **and C1, `decks/Swahili-C1.folio-deck.json`** (1,500 / 3,000;
  ranked on two written corpora, CCMatrix and WikiMatrix, counted into a file of its own), **and the phrases
  deck, `decks/Swahili-Phrases-and-Expressions.folio-deck.json`** (284 / 568, `--level phr`). `python3 .claude/swahili/run.py [--level a1]`,
  `node .claude/swahili/check-swahili.js`; a re-run is byte-identical. No frequency list exists, so two OPUS
  corpora (OpenSubtitles 2024, Global Voices) are counted and ranked by the geometric mean of their rates, and a
  verb parser credits conjugated forms to their stems; verbs print as infinitives, adjectives as stems, nouns
  with their class. The sources, the parser's two rules and every finding are 📖 `docs/swahili-decks-plan.md`.
  The `l1` row is Wikipedia's 5.3 million (Ethnologue 27th ed.); the hue is measured, `#746163` (re-swept at the merge, Greek having taken its first).
  **READ THIS FIRST (2026-11-27, the Swahili beginner pass — its section is at the foot of this file).** The
  shelf is seven decks: `Swahili — Sounds and spelling` first (41 notes, `build-swahili-sounds.js`), and the
  six word decks carry a record (`.claude/decks/swahili-fixes.json`: 41 cards moved down to A1, 5 added, one
  phrase dropped, hints, an order, a description tail), **pinned note ids** (`swahili-ids.json` — an id is no
  longer a position) and an order (`swahili-order.json`). The counts above are the generator's: the shelf's
  are A1 546, A2 736, B1 997, B2 1,493, C1 1,499, the phrases 267. The generator still reproduces the six
  decks; **after any change to it run the whole chain** in `.claude/decks/README.md` ("The Swahili decks"),
  never a level alone. `inserts.py` builds the record's cards with the generator's code; `sounds.py --verify`
  checks the sounds table against its pinned Wikipedia revisions. A card's Forms row is now Wiktionary's
  table: a verb's present, negative and commands with the tails of its past, future and perfect; five class
  pairs on an agreeing word; a noun's plural even where it does not change.
- `.claude/latin/` — the generator behind the Latin decks (Nov 2026, on request: "Add a Latin language
  collection", then the owner's answers: CEFR A1–C1 assembled, a phrases and mottos deck, principal parts,
  macrons, full tables and sentences on every card). **Built: A1, `decks/Latin-A1.folio-deck.json`** (500 notes
  / 1,000 cards). `python3 .claude/latin/run.py [--level a1]`, `node .claude/latin/check-latin.js`; a re-run is
  byte-identical. The Hindi shape, but ordered by the DCC Latin Core Vocabulary (CC BY-SA 3.0) rather than
  subtitles, and spoken in an Italian voice (`it-IT`). The macron decides homographs; the plan, the sources and
  every finding are 📖 `docs/latin-decks-plan.md`. The `l1` row is 0 (no native speakers; sorts last); the hue
  is measured, `#75543F` (re-swept at the merge: Greek had taken the first sweep's `#6F69D2`).
  **Since the beginner pass (2026-11-27, the section "The Latin beginner pass" below)** the shelf is seven decks:
  `Latin — Sounds and spelling` first (38 notes, `build-latin-sounds.js`), and the levels carry a record
  (`.claude/decks/latin-fixes.json`: 33 cards added, 4 moved, an order, a description tail), pinned ids
  (`latin-ids.json`) and an order (`latin-order.json`). The generator still reproduces the five levels; after any
  change to it run the whole chain in `.claude/decks/README.md` ("The Latin decks"), never a level alone.
  `inserts.py` builds the record's cards with the generator's code; `sounds.py --verify` checks the sounds table
  against its pinned Wikipedia revisions.
- `.claude/thai/` — the generator behind the Thai decks (Nov 2026, on request: "Add a Thai language
  collection"; Hindi's three answers taken as the defaults). **Built: the alphabet, `decks/Thai-Alphabet.folio-deck.json`**
  (92 notes), **A1, `decks/Thai-A1.folio-deck.json`** (500 notes / 1,000 cards), **A2,
  `decks/Thai-A2.folio-deck.json`** (750 notes / 1,500 cards; 2026-11-12, "Add Thai A2") **B1,
  `decks/Thai-B1.folio-deck.json`** (1,000 notes / 2,000 cards; 2026-11-12, "Add B1") **B2,
  `decks/Thai-B2.folio-deck.json`** (1,500 notes / 3,000 cards; 2026-11-12, "Add B2") **C1,
  `decks/Thai-C1.folio-deck.json`** (1,500 notes / 3,000 cards; 2026-11-12, "Add C1") **and the phrases deck,
  `decks/Thai-Phrases-and-Expressions.folio-deck.json`** (415 notes: 48 phrases, 340 idioms, 27 proverbs;
  `run.py --level phr` runs `phrases.py`; 2026-11-12). The collection is complete. `python3 .claude/thai/run.py
  [--level a1]`, `python3 .claude/thai/alphabet.py`, `node .claude/thai/check-thai.js`; a re-run is
  byte-identical. Hindi's shape (an assembled CEFR list, both directions, romanisation — Paiboon, which writes the
  tone), plus what Thai alone needs: a word cut for an unspaced script (`th.Segmenter`, maximal matching), a
  frequency from two hand-segmented corpora (PyThaiNLP's TNC and TTC, geometric mean — hermitdave has no Thai), the
  noun's classifier in place of a forms table, and hand tables for Wiktionary's historical sense order. All in
  📖 `docs/thai-decks-plan.md`. The `l1` row is Ethnologue's 27 million (via Wikipedia); the hue is measured,
  `#014764` (re-swept at the merge: Arabic's green sat 5.1 from the first sweep's `#0B791D`).
- `.claude/polish/` — the generator behind the Polish decks (Nov 2026, on request: "Add a Polish language
  collection"). **Built: A1, `decks/Polish-A1.folio-deck.json`** (600 notes / 1,200 cards: 476 from a
  hand-written topic inventory, 124 by frequency) **A2, `decks/Polish-A2.folio-deck.json`** (750 notes /
  1,500 cards: 648 inventory, 102 frequency), **B1** (1,000 notes: 735 / 265), **B2** (1,200 notes: 1,067 /
  133) **C1** (1,200 notes: 968 / 232) **and the phrases deck**
  (`Polish-Phrases-and-Expressions`, 802 expressions: 15 phrases, 711 idioms, 76 proverbs; `run.py --level phr`)
  — all 2026-11-12, on request. `python3 .claude/polish/run.py [--level a1]`,
  `node .claude/polish/check-polish.js`; a re-run is byte-identical. The UKBI / Hindi shape: the State
  Commission examines at all six levels but no word list of its own was found, so a level is a topic
  inventory plus lemma frequency, and the description says so. The plan, the sources and every finding (the
  Middle Polish table and the parent glosses it hides, `i` missing from the dump, `sie` counted as August,
  the three shadowing owners, examples found only through unshared cells) are 📖 `docs/polish-decks-plan.md`.
  The `l1` row is 40 million (Ethnologue 2021, via Wikipedia); the hue is measured, `#6B7493` (re-swept at the merge, a sibling having taken its first green).
- `.claude/tamil/` — the generator behind the Tamil decks (Nov 2026, on request: "Add a Tamil language
  collection"), adapted from `.claude/hindi/` and following the owner's Hindi decisions (CEFR A1–C1 assembled,
  a script deck, romanisation on every card). **Built: the alphabet, `decks/Tamil-Alphabet.folio-deck.json`**
  (38 notes) **and A1, `decks/Tamil-A1.folio-deck.json`** (500 notes / 1,000 cards).
  `python3 .claude/tamil/run.py [--level a1]`, `python3 .claude/tamil/alphabet.py`,
  `node .claude/tamil/check-tamil.js`; a re-run is byte-identical. The written standard, not colloquial Tamil,
  and the description says so. The findings (the sandhi consonant, the case cells Wiktionary cannot name, a
  part-of-speech filter for the homographs, verb forms filed as words, the thin Tatoeba — 321 of 500 words
  without a sentence) are 📖 `docs/tamil-decks-plan.md`. The `l1` row is Ethnologue's 78.7 million (via
  Wikipedia); the hue is measured, `#CF3F57` (re-swept at the merge: Greek had taken `#6F69D2`).
- `.claude/ukrainian/` — the generator behind the Ukrainian decks (Nov 2026, on request: "Add a Ukrainian language
  collection"; the word source, sizes and card follow the Hindi and Russian sets, and the owner may overrule them).
  **Built: the alphabet, `decks/Ukrainian-Alphabet.folio-deck.json`** (33 letters and the apostrophe) **and A1,
  `decks/Ukrainian-A1.folio-deck.json`** (500 notes / 1,000 cards) **and A2, `decks/Ukrainian-A2.folio-deck.json`**
  (750 notes / 1,500 cards, 2026-11-12) **and B1, `decks/Ukrainian-B1.folio-deck.json`** (1,000 notes / 2,000 cards,
  2026-11-12) **and B2, `decks/Ukrainian-B2.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-12) **and C1,
  `decks/Ukrainian-C1.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-12) — all five levels — **and the phrases
  deck, `decks/Ukrainian-Phrases-and-Expressions.folio-deck.json`** (135 expressions in three subdecks, `--level phr`,
  2026-11-12): the collection is complete. `python3 .claude/ukrainian/run.py [--level a1]`,
  `python3 .claude/ukrainian/alphabet.py`, `node .claude/ukrainian/check-ukrainian.js`; a re-run is byte-identical.
  Assembled to CEFR like Hindi; the card is Russian's (stress marked, no transliteration, the aspect partner). The
  findings — the Russian in the Ukrainian subtitle list, the apostrophe, the pronouns' shared table, a table without
  its headword, diminutives as form-of entries, reciprocal aspect pairs — are 📖 `docs/ukrainian-decks-plan.md`. The
  `l1` row is Ethnologue's 32 million (via Wikipedia); the hue is measured, `#9F4500` (re-swept at the merge, Arabic having taken its first, `#2A8424`).
- `.claude/bulgarian/` — the generator behind the Bulgarian decks (Nov 2026, on request: "Add a Bulgarian language
  collection"; copied from `.claude/ukrainian/`, the word source, sizes and card following the Ukrainian set, and the
  owner may overrule them). **Built: the alphabet, `decks/Bulgarian-Alphabet.folio-deck.json`** (30 letters) **and A1,
  `decks/Bulgarian-A1.folio-deck.json`** (500 notes / 1,000 cards, 2026-11-16) **and A2,
  `decks/Bulgarian-A2.folio-deck.json`** (750 notes / 1,500 cards, 2026-11-16) **and B1,
  `decks/Bulgarian-B1.folio-deck.json`** (1,000 notes / 2,000 cards, 2026-11-16) **and B2,
  `decks/Bulgarian-B2.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-16) **and C1,
  `decks/Bulgarian-C1.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-16; sentences for only 375, Tatoeba's
  Bulgarian being spent) — all five levels — **and the phrases deck,
  `decks/Bulgarian-Phrases-and-Expressions.folio-deck.json`** (143 expressions in four subdecks — phrases, verbs with
  се, idioms, proverbs — `--level phr`, 2026-11-16): the collection is complete. `python3 .claude/bulgarian/run.py [--level a1]`, `python3 .claude/bulgarian/alphabet.py`,
  `node .claude/bulgarian/check-bulgarian.js`; a re-run is byte-identical. A verb's headword is its first person
  singular present (Bulgarian has no infinitive); the card shows a noun's definite form, plural and count form and a
  verb's ти form, aorist and aspect partner. The findings — the pre-1945 second table, ѝ, the pronouns with no table,
  verbal nouns and participles in a verb's table, plural-only nouns losing their count — are 📖
  `docs/bulgarian-decks-plan.md`. The `l1` row is Wikipedia's infobox (6.8 million L1, 7.9 total); the hue is
  measured, `#813F8D`.
- `.claude/hausa/` — the generator behind the Hausa decks (Nov 2026, on request: "Add a Hausa language
  collection", then the owner's answers: CEFR A1–B1 at 500 / 750 / 1,000, the toned form as a second line,
  an alphabet (Boko) deck and later a phrases deck). **Built: the alphabet, `decks/Hausa-Alphabet.folio-deck.json`**
  (36 notes), **A1, `decks/Hausa-A1.folio-deck.json`** (500 notes / 1,000 cards) **A2, `decks/Hausa-A2.folio-deck.json`**
  (750 notes, 2026-11-12; each level's hand glosses and lexicon kept apart so A1 stays byte-identical) **and B1,
  `decks/Hausa-B1.folio-deck.json`** (1,000 notes, 2026-11-12, all from the inventory: the fill is exhausted) **and the phrases deck,
  `decks/Hausa-Phrases-and-Expressions.folio-deck.json`** (108 expressions in three subdecks, no proverbs: no source
  holds one; the owner chose it over a B2). `python3 .claude/hausa/run.py [--level a1|a2|b1|phr] [--re-extract]`, `python3 .claude/hausa/alphabet.py`, `node .claude/hausa/check-hausa.js`; a re-run
  is byte-identical. The thinnest sources on the shelf: Wiktionary has about 2,000 Hausa words and lacks core
  ones (`yi`, `tafi`, `da`), so 137 of A1's cards carry Folio's own gloss (`hand.py`, no tone line — a tone
  typed from memory has no source); there is no published frequency list, so frequency is counted from
  Tatoeba's 21,850 Hausa sentences. **The only language deck with no speaker button** (no device it would help
  has a Hausa voice; `speechLang: 'ha-NG'` stays for `spellTree`). The folds, the suffix stems, the homographs
  whose count is another word's and the tone-line rule are 📖 `docs/hausa-decks-plan.md`. The `l1` row is
  Ethnologue's 58 million (via Wikipedia); the hue is measured, `#665487` (re-swept at each merge; 60 hues on the shelf at the last).
- `.claude/persian/` — the generator behind the Persian (Farsi) decks (Nov 2026, on request: "Add a Farsi language
  collection"). Hindi's pipeline and decisions carried over: CEFR A1–C1 assembled, an alphabet deck first,
  romanisation on every card. **Built: `decks/Persian-Alphabet.folio-deck.json`** (39 notes), **A1,
  `decks/Persian-A1.folio-deck.json`** (500 notes / 1,000 cards) **and A2, `decks/Persian-A2.folio-deck.json`**
  (750 notes / 1,500 cards, 2026-11-12: the months let through as nouns) **and B1, `decks/Persian-B1.folio-deck.json`** (1,000 notes / 2,000 cards, the same day: romanisation read off the headword line) **and B2, `decks/Persian-B2.folio-deck.json`** (1,500 notes / 3,000 cards, the same day: Wiktionary lacks much of the level's formal vocabulary, so the fill carries it) **and C1, `decks/Persian-C1.folio-deck.json`** (1,500 notes / 3,000 cards, the same day: the inventory checked against Wiktionary before it was written). Every level is built, and **the phrases deck, `decks/Persian-Phrases-and-Expressions.folio-deck.json`** (106 expressions: 47 phrases, 39 idioms, 20 proverbs; `phrases.py`, Hindi's, carried over). The set is complete. `python3 .claude/persian/run.py [--level a1]`,
  `python3 .claude/persian/alphabet.py`, `node .claude/persian/check-persian.js`; a re-run is byte-identical. **READ
  THIS FIRST (2026-11-19, the Persian beginner pass — its section is near the foot of this file): a deck straight
  from the generator is never shipped.** After any rebuild: `run.py --level x1 --no-fetch`, `node
  .claude/persian/persian-fix.js --refresh`, `node .claude/persian/persian-order.js`, `node
  .claude/persian/persian-fix.js`, `node .claude/build-lang-decks.js`. NOTE IDS ARE PINNED
  (`persian-ids.json`; never delete or renumber a row), cards moved down or added to A1 are in
  `persian-fixes.json`, the order is `persian-order.json`, and the counts are now 43 / 522 / 735 / 999 / 1,500 /
  1,500 / 105. A fault of the generator is fixed in the generator and every level rebuilt. What
  Persian needed that Hindi did not — the fold (Arabic ي ك, marks and the joiner ignored, the madda kept), the
  joiner put back into Wiktionary's tables, the SPOKEN forms counted for the written word, right to left, the
  Classical / Dari tables withheld — is 📖 `docs/persian-decks-plan.md`. The collection is named "Persian
  (Farsi)" (`lang-persian-farsi`); the `l1` row is 91 million, Farsi + Dari + Tajik (Ethnologue 28, via
  Wikipedia's infobox); the hue is measured, `#008763` (re-swept at the merge). Not in `combine-decks.py`'s `PARTS`.
- `.claude/zulu/` — the generator behind the Zulu decks (Nov 2026, on request: "Add a Zulu language
  collection", then the owner's answers: CEFR A1–B1 assembled, a noun classes and clicks deck first, A1 this
  session). **Built: `decks/Zulu-Noun-Classes.folio-deck.json`** (39 notes: 16 classes, 23 sounds), **A1,
  `decks/Zulu-A1.folio-deck.json`** (500 notes / 1,000 cards) **A2, `decks/Zulu-A2.folio-deck.json`** (750 notes /
  1,500 cards) **B1, `decks/Zulu-B1.folio-deck.json`** (778 notes, short of 1,000: the source is used up)
  **and the phrases deck, `decks/Zulu-Phrases.folio-deck.json`** (99 notes: 33 Wiktionary phrases, 66 Tatoeba
  sentences; all 2026-11-12; `python3 .claude/zulu/phrases.py`). `python3 .claude/zulu/run.py [--level a1|a2|b1]`,
  `python3 .claude/zulu/classes.py`, `node .claude/zulu/check-zulu.js`; a re-run is byte-identical. The
  sources are thin — about 2,700 Wiktionary lemmas, about 110 Tatoeba sentences, no subtitle list — so the
  frequency is the Zulu Wikipedia's, counted per lemma over Zulu's conjunctive forms, and there is no B2 or C1.
  Verbs, adjectives and relatives are printed as stems (-hamba), nouns whole with their class; Wiktionary's
  tones under the headword. The plan, the sources and every finding (the positional verb table, a page's table
  carried onto its second noun, the stub formulae, glosses that are not the counted word) are
  📖 `docs/zulu-decks-plan.md`. The `l1` row is 12 million (Ethnologue via Wikipedia); the hue is measured,
  `#9A012F` (re-swept at the merge: Greek had taken `#6D67D1`'s neighbour). `levelRank` sorts "Noun Classes" before A1.
- `.claude/cantonese/` — the generator behind the Cantonese decks (Nov 2026, on request: "Add a Cantonese language
  collection"; the Hindi and Thai owners' decisions taken, the owner not asked). **Built: the Jyutping and Tones deck,
  `decks/Cantonese-Jyutping-and-Tones.folio-deck.json`** (39 notes: the six tones, the checked syllables, the
  initials and vowels Jyutping spells unlike English) **and A1, `decks/Cantonese-A1.folio-deck.json`** (500 notes /
  1,000 cards: 490 inventory, 10 frequency) **and A2, `decks/Cantonese-A2.folio-deck.json`** (750 notes / 1,500
  cards: 451 inventory, 299 frequency; 2026-11-15, "Add A2" — the fill since ranked by HKCanCor alone, Tatoeba's
  machine cut having made name fragments "common") **and B1, `decks/Cantonese-B1.folio-deck.json`** (1,000 notes:
  395 inventory, 605 frequency, single characters, names and numerals kept out of the corpus's tail; sentences for
  only 248, Tatoeba used up) **and B2, `decks/Cantonese-B2.folio-deck.json`** (939 notes, short of 1,500: 804 inventory, 135
  frequency, the spoken corpus used up; a Tatoeba-ranked second tier was tried and refused as written register) **and C1, `decks/Cantonese-C1.folio-deck.json`** (598 notes, all from the inventory, short of 1,500;
  88 four-character expressions among them) **and the phrases deck,
  `decks/Cantonese-Phrases-and-Expressions.folio-deck.json`** (347 expressions: 47 phrases, 164 slang, 108 idioms,
  28 proverbs; `run.py --level phr`, `phrases.py`, from CC-Canto's own slang / idiom / proverb labels, with the
  sexual, crude and derogatory slang it files untagged left out). The collection is complete. `python3 .claude/cantonese/run.py [--level a1|a2|b1|b2|c1|phr]`,
  `python3 .claude/cantonese/sounds.py`, `node .claude/cantonese/check-cantonese.js`; a re-run is byte-identical.
  SPOKEN Hong Kong Cantonese in traditional characters, the simplified form beneath, Jyutping with tone digits.
  The first set built without Wiktionary: meanings from CC-CEDICT and CC-Canto, Jyutping from CC-Canto and its
  readings of CC-CEDICT, frequency, parts of speech and the spoken reading from HKCanCor (read out of the
  PyCantonese wheel, never installed), sentences from Tatoeba — cut into words by Tatoeba's own word-by-word
  Jyutping. A card is a word in ONE reading (呢 ne1 / ni1). The findings (the 2015 readings file, Yale's y in a
  Jyutping field, the Mandarin-first sense order and `SHOW`, untagged slang, HKCanCor's particle spellings,
  Tatoeba's untrustworthy mou2) are 📖 `docs/cantonese-decks-plan.md`. The `LANGS` row is Yue Chinese's (85 million
  L1, 86 total); the hue is measured, `#6E2E2B` (re-swept twice: Norwegian took an ochre 1.0 from the first sweep's `#8C7126`, Finnish a sienna 2.5 from the second's `#86522A`). `levelRank` sorts "Jyutping" before A1.
- `.claude/amharic/` — the generator behind the Amharic decks (Nov 2026, on request: "Add an Amharic language
  collection"; the Zulu and Hausa owners' answers taken, the owner not asked). **Built: the fidäl deck,
  `decks/Amharic-Alphabet.folio-deck.json`** (44 notes: the seven orders, 34 consonants with their rows, the
  labialised forms, the punctuation), **A1, `decks/Amharic-A1.folio-deck.json`** (500 notes / 1,000 cards) **and A2,
  `decks/Amharic-A2.folio-deck.json`** (750 notes / 1,500 cards, 2026-11-15: the Ethiopian months, the twin and "of"
  adjective rules from A2 on) **and B1, `decks/Amharic-B1.folio-deck.json`** (494 notes, 2026-11-15: short of
  1,000, the source used up; no B2) **and the phrases deck, `decks/Amharic-Phrases-and-Expressions.folio-deck.json`**
  (200 notes: 13 Wiktionary phrases, 187 Tatoeba sentences labelled by who is spoken to; `python3
  .claude/amharic/phrases.py`). The collection is complete.
  `python3 .claude/amharic/run.py [--level a1|a2|b1]`, `python3 .claude/amharic/alphabet.py`,
  `node .claude/amharic/check-amharic.js`; a re-run is byte-identical. Zulu's arrangement: about 2,300
  Wiktionary words, about 250 Tatoeba pairs, no subtitle list, so the frequency is the Amharic Wikipedia's
  (14,255 articles), A1–B1 only, no hand glosses; Wiktionary's romanisation under every word and no speaker
  (the Hausa rule). Every match is by a Latin KEY built syllable by syllable, with the homophone letters
  (ሀ ሐ ኀ, ሰ ሠ, አ ዐ, ጸ ፀ) folded together and the written-on prepositions and endings peeled as a
  fallback; the findings (the fold's true homographs, the infinitive twins, the declension tables' faults,
  the normalised romanisation) are 📖 `docs/amharic-decks-plan.md`. The `LANGS` row is 35 million L1, 60
  in all (Ethnologue via Wikipedia); the hue is measured, `#85063D`.
- `.claude/khmer/` — the generator behind the Khmer (Cambodian) decks (Nov 2026, on request: "Add a Cambodian
  language collection"; Thai's arrangement taken, the owner not asked). **Built: the alphabet deck,
  `decks/Khmer-Alphabet.folio-deck.json`** (87 notes: 33 consonants with their series and subscripts, 16 dependent
  vowels with both series' readings, independent vowels, diacritics, punctuation, digits — every sound read from a
  pinned revision of Wikipedia's "Khmer script") **and A1, `decks/Khmer-A1.folio-deck.json`** (500 notes / 1,000
  cards) **and A2, `decks/Khmer-A2.folio-deck.json`** (750 notes / 1,500 cards, 2026-11-16: a word whose Wiktionary page
  prints no romanisation is not carded) **and B1, `decks/Khmer-B1.folio-deck.json`** (1,000 notes / 2,000 cards,
  2026-11-16: 844 by frequency, Wiktionary running thin; a short word that never stands alone between typed breaks
  is a fragment of the word cut and is left out, `solo.py`, gated from B1) **and the phrases deck, `decks/Khmer-Phrases-and-Expressions.folio-deck.json`**
  (860 notes: 35 Wiktionary phrases, one of them a proverb, 825 Tatoeba sentences of up to eight words; `python3
  .claude/khmer/phrases.py`; Wiktionary has no Khmer idioms, so Amharic's two subdecks, not Thai's three). `python3 .claude/khmer/run.py [--level a1|a2|b1]`, `python3 .claude/khmer/alphabet.py`,
  `node .claude/khmer/check-khmer.js`; a re-run is byte-identical. Khmer writes no spaces, so the word cut is Thai's
  maximal matching (`km.Segmenter`, on clusters, never after the coeng); the frequency is the Khmer Wikipedia's
  (14,475 articles), as Amharic's; **the romanisation is read off each word's Wiktionary page** (`romanise.py`),
  because the kaikki extraction's differs from the page on words with a minor first syllable. No speaker (the
  Hausa rule). The findings are 📖 `docs/khmer-decks-plan.md`. The `LANGS` row is "Khmer (Cambodian)", 19 million
  L1, 21 in all (Ethnologue via Wikipedia); the hue is measured, `#76281C`.
- `.claude/yoruba/` — the generator behind the Yoruba decks (Nov 2026, on request: "Add a Yoruba language
  collection"; the Zulu, Hausa and Amharic owners' answers taken, the owner not asked). **Built: the alphabet deck,
  `decks/Yoruba-Alphabet.folio-deck.json`** (34 notes: the 25 letters, the three tones, the nasal vowels, the
  syllabic nasal), **A1, `decks/Yoruba-A1.folio-deck.json`** (500 notes / 1,000 cards: 321 inventory, 179
  frequency) **and A2, `decks/Yoruba-A2.folio-deck.json`** (750 notes / 1,500 cards, 2026-11-16: 192 inventory,
  558 frequency; an unmarked spelling with a commoner marked homograph is not dealt) **and B1,
  `decks/Yoruba-B1.folio-deck.json`** (1,000 notes / 2,000 cards, 2026-11-16: 141 inventory read off the words the
  fill does not reach, 859 frequency down to a count of one) **and the phrases deck,
  `decks/Yoruba-Phrases-and-Expressions.folio-deck.json`** (123 notes in five subdecks: greetings, everyday phrases,
  idioms and similes, 16 proverbs with their literal readings, 30 Tatoeba sentences; `python3 .claude/yoruba/phrases.py`;
  the owner chose it over a B2, Wiktionary being used up). The collection is complete. `python3 .claude/yoruba/run.py [--level a1|a2|b1]`, `python3 .claude/yoruba/alphabet.py`,
  `node .claude/yoruba/check-yoruba.js`; a re-run is byte-identical. Amharic's arrangement: about 4,300 Wiktionary
  words, 60 Tatoeba pairs, no subtitle list, so the frequency is the Yoruba Wikipedia's (its 8,155 articles of 150
  words or more), A1–B1 only, no hand glosses, no speaker. **A card is a TONED spelling**, read off Wiktionary's
  headword line (its pages are titled without tones), and an unmarked spelling's count is shared out among the
  toned ones in the proportions the carefully marked articles show; the findings (one spelling, many words; the
  dialect "alternatives"; the contractions and the bot stubs) are 📖 `docs/yoruba-decks-plan.md`. The `LANGS` row
  is 48 million L1, 53 in all (Ethnologue 2026 via Wikipedia's list); the hue is measured, `#3A5498`.
- `.claude/mongolian/` — the generator behind the Mongolian decks (Nov 2026, on request: "Add a Mongolian language
  collection"; the Amharic and Yoruba owners' answers taken, the owner not asked). **Built: the alphabet deck,
  `decks/Mongolian-Alphabet.folio-deck.json`** (36 notes: the 35 Cyrillic letters with their names, IPA and MNS
  romanisation read from a pinned revision of Wikipedia's "Mongolian Cyrillic alphabet", then the long vowel) **and A1,
  `decks/Mongolian-A1.folio-deck.json`** (500 notes / 1,000 cards: 335 inventory, 165 frequency) **and A2,
  `decks/Mongolian-A2.folio-deck.json`** (750 notes / 1,500 cards, 2026-11-16: 153 inventory, 597 frequency) **and B1,
  `decks/Mongolian-B1.folio-deck.json`** (1,000 notes / 2,000 cards, 2026-11-16: 71 everyday compounds and words the fill
  does not reach, 929 frequency; the genitive-twin and strict people's-name rules from B1 on). **and the phrases deck,
  `decks/Mongolian-Phrases-and-Expressions.folio-deck.json`** (2,357 notes: 29 Wiktionary phrases, a proverb and an idiom
  among them, and 2,328 Tatoeba sentences of up to eight words, a pair sharing its English labelled familiar or polite by
  its "you"; `python3 .claude/mongolian/phrases.py`). The collection is complete. `python3
  .claude/mongolian/run.py [--level a1|a2|b1]`, `python3 .claude/mongolian/alphabet.py`, `node
  .claude/mongolian/check-mongolian.js`; a re-run is byte-identical. Amharic's arrangement: about 3,100 Cyrillic
  Wiktionary lemmas, no subtitle list, so the frequency is the Mongolian Wikipedia's (its 14,876 articles of 150 words
  or more), A1–B1 only, no hand glosses, no speaker, and no romanisation on a level card (the Russian precedent).
  Wiktionary's untagged form-of pages ("past participle in -сан of байх") are read as pointers, a form no lemma lists
  is peeled through the case and verb endings to a lemma or a verb's stem, and the card shows only forms Wiktionary
  prints (a noun's plural and three cases from its table). The findings are 📖 `docs/mongolian-decks-plan.md`. The
  `LANGS` row is 5.0 million (Ethnologue via Wikipedia, no L2 figure); the hue is measured, `#A16C02` (re-swept at the merge: Navajo had
  taken the first sweep's `#3C7676`).
- `.claude/oldenglish/` — the generator behind the Old English decks (Nov 2026, on request: "Add an Old
  English language collection"). **Built: the alphabet and pronunciation deck,
  `decks/Old-English-Alphabet.folio-deck.json`** (41 notes) **and Level 1,
  `decks/Old-English-Level-1.folio-deck.json`** (500 notes / 1,000 cards). `python3 .claude/oldenglish/run.py
  [--level l1]`, `python3 .claude/oldenglish/alphabet.py`, `node .claude/oldenglish/check-oldenglish.js`; a
  re-run is byte-identical. A language nobody speaks: no exam and no CEFR, so a level is a BAND OF FREQUENCY
  (1–500, 501–1,000, 1,001–2,000, 2,001–3,000) counted by lemma over Thorpe's Ælfric, Sweet's Primer and
  Tatoeba; no speaker (no voice reads Old English), Wiktionary's IPA under every headword instead, and the
  Modern English descendant on the card. The plan, the sources and every finding (the spelling fold, the
  mis-tagged verb tables read by position, the shared pronoun table, the six frequency rules, `FORCE`,
  the descendant picker) are 📖 `docs/oldenglish-decks-plan.md`. The `l1` row is 0, so it sorts last; the hue
  is measured, `#004E30` (re-swept at the merge: Arabic had taken `#2A8424`).
  **Since the beginner pass (2026-11-27, the section "The Old English beginner pass" below)**: a rebuild is
  `run.py --no-fetch`, `alphabet.py` (it reads Level 1's deck file), `node .claude/decks/oldenglish-fix.js`
  (the pinned ids, the order, the end of each description), `oldenglish-order.js`, `oldenglish-fix.js` again;
  Tatoeba's export is PINNED beside the scripts (`tatoeba-ang.tsv`: it is part of the corpus the band is
  ranked on); a sentence is Ælfric's with Thorpe's translation and page (`thorpe.py`) or Tatoeba's with its
  id; the alphabet's sounds are rows of Wikipedia's Help:IPA/Old English and its rules quoted phrases
  (`alphabet.py --verify`), with eight reading rules of card type `oe-read`. The model is
  `.claude/decks/README.md`, "The Old English decks".
- `.claude/swedish/` — the generator behind the Swedish decks (Nov 2026, on request: "Add a Swedish language
  collection"; the Hindi and Greek owners' decisions taken, the owner not asked). **Built: A1,
  `decks/Swedish-A1.folio-deck.json`** (500 notes / 1,000 cards) **and A2, `decks/Swedish-A2.folio-deck.json`**
  (750 / 1,500; 2026-11-12, on request: "Add Swedish A2") **and B1, `decks/Swedish-B1.folio-deck.json`**
  (1,000 / 2,000; 2026-11-12, "Add B1") **and B2, `decks/Swedish-B2.folio-deck.json`** (1,500 / 3,000;
  2026-11-12, "Add B2") **and C1, `decks/Swedish-C1.folio-deck.json`** (1,500 / 3,000; 2026-11-12, "Add
  C1") — all five levels — **and the phrases deck, `decks/Swedish-Phrases-and-Expressions.folio-deck.json`**
  (830 expressions in Phrases / Particle verbs / Idioms / Proverbs, 2026-11-12; `--level phr`, `phrases.py`). `python3 .claude/swedish/run.py [--level a1]`,
  `node .claude/swedish/check-swedish.js`; a re-run is byte-identical. Greek's pipeline adapted, with no alphabet
  deck and no romanisation (Latin script); nouns carry en/ett, verbs their present, past and supine. Swedex and
  Tisus publish no word list, so a level is a topic inventory plus lemma frequency, and the description says so.
  The findings (a personal pronoun's shared table, the -s verbs, the closed-class rule against a common verb,
  the `i` missing from kaikki's extract) are 📖 `docs/swedish-decks-plan.md`. The `l1` row is 9.9 million
  (Ethnologue via Wikipedia); the hue is measured, `#BD4B7B` (re-swept at the merge: Romanian had taken the olive `#757839`).
- `.claude/danish/` — the generator behind the Danish decks (Nov 2026, on request: "Add a Danish language
  collection"; the Swedish, Hindi and Greek owners' decisions taken, the owner not asked). **Built: A1,
  `decks/Danish-A1.folio-deck.json`** (500 notes / 1,000 cards) **and A2, `decks/Danish-A2.folio-deck.json`** (750 / 1,500;
  2026-11-15, on request: "Add A2"; `--level a2`) **and B1, `decks/Danish-B1.folio-deck.json`** (1,000 / 2,000; 2026-11-15,
  on request: "Add B1"; `--level b1`) **and B2, `decks/Danish-B2.folio-deck.json`** (1,500 / 3,000;
  2026-11-15, on request: "Add B2"; 90 % of it by frequency, Danish Wiktionary lacking much of its inventory) **and C1, `decks/Danish-C1.folio-deck.json`** (1,500 / 3,000;
  2026-11-15, on request: "Add C1"; 96 % by frequency, four cards in ten with no sentence) — all five levels **— and the phrases deck,
  `decks/Danish-Phrases-and-Expressions.folio-deck.json`** (530 in Phrases / Particle verbs / Idioms / Proverbs, every
  candidate Danish Wiktionary has; `--level phr`, `phrases.py`, 2026-11-15). The plan is complete. `python3 .claude/danish/run.py [--level a1]`,
  `node .claude/danish/check-danish.js`; a re-run is byte-identical. Swedish's pipeline adapted, no alphabet deck and
  no romanisation; nouns carry en/et, verbs their present, past and perfect WITH ITS AUXILIARY (`har spist`, `er
  gået`). No published word list for Prøve i Dansk or Studieprøven, so a level is a topic inventory plus lemma
  frequency, and the description says so. The findings (adjective and pronoun forms read off the headword line, a
  verb's two-box table, the auxiliary inside the participle cell, the imperative that claims "but" and "father",
  the closed word's half against a common verb, the capital `I`, the `i` missing from kaikki's extract) are
  📖 `docs/danish-decks-plan.md`. The `LANGS` row is 5.5 million (Ethnologue via Wikipedia, no L2 figure); the hue
  is measured, `#752466`.
- `.claude/norwegian/` — the generator behind the Norwegian decks (Nov 2026, on request: "Add a Norwegian language
  collection"; the Swedish owner's decisions taken, the owner not asked). **Built: A1,
  `decks/Norwegian-A1.folio-deck.json`** (500 notes / 1,000 cards) **and A2, `decks/Norwegian-A2.folio-deck.json`**
  (750 / 1,500; 2026-11-15, on request: "Add A2") **and B1, `decks/Norwegian-B1.folio-deck.json`** (1,000 / 2,000;
  2026-11-15, "Add B1") **and B2, `decks/Norwegian-B2.folio-deck.json`** (1,500 / 3,000; 2026-11-15, "Add B2")
  **and C1, `decks/Norwegian-C1.folio-deck.json`** (1,500 / 3,000; 2026-11-15, "Add C1") — all five levels — in Bokmål,
  **and the phrases deck, `decks/Norwegian-Phrases-and-Expressions.folio-deck.json`** (310 expressions in Phrases /
  Fixed expressions / Particle verbs / Idioms / Proverbs, 2026-11-15; `--level phr`, `phrases.py`). `python3 .claude/norwegian/run.py
  [--level a1]`, `node .claude/norwegian/check-norwegian.js`; a re-run is byte-identical. Swedish's pipeline adapted,
  with the forms read off Wiktionary's HEAD LINE (Bokmål entries carry almost no tables), three genders printed
  en / ei / et and `en/ei` where Bokmål allows both, and a verb's present, past and past participle. Norskprøven
  publishes no word list, so a level is a topic inventory plus lemma frequency, and the description says so. The
  findings (`i` missing from kaikki's extract again, `når` against `nå`, `hel` met as `hele`, the -e infinitives
  spelt like nouns) are 📖 `docs/norwegian-decks-plan.md`. The `LANGS` row is 4.32 million (Wikipedia's infobox,
  2012); the hue is measured, `#896F23` (re-swept at the merge: Amharic had taken the first sweep's wine `#85063D`).
- `.claude/irish/` — the generator behind the Irish decks (Nov 2026, on request: "Add an Irish language
  collection"; the Hindi and Swedish owners' decisions taken, the owner not asked). **Built: all five levels,
  `decks/Irish-A1.folio-deck.json`** (500 notes / 1,000 cards), **`Irish-A2`** (750), **`Irish-B1`** (1,000), **`Irish-B2`** (1,500), **`Irish-C1`** (1,500) **and `Irish-Phrases-and-Expressions`** (613 in five subdecks). `python3 .claude/irish/run.py [--level a1]`,
  `node .claude/irish/check-irish.js`; a re-run is byte-identical. Swedish's pipeline adapted, with the frequency
  counted from the Irish Wikipedia (no subtitle list exists) and every form gathered with its INITIAL MUTATIONS
  (`ga.variants`: bean, bhean, mbean). TEG publishes syllabuses but no licensed word list, so a level is a topic
  inventory plus lemma frequency, and the description says so. The findings (phrase-shaped table cells, the
  irregular verbs' unreliable tables, the capitalised months, the `i` missing from kaikki's extract) are
  📖 `docs/irish-decks-plan.md`. The `LANGS` row is 2.1 million (census figures via Wikipedia); the hue is
  measured, `#A84293`.
- `.claude/dutch/` — the generator behind the Dutch decks (Nov 2026, on request: "Create a Dutch language
  collection"; the Hindi and Greek answers taken, the owner not asked). **Built: A1,
  `decks/Dutch-A1.folio-deck.json`** (500 notes / 1,000 cards) **and A2, `decks/Dutch-A2.folio-deck.json`** (750 notes / 1,500 cards, 2026-11-12, on request: "Add Dutch A2") **and B1, `decks/Dutch-B1.folio-deck.json`** (1,000 notes / 2,000 cards, 2026-11-12, on request: "Add B1") **and B2, `decks/Dutch-B2.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-12, on request: "Add B2") **and C1, `decks/Dutch-C1.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-12, on request: "Add C1") **and the phrases deck, `decks/Dutch-Phrases-and-Expressions.folio-deck.json`** (918 expressions in Phrases, Idioms and Proverbs subdecks, `--level phr`, 2026-11-12, on request: "Add the phrases deck"). **No alphabet deck** — Dutch is in the Latin
  alphabet — and Wiktionary's IPA in place of a romanisation. `python3 .claude/dutch/run.py [--level a1]`,
  `node .claude/dutch/check-dutch.js`; a re-run is byte-identical. Greek's pipeline adapted: nouns carry de or
  het, verbs their past and participle and a by-person table. The findings (the accent-keeping fold and
  `één`, the noun-against-verb rule refused again, abbreviations and shadowed capitals) are
  📖 `docs/dutch-decks-plan.md`. The `l1` row is Wikipedia's 25 million (2021); the hue is measured, `#934F5A`
  (re-swept at the merge: Vietnamese had taken the first sweep's steel blue).
- `.claude/hungarian/` — the generator behind the Hungarian decks (Nov 2026, on request: "Add a Hungarian language
  collection"; levels and the alphabet deck follow the Greek and Hindi precedent, the owner not asked). **Built: the
  alphabet, `decks/Hungarian-Alphabet.folio-deck.json`** (46 notes: the 44 letters' sounds, the stress, doubled
  consonants), **A1, `decks/Hungarian-A1.folio-deck.json`** (500 notes / 1,000 cards), **A2,
  `decks/Hungarian-A2.folio-deck.json`** (750 notes / 1,500 cards, 2026-11-12, on request), **B1,
  `decks/Hungarian-B1.folio-deck.json`** (1,000 notes / 2,000 cards, 2026-11-12, on request), **B2,
  `decks/Hungarian-B2.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-12, on request) **and C1,
  `decks/Hungarian-C1.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-12, on request) **and the phrases deck,
  `decks/Hungarian-Phrases-and-Expressions.folio-deck.json`** (542 / 1,084 in three subdecks, `run.py --level phr`,
  2026-11-12). `python3
  .claude/hungarian/run.py [--level a1]`, `python3 .claude/hungarian/alphabet.py`, `node
  .claude/hungarian/check-hungarian.js`; a re-run is byte-identical. Greek's pipeline adapted, no romanisation,
  verbs by their third person singular. The findings (the verb tables' person tags shifted by a row and read by
  position with shape checks, the subtitles' õ/û, one headword holding two words, examples chosen against
  ambiguity and swearing) are 📖 `docs/hungarian-decks-plan.md`. The `l1` row is Wikipedia's 12 million; the hue
  is measured, `#573C54` (it was `#14659F`, which Vietnamese also wore; re-swept 2026-11-16).
- `.claude/tagalog/` — the generator behind the Tagalog decks (Nov 2026, on request: "Add a Tagalog language
  collection"; the Romanian set's decisions taken as the default). **Built: A1, `decks/Tagalog-A1.folio-deck.json`**
  (500 notes / 1,000 cards) **and A2, `decks/Tagalog-A2.folio-deck.json`** (750 / 1,500; 2026-11-12, "Add Tagalog A2") **, B1,
  `decks/Tagalog-B1.folio-deck.json`** (1,000 / 2,000; 2026-11-12) **, B2, `decks/Tagalog-B2.folio-deck.json`** (1,500 / 3,000;
  2026-11-12) **, C1, `decks/Tagalog-C1.folio-deck.json`** (1,500 / 3,000; 2026-11-12) **and the phrases deck,
  `decks/Tagalog-Phrases-and-Expressions.folio-deck.json`** (386: 107 phrases, 267 idioms, 12 proverbs; `--level phr`, `phrases.py`). `python3 .claude/tagalog/run.py [--level a1]`, `node .claude/tagalog/check-tagalog.js`;
  a re-run is byte-identical. The Romanian shape (no published list: a topic inventory plus lemma frequency, said in
  the description), no script deck. **What is new**: the headword is the plain spelling with Wiktionary's MARKED
  spelling beneath it (stress and glottal stop, `magandá`, `batà`); a verb is the affixed verb and shows its three
  aspects and its root (`kumain` · `kumakain` · `kakain`, `kain + -um-`); there is no forms table (the extraction
  leaves the conjugation cells untagged); the frequency averages two thin corpora per million (OpenSubtitles and
  Tatoeba's Tagalog). The plan and every finding (pointers written as prose, a lemma's own spelling, the -ng linker,
  capitalised days) are 📖 `docs/tagalog-decks-plan.md`. The `l1` row is Ethnologue's 32.8 million (via
  Wikipedia); the hue is measured, `#2A72DB` (re-swept at the merge: Swahili had taken a hue 1.1 from `#756366`).
- `.claude/hebrew/` — the generator behind the Hebrew decks (Nov 2026, on request: "Add a Hebrew language
  collection"; the Hindi and Persian answers taken, the owner not asked). **Built: the alphabet,
  `decks/Hebrew-Alphabet.folio-deck.json`** (45 notes: the letters, the final forms, ג׳ ז׳ צ׳, the vowel points and
  the dagesh) **and A1, `decks/Hebrew-A1.folio-deck.json`** (500 notes / 1,000 cards) **and A2, `decks/Hebrew-A2.folio-deck.json`** (750 notes / 1,500 cards, 2026-11-12, on request: "Add A2"; `--level a2`; the months, festivals and feminine numbers taught without moving A1 by a byte). **and B1, `decks/Hebrew-B1.folio-deck.json`** (1,000 notes / 2,000 cards, 2026-11-12, on request: "Add B1"; `--level b1`). **And B2, `decks/Hebrew-B2.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-12, on request: "Add B2"; `--level b2`; Wiktionary lacks much of the level's academic vocabulary, so the fill carries it). **And C1, `decks/Hebrew-C1.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-12, on request: "Add C1"; `--level c1`; the inventory checked against Wiktionary before it was written) **and the phrases deck, `decks/Hebrew-Phrases-and-Expressions.folio-deck.json`** (161: 113 phrases, 32 idioms, 16 proverbs; `--level phr`, `phrases.py`, 2026-11-12, on request: "Add the phrases deck"). The set is complete. `python3 .claude/hebrew/run.py
  [--level a1]`, `python3 .claude/hebrew/alphabet.py`, `node .claude/hebrew/check-hebrew.js`, `node
  .claude/hebrew/render-hebrew.js a1|alphabet`; a re-run is byte-identical. Persian's pipeline adapted, right to
  left. **What is new**: every word and form in two spellings, the unpointed full spelling a reader meets and the
  pointed form that says how it is pronounced; a card teaches ONE POINTED WORD of a spelling's several (`choose.py`;
  A1 teaches `שם` three times), so uniqueness is on Word + Pointed; the subtitles' prefixes (ו ה ב ל …) read only
  behind a surface that is no word; verbs by their past "he" form with binyan, infinitive, present and future. The
  plan and every finding are 📖 `docs/hebrew-decks-plan.md`. The `l1` row is 5 million (9 in all, Ethnologue 2018,
  via Wikipedia's infobox); the hue is measured, `#5E6EC0`.
- `.claude/finnish/` — the generator behind the Finnish decks (Nov 2026, on request: "Add a Finnish language
  collection"; the Hungarian answers taken, the owner not asked). **Built: the alphabet,
  `decks/Finnish-Alphabet.folio-deck.json`** (34 notes: the 29 letters' sounds, then ng/nk, the stress, the long
  vowel, the long consonant and the diphthong) **and A1, `decks/Finnish-A1.folio-deck.json`** (500 notes / 1,000
  cards: 345 from a hand-written topic inventory, 155 by frequency) **and A2, `decks/Finnish-A2.folio-deck.json`**
  (750 notes / 1,500 cards, 2026-11-15, on request: "Add A2"; `--level a2`) **and B1,
  `decks/Finnish-B1.folio-deck.json`** (1,000 notes / 2,000 cards, 2026-11-15, on request: "Add B1"; `--level b1`) **and B2,
  `decks/Finnish-B2.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-15, on request: "Add B2"; `--level b2`) **and C1,
  `decks/Finnish-C1.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-15, on request: "Add C1"; `--level c1`) **and the phrases deck,
  `decks/Finnish-Phrases-and-Expressions.folio-deck.json`** (1,832: 492 phrases, 933 idioms, 407 proverbs;
  `--level phr`, `phrases.py`, 2026-11-15, on request: "Add phrases"). The set is complete. `python3 .claude/finnish/run.py [--level a1]`,
  `python3 .claude/finnish/alphabet.py`, `node .claude/finnish/check-finnish.js`; a re-run is byte-identical.
  Hungarian's pipeline adapted, no romanisation, verbs by their first infinitive with the "I" and "he/she" forms,
  past and perfect; nouns with plural, genitive, partitive and plural partitive. **What is new**: the tables'
  tags are clean (read by tag, not position), but the participles' are garbled, so the past participle is read
  off the perfect; a personal pronoun's table holds both numbers of its person; the case notes Wiktionary writes
  into a gloss are cut; "See" is a pointer only with its capital (`näkemiin` "see you later"); spoken-Finnish
  sentences rank last. The plan and every finding are 📖 `docs/finnish-decks-plan.md`. The `l1` row is Wikipedia's
  5.0 million (no L2 figure, so `total` is the same); the hue is measured, `#8D572D` (re-swept at the merge: Norwegian had
  taken a hue 2.4 from the first sweep's `#907227`).
- `.claude/icelandic/` — the generator behind the Icelandic decks (Nov 2026, on request: "Add an Icelandic language
  collection"; the Norwegian and Finnish owners' decisions taken, the owner not asked). **Built: the alphabet,
  `decks/Icelandic-Alphabet.folio-deck.json`** (39 notes: the 32 letters' sounds, then ei/ey, au, hv, ll,
  pre-aspiration, the stress and vowel length) **and A1, `decks/Icelandic-A1.folio-deck.json`** (500 notes / 1,000
  cards) **and A2, `decks/Icelandic-A2.folio-deck.json`** (750 notes / 1,500 cards, 2026-11-16, on request: "Add A2";
  `--level a2`) **and B1, `decks/Icelandic-B1.folio-deck.json`** (1,000 notes / 2,000 cards, 2026-11-16, on request:
  "Add B1"; `--level b1`) **and B2, `decks/Icelandic-B2.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-16, on
  request: "Add B2"; `--level b2`; 95 % by frequency, English Wiktionary lacking much of its inventory) **and C1,
  `decks/Icelandic-C1.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-16, on request: "Add C1"; `--level c1`;
  96 % by frequency, nearly three cards in four with no sentence) — all five levels — **and the phrases deck,
  `decks/Icelandic-Phrases-and-Expressions.folio-deck.json`** (734 in Phrases / Fixed expressions / Particle verbs /
  Idioms / Proverbs, every candidate English Wiktionary has; `--level phr`, `phrases.py`, 2026-11-16). The plan is
  complete. `python3 .claude/icelandic/run.py [--level a1]`, `python3 .claude/icelandic/alphabet.py`,
  `node .claude/icelandic/check-icelandic.js`; a re-run is byte-identical. Norwegian's pipeline adapted, no
  romanisation, nouns with their gender as a label (Icelandic has no indefinite article) and their four cases in
  both numbers, verbs by their present "he" form, past and supine. **What is new**: the subtitle list is
  mis-encoded (đ for ð, ū for þ …) and mapped back before counting (`isl.subs_fold`); Wiktionary's extraction has no
  Icelandic present tense, so a verb's present and imperative come from **BÍN** (the Database of Icelandic
  Morphology, CC BY-SA 4.0, credited in every deck's description as its terms ask); a form-of entry claims its
  spelling even where that spelling is a lemma (`er` is vera's). The plan and every finding are
  📖 `docs/icelandic-decks-plan.md`. The `LANGS` row is 0.39 million (Ethnologue via Wikipedia, no L2 figure); the hue
  is measured, `#303696`.
- `.claude/czech/` — the generator behind the Czech decks (Nov 2026, on request: "Add a Czech language collection";
  the owner not asked). **Built: A1, `decks/Czech-A1.folio-deck.json`** (1,213 notes / 2,426 cards) **and A2,
  `decks/Czech-A2.folio-deck.json`** (1,161 notes), **and B1, `decks/Czech-B1.folio-deck.json`** (1,000 notes,
  assembled: no list exists beyond A2, so a Threshold Level topic inventory plus frequency fill) **and B2,
  `decks/Czech-B2.folio-deck.json`** (1,200 notes, the same on Vantage's themes) **and C1,
  `decks/Czech-C1.folio-deck.json`** (1,200 notes, on the CEFR's own description of C1), **and a phrases deck,
  `decks/Czech-Phrases-and-Expressions.folio-deck.json`** (169 notes in four subdecks — Phrases, Expressions,
  Idioms, Proverbs — the fourth because Czech Wiktionary tags few senses idiomatic). `python3 .claude/czech/run.py [--level a1|a2|b1|b2|c1|phr]`,
  `node .claude/czech/check-czech.js`; a re-run is byte-identical. Polish's pipeline adapted. **What is new: an
  OFFICIAL list** — NPI ČR publishes the permanent-residence exam's whole A1–A2 lexicon (the Soupis lexikálních
  jednotek) as a search tool, read by `soupis.py`, so A1 and A2 select nothing (the Goethe line); A1 adds 51
  grammar words the list leaves to its grammar chapters (`ty`, `on`, `můj`), stated in the description. Findings:
  a Czech conjugation is several table boxes (Polish cut at the second), eleven verbs carry another verb's table,
  a qualified gender's labels leak onto every sense (`den`), reflexive verbs read their base verb's reflexive
  senses. The plan and every finding are 📖 `docs/czech-decks-plan.md`. The `LANGS` row is 9.8 / 12 million
  (Ethnologue via Wikipedia); the hue is measured, `#8F2302` (re-swept at two merges: Navajo took a hue 0.1 from the first sweep's `#3C7675`, Somali 0.4 from the second's `#495A5A`).
- `.claude/lao/` — the generator behind the Lao decks (Nov 2026, on request: "Add a Lao language collection"; the
  Thai answers taken, the owner not asked). **Built: the alphabet, `decks/Lao-Alphabet.folio-deck.json`** (79 notes:
  the 27 consonants, the six ຫ ligatures, 27 vowels, the tone marks and two signs, the three class rules, the digits,
  every fact from Wikipedia's "Lao script" and "Lao language") **and A1, `decks/Lao-A1.folio-deck.json`** (500 notes /
  1,000 cards: 352 from a hand-written topic inventory, 148 by frequency). `python3 .claude/lao/run.py`,
  `python3 .claude/lao/alphabet.py`, `node .claude/lao/check-lao.js`; a re-run is byte-identical. Thai's pipeline
  re-keyed (the same unspaced script, the same maximal-matching cut). **What is new**: Wiktionary's own Lao
  romanisation is not one system and breaks on ຍ (ໄດ້ຍິນ "dn"), so the card's romanisation is read off the Vientiane
  IPA (`lo.romanise`, Paiboon-style letters, each syllable's tone in Chao tone letters); no Lao frequency list could be
  licensed, so the counts are made from the Lao Wikipedia dump, ONLY over runs the dictionary covers whole (otherwise
  syllables of unknown words took the counts); Wiktionary holds about 2,400 Lao words and lacks ວ່າ, ຍັງ, ເອົາ, ຢາກ, ຄິດ
  and more, which are left out, not glossed by hand; Tatoeba has about 230 Lao sentences, so 394 of A1's words have
  none. **A2 built (2026-11-16)**: `decks/Lao-A2.folio-deck.json`, 750 notes / 1,500 cards (389 inventory, 361
  frequency; bare "abstract noun of" entries skipped). **B1 built (2026-11-16)**: `decks/Lao-B1.folio-deck.json`,
  471 notes / 942 cards (358 inventory, 113 frequency, capped at 500), the last level Wiktionary's Lao can fill — no
  B2 or C1 until it grows.
  **Phrases deck built (2026-11-16)**: `decks/Lao-Phrases-and-Expressions.folio-deck.json`, 79 notes (5 Wiktionary
  phrases, 72 Tatoeba sentences romanised word by word from Wiktionary's IPA, 2 proverbs); `python3 .claude/lao/phrases.py`.
  📖 `docs/lao-decks-plan.md`. The `LANGS` row is 3.7 million L1, 4.5 in all
  (Ethnologue 27th ed., via Wikipedia's infobox); the hue is measured, `#426A43`.
- `.claude/navajo/` — the generator behind the Navajo decks (Nov 2026, on request: "Add a Navajo language collection";
  the owner chose A1–B1 at Hausa's sizes, an alphabet and sounds deck and a phrases deck). **Built: the alphabet,
  `decks/Navajo-Alphabet.folio-deck.json`** (41 notes: the 36 letters and digraphs of the standard orthography, then
  vowel length, high tone, falling and rising tones, nasal vowels and the syllabic ń, from Wikipedia's "Navajo
  phonology" and "Navajo language") **and A1, `decks/Navajo-A1.folio-deck.json`** (500 notes / 1,000 cards: 294 from a
  hand-written topic inventory, 206 by frequency). `python3 .claude/navajo/run.py`, `python3 .claude/navajo/alphabet.py`,
  `node .claude/navajo/check-navajo.js`; a re-run is byte-identical. Zulu's pipeline reshaped. **What is new**: the
  headword is the standard spelling, which already marks tone, nasality and length, so the second line is Wiktionary's
  IPA; the Navajo Wikipedia is nearly all animal and plant stubs (median 59 words), so a second count is made over
  Wiktionary's 2,539 usage examples (under other headwords only), the cards are dealt by the geometric mean of the
  two, and a fill word must be in both; possessed forms Wiktionary files as nouns of their own (`bijáád` beside
  `ajáád`) are folded into the indefinite a- form; a verb's "I" and "you" forms come from Wiktionary's form-of entries.
  **A2 built (2026-11-16)**: `decks/Navajo-A2.folio-deck.json`, 579 notes / 1,158 cards (531 inventory, 48
  frequency), short of 750: the words both corpora count ran out after A1, so A2 is the hand-written inventory.
  **B1 built (2026-11-16)**: `decks/Navajo-B1.folio-deck.json`, 307 notes / 614 cards, all inventory, short of 1,000;
  chosen mostly from the Wiktionary entries that carry an IPA line or an example of their own.
  **Phrases deck built (2026-11-16)**: `decks/Navajo-Phrases-and-Expressions.folio-deck.json`, 145 notes in five
  subdecks (107 Wiktionary phrases and interjections, 38 Tatoeba sentences); `run.py --level phr`, `phrases.py`.
  The collection is complete. 📖 `docs/navajo-decks-plan.md`. The `LANGS` row is 170,000 (Wikipedia's infobox, no L2 figure); the hue is measured,
  `#3C7676`, a turquoise-teal.
- `.claude/serbian/` — the generator behind the Serbian decks (Nov 2026, on request: "Add a Serbian language
  collection"; the Ukrainian answers taken, the owner not asked). **Built: the alphabet,
  `decks/Serbian-Alphabet.folio-deck.json`** (36 notes: the 30 Cyrillic letters with their Latin twins, the four
  accent marks and the length mark, the syllabic r, from Wikipedia's "Serbian Cyrillic alphabet" and "Serbo-Croatian
  phonology" at pinned revisions) **and A1, `decks/Serbian-A1.folio-deck.json`** (500 notes / 1,000 cards: 364 from a
  hand-written topic inventory, 137 by frequency) **and A2, `decks/Serbian-A2.folio-deck.json`** (750 notes / 1,500
  cards, 2026-11-16, on request: "Add A2"; `--level a2`; the derived imperfectives Wiktionary files as "imperfective
  form of …" kept as words from A2 on, A1 unchanged) **and B1, `decks/Serbian-B1.folio-deck.json`** (1,000 notes /
  2,000 cards, 2026-11-16, on request: "Add B1"; `--level b1`) **and B2, `decks/Serbian-B2.folio-deck.json`** (1,500
  notes / 3,000 cards, 2026-11-16, on request: "Add B2"; `--level b2`; 88 % by frequency, sentences for 805) **and C1,
  `decks/Serbian-C1.folio-deck.json`** (1,500 notes / 3,000 cards, 2026-11-16, on request: "Add C1"; `--level c1`; 92 %
  by frequency, sentences for 532) — all five levels — **and the phrases deck,
  `decks/Serbian-Phrases-and-Expressions.folio-deck.json`** (88: 35 phrases, 37 idioms, 16 proverbs, every candidate
  Wiktionary's Serbo-Croatian has; `--level phr`, `phrases.py`, 2026-11-16, on request). The set is complete.
  `python3 .claude/serbian/run.py [--level a1]`,
  `python3 .claude/serbian/alphabet.py`, `node .claude/serbian/check-serbian.js`; a re-run is byte-identical.
  Ukrainian's pipeline re-keyed to English Wiktionary's Serbo-Croatian. **What is new**: the card leads with Cyrillic
  and prints the Latin beneath the headword and every sentence (everything is compared in Latin, `sr.fold`); the
  headword carries Wiktionary's tonal accent (`ку̏ћа`), stripped BY NAME so ć keeps its acute; Ekavian only — a sense
  tagged with countries none of which is Serbia, or dialect, is weak, and an Ijekavian lemma's count goes to its
  Ekavian partner; the present tense's persons are untagged and read in table order. 📖 `docs/serbian-decks-plan.md`.
  The `LANGS` row is 8.2 million (Ethnologue 28th ed., via Wikipedia's infobox, no L2 figure); the hue is measured,
  `#1C4C0E`.
- `.claude/combine-decks.py` — **every deck in `decks/` as ONE importable file, a language per branch**
  (`python3 .claude/combine-decks.py [out.json]` → `decks/All-Languages.folio-deck.json`; Aug 2026, on
  request). The THIRD combiner, and the one that knows nothing about how any deck was built: `dele/
  combine.py` and `delf/combine.py` each know their own pipeline — its levels, its exam name, its
  per-level figures — where this one knows a TABLE (`PARTS`) of which shipped file goes where in the
  tree, so a pipeline change reaches the language combiner and a new language reaches this one without
  the two being kept in step. It is **76,502 rows = 153,004 cards, 183.53 MB** in seven branches: French
  7,648, German 12,547, Italian 11,578, Indonesian 9,978, Mandarin 11,532, Portuguese 6,437, Spanish
  16,782. **READ `PARTS` AND RE-MEASURE RATHER THAN QUOTING ANY OF THAT** — this line has been stale twice
  already, once saying 39,830 rows over five branches while the table held six, and once naming two HSK
  decks that had been deleted. The run prints the whole per-level breakdown on every build.
  It is **gitignored**, like the other two combined files: every byte of it is already in the repo and this
  regenerates it, reading no clock (`exportedAt` comes from the newest source), so the same inputs write
  the same bytes and a diff means something.
  **IT REFUSED TO RUN AT ALL FOR A FORTNIGHT, AND EVERY ONE OF THE THREE REASONS WAS A GUARD WORKING**
  (Aug 2026, on request: "feel free to raise the cap"). The seven **CAPLE Portuguese** files were in
  `decks/` and absent from `PARTS`, so the unlisted-file check refused to write a file that would quietly
  be a smaller shelf; with them listed the shelf came to 76,502 notes against a 44,000 cap and then to
  183.5 MB against a 128 MB one; and with both caps raised the type check refused the German block. All
  three are recorded because **each is what a silent version of the same fault would have cost**: a shelf
  short one language, a file the app declines to import, and a deck rendered by another deck's CSS. Seven
  things are decisions rather than plumbing.
  · **IT IS WHAT RAISED BOTH CAPS, TWICE OVER, and that is the intended direction of causation.** At 2.4×
    the note cap and 1.4× the byte cap that stood before it, the five-language file did not fit and took
    them to 44,000 and 128 MB; the seven-language one did not fit either and took them to 85,000 and
    208 MB. `UDECK_MAX_CARDS` / `UDECK_MAX_BYTES` are guards against a hostile or runaway file rather than
    views about how large a deck may usefully be, each set from the largest legitimate deck anyone has
    brought — so a legitimate deck this size is the thing that moves them, which has now happened four
    times. **The caps are READ out of app.js by `app_const`** rather than restated here, so this tool and
    the app can never come to disagree about what will import.
  · **A FILE IN `decks/` THAT `PARTS` DOES NOT NAME IS AN ERROR, not a silent omission** — combining
    "every deck" and quietly leaving one out is the failure the whole file exists to avoid, and it looks
    exactly like a smaller shelf. `ARTEFACTS` names the two pipelines' own combined files so the check can
    tell one of those from a deck somebody added.
  · **A SOURCE DECK'S OWN SUBDECKS SURVIVE BELOW THE LANGUAGE**, at no cost in the table: `sub` is
    `[lang] + [path] + [the card's own]`, so HSK 3.0 keeps its nine levels and the four Spanish levels
    keep their two directions. Depth is checked against `SUB_MAX_DEPTH`, also read off app.js.
  · **A CARD ID MUST CARRY THE DECK** (`u_alldecks_N`), the Spanish generator's own lesson: a deck FILE
    import only mints fresh ids when the DECK id already exists, so a reused `u_delfa1_1` collides with an
    installed DELF A1 in the shared `UCARDS` store and studies the wrong card.
  · **TWO DECKS DEFINING ONE TYPE ID DIFFERENTLY ARE KEPT APART rather than picked between, and this
    USED TO REFUSE** (Aug 2026). Refusing was right about the danger — one deck's cards rendered with
    another's templates and CSS reads as a card merely laid out oddly, not as a fault — and wrong about
    the remedy, since it stopped the whole shelf combining over a difference that harms nobody once the
    two definitions are separate objects. The second deck's type is renamed `<id>-<its deck id>`, its own
    cards are repointed at it, and the split is **printed on every run**, so it can never happen quietly.
    It is safe because a type is already scoped per (deck, type) at install (`cssScoped` prefixes every
    selector with `.uc-card[data-uct="<deckId>__<typeId>"]`), so two ids inside one deck is exactly what
    that machinery is for.
    **THE SHELF REALLY CARRIES ELEVEN OF THEM, AND THEY ARE A RECORD OF DRIFT rather than a hypothetical.**
    All six German decks call their type `goethe` with identical fields and identical templates, and their
    CSS differs by one rule: Goethe A1 styles `.uc-cj-e` and the other five `.uc-infl`, two names for the
    same marked inflection, each used by that file's own cards and by no other's — so merged either way,
    one deck's 3,546 or the others' 77,000 marked endings would silently have lost their colour. The
    Spanish C1, C2 and Phrases decks diverge from DELE A1–B2 on `en-to-es` / `es-to-en` the same way, and
    the split is the same in both cases: the decks a pipeline here GENERATES agree with each other, and
    the ones supplied ready-made carry a slightly older or newer copy of the same type. (The 44 files use
    19 type ids after splitting, from 8 before.)
  · **THE STAMP COMES FROM `meta.updatedAt`, NOT `exportedAt`.** The two pipelines write that top-level
    field differently — French an epoch integer, Mandarin an ISO string — so comparing them raises on the
    first mixed pair, and picking either convention would silently ignore half the shelf.
  **`.claude/decks/check-all-languages.js` is its browser half**, and it MEASURES as well as asserting:
  everything `check-combined.js` covers is true here by construction (the cards are copied unchanged),
  where what this file BUILDS is the branch per language, 19 card types in one file and 76,502
  renumbered ids — and, above all, whether a file this size is usable. **Measured on one machine: JSON.parse
  1.7 s in node, import visible in 63.5 s and fully written in 145.5 s, and a later boot 4.5 s with the
  deck installed** — that last being the cost every visit after the first pays, and small for its size
  because boot reads the note INDEX and no prose at all (see the Persistence bullet under COMMUNITY
  DECKS). **The import is the honest cost and it is now over two minutes**: it is ONE IndexedDB
  transaction, so it is atomic and an interrupted import leaves the old state rather than half a deck, but
  it is a real wait and the reader is told so ("Saving…"). Those timings are the evidence for the raised
  caps and the thing to **re-run** rather than re-read — they measure one file on one machine and go out
  of date the moment a language is added (at 39,830 rows / 94 MB they were 690 ms, 30.2 s, 56.8 s and
  861 ms; at 28,252 rows / 66 MB, 514 ms, 13.7 s, 31.1 s and 636 ms). **Time the boot with no settling
  wait after it**, or a fixed `waitForTimeout` lands in the figure and a fast boot reads as a slow one (it
  did: 2.1 s, of which 1.5 was mine).
  **AND ITS OWN EXPECTATIONS ARE DERIVED, NOT WRITTEN DOWN** (Aug 2026): it carried a hard-coded list of
  five languages and a `TYPES = 6`, both of which were simply stale the day a sixth language and thirteen
  namespaced type ids arrived — which is this file's own standing warning about a test pinning today's
  answer rather than the rule. `LANGS` is parsed out of `combine-decks.py`'s `PARTS` table, so a language
  added there is asserted here with nobody remembering to, and the type count became a **set check in both
  directions**: no card names a type the file has not got, and no type travels unused. Not part of the
  site.
- `.claude/split-decks.js` — **the inverse of that one: an all-languages file back into a deck per
  language** (`node .claude/split-decks.js <combined.folio-deck.json> [outDir] [--drop=Lang]
  [--add=Lang/Sub=file] [--add=Lang=file]`; Aug 2026, on request). Standalone Node, zero deps, not part of
  the site. Five decks out of the 94 MB file: **French 7,648 notes / 16.7 MB, German 13,244 / 43.5,
  Italian 11,578 / 24.7, Mandarin 11,833 / 23.9, Spanish 16,782 / 56.5**, each keeping its own subdeck
  tree below the language (HSK 3.0's nine levels, the Spanish levels' two directions). **Gitignored**, on
  the artefact rule above.
  · **ITS REASON IS NOT THE ONE IT WAS WRITTEN WITH, and the correction is the point.** It was built
    because at 94 MB and 39,830 notes the combined file was over both caps as they then stood, so the one
    file carrying everything was the one file no device could open. `combine-decks.py` then raised them to
    44,000 and 128 MB for a combined file of its own, and again to 85,000 and 208 MB when Portuguese joined
    that file's table — **so that argument is gone**, and what remains is
    the reason the reader actually gave and the caps never answered: a language per deck, so the languages
    you study are the ones you add. **The SIZE argument survives it**: app.js's own note beside
    `UDECK_MAX_BYTES` says a cap is a guard against a hostile file rather than a promise that anything
    under it imports on the device the reader studies on, and five files of 17–57 MB are a far safer thing
    to hand a phone than one of 94.
  · **THE CAPS ARE READ OUT OF app.js** (`appConst`), never restated — combine-decks.py's rule, and this
    is what it is for: both figures were written into this file as literals, and the raise above left them
    silently wrong within the hour. A renamed constant is FATAL rather than assumed.
  · **CARD IDS ARE RENUMBERED PER DECK**, the same lesson one level over: an import only mints fresh ids
    when the DECK id already exists, so a German deck carrying the `u_goethea1_…` ids of the file it was
    built from collides with an installed Goethe A1 in the shared `UCARDS` store.
  · **`--add` TAKES TWO FORMS and the difference is whether the added deck is already divided**:
    `Lang/Sub=file` files a whole deck as ONE subdeck (the seven German level files, each a flat list),
    `Lang=file` keeps the added deck's OWN tree (the Spanish DELE A1–C2 file, whose fourteen subdecks are
    seven levels × two directions). Splitting that one on its own first segment would have made seven
    decks called A1, A2 … out of one language.
  · **GERMAN AND SPANISH ARE NOT PURE SPLITS**, and it is why these five are the one set of artefacts here
    that the repo could NOT reproduce: the combined file predates both languages' later levels — German A1
    alone, Spanish only to B2 — so each is rebuilt with `--drop` / `--add` from the reader's own files,
    which are not in `decks/`.
  · **SPANISH IS THE ONE TO WATCH.** At 16,782 notes and 56.5 MB it is 38% of the note cap and 44% of the
    byte cap, which is comfortable — but it is also the only one of the five that grew by a whole exam
    ladder in a day, and the next such growth is what would need it split by band rather than by language.
  A rebuild reproduces every deck **byte for byte** (`updatedAt` comes from the files that fed each
  language, not the clock), which is the standing check here and the only way to tell a deliberate change
  from a re-run. Nothing is written unchecked: each file is re-parsed, measured against both caps, its ids
  checked unique and its notes counted back against the source.


---

# The DELE Spanish fix record in full, moved out of `CLAUDE.md` (2026-09-11)

**READ BEFORE EDITING A DELE SPANISH DECK.** The account as it stood in `CLAUDE.md` until it was moved
here verbatim: the measured scale of each fault (580 of 1,478 examples bolding something other than the
headword, 24 bolding another card's headword), the cards that shipped with no examples because a class
stripped them, the full DELE A1 read and its recurring fault shapes in order of frequency, and the two
cards that contradicted themselves. The RULES stay in `CLAUDE.md`.

- **`.claude/decks/paradigm-fixes.json` + `paradigm-fix.js` — ONE CARD PER PARADIGM in the French (DELF),
Italian (CILS, Core) and Portuguese (CAPLE) decks (Oct 2026).** Folds an article's, a possessive's, a
demonstrative's or a personal pronoun's gender and number forms into the note with the lowest id, rebuilds
its English, Forms and Examples from the record, and drops a note in another deck only when the note that
now teaches it names it. Idempotent; `node .claude/decks/paradigm-fix.js --check` asserts the decks match.
A rebuild of any of those decks re-runs it as its last step, then `build-lang-decks.js`. The reasoning is
`docs/refinements-2026-08-27.md` §4 H.
- **📖 `.claude/decks/spanish-fixes.json` + `spanish-fix.js` — THE ONE WAY A DELE SPANISH DECK IS
HAND-EDITED, AND THE ONLY PLACE AN EDIT MAY BE MADE.** `mandarin-fix.js`'s model, for the opposite
reason: the Mandarin decks cannot be regenerated, so a hand edit there is permanent; the DELE decks
CAN be, from `.claude/dele/`, so a hand edit made straight into the deck file survives exactly until
the next `run.py` — which silently puts the fault back. **The record is what makes a correction
durable, and re-running it is the last step of a rebuild.** One entry per note keyed by
`<deck id>/<headword>`, each with a `why`; `node .claude/decks/spanish-fix.js [--check] [--verbose]`
applies it idempotently and `--check` asserts the decks still carry it.
· **IT IS THE EDITORIAL HALF ONLY, AND THE OTHER HALF IS THE GENERATOR'S.** `examples.py`'s
`forms_of()` matches a sentence on ANY inflected form Wiktionary lists for the lemma, so the article
cards were illustrated by each other — `la`'s examples bolded `El` and `los`, `un`'s bolded `una`
and `unos`. Measured over DELE A1: **580 of 1,478 examples bold something other than the headword**,
of which **24 bold a word that is itself another card in the deck** (18 cards). Most of the 580 is
legitimate inflection (`todo`→`todas`); the rule worth enforcing is **an example may show an
inflection of its own headword and never another card's headword**. A second, separate fault is that
the bolding can miss even when the word IS there — `el`'s "Sé que **el** dinero no *lo* es todo"
bolded `lo`. `rebold` is the local repair; the general one belongs in `examples.py`.
· **`insert` ADDS A CARD THE GENERATOR'S WORD LIST HAS NOT GOT.** `supplement.py`'s PRONOUNS names
`me te se nos os` and no third person, so DELE A1 shipped with cards for `los` and `unas` and
**nothing for `lo`, `la`, `le` or `les`** — the pronouns a reader needs the moment they stop
repeating a noun. An entry names the headword it sits AFTER, so the frequency order survives, and
takes an id outside the generator's range (`u_delea1_5xx`). **Its examples must NOT carry
`uc-exadd`**: that class marks a block added to a GENERATOR's card and every one is stripped before
the record is re-applied, so tagging an inserted card's own examples had the strip take them
straight back off — `lo` and `le` were written with three each and shipped with none.
· **A FOLD DELETES CARDS AND SO CHANGES WHAT THE DECK HOLDS.** `fold` names the headwords a note
absorbs; the survivor keeps the LOWEST id of the group, which is the earliest and most frequent
slot, and a deleted note is kept on any device that already has it (`langDeckUpdate` never deletes).
**Re-run `.claude/build-lang-decks.js` after**, and fix the deck's own `subtitle`/`desc` through the
record's `decks` section — a description that goes on counting the old number is the fault
`check-counts.js` exists for one directory over. The A1 subtitle said 500 against a real 496 before
any of this.
· **`conjSub` CORRECTS THE CONJUGATION TABLE, AND NOTHING ELSE IN THE PIPELINE CAN.** `senses`,
`forms` and `ex` all leave it alone, so a wrong paradigm can only be recorded or hand-edited —
and `despertarse` shipped a **fully regular** one (`me desperto`, `te despertas`, `se desperta`)
where the verb is stem-changing, so its whole present indicative, whole present subjunctive and
negative imperative were not Spanish. **The fault needs a reflexive AND a stem change at once**:
measured over the deck, every other stem-changing verb is right (`cierro`, `entiendo`, `duermo`)
and every other reflexive is a regular verb, so this is the only card that has it. Pairs are
`[find, replace]` applied to every occurrence, and one matching **neither** the old table nor the
new is an ERROR, for `descSub`'s reason. **Write them against the MARKUP, not the words**: the
table splits a form into stem and ending spans and does it inconsistently — the indicative writes
`despert<span…>o</span>` where the subjunctive writes a bare `desperte` — so a rule that reads
right can match nothing, which is what the first three pairs did. And **the nosotros and vosotros
forms must not change** (`despertemos`, not despiertemos), which is why this is a list of exact
strings rather than a stem rewrite.
· **A PARADIGM AND A USAGE NOTE GO IN `forms`, NEVER IN `senses`.** `senses` is a list of
TRANSLATIONS, and the generator renders each bullet as an English equivalent of the word — so `de`'s
"used after the thing owned and before the owner" was printed as though it were one. `forms` is
`[[label, value]]` and is where `el, los / la, las / el agua` and `y` → `e` belong.
· **A REBOLD DERIVES ITS TARGETS FROM THE CARD'S OWN FORMS, AND A FORMS ROW IS NOT ALWAYS A FORM.**
Reading only the fix's own `forms` loses every plural on a card the record does not re-state them
for (`caro`'s "esos zapatos son demasiado caros" came back with nothing marked); reading them all
bolds a CROSS-REFERENCE, which is what `lo`'s "feminine: la" would do to the article `la` in *lo
importante es la salud*. So the card's Forms are read when the fix does not set them, and `bold`
names the exceptions outright.
· **A VERB'S BOLD TARGETS COME OUT OF ITS OWN CONJUGATION BLOCK.** The generator bolds an example on
any inflected form, so `ser`'s examples mark `es` and `son`; a rebold knowing only the infinitive
strips those and marks nothing, and the "an example must contain its headword" guard then REFUSES a
perfectly good sentence. They are read off the Conjugation field the card already carries rather
than declared a second time. The same rule caught a determiner: `mucho`'s "Mucha gente rica vive en
este barrio" came back unmarked because `mucha` was in no Forms row — **an example with nothing
bolded in it reads exactly like one the deck chose and forgot to point at**, so it is worth counting
after a batch (`0` across all 1,467 as of this pass).
· **AN ARTICLE COMES OFF A FORMS VALUE ONLY UNDER AN INFLECTION LABEL.** A noun's plural is written
with it — "plural: los tiempos" — and left whole the value is two words and is dropped, so `tiempos`,
`casas`, `señora` and `señoras` went unmarked in their own cards' examples. It must NOT come off
elsewhere: the article card's row reads "before a stressed a-: el agua, las aguas", and stripping
there bolds `agua` on a card about the article. The headword is stripped the same way and PER HALF,
a headword being a pair as often as a word.
· **A REFLEXIVE VERB'S CONJUGATION TABLE CARRIES ITS PRONOUN**, so every cell is two words ("me llamo",
"te llamas") and the whitespace filter drops the lot — all three of `llamarse`'s examples came back
unmarked. The pronoun is stripped, which is what the generator's own bolding does. And a form the
table has no row for is named by `boldAlso`: `hay` on `haber`, `póngase` on `poner`. **A conjugation
grid is not a complete list of a verb's forms.**
· **AND IT REPORTS AN EXAMPLE WHOSE ONLY BOLDED WORD IS ANOTHER CARD'S HEADWORD** — the measurement
that was being run by hand after every batch, now in the tool. It is scoped to cards the record has
REBOLDED (an untouched card carries the generator's own bolding, a different and already-measured
problem; the higher DELE levels are full of participles that are headwords in their own right), and
it is a NOTE rather than a failure: a legitimate form can also be another card — `usted`'s plural is
`ustedes`, `comer`'s first person is `como` — and only a reader tells those from the accidents. It
caught `la canción` marking `cantar`, from a "verb: cantar" cross-reference in its Forms.
· **THE FIVE DECK-LEVEL PASSES, and why each is a table rather than 200 entries.** A per-note entry
is for a JUDGEMENT; a mechanical substitution belongs in one place, where it cannot be applied to
116 cards and forgotten on the 117th. `exNames` recasts the example sentences — Tatoeba is an
English-first corpus and 139 of DELE A1's 1,477 sentences starred Tom, Mary or Ken — and rewrites
the SPOKEN field with the visible ones, since `data-say` carries its own copy and a rename that
missed it would show Carlos and say Tom. `exBritish` converts the examples' English, and **SLICES
`SPELL_PAIRS` OUT OF app.js RATHER THAN COPYING IT**, for the `add-card-tags.js` reason: a second
copy of a 144-row word list goes stale on a change made in a file nobody here has reason to open.
`exUsage` is the short DECLARED list of words that are not spellings at all (soccer, movie,
vacation, elevator) — `apartment` is deliberately absent, `el apartamento` being a card whose
whole point is that a Spanish flat is a piso. `gloss` + `glossMode` give the deck a glossary of
its own (`both`, so every site term a card already linked goes on linking). And `conjSub`
corrects a wrong paradigm, which nothing else can reach.
· **THE SITE'S SPELLING SWITCH IS ONE-WAY, WHICH IS WHY A DECK MUST BE AUTHORED BRITISH.**
`applySpelling` returns at once under en-GB — the authored system — and converts to American only
for a reader who asks. So an AMERICAN spelling inside deck content is never corrected for anybody:
it is simply what both readers see, and DELE A1 had 35 of them. The fix is at the SOURCE, in
`exBritish`; app.js's own change was narrower and is described under the spelling bullet.
· **DELE A1 HAS NOW BEEN READ IN FULL — all 493 cards, one at a time, Sep 2026.** 486 carry a
correction and 8 were read and left alone, so the record IS the deck's editorial history rather
than a list of spot fixes. The recurring faults, in order of how often they turned up: an example
that illustrates a word the card does not carry (its own derived noun, its own adjective, or a
different word matched on shared letters — `beber` shown twice with a BABY, `el periódico` with
the PERIODIC table, `costar` with a pain in one's SIDE); a dictionary's full sense list copied as
though every entry were equal (`el jardín` glossed with two senses of the ENGLISH idiom "rabbit
hole"); a definition standing in for a translation; a card whose examples are unanimously a part
of speech it does not claim (`interior`, `exterior`, `regular`); a noun given a plural it has not
got; and ten faults in the deck's own Spanish. **Two cards CONTRADICTED THEMSELVES** (`séptimo`,
`octavo`) — each example fine alone, and only reading the three together shows it, which no
checker here can do. **Start the other levels from these shapes**, and see the batch commits on
`claude/spanish-a1-vocab-review-ccyd0l` for the per-card reasoning.
· **`reviewed` NAMES THE CARDS READ AND LEFT ALONE.** Some cards are simply right, and the review's own
record of where it has got to is the note list — so without this a card that needed nothing looks
exactly like a card nobody has opened, and the next session reads it again. Each entry is checked to
name a real card, so a typo is an error rather than a silent gap.
· **`hints` IS THE MECHANICAL HALF, and is a map rather than an entry per note** — the English →
Spanish card's front is the gloss alone, so `por` and `para` both glossing to "for" is one question
with two right answers. Same rule as Mandarin's: a PAIR gets a `not X` line, a group of three or
more gets distinguishing glosses instead.

## The Spanish beginner pass (2026-11-16)

On request, after the audit the Japanese and Mandarin decks had been given (`docs/japanese-decks-plan.md`
§11, `docs/mandarin-review.md` "The beginner pass"): **what does a learner with no Spanish meet, in the order
the shelf itself recommends** — A1 to C2, then the phrases? Every figure was measured on the seven decks as
shipped that morning, at the language default of ten new cards a day with both directions together, which
is five words a day. The rules are in the `.claude/dele/` entry above; this section is the reasoning.

### What the audit found, by what it costs a beginner

1. **The courtesies were missing or years away.** hola, adiós and de nada were cards of no deck. gracias
   was the second card of B1 (day 198), perdón the twentieth of B2 (day 401), cero in B1 (day 249), and
   por favor, lo siento, buenos días, buenas tardes, buenas noches and hasta luego were in the phrases
   deck, which the shelf lists after C2: day 1,597 at the earliest. The inventories of *Nociones* the
   generator reads list topics; greetings belong to the Plan curricular's *Funciones*, which it never read.
2. **The preposition a was a card of no deck**, and neither al nor del was shown anywhere, though 398 of
   A1's 1,478 example sentences use one of the three.
3. **A1 was dealt by a subtitle frequency list.** Day one was de, que, no, the articles and lo. One to ten
   ran from note 51 to note 309, the days of the week from 356 to 440, the months from 425 to 466. querer
   was note 339 and gustar 448, the list counting the infinitive and not quiero or gusta. Over the first
   fifty notes 42% of the words in a card's example sentences had been met on arrival and 1 sentence of
   152 could be read whole (74% and 224 of 1,478 over the deck).
4. **Nothing said how a letter is read.** 169 of A1's 492 headwords contain a letter that does not have
   its English value (ñ, ll, rr, j, a silent h, c or g before e and i, z, qu, v) and 66 carry a written
   accent. No deck and no description mentioned either.
5. **The phrases deck was not where or what its description said.** It is the last deck on the shelf, yet
   184 of its 400 expressions are spelled entirely with A1's words. Its description gave the level decks'
   ordering (a subtitle list; it is Tatoeba's count) and said two expressions were kept "because the word
   list is set by the exam board".
6. **The reverse card was mostly sound.** A1 asks English → Spanish with every sense (51% of notes have
   three or more), which is what tells de from desde. Notes with the SAME English and the same part of
   speech, unhinted: one pair in A1, one in A2, six in B1, one in C2, one in the phrases. Notes that
   merely share a first gloss and differ after it: 15, 51, 48 and 63 groups at B1 to C2, left alone.
7. **Gender and number were sound**: every A1 noun but the twelve months and internet carries its article,
   40 of 55 adjectives are pairs and 14 of the other 15 have a Forms row. **Verbs were sound**: all 93
   carry the full table, and of the 275 verb forms their examples mark, 45% are present indicative, 26%
   the infinitive, 12% the preterite, every one a cell of the card's own table. ser / estar and
   por / para name each other on the front and say when each is used.
8. **The pace was stated nowhere**: A1 was 99 days and the six levels 4.4 years.

### What was built

- **Card ids pinned** (`spanish-ids.json`), before anything moved. A1's were already not positional (492
  notes, highest 506, after the folds and inserts of the A1 review); A2 and B1 nearly so; B2, C1, C2 and
  the phrases were. Checked in a browser: a reader with five cards studied on the old A1 took the Update
  and kept the same five ids on the same five words.
- **Thirteen notes for A1** (`insert`, ids 507 to 519): hola, adiós, de nada and a, which nothing carded,
  and gracias, cero, perdón and six courtesies MOVED from B1, B2 and the phrases (`dropDup` takes them out
  there; a reader who already holds the old card keeps it). Meanings are the English Wiktionary's (kaikki,
  read 2026-11-16) or the moved card's own; every sentence is a Tatoeba sentence named by id in the
  entry's `why`, a Wiktionary usage example, or the moved card's. de gains a Forms row for del.
- **An order for A1** (`spanish-order.json`): 66 notes by hand — the courtesies, a first exchange, the
  subject pronouns, eight verbs, the question words, zero to ten, nine function words — then the
  frequency order with each closed set together (the numbers above ten at notes 250–271, the ordinals,
  the days at 401–407, the months at 464–475, the seasons, the compass points, left and right) and
  look-alikes forty notes apart. hola is day one; the courtesies take three days.
- **The phrases tiered by reading level**: 191 / 74 / 62 / 35 / 7 / 6 by the lowest level that spells them,
  19 that use a word no level cards last. The description says so and says the deck can begin beside A1.
- **`Spanish — Sounds and spelling`** (27 notes, one card each): the five vowels, sixteen consonant
  letters and digraphs, and six rules (stress, the written accent, the pairs it tells apart, the question
  words, ¿ and ¡). Every context, IPA value, English comparison and rule is quoted from Wikipedia,
  "Spanish orthography", revision 1385920118; every example word is an A1 card with its speaker.
- **Ten reverse-card hints** for the pairs under 6, and **the pace stated** in the A1, phrases and sounds
  descriptions, since a deck cannot set its own limit.

### What was decided against, and why

- **Running the generator.** `run.py` downloads the live kaikki and Tatoeba exports (1.2 GB) and would
  have refreshed every gloss and sentence of the level it rebuilt; nothing in this pass needed it.
- **Re-ordering A2 to C2.** 86% to 92% of a card's example words have been met on arrival there.
- **A first-words deck.** The words went into A1, the deck a beginner opens first; a separate deck is one
  more thing to find, and a reader who adds only A1 would have gone on missing them.
- **Subdecks for the sets.** The app deals subdecks in parallel, a day apart.
- **Asking the reverse card with the first sense only** (the Japanese fix). It needs a new field on every
  note of seven decks and a changed template, and here the full list of senses is what tells two
  prepositions apart; measured, only ten pairs were truly ambiguous.
- **Shorter example sentences for the first cards.** The order alone moved the first fifty notes from 42%
  to 45% of words met (1 to 16 sentences whole): the head's own sentences are Tatoeba's, eight words at
  the median, and replacing them is a content pass of its own.
- **Rewriting the tense names** (Presente, Pretérito indefinido). They are the Spanish grammar's own.
- **A grammar deck**, and cards for español, inglés or el euro: no A1 column lists them and nothing here
  could be quoted for a rule of grammar beyond what the cards already say.

### Limits to know about

- **The Plan curricular's *Funciones* inventory could not be read**: cvc.cervantes.es answered with a
  maintenance page on 2026-11-16. That the eleven courtesies are A1 material is therefore a judgement
  here, not a citation, and the A1 description says they are supplied.
- **The sounds deck quotes one article.** It gives Spain's pronunciation of c and z first, as the article
  does, and its English comparisons are the article's (one is American: honor). gü has no card, no A1
  headword showing it. The stressed syllable is not marked on the example words: no source here marks it.
- **Days and months are still late** (day 81 and day 93): a set stands where its earliest member stood.
- **The phrases deck has not been read card by card.** Six cards left it corrected; the other 394 are as
  supplied, and 19 groups share a first gloss.

## The Italian beginner pass (2026-11-16)

On request, the audit the Japanese, Mandarin and Spanish decks had been given: **what does a learner with no
Italian meet, in the order the shelf itself recommends** — CILS A1 to C2, then the core vocabulary, then the
phrases? Every figure was measured on the eight decks as shipped that morning, at the language default of
ten new cards a day with both directions together, which is five words a day. The rules are in the
`.claude/cils/` entry above and in `.claude/decks/README.md`; this section is the reasoning.

### What the audit found, by what it costs a beginner

1. **The courtesies were missing or years away.** Of ciao, buongiorno, buonasera, arrivederci, grazie,
   prego, per favore, scusa / scusi, permesso, sì and no, CILS A1 held four: no (note 15), sì (36), grazie
   (46) and ciao (87, day 18). buongiorno, arrivederci and buonasera were in the core vocabulary, which the
   shelf lists after C2: days 1,436, 1,444 and 1,452. per favore was in the phrases, day 2,040. prego was
   carded only as the noun il prego, "prayer" (core, note 9, its three sentences all the verb), scusa only
   as the noun la scusa (B2), permesso only as the adjective (B1), and buonanotte and scusi nowhere. The
   generator's own header records that the word list has no greeting.
2. **Nothing said how a letter is read.** 454 of A1's headwords contain a spelling that does not have its
   English value (c or g before e and i, ch, gli, gn, sc, qu, z, a silent h) or a doubled consonant, and 41
   end in a written accent. No deck and no description mentioned any of it.
3. **A1 was dealt by a subtitle frequency list, and the closed sets were in four decks.** Day one was e,
   non, che, di and the article. essere was note 34, avere 116, potere 313, dovere 504 and volere 572, the
   list counting the infinitive and not voglio. Of zero to ten A1 had six (sei at note 25, because the list
   counts "you are"; dieci at 275); quattro, nove and zero were in B1, sette and otto in A2, undici in the
   core, and diciassette and diciannove in no deck. Of the days A1 had domenica alone (note 530), the other
   six being in A2. The months were A1's, at notes 665 to 803 (days 133 to 161). voi was the first note of
   A2. No season was in A1.
4. **The preposition joined to the article was on no card**: del, alla, nei, sul and the rest (35 forms).
   706 of A1's 2,816 example sentences (25%) contain one.
5. **Five A1 cards were not what they said.** sei, the number six, carried three sentences of (tu) sei;
   grazie three of grazie a, "thanks to"; su was glossed as the adverb over three sentences of the
   preposition; testo was filed as a verb ("past participle of tessere") over three sentences of the noun;
   and lui, lei names its own answer on the front of the English → Italian card ("lui — he, him").
6. **28 adjectives were carded twice**, once as the masculine and once as its own feminine (patetico and
   patetica, stupendo and stupenda): 25 in C1, 3 in the core. 16 of the masculines carried a reverse-card
   hint naming the feminine.
7. **The core vocabulary was not where its description said.** It is the seventh deck on the shelf, reached
   on day 1,432, and its description said "on its own it is a better first deck than any of them". Measured
   against the same subtitle list, its first 300 words are about as common as B1's first 300 (median rank
   2,494 against 2,390) and 424 of its words are among the 5,000 commonest forms; 60% of its first 25
   cards are ranked by another word's count, as it also says. It shares one headword with the six bands
   (una): it is their remainder by construction, so nothing is carded twice between them.
8. **The phrases deck was not what its subtitle said** ("1376 words"), and it is the last deck on the
   shelf while 584 of its expressions were spelled entirely with A1's words (658 once A1's prepositions
   show their forms). The A1-readable ones stood at a median position of 502.
9. **The reverse card was otherwise sound.** No two notes of a deck share an English field: the generator
   hints same-gloss pairs (2, 2, 0, 0, 37, 4, 39 and 89 notes hinted, A1 to the phrases) and the gender in
   the part-of-speech line separates il giorno from la giornata. A1 asks English → Italian with every
   sense (2.8 on average; 63% of notes have three or more).
10. **Gender and number were sound.** 384 of A1's 385 nouns carry their article, 362 a plural with its own
    article (the others are the twelve months and invariable nouns in -tà), all seven lo nouns show gli,
    l'uomo shows gli uomini, and 164 of 168 adjectives show the feminine and both plurals.
11. **Verbs were mostly sound.** 228 A1 verbs carry the full table (forme base with the auxiliary, presente,
    imperfetto, futuro, condizionale, congiuntivo presente, passato prossimo agreeing where the auxiliary
    is essere, imperativo). Of the 681 verb forms their sentences mark, 56% are the infinitive, participle
    or gerund, 33% the presente, and **36 (5%) are passato remoto, a tense no table shows** (36 of 630 in
    A2). No reflexive verb is carded before C1 (42 there, 17 in the core). Nothing says when essere and
    when stare; tu against Lei is on the lui, lei card and nowhere else.
12. **Example sentences are eight words at the median** (fifteen at most) at every level. In the order the
    cards arrived, 42% of the words in a card's sentences had been met over A1's first fifty notes and
    none of the 152 sentences could be read whole; 84% to 91% from A2 to the core.
13. **The pace was stated nowhere**: A1 was 192 days, the six bands 1,432 days and the eight decks 6.3 years.
    At 957 words A1 is about twice DELE A1.
14. **C2 holds 417 notes against C1's 2,809** because the third party's bands were published at 429 and
    2,842 words: see the `.claude/cils/` entry. **And the generator can no longer rebuild a band as it
    is**: the list's pages have grown since (A1 is 1,074 words today), and `parse_cils.py` stops on that.

### What was built

- **Note ids pinned** (`italian-ids.json`, 11,569 rows), before anything moved. CILS A1, A2 and the core
  were already not positional, after the paradigm folds. Checked in a browser with the decks as shipped:
  a reader with ten A1 notes and five A2 notes studied in BOTH directions took the Update and kept the
  same ids on the same words with both schedules, the twelve notes A2 lost staying on the device ("12
  cards dropped from the list (kept here, with their progress)").
- **An Italian record beside the paradigm one** (`italian-fixes.json`, applied by `italian-fix.js` after
  `paradigm-fix.js`). The paradigm record is shared with the French and Portuguese decks and only folds
  forms into one card; extending it with inserts, an order and a pin would have put two other languages
  under rules nobody has measured for them. **The pass edits neither `paradigm-fix.js` nor
  `paradigm-fixes.json`** (a French pass was running beside it): everything Italian is in the Italian
  record, including the drop of a form that another card teaches (`dropForm`, the same check as the
  paradigm record's `drop`).
- **47 notes for A1** (ids 962 to 1008). Five that nothing carded — buonanotte, prego, scusa and scusi,
  diciassette, diciannove — with meanings from the English Wiktionary (kaikki.org, read 2026-11-16) and
  sentences from Tatoeba, each named by id. 42 MOVED, byte for byte, from the core (buongiorno, buonasera,
  arrivederci, salve and seven numbers), the phrases (per favore, mi chiamo, come stai, va bene), A2 (voi,
  four numbers, six days, l'estate), B1 (seven numbers, two seasons, permesso) and B2 (four numbers,
  l'autunno); `dropDup` takes each out of its old deck, its row going to `_retired`. Nine courtesies took
  one short Tatoeba sentence in place of their first.
- **An order for A1** (`italian-order.json`): 76 notes by hand — the courtesies, a first exchange with the
  commonest function words, the subject pronouns, ten verbs, the question words, zero to ten — then the
  frequency order with the days from note 151 (day 31), the numbers above ten from 251, the months and the
  seasons from 351, and look-alikes forty apart. ciao is day one; the courtesies take three days.
- **`Italian — Sounds and spelling`** (23 notes, one card each, card type `itsound`): the five vowels,
  eleven consonant letters and groups, and seven rules (the silent h, the doubled consonant, the stress
  and when it is written, the accents). English comparisons are the cells of Wikipedia's Help:IPA/Italian
  (revision 1385545483), contexts and rules sentences of "Italian orthography" (1385885869) and two of
  "Italian phonology" (1374139897); every example word is an A1 card with its speaker, and a word chosen
  by hand carries the English Wiktionary's transcription.
- **The prepositions show their forms**: di, a, da, in and su each gained a Forms row (Wikipedia, "Italian
  grammar", revision 1381706588, "Mandatory contractions").
- **Four of the five cards repaired** (finding 5: sei, grazie, su, testo), **the 28 feminines folded** into
  their masculine card (`italian-fixes.json`, `dropForm`), and the 16 stale hints taken off.
- **The phrases tiered by reading level** (658 / 189 / 95 / 48 / 39 / 6 / 129 the core, 208 no deck) and
  their subtitle corrected. **The core's description says where it sits** (beside A2), in place of the
  sentence finding 7 quotes.
- **The pace stated** in the A1, core, phrases and sounds descriptions, and **the counts a description
  states are recounted** by `italian-fix.js` (they were off by one to eleven in seven decks).
- **CI**: `italian-fix.js --check` and `build-italian-sounds.js --check`. (`paradigm-fix.js --check` is still
  not in CI: it gates the French and Portuguese decks too, and was left for whoever owns that record.)

### What was decided against, and why

- **Running the generator.** It cannot run: see finding 14. Had it run, it would have refreshed every
  meaning and sentence of the band it rebuilt.
- **Cutting A1 in two, or moving its rarest words up to A2.** Every moved note costs its old id a retired
  row and leaves a reader who holds the deck with the old card as well; the order already puts the
  band's bureaucratic words (amministrativo, liquidità) last, and the description says the deck is large
  and how to finish it sooner.
- **Re-ordering A2 to C2 and the core.** 84% to 91% of a card's example words have been met on arrival
  there. The core's head is ordered by borrowed counts, but nothing here has a count to put in their
  place, and its own description says so.
- **Moving the core up the shelf.** `build-lang-decks.js` sorts a deck that is not a level last, for every
  language; the description now says to begin it beside A2.
- **Subdecks for the sets.** The app deals subdecks in parallel, a day apart.
- **A grammar deck** (essere and stare, the reflexives, tu and Lei, the passato prossimo with essere), and a
  passato remoto table. Nothing on the shelf can be quoted for a rule of grammar beyond what the cards
  show, and a table needs the generator.
- **Cards for mi dispiace** (not an entry of the English Wiktionary; dispiacere is a B1 card), **gh** in the
  sounds deck (no A1 headword shows it), and mangiare and bere in A1 (they are the band's A2 and B1 words,
  not a closed set).
- **Reverse-card hints.** None was needed: see finding 9.

### Limits to know about

- **The head's sentences are still long.** The order moved the first fifty notes from 0 to 8 sentences
  readable whole of 152, and from 42% to 38% of words met: a courtesy's sentences use function words that
  now arrive after it. Only nine cards were given a short sentence.
- **The A1 cards were not read one by one.** Five faults of the kind in finding 5 were found by looking at
  the head; a number or a noun whose spelling is also a verb form may carry the wrong sentences elsewhere.
- **A reader who already holds a higher deck keeps the card that moved** and meets it again in A1.
- **The sounds deck quotes three articles.** It gives s between vowels as the article does (both sounds),
  marks no stressed syllable except on the two stress cards, and has no card for gh.
- **That the courtesies, the numbers, the days and the seasons are A1 material is a judgement here**, not a
  citation: CILS publishes a syllabus of functions and no word list, and the A1 description says they are
  supplied.
- **The paradigm cards still name their forms in the meaning** — the Italian lui, lei ("lui — he, him") and
  the French and Portuguese ones ("le — him, it") — which shows the answer on the front of the English →
  Italian card. The card is written by the shared `paradigm-fixes.json`, which this pass does not edit:
  the repair is one entry there (the meanings without the forms, the forms in the Forms row), for all
  three languages at once.
- **`check-cils.js` did not finish**, on `main` or on the branch (the `.claude/cils/` entry says where).

## The German beginner pass (2026-11-16)

On request, the audit the Japanese, Mandarin, Spanish and Italian decks had been given: **what does a
learner with no German meet, in the order the shelf itself recommends** — A1, B1, B2, C1, C2, then the
phrases? Every figure was measured on the six decks as shipped that morning, at the language default of
ten new cards a day with both directions together, which is five words a day. The rules are in the
`.claude/goethe/` entry above and in `.claude/decks/README.md`; this section is the reasoning.

### What the audit found, by what it costs a beginner

1. **There was no A2, and its words were on no deck.** A1 was 785 words and B1 1,786, and B1's own
   description says "words already taught by the A1 and A2 lists are not repeated". So dass, wenn, als,
   wieder, weil, ganz, sicher, genau, etwas, die Tür, die Seite and some 680 more were carded nowhere on
   the shelf. Measured on B1's 4,820 example sentences: a reader who had finished A1 had met 66.3% of
   their words and could read 51 whole; with A2's cards as well, 73.4% and 139 (Italian's ladder, the same
   count: 69.2% of B1 with A1 alone, 75.2% with A1 and A2). In the order the cards arrive, B1 went from
   83% of words met and 1,313 sentences whole to 89% and 2,163. 2,628 word tokens of B1's sentences are
   forms only A2 shows (dass 202 times, als 131, wenn 74). And 362 of the 976 phrases used a word no deck
   spelled; 209 of 965 now.
2. **The courtesies were late, wrong or last on the shelf.** hallo was note 93 (day 19), bitte 58 (the
   adverb alone), danke 66, tschüss 338 (day 68), Entschuldigung 226 (the noun alone). ja was note 14 and
   meant "obviously; certainly; of course"; the word for yes was nowhere. guten Morgen, guten Tag, guten
   Abend, gute Nacht, auf Wiedersehen and wie geht's were in the phrases deck, which the shelf lists after
   C2: day 2,315 onwards.
3. **There was no card for du**, in any deck: A1 had dich and dir. Zero (null) was carded only as the
   adjective, in B2.
4. **Ten of A1's commonest cards were not what they said.** ja and aber carried the particle's
   meanings (aber: "rather; quite; unusually") over sentences of the conjunction; Sie had three sentences
   of sie; ihr/ihm/ihn was glossed "you; ye" over three sentences of her and their; heißen had three
   sentences of the adjective heiß; nein two of 'ne and na; für one of vor; best- carried gut's meanings;
   hallo's first meaning was the dictionary's explanation without the word hello; Entschuldigung marked
   "Entschuldigungen Sie".
5. **Nothing said how a letter is read.** 453 of A1's 785 headwords contain a spelling that does not have
   its English value (ä, ö, ü, ß, ei, ie, eu, ch, sch, an initial sp or st, z, w, v, j, s before a vowel)
   and 88 end in a b, d or g that is read p, t, k. No deck and no description mentioned any of it.
6. **A1 was dealt by a subtitle frequency list, and the closed sets were scattered.** Day one was ich, sie,
   Sie, nicht, es. One to ten ran from note 94 to 387, eleven to nineteen from 476 to 760, the days from
   459 to 757, the months from 527 to 649, the seasons from 433 to 717, the colours from 48 (weiß, ranked
   by "I know") to 666. sein was note 40, inside five phrases ranked by its count (an sein, auf sein, aus
   sein, weg sein, zu sein, 37 to 42). A noun stood beside the word spelled like it (bitte 58, die Bitte
   59), the list being written without capitals.
7. **The preposition joined to the article was on no card**: im, ins, am, ans, zum, zur, beim, vom. 209 of
   A1's 2,337 example sentences (9%) contain one.
8. **The descriptions' counts were stale, and the pace was stated nowhere.** "Three sentences apiece" was
   overstated in six decks (A1 777 for 743, B1 1,612 for 1,508, B2 2,389 for 2,193, C1 1,788 for 1,595, C2
   1,020 for 897, the phrases 569 for 464), and the phrases' subtitle said "976 words". A1 was 157 days,
   B1 began on day 158, and the six decks were 12,547 notes: 2,510 days, 6.9 years.
9. **The phrases were not ordered by level.** Their order is how often Tatoeba has them. 276 were spelled
   entirely with A1's words and forms, at a median position of 276 of 976.
10. **Gender, case and number were sound.** All 391 of A1's nouns carry the article, 373 a plural (the
    others are der Hunger, das Obst and the like), 389 a declension table, and every case table on the
    shelf runs Nominativ, Genitiv, Dativ, Akkusativ. The thirteen n-nouns (der Junge, der Herr, der Student)
    show des Jungen in that table and not in the Forms row. 68 of 91 adjectives carry a comparative.
11. **Verbs were sound.** A1's 156 verbs carry the infinitive, the participle, the auxiliary (123 haben,
    17 sein, 16 either), Präsens, Präteritum, Perfekt and the imperative with its Sie form; a separable verb
    is split (ich rufe an) and the nine reflexives carry their pronouns. Of the 466 verb forms their
    sentences mark, 8 are on no table (a zu-infinitive, a present participle, möchte). Nothing explains du
    against Sie, or when sein and when haben, beyond what the cards show.
12. **The reverse card was mostly sound.** No two notes of a deck share an English field (the generator's
    `not X` hints). 55 A1 notes share a first gloss, 6 of them hinted; A1 asks English → German with 2.6
    senses on average. A meaning names another German word on 2, 6, 21, 25, 21 and 12 cards, A1 to the
    phrases ("synonym of gerne").
13. **Example sentences are eight words at the median** (fifteen at most) at every level. Over A1's first
    fifty notes 44% of a card's sentence words had been met on arrival and 2 of 147 sentences could be
    read whole; 74% over the whole deck.
14. **B2, C1 and C2 are frequency bands, not graded lists**, as their descriptions say: the commonest words
    of a newspaper corpus beyond A1, A2 and B1, cut in three. No headword of any deck is also a card of a
    lower one. Against the subtitle list, the median rank of a deck's first 300 words is 356 (A1), 1,367
    (B1), 3,003 (B2), 15,089 (C1) and 30,962 (C2); 649 of B2's 3,000 are among the 5,000 commonest forms.

### What was built

- **Note ids pinned** (`german-ids.json`, 13,264 rows with the sounds deck), before anything moved: every
  German deck was numbered by position. Checked in a browser with the decks as shipped: a reader holding
  the old A1, B1 and phrases with 21 notes studied in BOTH directions took the three Updates and kept the
  same 42 ids on the same words with their schedules ("12 new cards"; "5 cards dropped from the list
  (kept here, with their progress)"; "11 cards dropped…"), the seven dropped notes among them staying on
  the device.
- **Goethe A2, built and committed**: 689 words between A1 and B1, with the generator repaired (the
  `.claude/goethe/` entry says what was wrong). The rule it was withheld under is kept: its `.gitignore`
  line is gone. Three of its cards were repaired in the record (meinen, weg, der Schweizer).
- **A German record** (`german-fixes.json`, applied by `german-fix.js` to every deck of card type
  `goethe`), with an order (`german-order.json`, `german-order.js`) and the pin. It sits beside
  `case-order.py`, which runs before it after a rebuild and which it never undoes: the record touches no
  table.
- **12 notes for A1** (ids 786 to 797): du and null, which nothing carded (meanings from the English
  Wiktionary via kaikki.org, sentences from Tatoeba, each named by id), and ten MOVED byte for byte from
  the phrases deck (guten Morgen, guten Tag, guten Abend, gute Nacht, auf Wiedersehen, wie geht's, es tut
  mir leid, vielen Dank, ich heiße, wie heißt du), each `dropDup`ped there with its row in `_retired`.
- **18 A1 cards repaired**: the ten of finding 4 (ihr/ihm/ihn is renamed ihr, its id kept), gut and bitte,
  and a "with the article" row on in, zu, an, bei, von and auf.
- **29 duplicates dropped**: 24 from A2 (A1's words spelled another way, gewesen as a form of sein) and 5
  from B1 that A1 or A2 carries ((ein) paar, die Mail, vorn, raus, wie viel(e)).
- **An order for A1**: 87 notes by hand — the courtesies, a first exchange, the subject pronouns, ten
  verbs, the question words, zero to ten, function words — then the frequency order with the days from
  note 151, the colours from 201, the numbers above ten from 251, the five sein phrases from 301, the
  months and the seasons from 351, and look-alikes forty apart. hallo is day one, danke and bitte day two,
  ja and nein day three, du and sein day four.
- **`German — Sounds and spelling`** (32 notes, one card each, card type `desound`): ten vowel spellings,
  seventeen consonant letters and groups, five rules. English comparisons are cells of Wikipedia's
  Help:IPA/Standard German (revision 1376653424), contexts and rules cells and sentences of "German
  orthography" (1381205306), the two stress rules sentences of "Standard German phonology" (1381175677);
  every example word is an A1 card with its speaker and the English Wiktionary's transcription.
- **The phrases tiered by reading level** (281 A1, 136 A2, 192 B1, 100 B2, 38 C1, 9 C2, 209 no deck) and
  their subtitle corrected; **the pace stated** in the A1, A2, phrases and sounds descriptions; **the
  counts a description states recounted** on every run.
- **CI**: `german-fix.js --check` and `build-german-sounds.js --check`.

### What was decided against, and why

- **Re-running the generator for A1 or B1.** A1 cannot be rebuilt byte for byte and its record is keyed to
  the committed headwords; `--level b1` would overwrite a deck the generator did not make.
- **Re-ordering A2 to C2.** 86% to 90% of a card's example words have been met on arrival.
- **Subdecks for the sets.** The app deals subdecks in parallel, a day apart.
- **A grammar deck** (du and Sie, sein or haben, the cases, word order). Nothing on the shelf can be quoted
  for a rule of grammar beyond what the cards show.
- **A genitive row on the n-nouns' Forms.** The declension table shows it; a row needs the generator's
  table read back, for thirteen cards.
- **Cards for mich, mir, uns, euch, ihm, ihn, ihnen.** They are in the pronoun table of every pronoun's
  card; du was the one subject pronoun missing.
- **Repairing the glosses that name another German word** above A1 (finding 12), and **reading every card
  of A2 to C2**: 85 cards, each wanting its own Wiktionary entry read.
- **`case-order.py --check` in CI**: it is Python, and the workflow's deck checks are Node steps.

### Limits to know about

- **The head's sentences are still long**: over the first fifty notes 45% of words met and 7 of 149
  sentences whole, against 44% and 2. Only the repaired cards were given short sentences.
- **A1 was not read card by card.** The first sixty cards and the head were; a noun or number whose
  spelling is also another word's form may carry the wrong sentences elsewhere (heißen did).
- **A2 was not read card by card either**: 24 of its cards have no sentence, and three wrong meanings were
  found by searching for telltale glosses.
- **A reader who already holds the phrases deck keeps the ten cards that moved** and meets them again in A1.
- **That the courtesies, du and null are A1 material is a judgement here**, not a citation; the A1
  description says the twelve are not the exam board's.
- **The sounds deck quotes three articles**: it has no card for the plain vowels, gives a final -ig as
  the article does (ç, or k in the south), and marks stress only through a word's transcription.
- **`check-goethe.js` does not finish**, on `main` or on the branch: it imports through the Studio and
  waits for a `.studio-deck` row that the page no longer shows within four minutes.
- **The whole shelf is now 13,232 notes: 2,647 days at the default pace, 7.3 years.**

## The Portuguese beginner pass (2026-11-16)

On request, the audit the Japanese, Mandarin, Spanish and Italian decks had been given: **what does a learner
with no Portuguese meet, in the order the shelf itself recommends** — CAPLE A1 to C2, then the phrases? Every
figure was measured on the seven decks as shipped that morning, at the language default of ten new cards a day
with both directions together, which is five words a day. The rules are in the `.claude/caple/` entry above
and in `.claude/decks/README.md`, "The Portuguese decks"; this section is the reasoning.

### What the audit found, by what it costs a beginner

1. **The courtesies and the commonest words were missing or years away.** A1 held no greeting. olá and
   obrigado were the ninth and tenth cards of B2 (day 400), sim the FIRST card of B2 (day 398, glossed
   "indeed"), quem and qual beside them, obrigada the second card of C2 (day 878, its three sentences the
   participle "obliged"); bom dia, boa tarde, boa noite, por favor, de nada, com licença and até logo were
   in the phrases, which the shelf lists after C2 (day 1,018 at the earliest). **e, que, the article o / a
   and the preposition a were cards of no deck**, nor was adeus. The A1 description said the Referencial's
   Funções "supply the greetings, the courtesy formulas and the closed classes": the generator's cascade
   treated them as scaffolding, and B2 and C2, which are filled by frequency, picked up what was left.
2. **51 cards taught a minor sense as the word's meaning, 7 of them in A1.** `build_deck.py`'s `sense_rank`
   scores a sense tagged Portugal below zero (the rule that keeps o comboio a train) and the card keeps
   only the best-ranked senses, so a word with an ordinary untagged meaning and a regional extra showed the
   extra alone: o tio "a posh, usually snobby, person", a carta "driver's license", saber "to taste of",
   a mala "handbag", o casal "village; hamlet", gordo "of milk; whole" (A1); o pacote "ass", o chapéu "chip
   (a goal…)", o sítio "website" (A2); a ponte "long weekend", a pega "whore", o túnel "nutmeg" (B1); o
   bacalhau "handshake; vagina", o prego (B2). Counted against the English Wiktionary's own entries
   (kaikki.org, every headword of the six levels): 7, 10, 16, 9, 8 and 1.
3. **A further two dozen A1 cards were not what they said.** Read one by one against Wiktionary: o rádio
   "radium", a água "a combination of water and other substance(s)", correr "to run (a program)", quanto
   the preposition "as", tu "second-person singular prepositional pronoun" (a sense tagged Brazil), nos
   glossed "we", lhe, vos and me by their grammatical descriptions, daí by its two Brazil-tagged senses,
   a rapariga carrying the Brazilian derogatory sense, dezasseis and dezassete glossed "European Portuguese
   standard spelling of dezesseis"; five cards filed as another word over three sentences of the word meant
   (animal the adjective, computador "computing", tamanho "very large", o forte "fortress", quarto "fourth"
   over the bedroom, a cima "summit" over em cima de); and five cards that were only a form of another (o
   anos beside o ano, a essa "catafalque" beside esse / essa, a senhora, a menina, nossa "oh my God!", a
   sense tagged Brazil, beside nosso).
4. **Nothing said how a letter is read**, and European Portuguese is the Romance language furthest from its
   spelling: 195 of A1's 491 headwords contain a spelling that has not its English value (ã, ão, a nasal
   -m, lh, nh, ç, ch, x, rr, j, s between vowels, c or g before e and i, qu, a silent h), 49 carry a written
   accent, and 199 end in the -e or -o that is not the full vowel.
5. **A1 was dealt by a subtitle frequency list, and the closed sets were in four decks.** Day one was não,
   de, um / uma, para and eu. ser was note 22, estar 61, poder 135, haver 208, querer 209, chamar-se 230,
   the list counting the infinitive and not quero. Zero to ten ran from note 3 to 423 and eleven to
   nineteen from 460 to 487; thirty to ninety were in B2 (days 449 to 542), cem in A2. Of the days A1 had
   sábado and domingo, B2 terça-feira, and the other four no deck; abril was the only month carded (B2); A1
   had verão alone of the seasons, B1 inverno. Over A1's first fifty notes 41% of the words in a card's
   example sentences had been met on arrival and 1 of 148 sentences could be read whole (65% and 61 of
   1,448 over the deck), chiefly because e, que, o and a were never met at all.
6. **Brazilian sentences on a European deck.** `examples.py` rejects a sentence for a Brazilian word or the
   gerund progressive, and says what it cannot fix. Not caught: the pronoun BEFORE the verb where Portugal
   puts it after (Eu me lembro, Ela se despiu, vamos nos atrasar) on about 3% of the sentences of every
   deck (45 on A1, 37 on A2, counted by a strict pattern and read), on the very cards whose tables teach
   chamo-me: all three sentences of apresentar-se and both of despir-se; and Brazilian spellings matched as
   forms — two of dezasseis's three sentences spell it dezesseis, all three of dezassete and of dezanove
   the Brazilian way, o facto bolds fato, não bolds num, para bolds pra, estar bolds tão. 35% of A1's
   sentences carry a positively European marker (tu forms, the pronoun after the verb, estar a + infinitive),
   11% to 8% from B1 up.
7. **The contractions were on four paradigm cards and no preposition.** 420 of A1's 1,448 sentences (29%)
   use do, da, no, na, ao, à, pelo, num or one of the rest; de, em and por carried no Forms row.
8. **Gender and number were sound, with one gap.** All 214 A1 nouns carry their article and 209 a plural
   (os pães, os papéis, os meses are shown); 30 of 47 adjectives are pairs with both plurals. The 17 with one
   form for both genders showed no plural, and they are the ones whose plural is not an added -s: difícil →
   difíceis, azul → azuis, jovem → jovens.
9. **Verbs were sound.** 132 A1 verbs carry the full table (six indicative tenses, three of the conjuntivo,
   both imperatives, the personal infinitive, você on the third-person rows; the European falámos). Of the
   390 verb forms their sentences mark, 28% are the infinitive, 25% the present, 17% the pretérito perfeito,
   and every one is a cell of the card's table. Nothing told ser from estar, said that Portugal says estar a
   + infinitive, or when tu, você and o senhor are used. The eleven reflexives stand beside their base verb
   with the same part-of-speech label, so lembrar-se and lembrar both asked "to remember".
10. **The reverse card was otherwise sound.** No two notes of a deck share an English field; the generator
    hints same-gloss pairs (2, 1, 2, 4, 10, 2 and 155 notes, A1 to the phrases). A1 asks English →
    Portuguese with every sense (1.9 on average, 25% of notes have three or more). The paradigm cards name
    their own answer on that front (ele, ela: "ele — he, it"), as the Italian pass found.
11. **The phrases deck.** Its two subdecks are what its description says (1,127 expressions, 215 proverbs,
    each by Tatoeba's count, 715 uncounted and alphabetical), but it is the last deck on the shelf while 157
    expressions and 9 proverbs were spelled entirely with A1's words; the app lists the two subdecks as two
    decks and deals them side by side, so a beginner who adds the deck is dealt o tempo voa and errar é
    humano beside não sei. Eight entries are not Portuguese or not European (buenas tardes, et al., cui bono,
    allahu akbar, coming out, mas, né).
12. **The counts were stale and the pace was stated nowhere.** A1's subtitle said 500 words over 491 notes
    and its description "497 of the 491 words"; B1 and C1 said 1,000 over 998 and 999; every "together come
    to" was the sum of the targets (5,100 for 5,086). A1 was 99 days, the six levels 1,018 days and the
    seven decks 3.5 years.
13. **C1 and C2 together (1,699) are smaller than B2 (1,400 + margin) by measurement, not by choice**: a
    level's pool is the Referencial's inventory less every word a lower deck teaches, and `caple_level.py`
    records the pools as 1,491 for B2, 1,054 for C1 and 741 for C2 — the upper levels describe what a speaker
    does with words the lower ones already gave. `select.py` refuses a level short of its target.

### What was built

- **Note ids pinned** (`portuguese-ids.json`, 6,428 rows seeded before anything moved; A1 and A2 were
  already not positional after the paradigm folds). Checked two ways. From the files, all seven decks
  against `main`: of 6,428 old ids 6,389 name the same word, 6 a recorded rename (animal → o animal), 33 are
  retired and none is reused; 6,217 notes are byte-identical in every field and the other 178 each have an
  entry in the record. In a browser: a reader holding the old A1 and B2 with sixteen notes scheduled in
  BOTH directions pressed Update on each and kept all 32 schedules on the same words, the notes the decks
  lost (a senhora, o anos, nossa; olá, obrigado, sim and terça-feira in B2) staying on the device.
- **A Portuguese record beside the paradigm one** (`portuguese-fixes.json`, applied by `portuguese-fix.js`
  after `paradigm-fix.js`, which this pass does not edit): `italian-fix.js`'s model with two additions,
  `exDrop` / `exAdd` for single sentences. It recounts every figure a description states.
- **48 notes for A1** (ids 501 to 548). 26 MOVED, byte for byte, from B2 (olá, obrigado, sim, quem, qual,
  terça-feira, abril, thirty to ninety), C2 (obrigada), A2 (cem), B1 (inverno) and the phrases (bom dia,
  boa tarde, boa noite, por favor, de nada, com licença, até logo, tudo bem, muito prazer), each taken out of
  its old deck by `dropDup`; 22 NEW (adeus, e, o / a, a, que, four days, eleven months, primavera, outono),
  with meanings from the English Wiktionary and three Tatoeba sentences each, named by id. Every added
  sentence says how it was judged: it carries a marker Portugal uses and Brazil does not (named: a tu form,
  the pronoun after the verb, estar a + infinitive, o meu, a European spelling), or it is neutral — no word,
  spelling or construction in it differs between the two. Tatoeba records no variety, so none is claimed to
  have been written in Portugal.
- **The meanings repaired, from Wiktionary**: the 7 Portugal-only cards of A1 and 31 of the 44 above it
  (the ordinary sense put before the card's own; 13 left where the tagged sense IS the word's ordinary
  meaning in Portugal, a camioneta "bus"), and the cards under 3 — five dropped as forms (`dropForm`), six
  renamed in place to the word their sentences were of, the pronouns glossed, ser and estar given the
  dictionary's own statement of the difference and estar the European progressive, tu and você their
  register, the eleven reflexives the generator's own label "verb, reflexive".
- **82 sentences taken off A1 and A2** (45 and 37: the pronoun before the verb, a Brazilian spelling, a
  bolded word that is not the headword), replaced where the card would have been left bare or the fault was
  the card's point (dezasseis, dezassete, catorze, apresentar-se, despir-se). dezanove has none left:
  Tatoeba's one European sentence is twenty words.
- **The contractions on the prepositions** (de, em, a, por: each form is its own Wiktionary entry,
  "contraction of de + o"; com: comigo, contigo, consigo, connosco) and **the plural on the 15 one-form
  adjectives**.
- **An order for A1** (`portuguese-order.json`): 79 notes by hand — the courtesies, a first exchange with
  the commonest function words, the subject pronouns, ten verbs, the question words, zero to ten — then the
  frequency order with the days from note 121 (day 25), the numbers above ten from 201, the months and the
  seasons from 301, and look-alikes forty apart. olá is day one; the courtesies take four days. Over the
  first fifty notes 12 of 139 sentences can now be read whole (45% of words met); over the deck 204 of 1,510
  (74%).
- **`Portuguese — Sounds and spelling`** (26 notes, one card each, card type `ptsound`, first on the shelf):
  the unstressed endings, ou and ei, the nasals, fifteen consonant letters and digraphs, six rules (the
  stress and when it is written, the acute and the circumflex, the grave, falamos / falámos). English
  comparisons are the cells of Wikipedia's Help:IPA/Portuguese (revision 1385653387, the EP half), sounds,
  contexts and rules the cells, notes and sentences of "Portuguese orthography" (1378741311); every example
  word is an A1 card with its speaker and the transcription Wiktionary gives it under the label Portugal
  (459 of A1's words have one).
- **The phrases tiered by reading level inside each subdeck** (Expressions 253 / 195 / 105 / 95 / 29 / 31
  and 409 no level; Proverbs 28 with A1's words), the description saying that the Expressions can begin
  beside A1 and the Proverbs are better left until B1.
- **The pace stated** in the A1, phrases and sounds descriptions, and the counts recounted in all seven.
- **CI**: `portuguese-fix.js --check` and `build-portuguese-sounds.js --check`.

### What was decided against, and why

- **Running the generator.** `run.py` fetches live sources: the kaikki dump was regenerated on 2026-10-30
  (610 MB) and Tatoeba's export on 2026-11-14, so a rebuild refreshes every meaning and sentence of the
  level it builds. The Referencial page still answers (2.9 MB), but `parse_referencial.py` records no hash
  or count of what it read, so whether it reads the page as it did cannot be told without running it.
  Nothing here needed it. The fault under 2 is one rule in `build_deck.py` (`sense_rank`: keep the first
  untagged sense beside a Portugal-tagged one) and is listed, not made: a rule change needs all six levels
  rebuilt and compared.
- **Folding the phrases' two subdecks into one list.** The app shows them as two decks of the language
  (`build-lang-decks.js`) and `check-caple.js` holds the deck to them; a reader who holds the deck would see
  their cards change subdeck. The tiers and the description do the work.
- **Re-ordering A2 to C2.** 77% to 88% of a card's example words have been met on arrival there.
- **Cards for desculpe, até amanhã, tchau and bem-vindo.** desculpe is not an entry of the English
  Wiktionary as an interjection: the verb desculpar stands among the courtesies with Desculpe! as its first
  sentence. até amanhã has no entry. tchau has one with no regional label, and whether a Lisbon learner
  should be taught that spelling could not be settled from the sources here.
- **Removing vulgar senses** a card already showed (a pega, o pacote, o bacalhau): they are now second or
  third, after the ordinary meaning.
- **A grammar deck** (the personal infinitive, the position of the pronoun, tu / você / o senhor). The verb
  tables show the first two; what could be quoted went onto the cards (ser, estar, você, o senhor).
- **Reverse-card hints**, a first-words deck, and subdecks for the sets: as in the Spanish and Italian passes.

### Limits to know about

- **The A1 cards were read one by one against Wiktionary; A2 to C2 were not.** Above A1 only the
  Portugal-only fault was counted and repaired. A card filed as the wrong word (finding 3) may stand there.
- **Brazilian sentences were taken off A1 and A2 only**: B1 to the phrases keep about 3% with the pronoun
  before the verb (about 95, 91, 42, 21 and 34 by a looser pattern).
- **The paradigm cards still name their forms in the meaning** (ele, ela: "ele — he, it"; eles, elas;
  algum, alguma), which shows the answer on the front of the English → Portuguese card. The repair is one
  entry each in the shared `paradigm-fixes.json` (the meanings without the forms, the forms in the Forms
  row), which this pass does not edit.
- **A reader who already holds a higher deck keeps the card that moved** and meets it again in A1.
- **That the courtesies, the numbers, the days, the months and the seasons are A1 material is a judgement
  here**; the A1 description says they were added.
- **A month carries an article** (o janeiro), as the generator writes every noun and as B2's o abril did.
- **The sounds deck quotes two pages.** It has no row for õe or gu (no A1 headword shows them), takes its
  English comparisons as the page gives them (one is General American: atom), and its speaker is the
  device's pt-PT voice.
- **`check-caple.js`'s browser half does not finish**, on `main` or on the branch: it imports the deck
  through `#studio` and waits for an element that no longer appears. Its file half passes on all seven
  decks; one probe was updated (por favor is now A1's).

## The Indonesian beginner pass (2026-11-19)

On request, the audit the Japanese, Mandarin, Spanish, Italian, German and Portuguese decks had been given:
**what does a learner with no Indonesian meet, in the order the shelf itself recommends** — UKBI 1 to UKBI
7, then the phrases? Every figure was measured on the eight decks as shipped that morning, at the language
default of ten new cards a day with both directions together, which is five words a day. The rules are in
the `.claude/ukbi/` entry above and in `.claude/decks/README.md`; this section is the reasoning.

### What the audit found, by what it costs a beginner

1. **The courtesies were weeks in, and UKBI 1 was dealt by a subtitle frequency list.** Day one was aku,
   yang, tidak, ini, itu. halo was note 238 (day 48), terima kasih 275 (day 55), sama-sama 430 (day 86),
   apa kabar 436 (day 88), selamat pagi 441 (day 89), selamat sore 492 (day 99); maaf 101 (day 21), tolong
   159, permisi 313. All of them WERE carded, two-word phrases included (19 of the 500 headwords were
   phrases). Three were not in UKBI 1 at all: selamat jalan and selamat makan stood in the phrases deck,
   last on the shelf (notes 66 and 67, day 1,964), and tidak apa-apa in UKBI 3 (note 383, day 327). The
   English Wiktionary has no entry for nama saya or siapa nama Anda, so neither was a card anywhere.
2. **The closed sets were scattered.** nol to sepuluh ran from note 56 (satu) to 474 (nol), sebelas was 495;
   the days of the week 463 to 500; the months 461 to 493; the colours 349 to 471. The pronouns: aku 1, dia
   7, kita 11, mereka 17, Anda 18, saya 21, kami 23, kamu 30, kalian 52, ia 127, beliau 451. The question
   words: apa 10, bagaimana 44, siapa 61, kenapa 69, mengapa 116, di mana 121, berapa 216, kapan 287, ke
   mana 292, and dari mana and yang mana in UKBI 2 (notes 382 and 373). aku before saya is a frequency
   accident (2,051,910 subtitle occurrences), not a teaching choice.
3. **Nothing said how a letter is read.** Of UKBI 1's 500 headwords 194 contain e, which is /ə/, /e/ or /ɛ/
   with nothing to mark which; 15 contain c, 53 ng and 10 ngg, 7 ny, 24 end in k, 1 has kh and none sy;
   255 contain at least one. No deck and no description mentioned any of it, or where the stress falls.
4. **Twenty-two cards of UKBI 1's head were not what they said, or could not be told apart backwards.** ini opened
   on "only, just"; bisa on "venom"; dia carried "to fold lontar leaves"; dan a judo rank and a sentence
   about a man called Dan; tak two nouns; saat a Turkish sentence (Saat masada, "The watch is on the
   table"); tahu's first sentence was "Give me tofu!"; seperti's three sentences were all of sepertinya;
   dalam lacked "in" and selamat lacked the adjective that selamat pagi is made with. kamu and Anda had
   the same English but for a hyphen, and aku and saya the same first line: the dictionary tags them
   informal, formal, informal and polite, and the cards did not say so. 24 notes shared a first gloss in
   12 groups, 4 of them hinted (the generator labels only wholly identical English sides); a card asks
   English → Indonesian with 2.15 senses on average; 17 fronts contained their own answer, 11 of them
   loanwords that are the same word in English (hotel, bus).
5. **The affix family was on fewer cards than the description implied.** 67 of 500 cards carried a Forms
   row. Of the 27 meN- verbs that are headwords, 15 showed their root; of the 11 ber- verbs, none; of the 4
   ter- words, none; menemukan and terjadi were labelled their own root, and menulis — the description's
   own example — showed no root. The rows that exist show every change of meN- (me- before l, mem- before
   b and before a dropped p, men- before c, d, j and a dropped t, meng- before a vowel, h and a dropped k)
   except meny- before a dropped s, and nothing says it is one prefix. 198 of the 1,430 forms the example
   sentences mark carry -ku, -mu or -nya, which no card shows or explains. 19 pairs of root and derived
   word were both cards, a median of 93 notes apart, 4 with the derived word first. Reduplication: four
   headwords (benar-benar, laki-laki, hati-hati, sama-sama) and eight plural cells (orang-orang),
   unexplained.
6. **The grammar a card can show was there and not together.** sudah 27, akan 9, pernah 60, telah 63, masih
   89, sedang 105, belum 137; tidak 3, bukan 42, jangan 45. orang carries its classifier sense, sebuah was
   117, buah 375, ekor is UKBI 2. Nothing anywhere explained tidak against bukan, the aspect words, a
   classifier or -nya.
7. **kau was on no card and in 163 example sentences** (18 of UKBI 1's): the generator drops a sense the
   dictionary tags regional. bilang (tagged colloquial) is on none either, in 19 sentences. The colloquial
   words the deck promises not to teach are rare in its sentences: 10 of UKBI 1's 1,430 (0.7%), and under
   1% at every level.
8. **No description said where to start, what the pace is, or how long the shelf is.** UKBI 1 said it was
   "the lowest of the seven"; no deck said "start here" or named the next. UKBI 1 was 100 days, UKBI 3
   began on day 251, and the eight decks were 9,978 notes: 1,996 days, 5.5 years.
9. **Every description overstated its sentences.** "Three apiece for 494" at UKBI 1 was 434; 703 was 636,
   814 was 771, 779 was 744, 382 was 360, 174 was 163, 28 was 26, and the phrases' 4 was 3 (a pass over the
   shelf took repeated sentences off the cards after the generator had written the figure). The cards
   showing a passive were 61, 65, 56, 26 and 3 at levels 2, 3, 4, 6 and 7, for 62, 71, 57, 29 and 4.
10. **The phrases were not in the order of their level.** Their order is how often two corpora have them,
    then the alphabet. 37 of the 228 are written only with words and forms UKBI 1 cards show, at median
    positions 37 of 84, 53 of 111 and 25 of 33; 49 contain a word no deck cards.
11. **The example sentences are short and mostly readable.** Three words at the median in UKBI 1, rising to
    eight at UKBI 6. In the order the cards arrive, counting an affixed form as met only if a card shows
    it, 68% of a sentence's words had been met at UKBI 1, 75% at UKBI 2, 78% at UKBI 3 and 80 to 85% above;
    over UKBI 1's first fifty notes it was 51%, with 10 of 144 sentences readable whole.
12. **The levels are cleanly cut.** No headword of any level is a card of a lower one, or a form a lower
    card shows. By the dictionary's own etymologies 6, 37, 53, 106, 149 and 137 headwords of levels 2 to 7
    are derived from a lower level's headword. Against the subtitle list the generator uses, the median
    rank of a level's first 300 words is 169, 595, 1,543, 3,416, 7,190, 14,616 and 33,625. The sizes (500,
    750, 1,000, 1,500, 2,000, 2,500, 1,500) are 100 to 500 days each; level 7's own description says why it
    is smaller, in words that read correctly ("a fact about the sources rather than about the predicate").
13. **The generator cannot reproduce a deck.** With its five sources fetched fresh (178 MB: kaikki 70 MB,
    Tatoeba 112 MB, the frequency list and Global Voices 2 MB), `run.py --level 1 --no-fetch` into a scratch
    copy gave the same 500 headwords with 29 in another position, 76 with other sentences, 14 with other
    meanings and 3 with another Forms row. "Leaves levels 1–5 byte-identical" in the entry above is a
    sentence about FILE NAMES (only level 6's had a space) with the corpora of that day.

### What was built

- **Note ids pinned** (`indonesian-ids.json`, 9,978 rows, 10,000 with the sounds deck and kau), before
  anything moved: all eight decks were numbered by position and none had a pin. Checked in a browser with
  the decks as shipped: a reader holding the old UKBI 1, UKBI 2, UKBI 3 and phrases with 20 notes studied
  in BOTH directions took the four Updates and kept the same 40 ids on the same words with their schedules
  ("6 new cards, 68 cards corrected"; "2 cards dropped from the list (kept here, with their progress)";
  "1 card dropped…"; "2 cards dropped…"), the five dropped notes staying on the device.
- **An Indonesian record** (`indonesian-fixes.json`, applied by `indonesian-fix.js` to every deck of card
  type `ukbi`), with an order (`indonesian-order.json`, `indonesian-order.js`) and the pin. Every fix is a
  hand edit of this kind; nothing was rebuilt and the generator is untouched.
- **6 notes for UKBI 1** (ids 501 to 506): kau, new (the dictionary's meaning with its own label "poetic,
  regional", three Tatoeba sentences), and five MOVED byte for byte — tidak apa-apa from UKBI 3, dari mana
  and yang mana from UKBI 2, selamat jalan and selamat makan from the phrases — each `dropDup`ped where it
  was, with its row in `_retired`. No headword is carded twice on the shelf.
- **68 UKBI 1 cards repaired**: the register in brackets as the dictionary tags it on aku, saya, kamu, Anda,
  kenapa and beliau; a first sense or a homograph put right on ini, dia, dan, bisa, tak, halo, dalam,
  selamat, permisi, sedang, lagi and silakan (the last two are cuts, said to be); a sentence replaced on
  aku, dan, sudah, tahu, saat and seperti, and Nama saya Tom and Siapa nama Anda? put on nama; a root, and
  the affix as the dictionary writes it (meng- -kan, ber-, ter-, ke- -an, -an), on 27 cards whose etymology
  or head line names one; and the generator's own "not …" label on the 18 notes of nine pairs that share a
  first meaning (ingin and mau, juga and pun).
- **An order for UKBI 1**: 105 notes by hand — the courtesies, the parts of the day, I and you in both
  registers, a first exchange, here and there, the commonest verbs, the aspect words and the negations, the
  question words, nol to sepuluh, the first function words — then the frequency order, with the numbers
  above ten from note 151, the days of the week from 201, the colours from 251 and the months from 301,
  and no derived word before its root. halo and terima kasih are day one, selamat pagi and apa kabar day
  two, saya, aku, Anda and kamu day five. Over the first fifty notes 57% of sentence words have been met
  and 27 of 133 sentences can be read whole (51% and 10 of 144).
- **`Indonesian — Sounds and spelling`** (21 notes, one card each, card type `idsound`): the five vowels,
  ai and au, nine consonant letters and pairs (c, g, h, k, kh, ng, ny, r, v), and five rules — the stress,
  di and ke apart or joined, the word written twice, how meng- changes with its root, and -ku, -mu, -nya.
  English comparisons and notes are cells of Wikipedia's Help:IPA/Indonesian and Malay (revision
  1334069601); the rules are sentences of "Indonesian orthography" (1384102587), "Malay phonology"
  (1379837430, the nasal assimilation) and "Indonesian language" (1385665763, the two e's and the stress);
  every example word is a UKBI 1 card with its speaker and the English Wiktionary's transcription, and the
  meng- card's pairs are read off the Forms rows of eight UKBI 1 cards.
- **The phrases dealt by reading level** inside each subdeck (36 of the 226 written with UKBI 1's words
  first, the 49 with a word on no card last).
- **A lead on every description**, its figures tokens filled on each run: UKBI 1 says start here, the
  order, the pace, the shelf's length, and what the cards show of register, negation, aspect and affixes;
  UKBI 2 to 7 say which level they are, the day they begin and that UKBI 1 is the place to start; the
  phrases say they are last and how they are ordered. **The counts a description states are recounted on
  every run**, which corrected the figures of finding 9.
- **CI**: `indonesian-fix.js --check`, `indonesian-order.js --check` and
  `build-indonesian-sounds.js --check`. `check-ukbi.js` and `check-phrases.js` were brought up to the
  decks (their header notes say what changed).

### What was decided against, and why

- **Re-running the generator**, for any level. It cannot reproduce a deck (finding 13), and each level
  reads the shipped decks below it: a rebuilt UKBI 2 or 3 would now leave out the three words that moved
  down and fill itself with other words, unpinned.
- **Re-cutting the levels or their sizes.** The gradient is steady (finding 11 and 12) and a beginner can
  take the step from 1 to 2 to 3; what was missing was saying how long each is.
- **Re-ordering UKBI 2 to 7.** 75% to 85% of a card's sentence words have been met on arrival.
- **Subdecks for the sets.** The app deals subdecks in parallel, a day apart.
- **A grammar deck.** Nothing on the shelf can be quoted for tidak against bukan, the aspect words or the
  classifiers beyond what the cards show, so the UKBI 1 description points at the cards and says no more.
  The two rules of word-building that ARE quoted (meng-, the enclitics) are cards of the sounds deck.
- **Cards for bilang, engkau, nggak and the other colloquial words.** The deck says it teaches the standard
  language, and the dictionary tags them colloquial or regional; kau is the one exception, for its 163
  sentences, with the dictionary's label on the card.
- **Cards for nama saya and siapa nama Anda.** The dictionary has no entry to take a meaning from; they are
  the first two sentences of nama's card.
- **Roots on bertanya, berdiri and mencoba**, whose entries give no etymology, and **on the affixed words
  of UKBI 2 to 7** (89, 84, 78, 80, 71 and 15 rows as shipped): each wants its own entry read.
- **Hints above UKBI 1** (31, 24, 52, 55, 105 and 28 notes share a first gloss at levels 2 to 7), and
  repairing glosses such as berkata's "to be in a state of saying".
- **Moving more phrasebook lines into UKBI 1** (saya tersesat, panggil polisi, apakah Anda berbicara
  bahasa Inggris): they need words UKBI 1 does not card, and now stand first in the phrases deck.
- **Cards for j, y, w and the other letters read as in English**, and for sy and z, which no UKBI 1
  headword contains.

### Limits to know about

- **UKBI 1 was not read card by card.** The first 75 cards of the old order and the 105 of the head were;
  a wrong first sense or a foreign sentence may stand elsewhere (saat's did).
- **A reader who already holds UKBI 2, UKBI 3 or the phrases keeps the five cards that moved** and meets
  them again in UKBI 1.
- **That the courtesies and kau are level 1 material is a judgement here**, not a citation; UKBI publishes
  no word list, and the description says the six are not the generator's.
- **Register is shown only where the dictionary tags a sense**: ia, dia and tak carry no tag there and none
  on the card.
- **The ng card's second row** sets the page's cells for ŋ and ɡ side by side; no source table has a row
  for ngg. The transcriptions are the English Wiktionary's narrow ones, which mark unreleased stops; three
  example words have none there (di sini, hati-hati, dirimu).
- **`check-ukbi.js`, `check-phrases.js` and `check-combined.js` import through the Studio** and are not
  CI steps; what was run of them, and what was not, is in the pull request.
- **The whole shelf is now 9,979 notes: 1,998 days at the default pace, 5.5 years.**

## The Arabic beginner pass (2026-11-19)

On request, the audit the Japanese, Mandarin, Spanish, Italian, German and Portuguese decks had been given:
**what does a learner with no Arabic and no Arabic script meet, in the order the shelf itself recommends** —
Alphabet, A1, A2, B1, B2, C1, then the phrases? Every figure was measured on the seven decks as shipped that
morning, at the language default of ten new cards a day with both directions together, which is five words a
day. The rules are in `docs/arabic-decks-plan.md` §7 and the headers of the scripts in `.claude/arabic/`;

## The French beginner pass (2026-11-16)

On request, the same audit the Spanish decks had been given the day before: **what does a learner with no
French meet, in the order the shelf itself recommends** — A1 to C2, then the phrases? Every figure was
measured on the seven decks as shipped that morning, at the language default of ten new cards a day with
both directions together, which is five words a day. The rules are in the `.claude/delf/` entry above;
this section is the reasoning.

### What the audit found, by what it costs a beginner

1. **The alphabet deck stopped at the letters, and A1 cannot be read with letters alone.** Its 31 notes
   were the 28 letters and ء ة ى; its description said the short vowels "are not cards here". Every A1
   headword is fully vowelled: of the 500, 453 carry a fatḥa, 199 a sukūn, 183 a kasra, 74 a ḍamma, 64 a
   shadda and 20 a tanwīn (17 ـً, 3 ـٍ); 126 spell a long ā, 53 a long ī, 17 a long ū; 74 write a hamza on
   a carrier (أ 59, إ 4, ؤ 2, ئ 9) and 3 a madda; 20 carry the article, before a sun letter (السَّبْت) or a moon
   letter (الْيَوْمَ), 18 begin with a hamzat al-waṣl, 15 hold a lām-alif, 8 a
   dagger alif, and 312 have one of the six one-sided letters inside the word. None of it had a card.
   261 headwords contain ع ح خ غ ق or an emphatic.
2. **Nothing on an alphabet card was sourced** (`alphabet.py`: "hand-written, no sources read"). What it
   claimed that no page here supports: ض as "the sound Arabic is named for, 'the language of the ḍād'"; ع as
   "a voiced squeeze of the throat muscles" and ح as "pushed from deep in the throat" (Help:IPA/Arabic says
   "no equivalent in English" and "hello, but pronounced in the back of the throat"); ص "darkens the vowels
   beside it"; ه "said even at the end of a word"; ى "a yāʔ that has lost its dots"; ة said t "when a word
   follows it closely" (the page: only with a case ending or in the construct state); ر "as in Spanish pero"
   (the page has perro); and every English key word (bed, ten, dog, kite, lamp, moon …), which were not the
   page's (bee, stop, dash, scape, lease, me).
3. **The courtesies were scattered through A1 by a subtitle count, or last on the shelf.** السلام عليكم was
   note 2, but مَرْحَبًا was note 83 (day 17), شُكْرًا 78 (day 16), نَعَمْ 46, آسِف 92, أَهْلًا 240 (day 48) and
   عَفْوًا 399 (day 80). The replies to good morning and good evening, شكرا جزيلا, إلى اللقاء and تشرفنا were in
   the phrases deck: day 708 at the earliest. "My name is" and "what is your name?" were cards of no deck;
   neither are لو سمحت, بخير or تفضل, which the English Wiktionary does not have as entries. من فضلك and
   كيف حالك gave the form said to a man and no other.
4. **A1's order after its eleven greetings was the frequency list**: note 12 was أَنَّ "that", then لَا,
   كَانَ, هٰذَا, فِي. One to ten ran from note 86 to 422 and zero was 475; the days from 352 to 488; the
   colours from 276 to 448; the eight subject pronouns from 18 to 224; the ten question words from 20 to 203;
   the twelve commonest verbs lay between 14 and 261 (ate, drank, wrote and read at 181 to 261). **No deck carded a month**, though A1's description lists "time, days and months".
5. **The example sentences are short and almost all unvowelled, and nothing said so.** Three tokens at the
   median in A1 and A2, four above; 50 of A1's 1,449 are fully vowelled (3.5%) and 361 carry any mark.
   Counted the generator's way with the pronoun suffixes also split off: 67.3% of the words in a card's
   sentences had been met on arrival in A1 (394 sentences whole; 51.5% and 13 of 126 over the first fifty
   notes); a reader who has finished A1 has met 48.0% of A2's sentence words, and in the order the cards
   arrive 81% to 87% from A2 to C1. 9% to 13% of tokens are a form of no card of any level (توم 25 times).
6. **Verbs lacked the imperative; numbers showed nothing.** All 82 A1 verbs carry the past and present of
   eight persons, and 81 the present stem (so كَتَبَ يَكْتُبُ against جَلَسَ يَجْلِسُ is on the card), the verbal
   noun and the form I–X. No root, no participle, no jussive or subjunctive, no dual or feminine plural
   person. Of the 244 verb forms A1's sentences mark, 36 were not on the card: imperatives and jussives
   (قُمْ, خُذْ, لَا تَنْسَ), verbal nouns with the article, and seven that were another word. The twenty
   numbers had an empty Forms row; the rule that three to ten take the opposite gender was nowhere.
7. **Ten A1 sentences were wrong or unsuited.** Under أَنَّ: an insult, a sentence of أَنْ and one of
   كَأَنَّ. A suicide, an insult and a sexual line on three more cards. نَسِيَ "to forget" showed tennis
   (التنس), صَارَ victory (النصر), بَاعَ "he followed" (تَبِعَ).
8. **Six romanisations disagreed with their card.** The scheme itself is one scheme (Wiktionary's) in the
   alphabet and all six word decks: 55 of 3,664 Roman fields differ from what the pipeline's own rules give
   for the printed vowels, and 49 of those are a loanword's o or e (dōlār) or a hyphen. The six: three
   greetings romanised at a pause (ṣabāḥ al-ḵayr) under a headword printed with its endings (صَبَاحُ
   الْخَيْرِ); kayfa ḥāluka? with the entry's question mark; دَجَاج reading "basilectal" and وِلَادَة قَيْصَرِيَّة
   "t". Single words are printed and romanised at a pause throughout; only the greetings carry endings.
9. **"A re-run is byte-identical" was not true of a fresh fetch.** Rebuilt on 2026-11-19 from 936 MB of
   newly fetched sources, five decks reproduced and A2 (two cards) and B1 (one) did not: Tatoeba's weekly
   export had gained three sentences.
10. **Every id was positional and nothing was pinned**, in all seven decks.
11. **The phrases were ordered by a count that is mostly zero.** Their order was how many Tatoeba sentences
    contain the expression; 138 of the 164 have none, so most of each subdeck was alphabetical. 20 are
    spelled with A1's words and forms alone. No expression is carded twice between a level and the
    phrases: 14 phrases name God, three A1 cards and one A2 card do, and none is the same formula.
12. **The reverse card was sound.** No two notes of a deck share an English field; 17 groups (36 notes) in
    A1 share a first gloss and every one is told apart in brackets ("this (masculine)", "uncle (father's
    brother)"); A1 asks with 1.09 senses on average; no English field names its own answer (five across the
    shelf name ANOTHER Arabic word).
13. **Gender and number were mostly sound**: 226 of A1's 247 nouns show a gender and 196 a plural (the
    others are mass nouns and names of days); 59 of 61 adjectives a feminine, 57 a plural, 39 an elative.
    No card shows a dual or a definite form, and neither the feminine-singular agreement of non-human
    plurals nor the construct state is explained anywhere.
14. **The levels are what their descriptions say**, a written inventory dealt by subtitle count. No
    headword is a card of a lower deck; 15, 25, 40 and 15 (A2 to C1) are the same letters as a lower
    headword and a different word (عَلِمَ, عَلَّمَ), and 43, 102, 148 and 100 stand in a lower word's Wiktionary
    table as its verbal noun or participle — derived words, not duplicates. The median subtitle rank of a
    level's first 300 words is 443, 1,249, 3,598, 7,051 and 17,809. The steps are 500, 600, 800, 900, 700,
    and C1 does end the shelf: 430 of its 700 cards have no sentence. No dialect word was found: the
    inventories are written MSA and the subtitle list only orders them.
15. **The pace was stated nowhere**: the alphabet 7 days, A1 100, B1 reached on day 228, the shelf 721.

### What was built

- **Note ids pinned** (`arabic-ids.json`, 3,695 rows seeded; 3,744 now, and 5 retired), before anything
  moved, and APPLIED. Checked in a browser with the decks as shipped: a reader holding the old Alphabet, A1
  and phrases with 20 notes studied in BOTH directions took the three Updates ("23 new cards · 31 cards
  corrected"; "19 new cards · 106 cards corrected"; "5 cards dropped from the list (kept here, with their
  progress)"); all 695 old note ids carry the same letter or word, all 40 schedules are untouched, and the
  five notes the phrases lost are still on the device.
- **The corpus pinned** (`examples.TATOEBA_MAX`): no Arabic sentence above id 14111746 is read, and all seven
  decks rebuild byte for byte from a fresh fetch. Proved again after every generator change: the generator,
  then `arabic-fix.js` and `build-arabic-alphabet.js`, leave `git status` clean.
- **Generator fixes** (they belong to every level and every level reproduces): the imperative as a third
  block of all 778 verb tables; three to ten show both genders (Wiktionary's "masculine" beside the
  headword); nine pronouns show their suffix (أَنَا: ـِي، ـنِي); من فضلك and كيف حالك show the form said to a
  woman (Wiktionary's second headword); the six romanisations, by `ar.translit`; ten refusals, which the
  generator replaced with its next sentence.
- **An Arabic record** (`arabic-fixes.json`, `arabic-fix.js`, by card type `arabic`): 31 inserts, 5 drops,
  the descriptions. **A1 gains 19 notes** (ids 501–519): five MOVED byte for byte from the phrases (the two
  replies, شكرا جزيلا, إلى اللقاء, تشرفنا; `dropDup` there, their rows in `_retired`), اِسْمِي and مَا اسْمُكَ
  (Wiktionary's phrase entries, sentences from Tatoeba by id), and the twelve months in the names used in
  Egypt, Sudan and Yemen. **A2 gains the twelve used in Iraq and the Levant** (601–612; Tatoeba has a
  sentence for four). A new card is a record and not an inventory line because an A1 line competes in every
  level above it: `مارس` would have split B1's مَارَسَ and taken its sentences.
- **An order for A1** (`arabic-order.js`): 79 notes by hand, named by pinned number — greetings and replies,
  thanks, please, sorry, yes and no, a first exchange of names, the pronouns, this and that, the question
  words, seven little words, twelve verbs, zero to ten — then the frequency order with the numbers above
  ten, the days after يَوْم, the months after شَهْر and the colours each together, and look-alikes forty
  apart. مَرْحَبًا is day one, شُكْرًا day two, please, sorry and yes day three, "my name is" day five; أَنَّ is
  note 80.
- **The alphabet deck rebuilt from quotations** (`alphabet_table.py`, `build-arabic-alphabet.js`): 54 notes,
  101 cards — the 31 letters (each keeps its id), 16 signs (two cards each) and 7 rules (one card each, card
  type `ar-rule`). Every sound is the IPA value and "English approximation" cell of Help:IPA/Arabic
  (revision 1380899154); shapes, names' spellings, joining, hamza, vowel signs, nunation, gemination, sukūn
  and dagger alif are cells and sentences of "Arabic alphabet" (1386233872); the article's rule and lists
  are "Sun and moon letters" (1378024909). The script refuses a sentence that is not in the revision word
  for word. Names are vowelled as Wiktionary vowels them and romanised by `ar.translit`; every example is an
  A1 card. It is dealt signs-first: direction, the three short vowels and the sukūn, then the letters.
- **The phrases by reading level**, each subdeck: 14 that an A1 card spells, then 9, 10, 6, 5, and 115 that
  use a word no level cards; its description said the old order and now says this one.
- **The pace stated** in all seven descriptions and recounted on every run, with every other figure a
  description states. **CI**: `arabic-fix.js --check`, `arabic-order.js --check`,
  `build-arabic-alphabet.js --check`.

### What was decided against, and why

- **Adding words through the inventory.** It re-deals the levels above (see the record, above).
- **Re-ordering A2 to C1.** 81% to 87% of a card's sentence words have been met on arrival.
- **The root on a card.** Wiktionary names one for 43 of A1's 82 verbs and 66 of 240 nouns: a row on half
  the cards.
- **The jussive and subjunctive, the participles, the dual and feminine plural persons.** The table would
  double; the imperative was the form the sentences used and the card lacked.
- **A dual or a definite form on every noun.** Both are regular, and the article has two rule cards.
- **A grammar deck** (the construct state, agreement of non-human plurals, negation with لم and لن). One
  rule could be quoted where a card shows the forms it is about — the polarity of three to ten, in A1's
  description — and the rest would be explanation with no card under it.
- **Cards for the attached pronouns.** They are a Forms row on the pronoun they belong to.
- **أَنْتُمَا and أَنْتُنَّ.** A2 has هُمَا and B1 هُنَّ; the verb tables show eight persons and these are not
  among them.
- **Vowelling the sentences.** No source here vowels a Tatoeba sentence, and a vowelling is never typed. The
  alphabet's last card says, in Wikipedia's words, why bare text can be read more than one way.
- **Subdecks for the sets.** The app deals subdecks in parallel, a day apart.
- **A C2 deck.** The plan's §6 stands: Wiktionary and Tatoeba run dry at C1.

### Limits to know about

- **The new order costs the first sentences.** Over A1's first fifty notes 44.4% of a sentence's words have
  been met on arrival and 6 of 114 sentences can be read whole, against 51.5% and 13 of 126: the frequency
  list put the commonest little words first, and those are what a sentence is made of. Over the whole deck
  65.9% against 67.3%. The courtesies arrive on days 1 to 5 instead of 16 to 80; that was the trade.
- **That the courtesies, the two name phrases and the months are A1 material is a judgement here**; A1's
  description names the nineteen.
- **لو سمحت, بخير, تفضل and "I am fine" are still on no card**: Wiktionary has no usable entry and nothing
  is vowelled by hand.
- **Wikipedia's "widely regarded as standard" for the Egyptian month names carries a citation-needed tag**
  in the revision quoted (1351495669); the description quotes it as Wikipedia's.
- **The moved replies are printed without case endings** (صَبَاح النُّور beside A1's صَبَاحُ الْخَيْرِ): they
  moved byte for byte. كُرَة الْقَدَمِ keeps Wiktionary's kurat al-qadam.
- **ثَمَانِيَة shows no second gender** (Wiktionary lists none), nor do one and two, which agree normally.
- **A1 was not read card by card.** The ten sentences were found by searching for telltale English and for
  marked forms that were not on the card; a homograph with a word outside the deck may stand elsewhere.
- **The alphabet quotes three pages**: a quoted sentence keeps their ALA-LC romanisation (fatḥah, ʾalif)
  beside the decks' own (fatḥa, ʔalif); ـٌ has no example, no A1 headword carrying one; the comparisons are
  the page's (one is "RP dawn"); ة and the sukūn have a description and no English comparison.
- **A reader who already holds the phrases deck keeps the five cards that moved** and meets them again in A1.
- **`alphabet_table.py --check` and `arabic_insert.py` need the cache** and are not CI steps.
- **`render-arabic.js` does run** (the Studio import other languages' checkers stall on finishes here): `a1`
  and `alphabet` pass, the second after its loop was taught that the alphabet now opens with cards that have
  no shapes row. `b1` to `c1` were not rendered; their only change is the imperative block A1's card shows.
- **The whole shelf is 3,744 notes: 732 days at the default pace, about two years**; A1 ends on day 115 and
  B1 begins on day 239.

## The Bengali beginner pass (2026-11-19)

On request, the audit the Japanese, Mandarin, Spanish, Italian, German and Portuguese decks had been given:
**what does a learner with no Bengali and no Bengali script meet, in the order the shelf itself
recommends** — the Alphabet, A1, A2, B1, B2, C1, then the phrases? Every figure was measured on the seven
decks as shipped at commit `2b3cf5c`, at the language default of ten new cards a day with both directions
together, which is five words a day. The rules are in the `.claude/bengali/` entry above and in
`.claude/decks/README.md`; this section is the reasoning.

**The generator was proved first.** One fetch (five files, about 68 MB over the wire, 156 MB unpacked:
kaikki's Bengali, the subtitle list, three Tatoeba exports) and then all six levels and the alphabet
rebuilt: all seven files came back byte for byte. So a change to a card's content went into the generator,
and after every change the whole rebuild was run twice and compared. `.claude/bengali/` imports nothing
from `.claude/hindi/` and the reverse; the one shared file it calls, `.claude/dedupe-glosses.py`, was not
touched.

### What the audit found, by what it costs a beginner

1. **The romanisation under every word is a transliteration, and a third of the time it does not give the
   sound.** It is Wiktionary's own scheme (neither ISO 15919, which would write করা `karā`, nor the Library
   of Congress table), mixed with its editors' phonetic respellings. Wiktionary also gives an IPA
   transcription for 477 of A1's 500 headwords, so the two could be compared: on 157 of the 477 (33%) the
   Roman field does not say what the IPA says — 121 write [ɔ] as a plain o (বলা `bola` /bɔla/, কথা `kotha`
   /kɔt̪ʰa/, while করা is `kôra`), 37 carry the glide letters ẇ or ẏ (হওয়া `hoōẇa` /hɔo̯a/), 17 write [æ]
   as e (এক `ek`, কেমন `kemon`). 245 of the 500 carry a diacritic and 276 a spelling that is not its
   English value (a diacritic, th, ph, a bare c). The sibilants were sound: 126 headwords hold শ, ষ or স,
   said [ʃ] far more often than [s] (109 against 14), and the romanisation marks which (ś against s) on
   all but one (নমস্কার `nomoskar`, /nɔmoʃkaɾ/). Nothing told a reader that ś is "sh".
2. **The alphabet deck's sounds were written by hand, from no named source.** 56 notes; "k as in skin",
   "the o of British hot", "the middle of doghouse" were the generator's own. It did say that a consonant
   carries a vowel, that the i-sign is written before its consonant and which letters sound alike, each on
   a letter's card. A1's 500 headwords use 57 different conjuncts, in 106 words (21%): the deck taught
   two (ক্ষ, জ্ঞ) and the three phala signs, which cover 22; reph (4) and the other 29 were on no card.
3. **A1 was dealt by a subtitle frequency list, and the closed sets were scattered.** Day one was আমি ·
   করা · তুমি · না · আছে. One to ten ran from note 56 to 446, the days from 470 to 495, the colours from
   399 to 469; thirteen to nineteen and the tens were at the end of A2 (notes 690 to 744), thirty (ত্রিশ)
   and zero (শূন্য) in B1. The Gregorian months stood at 631 to 743 of A2. Of the twelve months of the
   Bengali calendar Wiktionary has an entry for two, and none is carded.
4. **The courtesies were late or last on the shelf.** ধন্যবাদ was note 80 (day 28 of the shelf), দুঃখিত
   117, সালাম 471 and নমস্কার 474 (day 107). শুভ সকাল, আপনি কেমন আছেন, তুমি কেমন আছো, আপনার নাম কি, আমি
   জানি না and আমি বুঝি না were in the phrases deck, which the shelf lists after C1: day 888 onwards.
   আসসালামু আলাইকুম was on no deck at all — Wiktionary has it, with a pronunciation and no romanisation,
   and the pipeline dropped an expression it could not romanise. জ্বী, the polite yes, was on no deck.
   Neither greeting said whose it is: Wiktionary labels নমস্কার "(Hinduism)" and সালাম "(chiefly Islam)",
   and the generator dropped the labels.
5. **137 of the shelf's 209 verb tables printed তুই's form in তুমি's row.** Wiktionary gives the habitual
   past three familiar forms (করতিস and করতি for তুই, then করতে for তুমি); the generator took the second.
   The tables are otherwise the colloquial ones, at five persons (আমি, তুই, তুমি, সে, আপনি) and six tenses:
   present, present continuous, present perfect, past, habitual past, future. No sadhu form is printed.
   Wiktionary's table has **no imperative and no negative**, so neither is on a card; A1's sentences use
   করো 17 times and করুন 15. Its irregulars are the table's own: আসা is আসল / আসলাম (not এল), দেওয়া
   is আমি দেই and সে দিবে. 15 of the 1,385 words A1's sentences mark are a form the card does not show.
6. **The noun figures a description stated were wrong.** "The 203 nouns show their definite form": 103 of
   them do; the rest have no table in the dictionary. Of thirty nouns spot-checked, fifteen had forms, all
   regular (-টা; -গুলো on 42 of A1's plurals, -রা or -েরা on 7; -এর / -র), and every form carried a
   romanisation; one genitive was romanised from the other accent (সকালের `sokaler` beside `śokal`).
7. **Classifiers, case endings, একটা and নি are on no card**, and cannot be: Wiktionary has no entry for
   একটা, একটি or the past negative নি, and its entries for the endings are not fit to print (-টা is
   glossed "definite article for plural inanimate and animate nouns"; -কে is labelled Varendra). A reader
   meets -টা, -গুলো, -এর, -কে and -তে in a noun's Forms row and table. একটা and একটি are the commonest
   words of A1's sentences that no card shows after the name টম (66 uses).
8. **The reverse card was mostly sound.** No two notes of a deck share an English side. 47 A1 notes share
   a first gloss, in 20 groups, 27 of them carrying the generator's `not X` hint; A1 asks English →
   Bengali with 1.7 senses on average. Six A1 cards name a Bengali word in the English field ("genitive of
   আমি"). জল and পানি are both carded and told apart ("not পানি"), but not labelled: Wiktionary marks
   neither. নিমন্ত্রণ is B2's and দাওয়াত B1's.
9. **Example sentences are short**: four words at the median in A1 (33 at most), five above it. In the
   order the cards arrive 64% of a sentence's words had been met in A1 (52% over the first fifty notes)
   and 67% to 70% above it, counting a form as met only where a card shows it. Five of A1's 1,369
   sentences look sadhu, 32 on the shelf.
10. **The levels are what they say.** No headword is carded twice; 19 are also a form a lower card shows
    (গান beside গাওয়া: homographs). Against the subtitle list the median rank of a deck's first 300 words
    is 286 (A1), 1,371 (A2), 3,954 (B1), 11,334 (B2) and 68,463 (C1), and 185 of C1's 622 are not in the
    list at all — which its description says, and the owner's decision to keep C1 small stands.
11. **The phrases were in frequency order, as described, and last.** 29 of the 107 were spelled entirely
    with A1's words and forms (26 phrases, 3 idioms, no proverb).
12. **The pace was stated nowhere.** The alphabet was 12 days, A1 days 13 to 112, B1 began on day 263, and
    the shelf was 4,535 notes: 909 days, 2.5 years.

### What was built

- **Note ids pinned** (`bengali-ids.json`, 4,535 rows at the seed), before anything moved: every Bengali
  deck was numbered by position. APPLIED by `bengali-fix.js` and `build-bengali-alphabet.js`, with
  `_retired`. Checked in a browser with the decks as shipped (`.claude/bengali/check-update.js`): a reader
  holding the old Alphabet, A1 and phrases with 39 notes studied in BOTH directions took the three Updates
  and kept the same 78 ids on the same words and letters with their schedules ("24 new cards"; "11 new
  cards"; "8 cards dropped from the list (kept here, with their progress)"), the eight dropped notes
  among them staying on the device. Over the whole shelf, 4,525 of the 4,535 old ids name the same note,
  ten are retired, none moved.
- **A pronunciation on the card** (GENERATOR; the field `IPA`, under the romanisation): Wiktionary's own
  transcription, on 3,696 of the 4,483 word and phrase cards (484 of A1's 511). Where it gives one for
  each of two accents the one it labels Rarh is printed; none is composed. **Beside the romanisation, not
  instead of it**: the romanisation is on every card and follows the spelling a reader is learning; the
  transcription is on five in six and gives the sound; and an expression with a transcription and no
  romanisation is no longer dropped.
- **The তুমি row repaired** (GENERATOR): 137 cells, in five decks.
- **Wiktionary's community and country labels kept** (GENERATOR): "(Hinduism)", "(chiefly Islam)",
  "(chiefly India)", "(Bangladesh)" in front of a meaning, on 83 cards.
- **Twelve words down the shelf** (GENERATOR, the inventory): A1 gained আসসালামু আলাইকুম and জ্বী, which
  nothing carded, eight expressions from the phrases deck (শুভ সকাল, খোদা হাফেজ, আপনি কেমন আছেন, তুমি কেমন
  আছো, আপনার নাম কি, তোমার নাম কি, আমি জানি না, আমি বুঝি না) and শূন্য from B1; A2 gained ত্রিশ from B1.
  Each target moved by exactly that many (A1 511, A2 751, B1 998), so no other word changed level; a word
  that moved is carded once, and its old row is in `_retired`. The phrases deck is 101: it lost the
  eight and gained two expressions that have a transcription and no romanisation (খয়ের খাঁ and a proverb).
- **An order** (RECORD: `bengali-order.js`, `bengali-order.json`): A1 opens with 99 notes by hand — the
  courtesies of both communities, a first exchange, the pronouns, sixteen verbs, the question words, zero
  to ten, the joining words — then the frequency order with the days from note 151, the colours from 204,
  the numbers above ten from 251, and the parts of the day, the words for where a thing is and the family
  together. নমস্কার and আসসালামু আলাইকুম are day one, ধন্যবাদ day two. A2 keeps its numbers (notes 51 to
  66), months (101 to 112) and seasons together. The phrases are tiered by reading level inside each
  subdeck (24 at A1, 9 at A2, 9 at B1, 7 at B2, 1 at C1, 51 with a word no level teaches).
- **The alphabet deck rebuilt from sources** (`build-bengali-alphabet.js`, replacing `alphabet.py`): 80
  notes, 149 cards. Every sound, comparison and rule is a cell or a sentence of Wikipedia's Help:IPA/Bengali
  (revision 1369348573) or "Bengali alphabet" (1379877198), cut by `bengali-alphabet-quote.js`. The 56
  notes keep their ids; new are reph, the twelve other conjuncts that stand in two or more of A1's words,
  and eleven rule cards (card type `bn-rule`, one card each): the vowel no sign writes, the vowel signs,
  the letters that sound alike, the vowel æ, aspirated against unaspirated, the two kinds of t and d, the
  headstroke, how consonants join. Each letter's card now shows the IPA symbol the word cards use.
- **The descriptions**: the pace and the order are computed by `bengali-fix.js` on every run; the
  pronunciation line, the labels and the true noun counts are the generator's.
- **CI**: `bengali-fix.js --check`, `build-bengali-alphabet.js --check`, and `check-bengali.js`, which was
  on no workflow.

### What the old alphabet deck claimed that its sources do not

Neither page says that the inherent vowel is usually silent at the end of a word, nor on which side of its
consonant each vowel sign is written (only that a sign "can appear above, below, before or after the
consonant"). The old cards said both; the new ones say neither and show both in the example words (নাম
/nam/, কি). Also dropped for want of a sentence: স as "a true s before ত, থ, ন, র, ল", ক্ষ as "kh at the
start of a word and kkh inside one", ঙ and ড় "never start a word", every description of what the tongue or
the breath does, and every English comparison of the generator's own. The aspiration card is the two
header cells of the consonant table and the approximation cells side by side: neither page has a sentence
on aspiration.

### What was decided against, and why

- **A pronunciation instead of the romanisation.** 787 cards have no transcription, and the romanisation
  is what ties a sound to its letters.
- **A romanisation generated from the IPA, or the two accents side by side.** The first is a new scheme
  nobody else uses; the second is two lines that differ in notation more than in sound (150 of 423 A1
  pairs differ beyond r, mostly t͡ʃ against tɕ).
- **Cards for the case endings, the classifiers, একটা and নি** (finding 7), **for the imperative and the
  negative** (finding 5), **for the Bengali months, ভালো আছি, আবার দেখা হবে, আমার নাম … and মাফ করবেন**:
  Wiktionary has no entry, or not one fit to print. Nothing was written by hand.
- **A label on জল and পানি.** Wiktionary gives neither one; the description names the pair.
- **Subdecks for the sets.** The app deals subdecks in parallel, a day apart.
- **Re-ordering B1 to C1**, and **look-alikes forty apart** in A1: 67% to 70% of a sentence's words have
  been met on arrival above A1, and Bengali's look-alikes are the pairs the `not X` hints already separate.
- **Raising C1.** The owner chose small over padded; the sources are the same.
- **`check-update.js` in CI**: it needs a browser and the seed commit's objects.

### Limits to know about

- **The head's sentences got harder, not easier**: over A1's first fifty notes 30% of a sentence's words
  have been met on arrival (52% before), and 62.4% over the deck (64.4%). The courtesies come before the
  words their sentences are made of; the pipeline picks sentences by length, not by what has been taught.
- **Wiktionary's transcriptions are not all by hand** and are not consistent: [æ] is written æ or ɛ, the
  open a is a, ɑ or ä, and a few differ from the common pronunciation (দেওয়া /d̪æo̯ɑ/). They are printed as
  given. 27 A1 cards have none.
- **The alphabet's example words are chosen by rule** (the first card dealt that shows the letter), so a
  word may show its letter in a conjunct or in an unusual value; and a conjunct card says what the
  conjunct is made of, not how it sounds — the example's transcription shows that.
- **The alphabet deck is 15 days where it was 12**, so A1 starts on day 16; the shelf is 4,563 notes,
  **915 days at the default pace, 2.5 years**.
- **A reader who already holds the phrases deck keeps the eight cards that moved** and meets them again in
  A1.
- **That the twelve words are A1 and A2 material is a judgement here**, not a citation.
- **No card was read one by one.** The diff against the shipped decks was: the new field, 137 table rows,
  83 labelled meanings, two sentences re-dealt, the moved words.

## The Hindi beginner pass (2026-11-19)

On request, the audit the Mandarin, Spanish, Italian, German and Portuguese decks had been given: **what
does a learner with no Hindi and no Devanagari meet, in the order the shelf itself recommends** — the
alphabet, A1 to C1, then the phrases? Every figure was measured on the seven decks as shipped that
morning, at the language default of ten new cards a day with both directions together, which is five words
a day. The rules are in the `.claude/hindi/` entry above and in `.claude/decks/README.md` "The Hindi
decks"; this section is the reasoning.

### What the audit found, by what it costs a beginner

1. **The alphabet deck did not get a reader to A1's first words.** It taught the letters well (eleven
   vowels each with its sign, anusvara against chandrabindu, the halant, the five nukta letters, and an
   English comparison or a tongue position for every retroflex, dental and aspirate) and said nothing of
   how they are read together. Its first card said "every consonant carries [a] unless a sign says
   otherwise": 218 of A1's 491 one-word headwords end in a consonant whose a is silent and 105 drop one
   inside the word (कमरा kamrā). 68 A1 headwords hold a joined consonant, 50 different ones (71
   occurrences); the deck taught four as letters (8 of the 71) and no rule, and र, which takes three
   shapes, is in 17. Of A1's first 100 headwords 60 needed a rule the deck never stated. ॉ (डॉक्टर,
   कॉफ़ी) was on no note; nothing spoke of vowel length as a contrast or of stress.
2. **The courtesies were late or last on the shelf.** नमस्ते was note 372 of A1 (day 87 with the alphabet
   first), अलविदा 371, शुक्रिया 322, धन्यवाद and कृपया 110 and 109 (day 34), हाँ 38. आप कैसे हैं, मैं ठीक हूँ,
   आपका नाम क्या है, माफ़ कीजिए, जी हाँ, जी नहीं and कोई बात नहीं were in the phrases deck, which the shelf
   lists after C1: day 1,063 onwards. नमस्कार and zero were A2's. चाहिए, in 21 of A1's sentences, and
   मेरा नाम … है were cards of no deck (फिर मिलेंगे and ठीक है still are: finding under Limits).
3. **The verb "to be" showed none of its commonest forms.** होना's table gave होता है and Wiktionary's
   definite future होएगा. है stands in 578 of A1's 1,450 sentences, हैं in 135, हूँ in 82, था / थे / थी in
   120, होगा / होगी in 28; none of the seven was a cell of any card.
4. **Nothing showed agreement on the possessives or on का.** मेरा, तुम्हारा, आपका, उसका, इसका, हमारा, उनका,
   अपना and का carried no Forms row: मेरे and मेरी are in 73 A1 sentences, के and की in 127. 44 of A1's 74
   adjectives are invariable and showed an empty row, which reads the same as a row nobody filled.
5. **A1 was dealt by a subtitle frequency list.** Day one was होना · मैं · करना · कि · नहीं. One to ten ran
   from note 12 to 462, eleven and twelve were 494 and 482 with thirteen to nineteen in A2 (709 to 750),
   the tens were split the same way, the days ran 454 to 495, the colours 419 to 469, the question words
   18 to 499, the pronouns 2 to 425. The months were all A2's, notes 609 to 743.
6. **The progressive and the compound verbs were explained nowhere.** 85 A1 sentences hold a progressive
   (कर रहा है) and रहना's card stopped at Wiktionary's third sense, the fourth being "an aspectual
   auxiliary, marking the continuous aspect"; the same for जाना (the passive), लेना, देना, लगना. ने, in
   96 sentences, is glossed "marker of the ergative case with perfective-aspect transitive verbs" and
   nothing more; तू / तुम / आप are told apart only by their glosses and the pronoun tables.
7. **Card faults.** 27 headwords were printed without the nukta their own romanisation had (सफेद over
   safed, काफी over kāfī: the dump's first entry, a nuqtaless pointer, named the lemma); nine inventory
   words reached through a pointer printed the OTHER spelling's romanisation (वसंत over basant, गरम over
   garm); करना's "having done" was करकर; six words were carded twice in two spellings (कुर्सी A1 / कुरसी
   B2, गरम / गर्म, बिल्कुल / बिलकुल, वसंत / बसंत, दुख / दुःख, महत्व / महत्त्व); कि's third sentence was a
   misspelt की, जी's second the verb जीना, जी नहीं's three all "cannot live"; and eighteen sentences on
   fourteen cards whose word is not obscene were (मेरा, छोटा, लंबा and सिर in A1), found on a screenshot.
8. **The romanisation was sound.** One scheme on every card of all seven decks, Wiktionary's (ISO-like
   with c / ch, ś / ṣ, ṛ for the flap, x ġ q z f, a tilde for a nasal vowel, anusvara resolved to its
   nasal), which marks length, retroflexes, nasalisation and schwa deletion; 55 of the alphabet's 59
   example words are level cards and all 55 agree. Beyond finding 7 the Roman field and the spelling
   disagree nowhere; 62 form romanisations of 39,553 are empty (irregular pasts, होइये).
9. **Gender and number were sound**: 241 of A1's 243 noun senses carry a gender, 207 an oblique plural,
   the direct plural where it differs, and the full direct / oblique / vocative table behind the fold; 26
   of the 30 adjectives in -ā show feminine and plural. **Verbs were otherwise sound**: all 77 carry the
   past, its feminine, stem, habitual, present, future, subjunctive and the imperative at three levels
   (कर / करो / कीजिये); of 233 verb forms A1's sentences mark, 10 are on no table.
10. **The reverse card was mostly sound.** No two notes of a deck share an English side (the generator's
    `not X` labels); A1 asks with 2.0 senses a note. 30 groups of A1 notes share a first gloss, four notes
    hinted; the fronts that truly could not be told apart were धन्यवाद / शुक्रिया, नमस्ते / नमस्कार, अगर
    / यदि, कार / गाड़ी, सड़क / रास्ता. Sanskrit- and Persian-derived pairs sit a deck apart unhinted (किताब
    A1 / पुस्तक B1, मदद / सहायता A2, दोस्त / मित्र, साल / वर्ष).
11. **Sentences are five words at the median** (six or seven above A1). In the order the cards arrived,
    counting a form as met only if a card shows it: A1 72.8% of words met and 289 of 1,450 sentences
    whole (57.4% and 12 of 150 over the first fifty notes); A2 77%, B1 80%, B2 82%, C1 83%.
12. **The levels are what their descriptions say**: a topic inventory plus lemma frequency. No headword is
    also a lower card; 4, 9, 12 and 25 are a form a lower card shows, mostly a noun spelled like a verb
    stem (डर / डरना), six of them the true duplicates of finding 7. Median lemma count of a level's first
    300 words: 505, 89, 32, 12, 4 (median rank in the form list 275, 847, 1,885, 3,752, 7,550). C1's fill
    is close to noise, as the plan already says.
13. **The phrases were roughly in a usable order and their description did not say so**: 32 of the 97
    everyday phrases are spelled with A1's words and forms, at a median position of 20; 18 of 157 idioms;
    no proverb. 128 of the deck's expressions use a word no level cards.
14. **The pace was stated nowhere**: the alphabet 12 days, A1 100, B1 reached on day 263, the shelf 1,120
    days, 3.1 years.

### The generator was proved first

`run.py` and `alphabet.py` were run for all seven decks into a scratch copy before anything was changed:
five files fetched (kaikki's Hindi extract 168 MB, Tatoeba's English sentences 109 MB, three small ones;
280 MB), **all seven sha256 sums equal to the committed files**. So a generator fault was repaired in the
generator and every level rebuilt: only the intended fields moved (Forms on 916 notes, 901 of them the
word "invariable"; Hindi and Word on 27; Table on 16; Roman on 9; English on 7), no id, no order, no
sentence. After the record was written the whole pipeline was run again three ways (B1 alone, A2 alone,
the phrases alone, then all levels and the alphabet) on top of the committed decks: generator plus record
gave the committed bytes each time.

### What was built

- **Note ids pinned** (`hindi-ids.json`, 5,597 rows seeded from the decks as shipped, before anything
  moved; now 5,605 and 28 retired). From the files: of the 5,597 old ids 5,542 name the same word, 27 the
  same word respelled with its nukta, 28 are retired, none is reused. In a browser, with the decks as
  shipped: a reader holding the old Alphabet, A1 and phrases with 29 notes scheduled in BOTH directions
  pressed the three Updates ("12 new cards"; "24 new cards · 74 cards corrected"; "7 cards dropped from
  the list (kept here, with their progress)") and kept all 58 schedules on the same words, the seven
  notes the phrases lost staying on the device.
- **In the generator** (every level reproduces): होना's own blocks (is, am, are · was, were · will be,
  must be); a Forms row on the possessives and का (feminine, plural / oblique: sixteen A1 cards) and
  "invariable" on an adjective Wiktionary marks indeclinable; an "as an auxiliary, after another verb"
  block from the senses Wiktionary lists after the third (रहना, जाना, लेना, देना, लगना, डालना, होना);
  करके; the 27 headwords and the nine romanisations of finding 7.
- **In `alphabet.py`**: ऑ, and **eleven reading rules** (card type `hi-read`, one card each): the silent
  final a, the a dropped inside a word, vowel length, the half letter, the letter joined to क, the doubled
  letter, र before and र after, रु and रू, the plain dot that nasalises, the stress. Each shows the rule
  on an A1 card with the generator's romanisation and quotes one sentence of Wikipedia at a revision
  ("Schwa deletion in Indo-Aryan languages" 1381118256, "Devanagari" 1385113141, "Hindustani phonology"
  1386279681); the plain-words line above the quote claims nothing the quote does not. The first card now
  says where the a is silent.
- **A Hindi record** (`hindi-fixes.json`, applied by `hindi-fix.js` to every deck of card type `hindi` or
  `hi-abc`): **24 notes for A1** (ids 501 to 524) — 22 MOVED byte for byte (नमस्कार, zero, thirteen to
  nineteen and six tens from A2; the seven formulas of finding 2 from the phrases), each `dropDup`ped
  where it was with its row in `_retired`, and चाहिए and मेरा नाम … है NEW (Wiktionary via kaikki, read
  2026-11-19; sentences Tatoeba, named by id); **six spelling duplicates dropped** from A2, B1 and B2;
  **21 sentences taken off 16 cards**; **fourteen reverse-card hints** (the five pairs of finding 10,
  and पुस्तक, प्रश्न, सहायता, मित्र, वर्ष, प्रतीक्षा, प्रयास on the HIGHER card, so the hint names a word
  already learnt).
- **An order** (`hindi-order.json`, computed by `hindi-order.js` from the pinned number, which is the
  generator's frequency rank). A1: 94 notes by hand — the courtesies (three days), a first exchange, the
  pronouns and possessives, nine postpositions, twelve verbs, the question words, zero to ten, twelve
  function words — then frequency with the days from note 151, the colours from 201 and the numbers above
  ten from 251. नमस्ते is the first card; आप कैसे हैं is day four of the deck. A2: the twelve months
  together from note 605. The phrases: by reading level inside each subdeck (49 / 33 / 30 / 21 / 20 and
  128 no level; 30 of the 90 everyday phrases with A1 alone).
- **The pace stated** in the alphabet, A1 and phrases descriptions, every figure written in from the
  order's `facts` or recounted, none typed: the alphabet's 131 cards 14 days, A1 105 days.
- **CI**: `hindi-fix.js --check`, `hindi-order.js --check` and `check-hindi.js` (which had never been a
  step; its "id out of sequence" test is now "the id is the note's pinned number").

### What was decided against, and why

- **Moving words by editing the inventory.** A1 is cut at 500, so one word added to its inventory pushes
  a fill word into A2, and so on up: every boundary would trade notes, each a retired id and a second
  copy for a reader who holds both decks. The record moves 22 cards and nothing else shifts.
- **Dropping the six duplicates in `select.py`.** The same cascade, from B1 upwards; `dropDup` leaves
  B1 at 999 and B2 at 1,497.
- **A progressive row, and a feminine set, in every verb's table.** Wiktionary's conjugation table has no
  कर रहा है cell (its one "progressive" cell is करते-करते), and a form is never typed by hand. The
  auxiliary's own card now says what it does.
- **A grammar deck** (ने and the ergative, तू / तुम / आप, the oblique case, compound verbs). Only a
  script rule could be quoted cleanly; what could be shown on a card was put on the card.
- **A teaching order for the alphabet's letters.** The traditional order is the order of every primer and
  dictionary, the deck is finished before A1 on the shelf, and every example word needs later letters in
  any order. The rules were placed after the block they need.
- **Re-ordering B1 to C1**: 80% to 83% of a card's sentence words have been met on arrival.
- **Removing obscene sentences in `examples.py`.** A sentence is used once per deck, so a stoplist there
  re-deals other cards' sentences. The record takes off the eighteen; a rebuild keeps them off.
- **Respelling कीजिये as कीजिए, गए for गये.** Both spellings are current, the table is Wiktionary's, and
  Tatoeba's sentences use both (कीजिए six times in A1 on cards showing कीजिये).
- **Cards for फिर मिलेंगे and ठीक है**: neither is an entry of the English Wiktionary. क्षमा कीजिए stands
  as a sentence on क्षमा's card.
- **Look-alikes forty notes apart** (the German rule). Hindi's pairs are a postposition and its adverb
  (पीछे / के पीछे), which the part-of-speech label already tells apart on the reverse card.

### Limits to know about

- **The head's sentences still lean on words that arrive later.** Over A1's first fifty notes 49.7% of
  sentence words have been met on arrival and 14 of 135 sentences can be read whole, against 57.4% and 12
  of 150 by frequency: a greeting's sentence uses function words the frequency order had already dealt.
  Over the whole deck 75.8% and 382 of 1,482, against 72.8% and 289, which is the forms now shown.
- **The reading rules quote three articles** and were chosen by what A1's headwords need: no rule for
  द्ध-style stacked letters, for यह and वह as they are spoken, or for the a before ह. The plain-words
  line of each is this pass's paraphrase of its quote.
- **A reader who already holds A2 or the phrases keeps the cards that moved** and meets them again in A1.
- **That the courtesies, the numbers and चाहिए are A1 material is a judgement here**; the A1 description
  says which 24 were added and from where.
- **The decks were not read card by card.** The head of A1 was; the faults of finding 7 were found by
  measurement, by one screenshot and by a search of the English sides. A sentence filed under the wrong
  word may stand elsewhere (कि's did).
- **Byte-identity depends on live sources.** kaikki regenerates its extract and Tatoeba its exports; on
  2026-11-19 both still gave the committed files. A later rebuild that differs is the sources moving, and
  the pin and the record are what keep the ids and the order when it does.
- **`check-hindi.js` reads files only**; the browser checks of this pass (the Update press, the card
  screenshots at 390 px) were scratch scripts, not suites.
- **The whole shelf is now 5,605 notes, 11,199 cards: 1,123 days at the default pace, 3.1 years**; B1
  begins on day 267.

## The Persian beginner pass (2026-11-19)

On request, the audit the Japanese, Mandarin, Spanish, Italian, German and Portuguese decks had been given:
**what does a learner with no Persian and no knowledge of its script meet, in the order the shelf itself
recommends** — Alphabet, A1 to C1, then the phrases? Every figure was measured on the seven decks as shipped
that morning, at the language default of ten new cards a day with both directions together, which is five
words a day. The rules are in the `.claude/persian/` entry above and in the headers of
`.claude/persian/persian-fix.js` and `persian-order.js`; this section is the reasoning.

**The generator was proved first, and that decided where each fix went.** `run.py` claims a byte-identical
re-run. On the day it was not: Tatoeba's export of 2026-11-14 had three new pairs and one card's sentences
moved in each of A1, A2 and B1. With the sentence pool pinned to the export the decks were built on
(`examples.py`, `PINNED`), all seven decks rebuilt byte for byte (sha256 against the committed files), and
again after every generator change that was not meant to move a card. So a fault OF THE GENERATOR was fixed
in the generator and every level rebuilt; a move, an addition, an order, a pinned number or a description's
count is in the Persian RECORD. Each item below says which.

### What the audit found, by what it costs a beginner

1. **The greetings were weeks away and three were in no deck.** A1 was dealt by subtitle frequency: day one
   was کردن · بودن · که · من · به. سلام was note 83 (day 25, the alphabet's eight days first), خداحافظ day
   83, مرسی day 85, صبح بخیر and شب بخیر day 87, خواهش می‌کنم day 70. Of the four registers of thanks, ممنون
   (A1) was glossed "grateful, thankful; a grateful person" and nothing else, مرسی carried no word that it is
   informal, متشکرم was in A2 (day 132), سپاسگزار in B2 and سپاس in C1 (day 760). اسم شما چیست was the tenth
   card of the phrases deck, the last on the shelf (day 1,060). بفرمایید, نمی‌دانم, چیست and هست were cards
   of no deck, and neither خسته نباشید nor چطوری is an entry of the English Wiktionary. بله was romanised
   "bali", the reading of the word its gloss pointed to.
2. **The verb tables taught another variety on 26 cards, and no card showed a negative or a perfect.**
   Wiktionary prints up to five conjugation tables per verb (literary Iranian, colloquial Tehrani,
   dialectal, literary Dari, colloquial Kabuli) and the extraction flattens them; the card took the first
   row without a macron. 437 cells on 26 cards were not literary Iranian: مردن printed murdam, شکستن
   šikastam, خندیدن mē-xandam, and **دادن, the fourteenth word of the deck, printed the colloquial present
   می‌دم, می‌دین, می‌دن as the written one** (its literary table is lost in the extraction, with those of
   its six compounds). Every verb showed both stems (54 of A1's 55) and a table of present, past, future,
   subjunctive and imperative (51), but not the present perfect or the negative: of the 187 verb forms
   bolded in A1's own sentences 136 were cells of the card's table. بودن, داشتن and توانستن have no table
   (Wiktionary's has no romanised cells).
3. **Written against spoken was one clause of the description.** 24 of A1's 500 cards showed a spoken
   form, 2 of its 55 verbs; می‌خواهم, which is said mixâm, showed nothing, though Wiktionary's colloquial
   table was in the cache. The sentences are written Persian: 17 of A1's 1,423 hold one of 32 unambiguous
   spoken forms (یه, اون, میگم …), 0.7% to 1.5% on the other levels.
4. **The alphabet deck's sounds had no source, and three were wrong for Iran.** â was "a as in father", the
   DARI cell of Wikipedia's key (the Farsi one is "off, but longer"); ġ "like the French r"; o "a short
   version of go"; and seven letters were "found only in words from Arabic", which no source here says and
   صد contradicts. It taught the four shapes, the seven letters that do not join forward (seven, not six:
   ا د ذ ر ز ژ و), the four added letters, the letters with one sound, the three marks, tašdid, hamze and
   tanvin — and not the half-space, the silent و of خواهر, or a final ی read â. 400 of A1's 500 headwords
   (80%) hold a short vowel the script does not write, 1.23 each; 101 hold a و, 135 a ی, 65 end in ه.
5. **One sound, two romanisations.** Wiktionary's policy page names two practices, and both were on the
   cards: ق was q on 7 A1 headwords and ġ on 31 (164 and 258 over the five levels), where the alphabet deck
   teaches one letter. Otherwise the scheme is one from the alphabet to C1 (â, x, š, ž, č, '), vowel length
   is marked, and the ezafe is written wherever a headword has one (-e on 36 of the phrases). **No example
   sentence has a romanisation**, so a beginner cannot sound one out; seven headwords keep a Classical ô or î
   (فراموش کردن, افسوس, لوبیا, هوشیار, گود, گوگرد, سمور; آغازیدن).
6. **The closed sets were scattered.** One was note 7, two 100, three 159, four to ten 337 to 420, eleven
   and twelve 464 and 477; thirteen to nineteen and forty to ninety were in A2 (days 230 to 252), zero in B1
   (day 396), **and nine was in no deck**: نه na "no" and نه noh "nine" are one spelling, the card was the
   first, and one of its three sentences was "at nine o'clock". The days ran from note 439 to 498 in the
   order شنبه, جمعه, یکشنبه, دوشنبه, چهارشنبه, پنجشنبه, سه‌شنبه. The twelve solar months are A2's (days 128
   to 256), the seasons A2's; no Gregorian month is carded but مه, and of the Arabic ones رمضان. A1 has six
   colours; قهوه‌ای was in no deck. او was note 194 and ایشان 486, the other pronouns in the first fifty; the
   six prepositions were in the first 34 notes and the question words between note 24 and note 349.
7. **Nothing said who says a word to whom.** Wiktionary tags a sense formal, informal, colloquial or slang
   and the cards printed none of it (104 cards over the six decks).
8. **Three sentences were Kurdish**, filed as Persian on Tatoeba: A1's و bolded the letter و inside
   وەستاند.
9. **Nouns are sound.** No gender. 157 of A1's 248 nouns show a plural, 70 two (the Arabic beside the
   Persian: اخبار, خبر‌ها), 52 an Arabic or broken one; the object form with را, the ezafe, the indefinite ـی
   and the possessives are behind the fold on the 33 nouns Wiktionary declines. را is its own card.
10. **Compound verbs are carded as compounds, and are few**: 5 of A1's 500, 39 of the levels' 5,250 (کردن 28
    of them), the noun also a card in 34; کردن's card says it is the light verb that makes verbs of nouns.
11. **The reverse card is sound.** No two notes of a deck share an English field (the generator labels
    them "not X": 8, 14 and 18 notes from B1 up). 16 A1 notes in 8 pairs share a FIRST gloss (چی / چه, ولی
    / اما, زیبا / قشنگ) with their other glosses differing. Of the Persian / Arabic-loan pairs both are
    carded, levels apart: سپاس C1, تشکر A2; دشوار B2, مشکل and سخت A1.
12. **The sentences are short but not graded.** A1's average 5.5 words (54 of 1,423 over ten); 60% of their
    words had been met on arrival and 85 could be read whole; over the first fifty notes 41% and 1 of 146.
    None for 14, 74, 267, 758 and 1,076 notes, A1 to C1.
13. **The phrases.** 47 everyday, 39 idioms, 20 proverbs, as its description says, ordered by Tatoeba's
    count. 10, 4 and 2 are spelt with A1's words and stood at positions 1 to 26, 48 to 63 and 89 to 93;
    none is carded twice. ta'ârof was named in two glosses and nowhere a reader would look.
14. **The pace was stated nowhere**: the alphabet 8 days, A1 done on day 108, B1 reached on day 258, the
    shelf 1,079 days (2.96 years). Every level's description does say it is no examination's list.

### What was built

- **Note ids pinned** (`persian-ids.json`, 5,395 rows seeded from the seven decks as shipped, before
  anything moved; every deck was numbered by position). Checked in a browser: a reader holding the old
  Alphabet, A1 and phrases with 34 notes studied in BOTH directions pressed Update on each and kept all 68
  schedules on the same ids and the same words ("4 new cards", "22 new cards", "1 card dropped from the
  list (kept here, with its progress)"), the dropped note staying on the device. From the files: of the
  old ids 17 are retired and none is reused.
- **In the generator** (every level rebuilt, and nothing else moved): the table a card shows is the one
  HEADED literary Iranian (`extract.py` tags each row with its table's variety, matching lost headers from
  the end); a verb's forms line quotes the colloquial Tehrani "I" and "he, she" (می‌رم، می‌ره; 157 verbs);
  the All forms fold gains the present perfect and the negative (191 verbs; the rule quoted from
  Wikipedia's "Persian verbs", revision 1375231292, and no negative written for a form that begins with a
  vowel letter); ق is ġ everywhere; a sense's register is printed; نه carries nine; بله is bale; a sentence
  with a Kurdish letter is not read; the forms line wraps by item.
- **The alphabet re-sourced and four notes added** (`alphabet.py`, 43 notes): every English comparison is
  the Farsi cell of Help:IPA/Persian (revision 1379048408), what a letter does in a word a sentence of
  "Persian alphabet" (1385657500); the silent و of خوا after و, the final ه after ه, the final ی after ی,
  the half-space last. Its ids are in its table.
- **The Persian record** (`persian-fixes.json`, applied by `persian-fix.js`). 22 notes for A1 (ids 501 to
  522): 17 MOVED byte for byte from A2 (thirteen to nineteen, forty to ninety, متشکرم, خانم), B1 (صفر) and
  the phrases (اسم شما چیست), each dropped where it stood with its number retired; 5 BUILT BY THE
  GENERATOR'S OWN STAGES (`run.py --level x1`: بفرمایید, نمی‌دانم, چیست, هست, قهوه‌ای), their Tatoeba ids
  in the record. ممنون leads with "thank you, thanks", the meaning its own three sentences give it.
- **An order** (`persian-order.json`): A1's first 80 notes by hand — the courtesies (سلام is day one), a
  first exchange, the pronouns, twelve verbs, the function words, the question words, zero to ten — then
  the frequency order with the days from Saturday at note 121, the numbers above ten at 151, the colours at
  201; A2's seasons and solar months in the calendar's order; the phrases by reading level inside each
  subdeck. Over A1 99 of 1,451 sentences can now be read whole (10 of 134 over the first fifty notes).
- **The descriptions**: A1's says in plain words that written and spoken Persian differ and how (a sentence
  of Wikipedia's "Persian phonology", 1386489168), states the order and the pace; the phrases' says when to
  start it and what ta'ârof is ("Taarof", 1385845637); every count is recounted on each run.
- **CI**: `persian-fix.js --check`, `persian-order.js --check`, `check-persian.js` (which now holds ids to
  the pin, and fails on a q or a Kurdish letter).

### What was decided against, and why

- **A table for دادن by rule.** Its literary forms (می‌دهم mi-daham) are not in the extraction and no rule
  gives them from the stem ده; the seven cards have their stems and spoken forms and no table, like بودن.
- **A romanisation for the sentences.** The script does not write the ezafe or the short vowels, so a
  word-by-word lookup would be wrong where a beginner most needs it; the speaker reads them.
- **Moving the months to A1, or adding the Gregorian ones.** The inventory places the solar months in A2
  by design; they are now together there. Wiktionary's Gregorian month entries were not read.
- **Re-ordering B1 to C1**, and hints on the pairs that share a first gloss: their other glosses differ.
- **A grammar deck** (the ezafe, را, the indefinite ـی). The zir card states the ezafe, the tables show
  the forms, and nothing else on the shelf could be quoted.
- **Cards for خسته نباشید, چطوری, خوبم**: not entries of the English Wiktionary.
- **Look-alikes kept apart** (letters that differ by a dot): not measured.

### Limits to know about

- **A1 was read through its head and its closed sets, not card by card**; A2 to C1 were not read.
- **Seven verb cards lost a table that was wrong and gained none**; three verbs whose literary table
  Wiktionary romanises the Classical way (انداختن, پذیرفتن, بلعیدن) have no table or cells without a reading.
- **The moved cards and the five new ones were not chosen from a source**: that zero, the tens and the
  courtesies are A1 material is a judgement, and A1's description says they were added.
- **A reader who already holds A2, B1 or the phrases keeps the card that moved** and meets it again in A1.
- **The pin on the sentence pool cannot undo a sentence Tatoeba deletes or rewrites**; a rebuild months
  from now may differ, and `persian-fix.js --check` holds the committed decks, not a rebuild.
- **How common each level's first 300 words are was not measured**, nor the spoken register of a sentence
  beyond the 32 forms counted.
- **The shelf is now 5,404 notes: 1,081 days at the default pace, 2.96 years**; A1 ends on day 113.

## The Russian beginner pass (2026-11-19)

On request, the audit the Japanese, Mandarin, Spanish, Italian, German and Portuguese decks had been given:
**what does a learner with no Russian and no Cyrillic meet, in the order the shelf itself recommends** —
Alphabet, A1, A2, B1, B2, C1, C2, then the phrases? Every figure was measured on the eight decks as shipped
that morning, at the language default of ten new cards a day with both directions together, which is five
words a day. The rules are in the `.claude/torfl/` entry above and in `.claude/decks/README.md`; this
section is the reasoning.

### What the audit found, by what it costs a beginner

1. **Some of the commonest words of Russian were on no deck at all, at any level.** One rule of `select.py`
   — "a function-word entry that is an inflected form of another lemma is not a note", written for было and
   знаешь — also turned away так (a form of така, a currency), весь (an imperative of весить), такой, себя,
   чем ("than", and the instrumental of что), просто, конечно and ладно (short forms of adjectives). Measured
   against the generator's own lemma frequency: 18 of the 100 commonest lemmas and 48 of the commonest 300 were
   carded nowhere among 6,250 words (some rightly: было, знаешь and давай are forms; убить, мистер and сэр are
   refused). 682 of the 8,854 word tokens of A1's own example sentences (7.7%) were forms no A1 card shows:
   все 56 times, так 44, больше 43, то 24, раз 22, лучше 21.
2. **The courtesies were the last cards of A1.** привет was note 497 of 500 (day 100 of A1), до свидания 493,
   доброе утро 494, добрый день 495, добрый вечер 499, спокойной ночи 474, как дела 470, меня зовут 428,
   здравствуйте 341 (day 69); спасибо was 55 (day 11), да 72, нет 46, пожалуйста 103. как вас зовут and как
   тебя зовут were in the phrases deck, last on the shelf (day 1,258 onwards); извините and простите are forms
   on the cards of извинять (235) and прощать (168). здравствуйте and здравствуй both said "hello" and nothing
   else: Wiktionary's own labels (formal or plural; informal) had been dropped. ты and вы were glossed well.
3. **Nothing said how a word is read beyond one sound a letter.** The word decks carry no romanisation, so the
   alphabet deck was the only key. Of A1's 500 notes 174 have an unstressed о and 116 an unstressed а, 115 an
   unstressed е or я, 239 a consonant softened by the next vowel and 158 by ь, 28 a final voiced consonant
   read voiceless (хлеб, год, друг), 25 a voiced consonant devoiced by the next one, 23 an и or е read [ɨ] after
   ж, ш, ц, 14 end in -ться, 7 write a consonant nobody says, 6 are что or built on it, 3 read г as [v] (его,
   сегодня, ничего), and 382 hold one of В Н Р С У Х. The alphabet deck said one of these things (unstressed
   о "is said like а"). **And it named no source**: its English comparisons were the author's ("b as in bed",
   "a long, soft sh, as in fresh sheep said quickly" — a pronunciation Help:IPA/Russian calls obsolete), as
   were "said with the tongue low" (л), "with the tongue pulled back" (ш, ы) and "between the i of bit and
   the u of put" (ы); six of its example words were not A1 cards (нос, фото and юг are A2's, подъезд and цвет B1's, ёлка C1's).
   Stress is printed on every headword, which is right; nothing said what an unstressed vowel does.
4. **A1 was dealt by a frequency the generator computes, and the closed sets were scattered.** Day one was
   что, ты, я, не, он. One to ten ran from note 44 to 416, eleven and twelve were 491 and 476, **thirteen to
   ninety were the last cards of A2** (notes 687 to 750), a year after one to twelve. The days ran from 415
   to 465 (среда last), the months from 429 to 492, the seasons 448 to 496, six colours 343 to 444. мочь,
   "can", was note 489, because the frequency list gives может and могу to other entries (its lemma count
   was 1,560); хотеть was 169. The question words ran from 1 (что) to 383 (чей). The pronouns, the possessives
   and the commonest prepositions were early (notes 2 to 69) and every pronoun carries its six cases.
5. **Three determiners had no table, and three possessives showed the wrong word.** этот, тот and какой
   shipped with no All-forms panel: Wiktionary keeps one declension table per spelling and the note was built
   from the entry that does not hold it (эту stands 11 times in A1's sentences, эта 10, этой 7). его, её
   and их, glossed "his", "her", "their", each carried three sentences of the accusative of он, она, они.
6. **The verbs of motion did not point at each other.** идти and ходить, ехать and ездить were separate cards,
   as the plan wanted, with the same meanings ("to go, to walk") and nothing to tell them apart on either
   card or either direction; the description said "the difference is the lesson". 22 cards on the shelf are
   one of such a pair.
7. **21 A1 cards printed their own answer on the English → Russian front**: the hand-written glosses of the
   function words carry a Russian example in brackets ("that (я знаю, что…, I know that…)", "since (+ genitive:
   с утра…)") and the English side is the question of the second card. Three more on A2 and B1.
8. **Five of A1's 22 prepositions named no case** (из-за, против, над, между, насчёт), no numeral said what
   the noun after it does, and no card showed об or обо (19 tokens of A1's sentences).
9. **Nouns, adjectives and verbs were sound.** All 184 A1 nouns show their gender (the 27 soft-sign nouns
   among them: день masculine, ночь feminine), 173 a genitive, a plural and the twelve-cell table (the others
   are indeclinable or have one number); the mobile vowel and the moving stress are in the table (отца́, ру́ку);
   человек shows люди and ребёнок дети. 30 of 39 adjectives show short forms; 3 a comparative. All 80 aspect
   pairs are one note with both verbs conjugated (present and future), every verb has its past by gender and
   its imperative. говорить / сказать is one note ON PURPOSE: only mutual pairings are taken and that is
   Wiktionary's, the textbook's suppletive pair. Of 1,538 bolded forms in A1's sentences 9 are on no card.
   No verb's gloss names the case it governs.
10. **The reverse card was otherwise sound.** No two notes of a deck share an English field; 10 A1 notes share a
    first gloss; 2.04 senses a note. An aspect pair's English → Russian card shows "verb, imperfective /
    perfective", so it does say that two verbs are wanted.
11. **Example sentences are six words at the median, ten at most, and printed without stress** (Tatoeba's are
    unstressed). In arrival order 84.9% of a sentence's words had been met at A1 (647 of 1,500 sentences whole)
    and 62% over the first fifty notes (8 of 150); 93% at A2 to C2. 19 sentences on the whole shelf name a
    weapon, the police, death or drink (1 at A1): the refusal lists did their work.
12. **The levels are assembled, and say so plainly**: every description states that this is not the exam
    board's list. No headword of a level is a card of a lower one; 30 are a FORM on a lower card (дорога and
    вина at A2, особенно, душ, зло at B1 — homographs). Against the generator's lemma rank the median of a
    level's first 300 words is 194, 671, 1,567, 2,925, 4,952 and 6,089: the gradient is real. The shelf is
    6,250 words, not 7,250.
13. **The phrases were ordered by the corpus, and their description overstated the stress.** 75 of the 482
    were spelled entirely with A1's words and forms, at a median position of 66; 23 are printed with a word
    Wiktionary's headword leaves unmarked. None was carded twice with A1.
14. **Every id was positional and a rebuild is not byte for byte.** One fetch on 2026-11-19, then `--no-fetch`
    into a scratch copy: two runs agree byte for byte with each other, and differ from the shipped decks — A1
    the same 500 words with three notes' sentences changed and four notes in another position, A2 six notes'
    sentences, the phrases 92 notes in another position. The alphabet reproduced exactly.
15. **The pace**: the alphabet 7 days; the first greeting day 18 (спасибо) and day 107 (привет); A1 done on
    day 107; B1 begun on day 258; the whole shelf 1,354 days, 3.7 years.

### What was built

- **Note ids pinned** (`russian-ids.json`, 6,765 rows seeded before anything moved, the alphabet included;
  6,820 with the sounds deck and the inserts). Checked two ways. From the files, all eight decks against
  `main`: of 6,765 old ids 6,744 name the same word, 21 are retired, none is reused; 6,638 notes are
  byte-identical in every field, 84 are changed by an entry of the record (the 33 letters among them) and 22
  have only a bracket wrapped (below). In a browser: a reader holding the old Alphabet, A1 and phrases with
  twenty notes scheduled in BOTH directions pressed Update on each ("33 cards corrected"; "49 new cards, 53
  cards corrected"; "8 cards dropped from the list (kept here, with their progress)") and kept all forty
  schedules on the same words, the four dropped notes among them staying on the device.
- **A Russian record** (`russian-fixes.json`, applied by `russian-fix.js` to every deck of card type `torfl`),
  with an order (`russian-order.json`, `russian-order.js`) and the pin: German's model. HAND EDITS ARE IN THE
  RECORD; the generator gained two things only — `extra.py`, which builds a card for a named word with the
  generator's own stages, and one line of `build_deck.py` (a table is looked for on every entry of a note).
  The rule of finding 1 is LEFT AS IT IS and documented where it stands: changing it would change what every
  level's rebuild selects.
- **49 notes for A1** (ids 501 to 549). 28 BUILT by `extra.py` from the English Wiktionary (kaikki.org) and
  Tatoeba, every sentence named by id and chosen for what an A1 reader has met: себя, весь, так, такой, чем,
  просто, конечно, ладно, ну, раз, правда, больше, лучше, раньше, более, возможно, может быть, жаль,
  действительно, плохо, быстро, при, парень, and the courtesies не за что, до встречи, большое спасибо, добро
  пожаловать, приятного аппетита. 21 MOVED byte for byte: thirteen to ninety from A2 (13) and a first exchange
  from the phrases (как вас зовут, как тебя зовут, я не понимаю, сколько это стоит, вы говорите по-английски,
  я не говорю по-русски, до завтра, где туалет), each `dropDup`ped where it was with its row in `_retired`.
  7 of the 100 commonest lemmas are now on no deck (было, знаешь, все, потому, то, давай, бог) and 2.4% of
  A1's sentence tokens are forms no A1 card shows.
- **51 cards repaired**, each with its source in the record: the three tables and the three possessives'
  sentences (finding 5); здравствуйте and здравствуй with Wiktionary's own labels; 22 verbs of motion with a
  line saying which of the pair this is and naming the other (Wikipedia, "Russian grammar", revision
  1382046455); the case on из-за, против, над and между (the same article); "noun after it" on fifteen
  numerals and the thirteen moved ones (Wikipedia, "Russian declension", revision 1378080150); об and обо on о; у's second meaning reworded.
- **The answer taken off its own question**: every bracket of an English side that holds a form the card
  itself shows is wrapped (`uc-eg`, 25 cards) and hidden wherever the English side stands under "Say it in
  Russian"; the Russian → English card is unchanged.
- **An order for A1** (`russian-order.json`): 136 notes by hand — the courtesies, a first exchange, the
  pronouns, ten verbs, the question words, zero to ten, the commonest function words, then the words finding 1
  restored — then the frequency order with the days of the week from note 151 (day 31), the numbers above ten
  from 201, the colours from 251, the months and the seasons from 301, and look-alikes forty apart. привет is
  day one, the courtesies take three days, the pronouns end on day 6, мочь is day 10. Over the deck 86.8% of a
  sentence's words have been met on arrival and 937 of 1,645 sentences can be read whole (647 of 1,500).
- **`Russian — Sounds and spelling`** (27 notes, one card each, card type `rusound`, between the alphabet and
  A1): nine cards on the vowels (о, а, е, я without the stress; ё, ю, ы, у; и and е after ж ш ц), twelve on
  consonant letters and groups (ь, ъ, the [j] of е ё ю я, й, г as [v], ч in что, щ, ж and ш, ц, -ться, х, р)
  and six rules (the letters that look Latin, the stress mark, hard and soft, final devoicing, assimilation,
  silent consonants). Sounds and English comparisons are cells of Wikipedia's Help:IPA/Russian (revision
  1383914368), rules its notes and sentences of "Russian alphabet" (1381885718) and "Russian phonology"
  (1385867680); every example word is an A1 card with its speaker, A1's stress and the English Wiktionary's
  transcription, copied by machine.
- **The alphabet rebuilt from a source**: each letter's name, sounds and English equivalent are the three
  cells of the Letters table of "Russian alphabet" (the same revision), each example word an A1 card with
  Wiktionary's transcription. Same card type, fields, templates and ids. `alphabet.py` is deleted;
  `build-russian-sounds.js` writes both decks.
- **The phrases tiered by reading level** (97 A1, 42 A2, 45 B1, 25 B2, 17 C1, 18 C2, 230 no deck), their
  description saying that the deck can begin beside A1; **the pace stated** in the alphabet, sounds, A1 and
  phrases descriptions and held to the order by `russian-order.js`; **the counts recounted** on every run.
- **`check-torfl.js`** asserts the pinned id in place of the positional one. **CI**: `russian-fix.js --check`
  and `build-russian-sounds.js --check`. **Shared files touched**: `.claude/build-lang-decks.js` (one rule:
  the Russian sounds deck ranks after the alphabet), `lang-decks.js` (regenerated), `checks.yml` (two steps).

### What was decided against, and why

- **Rebuilding any level, or fixing the selection rule in `select.py`.** A rebuild is not byte for byte, each
  level is cut against the ones below it, and a changed rule re-selects all six.
- **Re-ordering A2 to C2.** 93% of a card's sentence words have been met on arrival.
- **Stress marks on the example sentences.** No open source marks them; an accentuator would be typing stress
  by hand, and homographs (за́мок, замо́к) are where it would be wrong.
- **A grammar deck** (the cases, aspect, ты and вы). The cards show the forms; the rules quoted on cards here
  are the three a card could not be read without (motion, numerals, a preposition's case).
- **Cards for всё, все, то, давай and the other forms.** Each is on its lemma's card, whose table and
  sentences show it; весь's card glosses the two.
- **Carding the refused film words** (умереть, смерть, бог, полиция, кровь, война: on no deck). The plan's
  refusal is the owner's; where each belongs is a level's inventory, not a beginner pass.
- **The case a verb governs, the comparative on every adjective, the instrumental of два.** Each needs its
  Wiktionary entry read for some hundreds of cards.
- **Subdecks for the sets.** The app deals subdecks in parallel, a day apart.
- **A changed card type for the alphabet.** Its ids and templates are what a reader's progress hangs on.

### Limits to know about

- **The head's sentences are still long**: over the first fifty notes 47% of words met and 6 of 150 sentences
  whole (62% and 8 before): courtesies arrive before the words their sentences use.
- **A2 to C2 and the phrases were not read card by card**; the repairs above A1 are the verbs of motion.
- **That the 49 additions are Elementary material is a judgement**, as the A1 description says.
- **A reader who already holds A2 or the phrases keeps the 21 cards that moved** and meets them again in A1.
- **насчёт names no case** (the article does not list it), and хорошо and ну share the first gloss "well".
- **The sounds deck's small labels** (stressed, unstressed, last in the word) say where the letter stands in
  the words under them; they are labels, not quoted rules. It has no card for the letters that sound as an
  English speaker expects, and none for intonation.
- **The bracket hidden on the English → Russian card stays hidden on that card's answer side**; the other
  direction shows it.
- **`extra.py`'s cards are in the record, not rebuilt in CI**: the cache it reads is 1.3 GB.
- **The whole shelf is now 6,286 words, 474 phrases and 60 notes of letters and sounds: 1,363 days at the
  default pace, 3.7 years**; привет is day 8 for a reader who finishes the alphabet first, A1 ends on day 120.

## The Urdu beginner pass (2026-11-19)

On request, the audit the Japanese, Mandarin, Spanish, Italian, German and Portuguese decks had been given:
**what does a learner with no Urdu, and no knowledge of its script, meet in the order the shelf itself
recommends** — Alphabet, A1, A2, B1, B2, then the phrases? Every figure was measured on the six decks as
shipped that morning, at the language default of ten new cards a day with both directions together, which is
five words a day. The rules are in the `.claude/urdu/` entry above and in `.claude/decks/README.md` ("The
Urdu decks"); this section is the reasoning. No Hindi, Arabic or Persian pass had landed to borrow from.

**The generator's claim was proved first**: one fetch of the live sources (kaikki, Tatoeba, the subtitle
list, `wordfreq` on `PYTHONPATH`), then `--no-fetch` into a scratch copy, and all six files came out with
the committed checksums. So, unlike the Spanish, German and Italian decks, a fault the generator can fix IS
fixed in the generator, and only a decision about one card or one order is in a record.

### What the audit found, by what it costs a beginner

1. **The script cannot be sounded out, and no card showed a vowel mark.** 328 of A1's 500 headwords (66%)
   have a short vowel no letter writes, 136 a و or ی that is one of two or three vowels, and only 89 can be
   read off the letters alone (A2 91% ambiguous, B1 91%, B2 90%). The alphabet deck taught zabar, zer, pesh,
   tashdid and jazm on one example each, and then no headword of any level carried a mark again; three
   adverbs were printed without their do zabar and romanised -an (فورا fauran). No card taught do zabar,
   khari zabar or the izafat.
2. **The second commonest word of the language was on no card.** میں is "I" (ma͠i) and "in" (mẽ); the card
   kept one etymology and gave "I". A card of two readings showed only the first (شکر śukr "thanks" over
   the sense "sugar", śakar).
3. **The greetings were late, on another deck, or nowhere.** Thank you was note 137 (day 39, the alphabet
   first), yes 52, خدا حافظ 449 (day 101), سلام 425; آداب was B1's note 667 (day 395); سلام علیکم, اللہ حافظ,
   how are you, what is your name, good morning and good night were in the phrases deck, last on the
   shelf: day 762 on. On no card at all, for want of a Wiktionary entry: السلام علیکم and its answer,
   مہربانی, براہ کرم, معاف کیجیے, جی ہاں, آپ کیسے ہیں, میں ٹھیک ہوں, and the postposition تک.
4. **A1 was dealt by lemma frequency and the closed sets were scattered.** Day one was کا · میں · ہونا ·
   کرنا · سے, and نے on day three is the list's doing, not a teaching choice. One to ten ran from note 11
   to 416; eleven and twelve were 436 and 437, thirteen to nineteen in A2 (536 to 686), the tens in A1 and
   A2, zero in B1; of the 72 compound numbers from twenty-one to ninety-nine, each of which has a form of
   its own, 45 were carded (43 in B2, 2 in B1) though Wiktionary defines all 72. The days were notes 376 to
   473. Four months of twelve were carded (two in A2, two in B1): Wiktionary defines all twelve, eight as
   proper nouns, which `extract.py` does not read. The question words ran from note 16 (کیا) to 404 (کب).
5. **The agreeing forms were missing where sentences use them most.** کا had no Forms row and no table:
   کی and کے were on no card. میرا, ہمارا and تمہارا showed no feminine or plural (the pronoun entry led and
   the determiner entry held the table); A1's sentences use میرے 33 times and میری 29. The 24 commonest verbs
   of A1 (کرنا, جانا, دینا — the ones on Wiktionary's full table) showed the present, the continuous and
   three imperatives but NO future, while the rarer verbs, on the generated table, did; ہونا showed تھا and
   not تھی. Nouns were sound: 240 of 243 carry their gender, 160 an oblique plural.
6. **The romanisation was two schemes.** It is Wiktionary's, and 87 of 3,799 fields carried another
   system's letters (š for ś, č, ž, ḥ, ṣ, ẓ, ḵ, ğ, a curled ’ for ain, ē, ō, w, ṉ: 2 in A1, 12 in A2, 25
   in B1, 46 in B2, 2 phrases). Three were wrong against their own spelling (توڑنا tornā, بڑھنا baṛnā, دراڑ
   darār: Wiktionary's headword lines). Otherwise sound: the consonants of the Roman field agree with the
   spelling on 3,480 fields, 175 more double a consonant the spelling writes once (no tashdid), 60 read a
   ن as nasalisation; length is marked on 2,672, retroflexes on 326 of 328. The alphabet's 56 example
   words carry the same romanisation as their level cards. Against the Hindi decks: 1,581 words are on
   both shelves (by Wiktionary's Hindi spelling), 1,258 with the same Roman field; the rest differ by
   Wiktionary's own conventions (a final ہ is -a here and -ā there, ain is written here).
7. **Nothing the alphabet deck said about a sound could be traced.** Its description named "the standard
   description of Urdu's alphabet and sounds". Sixteen of its English comparisons are not the ones
   Wikipedia's key gives (p as in spin for spot, r as in Spanish pero, ں as in French bon, "a throat sound
   in Arabic"), and "never starts a word", "light and clear" and "rare, in words from Persian and French"
   are in no source read here. No Nastaliq face was installed where the decks were built: the rendering
   had not been looked at.
8. **Card ids were positions.** All six decks; a re-ordered A1 would have moved every schedule.
9. **The reverse card was mostly sound.** No two notes share an English field (the generator's `not X`
   labels); 9 groups share a first gloss in A1, 7, 11 and 29 above. 20 of 3,835 English sides contain
   their own romanised answer, because the English word IS the loan (paisa, film, hajj). The pronouns'
   meanings are Wiktionary's grammar wording.
10. **Example sentences**: 7 words at the median (42 at most). On arrival 67% of a sentence's words had
    been met in A1 and 89 of 1,051 sentences could be read whole (first fifty notes 57%, 6 of 150); 19% of
    the words in A1's sentences were on no card of any level; 87 are about Tom or Mary. A2 has sentences on
    340 of 750 cards, B1 254 of 1,000, B2 100 of 1,500.
11. **The pace was stated nowhere**: the alphabet to day 12, A1 to 112, A2 to 262, B1 to 462, B2 to 762,
    the phrases to 771; 3,855 notes, 2.1 years.
12. **The levels are honest about what they are, except at the top.** No headword is a card of a lower
    level (a form on a lower card: 4, 4 and 19). The median lemma rank of a level's first 300 is 188, 688,
    1,520 and 3,010; 528 of B2's 1,500 are under two per million. B2's description did not say that it is
    the top or why.
13. **The phrases**: 49, of which 8 were spelled entirely with A1's cards, all everyday formulas; 33 use a
    word no level cards (Arabic and Persian formulas). The order was Tatoeba's count.

### What was built

**In the generator** (`.claude/urdu/`; every level rebuilt, and the rebuild proved twice):

- **The word with its vowel marks**, first on the forms line, wherever Wiktionary's headword line writes
  them and it is the same word letter for letter (`extract.marked_of`, `build_deck.marks_item`): 361 of
  A1's 537 cards, 578, 756 and 972 above. The do zabar and khari zabar a headword leaves out are there.
- **Both readings of a spelling that has two** (`readings`): میں is `ma͠i · mẽ` with the postposition's
  meanings, بہتر "better" and seventy-two. The reading is NOT written beside its sense: `English` is the
  front of the reverse card (a screenshot caught that).
- **The future on the full verb table** (`full_future`: its cells carry the pronoun and no tense tag), the
  oblique infinitive on every table, and تھی / تھیں on ہونا: 63 verbs gained a future.
- **A possessive's and کا's feminine and plural** (`table_entry`, `gendered`): the determiner entry's
  table when the pronoun entry has none, which also gives وہ and یہ their oblique forms (اس, اسے, ان).
- **One romanisation scheme** (`ur.roman_norm`, 91 fields and every table cell) and **a retroflex or a
  breath the spelling shows** (`ur.roman_fit`: the three wrong ones, restored only when the consonants of
  spelling and romanisation line up otherwise).
- **The alphabet deck sourced**: every English comparison is a cell of Wikipedia's Help:IPA/Hindi and
  Urdu (revision 1367857599), every rule a quoted phrase of "Urdu alphabet" (revision 1385216687), and
  `alphabet.py --verify` checks 52 cells, 19 phrases and the four groups of letters that sound alike
  against the two revisions. Four notes added: do zabar, khari zabar, the izafat, and و as a short u after
  خ. Its description says what the script does not show, with the figures of finding 1.
- **`words_below` reads the record**, so a level rebuilt alone is dealt the list it was dealt before a
  card moved out of it.

**In a record** (`.claude/decks/urdu-fixes.json`, applied by `urdu-fix.js`, on the German model):

- **Note ids pinned** (`urdu-ids.json`, 3,855 rows seeded from the shipped positions, checked equal),
  before anything moved. Checked in a browser with the decks as shipped: a reader holding the old
  Alphabet, A1 and phrases with seven notes of each studied in BOTH directions took the three Updates and
  kept the same 42 ids on the same words and letters with their schedules; the eight notes the phrases
  deck dropped stayed on the device.
- **72 cards moved down** (a move is a row, never a copy: `urdu-fix.js` takes the generator's own card,
  and the old number goes to `_retired`). To A1: eight formulas of the phrases deck, آداب, zero and two
  months from B1, thirteen to nineteen, six tens and two months from A2. To A2: 45 compound numbers from
  B1 and B2.
- **36 cards added**, their fields built by `inserts.py` with the generator's own code: eight months
  (Wiktionary's proper-noun entries), 26 compound numbers (Wiktionary's entries no fill reached), and
  two Tatoeba sentences as phrase cards (جی ہاں, 477094; میں بھی ٹھیک ہوں, 1580444), romanised by joining
  Wiktionary's romanisation of each word.
- **An order** (`urdu-order.json`, computed by `urdu-order.js` from the pinned number): A1's first 75
  notes by hand, then frequency with eleven to a thousand from note 101, the days from 151 and the
  months behind them, the colours from 201; A2 with twenty-one to ninety-nine as its last 71 cards; the
  phrases by the lowest level that spells them. A greeting and thank you are day one, how are you day
  four, zero to ten days 12 to 14, نے day 16.
- **The descriptions**: each ends with a paragraph the record rewrites and recounts on every run — what
  moved, the order, the pace, and on B2 that it is the top and why there is no C1.
- **CI**: `urdu-fix.js --check`, `urdu-order.js --check`, `check-urdu.js` (now reading the pin).

After it: A1 537 notes, A2 806, B1 994, B2 1,457, the phrases 41, the alphabet 60; 3,895 notes, 779 days.
In A1 69% of a sentence's words have been met on arrival and 15% are on no card (67% and 19%).

### What was decided against, and why

- **A C1.** The plan's §10 stands: the source has nothing left, and B2's description now says so.
- **Moving the romanisation off the front.** It is the owner's decision (the plan's §1), and finding 1 is
  the reason for it: a new word cannot be read without it.
- **Cards for السلام علیکم, please and تک.** No source the decks are built from defines them, and a
  romanisation is never typed. آپ کیسی ہیں (Tatoeba 4272499) was left out for that reason: کیسی is on no
  Wiktionary entry. The A1 description lists what is missing.
- **A card for the silent و** (خواب). Wikipedia's article says it is not pronounced; Wiktionary romanises
  the word xvāb. The two sources disagree, so the deck says nothing.
- **Folding the phrases deck into A1.** Its eight A1 formulas moved; the other 41 are idioms, proverbs and
  Arabic formulas, and they are now in reading order.
- **Rewriting Wiktionary's meanings** (the pronouns' grammar wording, the 20 loans that name themselves)
  and **shorter sentences for the head**: a content pass of its own.
- **Feminine verb tables.** A table is one gender; the feminine is shown where it is irregular (the past)
  and on ہونا.
- **Subdecks for the sets.** The app deals subdecks side by side.

### Limits to know about

- **The head's sentences are still long**: over A1's first fifty notes 52% of words met (8 of 128
  sentences whole); the courtesies have few sentences and the common words' are Tatoeba's.
- **The marked spelling is Wiktionary's headword line**, on 68% of the cards; where the line is unmarked
  the card shows none, and the marks are not checked against the romanisation.
- **`roman_norm` is a rule over letters**: á (two cards) and EḌZ are left as the source writes them.
- **Rebuilding one level needs the levels its added cards came from** rebuilt with it (`urdu-fix.js` says
  which): a moved card is not stored in the record.
- **`alphabet.py --verify` and `inserts.py --check` need the cache and are not CI steps.**
- **The Nastaliq face**: screenshots were taken with Noto Nastaliq Urdu installed for the purpose (phone
  width, right to left, no overflow); a device without a Nastaliq face falls back to Naskh, as before.
- **A reader who already holds the phrases deck, A2, B1 or B2 keeps the cards that moved** and meets them
  again where they now are.
- **Not read card by card**: the 72 moved and 36 added cards were; the other 3,787 are as generated.

1. **The words of a first conversation were late, in another deck, or nowhere.** bonjour was note 102 of
   A1 (day 21), salut 99, pardon 150 (day 30), bonsoir 229 (day 46), de rien 307 (day 62), au revoir 349
   (day 70). s'il vous plaît, s'il te plaît, excusez-moi, d'accord, enchanté and à bientôt were cards of
   no deck; ça va, comment allez-vous and je m'appelle were in the phrases deck, which the shelf lists
   after C2 (day 1,450 at the earliest). The generator's own description lists "greetings" first among
   the syllabus themes; its word list is a frequency cut of film subtitles and prints none of these.
2. **Twenty-nine everyday words were cards of no deck.** il y a, est-ce que, aujourd'hui and fois (four
   of the commonest two hundred words of the list the decks are ordered by); the numbers treize to
   dix-neuf, trente to quatre-vingt-dix and mille, so that A1 could count to twelve, then twenty, then a
   hundred; and nord, sud, est and ouest. pouvoir, vouloir and devoir were A2 cards (days 97 to 120),
   parce que was A2's note 114 though pourquoi is A1's, and mettre and premier were B1's notes 6 and 8
   (day 207).
3. **A1 was dealt by a subtitle frequency list.** Day one was de, je, pas, the articles and que. Two to
   ten ran from note 67 to note 292, eleven and twelve were 407 and 376, the days of the week 324 to 374,
   the months 360 to 413, and l'été was note 62 because the list counts été, the participle of être.
4. **Nothing said how a word is read**, in the language where spelling says least. Of A1's 441 headword
   forms, 89 end in a consonant letter that is not said, 116 hold a nasal vowel, 111 a final e that is
   not said, 59 carry an accent, and 387 hold at least one spelling without its English value; 605 of
   1,290 example sentences hold an elision. Every card prints IPA on its back, which says what the word
   sounds like and not why, and nothing mentioned liaison, elision or the two kinds of h.
5. **Ninety nouns printed the wrong article.** Where the dictionary's head line reads "m or f" the
   generator printed la: la bus and la légume in A1, l'amour as une amour in A2, la poison, la graphique
   and une hymne in C1, and 79 nouns for a person (la touriste, la médecin, une élève) with the masculine
   nowhere on the card. 5 / 4 / 6 / 8 / 56 / 11 by level. Otherwise gender was sound: 209 of A1's 228
   nouns carry their article (the other 19 are the days and months, by the generator's own rule), all 31
   that elide carry un or une, and irregular plurals and feminines are given.
6. **tu and vous did not say to whom.** tu read "you"; vous read "you, to you, yourself, yourselves". ne
   and pas both read "not" and neither named the other. Reflexives and the passé composé with être were
   sound: the five pronominal verbs carry their pronouns through every tense, and each verb names its
   auxiliary (10 take être) and prints je suis allé(e).
7. **Verbs were sound.** All 45 A1 verbs carry the present, passé composé, imparfait, futur simple and
   impératif. Of the 135 verb forms their examples mark, 58 are present, 37 the infinitive, 29 the past
   participle, 3 imperfect, 3 the present participle and 4 a tense the card does not show (ferais, meure,
   vive, but).
8. **The reverse card was sound.** No two notes of any deck had the same English and the same part of
   speech unhinted — the generator already writes `not X` on such pairs. Two A1 pairs had the same
   English under different labels (ne / pas, l'an / l'année). Notes that share only a first gloss: 15,
   10, 24, 61, 106, 2 and 22 groups, A1 to the phrases, left alone. 46% of A1's notes ask with three or
   more senses.
9. **Example sentences are eight words at the median at every level**, and over A1 73% of their words
   had been met when the card arrived (49% over the first fifty notes, 3 sentences of 149 readable
   whole); 86% to 90% from A2 to C2, 95% in the phrases.
10. **The phrases deck was last on the shelf and 153 of its 402 expressions are spelled with A1's
    words.** Its description gave an order "by how common the expression is"; its subtitle claimed no
    level. Seven of its cards were greetings whose example sentences were not the greeting (ça va
    illustrated by Est-ce que ça va durer encore longtemps ?).
11. **The pace was stated nowhere**: A1 was 87 days, the six levels 1,449 days (4.0 years), the phrases
    81 more.
12. **C2 holds 431 notes against C1's 3,231 because that is what its source prints.** The six pages of
    the third-party list run 384, 554, 893, 1,673, 3,220 and 376 words; 72 more are authored for C2. The
    generator's entry above says why the deck is kept and what its description tells the reader: the
    top band of a subtitle corpus is its own character (science fiction, medicine, crime), not the
    register a DALF C2 candidate is examined on.

### What was built

- **Card ids pinned** (`french-ids.json`), before anything moved. A1 (433 notes, highest 446) and B2
  (1,653, highest 1,654) were already not positional, `paradigm-fix.js` having folded notes away. Checked
  in a browser: a reader who had studied five cards of the old A1 took the Update and kept the same five
  ids on the same five words with the same schedules, and all 433 old ids stood on the same word.
- **A record of its own** (`french-fixes.json`, applied by `french-fix.js`), beside `paradigm-fixes.json`,
  which stays the record of the folds and runs first. It was not built into `paradigm-fix.js` because
  that file is three languages' paradigms and neither an order nor a pin is Italian's or Portuguese's.
- **Forty-three notes for A1** (`insert`, ids 447 to 489): the 29 above, new; 7 from the phrases deck
  (five rewritten with sentences that are the greeting, two verbatim); 7 from A2 and B1, verbatim but
  for devoir, two of whose three sentences were the noun. `dropDup` takes the fourteen out where they
  were; a reader who already holds the old card keeps it. Meanings and IPA are the English Wiktionary's
  (kaikki, read 2026-11-16) or the moved card's own; every sentence is a Tatoeba sentence named by its
  French and English ids in the entry's `why`, a Wiktionary usage example, or the moved card's.
- **An order for A1** (`french-order.json`): 86 notes by hand — the courtesies, a first exchange, the
  subject pronouns, être and nine verbs, ne and pas, the question words, zero to ten, the commonest
  function words — then the frequency order with each closed set after the word that introduces it (the
  days at notes 139–145, the numbers above ten at 173–191, the months at 202–213, the compass points,
  the seasons, the colours) and look-alikes forty notes apart. Day one is bonjour, salut, bonsoir, au
  revoir, merci; the courtesies take three days.
- **The gender the dictionary gives** (`gender`, 90 notes): le first, as its head line prints it; for a
  person both forms beneath (le touriste, la touriste; un élève, une élève); masculine alone where the
  feminine it lists is regional (légume, poison). The headword's pin row is renamed, the number kept.
- **Twenty notes rewritten** (`notes`): tu and vous say singular informal and plural or formal; ne and
  pas each name the other with je ne sais pas; bonjour gains hello and loses a North American goodbye;
  salut is marked informal; fourteen adjectives with one form for both genders say so. Six reverse-card
  hints (l'an / l'année, s'il vous plaît / s'il te plaît, comment ça va / comment allez-vous).
- **The phrases tiered by reading level**: 153 / 116 / 68 / 14 / 7 / 1 by the lowest level that spells
  them (a regular -s, -x, -e or -es counted as spelled), 36 that use a word no level cards last. The
  description says so and says the deck can begin beside A1.
- **`French — Sounds and spelling`** (43 notes, one card each): 16 vowel spellings including the five
  nasal vowels, 17 consonant spellings and endings (the six silent final consonants, -er, -ent), and 10
  rules (the five accents, œ, elision, liaison, the two kinds of h, the space before ? and !). Every
  position, IPA value and example is a row of Wikipedia's "French orthography" tables at revision
  1385602140; the rules quote that article, "Liaison (French)" 1383148088, "Elision (French)"
  1334000091 and "Aspirated h" 1348655490. Every example word is an A1 card whose own printed IPA agrees
  with the row, with its speaker.
- **The pace stated** in the A1, phrases and sounds descriptions (A1 is 96 days), and every description
  count that moved corrected. Three "three apiece" counts were already wrong before this pass (A2 said
  587, the file had 566) and are set to what is there.
- **CI**: `french-fix.js --check` and `build-french-sounds.js --check`. `paradigm-fix.js --check` is
  still run by no workflow: it is shared with Italian and Portuguese, whose own passes were under way in
  parallel, so it was left for whoever owns all three to gate.

### What was decided against, and why

- **Running the generator.** `run.py` downloads the live kaikki and Tatoeba exports (about 760 MB) and
  refreshes every gloss and sentence of the level it rebuilds; nothing in this pass needed it.
- **Re-levelling A2.** Some eighty words a beginner's course teaches early are A2 cards (femme, temps,
  travailler, acheter, comprendre). The boundary is the source's, A2 begins on day 97, and only the
  five words above were moved.
- **Re-ordering A2 to C2.** 86% to 90% of a card's example words have been met on arrival there.
- **Subdecks for the sets.** The app deals subdecks in parallel, a day apart.
- **A first-words deck**, for the Spanish reason: a reader who adds only A1 would go on missing them.
- **Asking the reverse card with the first sense only.** No pair was truly ambiguous but the two fixed.
- **Shorter sentences for the head.** The order moved the first fifty notes from 3 to 9 sentences
  readable whole, and from 49% to 45% of words met: the head is now greetings, which sentences use less
  than de and que. Replacing Tatoeba's sentences is a content pass of its own.
- **English comparisons on the sounds cards** ("like the a in father"). The article gives none, so the
  comparison is the speaker button.
- **A grammar deck.** Nothing here could be quoted for a rule beyond what the cards already say.
- **Cards for the other words no level has**: cas, instant, tour, sang, poche, fou, parole, origine and
  some thirty more that only the phrases deck uses. Listed by `french-order.js --unspelled`.

### Limits to know about

- **The syllabus could not be cited.** That the courtesies and numbers are A1 material rests on the
  generator's own list of the DELF A1 themes; the reference that turns themes into words is a book this
  repository does not hold.
- **The sounds deck quotes four articles and carries no English approximation.** A learner hears a
  sound only through the device's French voice. Stress, intonation and the dropping of e in speech are
  not carded: the articles do not treat them in a quotable rule. A1 has no noun with an aspirated h, so
  that card's example words are mute-h words, labelled as such.
- **Example words are chosen by a pattern and checked against the card's IPA**, not by ear. A word
  whose printed IPA is its second pronunciation could be mis-filed; none was seen in the report.
- **Eight cards of B1 to C1 are an inflected form beside its own headword** (le bijoux, délicate,
  domine, paraphrase, financière, perce, redresse, étale). Found, not folded: none is a beginner's card.
- **Fourteen notes left A2, B1 and the phrases.** A reader who holds those decks keeps the old cards
  after an Update and meets the word again in A1, on a new id.
- **`.claude/delf/check-delf.js` and `check-phrases.js` are not in CI.** Run by hand on 2026-11-16,
  check-delf's "repairs are in the deck" assertion fails on main and on this branch alike (it looks for
  a bare word where the headword carries its article), and the phrases deck's subtitle may not say DELF
  or DALF, which is why it says "A1's words".

## The Turkish beginner pass (2026-11-26)

On request, the audit the Japanese, Mandarin, Spanish, Italian, German, Portuguese, Indonesian and Urdu decks
had been given: **what does a learner with no Turkish meet, in the order the shelf itself recommends** — A1
to C1, then the phrases? Every figure was measured on the six decks as shipped that morning, at the language
default of ten new cards a day with both directions together, which is five words a day. The rules are in
the `.claude/turkish/` entry above and in `.claude/decks/README.md` ("The Turkish decks"); this section is
the reasoning.

**The generator's claim was proved first**: one fetch of the live sources (kaikki 463 MB, Tatoeba's three
exports, the subtitle list; the programme's PDF from its new address, the old one answering 404), then
`--no-fetch` into a scratch copy. A1, A2 and B2 came out with the committed checksums. B1 differed in two
sentence fields and C1 in one (Tatoeba's `Çok pis dövüştük` had gained its full stop; a new sentence of
`masraf` sorted before an old one), and the phrases deck in the position of 11 of its 483 notes, every field
and the description equal (the order is Tatoeba's count, which had moved). So the code is reproducible and
the sources are live: unlike the Spanish, German and Indonesian decks, a fault the generator can fix IS fixed
in the generator, and only a decision about one card or one order is in a record — the Urdu arrangement.

### What the audit found, by what it costs a beginner

1. **Every sentence is built of suffixed forms, and the cards showed a third of them.** Of the 4,561 words
   in A1's 1,493 example sentences, 2,289 (50%) were a headword or a form some A1 card shows; 921 (20%) were
   a form of an A1 word that NO card showed, by the dictionary's own tables: 316 possessed forms (`babam`,
   `köpeğim`, `ihtiyacım`, `gözlerini`), 93 imperatives, 91 pasts and 88 presents in a person other than the
   third, 56 aorists, 49 negatives, 43 adjectives with the copula (`üzgünüm`, `iyiyim`); and 1,351 (30%)
   were no form of any A1 card (Tom 69 times; the question particle 64; `hava`, an A2 card, 17). A noun card
   showed its plural and five cases (237 cards with the pronouns, 44 of them with a stem that changes:
   `kitap → kitabı`, `ağız → ağzı`, `çocuk → çocuğu`) and no possessed form; a verb card the third person
   of four tenses (the aorist's irregulars are there: `gelir`, `alır`, `olur`, `bilir`) and no negative, no
   command, no form for siz. Of the 216 verb forms A1's sentences mark, 8 are the infinitive, 59 a form the
   card shows and 149 neither. Vowel harmony was one sentence of each description ("a suffix's vowel
   follows the vowels of the word") and on no card: nothing said that -ler / -lar or -i / -ı / -ü / -u are
   one ending each.
2. **The courtesies were weeks, months or years away.** `evet` was note 17 and `lütfen` 75 (day 15), but
   `teşekkürler` was 129 (day 26) and `merhaba` 132 (day 27); `selam`, `günaydın`, `pardon` and
   `affedersiniz` were A2 (days 104, 163, 176, 177), `sağ ol` and `buyurun` B1 (days 247, 249),
   `hoş geldiniz` B2 (day 454), and `teşekkür ederim`, `rica ederim`, `iyi günler`, `iyi akşamlar`,
   `iyi geceler`, `hoşça kal`, `güle güle`, `adınız ne`, `benim adım`, `kolay gelsin`, `afiyet olsun` and
   `geçmiş olsun` were in the phrases deck, which the shelf lists after C1: day 861 at the earliest. On no
   card at all: `nasılsın`, `nasılsınız` and `görüşürüz` (Wiktionary files them as phrases of one word; the
   phrases stage wants two words and the level stages do not read phrases), and `özür dilerim` and
   `iyiyim` (no entry).
3. **A1 was dealt by subtitle frequency and the closed sets were scattered.** Day one was bir · bu · ben ·
   sen · o. One to ten ran from note 1 (`bir`) to 322 (`dokuz`), the tens from 341 to 467, `sıfır` was B2's
   note 249 (day 470) and `milyon` A2. The days of the week were notes 308 to 389, the months 364 to 433,
   the seasons 291 to 470, nine colours 229 to 444 with `kahverengi` and `gri` in B2, the ordinals 224 to
   300 with `dördüncü` and `beşinci` in B2. The pronouns: ben 3, sen 4, o 5, biz 101, siz 278, and `onlar`
   on no card (the programme's inventory names it; the dictionary files it as a form of `o`, and `o`'s row
   left its plural out). The question words: ne 7, neden 37, nasıl 39, kim 69, nerede 131, kaç 179, nereden
   191, hangi 207, `niye` and `niçin` in A2, `nereye` and `ne zaman` on no card. var 18, değil 19, yok 28;
   the question particle `mi` on no card (`select.py` excludes it by name), as `de`, "too" (11 sentence
   words). The verbs were early (olmak 6 … almak 36) except `yemek` 95 and `içmek`, A2's note 91 (day 119);
   `su` and `ad` were A2 too, though `meyve suyu` is an A1 card and `adınız ne` the first question.
4. **Nothing said how a letter is read.** 219 of A1's 500 headwords contain a letter that does not have its
   English value: ı 61, ş 49, ü 45, ç 36, ğ 26, c 25, ö 24, the circumflex 3, j 2 (A2 279 of 600, B1 485 of
   999, B2 599 of 1,197, C1 510 of 997). No deck and no description mentioned a sound, the stress, or that
   ğ is not a g.
5. **Thirty-odd sentences of A1 showed another word.** A sentence was matched to a card by any cell of the
   word's table: `demek` "to say" carried `Ben de gittim` ("I also went": `de` is its imperative too), `on`
   "ten" three sentences of `onu / onun / ondan` ("him, his, from him"), `varmak` "to arrive" three of
   `var` "there is", `iç` "inside" two of `için` "for", `etmek` `Et yer misin?` ("do you eat meat?"), `ay`
   "moon" a bear (`ayı`), `mart` a seagull (`martı`), `doğu` "east" two births (`doğum`). 39 A1 cards changed
   a sentence when the rules under "What was built" went in, 34 of A2, 43 of B1, 49 of B2 and 16 of C1.
6. **The reverse card was mostly sound, and did not tell sen from siz.** A1 asks English → Turkish with
   2.4 senses on average (173 of 500 notes have three or more). Notes sharing a first gloss: 6 groups in A1
   (adam and insan, geri and arka, tüm and bütün, ilk and birinci, bot and çizme, şurası and orası — only
   the last hinted, the generator labelling wholly identical English sides alone), 9, 10, 17 and 11 above,
   19 in the phrases (35 of 42 notes hinted). 6 fronts in A1 contain their own answer, every one a loan that
   is the same word in English (plan, park, jet, jeton) or a gloss that quotes it (22, 25 and 16 at B1 to
   C1). Wiktionary tags a sense formal or informal and the cards dropped the tag: `hoş geldin` and
   `hoş geldiniz` were both "welcome", `nasılsın` and `nasılsınız` would both have been "how are you".
7. **The example sentences are short and half-readable.** Three words at the median at every level (8 at
   most in A1, 13 in C1). In the order the cards arrive, counting a suffixed form as met only if a card
   shows it, 46% of a sentence's words had been met at A1 (94 of 1,493 sentences readable whole), 51% at
   A2, 56% at B1, 59% at B2, 62% at C1; over A1's first fifty notes 34%, with 2 of 150 sentences readable.
8. **The pace was stated nowhere**, and no deck said where to start. A1 was 100 days, A2 ran to day 220,
   B1 began on day 221, B2 on 421, C1 on 661, the phrases on 861: 4,776 notes, 957 days, 2.6 years.
9. **The levels are cleanly cut, and A1 is a school syllabus.** No headword is a card of two decks. A
   headword that is a form a lower card shows: 5 in A2 (`gelir` "income", `yazar` "writer"), 12, 9 and 3
   above, every one a word in its own right. The median rank of a level's first 300 headwords in the
   subtitle list is 464, 574, 1,857, 5,103 and 10,711: A1 and A2 are nearly as common as each other, because
   A1 is the programme's themes (`silgi`, `uçurtma`, `zürafa`, `jeton`) and A2 took the common words they
   left (`su`, `ad`, `hava`, `herkes`, `kapı`). Every description says, truthfully and at length, that the
   scope is a syllabus's and not an exam's, and from A2 Folio's own.
10. **The phrases were in the order of Tatoeba's counts, not of their level.** Of the 118 everyday phrases
    11 are spelled entirely with words and forms an A1 card shows (7 more by A2, 3 by B1, 3 by B2, 2 by C1,
    and 92 use a word or form no card shows); of the 304 idioms 21, 42, 26, 20, 9 and 186; of the 61
    proverbs 5 in all and 56 none. 202 of the 483 have no sentence.
11. **Card ids were positions**, on all six decks.

### What was built

**In the generator** (`.claude/turkish/`; every level rebuilt, and rebuilt again AFTER the record had moved
cards, one level at a time in a scrambled order over the shipped decks: all six files equal to the first run):

- **Two possessed forms on every noun row**, `my` and `his, her` (`kitabım`, `kitabı`; `arabam`, `arabası`),
  read from the dictionary's table as the cases are: 1,880 cards on the five levels. **The negative of the
  present and the two commands on every verb row** (`gitmiyor`; `git`, to sen; `gidin`, to siz): 593
  cards. **A pronoun's plural where it is no card of its own** (`o`: `onlar`, `bu`: `bunlar`, `kim`:
  `kimler`). Each cell is checked by its shape, and the command to siz against the corpus: the table's
  `diyin` (391 in the subtitles; `deyin` 4,004) is dropped and reported, as a passive verb's missing
  imperative block is (`bilinmek`).
- **A sentence is no longer found by another word's spelling** (finding 5; `examples.forms_of`, strict): a
  form that is another live headword's spelling, a cell of a pronoun's table, or a cell of the word a
  verb's stem is (`var`). A number's suffix is not a word (`1972'de` had tokenised to `de`). Six listed
  nouns are not shown by a sentence in which their spelling stands as a verb (`bin`, `et`, `yaz`, `yer`,
  `de`, `iç`: `Bir otobüse bin`), and a hand table of five lines holds what no rule sees (`hala` for
  `hâlâ`, `vardı`). The twin rule was tried on every such word first and took `Bir köpeğim var` and
  `Saat kaç?`, which is why it is a list.
- **The register of a sense, printed after its gloss** where Wiktionary tags it formal or informal:
  44 cards, 19 of them phrases (`nasılsınız`: "how are you? (formal)"; `hoşça kal`; `lütfen`).
- **`tr.words_below` reads the record**, so a level, or the phrases deck, rebuilt alone is dealt the list it
  was dealt before a card moved out of it. `run.py` fetches the programme from its new address.

**In a record** (`.claude/decks/turkish-fixes.json`, applied by `turkish-fix.js`, on the Urdu model):

- **Note ids pinned** (`turkish-ids.json`, 4,776 rows seeded from the shipped positions and checked equal),
  before anything moved. Checked in a browser with the decks as shipped: a reader holding the old A1 and the old phrases, with
  25 and 27 notes studied in BOTH directions, took the two Updates ("38 new cards, 294 cards corrected";
  "19 cards corrected, 16 cards dropped from the list (kept here, with their progress)") and kept all 104
  card ids on the same words with their schedules; every one of the 983 old note ids still named its word,
  and the 16 notes the phrases file dropped stayed on the device.
- **31 cards moved down to A1** (a move is a row, never a copy; the old number goes to `_retired`): 16
  everyday formulas of the phrases deck; `selam`, `günaydın`, `affedersiniz`, `pardon`, `ad`, `su` and
  `içmek` from A2; `sağ ol` and `buyurun` from B1; `hoş geldiniz`, `sıfır`, `dördüncü`, `beşinci`,
  `kahverengi` and `gri` from B2. No headword is carded twice on the shelf.
- **7 cards added to A1**, their fields built by `inserts.py` with the generator's own code from the
  English Wiktionary's entries and Tatoeba: `mi`, `de`, `nasılsın`, `nasılsınız`, `görüşürüz`, `ne kadar`
  and `özür dilemek`, whose sentences are `özür dilerim`.
- **An order** (`turkish-order.json`, computed by `turkish-order.js` from the pinned number): A1's first
  100 notes by hand — the greetings and courtesies, the pronouns, a first exchange, sorry and excuse me,
  this and that, var / yok / değil with `mi` and `de`, fourteen verbs (yemek and içmek among them), the question words,
  zero to ten, five postpositions, five formulas — then frequency with twenty to a thousand and the
  ordinals from note 121, the days from 151, the months and seasons from 161, the colours from 201, the
  compass points from 301; the phrases by the lowest level that spells them, inside each subdeck (16 of
  the 102 everyday phrases, 24 of the idioms and no proverb by A1's cards and forms). `merhaba`
  and `teşekkür ederim` are day one, good morning to good night day three, `nasılsın` day five, the verbs
  days 11 to 13, the question words days 14 to 16, zero to ten days 17 and 18.
- **The descriptions**: each ends with a paragraph the record rewrites and recounts on every run — what
  moved, the order, the pace, where to start, what a card shows since the pass, sen against siz, and on A1
  what is still on no card and why.
- **Two reverse-card hints** in A1, the generator's own `not …` label: `teşekkür ederim` and `sağ ol`,
  both "thank you", which the record brought together.

**`Turkish — Sounds and spelling`** (24 notes, one card each, card type `trsound`;
`build-turkish-sounds.js` from `turkish-sounds.json`): the eight vowels, eight consonant letters (c, ç, g, ğ,
j, r, ş, y) and eight rules — the circumflex, the stress, the suffix with e or a, the suffix with i, ı, ü or
u, the present in -iyor, the final consonant that softens before a vowel, the suffix whose d becomes t, and
the particles written apart (`mi`, `de`). Every sound and English comparison is a cell of the letter's row in
the table of Wikipedia's "Turkish alphabet" (revision 1387730069), every note and rule a quoted run of that
article, of "Turkish phonology" (1384242891) or of "Turkish grammar" (1379006387); `sounds.py --verify`
fetches the three revisions and checks all 62 cells and quotations, and was seen to fail on an altered one.
Every example word is an A1 card with its speaker and the English Wiktionary's transcription
(`sounds.py --fill`), and **a rule's table of forms is read off the Forms rows of the A1 cards it names**
(ev, gün, göz, kız, oda, okul: plural and locative), so a rule shows only what a card shows.

**CI**: `turkish-fix.js --check`, `turkish-order.js --check`, `build-turkish-sounds.js --check` and
`check-turkish.js` (which was in no workflow, and now reads the pin).

After it: A1 538 notes, A2 593, B1 997, B2 1,191, C1 997, the phrases 467, the sounds deck 24; 4,807
notes, 963 days. In A1 49% of a sentence's words have been met on arrival (46%) and 152 of 1,601 sentences
can be read whole (94 of 1,493); over the first fifty notes 50% and 20 of 149 (34% and 2 of 150). A2 to C1:
55%, 60%, 63% and 64% (51%, 56%, 59%, 62%), the new cells alone.

### What was decided against, and why

- **Changing §8 of the plan.** The spine is the programme's vocabulary, B1+ is folded into B1, the names
  are English. The 38 cards A1 gained are said, in its description, not to be the programme's.
- **A grammar deck.** The suffix rules that can be QUOTED are cards of the sounds deck, each with forms off
  A1's own rows; the buffer consonants (`araba`, `arabayı`, `arabası`) and the verb's personal endings are
  on the cards and have no rule, no sentence having been found to quote for them.
- **More cells on a row.** The other persons of a tense (`gidiyorum`, `gittin`: 179 sentence words) would
  need five more cells on every verb; the aorist negative (`gitmez`) and the potential likewise. A row is
  eight cells on a noun and seven on a verb, three lines on a phone.
- **Cards for `nereye`, `onlar`, `ne zaman`, `özür dilerim`, `iyiyim`, `Türkçe`, `Türkiye`.** The English
  Wiktionary files the first two only as forms of another word, has no entry for the next three, and files
  the last two as names, which no stage reads; a meaning is never typed. `onlar` is on `o`'s row, `özür
  dilerim` is the sentences of `özür dilemek`.
- **Moving `iyiyim, teşekkürler` to A1.** The phrases deck holds it beside `iyiyim, teşekkür ederim`, and
  the generator tells the two apart with the label "not iyiyim, teşekkür ederim" — which, on the English →
  Turkish front, is most of the answer. It stays where its twin is.
- **Moving every common A2 word down** (`hava`, `herkes`, `kapı`, `zaten`). A1 is the programme's list
  (finding 9); what moved is what a first exchange needs. A2 follows directly.
- **Re-ordering A2 to C1**, where 51% to 62% of a sentence's words have been met; and **shorter sentences
  for the head**, the median being three words already.
- **Subdecks for the sets.** The app deals subdecks in parallel, a day apart.
- **Hints above A1** (9, 10, 17 and 11 groups share a first gloss) and for the loans that name themselves.
- **Cards for the letters read as in English**, and for the two l's and k's, which an English reader does
  not misread.
- **Help:IPA/Turkish as the source of the comparisons.** It is keyed by sound; the alphabet article's table
  is keyed by letter, which is what a card is, and one source keeps the comparisons of one kind.

### Limits to know about

- **A word whose own spelling is two words is fixed only where it was read**: the six listed twins and the
  five lines of the hand table are A1's shortest headwords. The same fault stands unread above A1
  (`gelir`, `yazar`, `okur` are B-level cards).
- **The forms are the English Wiktionary's table**, checked by shape and not by a second source, except
  the aorist and the command to siz, which the corpus witnesses.
- **`lütfen` reads "please (formal)"**: the tag is the dictionary's.
- **That the 38 cards are A1 material is a judgement here**, not a citation: the programme's "Dil
  İfadeleri" columns were not read for them, though 43 of the phrases deck's formulas occur in its text.
- **A reader who already holds A2, B1, B2 or the phrases keeps the cards that moved** and meets them again
  in A1.
- **Rebuilding one level needs the levels its moved cards came from** rebuilt with it: a moved card is not
  stored in the record.
- **`inserts.py --check` and `sounds.py --verify` need the cache or the network and are not CI steps.**
- **The head's sentences were not replaced**: over A1's first fifty notes half the words have been met.
- **Not read card by card**: the 38 added and moved cards, the head, A1's short headwords' sentences and
  the sounds deck were; the other 4,700 are as generated, with the new cells checked by rule.
- **`selamünaleyküm` (C1) has two sentences that do not contain it**: its table carries stray cells. Seen,
  left.
- **The whole shelf is 4,807 notes: 963 days at the default pace, 2.6 years.**


## The Latin beginner pass (2026-11-27)

On request, the audit the Spanish, German, Russian, Urdu and Turkish decks had been given: **what does a
learner with no Latin meet, in the order the shelf itself recommends** — A1 to C1, then the phrases? Every
figure was measured on the six decks as shipped that morning, at the language default of ten new cards a
day with both directions together, which is five words a day. The rules are in the `.claude/latin/` entry
above and in `.claude/decks/README.md` ("The Latin decks"); this section is the reasoning. The plan's §1
stands untouched: CEFR as a scope only, principal parts, macrons, full tables, the phrases deck, and §3's
Italian voice.

**The generator's claim was proved first**: one fetch of the live sources (kaikki 1.25 GB, the DCC list,
Tatoeba's three exports, the 149 Latin Library pages), all five levels built, then `--no-fetch` again.
The second run equalled the first byte for byte. Against the committed files: the same 5,250 words on the
same levels, every dictionary field and every description but B2's equal; **26 sentence fields and the
position of 133 notes differed**, every one of the 133 a word outside the DCC list, which Tatoeba's count
orders, and Tatoeba's export had moved in the fortnight since. So the code is reproducible and one source
is live: a fault the generator can fix IS fixed in the generator, and only a decision about one card or
one order is in a record — the Urdu and Turkish arrangement. The phrases deck was NOT rebuilt: its order
is Wikipedia's pageviews on the day it was fetched, and the pin now holds that order.

### What the audit found, by what it costs a beginner

1. **Nothing said how a word is read, and the speaker and the spelling describe two different
   pronunciations.** 241 of A1's 500 headwords carry a macron; the descriptions call it "the marks over a
   long vowel" and stop. No card or description gave the stress rule (about 95 of the 120 A1 headwords of
   three syllables or more are stressed on the antepenult, which only the rule tells), or that c and g
   are always hard, or what v, ae, oe, qu, a consonant i or a doubled letter is. The speaker is an
   Italian voice reading the word without its macrons — the Church pronunciation — while the macrons
   are the classical one: 138 of the 500 contain a letter the two read differently (v 60, c before a
   front vowel 29, h 16, g before a front vowel 16, ae and oe 11, ti before a vowel 8, gn 6, sc 4). One
   clause of each description said so ("rather than the classical one"); nothing said what differs.
2. **Thirteen words of the Core Vocabulary were cards of no deck, and nobody knew.** `select.py` admits a
   DCC word only through a Wiktionary entry of the DCC's part of speech — the guard written for `ā`, the
   letter — and the two sources disagree on `alius` (rank 37), `nihil` (55), `alter` (148), `ūllus` (178),
   `uterque` (243), `tot` (259), `quā` (336), `adversus` (460), `falsus` (633), `ecce` (643), `praesēns`
   (822), `rēctus` (823) and `quasi` (938); the run prints no line for a word it drops this way. The
   enclitics are left out as affixes: `-que` is rank 4 of the list, `-ve` 307, and `-ne` is on 24 words of
   A1's own sentences (`estne`, `vīsne`). `ā` and `ē` were on no card either (19 and 13 words of A1's
   sentences): `ab` showed no other form, and it was note 415, because the list files "ā ab abs" under ā.
3. **The words of a first exchange were the last cards of A1, or nowhere.** `salvē` was note 496 of 500,
   `valē` 499, `avē` 500 (day 100); `quaesō` 418, `minimē` 454. `grātiās agō`, `ita vērō`, `amābō tē` and
   `ut valēs` were on no deck, though Wiktionary has an entry for each; `quid agis` was the phrases deck's
   note 417 in Wikipedia's wording ("What are you doing?"), day 1,134. The description promised
   "greetings and politeness" first among its topics.
4. **A1 was dealt by the DCC rank and the closed sets were scattered.** Day one was et · sum · quī · in ·
   nōn. One to ten ran from note 48 (ūnus) to 486 (novem); the question words from 85 (ubi) to 434
   (nōnne), quis at 203; vōs was 123 and vester 271; the prepositions from 4 to 485. mālō was A2's note
   211, apart from volō and nōlō. The months were on no deck (the plan's §7: their headwords are
   capitals), kalendae was C1's note 408, nōnae C1's 1,485 and īdūs B2's 1,269: days 600 to 1,050.
5. **The dictionary form was sound, with three faults.** All 212 A1 nouns show genitive, gender and
   declension; 90 of 102 verbs four principal parts and the other 12 are deponent or defective by nature;
   52 of 53 adjectives their endings; the seven deponents are flagged twice. But `trēs` showed a
   nominative, an accusative and a vocative and no `trium` or `tribus` (a table row with no gender tag was
   dropped: 11 cards on the five levels); `ferō, ferre, tulī, lātum` and its compounds read "third
   conjugation" and nothing more (36 verbs whose head line says suppletive); and nothing teaches the
   endings as patterns — every table is one word's.
6. **The reverse card was mostly sound.** No two notes share an English side; 4, 2, 3, 6 and 11 groups
   share a first gloss. But `hic`'s card printed "adverb, hīc" as the label over "here" — on the English
   → Latin front — and 14 cards had a parenthesis that named the answer ("either... or... (seu...
   seu...)", "wolf (Canis lupus)"). The front asks for the headword; the principal parts and the macrons
   are on the back, and nothing said to say them.
7. **Example sentences**: 4 words at the median (67 at most), three on 499 of A1's 500 cards. On arrival
   64% of a sentence's words had been met as a form some card shows, and 304 of 1,497 sentences could be
   read whole (the first fifty notes: 47%, 1 of 150); 24% of the words in A1's sentences are forms no A1
   card shows and 10.5% are on no card of any level. 63 are about Tom or Mary. A2 has sentences on 740 of
   750 cards, B1 874 of 1,000, B2 1,017 of 1,500, C1 714 of 1,500.
8. **The pace was stated nowhere**: A1 to day 100, A2 to 250, B1 to 450, B2 to 750, C1 to 1,050, the
   phrases to 1,175; 5,875 notes, 3.2 years.
9. **The levels are honest about what they are, with one bad sentence.** No headword is a card of a lower
   level (25, 26, 15 and 8 are a FORM a lower card shows: `lātus` beside `ferō`). The median of a level's
   words in the classical count is 464, 152, 85, 29 and 11 per million. B2's and C1's descriptions read
   "Of the others, 0 are the last words of the … Core Vocabulary".
10. **The phrases** opened with Magna Carta, habeas corpus, anno Domini, memento mori, lingua franca: the
    order of Wikipedia's readers. 157 of 625 are spelled entirely with forms an A1 card shows and 212 use a
    word or form no level shows. None carries a macron, which the description says and the source
    explains (§11).
11. **Card ids were positions**, on all six decks.

### What was built

**In the generator** (`.claude/latin/`; all five levels rebuilt, then each rebuilt ALONE over the decks
with the record applied, in the order C1, A2, B2, B1, A1: every file equal to the first run):

- **A table row whose form has no gender tag** (`gendered`): `trium`, `tribus`, and the same on
  `quisquam`, `complūrēs`, `ūnusquisque` and the hundreds — 11 cards.
- **The shorter form on its word's card** (`forms_line`, `dcc_variants`): `ab` also `ā`, `abs`; `ex` also
  `ē`; `atque` also `ac`; `ut` also `utī`; `deinde` also `dein`. Two sources must agree — Wiktionary's
  head line calls it an alternative AND the DCC list names it; the first alone printed the Old Latin
  `quei` on `quī` and `at` on `ad`. **An interjection's plural** (`valē`: `valēte`).
- **A second headword is under the word, not over its meaning**: `hīc` is a Forms row of `hic`, and the
  English side no longer names it. **A parenthesis that names the headword is dropped** (`unname`): 14
  cards. A gloss that IS the word, because English borrowed it (forum, villa), is left.
- **`suppletive` stays in the class line** (`short_class`): 36 verbs.
- **The description of a level the DCC list gives nothing** (`ORDER_SPENT`: B2 and C1).
- **`latin_level.words_below` reads the record**, and `extract.entry` / `extract.glosses` are the entry
  builder shared with `inserts.py` (a refactor: `lex.json` and `classical.json` were re-extracted and
  have the checksums they had).

**In a record** (`.claude/decks/latin-fixes.json`, applied by `latin-fix.js`, on the Turkish model):

- **Note ids pinned** (`latin-ids.json`, 5,875 rows seeded from the shipped positions and checked equal)
  in a commit of its own, before anything moved. Checked in a browser with the decks as shipped: a reader
  holding the old A1 and the old phrases, with 25 notes of each studied in BOTH directions, took the two
  Updates ("17 new cards, 30 cards corrected"; "2 cards dropped from the list (kept here, with their
  progress)") and kept all 100 schedules on the same words; every one of the 1,125 old note ids still
  named its word, and the two notes the phrases file dropped stayed on the device.
- **33 cards added**, their fields built by `inserts.py` with the generator's own code from the Wiktionary
  entry (the list names a page and a part of speech; the macrons are the entry's). To A1: `nihil`,
  `alius`, `alter`, `ūllus`, `uterque`, `tot`, `quā`, `ecce`, `-que`, `-ne`, `-ve`, `grātiās agō`,
  `quid agis`, `ut valēs`, `ita vērō`, `amābō tē`. To A2: `adversus`, `falsus`, `praesēns`, `rēctus` and
  the twelve months (the adjective entry, the sense that names the month). To B1: `quasi`.
- **4 cards moved down** (a move is a row, never a copy): `mālō` from A2 to A1; `kalendae` and `nōnae`
  from C1 and `īdūs` from B2 to A2. **2 phrase notes dropped** (`drop`, a row kind this record adds: the
  phrases deck's card is of another type, so the A1 card is an insert and the phrase card is retired):
  `quid agis` and `ita vero`. No headword is carded twice on the shelf.
- **An order** (`latin-order.json`, computed by `latin-order.js` from the pinned number): A1's first 115
  notes by hand — hello and goodbye, to be, I and you, not, and, yes and no on days 1 and 2; how are you,
  thank you and please by day 5; the pronouns and possessives; -ne, num, nōnne, -que; fourteen
  prepositions (days 10 to 12); fifteen verbs with one model of each conjugation (days 13 to 15); the
  question words; one to ten (days 18 and 19); one model noun of each declension (days 20 and 21) — then
  the pinned order with eleven to a thousand and first to third from note 121, yesterday, today and
  tomorrow from 151, the colours from 201. A2 ends with the calendar, in the order of the year. The
  phrases by the lowest level whose cards show every word's form: 165 by A1, then 117, 83, 45, 22, and 191
  no level spells.
- **The descriptions**: each ends with a paragraph the record rewrites and recounts on every run — what
  was added and why, the order, the pace, what a card shows, what the speaker reads, and on B2 and C1
  what the level is ranked by. Four reverse-card hints in A1 (`-que` not et, `-ve` not aut, `ut valēs` not
  quid agis, `amābō tē` not quaesō).

**`Latin — Sounds and spelling`** (38 notes, one card each, card type `lasound`; `build-latin-sounds.js`
from `latin-sounds.json`): five rules (the two pronunciations, the macron, the stress, a doubled
consonant, a vowel and m at the end of a word), eight vowels and diphthongs, twelve consonants, and
thirteen patterns of endings — the cases, the five declensions, the four principal parts, the
conjugations, a deponent. **The classical value is first and the Church value beside it**: each is a row
of the key of Wikipedia's Help:IPA/Latin (revision 1385934515), placed by the column its letter stands in
there, and `sounds.py --verify` PARSES THE KEY'S ROWS and passes a cell only where one row has that IPA,
that column and that English approximation; every note and rule is a quoted run of the key's notes, of
"Latin phonology and orthography" (1381667996), "Latin declension" (1385002572) or "Latin conjugation"
(1367838080). 83 cells and quotations; it was seen to fail on a changed approximation, a changed column
and a changed sentence. Every example word is an A1 card with its speaker and BOTH of Wiktionary's
transcriptions, the one tagged Classical Latin and the one noted modern Italianate Ecclesiastical
(`sounds.py --fill`, 113 words), and an ending card's table is copied from the A1 card it names. The
description says what the speaker reads: the Church line, never the classical one.

**CI**: `latin-fix.js --check`, `latin-order.js --check`, `build-latin-sounds.js --check` and
`check-latin.js` (which was in no workflow, and now reads the pin).

After it: the sounds deck 38 notes, A1 517, A2 768, B1 1,001, B2 1,499, C1 1,498, the phrases 623; 5,944
notes, 1,188 days. In A1 66% of a sentence's words have been met on arrival (64%) and 325 of 1,543
sentences can be read whole (304 of 1,497); 9.6% of the words are on no card (10.5%).

### What was decided against, and why

- **Changing `speechLang`**, the plan's §3. No device was found with a Latin voice; the deck now says
  what the Italian one reads.
- **Fixing `select.py`'s part-of-speech guard.** It would deal A1 thirteen more words and push thirteen
  out of every level below it, each to a new id on another deck. The thirteen are in the record, on the
  level their rank belongs to, and `inserts.py` says why.
- **Macrons on the phrases.** The source prints none; marking them word by word from the level cards
  would guess at every ablative (the plan's §11). The description says where the long vowels are.
- **Moving the numbers and ordinals of A2 down, or the days' words.** A2's scope names them; A1 keeps
  one to twelve, twenty, fifty, a hundred, a thousand and first to third, now together.
- **Cards for `salvēte`, `nōmen mihi est`, `quod` "because" and `mīlia`.** Wiktionary files the first as
  a form of salveō, has no entry for the second, files the conjunction under `quī`'s neuter (the card
  shows the form, not the sense) and gives `mīlle` no plural on its head line; a meaning is never typed.
  A1's description lists the first two.
- **A full passive and the other subjunctives on a verb's table.** The plan's table is five indicative
  tenses, the present subjunctive, the imperative, the infinitives and participles, active; 23% of the
  words in A1's sentences are forms no A1 card shows, and most are other words, not other tenses.
- **Sentences from classical authors, or shorter ones for the head.** Tatoeba is the only open source of
  translated sentences; the head's are as long as the rest.
- **A grammar deck apart.** The thirteen ending cards are in the sounds deck, each a quotation and an A1
  card's own table; the adjectives' and pronouns' declensions and the uses of the cases have no card.
- **Subdecks for the sets.** The app deals subdecks side by side.
- **Hints above A1**, and for the loans that name themselves (`labor`, `honor`, `forum`).

### Limits to know about

- **The sentences are Tatoeba's of the day of the build**: a rebuild on another day moves a few, and the
  order of the words outside the DCC list is held by the pin, not by the generator.
- **The phrases deck was not rebuilt or re-proved**; `phrases.py` is as it was.
- **`sounds.py --verify`, `sounds.py --fill` and `inserts.py --check` need the cache or the network and
  are not CI steps.**
- **The Italian voice was not heard**: what it does with a stress or a long vowel is described from the
  Church pronunciation's rules, and the sounds deck says its stress was not checked.
- **An added card's sentences are found by spelling**: `quā` has none rather than a relative pronoun's,
  `Augustus` none rather than the emperor's; `tot` has two that differ by one word.
- **A month is the dictionary's adjective**, so its English side reads "of January".
- **`-ne`'s meaning is Wiktionary's description** ("Added to the end of a word … in a polar question"),
  and `faciō` reads suppletive because its passive is `fīō`: the tag is the dictionary's.
- **A reader who already holds A2, B2, C1 or the phrases keeps the cards that moved** and meets them
  again where they now are.
- **Rebuilding one level needs the levels its moved cards came from** rebuilt with it: a moved card is not
  stored in the record.
- **The head's sentences were not replaced**: over A1's first fifty notes 47% of a sentence's words have
  been met, 5 of 148 sentences whole.
- **Not read card by card**: the 37 added and moved cards, the head and the sounds deck were; the other
  5,870 are as generated, with the changed fields read as a diff.
## The Greek beginner pass (2026-11-27)

On request, the audit the other shelves had been given: **what does a learner with no Greek and no Greek
letters meet, in the order the shelf itself recommends** — the Alphabet, then A1, which is the last deck?
Every figure was measured on the two decks as shipped that morning, at the language default of ten new cards
a day with both directions together, which is five words a day. The rules are in the `.claude/greek/` entry
above and in `.claude/decks/README.md` ("The Greek decks"); this section is the reasoning.

**The generator's claim was proved first**: one fetch of the live sources (kaikki 221 MB, Tatoeba, the
subtitle list; 366 MB), then `run.py --no-fetch --re-extract` and `alphabet.py`, and both files came out
with the committed sha256 sums (Tatoeba had grown from 30,821 pairs to 30,823 and nothing moved). So a fault
the generator can fix IS fixed in the generator, and only a decision about one card or one order is in a
record — the Urdu split.

### What the audit found, by what it costs a beginner

1. **The form a verb takes after θα and να was on no card, except in the first person.** The table's
   "future" block was one row (θα φάω). Wiktionary's table has all six "dependent" forms (φάω, φας, φάει,
   φάμε, φάτε, φάνε) and the generator read only the cell tagged future. Of the 330 words A1's own sentences
   put after να or θα, 94 were on no card; day one's first card, να, had the sentences Θα πάω να δω and Τι
   θες να φας. Present, simple past (είδα, πήγα, ήρθα, είπα are all there), imperfect and imperative were
   sound on 102 to 107 of 110 verbs, the thirteen -ομαι verbs included.
2. **The twelve commonest word forms of Greek that no A1 card showed were all small words a card could have
   shown**: στο, ένα, μια, στην, κι, δε, στον, στη, σ', απ', στα, γι'. σε's card said nothing of σε + the
   article (στο to στους: 148 tokens of A1's sentences); ένας, τρεις, τέσσερις and κανένας had NO table,
   because Wiktionary declines them by gender and case without a number and the table wanted a singular
   (ένα 35 tokens, μια 28, τρία 6). 20.2% of the 6,910 word tokens of A1's sentences were forms on no card;
   43 of the 300 commonest forms of the subtitle list, 362 of the 1,000.
3. **The courtesies were late and the first conversation was not on the shelf.** γεια was note 91 (day 27
   with the alphabet first), ευχαριστώ 67, παρακαλώ 96, συγγνώμη 123, αντίο 355, καλημέρα 362, καληνύχτα
   370, καλησπέρα 406 (day 90), χαίρετε 458; ναι and όχι were early (26, 24). γεια σου, γεια σας, τι
   κάνεις, τι κάνετε, με λένε, πώς σε λένε and χαίρω πολύ were cards of nothing — there is no phrases deck —
   though each is an English Wiktionary entry; τι κάνεις and με λένε stood in one example sentence each.
4. **A1 was dealt by lemma frequency and the closed sets were scattered.** Day one was να · είμαι · σε · ο
   · και. One to ten ran from note 9 (ένας) to 455 (εννέα), zero was on no card, eleven and twelve were 490
   and 466, thirteen to nineteen, forty and sixty to ninety on no card. The days ran 425 to 465, the months
   472 to 493, six colours 382 to 497. εγώ, εσύ, αυτός, αυτή were notes 42 to 56, εμείς 245 and εσείς 231;
   the weak pronouns μου σου του της μας σας τους were early (8 to 34) and τον, την, το are taught on ο's
   table (the plan's §4). The question words ran from 15 (τι) to 316 (πόσος); the commonest verbs were
   early (2 to 62) but τρώω 184 and πίνω 294; πάω was a card of nothing (now on πηγαίνω, finding 2's fix).
5. **The romanisation follows the spelling, and nothing gave the sound.** The card has ONE romanisation
   field, `Roman`: Wiktionary's (ELOT 743's letters with the accent kept), the same scheme in both decks
   and on every table cell. It agrees with the Greek spelling on 500 of 500 headwords (`gr.translit`
   reproduces every one) and marks the stress on all 464 words of two syllables or more. But it is a
   transliteration: 169 of 500 hold a sequence an English reader says wrongly (ai 36, ei 35, oi 16, y 40,
   nt 15, d for [ð] 42, g before e and i 16): kai is [ce], eímai [ˈi.me], ntomáta begins with [d]. `Say`
   is not a romanisation at all: it is the Greek the speaker reads (the article and the noun), never shown,
   and a needed duplicate of `Greek` since an attribute cannot hold markup. For a reader who has finished
   the alphabet `Roman` repeats the Greek letter for letter; it stays, being the plan's §1 decision.
6. **The alphabet deck taught the right things and could trace none of them.** It had the accent, the
   diaeresis, ς inside the σ note, the five vowel pairs, αυ and ευ by what follows, μπ ντ γκ γγ τσ τζ and
   γ before e and i. It did not have: γχ, the accent's place on a capital, the question mark (228 of A1's
   1,483 sentences end in ;), a doubled consonant, σ as [z], the ι that is not a syllable (58 A1
   headwords write an ι or υ before a vowel), or that the stress moves between forms. Its source was "the standard description of Modern
   Greek". No source read here supports "a soft g made far back in the throat, almost gargled", "between
   the a of cat and the a of father", "as in Spanish or Scottish English", "nearly the j of jam", or the
   usage notes that told the six [i] spellings apart on the reverse card ("the ee of the feminine words and
   endings", "the -αι of verb endings", "rare, in a few learned words", "the commoner of the two ways");
   four letter names (γιώτα, κάπα, μι, νι) were not the ones Wikipedia's table gives. Nine of its 39
   example words were not A1 cards. What the script hides, on A1's 500 headwords: 467 hold an [i], [e] or
   [o] and 268 spell one otherwise than ι, ε, ο ([i]: ι 169 times, η 71, υ 41, ει 35, οι 16, υι 0; [e]: ε
   157, αι 38; [o]: ο 244, ω 150); 146 need a two-letter spelling to be READ (αι 36, ει 35, ου 25, οι 16,
   ντ 14, ευ 14, αυ 9, μπ 8); 127 end in ς; A1 has no headword with γκ, τζ, υι or a diaeresis.
7. **Nouns and adjectives were sound; nothing said that the stress moves.** All 182 nouns show their
   article and gender in the label (so the English → Greek card of φίλος and φίλη says which is wanted),
   175 a genitive, 164 a plural, 179 the four cases in both numbers; 39 of 42 adjectives their three
   genders. 101 noun tables hold a form stressed on another syllable than the headword (άνθρωπος,
   ανθρώπου); the accent showed it and no label did. εγώ, εσύ, εμείς and εσείς have no table: Wiktionary
   gives none.
8. **Eight English → Greek fronts printed their own answer** (να, ο, θα, έχω, μπορώ, χρειάζομαι, μένω,
   ας: the hand-written glosses carry a Greek example). Otherwise the reverse card was sound: no two notes
   share an English side, 9 groups (20 notes) share a first gloss, 2.0 senses a note.
9. **Sentences are four words at the median** (46 at most; three for 491 words, none for 2). In arrival
   order 73.0% of a sentence's words had been met and 346 of 1,483 could be read whole (59.3% and 13 of
   150 over the first fifty notes). 157 tokens are Τομ.
10. **Every id was a position**, in both decks. **The pace was stated nowhere**: the alphabet 8 days, the
    first greeting on day 27, A1 done on day 108.

### What was built

**In the generator** (`.claude/greek/`; A1 rebuilt, and generator plus record proved twice more to give the
committed bytes). 306 of the 500 old notes are byte-identical in all eight old fields; no sentence, gloss
order or id moved; the rest changed only by a rule below (Table 107, Forms 83, English 13).

- **The six persons after θα and να** (`build_deck.table_html`: Wiktionary's "dependent" cells) on 102
  verbs, in place of the one future row. Words after να or θα on no card: 94 → 44.
- **A table for a word declined by gender without a number**: ένας (ένα, μια, μία, έναν, ενός), τρεις /
  τρία, τέσσερις / τέσσερα, κανένας / καμία / κανένα.
- **A word's other spellings on its forms line** (`extract.py` `variants`): what Wiktionary files as a
  contraction, an alternative form or "a form before a vowel" of the word, no weak tag, at least 5,000 in
  the subtitle list, eight at most — στο … στους on σε under `+ το`, κι, δε, απ', γι', μ', σ', πάω on
  πηγαίνω, εφτά, οχτώ, συγνώμη. With the two above: the twelve forms of finding 2 are all on a card; A1's
  sentence tokens on no card 20.2% → 14.2%; the commonest 300 forms on no card 43 → 14 (the fourteen are
  misspellings and punctuation of the subtitle list, αυτόν, δυο and συνέβη), the commonest 1,000 362 → 279.
- **`IPA`, a ninth field: Wiktionary's own transcription** under the romanisation, on 436 of the 500 (455
  of 529); none is worked out here, and 24 are Wiktionary's narrow [ ] transcriptions as it gives them.
  A card printed under an alternative spelling (μέρα, αγαπώ) takes that spelling's IPA or none.
- **"stress moves"** beside a genitive or plural whose accent has left the headword's syllable
  (`gr.stress_moved`): 51 nouns. A final ί that becomes a glide (παιδί, παιδιά) is not a move.
- **The answer off its own question**: a bracket of the English side that prints the card's Greek is
  wrapped in `.uc-eg`, hidden under "Say it in Greek" (8 cards); `check-greek.js` now refuses one outside.
- **Wiktionary's register tag on a sense** that has one (`register`): γεια σου "(informal, singular)",
  γεια σας "(formal, plural)" — and on five existing cards (παρακαλώ, μαμά, ζητάω, μωρό, αγόρι).
- **The alphabet deck sourced** (`alphabet.py`): every IPA symbol and English comparison is a cell of
  Wikipedia's Help:IPA/Greek (revision 1373072501), every letter's two names a cell of the Letters table
  of "Greek alphabet" (1387421171), every rule a quoted phrase of those or of "Modern Greek phonology"
  (1383354610), "Greek diacritics" (1378374654) or "Greek orthography" (1372376819). `--verify` checks 32
  comparisons, 24 names and 19 phrases against the five revisions. One letter-pair added (γχ) and **ten
  reading rules** (card type `el-read`, one card each: final sigma, the accent on a capital, the question
  mark, the six spellings of [i], ε / αι and ο / ω, γ κ χ before e and i, the ι that is no syllable, a
  doubled consonant, σ as [z], the stress that moves). The six single letters that share a sound name
  themselves in English on their sound side; a quotation is hidden where the sound side is the question.
  36 of the 40 letter and pair examples are A1 cards with A1's own romanisation, IPA and first meaning (the other four
  are the spellings A1 has no word for).

**In a record** (`.claude/decks/greek-fixes.json`, applied by `greek-fix.js`, on the Urdu model):

- **Note ids pinned** (`greek-ids.json`, 539 rows seeded from the shipped positions before anything moved;
  579 now, none retired). From the files: all 539 old ids name the same word or letter. In a browser, with
  the decks as shipped: a reader holding the old Alphabet and A1 with 34 notes scheduled in BOTH directions
  pressed the two Updates and kept all 68 schedules on the same words and letters; all 539 old ids named
  the same word in the device's store afterwards; the type gained its IPA field and the alphabet its second
  card type; a note the shipped deck does not have (one was planted) stayed on the device with its progress.
- **29 cards added to A1** (ids 501 to 529), their fields built by `inserts.py` with the generator's own
  code from each one's Wiktionary entry: γεια σου, γεια σας, τι κάνεις, τι κάνετε, με λένε, πώς σε λένε,
  πώς σας λένε, χαίρω πολύ, τα λέμε, ευχαριστώ πολύ, δεν καταλαβαίνω, δεν ξέρω, πόσο κάνει, τι ώρα είναι,
  καλή όρεξη, στην υγειά σου, zero, thirteen to nineteen, forty and sixty to ninety. Sentences are the
  picker's, from those no card of the deck already shows; five cards name theirs by Tatoeba id, because
  the picker matches words and τι κάνεις is also "what are you doing?".
- **An order** (`greek-order.json`, computed by `greek-order.js` from the pinned number): 86 notes by hand
  — the courtesies (two days), a first exchange, the pronouns, to be and to have, the weak pronouns, the
  commonest verbs, the question words, zero to ten — then frequency with eleven to a thousand from note
  101, the days from 151 with the months behind them, the colours from 201. γεια σου is the first card,
  τι κάνεις day 3, με λένε day 4, zero to ten days 15 to 17.
- **The descriptions**: each ends with a paragraph the record rewrites on every run from `greek-order.js`'s
  `facts` — the order, the pace, what a card shows, and on A1 where the shelf ends.
- **CI**: `greek-fix.js --check`, `greek-order.js --check`, `check-greek.js` (never a step before; it now
  reads the pin). **Shared files touched**: `checks.yml` (those three steps), `lang-decks.js` (regenerated).

After it: the alphabet 50 notes / 90 cards, 9 days; A1 529 notes, days 10 to 115. In arrival order 76.3% of
a sentence's words have been met and 478 of 1,544 sentences can be read whole (73.0% and 346 of 1,483).

### What was decided against, and why

- **An A2 or a phrases deck.** Each Greek level is asked for on its own. What it would take: an A2
  inventory in `inventory.py` and its `SCOPE`, one run, every card read; `words_below` already reads A1's
  shipped file, the 29 added cards included. The seasons, six more colours, αυτόν and the ordinals above
  third belong there. A phrases deck is the plan's phase 3: Wiktionary has the entries (καλώς ήρθες,
  χρόνια πολλά, καλό ταξίδι were looked at and left for it).
- **Moving the romanisation off the card, or a respelling in its place.** §1.3 is the owner's. A phonetic
  respelling would be typed or worked out by rule; Wiktionary's IPA is quoted, and the alphabet deck's key
  is the same page's.
- **An IPA worked out from the spelling for the 74 cards without one.** Reading Greek is regular but the
  glide, the medial μπ / ντ and loanwords are not; a rule that is right nine times in ten prints a wrong
  sound on fifty cards.
- **Adding the words to `inventory.py`.** A1 is cut at 500, so each would push a frequency word off the
  only deck and renumber the rest.
- **Tables for εγώ and εσύ, αυτόν in αυτός's table.** Wiktionary has none; a form is never typed. The weak
  forms are cards.
- **A continuous-future row** (θα τρώω). It is θα and the present, both on the card; θα's own card says
  what it does.
- **A teaching order for the letters, or subdecks for the sets.** Alphabetical order is every primer's, and
  the app deals subdecks side by side.
- **Changing `Say` for ο/η γιατρός and σύζυγος.** `check-say.js` (not a CI step; it fails for other shelves
  too, and failed for these two cards before the pass) notes the speaker says one article; it cannot say a slash.
- **Removing the film vocabulary** (σκοτώνω, θάνατος): the plan's "Known, left".

### Limits to know about

- **The head's sentences lean on words that arrive later**: over A1's first fifty notes 47.6% of sentence
  words have been met (12 of 142 sentences whole), against 59.3% by frequency.
- **74 cards have no IPA**, the phrases and να, τι, που, από, μου among them; 24 show Wiktionary's narrow
  transcription, whose e̞, ɛ and ɔ the alphabet deck's key does not list.
- **πώς σε λένε, πώς σας λένε, καλή όρεξη, στην υγειά σου and two numbers have no sentence**; a phrase's
  romanisation is Wiktionary's headword line, question mark and capital included (Póso kánei?).
- **The reading rules quote five pages** and were chosen by what A1 needs: nothing on δεν πειράζει-style
  sandhi, on λ and ν before the glide, or on intonation. The plain line above each quote is this pass's
  paraphrase. A bracket hidden on the English → Greek card stays hidden on that card's answer side.
- **That the 29 additions are A1 material is a judgement**; the A1 description says which were added.
- **Not read card by card**: the 29 added cards, the alphabet and the head of A1 were; the rest is as
  generated. The browser checks (the Update press; each changed card type photographed front and back at
  390 px, no overflow, the accents and the final sigma rendered) were scratch scripts.
- **`alphabet.py --verify` and `inserts.py --check` need the network or the cache and are not CI steps.**
- **Byte-identity depends on live sources**: on 2026-11-27 kaikki and Tatoeba still gave the committed A1.

## The Old English beginner pass (2026-11-27)

On request, the audit the other shelves had been given, with one difference in the question: **the learner is
a READER** — nobody speaks Old English — who follows the order the shelf recommends, the Alphabet and then
Level 1, which is the last deck; the measure is how soon a page of real prose can be read. Every figure was
measured on the two decks as shipped that morning, at the language default of ten new cards a day with both
directions together, which is five words a day. The rules are in the `.claude/oldenglish/` entry above and in
`.claude/decks/README.md` ("The Old English decks"); this section is the reasoning. The plan's §1 stands
untouched: a level is a band of frequency, no speaker, the IPA, the Modern English descendant.

**The generator's claim was tested first, and it was half true.** One fetch of the live sources (kaikki 140 MB;
Project Gutenberg's main site answered 503 for maintenance all day, so the two books came from its mirror,
where the files are the Latin-1 originals), then `--no-fetch`. The alphabet came out with the committed
checksum. Level 1 did not: the same dictionary fields on every card, but **two words swapped at the band's
edge, 278 notes in another place and 39 sentence fields changed** — because Tatoeba's Old English had grown
from 745 translated sentences to 805 since 2026-11-09, and Tatoeba is BOTH part of the corpus the band is
ranked on and the source of the sentences. Cut back to the sentences of that day (ids up to 14107058) the
build gave the same 500 words with 9 notes in another place and 6 sentence fields changed, every one traced to
a sentence edited since. So the code reproduces and one source moves; a band other levels are built on cannot
move, and the export is now pinned in the repository (below). After the pass the two decks were rebuilt from
an emptied cache, from the UTF-8 copies and from the Latin-1 mirror copies, with the record applied: the same
bytes each time.

### What the audit found, by what it costs a reader

1. **The commonest forms Ælfric wrote were on no card.** Level 1's 500 lemmas own 79.5% of the 112,000 running
   words of the corpus, but the forms PRINTED on its cards were 73.2%. The gap was the commonest words of
   all: sē's card, note 1, showed one cell of its thirty (`table_html` cut a declined word's table at the first
   row repeating the first row's tags, to drop an adjective's weak half, and a cell with two forms — sē, þē —
   repeats at once): þām 1,357 tokens, þǣre 620, þæs 608, þone 571, in all 3.0% of every word of the corpus.
   bēon had no table at all (the walk wanted a past, and its past is wesan's: biþ 528, bēoþ 272); gōd showed
   its noun's eight cells (betera, sēlra repeat at once); hwā and hwæt none (declined by gender with no number);
   twēġen its genders run together; and no adjective its weak declension (40 of 43 have one in Wiktionary:
   se ēċa, þā hālgan, ælmihtigan). 4.3% of the corpus was in a card's own Wiktionary table and not printed.
2. **The texts do not spell as the cards do, and nothing said so.** Wiktionary prints early West Saxon; Ælfric
   wrote late. forþan (427 tokens) for forþon, būton for būtan, swilce, betwux, þisum (236) for þissum, sceolon
   for sċulon, byrig: 2.5% of the corpus was a spelling Wiktionary files under a Level 1 word in an entry of its
   own and no card showed. `men` (121) was counted for man "one", which has no plural.
3. **The "real example sentences" were neither real nor cited.** 196 of 500 cards had one; of the 382 of four
   words or more, 6 stand in Thorpe or Sweet — the rest are compositions by Tatoeba's contributors in the last
   few years (24 about Tom, Mary or Þōmas; 30 in wynn). No card named a source, and the generator's header said
   "most of them from Ælfric". In arrival order 57.3% of a sentence's words had been met as a form a card shows
   (41.6% over the first fifty notes), 44 of 460 could be read whole, and 26.0% were on no card.
4. **The alphabet deck taught the right things and could trace none of its comparisons.** It had þ and ð as one
   sound, æ, ƿ, the macron as an editor's, ċ ġ sċ ċġ, h after a vowel, hw hl hn hr, f s þ between voiced
   sounds, y, the diphthongs, double consonants and unstressed ġe-. Its source line named Sweet's *Primer*,
   "Sounds", which says none of the comparisons it made: "like German See", "like German so", "as in British
   hot but with rounder lips", "like Dutch g", "as in Italian or in bookcase", "a trilled or tapped r" (the
   key: "The exact nature of the rhotic /r/ is unknown"), "the wh of Scottish which", i as "the i of sit"
   (the key: f**ee**t), e as "the e of bet" (Spanish t**e**). Seven example glosses were typed by hand. It did
   not say that Thorpe prints no macron and no dot (of the 728 Ælfric sentences now on the cards, none has
   either, 598 print ð and 332 an acute), that ie is y in a late text (19 headwords), how the two kinds of
   IPA bracket differ (291 headwords between slashes, 201 between brackets, 8 with none — and 9 slashed
   words hide an f, s or þ that is said voiced), or where the stress falls when it is not first (87 headwords;
   51 begin with ġe-). What Level 1 asks: 244 headwords carry a macron, 52 a ċ, 87 a ġ, 66 an f, s or þ between
   voiced sounds. Level 1 prints ċ and ġ consistently, and no IPA disagreed with its headword's macrons or
   dots (0 of 492).
5. **Verbs: the position-read tables were right except where Wiktionary prints two.** Twenty verbs were
   compared cell by cell with Wiktionary's rendered pages, whose cells carry their slot in a class
   (`1|s|pres|ind-form-of`): 288 of 346 cells equal. Every misplaced form was in forsēon, rǣdan or āhebban,
   whose pages have a second table (Anglian, or a weak conjugation): the walk read on, and the second table's
   indicative plural stood in the subjunctive's cell (8 of Level 1's 136 verbs). Otherwise sound: 135 of 136
   had present, past and subjunctive by person, the infinitive, 133 the inflected infinitive, 130 the
   imperative, 128 the participle with ġe-; all 56 strong verbs their class and three principal parts.
6. **Nouns were sound, bar the class.** 191 of 192 show gender, 190 a genitive, 185 a plural and the four cases
   in both numbers; the mutated plurals (mann / menn, bōc / bēċ, fōt / fēt) are on the forms line. None named
   its declension, though each Wiktionary table does.
7. **Level 1 was dealt by frequency, which is right for a reader, with the small sets apart.** Day one was
   sē · and · hē · wesan · on. hē was note 3, hit 25, hēo 32; wesan 4 and bēon 15; ēower 102 beside ūre 37;
   the question words from 64 (hwæt) to 458 (hwæþer); the numbers from 34 (ān) to 462 (þūsend), with six
   (rank 592), nine (614), ten (1,172) and eight (1,174) beyond the band; magan 36 and cunnan 252. The dual
   (wit, unc) is on no card: ten tokens in the whole corpus. No days or months are carded.
8. **The English → Old English card cannot be made hard, and one printed its answer.** The front is the
   English field alone: no IPA, no descendant. But 125 of the 225 cards with a descendant lead with a gloss
   that IS the descendant (hūs "house") and 28 have a gloss spelled as the headword (and, hand, word, gold):
   that is the language, not a fault. swā's gloss said 'often doubled as "swā swā"'; þus carried a run-on
   quotation ("thus#* late 9th century, translation of Bede's…"). No two notes share an English side; 9 pairs
   share a first gloss.
9. **Every id was a position**, in both decks. **The pace was stated nowhere**: the alphabet 9 days, Level 1
   done on day 109.
10. **Where the shelf ends.** A reader who has finished Level 1 meets, in every hundred words of Ælfric, 79
    that are a form on a card (73 before), 12 that are forms of words beyond the level and 9 that are names
    (Iohannes, Petrus) and spellings no Wiktionary entry matches. Of the 53 words of the Lord's Prayer in
    the text Wikipedia prints, 5 are on no card (ġehālgod, tōbecume, ġeweorðe, dæġhwamlīċan, gyltendum); of the
    first twelve sentences of Sweet's reading texts, 22 of 174 (25 before). Ælfric's *Colloquy* was not
    measured: no open text of its Old English gloss was found.

### What was built

**In the generator** (`.claude/oldenglish/`; both decks rebuilt, and generator plus record proved three times
to give the committed bytes). The same 500 words; no gloss order, IPA, descendant or id moved. Fields changed
by a rule below: Examples on 477 cards, Forms 211, Table 62, English 3; all 500 ids as they were.

- **`build_deck.halves`**: a declined word's strong and weak halves, found where the first cell's tags come
  round AGAIN after other cells — sē has its thirty cells, gōd its own table — **and the weak declension shown**
  (40 adjectives). **A word declined by gender without a number** (hwā, hwæt) and **in the plural only**
  (twēġen / twā / tū).
- **`extract.verb_table`**: stops at a second table's infinitive (8 verbs: the card shows the West Saxon
  table), and tables a verb with no past (bēon). After it, twenty verbs again: 323 of 330 cells equal, the
  seven being forms the page prints and the kaikki extract does not have (wesan's wese, wist, wesaþ); none in
  a wrong cell.
- **"also in the texts"** (`build_deck.also`): one line under the key forms, on 52 cards — a spelling is
  printed only when two sources agree: Wiktionary files it under the word in an entry of its own (an
  alternative form, or a form of it) AND the corpus prints it at least five times for that word, and no form
  on the card is already that spelling under `oe.fold`. The spelling is Wiktionary's.
- **A noun's declension** on its forms line (179 of 192: strong a-stem, weak, strong consonant stem), as its
  Wiktionary table's template names it — not in the label, which is part of the English side: bearn and ċild
  are both "child", and two labels differing by "a-stem" and "z-stem" would have passed for two questions.
- **Ælfric's sentences, with Thorpe's own translation and page** (`thorpe.py`, `examples.py`). The
  Gutenberg transcription keeps text and facing translation as the two cells of a table row. A pair is made
  only where the two cells have the same number of paragraphs and a paragraph pair the same number of
  sentences; a sentence pair also gives its clauses where both sides break at the same number of ; and :;
  and every pair must pass an anchor check (at least 0.6 of the Old English words whose lemma is known have a
  Wiktionary gloss word or descendant of that lemma in the English). 1,396 sentence and clause pairs pass;
  52 were read, all correct. A card takes Ælfric's two best first, then the best of either source, "best" being four to
  twelve words and the fewest words the reader has not met by rank. **Every sentence carries its
  reference**: "Ælfric, Catholic Homilies I, ed. Thorpe (1844), p. 278" or "Tatoeba 1346715". Sentences on
  477 cards (196), 728 of the 1,043 Ælfric's; met on arrival 71% (57.3%), on no card 18% (26.0%).
- **Tatoeba pinned** (`tatoeba-ang.tsv`, 57 KB: id, Old English, the shortest translation; CC BY 2.0 FR).
  `corpus.py` counts only the sentences the ranking was first counted on (`TATOEBA_CUT`); `examples.py` reads
  the file. `run.py --snapshot-tatoeba` rewrites it, as a decision. `run.py` falls back to Gutenberg's mirror.
- **`FORCE`**: `men` is mann's. **`.uc-eg`** hides a bracket that prints the card's own headword on the
  English → Old English front (swā); a "compare Old Norse þat" is dropped; a quotation run into a gloss is
  cut (þus).
- **The alphabet sourced** (`alphabet.py`): every IPA symbol and English comparison is a row of Wikipedia's
  Help:IPA/Old English (revision 1355663743), the letter given each symbol one its Examples cell prints in
  bold; every rule a quoted phrase of that key's notes, of "Old English phonology" (1364038675) or of the
  Orthography section of "Old English" (1388030632). `--verify` checks 51 comparisons and 30 phrases. The
  41 notes keep their letters and ids; one added (⁊, which with ƿ and ᵹ is in Tatoeba's sentences; ꝥ is in no
  source text and stays as a scribe's letter), and **eight reading rules** of card type `oe-read`, one card
  each: the macron, the IPA line, ie against y, the dots, þ against ð, f s þ between voiced sounds, the stress,
  Thorpe's acute. A quotation is hidden where the sound side is the question. Every example word is a Level 1
  card with that card's IPA and first meaning; what two rules say about the cards themselves (a tie in a
  diphthong, no macron or dot in an Ælfric sentence) is asserted against Level 1 on every run.

**In a record** (`.claude/decks/oldenglish-fixes.json`, applied by `oldenglish-fix.js`, on the Greek model):

- **Note ids pinned** (`oldenglish-ids.json`, 541 rows seeded from the shipped positions in a commit of its
  own before anything moved; 550 now, none retired). In a browser, with the decks as shipped: a reader holding
  the old Alphabet and Level 1 with 30 notes of each scheduled in BOTH directions pressed the two Updates and
  kept all 120 schedules; all 541 old ids named the same word or letter in the device's store afterwards;
  every note took the new file's fields (the sanitizer rewrites `&#x27;` and `&quot;` as the characters and
  drops nothing); the alphabet gained its second card type; a note the shipped deck does not have (one was
  planted in each) stayed on the device with its progress.
- **An order** (`oldenglish-order.json`, computed by `oldenglish-order.js` from the pinned number, which is
  the rank of 2026-11-09): frequency, with ONE rule — a small closed set arrives together where its commonest
  member falls. Eight sets, 40 words: hē hēo hit hīe (notes 3 to 6), wesan bēon (7, 8), iċ þū wē ġē, the six
  modal and preterite-present verbs, mīn þīn ūre ēower, seven question words (day 23), the numbers above one
  (day 34), the four verbs with ne- built in. Day one is sē · and · hē · hēo · hit.
- **The descriptions**: each ends with a paragraph the record rewrites on every run from the counts and from
  `oldenglish-order.js`'s `facts` — the order, the pace, what a card shows, and on Level 1 where the shelf
  ends. (What share of Ælfric the cards cover is the generator's figure, in the description's body.)
- **CI**: `oldenglish-fix.js --check`, `oldenglish-order.js --check`, `check-oldenglish.js` (never a step
  before; it now reads the pin, and wants a reference on every sentence). **Shared files touched**:
  `checks.yml` (those three steps), `lang-decks.js` (regenerated), `changelog.js`.

After it: the alphabet 50 notes / 92 cards, days 1 to 10; Level 1 500 notes, days 10 to 110.

### What was decided against, and why

- **Level 2.** Each level is asked for on its own. What it would take: `run.py --level l2` (ranks 501 to
  1,000, whose words are another 6.1% of the corpus; 1,001 to 2,000 are 4.1%), every card read, and one thing
  first — `select.py` cuts the band by rank and does not read `words_below`, so it relies on the ranking
  standing still, which the pinned Tatoeba file now holds and a newer kaikki extract could still disturb. Level
  2 joins `SHELF` in `oldenglish-fix.js` and is seeded into the pin from its first build.
- **Adding six, eight, nine, ten, hwonne or the dual to Level 1.** A level is a band of frequency (§1): the
  description says which level each belongs to.
- **A hand-written head of greetings**, as the living languages were given. There is no conversation to
  prepare for; the commonest words first is already the order that reaches a page soonest.
- **Dropping Tatoeba's sentences.** They are short, mostly in the cards' own spelling, and the only sentences
  62 cards have; the reference says what they are.
- **Macrons and dots added to Ælfric's sentences**, or his spelling normalised. Marking length word by word
  would guess; the reader of a real edition meets exactly this text, and three rule cards say how to read it.
- **An IPA worked out for the 8 headwords with none**, or a phonetic line where Wiktionary gives only the
  phonemic. The rule card says what the slashes hide.
- **Grammar cards** (the cases, the declensions as patterns), as Latin's sounds deck has. The tables are on
  the cards now; a pattern card would need a source quoted for each ending, and is a deck of its own.
- **A leak fix for the 125 cards whose gloss is the descendant.** The gloss is the meaning.
- **Widening `oe.fold`** (mann / man, eall / eal). It would move the ranking.
- **Subdecks for the sets.** The app deals subdecks side by side.

### Limits to know about

- **The pairing of Ælfric's sentences is automatic.** 52 of the 1,396 pairs were read and were
  right; the 728 on the cards passed the same check and were not read one by one. A clause pair begins in lower case and ends where
  Thorpe's ; or : stood. Thorpe's English is of 1844 ("thou", "ghostly"), and "Jesus" where the text has
  "se Hælend".
- **96 words share a sentence with another card**, and 23 have none.
- **"also in the texts" is only what Wiktionary files**: þǣra, micclum, þissere and worulde are common in
  Ælfric, match no entry and are on no card.
- **A verb whose page has two tables shows the first**; the second's forms reach the card only through the
  line above (rǣdde, rǣddon).
- **The sounds are a reconstruction**, and Wikipedia's key is one account of it: its comparisons are
  approximate by its own notes, and the plain line above each quotation is this pass's paraphrase.
- **Byte-identity depends on kaikki**, which is live: on 2026-11-27 it gave the committed Level 1. Project
  Gutenberg's own UTF-8 copies were not reachable that day; the mirror's Latin-1 files gave the same decks as
  their conversion.
- **`alphabet.py --verify` needs the network or the cache and is not a CI step.**
- **Not read card by card**: the alphabet, the head of Level 1, the eight sets and the cards named above
  were; the rest is as generated, with the changed fields read as counts. The browser checks (the Update
  press; ten card faces of each deck photographed front and back at 390 px, no overflow, þ ð æ ƿ, the macrons
  and the dotted ċ ġ rendered in the site's font) were scratch scripts.

## The DELE card-by-card audit, beyond A1 — the batch log

**Read this before opening a batch on a DELE deck above A1.** A1 was read in full in batches of ten (see
above); the other levels are read the same way, one batch of 20–30 consecutive notes per session in deck
order, on the model of the Mandarin audit logged at the foot of `docs/mandarin-review.md`. The next batch
starts where the last row below stops. `reviewed` in `spanish-fixes.json` names the cards read and left
alone, so a card that needed nothing can be told from one nobody has opened.

| batch | deck | notes (shipped order) | corrected | read, left | deleted | deck-level | tool changes |
|---|---|---|---|---|---|---|---|
| S1 | A2 | #0 `como` – #29 `la persona` | 25 | 1 (`realmente`) | 4 (`como`, `cuando`, `la vez`, `donde`) | names, British, usage switched on for A2 (189 further cards touched by them alone) | `exEn`, `dropDup`; `build_deck.py`'s -ír imperative |
| S2 | A2 | #30 `dentro` – #57 `el oído` | 27 | 1 (`quizás`) | 0 | name table widened on A1 and A2 (6 A1 cards, 6 A2 cards outside the batch) | `el/la` headword bold fix |
| S3 | A2 | #58 `la luz` – #85 `el sueño` | 25 | 3 (`anoche`, `increíble`, `la llamada`) | 0 | — | `build_deck.py`'s enclitic gerund |
| S4 | A2 | #86 `ambos` – #113 `el regalo` | 26 | 2 (`el negocio`, `la respuesta`) | 0 | Michael, Linda, Jenny, Bill added to the name table (1 card outside the batch) | — |
| S5 | A2 | #114 `amable` – #141 `el arte` | 27 | 1 (`el ejército`) | 0 | Cathy added to the name table; `salvo` ↔ `excepto` hint pair | a hint can name a renamed card |
| S6 | A2 | #142 `la obra` – #168 `caerse` | 26 | 1 (`el bosque`) | 0 | back-corrections outside the batch: A2 `cambiarse` and `irse`, A1 `despertarse` | `build_deck.py`'s `add_stress` counts syllables, not vowels |
| S7 | A2 | #169 `la red` – #195 `cerdo, cerda` | 25 | 2 (`la princesa`, `el ministro, la ministra`) | 0 | — | — |
| S8 | A2 | #196 `contento` – #222 `la tormenta` | 26 | 1 (`el chocolate`) | 0 | — | — |
| S9 | A2 | #223 `la ciencia` – #249 `andar` | 27 | 0 | 0 | five coarse or explicit examples removed ahead of their audits: B1 `la pelota`, `el huevo`; B2 `la patada`; C1 `el forro`; C2 `la paja` | — |
| S10 | A2 | #250 `el abrigo` – #276 `el pájaro` | 25 | 2 (`la fábrica`, `el virus`) | 0 | — | — |
| S11 | A2 | #277 `la salsa` – #303 `enfrente` | 26 | 1 (`quitarse`) | 0 | — | — |
| S12 | A2 | #304 `el cuadro` – #330 `egoísta` | 25 | 2 (`el/la periodista`, `el gimnasio`) | 0 | — | — |
| S13 | A2 | #331 `el carácter` – #357 `seco, seca` | 27 | 0 | 0 | — | — |
| S14 | A2 | #358 `la corbata` – #384 `la estatua` | 27 | 0 | 0 | — | — |
| S15 | A2 | #385 `el maletín` – #411 `sentarse` | 25 | 2 (`la araña`, `sentarse`) | 0 | — | — |
| S16 | A2 | #412 `la factura` – #438 `la propina` | 22 | 5 (`la fórmula`, `mediante`, `el fotógrafo`, `el ballet`, `la propina`) | 0 | — | — |
| S17 | A2 | #439 `vestirse` – #466 `mexicano` | 25 | 3 (`el cuaderno`, `el medicamento`, `la cebolla`) | 0 | — | — |
| S18 | A2 | #467 `valer` – #498 `apellidarse` | 30 | 2 (`acostarse`, `amueblar`) | 0 | A2 complete | — |
| S19 | B1 | #0 `hacerse` – #27 `último` | 26 | 2 (`el capitán`, `último`) | 0 | names, British, usage switched on for B1 (356 further cards touched by them alone); B1 description corrected (999 words, 946 with three examples) and A2's (all 495) | `bold` needed for a phrase headword |
| S20 | B1 | #28 `correcto` – #55 `siguiente` | 26 | 2 (`correcto`, `el plan`) | 0 | B1 description: 995 words with examples, 947 with three | — |
| S21 | B1 | #56 `de nuevo` – #83 `la basura` | 28 | 0 | 0 | — | — |
| S22 | B1 | #84 `el matrimonio` – #111 `parar` | 28 | 0 | 0 | — | `el san` renamed `san`; share filter corrected |
| S23 | B1 | #112 `lleno` – #138 `el pedido` | 27 | 0 | 1 (`el repente`) | B1 now 998 words; description recounted | `bold` needs `rebold` on a generator sentence |
| S24 | B1 | #139 `fantástico` – #166 `el desastre` | 26 | 2 (`el/la soldado`, `llorar`) | 0 | — | — |
| S25 | B1 | #167 `el/la colega` – #194 `el humor` | 25 | 3 (`la velocidad`, `el universo`, `proteger`) | 0 | — | — |
| S26 | B1 | #195 `el peso` – #222 `el genio` | 24 | 4 (`actuar`, `débil`, `funcionar`, `asustado`) | 0 | — | `conj: []` clears a table |
| S27 | B1 | #223 `el ladrón` – #250 `cortarse` | 26 | 2 (`deprisa`, `destruir`) | 0 | — | — |
| S28 | B1 | #251 `imaginar` – #278 `suave` | 26 | 2 (`imaginar`, `la aventura`) | 0 | B1 description: 950 with three | S9's `la pelota` entry extended |
| S29 | B1 | #279 `la arena` – #306 `la nación` | 28 | 0 | 0 | B1 description: 952 with three | name table reaches `Virgen María` — B2 warning |
| S30 | B1 | #307 `la explicación` – #334 `quitar` | 24 | 4 (`la explicación`, `el ganador, la ganadora`, `el océano`, `la despedida`) | 0 | B1 description: 954 with three | `ordenador` glossed "ordinator" |
| S31 | B1 | #335 `utilizar` – #362 `comprobar` | 28 | 0 | 0 | — | — |
| S32 | B1 | #363 `el círculo` – #390 `mencionar` | 24 | 4 (`el abrazo`, `el trozo`, `la expresión`, `la religión`) | 0 | B1 description: 955 with three | — |
| S33 | B1 | #391 `la producción` – #418 `el sueldo` | 24 | 4 (`la llegada`, `el capítulo`, `soltero, soltera`, `el sueldo`) | 0 | B1 description: 956 with three | — |
| S34 | B1 | #419 `la infancia` – #446 `el anciano, la anciana` | 28 | 0 | 0 | B1 description: 957 with three | — |
| S35 | B1 | #447 `el cartel` – #474 `el grito` | 25 | 3 (`clásico, clásica`, `el documento`, `marcharse`) | 0 | — | — |
| S36 | B1 | #475 `el cirujano, la cirujana` – #502 `evidente` | 26 | 2 (`el método`, `la asociación`) | 0 | B1 description: 958 with three | — |
| S37 | B1 | #503 `la atmósfera` – #530 `curar` | 26 | 2 (`grabar`, `el comentario`) | 0 | — | `la ave` renamed `el ave`; six more `la` + stressed a- headwords found in B2–C2 |
| S38 | B1 | #531 `el elefante, la elefanta` – #558 `trabajador, trabajadora` | 25 | 3 (`necesariamente`, `el mensajero, la mensajera`, `la cortesía`) | 0 | — | — |
| S39 | B1 | #559 `la misa` – #586 `el flash` | 25 | 3 (`el voluntario, la voluntaria`, `arrogante`, `entrenar`) | 0 | B1 description: 959 with three | — |
| S40 | B1 | #587 `tradicional` – #614 `el cohete` | 27 | 1 (`occidental`) | 0 | B1 description: 962 with three | — |
| S41 | B1 | #615 `vago, vaga` – #642 `deprimido, deprimida` | 27 | 1 (`la competición`) | 0 | B1 description: 963 with three | S29 unbolded phrase cards: 3 of the 4 remaining closed |
| S42 | B1 | #643 `formal` – #670 `el aparcamiento` | 26 | 2 (`conectarse`, `el terremoto`) | 0 | B1 description: 995 with examples, 965 with three, 3 with none | `la delta` renamed `el delta` |
| S43 | B1 | #671 `el resumen` – #698 `dudar` | 25 | 3 (`publicar`, `la preparación`, `dudar`) | 0 | B1 description: 996 with examples, 966 with three, 2 with none | — |
| S44 | B1 | #699 `analizar` – #726 `la cuchara` | 24 | 4 (`desarrollar`, `desde luego`, `la cintura`, `el huracán`) | 0 | B1 description: 972 with three | — |
| S45 | B1 | #727 `casero, casera` – #754 `la oposición` | 26 | 2 (`el bailarín, la bailarina`, `la hipoteca`) | 0 | B1 description: 974 with three | paired feminine that is another noun (`la cartera`) |
| S46 | B1 | #755 `pretender` – #782 `el cocodrilo, la cocodrila` | 25 | 3 (`sugerir`, `la biología`, `la humedad`) | 0 | B1 description: 997 with examples, 978 with three, one with none | `el pintado` renamed `pintado, pintada` |
| S47 | B1 | #783 `el pescador, la pescadora` – #810 `solicitar` | 26 | 2 (`el monumento`, `la colaboración`) | 0 | B1 description: 980 with three | — |
| S48 | B1 | #811 `la barca` – #838 `la pila` | 23 | 5 (`visible`, `corregir`, `atlántico, atlántica`, `oral`, `el recado`) | 0 | B1 description: 982 with three | `pilas` renamed `la pila`; `tercio, tercia` renamed `el tercio` |
| S49 | B1 | #839 `la aspirina` – #866 `el contestador` | 27 | 1 (`la aspirina`) | 0 | B1 description: 987 with three | `en fin` rebuilt, the last of S29's unbolded phrase cards |
| S50 | B1 | #867 `rellenar` – #894 `entrevistar` | 25 | 3 (`el compositor, la compositora`, `el/la recepcionista`, `fijarse`) | 0 | B1 description: 990 with three | `el canguro, la cangura` renamed `el/la canguro`; `introducir` false friend noted |
| S51 | B1 | #895 `triunfar` – #922 `disculpar` | 23 | 5 (`imprimir`, `acercarse`, `comunicarse`, `sustituir`, `renovar`) | 1 (`comprometerse` gerund) | B1 description: 990 with three | `trasladar`'s *transladar*; S3's gerund fault counted at 65 cards still to come |
| S52 | B1 | #923 `surgir` – #950 `sumar` | 25 | 3 (`secarse`, `esforzarse`, `portarse`) | 0 | B1 description: 991 with three | twelve examples shared with lower decks; `freír` had no example of the verb |
| S53 | B1 | #951 `desobedecer` – #974 `jubilarse` | 20 | 5 (`desobedecer`, `coleccionar`, `aconsejar`, `acostumbrarse`, `jubilarse`) | 2 tables cleared (`triangular`, `el titular`) | B1 description: 994 with three | new `noConj` field; the "stray line" of 25 earlier notes was a viewer artifact, corrected |
| S54 | B1 | #975 `equivocarse` – #997 `nublarse` | 22 | 1 (`matricularse`) | 3 gerunds (`atreverse`, `inscribirse`, `deprimirse`) | B1 description: every one of the 998, three apiece | **B1 complete**; `descSub` chain reduced to three pairs |

Shipped-order note numbers are the ones the deck carried before S1's four deletions. Counts are measured against the previous commit's file by card id (`git show HEAD:decks/…` against the working copy,
comparing `JSON.stringify` per note): 215 notes changed, 280 untouched, 4 gone — the 215 being 25 record
entries, `realmente` (changed only by the name pass) and 189 cards outside the batch changed only by the
three deck-level passes. An index-by-index comparison is misaligned by the deletions, so ids are the key.

### S1 — DELE A2, notes #0–#29 (Sep 2026)

**FOUR CARDS A1 ALREADY TEACHES, AND THE DECK SAID NONE.** The A2 description claims no word in it appears
in A1, and four did: `como`, `cuando` and `donde` were INSERTED into A1 by the A1 review after A2 had been
built, and `la vez` was in both from the start. The generator excludes every word the shipped lower decks
hold (`words_below`), so a rebuild of A2 against today's A1 would leave all four out; the record now does the
same through a new deck-level `dropDup`, which CHECKS the claim — every half of the headword must stand on a
card of the named lower deck — so it cannot quietly delete a word nothing else teaches. Four were
`dropDup`ped rather than repaired because the A1 cards are the fuller ones (the A1 review gave `como` its
`como si` and `tan … como`, `donde` its `adonde`). **Any later A1 insert makes the same overlap; run the
overlap measure after one.**

**138 OF A2'S EXAMPLE SENTENCES ARE ALSO ON AN A1 CARD**, which the A1 deduplication pass could not see: it
deduplicated within a deck. A reader who has studied A1 meets the sentence again as though it were new. The
rule this batch applied is A1's own, one level out — the card the reader meets FIRST keeps the sentence, so
the A1 card keeps it and the A2 card is given a fresh one; within A2 the earlier card keeps it. All three of
`tan`'s and `cada`'s examples were A1 sentences. **This is a wide, mechanically detectable class** — a
checker listing every sentence a deck shares with a lower level, on the model of `check-example-fit.js`,
would let later batches see it at a glance rather than by the ad-hoc script this batch used.

**THE COMMONEST FAULT WAS THE SAME AS A1's: AN EXAMPLE SHOWING A DIFFERENT WORD.** `el vale` was
illustrated three times by the verb `valer` (`no lo vale`, `tú lo vales`) — and sat fifteenth in a deck
ordered by frequency because `vale` is the everyday Spanish for "OK", which the card never mentioned, so its
headword is now `vale` with the interjection first and the voucher beneath it. Two of `fuera`'s three
examples were the past subjunctive of `ir`/`ser` (`después de que yo me fuera`, `como si fuera un niño`);
that coincidence now sits in Forms, where a reader will want it.

**SECOND, A DICTIONARY'S SENSE LIST WHERE A CARD WANTS TWO LINES** — `entonces` ("then, next, thereupon, at
that time, at that point…"), `seguro` (five near-synonyms for two senses), `el mundo` ("world" three ways,
one with a definition in brackets), `la persona` (a definition split into bullets mid-phrase) — and **THIRD,
THE PHRASE THE WORD LIVES IN, MISSING**: `¿qué tal?` and `tal vez` on `tal`, `¿verdad?` on `la verdad`,
`todo el mundo`, `por cierto`, `así que`, `hasta luego`, `¡Dios mío!`, `mientras tanto`. Two glosses were
simply the wrong sense for the card's own examples: `mientras` glossed "meanwhile" over three sentences
meaning "while", and `pues` led with "so, because" where two of its three sentences were "well".

**THREE OF ONE CONSTRUCTION** on `seguro` (estar seguro de que ×3), `cierto` (ser cierto ×3), `así` (así que
×2), `entonces` (desde entonces ×2), `cada` (cada vez más ×2), `contra` (en contra de ×2) — each thinned to
one and the missing senses given an example.

**THE DECK'S OWN SPANISH WAS WRONG THREE TIMES**: `el fin de semana pasada` (the adjective agreeing with
`semana` rather than the masculine compound), `de si mismo` (`sí` takes its accent), and `tales historias
que él cuenta` (wants `como las que`); and twice regional where the exam is Spain's — `luego de` for
`después de`, `se agarró la gripe` for `cogió`. `un Señor Smith` capitalised `señor`.

**THE CONJUGATION TABLE: `irse`'s affirmative vosotros imperative read `ios`.** The generator makes a
reflexive imperative by dropping the `-d` and adding `-os`, which is right for `levantad → levantaos` and
wrong twice here: `ir` keeps its `d` (`idos`), and every other `-ir` verb's `i` takes a written accent once
the `d` goes (`sentíos`, not `sentios`). **Measured over all six decks: 39 cards** — 7 in A2 (`irse`,
`sentirse`, `reunirse`, `despedirse`, `vestirse`, `divertirse`, `aburrirse`), 2 in B1, 6 in B2, 15 in C1, 9
in C2. The GENERAL fix is made in `build_deck.py` (proved only by `py_compile`: the rebuild needs the 1 GB
cache this sandbox has not got); `irse` is corrected here by `conjSub`, and the other 38 are left for their
own batches, which will read those cards anyway. This is a vosotros form changing, which the rule "the
nosotros and vosotros forms must not change" seems to forbid — that rule was written for the stem-changing
corrections, where those two forms are the regular ones; here the vosotros form IS the fault.

**A NEW RECORD FIELD, `exEn`**, rewrites a generator example's English in place, matched on a substring of
its Spanish. The instruction for this audit named it, and `spanish-fix.js` did not have it — the only repair
for a wrong translation was `dropEx` plus `ex`, which moved the sentence to the end and turned a generator
block into a record one. It errors on a row matching no kept block; the name pass runs first, so its
substring must avoid a name that pass rewrites. Used in six rows on five cards (`Your father wants you` for `Es a ti a quien
quiere tu padre`; `the happiest man on earth` for `la persona más feliz del mundo`; the tense of `Pues yo
quería…`).

**THE DECK-LEVEL PASSES ARE ON FOR A2**, with A1's tables and `Ann` → `Ana` added: 186 `Tom`s in A2's
English, plus `favorite`, `realized`, `kilometers`, `neighbor`, `movie`, `mom`. **Two count faults in the
deck's own description**: the subtitle said 500 words against 499 in the file, and the description said three
examples for "496 of the 499" where the file had 487. It now says 495 and "484 of the 495"; the generator's
category counts (256 nouns, 70 pairs, 111 verbs, 31 reflexives) are left as they are, on A1's reasoning, and
the sentence adding the two levels to "1,000 words" is removed, a combined figure being wrong whenever either
deck moves.

**LEFT, AND WHY.** `realmente` is right as it stands (its three examples are three different uses) and is in
`reviewed`. `la cabeza` keeps "500 cabezas de ganado" and says what it is. `mejor` keeps
`Mejor te llevo…`, which is the construction a reader needs and which the A1 review had moved off `bien`.

**THE CHECKERS.** `spanish-fix.js --check` passes; `check-say.js` 0; unbolded examples in A2: 0 of 1,472.
`check-senses.js --deck=DELE-A2` lists 80 cards (16.2%), two of them this batch's and both false positives: `tan` and
`tanto` are glossed with "so" and "as", which the checker discards as function words, so their sentences
cannot match them however right they are. Its top of list is the next batches' reading — `la china` glossed "pebble"
over three sentences about China, `encantar` glossed "to charm" where the card's own sentences say "I love",
`el sueño` glossed "sleep" over three about dreams, `apagar` "to extinguish" over three about switching a
light off, `la cabina` an aeroplane's cabin over three telephone boxes. **`check-decks.js` fails on HEAD**
with a 30-second timeout waiting for `[data-uadd]` — the Collections page's add button has moved since it
was written — so it reports nothing about any deck at present; not fixed here, and worth a session of its own.

### S2 — DELE A2, notes #30–#57 (Sep 2026)

Measured against the S1 commit by card id: **A2 33 changed, 462 untouched** — 27 record entries and 6 cards
outside the batch touched only by the widened name table (`quizás`, read and left, is unchanged) — and **A1 7
changed, 485 untouched**, all of them the name repair below.

**THE WORST SHAPE AGAIN WAS A DIFFERENT WORD SHARING THE LETTERS, and four cards had it**: `la lista` was
illustrated twice by the adjective `listo` (*la cena esté lista*, *¿estáis listas?*); `el oído` twice by the
participle of `oír` (*haber oído*, *ser oída*); `medio` once by the noun `medios`, "means", mistranslated as
"proper methods"; and `el/la bebé`'s *su bebe* lost its accent and so bolded the verb `beber`. Each
coincidence now sits in Forms. **`incluso, inclusa` taught a word nobody uses**: as an adjective, "enclosed",
it is archaic, and `inclusa` is not its feminine but an old noun for a foundling home, while every example
was the adverb *incluso*, "even" — so the headword is `incluso` alone.

**THE MISSING-PHRASE CLASS AGAIN**, and here it was the word's main use more than once: `dejar` without
*dejar de*, "to stop doing" (two of its own three examples) or "to let"; `seguir` without *seguir* + gerund,
"still"; `mayor` without "older", *mi hermano mayor*; `igual` without *me da igual*; `adelante` without
*¡adelante!*; `aunque` without the indicative/subjunctive contrast that is the whole rule of the word.
Dictionary dumps on `único`, `además` (eight words for one meaning), `arriba` ("uphill", "upstream") and
`importante`, whose gloss carried definition fragments — "that cares", "that matters." — full stop included.

**THE DECK'S OWN SPANISH**: `el agua dada` (wants *abierta*), `Deberías de estas` (a typo for *estar*),
`Aunque yo te digo, tú no lo haces`, `hace un rato atrás` (says "ago" twice), `sólo` with the accent the
Academy dropped in 2010, `¡Llama a Seguridad!` capitalised mid-sentence, `ya no ama más` ("no longer"
twice). A mistranslated proverb (*Las personas que aman a Dios mueren jóvenes*, "whom the gods love") and
`las seguridades`, a plural nobody uses, went too. **All four conjugation tables in the batch (`dejar`,
`encontrarse`, `morir`, `seguir`) are right**, including the stem changes and `encontrémonos`.

**THE NAME PASS WAS SPLITTING SENTENCES, IN A1 AS WELL AS A2.** Tatoeba's Spanish side often renders Mary and
John as *María* and *Juan*, so a table renaming only the English names produced *Quizá Carlos no quiere que
encontremos a María* over "Maybe Carlos doesn't want us to find Ana" — three such sentences in A1 and five in
A2. `María`, `Maria`, `Marie` and `Juan` are now in both decks' tables. **And the pass had renamed a real
person**: Bob → Pablo made A1's *¿Cuál es tu canción favorita de Pablo Dylan?*; that sentence is dropped from
`la canción`. **A blanket name table cannot tell a character from a celebrity** — grep the output for a
surname after a renamed first name after any change to the table.

**A BOLDING BUG IN `spanish-fix.js` ITSELF, FOUND BY READING THE OUTPUT**: a headword of the form `el/la
bebé` was split on the slash before the article came off, so `el` became a bold target and an added *Ana tuvo
un bebé el mes pasado* came back with *el* marked. The two-gender article is now stripped first. Nothing
reported it — the example did contain its headword — which is why the batch's own cards are printed and
read after every apply, not just counted.

**CHECKERS.** `--check` passes; `check-say` 0; unbolded examples 0 in A1 (1,478) and A2 (1,473).
`check-senses --deck=DELE-A2` falls from 80 to 71; the one card of this batch still on it, `encontrarse`, is a
false positive — "met" against the gloss's "meet", the checker not stemming.

### S3 — DELE A2, notes #58–#85 (Sep 2026)

Measured against the S2 commit by card id: **25 changed, 470 untouched, 0 gone**, plus the description (the
three-example count, 485 → 486). The three cards read and left are unchanged.

**A SECOND CONJUGATION FAULT, AND IT IS WIDER THAN THE FIRST.** `ponerse`'s gerund read `poníendose`. The
generator's `enclitic_gerund` matched `(a|ie)ndo` and accented the first letter of the match, so every
`-iendo` gerund took its accent on the `i`; and `-yendo` did not match at all, so `yendose` and `cayendose` got
none. **Measured over the six decks: 82 reflexive gerunds, every -er and -ir one** (A2 11, B1 7, B2 17, C1 29,
C2 18); the `-ar` ones (`hablándose`) were right, which is why A1 never showed it. `build_deck.py` now accents
the `a` or `e` before `-ndo` (checked on `poniendo`, `yendo`, `tiñendo`, `cayendo`, `riendo`), `ponerse` is
corrected here by `conjSub`, and the other 81 wait for their batches — alongside S1's 38 `-ios` imperatives.
**Together that is 119 conjugation cells wrong in the same two places, the forms a pronoun is attached to**,
and a checker over those two cells is cheap and would have caught both on the first day.

**TWO CARDS HAD THE WRONG WORD AT THE HEAD.** `el sino` — "fate", a literary noun — was illustrated three
times by the conjunction `sino`, "but (rather)", which is the A2 word and the one that has to be told apart
from `pero`; the headword is now `sino`. And `el sueño` was glossed "sleep, slumber, sleepiness" over three
sentences that were all a dream coming true — the gloss and every example disagreeing, which is the pattern
`check-senses.js` exists for and the reason it had the card near the top of its list.

**THE LOOK-ALIKE-WORD CLASS AGAIN**: `conseguir`'s third example was `consigo`, the pronoun "with him";
`cambiarse`'s first was the plain verb `cambiar`; `derecho` was glossed "straight" over the right glove and
the noun `derechos`, "rights". **A FALSE FRIEND THE CARD NEVER NAMED**: `libre` is never "free of charge"
(`gratis`), now in its Forms. The deck's Spanish: `Está es` for `Esta es`, `cuales` unaccented in an indirect
question, `pieza` for "room" (Latin American), `la venganza de los cielos` and a stilted `lo cual podamos
hablar`. Senses dumped from a dictionary on `conseguir` (five near-synonyms of "achieve" and not "get"),
`la luz` ("lumen"), `la boca` ("oral cavity"), `la ropa` ("robes"), `el perro` ("lazy person").

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0. `check-senses --deck=DELE-A2` 71 → 65; the one card
of this batch left on it, `sino`, is a false positive for the reason `tan` was — "but" is a function word to
the checker.

### S4 — DELE A2, notes #86–#113 (Sep 2026)

Measured against the S3 commit by card id: **27 changed, 468 untouched** — 26 record entries and `suspender`,
touched only by the name table — plus the description's three-example count, 486 → 487.

**THREE MORE HEADWORDS WERE THE WRONG WORD.** `salvo, salva` taught an adjective "safe" that survives only in
*a salvo* and *sano y salvo*, where the A2 word is the preposition *salvo*, "except"; its examples were an A1
sentence, the verb *salvar* and a sentence no Spanish speaker would say. `el alrededor` is a singular noun
that does not stand on its own — the word is the adverb *alrededor (de)* and the plural *los alrededores*.
`la media` was glossed with two OTHER cards' words — "half" is the feminine of `medio` and "stocking" is
`las medias`, whose own sentence it was carrying — and what it does mean, "the average", had no line; none of
its three examples could stay. **Three batches running have turned up a card whose headword is a rare
member of a family whose common member the examples show** (`el vale`, `el sino`, now `salvo`); it is the
generator choosing the Wiktionary record for the headword's exact spelling rather than for the sense its
corpus actually uses, and it is worth asking of every noun or adjective whose examples look like another
part of speech.

**AND THE LOOK-ALIKE WORD, AGAIN**: `ganar`'s three examples were none of them the card — two were the noun
*las ganas* (*me da la gana*, *no tengo ganas*) and the third was `seguro`'s sentence — and its gloss did not
say "to win". `la sal` had the verb *salir* (*¿Por qué no te sales…?*), which with the imperative *sal* now
sits in Forms.

**THE CONJUGATION FAULTS ARE WHERE S1 AND S3 SAID THEY WOULD BE**: `sentirse` carried both — *sintíendose*
and *sentios* — and both are corrected here. 117 of the 119 remain, in their own batches.

**THE REST**: the deck's Spanish (*¿Que es…?* without its accent, *tras de usted*, *Favor de entregar*
[Latin American], *hace buen par con*, *hizo la apertura a la reunión*, a word-for-word English idiom on
`propio`); dictionary junk (`normal` "perpendicular", `la reunión` "powwow", `necesario` "requisite", `la
caja` "bank", `la cámara` "room"); `el hambre` given the same *el*-before-stressed-*a* note as A1's `el agua`
and its non-existent plural removed; `cualquiera` finally saying *cualquier* before a noun; two near-identical
examples on `la cita`; and `el cumpleaños` losing two sentences other cards keep.

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0. `check-senses --deck=DELE-A2` 65 → 61; the two batch
cards left on it, `ambos` ("both") and `propio` ("own"), are false positives of the function-word kind.

### S5 — DELE A2, notes #114–#141 (Sep 2026)

Measured against the S4 commit by card id: **28 changed, 467 untouched** — 27 record entries and `salvo`
(from S4), which gained its hint. The deck file also rebuilt byte-identical from the S4 file plus the
record.

**THE HEADWORD-IS-THE-WRONG-WORD CLASS, FOURTH BATCH RUNNING**: `partido, partida` was headed as the
adjective "broken", glossed in heraldic language ("per pale"), while every example was a noun — `el partido`,
the match — and is now `el partido`, with the political party beside it. And a gloss that was simply wrong:
`la navidad` was glossed "Christmas present"; it is now `la Navidad`, with its capital, and "Christmas".

**THE LOOK-ALIKE WORD**: `el rato` was illustrated twice by `la rata` (*las ratas son el origen de la
plaga*); `junto` once by the noun `la junta`, a board or meeting; `enseguida` by a sentence that is not
Spanish (*Mi oficina está enseguida a la de Carlos*, where the gloss's "next" came from).

**A GLOSS SHARED WITH A CARD S4 RENAMED**: `excepto` and `salvo` now both mean "except", so the English →
Spanish card had two right answers. They are a PAIR, so each gets a `not X` line — and **`spanish-fix.js`
could not attach one to `salvo`**, whose card still bears its generator name (`salvo, salva`) on a freshly
rebuilt deck when the hint is looked up. The hint is now keyed by the headword the card ENDS UP with, the
note's rename target being tried as well.

**THE CONJUGATION**: `parecerse`'s gerund (*parecíendose*), the S3 fault; its imperative, which attaches a
pronoun to a `-zc-` subjunctive (*parézcase*), is right.

**AND THE REST**: `ninguno` never said *ningún* before a masculine noun and used the rare plural *ningunas*;
`el color` taught a feminine and a plural *las colores* nobody should use; `el arte` did not say it is
masculine singular and feminine plural (*las bellas artes*); `el planeta` did not say it is masculine
despite its -a; `pedir` never said "to order" (in a restaurant) or what separates it from *preguntar*;
`apenas` carried the Latin American "just"; `agradable` was glossed with the English false friend
"agreeable"; `la estrella` wrote *Ésta* as a determiner; `amable` dropped a personal *a*; `el carro` and
*un día domingo* are Latin American.

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0. `check-senses --deck=DELE-A2` 61 → 54, with no card of
this batch left on it.

### S6 — DELE A2, notes #142–#168 (Sep 2026)

Measured against the S5 commit by card id: **28 changed in A2, 467 untouched; 1 changed in A1, 491
untouched** — 26 record entries in the batch (`el bosque` read and left, recorded in `reviewed`), and three
back-corrections to cards earlier batches had passed: `cambiarse` and `irse` in A2, `despertarse` in A1.

**A NEW GENERATOR FAULT: THE ACCENT ON A DIPHTHONG'S WEAK VOWEL.** `caerse`'s affirmative imperative read
*caígase*, *caíganse*, where Spanish writes *cáigase*. `add_stress` found the stressed vowel by counting
VOWELS three from the end, so a diphthong counted twice and the accent landed on its i or u. The same fault
gave *cambíate* (for *cámbiate*), *peínate*, *afeítate*, *endeúdate* and every unaccented -iar verb's
imperative. A second, related fault: a bare form already carrying an accent on its last syllable kept it
once a pronoun was attached, giving *manténte*, *compónte*, *dése*, where the word is *mantente*,
*componte*, *dese*. **Measured against each card's OWN present and subjunctive tables**, over 1,384
imperative cells on reflexive cards across the six decks: **58 cells on 23 cards were wrong.** `add_stress`
now counts syllable nuclei, takes the strong vowel of a diphthong (or the second of two weak ones:
*cuídate*), and drops a final-syllable accent. Its twenty test forms are in the batch notes, including the
ones the old rule got right by accident (*siéntese*, *despiértate*). Six cells are corrected here
(`caerse`, and `cambiarse` back in S3's range); **52 cells on 20 cards remain**, in A2's `afeitarse`,
`divorciarse` and `peinarse` and across B1–C2, to be repaired as their batches reach them.

**AND TWO FAULTS THE EARLIER BATCHES PASSED OVER.** A1 `despertarse`'s record corrected the stem change
row by row, and its rows cannot reach the affirmative imperative, where the accent sits on the STEM: the
card still read *despértate*, *despértese*, *despértense*, now *despiértate*. And `irse`'s gerund still read
*yendose*, the S3 fault; S1 fixed only its imperative. **A search for imperatives that disagree with their
own subjunctive** found `despertarse` and nothing else, bar `darse por vencido`, whose *dese* is right.

**THE CARD TAUGHT THE OTHER VERB, OR ANOTHER WORD.** Every example of `quedar` was `quedarse`, the next
card, which shared two of them. `contar` had not one example of the verb: *a fin de cuentas* and *se dio
cuenta* are `la cuenta`, and *contar con* was an A1 sentence. `pesar` had none either: *a pesar de*, the
adjective *pesado*, and a brain weighed in pounds. `tocar` was illustrated by *el toque de queda*, and
`la nota` by the verb *notar* (*se le nota en la cara*). `la santa` was headed as "saintess" while two
examples were the adjective in *Semana Santa*, one of them saying Holy Week was Easter and began on a
Wednesday. The card is now `el santo, la santa`, with the saint's day; the adjective is B1's.

**A MISSING SENSE THE READER MEETS FIRST.** `rico` had no "tasty" (*¡qué rica está la paella!*),
`la nota` no school mark, `la piel` no leather, `el cuello` no collar, `tocar` no "it's your turn",
`quedar` no "to arrange to meet" and `cansado` no "tiring". `cansado`'s "boring" was simply wrong.
`acaso`'s "perhaps" is literary; the word lives in *por si acaso* and in questions expecting "no".

**AND THE REST.** Nine A1-shared sentences were given fresh ones, and three shared later in A2 stayed
(`la piel`/`el cordero`, `la copa`/`servir`, `subir`/`la bicicleta`). `probarse`'s *suéter* and `acaso`'s
*auto* are Latin American. `la isla` carried the same sentence twice and a Latin American "block".
`preocupado` had *de eso es de lo que estoy preocupado*, which is not Spanish. `el cuello` had two violent
sentences, one the same shape as `el brazo`'s.

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0. `check-senses --deck=DELE-A2` 54 → 49. The
one card of this batch left on it is `intentar`, a FALSE POSITIVE: its gloss says "to try" and its
examples say "tried" and "trying", which the proxy does not stem.

### S7 — DELE A2, notes #169–#195 (Sep 2026)

Measured against the S6 commit by card id: **25 changed, 470 untouched**, all 25 of them this batch's
record entries; `la princesa` and `el ministro, la ministra` were read and left, and are in `reviewed`.

**THE HEADWORD-IS-THE-WRONG-WORD CLASS, FIFTH BATCH RUNNING.** `cerdo, cerda` was headed as the adjective
and glossed "dirty", the colloquial insult, while every example was the noun: pork, pigs, a sow. It is now
`el cerdo, la cerda`. And `la pasada` was glossed "transit, crossing, moment" while two of its three
examples were the ADJECTIVE *pasada* (*pasada de moda*, *las pasadas dos horas*), which is the card
`pasado, pasada` earlier in A2. The noun at A2 is the colloquial *¡qué pasada!* and *dar una pasada*, a
quick wipe.

**THE LOOK-ALIKE WORD, ONE STEP OVER: THE ADJECTIVE OF THE SAME ROOT.** `bajar` was illustrated twice by
`bajo, baja` (*la temperatura más baja*, *un poco bajo para mí*), the same shape as `pesar` and *pesado* in
S6. Now that A2 has shown it three times, it is worth a checker. **An example whose only bolded word is a
different part of speech of the headword** would be caught by comparing the bolded form against the card's
own conjugation or Forms rows.

**A GLOSS THAT SAID THE OPPOSITE.** `seguramente` was glossed "surely, certainly", and the examples' English
said "surely" twice. The word means *probably*: *seguramente lloverá* is a forecast.

**GENDER AND GRAMMAR.** `la pared`'s second example wrote *los paredes*. `la distancia`'s third, *más grande
que yo esperé*, is not Spanish.

**LATIN AMERICAN USAGE, AND A WARNING THE CARD OWED.** *sala de emergencias* (Spain: *urgencias*), *auto*,
*bomba de tiempo* and *el puesto del frente* are gone. `coger` now carries a note that in much of Latin
America the verb is vulgar; a reader travelling needs that more than any gloss.

**AND THE REST.** Seven A1-shared sentences were replaced, and one shared with `la llamada` earlier in A2.
Eight shared with later A2 cards stayed. `alguno` gained *algún*, as `ninguno` did in S5. `la red` gained
"network" and a third example. `el/la ex` lost a sentence calling someone a psychopath. `el príncipe` lost
"Prince Charles will be the next British king", which stopped being true in 2022. Three glosses carried a
sense that is not the word: `solamente`'s "alone", `nervioso`'s "nerve" and `la emergencia`'s "emergence".

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0; 488 of 495 cards now carry three examples.
`check-senses --deck=DELE-A2` 49 → 45. The one card of this batch left on it is `arreglar`, a FALSE
POSITIVE: its gloss says "mend" and "fix", and its examples say "mended" and "fixed".

### S8 — DELE A2, notes #196–#222 (Sep 2026)

Measured against the S7 commit by card id: **26 changed, 469 untouched**, all 26 of them this batch's
record entries; `el chocolate` was read and left, and is in `reviewed`.

**A SEXUALLY EXPLICIT EXAMPLE, AND THE SWEEP IT FORCED.** `el pollo`'s third example was *No me gusta usar
consoladores, prefiero las pollas de verdad*, translated to match. It is *la polla*, a vulgar word for the
penis, matched on the shared letters of *pollo*: the look-alike fault this log has recorded every batch,
at its worst. **Every example in the seven Spanish decks was then swept for vulgar vocabulary** and this
was reported as the only one. **THAT WAS WRONG, and S9 corrects it**: the word list was too short, and
a wider one found five more. **The first sweep was wrong, and the reason is worth keeping**: JavaScript's `\b` is
ASCII, so an accented letter counts as a boundary, and *espectáculo* matched `culo`. With Unicode
lookarounds, `(?<![\p{L}])…(?![\p{L}])`, the list is one real finding and a handful of innocent words
(*folleto*, *puñetazo*, *capullo* the cocoon, *polvo* the dust).

**THE HEADWORD-IS-THE-WRONG-WORD CLASS, SIXTH BATCH RUNNING.** `la china` was glossed "pebble", which is
right for *la china*, while all three examples were *China*, the country. The card is now `China`; the
pebble and the nationality (`chino, china`, later in A2) are lines in Forms. **And none of `la costa`'s
three examples was the coast**: all were *a toda costa* or *a costa de*, "at any cost", the noun built on
*costar*.

**A GLOSS THAT MISSED THE WORD'S COMMONEST SENSE.** `menor` was glossed "underage" alone, while two of its
examples meant "younger" and "youngest". `el bote` did not say it is as often a jar or a tin in Spain.
`antiguo` did not say that before a noun it means "former". Four glosses carried a sense belonging to a
different word, a sense nobody will meet, or both: `el sombrero`'s "butterfly pea (*Clitorea ternatea*)",
`el alcohol`'s "galena", and `la rosa`'s "pink", which is the invariable colour adjective.

**AND THE REST.** Six A1-shared sentences were replaced, plus three shared with earlier A2 cards.
`limpio`'s third example was the verb *limpiar*. `la tormenta` said the power failed *gracias a* the
storm; its idiom's English is now the British "storm in a teacup". `impresionante`'s *se ve impresionante
en ti* was a calque. *mañana en la mañana*, *hoy a la noche* and *el cigarro* for a cigarette are gone.
`la medicina` now separates a medicine from the subject. The horse-race sentence S5 took off `finalmente`
has come off `elegir` too.

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0. `check-senses --deck=DELE-A2` 45 → 41. The one
card of this batch left on it is `romper`, a FALSE POSITIVE: "break" against "broke".

### S9 — DELE A2, notes #223–#249 (Sep 2026)

Measured against the S8 commit by card id: **27 changed, 468 untouched in A2**, all 27 of them this
batch's record entries; no card in the range was right as it stood. **And 5 cards changed outside A2**,
one each in B1 (two), B2, C1 and C2, and nothing else in those decks.

**THE S8 SWEEP MISSED FIVE, AND THEY ARE REMOVED NOW RATHER THAN WHEN THEIR BATCHES COME.** Measuring
something else — English lines shared by different Spanish sentences — turned up *se lo pasa por el forro
de los cojones* on C1's `el forro`, a word the S8 list did not name. A wider list then found:
- *Ella me dio una patada en las pelotas / en los huevos*, "kicked me in the balls", on B1 `la pelota`,
  B1 `el huevo` and B2 `la patada`;
- `el forro`'s sentence, whose English ("He is indifferent to what others say") hid it;
- *Tom se está haciendo una paja*, sexually explicit, on C2 `la paja`.

Each entry carries only a `dropEx`, plus a fresh example where the drop would have left one, and says in
its `why` that the rest of the card is UNREAD: **when that deck's batch reaches the card, extend the entry
rather than replacing it.**
**A vulgarity sweep over a corpus is a list of words, and a list is only as good as its longest miss**, so
the sweep is not re-run here as a guarantee of anything. The innocent words it also returns are
*la leche*, *los huevos de codorniz*, *la paja* for straw, and *la hostia* in the communion sense on B2's
`el párroco`, which is correct and stays.

**A TRANSLATION COPIED FROM ANOTHER CARD.** `la nieve`'s *A todo el mundo le gusta la nieve* was
translated "Everybody likes ice cream": the sentence was cloned from `helado`'s with one word swapped and
its English was not. **Grouping every English line by the distinct Spanish sentences it translates** finds
66 such lines across the six DELE decks. Almost all are legitimate, two synonyms translated alike, which is
the corpus working (*saldar* and *liquidar* are both "pay off"). So it is a list to read, not a check. It
also surfaced B2's *Tom cantaba como una almeja* translated "stuck out like a sore thumb", which is a
translation of the idiom on the next line, and is left for that batch.

**THE HEADWORD-IS-THE-WRONG-WORD CLASS, SEVENTH BATCH RUNNING.** `helado, helada` was headed as the
adjective, "icy, frozen, shocked", while its examples were ice cream. It is now `el helado`, with the
adjective in Forms.

**THE LOOK-ALIKE, AGAIN.**
- `parecido`'s first example was the participle of *parecer*.
- `efectivo`'s gloss put "real, true" first and missed its own first example, *en efectivo*, cash.
- `tirar`'s third example was a suicide, and also *el tiro*.

**GLOSSES THAT MISSED THE SENSE A READER MEETS FIRST.**
- `tirar` had no "throw away" and no "pull", though every door in Spain says *Tirar*.
- `el curso` had no school year.
- `aburrido` did not separate *estar aburrido* (bored) from *ser aburrido* (boring).
- `el socio` did not name a club member.
- `el paquete` had no packet.
- `andar` did not note that a machine *anda*.
- `probable` carried "provable", which is not the word.

**AND THE REST.**
- Nine A1-shared sentences were replaced, plus four shared with earlier A2 cards.
- `el estómago`'s three examples were one sentence, one of them missing its accent.
- `el/la piloto` wrote *Está es*.
- `el rock` gave a plural nobody uses.
- `la ciencia`'s *ese profesor de ciencias maneja todos los años* is nonsense in Spain.
- `social`'s first example was `la naturaleza`'s sentence with one word changed.
- Generalisations and slurs are gone: Mexico's slums, *un idiota útil*.
- Names that are not Spanish are gone: Tommy, Sami, Jane.
- `responder` now points to A1's `contestar`, which is the verb for "talk back".

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0. `check-senses --deck=DELE-A2` 41 → 39, with no
card of this batch left on it.

### S10 — DELE A2, notes #250–#276 (Sep 2026)

Measured against the S9 commit by card id: **25 changed, 470 untouched**, all 25 of them this batch's
record entries; `la fábrica` and `el virus` were read and left, and are in `reviewed`.

**THE HEADWORD-IS-THE-WRONG-WORD CLASS, EIGHTH BATCH RUNNING.** `uniforme` was headed as the adjective
("uniform, even") while every example was the noun `el uniforme`, and is now that noun. **Across A2 that
is now eight cards**: `vale` (S4), `partido`, `la santa`, `cerdo`, `la pasada`, `la china`, `helado` and
`uniforme`. Every one of them is a headword where the generator taught the wrong member of a family: the
adjective where the list meant the noun, the pebble where it meant the country. `build_deck.py`'s
`pick_primary` takes the first Wiktionary record that has a real sense, unless the word is named in
`FORCE_POS`. That table exists for exactly this, and already names `hecho`, `vestido` and thirty others.
**The durable fix is to add these words to it, but not from this audit**: a rebuild would then rename those
cards, and the record's entries are keyed by the generator's current headword, so they would stop matching
and `spanish-fix.js` would fail. The two have to be changed together, on the day the decks are rebuilt.

**A FALSE FRIEND THE CARD TRANSLATED AS ITSELF.** `el vaso`'s third example was translated "Put some water
into the vase": the false friend a learner most needs warning about, stated the wrong way round. A vase is
*un jarrón*, and the card now says so, and that a stemmed glass is *una copa*.

**THE LOOK-ALIKE, ONE MORE TIME.** `meter` was illustrated by *la meta*; `la compra` by the verb
(*los compra en el extranjero*); `la cruz` by *el cruce*, a crossroads (*los cruces*).

**GLOSSES THAT MISSED THE EVERYDAY SENSE.**
- `la educación` had no "manners" (*es de mala educación*).
- `la compra` had no *hacer la compra*.
- `servir` had no "to be for" (*¿para qué sirve esto?*), though two of its examples used it.
- `el despacho` put "dispatch" first.
- `la regla` showed no ruler.
- `el pez` did not say that fish to eat is *el pescado*.
- `enfadado` did not note Latin America's *enojado*.

**THE CONJUGATION.** `moverse`'s gerund (*movíendose*), S3's fault, is now *moviéndose*. Its imperatives
are right.

**AND THE REST.**
- Six A1-shared sentences were replaced, plus six shared with earlier A2 cards.
- `el cheque`'s three examples all spelt it "check".
- Latin American forms are gone: *jugo*, *celular*, *bienes raíces*, *mañana a la noche*, and *usar* for
  wearing.
- `la ambulancia` was missing a personal *a*.
- `el palacio` dated the first Chinese palaces, which a vocabulary card cannot stand behind.
- `el pájaro` lost a false generalisation and a shooting.

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0. `check-senses --deck=DELE-A2` 39 → 36, with no
card of this batch left on it.

### S11 — DELE A2, notes #277–#303 (Sep 2026)

Measured against the S10 commit by card id: **26 changed, 469 untouched**, all 26 of them this batch's
record entries; `quitarse` was read and left, and is in `reviewed`.

**A GLOSS THAT WAS SIMPLY WRONG.** `la moto` was glossed "milestone", while every example said motorbike.

**GLOSSES THAT MISSED THE SENSE EVERY EXAMPLE USED.**
- `el anuncio` gave "announcement, notice", while all three examples were advertisements.
- `el metro` gave "meter, tape measure", while its first example was the underground, the sense a
  reader in Madrid meets daily.
- `el cristal` had no window pane, *limpiar los cristales*; all three of its examples were idioms or
  crystals.
- `guardar` gave the computing sense twice and missed "to keep, to put away".
- `presentar` put "to present" first and "to acquaint" last; the A2 sense is *te presento a…*.
- `enfrente` put "in front of" first, which is *delante de*, where the word means "opposite".

**THE LOOK-ALIKE, SIX MORE TIMES.**
- `presentar` was illustrated by the adjective *presentes*.
- `cruzar` by *el cruce*.
- `montar` by *el monte*.
- `adivinar` by *el adivino*.
- `el ron` by a man called Ron: *A Ron le gusta el surf*, the spelling matched and the capital ignored.
- `chino`'s first example was the language, which its gloss did not name.

**CALQUES AND WRONG REGISTER.**
- `la crema`: *toma su crema y azúcar con café*. In Spain cream from milk is *la nata*, and the card now
  says so.
- `el ron`: *tengo de dejar*.
- `el piano`: *aprender como afinar*, where the interrogative is *cómo*.
- `el/la guía`: *perros guías*, where the Academy prefers the invariable *perros guía*.
- `la salsa`: a sentence about the sauces of the Abkhazians.

**AND THE REST.**
- Eight A1-shared sentences were replaced, plus five shared with earlier A2 cards.
- American English is gone: *roommate*, *dresser*, *subway*, *meters*, *commercial*.
- `chino` lost a generalisation about two peoples.
- `la garganta` put a gorge beside the throat as an equal; it is now a note.

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0. `check-senses --deck=DELE-A2` 36 → 33. The one
card of this batch left on it is `crecer`, a FALSE POSITIVE: "grow" against "growing" and "grown".

### S12 — DELE A2, notes #304–#330 (Sep 2026)

Measured against the S11 commit by card id: **25 changed, 470 untouched**, all 25 of them this batch's
record entries; `el/la periodista` and `el gimnasio` were read and left, and are in `reviewed`.

**GLOSSES THAT MISSED THE SENSE THE EXAMPLES USED, AGAIN THE LARGEST CLASS.**
- `el cuadro` gave "square, rectangle", while every example was a picture.
- `la letra` had no lyrics, though two of its examples were lyrics.
- `la barra` had neither the loaf, which is its first example, nor the bar counter.
- `la rueda` had no tyre.
- `la plaza` had no parking space, which is its second example.
- `la publicidad` put "advertisement" (*un anuncio*) where the word is advertising.
- `ocurrir` offered "to come up with", which is *ocurrirse*, without saying so.
- `el ejercicio` carried "role", which is not the word.
- `egoísta` carried "egotistic".
- `la bicicleta`'s gloss included "step over" and "pedalada", which are not English.

**THE LOOK-ALIKE.** `mejorar` was illustrated by the noun *la mejora*. And `científico`'s gloss gave only
the adjective while two of its examples were the noun, a scientist.

**SPANISH THAT IS NOT SPANISH.**
- *de poco a poco*, where the phrase is *poco a poco*.
- *Lava tus manos*, where Spanish says *lávate las manos*.
- *¿Cuál es tu letra de una canción favorita?*
- *Sed es la sensación…*, which is missing its article.
- *escribiendo los ejercicios*, where the verb is *hacer*.
- *la sección sin reservas*.
- *Es más americano que la tarta de manzana*, an English idiom translated word for word.

**AND THE REST.**
- Eleven A1-shared sentences were replaced, plus five shared with earlier A2 cards. `el dormitorio`
  lost all three of its examples, two to A1 and one to *departamento*.
- Latin American forms are gone: *jugo*, *departamento*, *ayer a la noche*.
- Non-Spanish names and dated scenes are gone: Scott, and Lincoln in the present perfect.
- Sentences with nothing to teach are gone: *Nada es real*, and all scientists being like children.
- `las gafas`' English said "sunglasses" for plain *gafas*.

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0. `check-senses --deck=DELE-A2` 33 → 30, with no
card of this batch left on it.

### S13 — DELE A2, notes #331–#357 (Sep 2026)

Measured against the S12 commit by card id: **27 changed, 468 untouched**, all 27 of them this batch's
record entries; no card in the range was right as it stood.

**THE HEADWORD-IS-THE-WRONG-WORD CLASS, NINTH BATCH RUNNING, AND ITS MILDER COUSIN.** `empleado,
empleada` was headed as the adjective, "employed", while every example was the noun, an employee, and is
now `el empleado, la empleada`. **Three more cards were glossed as adjectives while their examples used
the noun**, and a rename would have been wrong for them, since both uses are A2: `adolescente` (both
examples "teenager"), `adulto` and `político`. Each now carries the noun as its own gloss line. The
`FORCE_POS` list the S10 log proposes should take `empleado`; the other three should not.

**A GLOSS AND ITS EXAMPLES THAT DISAGREED OUTRIGHT.**
- `el billete` was glossed "banknote, bill, billet" while every example was a ticket. Its third example
  was a concert ticket, which is *una entrada* (A1), so the card was teaching the wrong word for its own
  English.
- `la cabina` named a plane's and a ship's cabin while every example was a telephone box.
- `la agenda` put "agenda" first, where the word in Spain is a diary.

**SENSES NOBODY NEEDS, AND ONE NOBODY SHOULD BE TAUGHT.**
- `naranja` carried "Pertaining to Ciudadanos", a Spanish political party's colour.
- `las medias` carried "three of a kind (in the game mus)" and the American "pantyhose". The card now
  says what the word is in Spain, tights, and warns that it means socks in much of Latin America rather
  than teaching that.
- `la guitarra` carried "guitarfish" and `el champán` read "champan".
- `musical`'s part-of-speech label, *[adjective, not músico, música]*, was a note to the generator that
  reached the card.

**ONE SENTENCE, SEVERAL TIMES.**
- All three of `la docena`'s examples were a dozen eggs.
- `las matemáticas` had "the essence of mathematics is liberty" and its reverse.
- `devolver` returned a book twice.
- `mandar` could keep none of its three examples: *computadora*, an A1 sentence, and *mandado a volar
  por un camión*.

**AND THE REST.**
- Twelve A1-shared sentences were replaced, plus six shared with earlier A2 cards.
- Two stereotypes are gone, about Italian men and about what adults like.
- *El agua es mojado* is gone.
- `la academia` now says it is a private school in Spain, *una academia de idiomas*.
- `la tarta` now puts cake first.
- The English idiom *más americano que la tarta de manzana*, dropped from `la manzana` in S12, is dropped
  from `la tarta` too.

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0; 491 of 495 cards now carry three examples.
`check-senses --deck=DELE-A2` 30 → 24, with no card of this batch left on it.

### S14 — DELE A2, notes #358–#384 (Sep 2026)

Measured against the S13 commit by card id: **27 changed, 468 untouched**, all 27 of them this batch's
record entries. Three cards were already right in their examples (`cuyo`, `típico`, `la receta`) and
changed only in the gloss or one line of English.

**THE WRONG MEMBER OF THE FAMILY, THREE WAYS.**
- `propietario` was headed as the adjective ("proprietary, owning") while every example was the owner,
  and is now `el propietario, la propietaria`.
- `plano, plana` was headed as the adjective while the A2 word is `el plano`, a street map, which is its
  second example. It is now that, pointed at A1's `el mapa`.
- **`la eléctrica` is the reverse case**: the headword was right, the electricity company, and every
  example was the ADJECTIVE *eléctrica* (two electric guitars, some power tools). The adjective is
  `eléctrico, eléctrica` in B2, so the examples went rather than the headword.

**A GLOSS THAT NEVER REACHED ITS SENSE.** `apagar` was glossed "to extinguish, to douse, to slake
(thirst", cut off mid-parenthesis, and never said "to turn off", which all three examples were.
`la exposición` gave "exposition, exposure" while every example was an exhibition. `la cafetería`'s
examples were an American school canteen, a food fight and dirty cafeterias, where in Spain the word is
a café. And `actualmente` owed its reader the warning that it is not "actually".

**A GENERATOR FAULT, THE FIFTH INSTANCE REPAIRED.** `reunirse`'s gerund read *reuníendose* (S3's fault),
and is now *reuniéndose*. Its imperatives, *reúnete* and *reúnase*, are right, and are the case the S6
accent rule had to be written to leave alone.

**AND THE REST.**
- `generalmente` could keep none of its three examples; all were A1 sentences.
- Five more A1-shared sentences were replaced, plus three shared with earlier A2 cards.
- Aphorisms are gone from `la poesía` and `la nube`.
- `la estatua` carried the Statue of Liberty twice.
- Generalisations about women are gone from `pintar` and `generalmente`.
- `la colonia` now glosses cologne, its third example.
- `la lata` now names *¡qué lata!*.
- `cuyo` now says it agrees with what is owned.

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0. `check-senses --deck=DELE-A2` 24 → 23. The one
card of this batch left on it is `cuyo`, a FALSE POSITIVE: a function-word gloss whose only content word,
"whose", is on the checker's stop list.

### S15 — DELE A2, notes #385–#411 (Sep 2026)

Measured against the S14 commit by card id: **25 changed, 470 untouched**, all 25 of them this batch's
record entries; `la araña` and `sentarse` were read and left, and are in `reviewed`.

**A HEADWORD THAT IS A NAME.** `los correos` is not what anyone calls the post office. In Spain it is
**Correos**, the postal service, with a capital, and the card is now headed that way and pointed at A1's
`el correo`.

**A STATEMENT ABOUT CHILDREN DYING.** `la bañera`'s second example was *Los niños mueren a menudo en la
bañera*. The S8 and S9 sweeps were for vulgar vocabulary and could not see it, since every word in it is
ordinary. **Harmful content is not only coarse content, and only reading finds the rest.**

**THE LOOK-ALIKE.** `durar` was illustrated by *duro* ("hard", B1's card), and `girar` by *el Giro de
Italia*.

**GLOSSES THAT MISSED WHAT A READER NEEDS.**
- `invitar`'s "to be on" was a garbled *te invito*, "it's on me".
- `el pañuelo` had no tissue.
- `el menú` had no *menú del día*, and gave its plural as *menúes*.
- `la matrícula` put "matriculation" first; the word is a number plate or enrolment.
- `aéreo` said "aerial" where the word is "air", as in *correo aéreo*.
- `certificado` had no *carta certificada* and no noun, though two of its examples were the noun.
- `el maletín` translated itself twice as "suitcase", which is exactly the confusion with *la maleta* the
  card exists to prevent.

**AMERICAN ENGLISH, A BATCH'S WORTH.** "ER" and "emergency room", "backpack", "city hall" (three times)
and "license plates" are now British, with A&E, rucksack, town hall and number plate.

**AND THE REST.**
- Three A1-shared sentences were replaced, plus seven shared with earlier A2 cards.
- `el cordero` carried the same proverb twice, both copies kept by earlier cards, and none about the
  lamb anyone eats.
- A stereotype about Greek cooks is gone.
- Latin American usage is gone: *auto*, *fue derecho*, *en frente* written as two words.
- `la niebla`'s *ya no es más* was a calque of "no longer".

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0. `check-senses --deck=DELE-A2` 23 → 22. The one
card of this batch left on it is `las urgencias`, a FALSE POSITIVE. Its gloss's key term, "A&E", breaks
into single letters, which the checker drops as too short; its other words, "casualty" and "hospital",
are not in the examples, which all say "A&E". (A first draft of this entry blamed HTML escaping. The
checker decodes `&amp;` before comparing, so that was wrong, and it was caught by reading the script
before committing the claim.)

### S16 — DELE A2, notes #412–#438 (Sep 2026)

Measured against the S15 commit by card id: **22 changed, 473 untouched**, all 22 of them this batch's
record entries. **Five cards were read and left** (`la fórmula`, `mediante`, `el fotógrafo`, `el ballet`,
`la propina`), the most of any batch so far. The later cards of the frequency list are rarer, more
concrete nouns, and a concrete noun's examples go wrong less often.

**EVERY EXAMPLE WAS ANOTHER WORD, TWICE.** `la ginebra`, gin, was illustrated three times by *Ginebra*,
the city of Geneva (a treaty, a man from there, its conferences). `músico, música` was glossed "musical",
under a part-of-speech label carrying a note to the generator (*[adjective, not musical]*), while one
example was *la música*, music, which is A1's card. It is now `el músico, la música`, a musician.

**THE ADJECTIVE-AND-NOUN PAIR, FOUR MORE TIMES.** `mecánico`, `postal`, `portátil` and `electrónico` were
each glossed as adjectives while their examples used the noun or a set phrase: *el mecánico*, *la postal*,
*el portátil* (the laptop, the A2 word in Spain) and *correo electrónico*. Each now carries both, as S13
did for `adulto` and `político`. **This is now the commonest gloss fault in A2**, and it has the cause
S10 found in `build_deck.py`: `pick_primary` glosses from the first Wiktionary record with a real sense,
and for these words that record is the adjective.

**NONE OF THE THREE EXAMPLES COULD STAY, TWICE MORE.**
- `la gripe` had *se agarró la gripe* (Latin American), *gripa* translated as "a cold", and "summer flu"
  caught in spring.
- `la ginebra`, as above.

**THE LOOK-ALIKE.**
- `reservado` was illustrated by the verb *reservar* (*he reservado una mesa*), which is its own card.
- `completar` was illustrated by the adjective *completo* (B1's card), in *un completo y total sin
  sentido*, which is not Spanish.
- `la gorra`'s *gorras de lana* are woolly hats, *gorros* (B1).

**AND THE REST.**
- `despedirse`'s gerund (*despidíendose*, S3's fault) is now *despidiéndose*: the sixth instance repaired.
- `la nevera` lost an insult about a named woman.
- `encantar` now says it is built like *gustar*, where the gloss gave "to charm, to enchant".
- `la tapa` now glosses the bar snack its own second example uses.
- `ordenar` now glosses "to tidy" and warns that ordering food is *pedir*.
- `la factura` lost "quality, caliber".

**CHECKERS.** `--check` passes; `check-say` 0; unbolded 0. `check-senses --deck=DELE-A2` 22 → 18, with no
card of this batch left on it.

### S17 — DELE A2, notes #439–#466 (Sep 2026)

Measured against the S16 commit by card id: **25 changed, 470 untouched**. All 25 are this batch's record
entries, and nothing outside #439–#466 moved. **Three cards were read and left**: `el cuaderno`,
`el medicamento`, `la cebolla`.

**THE LOOK-ALIKE, FIVE TIMES. It is now the commonest example fault in A2.** Each of these was illustrated
by a different word that shares its spelling or its stem:
- `doler` by the noun *el duelo*, grief.
- `odiar` by the noun *el odio*, hatred.
- `vestirse` by the noun *el vestido*, a dress.
- `calvo` by the noun *la calva*, a bald patch.
- `zoológico` by *el zoológico*, the zoo. That card's gloss gave only the adjective, so it now carries
  the noun as well, as S16's four did.

Each of these examples bolds a form of the headword's spelling, so none of them trips the "an example must
contain its headword" guard. Only reading finds this class.

**A MACHINE TRANSLATION, AND A SENTENCE THAT IS NOT REFLEXIVE.**
- `dibujar` carried *Dejad que el té dibuje durante diez minutos*. That is English "let the tea draw"
  (infuse) put word for word into Spanish, and it means nothing.
- `separarse` carried *Irlanda e Inglaterra son separados por el mar*. It is not reflexive and gets the
  agreement wrong.

**THE CONJUGATION TABLE.** `vestirse` had both known generator faults:
- The gerund read *vistíendose* (S3's fault). It is now *vistiéndose*, the ninth repaired.
- The vosotros imperative read *vestios* (S2's -ir imperative finding). It is now *vestíos*, the second of
  the 39 counted there.

The last A2 card with each fault is still to come: `afeitarse`, `divorciarse` and `peinarse` carry
`add_stress` cells.

**AND THE REST.**
- `el kilo` lost the variant spelling *quilo* and "the letter K in the spelling alphabet".
- `mexicano` lost the variant *mejicano*, whose English had dropped the word ("a sombrero"). It also lost
  the Nahuatl sense.
- `el paraguas` had one example and `la gimnasia` had two; both now have three.
- `prestar`'s gloss had fallen apart ("pay (e.g. • attention)"). It now names *pedir prestado*, "to
  borrow", which its own third example is.
- `navegar` now glosses surfing the internet.
- `optimista`: *aun* is now *aún*.
- `el arquitecto`: *decía que quiere* is now *dice que quiere*.
- Three sentences shared with A1 (`doler`, `el alumno`, `el violín`) and one shared with `propio` were
  replaced.

**CHECKERS.**
- `--check` passes; `check-say` reports 0; there are no unbolded examples. 493 of 495 A2 cards now carry
  three examples.
- `check-senses --deck=DELE-A2` went from 18 to 16. The one card from this batch still on the list,
  `navegar`, is a false positive: its 5-character stemmer reduces *sailing* and *surfing* to `saili` and
  `surfi`, which never meet the 4-letter gloss words `sail` and `surf`.
- The replacement sentence first written for `doler`, *Me duele la cabeza*, was caught by `share.js` as
  `la cabeza`'s own example. It is now *Me duele mucho la espalda*.

### S18 — DELE A2, notes #467–#498 (Sep 2026) — A2 complete

Measured against the S17 commit by card id: **30 changed and 465 untouched**. All 30 changes are this batch's record entries, and nothing before #467 moved. **`acostarse` and `amueblar` were read and left as they were.** The batch is 32 notes, two more than the batch size, because these are the last 32 cards in A2 and splitting off a two-card batch would add nothing. **With this batch every card in DELE A2 has been read.**

**THE CONJUGATION TABLE: EVERY KNOWN A2 GENERATOR FAULT IS NOW REPAIRED.**
- **The add_stress fault from S6** was in three cards:
  - `afeitarse` read *afeítate*, *afeítese* and *afeítense*, and `peinarse` read *peínate*, *peínese* and *peínense*. In both verbs the stress falls on the *e* of the diphthong, so the correct forms are *aféitate* and *péinate*.
  - `divorciarse` read *divorcíate*. The *i* of *divorcio* is unstressed, so the correct form is *divórciate*.

  Each fix is three `conjSub` pairs, one for each affirmative imperative that carries a clitic.
- **The reflexive-gerund fault from S3** was in two cards: `divertirse` and `aburrirse`, bringing the number repaired to eleven.
- **The -ir vosotros-imperative fault from S2** was in the same two cards: *divertios* and *aburrios* are now *divertíos* and *aburríos*. That makes four of the 39 cards repaired.

The remaining cells with these faults are in B1–C2 and are left for those batches.

**THE LOOK-ALIKE, THREE MORE TIMES.** In each case the example used a noun that is spelt like the verb:
- `consultar` was illustrated by *la consulta*, a doctor's surgery hours.
- `barrer` was illustrated by *el barro*, mud. Its replacement, *Barro la terraza*, uses the same letters as the verb, which is the point.
- In S17's `vestirse` the example had used the noun for a dress; this is the same fault.

**TWO SEXUAL EXAMPLES AND A GRAMMAR FAULT.**
- `aburrirse` and `cansarse` each had a sentence about making love. The S8 and S9 vulgarity sweeps missed both, because *hacer el amor* was not on their word list.
- `preferir` had *Preferiría que te quedes*, which breaks the sequence of tenses.
- `valer` had *No todos los libros valen la pena leer*, which is not grammatical.

**LATIN AMERICAN USAGE.** These were replaced with the forms used in Spain:
- *antier* (`anteayer`)
- *entre más… más* (`aburrirse`)
- *entonces* for 'so' (`suspender`)
- *el piso* for the floor (`barrer`)

**GLOSSES.**
- `aprobar` and `suspender` now put the exam sense first.
- `valer` now includes *¿cuánto vale?*.
- `interesar` now says it is built like *gustar*.
- `reservar` now glosses *to book*.
- `repasar` now glosses *to revise*.
- `regalar` has lost *to regale*.
- `planchar` has lost *to overwrite*.
- `preferir` has lost *to rather*.
- `acordarse`, `quejarse`, `enfadarse` and `alegrarse` now name the preposition they take.
- `chatear` and `apellidarse` had two examples each and now have three.

**CHECKERS.**
- `--check` passes, `check-say` reports 0, and no example is left unbolded.
- **All 495 A2 cards now carry three examples.**
- `check-senses --deck=DELE-A2` went from 16 flags to 14. The one card in this batch still flagged, `regalar`, is a false positive: the gloss says *give*, the examples say *gave* and *given*, and the checker's stemming cannot match those irregular English forms.
- `spanish-fix.js`'s guard refused the first replacement for `divorciarse`, *¿Por qué se quieren divorciar?*. The bare infinitive with a separated clitic is not one of the card's forms, so the sentence is now *¿Por qué quieren divorciarse?*.

### S19 — DELE B1, notes #0–#27 (Sep 2026) — B1 begins

**Measured against the S18 commit by card id.**
- All 28 of the batch's cards changed: 26 have record entries, and `el capitán` and `último` were read and left alone. Those two changed only because the name table now runs over B1: Tommy is now Carlitos, and Yoko is now Yolanda.
- **356 further B1 cards changed through the deck-level passes alone.**

**THE DECK-LEVEL PASSES ARE SWITCHED ON FOR B1**, using A2's tables. Before this batch B1's English still said *Tom and Mary* and *realize*.
- Ten names that B1's sentences use and A2's did not are added to the name table: Alice, Dan, Mike, Dick, Peter, Yoko, Tommy, Dave, Anna and Caroline.
- **Joe is deliberately not added**, because B1 has a sentence about Joe Biden.
- `dropDup` is not needed: no B1 headword is also an A1 or A2 headword.

**THE NAME TABLE CREATES NEW SHARES.** Once Tom became Carlos, three B1 sentences became word-for-word copies of A2 sentences, which had already been renamed:
- *El sueño de Carlos se está haciendo realidad*
- *Carlos sufre a menudo de dolores de cabeza*
- *Todo el mundo quiere a alguien a veces* (already a copy of an A1 sentence)

Any batch that runs a name table over a deck for the first time has to check shares after the rename, not before.

**THE DESCRIPTION WAS WRONG IN TWO PLACES.**
- It said 1,000 words; the deck has 999, as the description itself says a few lines later.
- It said three examples for 977 words; the file had 946 before the read began.

Both are corrected. The combined three-level total is removed on A2's reasoning. The same pass corrects A2's description, which still claimed three examples for 487 of its 495 words; since S18 it is all 495.

**NONE OF THE THREE EXAMPLES WAS THE HEADWORD, FOUR TIMES.** B1's earliest cards are its commonest words, and here the generator most often picked up a same-spelt word instead:
- `el hecho` was shown three times by the participle *hecho, hecha* ("made").
- `la ayuda` was shown twice by the verb *ayuda* ("helps").
- `buenas`, the greeting, was shown three times by the adjective (*buenas notas*).
- `el camino`'s three examples were all shared with, or aphorisms from, lower decks.

`matar` had *las mates* ("maths"), and `darse` had *lo que estaba pasado* where the verb must be *pasando*.

**PHRASE HEADWORDS NEED `bold`.** `boldTargets` drops any target containing a space. So an added sentence on `a menudo` or `a veces` failed the "an example must contain its headword" guard, even though it plainly did. The record now names those two with `bold`. **Twelve more generator examples in B1 have the same shape and nothing bolded**, because the corpus matched the phrase inside a longer word:
- `puesto que` is shown by *Por supuesto que* and *Apuesto que*.
- `dado que` is shown by *olvidado que* and *Cuidado que*.
- `o sea` is shown three times by *eso sea*.
- `a menos que` is shown by a plain comparison.
- `en fin` is shown by *final*.
- `debido a` is shown by *debido al*, which is correct and only unbolded.

These are left for their own batches.

**CONJUGATION.**
- `hacerse`: the gerund *hacíendose* is now *haciéndose*, the twelfth fix of this fault.
- `darse`: the usted imperative *dése* is now *dese*, as the 2010 spelling rules write it.

**CHECKERS.**
- `--check` passes and `check-say` reports 0.
- `check-senses --deck=DELE-B1` flags 115 cards. That figure is a baseline for the read, not a result. From this batch it flags only `matar`, which is a stemming false positive: its "kille" does not match "kill".

### S20 — DELE B1, notes #28–#55 (Sep 2026)

Measured against the S19 commit by card id: **26 changed, 973 untouched**, all 26 of them this batch's
record entries. **`correcto` and `el plan` were read and left.**

**THE SAME-SPELT WORD, SEVEN MORE TIMES.** S19 found the look-alike class at the head of B1; it is just
as dense in this batch:
- `la frente`, the forehead, was never the forehead. Two examples were *en frente de* ("opposite"), and
  one was *hacer frente*, which is *el frente*.
- `el puesto` had the participle *puesta*.
- `la orden` had *el orden*, the other gender and another word.
- `el paso` had the verb *pasar* twice.
- `la falta` had *faltar*.
- `duro` had *durar*.
- `perdido` had *perder* in a perfect tense.

Two cards whose own FORMS row now says *not el orden* and *not el frente* follow S12's `la gorra`.

**A PHRASE CARD ILLUSTRATED BY A DIFFERENT PHRASE.**
- `en realidad` ("actually") had *convertirse en realidad* ("to come true").
- `al menos` had *al menos que le hablen*, which is a mistake for *a menos que*, a later B1 card.

**`asesino` HAD NO EXAMPLES AT ALL** and glossed only the adjective, "murderous", where the word is
overwhelmingly the noun. It now carries three. The description is brought up to 995 of 999 words with
examples, and 947 with three.

**AND THE REST.**
- `la orden`: *órden*, accented in the singular, is gone.
- `el grupo` lost a generalisation about the Japanese and the Latin American *se robó*.
- `el dado`: the same Einstein line twice is now one.
- `otra vez`'s gloss had opened on Wiktionary's own note ("Used other than figuratively…").
- `extraño`'s gloss was a list of eleven synonyms.

**Nine more sentences shared with A1 or A2 were replaced**, and one of the replacements — *Da un paso
adelante* — was itself A2's `adelante` sentence and was changed again.

**CHECKERS.** `--check` passes; `check-say` 0. `check-senses --deck=DELE-B1` 115 → 110. Its two flags
from this batch are false positives:
- `llevarse`: the English irregular *took* does not stem to *take*.
- `así que`: its gloss *so* is shorter than the checker's three-letter minimum.

### S21 — DELE B1, notes #56–#83 (Sep 2026)

Measured against the S20 commit by card id: **all 28 changed, 971 untouched**, each of the 28 a record
entry. This is the first batch in which no card could be read and left.

**A NEW CONJUGATION FAULT: THE CARRIED ACCENT.** `mantenerse`'s tú imperative read *manténte*. The
bare imperative *mantén* is accented only because it ends in -n and is stressed on its last syllable;
once *te* is attached, *mantente* is a word stressed on the penultimate syllable, ending in a vowel, and
takes no accent. The generator carries the accent across. A scan of every DELE deck's affirmative tú
cell for an accent on the penultimate syllable before a clitic returns eleven. **Seven are right** —
*cáete*, *créete*, *peléate*, *estropéate*, *maréate*, *licencíate* and *averíate* keep their accents,
because each marks a hiatus. **Four are this fault**, all in B2 — *expónte*, *entreténte*, *compónte*
and *absténte* — and they are left for their batch. The same card's gerund was S3's fault
(*manteníendose* → *manteniéndose*), the thirteenth repaired.

**THE GLOSSES LED WITH THE WRONG SENSE, FIVE TIMES.**
- `la pena` put "punishment" first; its examples were *¡qué pena!*, *a duras penas* and *valer la pena*.
- `el principio` put "principle" first; two examples were *al principio* and *desde el principio*.
- `la carrera` had only races and missed a university degree and a career.
- `la vista` said "sight" twice and missed the view.
- `el servicio` said "public toilet" where Spain says *los servicios*.

**THREE MORE GENERALISATIONS OR APHORISMS.** `personal` said women talk to maintain relationships. `la
relación` said marriage is slavery. The same card also defined speed as "a relationship between two
objects". None of `la relación`'s three examples could stay.

**THIRTEEN SENTENCES SHARED WITH A1 OR A2 WERE REPLACED**, along with one shared with an earlier B1 card.
None of the replacements collided, so every share left in #56–#83 is with a later B1 card, which will
drop it in its turn.

**CHECKERS.** `--check` passes; `check-say` 0; every card in the batch has three examples.
`check-senses --deck=DELE-B1` stays at 110, with no card of this batch on it.

### S22 — DELE B1, notes #84–#111 (Sep 2026)

Measured against the S21 commit by card id: **all 28 changed, 971 untouched**, each one a record entry.

**A HEADWORD THAT WAS THE WRONG WORD.** `el san` was glossed "financial" and carried a plural, *los
sanes*, which does not exist. *San* is the shortened *santo* used before a man's name. It takes no article
and has no plural, and the noun and the adjective are other cards: `el santo` in A2 and `santo, santa`
later in B1. The card is renamed to `san`, and its Forms row now says when the full *santo* is used.

**THE NAME TABLE HAD REACHED A PLACE NAME.** The same card's first example read *San Javier es la capital
de Puerto Rico*. That is San Juan put through the `Juan` → `Javier` row. A sweep of A1, A2 and B1 for a
renamed name standing after *San*, *Santa*, *Santo*, *Puerto* or *Nueva* finds only this one. **The table
is not changed**, because a lookbehind for *San* would be one more rule to guard one sentence. But a
sentence carrying a real Juan cannot be written into a deck that runs this pass. Such a sentence has to
use another saint, as the replacement here does.

**THE SAME-SPELT WORD, TWELVE TIMES IN ONE BATCH.**
- `ante` was shown twice by *antes*.
- `el cargo` by *la carga*.
- `el tema` by *temer*.
- `el encuentro` by *encontrar*.
- `parar` by the preposition *para* and the noun *la parada*.
- `la salud` by *saludar*, in a sentence about strangling someone.
- `el corte` by *cortar*, and by *la corte*, the court, in its Latin American legal sense.
- `el vestido` by *vestida*.
- `la baja` by the adjective *baja*.

`aun` was glossed with the senses of *aún*, a different word that A1 teaches. `el respecto` did not say
it is not *el respeto*.

**TWENTY-TWO SENTENCES SHARED WITH A1 OR A2 WERE REPLACED.** Every example on `la mayoría` was an A1
sentence. **The share filter used for S20 and S21 was also wrong**: it hid any line whose LAST listed
holder was a later B1 card, even when an earlier holder was A1 or A2. A corrected filter (`share3.js`),
re-run over #0–#83, finds nothing those batches missed. The earlier outputs had been read unfiltered as
well.

**LATIN AMERICAN USAGE.** These went: *departamento* for a flat, twice; *la corte* for a court of law;
*tenés*; and *jugar fútbol* without its article.

**LOOKING AHEAD.** The sweep also turned up *Creo que ésta es la moto de Carlos* on `crear`. That is
*creer*, and it will be fixed when its batch comes.

**CHECKERS.** `--check` passes; `check-say` reports 0; the batch has no unbolded examples.
`check-senses --deck=DELE-B1` has gone from 110 to 107. Its one flag from this batch, `el respecto`, is
two English lines that share the word *nothing*, which is not a disagreement with the gloss.

### S23 — DELE B1, notes #112–#139 (Sep 2026)

Measured against the S22 commit by card id: **all 27 surviving cards changed, 1 card deleted, 970
untouched**.

**A PHANTOM HEADWORD, FOLDED AWAY.**
- `el repente` was glossed "attack, upsurge, fit, sudden movement", and its three examples were `de repente`'s own three sentences.
- The generator took the second word of a B1 phrase and made it a noun card.
- `de repente` now carries a `fold` that deletes it.
- **The deck goes from 999 cards to 998**, the subtitle and description say so, and the example figures are recounted: 994 of 998 words have examples, and 948 have three.
- As with the A2 folds, a device that already holds the deck keeps the deleted note, because `langDeckUpdate` never deletes.
- **Shipped positions after #135 are now one lower**, so this batch's last card, `el pedido`, is #138.

**`bold` NEEDS `rebold` TO REACH A GENERATOR SENTENCE.**
- `debido a`'s second example, *debido al mal tiempo*, had nothing bolded, because *al* fuses *a* with *el*.
- Naming `debido al` in `bold` changed nothing. `bold` is applied to the sentences the record adds, not to the ones the generator wrote, until `rebold` is set.
- It was set here, and it closes the first of the twelve unbolded B1 examples that S19 listed.

**THE SAME-SPELT WORD AGAIN.**
- `probar` was shown by the noun *la prueba*.
- `el pedido` was shown by the participle of *pedir* and by *la pedida de mano*.
- `el guardia` was shown by *la guardia*, "duty", which is another word; its Forms row now says so.
- `paciente` was shown by the noun, which the gloss did not give.
- `completo` was shown by the Chilean *completo*, a hot dog.

**THE GLOSS DID NOT SAY WHAT THE WORD DOES.** Each of these was missing the construction its own examples used:
- `tratar` lacked *tratar de*.
- `en cuanto` lacked *en cuanto a*.
- `ojalá` did not say it takes the subjunctive.
- `evitar` lacked *evitar que*.
- `la pista` lacked a clue.
- `la bolsa` lacked the stock exchange.
- `la acción` lacked a share.
- `la marcha` lacked a gear.
- `la bomba` lacked a pump.

**LATIN AMERICAN USAGE.** These were replaced: *mañana a la tarde*, *no tiene caso*, *bomba de tiempo*, *abajo de*, *como que*, a road measured in miles, and *coin purse* in a gloss.

**THIRTEEN SENTENCES SHARED WITH A1 OR A2 WERE REPLACED.** All three of `la experiencia`'s examples were among them.

**CHECKERS.**
- `--check` passes.
- `check-say` reports 0.
- The batch has no unbolded examples.
- `check-senses --deck=DELE-B1` went from 107 to 100, with no card from this batch on it.

### S24 — DELE B1, notes #139–#166 (Sep 2026)

Measured against the S23 commit by card id: **26 changed, 972 untouched**, all 26 of them record entries.
**`el/la soldado` and `llorar` were read and left as they were.**

**`el papa` WAS NEVER THE POPE.** Two of its examples were *las papas*, "potatoes", which is Latin American
usage (Spain says *patatas*), and the third was *Papa Noel*. All three are replaced. The Forms row now
separates the word from *el papá* and *la papa*.

**GLOSSES THAT MISSED THE SENSE A CONVERSATION USES.**
- `caer`: *caer bien*, "to like someone".
- `la memoria`: *de memoria*, and a warning that "a memory of something" is *un recuerdo*.
- `la noticia`: *las noticias*, the news bulletin; its first gloss, "notice", was a false friend.
- `la prensa`: *rueda de prensa*.
- `el proyecto`: *proyecto de ley*.
- `escrito`: *por escrito*.

**`el camión` IS "LORRY".** Every English line said "truck". `exUsage` cannot fix this, because the deck
is right to say "truck" wherever Spain would say *furgoneta*; it is fixed per card, as `apartment` is.

**THE REST.**
- `estupendo` lost the Latin American *se ve estupenda*.
- `el beso` lost the American baseball idiom "first base".
- `gay` lost the spelling *gays*: the RAE's plural is *gais*, and the card's own Forms row already said so.
- Twelve sentences shared with A1, A2 or an earlier B1 card were replaced. One replacement, *¿Está libre
  este asiento?*, was itself A2's `libre` sentence and was changed again.

**CHECKERS.** `--check` passes; `check-say` reports 0; the batch has no unbolded example.
`check-senses --deck=DELE-B1` went from 100 to 97. Its one flag from this batch, `obtener`, is a false
positive: the only thing its examples agree on is the name *Carlos*.

### S25 — DELE B1, notes #167–#194 (Sep 2026)

Measured against the S24 commit by card id: **25 changed, 973 untouched**, all 25 of them record entries.
**`la velocidad`, `el universo` and `proteger` were read and left.**

**`echarse` WAS TWICE NOT REFLEXIVE.** Two of its three examples were *echar* with an object pronoun:
*echarme*, *echarte de la empresa*, "to throw someone out". That form reads exactly like the reflexive
infinitive with its pronoun attached, and the bolding cannot tell them apart. The card now shows lying down
and *echarse a llorar*. **All three of `echar`'s examples were A1 sentences**, and its gloss missed *echar
de menos*, *echar una mano* and *echar a perder*; the replacements use all three.

**THE LAST "completo y total sin sentido".** `total` carried the sentence that S16 dropped from
`completar`, S19 from `el sentido` and S23 from `completo`. It was generated into four cards because it
contains four headwords, and it is not Spanish. A sweep of every deck after this batch finds it nowhere.

**GLOSSES THAT MISSED THE EVERYDAY SENSE.**
- `el puente`: the long weekend.
- `el descanso`: half-time.
- `nacional`: domestic flights.
- `la oferta`: *de oferta*.
- `presente`: *tener presente*.
- `borracho`: a drunk, which is what every one of its examples was.
- `el colega`: Spain's colloquial "mate".
- `el humor` was spelt the American way and put "mood" first.

**THE REST.**
- `el espectáculo` lost a mistranslated Netflix line.
- `robar` lost a sentence about birds that cannot steal.
- `bajarse` lost a statement written inside question marks.
- `borracho`'s two proverbs, which were really one, both went.
- Eight sentences shared with A1 or A2 were replaced.

**CHECKERS.** `--check` passes, `check-say` reports 0, and the batch has no unbolded example.
`check-senses --deck=DELE-B1` went from 97 to 95. Its one flag from this batch, `robar`, is the irregular
past again: *stole* does not stem to *steal*.

### S26 — DELE B1, notes #195–#222 (Sep 2026)

Measured against the S25 commit by card id: **24 changed, 974 untouched**, all 24 of them record entries.
**`actuar`, `débil`, `funcionar` and `asustado` were read and left.**

**A CARD THAT WAS TWO WORDS.**
- `militar` was glossed as the adjective "military" but carried the full conjugation of the verb *militar* ("to be a member of a party"). Its third example was that verb.
- The record now sets `conj: []`, which renders an empty Conjugation field. The note is the first to lose a table rather than correct one.
- The description's "287 verbs" still counts it. That is the generator's figure and is deliberately not recomputed, on A1's reasoning.

**`crear`'s *Creo que…* WAS `creer`.** S22 found it and left it for this batch. All three of `crear`'s examples went: the other two are shared with A1 and A2.

**GLOSSES THAT MISSED THE FIRST SENSE.**
- `el escenario` had no "stage".
- `el diario` put "diary" before "newspaper".
- `el interés` gave only interest on money, while every example was interest in something.
- `ya que` gave "because" and "now that", but not "since".
- `el genio` gave "temper" while all three examples were "genius"; one now shows the temper.
- `continuar` offered "to go off on" and "to go off of".
- `el agujero` offered "pincushion".

**THE REST.**
- `romperse`'s gerund (*rompíendose*) is now *rompiéndose*: the fourteenth fix of this fault.
- `la mirada` could keep none of its three examples. One was also a sequence-of-tenses fault: *me pidió que le eche*.
- `el diario` lost a line saying diaries are for girls.
- `el pecho`'s English had put "his hand on his heart" for a woman's hand on her chest.
- `ya que`'s added sentence needed `bold`, as every phrase headword has.
- Seventeen sentences shared with A1, A2 or an earlier B1 card were replaced.

**CHECKERS.** `--check` passes; `check-say` reports 0; the batch has no unbolded example. `check-senses
--deck=DELE-B1` went from 95 to 93, with no card of this batch on it.

### S27 — DELE B1, notes #223–#250 (Sep 2026)

Measured against the S26 commit by card id: **26 changed, 972 untouched**, all 26 of them record entries.
**`deprisa` and `destruir` were read and left.**

**THE SAME SENTENCE TWICE ON ONE CARD, FIVE TIMES.**
- `el olor` had the smell of books, and the smell of old books.
- `la firma` had the date after the signature, and the date under it.
- `recién` had freshly made bread twice.
- `el cáncer` had hatred as a cancer on society and violence as the cancer of society.
- `el lago`'s *el lago más profundo en Japón* was also `profundo`'s.

The generator's "three different inflected forms" rule sees *olor* and *olor*, *pan* and *pan*, as
different sentences, because they are different strings.

**THE SAME-SPELT WORD.**
- `el tamaño` had the adjective *tamaña* ("such").
- `cortar` had the adjective *corta*.
- `cortarse` had *se cortó su mano*, which wants the article, not the possessive. It is also the sentence S25 dropped from `el cuchillo`.

**GLOSSES THAT PUT THE WRONG SENSE FIRST.**
- `discutir` led with "to discuss"; in everyday Spanish it is "to argue", and that is what every example meant.
- `precioso` led with "precious"; it is "beautiful, lovely".
- `recoger` missed tidying up.
- `la firma` missed a firm.
- `el siglo` missed *hace siglos*.
- `mundial` missed *el Mundial*.
- `el entrenador` had labelled its senses "(UK)" and "(US)" instead of saying what they are.

**THE REST.**
- `descubrir` lost a mistranslation and an unverifiable date.
- `precioso` lost a line comparing wives' looks.
- The Latin American *carro* and *en la noche* went.
- Nine sentences shared with A1, A2 or an earlier B1 card were replaced.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example.
`check-senses --deck=DELE-B1` went from 93 to 92. Its one flag from this batch, `en absoluto`, is a
false positive: its examples agree only on *don't* and *Carlos*.

### S28 — DELE B1, notes #251–#278 (Sep 2026)

Measured against the S27 commit by card id: **26 changed, 972 untouched**, all 26 of them record entries.
Two cards, `imaginar` and `la aventura`, were read and left as they were. The `la pelota` entry that
batch S9 opened for a coarse example is **extended here, not replaced**: its gloss is corrected and a
third example added. That is the first of S9's five placeholder entries to be read in full.

**`el carro` WAS A CAR THREE TIMES.** All three examples used *carro* in its Latin American sense of a car.
In Spain a car is *el coche*, which is A1's card, and *un carro* is a cart or a shopping trolley — which
is what the card's own gloss already said. The replacements show the cart and the trolley, and the Forms
row gives the Latin American sense as a *not*.

**A FALSE FRIEND THAT HAD BEEN TRANSLATED AS ONE.** On `el compromiso`, the first example's English said
"compromise", which the word does not mean. It is a commitment, an engagement to marry, or a prior
engagement. The card now says so, and it gains an example of the engagement it had none of.

**GLOSSES THAT MISSED THE EVERYDAY SENSE.**
- `la cadena`: a television channel, and a chain of shops.
- `el grado`: a university degree, which in Spain is *un grado*.
- `cumplir`: *cumplir años*.
- `la comunidad`: the autonomous community, and the *comunidad de vecinos*.
- `la cola`: "queue" before "tail".
- `soportar`: a warning that "to support" someone is *apoyar*.
- `permitir`: *permitirse*, "to afford".
- `el tráfico`: trafficking.

**TWENTY-ONE SENTENCES SHARED WITH A LOWER DECK OR AN EARLIER B1 CARD WERE REPLACED** — the most in one
batch so far. `cero` and `el grado` each carried the same *cuarenta grados bajo cero*, which is also an
A1 sentence. Also removed: a "savage tribe", a line about Tatoeba itself, and an article called
*maldito*.

`la presencia` and `la pelota` go from two examples to three, so the description now says 950 of 998 words
have three examples.

**CHECKERS.** `--check` passes, `check-say` reports 0, and the batch has no unbolded example.
`check-senses --deck=DELE-B1` goes from 92 to 89, with no card of this batch on it.

### S29 — DELE B1, notes #279–#306 (Sep 2026)

Measured against the S28 commit by card id: **all 28 changed, 970 untouched**, each a record entry.

**THE NAME TABLE HAD REACHED THE VIRGIN MARY.** `virgen`'s first example read *La Virgen Ana es la madre
de Jesús*: the `María` → `Ana` row, and a sibling of S22's *San Javier*. A sweep of every deck for a
renamed name standing after *Virgen*, *Santa*, *San*, *Jesús* or *Dios* finds nothing else in A1–B1.
**B2's `la maría` carries *La Virgen María* and will meet the same row the day B2's passes are switched
on**, so that batch must drop or protect the sentence before the rename runs. The same card also carried
an offensive second example.

**THE GLOSS DID NOT SAY WHAT THE EXAMPLES WERE, FIVE TIMES.**
- `la muñeca` was glossed "wrist" while all three examples were a doll.
- `el canal` listed canals and straits while all three examples were television channels.
- `el personaje` gave "personage" and not "character".
- `el archivo` put "archive" before "file".
- `súper` had one example, the noun *el súper*, which the gloss did not give.

Each now carries both senses.

**THE SAME-SPELT WORD, AND A PHRASE THAT WAS NOT THERE.** `el saco` had the verb *sacar*; `saltar` had the
noun *salto*. `a menos que`'s third example, *dura menos que un mes*, did not contain the phrase at all. It
is S19's class — a phrase matched inside a longer string — and the second of that batch's twelve unbolded
examples to be closed.

**LATIN AMERICAN USAGE.** *Computadora*, *saco* for a bag (in Latin America it is also a jacket, now
noted), *a como dé lugar* and the calque *gritar por ayuda*.

**AND THE REST.** `la nación` carried *La literatura es el futuro de una nación*, the aphorism S16 dropped
from A2's `literatura`. `popular` had been glossed as the Partido Popular. Ten sentences shared with a
lower deck or an earlier B1 card were replaced. `el personaje` and `súper` come up to three examples: 952
of 998.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example.
`check-senses --deck=DELE-B1` 89 → 87, with no card of this batch on it.

### S30 — DELE B1, notes #307–#334 (Sep 2026)

Measured against the S29 commit by card id: **24 changed, 974 untouched**. The 24 are 23 new record
entries and the extended S9 entry for `el huevo`. The other four cards were read and left alone:
`la explicación`, `el ganador, la ganadora`, `el océano` and `la despedida`.

**`el ordenador` WAS GLOSSED "ordinator"**, which is not an English word for a computer. `check-senses`
had it among its 87, and it drops to 86. `la organización` was glossed "organization". The site's
spelling switch never runs inside a Spanish card, so an American gloss there stays American for every
reader.

**AMERICAN ENGLISH IN THE EXAMPLES.** `la gasolina` said "gas" or "gasoline" in all three
translations. `la fila` said "in line". `celebrar` was glossed "to organize". Latin American Spanish
also appeared twice: *costo* on `por lo tanto`, and *yerba mate* on `la hierba`. The second is also a
different spelling from the headword.

**THE GLOSS MISSED THE SPAIN SENSE.** Three cards gave the dictionary's first sense rather than
Spain's:

| card | missing sense |
|---|---|
| `la conferencia` | a lecture |
| `la clínica` | a private hospital |
| `la práctica` | *las prácticas*, a work placement |

**THE SAME-SPELT WORD.** `el alquiler`'s second example was the verb *alquilar*. The same sentence is
also on A1's `alquilar`.

**AND THE REST.**
- `el ambiente`'s third example was not Spanish: *Éste partido … consciente por*.
- `la medida` opened on an aphorism.
- `el sentimiento`'s English rendered *sentimientos* as "affection".
- Six sentences shared with A1 or A2 were replaced.
- `la clínica` and `el huevo` now have three examples each. B1 has 954 cards with three examples, out
  of 998.
- One new sentence, `quitar`'s *Quítate los zapatos*, was refused by the applier's contains-headword
  guard. The card's conjugation table gives the imperative as *quita*, and has no form with an attached pronoun. The sentence
  was replaced with *Me quité los zapatos*.

**CHECKERS.** `--check` passes, and `check-say` reads 0. `check-senses --deck=DELE-B1` went from 87 to
86. `lograr` is still on it: its examples say "reached" and "get him to", which is a correct paraphrase.

### S31 — DELE B1, notes #335–#362 (Sep 2026)

Measured against the S30 commit by card id: **all 28 changed, 970 untouched**, each a record entry.

**THE GLOSS WAS A FALSE FRIEND OR A WRONG SENSE, FOUR TIMES.**
- `el concurso` was glossed "concourse", which is a hall or a crowd, not a competition.
- `el cinturón` was glossed "cincture", a vestment. All three of its examples were *cinturón de
  seguridad*, a seat belt, and the gloss did not give that either.
- `la biblia` was glossed only as "a comprehensive manual". All three examples were the Bible.
- `espacial` said "spatial" twice, and none of its examples used that sense; each was *nave espacial* or
  space travel.

`importar` did not give "to import" or "to mind". `levantar` did not give *levantarse*.

**THE SAME SENTENCE TWICE ON ONE CARD, IN TWO WORDINGS.**
- `la vía` said *Él fue a Londres vía París* and then *Fui a Londres vía París*.
- `la unión` gave one proverb, "in unity is strength", in its two Spanish forms.

**NON-STANDARD SPANISH AND ANOTHER WORD.**
- `poco a poco` twice read *de poco a poco*.
- `el/la sacerdote`'s third example was *sacerdotisa*, a different word.
- `la cultura` rendered the calque *evidencias* as "These are evidence".

**WHAT A LEARNER DOES NOT NEED.** Several examples were dropped because they are not ordinary sentences:
- two aphorisms on `la imaginación`, one of them Einstein's;
- galaxies in "delicious flavours" on `el sabor`;
- a racist joke on `el chiste`;
- a generalisation about which men women dislike on `pesado`;
- a firm's brochure line about architectural competitions on `el concurso`.

**NAMES OUTSIDE THE NAME TABLE.** Three examples carried non-Spanish names, which were not in the name
table: Carlos's surname Jackson on `posiblemente`, a Dr White on `la comunicación`, and Santa on
`el/la ayudante`, whom a Spanish speaker calls Papá Noel. All three sentences were replaced.

**AND THE REST.** Eleven sentences shared with A1 or with an earlier B1 card were replaced. Every card in
the batch keeps three examples, so B1 still has 954 cards with three.

**CHECKERS.** `--check` passes, and `check-say` reads 0. The batch has no unbolded example.
`check-senses --deck=DELE-B1` went from 86 to 83: `el cinturón`, `pesado` and `de modo que` dropped off.

### S32 — DELE B1, notes #363–#390 (Sep 2026)

Measured against the S31 commit by card id: **24 changed, 974 untouched**. The 24 are each a record
entry. The other four cards were read and left alone: `el abrazo`, `el trozo`, `la expresión` and
`la religión`.

**A FALSE FRIEND GLOSSED AS A TRUE ONE.** `sensible` was glossed "sensitive, sentient". It now says what
the learner needs: *sensible* is never "sensible", which is *sensato*.

**GLOSSES FOR THINGS THE CARDS DO NOT MEAN.**

| card | gloss given | what the card means |
|---|---|---|
| `el león, la leona` | "antlion" (an insect) | lion |
| `aguantar` | retaining breath and urine | "to put up with", which all three examples were |
| `el hierro` | "branding iron" | iron |
| `el hueso` | "bone • stone • pit)" — a stray bracket | bone; stone (of a fruit) |

**ONE CARD LEFT WITH NO EXAMPLES AT ALL.** `el hierro` had two examples:
- the first is shared with `el oro`, earlier in B1;
- the second's English, "They made a new piece with tools", does not translate *hierros*.

Both were dropped, and the card was given three new ones. B1 now has 955 cards with three examples, out
of 998.

**A SENTENCE CARRIED BY TWO CARDS IN ONE BATCH.** *Un helicóptero iba en círculos por sobre nosotros*
was on both `el círculo` and `el helicóptero`. Its *por sobre* is Latin American, so it was dropped from
both cards rather than kept on the earlier one.

**MISTRANSLATIONS.**
- `el león`: *dio caza a la gacela* was rendered "gave chase". It means "caught".
- `la temperatura`: the English read "One day was 30 degrees".
- `la actividad`: the English read "been in this game".
- `mencionar`: *ni mencionar alemán* is not Spanish for "not to mention", which is *por no hablar de*.

**AND THE REST.**
- `de pronto` and `aguantar` each had two or three examples of one construction.
- `sonar` gains *me suena*.
- `la construcción` and `el perdedor` each carried an aphorism.
- Fourteen sentences shared with A1, A2 or an earlier B1 card were replaced.

**CHECKERS.** `--check` passes, and `check-say` reads 0. The batch has no unbolded example.
`check-senses --deck=DELE-B1` went from 83 to 80: `aguantar`, `el león` and `la demanda` dropped off.

### S33 — DELE B1, notes #391–#418 (Sep 2026)

Measured against the S32 commit by card id: **24 changed, 974 untouched**, each a record entry. The other
four were read and left alone: `la llegada`, `el capítulo`, `soltero, soltera`, `el sueldo`.

**A WORD TAUGHT IN THE WRONG SENSE FOR SPAIN, ON EVERY EXAMPLE.** All three of `el clima`'s examples used
*clima* for the day's weather — "this cold weather isn't usual for June". In Spain that is *el tiempo*; *clima*
is the climate. All three were replaced and the gloss now says so. `fatal`'s *víctimas fatales* is the Latin
American form of *víctimas mortales*, and its English read "lethal victims".

**THE GLOSS WAS WRONG OR MISSING THE SENSE.** `la figura` was glossed "charge" and its third example was the
verb *figurar*. `el túnel` gave "nutmeg", football slang. `la producción` gave "product". `terrorista` was
glossed as an adjective while every example was the noun. `el terror` and `la continuación` had three examples
of one phrase each — *películas de terror*, *a continuación* — which the gloss did not give.

**THE SAME-SPELT NOUN.** `alcanzar`'s second example was the noun *alcance*.

**LATIN AMERICAN USAGE.** *Luego de* (`la electricidad`), *bus* (`terrorista`), *auto* (`la batería`), and the
spelling *beisbol* (`el béisbol`). `la risa`'s *audiencia* is a calque of "audience".

**AND THE REST.** Thirteen sentences shared with A1, A2 or
an earlier B1 card were replaced. `el acero` comes up to three examples: 956 of 998.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
80 → 77.

### S34 — DELE B1, notes #419–#446 (Sep 2026)

Measured against the S33 commit by card id: **all 28 changed, 970 untouched**, each a record entry.

**A NOUN CARD WITH NO EXAMPLE OF THE NOUN.** `la cómoda` is a chest of drawers, and all three of its examples
were the adjective *cómoda*, "comfortable" — a house, trainers, a bed. The substring match found the spelling
and not the word. It is `el saco`'s and `el alquiler`'s fault at its widest: every example, not one. All three
were replaced, and `check-senses` had listed it (gloss "chest of drawers", every example about comfort).

**THE ADJECTIVE OR THE NOUN, NOT THE HEADWORD, SIX MORE TIMES.** `el horario`'s second and third examples were
*zona horaria*; `físico`'s third was *la física*; `votar`'s second was *voto*; `causar`'s *a causa de*;
`molestar`'s *molesto*. `realizar` now carries a note that it is not "to realise" (*darse cuenta*).

**GLOSSES A LEARNER CANNOT USE.** `la ensalada` was glossed "a genre of secular polyphonic music popular in
16th century Spain", and two of its examples were one sentence about *ensalada de papas*. `el casco` gave "crown
(top part of a hat)"; `el símbolo` "creed"; `el rollo` "coil" and not the colloquial *¡qué rollo!*;
`el anciano` a definition ("an elderly person").

**AND THE REST.** `la lana` wrote *esta* for *está* and turned *un traje* into "a wool dress"; `ofrecer`'s *un
trabajo ofrecido* is a calque; `por ejemplo` and `en primer lugar` each lacked an example of what the phrase is
for. Fourteen sentences shared with A1, A2 or an earlier B1 card were replaced. `la alfombra` comes up to three
examples: 957 of 998.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
77 → 73.

### S35 — DELE B1, notes #447–#474 (Sep 2026)

Measured against the S34 commit by card id: **25 changed, 973 untouched**. The 25 are each a record entry.
Three cards were read and left alone: `clásico, clásica`, `el documento` and `marcharse`.

**A FALSE FRIEND TAUGHT AS A TRUE ONE.** Two of `atender`'s examples used *atender a la reunión* for "to
attend a meeting". In Spanish that is *asistir a*. Both were replaced. The card now carries a note, as
`realizar` did in S34, and shows the verb's real senses: serving a customer and seeing a patient.

**NO EXAMPLE OF THE GLOSSED SENSE.** `la escala` put "ladder" first in its gloss, and none of its three
examples used the noun in the sense glossed:
- the first used *armar*, Latin American for *montar*, and its English left the word out;
- the second was the verb *escalar*;
- the third wrote *New York* and is shared with A1's `el avión`.

All three were replaced with a stopover, a scale drawing and a musical scale.

**THE WRONG CARD'S SENSE.**
- `besar` was glossed "to kiss each other". That is *besarse*, the next card.
- *besarse*'s third example was *besar*.
- `la capa` gave "cloak, coat" and not "layer".
- `el congreso` did not give *el Congreso*, Spain's lower house.

**CALQUES AND MISTRANSLATIONS.**
- `dirigir`: "Vamos a dirigir el elefante en la habitación" is a calque of an idiom that does not exist in
  Spanish.
- `llenar`: *formas* is a calque of "forms".
- `llenar`: *escritorio* was rendered as a computer desktop.
- `la química`: "a student of chemistry faculty".
- `el origen`: "Rats carry the plague", where the Spanish says rats are its source.

**AND THE REST.**
- Twelve sentences shared with A1, A2 or an earlier B1 card were replaced.
- `el cazador` now says that *la cazadora* is also a jacket.
- B1 still has 957 cards with three examples, out of 998.

**CHECKERS.**
- `--check` passes, `check-say` reads 0, and the batch has no unbolded example.
- `check-senses --deck=DELE-B1` went from 73 to 71.
- `besar` and `besarse` stay on that list with their new glosses, "to kiss" and "to kiss (each other)". Their
  examples read "kissed" and "kissing", so these are false positives, not wrong glosses.

### S36 — DELE B1, notes #475–#502 (Sep 2026)

Measured against the S35 commit by card id: **26 changed, 972 untouched**, each a record entry. The other
two were read and left alone: `el método`, `la asociación`.

**ONE SENTENCE ON TWO NEIGHBOURING CARDS, AND BELONGING TO NEITHER BY RULE.** *Mercedes se quemó la lengua con
la sopa* was on both `quemar` and `quemarse`, and on A1's `la sopa` as well. It is dropped from both: A1 keeps
it. `quemar`'s other example rendered *el cielo* as "Heaven". `la economía` and `la huelga` likewise shared *La
huelga ha afectado a la economía nacional* with each other and with the earlier `nacional`.

**AMERICAN INSTITUTIONS FOR SPANISH ONES.** `el ministerio`'s English gave "the Department of Labour" and "the
Treasury Department" for the Spanish ministries; `la autopista` said freeway, expressways and highway;
`la administración` was an American county.

**MEANINGS MISSED OR MISTRANSLATED.** `suelto`'s *dólares sueltos* is loose change, rendered "I have just three
dollars left", and its third example was the verb *soltar*. `rezar` gave "to read, say" first. `informar`'s "to
find out" is *informarse*. `la selva` gave "forest", which is *bosque*. `por cierto`'s third example had its
English drop the phrase ("I happen to agree"), and its first, *oír de ella*, is a calque.

**LATIN AMERICAN USAGE.** *Le tomó ocho horas* (`el cirujano`), *el cuero del pollo* (`el cuero`).

**A NEW SENTENCE THE GUARD REFUSED.** *Te vas a quemar* on `quemarse`: the table lists *te quemas*, and the
pronoun standing apart from an infinitive is not a form it carries. Rewritten as *te quemas*.

**AND THE REST.** Fifteen sentences shared with A1, A2 or an earlier B1 card were replaced. `la administración`
comes up to three examples: 958 of 998.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
71 → 69.

### S37 — DELE B1, notes #503–#530 (Sep 2026)

Measured against the S36 commit by card id: **26 changed, 972 untouched**, each a record entry. The other two
were read and left alone: `grabar`, `el comentario`.

**A HEADWORD WITH THE WRONG ARTICLE.** `la ave` is *el ave*: a feminine noun beginning with a stressed *a-*
takes *el* in the singular, which the deck's own description states of *el agua*, and the card's own examples
already wrote *un ave*. It is renamed. **A sweep of all six levels for a *la* headword before a stressed *a-*
found six more, and they are recorded here for their batches**: `la álgebra` and `la alga` (B2), `la arma de
fuego` and `la alza` (C1), `la alba` and `la ansia` (C2). *La haya*, the beech, belongs in that list too, being
*el haya*; `la anda` in C2 needs reading, *andas* being a plural noun. Nothing in the pipeline checks this: the
article is written by the generator from a gender, and gender is right on every one of them.

**TWO CARDS WITH NO SURVIVING EXAMPLE.** `el vidrio`: one example shared with `la arena` earlier in B1, one with
A1's `estar`, and the third said *departamento*, Latin American for *piso*. `el satélite`: one shared with A2's
`la luna`, one the same sentence reworded, and one shared with A2's `mediante`. Both carry three new examples.
`el vidrio` now notes that everyday Spanish in Spain says *el cristal*.

**NOT THE HEADWORD.** `curar`'s second example was *el cura*, a priest. `el retrato`'s first was *Compré un
marco de cuero para el retrato*, the sentence S36 dropped from `el cuero`.

**VIOLENCE WITH NO TEACHING PURPOSE.** `la rodilla` had Carlos shoot Ana in the knee and a bullet entering above
it; both replaced, with *de rodillas*.

**AND THE REST.** `la seda` gave one question twice and said "meter" — the one-way spelling row the switch never
converts. `la república` claimed Europe has eleven monarchies, a count no card should have to defend. `oler`,
`alimentar` and `la comedia` carried a calqued proverb or ungrammatical Spanish. `cobrar`'s English turned the
second example's subject round. Glosses: "flood" (`la avenida`), "Mexican wave" (`la ola`), "syndicate"
(`el sindicato`), "to cancel (a person deemed unacceptable)". Sixteen sentences shared with A1, A2 or an
earlier B1 card were replaced. B1 stays at 958 with three examples.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
69, unchanged.

### S38 — DELE B1, notes #531–#558 (Sep 2026)

Measured against the S37 commit by card id: **25 changed, 973 untouched**, each a record entry. The other three
were read and left alone: `necesariamente`, `el mensajero, la mensajera`, `la cortesía`.

**ANOTHER CARD'S GLOSS.** `resistir` was glossed "to tolerate, to put up with, to bear, to handle, to stand" —
`aguantar`'s meaning, which S32 corrected on that card — where *resistir* is to resist or withstand. All three of
its examples went too: a generalisation about men and women, a calqued news headline, and a sentence nobody says.

**THE ADJECTIVE GLOSSED AS SOMETHING ELSE.** `levantado` was "lofty, high" over three examples meaning "up, out of
bed"; `el balón` gave "balloon", which is *globo*; `acostado` gave "recumbent", and its first example was
*acostarse con* in the perfect; `ordenado` gave "ordained" and lost all three examples — *tan ordenado como
posible*, Rioplatense *tenés* and *pieza*, and the verb *ordenar* in a calqued passive.

**THE OTHER WORD.** `el/la poeta` carried *poetisa*; `la orina` the verb *orinar*; `soñar` the noun *sueño*.

**STEREOTYPES AND OBSCURITIES.** "Germans are said to be hard-working" (`trabajador`, and shared with A1's
`alemán`); Benjamin Harrison's campaign (`organizado`); a club called Poets Without Homes; Carlos wandering the
campus with a *chupón*, the Latin American word for a dummy.

**AND THE REST.** Ungrammatical or calqued: *es bueno que has dado cuenta* (`el elefante`), *Observa tu líder*
(`observar`), *compitió con una fuerte competencia*. *Luego de* on `el debate`. `la lotería` gave one sentence
twice. Eight sentences shared with A1, A2 or an earlier B1 card were replaced. B1 stays at 958 with three
examples.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
69 → 67. `levantado` stays on it under its new gloss "up, out of bed": its examples read "was up", "stayed up"
and "had her hand up", and the checker ignores words under three letters — named here as a false positive.

### S39 — DELE B1, notes #559–#586 (Sep 2026)

Measured against the S38 commit by card id: **25 changed, 973 untouched**. The 25 are each a record
entry. Three cards were read and left alone: `el voluntario, la voluntaria`, `arrogante` and `entrenar`.

**A CARD WHOSE SUBJECT WAS SOMETHING ELSE ENTIRELY.** `el flash` had two examples, and both were about
Adobe Flash on an iPad. Its gloss read "flash • freezie • freeze pop". The word means a camera flash.
The card now has three new examples on that sense.

**THREE CARDS THAT LOST EVERY EXAMPLE.**
- `sentar`:
  - its first example was shared with `la rodilla` earlier in B1;
  - its second, *corazón que no siente*, was *sentir*, not *sentar*, and is shared with A1's `sentir`;
  - its third was shared with A2's `sentado`.

  The gloss now gives *sentarse* and *sentar bien*.
- `pacífico`: its first example was the Pacific Ocean, a sentence shared with `el océano` earlier in
  B1. Its third said "We don't want a peaceful solution".
- `el flash`, above.

**THE OTHER WORD.** `separado`'s first example was the verb *separarse* in the perfect. `el oriente`'s
second was a line from the Philippine national anthem. Its third rendered *Oriente Medio* as
"Arabia".

**SENSES THE GLOSS DID NOT HAVE.** Several glosses left out the sense a learner meets most:

| card | sense added |
|---|---|
| `despedir` | "to see off" and *despedirse* ("to say goodbye"); all three examples had been a sacking |
| `el polo` | a polo shirt, and in Spain an ice lolly |
| `reparar` | "to repair" first; its gloss had led with "to notice", which is *reparar en* |
| `perdonar` | *perdona* / *perdone*, "excuse me" |
| `cristiano`, `marinero` | the noun, which was every example |

**SENTENCES DROPPED ELSEWHERE, BACK AGAIN.** `reducir`'s first example was *Por lo tanto es necesario
reducir el costo*. S30 dropped that same sentence from `por lo tanto`, because *costo* is Latin
American. Its third example was a model plane *a escala*, the shape of the sentence S35 dropped from
`la escala`.

**AND THE REST.**
- `la orilla` translated *Fui a la orilla cerca de aquí* as "I went to the store near by".
- `la lesbiana` asked why girls are not all lesbians.
- `comunista` carried the garbled line *¿o si?, sí*.
- Nine sentences shared with A1, A2 or an earlier B1 card were replaced.
- `el flash` now has three examples, which brings B1 to 959 cards with three out of 998.

**CHECKERS.** `--check` passes, `check-say` reads 0, and the batch has no unbolded example.
`check-senses --deck=DELE-B1` went from 67 to 65. `sentar` stays on that list under its new gloss.
Its examples read "sat", "suits" and "disagreed with", and the checker does not match the irregular
past "sat" to "sit", so this is a false positive.

### S40 — DELE B1, notes #587–#614 (Sep 2026)

Measured against the S39 commit by card id: **27 changed, 971 untouched**, each a record entry. The other one
was read and left alone: `occidental`.

**A FACT THAT HAS EXPIRED.** `el vicepresidente` said *Joe Biden es el vicepresidente de los Estados Unidos*,
true until 2017. A study card cannot carry a claim about who holds an office, which goes stale without anything
changing in the file; its other example (*Declaro a Allan nuestro vicepresidente*) was not a sentence either.
Three new examples name no officeholder. S37 dropped `la república`'s count of European monarchies for the same
reason.

**A FALSE FRIEND IN THE GLOSS.** `la revisión` put "revision" first. In British English that is studying for an
exam, which *revisión* never is; the card now leads with a check-up and a car's service.

**ALL THREE GONE.** `la ficción` shared every example — with A2's `la ciencia`, A1's `interesante` and B1's own
`real`.

**THE NOUN FOR THE VERB, TWICE MORE.** `aumentar` (*aumento*), `apoyar` (*apoyo*), `respetar` (*respeto*).

**GLOSSES.** `impedir` was "to impede, hinder" over three examples meaning "to prevent"; `pegar` lacked "to hit";
`el portero` ran to "chucker-out" without the goalkeeper, and its English turned a block of flats' caretaker into
a "superintendent" and a "manager"; `la falda` gave "brisket"; `aprovechar` "to leverage".

**AND THE REST.** `el bus` now notes that Spain says *el autobús*, and loses a Latin American *se vino a la
casa*. `el baloncesto`'s *jugamos baloncesto* drops Spain's *al*. `el algodón`'s candyfloss had been "cotton
sweets"; `la rama`'s idiom was the American "beat around the bush"; `el cohete` priced rockets in Brazilian
reais. Thirteen sentences shared with A1, A2 or an earlier B1 card were replaced, and one new sentence for
`por si acaso` collided with A2's `acaso` and was rewritten before shipping. `el vicepresidente`, `por si acaso`
and `la revisión` come up to three examples: 962 of 998.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
65 → 61.

### S41 — DELE B1, notes #615–#642 (Sep 2026)

Measured against the S40 commit by card id: **27 changed, 971 untouched**, each a record entry. The other one
was read and left alone: `la competición`.

**THREE PHRASE CARDS WITH NO EXAMPLE OF THE PHRASE.** `puesto que`, `dado que` and `o sea` — three of the four
S29 left open — each had nine sentences between them and not one contained the headword. The generator
matched the *que* of *por supuesto que*, *apuesto que*, *hemos olvidado que* and *cuidado que*, and the *sea* of
*que eso sea*: the headword's last word, standing alone. All nine were replaced with sentences that use the
phrase, bolded whole. **`en fin` is the last of S29's list still open**, and is further on.

**THREE MORE CARDS THAT LOST EVERY EXAMPLE.** `tardar`: two were the noun *la tarde*, both shared with A1's
`la tarde`, and the third was garbled (*Tarda uno dos horas*). `charlar`: one shared with A1's `con`, one the
noun *charla*, and one the name **Charles** — a proper name matched as a verb form. `marcar` lost two to the
noun *marca*.

**FALSE FRIENDS.** `educado` put "educated" first where it usually means polite, and now carries a note; `vago`
put "vague" before "lazy", which is the everyday Spanish sense.

**NAMES THE TABLE DOES NOT CATCH.** `femenino` named an Ellie; `el bloque`'s English named Carlos where the
Spanish said Tomás — the name pass had changed one side of a sentence and not the other.

**AND THE REST.** `el maletero`'s examples said "trunk"; `la farmacia`'s gloss "drugstore"; `el mantenimiento`
"archeological" and a server-maintenance notice; `el descuento` four names for injury time; `agotado` a verb
and "out of gas"; `deprimido` *son deprimidos* for *están*. Eleven sentences shared with A1, A2 or an earlier
B1 card were replaced. `el maletero` comes up to three examples: 963 of 998.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
61 → 56. `charlar` stays on it under "to chat" over *chatting* and *chatted*, which the checker's stemmer does
not join to "chat" — named here as a false positive.

### S42 — DELE B1, notes #643–#670 (Sep 2026)

Measured against the S41 commit by card id: **26 changed, 972 untouched**, each a record entry. The other two
were read and left alone: `conectarse`, `el terremoto`.

**THE WRONG WORD, AND ONE OF THE FOUR CARDS WITH NO EXAMPLE.** `la delta` was glossed "Greek letter delta" and
carried no example at all. The noun a B1 geography inventory wants is *el delta*, the delta of a river, which
is **masculine** — so the generator chose a sense and a gender that are both another word's. It is renamed
`el delta`, glossed as a river delta, and given three examples (the Ebro, the Nile). **B1 now has examples for
995 of its 998 words, and the description's count of cards with none goes from 4 to 3** — both figures moved
through the record's `descSub`.

**A NOUN CARD WHOSE EXAMPLES WERE ALL ANOTHER PART OF SPEECH, AGAIN.** `terminal` was glossed only as the
adjective, and all three examples were *la terminal*, an airport or bus terminal.

**NOT THE HEADWORD.** `homosexual`'s third example was *Homo Sapiens*; `arriesgar`'s second the adjective
*arriesgado*; `conectar`'s third *me conecto a Internet*, the reflexive the next card teaches and carries.

**AMERICAN ENGLISH.** `el aparcamiento` said "parking lot" three times; `la caravana` "trailer"; `el buzón`
"mailbox"; `frito` "potato chips".

**WHAT A LEARNER DOES NOT NEED.** Four aphorisms (`la pobreza` twice — "Poverty is the root of all evil" also
sat on `la raíz` — `el exceso`, the Catholic *caridad*); a mystical claim about one Consciousness on
`la separación`; aliens and a "deadly laser" sun on `el láser`; cockfighting; and a question asking the learner's
opinion of Catalan independence, replaced on `la independencia` with sentences that assert nothing contested.

**AND THE REST.** A Jessie on `mojado` outside the name table; *primero que todo* and *cello* as Latin American
or English forms; `la separación`'s English turning a separation into "a divorce". `el exceso` lost all three
examples. Nine sentences shared with A1, A2 or an earlier B1 card were replaced. `la tinta` and `el delta` come
up to three examples: 965 of 998.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
56 → 58. Both new entries are named here: `la raíz` ("root" over three sentences saying "roots") and `formal`
(its new sense "reliable, responsible" over examples rendered "dependable", "diligent" and "prim"). The first is
the checker's stemmer; the second is a paraphrase, the meanings agreeing.

### S43 — DELE B1, notes #671–#698 (Sep 2026)

Measured against the S42 commit by card id: **25 changed, 973 untouched**, each a record entry. The other three
were read and left alone: `publicar`, `la preparación`, `dudar`.

**ANOTHER CARD WITH NO EXAMPLE.** `el bufete` had none; it has three. **B1 now has examples for 996 of 998
words, and the two left with none are `el pintado` (#767) and `nublarse` (#997)**, both further on.

**A SPAIN SENSE THE CARD DID NOT TEACH, ON EVERY EXAMPLE.** All three of `la promoción`'s examples were a
promotion at work, which in Spain is *un ascenso*; the Spanish word is a special offer, a product's promotion or
a year group. All three were replaced, and the card carries a note — `el clima` in S33 was the same shape.

**CLAIMS A CARD CANNOT CARRY.** `el continente`'s *Hay siete continentes* is a count that varies by convention,
and Spanish-speaking schools usually teach five or six; `el terrorismo` carried the slogan *El turismo es
terrorismo*; `la constitución` described the American constitution's rights for the states; `el varón` gave a
suspect's race.

**THE OTHER WORD.** `suponer`'s first example was *por supuesto*, shared with that card; `separar`'s second was
*separarse*; `el tronco` carried a garbled *dormir como un tronco* and called a log a "trunk".

**AND THE REST.** `provocar` was glossed "to tease sexually" with an example to match; `inventar` generalised
about Americans; `oriental` was a hotel's name; `masculino` a sentence rendered as though about gendered
languages. American English: "trash bin", "analog", "dumpster". Six sentences shared with A2 or an earlier B1
card were replaced. `el bufete` comes up to three examples: 966 of 998.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
58 → 55.

### S44 — DELE B1, notes #699–#726 (Sep 2026)

Measured against the S43 commit by card id: **24 changed, 974 untouched**, each a record entry. The other four
were read and left alone: `desarrollar`, `desde luego`, `la cintura`, `el huracán`.

**SIX CARDS THAT HAD ONE OR TWO EXAMPLES NOW HAVE THREE.** `fenomenal` had one; `analizar`, `tomar el sol`,
`el codo`, `la barriga` and `la espuma` had two. B1 moves from 966 to **972** with three.

**FALSE FRIENDS FOR SPAIN.** `la exhibición` is a display or a show — a fireworks display, a dance display — and
an art exhibition is *una exposición*; the card now says so. `el resfriado` was glossed "the flu", which is *la
gripe*. `el/la conserje` was rendered "superintendent", "custodian" and "janitor" for a caretaker.

**CLAIMS A CARD CANNOT CARRY.** `el invento` credited the telephone to Bell, which is disputed, and its gloss
gave "leash".

**THE OTHER WORD.** `el resfriado`'s *resfriada*; `la genética`'s *ingeniería genética*; `el/la vigilante`'s
*permanecer vigilantes*; `recorrer`'s noun *recorrido*; `despegar`'s *el avión se despega*, wrong for a plane.

**AND THE REST.** The Little Mermaid (`la espuma`), two aphorisms and a proverb; *desde atrás de*,
*estacionamiento* and *cucharas de té* as Latin American or calqued forms; "checkers" for draughts. `tomar el
sol`'s gloss read "lit. take the sun". Three sentences shared with A1, A2 or an earlier B1 card were replaced.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
55 → 53.

### S45 — DELE B1, notes #727–#754 (Sep 2026)

Measured against the S44 commit by card id: **26 changed, 972 untouched**, each a record entry. The other two
were read and left alone: `el bailarín, la bailarina`, `la hipoteca`.

**A PAIRED CARD WHOSE FEMININE IS ANOTHER WORD.** `el cartero, la cartera`: *la cartera* is also a wallet or a
briefcase, and two of the three examples were that — "Is anything missing from your pocketbook?", "The woman
has two wallets". The generator, pairing the masculine and feminine of *postman*, found the homonym. Both were
replaced and the card now carries a note. It is the pairing machinery's version of the same-spelt-word fault,
and worth watching for in B2 wherever a feminine form is an ordinary noun of its own.

**THE SPAIN SENSE.** `la oposición` now gives *las oposiciones*, the competitive exams for a public post, which
the gloss had listed without the plural it lives in. `la guardería` is a nursery, not a kindergarten; `el
casero` gains the noun, a landlord.

**ALL THREE GONE.** `los bolos`: a calque of the English "beer and skittles", then *jugar bolos* twice, dropping
the *a los* Spain uses.

**AMERICAN ENGLISH AND MEASURES.** `la gasolinera`: "gas station" twice, *qué tan lejos*, and a distance in
miles; `ancho` measured a valley in miles; `estropeado` called a boiler a "water heater".

**THE OTHER WORD.** `práctico`'s third example was the choir-practice fragment S30 dropped from `la práctica`;
`prometer`'s *prometida*; `estropeado`'s verb *se ha estropeado*.

**AND THE REST.** Latin American *departamento* and *te hace ver*; calques *soñar en*, *definitivamente*, *en
señal de oposición*; `la píldora`'s *tomo* for *tomó*; football fans fighting; politicians as wolves. Two
sentences shared with A2 were replaced. `la resaca` and `el traslado` come up to three examples: 974 of 998.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
53 → 49. `resultar` stays on it under "to turn out, to prove" over "turned out", "happens to be" and "come in
handy" — the stemmer again, named here.

### S46 — DELE B1, notes #755–#782 (Sep 2026)

Measured against the S45 commit by card id: **25 changed, 973 untouched**, each a record entry. The other three
were read and left alone: `sugerir`, `la biología`, `la humedad`.

**THE WRONG WORD, AND THE THIRD CARD WITH NO EXAMPLE.** `el pintado` was glossed "the tattooed indigenous people
of Cebu during the Spanish occupation of the Philippines" and carried nothing. The word a B1 learner needs is the
adjective **pintado, pintada** — *recién pintado*, wet paint. **This is a judgement and is stated as one**: the
source list gives the bare form and the generator chose the noun. It is renamed, and given three examples.
**B1 now has examples for 997 of 998 words; the one left is `nublarse` (#997), the deck's last card.** The
description's sentence about the ones with none had to change grammatical number as well as figure — *the
remaining one, which is kept* — which is why its chain of `descSub` pairs was rewritten to end on "remaining
one," with the verb corrected in a pair of its own.

**FALSE FRIENDS, THREE.** `pretender` used *pretender que esto no ocurrió* for "pretend" (*fingir*) and was
glossed "to woo, to court"; `blando` was glossed "bland" (*soso*). Both now carry a note. `sensible`,
`educado`, `realizar`, `atender` and `la exhibición` went the same way earlier in B1.

**FACTS THAT HAVE EXPIRED.** `gobernar` said the queen reigns in England, which stopped being true in 2022 — the
same fault as S40's `el vicepresidente`. `el invento`'s disputed Bell went in S44; here `la mostaza` claimed
giraffes are mustard-coloured.

**THE OTHER WORD.** `ensayar`'s noun *ensayo*; `gobernar`'s noun *gobierno*, shared with A2's `el gobierno`;
`el sustituto`'s variant *substituto*; `conforme`, whose two conjunction examples (*conforme pasa el tiempo*) the
gloss did not describe.

**AND THE REST.** `la ficha` had one example, an idiom rendered "blown a fuse"; it has three. American English:
"flu shot", "immunizations", "veterinarian", "dorm", "bran" for fibre. `blando`'s third example was a medical
symptom. `la pulsera` generalised about women. Two sentences shared with A2 or an earlier B1 card were
replaced. `el insecto`, `el músculo`, `pintado` and `la ficha` come up to three examples: 978 of 998.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
49 → 46.

### S47 — DELE B1, notes #783–#810 (Sep 2026)

Measured against the S46 commit by card id: **26 changed, 972 untouched**, each a record entry. The other two
were read and left alone: `el monumento`, `la colaboración`.

**THE SAME-SPELT WORD, FIVE TIMES, AND TWO CARDS WHERE IT WAS MOST OF THE CARD.** `coser`, "to sew", had two
examples of the noun *cosa*, "thing" — the generator's stem match found *cos-* — and `plantar` two of the noun
*planta*, both shared with A1. Also: `afectar`'s noun *afecto*; `el titular`'s verb *titularse*; `ingresar`'s
noun *ingreso*; `cuadrado`'s noun *el cuadrado*. `afectar` lost all three examples: two shared with A2 and an
earlier B1 card, one the noun.

**THE SPAIN SENSE.** `moreno` now leads with "tanned", the everyday sense of *volver moreno*; `ingresar` with
paying in and being admitted to hospital; `el funcionario` with "civil servant"; `plantar` gains *dejar
plantado*, "to stand someone up".

**WHAT A LEARNER DOES NOT NEED.** A dead baby found in a freezer (`el congelador`); a job advert for women only
(`solicitar`); a line sneering at the speaker's mother for doing nothing (`el funcionario`); Pepperberg's parrot
and Koko the gorilla (`el psicólogo`); "the fear of death is an artistic sentiment" (`artístico`); an era dated
by "9.11" (`el atentado`).

**AND THE REST.** Glosses: "control arm" (`el triángulo`), "case-by-case" (`individual`), "to feign"
(`afectar`), "dark-colored" (`moreno`). English: "tuque", "meter", "the Rio Plata". Latin American *torta*;
calques *audiencia* and *ingresaron al*. Five sentences shared with A1, A2 or an earlier B1 card were replaced.
`el funcionario` and `el atentado` come up to three examples: 980 of 998.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
46 → 42.

### S48 — DELE B1, notes #811–#838 (Sep 2026)

Measured against the S47 commit by card id: **23 changed, 975 untouched**, each a record entry. The other five
were read and left alone: `visible`, `corregir`, `atlántico, atlántica`, `oral`, `el recado`.

**TWO MORE HEADWORDS THAT WERE THE WRONG WORD.** `pilas` was glossed "be careful! watch out!" — the Latin
American slang interjection *¡pilas!* — over three examples that were all *las pilas*, batteries, which is the
B1 word. Renamed `la pila`. `tercio, tercia` was headed as an adjective with a feminine that is not in current
use, and its one example of *tercia* ("Una tercia es menos que una mitad") is not Spanish; every sound example
was the noun. Renamed `el tercio`. With S42's `el delta`, S46's `pintado` and S37's `el ave`, that is five
renamed headwords in B1, and each passed every check the pipeline has — the generator's word is always a real
word, just not the one on the syllabus.

**THE OTHER WORD.** `calentar`'s *caliente* twice (one shared with A1's `caliente`, one with *demasiadas
calientes*); `descargar`'s noun *descarga*; `señalar`'s noun *señales*; `abrazarse`'s *abrazaste*, which is
*abrazar*.

**THE SENSE THE EXAMPLES WERE.** `descargar` was glossed "to unload" over two download examples; `la
alimentación` "feeding" over a diet and a power supply; `el ramo` "bough"; `amargo` "sour", which is *agrio*.

**REGIONAL FORMS.** Rioplatense *querés, accedé* (`el reportaje`); Chilean *ramos* for school subjects
(`el ramo`); *autos* (`estrecho`); American "shopping cart", "flashlight", "dialog".

**AND THE REST.** `descargarse` had one example, Firefox's download figures; it has three. `de manera que` comes
up to three. B1 moves to **982** with three examples.

**CHECKERS.** `--check` passes; `check-say` 0; the batch has no unbolded example. `check-senses --deck=DELE-B1`
42 → 40. Two stay on it and are named: `abrazarse` ("to hug" over *hugged*, *hugging*) and `de manera que`
("so", a word of two letters the checker ignores).

### S49 — DELE B1, notes #839–#866 (Sep 2026)

Measured against the S48 commit by card id: **27 changed, 971 untouched**, each a record entry. The one card
read and left alone is `la aspirina`.

**THE LAST OF S29'S UNBOLDED PHRASE CARDS IS CLOSED.** `en fin` had three examples. One of them was *fin de
semana*, not the phrase. Another, "Estaba ocupado con trabajo para el examen final", did not contain it at
all. The one that did was translated "Lastly", where the everyday sense is "anyway". The card now has the
phrase bolded and three examples that use it. With `puesto que`, `dado que` and `o sea` closed earlier, all four
cards S29 left open are done.

**THE OTHER WORD, OR ANOTHER PART OF SPEECH.** `editorial` was headed as an adjective, but both of its examples
were nouns (*el editorial*, *la editorial*), and the gloss named neither. `proponer`'s first example was the
noun *propuesta*. `anular`'s was *dedo anular*, the ring finger. `adoptado`'s third was the verb in the
perfect tense. `preocupar`'s second was the adjective *preocupada*.

**SHARES.** Four examples were also in other cards: `afeitar`'s third (A2 `afeitarse`), `puntual`'s second
(B1 `práctico`), `preocupar`'s second and third (A1 `estar`, A2 `preocuparse`), and `incluir`'s second (A1
`la habitación`).

**DUPLICATES AND NON-SENTENCES.**
- Two examples on one card were the same sentence on `el doctorado`, `la ventanilla` and `la cereza`.
- `fabricar` had two doll sentences and a calqued joke.
- `incluir` had a logic puzzle ("A contiene a B, y B incluye a A").
- `la agricultura` had "No me disgusta la agricultura de ningún modo".

**REGIONAL AND CALQUED.**
- `el contestador` used the Latin American *máquina contestadora*.
- `intercambiar lugares` and *no tomaría mucho* are calques of English phrases.
- *ingresar al doctorado* is a calque.
- The English had American forms: "football game", "moving company", "punctual like a clock".

**GLOSSES.** `la ternera` put "veal" first, where in Spain it is ordinarily beef. `la arquitectura` gave
"architectonics". `el occidente` gave "occident" and did not give *el Occidente*. `afeitar`, `intercambiar`,
`la reparación`, `travieso`, `el árbitro`, `la programación` and `la carpeta` each had a list or a sense to trim.

**CARDS WITH TWO EXAMPLES NOW HAVE THREE:** `la pizarra`, `la ternera`, `la programación`, `el contestador`
and `editorial`. B1 goes from 982 to **987** cards with three examples.

**CHECKERS.** `--check` passes, `check-say` reads 0, and no example in the batch is unbolded.
`check-senses --deck=DELE-B1` stays at 40. `fabricar` moves within the list: its new gloss "to manufacture, to
make" sits over *make* and *made*, and the checker does not stem the irregular past tense.
### S50 — DELE B1, notes #867–#894 (Sep 2026)

Measured against the S49 commit by card id: **25 changed, 973 untouched**, each a record entry. The other three
were read and left alone: `el compositor, la compositora`, `el/la recepcionista`, `fijarse`.

**ONE MORE HEADWORD THAT WAS THE WRONG WORD.** `el canguro, la cangura` was glossed "kangaroo, hoodie". Two of
its three examples were the babysitter, which is the everyday sense in Spain and the B1 one, and that word is
*el/la canguro*; *la cangura* is not used. Renamed `el/la canguro`, with the babysitter first. That makes six
renamed headwords in B1.

**THE SENSE THE EXAMPLES WERE.** `el buscador` was glossed "seeker, prospector" over two search-engine
examples. `ligar` gave only "to link, to tie", and two of its examples were the noun *liga*; in Spain the
everyday verb is to chat someone up. `rellenar` put "to refill" before filling in a form, and its first
example's English said "I'll apply for the job today".

**A FALSE FRIEND, NOW NOTED.** `introducir` is to put something in or bring it in. It is never to introduce a
person, which is *presentar*. Its first example was nonsense and its third used *papas*.

**THE OTHER WORD.** `rellenar`'s adjective *relleno*; `entrevistar`'s noun *entrevistas*, and its first example
shared with A2 `la entrevista`.

**REGIONAL AND CALQUED.** *mamá* (`ruidoso`), Rioplatense *comprá* (`el cartón`), *depender en* (`depender`),
and a health system "estresado hasta el límite" (`estresado`). The English had "diarrhea", "catalog", "by
mail" and "swim team", and archaic English on `el diccionario`.

**NOT SUITABLE.** `republicano` had two American-politics examples, one of them vulgar. They are replaced with
the Spanish senses: the Republican side of 1931–1939, and opposition to the monarchy. Also removed: a tinfoil
hat (`el aluminio`), speaking French to cats (`callejero`), and a duplicate sentence (`sorprender`).

**GLOSSES.** `metálico` now gives *en metálico*, "in cash", which its first example is. `callejero` gives *el
callejero*, a street map. `instalar` gives *instalarse*.

**CARDS WITH TWO EXAMPLES NOW HAVE THREE:** `el buscador`, `la diarrea` and `el catálogo`. B1 goes from 987 to
**990** cards with three examples.

**CHECKERS.** `--check` passes, `check-say` reads 0, and no example in the batch is unbolded.
`check-senses --deck=DELE-B1` goes from 40 to 38, because `el buscador` and `rellenar` leave the list. One
new entry is named: `ligar`, whose "to flirt, to pull" sits over *chat her up* and *pulls*.
### S51 — DELE B1, notes #895–#922 (Sep 2026)

Measured against the S50 commit by card id: **23 changed, 975 untouched**, each a record entry. The other five
were read and left alone: `imprimir`, `acercarse`, `comunicarse`, `sustituir`, `renovar`.

**S3'S GERUND FAULT, ONE MORE REPAIRED, AND THE REST OF IT COUNTED.** `comprometerse`'s gerund read
*comprometíendose* and is now *comprometiéndose*, by `conjSub`. The fault is still standing on **65 cards**:
three more in B1 (`atreverse` #977, `inscribirse` #980, `deprimirse` #996, none of them reached yet), 17 in
B2, 28 in C1 and 17 in C2 (measured on the gerund cell). Each will be repaired when its batch reaches it, as every earlier one was.
`build_deck.py` has been right since S3, so a rebuild would not bring the fault back.

**A MISSPELLING.** `trasladar`'s second example wrote *transladar*, which is not a word.

**THE OTHER WORD.** Nine examples were a noun or an adjective rather than the verb:
- *triunfo* (`triunfar`), *dibujos animados* (`animar`), *diseño* (`diseñar`), *fracaso* (`fracasar`), *desvío*
  (`desviar`), *programa* twice (`programar`) and *disculpa* twice (`disculpar`);
- *el más indicado* (`indicar`);
- `batir` had *un bate de béisbol* and *mi bata de baño*, which are a bat and a dressing gown.

**SHARES.** `animar` with A2 `el dibujo`, `merecer` with A1 `bonito`, `programar` twice with A2 `el programa`,
and `contribuir` and `diseñar` with earlier B1 cards.

**THE SENSE.**
- `educar` put "to educate" before "to bring up".
- `triunfar` gave only "to triumph", where the everyday sense is to succeed.
- `copiar` did not say it is also cheating in an exam, which all three examples are.
- `programar` put "to program" before scheduling and setting.
- `concluir` gave "to overwhelm", which is wrong.
- `comprometerse`'s English said "compromise" and "engaged with".

**NOT NATURAL SPANISH.** *vas a ser comido* (`advertir`), *en frente a* (`criticar`), *Mueva usted la sopa*
(`hervir`), a bite that goes sideways (`desviar`). The English had "go watch", "mailbox", "vacant lot" and
"anymore".

**CHECKERS.** `--check` passes, `check-say` reads 0, and no example in the batch is unbolded. B1 stays at 990
cards with three examples. `check-senses --deck=DELE-B1` goes from 38 to 36, as `comentar` and `desviar` leave
the list.
### S52 — DELE B1, notes #923–#950 (Sep 2026)

Measured against the S51 commit by card id: **25 changed, 973 untouched**, each a record entry. The other three
were read and left alone: `secarse`, `esforzarse`, `portarse`.

**THE MOST SHARED EXAMPLES OF ANY BATCH SO FAR: TWELVE, EVERY ONE WITH A LOWER DECK.** Most were a verb card
illustrated by a noun or an adjective the reader has already met:
- `freír`'s three were all *frío, fría* ("cold"), shared with A1 `frío`; the card had no example of the verb
  at all.
- `emplear`'s three were *empleo* and, twice, *empleado* (A2).
- `citar`'s were *cita* twice (A2 `la cita`), `fotografiar`'s *fotografía* twice (A1 `joven`, A2
  `la fotografía`), `sumar`'s *suma* (A1 `doce`), `pelar`'s *pelo* (A1 `el pelo`), and `secar`'s *seca* (A2
  `seco`).

Every one of those cards now has three examples of its own verb. A replacement sentence for `freír` turned out
to be A2 `el aceite`'s. The share check caught it before commit, and it was swapped.

**THE OTHER WORD, NOT SHARED.** `destacar`'s *destacado* twice, `sumar`'s *a lo sumo*, `secar`'s adjective
*seco* in an oddity whose *agua … mojado* is also the wrong gender.

**A CONSTRUCTION.** All three of `influir`'s examples took a direct object (*influye a la memoria*, *influyen a
las personas*, *la influirán*). The standard construction is *influir en*, so the examples now use it and the
gloss says so.

**NOT NATURAL SPANISH.**
- *moja a los árboles* (`mojar`) puts a personal *a* before trees.
- *a la primera vista* (`enamorarse`) should be *a primera vista*.
- *luego que* (`fregar`).
- *¿Cuánto tiempo pasar…?* (`seleccionar`).
- Rioplatense *congelá* (`congelar`).
- Two oddities: "Iluminar a la gente" (`iluminar`) and "La materia está compuesta de nada" (`componer`).

**THE CONJUGATION** is right on every card in the batch. `freír`'s *frio*, *friais* and *freído* are all
current Academy forms, and the gloss now adds that *frito* is the usual participle.

**GLOSSES.** `destacar`'s list broke off in mid-phrase ("…to underline, to"). `citar` did not give the
appointment sense. `enfriar`, `envolver`, `componer` and `sumar` now give the phrase their own examples use.

**CHECKERS.** `--check` passes, `check-say` reads 0, and no example in the batch is unbolded. B1 goes from 990
to **991** cards with three examples. `check-senses --deck=DELE-B1` goes from 36 to 33. `disminuir` stays on the
list and is named: its examples say *slow down*, *lessen* and *fallen*, three sound translations the gloss's
words don't match.
### S53 — DELE B1, notes #951–#974 (Sep 2026)

Measured against the S52 commit by card id: **20 changed, 978 untouched**, each a record entry. Nineteen are
in this batch's range; the twentieth is a catch-up on `el titular`, #805. The other five were read and left
alone: `desobedecer`, `coleccionar`, `aconsejar`, `acostumbrarse`, `jubilarse`.

**A CORRECTION TO EARLIER BATCHES: THE "STRAY LINE" IN THE GLOSS WAS NEVER THERE.** From S33 to S52, 25 notes
said a gloss "carried a stray 'N' line" or "a stray blank line". Neither was in the deck. The audit's own viewer
printed each card's conjugation table cut at 1,500 characters. The cut left a line holding only the first
letter of the next heading (*N*, from *Negativo*), or nothing, and the filter over that output passed it
through beneath the gloss. The card that exposed it was `aconsejar`: its entry restated "to advise" as "to
advise", and the diff reported the card unchanged.

What was done about it:
- The clause is removed from all 25 notes. Where it was the only reason given, the note now says what really
  changed (`colaborar`, `decorar`), or the entry goes: `aconsejar`'s changed nothing and is now in `reviewed`.
- Two sentences in the S33 and S49 sections above that repeated the claim are corrected.
- The viewer no longer prints the truncated dump.

Nothing in the decks changed: every fix those notes made was to a list or a sense, and those were real.

**A NOUN OR ADJECTIVE WITH A VERB'S TABLE, AND A NEW FIELD FOR IT.** `triangular` was headed as an adjective
but carried a full conjugation table for the verb *triangular*, "to triangulate". The generator conjugates any
headword ending in *-ar/-er/-ir* from the dictionary's verb of the same spelling. B1 has one more such card,
`el titular`, passed in S29 with a table for the verb *titular*. `spanish-fix.js` gains **`noConj`**, which
clears the table; the template wraps the table in `{{#Conjugation}}`, so an empty field draws nothing. Clearing
`el titular`'s table took away the only place the headword guard could find *titulares*, which showed that the
card had never had a Forms field; its plural is now stated. Across the other decks there are **13 more**: B2
`nuclear`, `el solar`, `escolar`, `circular`, `formular`, `talar`, `domiciliar`; C1 `angular`; C2 `el pilar`,
`muscular`, `articular`, `calar`, `el alisar`. Some of these (`formular`, `talar`, `domiciliar`, `calar`,
`alisar`) are probably verbs headed as the wrong part of speech rather than non-verbs with a table. Each gets
read when its batch reaches it.

**THE OTHER WORD.** `tender`'s *tiendas* and *tienda*, shared with A1 `la calle` and `la tienda`; `caber`'s
*cabida*; `resumir`'s *resumida*; `triangular`'s one example, *triangulo*, a misspelt noun; and `archivar`'s
*archivo*, shared with `el archivo` earlier in B1.

**NOT NATURAL SPANISH OR NOT SUITABLE.**
- Regional or non-standard: *relacionado a* (`relacionar`), *papel de baño* (`reciclar`), and the calque
  *archivar sus impuestos* (`archivar`).
- A generalisation about a people (`tender`), phrenology (`implicar`), and a vulgar line (`caber`).
- *Papá usa el fuego para asar un pollo* (`asar`).

**GLOSSES.**
- `implicar` gave "to oppose" and "to contradict", which it does not mean.
- `adelgazar` gave "to make thin, to refine, to purify"; every example meant losing weight.
- `caber`'s gloss was a broken list.

**CARDS UP TO THREE EXAMPLES:** `insertar` (from one), `redactar` and `triangular`. B1 goes from 991 to **994**
cards with three examples.

**CHECKERS.** `--check` passes, `check-say` reads 0, and no example in the batch is unbolded.
`check-senses --deck=DELE-B1` goes from 33 to 29. `plantear` is still flagged: its examples say *ask a
question* and *posed*, which are sound translations of *plantear una pregunta*.
### S54 — DELE B1, notes #975–#997 (Sep 2026) — B1 COMPLETE

Measured against the S53 commit by card id: **22 changed, 976 untouched**, each a record entry. The one card read
and left alone is `matricularse`. **With this batch every one of B1's 998 notes has been read**, across S19–S54.

**EVERY CARD IN B1 NOW CARRIES THREE EXAMPLES.** The last card with none, `nublarse`, gets three written for it,
and `asimismo`, `aliñar` and `emocionar` come up to three. The description's example-sentence line is rewritten
to match: "Example sentences come with every one of the 998 words, three apiece". Its `descSub` chain had grown
to 35 pairs, one for each count on the way. It is reduced to three whole-sentence pairs: one for each wording the
generator has produced, both recovered from git history, and one for the text as shipped. Replayed against
both historical descriptions, the chain gives the shipped text byte for byte, with no pair unsatisfied.

**S3'S GERUND FAULT IS GONE FROM B1.** `atreverse`, `inscribirse` and `deprimirse` read *-íendose* and are now
*atreviéndose*, *inscribiéndose*, *deprimiéndose*. B1 has no reflexive gerund left with the accent on the *i*.
62 remain in the higher decks (B2 17, C1 28, C2 17).

**A CONNECTIVE USED AS A REPLY.** `asimismo` is a formal "also, likewise". Its first example used it as the
reply "Likewise!" ("Asimismo, era un gusto conocerte"), which is *igualmente*.

**THE OTHER WORD.**
- `calzar` had *calzado* (footwear) and *calzada* (the road).
- `empatar` had *empate* twice. `facturar` had *factura* twice, one of them shared with A2.
- `recetar` had *receta*, a recipe, twice, both shared with A2 `la receta`.
- Also: `enchufar`'s *enchufe*, `restar`'s *resto*, `adjuntar`'s *adjunto*, `emocionar`'s *emociones*,
  `cocer`'s *cocidos*, `equivocarse`'s *equivocados*.

**GLOSSES.**
- `aliñar` and `condimentar` both gave "to condiment", which is not an English verb.
- `facturar` put "to bill" before checking in luggage, and `calzar` did not give *¿qué número calzas?*.

**NOT SUITABLE.** Two Japanese universities (`empatar`), New Testament typology (`subrayar`), a claim that acid
does not evaporate (`evaporarse`), and a recipe fragment (`condimentar`).

**CHECKERS.** `--check` passes, `check-say` reads 0, and no example in B1 is unbolded. `check-senses
--deck=DELE-B1` goes from 29 to **27**; it read 116 on the deck as it stood before S19, the B1 audit's first batch (measured on that commit's file). The 27 are paraphrase
findings of the kind named batch by batch: *moved*, *failed*, *signed up*.
## The language-deck catalogue — the Update press and the frequency order

**Read this before changing `langDeckUpdate` or a deck order.** CLAUDE.md keeps the rules; this is
the bug report behind the Update press and the measurement behind the frequency order, verbatim.

### …AND A THIRD, UPDATE, FOR A DECK ALREADY HERE

· **…AND A THIRD, UPDATE, FOR A DECK ALREADY HERE** (`rev` in the catalogue, `langDeckStale` /
`langDecksStale` / `langDeckUpdate` in app.js; Sep 2026, on a bug report that a card repaired weeks
earlier still showed the old pinyin). `langDeckDownload` returns early for a deck already in
`UDECKS` and nothing compared the copy on the device against the shipped one — `meta.version` is 1
in every file and no code reads it — so **every content repair ever made to a language deck reached
only readers who had not yet downloaded it.** The catalogue row now carries a CONTENT REVISION (a
hash over the deck's cards and glossary, canonically keyed, so a re-serialisation that moves
whitespace or key order cannot move it), a mounted deck records the one it was built from, and the
two disagreeing puts an Update button on the deck's row in the daily study. **A deck downloaded
before this carries no revision at all and counts as stale**, which is deliberate: those are
exactly the readers holding an unrepaired copy.
**IT MERGES INTO THE EXISTING DECK ID RATHER THAN IMPORTING.** `uDeckImportText` mints a fresh id
for a deck already mounted, which would orphan the reader's whole schedule while producing a deck
that looks perfect. A language deck keeps the file's own id, so a re-fetched file has bit-identical
card ids and the merge is by id — `S.cards`, `S.buried`, `S.flags` and `S.deckOpts` are all keyed
by ids that do not move, so the correct action on them is NONE. A note the shipped deck has dropped
is KEPT rather than deleted, and the reader's own colour and the date they got the deck survive it.
**`langRev` rides at the TOP LEVEL of the store record beside `srev`, not in `meta`**, for `srev`'s
own reason: `meta` is what an export copies, so a deck FILE could otherwise claim to be current.
**ONE button per DECK**, on the first of its rows the reader has — its levels and its directions
are the same file seen from further in. Guarded by `.claude/test-deck-update.js`.

### A LANGUAGE DECK CAN BE STUDIED BY FREQUENCY

· **"BY FREQUENCY" IS WITHDRAWN (Nov 2026).** It was offered only while a deck's notes happened to be in
memory, read the field `Simplified` alone, and re-sorted the day's cards after `buildSession` had already
chosen them, so it never decided which words arrive. The count is baked into the deck FILES instead
(`mandarin-order.json`, `spanish-order.json`); a stored choice of it reads as Ordered. What follows is
the entry as it stood.
· **A LANGUAGE DECK CAN BE STUDIED BY FREQUENCY** (`DECK_ORDERS`'s fourth entry, `uDeckWordFreq` /
`sortByFrequency` / `deckOrdersFor` / `entryCanFreq`; Sep 2026, on request). The exam lists these
decks are built from are alphabetical by reading, an ordering with no teaching in it — a reader
working through HSK Level 5 in order meets 报到 on the first day and 自觉 in a year — and "By
difficulty" can say nothing here, `card.difficulty` being an editorial rating only curated cards
carry. This counts how often a deck's own example sentences use each of its headwords (longest match
at each position, so 天 is not counted inside 今天) and deals the commonest first. **IT IS DERIVED,
NEVER STORED**, one pass over a deck the reader has just asked to study. **WHERE IT STOPS WORKING IS
MEASURED**: the median count is 57 at Level 1 and 7 at Level 5, and **1 at Levels 7–9, where 3,029 of
5,562 words occur exactly once — in their own sentence**. The sort is stable, so that run keeps deck
order and only genuinely common words move. **Offered ONLY where it can act** — `deckOrdersFor` steps
the cycler past it on a deck with no examples, an option that is drawn and does nothing being worse
than one that is not drawn.


## The Swahili beginner pass (2026-11-27)

On request, the audit the other shelves had been given: **what does a learner with no Swahili meet, in the
order the shelf itself recommends** — A1 to C1, then the phrases? Every figure was measured on the six decks
as shipped that morning, at the language default of ten new cards a day with both directions together, which
is five words a day. The rules are in the `.claude/swahili/` entry above and in `.claude/decks/README.md`
("The Swahili decks"); this section is the reasoning. The plan's decisions (`docs/swahili-decks-plan.md` §1)
stand; its second, "no script deck and no romanisation", is kept in the letter — the new deck teaches
sounds and agreement, not a script.

**The generator's claim was proved first**: one fetch of the live sources (kaikki 86 MB, the four OPUS
corpora, Tatoeba's three exports), then every level into a scratch copy. B1, B2, C1 and the phrases came out
with the committed checksums; A1 and A2 differed in one sentence field each (`kufunza`, `sanaa`: Tatoeba had
gained sentences). So the code is reproducible and the sources are live: a fault the generator can fix IS
fixed in the generator, and only a decision about one card or one order is in a record — the Urdu and
Turkish arrangement.

### What the audit found, by what it costs a beginner

1. **Every sentence is agreement and conjugation, and the cards showed almost none of it.** Of the 9,427
   words in A1's 1,414 example sentences, 4,918 (52%) were a headword or a form some A1 card showed. 863
   (9%) were a conjugated form of an A1 verb no card showed (`unaweza` 22, `alikuwa` 22, `siwezi`,
   `anataka`): a verb's row was its stem and its negative infinitive (`kutosoma`: 14 of Tatoeba's 34,079
   Swahili words) on all 1,170 verb cards of the shelf, and no subject prefix, tense marker, negative or
   command stood anywhere. 488 (5%) were "of" — `ya` 367, `za`, `cha`, `vya` — which `select.py` excludes by
   name as "a grammar point"; `ya` is the commonest word of A1's sentences and was on no card. 295 (3%) were
   an agreeing form of an A1 word its card did not show (`hilo` 21, `huu` 17, `hili` 17, `langu` 8,
   `zangu`): an adjective or possessive showed three class pairs of five and the n class's singular only,
   and 12 of A1's 40 stems showed nothing — `hii`, "this", the numbers `-moja`, `-tatu`, `-nne`, `-tano`,
   `-nane`, and `-ngapi`. 125 were `nina`, `ana`, `sina`, `kuna` …, forms of `kuwa na`, to have, whose card
   had no row and no sentence. No card said what a class does: 224 of 231 A1 nouns carried their class, 94 a
   plural, and the 103 n-class nouns had no row at all, so nothing said `nyumba` does not change.
2. **Nothing said how a word is read.** 218 of A1's 500 headwords hold a spelling an English reader says
   wrongly: 20 begin with an m or n that is a syllable (`mtu`, `nchi`), 28 have the ng of finger, 20 ch, 25
   sh, 11 ny, 7 an Arabic dh or gh, 41 a j, 119 two vowels together (A2 405 of 750, B1 565, B2 828, C1 794).
   No deck and no description mentioned a sound or the stress. The speaker is `sw-KE`: the device's Swahili
   voice, silent where there is none, and it reads `Word` — a stem (`-zuri`) bare, a noun without its class.
3. **The courtesies were months or years away.** `habari` was note 40 (day 8) and `jambo` 64, but
   `tafadhali` 155 (day 31), `asante` 380 (day 76), `samahani` 419, `kwa heri` 449, `shikamoo` 498 (day
   100); `hujambo` was B1's note 236 (day 298), `sijui` A2; `asante sana`, `habari gani`, `habari ya
   asubuhi`, `usiku mwema`, `jina langu ni`, `jina lako nani` and `ni saa ngapi` were in the phrases deck,
   day 1,053 at the earliest; `sijambo`, `kwa nini`, `sielewi` and `pole sana` were on no card.
4. **A1 was dealt by corpus frequency and the closed sets were scattered.** Day one was na · kwa · ni ·
   kuwa · hii. One to ten ran from note 22 (`-moja`) to 495 (`mbili`, the last but five); `ishirini` 470,
   `hamsini` 486, the other tens in B1, B2 and C1, `sifuri` B2's note 541 (day 559). The days were notes 457
   to 481; the months — which A1's own description names — were the last 150 notes of A2 (days 221 to 249).
   The pronouns: `mimi` 66, `wewe` 95, `yeye` 107, `wao` 117, `sisi` 208, `ninyi` 412. The question words:
   `nini` 28, `gani` 94, `nani` 120, `wapi` 193, `ngapi` 410, `lini` 418, `vipi` 500. The verbs were early
   (`kuwa` 4 … `kuja` 57) except `kula` 289 and `kunywa` 417.
5. **Some cards showed another word.** `kuwa`, to be, note 4: all three sentences were `wa`, "of" (`watu wa
   ajabu`); `kula`, two of three were `la`, "of". `unga`, flour, showed `kujiunga`, to join (an etymology the
   card leaves out); `amba` showed `kwamba` and `-enye` `kwenye`, both cards of their own. And note 43 was
   the verb "to begin" printed `kwanza` (Wiktionary's head; `kuanza` stands beside it in the table), with
   three sentences of `kwanza`, "first". `check-swahili.js`'s test that a verb is printed as an infinitive
   had stood inside a comment since it was written and never ran.
6. **The two directions were mostly sound; the phrases' hints were not.** A1 asks 1.6 glosses on average
   (81 notes with three or more), 3 pairs share a first gloss, none is hinted and one front names its answer
   (`shilingi`). In the phrases deck 44 notes carry the generator's `not …` label and on 37 the label prints
   a word of the card's own answer (`jina langu`: "not jina langu ni"; `kutia saini`: "not kutia sahihi").
7. **The sentences are long for a beginner and half-readable.** Six words at the median in A1 (35 at most;
   119 over ten), seven or eight above. In arrival order, a form met only if a card shows it, 44% of a
   sentence's words had been met at A1 (10 of 1,414 sentences readable whole; 30% and 0 of 147 over the
   first fifty notes), 61%, 68%, 73% and 75% at A2 to C1. Tatoeba's Swahili is 4,353 pairs; no card carries
   a sentence's id.
8. **The pace was stated nowhere.** A1 was 100 days, B1 began on day 251, C1 on 751, the phrases on 1,051:
   5,534 notes, 1,107 days, three years.
9. **The levels are cleanly cut.** No headword is a card of two decks. The phrases were one list in the
   order of their corpus counts, the 121 the corpora never use last and alphabetical; 68 of them are spelled
   entirely with words and forms an A1 card now shows.
10. **Card ids were positions**, on all six decks.

### What was built

**In the generator** (`.claude/swahili/`; every level rebuilt, and rebuilt again AFTER the record had moved
cards, over the shipped decks: all six equal to the first run):

- **A verb's row is Wiktionary's conjugation table** (`extract.verb_cell`, `build_deck.verb_cells`): the
  present for I and for he or she (`ninasoma · anasoma`), the tails the table prints for the past, future
  and perfect (`-lisoma`, `-tasoma`, `-mesoma`: nothing is composed), the negative present (`sisomi ·
  hasomi`; `si` for `kuwa`), the two commands (`soma · someni`; `njoo · njooni`). `kuwa na` shows all six
  persons, their negatives, `kuna` and `hakuna`. 1,159 verb cards on the five levels; the negative infinitive
  is gone.
- **An agreeing word's row is the five class pairs** — m-wa, m-mi, ji-ma, ki-vi, n, singular · plural
  (`sw.class_cells`). kaikki flattens the table and drops a repeated cell, so the list is rebuilt from the
  column each form stands in (`agree_t`); a cell that cannot be placed with certainty is left out. Of 1,003
  cells on the lower four levels, 415 are confirmed by Wiktionary's own form entries ("ma class (VI)
  inflected form of -angu") and none is contradicted; the rest have no form entry to check. The
  demonstratives and the numbers have a row for the first time (101 cards carry the five pairs).
- **A noun's plural is shown where it is spelled as the singular** (`nyumba`, plural `nyumba`), and a
  second plural where the dictionary lists two (`rafiki · marafiki`); a greeting shows its form "to several
  people" (`hujambo`: `hamjambo`).
- **A sentence is found only by what the card shows** (`examples.forms_of`): the entries the card shows; a
  verb's bare stem only where it is its command; never a spelling that is another card's own headword;
  the five class pairs, not the locative cells (`mwili` is "body"). `kuwa na` is found by its cells (it had
  no sentence). 43 A1 sentence fields changed, 15, 12, 11 and 3 above; the Forms field of 260, 412,
  509, 703 and 651 cards.
- **`-anza` is printed `kuanza`** (`sw.HEAD_INF`), its table's cells (built on `kwanza`) not shown. Its
  note keeps its number; the pin's key was renamed by hand, once.
- **`jina langu` is left out of the phrases** (`select.EXCLUDE`), a fragment of `jina langu ni`.
- **`swahili_level.words_below` reads the record**, so a level rebuilt alone is dealt the list it was dealt
  before a card moved out of it. `check-swahili.js` reads the pin, knows the new labels, and its
  infinitive test runs. `card.css` keeps a cell of the row whole on a phone.

**In a record** (`.claude/decks/swahili-fixes.json`, applied by `swahili-fix.js`, on the Turkish model):

- **Note ids pinned** (`swahili-ids.json`, 5,534 rows seeded from the shipped positions) before anything
  moved. Checked in a browser with the decks as shipped: a reader holding the old A1 with 120 notes studied
  in BOTH directions took the Update ("46 new cards, 283 cards corrected") and kept all 240 card ids on the
  same words with their schedules; a reader holding the old phrases with 60 notes in both directions took
  it ("1 card corrected, 17 cards dropped from the list (kept here, with their progress)") and kept all 120
  schedules, 104 ids on the same phrase and the 8 notes the file no longer lists still on the device. All
  5,534 shipped ids: 5,491 on the same word, one on the same note under its corrected headword, 41 retired
  by a move, one by the drop.
- **41 cards moved down to A1** (a move is a row, never a copy): 16 everyday formulas of the phrases deck,
  the twelve months and `sijui` and `polepole` from A2, `hujambo`, `thelathini` and `-a bluu` from B1,
  `sifuri`, four tens, `robo` and `kasoro` from B2, `themanini` from C1.
- **5 cards added to A1**, built by `inserts.py` with `build_deck.build` from Wiktionary's entries and
  Tatoeba: `-a`, `si` (its one sense printed as Wiktionary words it), `sijambo`, `-wili`, `kumi na moja`.
- **An order** (`swahili-order.json`): A1's first 120 notes by hand — greetings and answers, courtesies,
  pronouns, is and is not, a first exchange, farewells, this, that and "of", to be and to have, the
  possessives, fifteen verbs, the question words, zero to eleven, the clock, the parts of the day — then
  frequency with thirty to a thousand from note 131, the days from 151, the months from 161, the colours
  from 201; the phrases by the lowest level that spells them (68, 41, 34, 37, 15, and 72 none).
- **Five reverse-card hints** in A1 (`hujambo`, `habari gani` and `mambo`; `nzuri` and `sijambo`); a moved
  card loses the label its old deck gave it, and a hint that would print a word of the answer is refused.
- **The descriptions**: each ends with a paragraph the record recounts on every run — what moved, the
  order, the pace, what a card shows, and on A1 what is still on no card and why.

**`Swahili — Sounds and spelling`** (41 notes, one card each, card type `swsound`;
`build-swahili-sounds.js` from `swahili-sounds.json`): 26 sounds — the five vowels, the doubled vowel, the
stress, and 19 consonant spellings — each the row of the key of Wikipedia's Help:IPA/Swahili (revision
1265646459) that carries its symbol, read off the page by `sounds.py --fill` (symbol, example,
transcription, meaning, English approximation, footnote: no cell is typed); and 15 rules — no tones, the
noun classes, concord on the adjective, on "of", on this and that and on the numbers, the animate nouns, ni
and si, the subject prefix, to have, the tense markers, the negative, the short verbs, the commands, the
clock — each a quoted run of "Swahili" (1387179866), "Swahili grammar" (1387011184) or "Date and time
notation in Africa" (1339899124), with **a table of forms read off the Forms rows of the A1 cards it
names**. `sounds.py --verify` fetches the four revisions and checks all 62 cells and quotations, and was
seen to fail on an altered one. A sound's A1 examples are the first three words A1 deals that have it.

**CI**: `swahili-fix.js --check`, `swahili-order.js --check`, `build-swahili-sounds.js --check` and
`check-swahili.js` (which was in no workflow).

After it: sounds 41, A1 546, A2 736, B1 997, B2 1,493, C1 1,499, the phrases 267; 5,579 notes, 1,116 days.
`hujambo` and `sijambo` are day 1, thank you and please day 2, the pronouns days 4 and 5, my name is day 6,
the verbs days 14 to 16, zero to eleven days 18 to 20, the days of the week days 31 and 32, the months days
33 to 35. 63% of the words of A1's sentences are a headword or a form an A1 card shows (52%); in arrival
order 53% have been met (44%) and 36 of 1,472 sentences can be read whole (10 of 1,414); A2 to C1 66%, 73%,
77% and 79% (61%, 68%, 73%, 75%). Over A1's first fifty notes 27% and 3 of 98 (30% and 0 of 147): the head
is greetings, whose sentences were not chosen for it.

### What was decided against, and why

- **Composing the tensed forms** (`alisoma` from `a-` and `-lisoma`). The table gives the tail and the
  rule; the card prints the tail and the sounds deck quotes the rule. So `alikuwa` is still a form no card
  shows whole, and the 53% above counts it as unmet.
- **All six persons on every verb**, the subjunctive (`asome`) and the object markers: a row is seven
  cells, four lines on a phone. `kuwa na` alone carries six persons, and the rule card on the subject
  prefix is read off it.
- **Cards for `kwa nini`, `sielewi`, `pole sana`, `tutaonana`, pleased to meet you.** Wiktionary files the
  first as a spelling of `kwani` and has no entry with a meaning of its own for the others; a meaning is
  never typed.
- **Moving the ways of asking a price or more of the "how are you" twins** (`bei gani`, `pesa ngapi`,
  `habari yako`). Each is told from its twins by a label that names them; they stay together.
- **Fixing the phrases' 34 remaining hints that print a word of the answer.** They are written by
  `.claude/dedupe-glosses.py`, the shelf-wide pass; not this pass's file.
- **A card for two vowels being two syllables, and for the days being numbered from Saturday.** No
  sentence was found to quote in the four pages; the deck's description says so.
- **Re-ordering A2 to C1**, **shorter sentences for the head** (Tatoeba's Swahili is 4,353 pairs), and
  **subdecks for the sets** (the app deals subdecks in parallel).
- **A sentence's Tatoeba id on the card.** The generator finds sentences by rule; none is chosen by hand.

### Limits to know about

- **Not read card by card.** The 46 added and moved cards, the head, the changed A1 sentences and the
  sounds deck were; the other 5,400 are as generated, with the new cells checked by rule and 415 of them
  against Wiktionary's form entries.
- **The forms are the English Wiktionary's tables**, not checked against a second source. `-enye` and
  `-enyewe` show one cell for m-mi: the list does not carry the other.
- **`nzuri`, "I'm fine", still shows sentences of the adjective** (the same spelling), and a few of
  Tatoeba's sentences carry typos (`ua` for `au`).
- **Whether a device reads Swahili was not tested**: headless Chromium has no voices.
- **A reader who already holds A2, B1, B2, C1 or the phrases keeps the cards that moved** and meets them
  again in A1.
- **Rebuilding one level needs the levels its moved cards came from** rebuilt with it: a moved card is not
  stored in the record.
- **`inserts.py --check` and `sounds.py --verify` need the cache or the network and are not CI steps.**
- **The whole shelf is 5,579 notes: 1,116 days at the default pace, 3.1 years.**

## A word's forms are a table (2026-11-28)

On request ("table formatting should be applied to conjugations in all language collections"): every
deck's Forms row (`.uc-forms > .uc-fi > .uc-fl` + form) and the JLPT decks' Conj field (`.uc-conj > .uc-cj`)
are laid out as a two-column table — label right-aligned on the left, the form (with any transliteration)
on the right, one form a row. CSS only, no card edited: `node .claude/decks/forms-table-fix.js` appends one
marked block to every note type whose CSS styles `.uc-forms` or `.uc-cjl` (idempotent; `--check`). It uses
`display: table`, not a grid, so whatever follows the label falls into ONE cell. **After any generator
re-run, run it before `node .claude/build-lang-decks.js`, which refuses a deck that shows forms without
the block.** The catalogue `rev` now hashes the note types too, so readers who hold a deck are offered the
layout as an update ("Card layout updated" in the popup).

## A card that urges its language collection (`langPromo`, 2026-12-12, on request)

> rm-179 (Latin): "Right below the background section, also add a unique section where we promote and urge users to study the language
> collection for Latin that we have. That means one simple button they can click to add it to their home screen. And a brief paragraph explaining."

A curated card may carry the LIGHT field `langPromo: "<language>"`, a `lang` of `LANG_DECKS`. `cardLangPromoHTML` (app.js) then draws a
section directly under the Background: the language's banner colour (`COLL_THEME`), a short paragraph naming where to begin — the first script deck (an
alphabet, kana or "Sounds and spelling", `SCRIPT_DECK_RX`) and the first word deck after it, each with its own card count read off the
catalogue (never the whole collection's total, which the owner found daunting), and ONE button that adds or removes exactly the entries the Collections page's language banner adds (`langRowSpecs`,
like `data-langadd`; nothing is downloaded until the reader studies). `refreshAddButtons` keeps it in step with every other + on the page.
A language the catalogue does not carry draws nothing. Guarded by `.claude/test-rome-card-extras.js` (rm-179).

