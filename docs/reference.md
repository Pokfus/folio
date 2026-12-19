# Folio — the full project reference (the CLAUDE.md of Sep 2026)

**DO NOT READ THIS FILE WHOLE. It is about 930 KB — roughly 230,000 tokens.** It is the complete
`CLAUDE.md` as it stood on 2026-10-01, moved here verbatim when `CLAUDE.md` was cut to its rules to stop
every session paying for it on every step (on request: a Max subscription was running out in a day).
Nothing in it was deleted; it is the archive of every rule's reasoning, every bug report and every
measurement. **Grep it for the name you are about to touch** (`grep -n "cardYears" docs/reference.md`)
and read the paragraph around the hit with `sed -n`. Comments in `.claude/*.js` that say "see
CLAUDE.md" mean this file. Where `CLAUDE.md` and this file disagree, `CLAUDE.md` wins.

---

## Phase 5 (Oct 2026) — READ BEFORE TRUSTING ANY ENTRY BELOW THAT NAMES THE v1 ATLAS

Atlas v2 Phase 5 made `#map` the v2 Atlas and deleted v1 (`docs/atlas-v2-phase5-plan.md`; `docs/atlas.md` is the living description; `docs/atlas-v1-archive.md` is v1's own doc). The entries below are the
archive of why, and **none of the following exists any more**: `PAGES.map`'s v1 closure, `startCardGlobeV1`, `atlasRegister` / `atlasRegisterAll` / `atlasUnlocks` / `atlasCollections` / `atlasNameFits`
(Find it's pool builder `finditRegister` in `atlas/atlas-windows.js` is the one survivor, moved), the map editor and `ADMIN_EDITS.timeline`, `world.js`, `timeline.js`, `polities.js`, `country-series.js`,
`fronts.js`, `country-years.js`, `admin1.js`, `ranges.js`, `forests.js`, `uk.js`, `water.js`, `cities.js`, `lakes.js`, `heightmap*.js`, `us-states.js`, `china-provinces.js`, `russia-subjects.js`,
`world-capitals.js`, `us-cities.js`, `state-capitals.js`, `coast/`, their `build-*.js`, and the suites `test-personal-atlas.js`, `test-atlas-places.js`, `test-polities.js`, `test-engine-switch.js` (each assertion's
successor: `docs/atlas-v2-phase5-plan.md` §8). Where an entry says "re-run `test-personal-atlas.js`" read `test-atlas-study.js` + `test-study.js`; "re-run `test-polities.js`" read `test-peoples.js` + `test-war-sides.js` +
`check-history.js`; "re-run the three window suites with `FOLIO_ENGINE=v1`" read `test-window-fallbacks.js`. The git history keeps every deleted file (`git show f7aca62:<path>`).

**The cards' old `locator` and `war` fields stay; a map card's `map.key` is retired** (decision of 2026-10-15, amended 2026-11-15 — the later phase). `locator` and `war` are the card windows' drawing and question spec, not v1 leftovers, and the Atlas v2 `places` ids are a second field beside them. A map card's `key` WAS a second copy of its `places` (card-faces.js's entity id is the registry id), so `migrate-places.js --finish` drops it and the windows read the places through the join (`cardMapKeys`); `layer`, `dot` and `zoom` stay. `docs/map-cards.md` "The key is the card's places" has the rule and the reasons. Where an entry below says a field is "v1's", read "the windows' spec"; where it says a map card's `key`, read "its keys" (authored, or its places').

---

## (Original title: Folio — project guide for Claude Code)

Folio is a study companion for Chinese history: an Anki-style flashcard site with spaced
repetition, daily games, a glossary, a whiteboard, an admin editor, and an interactive globe.
It is a plain static website — open `index.html` and it runs.

## Golden rules (read first)

- **Zero dependencies, vanilla JS, no build step.** No frameworks, bundlers, npm packages, or
  CDN `<script>`s in the site itself. It must keep working by opening `index.html` directly.
  **Loosened once, Oct 2026 — "Vendored libraries", below:** a permissively licensed library may now be
  copied into `vendor/` as a plain file; everything else in this bullet still stands.

  ### Vendored libraries (Oct 2026, on request)

  The rule above was never about libraries as such. It exists for two properties, and both survive a
  library that lives in the repo as an ordinary file:
  **the site is safe** — no reader's browser ever runs code fetched from a third party's server, so a
  CDN outage, a blocked host or a compromised package cannot touch folio.study, and `script-src 'self'` in
  `_headers` stays exactly as it is; and **the site is simple to work on** — there is no toolchain, so a
  cloud session edits a file, opens `index.html` and the change is there, with nothing to install, build or
  keep updated. A framework, a bundler or an npm install breaks the second property; a CDN tag breaks the
  first. A file copied into `vendor/` breaks neither, and it is the honest answer to a problem such as the
  Atlas's shared-edge border topology or spherical projection maths, which took months to half-solve by
  hand and which small, well-tested libraries (TopoJSON, d3-geo and the like) solve outright.
  What is allowed: a small library under MIT, BSD, ISC or Apache-2.0, copied in as a plain, unminified (or
  source-mapped) JS file, loaded like any other script — lazily through `DATA_BUNDLES` / `ensureData`
  unless a reader needs it at boot — with its licence text in `vendor/<name>.LICENSE` and a row in
  `vendor/README.md` naming the version, the upstream URL, the licence and the reason, and the PR that
  adds it saying why a hand-written alternative was the wrong call.
  What is still forbidden, and why: GPL, LGPL and AGPL (a copyleft licence shipped to the browser can be
  read as reaching the site's own code), non-commercial and share-alike licences (Folio may sell premium
  accounts; the same rule the Atlas borders audit applies to data), minified-only files (unreadable in a
  PR, and unauditable), remote or CDN scripts, `node_modules` or a `package.json` in the site, any
  framework, any build step for the app, inline scripts and `eval`. The CSP must never be relaxed for a
  library; a library that needs it is the wrong library.
  **The offline generators are a different matter.** `.claude/build-*.js` and the other helpers produce
  DATA FILES; whatever they use to do so never reaches a reader. They may use any Node library, installed
  outside the repo (`$SCRATCH` locally, `$RUNNER_TEMP` in CI) and reached through `NODE_PATH`, exactly as
  Playwright already is — see "Testing". Prefer doing geometry, topology, simplification, tiling and
  indexing there, once, over doing it in the browser on every visit.
- **Touch only what the task needs.** Don't reformat, rename, or "tidy" files that aren't part of
  the request. Prefer small, surgical diffs over rewrites.
- **Verify before declaring done.** After a change, reload in the browser and confirm there are no
  new console errors. For visual/UI work, it isn't finished until it's been looked at on the page.
- **Never fabricate card or glossary content.** This is a study tool — historical accuracy
  matters. If unsure about a fact, say so; don't invent dates, names, or definitions.
- **Be honest about scope and tradeoffs.** Flag limitations and judgment calls plainly rather than
  papering over them.
- **Bump the version with it.** `window.FOLIO_VERSION = { v, released }` at the top of `changelog.js` is printed
  very small in the top-left corner of the home page, and it is the reader's answer to "which Folio am I
  looking at?" — so it must be bumped **in the same commit as the changelog line**, on every merge to main.
  `v` is MAJOR.MINOR: the minor goes up by one per release, the major only when a whole new area of the site
  lands (the Library would have been one). **`released` IS CAPTURED, NEVER COMPOSED — read it off the clock
  with `date -u "+%Y-%m-%dT%H:%MZ"`.** It is an ISO instant in UTC and must be the real moment the work was
  finished; the page prints it in the READER's own clock, so a stamp that is really a local time with a `Z`
  on the end is shown shifted by the writer's own offset — which is how a release made at half past nine in
  the morning came to be announced at half past eleven, and one made just before noon as an afternoon
  (reported Aug 2026). An explicit offset is equally safe (`2026-08-10T11:24+02:00`); what is never safe is
  typing the hour on your own clock and calling it UTC, and a placeholder rounded to midnight is wrong in
  every timezone at once. It lives in `changelog.js` rather than app.js precisely so that
  bumping it and writing the day's line are one file open and two edits, and the two can never come to
  disagree about what shipped when. It is **not** sw.js's `VERSION`, which is a cache generation — bumping
  that one throws every cached file away and costs each reader ~1.4 MB, so the two are counted separately and
  a release does not touch it.
- **Keep the changelog current.** Whenever a user-requested change ships to the live site (committed/pushed),
  append a one-line plain-English summary to TODAY's entry in `changelog.js` (create the day if missing; newest
  day first). Reader-facing wording — what changed for the user, not how. **Card/glossary content changes are
  summarized by count + deck only, never naming specific cards or terms** (e.g. "Three new cards in the Western
  Zhou deck"). **One line per kind of change per day** — if the day already has a "N new cards" or "N more
  glossary terms" line, RAISE ITS COUNT and fold in the new subject rather than adding a second line. The same
  holds for **"now in your language" lines**: a day gets ONE localisation line per area (the daily games, the
  Atlas, the site chrome), extended as more of that area lands. The Mission page renders it.
  **A COMMUNITY DECK IS NOT A CHANGE TO FOLIO AND DOES NOT GO IN IT** (on request, 2026-08-10). The changelog
  is Folio's own record; the decks under `decks/` are USER-UPLOADED content that nothing on the site links to
  or serves, so announcing one there posts it as though it were official. What DOES belong is a change to the
  APP that a deck happened to force — the import caps have been raised twice by decks that would not fit —
  worded as a fact about deck files rather than about any deck. The same test settles a fault found in a deck
  FILE: a card-id collision between two of them was a bug in the generator's output, not in Folio, and gets no
  line.
  **ONE SENTENCE PER ITEM, AND ONE SENTENCE PER DAY TITLE** (Aug 2026, on request, after a reader met this
  page on a phone). **Aim for about 120 characters and treat 200 as the ceiling**; a line that wants a second
  sentence wants to be two items, or to be shorter. The counts and the finding belong here; the per-card
  detail belongs in the batch log in `docs/`.
  **A DAY TITLE IS AT MOST 72 CHARACTERS, and that is a rule with a checker.** **Enforced by rule 5 of
  `check-style.js`**, over `changelog.js`, REPORT-ONLY and deliberately absent from `--fix`: shortening a
  title is a judgement about which of the day's changes LED, which is the one thing a regex cannot make, and a
  truncated title is a sentence fragment rather than a heading. **Name the day's leading change and stop**;
  the rest of the day is the list underneath.
  **An item is rendered as HTML, not escaped** (through `sanitizeHTML`), so `<b>` and `<i>` work and bold
  marks the thing that changed.
  **ENGLISH ONLY (Aug 2026, on request): a new line does NOT need its nine translations.** The site ships
  in English while the work is on making the English as good as it can be — see the `MULTILANG` bullet
  under "How the app is wired". Write the line, ship it, move on. **THERE IS NOTHING LEFT TO RETIRE
  EITHER** (Sep 2026): the translated chrome rows lived in `i18n/ui-<lang>.js`, and that file and the
  whole `i18n/` directory are deleted, so rewording or merging a line no longer strands a row in nine
  files. The rule that survives, for a revival: a translation must NOT go inline into `changelog.js`,
  which is in the eager load path — the `quotes.js` mistake, 27 KB → 312 KB for every visitor.
  The changelog **dates follow the site language** (`fmtDay` → `dayLocale()`, en-GB for English), not the
  browser's.
  **📖 `docs/changelog-and-version.md` — READ BEFORE CHANGING HOW THE CHANGELOG OR THE VERSION LINE WORKS.**
  Why each rule above exists: the days that carried the same kind of entry two to seven times over, the
  1,216-character item and the 300-character day title that forced the one-sentence rule and what the whole-file
  cut cost (127 KB → 54 KB, on the eager path), the measured band the 72-character ceiling was set from, the two
  Spanish-deck lines written and removed the same day, and the escaped tags a reader reported as "bold text
  doesn't display properly".

## File map

**Only the study-critical files load eagerly**, in this order — it is significant:
`data.js → truefalse.js → quotes.js → whatyear.js → changelog.js → mission.js → glossary.js →
artefacts.js → lang-decks.js → app.js`.
**HOW BIG THAT PATH IS, RUN `node .claude/check-sizes.js` — DO NOT QUOTE A FIGURE HERE.** This paragraph
used to state one, with "re-measure it rather than quoting it" written beside it, and it drifted to being
**four times understated** anyway (it said 5.90 MB raw / 1.65 MB gzipped against a real 8.80 / 2.45, and
called `app.js` "~684 KB" against a real 2.58 MB). **A warning cannot measure**, and a figure that is
quietly four times wrong is worse than no figure, because it is what a decision about whether a change is
affordable rests on. The script reads the path OUT OF `index.html` rather than from a list, prints the
per-file raw and gzipped sizes and the totals, and breaks `glossary.js` and `data.js` down by global — so
the answer to "what is the largest remaining lazy-load candidate?" is a command rather than a claim.
What is worth stating, because it is a RULE rather than a number: **a picture is a LINK, never an upload**,
exactly as an artefact's is, so an illustration costs a few hundred bytes of metadata here and the file
itself is fetched only by a reader who reaches the card.
**THE CARD TRANSLATIONS WERE REMOVED ON 2026-08-08, on request** — the `i18n` blocks of 89 cards, which
`MULTILANG = false` meant no reader could reach: the `quotes.js` mistake (27 KB → 312 KB for every visitor)
at seven times the scale. **Nothing re-adds a translation by accident**: `add-card.js` and `add-glossary.js`
now DROP a supplied `i18n` / `translations` block with a warning, and `test-i18n-lang.js` fails if any card
carries one or any `i18n/gloss-<lang>.js` reappears.
`i18n/gloss-<lang>.js` reappears.

**Everything else is LAZY**, injected on demand by `DATA_BUNDLES` / `ensureData(name)` in app.js (see the
"Lazy data bundles" bullet under "How the app is wired"). Before this split every visitor downloaded ~11.3 MB
of blocking JS to flip a card; the Atlas layers and the translation tables are ~9.9 MB of that.

| bundle | files | loaded when |
|---|---|---|
| `world` | `world.js` | the Atlas mounts; the home page's mini globe (at idle); the Settings home picker |
| `atlas` | `uk` `lakes` `rivers` `water` `cities` `timeline` `countries` `country-stats` `country-spans` `country-years` `country-sources` | the Atlas mounts |
| `usstates` | `us-states.js` `us-cities.js` `lakes.js` `rivers.js` | a MAP CARD is rendered (the Geography collection). Deliberately its own bundle rather than part of `atlas`: the Atlas never draws states, and a geography card never needs the timeline, the era maps or the city index — folding them together would make each pay the other's ~9.9 MB / 600 KB for nothing. **`lakes.js` rides here because `world.js` has NO LAKE HOLES** — the Great Lakes sit inside the USA polygon, so a card map drew five inland seas as grey fields with an outline round each; it is listed in `atlas` too, which is harmless because `lakes.js` ASSIGNS `window.LAKES` rather than pushing onto a queue. **The card map STROKES a lake shore where the Atlas does not**, in the world layer's own coast ink: on a world globe a lake is a small blue mark, on a card zoomed to one state a Great Lake is half the window, and an unstroked shore beside a stroked ocean coast reads as two kinds of edge on one map |
| `river_italy` / `river_greece` | `rivers/<region>.js` | warmed at IDLE by a LOCATOR window in the Rome or Greece collection, never awaited (China has no river file) |
| `coast_italy` / `coast_greece` / `coast_china` / `coast_russia` / `coast_usa` | `coast/<region>.js` | warmed at IDLE and never awaited: by a LOCATOR window of the collection that frames it (Rome, Greece, China, Russia), and — since Sep 2026 — by a MAP CARD whose layer names a frame (`CMAP_LAYER_HIRES`: the China and United States geography collections) |
| `worldcaps` | `world-capitals.js` | a map card asks for a DOT on the `world` layer (a capital card in the world collection). Its own bundle, and fetched only when a card carries `map.dot`: the shapes are `world`'s, which every map window already loads for the coastline under it, and a locator card reads those shapes and never this table |
| `glossExtra` | `glossary-extra.js` | **warmed at IDLE after boot**, and awaited by `openGlossWin` for a reader who beats the warm. The glossary's CITATIONS and ILLUSTRATIONS — 54% of `glossary.js`, and nothing reads either until a popup opens |
| `glossWiki` | `glossary-wiki.js` | **warmed at IDLE after boot** beside `glossExtra`; asked for by `openGlossWin` when a popup beats the warm. Which glossary terms have a dedicated Wikipedia article, for the "Learn more" tile at a popup's foot (`glossWikiHTML`, Nov 2026): exceptions only (`no`, `alt`), generated by `.claude/gloss-wiki.js` from its ledger `.claude/gloss-wiki.json` — after adding terms other than through `add-glossary.js`, run `NODE_USE_ENV_PROXY=1 node .claude/gloss-wiki.js`; `--check` lists any term not yet decided. **Re-run after touching `glossWikiHTML` / `.learn-more-gloss`: `test-gloss-image.js`.** |
| `artefactExtra` | `artefacts-extra.js` | **warmed at IDLE after boot**, and awaited by the chest reveal, the Reliquary, a friend's collection and Admin → Artefacts. An artefact's DESCRIPTION, CITATIONS and PICTURE — **94% of `artefacts.js`** (237 KB of 251), and nothing reads any of them until a chest opens |
| `uiI18n:<lang>` | `i18n/ui-<lang>.js` | the site language isn't English |
| ~~`glossI18n:<lang>`~~ | *(removed 2026-08-08)* | the glossary translations were deleted on request; `loadLangData` no longer asks for this bundle, and the registration in `langBundle` is inert |
| `gamesI18n:<lang>` | `i18n/games-<lang>.js` | ditto (the True-or-False / Who-said-it pools) |
| `placeI18n:<lang>` | `i18n/places-<lang>.js` | ditto (country / territory / capital names on the globe) |
| `book:<id>` | `books/<id>.js` | that book is opened in the Library (never on the shelf — see the Library bullet) |
| `bookOrig:<id>` | `books/<id>.<lang>.js` | the reader asks for that book's ORIGINAL language (never before) |

(`heightmap.js` + `heightmap-ultra.js` are lazy too, but on their own older path — `loadHeightmapLevel`, keyed off
the Heightmap legend toggle / zoom, not `DATA_BUNDLES`.
`ranges.js` + `admin1.js` — the removed Mountains / Divisions layers — are **never loaded**; app.js reads
`window.RANGES`/`window.ADMIN1` with empty-fallbacks, so the files stay on disk for a future revival.)

- `index.html` — app shell. `<main class="stage"><div id="view"></div></main>`, and two things added for
  accessibility in Aug 2026: a **`.skip-link`** as the document's first element (positioned off screen until
  it takes focus, never `display:none`, which would take it out of the tab order and defeat the point of it)
  so a keyboard reader can pass the eight nav buttons in one press; and the **`#toast` live region declared
  in the markup** rather than created on the first message — a region announced at the moment it is inserted
  is one the screen reader has not been watching, and the announcement is lost. Also the static
  `<title>`/description/OG baseline (link-preview crawlers don't run JS) and the `<link rel="manifest">`.
- `books/<id>.js` — one **Library book**'s text:
  `window.FOLIO_BOOKS_IN.push({ id, intro, chapters:[{ n, p, t, html, notes }] })`. **Lazy**
  (bundle `book:<id>`), **generated — never hand-edited** (see `.claude/fetch-book.js`), and it
  pushes onto a QUEUE rather than assigning a global, for the reason the i18n files do. `intro` is
  the book's own front matter (chapter 0). **Currently forty-nine books.**
  · **`count` and `total` are different figures and both are kept**: what Folio holds against what
    the work contains. They part company the moment a book arrives in instalments, or where a
    translator stopped short of his original.
  · **A book's front matter states its own limitations** — what the edition leaves out, whose text
    each column is, and the ground its copyright is expired on. Write that prose in the importer's
    `about`, never into the generated file.
  · **📖 `docs/library-books.md` — READ BEFORE ADDING OR RE-IMPORTING A BOOK.** Per-book findings for
    all 48: how each edition marks its divisions, what pairs and what does not, what was left behind,
    and the licence ground it is shelved on.
- `books/<id>.<lang>.js` — the same book in the language it was WRITTEN in
  (`window.FOLIO_BOOK_ORIG_IN.push({ id, lang, langName, edition, rights, sourceName, sourceUrl, chapters:[{ n, html }] })`).
  Its own **lazy** bundle (`bookOrig:<id>`), generated by the same importer, never hand-edited.
  **Currently thirty-three originals**; fifteen books have none.
  · **THE ONE QUESTION THAT DECIDES WHETHER A BOOK CAN HAVE AN ORIGINAL** is not "does a text of it
    exist?" but **"does that text say which section each passage is?"** — app.js pairs the two columns
    on the section NUMBER, never on paragraph or list order. The number need not be the unit the
    edition is DIVIDED into, nor an integer (a Bekker page is `1094a`).
  · **AND THE TWO COLUMNS MUST BE ON ONE SCALE, which is a second question and cost Thucydides three
    weeks** (Sep 2026, batch E44). Where a number is not one to sort on, the importer writes an
    explicit `data-n` sort key beside the figure it prints, and app.js pairs on
    `parseInt(data-n ?? text)` — so a book whose two columns are written by DIFFERENT extractors can
    have each side locally correct and share no key at all: the English offered 1..146 against the
    Greek's 100..14600 and 1,819 sections drew beside an empty cell. **A CHECK THAT COMPARES THE
    PRINTED LABEL CANNOT SEE THIS**, both columns printing "34", which is what the importer's own
    reconciliation did. `node .claude/check-pairing.js` asks it of the whole shelf in app.js's terms.
  · **And ask what the TRANSLATION is a translation OF** before assuming an original can be found: a
    composite of three traditions faces nothing. **And what a medieval original's EDITOR died** — a
    constituted text is a modern work with a modern copyright.
  · A book with no `origLang` simply shows no original-language control, so deleting an `original`
    block and its `origLang` removes that column and leaves the English untouched.
  · **AND A BOOK CAN GAIN ONE LATER, WHICH PLATO'S REPUBLIC DID IN SEP 2026 AND IS WORTH KNOWING
    BEFORE WRITING OFF ANOTHER.** It shipped in Jowett with a long note explaining that it could have
    no Greek column, and every word of that note was true of THAT PRINTING: the Colonial Press Jowett
    states no Stephanus numbers anywhere. What had been written off with it was the TRANSLATOR — the
    obvious answer, Shorey's Loeb, was recorded as "still in copyright" on a date that had already
    passed. **A licence blocker is a fact with an expiry date on it, so re-derive it rather than
    reading it back**: Shorey died in 1934, so the translation has been public domain in
    life-plus-seventy countries since 2005 and its first volume cleared in the United States on
    1 January 2026. Rebuilt on Shorey against Burnet, the book pairs **278 of 278** sections with
    nothing on either side unmatched.
  · **📖 `docs/library-books.md`** carries every original's own entry and the sixteen refusals, each
    with the reason it answers no.
- `.claude/fetch-book.js` — the importer that writes those files, from Wikisource, Perseus TEI and
  Project Gutenberg. Standalone Node helper, zero deps, resumable (per-chapter cache in
  `.claude/book-cache/`, gitignored), safe to re-run:
  `node .claude/fetch-book.js seneca-letters [--from=N] [--to=N] [--force] [--only-original] [--skip-original]`.
  Not part of the site.
  · **Adding a book = an entry in its `BOOKS` table, a matching one in app.js's eager `BOOKS`
    registry, and a row in `BOOK_AUTHOR_COLOR` if the author is new to the shelf.** A book with only
    one of the first two either never appears on the shelf or appears and cannot be opened; with no
    colour row it falls through to the generic indigo.
  · **The entry says HOW THE EDITION IS SET, not just where it is** — `sections`, `layout`, `body`,
    `dropHeads`, `glyphs` and the rest are declared PER BOOK precisely so a rule written for one
    cannot re-set another. **Twenty-seven layouts** exist; reach for a **hook** before a layout.
  · **`--force` re-runs the EXTRACTOR** (the cache holds extracted prose, not the fetched page). The
    chapter titles and volume divisions are re-derived on every run, so re-titling costs no refetch.
  · **MARKUP THE SOURCE ESCAPED IS DROPPED AT THE WRITE, AND THE EDITOR'S ANGLE BRACKET IS NOT**
    (`dropEscapedTags`), a critical text supplying words the manuscripts lack INSIDE angle brackets.
    The rule is three narrow tests — a CLOSING tag, an ATTRIBUTE, a DECLARED extension-tag name — and
    nothing else. It runs in `writeEnglish`/`writeOriginal` and NOT in `stripTags`, which 21 call sites
    make look like the one choke point and which the Rigveda's own flattener bypasses; `book-audit.js`
    carries the same three tests over the shipped shelf.
  · **AN ORIGINAL-LANGUAGE COLUMN HAS ITS OWN CORRECTION TABLE, `O.reFixes`** — declared rows and
    nothing else, applied in `writeOriginal`. `BOOK.reFixes` is English and drags a romanisation pass
    and a glyph table with it through `correctRaw`, which is why the original branches never called it.
  · **AN ORIGINAL-LANGUAGE COLUMN CARRIES NO FOOTNOTE MARKER, BECAUSE IT CARRIES NO NOTES.** The
    reader has one fold and gives it to the translation, so `writeOriginal` drops an original's notes
    and strips their markers; `book-audit.js` checks it, on the original side only.
  · **AND THE MIRROR OF THAT: A NOTE THE FOLD CARRIES THAT NO MARKER POINTS AT.** `teiSectionProse`
    lifts a note out where it stands and then keeps only what is inside a `<p>`, so a note standing
    OUTSIDE one keeps its text and loses its marker. The rule reads `type` as it already reads `place`,
    and such a note is deliberately NOT dropped, since dropping loses editorial text the reader has.
    `teiSections` warns on any note whose marker did not survive, and `book-audit.js` asks it of the
    whole shelf.
  · **A BOOK'S FRONT MATTER COUNTS THINGS, AND A REPAIR DOES NOT TRAVEL TO IT.** **When a batch changes
    what a book HOLDS, grep that book's `about` for the figure**, as a card correction is grepped
    through to its date line. `node .claude/check-counts.js` is the proxy — report-only, the NEAR MISS
    being the signal, a count under 40 untested and the legitimate misses declared with reasons — and
    its own header states the three things it cannot see.
  · **A CORPUS-INTERNAL SPLIT TEST CANNOT FIND A RUN-TOGETHER WHOSE HALVES ARE RARE, AND LATIN'S OWN
    MORPHOLOGY DROWNS IT.** A bare test returns 525 useless candidates; **excluding a split whose LEFT
    half is a prefix or whose RIGHT half is a bound ending takes it to 145**, at which size every one
    can be read. A run-together with a CRUX between the words cannot be expressed in `lostSpaces`
    (letters-only keys) and goes to `O.reFixes`.
  · **A CRUX IS NOT OCR DAMAGE, AND A BOOK MUST SAY WHAT ITS MARKS MEAN.** The mask is BY SHAPE — a
    crux wraps whole words between a tilde pair, where real damage sits INSIDE a word. **A scanner
    whose findings nobody reads has stopped working.**
  · **…AND `book-audit.js` REPORTS ONLY WHAT NOBODY HAS JUDGED YET.** A judged finding is DECLARED in
    `ADJUDICATED` with the reason beside it, and **a row matches only when the book, the check AND the
    matched text all agree** (`check-citations.js`'s `CROSSREF_WRONG` rule), so a new artefact in the
    same book still reports. **Before adding a check, ask whether its subject can reach a reader at
    all** — the doubled-space check was retired outright because book prose is HTML and HTML collapses
    a run of spaces, so the thing it named was invisible to every reader; `&nbsp;` runs can reach one.
  · **AND THE OTHER KIND OF CLAIM IT MAKES — WHAT IS WRONG WITH THE BOOK — HAS NO CHECK AT ALL.** A
    count can be compared to the file; a sentence saying an edition leaves lines out cannot. All 106
    such sentences across the 48 books were read and 105 hold. **Write what a reader would SEE**, and
    reserve "stands empty in the other column" for the books that really do draw one side blank.
  · **ONE TEI MARK MAY BE DOING TWO JOBS, AND A RULE THAT KEEPS BOTH PRINTS THE APPARATUS AS THE
    AUTHOR'S WORDS.** `<add>` is the editor's supplement and is KEPT; where an edition also uses it for
    a MARGINAL REFERENCE, **the discriminator is a digit and it is measured** — a supplement is words.
    Those are DROPPED rather than set apart, because a margin is not a place Folio's reader has.
  · **A SWEEP KEYED ON A PAGE NUMBER IS KEYED ON THE WORST-READ PART OF THE PAGE** — the number is
    small isolated type at the outer margin while the title beside it comes through readable every
    time. Widen on the NUMBER's shape, measured over the whole book, with the proviso that the number
    really contain a digit, **or `CHAPTER I.` is read as a head and the chapter markers are deleted**.
    **AND THE OBVIOUS GENERALISATION DOES NOT WORK**: **a plate caption is a distinctive phrase; a
    chapter title is made of the words its chapter is about.** Removing a head also leaves the PAGE
    BREAK it sat in, which still splits the sentence in two.
  · **SEARCH FOR ANOTHER SCAN BEFORE DECIDING A BOOK CANNOT BE CHECKED.** `node
    .claude/witness-check.js` is that comparison — each token looked up by the three words either side,
    and only a position both witnesses resolve, agree on and differ from us at is reported. **A GLOBAL
    DIFF IS USELESS HERE**, three OCRs of one printing disagreeing in thousands of places; **FILTER TO
    WHAT THE BOOK SHIPS**; and **A WITNESS IS A QUESTION, NOT A VERDICT** — a 2-to-1 majority is not
    enough to change a reading that is right either way.
  · **…AND WHERE THERE IS ONLY ONE SCAN, THE PAGE IMAGE IS STILL A WITNESS** (Sep 2026, batch E44).
    Six candidates were carried as unfixable across five batches on the sentence *a book with no
    printed witness reachable contributes findings rather than fixes* — which is true about a text
    layer and false about a book. **The OCR is the thing being checked**; the photograph beside it is
    the evidence, one request away at
    `archive.org/download/<id>/page/n<leaf>_w1600.jpg`, with the leaf number from the item's own
    search-inside endpoint (`<server>/fulltext/inside.php?item_id=&doc=&path=&q=`). **And a candidate
    carries its own wrong answer**: `jade graps` had been read four times as *grapes* and the page
    prints **grass**, the printing's double s taken for `ps`. Read the leaf before reasoning about it.
  · **AND WHERE IN THE CHAIN A ROW RUNS DECIDES HOW TO WRITE IT.** `correctRaw` is
    `applyRoman(applyReFixes(applyFixes(applyGlyphs(…))))`, so a `fixes` row has already fired by the
    time a `reFixes` row sees the text, and a book whose corrections run on the RAW sees words carrying
    double spaces and breaking across lines. **Draft against the text the row will actually see**; the
    importer's dead-row report is what tells you when you have not.
  · **A CHANGE TO A SHARED EXTRACTOR MUST BE PROVED INERT ON ITS SIBLINGS, BYTE-FOR-BYTE** — re-run
    every other book on that path and diff the generated files. That check has twice found a live
    fault in a book nobody was editing. **`teiInline` is the widest of those paths — 17 books, 34
    generated files.**
  · **📖 `docs/library-importer.md` — READ BEFORE ADDING A BOOK OR TOUCHING ANY EXTRACTOR.** The 22
    layouts, the five Wikisource extraction faults, the per-book options, and — moved out of here —
    the batch account of E48–E56 behind every rule above: what each fault looked like on the page, the
    measurements that settled each discriminator, and the generalisations that were tried and do not
    work.
- `styles.css` — editorial design system; themes via CSS custom properties (`THEMES` in app.js —
  folio, synth, arcade, academy, marble, gazette, and the GEMSTONES added Sep 2026 on request: diamond,
  ruby, jade, emerald, amber, amethyst, aquamarine, bloodstone, carnelian. This line said 8 for months,
  then 6, then 16, so **read `THEMES` rather than quoting a count**; `check-claims.js` measures it).
  **THE DEFAULT THEME IS NOT IN THAT BLOCK.** `folio` has no `body[data-theme="folio"]` token set: its
  palette IS `:root` / `body.night` at the TOP of styles.css, and only its signature treatments are
  keyed by the attribute. **OPALITE WAS PROMOTED INTO IT AND RENAMED FOLIO (Sep 2026, on request:
  "replace the default Folio theme with the Opalite theme, which should be renamed to Folio")**, so the
  old warm-paper-and-vermilion default is gone, the stone is no longer one of the ten, and **nothing
  migrates** — `applyTheme` whitelists against `THEMES`, so a reader wearing `opalite` falls through to
  `folio` and sees what they saw before, and a stale `opalite` in their owned-themes register is inert.
  Three things that move with a default and are easy to miss, all of them silent when missed:
  · **`:root` CARRIES TOKENS NO THEME BLOCK DOES** — `--ink-quiet`, `--newterm`, `--admin`, `--han`, the
    shadows, the bar heights — so a palette swap has to re-solve the ones derived from the ink rather
    than copy a theme block over the top of it.
  · **`body.hc`'s ROW IS THE DEFAULT'S OWN SOLVED VALUES, APPLIED TO EVERY THEME.** Left alone across
    this swap it would have gone on imposing the old warm greys and golds on a cool palette, and its
    `--zh` would have been BELOW the base red — a high-contrast mode that lowers contrast. Re-solve it
    with the default.
  · **THE PALETTE IS STATED OUTSIDE THE STYLESHEET IN FIVE PLACES, AND THIS LINE SAID TWO** — which is
    not a miscount but a prediction that came true. Two are in `index.html`: the `theme-color` metas
    (the browser's own chrome) and the inline SVG favicon. The other three are **`icon.svg`,
    `icon-maskable.svg` and `manifest.json`'s `background_color`/`theme_color`**, and all three were
    still carrying the RETIRED warm-paper default (`#F6F5F1` paper, `#C8453C` vermilion) for weeks after
    the swap, so an installed reader's app icon and splash screen were the old theme's while the site
    inside them was the opal's. Nothing is reachable from a CSS variable and nothing fails loudly: an
    icon is not rendered by the page that would contradict it, so the only way this is ever caught is by
    somebody opening the files. **Grep the retired hexes after any palette change**, and treat the icon
    and the manifest as part of the palette rather than as assets.
  **THE GEMSTONE BLOCK IS AT THE FOOT OF `styles.css` AND CARRIES ITS OWN REASONING** — how each stone
  was read, since "inspired by the gemstone" is a judgement the next session should not have to re-make.
  Two rules from building them. **A THEME ADDS NO WEBFONT**: there is one `@import` for the whole site
  and every visitor pays for it whatever theme they wear, so they are set in the twenty families
  already loaded. And **A NEW THEME MUST OVERRIDE `.collection-deco`** — the base rule washes a
  collection banner in its own hue at 46–76%, which every other theme overrides, and a theme that falls
  through to it gets banners whose quiet text is unreadable. Emerald shipped that way for an hour.
  **All theme color variables are hex** (e.g. `--ink:#1D1B29`) so the canvas globe can parse and
  blend them — keep them hex, not `rgb()`/`hsl()`.
  **AND THE DEFAULT'S RED IS A MEASURED FLOOR, NOT A TASTE** (Sep 2026, on request: "red text should
  have a deeper red color so there's more contrast"). `--zh` is the answer term on every card, every
  footnote marker and every citation mark, so it is the one accent that is running text. The opal's own
  milky pink was 2.98:1 on `--card` and 2.52 on `--paper-2`; the shipped `#AE3350` is the same hue
  walked down to **6.10 / 5.76 / 5.17** on card, paper and paper-2, against the retired vermilion's
  4.73 / 4.47 / 4.00. **At night the rule runs the other way** — reversed out of a dark card the pink
  already measured 8.79, so what it lacked was hue rather than depth, and `#EFA8B8` is redder at 8.89.
  **Keep any replacement above 4.5 on `--paper-2`, the darkest of the three papers.**
- `app.js` — all logic, written as a single IIFE (**it is the biggest file on the eager path; run
  `node .claude/check-sizes.js` for its size rather than quoting one here**). Hash-based routing via the `PAGES`
  map. No ES modules.
- `manifest.json` + `icon.svg` + `icon-maskable.svg` + `sw.js` — the PWA. See the "PWA" bullet below.
  The icon is an **open folio** — two leaves sagging into a central gutter, swept through the site's own
  indigo, teal and rose in spectrum order, on the default theme's signature gradient. It replaced a
  vermilion disc centred on warm paper (Sep 2026, on request), which was **the Japanese flag** and was
  in the pre-Opalite palette besides. Two things to know before editing either file: **an XML comment
  may not contain a double hyphen**, so the CSS token names cannot be written with their leading `--`
  (an icon that fails to parse is a broken-image glyph in the tab, reported by nothing); and the
  **maskable variant scales the same paths by a TRANSFORM** rather than restating them, so edit
  `icon.svg` and the change carries.
- `_headers` — Cloudflare Pages response headers: the **Content-Security-Policy** (plus nosniff /
  Referrer-Policy / Permissions-Policy). Verified against every route with 0 violations. `script-src 'self'`
  holds only because index.html has **no inline `<script>`** and app.js uses neither `eval` nor `new Function`
  — adding either would need the policy weakened, so don't. `style-src` needs `'unsafe-inline'` (app.js sets
  inline style attributes everywhere) and `fonts.googleapis.com` (styles.css `@import`s it); `img-src` needs
  `data:` (heightmap PNGs, avatars) and `blob:` (the avatar upload preview); **`media-src` allows `https:`**
  (linked card/glossary videos) and **`frame-src` allows exactly `youtube-nocookie.com` + `player.vimeo.com`**
  — nothing else may ever be framed. Headers only apply over HTTP, so
  opening index.html from `file://` is unaffected. If it ever breaks the live site, rename the header to
  `Content-Security-Policy-Report-Only` — violations keep showing in devtools without blocking anything.
- `docs/citation-plan.md` — the batch plan for **citing the 109 prehistory cards** (the bar a source must
  clear, the per-card workflow, how translations are staged, and the batches with their source spines).
  Not part of the site. **The bar is at least 5 citations per card** (`SRC_TARGET` in app.js; raised from
  2–4 on 2026-07-31) — **all 109 were there, with nothing blocked and nothing left to find**; batches 0–26 are complete.
  **That deck no longer exists**: World History was replanned on 2026-08-04 and 89 of those 109 were renumbered
  while 20 were retired, so the live figure is 89 cards all at the bar (plus Greece), and this file's `wh-NNN`
  references are the old numbering — read them through the table in `docs/world-history-card-plan.md`.
  Coverage is reported by `add-sources.js` on every run and in full by `node .claude/source-audit.js`.
  `.claude/sources-register.md` holds the verified citations (and, separately and clearly marked,
  unverified search-only candidates that must never be pasted in).
  **THE SANDBOX IS NOT SHUT TO SCHOLARSHIP, AND THIS BULLET SAID IT WAS FOR SIX WEEKS** (corrected Sep
  2026). It summarised the Pilot log as "batch 0 was attempted and stopped: this sandbox's egress policy
  blocks every scholarly host" — which is ATTEMPT 1 only. The log's attempt 2, on the next day, opened
  all twenty sources and cited all six cards, and the summary here kept the failure and dropped the
  recovery. **A stale claim about the ENVIRONMENT is the worst shape a note in this file can have**: it
  does not produce a wrong answer, it stops work that would have succeeded, and no checker can see it —
  `check-claims.js` measures figures, and this was prose. **So the answer is a command rather than a
  sentence: `node .claude/check-reach.js`.**
- `docs/glossary-citation-plan.md` — the batch plan for **citing the glossary**, the sibling of
  the card plan above. The bar is **at least 2 citations per term** (a description is three sentences, where
  a card's abstract is ten), and the acceptable sources are academic, museum, government or reputable
  NGO/IGO — **plus, since 2026-08-03 and on request, an encyclopedia that cites its own sources**, tested
  per article rather than per publisher (see N9's finding in that file: most do not).
  **THE GLOSSARY CITATION PASS IS COMPLETE: EVERY term is cited and at the bar**, with in-text markers
  (batches G1–G11, P1–P7, C0–C12, D1–D3, N1–N10). **Run `node .claude/gloss-source-audit.js` for the
  count rather than quoting one here** — it was 401 when the pass closed and the glossary is now more
  than four times that, and the claim still holds because a NEW term ships cited rather than joining a
  backlog. That is the rule doing the work, not the pass.
  **📖 `docs/glossary-citation-plan.md` — READ BEFORE OPENING A CITATION BATCH ON THE GLOSSARY, AND
  BEFORE ASSUMING A HOST IS SHUT.** The batch account of G1–G11, P1–P7, C0–C12, D1–D3 and N1–N10 — the
  Phase 3 two-fetch recipe, what each batch corrected and why, and every measured host reachability
  (which scholarly, museum and government hosts answer from this sandbox, and the five varieties of
  200-status error document). Three rules it produced stay here.
  **A URL CONTAINING A CLOSING PARENTHESIS CANNOT BE CITED** (`SRC_URL_RX` stops at `)`, which rules out
  every congressional bioguide address — **and the same is true of an APOSTROPHE**, the class being
  `[^\s<>"')\]]`, which bit twice in Aug 2026 while illustrating psychology cards: the obvious Commons
  page for Kant carries parentheses and the obvious one for Broca's area carries an apostrophe, so both
  credit lines would have shipped truncated. **Check a Commons page URL for `'` and `()` before choosing
  the file** — though that is now a reason to PERCENT-ENCODE rather than to reject one (Sep 2026, on
  `gw-722`): `%27`, `%28` and `%29` carry none of the stopped characters, resolve on Commons, and match
  the regex whole, where the raw forms truncate a credit at the first `'` or `)`. **The picture is no
  longer the thing that has to be replaced.**
  One thing about this pass that the card pass does not have: Phase 1 is largely paid for out of
  `.claude/sources-register.md` already. (It used to have a second — a corrected term needed an
  `add-lang.js` run for the nine languages, since `add-sources.js` writes only the English description.
  **That is gone with the translations**, Sep 2026: there is no per-language description left to fall
  out of step, so a corrected term is one command again.)
  (**Markers were OPTIONAL on a term through G1–G4 and are now REQUIRED**, changed on request 2026-08-01
  when the reader asked where the numbers were: lists had grown to five and six sources, at which size the
  list stops explaining itself, and a reader arriving from a fully-marked card read the vanishing numbers
  as the apparatus giving up. `add-sources.js` refuses an unmarked term or an unreferenced source, exactly
  as for a card, and `gloss-source-audit.js` reports both standing. The marker-parity warning
  `add-lang.js` used to give is moot — there are no translations left to differ.) It also records which
  scholarly and official hosts were **reachable from this sandbox on 2026-08-01**, measured rather than
  assumed. **Batch G0 (tooling) has shipped**: `GLOSS_SRC_TARGET = 2` sits beside `SRC_TARGET` in app.js and
  is sliced out of it by text by `.claude/gloss-source-audit.js` (the mirror of `source-audit.js`, plus a
  `--tag=` filter and two checks a two-source list makes easy to fail — not-majority-open, and a citation
  with no access label) and by `add-sources.js`, which now warns a short term and reports glossary coverage
  against the bar. The **admin glossary list carries a coverage chip** like the card list, in two states
  rather than three (no `sourcesBlocked` on a term) and never on a deck term. Not part of the site.
- `docs/greece-card-plan.md` — the **1000-card running order for the Ancient Greece collection**
  (`col-13`): every card's number, topic and deck, fixed in advance across 19 leaf decks, so the deck
  can be grown one card at a time over many sessions. See the "ANCIENT GREECE" bullet under "Generating
  cards & glossary entries" for the workflow — the short version is that the next card to write is the
  lowest `gr-NNN` not yet in `data.js`. Not part of the site.
  · **📖 `docs/greece-audit-2026-09.md` — READ BEFORE WRITING A `gr-` CARD, and before opening
    any repair batch on the first 500.** The audit of `gr-001`–`gr-500`: the eight dimensions that
    passed, measured rather than assumed; the five that were fixed (276 picture captions carrying
    their own source, 99 missing date lines, 14 pictures of the wrong thing, 13 questions naming a
    scholar); and what is still open, with their card ids. **THE DARTMOUTH CONCENTRATION WAS THE
    AUDIT'S LOUDEST FINDING AND ITS RULE-BREAKING HALF IS CLEARED** — no `gr-` card now cites that
    course website in more than two of its sources, which `check-cards.js` reports as zero
    over-cited across the whole corpus. **The remaining concentration is a judgement rather than a
    violation, so MEASURE it rather than quoting a figure**: the audit's "237 citations, 8.7% of the
    collection's whole apparatus" was true of `gr-001`–`gr-500` and is now wrong twice over, the
    collection having grown well past 800 cards while sixty-odd of those citations were replaced —

        node -e "global.window={};const{loadCards}=require('./.claude/card-io.js');const c=loadCards().cards.filter(x=>x.id.startsWith('gr-'));let t=0,d=0,n3=0;c.forEach(x=>{const s=x.sources||[];t+=s.length;const k=s.filter(y=>y.indexOf('aegean-prehistory')>=0).length;d+=k;if(k>2)n3++});console.log(d+' of '+t+' = '+(100*d/t).toFixed(1)+'%, '+n3+' cards over the rule')"

    What the audit's method is still worth reading for is the other half: that **where the Dartmouth
    site carries a claim it is often carrying a claim nothing else open carries**, so the answer is to
    rewrite the card from what CAN be opened rather than to force a substitution, and that a rewrite
    orphans the fields nobody greps — a `why` answer and a question phrasing, both of which passed
    every checker while asking about a thing the card no longer mentioned. It also records that the
    Athens deck paraphrases Aristotle rather than explaining him, so 42 of its 45 cards state no
    year in their prose. It also holds the coverage gaps inside the covered span (the Pythian,
    Isthmian and Nemean games, the Delphic amphictyony, Chania, the chamber tomb) and the measured
    list of terms to add to the glossary.
- `docs/world-history-card-plan.md` — the **1000-card running order for the World History collection**
  (`col-8`): every card's number, topic and deck, fixed in advance across 8 decks and 39 leaf subdecks,
  so the collection can be grown one card at a time over many sessions. The sibling of the Greece plan
  and used the same way — the next card to write is the lowest `wh-NNN` not yet in `data.js` — see the
  "WORLD HISTORY" bullet under "Generating cards & glossary entries". It also holds **the 2026-08-04
  renumbering record**: the collection was replanned from scratch on request, 89 of the 109 shipped
  prehistory cards were renumbered into their planned slots and **20 were retired**, and that file has
  the old→new table every earlier document's `wh-NNN` references must be read through. Not part of the
  site.
- `docs/rome-card-plan.md` — the **1000-card running order for the Ancient Rome collection** (`col-40`):
  every card's number, topic and deck, fixed in advance across 7 decks and 25 leaf subdecks, so the
  collection can be grown one card at a time over many sessions. The third of the planned collections and
  used exactly like the other two — the next card to write is the lowest `rm-NNN` not yet in `data.js` —
  see the "ANCIENT ROME" bullet under "Generating cards & glossary entries". The plan and the tree
  shipped together on 2026-08-06; the collection is **live and well under way**, and the index table
  under "THE PLANNED COLLECTIONS" carries the count rather than this bullet — it read "No card
  has been written yet" for the month in which the first three hundred shipped. Not part of the site.
- `docs/russia-card-plan.md` — the **1000-card running order for the Russia collection** (`col-42`): every
  card's number, topic and deck, fixed in advance across 9 decks and 29 leaf decks, so the collection can be
  grown one card at a time over many sessions. The fourth of the planned collections and used exactly like
  the others — the next card to write is the lowest `ru-NNN` not yet in `data.js` — see the "RUSSIA" bullet
  under "Generating cards & glossary entries". **`ru-001` to `ru-100` have shipped** (Sep 2026) — the
  Scythian and Sarmatian steppe, then the Goths, Huns, Avars, Bulgars, Khazars, Magyars and Pechenegs, then
  the Slavs, the Vyatichi, Slavic paganism, Perun, the Merya, the Balts, the Varangians and the Rus', and
  then the Normanist controversy, Staraya Ladoga, Gnyozdovo and the two trade routes, which **FINISHES
  `ru-before` at its full 35 cards**; `ru-kievan` then opens with Kievan Rus', Rurik, the Primary Chronicle,
  the calling of the Varangians and Novgorod, and runs on through Oleg, the seizure of Kyiv, the
  Rus'–Byzantine treaties, the raids on Constantinople, Igor, Olga, her baptism, Sviatoslav, the end of
  Khazaria, the Danube dominion, Vladimir, his pagan reform, the conversion, the Byzantine marriage, the
  Tithe Church, Boris and Gleb, Yaroslav, the Russkaya Pravda, Saint Sophia and the metropolitanate, and
  then the Caves monastery, Ilarion's sermon, Old East Slavic and Church Slavonic, the birch bark letters,
  the druzhina, the towns, the slave trade, the coinage and the rota system, and then the council at
  Liubech, Vladimir Monomakh, his Instruction, the Cumans, Mstislav the Great, the Novgorod Republic, the
  veche, Yugra, Vladimir-Suzdal and Andrey Bogolyubsky, and then the sack of Kyiv, Vsevolod the Big
  Nest, Galicia–Volhynia, Polotsk, Chernigov, the Tale of Igor's Campaign, the architecture of Rus', the
  Nerl church, Rus' in Byzantine service and the modern claim on the Kievan inheritance, which
  **FINISHES `ru-kievan` at its full 55 cards**; `ru-horde` then opens with the Mongol Empire, Genghis
  Khan, the Kalka, Batu, the invasion of Rus', Ryazan, Vladimir, Kyiv in 1240, the invasion of central
  Europe and the Golden Horde — and
  the collection is live with its 26 empty decks
  coming-soon automatically, `isComingSoon` being true for a node holding no card. **Ten lines are now
  answered by something other than their own words, and the reasons are four rules**: `ru-017` is answered by the **Khazar
  Correspondence** rather than by "the Khazar conversion to Judaism", `ww2-140`'s shape — a line naming a
  PROCESS usually wants the document the process is known through; `ru-024` is **Vyatichi** and `ru-027`
  **Merya**, because a card blanks one word and neither "the East Slavic tribes" nor "the Finno-Ugric
  peoples of the forest" is one; and `ru-018`'s answer is `Itil` while its glossary key
  is the Wikipedia slug `Atil`, which carries `Itil` as its first alias; and `ru-040` "Novgorod in the
  ninth century" is answered by **`Novgorod`** alone, keyed on the article slug `Veliky_Novgorod` with the
  bare name as its first alias, because the ninth-century site is a hillfort two kilometres upstream and the
  card's business is that the city and the chronicle's date do not belong to each other.
  **The second ten add five more of the same four shapes**: `ru-041` is **Oleg the Wise**, which is what
  the encyclopedia heads the article the plan called *Oleg of Novgorod* — a REDIRECT, which is `ru-039`'s
  finding from the other side; `ru-042` "the seizure of Kyiv" is **Askold and Dir**, the thing the event
  was about, `Kyiv` being a cited term already; `ru-047` "the baptism of Olga" is **De Ceremoniis**,
  `ww2-140`'s document shape, and there the document's SILENCE is the card; `ru-050` "Sviatoslav's Balkan
  campaigns" is **Pereyaslavets**, the town they were about; and `ru-044` "the Rus' raids on
  Constantinople" is **Greek fire**.
  **The third ten add five more, and one of them was decided by what the SOURCES would carry rather than
  by a rule**: `ru-052` "Vladimir's pagan reform" is **`Dazhbog`** — the reform has no article of its own,
  `Perun` is `ru-026` and `Slavic_paganism` is `ru-025`, so the term had to be one of the other five
  deities of the chronicle's list, and **`Mokosh` was the first choice and is unciteable**, the standard
  open survey of Slavic mythology not mentioning her once while Dazhbog has a dedicated open article.
  **ASK WHETHER A DEITY CAN BE CITED TO THE BAR BEFORE CHOOSING IT AS AN ANSWER TERM**: a name in a
  chronicle list is not a literature. `ru-054` "the choice of faiths" is **`Anna Porphyrogenita`**, there
  being no article for the chronicle's own story and the outside record being a marriage bargain rather
  than a comparison of religions; `ru-055` "the baptism of Kyiv" is the **`Church of the Tithes`**, the
  baptism itself being `ru-053`'s own answer; and `ru-059` and `ru-060` take the article titles
  (*Saint Sophia Cathedral, Kyiv*; *Metropolis of Kyiv*, a redirect target) rather than the plan's wording.
  **AND `ru-053`'s ANSWER TERM IS AUTHORED BRITISH, WHICH COST A `SPELL_PAIRS` ROW** — the `Sovietisation`
  finding one word over. Folio's prose writes *Christianisation*, the -ise/-ize family is two-way, and the
  table had **no `christianis` row at all**, so whichever spelling the card stored was the one BOTH readers
  saw; `check-spelling-corpus.js` could not see it either, that tool measuring the corpus against
  `SPELL_PAIRS` and a family absent from the table being one it never asks about. The glossary key stays
  the real slug `Christianization_of_Kievan_Rus'` with the British form as an alias, `Paleolithic`'s own
  arrangement.
  **THE FOURTH TEN RETITLE TWO LINES AND BOTH ARE SHAPES ALREADY IN THIS LIST.** `ru-062` was *Hilarion
  of Kyiv* and is answered by the **`Sermon on Law and Grace`**, `ww2-133`'s rule — `ru-060` had already
  carded Ilarion's elevation and his sermon with its own sources, so the line had no term of its own left
  to teach. And `ru-068` *The trade of Rus'* is now **The slave trade of Rus'**, answered by **`Saqaliba`**:
  `ru-034` and `ru-035` are the two ROUTES and `ru-069` is the silver, so what the line had left was the
  commodity, and **the plan's own line was changed to match the card** rather than left to contradict it.
  **A CARD CAN BE AT THE BAR AND STILL UNABLE TO SAY WHAT AN ENCYCLOPEDIA OPENS WITH**, which is `ru-063`'s
  finding: nothing openable from here states Old East Slavic's periodisation — four DOAJ and Crossref
  sweeps returned dialect dictionaries and one paywalled 1975 article — so the card claims only the
  eleventh-to-thirteenth-century written record its sources carry, and its date line says so.
  **AND THE TENTH CARD IS THE COLLECTION'S FIRST PICTURE REFUSAL OF ITS OWN KIND**: `ru-070` the rota
  system has none, because the Russian Wikipedia article on it carries **no image at all** and the one
  Commons candidate is a contributor's SVG whose six-part legend cannot ride in a caption. **An article
  with no picture of its own is evidence that its subject has no conventional depiction**, not a gap to
  fill with a diagram. `ru-068` went the other way and is the reusable half: `Category:Saqaliba` holds a
  panel of the **Gniezno door** of about 1170 showing captives pleaded for, a contemporary object where
  every search had returned 19th-century imaginings — **read the CATEGORY before writing a subject off.**
  **AND `ru-036` AND `ru-044` NEEDED NO NEW GLOSSARY TERM, WHICH IS WORTH CHECKING FOR BEFORE THE RESEARCH
  RATHER THAN AFTER**: `Kievan_Rus'` has been a cited term since the citation pass and `Greek_fire` has
  been one, with a picture, for longer still, so the pairing rule was already satisfied and
  `add-glossary.js` would have overwritten either in silence. **GREP THE KEYS IN THEIR OWN SLUG FORM** —
  `answer.replace(/ /g, "_")` — since a grep for `greek fire` with a SPACE answers no for every multi-word
  term there is, which is how that one was missed and then found by accident. **THE COLLECTION WRITES THE
  ETHNONYM WITH A STRAIGHT APOSTROPHE** — `Rus'`, not `Rus’` — which is not a taste but a constraint: a
  card's bolded answer term has to match its own `answer` field exactly, and `Kievan_Rus'` already claims
  the CURLY `Rus’` as an alias, so a curly one in prose auto-links to the state rather than the people.
  **THE FIFTH TEN RETITLE ONE LINE AND ADD A NEW SHAPE OF KEY.** `ru-075` *The fragmentation of Rus'* is a
  PROCESS line, so `ww2-129`'s rule applies — it wants the MOMENT the process became visible — and it is
  answered by **`Mstislav I of Kiev`**, whose death in 1132 ends a Rus' held from one seat, with the plan's
  own line retitled to match; `ru-078` *Novgorod's northern empire* is answered by **`Yugra`**, the tribute
  land the empire was about, which is `ru-042`'s shape. **AND `ru-073` HAS NO ENGLISH WIKIPEDIA ARTICLE AT
  ALL**, so its key is the slug form of the answer term, `Instruction_of_Vladimir_Monomakh` —
  `Sermon_on_Law_and_Grace`'s arrangement one batch on. **Ask whether a work HAS an article before
  assuming the key is a real slug.**
  **AND THE DATE-LINE READ-BACK ABOVE EARNED ITSELF AGAIN, ON A ROW THAT WAS NOT ABOUT THE CARD'S
  SUBJECT.** `ru-076` **Novgorod Republic** sorted at **862**, off a first row reading *Princely town |
  862 – 1136 CE* — a true fact about what the town was BEFORE the republic — so a card about a state
  founded in 1136 filed itself two centuries ahead of `ru-036 Kievan Rus'`. **A DATE LINE ROW ABOUT THE
  PRECEDING STATE TAKES THE CARD'S SORT YEAR WITH IT**, and the fix belongs in the date line, not the
  parser: the figure moved into the prose, where it already was.
  **A BARE ALIAS IS MEASURED AND USUALLY REFUSED.** `Monomakh` was claimed — all 21 surfaces in the corpus
  are Vladimir Monomakh, read one at a time — while `Mstislav` was NOT, although all seven present
  surfaces are his: Mstislav of Tmutarakan is already in this collection's period and Mstislav Davidovich
  is in the Novgorod chronicle, so the alias would be right today and wrong within twenty cards
  (`Neville_Chamberlain`'s precedent). `Liubech` and `Suzdal` are the TOWN rather than the council or the
  principality and were refused for that.
  **THE SIXTH TEN ANSWER THREE LINES WITH A TERM THE LINE DOES NOT CONTAIN, WHICH IS THE `ru-052` SHAPE
  RATHER THAN A RETITLE.** `ru-087` *The architecture of Rus'* is answered by **`cross-in-square`** —
  Saint Sophia is `ru-059`, the Tithe Church `ru-055` and the Nerl church `ru-088`, so what the line had
  left to teach was the PLAN all three were built on; `ru-089` *Rus' and Byzantium* is **`Varangian
  Guard`**, the treaties, the raids and the metropolitanate being `ru-043`, `ru-044` and `ru-060`; and
  `ru-090` *The inheritance of Rus'* is **`All-Russian nation`**, which is that claim under the name the
  literature gives it and can therefore be described impartially where "the inheritance" can only be
  argued about. **THE PLAN'S OWN LINES ARE UNCHANGED** — a line is a subject to research, and only a line
  whose own wording has become wrong needs retitling.
  **AND ONE CARD SHIPS WITH AN EMPTY DATE LINE AND `undatable: true`, WHICH IS THE COLLECTION'S FIRST.**
  `ru-090`'s subject is a present-day argument whose sources say in terms that it formed over several
  phases rather than at one moment, so there is no year to print and none is invented. The cost is
  stated rather than hidden: `cardStartYear` returns 0, so the card files as timeless in a date sort.
  **A card whose date line is non-empty and yields NO year is the fault `test-date-line.js` catches; an
  empty one is the honest alternative**, and `ru-088` is the other half of the same lesson — its build
  year is genuinely disputed, so its line reads *Andrey's reign | 1157 – 1177 CE* over *Begun | 12th
  century, year disputed*, the first row giving `cardYears` something to sort on and the second saying
  in the card's own voice that the year is open.
  **`Anna Comnena` IS NOW IN `check-cards.js`'s `ANCIENT` LIST, AND SHE TRIPPED A DIFFERENT RULE FROM THE
  SIX MEDIEVAL WITNESSES ABOVE HER.** Those were added for rule 1, the citation count; she was reported
  by **rule 2**, a modern scholar named in a question, because `ru-089` asks about the axe-bearing
  barbarians of the Alexiad and names her. One list answers both rules, so one row fixed it — and the
  whole-name anchoring is what makes it safe, the corpus citing several living scholars called Anna and
  none of them Comnena.
  **AND `add-questions.js` IS THE WRITER FOR AN EXTRA PHRASING, NOT `fix-field.js`.** That tool does
  find-and-replace inside one NAMED STRING field, so it refuses `questions`, which is an array — the
  error reads "field `questions` is missing or not a string" and is easy to mistake for a missing field.
  A batch repairing prose across a card therefore needs up to four writers: `add-sources.js` for the
  abstract, `add-card-links.js` for the why-answers, `add-questions.js` for the extra phrasings and
  `fix-field.js` for `question` itself.
  **A SENTENCE MAY NOT END ON A DOUBLE SPACE, AND `add-card.js` REPORTS IT AS THE WRONG FAULT.**
  `split-abstract.js` splits on a SINGLE space after the stop, so a stray trailing space inside an
  abstract's sentence merges it with the next one — and the error names the `V. Gordon Childe` initials
  guard, which sends you looking for a lone capital that is not there. **Look for a double space first.**
  **THE SEVENTH TEN OPEN `ru-horde`, AND THREE OF THEM ARE SUBJECTS WORLD HISTORY HAS ALREADY CARDED.**
  `ru-091 Mongol Empire`, `ru-092 Genghis Khan` and `ru-100 Golden Horde` share their answer terms with
  `wh-594`, `wh-593` and `wh-598`, as `ru-012 Huns` and `ru-016 Khazars` already do with `wh-589` and
  `wh-592`. **A SHARED ANSWER TERM IS WRITTEN AS A DELIBERATE PAIR RATHER THAN AVOIDED** — Biology's rule
  for its eighteen shared titles — so World History tells the empire through Marco Polo and the relay
  posts while these tell it as the power that arrived in Rus', **and the glossary term is written ONCE**:
  all three existed, cited, and were reused untouched. **GREP THE KEYS BEFORE THE RESEARCH**, which is
  `ru-036`'s rule, since `add-glossary.js` overwrites in silence.
  **AND GREP THE ALIASES TOO, BECAUSE AN ANSWER TERM'S SURFACE CAN ALREADY BE SPOKEN FOR.** `ru-098`
  *The sack of Kyiv in 1240* cannot be answered by **sack of Kyiv**: `Sack_of_Kiev_(1169)` — `ru-081`,
  one batch back — claims that surface as an alias, so the card is answered by **siege of Kyiv** keyed on
  the real slug `Siege_of_Kiev_(1240)`, `ru-018`'s `Atil`/`Itil` arrangement. Ryazan and Vladimir took
  the same `siege of X` form, which is what the encyclopedia heads them; **the plan's own lines are
  unchanged**, the subject not having moved.
  **A LOCATOR IS REFUSED WHERE THE IDENTIFICATION IS ITSELF DISPUTED, WHICH IS A DIFFERENT REASON FROM
  A MISSING COORDINATE.** `ru-094` Batu Khan and `ru-100` Golden Horde both want **Sarai**, and no
  published coordinate exists to fetch — not on the English article, not on its Wikidata item, not on
  Selitrennoye. That is not an accident: Folio's own `Golden_Horde` term says the sources use the name
  for more than one place and the excavated sites have not settled which, so **a gold dot labelled
  *Sarai* would assert an identification the card declines to make.** The other eight carry one.
  **AND `ru-098` STATES THE YEAR AND NOT THE DAY.** The chronicles give different days for the fall of
  Kyiv and nothing openable adjudicates, so the line reads *Taken | 1240 CE* over *Papal mission |
  February 1246 CE* — a date the sources do fix, and the card's real evidence.
  **THE JOURNAL OF RECORD FOR THIS DECK IS ONE JOURNAL, AND IT IS SEARCHED BY ISSN.** *Golden Horde
  Review* (`goldhorde.ru`, ISSN 2313-6197) is open access throughout and publishes exactly this subject;
  `api.crossref.org/journals/2313-6197/works` with `query.bibliographic` answers in one request where a
  corpus-wide search returns Ryazan medical journals. Two things about its records: **every one carries a
  PHANTOM AUTHOR ENTRY** with an empty name, which is a registration quirk and not a fault (the shipped
  `ru-074` citation of Seleznev has it and passes `check-citations.js`); and **an English abstract is not
  guaranteed**, so a piece whose content cannot be read is dropped rather than cited for what its title
  implies. `akjournals.com` answers **403**, which is why the 1235 council that voted the western
  campaign is claimed on no card here.
  **AND A WIKIPEDIA-API SWEEP RETURNS 429, WHICH IS `curl --retry`'s JOB RATHER THAN A WALL.** A dozen
  title lookups in a few seconds rate-limits the host — the BUSY state `check-reach.js` records — and a
  foreground `sleep` is blocked in this sandbox, so `curl --retry 4 --retry-delay 6 --retry-all-errors`
  is what waits. **Crossref is also what turns a page byline of initials into a Chicago given name**:
  the journal prints *A.A. Astaykin* and Crossref holds *Andrey A. Astaykin*, while for Pochekaev and
  Galimov it holds initials too, so those are cited as initials rather than expanded.
  **AND `check-gloss-links.js` NO LONGER FINISHES OVER THE WHOLE CORPUS** — 3,903 terms and 13,237
  surfaces, still running at twenty minutes — so **run it `--card=<id>`**, which answers in a second.
  **📖 `docs/russia-card-plan.md` — READ BEFORE WRITING A
  `ru-` CARD.** Besides the plan it carries the batch account of `ru-011`–`ru-100`: the open sources
  that carry the collection and Léger's own pagination for the chronicle passages, the rule that a
  Russian-language journal is cited in Russian
  because that is the title Crossref holds, the `check-cards.js` rule 6 gap that no single Cyrillic row
  closes, the future `Avars` alias collision with the Caucasus, why four of the second ten cards carry no
  locator at all, the two pictures whose captions have to argue with them, the four claims written and
  then cut for want of a source that carried them, and the finding that **`add-card.js` and
  `set-date-line.js` disagree about what a date line may contain** — the shared module's `isDateList`,
  which is the half `add-card.js` calls, never checks the LABEL length, so `ru-056` shipped a 17-character
  label the writer then refused; 154 shipped cards carry one, so closing it is a content pass of its own.
  **AND IT CARRIES THE COLLECTION'S OWN DATE-LINE TRAP, WHICH IS WHY EVERY `ru-` DATE UNDER 1000 IS
  WRITTEN `CE`**: `cardYears`' plain-number rule is `\b(1\d{3}|20\d{2})\b`, so a bare first-millennium
  year reaches it only through the era rule — and a card whose date line mixes one with a LATER readable
  row takes its sort year off that row in silence. Six of `ru-051`–`ru-060` shipped that way, Vladimir
  sorting at his death and Dazhbog at a twelfth-century manuscript; only the three yielding NO year were
  visible, `test-date-line.js` asking whether a card yields a year rather than whether it is the right
  one. **Read the sort year back against `cardYears` after writing a date line here.**
  It is the first plan that has to
  set **date, name and transliteration conventions** (the Julian/Gregorian gap, Kyiv against Kiev), and the
  first whose subject reaches the present day — read its "History, not archaeology" and "Sourcing" sections
  before writing anything after 1917. Not part of the site.
- `docs/india-card-plan.md` — the **1000-card running order for the India collection** (`col-43`): every
  card's number, topic and deck, fixed in advance across 9 decks and 31 leaf subdecks, so the collection
  can be grown one card at a time over many sessions. The fifth of the planned collections and used
  exactly like the others — the next card to write is the lowest `in-NNN` not yet in `data.js` — see the
  "INDIA" bullet under "Generating cards & glossary entries". **No card has been written yet**: the plan
  and the tree shipped together on 2026-08-06 and the collection starts at `in-001`. Read its "What this
  collection is about" section before writing anything — the subject is the SUBCONTINENT before 1947 and
  the Republic after, and getting that wrong makes a political claim without noticing. Not part of the site.
- `docs/china-card-plan.md` — the **1000-card running order for the China collection** (`china`): every
  card's number, topic and deck, fixed in advance across 7 decks and 39 leaf decks, so the collection can
  be grown one card at a time over many sessions. The sixth of the planned collections, and **the only one
  written onto a tree that already existed** — the dynastic tree is kept and the four changes made to it
  are listed at the top of the file. The next card to write is the lowest `cnh-NNN` not yet in `data.js`;
  see the "CHINA" bullet under "Generating cards & glossary entries". **`cnh-001` to `cnh-260` have
  shipped, less `cnh-070`, which was retired in Sep 2026 and must not be written again** (superseded Oct
  2026: on request it was rewritten as *Shang bronze inscriptions*, and all 1000 are written) — so the
  lowest unused number is not the next card, and the rest of the collection is open ground. **The `placeholder: true` that had held it back
  was CLEARED on request in Aug 2026**, so its cards reach the daily review, the games, the card of
  the day and study deep links, and the collection sits under Collections rather than Planned. Its
  EMPTY decks are still coming-soon, automatically — `isComingSoon` is `!!node.placeholder ||
  subtreeCardIds(node).length === 0`, so a deck earns its place by holding a card and nothing has to be
  un-flagged deck by deck. Not part of the site.
- `docs/egypt-card-plan.md` — the **1000-card running order for the Ancient Egypt collection** (`egypt`):
  every card's number, topic and deck, fixed in advance across 9 decks and 26 leaf subdecks. The seventh of
  the planned collections and **the only one that created its own collection** — Rome, Russia and India were
  empty nodes waiting for a tree and China had one already, where Egypt had nothing, so the collection node,
  its tree and its `COLL_THEME` hue ship with the plan. The next card to write is the lowest `eg-NNN` not
  yet in `data.js`; see the "ANCIENT EGYPT" bullet under "Generating cards & glossary entries". **`eg-001`
  to `eg-010` have shipped** (Sep 2026) — the opening of `eg-prehistory` — so the collection is live and
  its 25 empty decks are coming-soon automatically, `isComingSoon` being true for a node holding no card.
  **Three of its first ten lines were retitled while writing**, which is what the plan's own rule asks for,
  and the plan's "Retitled while writing" section gives each reason: `eg-001` is answered by **`Kemet`**
  because `Ancient_Egypt` is already a cited glossary term that `wh-201` cards, `eg-007` by **`Western
  Desert`** because `Deshret` is Wikipedia's article on the Red Crown rather than on the desert, and
  `eg-009` by **`Kharga Oasis`** because "the oases" is a description rather than a term. Not part of the
  site.
- `docs/japan-card-plan.md` — the **1000-card running order for the Japan collection** (`japan`): every
  card's number, topic and deck, fixed in advance across 9 decks and 34 leaf decks. The tenth of the
  planned collections and the third (after Egypt and the Second World War) to **create its own
  collection** — node, tree, `COLL_THEME` hue and numeral system ship with the plan. It is the **first
  collection since China to get a `COLLECTION_NUMERALS` entry**, `"ja"`, and the reasoning is in the
  plan: Japanese counts in the same kanji so `cnNumeral()` is reused, but the `"zh"` KEY must not be,
  since it also selects `var(--han)` — a Simplified Chinese face. The next card to write is the lowest
  `jp-NNN` not yet in `data.js`; see the "JAPAN" bullet under "Generating cards & glossary entries".
  **The first hundred cards have shipped** (Sep 2026) — `jp-001` to `jp-030`, the whole of `jp-jomon`,
  `jp-031` to `jp-060`, the whole of `jp-yayoi`, `jp-061` to `jp-085`, the whole of `jp-asuka`, and
  `jp-086` to `jp-100`, the first three fifths of `jp-nara` — so the collection is live and its 30 empty
  decks are coming-soon automatically,
  `isComingSoon` being true for a node holding no card. **Four of its lines have been retitled while
  writing**, which is what the plan's own rule asks for. `jp-025`'s went when `jp-004` was written: the
  peopling card's answer term turned out to be the dual-structure model itself, so that slot is now
  *Jōmon ancestry in Japanese populations today* rather than a second card on the same model. `jp-081`
  and `jp-082` went when `jp-080` was written: *Emperor of Japan* and *The origins of the imperial
  title* would both have re-carded the title `jp-080` already carries with its own sources, so they are
  now *Battle of Hakusukinoe* and *Empress Jitō*, two things the Asuka deck genuinely lacked. `jp-092`
  went for a different reason — *The six schools of Nara Buddhism* could not be written to the citation
  bar, nothing reachable from this sandbox describing the grouping, so it is *Kegon*, the one of them
  the primary sources actually attest at Nara. Not part
  of the site.
- `docs/psychology-card-plan.md` — the **1000-card running order for the Psychology collection**
  (`psych`): every card's number, topic and deck, fixed in advance across 9 decks and 38 leaf decks.
  The twelfth of the planned collections, the fourth to **create its own collection** (node, tree,
  `COLL_THEME` hue and a new `ICON_SYMBOLS` mark ship with the plan) and **the first that is not a
  history collection at all**. **It is EXCLUDED from the no-researchers-in-a-question rule and from
  the two-scholar cap, on request** — see that rule's own bullet under "Generating cards & glossary
  entries", and the plan's section on what the exclusion does and does not license. Its three
  load-bearing rules are that **a card on a classic finding states that finding's current evidential
  standing** (eleven deliberate study/what-happened-to-it PAIRS are listed there), that **a disorder
  card describes and never diagnoses** — both classifications named, no checklist a reader can score
  themselves against — and that **a finding is described with the people it was found in**, which is
  the psychology form of the history plans' rule about a state's account of itself and the easiest one
  here to break by accident. The next card to write is the lowest `ps-NNN` not yet in `data.js`; the
  index table under "THE PLANNED COLLECTIONS" is the lookup, and carries the count. **Its first
  cards have shipped**, so the collection is live — `isComingSoon` is false for a node holding a card — and its 37 empty decks are
  coming-soon automatically, on the same rule. That first card is also what **woke the `Science` row in
  `COLLECTION_SECTIONS`**, which shipped inert with the plan: `sectionOf` returns History for anything
  the table does not name, so without the row the first psychology card would have filed the collection
  under History, and `PAGES.decks` skips a section holding no available collection until one does.
  Not part of the site.
- `docs/philosophy-card-plan.md` — the **1000-card running order for the Philosophy collection**
  (`phil`): every card's number, topic and deck, fixed in advance across 9 decks and 38 leaf decks. The
  thirteenth of the planned collections and the second that is not history. **It is EXCLUDED from the
  no-researchers-in-a-question rule, exactly as `psych` is** — in philosophy the thinkers ARE the subject
  matter. **Read its five scope decisions before writing anything**, of which two govern the tree: it is
  **not a Western philosophy collection**, so Indian, Buddhist, Chinese and Japanese philosophy take deck
  3 and 115 cards in chronological position beside Greece rather than an appendix at the end, Islamic
  philosophy sits inside the medieval deck because that is what it historically is, and Africana,
  decolonial and Latin American philosophy sit with critical theory and feminism as one lineage of
  critique; and **a card gives the ARGUMENT, not the position** — ten sentences is enough for a premise, a
  conclusion and an objection, and a card that lists who held what teaches a reader to name views they
  cannot evaluate. Two things it is worth knowing before writing a card: **thirteen of its primary texts
  are already in Folio's Library**, eleven with their original-language column, so `card.quote` is worth
  more here than anywhere on the site; and **a work is cited by its standard divisions** (Stephanus,
  Bekker, A/B) rather than by the page of one translation. The next card to write is the lowest `ph-NNN`
  not yet in `data.js`; the index table under "THE PLANNED COLLECTIONS" is the lookup. **No card
  has been written yet.** It ships an inert **`Philosophy` row in `COLLECTION_SECTIONS`**, on the same
  reasoning as Psychology's `Science` row. Not part of the site.
- `docs/biology-card-plan.md` — the **1000-card running order for the Biology collection** (`bio`):
  every card's number, topic and deck, fixed in advance across 9 decks and **46 leaf decks, the most on
  the shelf** — biology is the most systematically subdivided subject Folio carries and the tree mirrors
  how it is taught. The fourteenth of the planned collections and the third that is not history; it
  joins Psychology in the **`Science` section**, which until now held one collection. **It is NOT
  excluded from the no-researchers rule** — unlike `psych` and `phil`, and it does not need to be, since
  biology's content is mechanism rather than argument and a question can nearly always be clued from
  what the thing does; only the dozen cards whose answer term IS a person or a named experiment use the
  rule's existing exemption. **Read "Living beside the other collections" before writing anything in
  `bio-nervous`**: this collection shares **eighteen card titles with Psychology verbatim**, twelve of
  them in that one subdeck, the pairs are listed there with their ids, and three rules follow — write
  the pair deliberately, write the shared glossary term ONCE (whichever collection reaches it first),
  and know that **`bio-897` and `ps-432` are both called "Extinction" and are unrelated senses of the
  word**, so they cannot share a glossary key. Four terms it needs already exist (`Domestication`,
  `Boreal`, `Human_evolution`, `Genus`) and must be reused rather than re-keyed. **`Life` is keyed
  `Life_(biology)` for the same machinery and a different reason**: the bare word is ordinary English —
  measured over the shipped corpus, 157 card backgrounds contain "life" and every first occurrence
  sampled is "way of life", "life-sized" or "life expectancy" — so a key claiming that surface would
  auto-link the wrong sense on all of them, and `caseSensitive` does not help, all 15 capitalised
  occurrences being "Life of Lycurgus", "Life Insurance" and the like. A parenthetical key claims no
  bare name (`bareTaken` in `buildGlossIndex`), so it is reached by its two narrower aliases and by a
  hand-written `data-k` instead. **Ask what a one-word answer term is in ordinary English before
  keying it.** **`Cell_(biology)` is the same shape and is the REAL Wikipedia slug**, and it
  carried no bare `cell` alias at first: only 7 shipped abstracts contained the word and two of them
  meant an architectural bay and a prison cell, so claiming it then would have shipped two wrong links
  to buy nothing. **THAT REVISIT HAS HAPPENED AND THE BARE ALIAS IS NOW CLAIMED** — re-measured Sep
  2026 while writing `wh-525`: 79 abstracts contain the word, 72 of them Biology's own, and of the
  seven outside it two are biological in sense anyway (`wh-045`'s mitochondria, `ps-034`'s single-cell
  recording). **The five that are not are the accepted cost and are worth knowing before writing a
  sixth**: `geo-535` a jail's cells, `wh-406` and `cnh-172` a workshop's, `wh-492` a monk's and
  `wh-525` an examination candidate's, each of which now auto-links to the biological definition.
  There is no glossary term for any of those senses, so the checker's three fixes — hand-write the
  link, narrow the other term's alias, reword — all come to nothing here, and the word is the right
  one in all five. **A term that claims an ordinary English word buys its dominant sense and pays for
  the rest**, which is the trade `Life_(biology)` was written to refuse and this one to accept. The next card to write
  is the lowest `bio-NNN` not yet in `data.js`; the index table under "THE PLANNED
  COLLECTIONS" is the lookup. **Its first cards have shipped**, so the collection is live — `isComingSoon`
  is false for a node holding a card — and its 45 empty decks are coming-soon automatically, on the same
  rule. Not part of the site.
- **`docs/palaeontology-card-plan.md` — THE PALAEONTOLOGY COLLECTION (`paleo`, `pal-`), which REPLACED
  DINOSAURS on 2026-11-12** (on request: "Make the collection on Dinosaurs dormant. Instead, plan a 1000
  card collection on Paleontology … reuse most of the cards"). 10 decks, 46 leaves, the method decks first.
  All 100 `dino-` cards were renumbered into it (none retired); its appendix is the old→new table, and
  `DINO_TO_PAL` in `app.js` is the same table, used by `migrateDinoIds` (at boot and in `applyProgress`)
  to carry every progress register across — exact ids and keys only, deferring to a new id already present.
  The `dino` node left the tree; its hue, icon, section and target rows became `paleo`'s. Not part of the site.
- `docs/dinosaurs-card-plan.md` — **DORMANT since 2026-11-12** (see the bullet above); kept as the
  reading list for Palaeontology's dinosaur decks. It was the **1000-card running order for the Dinosaurs collection**
  (`dino`): every card's number, topic and deck, fixed in advance across 9 decks and 43 leaf decks. The
  fifteenth of the planned collections and the fourth that is not history; it joins Psychology and
  Biology in the **`Science` section**. **Read "Is there a thousand cards in this?" before writing
  anything** — it is the narrowest subject on the shelf and a thousand cards is defensible only because
  the collection is the MESOZOIC AND PALAEONTOLOGY rather than a genus list: roughly a quarter of the
  cards name a taxon and the other three-quarters are biology, environment, method and history, with
  100 cards (deck 2) on a Mesozoic world containing no dinosaurs at all. **The padding risk is named
  there too** — a genus earns its slot by teaching something the group card does not. Its other
  load-bearing rules: **the corrections are the spine** (nine deliberate what-changed cards, the
  Psychology plan's replication pairs in another subject), **feathers are carded with their limits**
  (`dino-460` is "Which dinosaurs had feathers", because "all of them" is as wrong as the scaly
  monsters it replaced), **a genus card states its taxonomic standing and that it may change**, and
  **speculation is labelled**. It follows the no-researchers rule, with `dino-history` exempt by the
  rule's own terms. Its `COLL_THEME` comment carries a **standing note about the magenta band** — the
  wheel's best-scoring region, now measured and rejected four times; do not re-run that sweep. The next
  card to write is the lowest `dino-NNN` not yet in `data.js`; the index table under "THE SIXTEEN
  PLANNED COLLECTIONS" is the lookup. **No card has been written yet.** Not part of the site.
- **📖 `docs/astronomy-card-plan.md` — READ BEFORE WRITING AN `astro-` CARD.** The **1000-card running
  order for the Astronomy collection** (`astro`): every card's number, topic and deck, fixed in advance
  across 9 decks and 45 leaf decks. The twenty-first of the planned collections, the sixth that is not
  history, and the sixth to **create its own collection** — node, tree, `COLL_THEME` hue and a new
  `ICON_SYMBOLS` mark (`ringed`) ship with the plan. It joins Psychology, Biology and Dinosaurs in the
  **`Science` section**, so `COLLECTION_SECTIONS` is unchanged and `COLLECTION_SECTION` gains one row.
  **Read "Is there a thousand cards in this?" before writing anything** — astronomy is four subjects
  wearing one name (the sky as seen, the Solar System, astrophysics and cosmology), they are checked in
  different ways, and the plan gives each a stated share so the collection cannot drift into whichever
  has the most popular writing behind it. **Only about sixty of the thousand name one body**; a named
  object earns its slot the way a genus does in the Dinosaurs plan.
  · **THE OBVIOUS HUE WAS MEASURED AND REFUSED, AND THAT SWEEP MUST NOT BE RE-RUN.** An astronomy
    collection wants a midnight blue and cannot have one: the best night-sky candidate stands **12.6**
    from the United States' navy and a bluer one **4.2**, against a tightest existing pair of 12.9 — at
    or below the worst separation this shelf has ever accepted. The blue quarter already carries
    Greece's Aegean, Geography-China's blue, the French deck's blue and Politics: East Asia's
    periwinkle. What ships is **`#5E3262`, the dark end of the violet band** — the twilight rather than
    the night — at 21.0 / 21.3 / 21.5 from Psychology's plum, Rome's purple and Japan's kuwazome
    against a median nearest-neighbour distance of 20.1. **It is a FOURTH purple and the argument is
    Biology's fifth green's**: the other three sit at L 38, 45 and 53 and this is at L 28.
  · **ITS ICON'S COLLISION IS `atom`, NOT `star`.** A ringed planet and an atom are the same
    construction — a disc crossed by an ellipse — and what separates them is proportion: r 5 inside ONE
    ring of rx 10.5, against a nucleus of r 1.9 inside three ellipses of rx 9. **Keep the disc large and
    the ring single.** `star` was refused because the United States collection already wears it.
  · **THREE RULES CARRY THE MOST WEIGHT.** **Nothing in this subject was ever touched**, so every figure
    is an inference and usually a chain of them — the distance ladder, selection effects and Malmquist
    bias are carded as the spine and **every card quoting a distance, mass or age inherits them**.
    **The open disagreements are carded as disagreements** (the Hubble tension, modified gravity, the
    cosmological constant problem, where supermassive black holes came from): a card may say the
    question is open and may not pick a winner the literature has not. And **dark matter and dark energy
    are names for MEASUREMENTS, not substances** — `astro-750` is titled *Why dark matter is still
    called dark* for exactly that reason.
  · **THE NUMBERS IN THIS SUBJECT MOVE, WHICH THE OTHER SCIENCE PLANS DO NOT HAVE TO SAY.** The Hubble
    constant, the age of the universe, the exoplanet count, the number of known moons and the mass of
    the Milky Way have all moved inside fifteen years, so **a figure from a source older than about 2015
    needs re-checking even when the source was excellent**, and a COUNT is a fact about a database on a
    date and is cited with the date.
  · **SOURCING IS THE EASIEST ON THE SHELF AND HAS ONE TRAP**: astronomy has published to **arXiv** since
    1991, so nearly every paper is free — but **an arXiv preprint is not a published paper**, and the
    version there may predate refereeing. Cite the journal version where one exists.
  The next card to write is the lowest `astro-NNN` not yet in `data.js`; the index table under "THE
  PLANNED COLLECTIONS" is the lookup. **No card has been written yet.** Not part of the site.
- **📖 `docs/economics-card-plan.md` — READ BEFORE WRITING AN `ec-` CARD.** The **1000-card running
  order for the Economics collection** (`econ`): every card's number, topic and deck, fixed in advance
  across 9 decks and 40 leaf decks. The twenty-third of the planned collections, the seventh that is not
  history, and the eighth to **create its own collection** — node, tree, `COLL_THEME` hue, a new
  `ICON_SYMBOLS` mark (`cross`) and a `COLLECTION_SECTION` row ship with the plan. **It joins the
  `Science` section on the PSYCHOLOGY precedent** — a social science is already filed there — and the
  alternative, a new *Social Sciences* section, was refused because it would be incoherent while
  Psychology stayed under Science, and moving Psychology is a change nobody asked for. **If a third
  social science ever lands, the right move is a Social Sciences section taking both**, which is a
  stated future rather than a silent oddity.
  · **THE FIRST SCOPE DECISION IS THAT ECONOMICS IS CONTESTED AND THE COLLECTION CARDS THE CONTEST.**
    Unlike Biology or Astronomy there are live schools with incompatible frameworks, and most
    accessible writing presents one as simply the truth. `ec-017` *Why economists disagree* opens the
    collection and `ec-303`–`ec-307` card **four accounts of the business cycle side by side**. A card
    may say the question is open; it may not settle one the literature has not. **"Economists agree
    that…" is almost always trivial or false** — where a consensus exists it is survey-measurable and is
    cited as a survey.
  · **NOTHING IN THIS COLLECTION IS INVESTMENT ADVICE, and that is a rule rather than a disposition.**
    Four subdecks describe assets, prices, bubbles and returns and are one careless sentence from
    reading as a recommendation. **No card says what will happen to a price, what to buy or hold, or
    that any asset class is a good investment.** `ec-438`/`ec-439` card the efficient market hypothesis
    with the evidence both ways and `ec-445` says plainly that bubbles are hard to identify in advance.
    **This risk exists in no other collection on the shelf.**
  · **A MODEL IS CARDED WITH WHAT IT ASSUMES**, and **positive and normative are distinguished
    repeatedly** — `ec-040` *Why efficiency is not the same as good* and `ec-073` *What Pareto
    efficiency ignores*. A card that uses "efficient" as praise has made an argument it did not make.
  · **A CURRENCY FIGURE IS NOT CONVERTED AND MUST CARRY A YEAR.** The house units rule knows nothing
    about money and should not — an exchange rate is not a unit conversion and a 1930 dollar is not a
    2020 dollar. **A bare currency figure with no year is the commonest way a card here will be quietly
    wrong**; likewise a statistic with no series and no vintage. **Most cards in decks 1–7 take an EMPTY
    date line**, a concept having no date.
  · **THE OVERLAPS WERE MEASURED AND THE FIRST IS THE SHARPEST ON THE SHELF.** **Psychology already
    holds behavioural economics' MECHANISMS — twelve cards** (`ps-106`, `ps-541`–`ps-555`, `ps-531`) —
    so **Psychology cards them as findings about how minds decide and Economics cards what they do to
    the model of choice**; the individual heuristics are **not re-carded at all**. Philosophy holds the
    MORAL arguments (about twenty cards) and World History the ECONOMIC HISTORY (about twenty-four):
    `wh-908` is what the Great Depression was, `ec-312`–`ec-314` are what caused it and why the
    explanations differ.
  · **A FORMULA MAY BE AN ANSWER TERM, and this is the first collection where that is worth saying** —
    `MV = PQ` beats "the quantity theory of money", which is the card's own title read back. **Six
    constraints, measured against `app.js` rather than reasoned about**: the answer carries NO MARKUP
    (`gradeCloze` grades `c.answer`, not `answerText`, character by character — 0 of 3,415 shipped
    answers carry a tag); **ASCII only**, since the reader types it and `×`, `−`, `≥` and superscripts
    are marked wrong for everyone; **`normAnswer` strips every symbol**, so `MV = PQ` becomes `mv pq`
    and near-miss tolerance needs 6 normalised characters, which most formulae do not have; **the
    `nocap` escape hatch WILL NOT FIRE on a formula** — it tests `/^[a-z][A-Z]/`, so `r > g` renders
    **"R > g"**, a different statement, and the rule is not to lead with a bare lower-case variable; the
    paired glossary term is the **named concept**, a formula being unusable as a key; and if the
    question can only be written "the equation for X is ___", the answer should be the name.
  · **THE GLOSSARY TRAP IS THE OPPOSITE OF KOREA'S**: the vocabulary is not proper nouns but **ordinary
    English words used as technical terms** — demand, supply, capital, rent, interest, market, growth,
    equity, value. **Almost none may claim its bare surface**, on `Life_(biology)`'s rule; key them
    `Demand_(economics)` and reach them by a narrower alias and a hand-written `data-k`.
  · **MOST ACCESSIBLE ECONOMIC WRITING COMES FROM ORGANISATIONS WITH POSITIONS** — think tanks, bank
    research arms, advocacy groups, party-aligned institutes. Not a reason never to cite them, since a
    body's own argument is a source for that argument; a reason to **name what the body is** and never
    to use one as independent evidence for a contested empirical claim.
  The next card to write is the lowest `ec-NNN` not yet in `data.js`; the index table under "THE PLANNED
  COLLECTIONS" is the lookup. **No card has been written yet.** Not part of the site.
- **📖 `docs/mesopotamia-card-plan.md` — READ BEFORE WRITING A `me-` CARD.** The **1000-card running
  order for the Ancient Mesopotamia collection** (`mesopotamia`): every card's number, topic and deck,
  fixed in advance across 9 decks and 40 leaf decks. The twenty-fourth of the planned collections, the
  thirteenth history one, and the ninth to **create its own collection** — node, tree, `COLL_THEME` hue
  and a new `ICON_SYMBOLS` mark (`tablet`) ship with the plan. **No `COLLECTION_SECTION` row**, History
  being `sectionOf`'s default.
  · **THE EVIDENCE IS THE SPINE AND IT IS UNLIKE ANY OTHER COLLECTION'S**, which is why deck 1 gives
    **110 cards to the land and the evidence** and puts it FIRST. Almost everything known about three
    thousand years comes from excavated clay tablets: overwhelmingly **administrative** rather than
    narrative, clustered at the few sites that have been dug, and **a large share of what has been
    excavated has never been read**. `me-064` *The bias of the evidence* and `me-089` *The backlog of
    unread tablets* are the cards, and **every other card inherits them** — where a claim rests on one
    archive or one site, the card says which.
  · **THE FIRST-CLAIMS ARE THIS SUBJECT'S BIGGEST PULL.** First writing, first cities, first laws,
    first literature, first wheel — nearly every one needs a qualification popular writing drops.
    **No card may assert a first without saying first of what, on what evidence, and against what rival
    claim.**
  · **HAMMURABI'S LAWS ARE NOT A LAW CODE, and that is the collection's most important correction** —
    no evidence the provisions were cited in court, earlier collections exist, and the monument presents
    itself as a royal display of justice. `me-470`–`me-472` carry it, and the card is **not a
    debunking**: a reader needs why the other reading was believed.
  · **THE BIBLICAL RELATIONSHIP IS A LITERARY AND HISTORICAL QUESTION AND NOTHING ELSE.** The flood, the
    tower, the captivity and the Assyrian sieges are in both records; the cards say what each source
    says, when each was written and what the arguments are, and **take no position on any theological
    question**.
  · **THE CHRONOLOGY IS GENUINELY UNCERTAIN BEFORE ABOUT 1500 BCE** — long, middle and short
    chronologies differ by up to 150 years. Use the middle chronology, say once that you are, and **do
    not silently mix them between cards**. Transliterate to the form a general reader meets (`sh` for
    š, no macrons), since **`answerText` is what a reader TYPES**.
  · **THE OVERLAPS WERE MEASURED AND THIS COLLECTION HAS THE LARGEST PRE-EXISTING FOOTPRINT OF ANY
    PLANNED SO FAR.** World History holds **26** Mesopotamian cards (the headline set, `wh-171`–`wh-191`
    and more) — one card there, a subdeck here, as with Greece and France. **Visual Art holds 24
    Mesopotamian OBJECTS** (`art-035` the Uruk Vase, `art-043` the Standard of Ur, `art-056` the Stele
    of Hammurabi, `art-077` the Black Obelisk…), so **`art` cards the object and this collection cards
    what it is EVIDENCE FOR** — four lines are titled that way on purpose. **Astronomy holds
    `astro-922`/`astro-923`**, which is why `me-871` is *Astronomy in Mesopotamia* and `me-875` *The
    invention of the zodiac* rather than repeating those strings.
  · **TWENTY-NINE GLOSSARY TERMS ALREADY EXIST — THE MOST OF ANY NEW COLLECTION — AND
    `add-glossary.js` WOULD OVERWRITE EVERY ONE IN SILENCE.** `Mesopotamia`, `Sumer`, `Uruk`,
    `Cuneiform`, `Ziggurat`, `Gilgamesh`, `Hammurabi`, `Code_of_Hammurabi`, `Babylon`, `Nineveh` and
    nineteen more, written for World History's 26 cards. **The pairing rule is already satisfied for
    about thirty answer terms and the correct action on each is to WIDEN the description** — the Korea
    `Seoul` scar at thirty times the scale. **`Ur` is two characters, so `buildGlossIndex` skips it**
    and it must be aliased deliberately; **`Ashur` is a city, a god and a country.**
  The next card to write is the lowest `me-NNN` not yet in `data.js`; the index table under "THE PLANNED
  COLLECTIONS" is the lookup. **No card has been written yet.** Not part of the site.
- `docs/korea-card-plan.md` — the **1000-card running order for the Korea collection** (`korea`): every
  card's number, topic and deck, fixed in advance across 9 decks and 43 leaf decks. The sixteenth of the
  planned collections, the eleventh history one, and the fifth to **create its own collection** — node,
  tree, `COLL_THEME` hue and a new `ICON_SYMBOLS` mark (`taegeuk`) ship with the plan. **Read its five
  scope decisions before writing anything**, of which three carry the most weight: **North Korea gets
  thirty-five cards and is not a curiosity**, with `ko-813`–`ko-815` and `ko-819`–`ko-820` carding the
  evidence problem and how to read a DPRK source, so a reader meets the epistemics before the claims;
  **four states are making accounts of their own actions here** — the DPRK's official history, the ROK's
  older anti-communist historiography, the Japanese colonial scholarship and the Chinese Northeast
  Project — and all four are carded as accounts; and **the hardest colonial subjects are carded
  directly**, with the documented record and the range of estimates, without settling the present-day
  dispute. Its **Sourcing section is measured rather than assumed**. **Almost none of its thousand topics
  matched an existing glossary key**, so expect the glossary to grow faster here than anywhere since
  Greece. **The plan's claim that NOT ONE matched was wrong by one, and the exception is the useful
  half**: `Seoul` was already a cited term, so `ko-010` reuses it — **the pairing rule is satisfied by a
  term that already exists, and `add-glossary.js` overwrites in silence, so CHECK before running it.**
  The next card to write is the lowest `ko-NNN` not yet in `data.js`; the index table under "THE SIXTEEN
  PLANNED COLLECTIONS" is the lookup. **`ko-001` to `ko-100` have shipped** (Sep 2026) — the whole of
  `ko-early`, and the opening of `ko-tk` — so the collection is live and its 38 empty decks are
  coming-soon automatically, `isComingSoon` being true for a node holding no card.
  **📖 `docs/korea-card-plan.md` — READ BEFORE WRITING A `ko-` CARD.** Besides the plan itself it carries
  the batch account of `ko-001`–`ko-100`: which sources carried each batch, the open hosts found and the
  ones that are shut, the four distinct routes to a wrong sort year, and the content decisions — the
  two-scholar cap deciding a card, a disputed island keyed under the neutral name, a general glossary
  term rewritten when a second continent linked to it. Not part of the site.
- **📖 `docs/france-card-plan.md` — READ BEFORE WRITING AN `fr-` CARD.** The **1000-card running order
  for the France collection** (`france`): every card's number, topic and deck, fixed in advance across 9
  decks and 43 leaf decks. The twenty-second of the planned collections, the twelfth history one, and the
  seventh to **create its own collection** — node, tree, `COLL_THEME` hue and a new `ICON_SYMBOLS` mark
  (`eiffel`) ship with the plan. **It needs NO `COLLECTION_SECTION` row and that is the point**: `sectionOf`
  returns History for anything the table does not name, so the correct action for a history collection is
  to add nothing — a row reading `france: "History"` would be inert and would invite the next reader to
  take that table for a list of every collection.
  **Read "Is there a thousand cards in this?" before writing anything** — here the question is the
  opposite of every other plan's: there is a defensible three thousand cards in French history, so the
  plan's work is SUBTRACTION, and it makes three cuts explicitly (the Revolution takes 140 and not 300;
  culture is carded as institutions rather than as a canon; the wars are carded from inside France).
  · **THE OBVIOUS HUE IS REFUSED FOR A REASON WORSE THAN CROWDING.** The best *bleu de France* candidate
    stands **19.8** from its nearest neighbour — below the median of 20.8 — and **that neighbour is the
    FRENCH LANGUAGE DECK**, on the same Collections page one section down. Bordeaux tops out at 16.2 and
    lavender at 16.1. What ships is **`#6A7D81`, the slate of the ardoise roofs**, at 20.7 / 22.3 / 25.9
    from Greece's Aegean, Philosophy's petrol and Egypt's malachite. **It sits AT the median, which is a
    stated trade on Philosophy's precedent, and what buys it is that it adds a FAMILY — there is no grey
    on this shelf at all.** One step toward the optimum was given up FOR HUE, the opposite of Korea's
    trade.
  · **THE ICON IS AN EIFFEL TOWER, ON THE SHELF'S OWN CONVENTION** (pagoda, torii, pyramid, dome, column,
    wall). A fleur-de-lis was refused twice over — it says *monarchy* on a collection whose largest deck
    is the Revolution, and at 24px it is a blob near the existing `crown`. **Its collision is `pyramid`
    and `mountain`; keep the concave curve and the arch, or it becomes one.**
  · **THE REPUBLICAN CALENDAR IS THIS COLLECTION'S JULIAN/GREGORIAN PROBLEM AND IT IS CHECKABLE.**
    `cardYears` cannot parse *9 Thermidor Year II* at all, so a date line written that way yields **no
    sort year**, the card falls to 0 and sorts as timeless — at the wrong end of a deck running 1789 to
    1815, with nothing on the page to say so. A card may NAME the republican date and must give the
    Gregorian one beside it; **the DATE LINE takes the Gregorian only**, and the sort year is read back
    after writing one in deck 5.
  · **ACCENTS ARE EVERYWHERE HERE AND `\b` IS ASCII.** Étienne, Pétain, Élysée, Déclaration. CLAUDE.md
    records that trap twice (`spellTree`, `buildGlossIndex`); both already use `\p{L}` lookarounds, but
    **any new sweep written while working on this collection must use the lookaround form**, and an
    accented glossary alias needs testing rather than assuming.
  · **THE OVERLAPS WERE MEASURED, NOT ASSUMED, AND FIVE COLLECTIONS TOUCH THIS ONE.** The Second World
    War holds about **twenty-five** French cards — the division of labour is that **WW2 cards the WAR and
    this collection cards FRANCE**, and three pairs are deliberately close and must be written together
    (`ww2-191`/`fr-730`, `ww2-193`/`fr-741`, `ww2-200`/`fr-738`). World History holds **seven**, all
    headline-level. Rome holds **five on Gaul**. **Visual Art holds the WORKS and this collection must not
    re-card them** — `art` cards the object, `france` cards the institution, the patron and the argument.
    **Philosophy holds the ARGUMENTS** — this collection cards the philosophes as a public force and never
    their arguments.
  · **`France` AND `Paris` ALREADY EXIST IN THE GLOSSARY** (written for `gw-023` and `gw-523`), so the
    pairing rule is already satisfied for both and **`add-glossary.js` would overwrite them in silence** —
    the Korea `Seoul` scar. **Widen, do not re-key.** Measured: of 3,838 terms only six are ones this
    collection reaches for, so expect the glossary to grow faster here than anywhere since Korea. **Do not
    let `Revolution`, `Republic` or `Empire` claim their bare surfaces** — all three are ordinary English
    words and the corpus is full of other ones.
  The next card to write is the lowest `fr-NNN` not yet in `data.js`; the index table under "THE PLANNED
  COLLECTIONS" is the lookup. **No card has been written yet.** Not part of the site.
- **📖 `docs/art-card-plan.md` — READ BEFORE WRITING AN `art-` CARD.** The **1000-card running order
  for the Visual Art collection** (`art`): every card's number, topic and deck, fixed in advance across
  9 decks and 39 leaf decks. The seventeenth thousand-card plan, the fifth that is not history, and one
  that **creates its own collection** — node, tree, `COLL_THEME` hue and a section of its own, **The
  Arts**, all ship with the plan, on the reasoning that music, architecture, theatre and literature are
  the siblings a heading is for.
  **THE COLLECTION WAS REMOVED AND RESTARTED IN SEP 2026, ON REQUEST** — ten cards deleted, the format
  rebuilt around a wordless question and typed answers, and the running order swept. Three things
  in the request are the whole of what changed and every rule below is downstream of one of them:
  **it is not a history collection**, so every line is now one identifiable WORK and a movement, a
  technique, a school, a material, a site or a method is not a card (the plan's four-part test is what
  enforces it); **the question side shows no words**, so a work Folio cannot show cannot be carded here
  at all; and **there are several answers rather than one** — four at first, and **three since Sep 2026,
  on request**, where the work is now having been moved off the question side and onto the answer's own
  figures grid. The glossary terms the deleted ten paired with were KEPT — a term is deck-agnostic by
  house rule and other collections already link several.
  Four things make it unlike every plan beside it.
  · **THE TREE IS A TIMELINE AND NOTHING ELSE**, on request: the reader asked that Ordered study deal the
    artworks in chronological order of creation, and "Ordered" is the cards' order of appearance in the
    TREE (`buildSession`'s Ordered branch, with `cardStartYear` only as a tie-break) — so a collection is
    dealt chronologically only if its running order is chronological end to end. Every deck and every
    subdeck is therefore a date range: there is no sculpture deck, no Impressionism deck and no Italy
    deck, and a slice holds whatever the world made in those years. The cost is stated in the plan
    (a reader reaches sculpture or a movement through the card browser's `tag:` search, so the TAGS are
    load-bearing here in a way they are not elsewhere), and the whole thousand was verified to take **no
    backward step** in date. **A line moved out of date order is a card dealt out of date order, and
    nothing on the page will say so.**
  · **AND `node .claude/check-art-order.js` IS WHAT ASSERTS IT.** The plan said the chronology was
    "verified by eye", which is exactly the check that passes while a sweep quietly introduces thirty
    inversions — the Sep 2026 sweep introduced twenty-two and the script found every one. It reads the
    year off each line in the four shapes the lines are written in, reports any backward step and any
    line whose year it cannot read, and exits 1 on either. Report tool, run by hand, deliberately not in
    the CI fast gate. **Run it after any batch that moves a line.**
  · **THE FORMAT IS BUILT** — see the ARTWORK CARDS bullet under "How the app is wired" for how it works,
    what it holds back and how each answer is marked. The plan specifies it in full.
  · **COPYRIGHT NOW DECIDES WHAT IS IN THE COLLECTION, NOT JUST WHAT CARRIES A PICTURE.** Folio links
    pictures and the bar is PD / CC BY / CC BY-SA; Commons hosts a file only where it is free in the US
    *and* the country of origin, which in practice means **first published before 1931** crossed with
    **the author dead more than seventy years**. The old plan let an unshowable work ship as an ordinary
    cloze card describing it in words; that escape hatch went with the words, so **a work Folio cannot
    show is not carded here**. The cost is real and is stated rather than hidden: deck 9 was re-cut from
    "1914 to now" to **1914–1944**, its five subdeck ids moved with its titles (free only because no card
    had shipped), and *Guernica*, *Nighthawks* and the rest are carded in World History instead, in
    words, where the format fits. **The horizon moves one year every January**, so extending deck 9 is a
    dated, recurring job rather than a judgement. **Check Commons before researching a post-1900 line,
    not after**, and run `node .claude/check-image-free.js` before fetching a candidate.
  Not part of the site.
- **📖 `docs/politics-east-asia-card-plan.md` — READ BEFORE WRITING A `pea-` CARD.** The running
  order for the **Politics: East Asia** collection (`pea`), across 24 decks — Lectures 1–12 and Extra
  1–12. The twentieth plan, and **the only one that is a COURSE rather than a subject shelf**: it is
  a university syllabus, so it sits in a **Special** section of the Collections page rather than under
  History or Science, and its running order **cannot be written ahead of the lectures**, whose slides
  are supplied one at a time. Three things follow and the plan argues each. The numbering is
  **sequential in the order the lectures are covered** rather than blocked out per deck (Lecture 1 took
  `pea-001`–`pea-030`, Extra 1 `pea-091`–`pea-100`), so the registered numbering in
  `test-card-plans.js` is **widened as a lecture lands** rather than declared at 480 and left full of
  holes. **A deck heading with no lines under it is a deck waiting for its source material**, not a gap
  to be filled from general reading — the point of the collection is that it covers the course as
  taught. And **the answer terms come from the supplied material**, with the backgrounds researched out
  and cited like any other card. The next card to write is the lowest `pea-NNN` not yet in `data.js`;
  the index table under "THE PLANNED COLLECTIONS" is the lookup. Not part of the site.
- **📖 `docs/gateway-to-global-affairs-card-plan.md` — READ BEFORE WRITING A `gga-` CARD.** The running
  order for the **Gateway to Global Affairs** collection (`gga`), the **second course** after Politics: East Asia
  and **the first whose plan runs ahead of the writing**: 300 numbers over 21 decks (Lectures 1–7, Readings
  1–14), because the lectures and readings were supplied before the first card. It sits in the **Special**
  section. Three things to know. **Every line carries a locator** (a slide number, a section head or a page) so
  a writer need not search for the source, and the slide numbers were checked by script. **Five readings were
  supplied incomplete** (R5, R8, R9, R11, R12) and their decks are shortlists from the pages in hand — the plan's
  "Source status" table says which pages are missing, and **no card is written about a missing page**. And
  **the material runs past what any reference work yet holds** (2026), so those cards cite the supplied article
  and a dated second source and say "according to" where there is one. **From `gga-057` on the cards rest on the
  course's slides and readings ONLY** (the owner's ruling, Oct 2026: a private study deck): the source bar is 2
  (`SRC_TARGET_BY_PREFIX` in `app.js`, sliced by `.claude/src-target.js`), each source is a course text at a distinct
  slide or page ending ` [Course material]`, and `add-card.js` lets exactly that form off the link rule (only on a
  prefix that has its own bar). Lecture 7 (Russia) takes `gga-301` onward when its slides arrive. Not part of the site.
- `docs/us-card-plan.md` — the **1000-card running order for the United States collection** (`col-41`):
  every card's number, topic and deck, fixed in advance across 9 decks and 33 leaf decks. The ninth of the
  planned collections, and the one that starts furthest ahead — **all 45 presidents are already cited
  glossary terms** from Phase 2 of the citation pass. Its two scope decisions are the ones to read first:
  the collection **opens with Native America as a deck rather than a prologue**, running forward to tribal
  sovereignty in the present, and it covers **the territory that became the United States**, so Spanish
  Florida, French Louisiana and New Netherland are in it. The next card to write is the lowest `us-NNN` not
  yet in `data.js`; see the "THE UNITED STATES" bullet under "Generating cards & glossary entries". **Its
  first hundred cards have shipped**, so the collection is live and its 32 empty decks are coming-soon
  automatically, `isComingSoon` being true for a node holding no card. Not part of the site.
- `docs/ww2-card-plan.md` — the **1000-card running order for the Second World War collection** (`ww2`):
  every card's number, topic and deck, fixed in advance across 8 decks and 30 leaf decks. The eighth of the
  planned collections, the second (after Egypt) to **create its own collection** — node, tree and
  `COLL_THEME` hue ship with the plan — and **the first whose subject is inside living memory and is
  actively contested in public**, which is why its "History, not commemoration" and "Sourcing" sections are
  the ones to read before writing anything. The next card to write is the lowest `ww2-NNN` not yet in
  `data.js`; see the "THE SECOND WORLD WAR" bullet under "Generating cards & glossary entries". **`ww2-001`
  to `ww2-160` have shipped**, so the collection is live and its empty decks are coming-soon
  automatically, `isComingSoon` being true for a node holding no card. **Twenty-nine of its lines have been
  retitled while writing**, which is what the plan's own rule asks for, and each retitle has one of four
  reasons. A card is answered by a TERM rather than by a description: `ww2-102` is answered by *Southern
  Advance*, `ww2-105` by *Pan-Asianism*, `ww2-112` by *International Brigades*, `ww2-117` by
  *Sudetenland*, `ww2-122` by *Protectorate of Bohemia and Moravia*, `ww2-123` by *Anglo-Polish alliance*,
  `ww2-128` by *sphere of influence*, `ww2-130` by *Free City of Danzig*, `ww2-136` by *Bewegungskrieg*,
  `ww2-137` by *Panzer division*, `ww2-138` by *Giulio Douhet*, `ww2-139` by *Wehrmacht*, `ww2-141` by
  *Fall Weiss*, `ww2-143` by *cordon defence*, `ww2-147` by *German-Soviet Frontier Treaty*, `ww2-148`
  by *declaration of war*, `ww2-154` by *Sovietisation*, `ww2-158` by *Polish Armed Forces in the West*
  and `ww2-160` by *Moscow Peace Treaty* — a line naming an EVENT
  ("the German occupation of Czechoslovakia", "the Danzig crisis") usually wants the THING the event
  made or was about, since that is what a reader will meet the word for again. An earlier card has already spent the obvious answer: `ww2-107` is the *Stimson Doctrine*,
  since `ww2-090` and `ww2-091` had already carded the League's own handling of the Manchurian crisis; the
  Poland deck gave that reason twice more, `ww2-144` taking *Battle of the Bzura* because `ww2-141` already
  cards the campaign under its German name, and `ww2-150` taking *Reichsgau* because the General Government
  and the attack on the intelligentsia are `ww2-151` and `ww2-153`.
  **AND A FIFTH REASON ARRIVED WITH THE OCCUPATION DECK: THE SOURCES WILL NOT CARRY THE PLAN'S OWN WORD**
  (Sep 2026, writing `ww2-151`–`ww2-160`). Nothing openable from here names the *Intelligenzaktion* — not the
  Nuremberg judgments, not the Polish government's 1942 dossier, not the Madden hearings — so `ww2-153` is
  answered by **`AB-Aktion`**, which the judgment on Frank names outright ("the brutal A.B. action") and
  dates to his police conference of 30 May 1940, and `ww2-152` takes **`Sonderaktion Krakau`**, the arrest of
  the Kraków professors on 6 November 1939, which an open Polish journal names and the dossier describes in
  full. **Four obvious answers for `ww2-152` were spent by LATER lines and the plan is what says so** —
  `Lebensraum` is `ww2-050`, `Generalplan Ost` `ww2-264`, `Germanisation` `ww2-676`, `Einsatzgruppen`
  `ww2-743`, forced labour `ww2-369`/`ww2-664`/`ww2-876` and reprisals and hostage-taking `ww2-693`, so
  **grep the running order for a candidate term before researching it**, not after.
  **`ww2-154` and `ww2-156` are the same reason from the other side**: *the Soviet occupation of eastern
  Poland* and *Soviet deportations from occupied Poland* are both descriptions, and the terms the open
  literature does carry are **`Sovietisation`** — the word Lebedeva's study uses for the whole programme —
  and **`NKVD`**, the commissariat that ran every part of it.
  **AND `Sovietisation` IS AUTHORED BRITISH, WHICH COST A ROW IN `SPELL_PAIRS`**: the -ise/-ize family is
  two-way and the table had no `sovietis`/`sovietiz` row, so whichever spelling was stored would have marked
  the other one's readers wrong in the cloze box. One row added; `gradeCloze` transforms the ANSWER, so both
  spellings now grade correctly.
  **And `ww2-120` is the third reason, which is the one to read before planning a historiography card**:
  *the debate over appeasement* has no name of its own that anything openable defines, so it is answered by
  **`Guilty Men`**, the 1940 polemic that fixed the popular verdict — a contemporary argument rather than a
  modern scholar, which is what the plan's two-scholar cap requires, and a card whose answer term IS a
  modern argument, so the historiography cap under "Generating cards" does not bind on it.
  **`ww2-129` is that third reason met again from the other side**: *why the Soviet Union signed* is a
  question rather than a term, and no openable work names the motive, so the card is answered by
  **`Maxim Litvinov`** — the commissar whose dismissal on 3 May 1939 is where the change of course is
  documented and datable, in the German chargé's own telegram and in the American reports of the day.
  **A MOTIVE LINE WANTS THE MOMENT THE MOTIVE BECAME VISIBLE**, not a paraphrase of the motive.
  **AND `ww2-133` IS A FOURTH REASON, WHICH IS THE ONE TO CHECK FOR FIRST**: its line is
  *Franklin D. Roosevelt and the approach of war*, and `Franklin_D._Roosevelt` has been a cited glossary
  term since Phase 2 of the citation pass, so the pairing rule was already satisfied and the line had no
  term of its own left to teach. It is answered by the **`Quarantine Speech`** instead. **A LINE NAMED
  AFTER A PERSON THE GLOSSARY ALREADY HOLDS WANTS THE MOMENT, NOT THE MAN** — and the check is one command
  against the glossary keys before the research starts, not after.
  `ww2-140` is `ww2-120`'s reason a third time: *was the war inevitable?* is a question, the plan cards the
  origins debate as an argument rather than as people, so it is answered by the **`Hossbach Memorandum`**,
  the one document the argument turns on — with the IMT judgment's record of the defence's answer to it on
  the same card, which is what keeps the historiography inside the cap.
  One thing that batch measured and did not act on: `Neville_Chamberlain` is deliberately denied the
  bare alias **Chamberlain**, because the corpus's eleven surfaces include Austen twice and Joseph once,
  and an alias right six times and wrong three is worse than none. Not part of the
  site.
- **📖 `docs/ww1-card-plan.md` — READ BEFORE WRITING A `ww1-` CARD.** The **1000-card running order for
  the First World War collection** (`ww1`): every card's number, topic and deck, fixed in advance across
  9 decks and 37 leaf subdecks. The twenty-fifth of the planned collections and the fourteenth history
  one; the node, its tree, its `COLL_THEME` hue and a new `ICON_SYMBOLS` mark (`wire`) ship with the
  plan. **It is the most OVERLAPPED collection on the shelf and the overlap was measured rather than
  guessed** — roughly a hundred lines elsewhere already touch the war: `fr-670`–`fr-700` (31, an entire
  France subdeck), `wh-871`–`wh-895` (25), `us-761`–`us-781` (21), `ru-531`–`ru-550` (20), twelve
  scattered `ww2-` lines carding the peace as the SECOND war's origin, and one card each in China,
  India, Japan and Korea. **The division of labour is one sentence: a national collection cards what the
  war did to that country; this collection cards the war** — so `ru-533` is the Romanovs' first
  disaster and `ww1-168` is the encirclement at Tannenberg. **The peace is the one place the rule runs
  the other way**, `ww2-004` carding Versailles as the thing the 1930s reacted against; write that pair
  deliberately. The World History plan is the authority that this collection was anticipated: it says
  outright that *"a reader who wants the Somme in depth is served by a war collection rather than by a
  world survey"*.
  **Read its six scope decisions before writing anything**, of which three carry the weight. **It is
  not a Western Front collection** — deck 3 gets 130 cards and deck 4, everywhere else, gets 130 too,
  deliberately equal, since more than half the war's soldiers died outside France and Belgium. **The
  war does not end on 11 November 1918**: fighting ran on in Russia, the Baltic, Poland, Anatolia and
  Ireland into 1923, deck 9 carries a 25-card subdeck on it, and `ww1-950` cards the question. And
  **the Armenian genocide is carded as a genocide, at length, in a 20-card subdeck of its own** rather
  than as a footnote to Gallipoli, with `ww1-779 Denial of the Armenian genocide` carding the Turkish
  state's position AS AN ACCOUNT — the house rule about a state's account of its own actions, applied
  to the hardest case this subject offers.
  **Only ONE modern scholar is named in the whole thousand lines** (Fritz Fischer, `ww1-997`, because
  the Fischer controversy was an event in West German public life), so the two-scholar cap has a slot
  to spare and should keep it. **Twelve lines are written as QUESTIONS and that is a ceiling rather
  than a licence** — each is a place where the answer term is an argument or a document rather than an
  event, the shape `ww2-140` already uses. **The glossary starts almost from nothing**: measured
  against the shipped corpus the war's own vocabulary yields SIX existing terms, with no
  `Trench_warfare`, no `Western_Front`, no `Battle_of_the_Somme` and no `Armenian_genocide`, so expect
  it to grow faster here than anywhere since Korea. The next card to write is the lowest `ww1-NNN` not
  yet in `data.js`; the index table under "THE PLANNED COLLECTIONS" is the lookup. **No card has been
  written yet.** Not part of the site.
- **📖 `docs/architecture-card-plan.md` — READ BEFORE WRITING AN `arch-` CARD.** The **1000-card
  running order for the Architecture collection** (`arch`): every card's number, topic and deck, fixed in
  advance across 9 decks and 39 leaf subdecks. The twenty-sixth of the planned collections and the eighth
  that is not history; the node, its tree, its `COLL_THEME` hue, a new `ICON_SYMBOLS` mark (`arch`) and a
  `COLLECTION_SECTION` row ship with the plan.
  · **IT IS THE SECOND COLLECTION IN "The Arts", AND THAT ROW IS THE ONE PIECE OF REGISTRATION THE LAST
    TWO COLLECTIONS DID NOT NEED.** `sectionOf` returns History for anything `COLLECTION_SECTION` does
    not name, which is right for the First World War and for Mesopotamia and wrong here — and it is not a
    judgement: **the Visual Art plan created that heading for exactly this**, saying in terms that music,
    architecture, theatre and literature "are the siblings a heading is for" and that a second one "costs
    a row in COLLECTION_SECTION and nothing else". This is that second one.
  · **THE SUBJECT IS HOW BUILDINGS ARE DESIGNED AND BUILT, AND DECK 1 IS WHAT SAYS SO.** 115 cards on
    load and span, materials, light and heat and water, and the drawing come FIRST, before any period at
    all — Mesopotamia's evidence-deck shape, and for its reason: **every later card inherits them.** A
    reader who has met the arch, thrust and the buttress can be told in ten sentences why Beauvais fell;
    writing the Gothic deck first would mean re-explaining the same mechanics twenty times over. **Only
    about a fifth of the thousand names one building**, and a monument earns its slot the way a genus does
    in the Dinosaurs plan — the Parthenon is here for entasis and the optical refinements, Beauvais
    because it fell down.
  · **IT DOES NOT COMPETE WITH VISUAL ART FOR A SINGLE LINE, WHICH IS WORTH KNOWING BEFORE ASSUMING IT
    DOES.** `art`'s own plan rules out a movement, a technique, a school, a material, a site, a patron and
    a museum: an `art` card is one identifiable, showable, portable WORK. So the Dome of the Rock mosaics
    are `art-191` and the Dome of the Rock is `arch-444`; the Villa of the Mysteries frieze is `art-140`
    and the Roman villa is `arch-296`. **Where a building holds a famous work, `art` cards the work and
    this collection cards the building.**
  · **THE OVERLAP WITH THE NATIONAL COLLECTIONS WAS MEASURED, NOT GUESSED — roughly a hundred lines
    elsewhere already name a building**, led by Egypt (24), India (22), Rome (17), World History (15) and
    Russia (14). **The division of labour is one sentence: a national collection cards a building as an
    episode in that country's history; this collection cards how it was built and why it looks like
    that** — `ru-206` is Ivan IV's monument to the taking of Kazan and `arch-490` is nine chapels on one
    podium. **AND A NATIONAL COLLECTION'S SINGLE SURVEY LINE IS THIS COLLECTION'S SUBDECK**: `jp-990
    Japanese architecture`, `cnh-962`, `ko-943`, `ru-849` and `fr-128` are one card each where they stand
    and a whole run of cards here, so write the pair deliberately.
  · **VERNACULAR BUILDING IS CARDED, NOT JUST MONUMENTS.** Almost every building ever made was put up
    without an architect; a collection that cards only the designed exceptions teaches that architecture
    is what rich institutions commission. The yurt, the pit house, the crannog, the tulou, the Loess cave
    dwelling, the minka, the stilt house, the bahay kubo, the shophouse, the log cabin, the shotgun house
    and the bye-law terrace are all in the order.
  · **THE MODERN DECKS CARD WHAT FAILED AS WELL AS WHAT WAS BUILT** — Pruitt-Igoe, Ronan Point, the flat
    roof, facadism, urban renewal — because the modern movement is where a survey most easily becomes a
    catalogue of manifestos, and **an architect's own manifesto is a source for what he CLAIMED and not
    for what he built**: *Vers une architecture* is evidence about Le Corbusier's programme and not about
    whether Villa Savoye leaked.
  · **THE GLOSSARY TRAP IS ECONOMICS'S AT A LARGER SCALE: the vocabulary is ordinary English words used
    technically** — plan, section, elevation, order, bay, arch, column, wall, frame, core, shell, load,
    span, site, scale. **Almost none may claim its bare surface**, on `Life_(biology)`'s rule; `Arch` is
    the sharpest, being a prefix (archbishop, archive, archaeology, archon, archipelago) as well as a
    word. **And EIGHTEEN of its terms already exist** — `Doric_order`, `Ionic_order`, `Corinthian_order`,
    `Architrave`, `Pediment`, `Cyclopean_masonry`, `Ziggurat`, `Stupa`, `Gothic_architecture`,
    `Parthenon`, `Colosseum`, `Hagia_Sophia` and the rest — so **WIDEN rather than re-key**, since
    `add-glossary.js` overwrites in silence.
  · **A MODERN BUILDING'S PICTURE IS NOT AUTOMATICALLY FREE**, unlike a medieval one: freedom of panorama
    covers exterior photographs in Britain, Germany and much of the Commonwealth and does NOT in France,
    Italy, Greece, Belgium or the United States for buildings after 1990. **Check Commons before promising
    a picture for a twentieth-century card.**
  The next card to write is the lowest `arch-NNN` not yet in `data.js`; the index table under "THE PLANNED
  COLLECTIONS" is the lookup. **No card has been written yet.** Not part of the site.
- **📖 `docs/middleearth-card-plan.md` — READ BEFORE WRITING A `mid-` CARD.** The **1000-card running
  order for the Middle-earth collection** (`middleearth`): every card's number, topic and deck, fixed
  in advance across 9 decks and 40 leaf subdecks. The twenty-seventh of the planned collections and
  **the first whose subject is a work of fiction**; the node, its tree, its `COLL_THEME` hue, a new
  `ICON_SYMBOLS` mark (`ring`) and a `COLLECTION_SECTION` row (`The Arts`, the third under that
  heading) ship with the plan. The card prefix is `mid-` because **`me-` is Ancient Mesopotamia's**,
  which is exactly the collision `test-card-plans.js` checks for.
  · **FOLIO'S CONTENT RULES WERE WRITTEN FOR HISTORY AND SCIENCE AND THIS COLLECTION IS NEITHER, SO
    READ "The one thing to read before writing anything" FIRST.** **What changes is that a card is
    about a TEXT and never about a world**: "Beren cut a Silmaril from Morgoth's crown" is not a fact
    and "the *Quenta Silmarillion* as published in 1977 says he did" is one. **What does not change is
    anything else** — five sources with markers, the pairing rule, ten sentences in two blocks of five
    at 270–330 words, and `add-card.js` refusing a card that breaks any of it.
  · **THE CANON PROBLEM IS THE SPINE AND IT HAS FOUR RULES.** Tolkien published four books of the
    legendarium and left sixty years of contradictory drafts; *The Silmarillion* is an edited
    construction its editor documented across twelve further volumes. So **a card names the text it is
    following** wherever the texts differ; **a late draft is dated, not ranked**, the latest material
    being often the least settled; **a genuinely open question is carded as open** (Orc origins, what
    Bombadil is, whether the flat world survives) on Astronomy's Hubble-tension rule; and **an
    adaptation's invention is never the book's** — Arwen at the Ford, Faramir at Osgiliath, Tauriel,
    the Dead at the Pelennor. Decks 2–5 card the books and say nothing about the films; deck 8 cards
    the changes as changes.
  · **MOST CARDS CANNOT CARRY A PICTURE, AND THAT IS COPYRIGHT RATHER THAN EFFORT.** Tolkien died in
    1973, so his prose, paintings, maps and calligraphy are in copyright until 2044 in
    life-plus-seventy countries, and film stills, production art, covers and game screenshots are in
    copyright too — against a bar of PD / CC BY / CC BY-SA. **This is the collection's stated
    reason-why-not, given once for the whole thousand**, so do not go looking: a Tolkien illustration
    that appears to be on Commons is very likely a mis-licensed upload. **What IS free is deck 1** —
    Sarehole, Perrott's Folly, Exeter and Merton, the Wolvercote grave, the Somme — **and the sources
    subdeck** (the *Beowulf* manuscript, the Exeter Book, the Codex Regius, the Franks Casket, Sutton
    Hoo, Gallen-Kallela) **and deck 8's filming country**, New Zealand having freedom of panorama.
    Expect 80–120 of the thousand to carry one. **The adaptation decks have the one thing the rest do
    not, `card.video`**: a rights-holder's own official trailer is a legitimate link and the CSP
    already allows `youtube-nocookie.com`.
  · **FIVE OF TOLKIEN'S OWN SOURCES ARE ALREADY IN FOLIO'S LIBRARY AND ONE HAS ITS ORIGINAL COLUMN** —
    `beowulf` ships with `beowulf.ang`, and `poetic-edda`, `prose-edda`, `morte-darthur`,
    `song-of-roland` and `virgil-aeneid` are all there — so **`mid-sources` can carry `card.quote` and
    no other subdeck can**, the Library taking only work whose copyright has expired. **Do not write a
    `quote` block naming a Tolkien text.**
  · **AN IN-WORLD DATE IS NOT A DATE `cardYears` MAY SORT ON.** "T.A. 3019" parses as nothing, and
    teaching it to parse would put the War of the Ring in the third millennium — so **an in-world card
    is dated by its TEXT** (the Pelennor card is dated 1955, by *The Return of the King*) and the
    in-world date goes in the prose. **Read the sort year back after any date line in decks 3–5.**
    For the same reason **`undatable: true` will be set on most game-reachable cards in those decks**,
    while a card about a book, a film or a person takes none.
  · **THE OVERLAPS WERE MEASURED AND THERE ARE NONE — the first collection on the shelf of which that
    is true.** No plan names Tolkien, no shipped card's answer term touches the subject, and **not one
    of the 3,838 glossary terms is a Middle-earth term**, so expect the glossary to grow faster here
    than anywhere since Korea. **The trap is the OPPOSITE of Economics'**: most of the vocabulary is
    invented proper nouns claiming no English surface, and the danger is the handful of general fantasy
    words — `Elf`, `Dwarf`, `Orc`, `Troll`, `Wizard`, `Dragon`, `Ring`, `Shire`, `Mark`. **`Dwarf` is
    the sharpest**, Astronomy holding white dwarfs and dwarf planets; key them `Elf_(Middle-earth)` on
    `Life_(biology)`'s rule and key the Ring `One_Ring`.
  · **TWO OF THE THREE MAIN JOURNALS ARE OPEN ACCESS** — *Mythlore* and the *Journal of Tolkien
    Research* — with *Tolkien Studies* refereed and paywalled, and Hammond and Scull, Shippey, Flieger,
    Garth and Carpenter as the standard works. **A FAN WIKI IS NOT A SOURCE**: Tolkien Gateway and the
    One Wiki are the first results for nearly every line here, are largely uncited and routinely
    present film material as Tolkien's. **A maker's commentary is a source for what the maker says, not
    for what the work does** — the Architecture plan's manifesto rule in another medium — and the
    business cards rest on the public docket (the 2008 Tolkien Trust suit, the 2012 suit settled in
    2017) rather than on the trade press's summary of it.
  The next card to write is the lowest `mid-NNN` not yet in `data.js`; the index table under "THE
  PLANNED COLLECTIONS" is the lookup. **No card has been written yet.** Not part of the site.
- **📖 `docs/westeros-card-plan.md` — READ BEFORE WRITING A `wes-` CARD.** The **1000-card running
  order for the Westeros collection** (`westeros`): every card's number, topic and deck, fixed in
  advance across 9 decks and 41 leaf subdecks. The twenty-eighth of the planned collections and the
  **second whose subject is fiction**; the node, its tree, its `COLL_THEME` hue, a new `ICON_SYMBOLS`
  mark (`raven`) and a `COLLECTION_SECTION` row (`The Arts`, the fourth under that heading) ship with
  the plan. **Read the Middle-earth plan's "one thing to read before writing anything" first** — its
  argument that a card is about a TEXT and never about a world is this collection's too, and is not
  repeated there at length. **The collection is called Westeros because the world has no name**: the
  books say "the known world", the series is named after a song, and the two alternatives each
  exclude half the franchise.
  · **THREE THINGS DIFFER FROM MIDDLE-EARTH AND EACH DECIDES A DECK.** **The series is unfinished** —
    *A Dance with Dragons* was published in 2011 — so a card describing the story describes **where
    the last published book left it**, in those words, and never depends on an ending nobody has read.
    **The television series finished first, in 2019, with a different ending**, so decks 2–6 card the
    books and say nothing about the show, and deck 8 cards the show's departures AS departures. And
    **one primary source is an avowed liar**: *Fire & Blood* and *The World of Ice & Fire* are written
    by in-world maesters who give one event three incompatible accounts and decline to choose, so
    where they disagree **the card gives the disagreement**, as a Mesopotamia card gives a range.
  · **📖 THE "DIFFICULT MATERIAL" SECTION IS THE ONE TO READ BEFORE ANY CARD, NOT JUST THE OBVIOUS
    ONES.** This franchise contains sustained sexual violence, torture and the killing of children,
    and Folio is written for an upper-secondary reader. **A card names what happens and never renders
    it** — the Psychology plan's describe-never-diagnose rule against a different danger. **Where a
    sexual assault must be named the card gives three things and stops**: what happened, to whom, and
    what the argument about it is, which is the Korea plan's rule for the hardest colonial subjects.
    **No card is written from the position of enjoying cruelty**; a violent set piece is carded for
    what it does to the story, which is also the only interesting question. **Child characters are
    stricter still**: `wes-733` and `wes-734` are about the ADAPTATION's ageing-up decision and the
    criticism of it, and no other card pairs a child character with sexual content. The material that
    must be carded lives in the criticism decks, where the scholarship actually discusses it.
  · **THE HUE FOUND A REAL GAP, WHICH IS RARE THIS LATE.** The shelf's six reds all lean ORANGE
    (China, Russia, the Indonesian and Mandarin decks, Korea, Visual Art, all between hue 25 and 40)
    and Japan's kuwazome is a red-purple at 345 — so the carmine corner at hue 0–8 is empty.
    `#B32057` stands **21.3, above the median of 20.1**, density 5, at 6.4:1 against white, and
    **crimson belongs to no house**: the Red Keep, the Red Wedding, the red comet, the red priests and
    every heart tree's leaves. **DO NOT DRIFT IT LIGHTER** — the same family at L 43–48 scores better
    and renders as raspberry pink. Blood-orange red (17.1, ten neighbours) and cold slate-blue (18.7,
    eight) were measured and refused.
  · **NOTHING HERE CAN CARRY A PICTURE FROM THE BOOKS OR THE SHOW AND THE AUTHOR IS ALIVE**, so the
    copyright wall is total against a bar of PD / CC BY / CC BY-SA. That is the stated
    reason-why-not, given once for the thousand. **What IS free is the history deck** (Towton,
    Bosworth, Hadrian's Wall, siege engines, manuscript illumination) **and the filming locations** —
    Northern Ireland, Croatia, Iceland, Spain and Malta all have freedom of panorama. Expect 60–90 of
    the thousand to carry one. **`card.quote` is unavailable with no exception**, the Library holding
    none of this collection's sources; the screen decks have `card.video` for a rights-holder's own
    upload.
  · **THE OVERLAPS ARE SMALL AND ALL IN DECK 1.** No plan names Martin or the series. France holds the
    Hundred Years' War (30 cards), `wh-368 Hadrian's Wall` is shipped, Rome holds Hadrian and
    Architecture his villa — and **the Wars of the Roses appear in no plan on the shelf**, which is a
    gap in World History rather than an overlap. **The division of labour is that a history collection
    cards the event and `wes-history` cards what a novelist made of it**; do not let that deck become
    a second history collection.
  · **THE GLOSSARY TRAP IS THE OPPOSITE OF MIDDLE-EARTH'S AND SHARPER.** Tolkien's vocabulary is
    invented proper nouns claiming no English surface; **Martin's is ordinary English words used as
    names** — Stark, Wall, Hand, Watch, North, Reach, Vale, Mountain, Hound, Crown, Throne, Winter,
    Faith, Citadel, Storm. **`Stark` is the sharpest, being an ordinary English adjective the corpus
    uses in its ordinary sense.** Key them `House_Stark`, `Hand_of_the_King`, `Night's_Watch` on
    `Life_(biology)`'s rule. Not one of the 3,838 shipped terms is a Westeros term, but **`Citadel`,
    `Crown_Dependency`, `Winter_War`, `Middle_Ages` and `Lion_Gate` all exist and mean something
    else** — do not re-key any of them.
  · **SOURCING IS THINNER AND YOUNGER THAN TOLKIEN'S AND MOSTLY PAYWALLED** — there is no *Mythlore*
    here. The medievalists are the people to prefer on the realism question (*The Public Medievalist*
    is free and is written by them), and DOAJ and OpenAIRE are worth searching before assuming a paper
    is shut. Cite the novels by **chapter**, which is stable where pagination is not. **Martin's blog
    and the *So Spake Martin* archive are evidence of intention and not of text** — the Architecture
    plan's manifesto rule in a third medium — and **he has contradicted himself, so date the
    statement**. A fan wiki is not a source.
  · **AN IN-WORLD DATE IS WORSE THAN USELESS HERE**: "283 AC" parses as the year 283 and would file
    Robert's Rebellion in the Roman empire. A card is dated by its TEXT, and **`undatable: true`
    belongs on nearly every game-reachable card in decks 3–6**.
  The next card to write is the lowest `wes-NNN` not yet in `data.js`; the index table under "THE
  PLANNED COLLECTIONS" is the lookup. **No card has been written yet.** Not part of the site.
- **📖 `docs/coldwar-card-plan.md` — READ BEFORE WRITING A `cw-` CARD.** The **1000-card running order
  for the Cold War collection** (`coldwar`): every card's number, topic and deck, fixed in advance
  across 9 decks and 36 leaf subdecks. The twenty-ninth of the planned collections and the fifteenth
  history one; the node, its tree, its `COLL_THEME` hue and a new `ICON_SYMBOLS` mark (`trefoil`) ship
  with the plan. **It needs NO `COLLECTION_SECTION` row** — `sectionOf` returns History for anything
  the table does not name, so the correct action for a history collection is to add nothing, which is
  the France plan's rule and this is the second collection it applies to.
  · **IT IS A GLOBAL HISTORY, NOT A DUEL, AND THE ARITHMETIC IS THE ARGUMENT.** Deck 5 gives **120
    cards to Asia** and deck 6 **120 to the rest of the world** against 110 for divided Europe and 110
    for the two superpowers at home — **240 of the thousand outside Europe and North America**, which
    for a subject written overwhelmingly from Washington and Moscow is a deliberate correction, and is
    also where the dying happened. **Both superpowers' accounts of their own actions are carded as
    accounts**, symmetrically and hard, and so are the client states' — the DPRK on Korea, the junta
    on Chile, the normalisation histories on 1968.
  · **THE ASYMMETRY OF THE EVIDENCE IS THE METHODOLOGICAL FACT AND `cw-955` IS THE CARD.** Western
    archives have opened on a statutory timetable for fifty years; the Soviet ones opened suddenly in
    the 1990s and **the Russian ones have substantially re-closed**. The effect is systematic — it is
    easier to write a well-evidenced account of American deliberation than of Soviet, which makes
    American decisions look explicable and Soviet ones opaque — and **every card inherits it**. **A
    DECLASSIFIED DOCUMENT IS EVIDENCE OF WHAT AN AGENCY WROTE, NOT OF WHAT HAPPENED**: an estimate is a
    guess with a letterhead, and **a card citing NSC-68 for what the Soviet Union was doing has cited
    an American argument about the Soviet Union.** Memoirs are the weakest source here and there are
    hundreds.
  · **THE SOURCES ARE THE BEST ON THE SHELF AND MOSTLY FREE** — the Wilson Center Digital Archive, the
    National Security Archive, the full-text *Foreign Relations of the United States*, and the CIA
    reading room. The journals are paywalled; search DOAJ and OpenAIRE first.
  · **INTELLIGENCE IS CARDED FOR WHAT IT DID TO POLICY, NOT AS A GENRE** — the popular literature is
    the largest part of this subject and much of it is unverifiable, so a card needs a document or a
    scholarly reconstruction rather than a good story, and says so where the claim rests on one
    defector's word. **THE NUCLEAR CARDS GIVE THE NUMBERS AND NEITHER MINIMISE NOR PREACH**, and the
    near-miss subdeck's argument (`cw-324`) is about systems rather than luck.
  · **THE TWO-SCHOLAR CAP IS SPENT IN `cw-history` AND DELIBERATELY** — **William Appleman Williams
    and John Lewis Gaddis**, because the revisionist turn and the post-revisionist synthesis were
    events in American public argument. **Every other historian is carded as an argument rather than a
    name.** And **nothing is written as though the outcome was obvious**: `cw-195 Why 1989 surprised
    everybody` and `cw-892 Was the collapse inevitable?` exist so that teleology is a subject rather
    than a habit.
  · **THE OVERLAP IS REAL AND WAS MEASURED: 66 card lines across 13 plans** — World History 17 (the
    headline set, one card each), the United States 15, Russia 12, Korea 10. **The division of labour
    is that a national collection cards what the Cold War did to that country and this collection
    cards the Cold War**, so `ru-706` is the missile crisis as Soviet history and `cw-301`–`cw-309` are
    nine cards on the crisis. **KOREA IS THE SHARPEST PAIR**: `ko-751`–`ko-785` is the war from inside
    Korea and `cw-464`–`cw-487` is the same war from outside — read the `ko-` card before writing its
    twin.
  · **THE HUE'S EDITORIAL CONSTRAINT CAME FIRST, WHICH IS UNUSUAL: it may not be either side's**, so
    the sweep excluded red and blue and what survives is concrete grey. **`#4C5064`'s numbers are the
    worst yet accepted — 19.2, below the median of 20.1, and DENSITY 9, equal to the shelf maximum** —
    and the argument carrying it is that the four greys are genuinely four colours (iron L 27 warm,
    this L 34 cool, field grey L 45 olive, slate L 51 blue-green). What scores better is a periwinkle
    at 20.6 that means nothing. **Check the swatch, not the number, before moving it.** The icon is the
    radiation trefoil, which belongs to neither side; **a mushroom cloud was refused, and not on
    legibility.**
  · **`undatable` IS RARELY RIGHT HERE**, unlike the two fiction collections: almost everything
    happened at a datable moment, which makes this unusually good Timeline material. The exceptions are
    the doctrines — containment, deterrence, bipolarity, the proxy war. **The glossary trap is the
    ordinary-word one**: `stability`, `escalation`, `linkage` and `containment` must not claim their
    bare surfaces, `The_Wall` is Westeros's problem too, and **`SALT` must not claim `salt`.**
  The next card to write is the lowest `cw-NNN` not yet in `data.js`; the index table under "THE
  PLANNED COLLECTIONS" is the lookup. **No card has been written yet.** Not part of the site.
- **📖 `docs/vikingage-card-plan.md` — READ BEFORE WRITING A `vk-` CARD.** The **1000-card running
  order for the Viking Age collection** (`vikingage`): every card's number, topic and deck, fixed in
  advance across 9 decks and 39 leaf subdecks. The thirtieth of the planned collections and the
  sixteenth history one; the node, its tree, its `COLL_THEME` hue and a new `ICON_SYMBOLS` mark (`axe`)
  ship with the plan. **It needs NO `COLLECTION_SECTION` row**, the France rule, and this is the fourth
  collection it applies to.
  · **THE CENTRAL CORRECTION IS THAT `víkingr` IS A JOB, NOT A PEOPLE** — a man on a raiding voyage —
    and the overwhelming majority of the people in this collection never went on one. So the shares
    are stated rather than left to drift: **120 cards on farming, law, craft and trade, 120 on belief
    and 100 on the ships**, against 220 for the raids and settlements west and south. `vk-235` *The
    word Viking and what it meant* sits early in deck 3 so a reader meets the correction before the
    raids. **No card may use "the Vikings" as the subject of a sentence about ordinary Scandinavian
    life.**
  · **THE EVIDENCE IS THE SPINE AND DECK 1 IS WHAT SAYS SO** — 30 cards on the sources, before any
    raid, because this subject's evidence is lopsided in a way that shapes every conclusion drawn from
    it. **Nearly all the contemporary writing is by the victims**, the Scandinavian accounts are
    **sagas written two to three centuries later** by Christians about pagans, and the eyewitness
    descriptions of Scandinavians in their own element are **Arabic**. `vk-004`, `vk-012` and `vk-016`
    carry it and **every other card inherits them**.
  · **A SAGA DATE IS NOT A DATE.** A saga written in 1250 giving a year for an event in 980 is evidence
    of thirteenth-century tradition, so where the only date is a saga's the date line **says so in
    words or is left empty** — `test-date-line.js` catches the alternative, a non-empty line yielding
    no sort year. Two dates are carded as genuinely contested: Iceland's conversion (`vk-596`) and the
    start of the Viking Age (`vk-110`).
  · **THE PERIOD IS ABOUT 750 TO 1100, NOT 793 TO 1066** — the familiar dates are an English artefact
    (a raid on an English monastery and an English battle), and `vk-965`'s honest answer is that the
    period is a convenience.
  · **THE SLAVE TRADE IS CARDED PLAINLY** across ten lines rather than as a footnote to the trade
    cards, with **`vk-029` *The silence of the enslaved in the record*** stating the evidential problem.
    And **the horned helmet, the nineteenth-century romanticism and the modern extremist appropriation
    are carded in deck 9** (`vk-973`, `vk-976`, `vk-978`, `vk-979`) — which is also why the collection
    does not wear a valknut.
  · **`Vikings` IS ALREADY A GLOSSARY TERM AND IT ALREADY CLAIMS THE BARE ALIASES *Viking* AND *Viking
    Age*.** Twenty-four of this collection's terms exist already, so **`add-glossary.js` would
    overwrite them in silence** — the Korea `Seoul` scar, and here it would land on the collection's own
    name. **Widen, do not re-key.** **The ordinary-word trap is the worst on the shelf**: measured over
    the corpus, **`thing` occurs in 209 abstracts**, `ship` 80, `hall` 79, `shield` 70 — key them
    `Thing_(assembly)` and the rest on `Life_(biology)`'s rule. Eight of the collection's own words
    measure ZERO in the corpus and may claim their bare surfaces: `rune`, `longship`, `thrall`,
    `skald`, `jarl`, `berserk`, `fjord`, `saga`.
  · **THE HUE IS THE WORST-SEPARATED ON THE SHELF AND FOUR HUES ARE PACKED INTO HALF A UNIT OF IT** —
    `#782C00` stands 18.8 from the German deck's brown, 18.9 from Mesopotamia's ochre, 19.0 from the
    Spanish deck's burnt orange and 19.2 from Russia's red, against a median of 20.0. Density 6 is
    better than the median 7. **Every colour the subject actually means was measured and refused** —
    iron grey is **4.0** from the Second World War's own hue — and the one candidate that survived on
    numbers, a cold Atlantic blue, was refused because **Greece's hue IS the Aegean**. Do not re-sweep,
    and **do not drift it lighter**: every softening was measured and costs separation fast.
  · **THE ICON IS AN AXE BECAUSE A THOR'S HAMMER WILL NOT RENDER**, and the plan records fifteen
    proportions of it. Two general rules came out of that: **a symmetric object on a stem cannot carry
    this slot** (head-down it is a plant pot, head-up it is the letter T, and every legible hammer glyph
    escapes that by being asymmetric, which a Mjölnir is not), and **a blade beside the top of an
    upright haft reads as the letter P**, so the haft is DIAGONAL and CROSSES the blade. **What the axe
    costs is stated rather than hidden**: it leans on the warrior image deck 9 spends 25 cards unpicking,
    and if a legible non-martial construction is ever found it should replace this.
  The next card to write is the lowest `vk-NNN` not yet in `data.js`; the index table under "THE
  PLANNED COLLECTIONS" is the lookup. **No card has been written yet.** Not part of the site.
- `docs/geography-card-plan.md` — the running order for the **United States collection** (`geo-us`, under the
  Geography SECTION), and **the
  only plan that is not a thousand cards**: it is fifty states (`geo-001`–`geo-050`) and
  their fifty capitals (`geo-501`–`geo-550`), a capital being `geo-500+N` for state `N` so the two decks
  pair by number. The eleventh planned collection and the only one whose cards use the **map card** format,
  so the file describes the format as well as the order: what `map` and `facts` are, why a map card carries
  no extra phrasings and a short question, why it is kept out of the minigames, and **the accessibility
  limitation stated rather than papered over** — the shape is the whole question, so there is no text
  alternative that does not answer it. It also carries the three glossary collisions already waiting
  (`Alaska`, `Olympia`, `Georgia`), the reachable-source spine (Census CSVs, Library of Congress state
  guides, National Park Service), and the finding that `history.house.gov` serves a 200-status error
  document. The next card is the lowest `geo-NNN` not yet in `data.js`; see the "GEOGRAPHY" bullet under
  "Generating cards & glossary entries". Not part of the site.
- `docs/world-geography-card-plan.md` — the running order for **World Geography** (`geo-world`, the second
  collection of the Geography SECTION), and the second plan that is not a thousand cards: it is **471
  cards** — 233 countries and territories (`gw-001`–`gw-233`) and 238 capitals (`gw-501`–`gw-733` with
  seven numbers deliberately unused, plus `gw-751`–`gw-762` for the extra seats of the eleven countries
  that have more than one — twelve cards, South Africa having two of them) — using the same **map card** format the United States collection uses, so
  it points at `docs/geography-card-plan.md` for the format rather than restating it. **It is SORTED BY
  POPULATION, largest first, and the order is FIXED at planning time and never re-sorted**: a card id is
  a permanent address, so re-sorting would move cards between ids and silently repoint every reader's
  schedule and every shared link. A card's own population figure is researched and cited when the card is
  written — **the two will drift apart, and that is expected rather than a fault**. Three things in it are
  decisions rather than lists. **Which entities are in the deck is THREE CHECKABLE RULES rather than a
  judgement per country** — an ISO 3166-1 code of its own, a shape in `world.js`, and a settled population
  with an administrative seat — which is what keeps Folio out of every sovereignty argument it would
  otherwise be making 233 times; the deck is called *The countries and territories* and every question
  asks for "the country or territory shaded on the map", which is true of all of them. **Eleven countries
  have more than one seat**, over twelve cards, and the plan says which each card asks for. **THREE
  CAPITALS ARE DEFERRED, numbered but not written, and they are not all the same refusal**: `gw-596`
  Jerusalem and `gw-624` Palestine's seat, because a card that shades a shape and asks for one word
  cannot hold a question whose answer is the dispute; and `gw-695` Saint Helier, which is a SOURCING
  refusal rather than a political one — nothing openable from here calls it the capital or the seat of
  the States, so it waits on one field rather than on research, and it stays deferred even though its
  country card `gw-195` Jersey has shipped.
  · **📖 `docs/geography-background-plan.md` — READ BEFORE REWRITING A `gw-` BACKGROUND.** These
    backgrounds were written out of the recognition guide, which is written from the American point of
    view, so they are histories of *American recognition of* the country rather than histories *of* it.
    **RUN `node .claude/gw-audit.js` FOR THE FIGURES RATHER THAN QUOTING ANY** — this bullet stated
    three and two of them were wrong within a day, because the sweep behind them was never written
    down; the script is report-only, exits 0, and answers all four rules plus the date lines at once.
    **THE FOURTH RULE IS THAT A BACKGROUND MAY NOT LIST THE COUNTRIES THAT BORDER IT**: the card draws
    the country on a globe with every neighbour around it, so the neighbours are the one thing on it a
    reader can already see. **The replacement is the SAME sentence with each neighbour swapped for the
    sea, the region or the landform it stands in**, which keeps the bearings and the length and needs no
    new source; a SEA is not a country and stays, a HISTORICAL mention of a frontier is the country's own
    history and stays, and an ADJECTIVE ("the Cameroonian border") counts and does not.
    The plan holds the rules asked for, why this cannot be a find-and-replace (removing a third of the
    sentences orphans the citations that stood on them, and `add-sources.js` rightly refuses that), the
    sources the rewrite needs, fifteen batches, and — moved out of here — what each shipped batch found:
    the per-country sources that make the pass possible and what each carries, the countries that have no
    AQUASTAT profile at all and what replaced that recipe, and the rule that **an AQUASTAT URL must be
    READ, never COMPOSED** (eight of twelve guesses were wrong and one pointed at another country's
    profile — and **a 200 on a `.pdf` address is not a PDF**). **A COUNTRY THE RECOGNITION GUIDE HAS NO
    PAGE FOR CAN STILL BE WRITTEN**, resting on a MILESTONE, which is about an event rather than a state.
    **THE COUNTRY HALF IS FINISHED — G1–G20 have shipped and all 233 backgrounds are rewritten**
    (`gw-001`–`gw-233`), each five sentences of landform, water and climate over five of the country's
    own history. **THE CAPITAL HALF IS FINISHED TOO — C1–C39 have shipped and the audit reads
    ZERO on all four rules** (Sep 2026). Its recipe is its own — the WMO's per-city normals, UNdata's
    capital fields AND THEIR FOOTNOTES, an open paper's Study Area, the city's own institution, and the
    constitution — and its first rule is that **a capital card may not name its own country**, the
    grid's first row being Country. **WHAT KEEPS THE COUNT AT ZERO IS `gw-audit.js`'s DECLARED
    `ADJUDICATED` TABLE, not a corpus with nothing left in it**: ten findings were read one at a time and
    are the right answer — five cards whose own subject IS the United States or one of its territories,
    three where the grid's value stands inside a longer name (the Gulf of Riga is not Riga), and two
    naming a country for a reason rule 4's own header allows. A row matches only when the card, the rule
    AND the matched text all agree, so a new violation on an excused card still reports; **add one only
    after reading the card, and record why in the plan**. **Run `node .claude/gw-audit.js` rather than
    quoting a figure here**; the plan holds every batch's findings, among them the eleven things a
    constitution does instead of naming the capital and the four ways the WMO leg fails.
  · **AND THE BACKGROUND MAY NOT RESTATE THE FACTS GRID EITHER** (Sep 2026, on request). The grid
    prints Capital / Population / Largest city / Area two inches above the prose, so a background
    giving those figures again makes the reader read the same number twice. **264 echoes across 124
    cards were cleared in one pass** — the whole Geography section but China, which was already
    clean. **📖 `.claude/facts-echo.js` — READ ITS HEADER BEFORE WRITING A MAP CARD**, for the two
    tiers (a figure is refused, a name is a judgement), for why a RANK, a DENSITY or a SHARE is the
    right replacement rather than a deletion, and for the three declared findings that are numbers
    measuring something else.
  · **A GEOGRAPHY CARD'S DATE LINE CARRIES DATES, NOT A CENSUS** (Sep 2026, on request). The population
    is already in the facts grid two inches above. **A card with nothing else datable gets an EMPTY date
    line rather than a filler row**, which `test-date-line.js` is what caught — a non-empty line yielding
    no sort year is a card that STATES a date and cannot be ordered by it. **And a population is written
    to three significant figures**; a population GROWTH rate is not a population figure and is left alone.
  Not part of the site.
- `docs/china-geography-card-plan.md` — the running order for **China** (`geo-china`, the third
  collection of the Geography SECTION), and the third plan that is not a thousand cards: it is **58
  cards** — the 31 provincial-level divisions of mainland China (`gc-001`–`gc-031`) and the 27
  provincial capitals (`gc-501`–`gc-531`, four numbers deliberately unused) — on the same **map card**
  format, so it points at `docs/geography-card-plan.md` rather than restating it. **IT IS COMPLETE**:
  all 58 shipped in Aug 2026, each with a paired glossary term at the citation bar and a picture, so the
  plan is now a record of what was decided rather than a queue of work. **Sorted by
  population, largest first, and fixed at planning time**, on the same reasoning *The world* gives.
  Four things in it are decisions rather than lists. **WHICH DIVISIONS ARE IN IT COMES OUT OF ONE
  DOCUMENT** — the National Bureau of Statistics' Seventh National Population Census, Communiqué No. 3,
  which reports "31 provinces, autonomous regions and municipalities directly under the central
  government of the Chinese mainland" — and that is also the work the order is sorted by and the work
  the NAMES follow, so the list, the order and the spelling are one source rather than three judgements.
  **HONG KONG, MACAU AND TAIWAN ARE NOT IN IT, and that is a fact about Folio rather than a claim about
  any of them**: each has an ISO 3166-1 code, each is drawn by `world.js`, and each is already a card in
  *The world* (`gw-104`, `gw-167`, `gw-060`), so carding one here would ask a shape twice on one site.
  **FOUR CAPITAL NUMBERS ARE NEVER WRITTEN** — Beijing, Shanghai, Tianjin and Chongqing are cities that
  are themselves divisions, so the shape being shaded IS the answer — and the decision is enforced by
  `window.CHINA_CAPITALS` holding 27 rows rather than by the plan saying so, which is what makes
  `add-card.js` refuse such a card. And its **sourcing survey is the one to read before writing**: every
  Chinese government host outside `stats.gov.cn` refuses the connection here, `whc.unesco.org` and
  `britannica.com` are 403, and `chinadaily.com.cn` answers and is a state newspaper, citable for what
  it is and never as an independent source. Not part of the site.
- **📖 `docs/russia-geography-card-plan.md` — READ BEFORE WRITING A `gru-` CARD, AND BEFORE ASSUMING
  ANYTHING ABOUT WHICH TERRITORY IS IN THE DECK.** The running order for **Russia** (`geo-russia`, the
  fourth collection of the Geography SECTION), and the fourth plan that is not a thousand cards: it is
  **163 cards** — the 83 federal subjects (`gru-001`–`gru-083`) and 80 administrative centres
  (`gru-501`–`gru-583`, three numbers deliberately unused) — on the same **map card** format, so it points
  at `docs/geography-card-plan.md` rather than restating it. **Sorted by population, largest first, and
  fixed at planning time**, on the same reasoning *The world* gives. Four things in it are decisions
  rather than lists.
  · **WHICH SUBJECTS ARE IN IT IS ONE CHECKABLE RULE — an ISO 3166-2:RU code of its own** — which is *The
    world*'s own first rule one level down, and it keeps Folio out of an argument it would otherwise be
    making 83 times. **Two independent sources answer 83 and they are the same 83**: Natural Earth files
    86 features under Russia, of which it codes two under UKRAINIAN codes (Crimea UA-43, Sevastopol UA-40)
    and one is an unnamed sliver; Wikidata returns 89, of which six carry no RU code. **Russia's own
    constitution as amended lists 89**, which is the Russian Federation's account of its own territory and
    is not repeated as established fact — the plan states the position, cites General Assembly resolutions
    68/262 and ES-11/4, and applies a rule set by neither party.
  · **THE QUESTION SAYS "FEDERAL SUBJECT" AND MAY NEVER SAY "PROVINCE" OR "REGION"**: the 83 are six
    different kinds of thing — 46 oblasts, 21 republics, 9 krais, 4 autonomous okrugs, 2 cities of federal
    significance and 1 autonomous oblast — so "province" is false of 37 of them and "region" gives the
    answer away on the 46 oblasts, *oblast* being conventionally translated that way.
  · **FOUR CAPITAL NUMBERS ARE NEVER WRITTEN AND THEY ARE NOT THE SAME REFUSAL.** `gru-501` Moscow and
    `gru-504` Saint Petersburg are cities that are themselves federal subjects, so the shape IS the
    answer — China's four municipalities exactly. **`gru-570` Khakassia is a DATA refusal**: Natural Earth
    draws Abakan, the capital, four to five kilometres OUTSIDE Khakassia, and all three published
    coordinates tested fall in Krasnoyarsk Krai, so the fault is the polygon and no coordinate reaches it.
    **The dot is not moved and is not snapped.** All three are enforced by `window.RUSSIA_CENTRES` holding
    80 rows rather than by the plan saying so, so `add-card.js` refuses such a card.
    **AND `gru-502` KRASNOGORSK IS A FACT REFUSAL, WHICH IS THE THIRD KIND** (Sep 2026, batch 39). The
    deck's question asks for *the administrative centre of the federal subject shaded around it*, and for
    Moscow Oblast **no source of the kind this site cites says which city that is**: its own charter — the
    CURRENT one, Law 197/2022-ОЗ of 23 November 2022, all 61 pages of it — names no centre, no capital and
    no seat of government; the state publication portal returns 0 laws on the subject; and Europe PMC and
    CyberLeninka carry the town only as a study site. The oblast is governed from Krasnogorsk and much of
    the reference literature still prints Moscow, a city that is a DIFFERENT federal subject. So the card
    is left unwritten with its number reserved and its reason recorded, `gw-596` Jerusalem's shape one
    level down. **A card that cannot ask its own question honestly is deferred, never softened.**
    **AND THE SOFTEST SOURCE DENIES IT TOO, WHICH IS WHY NO FURTHER HUNT SHOULD BE RUN** (asked Sep
    2026, whether a less official source or Wikipedia could carry it). **Russian Wikipedia's own first
    sentence says the administrative centre is NOT DETERMINED** — de facto Moscow, which is a different
    federal subject, with most of the executive bodies in Krasnogorsk — and its infobox reads *не
    определён законом*; the ENGLISH article does not make the claim at all, calling the town the centre
    of Krasnogorsky DISTRICT and citing two district-level acts for it. **A fallback source that
    contradicts the card is not a weaker source, it is an answer**: the card is closed rather than
    pending, and only a Moscow Oblast law designating a centre reopens it.
  · **THE FACTS GRID IS FILLED FROM ONE BILINGUAL ROSSTAT TABLE, AND ROSSTAT'S OWN HOSTS CANNOT BE
    REACHED FROM HERE.** `rosstat.gov.ru`, `eng.rosstat.gov.ru` and `gks.ru` fail TLS verification —
    their certificates chain to a Russian national CA nothing here carries — and `fedstat.ru` 403s;
    **the Wayback Machine serves them over its own certificate**, which is the route. The table is the
    *Russian Statistical Yearbook 2023*'s territory-and-population page, Rosreestr for the area and the
    2021 census for the population, with an English column beside the Russian one, so it spends no part
    of a card's majority-English allowance. **Reading it needed two fixes in `.claude/pdf-text.js`** —
    the whole file is object streams, and its FIGURES are set in a simple font on pages whose prose is
    CID — both of them opt-in, because neither is inert on a hybrid PDF.
  · **THE OKRUGS DO NOT NEST ON THE MAP AND THE OFFICIAL FIGURES DO.** Natural Earth's polygons tile, so
    Tyumen is drawn at its 160,185 km² proper rather than the 1,464,173 km² an official table quotes with
    Khanty-Mansi and Yamalo-Nenets in, and Arkhangelsk likewise against Nenets. **So four cards must state
    WHICH figure they give**, and no checker can see it — a with-okrugs area is a well-formed number
    correctly cited to a real table.
  · **A CAPITAL CARD'S GRID COMES FROM ROSSTAT'S TABLE 4.9 AND ITS ANSWER FROM A LADDER OF THREE.** Table
    4.9, *Cities with Population of 100 000 and Over*, carries 172 cities, which is every administrative
    centre but the eight genuinely smaller than that — so Population, Rank in Russia and the growth figure
    all come out of the one table the card cites. **READ ITS FOOTNOTE**: 2002, 2010 and 2021 are CENSUS
    counts and 2020 and 2022 are PRE-census estimates the census then corrected, so a row read straight
    across looks like a city that lost and regained a seventh of its people twice. The *X is the
    administrative centre of Y* sentence has no single source — Rosstat's own city column is ordered BY
    SIZE and lists Krasnogorsk seventh — so it is **the subject's own CONSTITUTION or CHARTER on
    `constitution.garant.ru`** (added Sep 2026, batch 21: it answers 200, is free, holds every federal
    subject's, and is the PRIMARY source the other rungs were proxies for — Tyumen Oblast's charter
    gives article 11 to it and Dagestan's constitution article 101, in the chapter on the state
    symbols; **it serves windows-1251, so decode it**, and **the slug is read off `/region/`'s own index
    and never composed**, `ustav_krasnodar` being a guess that 404s.
    **AND WHERE GARANT SERVES A REPEALED CHARTER, THE STATE'S OWN PUBLICATION PORTAL SERVES THE CURRENT
    ONE** (Sep 2026, batch 39): `http://publication.pravo.gov.ru/api/Documents?Name=<query>&PageSize=10&Index=1`
    is a JSON search needing no scraping, and the PDF is at `…/file/pdf?eoNumber=<n>` — **not** the
    `/api/File/GetFile/` path, which 404s with an HTML error document, so `file` the download rather than
    trusting the status. **`PageSize` accepts only certain values — 10 works and 3 and 20 are rejected**
    with a validation error that reads like an outage unless the body is printed. Garant's *документ
    утратил силу* on Moscow Oblast was read twice as "this subject has no charter"; the successor was on
    the portal all along. **Re-ask the charter question there for every subject Garant marked repealed or
    served as a stub.** Its PDFs are CID-encoded and **`.claude/pdf-text.js` returns 146 KB of mojibake
    that looks like a successful extraction**, with or without `--literals`; `pypdf` decodes them, and the
    result is checked by grepping for a word the document must contain. **ALL 85 CHARTERS HAVE NOW BEEN
    SWEPT AND 54 OF THEM STATE THEIR OWN CENTRE**, which is the largest unlock the capital half has
    had; the plan's batch 22 lists both sets by slug. **The sweep that said otherwise was a DEAD REGEX
    — JS's `\w` is ASCII-only and never matches Cyrillic, so `административн\w+` reported "none" for
    all 85 including the two already read by hand. Prove any scanner over Russian text fires on a hit
    you already hold**), else the subject's own portal through the Wayback Machine,
    else a UNESCO page, else **Europe PMC's FULL-TEXT phrase search — ASKED AS A BARE QUOTED STRING,
    NEVER WITH THE `FULL_TEXT:` FIELD PREFIX, WHICH IS DEAD AND ANSWERS 0 FOR EVERY PHRASE** (batch 32:
    `FULL_TEXT:"city of Tomsk"` returns 0 where `"city of Tomsk"` returns 54, and a zero-hit response is
    well formed and reads exactly like a phrase no paper contains — so the rung was being tested and
    reported shut on every city it was tried on, for ten batches. **Prove a search engine's field syntax
    on a phrase you already know is in it before believing a zero.** Fixing it found the seat sentence
    for FIVE cities at once, three of which shipped in that batch; so **the binding constraint on most of
    the outstanding centres was the SEAT SENTENCE rather than the history**, which is the opposite of
    what the plan's own refusal table assumed — re-ask the seat question on a candidate written off
    before concluding its history is what is wanting. **AND SEARCH A RUSSIAN TOWN UNDER ITS
    PRE-REVOLUTIONARY NAME**, in DOAJ as well as in the out-of-copyright shelf (batch 33): searching
    `Tsarevokokshaysk` returns four papers on Yoshkar-Ola's own history in one open journal where
    searching `Yoshkar-Ola` returns eight papers that are nearly all linguistics and ecology, and three
    of the five are invisible under the modern name. That journal, `Поволжская археология`, was already
    in the deck for a different card, and its English abstracts are detailed enough to write from. It
    was added Sep 2026, batch 20: DOAJ
    indexes abstracts, Europe PMC indexes the full text of its open-access subset, so a sentence sitting
    in a Study Area or a Methods section is reachable there and nowhere else — it is what carried
    Yekaterinburg), else an open-access abstract found through DOAJ. **A CENTRE WHOSE SENTENCE NO RUNG
    ANSWERS IS LEFT UNWRITTEN RATHER THAN ASSERTED**, which is why the capital numbers are not
    contiguous. **📖 The plan's own "THE CAPITAL HALF'S RECIPE" section and its batches 20–26 have all of it,
    including which portals the archive refuses, the hosts measured shut, and the Internet Archive's own
    intermittent *Temporarily Offline* page, which a one-shot probe reads as a dead host. **Batch 27's
    own lesson is the cheapest of all of them: COUNT THE CHARTER SWEEP AGAINST WHAT IS WRITTEN before
    concluding that the primary-source rung is spent — batch 26's closing report said it was, and
    twenty-two of the 54 `HIT` lines were still unused.** **AND BATCH 28 ADDS THE TWO THAT BITE ON A
    SMALL CENTRE.** Table 4.9 is *Cities with Population of 100 000 and Over*, so the eight centres
    under that take **`?` in the Population, Rank and growth rows** — measured, not assumed: nothing
    else reachable sizes them, the Wayback CDX endpoint being refused by the egress policy over both
    schemes and Europe PMC's full text holding none of the four — **and the card's fifth sentence
    says WHY**, naming the threshold and whichever of the subject's towns the table does carry. And
    **A WMO STATION IN THE LIST IS NOT A STATION WITH NORMALS**: Nazran' (1109), Cherkessk (1111) and
    Gorno-Altaisk (1112) are all in `wmo.txt` and all return twelve EMPTY months, so read the
    `climateMonth` array before building a sentence on it; those cards take a fourth physical sentence
    instead, exactly as their subject cards already did.
    **AND A GARANT ARTICLE PAGE PUTS ITS NAVIGATION BEFORE ITS TEXT — the article's own words sit
    between the FIRST `(с изменениями и дополнениями)` and the following `Содержание`**, so a scanner that
    cuts at the page's first heading reads chrome and reports *no hit* for every subject (batch 29,
    caught only by running it against a hit already in hand). **The article HASH is a hash of the
    article's HEADING rather than of the document**, so an untitled `Статья 18` has the same hash in
    every charter and only the region slug decides which document is served — **verify a charter
    citation by fetching it and reading the `<title>`, never by composing it**, and a chapter listing
    scraped with a loose regex is not a number-to-hash table. **A CHARTER ON GARANT IS ALSO NOT ALWAYS
    CURRENT**: the Stavropol one is the repealed 1994 law, marked *документ утратил силу*, and Rostov
    Oblast's serves its title with no table of contents at all. **AND READ THE SIBLING SUBJECT CARD
    BEFORE CHOOSING A BATCH, NOT BEFORE WRITING THE CARD** — a centre whose subject card has already
    spent its Reclus entry or its WMO normals is dearer than its place in the running order suggests,
    and four of batch 29's ten candidates fell out that way.
    **AND THREE CHARTERS ARE NOT ON GARANT AT ALL, WHICH IS SETTLED RATHER THAN UNTRIED** (batch 30):
    `ustav_tomsk`, `ustav_kurgan` and `ustav_kalin` all answer 200 at about 11.5 KB — the Rostov shape,
    page furniture only — with no chapter links, one *исключен* section, and the 1996 law bringing the
    charter into force rather than the charter. **AND A 300-CHARACTER PREVIEW OF AN ARTICLE IS NOT THE
    ARTICLE**: the stating sentence is routinely a numbered PART — Udmurtia's is ¶2 of article 28, behind
    the flag-and-arms paragraph, and Lipetsk's ¶3 — so a verification print that cuts short reads as a
    false positive on a real hit. Print the whole article body.
    **AND `cyberleninka.ru` ANSWERS FROM HERE, WHICH IS THE WIDEST RUNG THIS LADDER HAS** (batch 35).
    Russia's big open-access aggregator holds the regional-history journals this collection needs, and
    its full-text search is one POST to `https://cyberleninka.ru/api/search` with
    `{"mode":"articles","q":"<Russian query>","size":8,"from":0}`, returning title, annotation, authors,
    journal, link and OCR snippets. **Its `/search?q=` PAGE returns only help text** (results are drawn
    by JavaScript) **and its ARTICLE pages are captcha-walled**, so it is a FINDING tool: identify the
    paper there, then **resolve its DOI and read the full text at the publisher**. Query in Russian and
    under the pre-revolutionary name. `elibrary.ru` is 403; `naukaru.ru` answers.
    **AND ITS `/pdf` ADDRESS IS NOT CAPTCHA-WALLED, WHICH MAKES IT A READING TOOL AS WELL** (batch 36).
    `https://cyberleninka.ru/article/n/<slug>/pdf` hands back the publisher's own PDF for an article
    whose journal deposited one — which is how Belova's Lipetsk paper was read whole where its
    publisher is behind DDoS-Guard. **It answers 200 either way, so `file` the download**: where no PDF
    was deposited the same address serves the captcha page under a `.pdf` name, at about 5.8 KB, and a
    text extractor run over it reports nothing rather than failing. Two of batch 36's five attempts
    were real PDFs.
    **AND `marhi.ru/AMIT/` PUBLISHES EVERY ARTICLE AS ITS OWN FREE PDF** (batch 36), which is the route
    to *Architecture and Modern Information Technologies* — a journal Crossref does not index at all,
    and the one carrying Magadan's general plans and Chukotka's settlement history. The per-issue index
    links `/<slug>/abstract.php`, whose page links `/<slug>/<slug>.pdf`; older issues file articles as
    `PDF/NN_<author>.pdf` and the index page is windows-1251. **The printed running head carries the
    journal's own preferred citation, pages and all** — as Belova's does, and as the *Izvestiya* of the
    Volga region does — so **read the pagination off the first page rather than guessing it**: a guess
    of 16–25 was really 18–25.
    **AND A DATE LINE MAY NOT SAY `1930s`**: `cardYears` yields no sort year from a decade, so
    `test-date-line.js` fails the card outright while the page renders perfectly. Where the sources
    date a thing only to a decade, **leave the date line EMPTY** and let the prose say the decade —
    which is what `gru-583` does.
    **AND THE CHARTER SLUG IS READ OFF `/region/`'s OWN INDEX, WHICH IS WHERE `ustav_mosobl` HID**
    (batch 37). A grep of that index for the obvious stem misses it — Moscow Oblast's charter is filed
    under `mosobl` while `ustav_moskv` is the CITY's — so list the index and match on the region, never
    on the name. **And read the document's own header before trusting what it says**: Garant's Moscow
    Oblast charter is the 1996 one and is marked *документ утратил силу*, the Stavropol shape again,
    and none of its 127 articles names a centre either way.
    **AND EUROPE PMC'S PHRASE SEARCH IS DOUBLE-QUOTED BY THE HELPER, SO PASS THE PHRASE BARE.**
    `.claude`'s own `epmc.js` wraps its argument in quotes; passing `'"city of Tomsk"'` sends
    `""city of Tomsk""` and returns 1,330 OR-matched hits where the phrase itself returns 54. **A
    quoted search that comes back with hundreds of unrelated papers is the quoting, not the corpus** —
    the check is to re-run a phrase whose true count is already recorded.
    **AND THE WAYBACK MACHINE'S *CONTENT* ENDPOINT WORKS FROM HERE; ONLY ITS CDX INDEX IS BLOCKED**
    (batch 38, correcting batch 37). `web.archive.org/web/<stamp>/<url>` fetched the Rosstat yearbook,
    three regional portals and an archived charter PDF; `web.archive.org/cdx/search/cdx` answers a flat
    `403 Blocked by egress policy` over both schemes. What batch 37 read as a policy block on two hosts
    was the proxy dropping tunnels under load — `ws_closed_mid_exchange`, three or four tries in a row,
    then a clean 200. **Retry an archive fetch four or five times with a pause before recording a host
    as shut**, which is `check-reach.js`'s own BUSY-is-not-SHUT rule one layer down.
    **SO THE SECOND RUNG OF THE LADDER IS A REAL RUNG, AND IT IS THE SUBJECT'S OWN «О РЕГИОНЕ» PAGE.**
    Gatchina's seat sentence is on `lenobl.ru/ru/o-regione/` — *Столицей Ленинградской области является
    город Гатчина* — where the Leningrad Oblast charter on Garant names no centre in any of its 59
    articles. **Kurgan's is in its charter after all, as a PDF on the oblast's own site**
    (`kurganobl.ru/sites/default/files/…/Ustav_Kurganskoy_oblasti_2023.pdf`, article 13), which is the
    document Garant does not carry. **A charter absent from Garant is not a charter that cannot be
    read.**
    **AND A RUSSIAN JOURNAL'S PDF MAY BE ENCIPHERED PER FONT RUN, WHICH IS SOLVABLE AND NOT A DEAD END**
    (batch 34). In the `Уфимский археологический вестник` family a Latin run is `\x00`-separated with each
    glyph its character MINUS 29, and a Cyrillic run is **`\x02`-separated with `\x03` for a space and a
    straight alphabet, `0x3A`–`0x59` = А–Я and `0x5A`–`0x79` = а–я** — no substitution table and no
    frequency analysis. **`repr()` a line before reasoning about it**: a terminal prints those separators
    as spaces, which makes the runs look like UTF-16 spacing and sends you after the wrong structure. **The
    crib that pins a block is a word already visible in it.**
    **AND `check-style.js` CANNOT SEE A CARD'S BACKGROUND**, the abstract having moved to `data-extra/`:
    rule 3 fired on two century-words in a new glossary entry and was silent about two in the card beside
    it. **Write `13th century` by hand in an abstract**; measured Sep 2026, the Russia geography lazy half
    carries 37 century-words against 25 numbered forms and nothing reports them. Not part of
    the site.
- `russia-subjects.js` + `.claude/build-russia-subjects.js` — the 83 federal subjects of the Russian
  Federation and the 80 administrative centres (`window.RUSSIA_SUBJECTS` / `window.RUSSIA_CENTRES`), the
  fourth shape layer a map card can be drawn on. **Lazy** (bundle `russubj`, with `lakes.js` and
  `rivers.js` beside it), **generated — never hand-edited**. Its shape is `china-provinces.js`'s exactly,
  down to the tolerance, so one renderer draws a federal subject, a province and a state alike.
  **📖 Read the script's header before touching it**, for three findings.
  · **NATURAL EARTH HAS THE TWO MOSCOW CODES THE WRONG WAY ROUND** — it gives `RU-MOS` to the city and
    `RU-MOW` to the oblast where ISO 3166-2:RU (and Wikidata's P300) assign them the other way. The
    geometry is right and the CODE is wrong, which is the worst shape a fault can have: every card renders
    perfectly. The builder swaps them and **ASSERTS THE SWAP FROM THE GEOMETRY**, refusing to write unless
    the shape it labels `RU-MOW` is the smaller and lies inside the other's bounding box (2,833 km² inside
    43,855) — a hand-written correction goes stale when the source is fixed; a measurement cannot.
  · **THE NAME, THE KIND AND THE CODE ARE ALL DECLARED — only the geometry and the label point are read**,
    which is where this parts company with the China builder. `name` is stale or garbled on a dozen rows
    (*Maga Buryatdan*, *Chita* for Zabaykalsky Krai), `name_en` gives "Moscow" for both Moscows, `type_en`
    is wrong on seventeen, and `region` files Chechnya and Krasnodar under "Volga".
  · **`lakes.js` IS LOAD-BEARING HERE WHERE IT IS MERELY HARMLESS FOR CHINA.** Natural Earth clips a lake
    lying BETWEEN divisions out of both; China has none such and its builder measured that the file
    changed nothing, but **Baikal sits between Irkutsk and Buryatia and Ladoga between Karelia and
    Leningrad Oblast**, so both are holes in this layer — and under a hole is `world.js`, which has no lake
    holes, so without it the two largest lakes in Europe and Asia draw as grey land inside a shaded
    subject.
  · **A PUBLISHED COORDINATE ROUNDED TO THE ARCMINUTE IS 1.4 km WIDE, AND THAT CROSSES BORDERS.** The
    English Wikipedia article's coordinate for Magas falls on the wrong side of the Ingushetia–North
    Ossetia boundary and the inside-test REFUSED it; Wikidata's Q5222 falls inside. The builder also
    reports every centre **within 3 km of its own boundary** (nine of them, Anadyr at 0.26 km) on the
    principle that the near miss is the signal. **And a Wikidata id is looked up, never composed** — two
    were guessed while writing its table and both were wrong, one an asteroid and one a village in
    Botswana.
- **📖 `docs/flags-card-plan.md` — READ BEFORE WRITING AN `fl-` CARD, OR BEFORE TOUCHING THE FLAG-CARD
  FORMAT.** The running order for **The flags** (`flags-world`), **the first deck of the Flags collection**
  (`flags`, in the Geography section) — it shipped as a collection of its own, was moved under
  `geo-world` on request, and was given its own collection back a week later, also on request (Sep 2026). **233 cards**,
  the flag of every country and territory, and the reader names it. The twenty-first plan, **the first
  that is a DECK's rather than a collection's** (Flags carries two), and **the only one whose answer side is another deck's**
  — `fl-NNN` is the same entity as `gw-NNN`, in the same population order, and copies its twin's term,
  date line, facts grid, background and citations verbatim, on request ("the answer side of the card can
  be directly the same as the ones in the World geography collection"). So a card costs a flag file, a
  licence, an authored description and a copy, and **no research and no glossary work at all**.
  **A COLLECTION COSTS FOUR ROWS, AND THE WEEK AS A DECK BOUGHT A RULE**: `COLLECTION_SECTION`,
  `COLLECTION_ICON` (`flag`), `COLLECTION_TARGET` (466) and `COLL_THEME` each carry a `flags` row, and
  `geo-world`'s target is back to 471. **Its hue is NOT the sage grey it first wore** — the First World
  War's field grey arrived in the meantime at 7.3 from it — but an orchid, `#9C5A96`, the one region
  above the shelf's median separation that is not a sixth green-olive-brown in the Geography section;
  the measurement is in its `COLL_THEME` comment. **A boot migration puts the `flags` entry back over
  `flags-world` and `flags-draw`** for a reader holding both (added with World Geography that week), or
  they would be drawn as loose rows. And **`test-card-plans.js` is keyed by PLAN SLUG rather than by
  collection id**, because a collection can carry two plans and keyed the old way the two could not
  both be declared. Five things in it are decisions rather than lists. **THE FORMAT REUSES `answerFlag` PLUS ONE BOOLEAN, `flagCard`** — the
  field already refuses an uncredited `src`, already rides the serializer and `revertCard`, and already
  enlarges — and **the boolean may not be called `flag`**, `cardFlag(id)` being the READER's 1–7 marker
  and app.js's own comment recording the hour a second module-scope `cardFlag` made every reader flag
  read as unflagged. **THE FRONT CONTAINS THE FLAG AND NEVER CROPS IT** (ratios run 1:1 to 11:28 and
  Nepal's is not a rectangle) **on a ruled ground**, since Japan, Qatar's hoist and every white-bordered
  flag vanish into a light card — those two are the whole test. **THE ALT DESCRIBES AND MAY NOT NAME**,
  which makes this format MORE accessible than the map card rather than less: a shape on a globe cannot
  be described without answering the question and a flag can. **THE DECK IS COMPLETE — 229 OF 229 WRITABLE**
  (Sep 2026), across 233 numbers. **FOUR CARDS ARE DEFERRED AND EACH FOR A DIFFERENT REASON**, and their
  numbers stay reserved. `fl-036` **Afghanistan** is the
  Afghanistan decision one collection over, where `gw-036` can ship with no flag because its question is
  the shape and this card cannot, the flag BEING the question. `fl-171` **Western Sahara** is that with
  both claimants standing: Commons has no such file and the name redirects to the SADR's flag, credited
  to the Polisario Front, while Morocco flies its own there. And `fl-180` **New Caledonia** is not about
  contested sovereignty at all — the territory flies TWO co-official flags, Commons files them as one
  composite image (`Flags_of_New_Caledonia.svg`, plural), a composite is not a flag, and one of the two
  is already `fl-023` France's answer, so showing it would mark a reader wrong for being right.
  And `fl-218` **Saint Martin** (Sep 2026, F11) is the fourth reason: **Commons names no flag of it at
  all and SAYS SO** — no `File:Flag of Saint Martin.svg` nor any variant, and the one candidate a
  namespace search returns carries Commons' own banner *"This flag is fictitious, proposed, or
  unofficial"* — while what the collectivity's institutions fly is the tricolour, which is New
  Caledonia's objection again. **The other half of that island, `fl-210` Sint Maarten, ships without a
  murmur**, which is what says this is a fact about the flag rather than about the island.
  **AND THE TEST IS THE FORMAL BANNER, NEVER THE WORD "UNOFFICIAL"** (Sep 2026, F12, where it nearly
  cost two cards). Commons captions a French collectivity's local banner "unofficial" as a matter of
  course — Saint Pierre and Miquelon's says so in four languages, and so does `fl-223` Wallis and
  Futuna's and `fl-182` French Polynesia's, **both of which ship** — so a rule keyed on the adjective
  would defer cards the deck already carries. What separates Saint Martin is Commons' own TEMPLATE
  ("This flag is fictitious, proposed, or unofficial. Such flags should usually not be used in
  articles"), which is one grep and which five pages measured cleanly apart. **Ask a candidate's test of
  the shipped corpus too: a test that would defer something already live is wrong.**
  **THE TEST IS NOT "IS THIS PLACE DISPUTED?"** — Hong Kong, Macau and Kosovo all ship — but **"is there
  exactly one flag this territory's own institutions fly, and does Commons name it?", asked of a REDIRECT
  rather than of a map.** A deferred twin is left with no flag at all, since fetching one would put the
  contested claim on the `gw-` card instead. And **115 of the 233 flags are already fetched, licensed and described on their
  twins**, all 115 opening "The flag of ⟨country⟩: ", so the work on the first six batches is a trim
  rather than a write; the other 118 are `gw-117`–`gw-233` contiguous, where the fetch **back-fills the
  twin as a by-product** and closes a real gap in World Geography. Its one standing cost is stated and
  has a checker: **a correction to a `gw-` background must be carried to its `fl-` twin in the same
  commit** — and since Sep 2026 to its `fd-` twin as well, the chain being three cards long — since all
  of them render perfectly while saying different things, and `check-flag-twins.js` is what says so.
  · **THE FORMAT IS BUILT** — see the FLAG CARDS block in app.js for `cardFlagSpec` / `cardFlagHTML` /
    `cardFlagReveal` / the `.flag-shot` frame, and `.claude/test-flag-cards.js` for what it asserts.
    Guarded there, and by `check-flag-twins.js` (report-only) for the drift above. **Re-run both after
    touching `cardFlagSpec` / `cardFlagHTML` / `cardFlagReveal` / `cardFrontHTML`'s flag branch /
    `showAnswer`'s reveal and its answer-box drop / `gameCardIdSet` / `serializeCardData` /
    `revertCard` / `whyExempt` / `IMG_OPEN_SEL` / the delegated media `error` listener / the
    `.flag-shot` and `.flag-cap` styles / `add-card.js`'s `flagCard` guards /
    `check-questions.js`'s exemptions, or after a batch of flag cards.**
  · **THE ANSWER BOX DRAWS NO FLAG, AND THE CREDIT MOVED TO THE FRONT** (Sep 2026, on request: "on the
    answer side of the cards, the flag in the answer box should not be shown"). `buildBack` still emits
    the small `.av-flag` — the card browser, `openCardPeek`, Multiple Choice's `mountCardBack` and the
    editor preview all draw a back with NO front and would otherwise show no flag at all — so what goes
    is the copy on the STUDY page, where the front's own flag is two inches above it. That is the
    artwork card's duplicate-slot rule exactly. **It could not be done without `cardFlagReveal`**: the
    answer box's flag was where the licence's attribution lived, which is what let the front carry
    none, so the reveal now captions and credits the FRONT's figure and makes it enlargeable — which
    it may not be before, a flag's credit naming the country.
  · **AND THE CREDIT IS IN THE VIEWER, NOT ON THE CARD** (Sep 2026, on request: "the image box should
    not show the image source or link on the card, only when it is clicked to enlarge should it say the
    source info"). `cardFlagReveal` wrote a `figcaption` for a day, which put two lines of Commons URL
    under every flag; it carries the `data-img-*` attributes and no caption now, and `openMediaViewer`
    draws the credit under the enlarged picture. **The picture round's own trade** — the attribution one
    press away rather than in front of the reader — and **the enlargement and the credit are gated
    TOGETHER on the reveal**, the viewer being what says the source. The suite OPENS the viewer and
    reads the credit out of it rather than trusting the attribute.
  · **THE FRAME IS THE FLAG'S OWN SHAPE** (Sep 2026, on request: "the canvas … should never have black
    bars on the side"). `fitFlagShot` reads the loaded picture's natural ratio into `--ar` on the figure,
    and the frame's width is `min(100%, height × ratio)` with the picture's height following through
    `aspect-ratio` — so a narrow screen shortens a wide flag rather than letterboxing it. The same rule
    covers a draw card's revealed `.dp-answer`. It is called from the delegated `load` listener AND on
    render and reveal, a cached file being able to finish before that listener sees it. Guarded by
    section 3c of `test-flag-cards.js`, which fails on the old full-width frame.
  · **ONE LEAK IS ACCEPTED AND STATED: Commons names every flag `Flag_of_<Country>.svg`**, and a `src`
    is copied from the API rather than composed, so the answer is in the URL on all 233 — measured, 20
    of 20 here against 0 of 10 artwork cards. No reader is SHOWN a src, and the suite asserts the
    country appears there AND NOWHERE ELSE on the front, so it cannot widen into a title or a credit.
  · **AND A SECOND LEAK IS ACCEPTED FOR A DIFFERENT REASON: THE FLAG ITSELF CAN CARRY THE ANSWER** (Sep
    2026, F10). `fl-186` Guam prints **GUAM** across its seal and `fl-193` the United States Virgin
    Islands carries the territory's initials either side of the eagle. **There is no remedy and none
    should be looked for**: the flag IS the question, so the alternatives are altering the picture,
    which Folio never does, or deferring a card whose flag is uncontested and which Commons names —
    which would be refusing a card for what its flag says. The alt describes the letters without
    spelling the name, so a reader who cannot see the flag still gets a real question. **A MOTTO IS NOT
    THIS AND IS COMMON** (Andorra's VIRTVS VNITA FORTIOR, the Cayman Islands' HE HATH FOUNDED IT UPON
    THE SEAS): it names nothing. Ask whether the lettering is a NAME.
  · **NO TWO CARDS MAY CARRY THE SAME DESCRIPTION**, which is this deck's own form of a duplicate
    question and which nothing else in the pipeline can see: for a reader who cannot see the flags the
    alt IS the question, so two cards sharing one are two identical questions with different answers,
    and both render perfectly. It has fired once — Chad and Romania, whose flags differ only in the
    shade of blue (measured off the two SVGs at ΔE 14.1, against 4.2 for the yellows and 8.4 for the
    reds), so each alt names its own blue. **Measure the colour rather than asserting it** — and
    measure a PREDICTED pair too rather than writing the clause on the prediction, which is what the
    Netherlands against Luxembourg settled in F9: carried for four batches as the next Chad-and-Romania,
    they measured ΔE **41.5** on the blues, the furthest-apart pair in the deck, and needed no clause at
    all.
  · **AND WHERE A TRIBAND CARRIES ARMS, THE CHARGE IS THE DISCRIMINATOR AND THE COLOUR IS NOT** (F10,
    the same rule from the other side). `fl-199` Andorra is the third blue-yellow-red vertical triband
    after `fl-067` Romania and `fl-145` Moldova, and its blue measures ΔE 35.4 and 38.3 from theirs — so
    the colour separates them outright and is worth a word, but what answers the card is that the arms
    are unrelated. **The colour clause is for the pairs that carry nothing** (Chad and Romania, Latvia
    and Austria).
  · **A WHOLE-DECK SIMILARITY SWEEP RANKS AND ADJUDICATES NOTHING, for `check-twins.js`'s own reason.**
    A token-overlap measure over the shipped alts reports **551 pairs above 0.42 of 197 cards** — not
    551 faults but the vocabulary of vexillology, every description saying field, band, star, cross and
    hoist. Worse, the pairs it scores at **1.00** are alts whose token SETS are identical and whose whole
    difference is WORD ORDER, which is exactly the distinction that matters: Indonesia is red over white
    and Poland is white over red, and both cards are right. **Read the top of the list by eye; the one
    mechanical rule that means anything here is the EXACT-duplicate check**, which `test-flag-cards.js`
    already carries.
  · **A FLAG IS FETCHED BY `.claude/add-flags.js`, WHICH WRITES `answerFlag` ONTO A CARD THAT ALREADY
    EXISTS** — there was no batch writer for that field at all, the 115 shipped ones having been written
    inline by `add-card.js` at card creation. The same fetch serves both decks, so a batch back-fills
    its `gw-` twin and closes World Geography's own gap as a by-product. It **refuses rather than
    guesses** on a missing file, a licence outside the bar, an uncredited file and a page URL carrying
    `'`, `(` or `)` (percent-encoded, or `SRC_URL_RX` ships the credit truncated), **follows a redirect
    and REPORTS it** (the Afghanistan case), and **will not invent an `alt`** — Commons' own description
    names the country in its first three words. **A 429 IS A BUSY HOST AND NOT A SHUT ONE**: measured on
    its first run, two of four files returned 429 at 350ms apart and both resolved on a retry, so it
    backs off three times and waits 1.2s between files — and **at twenty files a batch that is not
    always enough**, four of F7's twenty being refused and all four resolving on a re-run, so re-run the
    refusals rather than reading one as a missing file. And it **re-execs itself with
    `NODE_USE_ENV_PROXY=1`**, `check-reach.js`'s own guard — Node's `fetch` does not honour
    `HTTPS_PROXY` where curl does, and without it the egress policy answers for Commons.
    **AND IT STRIPS THE API's TRACKING QUERY, WHICH IT DID NOT FOR TWO BATCHES** (Sep 2026, F7).
    `imageinfo` returns `url` carrying
    `?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original`, which CLAUDE.md's
    own picture rule says to drop — and **nothing in the pipeline could see the breach**, the address
    resolving either way and `check-flag-twins.js` comparing the twins' srcs only against each other.
    Measured when found: **48 of 371 flag srcs carried it, exactly the ones this tool had written**,
    against 323 clean ones written before it existed; all 48 were repaired in place. Only the QUERY is
    stripped — the path carries the two-character MD5 shard and may never be composed or edited.
    **AND THE FIRST FLAG THE LICENCE BAR REFUSED WAS OMAN'S**, whose canonical Commons file is under the
    Sultanate's own **OGL-om 1.0**. The answer was another file rather than a wider bar: the CC0
    alternative omits the khanjar and crossed swords, which is a false claim about the flag that passes
    every check, so the card takes the CC BY-SA file that carries them. **A file named "(variation)" is
    the uploader's naming and not a claim about the design** — what decides a picture is whether it
    depicts its subject.
  · **AND THERE IS NOW A SECOND DECK RUN THE OTHER WAY** — **Draw the flags** (`fd-`), which copies
    `fl-NNN`'s whole answer side as this deck copies `gw-NNN`'s, so **the twinning chain is three cards
    long and `check-flag-twins.js` checks both links**. See the `docs/flags-draw-card-plan.md` bullet
    below. `fl-501`+ is still free for the subnational flags this plan reserves it for.
  · **A CARD IS BUILT BY `.claude/add-flag-cards.js`, WHICH HANDS EACH ONE TO `add-card.js`** rather
    than writing `data.js` itself — so every guard that tool carries runs on every card, and the
    builder is not a second weaker copy of them. It DERIVES the alt from the twin's by cutting the
    "The flag of X: " prefix and prints it for reading, and refuses where the cut leaves the answer
    standing. **THE PLAN SAID THE `why` PASS DID NOT APPLY AND NO GUARD KNEW IT**, which turned the
    first card away: the tools do not read the plan, so a rule a plan exempts needs the exemption
    written into the tool in the same commit. Not part of the site.
- **📖 `docs/flags-draw-card-plan.md` — READ BEFORE WRITING AN `fd-` CARD, OR BEFORE TOUCHING THE
  DRAW-CARD FORMAT.** The running order for **Draw the flags** (`flags-draw`), the **second deck of the
  Flags collection** and the Flags deck run backwards: `fl-007` shows Brazil's flag and asks whose it is, `fd-007`
  names Brazil and asks the reader to draw the flag from memory on a canvas with its own pens, colours and
  a fill, and then to reveal it and judge how close they came. The twenty-second plan, and the second that
  is a DECK's rather than a collection's. Shipped Sep 2026 on request ("Make a reverse version of each card
  (similar to language vocabulary cards) where the user is given a small canvas"), and **rebuilt the same
  day on a second one** ("keep the floating marker separate, simply put a separate whiteboard menu in the
  top of the white canvas which can only be used within that canvas, and also includes a fill option") —
  the reasoning is below, and the arrangement that was refused is the obvious one. **233 numbers, 229 writable, COMPLETE** — the four
  deferrals are the Flags deck's own (`fd-036`, `fd-171`, `fd-180`, `fd-218`) and travel by arithmetic
  rather than by a second judgement: a card that asks for a flag to be drawn and then shows it has nothing
  to show. So a card here costs **no research, no glossary work and no picture** — it is a copy.
  · **THE NUMBER IS THE ENTITY AND THE PREFIX IS THE QUESTION.** `gw-007`, `fl-007` and `fd-007` are all
    Brazil. **IT IS DELIBERATELY NOT NUMBERED +500** like the capitals, which is the geography section's
    own convention everywhere else: there the number means a DIFFERENT entity (`gw-507` is Brasília), so
    reusing it here would have made `fl-507` Brazil while `gw-507` was Brasília — and
    `check-flag-twins.js`, which pairs `fl-NNN` with `gw-NNN` by arithmetic, would have compared a drawing
    card against a capital. A prefix of its own costs one row in `test-card-plans.js` and leaves `fl-501`+
    free for the subnational flags the Flags plan reserves it for.
  · **IT IS A SEPARATE DECK RATHER THAN AN OPTION ON THE FIRST ONE.** A language deck gets both
    directions out of one note through its templates and `deckPairNew` lets a reader turn one off; curated
    cards have no note layer, so the reverse has to be a card of its own — and once it is a card, a deck
    is what gives the reader that same choice. The Flags collection's `COLLECTION_TARGET` is 466, both decks.
  · **THE PAD IS ITS OWN CANVAS WITH ITS OWN MENU, AND THE FLOATING MARKER IS NOT INVOLVED** (Sep 2026,
    on request: "keep the floating marker separate, simply put a separate whiteboard menu in the top of
    the white canvas which can only be used within that canvas, and also includes a fill option to fill
    the whole canvas a particular color"). **THIS REVERSED THE FIRST CUT AND THE REASON IS WORTH
    KEEPING**: the pad began as a FRAME over the page-wide whiteboard, which reused the marker's pointer
    handling, undo stack, stylus rule and colour state and cost nothing — but ink on that canvas is
    bounded by nothing, the marker had to be PINNED to the pad to be reachable at all, and there is
    nowhere in it for a FILL to stop. **A bounded surface is a canvas of its own**, so the duplication
    that was refused is now the point, and `wbPinTo` / `wbPinApply` / `wbPinFrame` / `wbUnpin` and the
    forced pen-down are all deleted rather than left lying about.
  · **…AND THE FLOATING MARKER DOES NOT DRAW INSIDE THE PAD** (Sep 2026, on request, reversing the
    first cut's refusal of a pass-through). With its pen down the marker's canvas covers the whole page,
    so every press over the pad was the MARKER's and the flag was drawn on the page-wide ink layer, where
    the pad's Fill, Undo and reveal could not reach it. `setupWhiteboard` now asks `padUnder` at
    pointerdown and, over `.dp-canvas`, forwards the whole gesture through the `_dpFwd` the pad exposes —
    `mapUnder`'s arrangement exactly, and for its reason: the ink layer keeps the pointer or the moves
    stop arriving. **The pad's `down` skips its own `setPointerCapture` when forwarded**, or capture
    would move off the ink layer mid-gesture and its `gid` would never clear. Outside the pad the marker
    is unchanged, and the pad's menu is still reached through `CTL_SEL`.
  · **WHITE IS A DEFAULT SWATCH AND THE SIZE IS A SLIDER** (Sep 2026, on request). `DP_COLORS` is
    `WB_COLORS` plus white — a white field is paint, where the eraser leaves a hole — and the pen and
    broad pen became one Pen plus `.dp-size-range`, `DP_SIZE_MIN` 1 to `DP_SIZE_MAX` 60, with the
    eraser at twice the pen's width. It is an `<input type="range">` carrying `tabindex="-1"` for the
    menu's own reason, and a dot beside it is drawn at the next stroke's width.
  · **THE CANVAS IS SIZED FROM LAYOUT AND NEVER FROM A RECT** (`frame.clientWidth`). `getBoundingClientRect`
    is transform-aware and the page's entrance animation SCALES `.page` for its first third of a second,
    so a canvas sized from a rect at mount comes out several pixels narrow and **stays** that way — a
    transform changes no layout box, so the ResizeObserver never fires to correct it. Measured: 349px of
    canvas inside a 355.6px frame, a white strip down the right of every pad. It is the same fault the
    pin had, which is what says to expect it of anything measured at mount on this page. A POINTER's
    position is still read off the rect, which is right — client coordinates are in that same space —
    but scaled back into the canvas's own, so a press during a scale lands where the reader is pointing.
  · **ANY COLOUR, AND IT IS THE SITE'S OWN PICKER RATHER THAN A PLATFORM DIALOG** (Sep 2026, on
    request: "the top canvas menu should have a color picker so any color can be used"). A sixth swatch
    is the reader's own colour and opens a saturation/brightness field over a hue bar with the hex
    beneath — `.dp-pick`, built on the floating marker's own `hsvToHex` / `hexToHSV` and wearing its
    `.wb-sv` / `.wb-hue` / `.wb-knob` / `.wb-hex` classes, so this reuses the stylesheet rather than
    keeping a second copy of it. **`<input type="color">` IS NOT USED, AND THAT IS A DECISION THE SITE
    HAS ALREADY MADE**: its platform dialog on a phone is a full-screen "Select color" sheet of sliders
    covering the very card being answered, and `test-layout.js` has asserted for a month that none is
    left in the marker's panel. Four things.
    **IT IS A ROW, NOT A POPOVER** — the marker's own rule for its own picker, and the same reason: the
    bar above is already a box with a decided position, and a second floating box inside it would have to
    decide again. **Opening it pushes the canvas DOWN, which is free here and was not before**: the ink is
    on the pad's own canvas now, so it moves with the frame rather than being left behind in page
    coordinates — and a FIXTURE holding a stale rect is not free, which is why `test-draw-cards.js`
    re-reads the canvas box on every stroke.
    **IT KEEPS ITS OWN HSV, never re-derived from the hex on each move**: at v=0 or s=0 a colour has NO
    recoverable hue, so a reader dragging into the black corner and back out would come back red however
    they arrived.
    **IT IS POINTER-ONLY, WHICH IS NOT THE MARKER'S ANSWER.** The marker's picker takes arrow keys
    because the control it replaced was a real `<input>` and reachable from a keyboard. Here the whole
    menu is `aria-hidden` with `tabindex="-1"` on every control, so a focusable field would be the
    tab-stop-that-leads-nowhere fault that pairing exists to avoid — and the surface it serves cannot be
    drawn on from a keyboard either.
    **AND THE MIXED COLOUR IS THE ONE PART OF `DP` THAT IS STORED** (`folio_dp_custom_v1`, device-local):
    the rest is a way of working and resets on reload, where a mixed colour is WORK THE READER DID — a
    flag's exact blue takes a moment to find — and the marker already keeps its own for that reason. One
    key, one colour, where the marker needs a pair (a highlighter yellow is not a pen colour).
  · **AND FILL COVERS RATHER THAN GOING UNDERNEATH.** "Fill the whole canvas a particular color" is
    literal, and it is undoable, so a mis-press costs one press; going underneath would be a different
    tool wearing this one's name, and a reader drawing a flag fills the field FIRST anyway. `DP` holds
    the colour, tool and size at module level and is NOT stored: which colour you last drew a flag in is
    a way of working rather than a preference about Folio, the same call `glossSort` makes.
  · **THE MENU IS `aria-hidden`, LIKE THE PAD — AND ITS CONTROLS CARRY `tabindex="-1"` WITH IT.** That
    pairing is the point: an `aria-hidden` container whose children are still FOCUSABLE is the one
    arrangement worse than either choice, since a keyboard reader tabs onto a control their screen reader
    has been told does not exist and lands on it silently. Hidden from assistive technology and out of
    the tab order is ONE statement rather than two contradictory ones, and it costs a pointer nothing —
    which is what this surface needs anyway, a tool being unusable from a keyboard on a canvas that
    cannot be drawn on from one. The question above and the answer below are both real text, which is
    where this format's accessibility actually lives.
  · **THE FORMAT IS BUILT** — see the DRAW CARDS block in app.js for `cardDrawSpec` / `cardDrawHTML` /
    `cardDrawReveal` / `mountDrawCard` / `DP` / `DP_COLORS` / `DP_SIZE_MIN` / `DP_SIZE_MAX` / `DP_BTNS` / `dpStop` /
    `DP_CUSTOM_KEY` / `dpReadCustom` / `dpSaveCustom`, and the `.draw-pad` / `.dp-tools` / `.dp-pick` /
    `.dp-custom` / `.dp-frame` / `.dp-canvas` / `.dp-answer` styles. Guarded by
    `.claude/test-draw-cards.js`.
  · **A CARD IS BUILT BY `.claude/add-draw-cards.js`, WHICH HANDS EACH ONE TO `add-card.js`**, for
    `add-flag-cards.js`'s stated reason. **AND THE `why` EXEMPTION WAS THE SAME LESSON A SECOND TIME**: the
    first card was refused for carrying no Think-it-through set, because `whyExempt` knew about a flag card
    and could not know about a format that did not exist when it was written. **A new format that reuses
    another's answer side inherits its exemptions and nothing applies them for you.** Not part of the site.
- `us-cities.js` + `.claude/build-us-cities.js` — the LARGEST NON-CAPITAL CITY of every state whose
  largest city is not its capital (`window.US_CITIES`, 33 rows), the second point table the `us-states`
  layer's dot is looked up in (`pointsAlt`, read through `layerPoint` in app.js and merged in
  `add-card.js`), for the Largest cities deck (`geo-us-cities`, `geo-700+N`). **Lazy** (the `usstates`
  bundle), **generated — never hand-edited**, and its own file rather than a second table in
  `us-states.js` because that builder refetches 40 MB and re-simplifies all fifty states. **Which city
  is READ out of each state card's own "Largest city" facts row**, so the deck and the grids cannot
  disagree; the coordinate is Natural Earth's, tested inside the state's own polygon, with a point just
  off a traced shore (Detroit, 0.1 km) kept and reported rather than snapped. **A bare name taken by a
  capital or by another row is keyed "<city>, <state>" and carries `n`**, the name the revealed label
  prints — Charleston is West Virginia's capital in the first table and South Carolina's largest city in
  this one, and there are two Portlands. **Re-run it after a state card's Largest city row changes.**
- `china-provinces.js` + `.claude/build-china-provinces.js` — the 31 provincial-level divisions of
  mainland China and the 27 provincial capitals (`window.CHINA_PROVINCES` / `window.CHINA_CAPITALS`),
  the third shape layer a map card can be drawn on. **Lazy** (bundle `chinaprov`, with `lakes.js` and `rivers.js` beside
  it for the reason `usstates` carries them), **generated — never hand-edited**. Its shape is
  `us-states.js`'s exactly, down to the tolerance, plus a `t` for the division's KIND — Province,
  Autonomous Region or Municipality, which every card in the deck states and which the question is
  careful not to assume — so one renderer draws a province and a state alike.
  **📖 Read the script's header before touching it**, for one finding above all: **Natural Earth's
  `Admin-1 capital` class is unusable for China**, where for the United States it was the whole answer.
  It returns 32 points for 31 divisions and is wrong five ways at once — Zhaotong filed as a capital of
  Yunnan and Fushun of Liaoning, Xining filed under Gansu, Beijing absent because it carries the
  Admin-0 class instead, and two names misspelt. So the capital is DECLARED city by city and the
  COORDINATE is still never typed: the point comes from Natural Earth's own record of the named city,
  and **every point is then tested for falling inside its own province's polygon before it is written**,
  which is the check Natural Earth's own attribution fails. It also records, measured rather than
  assumed, that the `_lakes` variant changes NOTHING for China — all 32 features are vertex-identical
  in the two variants, because the clipping is applied to lakes lying BETWEEN divisions.
- `world-capitals.js` + `.claude/build-world-capitals.js` — the capital of every country and territory as
  a POINTS TABLE for a map card's gold dot (`window.WORLD_CAPITALS`, 246 cities across 233 entities,
  13.5 KB), the `world` layer's companion exactly as `US_CAPITALS` is `us-states.js`'s. **Lazy** (bundle
  `worldcaps`), **generated — never hand-edited**. `s` names the world.js country the city stands in, so
  `add-card.js` can CHECK that a card's dot falls inside the country its `key` shades rather than trusting
  it. **📖 Read the script's header before touching it**: the coordinates come from Natural Earth's own
  capital classes, a point NE files as a former capital or as an autonomous region's seat is dropped with
  its reason stated (Kyoto, Lagos, Yangon, Edinburgh, Funchal), and the seventeen micro-territories NE has
  no point for are fetched from the named **Wikipedia article's own published primary coordinate** — so
  what the script declares is an ARTICLE TITLE, which is checkable, and never a number, which is not.
  Two measured limits it prints on every run: **fifteen capitals fall just outside `world.js`'s own
  simplified coastline** (the dot is 4dp and the coast 2dp — sub-pixel on a country, visible on an atoll,
  and deliberately NOT snapped, since snapping would move the city to flatter the map), and 26 `world.js`
  entries have no capital at all, which is exactly the uninhabited and disputed set the plan excludes.
- `docs/history-focus-plan.md` — the rule that **Folio is a history site, not an archaeology site**, the measure that
  finds cards written the other way round (24 of 119 flagged, measured before the 2026-08-04 renumbering — the
  flags travel with the cards, the ids in its table do not), and the six rewrite batches. Opened Aug 2026 on request
  after `gr-008` Knossos was found to be mostly about who dug it. **Extended the same month, on request, to
  HISTORIOGRAPHY** — the modern argument about the past is no more the subject than the modern dig is — with two
  further rules (a question may never name a researcher; historiography may not run past 3 of an abstract's 10
  sentences), the 45 cards that break them and the five batches F1–F5. Not part of the site.
- `.claude/card-focus.js` — the measure behind that second half: `node .claude/card-focus.js [--prefix=] [--all]
  [--card=<id>]`. It reads each card's own citations, takes names only from AUTHOR POSITIONS (reviewer before
  "review of"; authors after "by" / "ed."), throws the titles away first so an ancient author named in one never
  counts, and reports both rules with an `EXEMPT` list for cards whose answer term IS modern. **It also knows
  the two COLLECTION-WIDE exclusions from rule 1** (`RULE1_EXCLUDED`: `ps-` and `ph-`, since in psychology
  and philosophy the literature is the subject matter): those cards are listed under their own heading and
  are not counted as needing revision, because the alternative is a measure that reports a permanent, growing
  false finding on two collections — and `EXEMPT` is deliberately the wrong instrument, being per card. Rule 2
  still binds on them.
  · **THE ANCIENT AUTHOR'S OWN NAME IS `check-cards.js`'s, SLICED OUT BY TEXT, AND THE MATCH MUST COVER
    THE WHOLE NAME** (Sep 2026). Its own `ANCIENT` is a set of SURNAMES because the mechanism keys on a
    name's LAST token — right for Herodotus and silently wrong for every ancient whose name is two words,
    so *Sima Qian* gave **Qian** and reported eight China cards whose questions say "Sima Qian gives the
    battle two lines". **Adding the bare second token would be worse than the fault**, Qian, Gu and Sun
    being living surnames. And a PREFIX test is worse again: *Homer*, *Justin*, *Virgil* and *Aristotle*
    are ancient authors and ordinary modern given names, and it excused **eleven living scholars** — hence
    the seven full forms leading that alternation, longest first, since JS takes the first branch that
    matches. **The run STOPS if the slice fails**, rather than silently checking nothing.
  · **AND A WITNESS NEED NOT BE ANCIENT — THE LINE IS THE MODERN ARGUER, NOT A DATE** (Sep 2026, found
    while verifying a merge). Seven of World History's Africa cards were reported for naming a
    researcher, and every one names a fourteenth-century traveller on a fourteenth-century subject —
    which is Herodotus' relation to Greece exactly. The last-token mechanism gave **Battuta**,
    **Khaldun**, **Polo** and, from *Ibn Fadl Allah al-ʿUmari*, **Allah**, a latent finding on any
    Islamic-history card whose question carries the word. **THE WHOLE-NAME TEST IS WHAT MAKES THE
    ADDITION SAFE**: the corpus cites six living scholars whose given name is Marco, so `^marco` would
    have excused all six where the anchored `marco polo` excuses none. Rule 1 goes 7 → 0 and
    `check-cards.js`'s own findings are byte-for-byte unchanged, with the drop set read card by card and
    the rule proved still to fire on a planted *Demichelis*.
  · **AND TWO HELLENISTIC POETS WERE THE SAME FAULT AGAIN** (Sep 2026, writing `gr-801`–`gr-810`).
    `check-cards.js` reported `gr-810` OVER-CITED on *apollonius rhodius in 3 of 5 sources* — three
    passages of the poem the card is about, which is the ancient-witness case the carve-out exists for —
    and this tool reported `gr-809` under BOTH rules on *Callimachus*, cited there as the author of the
    *Aetia*. `apollonius of rhodes|apollonius rhodius` went into `check-cards.js`'s regex and
    `Callimachus` into this file's surname Set. **Both are narrow and both were diffed over the whole
    corpus**: the first moved exactly one finding and excuses neither bare *Apollonius* nor *Apollonius
    of Perga*, the second moved four findings and all four were the batch's own, and rule 1 was proved
    still to fire on a planted *Seaton*.
  · **AN INSTITUTION AT THE HEAD OF A SEGMENT OWNS THE WHOLE OF IT**, which is the other half of
    `CORPORATE`'s per-name rule: a museum's object record is a catalogue entry, not a byline, so the Met's
    gave **Attic**, **Ergotimos** and **Kleitias** off the description of the very pot `gr-327` is about.
    Where the institution comes LAST the names before it are real, and that case is untouched.
  · **A CITATION OPENING ON ITS OWN TITLE HAS NO AUTHOR, AND THE MARKER IS `trans.`** — narrow on purpose.
    The obvious wider rule (an author field's first element is a personal name, so its lowercase words are
    all particles) was built, measured and thrown away: it takes rule 1 to zero and its drop set is full of
    real scholars, an elided or foreign particle being a lowercase word too (**d'Errico, des Courtils, de
    los Ángeles Utrero Agudo, al-Dīn ibn Shaddād**).
  · **WHAT IS LEFT OVER IS NAMED, NOT PATTERNED** (`NOT_A_RESEARCHER`), and **a row is keyed by card AND
    name** — `CROSSREF_WRONG`'s rule — since *Gregory*, *Edward*, *Sun* and *Ding* are living surnames and a
    bare-surname exemption would excuse a real scholar on some other card. Eight of the ten are ACTORS OF
    THE CARD'S OWN PERIOD cited for their own words, which is this rule's own line one era forward.
  · **`CORPORATE` IS AN ENGLISH WORD LIST AND THE CORPUS IS NOT** (Sep 2026). The geography collections
    cite 233 countries' own governments in those countries' own languages, so an unrecognised byline
    yields a PLACE: *Gemeinde Vaduz* gave **Vaduz** and made five of `gw-711`'s ten sentences
    historiographical about Vaduz, *Mairie de Saint-Pierre* gave **Pierre**, *Câmara dos Deputados* gave
    **Deputados** — and `University` was missing from the English half, so *University of South
    Carolina* put `geo-528` over the cap. **Six of rule 2's seven findings were this.** The additions
    are MEASURED (every author string in the corpus that still yields a surname — fifteen shapes), and
    **its word boundaries are LOOKAROUNDS**, the ASCII-`\b` trap again: `Collectivité` ends in an é and
    the branch matched the name and threw the match away, failing on exactly the word it was added for.
  · **A CHAPTER IN AN EDITED VOLUME CARRIES BOTH AN AUTHOR AND AN EDITOR, and the head was taken only
    when NO `ed.` field was found** — so 373 citations, 2% of the corpus, yielded their EDITOR and lost
    their AUTHOR, blind in the LENIENT direction. Found by a liveness test that would not fire. Taking
    the head as well adds 154 names and surfaced the batch's one real card, `gr-644`, whose question
    named Furtwängler.
  · **THE TABLE IS CONSULTED INSIDE `named()`, SO BOTH RULES HONOUR IT**, and **every match in a
    sentence is tried** or an excused name standing in front of a real scholar would shield him.
    `ww2-036`'s four "historiography" sentences are Mussolini appointed prime minister and fascism's own
    doctrine published under his name — the row saying so existed and was read at the question only.
  · **A TIGHTENING IS JUDGED BY ITS DROP SET, NEVER BY THE COUNT.** A name taken out of the list is a
    finding that can never be reported again, so dump each card's names before and after and diff them;
    and **prove the rule still fires** — planting a scholar the corpus already cites is what says zero is a
    measurement rather than a dead check. Not part of the site.
- `.claude/check-cards.js` — **the card-level faults nothing else in the pipeline can see**:
  `node .claude/check-cards.js [--prefix=gr-] [--verbose] [--report]`, exit 1 on a violation and never
  on `--report`. Seven checks, each written after a real fault shipped unreported — **an author cited in
  more than two of one card's sources** (ancient authors are counted separately, six passages of one
  witness being a different fault from six pages of one scholar), **a modern scholar named in a
  question**, **one picture on two cards**, **a picture description that names its own source**, **a card
  with no picture** (reported, never failed), **two sources in the same non-English language** and — since
  Sep 2026, on request — **a modern scholar named in a `leadsTo` line**, which is the second rule's
  machinery over a wider verb list that MUST NOT be folded back into it (see the `leadsTo` bullet under
  "Generating cards" for the measurement that says so).
  `add-card.js` checks a citation ends in a URL, `source-audit.js` counts them and `check-citations.js`
  checks the names against Crossref, and **all three pass a card whose whole apparatus is one website**.
  The duplicate-picture check compares on the file name **with the `\d+px-` prefix stripped**, because the
  same file at two widths is two different `src` strings.
  · **THE GLOSSARY IS THE DISCRIMINATOR FOR THE QUESTION RULE, AND A MODERN PERSON IS WITHHELD FROM
    IT.** "Athenian Constitution" and "White Castle" wear the shape of an attribution and are a work
    and a place; both are glossary surfaces. But the pairing rule gives every card's answer its own
    entry, so an excavator who is herself a card's subject has one — and **a flat exemption suppressed
    the one real finding it was meant to leave standing**. A term is withheld when it is tagged `person`
    and its date line begins after 1500, which is the site's own record of a modern figure rather than a
    guess from the name.
  · **…AND THE EXEMPTIONS ARE `card-focus.js`'s, SLICED OUT BY TEXT RATHER THAN COPIED** (Sep 2026).
    Two tools enforce the no-researchers rule and only one of them knew what is exempt from it, so this
    one reported `wh-064` — which CLAUDE.md exempts BY NAME — and would have gone on reporting a
    permanent, growing false finding over **Psychology and Philosophy**, whose exclusion is
    collection-wide (`RULE1_EXCLUDED`). Both lists are now read out of `card-focus.js` at run time and
    **the run STOPS if either is not there**, rather than silently checking nothing: a second copy goes
    stale on a change made in a file nobody here has reason to open, which is the scar
    `add-card-tags.js` left.
  · **WHAT IS LEFT OVER IS NAMED, NOT PATTERNED.** After the exemptions the residue is what the tool's
    own header predicted — English-named PLACES the prose puts in front of a verb of agency ("the
    Golan Heights holds", "Fascist Italy counted") — plus, since Rome and the Second World War grew,
    **Roman republican names**, which `ANCIENT` does not cover, that being a list of ancient AUTHORS
    written for the citation rule. They go in `NOT_A_SCHOLAR` one at a time with a reason, and
    deliberately not under a praenomen rule: **Gaius, Lucius and Marcus are modern given names too**,
    so a pattern would quietly excuse a real scholar. Add one only after reading the card.
  · **THE COMMA ENDS AN AUTHOR FIELD, NOT THE FULL STOP.** A book's title is italicised rather than
    quoted, so a quoted-title pattern cannot see it and a full-stop fallback reads an INITIAL as the
    whole name — three citations of one book filed under a scholar named for a letter. **A citation
    OPENING on its title has no author at all — BUT ONLY WHERE THAT TITLE IS QUOTED** (Sep 2026, on the
    Russia collection). The guard tests `^["“]`, and an ANONYMOUS BOOK opens on an ITALICISED title, so
    three citations of the Primary Chronicle on one card were filed under an author called *Chronique
    dite de Nestor*. The fix is the one the list already uses for such works — they go in `ANCIENT`
    beside `the anglo-saxon chronicle` — rather than widening the guard to italics, which would change
    what every card in the corpus counts as an author. **A medieval WITNESS belongs there too**: `leo
    the deacon`, `liudprand of cremona` and `constantine vii porphyrogenitus` were added with it, on
    Ibn Battuta's precedent, three passages of one witness being the shape the list exists to excuse.
  · **AND IT CHECKS A `card.quote` AGAINST THE BOOK IT NAMES, WORD FOR WORD.** `test-card-quote.js`
    asserts the placement and the address and neither of them the WORDS, so a quotation can be
    re-punctuated, re-worded or elided across a gap and still render perfectly under a link to the real
    text. **An explicit ` … ` is the author saying a gap was cut** and each side of it is checked on its
    own; **a bare number is the edition's apparatus and is dropped from both sides**, several shelved
    editions running their section and verse numbers inline.
  · **AN INSTITUTION IS NOT A SCHOLAR, AND THREE OF ITS RECORDS ARE NOT THREE OPINIONS.** A data
    publisher cited for a population, an area and a GDP is not one author's view. **They are REPORTED
    SEPARATELY rather than excused** — a card resting entirely on one ministry's site is thin however
    official the ministry — so `INSTITUTIONAL` sends them to a `one-institution` note. **The list is
    DECLARED, never pattern-matched** ("anything ending in Museum or Bureau" would quietly excuse a real
    author), so add an entry only after reading a card that cites it.
  · **RULE 6 IS A PROXY AND ITS SURVIVORS ARE NOW DECLARED** (`SAME_LANGUAGE_OK`, Sep 2026, after
    reading all seventeen findings). Two of its signals named a French INSTITUTION rather than a
    French work — the **École française d'Athènes** publishes its site notices in English and the
    **Chronique des fouilles en ligne** is bilingual — so six Greece cards were reported for resting
    on sources that are not in French; both came out of the pattern, and the real BCH and MEFRA
    articles still match on `bulletin de correspondance` and `mélanges`. **The eleven that survived
    were read and every one is the right answer**: Greek excavation in the BCH, Etruscan and early
    Latin archaeology in CRAI and MEFRA, French sinology in the Cahiers d'Extrême-Asie, the
    Swiss-French mission at Kerma, and Mesoamerican and Andean archaeology in Spanish — which is
    CLAUDE.md's own rule that a source in any language qualifies where it carries detail no English
    one does. **A row matches only when the card, the language AND the count all agree**, so a third
    French source on a declared card reports again rather than riding in on a judgement made about
    two; proved by changing a declared count and watching the finding come back.
  · **IT IS A REPORT TOOL RUN BY HAND AND IS DELIBERATELY NOT IN THE CI FAST GATE.** Over the whole
    corpus it finds a large standing backlog on the first and last checks. Run it with `--prefix=` over
    the cards a batch touches. **📖 `docs/greece-audit-2026-09.md` — READ BEFORE OPENING A RE-SOURCING
    BATCH ON THE GREECE COLLECTION.** It holds the seven measured routes behind that backlog, the four
    hosts re-measured in Sep 2026 that DO open and what each carries, and the rule that came out of it:
    **the re-sourcing is a content pass, card by card, not a substitution table**, and keeping a source
    for a claim nothing else states is the right answer rather than a failure. Not part of the site.
- `.claude/drop-candidates.js` — **which citation on an over-cited card is cheapest to drop**:
  `node .claude/drop-candidates.js [--prefix=gr-] [--card=<id>]`. `check-cards.js` rule 1 names the
  cards; it cannot say what to do about one, and the obvious answer — drop a citation — is right on
  some and destructive on others. Per offending citation this counts the sentences whose ONLY marker
  is that citation (`alone`) against those that cite it beside another source (`shared`). **RUN IT
  FOR THE FIGURES RATHER THAN QUOTING ANY HERE.**
  · **A CITATION AT `alone=0` IS A CANDIDATE AND NEVER A VERDICT.** Twice the co-cited source turned
    out not to carry the claim: `gr-227`'s weight standard, and `ps-048`, where the sentence QUOTES
    the words of the citation that looked free. **Read the sentence before dropping anything.**
  · **IT STATES THE BAR CONSTRAINT, WHICH IS THE THING TO CHECK BEFORE THE RESEARCH RATHER THAN
    AFTER** — a card at exactly `SRC_TARGET` sources cannot lose one at all and needs a new source or
    a legitimate citation split first, which is what cost `wh-412` a round.
  · **THE AUTHOR RULE IS `check-cards.js`'s, SLICED OUT BY TEXT, AND THE RUN STOPS IF THE SLICE
    FAILS** — a second copy goes stale on a change made in a file nobody here has reason to open, and
    the two tools would then disagree about which card is over-cited at all. `--prefix` is FORWARDED
    to that tool for the same reason; `--card` is filtered locally, since `check-cards.js` has no such
    flag and would silently ignore it.
  · **THE REPORT IS CAPTURED THROUGH A FILE DESCRIPTOR, NOT A PIPE.** Piping `check-cards.js`'s stdout
    into `execFileSync` returned a different, shorter string on different runs — 42,785 bytes once and
    32,811 another, the second cut off before the over-cited section entirely — and a truncated
    capture makes this tool print "no over-cited card", which is the one answer it must never give by
    accident. An empty capture is a hard error for the same reason. Report-only, exits 0. Not part of
    the site.
- `.claude/fix-citation-form.js` — **A TRANSLATED ANCIENT WORK IS CITED BY ITS OWN AUTHOR OR ITS OWN
  TITLE, NEVER BY ITS TRANSLATOR**, applied over the whole corpus: `node
  .claude/fix-citation-form.js [--prefix=] [--emit=<batch.json>]`. The rule was already written down —
  `Livy, <i>The History of Rome</i> 2.1, trans. Canon Roberts`, and an anonymous work opening on its
  title — and 475 citations did not follow it. **It is not tidiness**: `check-cards.js` takes a
  citation's author from the slot before the first comma, so a translator standing there IS the author
  as far as every count is concerned, and five Chinese classics translated by one Victorian read as one
  modern scholar cited five times.
  · **THE WORKS ARE DECLARED, NEVER PATTERN-MATCHED**, for `CROSSREF_WRONG`'s reason: "anything with
    `trans.` in the author slot" sweeps up a translator's own prolegomena, a compiler's own book and a
    journal article carrying a translation inside its author's commentary — three shapes where the
    present form is RIGHT. `LEAVE` names those with a reason each, and anything in neither table is
    REPORTED rather than changed.
  · **THE PROLEGOMENA RULE IS WHAT MAKES THE REST SAFE, AND IT IS PER CITATION WHERE THE TABLE IS PER
    WORK.** Legge's Chinese Classics volumes carry a hundred pages of his own, so `vol. 5, part 1, The
    Ch'un Ts'ëw … Prolegomena, 108` cites LEGGE. **A locator that is nothing but lower-case roman
    numerals is front matter whether or not it says the word**; a MIXED one cites the text as well, is
    rewritten, and is listed for reading.
  · **…EXCEPT WHERE A QUOTED WORK TITLE LEADS, WHICH IS A TEXT WHEREVER IT IS PRINTED.** Legge printed
    the Annals of the Bamboo Books inside his prolegomena, so those citations end "Prolegomena, ch. 4"
    and are not his scholarship at all.
  · **THE WORD `trans.` IS NOT ALWAYS THERE, AND ITS ABSENCE IS THE SAME FAULT WEARING LESS** — a third
    of the Chavannes citations simply read `Édouard Chavannes, <i>Les Mémoires historiques…</i>`. That
    shape is only safe to treat alike **because the work is declared**: the one name that ever precedes
    such a title is its translator's. **The guard on it is `trans.` ANYWHERE in the citation, and it is
    what makes the pass idempotent** — without it a citation the pass has already corrected matches the
    bare shape again and emits `trans. Confucius, trans. James Legge`. Found by reading the second run's
    diff; nothing downstream would have failed on it, so **run it twice and diff**.
  · **IT WRITES NOTHING ITSELF**: `--emit` produces a batch for `add-sources.js`, which re-checks the
    marker rules, refuses a citation with no URL and resplits. Not part of the site.
- `.claude/check-questions.js` — the card QUESTION house rules, measured over the shipped `data.js`:
  `node .claude/check-questions.js [--verbose]`, exit 1 on any violation, so it guards a batch the way
  `check-style.js` does. Four rules — **one sentence**; **understandable on its own** (a question may not
  OPEN on a pronoun whose only antecedent is the hidden answer, which is three words saying nothing until
  the reader has read past the blank — the DUMMY `it` of a cleft is exempt and must stay exempt); **20–34
  words** with the blank counted as one and an imperial conversion in parentheses NOT counted, the same
  allowance `add-card.js` makes; and **the blank mid-sentence**. **A MAP CARD IS EXEMPT FROM THE LAST TWO
  BY DESIGN** — its clue is the SHAPE, so its question is deliberately short and deliberately ends on the
  blank — and is still held to the first two. It deliberately does NOT check that a question names its
  topic's most important aspect: that is a judgement no checker can make, and it is stated here and read
  by eye. Not part of the site.
- `.claude/check-citations.js` — **every citation's AUTHOR NAMES and YEAR, against Crossref**:
  `node .claude/check-citations.js [--prefix=wh-] [--card=] [--term=] [--artefacts] [--verbose]`, exit 1
  on a mismatch. **A RUN THAT REPORTS `works cited 0` IS THE TOOL FAILING, NOT THE CORPUS PASSING** — it
  read `data.js` alone for as long as the `data-extra/` split existed and saw no card sources at all (see
  the `data-extra` bullet above); check the count before believing the verdict. **RUN IT BEFORE WRITING A
  CARD'S JSON, NOT AFTER** — as an audit afterwards it let eight
  bad citations ship across four cards in one week. It exists because **Europe PMC returns author lists as
  INITIALS** and a Chicago note wants full given names: expanding them by hand produces names that read
  perfectly and are wrong. A DOI composed from the shape of a publisher's identifier fails the same way
  and is caught too, Crossref simply having no record. **Nothing else in the pipeline can see this**:
  `add-card.js` checks a citation ENDS IN A URL, `source-audit.js` counts them, `add-sources.js` checks
  the markers — all of them pass a citation whose author never wrote it, and so does a reader, the name
  being plausible and the DOI real.
  · **It reports in TWO TIERS and the second is the point.** A **mismatch** is a differing SURNAME, or a
    full given name differing from a full given name — an error, exit 1. **"To check by eye"** is a
    citation spelling out a name Crossref only abbreviates: that cannot be verified from here at all, and
    it is exactly where a fabricated given name hides. Diacritics, spacing and the periods after initials
    are folded away — **and so is the DASH FAMILY**, Crossref writing a hyphenated surname with U+2010
    where the citation has an ASCII hyphen, **and the DOTLESS ı and ȷ** (U+0131 / U+0237), a legacy
    record writing *Jiří* as a dotless ı under a combining acute, so that stripping the accent left
    "Jirı" against our "Jiri" and a good citation was reported as a wrong one. Folding them cannot mask
    a real difference: the diacritic strip has already merged every accented i with a plain one, and
    this only finishes the job on the base letter.
  · **A citation with no DOI and no PMC id is UNCHECKED, never "ok"** — an out-of-copyright book on
    archive.org has no record to check against, and saying it passed would be the checker lying.
  · **CROSSREF IS A RECORD, NOT AN AUTHORITY, and three of its records are wrong about a name Folio has
    right.** They are **declared in `CROSSREF_WRONG` with the reason beside each**, not left to be
    re-derived every run: a checker that cries wolf on three good citations is one nobody runs. A row
    matches only when the DOI, the cited name AND Crossref's name all agree, so it can never quietly
    excuse a different fault on the same paper; **add one only after reading the article's own byline.**
  · **A YEAR CROSSREF CANNOT ADJUDICATE IS NOT AN ERROR, and where a record has no published-print date
    it cannot adjudicate at all** — all it holds is when the record went ONLINE, which is a deposit date
    and falls on either side of the issue, late for an advance-access paper and **years early for a
    society digitising its back catalogue**. Chicago cites the ISSUE, so a record with no print date goes
    to the eye and never to the mismatch list. A print year the citation does not carry is still an error,
    with one declared exception (`CROSSREF_YEAR_WRONG`).
  · **A TITLE THAT DIFFERS WHILE THE FIRST AUTHOR MATCHES IS A BILINGUAL RECORD, not a wrong DOI** — a
    journal publishing in two languages registers one of its two titles. That is a judgement, so it goes
    to the eye. The title is also read to the comma INSIDE the closing quote, since a title may carry
    quotation marks of its own and a matcher stopping at the first one captures four characters.
  · **THE INITIALS SPLIT IS DECIDED PER TOKEN, ON THE RAW TEXT.** Crossref writes several initials as one
    token (`G.M. MacDonald`, `J.C Long`), which have to be split to compare against a spelled-out name —
    but asking whether the NAME contains a cluster anywhere splits every short surname into letters as
    soon as an initial appears beside one, so the checker reports its own faults as mismatches.
  Needs the network; with none it says so and exits 0 rather than failing a build for a fact it could not
  check. Answers are cached in `.claude/.crossref-cache.json` (gitignored); `--refresh` throws it away.
  Not part of the site.
  · **📖 `docs/citation-plan.md` — READ BEFORE ADDING A ROW TO `CROSSREF_WRONG` OR CHANGING WHAT THE
    CHECKER COMPARES.** The worked examples behind every rule above, moved out of here: the four expanded
    given names that read perfectly and were wrong, the three Crossref records that are wrong and why
    each is, the two journals whose deposit dates fall on either side of the issue, the two bilingual
    records, and the 21 mismatches the first initials rule reported against itself.
- **📖 `docs/README.md` — READ BEFORE LOOKING FOR A DOC, ADDING ONE, OR SPLITTING ANYTHING OUT OF THIS
  FILE.** The index of `docs/`, and the rule the directory exists for. Every file
  there, one line each, grouped into the wiring references, the sixteen card plans, the FINISHED content
  passes and the ones with work still open — so a pass that is complete can be told from one that is not
  without opening either. The rule it states is the one this whole file is arranged around: **rules live
  in `CLAUDE.md`; reasoning lives in `docs/`**, reached by an imperative `📖 … — READ BEFORE …` pointer,
  because a file nobody is told to read is a file nobody reads. Eight docs were in exactly that state
  when it was written — unreferenced from here, several of them holding OPEN work.
- `data-extra/<collection>.js` + `.claude/split-cards.js` + `.claude/card-io.js` — **the cards are TWO
  files too, and this is the split nothing in here told you about.** `abstract`, `sources`, `why`,
  `quote` and a non-artwork card's `image` moved off the eager path into one file per collection,
  fetched when a reader reveals a card in that collection; `data.js` keeps the light half, which is what
  deals and draws a card FRONT. It is 3.4 MB against 13.7 MB of heavy halves — **run
  `node .claude/check-sizes.js` for what the path weighs now rather than quoting that.**
  · **EVERY HELPER GOES THROUGH `.claude/card-io.js`** (`loadCards` / `writeCards`), exactly as the
    glossary and artefact pools go through theirs, and `writeCards` writes BOTH halves or neither.
  · **THE TRAP IS `new Function`, NOT `require`.** `data.js` carries a Node-only tail that re-joins the
    two halves, so a plain `require("../data.js")` still yields whole cards — but the tail needs
    `require`, so it sits in a `try/catch` and **does nothing at all** for a helper that evaluates the
    file with `new Function("window", src)`, which is how twenty-odd of them do it. Such a helper gets
    every card with an empty abstract and no sources, **and does not fail**: `source-audit.js` reported
    a fully cited corpus as uncited (2,965 cards, 0 at the bar), and `card-focus.js` reported every card
    0/0 with nothing to revise, **which is indistinguishable from a corpus that has just been cleaned
    up**. Six helpers were in that state a fortnight after the split.
  · **`writeCards` SPLICES THE COLLECTION TREE BACK VERBATIM AND IGNORES THE `tree` IT WAS HANDED**
    (Sep 2026, clearing the Visual Art collection). That is deliberate — re-serialising the tree would
    reformat thousands of lines for a one-card change — but it means **the tree cannot be edited through
    `card-io.js` at all**, and nothing says so: a helper that mutates the tree it got from `loadCards()`
    and then calls `writeCards` reports success and writes none of it. Ten retired cards stayed
    registered in `art-iceage.cardIds` that way, and the Collections page went on counting them —
    "10 of 1,000" beside one real card, with `data.js` parsing perfectly and every suite green. **Edit
    the tree as TEXT in `data.js`**, and afterwards sweep for a registered id with no card behind it,
    which is the shape this produces:
    `node -e "global.window={};require('./data.js');const ids=new Set(window.CARD_DATA.map(c=>c.id));const bad=[];(function w(n){(n.cardIds||[]).forEach(i=>{if(!ids.has(i))bad.push(i)});(n.children||[]).forEach(w)})({children:window.COLLECTION_TREE.collections});console.log(bad)"`
  · **A WRITER THAT REBUILDS `data.js` FROM A TEMPLATE OF ITS OWN IS WRITING A BUG** — it drops the
    rejoin block, which breaks every helper that requires the file. `writeCards` owns that block so it
    cannot be forgotten, and refuses a light-half write outright rather than serialising 13.7 MB of
    nothing. `patch-cards.js` is the one legitimate line-level writer and it refuses a heavy field by
    name, since setting one leaks a second copy into the light half and unsetting one deletes nothing.
  · **`node .claude/split-cards.js --check` asserts the split is still intact, and CI runs it** — no
    leak, no orphan, and the join resolves for every card.
  · **AND A FIND-AND-REPLACE OVER `data.js` ALONE SILENTLY MISSES THE PROSE** — a house-style fix
    applied there reports success, changes the question and leaves the same words standing in the
    abstract and the why-answers (Sep 2026, on the `cnh-201`–`cnh-210` batch).
  · **📖 `docs/eager-path.md` — READ BEFORE TOUCHING A HELPER THAT LOADS THE CARDS.** The six helpers
    that were found blind, what each one got wrong, and why a blind reader reports a plausible number
    rather than failing.
- `artefacts-extra.js` + `.claude/split-artefacts.js` + `.claude/artefact-io.js` — **the artefact pool
  is TWO files**, and it is the glossary split below in miniature. `desc`, `sources` and `image` were
  **237.5 KB of `artefacts.js`'s 251 — 94%** — on the EAGER path, and **not one of them is read until a
  chest opens or the Reliquary is visited**; the only boot-adjacent reader of the pool is `progStats`,
  which counts legendaries and so needs `rarity` alone. The eager file went **262.8 KB → 19.2 KB**.
  · **IT MERGES BACK INTO `window.ARTEFACTS` AND THEN REBUILDS** (`artefactExtraIngest`), where the
    glossary's hook re-seeds a separate PRISTINE snapshot. The artefact pool has no such snapshot:
    `window.ARTEFACTS` **IS** the revert baseline — `artefactIsShipped` and `revertArtefact` read it
    directly and `artefactsMerged` re-applies `ADMIN_EDITS` over it on every call — so merging into it
    and calling `refreshArtefacts()` is what puts the overlay back on top of what just landed. Without
    it, Admin → Artefacts' **Revert would compare a real description against nothing and DELETE it**.
  · **IT STAGES ONTO A QUEUE** (`window.ARTEFACTS_EXTRA_IN`), for the reason `glossary-extra.js` does,
    and **an id the INDEX does not carry is not resurrected**: the index decides the pool, so a row left
    behind by a retired artefact must not walk back in carrying only prose.
  · **EVERY HELPER GOES THROUGH `.claude/artefact-io.js`** (`loadArtefacts` / `writeArtefacts`).
    Requiring `artefacts.js` alone now yields entries with EMPTY prose: a READER then reports a fully
    cited pool as uncited, and a WRITER re-serialises what it loaded and **deletes 240 KB without
    erroring**. `writeArtefacts` writes **BOTH files or neither**: they are joined on `id`, and an index
    entry with no row in the extra is an artefact with no prose anywhere.
  · **A COPY OF A SERIALIZER GOES STALE ON A CHANGE MADE IN ANOTHER FILE** by somebody with no reason to
    look here, which is why `add-artefact-sources.js` and `add-images.js` share the module rather than
    carrying their own.
  · **`check-style.js` reads `artefacts-extra.js`**, and that is not housekeeping: rule 4 (BCE/CE) sweeps
    the text a PICTURE carries as well as the prose, and the split moved BOTH out of its reach.
  · **`node .claude/split-artefacts.js --check` asserts the split is still intact, and CI runs it** —
    both directions of the join, no heavy field back in the index, and a byte-for-byte round trip. The
    split itself REFUSED to write until it had re-loaded its own output and compared it field by field
    against what it started with, so the bytes that ship are the bytes that were checked.
  · **📖 `docs/eager-path.md` — READ BEFORE SPLITTING ANYTHING OFF THE EAGER PATH.** What each fault
    looked like in full: the suite that printed `0 of 100 cited` while 80 assertions passed over an empty
    list, and the private serializer that would have stripped the caption off all 100 pictures while
    doing its own job perfectly.
- `glossary-extra.js` + `.claude/split-glossary.js` + `.claude/gloss-io.js` — **the glossary is TWO
  files.** `GLOSSARY_SOURCES` (786 KB) and `GLOSSARY_IMAGES` (523 KB) were 54% of `glossary.js`, which is
  on the EAGER path, and **nothing reads either until a popup opens** — so they moved to
  `glossary-extra.js`, fetched by the `glossExtra` bundle. It took **1.29 MB off the eager path** on the
  day it shipped; **for what that path weighs NOW, run `node .claude/check-sizes.js`**. What is worth
  stating is the SAVING, which is a fact about this change and does not move.
  · **IT STAGES ONTO A QUEUE (`window.GLOSSARY_EXTRA_IN`) RATHER THAN ASSIGNING**, exactly as
    `i18n/gloss-<lang>.js` does, and `glossExtraIngest` drains it. app.js snapshots
    `PRISTINE_GLOSS_SOURCES` / `PRISTINE_GLOSS_IMAGES` at boot, which is BEFORE this file lands — so a
    plain assignment would leave the editor's revert baseline EMPTY and **"Revert" would delete a
    shipped citation list instead of restoring it**. The hook re-seeds both baselines and then
    **re-applies `ADMIN_EDITS` on top**, the same rule the `atlas` bundle follows for `window.TIMELINE`.
  · **IT IS WARMED AT IDLE, NOT FETCHED ON THE FIRST POPUP** — popups are common and a reader should not
    wait for a definition; the point is only to keep it off the path that blocks first paint.
    `openGlossWin` re-fills its picture and Sources slots (and re-runs `wireFootnotes`) if the file lands
    after a popup is already open. It re-fills the SLOTS rather than re-opening the popup, which would
    take away a scroll position and any nested term.
  · **EVERY HELPER GOES THROUGH `.claude/gloss-io.js`** (`loadGlossary` / `writeGlossary`). Requiring
    `glossary.js` alone now yields EMPTY tables: a READER then reports a fully-cited glossary as
    uncited, and a WRITER re-serialises what it loaded and **deletes 1.29 MB without erroring**.
    `writeGlossary` also STRIPS either block from `glossary.js` if one creeps back in.
    **AND THE QUEUE'S KEYS ARE THE GLOBALS' OWN NAMES.** A one-off inspection that reaches past
    `gloss-io.js` has to read `window.GLOSSARY_EXTRA_IN[0].GLOSSARY_IMAGES` — not `.images`, and not
    `window.GLOSSARY_IMAGES`, which the file never assigns. Both wrong forms return `undefined`, which
    reads as *this term has no picture*. **A check that cannot tell an absent table from an absent entry
    is worse than no check**, so confirm a table's SIZE before trusting what it says about one key.
  · **`check-style.js` reads `glossary-extra.js` too**, and that is not housekeeping: rule 4 (BCE/CE)
    sweeps the text a PICTURE carries, which is where most of the site's remaining "BC"s were. Its
    citations mask matches **both** block shapes — `window.X = Object.assign(…)` and the new
    `var X = {…}` — since matching only the old one left every citation exposed to `--fix`, the exact
    fault that mask exists for.
  · **`node .claude/split-glossary.js --check` asserts the split is still intact, and CI runs it.** The
    split itself was a LINE-RANGE MOVE rather than a re-serialisation, verified key-by-key before
    anything was written, so the bytes that ship are the bytes that were reviewed.
  · **A test that seeds `window.GLOSSARY_SOURCES` must wait for the bundle first** — `test-sources.js`
    seeded before the warm landed and had its fixture Object.assign'd away, which fails as "the popup
    lists 5 citations" and reads like a rendering bug rather than a race.
  · **📖 `docs/eager-path.md` — READ BEFORE SPLITTING ANYTHING OFF THE EAGER PATH.** The two figures
    once quoted here that were four splits and a font migration out of date within the month, and the
    wrong-key inspection that overwrote a shipped illustration and had to be reverted.
- `.claude/check-docs.js` — the split's own guard: `node .claude/check-docs.js`, exit 1 on failure. It
  checks BOTH directions, each of which fails silently. **A pointer that resolves to nothing** still
  reads as authoritative, so the next session goes looking for a file that is not there; **a file nobody
  points at** is worse than an undocumented one, because the repo appears to have documented the thing.
  It also holds the index to naming only files that exist, every doc to opening on an H1, and every
  pointed-at file to carrying at least one **imperative** pointer. **That last rule is PER FILE, not per
  glyph** — it was written per glyph first and flagged `docs/library-books.md`, whose second mention is
  an ordinary cross-reference beside a primary pointer that is imperative: a true statement, wrongly
  scoped. The narrowed form was verified to still fail when a real pointer is stripped. Not part of the
  site.
- `.claude/app-map.js` — a navigable map of `app.js`: `node .claude/app-map.js [--big N]
  [--functions] [--find <re>]`. 3.51 MB and 51,029 lines is hard to find your way around, so this
  lists its 197 dashed section banners with line numbers, byte sizes and function counts, and
  `--find` resolves a name to a line. **Read its header before proposing to split `app.js`**: the
  file is ONE IIFE under `"use strict"` whose ~1,300 top-level functions share a single closure —
  `S`, `CARDS`, `TREE`, `render`, `route`, `t`, `save`, `ADMIN_EDITS` are closure variables and
  **28** things are put on `window`. Splitting it across `<script>` tags means either making
  every shared name a property of a namespace object (thousands of call sites, and no test can prove
  closure-equivalence) or making them true globals — which leaks the whole application surface onto
  `window`, where a community deck's sanitized HTML and any browser extension can reach it. The
  second is a security regression sold as tidying. **So the file stays whole and this makes it
  navigable instead.** One thing the map cannot do: a section runs from its banner to the NEXT
  banner, so its name is the name of the block it OPENS rather than a summary of all of it. (The
  first cut also treated any SHOUTED comment opening as a banner, which is how the house writes the
  conclusion of a long explanation — it reported a sentence about one minigame's draw as a 266 KB
  "section". **A map that invents sections is worse than none, because it is read as structure.**)
  Not part of the site.
- **A DUPLICATE PICTURE IS TWO DIFFERENT FAULTS, AND ONLY ONE OF THEM REACHES A READER** (Sep 2026, out
  of the field audit). `check-cards.js` reports cards sharing one picture and counts them all alike; they
  are not alike. **WITHIN one collection** a reader working through the deck meets the same photograph
  twice, which is the fault the check was written for. **ACROSS two collections** a reader studying either
  one never meets the repeat at all, and the picture is usually right for both — the same object carded in
  World History and in Ancient Greece. **So repair the within-collection pairs first**, and where a
  cross-collection pair's picture genuinely serves both and nothing better is free, **leave it**: a poor
  picture is worse than a shared good one, and `wh-343` cost four rounds before that was the honest answer.
  Measured Sep 2026, after the repair batch below: 21 pairs, of which **20 are cross-collection and 1 is
  within** — `rm-202` / `rm-269`, the modius, which stays shared because nothing openable depicts
  *provincia* and a picture that is not found is recorded rather than faked. Run `check-cards.js` for the
  figure rather than quoting this. **THREE WITHIN-ROME PAIRS WERE REPAIRED BY DECIDING WHAT THE PICTURE
  DEPICTS**, which is the rule doing its work: the census frieze stays on `rm-117` **censorship** because
  it shows the census being taken, and `rm-070` **Servian constitution** took the Servian Wall at Termini;
  the lictor relief stays on `rm-045` **Etruscan influence**, whose question is about the lictors, and
  `rm-081` **comitia curiata** took the Anaglypha Traiani, which draws the Comitium itself; and the Punic
  wall stays on `rm-206` **New Carthage**, the city it is, while `rm-225` **the capture** took a second,
  distinct photograph of the same rampart from the gallery above it. **Rome's obvious pictures really are
  spent** — the lictor relief is on three cards and a glossary term, the Scipio bust on `rm-224` — so a
  fourth round on a Rome pair should expect to widen the subject rather than find a better file.
  **The pass's own findings, worth having before the next batch.** A candidate is chosen by JUDGEMENT and
  then LOOKED AT: over four batches the contact sheet rejected roughly a third — "Yinxu Royal Tombs" is a
  modern red gate, "Centuriation in Treviglio" is a street with a parked car, a Scipio bust came back as a
  photograph of a lantern SLIDE with the slide's handwriting on it, and two museum TEXT PANELS got through
  the search. **Decide which card the picture DEPICTS, not which is more important**: the oracle-bone pit
  is China's own card, the helmet inscribed by Miltiades is Miltiades', the modius is the taxation card's
  because the tax was grain. And **the fetcher caches by CARD ID**, so a second candidate for one card
  silently returns the first unless `--force` is passed.
- `.claude/add-card-quotes.js` — writes **`card.quote`** onto cards that already exist:
  `node .claude/add-card-quotes.js <batch.json> [--dry] [--replace]` over
  `{ "cards": { "<id>": { book, n, cite, text } } }`. **A TOOL RATHER THAN AN EDIT, because nothing else
  could set the field**: `add-card.js` only ever adds a WHOLE new card, so on a corpus of 2,895 the
  Library's best feature was permanently dormant — 23 cards carried a quotation when this was written
  against several hundred citing a work sitting on the shelf. **THE PASSAGE IS STILL AUTHORED, NEVER
  EXTRACTED**; what the tool adds is a REFUSAL of a transcription that is not what the book says, which
  is the one half a machine can check and a reader cannot. It checks the book against app.js's own
  `BOOKS` registry, the section against the generated `books/<id>.js`, and **the WORDS against that
  section — using `check-cards.js`'s own comparison, SLICED OUT by text rather than copied**, so a rename
  there stops this rather than silently checking something else.
  · **A BEKKER PAGE NUMBER IS NOT A BARE DIGIT AND IS NOT DROPPED.** The shared normaliser drops tokens
    that are purely digits — several editions run their section numbers inline — and `1103b` is not one,
    so a quotation of the *Nicomachean Ethics* must stop before it or step over it with an explicit
    ` … `. The same holds for any edition whose apparatus carries a letter.
  · **AND THE ONE MISTAKE THE CHECKER CATCHES IS THE ONE A HUMAN MAKES**: the failure that cost a round
    here was a semicolon retyped as a full stop. The tool named the first stray words, which is exactly
    what a verbatim check is for.
  Refuses a card that already has one without `--replace`, validates the whole batch before writing
  anything, splices LINES rather than rewriting `data.js`, and resplits so the passage lands in the lazy
  half. Not part of the site.
- `.claude/check-image-free.js` — **is this picture already on something?**:
  `node .claude/check-image-free.js "<file name or url>" … | --batch=<batch.json>`, exit 1 if any is
  taken. **RUN IT BEFORE FETCHING A REPLACEMENT, NEVER AFTER.** `check-cards.js` reports which cards
  SHARE a picture, and a session repairing those pairs naturally checks its candidate against the pair in
  hand — which is not enough, the corpus being 2,895 cards, 3,434 glossary terms and 200 artefacts, any
  of which may already hold it. **It happened on the first batch**: the Guillaume bronze chosen for
  `rm-283` was already `wh-350`'s AND the `Gracchi_brothers` glossary term's, so repairing one duplicate
  made another, and the only thing that caught it was re-running the count. It compares on the FILE NAME
  with any `\d+px-` prefix stripped, which is `check-cards.js`'s own rule, **and it folds underscores to
  spaces** — a card's `src` carries underscores and a name typed off a search result carries spaces, and
  without that it answers "free" about a file that is already on a card, which is the one answer it must
  never get wrong.
  **AND IT FOLDS COMMONS' DERIVATION SUFFIXES SINCE SEP 2026, BECAUSE IT PASSED A RE-CROP OF THE VERY
  FILE THE PARAGRAPH ABOVE IS ABOUT.** `Eugene Guillaume - the Gracchi (cropped).jpg` was offered for
  `rm-281` and reported FREE while the un-cropped file sits on `wh-350` and on `Gracchi_brothers` — the
  `\d+px-` insight one derivation further on, and the same failure the tool exists to prevent. `DERIV_RX`
  is **DECLARED and short** — `cropped`, `crop`, `retouched`, `restored`, `edited` — and **`detail` is
  deliberately NOT in it**, which is the line: a detail of one figure out of a sculpture group is a
  different picture on the page, so `… the Gracchi (cropped) Gaius.jpg` still reports free and stays a
  judgement rather than a refusal. **Measured over the shipped corpus the fold changes exactly ONE group,
  and that group is a card and its own glossary term** — the sanctioned pairing — so this half is
  prophylactic rather than a repair. A match made across a suffix SAYS so in the output. Not part of the
  site.
- `.claude/fix-image-credits.js` + `.claude/strip-credit-captions.js` — **A CAPTION THAT CREDITS ITSELF,
  AND THE CREDIT THAT IS ONLY A LINK.** A picture carries `desc` (what it shows) and `credit` (whose it
  is), both read off Wikimedia Commons — which puts the attribution INSIDE its own file description, so
  a great many captions ended with the very words the credit beside them should have said.
  **…AND `pick-images.js` WAS RE-CREATING WHAT THAT PASS CLEARED, WHICH IS WHY THE RULE LIVES IN THE
  TOOL NOW** (Sep 2026). It wrote the bare Commons page URL as `credit` and appended the attribution to
  the caption, so **every picture it produced tripped `source-in-caption`** — 47 cards in, 47 findings
  out, against a check this file records as reporting zero since the hand pass. **A pass clears a
  backlog; only a rule in the tool that makes new ones keeps it cleared**, and nobody had put one there.
  The attribution now goes in `credit`, which is the house form (2,173 of the corpus's 2,938 card credits
  carry an author-and-licence line before the URL) and the field `mediaCreditHTML` renders. **The licence
  is not weakened by the move** — CC BY wants the creator named, the licence identified and the source
  reachable, and all three now sit in one field instead of two.
  **THE ORDER IS THE WHOLE OF IT, AND GETTING IT WRONG IS A LICENCE BREACH.** `check-cards.js` reports
  those captions under `source-in-caption`, and the obvious repair — cut the clause — is WRONG wherever
  the credit is a bare Commons URL: on a CC BY or CC BY-SA file the author's name in that clause is the
  only attribution the picture has. `strip-credit-captions.js` has always refused to widen for exactly
  that reason and says so in its header. **So `fix-image-credits.js` runs FIRST**: it reads Commons'
  own `Artist` and `LicenseShortName` and writes them into the credit, and TOUCHES NO CAPTION. Only
  then may the caption's tail be cut, because by then every word cut is still on the card.
  · **THE ATTRIBUTION IS FETCHED, NEVER PARSED OUT OF THE CAPTION.** The clause's LEFT EDGE cannot be
    found by rule: an author field is routinely a sentence of its own, and one card's reads "No
    machine-readable author provided. Luna04~commonswiki assumed (based on copyright claims).,. CC BY
    2.5, via Wikimedia Commons" — three full stops inside the attribution. Any regex that finds that
    boundary also eats a caption whose last sentence merely names a museum.
  · **AN ARTIST FIELD IS MARKUP, SO ITS ENTITIES COME OUT WITH ITS TAGS.** Commons writes the arrow
    between two attributed names as `&gt;`, which shipped into three credits reading
    "…Álvarez (España) —&gt; Locutus Borg" — correct in the API's XML and nonsense in a credit line,
    where `esc()` renders it a second time. **And Commons DOUBLES a linked artist**, so the tag strip
    leaves "Unknown authorUnknown author"; the halving test is over WORDS rather than characters,
    because the character test alone missed every case the strip had put a space into.
  · **COMMONS' PERMISSION BLURBS LAND IN `Artist`, AND THEY ARE NOT NAMES.** Many files wrap the
    attribution in a licence TEMPLATE, so the API hands back a paragraph — "This Photo was taken by
    Supanut Arunoprayote . Feel free to use any of my images…" — and twelve credits shipped as
    boilerplate under a photograph, **one of them carrying a private email address**. `BLURB` is a
    DECLARED table (the reason `CROSSREF_WRONG` is: a regex that lifts a name out of arbitrary prose
    eventually lifts the wrong words), **every replacement is a substring of the blurb it replaces**,
    and where a blurb credits several people — a derivative work, a translation — **all of them are
    kept**, CC BY-SA owing each a credit. **`--retrim` applies it to what is already shipped, over all
    three pools, with no network.**
  · **`strip-credit-captions.js` CARRIES TWO RULES AND THE SECOND STATES ITS CONDITION.** Rule 1
    matches the WHOLE credit; rule 2 matches the credit's LICENCE HALF and fires **only where the
    credit also NAMES AN AUTHOR**, since where it does not that clause still is the whole attribution
    and rule 1's refusal stands. The credit is split at the LAST comma leaving a licence phrase behind
    it, never the first: an author field has commas of its own ("José-Manuel Benito Álvarez (España)
    —> Locutus Borg").
  · **THE COMPARISON FOLDS WORDING, AND THE CLAUSE BOUNDARY IS WHAT MAKES THAT SAFE.** Byte-for-byte
    missed the commonest shape there is — Commons writes its licence tag in one case in the file
    description and another in the licence field, so "Reinhard Dietrich, public domain," sat unmatched
    under "Reinhard Dietrich, Public domain,". Three things fold and nothing else: case and
    punctuation (**Unicode-aware — under an ASCII class a Cyrillic author folds away to nothing and a
    credit naming one compares equal to a clause naming none**), Commons' `Public domain (CC0)`
    umbrella, and a leading `Photograph by`. **A cut may then only BEGIN at a sentence boundary**: the
    fold alone produced seven bad cuts on its first run, of which "…in a plate published by Auguste
    Mariette" over a credit of "Auguste Mariette, public domain" is the shape to remember — the name
    is doing real work in that sentence.
  · **THREE THINGS A CUT WILL NOT DO.** It will not EMPTY a caption (the viewer draws the slot either
    way, and a blank one tells the reader less than a duplicated one); it will not leave a DANGLING
    function word, which is how a cut made mid-sentence shows — `her` and `his` came back OUT of that
    list, being object pronouns as well as possessive, so "…twins beneath her" was refused as a
    fragment; and it will not strip **an abbreviation's own full stop**, or a caption ships reading
    "Drawn after Huang Kejia et al".
  · **WHAT IS LEFT IS A JUDGEMENT, NOT A GAP — AND THE JUDGEMENTS HAVE NOW BEEN MADE.** The sweep takes
    `source-in-caption` from 336 to 21; those 21 were each read and edited by hand in Sep 2026, so the
    check now reports **zero** and the rules are unchanged. **Do not widen them**: the residue was of
    two shapes neither rule can decide, and a third rule would have been inventing an attribution.
    **The credit names the author differently** ("Louis de Clercq" over "Clercq, M. de (Louis),
    1836-1901") or names a different person altogether — `wh-198`'s caption credited the photographer
    where Commons files the object under "Unknown artist" — and **the caption carries more than the
    credit**: a date, a holding museum, an authored source sentence.
  · **THE CREDIT GETS THE FACT BEFORE THE CAPTION LOSES IT, AND ON ONE CARD THAT WAS A LICENCE.**
    `ps-029` is CC BY 4.0 and its credit named NO author, so the caption's "Wellcome Collection" was the
    picture's only attribution and cutting it would have been a breach; Commons files that file under
    *"Files with no machine-readable author"* and its sole author statement is the EXIF `Wellcome
    Library, London`. The credit was written first, then the caption cut. Three China captions carried
    the photograph's YEAR, which the credit had not got, so the year moved across rather than being
    thrown away; `ps-050`'s bare archive.org credit gained the licence the caption was carrying.
  · **AND ONE CAPTION HAD TO BE WRITTEN, BECAUSE THERE WAS NOTHING TO CUT BACK TO.** `wh-059`'s whole
    `desc` was the Internet Archive's metadata dump ("Title : Annals of the South African Museum …
    Contributing Library : Smithsonian Libraries…") and its `alt` repeated the volume title, which
    describes nothing to a reader who cannot see it. **The picture was FETCHED AND LOOKED AT** — a plate
    of eighteen numbered line drawings — and the plate's own printed caption read off the Commons file
    page, which names what each number is. **A caption is written from the picture and its source, never
    from the card's prose.** It uses the site's spelling of the answer term rather than the 1929 plate's
    ("Howieson's Poort"), an unexplained variant of a card's own answer term beside the answer being a
    confusion for nothing.
  · **`upload.wikimedia.org`'s `api.php` CAN BE 429 WHILE THE FILE AND ITS PAGE SERVE PERFECTLY** — the
    BUSY state `check-reach.js` records, not a wall. `Special:FilePath/<FILE>?width=N` (with `curl -L`;
    it 302s) fetches the picture and `/wiki/File:<FILE>` serves the description page carrying the Author,
    the licence and the source book's own caption. **Reach for those two before concluding Commons is
    shut.**
  Not part of the site.
- `.claude/facts-echo.js` — **A MAP CARD’S BACKGROUND MAY NOT RESTATE ITS OWN FACTS GRID**:
  `node .claude/facts-echo.js [--prefix=] [--card=] [--names]`, exit 1 on a figure echo. The answer
  box prints Capital / Population / Largest city / Area two inches above the background, so a
  background that gives those figures again asks the reader to read the same number twice (on
  request, Sep 2026). **Nothing else in the pipeline could see it** — every figure was correctly
  cited, every word count in range, and every card rendered perfectly.
  · **TWO TIERS, AND THE SECOND IS A JUDGEMENT.** A **FIGURE** — the subject’s population, its area
    or the capital’s/largest city’s population — is an ERROR, and `add-card.js` refuses a new card
    that carries one, **through this module rather than a copy of the rule**. A **NAME** is REPORTED
    with `--names` and never failed: a name is often doing narrative work a number never does, and a
    card about Astrakhan Oblast cannot tell the story of the khanate without writing *Astrakhan*.
  · **A RANK, A DENSITY OR A SHARE IS NOT AN ECHO, AND IS USUALLY THE BETTER SENTENCE.** None of the
    three is in the grid, each varies in a way the grid cannot show, and each keeps the citation that
    the deleted figure was carrying — which is what stops the repair from stripping the apparatus.
    The Russia cards took Rosstat’s own density column and the capital’s share of the subject; the
    United States cards took the Census Bureau’s own population rank, **read out of the very CSV the
    cards cite** rather than computed from the grid’s rounded figures, which had left four states
    tied and unrankable.
  · **THE COMPARISON IS AGAINST THE GRID’S OWN VALUE, EXPANDED INTO EVERY SHAPE PROSE COULD TAKE.**
    A loose "any N million" rule matched a CITY’s figure on two state cards — the very fault this
    pass is about, one level down. And **the rounding forms are the gap to watch**: the first cut
    generated `5.96 million` and `6 million` but not `6.0 million`, and two cards walked through.
  · **A HISTORICAL figure for the same quantity is not an echo** — "Reclus counted 26,403 people here
    in the eighteen-seventies" is a different fact about a different century — and three findings are
    DECLARED in `ADJUDICATED` (rainfall in inches, cubic feet of debris) where a number happens to
    equal a grid value while measuring something else. A row is keyed by the card AND the matched
    text, so a new echo on an excused card still reports.
  · **Run it after any batch of map cards. It is in the CI fast gate.** Not part of the site.
- `.claude/check-claims.js` — **CLAUDE.md's own figures, measured**: `node .claude/check-claims.js
  [--all]`. This file is the ONLY operational memory a cloud session has, it is written in the present
  tense as the state of the repository, and it is full of hand-written counts. **Its first run found
  TWENTY of forty-one wrong** (Sep 2026, batch E51), several by a factor of four — the collection index
  table had Ancient Rome as "empty" against 100 shipped cards and Ancient Greece at 180 against 400,
  app.js was described as 2.57 MB and 38,000 lines against a real 2.87 MB and 42,261, and one suite's
  assertion count was pinned at **two different numbers in the same file**, neither of them right.
  **The file already knew**: it warns against quoting a figure in nine places, and every one of those
  warnings is a scar (the theme count said 8 and then 6; the eager path's size drifted four times out
  of date with "re-measure it rather than quoting it" written beside it, which is why `check-sizes.js`
  exists). A warning cannot measure. **It defers to `app-map.js` for app.js's shape rather than
  measuring it again** — two scripts disagreeing about one number is worse than either being wrong —
  and its own header states the three things it does not ask: a BROWSER suite's assertion count (too
  slow for a pre-commit check; re-pin one from the run you did when you changed it), a figure that is a
  judgement rather than a count, and anything in `docs/`, whose numbers are a record of what a batch
  measured ON THE DAY and are right about that day.
  **IT ALSO CHECKS THE NAMES, NOT ONLY THE NUMBERS** (Sep 2026, batch E52): every identifier named in a
  **"Re-run after touching …"** list exists in the code — 379 of them across 31 lists, and two were dead
  pointers (`cpWireResize` for `cpResize`, `nodeSpanHTML` for `nodeSpanText`) — and a DECLARED list of
  fifteen symbols this file says are GONE has not come back, with `traceMapToGeo`, the one it says
  survives unused, checked in the other direction. **The haystack excludes CLAUDE.md and `docs/`**, or a
  name surviving only in this file's own prose would answer its own question; **comments are stripped
  first**, for the reason `adBaitCheck` strips them — app.js records most removals in a comment naming
  the thing removed. A free-text sweep for deletion claims was tried and abandoned: nine of eleven hits
  were ordinary words in backticks, so the list is declared. Report-only, exits 0. **Run it after any
  batch that changes a count, or renames anything this file names.** Not part of the site.
- `.claude/check-reach.js` — **which scholarly hosts answer from this sandbox**: `node
  .claude/check-reach.js [--all] [--json]`. `check-sizes.js`'s sibling, and it exists for the same
  reason one step over: a figure quoted in prose goes stale, and **a claim about the ENVIRONMENT goes
  stale silently and stops work that would have succeeded.** CLAUDE.md said for six weeks that "this
  sandbox's egress policy blocks every scholarly host", summarising an attempt whose own log records a
  successful retry the next day.
  · **IT PROBES THROUGH THE SANDBOX PROXY, AND WITHOUT THAT IT LIES** (fixed Sep 2026). Outbound HTTPS
    here goes through the agent proxy named by `HTTPS_PROXY`; **curl honours it and Node's built-in
    `fetch` does not**, so every probe went DIRECT and the egress policy answered for the host.
    Measured on Node 22: `web.archive.org` gave curl 200 and fetch **403 "Blocked by egress policy"**,
    and Europe PMC gave curl 200 and fetch 504 — so two plainly reachable hosts were reported SHUT,
    which is the exact false claim about the environment this tool exists to prevent, and its worst
    possible failure. `NODE_USE_ENV_PROXY=1` fixes it and **setting it with `process.env` does not
    work**, undici reading it once at startup, so the tool RE-EXECS itself once with the variable set.
    **If you change that, re-check a host the policy blocks directly** — Crossref is allowed either way
    and will not show the fault.
  · **A 5xx IS NOT A REFUSAL, AND IS NOW ITS OWN OUTCOME, `DOWN`.** Same measurement, opposite
    conclusions: Europe PMC returned 503 inside the sweep and 200 on three probes four seconds apart,
    while Perseus's artifact endpoint returned 503 on four probes spaced forty-five seconds apart and
    is genuinely down. A transport THROW is folded in with it for the same reason — the Wayback row
    returned 27,019 bytes on one run and threw `fetch failed` on the next, four minutes later, with
    nothing changed. The tool cannot tell a dead host from a bad minute in one probe, so it says so and
    tells you to re-probe alone rather than deciding for you.
  · **ONE HOST CAN GIVE TWO ANSWERS, AND WHICH ENDPOINT YOU PROBE IS THE ANSWER.** Persée was already
    split this way (the article record opens, the PDF is altcha-gated); **Perseus is the same and it
    matters more**, since `/hopper/text` (4,299 citations) answers 200 while `/hopper/artifact` (39
    citations, 25 distinct objects in `gr.js` and `glossary-extra.js`) answers 503 — and the hopper
    home page serves 200 from cache throughout, so a single probe reports the host UP and hides that
    those 39 citations resolve to nothing.
  · **THE TABLE NOW COVERS THE HOSTS THE CORPUS ACTUALLY LEANS ON.** It had 14 rows and was missing the
    third-, sixth-, ninth-, tenth- and twelfth-biggest — Perseus, LacusCurtius, the Wayback Machine,
    the Office of the Historian, the handle resolver and the Dartmouth course site. Each row names its
    citation count, so a row that stops answering names the work it was carrying. **Re-rank the hosts
    before adding one**: one `grep -oh` over `data-extra/` and `glossary-extra.js` gives the order.
  · **IT REPORTS FOUR OUTCOMES AND THE MIDDLE TWO ARE THE POINT.** `OK` is a 200 carrying a word the
    real page must contain, so it cannot be fooled by the **200-status bot challenge** (`WALL`) that
    `docs/glossary-citation-plan.md` records five varieties of. `SHUT` is a 403 or a refused
    connection. **`BUSY` is 429 and is NOT a shut host** — which is the finding that makes the tool
    worth having: probing a dozen hosts in a few seconds rate-limits several of them, and on the first
    run Crossref, Commons, Wikipedia, OpenAlex and the Met all came back 429 or 403 while **UNESCO
    reported 403 and then served 332 KB once the probes were spaced**. A fast sweep reports a working
    sandbox as a blocked one, which is very likely what the original Pilot log met. Hence `GAP`, and
    hence a run that takes a minute.
  · **THERE IS DELIBERATELY NO LIST OF ANSWERING HOSTS HERE ANY MORE.** One stood here, measured on
    2026-09-12 over 14 rows, and by the next run it was wrong in both directions — the table had grown
    to 22, Europe PMC had been reported shut by the proxy fault above, and UNESCO answers or refuses
    depending on how fast the sweep before it ran. **Run it.**
  Not part of the site.
- `.claude/check-sizes.js` — what Folio actually weighs: `node .claude/check-sizes.js [--json]`. It
  reads the eager path **out of `index.html`** rather than from a list, prints each file's raw and
  gzipped size with the totals, lists the biggest files off that path, and breaks `glossary.js` and
  `data.js` down by global. **It exists because a figure quoted in prose is a figure that will be
  wrong**: this file used to state the eager path's size with "re-measure it rather than quoting it"
  written beside it, and every one of those numbers still drifted 2–4× out of date — `app.js` written as
  "~684 KB" against a real 2.58 MB. A warning cannot measure. **Quote nothing it prints; run it.** Not
  part of the site.
- `.claude/check-overlay.js` — audits the LIVE cloud content overlay (`content_overrides`) against the shipped
  data files: `node .claude/check-overlay.js`. It reports a card delta whose prose plainly belongs to ANOTHER
  card (the renumbering fault — see the overlay bullet under "Environment"), a delta pointing at an id that no
  longer exists, a live collection the overlay DELETES, timeline eras that differ from `timeline.js`, footnote
  markers or licence attributions an edit has dropped, and what the row costs every visitor on every page load.
  It reads and never writes. Needs the network; reads `SUPA_URL`/`SUPA_KEY` out of app.js rather than restating
  them, and fails loudly if it cannot find them. **Run it after any renumbering and after baking.**
  **`--file=<path>` audits a LOCAL overlay JSON instead of the live row**, which is how a REPLACEMENT is checked
  before it is pasted into production rather than by pasting it and looking at the site — the file is the bare
  `data` value, not the PostgREST row wrapper. Not part of the site.
- **📖 `docs/refinements-2026-08-27.md` — READ BEFORE PICKING UP ANY OF THE THIRTY-FIVE ITEMS FROM THAT
  REQUEST, and before touching a language deck's pinyin, examples or glosses.** What shipped, and the four
  faults one reported card each turned out to be at scale: **110 wrong Mandarin readings** from one
  reported "fàng uǎn" (`.claude/decks/check-pinyin.js` cross-checks pinyin against the same card's
  bopomofo, which is the one field that pins a syllable boundary); **1,953 cards showing the same example
  twice**; **five glosses that were the wrong sense**, each contradicted by the card's own examples
  (`.claude/decks/check-senses.js` measures that and ranks it); and a **glossary auto-link pointing at the
  wrong continent's period** (`.claude/check-gloss-links.js`). It also holds the four answers to the items
  that asked for a suggestion rather than a change, and a costed plan for the nine features not built —
  read the plan's entry before starting one, since three of them turn on a decision that is not obvious
  (what Save means in the deck editor, which bundle a card locator may fetch, and why merging language
  notes cannot be done to a shipped deck).
- **📖 `docs/why-questions-plan.md` — READ BEFORE WRITING A `card.why`, OR BEFORE OPENING A BATCH OF THEM.**
  The Think-it-through pass, opened Sep 2026 on request: three authored why-questions for every card in
  the HISTORY and SCIENCE sections. **COMPLETE as measured on 2026-09-10 — every card in both
  sections carries a set.** It closed twice: it first ran to the end of a list of 1,159 and did not finish
  the sections, because 300 more had shipped on main while it ran. Run `node .claude/why-count.js` for
  the figure rather than quoting one here. **What keeps it closed is the rule rather than the pass**: a
  new card in either section ships with its own set, exactly as it ships with its citations and its
  glossary term. Geography is out
  (a map card's back is a figures grid, so there is no prose to draw an answer from) and so are the
  language decks. It holds the three things the checker cannot see — that the answer says what the CARD'S
  OWN CITED PROSE says, that the question is a why rather than a what wearing one, and that the three ask
  about different things — plus the four seams a 300-word hedged abstract reliably offers (the hedge, the
  correction, the definition's own edge, the evidence), the batch workflow, and the log. **Where a card
  really has no reason in it, leave it out and say so**: a manufactured question is worse than an absent
  section, which is why the self-explanation fallback was removed in the first place. Its batch log is now
  the reusable half, recording **which seam each collection turned out to offer** — a contested source in
  the history collections, a measured exception to a stated rule in Biology, a claim tested and not
  surviving in Psychology. Not part of the site.
- `docs/card-glossary-pairing.md` — the rule that **a new card ships with a glossary entry for its own answer term**,
  and the backfill plan for the 77 of 119 shipped cards that have none. Its P9/P10 (the ten Ancient Greece terms) come
  first. Not part of the site.
- `docs/glossary-length-plan.md` — **every glossary description at 100 words (±10%)**, on request (Aug 2026): the
  bar, the measured baseline, the eleven batches, the per-term workflow and the batch log. **L0 (the tooling)
  L1–L10 and the L-audit have ALL SHIPPED — **THE PASS IS COMPLETE: EVERY term is inside the bar, and
  every kind of term is 0 outside it.** It closed at 477 of 477, over the 197 countries, L5's caves,
  type sites, continents, oceans and regions, L6's people (the 45 US presidents plus nine antiquarians,
  archaeologists and a poet), L7's periods and stone industries, L8's taxa, fossils and animals, L9's
  tools, artworks, cultures and peoples, and L10's concepts with the four singleton kinds.
  **`node .claude/gloss-length.js` is the measure and the place to read the figures** — the count, the
  mean and the range — rather than quoting any of them here, with `--over` / `--under` / `--tag=<kind>`
  / `--list`. **What keeps it true is the rule, not the
  measure**: a new term ships at 90–110 words, three sentences, cited at the bar, exactly as it ships with its
  citations — so **re-run `gloss-length.js` after `add-sources.js` and after `add-glossary.js`**, since both
  write prose and neither measures it. Three things the bar does not
  change and which the pass must not quietly relax: still exactly three sentences, still impartial and
  self-contained, and **still no claim past what the citations carry** — a term padded to length is the one way
  this pass can do real damage. Two rules L1 established and the later batches should just apply:
  **an imperial conversion does not count** (`gloss-length.js` strips it, exactly as `add-card.js` does — the
  measure counted them at first, which held the glossary to a tighter prose budget than the cards for no reason
  but its subject matter), and **the border list is the first thing to cut** on a country term, worth 9–13 words
  and telling a reader less than the region already did.
  Three standing checks the pass established, for any batch that shortens cited prose: **diff the FIGURES
  before and after a batch** and name which losses are substantive; **diff every MARKED sentence's YEARS
  before against after** — a trim can strand a marker and `add-sources.js` cannot see it, since every
  source is still referenced — the rule being not that a marked sentence must keep every year but that
  **the marker must still point at something the source carries**: check the citation, not the count; and
  **grep the HEDGE vocabulary before and after**, since a trim eats hedges silently and the shape to watch
  is **a QUANTIFIER in front of a superlative or a fraction** ("**some of the** fiercest fighting" says
  *among the worst* where "fiercest fighting" says *the worst*).
  **📖 `docs/glossary-length-plan.md` — READ BEFORE OPENING A BATCH THAT SHORTENS CITED PROSE.** Besides
  the plan it carries the L1–L10 batch log moved out of here: the padding class each kind of term turned
  out to have (the border list, the island distance locator, the excavation administration, the
  historiography, the run-on enumeration, the mechanism described twice), the near-verbatim duplication
  between sibling terms and the case where it could only be re-registered rather than deleted, the
  splitter gaps found on the way, and every blind spot in the checks above.
  Not part of the site.
- `docs/artefact-citation-plan.md` — the batch plan for **citing the artefacts**, the third citation pass
  after the cards' and the glossary's. The bar is **3 works per artefact** (`ARTEFACT_SRC_TARGET`), each with
  an openable URL and a marker pointing at it, and unlike the other two it is a REFUSAL rather than a target
  reported against. **THE PASS IS COMPLETE: all 100 were cited and at the bar** (batches 1–15), and the second
  hundred was written cited, so the pool stands at **200 of 200** — a new
  artefact joins at the bar instead of reopening a backlog, exactly as the glossary now works; the file holds
  the batch table and the per-artefact workflow. Its most reusable half is the **reachable-host survey** —
  which scholarly and museum hosts answer from this sandbox and which serve a bot wall, measured rather than
  assumed, with the routes that keep paying (a paper walled here is usually open at its **Europe PMC** copy;
  where the modern synthesis is closed the **standard 19th-century monograph is on archive.org and is often
  the origin of the type name**; and a family with no reachable database may still have a **subject-specialist
  network's** curator guide, which is what carried the Qing cash coins). **Coins looked like the pass's thin
  spot and were its easiest family** — `numismatics.org` is shut and the British Museum's own catalogues
  (Mattingly, Grueber, Head, Wroth, Keary, Brooke, Terrien de Lacouperie) are all on archive.org with full
  OCR. Two cautions it records: **a 200 from archive.org is not a readable book** — several items hand back
  only page furniture, so grep the `_djvu.txt` for a word the book must contain — and **a 403 or a refused
  connection is a different fact from a paywall** and must not be labelled as one. Not part of the site.
- **📖 `docs/artefact-expansion-plan.md` — READ BEFORE ADDING AN ARTEFACT, OR BEFORE LOOKING FOR AN OPEN
  SOURCE FOR ANYTHING.** **THE EXPANSION IS COMPLETE: the pool is 200, at 116 common / 52 rare / 25 epic /
  7 legendary, which is the budget's target shape exactly** — so the file is now a record of what was
  decided rather than a queue, and its value is its findings: forty-odd batches of measured host
  reachability, the search order that emerged (**DOAJ finds the articles, OpenAIRE finds the repository
  copies, OAPEN finds the books**), the seven varieties of 200-status wall, and the two PDF ciphers
  (a fixed CID offset, and a full substitution solvable on words with the digits pinned by arithmetic).
  It planned the pool from 100 to 200 in fifteen batches, each with its source spine, weighted the OPPOSITE
  way from the first hundred — Rome has 19 artefacts and South Asia, Southeast Asia, Korea, Oceania, North
  America and the Arctic have **none**, and none of the India, Korea, Russia, United States or Second World
  War collections is served at all. Three things in it are decisions rather than lists. **The rarity budget
  is 60 / 25 / 12 / 3 and is not free choice**: `rollArtefact` renormalises the drop odds over whatever
  rarities still hold something unowned, so a tier whose share of the POOL does not match its share of the
  ODDS empties early and drops out of the roll — a failure a reader experiences and never reports. **A
  common is a KIND of object and is where a missing region is cheapest to fill**, since every culture has
  its everyday things and everyday things are what the pool lacks outside Rome; a named singular object is
  naturally epic or legendary. And **`artefacts.js` is on the EAGER path, where 94% of it is `desc` +
  `sources` + `image` that nothing reads until a chest opens** — measured: 237.5 KB of 251, against a 14 KB
  index that is all `progStats` needs — so the file wants `glossary-extra.js`'s split BEFORE the prose is
  written, which makes doubling the pool cost every visitor about 14 KB rather than 260 — the split shipped first, and it did. It also records the
  reachability measured for the new regions on 2026-09-03, of which the load-bearing finding is that **the
  East Asian and Israeli national museum sites answer 200 and serve their object pages through JavaScript**
  (e-Museum, the National Museum of Korea and the Dead Sea Scrolls digital library all return zero hits when
  their own object's name is grepped out of the HTML), so Japan, Korea and Qumran rest on **J-Stage** and
  archive.org rather than on the obvious institutional page. Not part of the site.
- `decks/*.folio-deck.json` — **the community decks**, files a reader imports through the Studio. Not
  part of the site and never loaded by it: a deck file is somebody else's content that happens to have
  been written here, and it goes through `uDeckNormalize` on import exactly as a stranger's would.
  **A COMMUNITY DECK IS NOT A CHANGE TO FOLIO** — no changelog line, no version bump.
  Currently **52 files across 7 languages** — French, German, Indonesian, Italian, Mandarin,
  Portuguese, Spanish — **136,204 cards over 68,102 notes, 153 MB**. **Count them rather than quoting
  that**: `node .claude/build-lang-decks.js` prints the tally on every run.
  · **A COMBINED FILE IS GITIGNORED**: it is an artefact of the levels it combines, every byte already
    in the repo, and its own `combine.py` regenerates it byte for byte. **Anything else in `decks/` is
    either committed or absent** — the Languages shelf is built by READING that directory, so a deck
    present and ignored is one the shelf offers and the deployed site cannot fetch.
- `lang-decks.js` (~11 KB) — `window.LANG_DECKS`, the CATALOGUE the Collections page's **Languages**
  section is drawn from. Generated by `.claude/build-lang-decks.js`, **never hand-edited**; **re-run it
  after adding, rebuilding or removing a deck**, or the shelf goes on quoting the figures the deck used
  to have. It is EAGER and can stay so because it is metadata only (~250 bytes a deck) — the deck file
  itself is fetched only when somebody presses Download.
  · **A language is a COLLECTION and cannot be a tree node**: a tree node's cards live in `data.js`,
    which every visitor downloads, and these decks are 181 MB. Its hues are `COLL_THEME`'s `lang-<slug>`
    rows; the id is BUILT by `langCollId` rather than written down.
  · **Add and Download are two presses.** Add writes the entry into `S.active` and fetches nothing;
    Download fetches the file. That split is the whole reason a deck added on a phone reaches a laptop
    — `S.active` syncs and IndexedDB does not.
  · **…AND A THIRD, UPDATE, FOR A DECK ALREADY HERE** (`rev` in the catalogue, `langDeckStale` /
    `langDecksStale` / `langDeckUpdate` in app.js; Sep 2026). `langDeckDownload` returns early for a
    deck already in `UDECKS` and nothing compared the copy on the device against the shipped one, so
    **every content repair ever made to a language deck reached only readers who had not yet downloaded
    it.** The catalogue row carries a CONTENT REVISION — a hash over the deck's cards and glossary (and,
    since 2026-11-28, its note types' templates and CSS, so a layout-only release is offered too; the
    popup then says "Card layout updated"),
    canonically keyed, so a re-serialisation that moves whitespace or key order cannot move it — a
    mounted deck records the one it was built from, and the two disagreeing puts an Update button on the
    deck's row in the daily study. **A deck downloaded before this carries no revision at all and counts
    as stale**, deliberately: those are exactly the readers holding an unrepaired copy.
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
  · **…AND WHAT THE DECK TEACHES, BESIDE WHAT IT COSTS** (`ex` / `say` in the catalogue, `.node-fact`,
    `langFactsHTML`; Sep 2026, on request). A row said how many cards and how many megabytes and nothing
    about whether the deck carries EXAMPLE SENTENCES or whether its words can be HEARD — the two things
    that most decide whether a vocabulary deck is worth the download, and the two that actually vary
    (example coverage runs 16%–100%; eight of the fifty-three decks have no speech control at all).
    **ONLY WHAT VARIES IS DRAWN**: every deck on the shelf is asked both ways, so saying so on all of them
    tells a reader choosing between two of them nothing, and audio is the norm so only its ABSENCE is
    printed. **A tree node carries its OWN example coverage rather than its file's**, because on an
    unwrapped deck those nodes are the rows a reader chooses between.
  · **"BY FREQUENCY" IS WITHDRAWN (Nov 2026)**: `entryCanFreq` and `sortByFrequency` are gone and
    `DECK_ORDERS` is three. It was offered only while a deck's notes were in memory, read `Simplified`
    alone, and only re-sorted the cards `buildSession` had already dealt. The order lives in the deck
    files (`mandarin-order.json`, `spanish-order.json`); a stored `order: "frequency"` reads as Ordered
    through the `random` boolean written beside it. `uDeckWordFreq` stays for the character panel and
    `uAdoptNotes` drops a deck's count when it warms more of it. Re-run after touching:
    `test-learning.js`, `test-review-decks.js`, `test-char-network.js`. The entry as it stood:
  · **A LANGUAGE DECK CAN BE STUDIED BY FREQUENCY** (`DECK_ORDERS`'s fourth entry, `uDeckWordFreq` /
    `sortByFrequency` / `deckOrdersFor` / `entryCanFreq`; Sep 2026, on request). The exam lists these
    decks are built from are alphabetical by reading, an ordering with no teaching in it, and "By
    difficulty" can say nothing here, `card.difficulty` being an editorial rating only curated cards
    carry. This counts how often a deck's own example sentences use each of its headwords (longest match
    at each position, so 天 is not counted inside 今天) and deals the commonest first. **IT IS DERIVED,
    NEVER STORED**, one pass over a deck the reader has just asked to study. **WHERE IT STOPS WORKING IS
    MEASURED and the measurement is in the doc** — by Levels 7–9 most words occur once, in their own
    sentence. The sort is stable, so that run keeps deck order and only genuinely common words move.
    **Offered ONLY where it can act** — `deckOrdersFor` steps the cycler past it on a deck with no
    examples, an option that is drawn and does nothing being worse than one that is not drawn.
    **📖 `docs/lang-decks.md` — READ BEFORE CHANGING `langDeckUpdate` OR A DECK ORDER.**
  · **A DECK'S OWN SUBTITLE IS PRINTED UNDER ITS TITLE** on the Collections page (`.node-sub`, top-level
    rows only; Sep 2026). Nine Mandarin decks presented as nine levels gave a learner no route — where
    to start, how big each is against the others, where the two decks outside the ladder fit — and the
    line is where a deck says so.
- `.claude/build-lang-decks.js` — the generator above. Zero deps, reads `decks/*.folio-deck.json`.
  Every figure is read off the deck it describes, and `cards` is CARDS rather than notes, which is what
  makes a one-note-two-templates deck comparable with a two-notes deck.
- `.claude/caple/`, `.claude/delf/`, `.claude/dele/`, `.claude/goethe/`, `.claude/ukbi/` — the
  generators behind the Portuguese, French, Spanish, German and Indonesian decks. **PYTHON**, unlike
  every other helper here, and deliberately: a further level is a re-run against the next inventory
  rather than a rebuild. **ONE LEVEL PER RUN**, and a level is taught on top of the shipped decks below
  it, read out of those files so they cannot drift.
  · **RE-RUNNING MUST REPRODUCE THE SHIPPED DECK BYTE FOR BYTE, ON EVERY LEVEL, IN ORDER** — the stages
    are shared, so a change made for one level reaches the rest; build under two different
    `PYTHONHASHSEED` values, which is what catches set-iteration non-determinism. **Read the diff**:
    more than once the file that changed was the one that had been wrong all along.
  · **A generator here does not always write every deck of its language** — several levels were
    supplied ready-made and sit on paths a `--level` run would overwrite. **Look at the file names in
    `decks/` before adding a level.**
  · Each has a browser checker (`check-caple.js`, `check-delf.js`, `check-ukbi.js`, `check-goethe.js`,
    `check-phrases.js`, `check-combined.js`) — `check-decks.js` skips the card-level checks for
    anything that is not Mandarin, so everything a deck is FOR is unchecked until there.
- `.claude/combine-decks.py` / `.claude/split-decks.js` — every deck in `decks/` as ONE importable
  file, and the inverse. Both read `UDECK_MAX_CARDS` / `UDECK_MAX_BYTES` out of app.js rather than
  restating them; **a legitimate deck that will not fit is what MOVES those caps**, which has happened
  four times. Their outputs are gitignored.
- `.claude/decks/check-pinyin.js` — **the Mandarin decks' pinyin, cross-checked against their own
  BOPOMOFO**, which is the one field that pins a syllable boundary (zhuyin writes the initial as a symbol
  of its own, so a `g` cannot migrate). It found 29 words where a consonant had crossed the boundary —
  饭馆 as "fàng uǎn" — plus five whose notations count different syllables, two with a bare `r`, and 68
  set as one word where the other 11,000 separate them. **Exit 1 on a finding.** The Mandarin inputs
  (`w26-*.json`) are NOT in the repo, so those decks cannot be regenerated and this is what keeps them
  honest. **A repair moves the SPACES, never the letters** — re-split the ORIGINAL characters at the
  zhuyin's boundaries, or a tone-sandhi spelling (`bú kè qi`) is silently normalised away.
  **AND IT CHECKS ERHUA SINCE SEP 2026**, on a report that "in some Mandarin cards the TTS pronunciation
  differs from the pinyin tone". 那儿 was set `nà ér` — two syllables, the second a full second tone —
  where the word is `nàr` and the speaker, handed the CHARACTERS, says `nàr`. **THE ZHUYIN IS WHAT MAKES
  IT CHECKABLE**: 儿 is a SUFFIX when written ㄦ˙ (neutral) and a SYLLABLE of its own when written ㄦˊ, so
  of the thirteen cards with a trailing `ér` the zhuyin sorted them 8 to 5 — the eight were repaired and
  女儿, 婴儿, 孤儿, 胎儿 and 少儿 correctly stand. **DO NOT ADD A BLANKET TONE CHECK**: comparing the two
  notations' tones over 11,500 readings returns 231 disagreements of which almost none are errors — about
  123 are 不/一 sandhi (pinyin writes what is spoken, zhuyin the citation tone) and about 100 are
  mainland-against-Taiwan neutral-tone variance. The script's header carries the measurement.
- `.claude/decks/check-senses.js` — **a gloss against the card's own example sentences**, plus (exactly)
  a card showing the same example twice. The gloss and the examples come from different corpora by
  different stages, so where a pipeline picked the wrong SENSE the examples say so: `estou` glossed
  "hello (answering the telephone)" over three sentences reading "I am". **Report-only and a proxy** —
  23% of the corpus trips it, because a correct gloss is often a synonym of what the sentence says — so
  it is a ranked review list, never a gate.
- `.claude/decks/check-say-reading.js` — **which Mandarin cards a speech engine will read with the WRONG
  READING** (Sep 2026, on a bug report: "the card '了' tts pronounces it as liao instead of le. '差' reads
  chà but pronounces chā"). A Mandarin card's speaker is handed the card's own CHARACTERS, which is right —
  a Mandarin voice given "bēizi" reads the romanisation — and is the whole of the problem where the word is
  ONE POLYPHONIC CHARACTER: a lone 了 or 差 carries no context, so the engine falls back to the character's
  commonest reading, and for these two that is not the reading the card teaches.
  · **THERE IS NO POLYPHONE DICTIONARY HERE, SO THE MEASURE IS THE CORPUS'S OWN.** The decks carry 11,000-odd
    multi-character words with their pinyin written syllable by syllable, so where a word's character count
    and syllable count agree, each character's reading is readable straight off — which gives every
    character a reading DISTRIBUTION, and "what an engine will guess" is very well approximated by "what
    this corpus uses most". A single-character card on a MINORITY reading is a card the engine is likely to
    get wrong: **27 of 1,503**, of which the two reported are the 3rd and 11th widest margins.
  · **REPORT-ONLY AND A PROXY, like `check-senses.js`.** A card whose Pinyin teaches BOTH readings
    ("重 chóng / zhòng") is listed and is not a fault, and a character split a few cards either way in a
    corpus this size is noise. **Read the list; do not sweep it.**
  · **THE REPAIR IS A `Say` FIELD, and it is what makes any of this fixable.** The Mandarin card type's
    templates read `{{#Say}}{{Say}}{{/Say}}{{^Say}}{{Simplified}}{{/Say}}`, so a card carrying one has its
    own value spoken and every other card is untouched — the same `data-say` contract `cardSpeak` has
    always honoured. What goes in it is the shortest ORDINARY word that pins the reading (了 is spoken as
    好了, 差 as 还差), and **that is a two-syllable answer to a one-syllable question, knowingly**: a lone
    polyphone gives an engine no reading to pick, and a substituted homophone would be a different
    character carrying its own risk of being read wrong. The reader hears one syllable of context and then
    the card's own, which is what a dictionary's audio does with a particle. **Adding the field to a deck
    is a change to that deck's TYPE as well as to the card**, so it is two edits in one file.
- **📖 `.claude/decks/mandarin-fixes.json` + `mandarin-fix.js` — THE ONE WAY A MANDARIN DECK IS
  HAND-EDITED, AND THE ONLY PLACE AN EDIT MAY BE MADE.** The Mandarin generator inputs (`w26-*.json`)
  are NOT in this repo, so unlike the DELE, DELF, CAPLE, Goethe and UKBI decks these nine cannot be
  regenerated: every correction is a hand edit on top of an artefact nobody can rebuild, and done
  directly it leaves no record of WHICH of 11,532 notes were touched or why. The JSON is that record —
  one entry per note, keyed by `<deck id>/<headword>`, each carrying the fields it overrides and a
  `why` — and `node .claude/decks/mandarin-fix.js [--check] [--verbose]` applies it **idempotently**,
  with `--check` asserting the decks still carry it. **A fix that matches no note is an ERROR**, since
  a correction the record claims and never made reads from the file exactly like one that did.
  · **THE LEGACY MIRRORS ARE REBUILT, NEVER PATCHED.** A note carries its reading three times over
    (`fields.Pinyin`, the top-level `pinyin`, the head of `answer`) and its senses twice, `answer`
    carrying them abbreviated (`(v.)` for `verb`). An edit that moved one and not the others is the
    shape the reported `蛋糕` fault's siblings had, so `answer` is derived from the fields.
  · **THE COMPACT FORMS ARE EXPANDED HERE, FROM THE CORPUS'S OWN TABLES.** `mw: ["个","位"]` becomes
    the character, its traditional form and its pinyin, read off the 1,148 notes that already carry a
    measure word — a character the decks have never used as one is REFUSED rather than guessed at.
    `senses` takes `[reading, part of speech, gloss]`, `[part of speech, gloss]` or `[gloss]` alone,
    the last being what an idiom has; `gloss` insists on a note with exactly one sense and `glossAll`
    replaces however many there are. `ex: [[chinese, english]]` builds an example block and marks it
    `uc-exadd`.
  · **A GENERATOR'S OWN BLOCK IS EDITED IN PLACE BY `exEn` AND `exStop`, NEVER BY `dropEx` PLUS A
    RE-ADD.** The drop filters the record's own `ex` rows as well as the deck's blocks — deliberately,
    and see the comment beside it — so a row re-adding the sentence it has just dropped is thrown away
    and the card comes back an example SHORT, silently; 手机 went from three sentences to one that way.
    So the two edits that keep the Chinese get fields of their own. `exEn: [[chinese, english]]`
    rewrites a block's translation, matched on a SUBSTRING of its Chinese. `exStop: [[chinese, mark?]]`
    appends a terminal full stop and NOTHING else, matched on `data-say` EXACTLY and written to
    `data-say` and the visible text together: the corpus-wide punctuation pass converts marks and never
    adds one, so about 150 sentences still end bare, and most want replacing but a few are good
    sentences whose whole fault is the missing stop. **Neither is a general Chinese rewrite and
    `exStop` deliberately cannot be one**: a generator block carries a STRUCTURE LINE glossing every
    word's part of speech and bolds the headword inside its visible text, neither of which can be
    re-derived for different words — appending a mark at the end is the one edit that leaves both true.
    Both FAIL rather than warn when a row matches nothing, since unlike `dropEx` they are re-asserted
    on every run, so a row matching nothing is always a typo and never a repair already made.
  · **`exSpace` IS THAT ARGUMENT ONE DEGREE WIDER, AND `zhSkeleton` IS WHAT BOUNDS IT.**
    `exSpace: [[was, now]]` rewrites a generator block's CHINESE — which `exStop`'s own reasoning says
    must not be possible — and is safe only because the two sides are compared with every space and
    every punctuation mark stripped out: **a row that can only move whitespace and punctuation cannot
    invalidate a structure line or a bolding**, and a row whose sides differ by one character is a hard
    FAIL. It exists because 32 blocks carried a space where Chinese sets none, on the card and in
    `data-say` both, and four of them needed a MARK supplied rather than the gap deleted, a deletion
    running two clauses together.
    **THE EDIT IS TAG-AWARE** (`rewriteZhVisible`): the visible text is walked into tag and character
    tokens, the characters are checked to spell the old sentence exactly, and each tag is re-emitted at
    the non-punctuation position it opened or closed at — so a `<b>` round the headword survives a comma
    inserted in front of it, and anything that fails to line up reports rather than writing.
    **AND THE VISIBLE TEXT IS REWRITTEN BEFORE `data-say`, WHICH IS LOAD-BEARING**: the block's
    `data-say` also sits inside the visible div's own `uc-tts` span, so the visible div is matched
    against the ORIGINAL text — doing the attribute first leaves that replace with nothing to find, and
    it fails SILENTLY, the spoken field moving while the words on the card stand still.
    **A STRAY SPACE IS ALSO A HOLE IN EVERY CHECK KEYED ON WHAT STANDS NEXT TO A CHARACTER**: the
    deck-level punctuation pass matches a mark sitting IMMEDIATELY after one, so a half-width mark
    behind a gap had never been converted either.
    **AND A SWEEP OVER THE DECKS DOES NOT REACH A SENTENCE THIS RECORD SHIPS.** Where a note carries a
    COPY of a deck sentence in its own `ex` row, the fix belongs in that row — repaired through the
    decks it is put straight back by the next run of the applier. Ask which of the two is shipping a
    sentence before writing a row about it; the same shape as `dropEx`'s own trap, from the other side.
  · **`exVariant` IS THE NARROWEST OF THE THREE, AND IT IS BOUNDED BY A TABLE RATHER THAN BY A SHAPE.**
    `exVariant: [[was, now]]` swaps ONE CHARACTER FOR ANOTHER inside a generator block — which
    `exSpace`'s own guard refuses, and rightly, a character swap being what `zhSkeleton` exists to stop
    — and it is safe because **every differing position must be a DECLARED pair in `VARIANT_PAIRS`**,
    the two sides must be the same LENGTH, and nothing else may differ. A same-length substitution
    changes NO POSITION, so `rewriteZhVisible` flushes every tag back exactly where it stood and the
    bolding and `data-say` survive untouched: it is narrower than the insertions and deletions
    `exSpace` already allows.
    **IT EXISTS BECAUSE OF 著, AND 著 IS WHY IT CANNOT BE A RULE.** The decks carried the TRADITIONAL 著
    where simplified writes 着 — the aspect particle — on eight sentences, and **batch 77's variant
    sweep cannot see it**: that test asks whether CC-CEDICT knows a character ONLY as a pointer at
    another, and 著 is a perfectly good simplified character in its own right (著名, 显著, 著作, 名著,
    著称, 专著 all keep it). So the fault is found by grepping the character and READING every hit, and
    the repair is a declared pair rather than a sweep. `鉄`→`铁` is declared beside it, the Japanese
    form batch 77 repaired by hand.
    **THE GUARD COUNTS PAIRS, NOT POSITIONS, AND THAT WAS A CORRECTION.** The first cut allowed exactly
    ONE differing position, which forced a sentence carrying the character twice (他倚著我的肩膀睡著了)
    to take two CHAINED rows — and **chained rows are not idempotent**: once both have run the first
    names a sentence the deck no longer has, so `--check` fails for ever afterwards. Found by running
    `--check` straight after the write, which is what that step is for.
  · **`exBritish` IS A DECK-LEVEL PASS AND THE TABLE IS app.js's OWN**, sliced out by text with the run
    STOPPING if the slice fails. The decks are authored British **because the site's switch never runs
    in the direction that would rescue them** — `applySpelling` returns at once under `en-GB`, the
    authored system, and converts to American only for a reader who asks — so an American spelling
    written INTO deck content is what both readers see, for ever. It sweeps every gloss and every
    example translation, never the Chinese and never a `data-say`, and **re-derives `answerText` and
    `answer` rather than sweeping them**, an English word list over a romanisation being a risk for
    nothing. **It runs LAST**, so the record's own `ex` and `exEn` rows are swept with everything else.
    **AND SINCE SEP 2026 IT REACHES `Characters`, `Compounds` AND `Literally`, WHICH IT NEVER HAD** —
    the card type has six English fields and the pass read three, so **547 American spellings sat in the
    component-breakdown panel across 475 notes** (`labor` 250, `color` 203, `favor` 40, `plow` 18), one
    in a `Compounds` panel this audit itself authored, and one in the Idioms deck's `Literally` line,
    while `check-british.js` — reading the same three fields — reported 0 throughout. **A checker's zero
    is only ever a statement about what it reads.** Each field is swept only where its English lives (an
    `<i>` gloss, a `uc-cmpg` span, the whole string), never by a union of the three selectors: the Idioms
    deck's `Origin` line carries **70 bare `<i>` WORK TITLES**, so a union would be one line from putting
    a word list through the name of a published work.
    Three things bound it and none may be dropped: **the one-way rows are excluded** (app.js's own
    `if (!oneWay)` — reversing them makes every narrative STORY a storey and the noun PRACTICE a verb);
    **five forms are excluded by name** because the reverse mapping is not English (humorous →
    humourous and its four siblings, a latent fault in app.js's table); and **`BRIT_KEEP` is the
    declared proper-noun escape hatch**, which is **EMPTY as a MEASUREMENT rather than an omission** —
    the corpus's 8 `harbor`, 11 `center`, 9 `labor`, 24 `organization` and 14 `theater` were all read
    and not one is a name. **Re-run `check-british.js --list` and read the capitalised hits before
    trusting that again.**
  · **`exLexis` IS ITS SIBLING AND ITS TABLE IS DECLARED HERE, BECAUSE A WORD CHOICE IS NOT A
    SPELLING.** `exBritish` can take app.js's table because `color`/`colour` is one word written two
    ways; `movie`/`film`, `vacation`/`holiday` and `faucet`/`tap` are DIFFERENT WORDS, no rule relates
    them, and the site has no such table because its own prose is authored British. It runs immediately
    BEFORE the spelling pass, on the same three targets and by the same rules. **Every row was arrived
    at by reading every occurrence the nine decks contain**, which is what makes a mechanical sweep safe
    and is why the table is 18 rows against a raw measurement of 463 hits over 38 words.
    **THE FIVE BIGGEST FINDINGS ARE DELIBERATELY NOT IN IT**: `fall` (74 hits, 71 of them the ordinary
    verb — a row would have made *Pride goes before an autumn*), `check` (73, 66 the verb), `store`
    (46, 32 of them a department store or *to set great store by*), `grade` (20, mostly a rank) and
    `mail` (20, ALL of them ordinary British English). Those went to per-note `exEn` and `gloss` rows.
    **`stove` and `vest` are in neither**: a wood stove is British, and a British *vest* is exactly the
    sleeveless garment 背心 is — the finding there was the sweep's and not the deck's.
    **THE PHRASE ROWS FIRE FIRST** (the table is longest-first) and exist for the two things a
    word-for-word swap gets wrong: a compound whose British name is not built from the same parts (a
    *movie theatre* is a cinema) and an **ARTICLE that changes with the word after it** (*an elevator*
    is *a lift*, *a subway map* is *an underground map*).
  · **DEDUPING A GLOSS COLLIDES IT WITH ITS NEIGHBOUR, and that is the trap to expect next time.**
    Eight glosses carried the American word beside the British one ("film; movie", "lorry; truck"), so
    each was deduped per note before the pass — and taking the American half off leaves the British
    half, which is often what a NEIGHBOURING note already says.
    `check-mandarin-coverage.js`'s still-ambiguous reverse-card count went **2 → 7** on the first
    run (电影/片子, 假期/假日, 橡皮/橡胶, 雪糕/冰棍儿, 货车/卡车). **A `not <other word>` hint cannot
    fix such a pair**: the hint is prepended to `fl.English` early and a `senses` or `gloss` fix
    REPLACES that field later, by design, so a note carrying both keeps only the gloss. The answer is a
    SHARPER gloss, and in four of the five cases the collision was hiding a real distinction the cards
    had lost (橡皮 the eraser against 橡胶 the material; 货车 the goods vehicle against 卡车 the lorry) —
    and in one case a WRONG gloss, 雪糕 being an ice cream bar and 冰棍儿 the ice lolly.
  · **READ THE DIFF LINE BY LINE; COUNTING WHAT IS LEFT CANNOT SEE WHAT A SWAP BROKE.** The residual
    measurement after the first apply was correct and the pass had still made six lines ungrammatical:
    a gloss reading "to have a holiday or holiday", "Where did you go **for** holiday?" where the
    British word takes *on*, and four sentences needing "during **the** summer **holidays**", which
    British English takes in the plural and with the article where American English says "during summer
    vacation" bare.
  · **THE FILE IS AUTHORITATIVE FOR TWO THINGS, AND BOTH ARE REGENERATED RATHER THAN ACCUMULATED.**
    `hints` is the complete list of `not <other word>` blocks (see the reverse-card note below), and
    every `uc-exadd` example block is STRIPPED from every note before the fixes are applied — without
    that, deleting an `ex` from the record leaves the sentence in the deck and `--check` goes on
    passing, which is the decks and their own record drifting apart in silence.
- **📖 `.claude/decks/french-fixes.json` + `french-fix.js` — THE ONE WAY A DELF / DALF FRENCH DECK IS
  HAND-EDITED, ORDERED AND NUMBERED (Nov 2026).** `spanish-fix.js`'s model: the decks can be rebuilt from
  `.claude/delf/`, so an edit lives in a record that is re-applied, the order in `french-order.json`
  (`french-order.js` computes it), and the card ids in `french-ids.json`, a pin that is APPLIED because
  the Update press merges a reader's progress by id. `paradigm-fix.js` (the folds, shared with Italian
  and Portuguese) runs first. `French-Sounds-and-Spelling` is built by `build-french-sounds.js` from
  `french-sounds.json` and the shipped A1 and reads no live source. Decks are selected by card type
  (`delf`), never by file name. Re-run after touching any of them: `node .claude/decks/paradigm-fix.js
  --check` (by hand; not in CI), `node .claude/decks/french-fix.js --check`, `node
  .claude/decks/build-french-sounds.js --check` (both in CI) and `node .claude/test-lang-decks.js`. Reasoning and measurements:
  `docs/lang-decks.md`, "The French beginner pass".
- **📖 `.claude/decks/spanish-fixes.json` + `spanish-fix.js` — THE ONE WAY A DELE SPANISH DECK IS
  HAND-EDITED, AND THE ONLY PLACE AN EDIT MAY BE MADE.** `mandarin-fix.js`'s model, for the opposite
  reason: the Mandarin decks cannot be regenerated, so a hand edit there is permanent; the DELE decks
  CAN be, from `.claude/dele/`, so a hand edit made straight into the deck file survives exactly until
  the next `run.py` — which silently puts the fault back. **The record is what makes a correction
  durable, and re-running it is the last step of a rebuild.** One entry per note keyed by
  `<deck id>/<headword>`, each with a `why`; `node .claude/decks/spanish-fix.js [--check] [--verbose]`
  applies it idempotently and `--check` asserts the decks still carry it.
  · **IT IS THE EDITORIAL HALF ONLY, AND THE OTHER HALF IS THE GENERATOR'S.** The rule worth enforcing is
    that **an example may show an inflection of its own headword and never another card's headword**;
    `rebold` is the local repair, and the general one belongs in `examples.py`.
  · **`insert` ADDS A CARD THE GENERATOR'S WORD LIST HAS NOT GOT**, naming the headword it sits AFTER so
    the frequency order survives, and taking an id outside the generator's range. **Its examples must NOT
    carry `uc-exadd`**: that class marks a block added to a GENERATOR's card and every one is stripped
    before the record is re-applied, so tagging an inserted card's own examples has the strip take them
    straight back off.
  · **A FOLD DELETES CARDS AND SO CHANGES WHAT THE DECK HOLDS.** The survivor keeps the LOWEST id of the
    group, and a deleted note is kept on any device that already has it (`langDeckUpdate` never deletes).
    **Re-run `.claude/build-lang-decks.js` after**, and fix the deck's own `subtitle`/`desc` through the
    record's `decks` section — a description that goes on counting the old number is the fault
    `check-counts.js` exists for one directory over.
  · **`conjSub` CORRECTS THE CONJUGATION TABLE, AND NOTHING ELSE IN THE PIPELINE CAN.** Pairs are
    `[find, replace]` applied to every occurrence, and one matching **neither** the old table nor the new
    is an ERROR. **Write them against the MARKUP, not the words** — the table splits a form into stem and
    ending spans and does it inconsistently, so a rule that reads right can match nothing — and **the
    nosotros and vosotros forms must not change**, which is why this is a list of exact strings rather
    than a stem rewrite.
  · **A PARADIGM AND A USAGE NOTE GO IN `forms`, NEVER IN `senses`.** `senses` is a list of TRANSLATIONS
    and the generator renders each bullet as an English equivalent of the word; `forms` is
    `[[label, value]]`.
  · **A REBOLD DERIVES ITS TARGETS FROM THE CARD'S OWN FORMS, AND A FORMS ROW IS NOT ALWAYS A FORM** — a
    cross-reference row would bold another card's headword — so the card's Forms are read when the fix
    does not set them, and `bold` names the exceptions outright. **A VERB'S BOLD TARGETS COME OUT OF ITS
    OWN CONJUGATION BLOCK**, read off the Conjugation field the card already carries rather than declared
    a second time, or the "an example must contain its headword" guard REFUSES a perfectly good sentence.
    **AN ARTICLE COMES OFF A FORMS VALUE ONLY UNDER AN INFLECTION LABEL** — a noun's plural is written
    with it, and stripping elsewhere bolds `agua` on a card about the article. **A REFLEXIVE VERB'S
    CONJUGATION TABLE CARRIES ITS PRONOUN**, so the pronoun is stripped as the generator's own bolding
    does, and a form the table has no row for is named by `boldAlso`: **a conjugation grid is not a
    complete list of a verb's forms.** **An example with nothing bolded in it reads exactly like one the
    deck chose and forgot to point at**, so it is worth counting after a batch.
  · **AND IT REPORTS AN EXAMPLE WHOSE ONLY BOLDED WORD IS ANOTHER CARD'S HEADWORD**, scoped to cards the
    record has REBOLDED, and it is a NOTE rather than a failure: a legitimate form can also be another
    card, and only a reader tells those from the accidents.
  · **THE FIVE DECK-LEVEL PASSES, and why each is a table rather than 200 entries.** A per-note entry is
    for a JUDGEMENT; a mechanical substitution belongs in one place, where it cannot be applied to 116
    cards and forgotten on the 117th. `exNames` recasts the example sentences **and rewrites the SPOKEN
    field with the visible ones**, since `data-say` carries its own copy and a rename that missed it would
    show one name and say another. `exBritish` converts the examples' English and **SLICES `SPELL_PAIRS`
    OUT OF app.js RATHER THAN COPYING IT** — a second copy of a 199-row word list goes stale on a change
    made in a file nobody here has reason to open. `exUsage` is the short DECLARED list of words that are
    not spellings at all. `gloss` + `glossMode` give the deck a glossary of its own. And `conjSub`
    corrects a wrong paradigm, which nothing else can reach.
  · **THE SITE'S SPELLING SWITCH IS ONE-WAY, WHICH IS WHY A DECK MUST BE AUTHORED BRITISH.**
    `applySpelling` returns at once under en-GB — the authored system — and converts to American only for
    a reader who asks, so an AMERICAN spelling inside deck content is never corrected for anybody: it is
    simply what both readers see. **The fix is at the SOURCE, in `exBritish`.**
  · **`reviewed` NAMES THE CARDS READ AND LEFT ALONE** — without it a card that needed nothing looks
    exactly like a card nobody has opened, and the next session reads it again. Each entry is checked to
    name a real card, so a typo is an error rather than a silent gap.
  · **`hints` IS THE MECHANICAL HALF, and is a map rather than an entry per note** — the English →
    Spanish card's front is the gloss alone, so two words glossing the same way are one question with two
    right answers. Same rule as Mandarin's: a PAIR gets a `not X` line, a group of three or more gets
    distinguishing glosses instead.
  · **📖 `docs/lang-decks.md` also carries this record's own findings, moved out of here** — the
    measured scale of each fault, the DELE A1 full read (486 of 493 cards corrected, the recurring fault
    shapes in order of frequency, and the two cards that contradicted themselves), and the per-card
    reasoning's branch.
- `.claude/decks/check-mandarin-coverage.js` — **what a Mandarin card does NOT say**:
  `node .claude/decks/check-mandarin-coverage.js [--top=N] [--deck=] [--only=]`. The three checkers
  above all ask whether what a card SAYS is right and all report the Mandarin decks clean or nearly
  so; a reader can still meet a card teaching one sense of a four-sense word, or one with no example
  sentence at all. **Faults of OMISSION are the one shape a correctness checker cannot see** — nothing
  on the card is wrong, there is simply less of it than the card type promises. Five counts, never a
  verdict, so it is **report-only** like `check-senses.js`: examples per note broken down by deck;
  **glosses shared by two or more notes**, which on an English → Chinese card whose front is
  `{{English}}` and nothing else is one question with several right answers; senses against part of
  speech; pinyin written as one word, with **erhua exempt** (哪儿 `nǎr` IS one syllable); and measure
  words on nouns, the loosest of the five, most noun-tagged notes not being countable. **RUN IT rather
  than quoting a figure from here** — this bullet stated five and every one of them moved within a day.
- **📖 `.claude/decks/check-example-fit.js` — AN EXAMPLE THAT DOES NOT ACTUALLY CONTAIN ITS OWN WORD**,
  and **the largest single fault this collection has turned up**: `node .claude/decks/check-example-fit.js
  [--deck=] [--top=N] [--all]`. An example is chosen by FINDING the headword in a sentence, and a
  substring match is not a word match — 生动 was illustrated three times over inside 野生动物, 后期 three
  times inside 最后期限, 上火 three times inside 赶上火车, 久病 inside 不久病人. The sentence is real, the
  translation is right, the card BOLDS the characters, and the word the card teaches is not in it.
  **Nothing else in the pipeline could see this**, and no reader could either.
  · **IT SEGMENTS AND ASKS WHETHER THE HEADWORD STRADDLES A BOUNDARY.** The nine decks list 11,532 words,
    which is a serviceable lexicon; the sentence is re-segmented longest-match-first and a finding is an
    occurrence whose characters are split BETWEEN two words. Asking the looser question — "did the
    segmenter land on the headword?" — reports 514 sentences of which almost all are Chinese working
    normally (国 lives inside 国家, 点 inside 几点), which is reporting the language rather than a fault.
    A single-character headword is skipped, since one character cannot straddle anything.
  · **IT ASKS ONE QUESTION AND THE OPPOSITE ARRANGEMENT IS BEYOND IT** (batch 26). A finding is an
    occurrence the segmenter SPLITS; where the segmenter lands squarely ON the headword while the
    sentence is using those characters as something else, it reports nothing — and four cards in one
    thirty-card batch were in that state. **Its own lexicon is what fools it**: neither 加拿大 nor
    加拿大人 is a headword here, so 他是加拿大人 reads 他|是|加|拿|大人 and 大人 looks clean. And where
    the headword IS a word, longest-match prefers it: 做得到 and 办得到 are the potential complement
    verb + 得 + 到 and segment as 做|得到, 的话 in 他的话 is the possessive 的 plus 话. **A
    SINGLE-CHARACTER headword is skipped outright**, so 电 inside 电影院 and 电车站 is beyond it by
    design. **This class is found by READING and by nothing else.**
    **AND THE SINGLE-CHARACTER EXEMPTION IS WHERE THE WORST OF IT LIVES** (batch 27). 东 is glossed
    "east" and **not one of its three sentences used the word** — 东西 dōngxi "thing", 广东 the
    province, 东家 "landlord": three different words that merely begin with the character, on a card
    whose whole job is that character. 发 carried 我喜欢短发, which is duǎnfà "short hair" and in
    traditional script a DIFFERENT CHARACTER (短髮 against the card's own 發) — so the headword's shape
    appeared with neither its sound nor its sense, and `check-say-reading.js` is right not to name the
    card, the corpus's majority reading being the one it teaches. **AND THE SAME SENTENCE CAN BE RIGHT
    ON ONE CARD AND WRONG ON ANOTHER**: 我喜欢短发 also sits on 短, where 短发 is transparently
    "short" + "hair" and the example is sound. So this is found by reading a CARD, never by sweeping
    sentences.
    **AND THE BLIND SPOT IS PERMANENT RATHER THAN CLOSING** (batch 28, two more): 夫妻's third sentence
    was 夫妻肺片, a Sichuan DISH, and 服务's was 服务生, a WAITER. **The compound that swallows a headword
    is usually one an exam syllabus has no reason to list** — a dish, an occupation, a place name — so it
    will never enter this lexicon and the segmenter will go on landing squarely on the headword. Three
    batches running have found this class by reading and by nothing else.
    **AND THE CARD'S OWN ENGLISH IS WHERE IT SHOWS** (batch 29, two more, both single-character): 海
    is glossed "sea" and two of its three sentences were 人山人海, the idiom, and 海带, **kelp**; 河 is
    glossed "river" and two of its three were 河马, a **hippopotamus**, and 先河, the idiom. A card
    glossed "sea" whose own English line says *kelp* is visible at a glance, which is the cheapest way
    to find this class: **read a single-character card's three English lines and ask whether each is
    about the character.**
  · **AND THE HARVEST'S GUARD IS THE SAME FAULT ONE LAYER UP.** A sentence taken from the decks' own
    bank is refused where the target is SWALLOWED BY A LONGER headword, which says nothing about one
    spanning TWO SHORTER ones — 得分 harvested 我们在扔掉之前得分类, which is 得 (děi) plus 分类, the
    very fault the `dropEx` in that same record entry had been written for. **A guard against one
    direction of a two-directional fault reads, in the record, exactly like a guard against both.**
  · **THE RANKING IS WHAT MAKES IT READABLE, and it is a frequency ranking.** Greedy segmentation cannot
    tell 如何|在 (a real fault) from 十分|钟 (not one) — they have the same SHAPE — so a finding is ranked
    by how much more the competing word is used, across every example sentence in all nine decks, than
    the headword. The real faults come to the top and stay there.
  · **MEASURED: 350 findings, of which about 200 were real and repaired, leaving 103.** The rest are the
    greedy segmenter losing to a negator or a modifier (不|安全 read as 不安|全, 有|时间 as 有时|间) —
    ~57% precision, stated rather than rounded up. A ranked review list, never a gate; it exits 0.
  · **A REPAIR IS `dropEx` PLUS AN AUTHORED `ex`**, that being the only way these decks may be edited.
    **`dropEx` HAD TO LEARN TO FILTER THE RECORD'S OWN EXAMPLES**: it began as a way to remove a sentence
    the GENERATOR shipped, so it only filtered what was read off the deck — and the moment a HARVESTED
    sentence turned out to be wrong the drop silently did nothing, because the applier strips the added
    blocks and then puts them straight back from the record.
- `.claude/decks/check-gloss-source.js` — **the Mandarin glosses and readings against a SECOND
  dictionary**: `node .claude/decks/check-gloss-source.js [--deck=] [--top=N] [--all] [--cedict=<path>]`.
  Every other checker here asks whether a card is INTERNALLY consistent — pinyin against bopomofo, gloss
  against the card's own examples, reading against the corpus's own distribution — and **a wrong gloss
  survives all of them, being a perfectly well-formed gloss**; `炒作` was defined as "Nest", which is its
  neighbour `巢穴`'s gloss. It fetches **CC-CEDICT** (CC BY-SA) at run time into `.claude/.cedict.txt`,
  gitignored and never vendored. **Report-only, exit 0.**
  · **THE NEIGHBOUR CHECK IS THE POINT AND THE OVERLAP CHECK IS THE SLUDGE.** 9% of glosses share no
    content word with the dictionary's own entry, which is what a three-word card gloss meeting a
    fifteen-word dictionary entry produces. A gloss that instead matches the entry for the card **two
    either way in the file** is not a paraphrase but a copy: 24 findings over all nine decks, every one a
    **near-synonym pair the exam list's alphabetical order happens to sit side by side** (感情/感觉,
    视力/视觉, 简练/简洁). The rule was verified to catch `炒作` on its pre-fix gloss, so that fault was a
    one-off.
  · **THE READING HALF IS THE STRONGER ONE and found two real errors on its first run**: `掠夺` and `战略`
    wrote **`luè` where pinyin orthography requires `lüè`** — their own bopomofo said ㄌㄩㄝˋ all along, and
    `check-pinyin.js` cannot see it because it compares syllable BOUNDARIES rather than vowel spellings.
    It also settled `嗯`, whose `ǹg` is not a pinyin syllable and which carries no bopomofo. **Fold erhua
    and split a two-reading card on the slash before comparing**, or every polyphone is a finding — 97
    before those two rules, 2 after.
- `.claude/decks/check-polyreading.js` — **a single-character card GLOSSED FROM A READING IT DOES NOT
  TEACH**: `node .claude/decks/check-polyreading.js [--deck=] [--all]`. 哦 was glossed *softly chant*,
  which is CC-CEDICT's sense for the **é** reading, where the card teaches **ò** and all three of its
  sentences are *oh*. **NOTHING ELSE HERE CAN SEE IT**: `check-pinyin.js` compares pinyin against
  bopomofo and both are right; `check-say-reading.js` asks what an engine will GUESS, which is a
  question about the corpus; and `check-gloss-source.js` compares the gloss against the dictionary entry
  for the WORD — and **a polyphone's entry holds every reading's senses at once, so it launders a gloss
  taken from the wrong one**. Report-only, exit 0, and a PROXY: a correct gloss may paraphrase in words
  the dictionary does not use. **Read the finding and then read the card's SENTENCES**, which decide
  which half is wrong — on 搞 and 溜 every sentence used the reading the card names, so the GLOSS was
  corrected; on 揣 and 豁 the sentences used both, so the card was given both, the shape 系, 划 and
  精神 already use. **The part of speech is stripped before the compare**, or a card glossed
  *interjection | hmm* matches any reading whose sense says *interjection*. Its first run found eight
  and all eight were real; it now reads 0.
- **📖 `.claude/decks/check-coarse.js` — COARSE, OBSCENE AND PREJUDICIAL CONTENT IN THE MANDARIN
  DECKS**, report only, exit 0: `node .claude/decks/check-coarse.js [profanity|sexual|body|adult|
  violence|slur]`. The decks are harvested from a film-subtitle corpus, and a subtitle corpus contains
  what films contain. **Two findings turned up by ORDINARY READING in four batches** — 阴, glossed
  *cloudy*, whose third sentence was 你的阴茎很大, and 才, whose English was "I don't give a fuck about
  what you say" — **and both were invisible to every other checker here**: the sentences are
  grammatical, the translations accurate, they segment cleanly and they speak correctly. Two by chance
  in four batches is a rate, so the corpus is swept rather than waited on.
  · **THE DISCRIMINATOR IS WHETHER THE CARD *IS* THE COARSE WORD.** Everyday Phrases and Idioms teach
    放屁, 该死, 滚蛋 and 一丝不挂 on purpose, so a hit is dropped where the matched term is the headword
    either way round, or where the card's own gloss already carries the English word. What is left is
    coarse content that arrived on a card about something else.
  · **IT IS A REPORT AND CANNOT BE ANYTHING ELSE.** Every word in the six lists has innocent uses —
    *naked eye*, an *ass* the animal, *aroused his curiosity*, a *period*, 上床睡觉, 妈的 inside 妈妈的,
    小三 inside 比我小三岁 — and `violence` and `slur` are the noisiest, a corpus of films and idioms
    being full of killing and of calling people fools. **Read every finding; nothing here may be swept.**
  · **THE WIDEST REAL CLASS IS THAT THE ENGLISH IS COARSER THAN THE CHINESE**: 可恶 (*how annoying*)
    rendered "Shit, where the **fuck** did I put my home keys?", 搞砸 (*to mess up*) as "Don't fuck it
    up now", 他倒霉极了 as "He is shit out of luck". The card is not teaching an expletive and the
    translator supplied one. Then an obscene word of its own swallowing the headword (阴茎 on 阴 and on
    茎, 避孕套 on 避, 混蛋 on 混, 炮友 on 炮); a sentence that teaches nothing and offends anyway; and a
    GENERALISATION ABOUT PEOPLE — "shorter people have more tricks up their sleeves" on 矮, a people
    "on the same plane as savages" on 教养.
  · **AND IT FOUND A FAULT CLASS NOBODY WAS LOOKING FOR: A CHARACTER ERROR THAT PUT THE HEADWORD
    THERE.** 电灯**炮** for 电灯泡 on the 炮 card, and 别**破**妈妈发现 for 别被妈妈发现 on 破 — the
    example is on that card ONLY because somebody typed the wrong character, and nothing in the pipeline
    can see it, the sentence segmenting, speaking and translating perfectly.
  · **THE DISCRIMINATOR HAD A HOLE AT A ONE-CHARACTER HEADWORD, AND IT WAS EXCUSING THE WORST SENTENCE
    IN THE CORPUS** (batch 30). `own()` drops a hit when the matched term contains the headword **or**
    the headword contains the matched term — the first branch being what stops Everyday Phrases
    reporting 放屁 on the card that teaches 放屁 — and **at a one-character headword that branch is always
    true**, every compound built on a character containing it. So 鸡, glossed *chicken*, was permanently
    exempt from every term beginning 鸡, and its sentence 我喜欢鸡鸡 ("I like dicks", 鸡鸡 being the
    child's word for the penis) would have gone on being excused even after the word was added to the
    list. **Adding a missing word to a list is not the same as making the list reachable.** The branch
    is now required of a headword of MORE THAN ONE character; the other direction is untouched.
    **The price is measured rather than asserted — twelve rows over ten cards**, every one a
    single-character card met through a compound it genuinely is about (死/去死, 裸/赤裸, 经/月经,
    醉/喝醉, 淹/淹死, 绞/绞死, 粗/粗俗, 傻/傻子, 聋/聋子, 俗/粗俗), read and left. Twelve rows a
    reader passes over is the right price on a report that is read by eye anyway. **📖
    `docs/mandarin-review.md` carries the first full read.** Not part of the site.
- `.claude/decks/check-british.js` — **American spellings in the decks' own English**:
  `node .claude/decks/check-british.js [--list]`, report only, exit 0. **The decks are authored British
  because the site's switch never runs in the direction that would rescue them** — `applySpelling`
  returns at once under `en-GB`, the authored system, and converts to American only for a reader who
  asks — so an American spelling written INTO deck content is what BOTH readers see. It slices
  `SPELL_PAIRS` **out of `app.js` by text and STOPS if the slice fails**, the rule `spanish-fix.js`'s
  `exBritish` already follows.
  · **IT IS A REPORT AND NOT A `--fix`, for two reasons neither of which can be patterned away.** The
    **one-way rows are excluded** and app.js already knows which (`if (!oneWay)`): reversing them turns
    every narrative STORY into a storey, the noun PRACTICE into the verb, a LICENSE into a licence and a
    computer PROGRAM into a programme — a first run that ignored the flag reported 713 against the real
    489. And **a proper noun is not a spelling**: Pearl Harbor, the World Trade Center, an Australian
    Labor Party and the Indian Reorganization Act are names, and the corpus carries 8 `harbor`, 11
    `center` and 9 `labor`.
  · **FIVE FORMS ARE EXCLUDED BY NAME BECAUSE THE REVERSE MAPPING IS NOT ENGLISH**, and that is a latent
    fault in app.js's own table rather than in the decks: the `-our` rows list `ous` and `ary` in their
    suffix strings where real English drops the u, so the American→British map holds `humorous →
    humourous`, `laborious → labourious`, `honorary → honourary`, `clamorous → clamourous` and `odorous
    → odourous`. **Its only consumer is `gradeCloze`** (`spellTree` only ever runs with
    `us = spellSystem() === "en-US"`), and no shipped answer carries one of the five — so nothing is
    mis-graded today and the first card whose answer term does would mark a reader wrong for typing the
    correct English word. **📖 `docs/mandarin-review.md` carries the measurement.**
  · **AND A ZERO FROM IT DOES NOT COVER THE FIVE FAMILIES `SPELL_PAIRS` LEAVES OUT** (batch 27). The
    table deliberately omits the **-logue** family among others, because American English writes
    *dialogue* and *analogue* the same way often enough that a two-way row would do more harm than good
    — so an American *dialog* in deck content is invisible to this checker, which goes on reporting 0.
    Measured over the nine decks: exactly TWO, 对话's own first example and 相声's GLOSS, which
    contradicted both of its own example translations. Both are repaired in `mandarin-fixes.json` per
    note. **A class of two is not a table**: `exLexis` is for a substitution worth applying in one place,
    and a one-word table applied twice is a table nobody will read. **Grep the five omitted families by
    hand after a content batch; this checker cannot.**
  · **…AND THE -ward FAMILY IS A SECOND ONE, FOUND THE SAME WAY** (batch 29). `SPELL_PAIRS` has no
    -ward row at all, so `afterward` against `afterwards` is invisible and the checker goes on
    reporting 0. Measured over the nine decks: THREE occurrences over two sites — 后来's own gloss,
    on a card whose third sentence ends *afterwards*, and one Levels 7–9 sentence that deck carries on
    two notes. All three repaired per note.
  · **…AND THE THIRD ONE IS INVISIBLE FOR A DIFFERENT REASON AGAIN: `program` / `programme`** (batch
    30, the class the batch before predicted). That pair IS in `SPELL_PAIRS` — unlike -logue and -ward —
    but as a **ONE-WAY** row, correctly, because British English writes *program* for a computer program
    too and a two-way row would make *a television program* out of nothing; and this checker excludes the
    one-way rows, also correctly, so it goes on reporting 0. **So a family can be missing from the table,
    or present in it and one-way, and the checker is equally blind either way** — which means the
    reading 0 says nothing about any word whose two spellings are not two-way. Measured over the nine
    decks: TWELVE sites, eleven of them a broadcast or an event and repaired per note, and the twelfth,
    `hsk30l5/下载`, LEFT — its Chinese is 程序, a computer program, where *program* is the British
    spelling as well. **That twelfth is why this cannot become a table**: the correct spelling depends on
    what the sentence is about, which is a judgement per site.
  · **…AND THE WHOLE ONE-WAY CLASS HAS NOW BEEN SWEPT, ONCE** (batch 32). The three findings above were
    written up as three curiosities; they are one rule. `SPELL_PAIRS` carries **twelve one-way rows over
    seven families** — `metre`, `mediaeval`, `licence`, `practis`, `storey`, `catalogue`, `programme` —
    this checker excludes every one of them correctly, and therefore **reads 0 over all seven whatever the
    decks contain**. All seven were read by hand over the nine decks: **33 sites on 22 cards, 32 repaired
    and 1 left** — metre 12 (the one left being 收费's *parking meter*, the DEVICE, which is `meter` in
    British English too, and which is exactly why the row is one-way), practise 10 (all the VERB; the
    other 36 `practice` sites are the noun and are correct in both dialects), licence 9 (all the noun;
    eight of them the phrases *driver's license* and *license plate*, which became three LEXIS rows),
    storey 1, catalogue 0, mediaeval 0, programme already done in batch 30. **Three cards CONTRADICTED
    THEMSELVES**, glossing *meter* over a sentence reading *metres*. **So the sweep is finished and the
    rule is what to keep**: when a content batch adds English, check the seven families by hand, because
    the checker cannot.
  · **AND A FAMILY CAN BE IN THE TABLE WITH MEMBERS MISSING, WHICH READS AS 0 EXACTLY LIKE AN
    ABSENT FAMILY** (batch 76, and again at fifteen times the scale in Sep 2026: the `-is/-iz` family's 39
    rows had been chosen for FOLIO'S OWN prose — `colonis`, `sovietis`, `hellenis`, `fossilis` — and the
    decks' English is a different vocabulary, so **62 distinct American spellings over 97 occurrences and
    45 stems** had no row at all and read as 0. **45 rows added, 70 deck cards converted, and Folio's own
    prose still reads ZERO**, the ~45 sites a raw grep predicted having turned out to be CITATIONS —
    published titles, which are borrowed text and never a fault. **The trap that says why this family can
    never be a rule rather than a table**: the same suffix also catches **`prize` 42, `seize` 40, `size`
    29 and `maize` 2**, where -ize is the only English spelling there is). **AND THE FAMILY AFTER IT WAS
    THE `-ae-` ONE, FOUND BY READING A CARD RATHER THAN BY ANY SWEEP**: 儿科 was glossed `pediatrics`
    over an example saying `pediatrician` while two of its own sentences said *paediatric* — a card
    contradicting itself while `check-british.js` read 0 — so `paediatric`, `anaesthe` and `haemorrhag`
    joined it, 5 deck sites and none in Folio's own prose. The `-ll-` doubling family has fourteen rows — `travell`, `modell`,
    `labell`, `cancell`, `counsell`, `jewell` and the rest — and it was missing `diall`, `quarrell`
    and `marvell`, so seven deck sites and one deck GLOSS carried `dialed`, `quarreled` and
    `marvelous` while this checker read 0. **The fix is the TABLE, never the sites**: three rows added
    to `SPELL_PAIRS` converted all nine mechanically, because the decks' own `exBritish` pass slices
    that table out of app.js — and it also let `check-spelling-corpus.js` see the family in Folio's
    own prose for the first time (24 `quarrelled`, 12 `quarrelling`, 10 `marvellous`, and one
    `marvelous` which is inside a `card.quote` from Herodotus and stays). **So when a family reads 0,
    ask whether every member of it is in the table**, not just whether the family is.
  · **AND A FAMILY THE TABLE HAS NEVER HELD IS INVISIBLE TWICE OVER.** `kerb` is EXCLUDED FROM
    `SPELL_PAIRS` BY NAME — `curb` is also an ordinary English verb — so neither the site's table nor this
    checker can reach it, and `hsk30l3/路边` shipped glossed "**curb**; roadside; wayside", CC-CEDICT
    verbatim, until batch 32 read it. **A reading of 0 says nothing about a word the table does not
    hold.**
  **RUN IT rather than quoting a figure here, and grep the -logue and -ward families, the one-way rows AND
  the words the table excludes by name (kerb) by hand after a content batch.** Not part
  of the site.
- **A SHARED GLOSS IS DISAMBIGUATED BY THE DECK'S OWN `not <other word>` BLOCK.** The English → Chinese
  card's front is the gloss and nothing else, so two notes sharing one are a single question with
  several right answers — the reader types 再 for "again", is shown 又, and cannot tell a wrong answer
  from a collision. The decks answer it with a `<div class="uc-pos">not X</div>` above the senses.
  **It is used for a PAIR and never for a group of three or more**: naming four of five answers on the
  front of the card is worse than the ambiguity, so such a group is given distinguishing GLOSSES
  instead — and a note that gets one drops its hint, a disambiguator disambiguating nothing being worse
  than none, since a reader takes it for a real distinction.
- **📖 `docs/mandarin-review.md` — READ BEFORE WORKING ON THE MANDARIN DECKS.** The Sep 2026 review
  and the twelve-item pass that came out of it, in full: why the repaired `蛋糕` still read `dàng āo`
  on the reader's screen and what the update path does about it, the polyphones that taught one of
  their character's two readings, the reverse-card collisions and why a group of three could not take
  the same fix as a pair, the Idioms deck's literal line, what was authored rather than harvested and
  why that distinction is stated on every entry, and — with its reasoning — **what was NOT done**, and
  why 3,610 semicolon-crammed glosses must not be split in bulk. **EVERY ONE OF THE 11,532 NOTES NOW
  CARRIES AN EXAMPLE SENTENCE**, and the shape of that pass is its most reusable finding: it took
  **3,222 AUTHORED sentences against 836 real ones**, because the free sentence banks run out long
  before the syllabus does — measured, relaxing the harvest's 36-character cap to 50 buys 111 notes of
  the 2,391 Levels 7–9 still needed, and only 5 of those had no example at all, so **the cap was never
  the constraint**. It also carries the TEN FURTHER improvements the review's twelve grew into, of
  which **the first is now DONE as well (Sep 2026): every one of the 11,532 notes carries the THREE
  example sentences the card type shows**, 100% across all nine decks with none showing the same
  sentence twice — roughly 10,200 further authored sentences, the banks having run dry several levels
  down. Two rules from that grind, for any pass of its shape: **a second example must use a DIFFERENT
  construction from the first**, or it teaches nothing the first did not; and **dedupe against the DECK
  rather than against the fixes record**, since eight authored sentences matched an already-harvested
  one and shipped twice before a duplicate sweep found them.
- **TAPPING A CHARACTER LISTS THE OTHER WORDS BUILT ON IT** (`openCharWin` / `charNeighbours` /
  `CHARWIN_MAX` / `.charwin`; Sep 2026). A Mandarin card already breaks its word into characters and
  glosses each one, and that block was read-only furniture: it told a learner that 蛋 is "egg" and left
  them no way to find the other words in the deck built on it. Three things decide the shape.
  **IT IS DELEGATED AND READS `data-ucdeck` OFF THE CARD WRAPPER**, which `cardTypeSideHTML` writes for
  it — a card type's HTML is sanitized and can carry no handler of its own, so anything interactive
  inside one is app.js's. **IT WARMS THE DECK FIRST AND SAYS SO MEANWHILE**: boot mounts a note as a
  STUB WITH NO FIELDS, so searching what happens to be warm answers "three other words" for a deck
  holding forty — a plausible answer, and wrong. The read is once per deck per session and the reader
  asked for it. **IT LISTS AND DOES NOT LINK**: a row is a word, its reading and its gloss, and making
  it navigable would take the reader out of a card they are part way through answering. The `not
  <other word>` disambiguator is stripped from the gloss here, reading in a list of words as part of
  the definition. **IT NAMES THE CHARACTER'S OWN READING AND ORDERS ITS WORDS COMMONEST FIRST** (Sep
  2026, on request). Neither figure is stored: the reading is derived the way `check-say-reading.js`
  derives one — a word whose character count equals its syllable count reads off one reading per
  character, which gives every character a distribution — and where that distribution genuinely
  disagrees the two commonest are shown with a slash, a polyphone being a fact about the character
  rather than doubt about the data. The order was shortest-first, which is right about which words a
  learner meets a character in and silent about which of eleven of them is worth having;
  `uDeckWordFreq` answers that, with length as the tie-break, so a character whose words the deck never
  uses in a sentence lists exactly as it did before. Guarded by `.claude/test-char-network.js`.
- **A CONJUGATION HEADING EXPLAINS ITSELF** (`TENSE_NOTES` / `tenseNote` / `ucMarkTenses` /
  `openTenseWin` / `.uc-cj-ex` / `.tensewin`; Sep 2026, on request). A language deck's conjugation
  table names its tenses and moods and said nothing about any of them: a reader meeting *Pretérito
  imperfecto* was shown six forms and left to work out what the tense is FOR, which is the one thing
  a paradigm cannot tell them. Tapping a heading opens a note. Four things decide the shape.
  **THE HEADING ALONE IS AMBIGUOUS AND THE MOOD RESOLVES IT** — `Presente` stands under Indicativo,
  under Subjuntivo and, in the Portuguese decks, under Conjuntivo, and those are three different
  tenses — so a key is `<mood>|<heading>` with a bare `|<heading>` fallback, and the mood is carried
  forward from the nearest PRECEDING `.uc-cj-mood`, the tables being flat rather than nested.
  **ONLY A HEADING THE TABLE KNOWS IS MADE CLICKABLE**: `ucMarkTenses` runs over the sanitized HTML
  in `cardTypeSideHTML`, so a reader never presses one and gets nothing — the rule the deck-order
  cycler follows for an order it cannot deal — and the German decks' 117 one-off NOUN labels
  (`Anwalt`, `Architektin`) are correctly left alone. **THE ATTRIBUTE IS WRITTEN FROM OUR OWN KEY,
  never from the deck's text**, so a heading is matched against the table and can never be injected
  through it. And it is **DELEGATED, like `openCharWin`** — a card type's HTML is sanitized and can
  carry no handler of its own. **Measured: every heading occurring 20+ times across all 52 decks is
  covered** (Spanish, Portuguese, French, German), which is what `test-tense-notes.js` asserts rather
  than a count quoted here.
- **…AND AN `Origin` LINE WHERE THERE IS ONE** (the Idioms deck's card type; Sep 2026, on request).
  **THE MEASUREMENT IS THE POINT: this is not a deck of classical 成语典故.** Against a list of the
  well-known ones, **13 of 477 matched**; read by eye, about ninety have a source worth naming. The
  reason is the deck's own selection rule — expressions the dictionary marks as idioms, appearing 60+
  times in a corpus of film subtitles, and in no HSK list — which finds COLLOQUIAL four-character
  expressions (谢天谢地, 原来如此, 说来话长), most of which never had a story and whose `Literally` line
  already says everything there is. So ninety carry an `Origin` naming the work and what happened there,
  and the field is simply absent on the rest. Two of the ninety are honest about not being classical:
  **一石二鸟 is a translation of the English proverb** and **连锁反应 a modern term out of physics**.
  Chinese→English side only, like `Literally`.
- **AN EXAMPLE CAN SAY WHICH SENSE IT SHOWS** (`exSense` in `mandarin-fixes.json`, `.uc-exsn`; Sep 2026,
  on request). **204 notes carry 2+ senses AND 2+ examples, and that is NOT the size of the job**: most
  of those senses are a dictionary's near-synonym list (没错 has five, all "that's right"), and numbering
  a sentence as sense 3 of 5 synonyms is noise dressed as information — so the record names the notes
  and the applier never sweeps them. Seventy-seven have it. **IT RUNS AFTER `senses`**, which is load-bearing:
  the note worth tagging is often the one this same record SPLITS, and read before the split it counts
  the senses the deck shipped with — which is how `道`'s third sense tripped its own guard on the first
  run. A tag naming a sense the note has not got is a FAIL, that being the shape a later merge produces.
  **A `decks[<id>].css` block appends a rule to every type's own scoped sheet**, which is what a rule
  belonging to no single field needs.
- **NAMING TWO PARTS OF SPEECH IS ALMOST NEVER A MISSING SENSE** (Sep 2026, measured). 1,510 notes give
  one gloss under two or more parts of speech and it reads like 1,510 notes teaching one use and testing
  two; broken down it is **371 `X / idiom`** (one meaning, two labels), **209 verb/adjective** (a Chinese
  adjective IS a stative verb), **400 noun/verb** (zero-derivation, one meaning) and only ~130 in the
  measure-word, preposition and conjunction families where the fault actually lives. **23 were split by
  hand and six are Level 1–2 words**: `天` was "sky" and never "day", `回` "to return" and never "a time",
  `给` "to give" and never the preposition, `比` "to compare" and never "than", `还是` the "or" of a
  question and never "still", `名` the noun and never the measure word for people. **Do not sweep this
  flag** — a rule that split on the slash would make two cards out of 半 "adverb / numeral".
  **AND A VERB GLOSS THAT DOES NOT OPEN ON "to " IS NOT A FAULT EITHER** (batch 26, measured): the nine
  decks carry **2,582 verb glosses without it against 1,164 with**, and much of the majority is
  legitimately not an infinitive at all (对不起, 再见, 下雨, 没事). The house form is WITHOUT, so a sweep
  would be inventing a rule rather than applying one.
  **AND A PLURAL NOUN GLOSS IS USUALLY RIGHT** (batch 27, measured): single-word noun glosses run
  **1,005 singular to 61 plural**, and most of that 61 is English that has no singular — trousers,
  shorts, chopsticks, socks, jeans, news, maths, physics, headphones, noodles, clothes. **The tell is a
  MEASURE WORD on the same card**, which counts one of the thing: 动物 glossed "animals" carried 只 and
  群, and 耳朵 glossed "ears" carried 只 and 个, so each promised a countable noun and defined a mass
  of them. Those two were repaired inside their own batch's range; **the rest are NOT swept**.
  **THE GENUINE RESIDUE HAS TWO SHAPES AND BOTH ARE WORTH KNOWING** (batch 28, six more read one at a
  time). **The single gloss belongs to only ONE of the parts of speech named**, and where the card
  carries a MEASURE WORD that classifier says which is missing — 服务 "to serve" under VERB with the
  classifier 项, which counts the noun; 感冒 under "noun / verb" with 场 and 次, which count a bout of a
  cold; 根据 naming three parts of speech against "according to", which is the preposition, while two of
  its sentences are the noun. **And the gloss LISTS NOUNS UNDER A VERB LABEL**, which is CC-CEDICT's
  slash list run together — 干's gàn read "trunk; main part; do; work" and 更's gēng "to change, to
  replace; night watch". **The card's own third sentence is often the tell**: 关 defined "to close" and
  its 不关你的事 is a different verb the card never glossed.
  **AND A THIRD SHAPE: THE LABEL AND THE GLOSS ARE DIFFERENT PARTS OF SPEECH** (batch 31, two in one
  range of thirty). Here only ONE part of speech is named and the gloss simply is not it: 看来 was
  labelled a VERB over "apparently", and CC-CEDICT gives it no verb sense at all; 久 was labelled an
  ADJECTIVE over the NOUN PHRASE "long time", where the dictionary reads "(of a period of time) long".
  **It is read off the card's own line and nothing else can see it** — the gloss is a well-formed
  English gloss and the label is one the decks use everywhere — so **read the two halves of the line
  against each other**, which is one glance per card.
  **AND THE DICTIONARY'S FIRST SENSE IS NOT AUTOMATICALLY THIS CARD'S** (batch 31). 开机 was glossed
  "to start an engine", which is CC-CEDICT's leading sense and is exactly what a gloss taken off the top
  of the entry looks like — and not one of the card's three sentences is an engine, all three being the
  dictionary's SECOND sense, "to boot up (a computer)". **The senses are commonest-first in the
  dictionary and the card's own sentences decide which of them it teaches**, so a gloss that is right
  about the word can still be wrong about the card, and it reads perfectly either way.
- **AN IDIOM CARD CARRIES A `Literally` LINE** (the Idioms deck's card type; Sep 2026). An idiom's gloss
  says what it MEANS and throws away what it SAYS, and the image is most of what makes a
  four-character idiom stick — 谢天谢地 is "thank goodness" and it says "thank heaven, thank earth".
  It is on the **Chinese → English side only**: on the reverse card the image would give the answer
  away. **A FIELD IS ADDED IN TWO PLACES OR IN NEITHER** — the type's `fields` list and the template
  that renders it — which is why `mandarin-fixes.json`'s `decks.addFields` does both plus the type's
  own scoped CSS; adding one and not the others stores the field and shows it nowhere.
- **📖 `docs/lang-decks.md` — READ BEFORE TOUCHING ANY DECK OR GENERATOR.** Every pipeline's findings:
  which exam boards publish a word list and which do not, the CJK and PDF extraction traps, the
  variety filters, the clitic and conjugation rules, the sense-ranking faults, and the catalogue's
  unwrapping rule.
- `.claude/add-card-tags.js` — writes `card.tags` (see the card-tags bullet under "How the app is wired").
  **A BATCH TOOL RE-SERIALIZES THE WHOLE CARD, NEVER A LIST OF FIELDS** (Aug 2026, after this one stripped
  every card's rating). It kept a private copy of `serializeCardData`'s field list and emitted only what
  that copy named — written before `difficulty` existed and knowing nothing about `undatable` — so **ONE
  run silently removed both from all 500 cards**: the tags were written correctly, the file parsed, nothing
  threw, and the only symptom was every minigame's pool quietly emptying. A whitelist in a tool can only
  ever be a copy of app.js's, and a copy goes stale on a change made in another file by someone with no
  reason to look here; `JSON.stringify(c)` cannot, since the cards are read from data.js and written back
  with their own keys in their own order. It also spliced a `tail` starting at `window.COLLECTION_TREE`,
  which dropped the comment standing above the tree on every run — both headers are written out in full
  now. **Diff `data.js` after any tool run**: a whole-file rewrite normalises every card's KEY ORDER, which
  is semantically identical and turns a one-card change into 400 lines of review noise (the fix above
  prevents it, and the cure is to splice the changed line into the old text). **`add-card.js` has a
  second, smaller footprint of the same kind, worth knowing before reviewing its diff**: it re-serialises
  the array through `JSON.stringify`, which writes a whole-number float without its fractional part — so a
  LOCATOR's authored `area` or `spine` comes back with `57.0` as `57` and `1.0` as `1`, on cards nobody
  touched. Five did when the first China geography card was added. `57.0 === 57`, so nothing renders
  differently and nothing is lost; it is review noise, and the cure is the same — restore those lines from
  `git show HEAD:data.js` before committing.
  Not part of the site.
- `.claude/card-links.js` + `.claude/add-card-links.js` — the rules for **`card.why` and `card.leadsTo`**,
  and the batch tool that writes them onto cards already shipped
  (`node .claude/add-card-links.js <batch.json> [--dry]`). **The rules are a MODULE because two tools
  enforce them** — `add-card.js` for a new card and this for the other 1,400 — and a copy of a validation
  goes stale on a change made in the other file by somebody with no reason to look here; this repo has the
  scar (`add-card-tags.js` kept its own copy of a field list and stripped two fields from all 500 cards in
  one run). The batch tool **splices LINES rather than rewriting `data.js`**: the file is one JSON object
  per line, and re-serialising the array normalises every card's key order, which turns a five-card change
  into a 1,400-line diff nobody can review — the run that added the first five touched exactly five lines.
  It validates the WHOLE batch before writing anything. **`why` is THREE `{ q, a }` items since Sep 2026**
  — the question and the brief paragraph its "Show answer" button reveals — and the retired single
  `{ q, at }` shape is REFUSED here with the migration named, while app.js goes on rendering one for the
  overlay's sake. Not part of the site.
- `.claude/card-war.js` + `.claude/add-card-wars.js` — the rules for **`card.war`**, and the batch tool
  that writes one onto a card already shipped (`node .claude/add-card-wars.js <batch.json> [--dry]`).
  **A MODULE FOR `card-links.js`'s REASON** — two tools enforce the rules, `add-card.js` for a new card
  and this for the other 3,200 — and it SPLICES LINES rather than rewriting `data.js`, validating the
  whole batch before writing anything.
  · **THE FOUR PER-CARD CHECKS ARE ALL FOR FAULTS THAT RENDER PERFECTLY.** A key on none of Folio's maps shades
    nothing, for ever, on every surface — `Carthage` and `Prussia` are the shapes of names that feel like
    they should resolve and do not, and a typo is the same failure wearing less; a side resolving nothing
    on `world.js` draws on the personal atlas and is invisible on the card's own window, which is the one
    surface the author is looking at; a name on both sides asks one shape for two colours; and a war with
    no derivable years is simply absent from the personal atlas. It is checked against `world.js` AND
    every era in `timeline.js`, which is the only place those names exist.
  · **…AND A FIFTH THAT NEEDS TWO CARDS** (`checkClashes`), which is why no per-card rule can see it: the
    personal atlas draws every studied war on ONE globe, so two blocks whose years overlap and whose
    OPPOSING sides claim the same ground shade it green and red at once. **REPORTED, never refused** —
    the fix is a judgement about which of the two to narrow, and a batch is sometimes the thing that
    corrects one. It found seven pairs on its first run, all of them `wh-345` carrying Carthage's 264
    extent across a 118-year span. **A `keys` side and an `area` side are NOT compared**, being drawn on
    different surfaces, and that gap is stated rather than papered over.
  · **WHAT IT DELIBERATELY DOES NOT CHECK IS WHO WON**, which no file in this repository knows. The block
    is a historical claim like any other on the card and rests on the card's own cited prose.
  · `--check` prints every block the corpus carries with the years each will draw in, and then every pair
    that contradicts another; a write reports what the batch itself would introduce before it writes.
    `--names=<year>` prints every territory name that era's map has, which is what a side's `keys` must be
    written against. `"war": null` removes a block. Not part of the site.
- `.claude/set-facts.js` — writes a MAP CARD's or an ARTWORK CARD's `facts` grid, in batches:
  `node .claude/set-facts.js <batch.json> [--check]` over `{ "cards": { "gw-001": [[label, value], …] } }`.
  **A TOOL RATHER THAN AN EDIT, because none of the others can touch it**: `facts` is an ARRAY of pairs, so
  `add-sources.js` (only `sources` and the abstract) and `fix-field.js` (find/replace inside a STRING field)
  both refuse it, and `update-cards.js` assigns whole fields with no validation in front of it. **It takes an
  ARTWORK card too** (Sep 2026) — that format reads the same field for its Artist / Material / dimension /
  Location grid, so refusing one sent the next correction to `update-cards.js`, which is the unvalidated path
  this tool exists to replace. **The grid is READ BY POSITION** — `cardFacts` draws it two to a row — so "Capital | Population / Largest city | Area" is
  an ORDER as much as a set of labels, which is the one thing a hand edit gets wrong without anything saying
  so. It validates the WHOLE batch before writing anything, splices in the one-card-per-line shape every
  other helper writes, and re-parses afterwards; `--check` prints every map card's grid and writes nothing,
  which is how a batch is reviewed by eye. **IT TAKES AN ARTWORK CARD TOO, AND
  REFUSED ONE FOR A FORTNIGHT** (Sep 2026): the artwork format ships a `facts` grid and this helper tested
  `card.map`, so the only field that format ADDS had no sanctioned writer at all and the next edit of one
  would have gone by hand into `data.js`. **The row bounds are `add-card.js`'s, sliced out by text, and the
  run STOPS if the slice fails** — a map card's minimum and an artwork card's differ, and a second copy of
  a bound goes stale in a file nobody editing a grid has reason to open. **A CELL MAY BE `"?"` AND THAT IS
  DELIBERATE** (Sep 2026, on
  request: "if you cannot find data for any particular one, just put a questionmark there") — it is the card
  saying the figure was looked for and not found, which is the honest state and the one thing a fabricated
  number destroys. Not part of the site.
- `.claude/add-card-difficulty.js` — writes `card.difficulty`, the 1–5 rating of how well known a card's
  ANSWER TERM is, in batches: `node .claude/add-card-difficulty.js <batch.json>` over
  `{ "cards": { "wh-001": 1, … } }`. It validates the WHOLE batch before writing anything (a half-applied
  batch is worse than a refused one), reads `GAME_MAX_DIFFICULTY` out of app.js rather than restating it, and
  reports coverage and the resulting minigame pool on every run. It is the BATCH tool for cards already
  shipped; a NEW card carries its own rating and `add-card.js` refuses one without it, so the corpus cannot
  quietly regrow an unrated tail. The scale is in its header and under "Generating cards" below — keep the
  three copies in step. Not part of the site.
- `truefalse.js` — the daily **True or False**'s own pool, `window.TRUEFALSE = [{ q, a, why, cat, src? }]`.
  **EAGER**, beside `crossword.js` / `whatyear.js` / `quotes.js`, and for the same reason. **ONE STATEMENT
  PER LINE**, so the next change to it can be read in a diff. `why` is RENDERED (through `sanitizeHTML`),
  so `<b>`, `<i>` and empty `<sup class="fn" data-fn="N">` markers work and a bare `<`, `>` or `&` does
  not; `src` is an optional array of Chicago notes, each ending in an openable URL, and a statement
  carrying one must point at it. **Its prose follows the site's content rules** — metric first with the
  imperial in brackets, British spelling, no invented facts — because `unitizeTree` and `spellTree`
  transform it for whoever is reading. **📖 read its header before adding a statement**, and go through
  `.claude/add-truefalse.js` rather than editing it by hand.
- `crossword.js` (~27 KB) — the daily **Crossword**'s own bank of answers and clues,
  `window.CROSSWORD = [{ a, c }]`. **EAGER**, beside `whatyear.js` / `truefalse.js` / `quotes.js`, and for
  the same reason: a daily game's pool is read the moment the tile is drawn. **📖 read its header before
  adding an entry** — the answer is one word of 4–11 letters already normalised to capitals, the clue is
  emitted RAW (so no bare `<`, `>` or `&`), and a clue may not contain its own answer. `check-style.js`
  sweeps it for BCE/CE and `test-difficulty.js` checks the whole bank's shape.
- `coast/italy.js`, `coast/greece.js`, `coast/china.js`, `coast/usa.js` — the **hi-res coastlines** for
  the Rome, Greece and China collections' locator windows and, since Sep 2026, the China and United States
  GEOGRAPHY collections' map cards (`window.HIRES_COAST_IN.push({ region, shapes })`, a QUEUE for the
  reason the i18n files push). **Lazy** (`coast_<region>`), **generated — never hand-edited**, by
  `.claude/build-hires-coasts.js`. A sparse patch over world.js's own rings rather than a second world
  map, so nothing doubles; see the map-card bullet under "How the app is wired". `usa` is much the
  largest — 220 KB gzipped against China's 63, most of it Canada — and its gain is the smallest, which
  the builder's own header measures rather than asserts.
- `rivers/italy.js`, `rivers/greece.js` — the **hi-res rivers** for the Rome and Greece collections' card
  maps (`window.HIRES_RIVER_IN.push({ region, supersede, rivers })`, a QUEUE for the reason the coast
  files push). **Lazy** (`river_<region>`), **generated — never hand-edited**, by
  `.claude/build-hires-rivers.js`. Unlike the coast beside it this is a REPLACEMENT rather than a splice —
  a river shares no vertices with anything, so `supersede` names the `rivers.js` entries it takes over and
  the window draws these instead. **A river is replaced WHOLE and never clipped to the frame**: the two
  chains are up to 5 km apart, and the box edge is inside a card's opening view, so a clip would put the
  jog on screen. It also carries the rivers `rivers.js` never had, out of Natural Earth's European
  supplement — 53 named rivers for Italy where the world file has 21, and 30 for Greece where it has 8.
- `.claude/fetch-geo-images.js` + `.claude/contact-sheet.py` — the geography picture pass's two tools.
  The fetcher takes a batch naming, per card, either a `subject` (a landmark article, for a REGION), a
  `city`, or a **`file`** naming a Commons file outright; it returns `add-images.js`'s own batch shape
  with the licence, size and attribution read off Commons. **It suggests and installs nothing**, like
  every image helper here. Two findings are built into it: **a free-text Commons search is not evidence
  of subject** — so a city's picture is established by CATEGORY MEMBERSHIP plus the name — and
  **satellite imagery and USGS survey photographs are refused**, both being legitimate pictures of a
  place and neither being a view of it. The sheet tiles a fetched batch into one image so every candidate
  can be LOOKED AT, which is the standing rule and does not otherwise scale past a handful.
  · **A BYTE FLOOR IS NOT A DOWNLOAD TEST, AND AT 800 BYTES THE SHEET DROPPED THE SIMPLEST PICTURES**
    (Sep 2026, found on a flags batch). The floor was there to reject a 200-status error document, which
    is the right thing to reject — but a plain tricolour rendered at sheet width is 640–750 bytes of PNG,
    so four flags came back complete and were thrown away, and **a missing cell reads as a failed fetch
    rather than as a file that is perfectly fine**. It asks what the bytes ARE now: an image's magic
    number is four bytes and an HTML page has none, so a recognisable picture is accepted at any size and
    anything else still has to clear the floor. **A tool that fails on the easy half of its input is
    worse than one that fails loudly**, since the answer looks like a sourcing problem.
  · **A PINNED `file` IS WHAT A REVIEW PRODUCES.** The searches find a subject's pictures and cannot
    judge one, and no scoring rule turns a landmark's visitor centre into a photograph of the landmark.
    A pinned file still goes through `fileInfo` and `licenceOK`, so it can never smuggle in a non-free or
    undersized picture — **it is the SUBJECT that is asserted by hand, never the licence.**
  · **THE SKIP PATTERNS CARRY NO LEADING WORD BOUNDARY, AND THAT IS THE WHOLE OF WHY THEY WORK.**
    Commons runs words together — `Chesapeakelandsat.jpeg` is a false-colour Landsat scene and
    `\blandsat\b` matches nothing in it. `sentinel-\d` keeps its hyphen, since Sentinel Peak is a real
    Tucson landmark a card may legitimately want. **`Txu-…` and `…pclmaps…` are the University of Texas
    map library's scans**: they are enormous, so they win any largest-file tie-break, and neither says
    "map" anywhere in its name.
  · **THE CREDIT ENDS IN ITS URL, AFTER A FULL STOP, NEVER IN BRACKETS.** A Commons file name is full of
    parentheses, so a URL wrapped in another pair ends on `))`.
    **BOTH SHAPES ARE LINKS SINCE SEP 2026** (on request). `mediaCreditHTML` tested `/^https?:/` against
    the WHOLE string, so a bare URL became a link and this house form was escaped end to end with its
    address dead text — measured over the cards and the glossary, **1,817 credits are a bare URL and
    1,309 are the prose form**. **It is NOT `SRC_URL_RX`, and that is the whole difficulty**: the
    citation pattern stops at a bracket, deliberately, since a citation's address is percent-encoded —
    but 149 of these credits carry one, and matching with that pattern truncates the address and hands
    the reader a 404. The match runs to the next space and is trimmed from the right: sentence
    punctuation first, then a closing bracket ONLY where the address carries no opening one to match it,
    which is the four credits that write the address inside brackets mid-sentence and the only way to
    tell those from the 149.
  · **A SMALL STATE CAPITAL HAS NO SKYLINE, AND THE HONEST ANSWER IS ITS MAIN STREET.** Commons has no
    wide view of a town of a few thousand people, and what it offers instead is a 19th-century bird's-eye
    LITHOGRAPH — a drawing of a town that no longer looks like that, which on a card is worse than no
    picture. Those ship a downtown streetscape with a `desc` that says so rather than "seen from a
    distance".
  · **📖 `docs/geography-card-plan.md` — READ BEFORE OPENING A PICTURE BATCH ON A GEOGRAPHY COLLECTION.**
    The pass's own record, moved out of here: the New York photograph a search returned for Phoenix, the
    41 of 158 pictures that had to be pinned by hand, the four wrong pictures the first contact sheet
    caught and the two that got through to Inner Mongolia and Qinghai, and the six capitals with no wide
    view at all.
- `fetch-countries.js` — standalone Node helper (run manually, resumable) that fetches the 5-sentence
  Wikipedia summaries into `countries.js` for every clickable name. Re-run after adding timeline eras so
  their new territories get descriptions. Not loaded by the site.
- `fetch-stats.js` — standalone Node helper that fetches present-day Population/Area/GDP/GDP-per-capita
  from Wikidata (matched to `world.js` by ISO code) into `country-stats.js`. Not loaded by the site.

## How the app is wired

- **Routing:** `location.hash` → the `PAGES` map (home, decks/library, study, map/atlas, account,
  settings, challenge, chrono, admin — and a dozen more; **read the `valid` list rather than this
  parenthesis**, which has been illustrative rather than complete since the games and the reader's own
  record pages arrived). `render()` clears `#view` and calls the current page fn.
  It also calls **`setPageMeta(current.name)`**, which sets `document.title` and the
  description / `og:` / `twitter:` meta from the **`PAGE_META`** table (route → `[title, description]`,
  run through `t()` so it localises where a translation exists, English otherwise). Add a route → add its
  `PAGE_META` row, or it inherits the home page's title. `index.html` carries the home-page values as the
  static baseline because most link-preview crawlers don't execute JS — **keep the two in step.**
  `render()` also **detaches the outgoing page's keyboard handler** (`detachKeys`). `attachKeys` already
  detached the previous one, so two pages could never both be listening — but a page with no shortcuts of its
  own attaches nothing, and the last handler stayed live over it: pressing Space on the Library after a study
  session ran that session's `showAnswer()` against a page that no longer existed. It mutated a detached tree,
  so nothing looked wrong and nothing was reported (found when the page ghost below stopped ids resolving in
  the dead copy). A page that wants keys re-attaches when its own render runs, which is after this.
- **A REPAINT IS NOT A NAVIGATION** (`renderInPlace` / `_renderQuiet` / `.page-quiet`, Aug 2026, on a bug
  report: "each time a new active deck is downloaded, the page refreshes"). `render()` is written for a
  navigation — it **scrolls to the top and plays the page's entrance animation** — and several things
  rebuild the page the reader is standing on; from the reader's side those two flourishes ARE the refresh.
  `renderInPlace()` is the same render with both off: no page ghost, no scroll, and `.page-quiet`, which is
  one stylesheet line killing the page's entrance, its blocks' stagger and the deck rows' own entrance.
  **It changes nothing else** — the fold state and the drag order already survive a repaint. Three things:
  it is **the CALLER'S call and never a default** (the Studio's own import genuinely is a navigation-sized
  change, so `uImportDone(r, quiet)` takes the flag rather than guessing); the class goes on the PAGE
  element rather than the body, like `.page-next`, so it dies with the page; and `_renderQuiet` is cleared
  in a `finally`, or a page function that throws would leave every later navigation silent.
- **`touch-action:pan-y pinch-zoom` on `body`, `.stage`, `#view` AND `.page` is what makes EVERY horizontal
  swipe on the site possible** (styles.css). Without it none of them worked on a real device — not the
  chapter swipe and not the page swipe, which had been broken since the day it shipped. Under the default
  `auto` the browser hands the touch to its scroll machinery the moment it passes the slop and fires
  **`pointercancel`**: `pointerup` never arrives, and both handlers measure the gesture at `pointerup`.
  `pan-y` says this box scrolls vertically and nothing else, so a horizontal drag is nobody's scroll and the
  pointer stream survives; `pinch-zoom` keeps the reader able to zoom, which bare `pan-y` takes away.
  **Nested horizontal scrollers are unaffected** (measured, not assumed): the intersection deciding a pan
  stops at the element that will scroll.
  **IT HAS TO BE ON THE PAGE'S ANCESTORS TOO, and it was on `.page` alone for a fortnight**: a short page
  leaves the bottom of the screen covered by `.stage`'s padding and then by `body`, so a finger landing
  there met the default `auto`. **The gesture worked or did not depending on WHERE it began**, which reads
  as unreliability rather than as a rule with a hole in it.
  **It was invisible to the tests, and that is the part to keep in mind when writing more of them**: a
  synthesised `PointerEvent` bypasses the browser's gesture arbitration entirely and completes every time,
  so every swipe assertion passed throughout. `test-layout.js` and `test-library.js` now drive one swipe
  each through **real CDP touch input** beside the synthetic ones, which stay — they are what pins the
  classification precisely.
- **SWIPE BETWEEN PAGES ON A PHONE** (`wirePageSwipe` / `SWIPE_ORDER` / `.page-next`/`.page-prev`). A
  horizontal swipe moves between `home → library → account → settings`, and the outgoing page leaves the way
  the finger came from.
  · **THE ORDER IS THE TAB BAR'S, MINUS THE ATLAS — that is the whole rule**, and `test-layout.js` asserts
    the two against each other rather than against a list, so a tab added later fails on the rule and not on
    a stale copy of it. The ATLAS is out because a drag there rotates the globe. **COLLECTIONS was in the
    order for a fortnight and came OUT on request**: the swipe was landing readers on a page the bar cannot
    reach, with nothing lit to say where they were.
  · **It is a full CROSS-SLIDE** — both halves travel a whole page width, exactly adjacent plus a 24px
    gutter, at ONE duration and ONE easing, which is what makes it read as a single sheet moving. **No
    opacity at all.** It is only possible because both pages exist for those 340ms, which is why the height
    guard in `makePageGhost` is skipped for a swipe while the element-count guard stays.
  · **`clipStageFor` is what stops a page a whole screen wide from overflowing the document.** It is on the
    STAGE rather than `#view`; it is **`overflow-x` alone, never the shorthand and never `hidden`**, since
    `overflow-x:clip` beside an untouched `overflow-y:visible` is the one pairing that clips without making
    a scroll container; and it is a body class on a timer rather than a `:has()` rule keyed off the ghost,
    because the incoming page slides whether or not a ghost was made.
  · **The guards are the whole of the difficulty, because a false positive TAKES A PAGE AWAY.** Touch only;
    never out of a horizontal scroller, walked up the ancestor chain by MEASURING rather than by listing
    classes; never while an overlay is up, on a form control, or while `body.grading`. Generous on distance,
    strict on angle — a diagonal is a scroll that wandered.
  · The direction class is set on the PAGE ELEMENT, so it dies with that page.
- **PAGE TRANSITIONS.** `.page` has always faded IN; the missing half was the exit. **`render()` is
  synchronous and has to stay so** — several callers query the DOM the moment it returns, which rules out
  `startViewTransition` — so the outgoing page is not held back but LIFTED OUT: `makePageGhost()` lays a
  copy over the stage and leaves it to fade while the new page renders underneath.
  · **It is a CLONE, not the element itself**, so anything still holding a reference to the outgoing page
    keeps the original, detached, behaving exactly as before.
  · **The clone is stripped of every `id` and every control `name`.** For a quarter of a second the dead
    page is still IN the document: an `id` would let a `getElementById()` in the new page's wiring pick up
    the dead copy, and a `name` is worse — a radio group is scoped to the DOCUMENT when its inputs are not
    in a form, so the ghost's radios and the new page's were one group, and inserting the new checked radio
    silently unchecked the ghost's, making a click that had just landed read back as never having happened.
  · **Three exclusions**: reduced motion; the ATLAS in both directions; and the editor, where a repaint per
    keystroke is routine. The home page's ornamental globe is deliberately NOT excluded.
  · The stylesheet's MOTION block adds a staggered entrance for a page's top-level blocks (`sectIn`), an
    entrance for the overlays, and press feedback. Everything there is an animation or a transition, so the
    global reduced-motion killswitch covers it — the one thing it cannot reach is a `both`-filled
    animation's DELAY, which is zeroed explicitly.
- **THE LIBRARY — whole books, read on the site** (`PAGES.library` at `#library`, `PAGES.book` at
  `#book/<id>`, the `THE LIBRARY` block in app.js). A reading room beside the flashcards. **The page
  that used to be called the Library is now Collections** — its route and hash are untouched
  (`#decks`); only the label changed. Two pages called Library is how a reader lands on the wrong one.
  · **WHAT MAY BE SHELVED, and it is the only content rule.** Folio serves the text itself, so a book
    goes up only where the copyright has **expired**. For a classical author the trap is that the
    original and the TRANSLATION are separate works. Each book's `rights` states the grounds AND any
    LIMIT (a translation clear in the US on the pre-1929 rule may run to 2042 where the term is life
    plus seventy), and **the book's own page prints it** — the reasoning is shown to the reader.
    **Claim less, and say on the page what cannot be said.**
  · **`BOOKS` is EAGER and the text is LAZY.** The registry holds a tile's worth of metadata so the
    shelf can paint without fetching a word; `BOOK_TEXT` fills from the lazy bundle only when a book
    is opened. Guarded by `test-library.js` watching the request log — a book on the eager path makes
    the site slower for every visitor and the only symptom is a slower site.
  · **The reader's place is the point of the feature** (`S.reading[bookId] = { ch, y, at }`, in
    `defaultState` + `PROGRESS_FIELDS`, so it syncs). `ch` is the chapter **number, not an index** (a
    book gains chapters); `y` is a **fraction of the chapter's own height**, not a pixel offset (text
    size, rotation and width all change pixels). A deliberate move to another chapter starts at the
    top; only a RESUME restores a depth.
  · **The two columns pair on SECTION NUMBERS, never on paragraph order** — see the `<id>.<lang>.js`
    bullet. A row whose other side is empty is still DRAWN; closing the gap would sit each column
    beside a passage it is not.
  · **`linkProperNounsOnly` — a book links only what the prose CAPITALISES.** Run unrestricted over
    Roman philosophy the glossary links `genus`, `epoch`, `iron` and `bronze`, which mean something
    else there. Books-only: a card's background should keep linking `knapping`.
  · **The notes are the site's own footnote apparatus** (`bookNotesHTML` emits `.src-note` /
    `.src-item`, so `wireFootnotes` numbers them), rendered OPEN, and NOT `sourcesHTML` — that carries
    caps written for a card and would truncate a translator's note.
  · **The marker's ink is VECTOR here** (`BOOK_INK_KEY` / `inkRecord` / `inkReplay`), where a card's
    is a raster canvas that cannot be saved; the canvas is **the size of the SCREEN, not the
    chapter**, and a point is a **fraction of the chapter panel**. **Highlights are CHARACTER
    RANGES** in the chapter's own prose, so they stay on their sentence at any width.
  · **A CARD CAN QUOTE THE BOOK IT CITES** (`card.quote` = `{ book, n, text, cite }`, `cardQuote` /
    `cardQuoteHTML` / `.card-quote` / `.cq-go`; `#book/<id>/<n>`. Aug 2026, on request). Five things.
    **THE PASSAGE IS AUTHORED, NEVER EXTRACTED** — a card cites a whole letter or chapter and choosing the
    sentences that bear on its subject is the editorial act the citation apparatus exists for; a machine
    picking them would be quoting at random and attributing it to a translator. **`n` IS THE BOOK'S OWN
    SECTION NUMBER**, the unit `S.reading[id].ch` already records and the one the two columns pair on, so
    nothing new had to be addressed — compared as a STRING, since a section number need not be an integer.
    **IT SITS AT THE BLOCK BREAK**, which is already where sentence 5 ends: every abstract is two blocks
    of five split by ` <br><br> ` (all 666 carry exactly one), so `buildBack` SPLITS on that rather than
    counting sentences, and an abstract without one puts the quotation after the prose rather than
    dropping it. **THE SECTION FRAGMENT IS WRITTEN ONLY WHEN ASKED FOR**, so every `#book/<id>` link ever
    shared still resolves to exactly what it did; an ADDRESSED section opens at the TOP even when it is
    the chapter the reader left, which is the deliberate-move rule above. **AND `add-card.js` CHECKS THE
    REFERENCE AGAINST THE ACTUAL SHELF** — the book against app.js's own `BOOKS` registry and the section
    against the generated `books/<id>.js` — because the renderer's own guard renders NOTHING, and a silent
    blank is exactly what an author cannot see. Guarded by `.claude/test-card-quote.js`.
    **SINCE 2026-11-14 THE BUTTON IS A BOOK ICON BESIDE THE TWO ATTRIBUTION LINES** (aria-label and title "Read it in the
    Library") **AND IT OPENS THE PARAGRAPH**: the reader finds the paragraph the quotation stands in (`bookSeek` →
    `bookParaFind` over `bookParaTexts`, words folded by `bookParaNorm`), writes it into the address as `#book/<id>/<n>/<p>`
    and marks it (`.bk-target`; with the original beside it, every row piece of that paragraph); 1330 of 1330 quotations
    resolved when it was written. **AND A WAY BACK**: `bookHold` (the study record captured before routing) draws the
    "Back to card" pill (`.bk-tocard`, on <body>, removed by every route()), which resumes the session on the same card.
  · **A BOOK SAYS HOW MANY PEOPLE HAVE READ IT** (`book_stats` + `bump_book_read`, **schema section 16**;
    `bookStatsLoad` / `bookReads` / `bookReadMaybeCount` / `BOOK_READ_MIN` / `.bk-tile-reads`; Sep 2026,
    on request). The third pooled counter after the card difficulties and the daily games, and it exists
    for their reason: `progress` is readable only by its owner and their accepted friends, so nothing can
    count across readers — the figure has nowhere to live but a table joined to nobody.
    **A READ IS A READER, NOT AN OPENING**: counted once per book per reader, the first time they have
    spent `BOOK_READ_MIN` (a minute) actually reading it, with the fact recorded in their OWN synced
    progress (`S.reading[id].cnt`) so a second device does not count twice and a glance does not count at
    all. Counting every open would make the number a measure of browsing while the word says "read".
    **OFF ON A DEV ORIGIN and LATCHING OFF ON A 404**, like both siblings — and **nothing is drawn at
    all** until a figure is known, since a shelf of books each claiming "0 reads" would be a statement
    about the books rather than about the database. ⚠ **A TEST CANNOT EXERCISE THIS FROM `file://` OR
    `127.0.0.1`**: `isDevOrigin()` covers both, so the live path only runs when the site is served from
    something else — fulfil the real files from a fake https host.
    The shelf paints WITHOUT the figures and is repainted IN PLACE when they land, never through
    `render()`, which would take the reader's search and scroll with it.
  · **📖 `docs/library-feature.md` — READ BEFORE TOUCHING THE LIBRARY.** The shelf, the sort and
    search, the favourites, the chapter bar and its slide, the front matter, the bilingual reading and
    its gestures, the ink and highlights, and the per-book licence reasoning in full.
- **PAGES.glossary — the terms this reader has discovered** (`#glossary`, Aug 2026, on request), reached from the
  account page's "Glossary terms opened" meter, which is a `.ex-meter-link` button carrying `data-exgo`.
  `glossSeen` was already a permanent register and was only ever COUNTED; this is the list behind the number.
  Filtered to terms that STILL EXIST (as `glossSeenCount` is — a term retired since it was read would open a
  popup onto nothing) and to curated terms (a deck's are not part of what the meter measures). **The
  undiscovered terms are deliberately NOT listed beside them** — it is a record of reading, not a checklist.
  `setActiveTab` maps this route to `account`, so the tab bar stays lit under a page that is plainly part of
  "your record"; the meter is a link only on your OWN account (`prog === S`), never on a friend's.
  **It SORTS four ways** (`GLOSS_SORTS`, Aug 2026, on request: "by alphabet and date of discovery") — newest
  first stays the default, since the term just met is the one a reader came here about. Two things about it.
  The choice lives in a **module-level `glossSort`, not in `S`**: it is a way of looking at a list rather than
  a preference about Folio, the same call `renderDeckStats` makes about its own picker, so it survives
  navigating away and back and resets on reload. And the filter and the picker share **ONE `repaint()`** —
  the obvious implementation gives each its own handler rebuilding from the full set, which silently throws
  away a filter the reader has typed the moment they re-sort. Alphabetical uses `localeCompare` so an
  accented head word files where a reader expects it, and both date sorts fall back to the title so a
  restored session (which opens several popups in the same millisecond) has a stable order.
- **A STUDY SESSION SURVIVES A RELOAD (Aug 2026, on request).** `study` was not a restorable route: its hash said
  only "study", it was not in `valid`, and the whole session lived in a closure — so a refresh mid-card landed the
  reader on the home page with the card gone. **`STUDY_KEY` (`folio_study_v1`, sessionStorage)** now records
  `{ scope, queue, id, qi, rev, studied }`, written by `renderCard` and by `showAnswer`; boot and `hashchange` read
  it back and pass it to `PAGES.study` as `params.resume`.
  · It holds the **QUEUE**, not just the card: the schedule alone cannot say where a requeued learning step was
    sitting, and the reader was part-way through that order rather than a freshly built one.
  · **sessionStorage**, with the same trade and for the same reason as the gloss popups — an F5 or a dev-server
    live-reload in the same tab restores the session, a tab or browser CLOSE forgets it, so a cold start can never
    resurrect yesterday's queue. A `#study` address with no record simply goes home, which is also what a pasted
    link does.
  · **`route()` clears the record whenever `name !== "study"`** — one choke point, so no page has to tidy up after
    itself, and a language switch (which repaints through `render()`, not `route()`) leaves it alone.
    `renderComplete` clears it too, or a reload from the completion screen would resurrect an empty queue.
  · The `hashchange` branch for `study` must come BEFORE the generic `valid.includes(hh)` one, which would call
    `route("study")` with no scope.
  · **AND THE EDITOR OFFERS A WAY BACK INTO IT** (`studyHold` / the `#adminToStudy` button / `.admin-tostudy`,
    Aug 2026, on request). Pressing Edit on a study card routes to the admin area, which is a navigation, so
    `route()`'s own choke point clears the session — correctly, since every other way of leaving a session
    means leaving it. The Edit button therefore CAPTURES the record first (`showAdminEditBtn`, into a
    module-level `studyHold`), and the editor draws a "Back to studying" button that puts it back and routes
    to `study` with `resume`. Two things follow. **It is a module-level variable rather than a second
    storage key**: a held session must not survive a reload, since the reader would meet a Back button for a
    session the editor no longer knows anything about. And **`clearStudySession()` is the one function every
    caller goes through** — `route()`, `renderComplete` and the hold's own consumer — so there is one place
    that knows what clearing means.
  · **A SUSPENDED NEW CARD NO LONGER COSTS THE DAY ONE** (`refillAfterSuspend(oldId)`, Aug 2026, on request).
    Suspending is the reader saying *not this card*, and the day's allowance had already been spent on it —
    so a reader who suspended five cards got a session of nothing, with the banner still claiming five new.
    The queue is topped back up from the same entry's own unseen cards, skipping anything already in it,
    already seen or suspended. It refills only where the suspended card was NEW: a suspended REVIEW card is
    work the day genuinely no longer has, and manufacturing a replacement for it would deal a card the
    schedule did not choose.
- **A card's PHRASING is state, and the reader can step through it** (`qIdx` in `PAGES.study`, the `.q-cycle`
  chevrons beside the Question label — Aug 2026, on request). Every card carries three ways of asking the same
  thing and which one you met used to be a coin toss per render, with no appeal and nothing surviving a reload.
  `qIdx` is `null` for "not chosen yet"; `renderCard` picks one (at random, or the Card-of-the-day tile's own
  date-seeded choice), and **every move to another card sets it back to null** — `doGrade`, `suspendCurrent` and
  `undoGrade` all do — so a phrasing belongs to the card on screen and never leaks onto the next one. The chevrons
  swap the question **in place** rather than re-rendering, because the answer may already be showing and a reader
  comparing two wordings has not asked for it to be taken away; `c` is a copy whenever there is a pool, so updating
  `c.question` keeps read-aloud and `gradeCloze` on the words that are actually on screen.
- **Lazy data bundles:** `DATA_BUNDLES` + `ensureData(name)` / `dataReady(name)` / `whenIdle(fn)` (defined
  just above the ROUTER block). See the table in the File map for what's in each bundle. `ensureData`
  resolves `true`/`false` and **never rejects**, so a fire-and-forget caller can't raise an unhandled
  rejection; a failed bundle is retried on the next call. Consumers:
  · **`PAGES.map`** holds a `.data-loading` placard until `world` + `atlas` land, then re-renders (`render()`
    re-invokes the *current* page, so this covers `PAGES.findit` too). **It is the one placard with a
    PROGRESS BAR** — see the next paragraph.
  · ~~**`startMiniGlobe`** (home)~~ — **deleted with the home page's discovery row** (see `PAGES.home`),
    so nothing on the home page fetches `world` any more. Its shape is still the one to copy for an
    ornament that must not delay first paint: fetch at IDLE, skip entirely under
    `navigator.connection.saveData`, and stop on `root.isConnected`.
  · **Settings' home-location picker** holds just the current home until `world` arrives, then fills.
  · **`loadLangData`** pulls `uiI18n` + `glossI18n` whenever the language isn't English.
  **THE LOAD BAR COUNTS FILES, NOT BYTES** (`dlBarHTML(names)` / `wireDlBar(host, names)` / `_bundleWatch`
  / `bundleFileCount` / `bundleDoneCount` / `watchBundles`, beside `ensureData`; `.dl-bar` in styles.css).
  `ensureData` counts each file as it settles — **whichever way it settles**, so a bar cannot stall on a
  failed bundle whose caller is about to paint a failure state — and notifies whatever is watching that
  bundle. Three decisions. **Bytes are impossible here and that is a CSP fact rather than an omission**:
  reading a download's progress means `fetch()` plus running the text yourself, i.e. an inline script, and
  `script-src 'self'` holds only because there are no inline scripts (see `_headers`). **A bar is
  DETERMINATE or it is nothing**: `dlBarHTML` returns `""` below two files, so a single-file bundle (a
  book, `usstates`) keeps its spinner rather than showing a bar that jumps 0 → 100 and has told the reader
  nothing. **And the fill TRANSITIONS its width**, so the global reduced-motion killswitch already lands
  it on its true value with no rule of its own; `wireDlBar` takes itself off the watch list when its bar
  leaves the document, the self-stopping shape `startMiniGlobe` uses.
  **NO COMMITTED SUITE GUARDS IT, and that is worth knowing before trusting it**: the bar lives on the
  Atlas's own load screen, which is gone within a second or two of the page opening, so a browser test
  would be racing the thing it measures. **Instrument the bundles and read the steps off a live run**
  after touching `ensureData`'s counting.
  **A bundle's `after` hook re-establishes what boot would have done had the file been present** — this is
  the part that bites. `timeline.js` assigns `window.TIMELINE` over the empty array `applyAdminEdits()` left
  at boot, so the atlas hook re-applies `ADMIN_EDITS.timeline` on top or **the admin's working era set is
  silently lost**; a gloss language file arrives after `PRISTINE_GLOSS_I18N` was snapshotted empty, so its hook
  (`glossI18nIngest`) re-seeds that baseline (revert/undo compare against it) and re-applies the `glossaryI18n`
  deltas. Because those files are **per language** the hook runs once per language and the baseline accumulates —
  and it drains a QUEUE (`window.GLOSSARY_I18N_IN`), not a single slot, so two languages whose scripts land before
  either hook both get seeded. **Any new lazy file whose global is read at boot needs the same treatment.**
  **📖 `docs/eager-path.md` — READ BEFORE CHANGING `ensureData`'s COUNTING OR A BUNDLE'S `after` HOOK.**
  The request the load bar came from and the twelve steps measured off a live Atlas run.
- **PWA:** `manifest.json` (installable, `icon.svg` + `icon-maskable.svg`) and **`sw.js`**, registered by
  app.js on `load`. **Never registered on a dev origin** (`isDevOrigin()` — same guard, and same reason, as
  the cloud content overrides): a file-watching dev server's live-reload against a caching worker serves
  files you have already fixed. **Test the PWA on the deployed site, not localhost.** Strategy: navigations
  are network-first (a deploy is picked up at once, and the app still opens offline); same-origin
  JS/CSS/JSON/images are stale-while-revalidate, so **content files land one reload late** — the deliberate
  trade for instant loads. Live admin edits are unaffected (they arrive through the Supabase
  `content_overrides` overlay at runtime, not through these files). The multi-MB lazy bundles are **not**
  precached — that would undo the split; they enter the cache when a page actually asks for them, so one
  Atlas visit makes it available offline. Bump `VERSION` in sw.js to invalidate everything.
  **Two caches outlive a VERSION bump (Nov 2026)**: `folio-offline` (a collection's "Available offline" switch on
  its info sheet — `offlineSave` / `offlineRemove` / `OFFLINE_CACHE`; its data-extra files, `glossary-extra.js`
  and the shell read off `index.html`; the register `folio.offline.v1` is device-local localStorage) and
  `folio-reminder` (the study-reminder snapshot `remindWrite` leaves for sw.js's `periodicsync` /
  `remindCheck`; Settings → Study, `remindCfg`, `remindPlatform`; no push server, nothing sent). sw.js's
  `KEEP` and the home page's refresh button both spare them by name. To test the worker off a dev origin,
  route a fake `https://` origin to the files with Playwright's `context.route` (needs
  `PW_EXPERIMENTAL_SERVICE_WORKER_NETWORK_EVENTS=1`) and launch `channel: "chromium"` for notifications.
- **State:** `localStorage["folio_v1"]` holds settings and spaced-repetition scheduling.
- **RESET PROGRESS CLEARS PROGRESS, AND NOTHING ELSE** (`resetProgress` / `RESET_KEEPS`, beside
  `applyProgress`/`emptyProgress`; Settings → Danger zone. Aug 2026, on a bug report). It was
  `S = defaultState()`, which is not a progress reset but a **factory reset of the whole save**: it took the
  theme, the light/dark and follow-the-system settings, the text size, the language, the day boundary, the
  sound and narrator settings, the Atlas home location, the book sort — and **the decks the reader had
  added**, which is what they noticed. It also threw away `_supaTs` and `_supaOwner`, the device-local sync
  baseline and the record of whose progress this is.
  **A control is allowed to be destructive; it is not allowed to be destructive in ways its own words do not
  describe** — and this one has "cannot be undone" written on it, so the loss is found afterwards. The
  dialog names the study history, the streak and the badges, so those go, and the **artefacts and chests**
  with them (they are what a level buys, and forty of them beside a level 1 badge is the odder outcome).
  **`RESET_KEEPS` is what was never study history**: `active` and `deckOpts` (WHICH decks you study and what
  your daily limits are is a choice, and the one thing a reader cannot easily rebuild), and `reading` /
  `bookFavs` (the Library is not the flashcards — losing your place in a 124-letter book because you reset a
  card schedule is a surprise nothing warned you about). `settings` and `user` are outside PROGRESS_FIELDS
  entirely and are simply not touched; `user.joined` matters because the heatmap starts from it.
  It resets **field by field rather than replacing the object**, so a PROGRESS_FIELD added later is reset by
  default and has to be NAMED to survive — the safe direction for a control like this. The row's own
  description and the confirmation both say what is kept. Guarded by `.claude/test-reset.js`.
- **…AND ONE DECK'S PROGRESS CAN BE RESET ON ITS OWN** (`resetEntryProgress(id)`, declared directly after
  `RESET_KEEPS`; the **Reset progress** row on a deck's long-press sheet. Sep 2026, on request). Settings →
  Danger zone is all or nothing, so a reader who wanted to start one deck again had to throw away every
  other deck with it. Four things.
  **IT IS DEFINED BESIDE `resetProgress`, NOT BESIDE THE SHEET**, because the two answer one question at
  two scales and a rule about what "progress" means must not exist in two places able to disagree — this
  is that rule restricted to `entryCardIds(id)`.
  **WHAT IT TAKES IS THE SCHEDULE AND THE HISTORY**: `S.cards` and `S.buried` for those ids, their rows in
  `S.revlog`, any `S.confused` pair naming one of them, and the entry's own `S.orderPicked` /
  `S.deckDay`. **WHAT IT LEAVES IS ANNOTATION AND CHOICE**: the reader's flags, their suspensions, the
  deck's own options and its place in the list — `RESET_KEEPS`'s distinction one level down.
  **THE LEVEL GOES DOWN AND THE CONFIRMATION SAYS SO.** Folio's XP is `Object.keys(S.cards).length`, so
  forgetting a deck of 200 cards costs real levels; the dialog names the card count and, when it moves,
  the level it will leave the reader on. A chest already opened is not taken back — `checkAchievements`
  only ever adds, and the artefact is the reader's.
  **IT BUSTS `uCacheBust()` AND RE-RENDERS**, since the piles, the bars and the banner are all derived
  from the records it has just deleted. The row is drawn only when the deck HAS studied cards, and it sits
  immediately before Remove: both are destructive, and Remove stays last because it is the one that takes
  the deck off the list. **`test-review-decks.js` pins both sheet row lists EXACTLY**, so this row is in
  that assertion rather than trusted.
- **…and `S.settings.newPerDay` gained the back-fill every setting beside it already had** (same batch).
  `load()` shallow-merges, so a stored `settings` replaces the default object wholesale, and
  `deckLimits`/`reviewLimits` read `S.settings.newPerDay` with **no fallback of their own** — so a save old
  enough to lack the key (it predates every other back-fill line) gives `newPerDay: undefined`, which runs
  as NaN through `deckNewRemaining` into a `slice(0, NaN)` that returns nothing. **The review then offers no
  new cards, ever, with no error and no zero to explain it**: the banner just says the day is done, for
  good. Found by seeding a partial settings object for `test-reset.js` — which is exactly the shape an old
  save has. **When a reader in `S.settings` has no default of its own, it needs a back-fill line.**
- **Admin edits:** `localStorage["folio_admin_v1"]` stores edits as *deltas*, applied at startup
  by mutating the in-memory globals (`CARD_BY_ID`, `window.GLOSSARY`, the collection tree). **The editing language
  IS the site language** (the top-right switcher; there is NO in-editor language picker — it was replaced on request):
  with the site in EN the card editor edits the base fields via `setCardEdit`; any other site language shows ONLY the
  5 translated fields (question, answer, answerDate, abstract, answerText; Arabic gets `dir="rtl"`) editing
  `card.i18n[lang]` via `setCardI18nEdit`, which REPLACES the card's `i18n` with a deep copy (never mutate in place —
  `PRISTINE_CARDS` shares the object) and stores the whole copy as an `i18n` delta (`applyAdminEdits` re-applies it
  via `Object.assign`; `serializeCardData` bakes `c.i18n` as-is; `revertCard` restores `p.i18n`). **The glossary
  editor follows the same rule**: non-EN site language edits that language's description translation
  (`setGlossI18nEdit` → a **per-(slug, language)** `glossaryI18n` delta **LAYERED** over the shipped text by
  `glossI18nMerged`/`glossI18nApply` — `null` is a cleared translation, and typing the shipped text back clears the
  delta. It must stay per-language rather than a whole lang-map: the gloss files are lazy and per-language, so a
  whole-map delta would hold only the languages loaded when the admin typed and would wipe the rest on the next
  load. Baked to `i18n/gloss-<lang>.js` by `serializeGlossaryI18n(lang)`, one file per edited language and **only
  for languages whose file is loaded** (`editedGlossI18nLangs`) — writing an unloaded one would truncate the shipped
  file to just the edited slugs — via auto-save / Save to project / `folioSave.files`;
  `PRISTINE_GLOSS_I18N` + `revertGloss` cover undo/revert); title/dates/aliases/tags stay EN-view-only. The editor
  previews render in the editing language. Gloss auto-linking stays EN-only. `setLang` itself
  calls `render()`, so the editor re-renders in the new language on switch — but note the picker now lives on
  the Settings page, so switching language means leaving the editor and coming back.
- **Card editor = single live card** (`.card-edit-single` in `adminRenderEditor`): no fields/preview split
  — ONE card-styled surface (`.admin-live-card`) whose question / answer / answerDate / abstract are
  `.ces-field` contenteditables, **double-click to edit in place** (blur locks again; every keystroke
  saves), with the formatting ribbon and a meta row above and a collapsible whole-card HTML source
  (`#cesSrcTa`) below. **`.af-src[hidden]{display:none}` is required** — the author `display:block` would
  defeat the hidden attribute and leave it permanently expanded. The picture or clip renders in **ONE
  media slot** (`#cesMediaSlot`), whose title / description / source fields (`#cesMediaMeta`) appear only
  once a URL is set — **`syncMediaMeta()` gates them on the GATE's staged src, not the store**. A card
  with neither shows an **editor-only** placeholder (`.ces-img-ph` — **deliberately NOT `.card-img`**, so
  the delegated viewer and the study page never see it). **traditional / hanzi / pinyin / translations /
  citation were REMOVED from the editor on request** (the data fields still exist and render on study
  cards). **The admin tree drags two ways**: dropping on a same-parent sibling REORDERS (insert-before,
  `reorderSiblings` — the Library follows this order); dropping on a node with a different parent MOVES
  INTO it. **The shipped data files are never rewritten by the app** — edits live in the override layer;
  **"Save to project"** (`adminExport`) and **"Auto-save: on"** (`adminAutosave`, pref
  `folio_autosave_v1`) write `data.js`/`glossary.js`/`timeline.js` through the File System Access API,
  **real Chrome over localhost only**. Because a file-watching dev server may **live-reload** the page
  after each auto-save, the editor **persists its position** to `localStorage["folio_admin_ui_v1"]`
  (`saveAdminUI`) and restores it on load (`restoreAdminUI`), so a reload lands you back on the card you
  were editing instead of the top of the deck.
  **📖 `docs/admin-editor.md` — READ BEFORE TOUCHING THE CARD EDITOR OR ITS AUTO-SAVE PATH.**
- **Admin undo (Ctrl/Cmd+Z on the editor page):** an overlay edit checkpoints its PRE-edit state (JSON) onto an in-memory
  `adminUndoStack` via `adminCheckpoint()`. Immediate/structural saves (`saveAdminEdits`, e.g. create/delete/rename/move) checkpoint
  directly; debounced field-typing (`queueAdminSave`) checkpoints at the **LEADING edge** of a burst and the debounce fire only
  advances the baseline via `writeAdminEdits` (no 2nd entry) — so a Ctrl+Z **mid-burst** (before the 350ms save) still reverts the
  in-flight edit, and a structural action that interrupts a pending burst doesn't collapse the two into one undo (both were fixed
  after a review flagged them). Bursts collapse into one entry; capped 100; session-only, not persisted. A global keydown handler
  fires `adminUndo()` **only when `current.name === "admin"` and focus is NOT in an input/textarea/contenteditable** (so the
  browser's native typing-undo is preserved inside fields).
  `adminUndo` pops a snapshot and `reapplyAdminOverlay` reconstructs state exactly as a fresh load would: reset the in-place-mutated
  globals to their shipped base (`glossaryResetToPristine()` from `PRISTINE_GLOSS*`; rebuild `CARDS`/`CARD_BY_ID` from `PRISTINE_CARDS`
  restricted to `BASE_CARD_IDS`), install the snapshot as `ADMIN_EDITS`, then `applyAdminEdits()` (which rebuilds the tree from
  `SHIPPED_NODES` and re-applies all deltas). Guarded by `_adminUndoing` (so the undo's own save doesn't re-checkpoint) and
  `_adminUndoReady` (false until boot, so the load-time overlay cleanup isn't captured). Known limitation: undoing a **first
  timeline-era edit** (`ADMIN_EDITS.timeline` array→null) doesn't reset the in-memory `window.TIMELINE` (a deep snapshot would cost
  MBs) — the overlay reverts, so it self-heals on reload; timeline eras are edited on the map page anyway, out of this handler's scope.
- **The phone's gloss window is CENTRED, the WHOLE of it drags, and the page behind it goes soft**
  (`.gloss-win.gloss-sheet` / `makeGlossSheetDraggable` / `glossScrim` / `wireGlossDoubleTap`). It was a
  bottom sheet for months; a definition met mid-sentence belongs in the middle of the screen, where the
  reader's eye already is. What a centred window loses is the sheet's implicit "there is a page behind
  me", so it can be HELD and dragged UP AND DOWN to uncover the sentence the term came from. **Vertical
  only**, deliberately: the window is as wide as the screen allows, so there is nothing to uncover
  sideways and a horizontal drag would fight the page-swipe gesture. The offset is a custom property,
  **`--gs-dy`, riding INSIDE the `translate(-50%,-50%)`** rather than replacing it with a `top`, which
  would need the height measured on every move. **It is not remembered**: a new term always opens in the
  middle, so the offset lives on the element and dies with it.
  · **EVERY PART of the window is the handle**, not a bar — a window in the middle of the screen can want
    moving either way and which end falls under the thumb depends on where it currently is. The one
    exception is the DESCRIPTION when there is more of it than fits: that box scrolls, and **the choice is
    made at pointerdown** (`body.scrollHeight > body.clientHeight`) rather than arbitrated mid-gesture,
    because a gesture that changes its mind half way through is what reads as broken.
    `touch-action:none` on the window with **`pan-y` back on `.gloss-body`** is the CSS half of the same
    split; controls and `.ttip` are exempt through `GLOSS_NODRAG`.
  · **A DOUBLE TAP ANYWHERE ON THE SCREEN closes it** (`glossDoubleTap`) — the × is a 26px target in one
    corner of a window that fills most of the screen. Written on pointer events, not `dblclick`, which a
    phone may swallow for double-tap-to-zoom. Two guards: the taps must land close TOGETHER as well as
    close in time (`GLOSS_TAP_SLOP`), and an interactive target is exempt (`GLOSS_TAP_SKIP`). **The end of
    a drag is told from a tap by a one-shot flag** (`el._glossDragged`) that the drag sets and the tap
    handler clears — NOT by reading the `dragging` class, which is gone by the time the tap handler runs
    and which, if held for a frame instead, swallows the first real tap after every drag. **The window and
    the scrim keep SEPARATE pairs of taps** rather than sharing one counter, which is the same rule the
    slop expresses.
  · **The scrim is ONE element with `backdrop-filter`** (`#glossScrim`), never a `filter` over a list of
    the page's own containers: that list would need keeping in step with every fixed thing on the site,
    and a `filter` on an ancestor becomes the containing block for its `position:fixed` descendants —
    which would move the very bars it was blurring. It is raised **explicitly** in `openGlossWin` rather
    than through `syncGlossScrim`, the new window not yet being on `glossWins` at that point.
    **IT IS A MODAL**: at **z-index 9590 it is above every bar and control on the site**, so nothing has
    to be disabled by name and no list has to be maintained. `touch-action:none` goes with it. **A single
    tap on it still does nothing** — tapping outside has never dismissed a popup — and what makes the
    blocking bearable is the double tap above. **The blocking rides on `.on`, not on the base rule**,
    because the scrim is faded for 220ms after the popup is already gone, and a scrim still eating taps
    there would leave the page dead to the touch just after the reader closed the thing that made it so.
  It keeps the sheet's **permanent compositing layer** (`will-change:transform` + `backface-visibility`),
  and that is not decoration: it was the fix for a reported flicker where the sheet blinked out the
  instant its slide finished — the browser DISCARDING the layer it made for the transform animation and
  repainting a frame or two later. Declaring the promotion up front means the layer is never created and
  never thrown away. **Keep it on this one element** — a permanent layer is cheap once and expensive by
  the dozen, and the desktop popups fade rather than move.
  **📖 `docs/study-page.md` also carries this bullet's account, moved out of here.**
- **Gloss popups persist across reload:** the open glossary popups (`glossWins`, the draggable `.gloss-win` windows opened by
  clicking a `.ttip` term) are recorded to `sessionStorage["folio_gloss_open_v1"]` as `{ r: <route>, w: [{ k, l, t }] }` (owning page
  + term slug + left/top) by `persistGlossOpen()` on open / user-close / drag-end. **`sessionStorage` (not local)** so an F5 /
  dev-server live-reload in the same tab restores them, but a tab/browser **close** clears them (a cold restart won't resurrect stale
  popups). Boot captures the record **before** the first `render()` (whose `closeAllGloss()` clears the key) and `restoreGlossWins()`
  re-opens each at its saved position **after** the initial render — but **only if the record's route matches the booted page** (so a
  popup opened during study, which reloads to Home since `study` isn't a restorable hash, is dropped rather than orphaned over Home).
  Navigation still dismisses popups (`render()` → `closeAllGloss` also clears the key). Terms no longer in `window.GLOSSARY` are
  skipped; on mobile only the first saved popup is restored (single-sheet). `renderCard()` calls `closeAllGloss()` **before** its
  empty-queue early return so a last-card popup can't linger over the completion screen. `openGlossWin(key, triggerEl, pos)` takes an
  optional `pos` to place a restored window (vs `positionGlossBeside` for a fresh click).
- **Hierarchy terms:** collection → deck → subdeck. (An early refactor renamed these from the old
  deck/subdeck/sub-subdeck — don't reintroduce the old names.)
- **Cards** can belong to several decks at once (cross-listed by era/date) with shared progress,
  and are ordered chronologically.
- **XP / levels** (`levelFromXP` / `xpBarMarkup` in app.js): **XP = the number of distinct cards
  studied** (derived from `S.cards`; no separate persistence). Each level costs **`XP_PER_LEVEL × level`**
  more cards, and **`XP_PER_LEVEL` is 5** (bar starts at 0/5, then 0/10, 0/15, …). **Keep the step and the
  default allowance in step** — the number is a constant precisely so the two can be read against each
  other, and the two had come APART once. **Nothing migrates** for either: XP is derived from `S.cards` on
  every read, so an existing reader's level recomputes on the new curve, and `newPerDay` has been in
  `defaultState().settings` since the beginning, so every existing save carries its reader's own figure and
  only a first-time visitor meets the new one. Guarded by `test-card-types.js`, which slices `levelFromXP`
  out of app.js and walks every threshold through level 13.
  **THERE IS EXACTLY ONE LEVEL NOW, AND IT IS FOLIO'S** (`folioXP` = `Object.keys(S.cards).length`), shown
  on the **home Daily-study banner**. Collections had their own and it was removed on request, along with
  the per-script numerals that counted it — `COLLECTION_NUMERALS`, `numeralIn` and the five numeral
  functions (`cnNumeral` / `romanNumeral` / `greekNumeral` / `devanagariNumeral` / `cyrillicNumeral`) are
  **deleted**, as are their `.level-badge.zh` / `.num-*` rules, and so are `levelBadgeMarkup` and
  `.level-badge` / `.lb-num` / `.lb-lbl`. A collection banner carries a **subject icon** and a
  **studied/total bar** instead. *(The `COLLECTION_NUMERALS` paragraphs in `docs/*-card-plan.md` are
  historical: read them as a record of what each collection would have counted in, not as something to wire
  up.)* **What a level buys is an ARTEFACT CHEST** — see THE RELIQUARY. It used to cap how many decks the
  daily review would hold, which is the opposite of a reward, and that cap is gone.
  The level is spelled out **in words** by the banner's xp bar, which **runs in gold** (`.banner .xp-fill`
  + `.xp-lvl`), the Library's bars taking each collection's hue and the account's being indigo. Its
  "Level N" label is a DEEPER gold than the fill — `#C39A2E` on the card is only 3.6:1, too thin for 10px
  text — and the earned `.done`/`.won` fills override both with their own on-fill colour.
  **Each added deck row carries an `X/X studied` bar** (`adProg` in `PAGES.home` → `.prog.dk-prog`,
  animated by `animateProgs`). **THE BAR UNDERLINES THE ROW AT EVERY WIDTH**: an underline costs the line
  no width, where an inline track's length is paid for out of the deck's NAME, the one part of the row with
  no shorter form. The row is `position:relative; overflow:hidden`, which is what clips the track to the
  last row's rounded corners. **AND THE FOLD SURVIVES A RELOAD** (`adFoldMap` / `adFoldSet`,
  `localStorage["folio_ad_open_v1"]`): only an EXPLICIT choice is stored, so a row nobody has touched still
  takes its seeded default. **A FINISHED COLLECTION GOES GOLD** — `deckProgMarkup` and `adProg` both write
  `prog-done` on the BAR, and the stylesheet takes the NAME from there with `:has()`, so the two halves
  cannot come apart and every surface drawing one of those bars is covered without a rule apiece. **The row
  is ONE horizontal line**, and the name is the only thing that ellipsises, being the only part with a
  shorter form.
  **NEVER NAME A CLASS `ad-…`, AND THIS WHOLE ROW WAS RENAMED `ad-` → `dk-` BECAUSE OF IT.** `.ad-body`
  and `.ad-title` are also real advertisement class names, so **EasyList and its relatives carry generic
  cosmetic filters for them**: on any reader with an ad blocker the deck's NAME and the bar beside it were
  `display:none`. An ad blocker injects those rules as an **origin-level user stylesheet**, so no
  specificity, no `!important` and no inline style can outrank one — **renaming is the only fix**. **It is
  the quietest failure shape this file records**: the markup was perfect, nothing threw, and it could not
  be reproduced at any width, font size, theme or state, because **Playwright runs no extensions**. **The
  blocker took two of the five names and left three**, which is why the whole prefix went: being in the
  lists is a matter of which names real ad markup happens to use. `ads-`, `advert…`, `sponsor…`, `promo…`
  and `banner-ad` are the same trap, and **it has fired since**. **The guard is a STATIC check** —
  `adBaitCheck()` in `.claude/test-layout.js` scans the stylesheet's selectors and every `class="…"` in
  `app.js`/`index.html` — because a browser test cannot see this at all; and the row's own assertion
  measures that the name is **drawn**, the old "not cut off" test having passed on a hidden title, whose
  `scrollWidth` and `clientWidth` are both 0.
  Each collection's PROGRESS is also listed on the **profile** (`renderCollectionLevels` in `acctSelfView`
  — the name is historical; the section is headed "Collection progress"). `grade()` calls
  `announceLevelUps()` on a freshly-studied card, which grants a chest and **opens the chest overlay** —
  that overlay IS the level-up celebration, so `congratsPopup` is not raised behind it. `congratsPopup(items)`
  survives for anything else and is **dismissed by clicking anywhere on screen** (or Esc/Enter), its
  click-to-close listener wired a tick later (`setTimeout 0`) so the click that spawned it does not instantly
  dismiss it. **`render()` closes it too** (`closeCongrats`): a back/forward, a deep link and any
  programmatic hash change move the route without a click, and it lives on `document.body`, so like every
  other overlay there it is `render()`'s to clear.
  Clicking a **deck row in the home Daily-review list** studies just that deck (`data-review` →
  `route("study",{scope:{type:"deck",id}})`); on the **Collections page, clicking a collection's body
  studies its whole subtree** (`wireExpander`'s optional `rowClick`), its **chevron still
  expands/collapses** (the chevron's `stopPropagation` keeps it from also studying), and a coming-soon or
  empty collection falls back to toggling.
  **📖 `docs/daily-study.md` also carries this bullet's account, moved out of here** — the level curve's
  history, the deck row's two-line past and the measurements behind its one line, and the ad-blocker fault
  in full.
- **THE RELIQUARY — artefact chests** (the `THE RELIQUARY` block in app.js, just below the levels block;
  `artefacts.js`; Aug 2026, on request). A level buys a **chest**, and a chest holds one real historical
  object — the first thing a Folio level has ever GIVEN the reader rather than taken away.
  · **RARITY IS THE WHOLE LANGUAGE**: `RARITIES` holds Common / Rare / Epic / Legendary at 60 / 25 / 12 / 3,
    and styles.css declares one token pair each (with separate NIGHT and `body.hc` values — a colour mixed
    toward a dark paper loses the thing that identifies it). `[data-rar]` sets `--rar`, so the chest, the
    reveal, the tile, the plate's wash and the admin row all say "this is an epic" the same way.
  · **A RARITY THE READER HAS FULLY COLLECTED IS DROPPED FROM THE ROLL**, not re-rolled into a duplicate:
    `rollArtefact` renormalises over whatever still holds something unowned, so every chest is a NEW
    artefact until the pool is exhausted, and then it SAYS so.
  · **THE CHEST IS THE LEVEL-UP CELEBRATION, not a second one after it** — `announceLevelUps` grants and
    opens, and `congratsPopup` is no longer raised behind it. SINCE OCT 2026 THE CHEST WAITS ON THE HOME PAGE
    INSTEAD (`levelChestHTML` at the end of the banner's level bar, the level-up itself a toast; see reliquary.md). **AN UNOPENED CHEST QUEUES** (`S.chests` is a
    COUNT), and **Save for later** stands beside the closed chest.
  · **FOUR CHANNELS**: a level; the **daily sweep** (all games WON in one day, `S.sweepChest` recording
    the DAY rather than a boolean, since nothing runs at midnight); the **STREAK, every seventh day**
    (`S.streakChest` is the streak length last PAID, so the test is arithmetic and can never pay twice for
    one day — and SINCE OCT 2026 IT IS CLAIMED, NOT GRANTED, on request: the seventh day only makes a chest
    OWED (`owedStreakChests`, every complete week not yet paid for, each worth its number); the press on the
    streak ribbon's chest pays it (`claimStreakChest`, stamping the length BEFORE the grant, with the sweep
    chest's claim → `renderInPlace()` → `openChestPop()` order) and the chest turns green for the day; and a
    chest never pressed is paid into the account by `bumpStreak` when the run breaks, so no week is lost); and the **daily PLAY** — all nine minigames *finished*, whatever the score (`S.playChest`,
    the same day-string shape for the same reason).
  · **THE SWEEP PAYS THREE AND THE PLAY PAYS ONE** (`SWEEP_CHESTS = 3`, Sep 2026, on request; **superseded Nov 2026**: the sweep pays ONE gilded chest, `GILDED_WEIGHTS` — see docs/reliquary.md "The second pass"). Finishing
    all nine whatever the score is the habit the daily games exist to build; a PERFECT run in all nine is
    a different order of work, and paying the two alike said so nowhere. **The figure is a named constant
    read by both the grant and the sentence beside it** — `maybeStreakChest`'s own arrangement one channel
    over — so the chest count and the words announcing it cannot come apart. A reader's FIRST sweep still
    pays the Clean Sweep badge's chest on top of these three, which is right rather than a double count:
    the badge can never be earned again.
  · **THE PLAY CHEST IS CLAIMED, NOT GRANTED** (`playChestReady` / `claimPlayChest` / `sweepRowHTML` /
    `.sweep-row`): the other three fire from inside something the reader has just done, where the ninth
    game may be finished several routes away from the home page. `claimPlayChest()` stamps the day BEFORE
    calling `grantChest()`, so a double press cannot pay twice. **The order in the click handler is
    load-bearing**: claim, then `renderInPlace()`, and THEN `openChestPop()` — a repaint after the overlay
    is up would close it. The meter is a MINIATURE of the grid below it, nine bars in `DAILY_GAMES` order,
    and locked it is a real `<button disabled>` wearing `LOCK_SVG` rather than a div promoted later.
  · **A GAME'S "PLAYED TODAY" IS `gamePlayedToday(key)` AND NOTHING ELSE** — two tiles read a legacy field
    that is the same answer by a different route for most of the day and NOT the same answer at the seam,
    so the meter and the tiles could disagree about which of nine had been played, which is exactly the
    arithmetic a meter exists to make checkable.
  · **A CHEST MAY ALSO HOLD A THEME**: the five non-`folio` themes are locked until one drops, at
    `THEME_DROP` (14%; since Nov 2026 `THEME_EVERY`, every tenth chest) while any are still locked. **`themeGrandfather` is the part not to remove** — a
    theme already worn is written into the register, once, or the change would silently strip five of the
    six from every existing reader. `setTheme` is the gate and stays one as a backstop. **BUT THE THEME
    ROW ITSELF IS ALWAYS DRAWN**, listing only what the reader owns: hiding the whole section took the
    feature off the page, and **the state belongs in the COPY, not in whether the row exists** — a
    sentence can be right in every state; a hidden row is right in one.
  · **THE PLATE IS ONE BUILDER** (`artefactPlateHTML` + `wireArtefactPlate`), used by the reader's overlay
    and by the admin preview alike — a preview written from a second copy of the markup drifts silently.
    **THE SHOWCASE IS FOUR** (`SHOWCASE_MAX`), filtered on the way OUT so a retired artefact leaves no slot
    pointing at nothing, and its actions sit at the TOP of the plate rather than below five sentences.
  · **A BADGE THAT CANNOT FIRE LOOKS EXACTLY LIKE A BADGE NOT YET EARNED. When a badge's `test` reads a
    counter, check that something still WRITES that counter.** Two families were unreachable for months
    because the counter behind them had stopped being written: the friend count is now RECORDED by
    `setFriendCount` into `S.friendCount` (a `PROGRESS_FIELD`), a badge being tested mid-session and unable
    to go to the network, and the win count is counted in **`markGamePlayed`**, the one door every game
    goes through, gated on `freshWin` — so a tenth game is covered without anybody remembering this.
    **RENAMING A BADGE ID TAKES THE BADGE OFF EVERYBODY HOLDING IT**, so the ids are untouched where the
    labels changed; **adding a rung changes nothing already earned**, a badge being only ever ADDED to
    `S.achievements`, which is why `art100` was cheap.
  · **SIXTEEN COLLECTOR'S BADGES** read `progStats`, and are tested **at the moment they are earned**
    rather than at the next card. A badge grants a chest, so the chest balance is not a plain subtraction —
    `spendChest()` increments `S.chestsOpened`, which is what the tests assert against.
  · `S.artefacts` / `S.chests` / `S.showcase` / `S.sweepChest` / `S.chestsOpened` / `S.themes` /
    `S.published` / `S.publishedIds` / `S.theme` are in `defaultState` AND `PROGRESS_FIELDS`; **`themes`
    and `theme` are additionally in `RESET_KEEPS`** — the artefacts and chests still go, being what a LEVEL
    bought. Guarded by `.claude/test-artefacts.js`.
  · **IT HAS A PAGE OF ITS OWN** (`PAGES.reliquary` at `#reliquary`, `RELIQ_SORTS`, `artefactYear`,
    `_reliqRepaint`). Your OWN collection is a page; a FRIEND'S is still `openCollectionWin`, because a
    route carries a name and nothing else and there is nowhere for somebody else's progress to ride. The
    sort is the Library shelf's pair — `sortPickerHTML` for the field, `sortDirHTML` for the direction —
    and is a MODULE-LEVEL variable. **"Unlocked date" needed no new field**, `S.artefacts[id]` having
    always been `Date.now()` rather than `true`. **"Artefact dating" needed a parser and it is NOT
    `cardYears`**: 42 of the 100 are dated by century, which that function deliberately cannot read —
    teaching it to would move the sort year of 52 shipped CARDS — so `artefactYear` reads the century and
    millennium forms itself, including the range whose unit carries rightwards (`1st – 3rd century CE`,
    where the simple pattern dates the object two centuries late), and falls through to `cardStartYear`.
  **📖 `docs/reliquary.md` — READ BEFORE CHANGING ANY OF IT.** The reveal's per-rarity timings and sounds,
  the shallow lid, the plate's wash and its media frame, the glossary links inside a plate and the z-index
  drop plus `escTakenAbovePlate` they forced, the showcase's empty-slot control and "See Reliquary", why a
  guest's artefacts show on the signed-out account page, and the streak meter's pips.
- **A BATCH OF INTERFACE FIXES, Sep 2026, all on request.** Each is small; three of them have a reason
  worth keeping.
  · **THE CARD'S STATE DOT IS OUTSIDE THE "Question" LABEL** (`cardStateDotHTML`, `.study-card .q-dot`).
    It was INSIDE it, and `.study-card .label` carries `opacity:.5` — **opacity on an ancestor is a
    GROUP**, so the dot's own `opacity:1` could not escape it and no colour, `!important` or otherwise,
    could have. Outside, it is the same ink as the study bar's three counts, which is what was asked for.
  · **AN ENLARGED PICTURE'S CAPTION IS INSIDE `.iv-stage`**, which is a centred column, so the words sit
    directly under the image at any shape rather than at the foot of the screen. The picture is
    `flex:0 1 auto` against a `flex:none` caption, so a tall one yields the height the words need; the
    pan/zoom handlers skip a press that begins in the caption, the credit being a link.
  · **AN ARTEFACT'S PICTURE SPINS WHILE IT LOADS** (`.ar-loading`), cleared by a delegated capture-phase
    `load` listener beside the `error` one — and by `wireArtefactPlate` asking `img.complete`, since a
    cached file fires `load` before the plate is in the document.
  · Clicking your own profile photo opens a two-item menu (Edit / Remove) through `showCtxMenu`; with no
    photo set it still opens the picker outright, a menu of one being a button wearing a second press.
    The separate Remove-photo row is gone. **"See Reliquary" is on the "Profile showcase" heading's own
    line**, which is why `showcaseHTML` emits that heading rather than each account page writing one.
  · **THE DECK LIST'S EDIT BUTTON IS BACK AT THE FOOT OF THE LIST**, in `.rv-foot`, opposite the study
    timer — so `.rv-topacts`, the absolute overlay that laid it over the banner's corner because a
    `<button>` cannot contain one, is gone with its two media queries. The timer now stays on screen in
    the mode, which reverses an older rule deliberately: it cannot sit "opposite" a control that is not
    drawn. The mode gained a **switch for the gold icons** (`S.settings.deckIcons`, asked in `adIcon`),
    which is a STATE rather than an action and so is deliberately not on the Undo stack beside it.
    **SINCE OCT 2026 (on request) THE CONTROL STANDS IN THE "YOUR COLLECTIONS" HEADER** (`.rv-sec-l`,
    beside the heading, with the legend at the header's right), `.rv-foot` is no longer drawn, and the
    "studied 13m today" timer it held is a **Today section of the This week box** (`homeWeekHTML`) — the
    same three figures as the week's, over `dayKey(now)`. The "Short on time?" chips went the same day.
    Its time figure is labelled **"Time studied"** (Oct 2026, on request; it read "at the desk"), and **EACH OF
    THE WEEK'S SEVEN BARS IS PRESSABLE**: a press opens the stars' info bubble (`openInfoBubble`,
    `data-info="day"`) with that day's cards, time and recall, which ride on the bar as data attributes read
    off the same pass over `S.revlog` as the week's totals — so the bubble recomputes nothing. The bars are a
    labelled `role="group"`, not `role="img"`, which would hide the buttons inside it from a screen reader.
  · On a phone a played minigame tile's check or seal fills its top-right quarter, sized as a FRACTION of
    the tile so it stays a quarter at every width; and the Atlas timeline runs the full width with the
    year centred, the 74px right padding it gave up having been reserving room for buttons that stop
    where that bar begins.
- **A SECOND BATCH OF INTERFACE FIXES, Sep 2026, all on request.** Fifteen reports in one turn. Most are
  a line; the ones below each carry a reason that would cost the next session an afternoon to re-derive.
  · **A DECK THAT CANNOT DEAL ITS LEARNING CARDS MUST NOT COUNT THEM** (`isLearningCard` / `capReviews`,
    declared directly after `deckReviewRemaining`; reported as a deck showing a red **4 cards** whose row
    then said the day was finished). `entryPiles` counts a learning card the moment it is failed and
    counts it UNCAPPED — correctly, a step being work the reader has already begun — while every
    queue-builder sliced the review cap off the front of a list that had learning cards in it, so a deck
    whose cap was spent dealt none of them and the red count stood over a completion screen. **It is
    Anki's rule and it is ONE helper at SIX sites** — the group, udeck and deck branches of
    `buildSession`, and the per-entry loop, the language bucket and the review cap in `reviewQueue` —
    because a rule applied at five of six leaves one surface disagreeing with the banner above it.
    `capReviews` returns what is left of the allowance as well as what to take, so a caller that goes on
    to slice again is spending the same allowance rather than a fresh one.
  · **THE ACTIVE-DECK ROW WEARS ITS SUBJECT'S MARK, IN ITS OWN COLLECTION'S COLOUR** (`SECTION_ICON`,
    beside `sectionOf`; `.active-deck .coll-ic.dk-ic`). Eleven collections wore eleven gold marks, which
    on a list of the reader's own decks is eleven things to tell apart rather than one glance — so the
    row takes the mark of its **SECTION** (`scroll` / `globe` / `flask` / `owl` / `brush`) and the
    collection's own `--coll-bg`, where the banner keeps its subject icon and its gold. **The colour is
    `color-mix`ed towards the ink**, 80% by day and 55% at night, because a banner hue is chosen to be
    washed behind a title and is not a legible ink at 28px; `body.hc` takes the ink outright.
    `SECTION_ICON` is a table beside `sectionOf` for `COLLECTION_ICON`'s own reason — it is how ONE page
    is arranged — and anything the section table does not name falls through to the card stack.
    **Superseded Nov 2026, on request:** the row now wears the collection's own `COLLECTION_ICON` mark (the
    Collections page's), still in its collection colour; `SECTION_ICON` stays defined and unread.
  · **THE THREE-DAY DOTS AND THE STARS ARE ONE GRID, AND AN EMPTY CELL MOVED THE STARS TO THE MIDDLE OF
    THE CARD** (`--crit-slot`, `.study-card .q-head .card-stars`). `.q-head` is `1fr auto 1fr`, and
    `critPipsHTML` returns `""` for a card with no record — so on a card the reader has never answered
    the row had two children and the stars landed in the `auto` middle column, where `justify-self:end`
    has nothing to push against. Pinning them to `grid-column:3` fixes it whether or not the pips are
    there. **And on a phone the pips move to the line with the three pile counts** rather than the
    question's own head — asked for, and done as a CSS custom property read back in JS
    (`--crit-slot: head | bar`) rather than a breakpoint written twice, `renderCard` emitting the row into
    `.counts` or into `.q-head` according to what the stylesheet says at that width.
  · **INSTALLING A SHARED DECK PUTS IT IN THE DAILY STUDY, AND THAT IS WHAT MAKES IT REACH THE OTHER
    DEVICE** (the `#ddInstall` handler → `addActive(uDeckEntry(...))`). Reported as two faults — a deck
    added from the shared shelf not appearing in the active decks, and not arriving on a second device —
    and they are ONE: the deck itself is device-local, and **`S.active` is the field that syncs**, so a
    deck that never entered it was invisible to the progress blob however many times it installed. Fixed
    at the PRESS rather than inside `uDeckInstall`, which the account sync also calls and which must
    therefore go on installing without deciding anything about the reader's study list.
    **…AND THE ENTRY HAD TO BE ABLE TO SURVIVE ON A DEVICE THAT HAS NOT GOT THE FILE, which is the half
    that was still missing** (Sep 2026, on the same request restated: `sharedPendingMap` /
    `sharedPendingById` / `sharedPendingSet` / `sharedPendingForget` / `_sharedPend` / the `want` map in
    `DECK_SYNC_KEY` / `[data-shareddl]`). `S.active` arrives with the progress blob in a second; the deck
    is fetched at IDLE, one deck at a time, and can be tens of megabytes — and in between,
    `activeEntryIds()` resolved a `u:<id>` entry against `NODE_BY_ID`, `UDECKS` and `entryPending`, which
    knew only the LANGUAGE catalogue. So a shared deck's entry resolved to **nothing**: the second device
    showed no row at all for the whole download, and — the real damage — **`addActive` and `removeActive`
    rebuild `S.active` FROM that filtered list**, so one press of any `+` anywhere on the site wrote the
    entry away and the progress blob carried the loss back, un-adding the deck on the device it had just
    been added on. Measured in `test-publish.js`: before the fix that one press took the list to `[]`.
    **THE ROW IS THE LANGUAGE DECK'S, NOT A NEW ONE** — same `entryPending`, same `.dk-pending` markup,
    same hold menu — and what differs is where it reads its title and which fetch its button runs.
    **A SHARED DECK HAS NO CATALOGUE**, `lang-decks.js` being eager and this being a stranger's row in a
    database, so the sync records what it learns: ONE metadata request over the account's whole install
    list, made BEFORE the per-deck fetches so the rows appear while the downloads are still running.
    **The record is DEVICE-local** (`want`, beside `seen` / `pend` / `by`) for the reason the rest of it
    is: it is a statement about what THIS device is missing.
    **Two things are deliberately NOT claimed.** The button carries **no file size** — a shared deck is
    published as rows rather than as a file and nothing states its weight, so a figure there would be
    invented — and the repaint that follows the metadata request is **`renderInPlace` on the HOME page
    only**: the daily-study list is the one page these rows appear on, and a repaint of `#decks` raced the
    reports queue into failing a suite that had nothing to do with this.
  · **QUESTION VARIETY IS GONE, AND SO ARE THE EXTRA PHRASINGS** (2026-12-11, on request: the owner still met
    second and third questions with variety off — a deck's own stored `variety` switch could still turn it on —
    and did not want the system at all). Every card's `questions` array was deleted (21,809 phrasings on 10,902
    cards), `CARD_MAX_QUESTIONS` is 1 so `cardQuestions` returns the one question whatever a stored admin edit,
    save or community deck carries, the sheet's switch and the study page's chevrons are gone, and the editor has
    no "+ Add another question". `add-card.js` refuses extras; `add-questions.js` is retired. The setting key
    below is kept only because it is synced; nothing reads it. Guarded by `test-review-decks.js` §3–4.
  · **QUESTION VARIETY IS OFF BY DEFAULT** (`defaultState().settings.questionVariety`), with a back-fill
    beside `themeAuto`'s that pins an existing save to `false` as well. ⚠ **That back-fill has to go the
    day a control writes the key**, or it will overwrite the reader's own choice on every boot; it is
    safe today only because nothing writes it.
  · **THE FIRST CLICK ON A PERSONAL-ATLAS PLACE IS NOT A DISCOVERY** (`showMinePopup`). It called
    `markSeen` / `sfx("discover")` / `checkAchievements`, which is the WORLD atlas's rule applied to a
    globe where every mark is a card the reader has already studied — so the chime and the gold chip fired
    for meeting something they had earned, and the exploration meter counted it twice over.
  · **THE DAILY QUOTE'S AUTHOR AND WORK ARE GLOSSARY TERMS** (`wireDailyQuote`). Auto-linked on the
    figcaption's own `.dq-live` spans after the flip has settled, English only (`uiLang() === "en"`,
    the surfaces being English), and the flip handler returns early on a press that landed inside a
    `.ttip` — without that, reaching for the definition turns the quotation into Greek.
    **EVERY QUOTE, NOT ONLY A FLIPPING ONE** (Dec 2026, on request): the linking block sat after
    `wireDailyQuote`'s no-flip return, so the 23 quotes with no `o` linked nothing; it now runs first. A quote's
    `g` may write `"src:<surface>"` to hand-link the surface's first appearance in the SOURCE line (Zhuangzi |
    Zhuangzi, ch. 3; Mencius | Mencius IV.B.12), and a work whose term is a parenthetical key (`Orator_(Cicero)`,
    `Diwan_(poetry)`) needs a `g` hand link because such a key never claims its bare name. The gaps with no term
    (no Wikipedia article) are listed with reasons in `test-daily-quote-gloss.js`. Re-run after touching
    `wireDailyQuote`, `dqCaptionGloss` or a quote's caption: `node .claude/test-daily-quote-gloss.js`.
  · **A PERFECT MINIGAME TURNS ITS PIP GOLD** (`sweepRowHTML`, `.sw-chip.won`). The meter's nine pips said
    played-or-not where the tile above says played, won or neither, so the two disagreed about the day;
    the aria-label names how many were perfect, a colour being no answer for a reader who cannot see it.
  · **A TABLET AND A PHONE GET A RAIL, NOT THE 3×3** (`sweepRowHTML`'s `.sweep-rail`, the two `.games-sec`
    breakpoint blocks in `styles.css`; Oct 2026, on request, chosen from six rendered designs for each in
    `docs/mockups/chest-meter-designs/`). The miniature mirrors the DESKTOP's three-across grid; the tiles go
    two to a row below 1024px and one to a row below 640px, so there it mirrored nothing. The rail is ONE
    markup rendered always and swapped by CSS — glyph discs in a card on a tablet (T4), bare segments across
    the row on a phone (P4) — so there is still one `#sweepChest` button and one click handler; the discs
    read their hue from `GAME_HUE`, the same map the tiles are painted from. **Keep the rail's steps in
    `DAILY_GAMES` order and keep `.sweep-rail` display:none above 1024px**: two meters on one page is the
    arithmetic the meter exists to make checkable, twice.
  · **THE TUTORIAL NO LONGER CALLS FOLIO A HISTORY SITE** (`TOUR_STEPS[0]`, `PAGE_META.home`, and the
    three matching strings in `index.html`, which are the static baseline a link-preview crawler reads).
    **And it no longer BLURS what it is pointing at**: `.folio-tour`'s backdrop filter dimmed the whole
    page including the ringed target, which on a phone — where the card is docked over the thing it
    describes — left the reader being told to look at something they could not read.
  · **THE ATLAS PINCHES THE MAP, NOT THE PAGE, ON A TABLET** (`touch-action:pan-y` on `.globe-stage`,
    `.atlas-timebar` and `.atlas-tabs`). The canvas has always declared `touch-action:none`; the gap was
    every surface AROUND it, and the intersection along the ancestor chain is what decides a gesture — so
    a second finger landing a few pixels off the globe handed the pinch to the browser's own page zoom.
    It is `pan-y` rather than `none` because the place panel is a scrolling sheet inside `.globe-stage`,
    and **the top bar is deliberately left pinchable**, as the escape hatch and as an accessibility
    affordance for a reader who zooms the whole page.
  · **THE ADMIN ARTEFACT ROW WRAPS ON A PHONE** (`.a-main` in the ≤640px block): the swatch, name, rarity
    and date sat on one line and ran off the side of the screen, so the meta row wraps whole
    (`flex:1 1 100%`) and the name keeps the first line.
  · **`add-card-wars.js --check` NOW REPORTS EVERY KEY THAT RESOLVES ON NO PRESENT-DAY MAP**, one line
    per side. Reported as the Second World War map not shading the United States: `world.js` calls it
    *United States of America* and the 1920 and 1938 era maps call it *United States*, so `ww2-001` named
    the era form and `checkWar` — which asks only whether a SIDE resolves ANYTHING on `world.js`, and
    twenty other keys did — passed it in silence. **The card rendered perfectly while shading every
    Allied power but the largest of them.**
- **A THIRD BATCH OF INTERFACE FIXES, Sep 2026, all on request.**
  · **THE STARS AND THE THREE-DAY DOTS ARE PRESSABLE** (`openInfoBubble` / `infoBubbleHTML` /
    `closeInfoBubble` / `[data-info]` / `.info-bubble`). A tooltip is the one thing a phone cannot show,
    so a press opens a dark bubble ABOVE the mark saying what it means and how it is measured, built from
    the same figures the mark is drawn from (`cardDifficultyShown`, `critCount`). ONE element on
    `document.body`, fixed and clamped to the screen, closed by `render()` like every other body overlay.
  · **A SIGNED-OUT READER IS TOLD SO ON THE HOME PAGE** (`guestNow` / `guestNoticeHTML` / `.guest-notice`),
    every visit and undismissably, after a reader studied for an hour without knowing they were signed
    out. **`guestNow` reads the STORED session as well as the live one**, `supaBoot` being asynchronous —
    without that the notice would flash for every signed-in reader on each load.
  · **WHO SAID IT? DEALS FIVE ROUNDS, IS CITED, AND AN ADMIN CAN REMOVE A QUOTATION** (`WS_ROUNDS = 5` /
    `whoSaidPool` / `ADMIN_EDITS.whosaidOff` / `whoSaidAdminHTML`). `quotes.js` entries take a `src` array
    and a marker in `context`, rendered through True or False's own `tfWireWhy`; the removal list is a
    second section of Admin → Quotes and rides the overlay like any other admin edit.
  · **A US STATE IS PLACED AT ITS STATEHOOD IN TIMELINE** (`stateStatehood`), read off the Geography
    collection's own card for that state, so no second table of dates exists.
  · **A BATTLE IS CROSSED SWORDS ON THE PERSONAL ATLAS TOO** (`paintSwords`, now module-level, and the
    `battle` flag `atlasRegister` puts on a dot mark).
  · **A TYPED CARD'S REDRAWN FRONT IS WRAPPED** (`.uc-frontside`, in `cardTypeFieldGetter`) so that while
    the marker is down the stylesheet keeps the shell's question ABOVE the writing band and hides the
    back's copy — the band stayed put and the question had moved below it.
  · Seven badges (`owl`, `lark`, `heart25`, `ages5`, `notes5`, `show4`, `themes3`), all DERIVED from
    fields the progress blob already carries (`revHourSeen` reads the per-review log, so a friend's
    profile shows the two clock badges unearned rather than guessed); the artefact plate FLOATS its picture
    above 640px so the prose wraps round it; the Picture round's description links its glossary terms;
    `canvas{-webkit-tap-highlight-color:transparent}` stops a phone washing the whole Find it globe on a
    tap; and the daily quote's author link carries no underline.
- **Card-of-the-day additions** (`COTD_ENTRY` / `cotdIds` / `cotdAdd`, beside the other entry helpers): the home tile's
  button studies **that one card** (`scope {type:"card", id, addTo:"cotd"}`), and **grading it** — not opening it — drops
  the card into the daily review. It can't be added the usual way: `S.active` holds whole decks, and pulling a deck in
  for one card is not what the tile offers. So the ids collect in **`S.cards`-independent `S.cotd`** (in `defaultState`
  + `PROGRESS_FIELDS`) and ride in under ONE pseudo-entry, `"cotd:added"`, which `activeEntryIds` / `entryCardIds` /
  `entryInfo` / `removeActive` each special-case so it lists, studies (`scope {type:"cotd"}`) and trashes like an added
  collection — its trash **empties the whole list**, and the entry only exists while it holds cards, so an emptied list
  retires its own row. The id carries a **colon** so it can never collide with a node id (plain slugs) or a `u:` deck.
  Two study-session details go with it: a **one-card session does not requeue** a learning step (`res.requeue &&
  scope.type !== "card"`) — with no other card between, the card would reappear instantly and read as a grade that
  never landed, and it is scheduled properly regardless. **EVERY SESSION NOW ENDS AT THE HOME PAGE** (Aug 2026,
  on request): `fromHome` is gone, and the exit button, the caught-up placard and the completion screen all
  route there. It used to depend on the scope — the review, the Card of the day and a group returned home
  while a DECK returned to the collections — which was written when a deck was something a reader found on
  that page. It is not any more: a deck is added to the daily study and tapped on its own row on the home
  page, so that is where a reader finishing one came from and where their other decks are waiting, and the
  collections are one press further on from the lip the home page advertises. It is ONE answer rather than a
  rule per surface, since a completion screen going home while the exit beside it went to the collections
  would be two answers to one question.
- **THE DAILY STUDY — per-deck limits, and a review pooled from all of them.** There used to be ONE global
  allowance sliced off the front of the pooled card list, so a reader with two decks got every new card from
  whichever came first and never saw the second at all. The shape is Anki's. The operational half:
  · **`deckLimits(id)` → `{ newPerDay, maxReviews, newIgnoresReview }`**, stored in **`S.deckOpts`** keyed by
    the same entry id as `S.active` and written only for decks the reader has actually changed;
    `DECK_MAX_REVIEWS` (50) and `S.settings.newPerDay` (5) / `maxReviewsPerDay` are the DEFAULTS behind them,
    set in the Daily limits sheet's **All decks** tab. `S.deckDay` holds TODAY only and resets in place.
  · **EVERY COUNT IS DERIVED, NEVER TALLIED** (`deckDoneToday`): `grade()` writes `c.first`, the day a card
    was introduced, and every per-deck new count is read back off it — which is what makes the figures right
    for a deck outside the review, right after an undo, and right for a card in two decks at once.
  · **A CARD ON A LEARNING STEP IS ALWAYS REACHABLE** (`learnAheadIds` / `scopeAllIds`). `entryPiles` counts
    a learning card from the moment it is failed; every queue-builder selected on `isDueNow`; both are right
    and they contradict each other for the nine minutes the step lasts. **The fix is NOT to drop the timer**
    — across sessions the delay is the whole of what a step is — so the queue learns ahead instead, as **ONE
    TAIL STEP in `buildSession` rather than a fix in each of its six branches**. **It carries no window,
    unlike `SCHED_AHEAD_MS`**, which bounds the in-session requeue: a bound here would put the disagreement
    back the day a step ran longer than it. `test-review-decks.js` section 21 asserts the two AGREE rather
    than any figure.
  · **…AND IT IS APPENDED, NEVER SUBSTITUTED.** It fired only on an EMPTY queue, so a deck offering four new
    cards and one learning card dealt the four, said "Session complete" and left the red 1 where it was.
    **They go at the END of the queue**, so every ordering promise the branches made is kept, and they are
    PUSHED rather than concatenated, the queue carrying `_sd` / `_ud` / `_unseen` as properties a new array
    would drop.
  · **THE POOLED REVIEW IS ITSELF AN ENTRY**, `REVIEW_ENTRY` (`"review:all"`), so `deckLimits` /
    `deckDoneToday` / `entryCardIds` / `entryInfo` and the long-press sheet all answer for it as for a deck —
    which is what makes the banner and the rows beneath it arithmetically incapable of disagreeing. Its
    default new-card limit is the LARGEST any added deck offers, never the global figure.
  · **`reviewQueue` BUILDS DECK BY DECK AND THEN POOLS**, deduping BEFORE the slice, and `mixPiles`
    INTERLEAVES due and new in every branch — a session that deals every review and then every new card is
    two sessions rather than one.
  · **AN OPTION CASCADES AND A QUANTITY DOES NOT** (`DECK_OPT_INHERIT` / `entryChain` / `deckOpt`): a POLICY
    — the order, FSRS, read-aloud, question variety, pairing — means the same thing wherever it is applied
    and is handed down to subdecks and directions; a LIMIT handed down to nine levels becomes nine times
    itself, which is the exact bug the per-deck limits were built to fix.
  · **A NOTE'S TWO SIDES ARE SPACED APART AT RANDOM** (`spreadNoteSiblings`, one tail pass in
    `buildSession` and on the "Study N ahead" pile; Oct 2026 widened from "never back to back"): a side
    closer than `sibGap` (a third of the session, 2–10 cards) to its sibling moves to a random place at least
    that far on, others stay put; a paired deck (`deckPairNew`) is NO LONGER exempt, and its new words' sides
    trade places half the time (random direction). Works **IN PLACE**, the queue carrying
    `_sd` / `_ud` / `_unseen` as properties a copy would drop.
  · **THREE ORDERS** (`DECK_ORDERS`): Ordered, Random, By difficulty, per entry with a global default,
    reached by a CYCLER on the deck's long-press sheet. **`studyOrder` deals a multi-subdeck entry
    round-robin, each subdeck a day behind the last**, so a two-way deck asks the reverse the NEXT day rather
    than a second later. **Except Ordered on Folio's own collections (Oct 2026, on request), which is FRONT TO
    BACK** — one subdeck finished before the next; community and language decks keep the robin under every order.
  · **THE COMPLETION SCREEN'S "CONTINUE WITH" IS THE NEXT ROW ON SCREEN, DRAWN AS THAT ROW** (Oct 2026, on
    request; `adRowOrder` is rewritten by `adSyncFold` from the rows not folded away, `nextStudyRows` skips the
    row just left, skipped rows, rows with no work and rows `adDay` marks done — and returns EVERY row left,
    all of which the completion screen stacks (Oct 2026, on request; `nextStudyRow` is its head) — and `adRowBannerHTML` draws
    each with the home list's own helpers — `adCounts`, `adDay`, `adIcon`, `adProg`, `hueStyle`, now at
    module level above `PAGES.home`). A deck inside a folded collection is never offered; unfold it on the home
    page and it is. The three buttons above it are an equal-column grid (`.sc-actions`).
  · **AN UNFOLDED COLLECTION IS ONE TIGHT BLOCK AT EVERY WIDTH** (Oct 2026, on request — a phone first, then
    "this should also be the case on desktop and tablet"): `adSyncFold` marks visible rows `dk-att` (depth > 0,
    joined to the row above) and `dk-cont` (the block continues below); the CSS is by `.review-group
    .active-decks`, after the row rule that re-rounds `.dk-last`.
  · **THE ROW IS ONE LINE, WEARS ITS COLLECTION'S HUE, AND IS DRAGGED INTO THE READER'S OWN ORDER**
    (`S.deckOrder`, per level, keyed by parent). Holding it opens the sheet — Custom study, Daily limits,
    Scheduling, Skip today, Colour, Icon, Remove. **NEVER NAME A CLASS `ad-…`**: `.ad-body` and `.ad-title`
    are real ad class names, so EasyList hid the deck's NAME for every reader with an ad blocker; the prefix
    is `dk-` and `adBaitCheck()` in `test-layout.js` is a static guard against it.
  · **GOLD NOW MEANS EVERY CARD IN THE DECK IS LEARNED, NOT A PERFECT DAY** (Sep 2026, on request —
    `adDay` tests `atCriterion` over every card the row claims, the same three separate days the dots on
    each card count, and `adProg` draws TWO bars on one track: the undiscovered-term teal for cards seen
    once, the indigo `.fill-l` over it for cards learned). The paragraph below is the rule it replaced for
    the gold half; the green half is unchanged.
  · **A DECK FINISHED FOR THE DAY GOES GREEN, AND GOLD IF NOTHING WAS MISSED** (`adDay` /
    `doneMarkHTML` / `--dk-accent` / `.dk-done` / `.dk-won`; Sep 2026, on request — "in the same way as a
    completed minigame"). It is `.game-tile.done` / `.game-tile.won` transposed onto a row and every rule
    that made that small applies here. **DONE IS THE ROW'S OWN THREE COUNTS AT ZERO**, taken from
    `entryPiles`, which is what DRAWS those counts — so the mark and the numbers beside it cannot
    disagree; a SKIPPED deck is deliberately not green (it has postponed the work, not finished it) and
    nor is a row claiming no cards. **GOLD IS THE BANNER'S OWN READING OF "PERFECTLY"** — every card's
    FIRST attempt today, new and review alike, exactly as `reviewDayRec()` counts for the banner directly
    above these rows, measured per deck out of `S.revlog`; the two day Sets are built ONCE for the whole
    list and built BACKWARDS so the walk stops at the first row that is not today's.
    **`--dk-accent` IS `--gt-accent`'s LESSON WORD FOR WORD**: the row's hue arrives INLINE as
    `--coll-bg`, and an inline declaration beats any selector without `!important`, so `.dk-done` sets a
    second property that the wash, the left bar, the hover and the tick all read and which merely defaults
    to the collection's hue. **ITS TWO DECLARATIONS CARRY AN ANCESTOR FOR SPECIFICITY** (`.active-decks
    .active-deck.dk-done`), because a group header and a language header declare a `--dk-accent` of their
    own at the same two classes further down the stylesheet and would otherwise win on source order —
    which is a finished collection painting itself in its collection's colour under a green tick.
    **THE BAR IS DELIBERATELY NOT TOUCHED**: `.prog-done` already turns a row's bar and its title gold and
    means something else entirely — every card in the deck studied, ever, against this deck TODAY — so the
    two live on different parts of the row. **THE SUBJECT ICON KEEPS THE COLLECTION'S HUE**, unlike the
    tile's glyph, which is `display:none` when played: a row's mark names WHICH collection the deck is,
    which is not a fact about the day. And **the corner mark is CLIPPED to 1px, never `display:none`** —
    it is the only thing on the row that states the day in words. **A CONTAINER AND ITS CHILDREN CAN
    DISAGREE AND THAT IS THE EXISTING DESIGN**, not a fault this introduced: every level has its own
    allowance, so a collection whose day is spent reads 0/0/0 over a subdeck still offering its own share
    — the counts have said so since the per-deck limits shipped and this only paints it.
    **AND `.dk-body` IS RAISED OVER THE WATERMARK WITHOUT BEING POSITIONED** (Sep 2026, on a bug report:
    finishing a deck moved its progress bar from the row's bottom edge up to a line under the title).
    `.dk-prog .track` is `position:absolute; bottom:0` and takes the nearest POSITIONED ancestor as its
    containing block, which is `.active-deck` — whose `overflow:hidden` is also what clips the track to
    the last row's rounded corners. It sits INSIDE `.dk-body`, so the `position:relative` the `.dk-done`
    treatment was giving that element re-anchored the bar to the body. **`z-index` alone is enough
    because `.dk-body` is a FLEX ITEM**, and flexbox applies z-index to items as though they were
    positioned. `test-layout.js` asserts it as a MEASUREMENT against the unfinished rows beside it — the
    fault is entirely which box one declaration resolves against, and the correct figure is 1px rather
    than 0, the row carrying a 1px bottom border outside its padding box.
  · **THE READER'S OWN CONTAINERS** (`S.deckGroups` / `S.deckNest`): a group holds decks dragged into it,
    folds, can be renamed and coloured, and studies everything under it. **A container counts what is drawn
    UNDER it**, so a collection that has lost two decks to a group stops claiming their cards. **⚠ No new
    group can be MADE** — the control was removed on request; everything a reader who already has one needs
    still works.
  · **BOTH DIRECTIONS TOGETHER IS ON BY DEFAULT ON A LANGUAGE DECK, AND ITS ROW SHOWS BEFORE THE FILE
    ARRIVES** (`entryCatalogPairs` / `entryHasSiblings` / `deckPairNew`). Add and Download are two presses,
    so an added deck holds no cards on this device and `entryHasSiblings` was false — **a row that is not
    drawn looks exactly like a feature that is not offered rather than one waiting on a file.** **THE
    CATALOGUE ALREADY KNEW**: a `lang-decks.js` row carrying more cards than notes is a deck whose words are
    studied both ways, so `entryCatalogPairs` answers from there and needs no file, and it is what the
    default reads. **Nothing migrates and nothing is written**: the default is what an UNSET option now
    MEANS, so a reader who has turned it off keeps it off, and a curated deck is untouched.
  · **A LANGUAGE CAPS ITS DECKS; IT DOES NOT CASCADE TO THEM** (`langCtxLimits` / `langCtxOf` /
    `entrySkippedToday` / the buckets in `reviewQueue`). **THE DRAW IS THREE LEVELS DEEP** — the deck, then
    its language, then the pooled review — because a QUANTITY handed down to nine decks is nine times
    itself, so a container can only ever slice what its members hand up. **Its default is the SUM of its
    members'** (the review's is the WIDEST, a language not being meant to cap a whole day), which makes an
    untouched container arithmetically incapable of changing what is dealt. **A PENDING deck counts towards
    that sum** — these are an ALLOWANCE the reader sets and reads back, not a forecast of today. **Custom
    study is the cap run backwards and needs the supply raised too**, spread across the members rather than
    given to each. **SKIP AND SCHEDULING ARE POLICIES AND DO CASCADE**, so `entrySkippedToday` is what every
    reader of "is this sitting today out" goes through. **A GROUP still gets none of the four**,
    deliberately: it is an arrangement holding decks from anywhere, so a figure on it would cap several
    collections at once from a row that names none of them.
  · **A LANGUAGE'S HEADER IS A SYNTHESISED CONTAINER, AND IT IS STUDIED AND REMOVED LIKE ANY OTHER**
    (`langCtxId`, `.dk-langhead`, `data-langhead`). **It seeds SHUT, like a collection and like a community
    deck with subdecks (Oct 2026, on request), and — like EVERY collection row since Nov 2026 (a language, a
    curated collection, a group, a community collection, a signpost; `dlUnder` / `dlAllBtn` in the home list's
    row builder) — while ANY deck drawn under it, folded or not, is still to be fetched or stale it carries ONE
    `Download all <size>` / `Update all` (`[data-dlall]`, `data-decks` / `data-shared` / `data-ups`, each deck
    once)**, which runs the per-row calls (`langDeckDownload`, `communityFetchDeckById` + `uDeckInstall`,
    `langDeckUpdate`) over the decks one after another and repaints once at the end, so the button and its
    deck-counting bar survive the first file landing; updates end on one `openDeckUpdateSheet`.
    `test-lang-decks.js` asserts the button. It claims cards — `entryCardIds` unions its members,
    which is what draws its pile counts and its bar — and **a row that claims cards and refuses to deal them
    is the only one on the list that does**, so it carries `data-review` and takes the generic
    tap-studies / hold-opens-the-options pair. **It studies as a GROUP, not as a deck** (`entryScope`), both
    being containers with no cards of their own, where the deck branch would look a synthesised id up in
    `NODE_BY_ID` and find nothing. **The edit mode's cross reaches it**, `removeActive` having always known
    what removing one means. It takes the GROUP's shape of the sheet — the cascading session settings, a
    name, a colour and an icon, never the daily allowances — and its last row is Remove. **Four helpers know
    about it and each was silent in its own way**: `entryChain` (or a switch is stored where nothing reads
    it), `entryInfo` (or the sheet is headed `langctx:spanish`), `removeActive` (the container is not in
    `S.active`) and `entryExists` (without which a deck dropped on the header is drawn twice).
  · **ADDING A COLLECTION ADDS EVERY DECK INSIDE IT**, removing takes the node, its subtree AND its
    ancestors, and `refreshAddButtons` re-reads every `+` on the page rather than the one pressed. **There is
    no deck cap.**
  · **THE DECK LIST'S EDITOR MODE IS GONE** (Oct 2026, on request: "remove that button and its system
    entirely"). From Aug 2026 an Edit button (at the foot of the list, then the banner's corner, then
    beside the "Your collections" heading) opened a live mode with an undo stack — `deckEditOn` /
    `deckEditCheckpoint` / `deckEditBarHTML` / `.rv-editing` — in which the handles showed, a red cross
    removed a row, a title renamed on click, and Undo / Revert / Done closed it, with an Icons switch
    (`S.settings.deckIcons`, no longer read) beside them. **What stays is what was never the mode's**: the
    options sheet still removes a deck and renames a group or language header (`setEntryTitle` /
    `adOwnTitle`); the handles (`.dk-grip`) are still `visibility:hidden` at rest and `setupDeckDrag` is
    still wired, but **nothing on the page shows the handles now, so no reader can reach a drag** —
    `test-review-decks.js` reveals them with a stylesheet of its own to keep the gesture guarded.
    `docs/daily-study.md` keeps the mode's full history.
  · **Guarded by `test-review-decks.js`** (sections 1–5, 8–11, 17–21) **and `test-layout.js`.**
  **📖 `docs/daily-study.md` — READ BEFORE TOUCHING THE REVIEW OR A DECK'S OPTIONS.** Why each rule above
  exists, what every sheet row is for, the sheet's arming window and its ×, the group machinery in full, and
  the faults that were invisible on the page — a subdeck dealing one direction for thirty days, a phone drag
  filing a whole collection inside its neighbour, a duplicate function declaration that silently stopped the
  drag order being saved at all, and a global allowance that handed back a number no deck had agreed to.
- **THE DAY BOUNDARY** (`dayKey` / `dayKeyOfDate` / `dayEndMin` / `dayEndTs` / `scheduleDayRoll`). A day
  runs on **THIS DEVICE'S OWN CLOCK** and ends at `S.settings.dayEnd` (minutes past midnight, 0 by default,
  capped at noon — **Settings → Study → Day ends at**), so a reader who studies until two in the morning can
  keep the day open until then. **`dayKey(ts)` is the SINGLE derivation and everything goes through it** —
  the quote, the card of the day, the streak, the review's allowance and every game's per-day record — since
  a rule applied in nine places out of ten leaves one surface rolling over at a different moment from its
  neighbours. It was a UTC day until Aug 2026, which was midnight for nobody off the Greenwich meridian.
- **THE SCHEDULER — Anki's SM-2, ported** (the `THE SCHEDULER` block in app.js), and **FSRS beside it,
  chosen per deck** (the `FSRS` block, plus `THE FSRS OPTIMISER`). The operational half:
  · **THE WHOLE OF IT IS PURE** — `schedAnswer(card, grade, t, seed, cfg)` returns a NEW record and reads no
    global, no DOM and no clock beyond its `t`. That is what lets `test-scheduler.js` walk every path as
    arithmetic and what keeps the undo snapshot valid. The four impure config lookups (`schedModeOf`,
    `deckSchedCfg`, `cardEntryId`, `schedCfgFor`) sit BELOW the `/* ---------- SRS ---------- */` marker,
    which is where that suite stops slicing — **keep new config readers on that side of the line.**
  · **`SCHED` holds Anki's defaults in one place** (learning `1m 10m`, relearning `10m`, graduating 1 day,
    easy 4, starting ease 2.5, floor 1.3, hard ×1.2, easy bonus ×1.35, lapse ×0 with a 1-day minimum, max
    36500 days, leech at 8). A new card WALKS the steps; a lapse RELEARNS rather than resetting; `status`
    has four values and every counter calls **`schedIsLearning()`** rather than testing for `"learning"`.
  · **THE FUZZ IS SEEDED BY THE CARD, NOT THE CLOCK**, and `schedPreview` and `schedAnswer` take the SAME
    `t` — that is what makes a button reading "12d" schedule twelve days.
  · **ANYTHING MEASURED IN DAYS LANDS AT THE START OF ITS DAY** (`dayStartTs` / `SCHED.dayAnchor`), the
    reader's own boundary; anything in minutes is a real delay from now.
  · **FSRS REPLACES THE INTERVAL ARITHMETIC AND NOTHING ELSE** — the statuses, the steps, the fuzz, the day
    boundary, the requeue rule and the leech count are untouched, which is also how Anki does it. It is
    **FSRS-6, read off the reference implementation and pinned against `.claude/fsrs-vectors.json` to 1e-9**;
    decay and factor are derived from `w20` and must never become constants. Seeding takes the INTERVAL and
    not the ease. The mode lives in `S.deckOpts[entryId].sched`, so **nothing migrates** and the pooled
    review honours each card's own deck.
  · **THE OPTIMISER FITS THE READER'S OWN PARAMETERS** from the review archive, on the page a step at a
    time, and is **allowed to refuse** — too little history, or a fit that does not beat the defaults on a
    held-out tail. It stages its result rather than saving it.
  · **LOAD BALANCING AND EASY DAYS ARE ONE MECHANISM** (`schedFuzzRange` / `schedSpread`, in `schedPass`, so
    both schedulers get it): they replace the fuzz's CHOICE of day and nothing else, so the result is always
    inside the range the unbalanced fuzz could already have picked. Both default OFF. A marked day is
    AVOIDED, never forbidden.
  · **Guarded by `test-scheduler.js`** (arithmetic, the fixture, the optimiser's loss) **and by
    `test-review-decks.js` sections 6 and 11–17** (the same rules in a real session).
- **THE NOTE→CARDS EXPANSION AND `availableCardIdSet` ARE CACHED** (`_uStudyCache` / `_availCache` /
  `uCacheBust` / `uDeckStudyIdsFor`). Both are DERIVED on every read, which is what keeps them honest, and
  both are O(the whole deck) — one home render asked for the expansion sixteen times. Keyed by (deck,
  subdeck) and thrown away WHOLE by `uCacheBust`, since a stale entry would silently deal the wrong cards;
  `availableCardIdSet` additionally depends on the collection tree, hence the bust in `applyAdminEdits`.
  **The declarations sit beside `applyAdminEdits` and must stay there** (that function busts them and runs
  at boot), and **both hand back the live array/Set** — every caller was audited, so nothing may sort or
  push in place.
- **BURY SIBLINGS.** Answering one card of a note puts the note's OTHER cards off until tomorrow, which is
  what makes asking a word in both directions worth doing. `S.buried[id]` is the DAY it was buried, never a
  boolean, so nothing has to run at midnight; it is in `PROGRESS_FIELDS`, undo un-buries through the
  ordinary snapshot, only a community note can have siblings, and **the live queue is filtered too** — the
  one in hand was built before the grade. Default ON. Guarded by `test-card-types.js`'s `buryChecks`.
  **📖 `docs/scheduler.md` — READ BEFORE TOUCHING THE SCHEDULE.** Why the port is Anki's rather than an
  approximation, why the FSRS fixture is generated by the reference and never regenerated to match a
  change, what the optimiser measures and what it deliberately does not, and the faults that were invisible
  on the page — the ordering floor walking Easy past the maximum interval, a preview reading a different
  clock from the grade, elapsed days read as a fraction where every fitted parameter set assumes whole ones,
  and a one-day interval that meant twenty-four hours from whenever you happened to grade it.
- **HOW A READER MEETS A CARD — THE LEARNING-SCIENCE BATCH (Sep 2026, on request).** Folio was built out
  of the two techniques a literature review rates HIGH utility — practice testing and distributed practice
  — and did both well. Thirteen changes shipped together to act on the rest of that literature. Three
  RULES come first, because they decide what may be built here at all:
  **RETRIEVAL EFFORT IS THE MECHANISM** — a reader who presses Space and reads the answer has run a
  rereading trial, so the typed blank is not decoration and nothing may quietly make revealing the cheaper
  path. **FEEDBACK TYPE IS WHERE THE EFFECT IS, AND TIMING IS NOT**: an explanation measures d = 0.49, a
  correct answer 0.32, a bare right-or-wrong **0.05**, while immediate-against-delayed is genuinely
  contested — so a game that answers with a cross is buying almost nothing, and timing is not somewhere to
  spend effort. And **THE LOW-UTILITY TECHNIQUES ARE THE ONES A READER WILL ASK FOR** — rereading,
  highlighting and summarising all raise confidence without raising learning, so a request for a
  notes-and-highlights study mode is a request to build the fluency illusion.
  · **`CRIT_DAYS` — "LEARNED" MEANS THREE CORRECT RECALLS ON THREE DIFFERENT DAYS.** Successive relearning
    is the strongest flashcard-shaped finding there is and it says the gains come from SEPARATED successes.
    **It is a counter and a label, NOT a second scheduler** — not one interval, ease or due date changes.
    `critMark` is called from **`grade()`, never from `schedAnswer`**, which stays pure; it needs the
    reader's day boundary and the pre-grade `firstToday`, neither of which the scheduler may see. **The
    DAYS are stored, not a count**, because a count cannot tell a second recall today from one next week.
    **It is a CONSTANT and not a deck option.** Shown as three pips in the study card's HEADER ROW, a Card
    info row, and a **Learned** tile beside "studied" — a SECOND figure rather than a replacement, since
    swapping the bar would make every existing reader's progress appear to collapse overnight. `.q-head` is
    a `1fr auto 1fr` GRID rather than a flex row, with the state dot and the label wrapped in `.q-lead`; **a
    phone gets the pips alone**, the row carrying the whole sentence as its `aria-label` and tooltip in
    every state; and `.qc-n` needs `white-space:nowrap`. `byDue` is the one comparator every due sort goes
    through: among cards due at the same moment the one with fewer separated recalls goes first.
  · **`warmUpFirst` — THE SESSION OPENS ON A CARD THE READER HAS MET** (the forward effect of testing). A
    tail pass in `buildSession` on `spreadNoteSiblings`'s model, **deferring rather than shuffling** so
    every ordering promise survives except at the head, and **running BEFORE the sibling pass**. A
    first-ever session has nothing to warm up with and is left alone.
  · **REMOVED Oct 2026, on request** — Ordered now deals Folio's own collections one subdeck at a time (below), so the order and `HYBRID_N` are gone; a saved `"hybrid"` falls back to Ordered through `deckOrderMode`'s boolean. What it was: **`hybrid` — A FOURTH DECK ORDER, "Eased in".** Interleaving wins at long delay, but a novice needs to
    see what a category has in common before discriminating means anything. A subdeck is GREEN once
    `HYBRID_N` (12) of its cards have a record, measured off `S.cards` so it needs no field. **Fresh
    subdecks come first and come whole.** The round robin is `robinOrder`, lifted out of `studyOrder` so
    the hybrid can run it on a subset. **The review branch needs its own case**, the Ordered branch
    re-sorting the pooled queue into the tree's global sequence.
  · **`PAGES.order` IS AN INTRODUCTION (Dec 2026, on request)** — design 1 of `docs/mockups/collection-intro-v2.html`: difficulty ring, chips, decks with difficulty bars, cards by period (`oiEraBins`), kinds by tag, then the DAILY LOAD (writes `setDeckLimits` only for a CHANGED figure, so the kind default and the first-day four survive) and the order as `.op-card[data-order]` segments with `#opGo`; every section title is `.oi-h` (one font, on request). Light data only — no picture count. Re-run after touching: `test-learning.js` §6–7.
  · **`PAGES.order` — THE FIRST SESSION ON A DECK ASKS HOW IT SHOULD BE DEALT.** Intercepted in `route()`,
    one choke point, with **`params.resume` exempt**. `S.orderPicked[entryId]` records that the QUESTION
    was put (`""` for "asked and left at the default"). **A reader who has already studied the deck is
    never asked** — if any card in it has a record the question is silently marked answered — or shipping
    this would interrupt every existing reader about a deck they have used for months.
    **TWO STATED EXCLUSIONS, both measured.** The POOLED REVIEW is not asked: its order lives on the
    banner's own sheet, and asking there puts a page of prose between a new reader and the first card they
    ever see. A COMMUNITY OR LANGUAGE DECK is not asked either, and that one is a **GAP rather than a
    decision** — it is where an order pays most; extending it through `scopeEntryId` fires inside the
    fixtures of `test-card-types`, `test-community` and `test-deck-ux`, each of which needs an
    `orderPicked` seed.
    **AND IT STANDS BETWEEN EVERY SUITE AND THE FIRST CARD.** **A SUITE THAT REACHES A CARD THROUGH THE
    COLLECTIONS PAGE HAS TO PRESS THROUGH THIS** — `#opSkip`, guarded so it is a no-op if the page stops
    asking — **and a check that counts what it found should assert that it found ANY**, one suite having
    reported "checked 0 links" as a pass.
  · **`deckAttempt` — ANSWER BEFORE REVEALING.** A policy (in `DECK_OPT_INHERIT`) with a global default in
    Settings, **off by default**. **ONE guard, in `showAnswer`, keyed on `fromReader`** — the button, Enter
    and Space all go through it, and the restore path that re-opens an already-revealed card after a reload
    must never be refused. **The escape hatch is not optional**: "I don't know" reveals and rings Again
    without submitting it. It never focuses the blank. `syncAttempt` is declared ABOVE the phrasing cycler
    and assigned below it, the cycler replacing the question element and every `.blank-input` in it.
  · **`elabPromptHTML` — THE THINK-IT-THROUGH SECTION, ON EVERY CARD: THREE QUESTIONS WITH THEIR ANSWERS
    BEHIND CHEVRONS** — elaborative interrogation (`card.why`) and nothing else. **The one-per-session
    budget is GONE (Sep 2026, on request: "always visible on the card, not just when first seen")** — a
    closed fold asks nothing of a reader who does not open it. **Injected by `showAnswer`, not built into
    `buildBack`**, because `buildBack` also draws the editor preview and the browser. **The questions AND their answers are AUTHORED and never generated**,
    and an answer written from anywhere but the card's own sources is an uncited claim wearing a card's
    apparatus. **`card.why` IS A LIST OF THREE `{ q, a }`**, checked by `.claude/card-links.js`. **The site
    still renders the retired `{ q, at }` shape and the TOOLS refuse it**, since a live cloud overlay
    written before the change would otherwise have its question silently vanish. **Each item is a native
    `<details>` and the whole question is its summary**, so the platform supplies the disclosure semantics
    and `wireElabPrompt` wires nothing on an ordinary card. **The block is an index tab**, paper on card;
    **the tab's ground is mixed 72% towards `--ink`, and that ratio is solved rather than chosen** —
    reversed type's legibility is `--zh` against `--card`, which fails 4.5:1 on four of the sixteen themes,
    and mixing towards the ink moves the ground away from the card in BOTH directions with no per-theme
    table. The plain `--zh` is declared first, for a browser without `color-mix`. **And it closes again**,
    which the button it replaced deliberately did not: a chevron is the mark that says there are two states.
    **A card with no authored `why` shows no section at all** — the self-explanation fallback was removed,
    silence being the honest alternative to a manufactured question — and `connectKin` and the `.elab-box`
    styles went with it, `cardKinship` remaining as Multiple Choice's distractor ranking. **Run `node
    .claude/why-count.js` for the figure rather than quoting one here.**
    **AND IT PUT THE FIRST `.ttip` ON A REVEALED CARD INSIDE A CLOSED `<details>`, WHICH KILLED A WHOLE
    SUITE** (found Sep 2026). The block sits ABOVE the Background, so its three answers' glossary terms
    now come FIRST in the DOM and are not rendered until the reader presses Show answer —
    `test-sources.js` clicked `.ttip` `.first()` and died on a 30-second actionability timeout, reported
    as "element is not visible" with no clue which element or why, taking all 81 of its assertions with
    it. `.ttip:visible` is the fix, on the COUNT as well as the click. **A section that starts collapsed
    changes what `.first()` means for every selector in it**, which is `PAGES.order`'s own lesson above
    wearing different clothes: when a feature gains a collapsed block, the fixtures are part of the change.
    **AND IT KILLED A SECOND SUITE, WHICH SAT RED FOR DAYS BECAUSE ITS MESSAGE NAMED THE WRONG THING**
    (Sep 2026). `test-a11y.js` reached for `document.querySelector(".ttip")` IN THE PAGE and reported
    "cannot take focus" — which reads as the term having lost its `tabindex`, a real accessibility
    regression, rather than as the fixture having found a term inside a closed fold. **`offsetParent` IS
    NOT THE TEST**, and that was the first repair: a closed `<details>` hides its contents with
    `content-visibility`, so the element keeps its layout box, `offsetParent` is non-null and
    `getComputedStyle` reports `visibility:visible` — and it still cannot take focus. Ask the FOLD:
    `!el.closest("details:not([open])")`.
  · **ELABORATED FEEDBACK, ON TWO SURFACES.** A MISSED study card gets `cardFirstSentence` — the
    background's own opening definition — inline under the answer, **with the footnote markers stripped**,
    since `sup.fn:empty::before` prints a marker's own digit and a lifted sentence would carry numerals
    pointing at a list that is not there. In **Multiple Choice** the option the reader ACTUALLY CHOSE is
    explained from that card's own defining sentence — only the chosen one, four definitions under four
    options being a paragraph nobody reads.
  · **`noteConfusion` — THE PAIRS THIS READER MIXES UP.** `gradeCloze` always read the typed guess and then
    threw it away; it hands it back now. A guess that is not this card's answer but IS another card's, in
    the same collection, is a confusion rather than a slip. `S.confused["<idA>|<idB>"]` (ids sorted), pruned
    at `CONFUSE_CAP`, surfaced at `CONFUSE_MIN` (2) and drilled through the `{type:"ids"}` scope. **It is
    the only personal thing on the home page** — every other figure would be the same for anybody with the
    same decks.
  · **THE DECK PRETEST IS GONE (Oct 2026, on request).** `PAGES.pretest` (Sep 2026) put twelve questions
    before the first session of a deck dealt by difficulty and sorted the cards the reader got right to the
    back of the new pile, in its own register `S.pretest` so as never to write `S.cards` (XP). A reader met
    a difficulty-3 question before their first card and asked for the ranking alone, so the page, the
    offer, the `#pretest` route, the register (dropped from `PROGRESS_FIELDS`) and the `.pt-*` styles are
    removed; `sortByDifficulty` is a pure sort by `cardDifficultyRank`, and **a deck's day of new cards is
    cut AFTER that sort** (`buildSession`'s deck and group branches), so the first card is the deck's easiest
    rather than the easiest of each subdeck's first few. `nearMiss` / `editDistanceLE1` stay for the cloze
    box and the artwork matcher. `test-learning.js` §3 and §7 assert it.
  · **`card.leadsTo` — CAUSAL CHAINS.** An authored `[{ id, how }]` forming a shallow DAG **within one
    collection**, drawn as a strip outside the Background fold, each edge opening a `openCardPeek` sheet
    rather than routing — a click meant as a glance must not end the session and spend that card's
    schedule. **Four rules, enforced in `.claude/card-links.js` rather than trusted**: the target exists, is
    in the same collection, is LATER by `cardStartYear` (which catches an edge written the wrong way round),
    and **`how` is a historical claim and needs the card cited like any other**. A fifth rule lives in
    `check-cards.js` rather than here, because it needs the ancient-author list: **a `how` may never name a
    modern scholar** — see the `leadsTo` bullet under "Generating cards".
  · **`forgettingCurveHTML` / `seenOnceHTML` — THE LOG READ A THIRD WAY.** The curve buckets `S.revlog` rows
    by `prevMin` — the interval the card was actually on — and **prints nothing for a bucket under
    `CURVE_MIN_ROWS`**, a percentage drawn from four answers being exactly the sort of number people act on.
    The seen-once list is `crit` read from the other end: cards recalled on one day and never again.
  · **`PAGES.how` — SAYING WHY IT IS HARD ON PURPOSE.** Half of this batch makes studying feel worse, and
    the measured finding about desirable difficulties is that learners will switch them off unless somebody
    explains why. Four claims, each **refuting a belief by name** rather than asserting a fact, each with
    what Folio does about it. **It is the licence for the rest of this batch**: an unexplained desirable
    difficulty is just a worse website.
  · **Guarded by `.claude/test-learning.js`** (sections 1–5 need no browser). **Re-run after touching
    `CRIT_DAYS` / `critMark` / `critDays` / `critPipsHTML` / `critLearnedCount` / `byDue` / `warmUpFirst` /
    `WARMUP_N` / `robinOrder` / `studyOrder` / `DECK_ORDERS` / `deckAttempt` / `PAGES.order` /
    `orderAskEntry` / `setOrderPicked` /
    `nearMiss` / `editDistanceLE1` / `sortByDifficulty` / `elabPromptHTML` /
    `wireElabPrompt` / `cardWhy` / `cardFirstSentence` / `openCardPeek` / `cardLeadsTo` /
    `cardLeadsToHTML` / `gradeCloze` / `normAnswer` / `answerNear` / `answerIndex` / `noteConfusion` /
    `confusionPairs` / `confusionDrillIds` / `confusionRowHTML` / `forgettingCurveHTML` / `seenOnceIds` /
    `seenOnceHTML` / `PAGES.how` / `HOW_CLAIMS`, the `{type:"ids"}` branch in `buildSession`, or
    `.claude/card-links.js`.**
  **📖 `docs/learning-science.md` — READ BEFORE CHANGING THE SCHEDULER'S GRADUATION RULE, THE STUDY PAGE'S
  REVEAL PATH, A MINIGAME'S FEEDBACK, OR ANYTHING THAT DECIDES HOW A READER MEETS A CARD.** The findings
  with their effect sizes and sources, an honest audit of what Folio already got right, and the twenty
  proposals with what each would look like to a reader — thirteen of which are now built, and the file
  says which.
- **TEN THINGS A READER COULD NOT DO, AND NOW CAN (Sep 2026, out of the field audit).** The scheduler and
  the session were sound; what was missing was everything a reader wants to do ABOUT a session. Each is
  small on its own and three of them carry a decision worth keeping.
  · **A SESSION FOLLOWS THE READER BETWEEN DEVICES** (`S.handoff` / `HANDOFF_MAX_AGE` / `deviceId` /
    `writeHandoff` / `handoffOffer` / `handoffRowHTML`). Progress already synced; the QUEUE did not. It
    rides in the progress blob, is written by `persistStudy` (**and never SAVED from there** — that runs
    on every render, and `grade()` saves anyway), and is **offered only to a device that is not the one
    that wrote it**, which is what `dev` is for. **FOUR HOURS AND THEN IT IS GONE**: a queue is a fact
    about a sitting, and yesterday's resurrecting itself would be worse than no handoff at all. It routes
    with the offer as `resume`, so a handed-over session and a reloaded one arrive by exactly one path.
  · **"I SIT THE EXAM ON THE 14TH"** (`deadlinePlan` / `openDeadline` / `REV_PER_NEW` / `LEAD_DAYS`; the
    **Ready by a date** row). **THE HONEST ANSWER INCLUDES "NO"** and that is the more useful half: it
    says the new cards a day needed, the REVIEW load that pace generates (a rule of thumb, labelled as
    one), and how many cards would be met in the last week and therefore **seen rather than learned**.
    Setting the pace raises the deck's review ceiling with its new-card figure. Off the pooled review's
    sheet: the review is every deck at once and has no end to be ready by.
  · **THE CARDS THAT KEEP BEATING YOU** (`LEECH_ROWS` / `leechCards` / `leechPanelHTML`). `SCHED.leech`
    has been 8 since the port and nothing anywhere showed a reader which cards those were, Anki
    suspending a leech where Folio deliberately does not. Twenty rows, worst first, each opening Card
    info with its actions attached. **OWN ACCOUNT ONLY**, and not out of modesty about the data: every
    action on the row acts on YOUR schedule.
  · **THE FORECAST REACHES 180 DAYS** (`FORECAST_HORIZONS` / `fcDays` / `forecastCardHTML` /
    `wireReviewStats`). Past three weeks the bars bucket by WEEK, and **the peak is marked** — the load
    balancer exists to flatten it, is off by default, and a reader who cannot SEE a pile-up has no reason
    to turn it on. **A PEAK IS ONE BAR**: several tied at the top is a plateau, and marking all of them
    says only that the chart has a maximum. The horizon is module-level, like the glossary record's sort.
  · **THE READER'S OWN NOTE ON A CARD** (`S.notes` / `CARD_NOTE_MAX` / `cardNote` / `setCardNote` /
    `cardNoteHTML`). **It is ANNOTATION, NOT EDITING, and the two must never meet** — `ADMIN_EDITS` is
    published to every reader through the content overlay and this is private to its writer — so it rides
    in `PROGRESS_FIELDS` with the flags. A real `<textarea>` rather than a contenteditable: plain text has
    nothing to sanitize, and the units and spelling passes walk text NODES and so cannot reach a field's
    value and rewrite what somebody wrote. Delegated once for the document, six surfaces drawing a card back.
  · **A TIME BOX** (`boxMs` / `boxFrom` / `BOX_CHOICES` / `boxSpent` / `openTimeBox` / `startBoxTick`).
    **It is checked at the GRADE, never on the tick**: a session that closed itself while the reader was
    reading an answer would be a feature that takes work away. Session-scoped and not in `S`, and it rides
    in the `STUDY_KEY` record so a reload keeps it.
  · **RECALL IN FULL** (`deckRecall` / `setDeckRecall` / `.freerecall` / `.fr-said`), a POLICY beside
    `deckAttempt` in `DECK_OPT_INHERIT`, off by default. **WHAT IS WRITTEN IS SHOWN BESIDE THE ANSWER AND
    THEN THROWN AWAY** — a matcher over free prose would mark a right answer wrong, which is the one
    failure that would stop a reader writing — and **the box is removed at the reveal**, since leaving an
    editable copy invites improving a recall after seeing the answer.
  · **TRY TEN CARDS** (`SAMPLE_N` / `sampleIds` / `PAGES.sample` at `#sample/<id>`). **IT WRITES
    NOTHING** — no `S.active`, no `S.cards` — which matters more than it sounds, XP being
    `Object.keys(S.cards).length` and a level buying a chest, so a sampler that scheduled its cards would
    hand a browsing reader levels and chests for reading ten cards. **The ten are the collection's OWN
    first ten**, unstudied ones skipped: a plan is a running order and the opening cards are where a
    collection introduces itself.
  · **UNDO NAMES THE CARD IT WILL GIVE BACK** (`undoLabel`), and **THE FOUR GRADE BUTTONS SAY WHAT "4d"
    MEANS** (`gradeExplainHTML`) — one line in the `?` bubble keyed to the card in hand and derived from
    the same `preview` the buttons are drawn from, so the sentence and the numbers cannot disagree.
  · **THE SHORTCUTS ARE WRITTEN DOWN, AND `?` IS WHERE** (`KEY_SHEET` / `openKeySheet` / `closeKeySheet`
    / `.key-sheet`). **The table is keyed by PAGE and prints the current page's keys under the ones that
    work anywhere**, because a list of every shortcut on the site is a list in which the four that apply
    here are hidden; a page with none says so in a sentence rather than being drawn empty. It is in
    `render()`'s close list beside `closePageHelp()`, and its `?` handler carries the `/` search
    handler's guards exactly. **Its scrim is `#000`, never `var(--ink)`**: that token is the LIGHTEST
    thing a dark theme has, so an ink-mixed scrim is a white veil at night — `test-layout.js`'s
    `scrimCheck` catches it statically. **Every row is a handler that exists** (Nov 2026 re-inventory: the
    Sep table promised card-browser, Timeline and reader-Esc keys nothing listened for) — add a row only beside
    the handler it describes. **It is a real modal**: `.key-sheet` is in `OVERLAY_SEL` (a study grade cannot
    fire under it), a window CAPTURE listener swallows every other key while it is open and holds Tab inside
    it, and focus returns to the opener. **A page that owns `?` keeps it**: the `?` handler yields on
    `e.defaultPrevented`, so the Atlas canvas's `?` still opens About, whose "Every keyboard shortcut" link
    opens the sheet; any `[data-keysheet]` opens it, and Settings' Guides row (`data-keysheet="all"`) lists
    every page's keys for a touch reader.
  · **AND THE HOME PAGE SAYS HOW FAR THE NEXT ARTEFACT IS** (the `nextChest` block in `PAGES.home`,
    `.rv-chestnext`). **It names the NEAREST channel and only that**: four lines would be a scoreboard
    for something meant to be a small pleasure. **It is silent while a chest is already WAITING**,
    `chestBannerHTML` being on screen directly above saying so.
  · **AND THE CARDS YOU GET RIGHT SLOWLY** (`SLOW_ROWS` / `SLOW_MULT` / `SLOW_FLOOR_DS` / `medianOf` /
    `slowCards` / `slowPanelHTML` / `.rs-slow`). **The bar is the READER'S OWN MEDIAN, never a constant**
    — how long an answer takes is a fact about the reader, the deck and the device — with a floor so a
    fast reader does not meet a list of five-second cards. **The MEDIAN on both sides**, one answer
    interrupted by a doorbell being worth `REV_MAX_DS`. **Two answers minimum**, and **learning steps are
    excluded outright** (`REV_ST.relearn` — note the key is `relearn`, not `relearning`, and a comparison
    against the wrong name is silently always false). Own account only, for `leechPanelHTML`'s reason.
  · **AND A READER CAN ASK FOR LESS DATA WHATEVER BROWSER THEY ARE ON** (`lightMode` /
    `S.settings.saveData` / `.ci-held` / `.ci-hold`). `navigator.connection.saveData` **does not exist on
    Safari or Firefox**, so six places asking it longhand all answered false and a reader had no way to
    ask. `lightMode()` is the one door, ORing the reader's switch with the hint so it can only ever ask
    for LESS. It stops the idle warms and **holds each card's picture back behind one press**, the `src`
    riding in `data-src`. **The frame stays**, dashed and labelled: a picture silently absent looks like a
    card that has none. **The predicate cannot be written `!!(navigator.connection && …)` beside a sweep
    that replaces `!(navigator.connection && …)`** — the double-bang CONTAINS the single-bang form, so the
    sweep rewrote the function into a call to itself.
  · **AND THE ONE CARD FORMAT WITH NO TEXT ALTERNATIVE HAS AN OPT-IN ROUTE THROUGH IT** (`mapNeighbours`
    / `andList` / `S.settings.mapAlt` / `.mc-alt`). The sentence that cannot be written is a DESCRIPTION
    OF THE SHAPE; the neighbours drawn around it can be said in words without describing anything. **The
    neighbours are COMPUTED, never authored — and NOT by shared edges**, which was wrong by a quarter,
    silently: the shapes are simplified per state, so a border is two chains that diverge, and an exact
    edge test missed CALIFORNIA–OREGON. **A reader told a list that rules out the right answer has been
    handed the one kind of output this site must never produce.** It is a PROXIMITY GRID instead — each
    boundary walked, the cells it passes stamped — which finds 107 at every cell size from 0.03° to 0.08°,
    the geometry deciding rather than the parameter. Run at idle, cached. **It is filled in by
    `startCardGlobe` and not by `cardMapHTML`**, the shapes being lazy, and the slot **ships hidden in the
    markup** rather than being created on demand, `#toast`'s own rule. **OFF BY DEFAULT AND THE COPY
    STATES THE TRADE**: for many readers a list of neighbours is a SHORTER route to the answer than the
    outline, so this makes the deck easier — the reader's trade to make.
  · **AND A PERSON HAS AN ADDRESS** (`PAGES_u` at `#u/<username>`, plus the five places a route is
    registered — `PAGES`, `valid`, `PAGE_META`, the boot/hashchange parsers, the hash writer and
    `setActiveTab`, which maps it to `account`). **The username is the right name for the address**, being
    what a reader already types into the Add-a-friend box. **WHAT A STRANGER SEES IS THE HONEST HALF**:
    `progress` is RLS-scoped, so this page cannot show a stranger somebody's streak however it is
    addressed — and rather than 404ing or pretending, it resolves the username against `profiles` and
    shows the name, the photo, the theme and one button that adds them. Your own username routes to your
    own account page; an accepted friend gets exactly `acctFriendView`; **signed out it asks for a
    sign-in** rather than reporting that the person does not exist. The identity line carries a **copy
    link** button built from `location.href` minus its fragment.
  · **AND A FRIEND'S PROFILE OPENS ON YOU AND THEM** (`versusHTML` / `streakLive` / `daysStudied` /
    `firstName` / `.vs-card`). **It costs no schema and no second fetch** — every figure is derived from
    the blob that page already reads, exactly as the same figure is derived from your own, so a row cannot
    contradict the page below it. **A STREAK IS ONLY LIVE IF IT WAS TOUCHED TODAY OR YESTERDAY**:
    `bumpStreak` resets the count only on the next day studied, so printing a stale one compares against
    something that is not happening. **Nothing is ranked beyond the pair** — a wider standing would have
    to be published somewhere `progress` is not.
  **📖 `docs/study-records.md` — READ BEFORE CHANGING ANY OF THESE.** Besides the flags, the browser and
  the logs it now carries the account of this batch, moved out of here: what each affordance was missing,
  the measurements, and the shared-edge neighbour test that was wrong by a quarter with nothing to say so.
  **Re-run after touching any of them: `.claude/test-review-decks.js` (which pins BOTH sheet row lists
  EXACTLY — a row added here fails there until that assertion is updated, which is the point of pinning
  it), `test-learning.js`, `test-reset.js` and `test-account-switch.js` (`PROGRESS_FIELDS` grew twice).**
- **Undoing a grade** — `undoStack` / `undoSnapshot` / `undoGrade` inside `PAGES.study`, reached by the
  `#undoGrade` button in the study bar (rendered only when there is something to undo), by **Ctrl/Cmd+Z**,
  and by "Undo the last card" on the completion screen (where the queue is empty and there is no card left
  to press the button on).
  **A grade is LOSSY** — the old interval, ease and due date cannot be derived back out of the new ones —
  and `grade()` writes in five places at once, so the undo is a snapshot of exactly those (`S.cards[id]`,
  today's `reviewLog` row, `S.reviewDay`, `S.intro`, `S.streak`) taken in `doGrade` **before anything is
  written and before `queue.shift()`**, plus the queue itself, which is what restores a requeued learning
  step as faithfully as a graduated card.
  **The card comes back AT ITS QUESTION, and at the PHRASING the reader was actually shown.** A reader
  undoing a grade wants to ANSWER the card again, and a card whose answer is already on screen cannot be
  answered — it can only be re-scored against prose they are looking at — so `studyRevealId` is cleared,
  and `undoSnapshot` records **`qi: qIdx`**: `renderCard` picks a phrasing at random when `qIdx` is null,
  so an undo that did not record it would bring the card back asking something else, which reads as the
  undo having fetched a different card. **Two things it deliberately does NOT take back**, both additive
  and harmless: a badge or level-up already announced (`checkAchievements` only ever adds) and a Card of
  the day already dropped into the review list.
  **IT STEPS BACK ONE CARD, NOT TWO** (`UNDO_GUARD_MS` (90) / `undoAt`): there are three ways in, and a
  press that reached two of them, or a key held a moment too long, popped two snapshots — the reader
  losing the card they meant to fix AND the one before it, which is the one outcome an undo must never
  produce. **It is deliberately a TIME guard rather than a flag cleared on the next render**: the render
  is what the second press races.
  **The Ctrl+Z guard is not `!typing`**: the cloze box takes focus as each card opens, so refusing
  whenever it is focused would mean the shortcut never fired at the one moment it is wanted — the card
  AFTER the misclick. It yields to the browser's own typing-undo only while the box actually holds a typed
  guess. (That autofocus is **keyboard-machines only** — `setupCloze` skips it under `touchDevice()`,
  i.e. `(hover:none)`: on a phone it summoned the on-screen keyboard over half the card before the reader
  had decided to type. The guard is unaffected.)
  **THE FIELD IS AS WIDE AS THE TEXT IN IT, MEASURED** (`.blank-sizer`). It was `max(4, length + 1) + "ch"`,
  and **`ch` is the advance of the digit "0"** — far wider than a lowercase letter in the card's serif — so
  a typed "Cycladic civilization" reserved room for twenty-two zeroes. **A count of characters cannot size
  a proportional font at all.** Each field carries a hidden sizer span beside it, `font:inherit` from the
  same parent, whose `offsetWidth` sets the field's px width: that picks up the face, the letter-spacing
  AND the reader's own text-size setting without naming any of them. **The two candidates rejected are
  worth knowing** — `getComputedStyle(el).font` is not reliable cross-browser, and a canvas `measureText`
  cannot see letter-spacing. It must be `position:absolute` and `visibility:hidden` and **never
  `display:none`**, a box with no layout having no width to read; the empty field falls back to the CSS
  `min-width`; and **`gradeCloze` removes the sizers** with the fields they were measuring.
  **The shortcuts are written down in the grade bar's `?` bubble** (`.ghb-keys`) — Space reveals, 1–4
  grade, Enter is Good, Ctrl+Z takes the last one back. **…AND NEITHER THE BUBBLE'S KEYS NOR THE BUTTONS'
  DIGITS ARE SHOWN ON A PHONE**: `.grade .gk` and `.grade-help-bubble .ghb-keys` are both `display:none`
  in the ≤640px block, since they describe a keyboard a phone has not got. **Hidden, not removed from the
  markup**, because the same markup is what a desktop reader gets. The `.gk` rule covers the whole phone
  range, so the two cannot disagree about where a phone starts.
  **📖 `docs/study-page.md` also carries this bullet's account, moved out of here.**
- **The grade bar is ONE row below 430px** (Aug 2026). Two rows of two plus a help/suspend row took about a
  quarter of a phone screen, over a card whose background already runs several screens. Four columns fit once
  `.gk` goes — those digits name keys a phone does not have — and `body.grading .stage`'s bottom padding drops
  from 206px to 150px to match.
- **The grade bar's fold chevron and its short state were REMOVED (Oct 2026, on request).** The bar has one
  height; below the four grades the phone's row is two equal halves, the `?` as wide as the two left grades and
  Suspend as wide as the two right (`.grade-wrap` `1fr 1fr`; with an Undo to offer, three equal thirds with Undo between `?` and Suspend). The history is in
  `docs/study-page.md`. **📖 `docs/study-page.md` — READ BEFORE CHANGING THE GRADE BAR, THE UNDO OR THE GLOSS POPUP.**
- **Undo is repeated INSIDE the grade bar on a phone** (`#undoGradeBar`, `.gb-undo` — Aug 2026, on request).
  The study bar's `#undoGrade` sits at the top of a card that runs several screens, so on a phone the one way
  back from a misclicked grade was scrolled off screen at exactly the moment it was wanted. The grade bar's copy
  takes the `undo` cell of `.grade-wrap`'s phone grid (`"help undo suspend"` in thirds, via `.grade-wrap:has(.gb-undo)`), between the `?` and Suspend. It is a SECOND button rather than a moved one because the grade
  bar only exists once the answer is revealed, and the study bar's copy still has to be there before that;
  `body.grading .study-shell .undobtn{display:none}` is what keeps a revealed card from showing two, and
  `.grade-wrap .gb-undo{display:none}` keeps the desktop on the study bar's single copy. Both halves are
  asserted by `test-layout.js` — a duplicate and a disappearance look identical in a screenshot of one state.
- **FLAGS, SET DUE DATE, FORGET, AND THE CARD BROWSER (Aug 2026, on request).** Folio records a great deal
  about every card — a state, an interval, an ease or a stability, a lapse count, tags, and since Aug 2026
  every individual review — and gave a reader no way to look at any of it except one card at a time. These
  four land together because they are one gesture: find the card, then do something to it.
  · **A FLAG IS NOT `cardColor`, and the two must never be merged however alike they look.** `cardColor` is
    an ADMIN's private marker, published to every reader through the content overrides; a **flag**
    (`S.flags[id]` → 1–7) is the READER's, rides in their own progress, and nobody else ever sees it. Anki's
    seven, in Anki's order and under Anki's names. **The chord has to be Ctrl** (1–4 are the grade keys) and
    fires even with the cloze box focused. **Setting the flag a card already carries CLEARS it**; the sheet
    toggles on ONE card and SETS on many. **It is in `RESET_KEEPS`** — an annotation, not history. The
    colours are **tokens** (`--flag-1` … `--flag-7`, with night and high-contrast values), the dot is never
    coloured TEXT, and flagging repaints the CARD (`renderCard()`, never `render()`) so a revealed answer
    is not taken away.
  · **`schedSetDue` and `schedForget` are PURE and live above the `/* SRS */` marker**, beside
    `schedAnswer`, so `test-cards.js` walks them as arithmetic and the undo snapshot stays valid. They
    belong to the scheduler rather than to a button, or the rules behind them would exist in as many places
    as offered the action. Set due date takes Anki's own input (`7`, `7!`, `4-7`); a **new or learning card
    becomes a REVIEW card**, or the next grade silently overwrites the date; a **range is resolved per card,
    seeded by the card's own id**, so a hundred cards spread and a re-run lands on the same days. **Forget
    KEEPS the record** — Folio's XP is the number of distinct cards studied, and `first` is what every
    per-deck new count derives from — while the FSRS memory state always goes.
  · **THE BROWSER (`PAGES.browse` at `#browse`)** — a searchable, sortable table over `availableCardIdSet()`,
    which is the right universe rather than every id in the tree. Selecting rows raises a bulk bar; a row
    opens Card info, where the same actions live on one card. **The search is the half that matters** and is
    Anki's syntax cut to a documented subset (`is:` `flag:` `prop:` `deck:` `tag:` `introduced:` `rated:`,
    ANDed, negatable, quotable). `browseTokens` / `browsePredicate` are **PURE**. **An unknown operator
    stays FREE TEXT** and **an operator with a nonsense value matches NOTHING** — both failures look like
    "the search is broken" from one side only. **`BROWSE_PAGE` (300) is a PAGE, not a ceiling**, grown by an
    IntersectionObserver on a sentinel (a scroll listener cannot see a first page that does not fill the
    window). The query, column and selection are module-level and deliberately NOT in `S`. **Two ways in**,
    both asserted: the account page — **including the SIGNED-OUT one** — and a deck's long-press sheet.
- **THE PER-REVIEW LOG (Aug 2026, on request)** — `S.revlog`, one row per answer, written by
  **`logReviewEntry`** from `grade()` and read by **`revRead`** / `revForCard` / `revWindow`. The daily
  `reviewLog` below keeps three numbers a day; this keeps what a day cannot — which card, which button,
  from what interval to what, and how long the answer took. **It landed before the screens that read it,
  deliberately**: a card record holds only its LATEST review, so every day the log is not being written is
  detail no later release can reconstruct.
  · **THE ROW IS AN ARRAY and its shape lives in exactly TWO places** — `logReviewEntry` writes it and
    `revRead` unpacks it. `[id, t, g, st, prevMin, nextMin, ease100, ds]`: `t` in plain **ms** (the unit
    every other stamp uses), `prevMin`/`nextMin` **both in minutes** (a field that is sometimes days and
    sometimes minutes reads correctly and computes wrongly), `ease100` an integer and whichever number the
    card's scheduler uses, `ds` tenths of a second.
  · **THE DURATION IS CAPPED at `REV_MAX_DS` (60s, Anki's own `maxTaken`)** — a card left open over lunch
    would otherwise claim two hours. Measured by the STUDY PAGE (`shownAt`); a grade with no timing logs a 0
    rather than refusing, because a missing duration must never cost the schedule.
  · **IT IS NOT IN THE SYNCED BLOB — it has a table of its own** (`review_log`, schema block 10; **the user
    must run it once**, and `revTableMissing` turns a 404 into a silent no-op meanwhile). Insert and delete
    but deliberately **no update policy**. `revlog` came OUT of `PROGRESS_FIELDS` and **`progressBlob()` is
    what the push now sends**; `extractProgress()` still includes it, the guest stash being a whole device
    state. **That split opened an account-switch leak**, so `applyProgress` clears `S.revlog` and removes
    `REV_SYNC_KEY` — **except on the SAME account** (`applyProgress(p, keepLog)`, Oct 2026, on a bug report:
    the home page's at-the-desk times "suddenly reset" hours into a study day). The boot reconcile and a
    sign-in by the device's own account pass `keepLog`: the progress row never carries the log, so adopting
    it wiped the day's rows and zeroed every figure read off them (Today / This week time, the pace behind
    the banner's estimate, Card info) while the card counts in the blob stood. The push is incremental on a high-water timestamp with
    `Prefer: resolution=ignore-duplicates`, and `resetProgress` calls `revWipeRemote()`. `REV_CAP` (20000)
    is a LOCAL bound, not a limit on the archive. **This is the bullet to read before adding anything else
    that grows per review: give it a table.**
  · **UNDO TAKES BACK ITS OWN ROW BY IDENTITY** (`lastRevRow` → the snapshot's `revRow` → `undoRevRow`).
    The snapshot is taken BEFORE the grade, so it cannot hold a row that does not exist yet; `grade()`
    leaves the row in `lastRevRow` and `doGrade` copies it on afterwards. **"Remove the last row" takes
    somebody else's review off** and **a recorded length silently keeps the phantom one**.
  · Read by **Card info** (`I`, Anki's key) and the **Answer buttons** card, deliberately different shapes:
    the state block is complete for every card ever studied, the history can only show what the log holds,
    and the panel says which it is rather than fabricating rows. **AN OVERLAY OVER THE CARD OWNS THE
    KEYBOARD** (`OVERLAY_SEL` / `overlayOpen`) — this panel forced it, a reader pressing `3` over Card info
    having graded the card underneath invisibly. ONE list, shared with the page swipe.
- **Review history + statistics:** `grade()` calls **`logReview(mature, correct)`**, which tallies
  `S.reviewLog["YYYY-MM-DD"] = [reviews, matureCorrect, matureTotal, deciseconds, correct, answers]` (in `defaultState()` and
  `PROGRESS_FIELDS`; the last three since Oct 2026, on a bug report — "when I switched to another device, it reset my
  time for the day" — because the home page's Today / This week time and recall were read off `S.revlog`, the
  device-local window that is never pulled, so a second device showed the day at zero; `homeWeekHTML` now reads
  them here and falls back to the window only for a day whose row still has three slots). **The day's deciseconds are NOT capped at 60 s an answer** (Nov 2026, on request): the study page passes each card's ACTIVE time — the study ticker's own count while it was on screen, tab visible, reader not idle past `STUDY_IDLE_MS` (`cardActiveNow`) — and `logReview` adds it whole; the per-review row's `ds` keeps `REV_MAX_DS`. **This log has to exist**: a card record keeps only its *last* review, so past-day
  history is unreconstructable from `S.cards`. "Mature" = the status was `review` *before* the grade (hence
  `preStatus`); correct = anything but Again. Pruned to `REVIEW_LOG_DAYS` (400). Rendered by
  **`reviewStatsHTML`** as a study heatmap, a 90-day true-retention figure (`—` when nothing mature has been
  reviewed — never a made-up 0%) and a 14-day forecast. **The heatmap starts on the day the account was
  created**, never later than `firstLoggedDay` (or a guest's migrated history would be hidden), rounded back
  to that week's Monday (the grid is 7 rows of `grid-auto-flow:column`, so day 0 MUST be a Monday).
- **Deck statistics + "Beyond the cards"** (the account page, and a friend's — both take a `prog`).
  · **`renderDeckStats`** — a picker over `statScopes()` driving `deckStatsPanelHTML`: a studied/total bar
    and eight tiles. **Everything is DERIVED from the card records**, deliberately: a per-deck review log
    would start on the day it was added, so every deck already worked through would read as empty.
  · **`exploreStatsHTML`** — what a scholar does *around* the cards, fed by three progress fields
    (`glossSeen`, `placesSeen`, `gameLog`) that exist because **a popup and an Atlas panel leave no other
    trace**. **Both meters count against the set they are measured by, NOT the whole register**, and each
    was wrong once the same way (412 of 258 countries; a retired term pushing the figure past the total).
    Keep new callers on `countryNameSet` / `countryTotalCount` / `countrySeenCount` / `glossSeenCount` /
    `glossTotalCount`. **`SEEN_CAP` must stay above the SHIPPED universe of both registers, by 20 %** — these are
    shown as progress towards completion, so a prune makes a count go backwards; `test-discovery.js`
    asserts the clearance (universe × 1.2) against the real data files, and **if it fires, raise the cap, don't
    trim data.** Oct 2026: the glossary (6,058 terms) outgrew the old 6,000 and CI's fast job went red at
    test-discovery; the cap became 9,000. Dec 2026: 14,376 terms outgrew that too, and the cap is now 18,000 (fully seen, glossSeen ~446 KB). Worst case for the synced blob, measured with the real slugs and a
    13-digit timestamp (~31 bytes a glossary entry, ~28 a place): a reader who has opened every term and
    place carries 187 KB (glossSeen) + 34 KB (placesSeen) = 221 KB, the growth the raise allows over the old
    cap being 58 terms (1.8 KB); the 9,000 backstop itself would be ≤ 529 KB if both registers ever filled it.
  · **Discovery marks**: `markSeen` **returns `true` only on first sight**, and that return is the whole
    signal — capture it at the top, since anything asking at render time is always told no. **The
    UNDISCOVERED term is the marked one** (`data-new`, `--newterm` teal); a read term renders exactly as
    glossary links always have. First opening also shows a gold chip with a ring splash and a chime,
    suppressed inside the Find-it game. Four achievements ride on the same counts.
  · **TIME STUDIED AND TIME READING ARE KEPT FOR EVER, NOT JUST FOR TODAY** (`S.studyTotal` /
    `studyTotalMs` / `readTimeAdd` / `readTimeToday` / `readTimeTotal` / `startTimeTicker`; Aug 2026, on
    request). The study page has counted the day's time on cards since it shipped; this is the same ticker
    factored out and pointed at two more places — a lifetime total beside the daily one, and the LIBRARY,
    where `S.reading[bookId].secs` rides on the record that already held the reader's place and already
    synced. Both are tiles in "Beyond the cards" and both carry badges (1/10/50/100 hours studied,
    1/5/25 hours in one book), tested at the moment they are earned like the collector's. Two faults worth
    remembering: **`setReadingPos` REPLACED the reading record rather than merging into it**, so the new
    clock would have been wiped on every scroll; and the lifetime back-fill, written at boot, called
    `todayStr()` — a `const` arrow declared a thousand lines further down — and threw on the temporal dead
    zone, which is why it is a LAZY accessor. **A back-fill that needs something the module has not
    finished defining belongs in an accessor, not at boot.**
  **📖 `docs/study-records.md` — READ BEFORE CHANGING ANY OF IT.** The flag palette's contrast reasoning
  and the browser's column and breakpoint decisions, the row-shape arithmetic and the sheet's flex rules,
  the heatmap's `.hm-pre` blanks and its month-label collision rule, and the discovery chip's box-shadow
  rings and why they can never be a scaled pseudo-element.
- **Deep time (years before the present).** A card's sort year is a plain signed number, so a prehistory
  card is just a very negative one (`-3300000` = 3.3 Mya). Three pieces carry that: **`cardYears(c)`** reads
  `answerDate` and now understands `"2.6 million years ago"`, `"3.3 to 2.6 million years ago"`,
  `"780,000 years ago"`, `kya`/`Mya`/`Gya`, **`BP`** and the RANGE forms of both (`"4.2 – 2 Mya"`,
  `"115,000 – 11,700 BP"` — the two the date line is written in since Aug 2026, where the unit is written
  once and carries leftwards), consuming each match so the BCE/CE rules can't re-read its
  digits (before this the prehistory deck sorted on the *discovery* years in the prose — `1925`, `2011` —
  because `\b(1\d{3}|20\d{2})\b` was the only rule that matched); the BCE rules also accept comma grouping
  now, or `"around 10,000 BCE"` parsed as the year 0. **`yearLabel(y)`** is the single formatter — `Gya` /
  `Mya` / `kya` above 10,000 years, `BCE`/`CE` below — used by `chronoLabel` and `fmtYearSpan`.
  **`parseChronoYear`** (the editor's chronology field) accepts everything `yearLabel` emits, so the field
  **round-trips**; keep that true if you touch either. In a range like `"3.3 to 2.6 million years ago"` the
  unit carries leftwards only when the first number is small and ungrouped — `"700,000 and 1.5 million
  years ago"` is not two millions.
- **CARDS CARRY CATEGORISING TAGS** (`card.tags`, Aug 2026, on request) — the card-side sibling of the glossary's
  `GLOSSARY_TAGS`, in the SAME vocabulary: tag 1 is the KIND (`era`, `hominin`, `place`, `industry`, `object`,
  `practice`, `concept`, `fossil`, `culture`, `event`, `people`, `person`, `animal`, `building`, `theory`), then
  the subject areas (`archaeology`, `palaeontology`, `geology`, `science`, `history`, `prehistory`, `evolution`,
  `genetics`, `technology`, `art`, `geography`, `nature`, `climate`, `migration`), then the specifics — a
  country, a region, a period. Written by
  `node .claude/add-card-tags.js <batch.json>` (3–8 tags, lowercase, and it warns about a tag no other card
  shares — one that can never group anything); carried by `serializeCardData` beside `sources`.
  **THIS BULLET SAID "EVERY SHIPPED CARD IS TAGGED" AND THAT WAS FALSE BY 467 CARDS** (measured Sep 2026,
  14.5% of the corpus, while repairing `gr-334`). **`add-card.js` HAD NO TAGS GUARD** — where it REFUSED a
  card with no `difficulty`, it took one with no tags in silence — so the gap arrived in whole contiguous
  batches (`gr-611`–`gr-760`, `cnh-147`–`cnh-230`, `us-061`–`us-100`, `wh-151`–`wh-200`) rather than card by
  card, and nothing anywhere reported it: an untagged card simply falls through to the `answerType`
  fallback below and draws slightly worse Multiple Choice distractors, which **no reader would ever think
  to report**. **IT HAS ONE NOW** (Sep 2026), refusing rather than defaulting for `difficulty`'s own reason
  — there is no safe guess, only an invisible one — and **its rules are `add-card-tags.js`'s, SLICED OUT BY
  TEXT, with the run STOPPING if the slice fails**, so the two tools cannot come to disagree about what a
  tag is. **THE 467 WERE A CONTENT PASS OF THEIR OWN AND IT HAS SHIPPED** (Sep 2026): the corpus is
  3,215 of 3,215 tagged. **Count them rather than quoting a figure here:**

      node -e "global.window={};console.log(require('./.claude/card-io.js').loadCards().cards.reduce((a,c)=>(a[!c.tags||!c.tags.length?'no':'yes']++,a),{yes:0,no:0}))"

  The claim was prose rather than a figure, so **`check-claims.js` could not see it** — which is that
  tool's own stated blind spot arriving in the one file it exists to keep honest.
  **HOW THE 467 WERE TAGGED, because it is the method rather than the batch that is worth keeping.**
  The pairing rule gives every card a glossary entry for its OWN ANSWER TERM, tagged in the SAME
  vocabulary by the same rules — so the categorisation had already been made once and could be READ rather
  than re-derived. **460 of the 467 had such a term** and the transfer is not a guess: measured over the
  2,695 already-tagged cards that have a tagged pair, the two sets are **IDENTICAL on 59% and overlap 0.87
  by Jaccard**. Three things the measurement then forced.
  **A COLLECTION TAG HAS TO BE TOPPED UP, BECAUSE THE GLOSSARY IS DECK-AGNOSTIC AND THE CARDS ARE NOT.**
  A glossary term deliberately carries no `china` tag (China being that file's default context) while
  **all 137 tagged China cards carry one** — so a straight transfer would have left them unable to group
  with their own collection. The top-up is measured per collection at the 85% line rather than chosen:
  `greece` 98%, `china` 100% + `history` 91%, `north america` 98% + `united states` 93%, `place` + `geography`
  100% on `gw-`, and **nothing at all on `wh-`**, which is right — World History spans everything.
  **TAG 1 MUST BE A KIND OTHER CARDS ALSO LEAD WITH**, and that is arithmetic rather than taste:
  `tagKinship` scores a shared first tag at FOUR and then runs `if (ta[0] !== tb[0]) n = Math.min(n, 2)`, so a
  card whose leading kind is unique is **capped at 2 against every card there is** and its distractors come
  out of a flat field of ties — the exact failure tags exist to fix. Four of the glossary's leading kinds had
  no card behind them: `creature` was KEPT (four cards take it and they are exactly the four that should
  group), and `site`, `territory` and `symbol` were REORDERED rather than dropped, each already riding as a
  secondary tag on 4, 30 and 1 cards. **`law` and `architecture` still lead exactly one card each** —
  pre-existing, named here so the next session measures rather than re-finds it.
  **WHAT IT BOUGHT, MEASURED**: the three closest siblings of a newly tagged card now score a mean kinship of
  **7.35**, where an untagged card scored 1 or 0 against everything in the corpus; one card (`gr-741`
  Hyphasis, the only `river` in Greece) has two real siblings rather than three.
  What they are FOR is **Multiple Choice**: `cardKinship(a, b)` counts the tags two cards share, weighting the
  first heavily (the kind is worth four subject areas) and capping the score when the kinds differ, and
  `buildChallengeQuestions` offers the three closest cards as the wrong answers. Before this the distractors
  were three cards of the same rough `answerType`, which on a prehistory deck put nearly everything in one
  bucket — a stone industry answered against a cave, an ice age and a fossil, where the odd one out was the
  right one. Now the Mousterian is answered against the Oldowan, the Acheulean and the Aurignacian.
  `answerType` survives as the fallback for a card with no tags (a community deck's).
- **CARDS CARRY A DIFFICULTY, AND THE MINIGAMES DRAW UNDER IT** (`card.difficulty`,
  `CARD_DIFFICULTY_MIN/MAX`, `GAME_MAX_DIFFICULTY`, `cardDifficulty()`, `difficultyOK()`,
  `gameCardIdSet()`; Aug 2026, on request). An integer **1–5 rating HOW WELL KNOWN THE ANSWER TERM IS to
  the general population** — not how hard the card is, which is a different question and conflating the
  two is the one way this scale stops meaning anything. **Every shipped card is rated**; run
  `node .claude/test-difficulty.js` for the distribution rather than quoting one.
  · **THE SCALE** (stated identically in app.js, `.claude/add-card-difficulty.js`, `add-card.js` and here
    — keep the four in step): **1** household name (Stone Age, Homer, Sparta); **2** generally familiar, an
    ordinary secondary education reaches it (Neolithic, Knossos, Lascaux); **3** known to the interested
    (Linear B, hoplite, helots); **4** specialist (Gravettian, megaron, bucchero); **5** highly obscure
    (`qa-si-re-u`, Nichoria, Iguvine Tables). **Rate the WORD a stranger would be shown**: a subtle card
    about `Homer` is still a 1, and a beautifully clear one about `qa-si-re-u` is still a 5, because a
    reader who has never met a word cannot be eased into recognising it by prose.
  · **WHAT IT IS FOR IS THE DAILY GAMES, AND STUDY IS UNTOUCHED.** A study card arrives with three hundred
    words behind it and comes back tomorrow if you miss it; a minigame deals the term COLD. Every card is
    studiable at every rating, and `availableCardIdSet` knows nothing about difficulty and must not learn.
  · **`gameCardIdSet()` IS THE ONE DOOR** — `availableCardIdSet()` narrowed by `difficultyOK` — and every
    card-fed game goes through it, so a sixth game added later reaches for this instead and is covered
    without anybody remembering the rule. It filters the **distractors** too: a round whose wrong options
    are all unanswerable is answerable by elimination and teaches nothing.
  · **AN UNRATED CARD IS TREATED AS TOO OBSCURE, deliberately** — erring the other way lets one card deal
    an unanswerable round silently. The cost is that the failure is silent in the other direction too, so
    `add-card.js` REFUSES a new card without a rating rather than defaulting one.
  · **THE READER SEES IT, AS FIVE STARS**, and **there are TWO ratings**: `card.difficulty` is an
    EDITORIAL judgement made once, and once a card has `CARD_STATS_MIN` (20) answers the stars show the
    COMMUNITY figure instead (anonymous per-card grade counts, `bump_card_grades`, schema section 13,
    **run on the live project since Sep 2026**; a database without it simply keeps the editorial rating). **Only a
    reader's first `CARD_STATS_SIGHTINGS` (3) answers count**, on the card record's own `c.seen`, so the
    figure measures how hard the card is to LEARN rather than how long the deck has been in use — and
    **undo reads the snapshot, never the review log**, since `REV_GRADE_NAME` is capitalised where
    `CARD_GRADE_KEY` is not and a withdrawal that silently matched nothing would leave a vote unearned.
  · Written by `.claude/add-card-difficulty.js` in batches, editable per card in Admin → Cards, carried by
    `serializeCardData` and restored by `revertCard` — **a serializer that forgot it would strip every
    rating from data.js on the next admin keystroke**, which is asserted rather than assumed.
- **SOME TERMS DO NOT HAPPEN AT A TIME, AND TIMELINE MUST NOT ASK** (`card.undatable`, `cardUndatable()`,
  the filter in `chronoPool()`; Aug 2026, on a bug report). The sibling of the rule above: a second
  editorial fact about the ANSWER TERM, deciding whether ONE game may deal it.
  · **THE TEST IS WHETHER THE SORT YEAR IS A DATE THE TERM IS CONVENTIONALLY GIVEN.** It fails two ways —
    a term not located in time at all (`Tiber`, `Ochre`, `Ice age`, `Hunter-gatherer`, `ancient DNA`), or a
    process so diffuse that the earliest figure on its date line is one arbitrary moment inside it
    (`human evolution` sorts at 8 Mya, which is where the ape line split and not when human evolution
    happened).
  · **A LONG PROCESS IS NOT AUTOMATICALLY UNDATABLE**, which is what keeps the game worth playing:
    `domestication` and the `Neolithic Revolution` each sort at the onset a reader would give them.
  · **IT IS TIMELINE'S RULE AND NOTHING ELSE'S** — the other games ask what a term IS, which a process
    answers perfectly well — so the filter is in `chronoPool` rather than in `gameCardIdSet`, and **the
    deck's own order is untouched**: `cardStartYear` knows nothing about the flag, which is why this could
    not be done with the existing "timeless" machinery.
  · **AND ON A GAME-REACHABLE CARD OF A USUALLY-TIMELESS KIND THE DECISION IS NOW COMPULSORY** (Sep 2026,
    on request: "abstract things that have no reasonable start date, like Divination or Sphere of
    influence, should never appear in the Timeline minigame"). A sweep of the 774-card pool found **90**
    dealt as dated events — concepts, practices found in every age, the Greek and Chinese gods and
    monsters (all sorting at *Theogony*, c. 700 BCE), generic offices and physical places — every one
    written while the flag was optional, so it was simply never set. They were flagged through
    `patch-cards.js` (**not `mark-undatable.js`, which rewrites `data.js` from a template of its own** —
    the fault the card-split bullet warns about), and `add-card.js` now REFUSES a card at or below the bar
    whose leading tag is in `TIMELESS_KINDS` unless it says `undatable: true` or `false` out loud.
  · **IT ONLY BITES ON A CARD THE GAMES CAN REACH**, so **a card RE-RATED down into the pool needs the
    judgement made about it** — the one way the corpus can quietly regrow an unflagged process, and nothing
    can detect it. Written by `.claude/mark-undatable.js`, accepted by `add-card.js`, carried by
    `serializeCardData` and restored by `revertCard`.
  **📖 `docs/card-difficulty.md` — READ BEFORE RATING A BATCH OR CHANGING A POOL.** The community rating's
  own findings, the stars' two `body.hc` results and the sweep that could not see the study card at all,
  the crossword draw cap that had to scale with the pool, What year? leaving the cards entirely, and the
  fourteen flagged terms with the three flagged belt-and-braces.
- **THE ANSWER'S CHINESE NAME IS A SPEECH BUBBLE OFF A TRANSLATE ICON (Oct 2026, on request) — THE
  PARAGRAPHS BELOW DESCRIBE ITS CONTENT, NOT ITS PLACE.** It is no longer a section of the answer box:
  `answerNameHTML` returns `.ac-wrap` (a plain grey `文A` icon button `.ac-btn`, no ring or fill + a hidden `.ac-bubble` holding the old
  `.ans-cn` block), and `buildBack` sets it as a SIBLING of `.val` inside `.av-term.av-cn` — **never inside
  `.val`**, which five suites read the answer text from. One delegated listener (`wireAnswerBubbles`, at
  module load) opens / closes it for every render path (click the icon, or Escape — a click elsewhere no
  longer closes it since Oct 2026, on request: a whiteboard marker stroke ends in a click and took it away).
  **THE BUBBLE'S LANGUAGE IS DECIDED BY THE CARD'S ID PREFIX** (`ANSWER_NAME_LANGS` / `answerNameLang`, Oct 2026,
  on request: all `jp-` cards get a Japanese name with romanisation). The Japan collection keeps its Japanese
  in the SAME light fields — `hanzi` the script, `pinyin` the Hepburn romanisation — so no writer, serializer
  or editor changed; the prefix sets the speech voice and `lang` (`ja-JP`, so the browser picks Japanese glyph
  forms), drops the traditional line and the `--han` font (Noto Sans SC would impose Chinese forms), and
  says "Japanese" in the labels. The data is `.claude/japan-names.json`, written by
  `node .claude/set-ja-names.js` (`--check` reports drift; it refuses a non-`jp-` id). Names were written by
  hand and cross-checked against Wikidata's Japanese labels; a few are a judgement for a concept English
  names loosely (e.g. `jp-013` 樹木栽培, `jp-025` 縄文人系統, `jp-039` 弥生時代の首長制) — correct in the JSON and re-run.
  **`ru-` (Nov 2026, on request)**: the Russia collection's Russian name — Cyrillic in `hanzi`, a Latin transliteration in `pinyin` (BGN/PCGN simplified, computed by the script unless the JSON gives one), `traditional` cleared; `.claude/russia-names.json`, written by `node .claude/set-ru-names.js` (`--check` reports drift); hand-written and cross-checked against Wikidata's Russian labels.
  **`placeAnswerBubble` clamps the bubble to the ANSWER BOX, not the viewport**: `.reveal` is
  `overflow:hidden`, so a bubble that fitted the screen but not the card lost its right edge and its speaker
  on a 360 px phone; and it measures from layout (`offsetWidth`), never the rect, because the opening
  animation scales the bubble. The bubble overlays what lies below it, and is SHRINK-WRAPPED: no min-width, and when a long name wraps at the cap `placeAnswerBubble` sizes it to the widest laid-out line so no empty strip is left on the right. The phone rule that put the block
  under the term with a hairline is gone.
- **THE ANSWER'S CHINESE NAME (content; it was the MIDDLE SECTION OF THE ANSWER BOX)** (`answerNameHTML` / `wireAnswerSay`
  / `.ans-cn`; Sep 2026, on request). It was a line under the term and only on a MAP card; it is a sibling
  of `.answer-main` now and is drawn on every card carrying `hanzi`, so on a wide card it stands between
  the term on the left and the figures on the right, ruled off by a hairline, and below 640px it stacks
  under the term with the rule on its top edge. **The collapsible `.answer-tr` column and its 中文 toggle
  are RETIRED with it** — two ways of showing one thing — along with `S.settings.trCollapsed`'s readers.
  **The speaker says the CHARACTERS, never the romanisation**: it carries `data-say` with the hanzi and
  `lang="zh-CN"`, which is the contract `cardSpeak` already honours for a deck's `.uc-tts`, since a
  Mandarin voice handed "Guǎngdōng" reads the letters. It is deliberately NOT gated on `ttsEnabled()`,
  which has been off since read-aloud was set aside: like the deck control it is something the reader
  presses, and `body.no-tts` hides it where there is no speech engine at all.
  **THE TRADITIONAL FORM SITS ON THE LINE ABOVE THE SIMPLIFIED** (Sep 2026, on request; it stood beside
  it). `.ac-chars` is a column and the traditional span is written FIRST, so the order in the markup is the
  order on screen; it stays the quieter of the two, smaller and at half strength, and is still emitted only
  where it DIFFERS, so a term written the same way in both scripts is one line and looks untouched.
  **On a phone the rule above the block is `--rule` grey, not the Chinese ink** (same request): there it
  runs the full width of the card, where a red hairline reads as part of the answer rather than as the line
  dividing it from the name below.
  **AND THE WHOLE BLOCK IS SET FLUSH RIGHT** (Sep 2026, on request): its three lines are of very different
  widths — a two-character name over a four-character one over a romanisation twice as long as either — so
  ranged left they read as a ragged column drifting away from the rule beside them, and ranged right they
  line up against the figures grid, which is the edge the eye is already following down the card.
- **Card fields (13):** `id, num, category, question` (HTML cloze with blanks), `answer`,
  `answerDate` (HTML), `traditional, hanzi, pinyin, translations` (HTML), `abstract` (rich HTML
  card background; may carry `ttip` glossary links, but newly generated cards omit them),
  `citation, answerText`. (The legacy `citation` string is **not** the footnote system — see the next bullet;
  it predates it, is not in the editor, and is empty on every current card.)
  **THE ANSWER ALWAYS OPENS ON A CAPITAL, and it is done in CSS** (`.answer .val::first-letter`, Aug 2026,
  on request) — even where the question and the background write the term lower-case, since in the answer
  box it is a heading naming the thing rather than a word in a sentence. Deliberately NOT a pass in
  `buildBack`: the stored `answer` is HTML that may open on a `<b>` or an `<a>`, so an uppercasing pass in
  JS would have to walk into the markup to find the first letter — and the same term is read aloud, typed
  against in the cloze box and matched by the glossary, none of which must see a capital the data has not
  got. `::first-letter` changes what is painted and nothing else; it reaches the letter through inline
  descendants, and on a hanzi answer it is simply inert.
  **…EXCEPT WHERE THE LOWER-CASE INITIAL IS THE TERM** (`.answer .val.nocap`, the `noCap` test in
  `buildBack`; Sep 2026, with the pH card). Rendered `PH`, the answer to a card whose whole subject is the
  scale is not a capitalised term but a different string — the `p` is what the name means. **The test is
  the SHAPE rather than a new card field**: a lower-case letter followed immediately by a capital is `pH`,
  `mRNA`, `tRNA`, `iPSC`, and no ordinary English word, so it says the whole of what this class has to say
  and needs nothing written down per card. Note also that `buildGlossIndex` **skips any surface under three
  characters**, so the paired glossary term `pH` can never auto-link on its bare name and carries the alias
  `pH scale` to be reachable at all — ask that of any two-letter answer term.
- **The answer box's ledger** (2026-12-14, on request: design 1 of six mock-ups, "without the deck name and the 'in
  numbers' section header"). `buildBack` gives `.answer` the class `.ans-ledger` — a two-column grid: `.answer-main` (term,
  flag, Chinese name; `.ans-kind`, the kind read off the tags by `answerKindOf` with THREAD_KINDS / THREAD_NARROWS'
  rule and an icon from `answerKindIcon`, stands at its TOP RIGHT in `.ans-head`, centred on the ANSWER label's line — 2026-12-14, on request) and `.ans-side`, the number section's panel behind a hairline. The number section
  NEVER names the kind or counts the sources (2026-12-14, on request): a card with no date line is NOT a ledger — no
  panel, its term takes the box and `.ans-kind` still stands top right. Nor is a card with a figures grid (`cardFactsHTML`,
  map and artwork cards — the grid already owns the right; no `.ans-kind` there). Below 640px the panel stacks under the term. The literal
  `'<div class="av-row">' + dateLineCitedHTML(c)` must stay in `buildBack` (`test-date-cites.js` greps it).
- **Source footnotes** — the `SOURCE FOOTNOTES` block in app.js, just above `buildBack`. Four surfaces say
  things about the past — a card's background, a glossary description, an artefact's plate and an Atlas place
  panel — and each names the scholarship behind them: a **`sources` list of Chicago note-form citations**
  rendered as a numbered fold at the foot (`sourcesHTML` / `sourceListHTML`; a Library book's translator
  notes use the same apparatus through `bookNotesHTML`). The operational half:
  · **PROSE POINTS INTO THE LIST WITH AN EMPTY MARKER** — `<sup class="fn" data-fn="2"></sup>`. **The digit is
    written by `wireFootnotes()`, never by the author**, so re-ordering a list can never leave a stale number
    in a sentence; a bare marker takes the next number in reading order, and a marker whose number has **no
    entry behind it is REMOVED**, a dead superscript claiming a citation being worse than none. If that pass
    never runs, `sup.fn:empty::before{content:attr(data-fn)}` still prints the digit.
  · **…AND THE ENTRY POINTS BACK** (`srcNumHTML` / `jumpToMarker`), to the marker the reader LEFT FROM
    (`_fnFrom`) — a note may be cited several times over. Only a number some marker actually points at
    becomes a control, which `wireFootnotes` is the one pass able to decide.
  · **THE FOLD HEADER AND THE MARKERS ARE DELEGATED** — one capture-phase document listener each for click
    and Enter/Space, never wired per render, and **capture** so a surface that stops propagation on its own
    clicks cannot swallow it. `noteForNode` stops at `<body>`. **Do not re-add a per-element listener.**
  · **A CITATION ENDS IN ITS URL AS PLAIN TEXT**, and `linkifySrcItem` builds the anchor **inside
    `sourceListHTML`**, so the list is serialized already wired — a list depending on a caller remembering
    `wireSourceLinks` reaches a reader as a bare URL on some render path. It also lifts the
    `[Open access]` / `[Paywalled]` label into a chip (`--good` green / `--ochre` amber — a paywall is a fact,
    never a warning). Links open in a new tab.
  · **CITATIONS ARE NOT TRANSLATED** (`notranslate`, and `sources` lives on the base card, not in `i18n`);
    only the "Sources" label and the chips are.
  · **THE FOLD IS OPEN BY DEFAULT ON A CARD AND A BOOK, AND ALWAYS SHUT IN A GLOSS POPUP, IN THE PICTURE
    ROUND AND ON EVERY ATLAS POPUP** — `opts.compact` (the gloss popup), `opts.shut` (the Picture round,
    Sep 2026), and, added the same month on request ("all atlas popups should have their sources section
    collapsed by default"), `cpSection(cpSrcSecEl, false, true)` for the panel's own section plus
    `mountCardBack`'s `opts.shutSources` for the card back it draws inside one. **NONE OF THE THREE WRITES
    THE READER'S `S.settings.srcCollapsed`, and the guard for that is the `src-nopref` CLASS** rather than
    the shutting itself: `compact` carries it alongside its own smaller typography, `shut` carries it
    alone, and `shutSources` adds it to the fold it closes — so a surface can take either half without the
    other, and a reader who opens the citations on an Atlas popup does not thereby change how their CARDS
    open. The Atlas panel followed `srcCollapsed`, which is a setting written for a card, where the
    citations sit at the foot of three hundred words the reader chose to open; on a place panel it put a
    list of works between the prose and the bottom of a sheet a phone shows about a third of. **A PANEL IS
    TWO FOLDS** — its own Sources section and, on the personal atlas, the card back drawn inside it — so
    both are shut, or one popup disagrees with itself. `alwaysShow` is what keeps a shut section on the
    sheet, `cp-blank` being for a section with nothing in it at all. A marker jump force-opens a fold for
    one look and never changes the preference.
  · **A MARKER JUMP MEASURES A FOLD THAT IS ALREADY OPEN AND CLEARS THE FIXED FURNITURE**
    (`openFootnote` / `scrollNoteIntoView`, reading `--bar-h` / `--tabbar-h`), or the note lands under the
    tab bar or below the viewport entirely.
  · **A NON-ENGLISH SOURCE SAYS SO, AND THE LANGUAGE IS DECLARED RATHER THAN SNIFFED** (Sep 2026, on
    request). The citation carries a marker — `… https://doi.org/…. [in French] [Open access]` — which
    `linkifySrcItem` lifts into a chip on the same text-node walk as the access one, from an ENUMERATED
    alternation (`SRC_LANG_NAMES`, 44 languages) so a typo is a missing chip rather than a chip reading
    "Frenhc". **Guessing the language from the work's title is what `check-cards.js` rule 6 does and its
    own header records the cost**: six of seventeen findings were wrong, the École française d'Athènes
    publishing in English and the Chronique des fouilles being bilingual. A checker may report a
    candidate for a human to read; a CHIP is an assertion made to the reader.
    **`.claude/src-langs.js` SLICES THE LIST OUT OF app.js AND STOPS IF THE SLICE FAILS**, and
    `add-card.js`, `add-sources.js` and `add-glossary.js` refuse a marker the site cannot draw — without
    that a typo ships as a citation with no chip, which nothing on the page can report.
    **SINCE 2026-12-10 ANY LANGUAGE IS ALLOWED** (on request: "the site's citation checker shouldn't block
    any languages; sources in all languages are allowed, though English is preferred"): the chip's pattern
    is `SRC_LANG_NAME_PAT` (one or two capitalised words), sliced by `src-langs.js`, which now refuses only a
    malformed marker (`[in french]`). This supersedes the enumerated alternation above; `SRC_LANG_NAMES`
    remains as the list of common names.
    **381 citations are marked across nine languages**; count them rather than quoting that. Three rules
    came out of reading every proposal and are the ones to re-apply when marking more: a **REVIEW** is
    the reviewer's own prose (a German book reviewed in BMCR is an English source), an **`s.v.` HEADWORD
    is not a title** (Liddell-Scott is an English lexicon and the quoted Greek is the entry), and a
    **foreign script must CARRY a title rather than appear in it** ("Divided Power and Εὐνομία" is
    English). The chip takes `--geo`: green already means open access and amber paywalled on the same
    line, so a third chip in either would read as a third verdict about access.
  · **BARS AND STORAGE**: `SRC_TARGET` 5 per card, `GLOSS_SRC_TARGET` 2 per term, `ARTEFACT_SRC_TARGET` 3.
    Deltas are `sources` / `ADMIN_EDITS.glossarySources`; community decks get `uCardSetSources` /
    `uGlossSet`, sanitized on ingest. `sup` + `class="fn"` + `data-fn` are in the sanitizer allowlists.
  · **Guarded by `test-sources.js`** (81 assertions, including a deliberately UNWIRED surface).
  **📖 `docs/source-footnotes.md` — READ BEFORE TOUCHING THE APPARATUS.** Why the marker is written empty
  and the numbering delegated, the editor's rich citation rows and the ribbon's `+Source`, the sticky
  ribbon's two scrollports, the coverage marks and what earns a card the red one, and the faults that
  reached readers — a phone showing a card of blank gaps over a fold that would not open, and a jump that
  landed a note underneath the tab bar because it was measured before the fold had opened.
- **Multiple question phrasings (July 2026):** a card may carry an optional **`questions` array of EXTRA
  phrasings** beyond `question` — **at most `CARD_MAX_QUESTIONS` (10) in all** (official Folio cards carry
  exactly 3; the headroom is for community decks to experiment). Every phrasing is a full standalone clue
  under the same rules (mid-sentence blank, ~28 words), each testing the concept from a different angle so
  students learn the concept rather than one sentence's shape. **`cardQuestions(c)` returns the non-blank
  pool, and every reader of it now reads it directly**: the study page keeps the chosen phrasing as state a
  reader can step through with the ‹ › chevrons (`qIdx`), and Multiple Choice always asks the FIRST one
  (`firstQ`, which CUTS the pool). `cardWithQuestion(c, pickIdx?)` — the copy-with-one-phrasing helper those
  two used to go through, and the card of the day with them — was **deleted in Aug 2026** when the last of
  its three callers stopped needing it; a helper nothing calls is the next person's bug.
  Translations carry their own pool (`i18n[lang].questions`), and
  `cardLocalized` **falls back to the single translated question when a language hasn't translated the
  extras** — never a translated question mixed with English extras. In the editors the question box gets
  **chevrons (‹ ›) that cycle the pool** plus a "1 / 3" counter and add/remove controls; edits write through
  `setQuestions` (curated: `setCardEdit` + `setCardQuestionsEdit`, a delta with a null tombstone like
  image/video; i18n: `setCardI18nEdit`; Studio: `uCardSetQuestions`). The HTML source box gives each phrasing
  its own `<!-- QUESTION -->` / `<!-- QUESTION 2 -->` … section. Extras ride through export/publish/install
  and are sanitized on ingest (`uCardSanitize`, capped at 9 extras). The admin card search matches every
  phrasing. Backfill existing cards with `.claude/add-questions.js` (see "Generating cards").
- **Card timeline (Oct 2026, on request: "a timeline section showing the card on a timeline next to the nearest four
  events (2 before, two after) in the same collection … periods a continuous coloured bar, single events a dash …
  only events and periods, such as wars, battles or treaties, never abstract or general terms like 'medicus' or
  'Polish Corridor'"):** the LIGHT field `card.timeline` — `{ at: "1919-06-28" }` an event, `{ from: "1937-07-07",
  to: "1945-09-02" }` a period; YYYY, YYYY-MM or YYYY-MM-DD, a leading "-" for BCE, the precision kept ("1925" runs
  to the end of 1925). It is the ONE switch: a card that carries it gets the Timeline section on its answer side
  (`cardTimelineHTML`, emitted by `buildBack` above the causal strip) AND is a candidate neighbour on every card of
  its collection; a card without it is neither. NOTHING IS INFERRED FROM THE DATE LINE: its rows describe several
  dated things (a treaty's signing and its coming into force, a war's two beginnings and its end) and no rule tells
  a period from an event among them — the first draft tried "the basis row holds a range" and called the Second
  World War a single event. So the span is authored, with `.claude/set-timeline.js`, from the card's own rows
  wherever they give one, and the helper refuses a card whose kind (first tag) is not `event`, `era`, `battle` or
  `war` (`--force` overrides and says so). **RULERS ARE THE ONE KIND OF INDIVIDUAL THAT GETS A TIMELINE (2026-11-20, on request: "cards about individuals should not have timeline sections. Make an exception for rulers (emperors, kings, presidents, prime ministers etc). The dates of their reign should be shown as periods on the timeline and they should have a timeline section")**: a `person` / `ruler` card tagged `ruler`, or a person whose date line has a President, Prime Minister, Chancellor or In power row, carries `timeline: { from, to }` = its reign, read from the first reign row of its date line by `.claude/set-ruler-timelines.js` (365 cards on the day; 133 skipped and listed — a single year, an open end, a reign in tradition, two reigns, no reign row; `--check` names a ruler left without one). `set-timeline.js` accepts a ruler and refuses `at` for one. The neighbours (2026-11-19, on request) are the THREE before and the THREE after on a desktop and a tablet, TWO and two on a phone (the outer pair is drawn as `.tl-it.outer`, hidden at ≤ 640 px and left out of `tlLayout`'s window there), among the field-
  carrying cards of `cardCollectionRoot`, by start date then id (`cardTimelineItems`); a card with no neighbour
  draws nothing. Two designs, chosen by the 640 px phone query at layout: the RAIL (one axis, marks packed into
  lanes, each name with its date behind it on a desktop and UNDER it on a tablet, 641 – 1024 px, the `.two` class the layout sets) and the LEDGER (time down a spine, a bar a column, names
  pushed apart with leader lines) — six were mocked in `docs/timeline-designs.html` and these two chosen. **THE LEDGER IS GONE (2026-12-05, on request: "make Timeline sections on mobile format appear horizontal instead of vertical, like on other devices")**: a phone now lays the rail too, with the tablet's two-line names and lane height, still two each side (`tlLayout`). The
  window is the span of the five starts and the card's own end; a neighbour's end widens it only by less than the
  spread of the five starts, else its bar runs off the edge with an arrowhead. The markup is a plain `<ol>` of the
  five items (`.tl-list`), laid out in place by `mountCardTimelines` (called beside every `mountCardMaps` that
  follows `buildBack`) and re-laid by a ResizeObserver; names are measured in the DOM so Text size is honoured. A
  neighbour's name OPENS ITS GLOSSARY TERM (Oct 2026, on request; `cardTimelineTermKey`, through `byAnySurface`
  like every game's card → term question; `data-tlterm`, wired in `mountCardTimelines`), and only a card with no
  term of its own falls back to a `data-kin` button that opens the card. The card's own name is never a control.
  THE SECTION SITS BELOW THE ATLAS BOX (Oct 2026, on request), between the locator and the Nearby rail, which
  moved down with it. **MOVED AND REWORKED 2026-12-13, on request**: (1) the section is emitted directly after the answer box (before the
  reader's note), above the Atlas box. (2) A whole-collection rail was built and REVERTED the same day ("go back to only
  showing the 3 events previous and 3 events after"): three each side on EVERY width now, the phone's `.outer` pair no
  longer hidden. (3) The card's own NAME opens centred in the box on every card: `tlLayout` adds blank room at an end where
  the name lies nearer it than half the box (X is re-pinned to the unpadded width, since `fit`'s X reads `W`). (4) "Horizontal
  scrolling still doesn't work": the rail had relied on the browser's native sideways pan inside ancestors that all say
  `touch-action:pan-y`, which a browser may or may not exempt a nested scroller from; now `.tl-scroll.can-scroll` is
  `touch-action:pan-y pinch-zoom` itself and `tlDrag` moves it for every pointer (finger, pen, mouse), with a glide after a
  flick; a drag that starts vertical is the page's, one past 5 px swallows its click. **MOVED AGAIN 2026-12-15, on request** ("move the timeline section to just below the Atlas section"): emitted
  directly after `cardLocatorHTML` in `buildBack`, above the causal strip; a card with no Atlas box has it after the Background / worked example. Re-run after touching: `test-card-timeline.js`
  (its §4b drives a real touch through CDP). THE EDITOR'S SWITCH: the meta row's `timelines` select (`#adminTlMode`: not on timelines /
  an event / a period, with the date boxes that follow it) writes the delta `ADMIN_EDITS.cardTimeline[id]` —
  "none" takes a shipped card off every timeline, an object sets its dates, no key means as shipped — which
  `cardTimelineField` resolves ahead of the shipped field and `serializeCardData` bakes into `timeline` on the
  way out; a date that does not parse is marked `aria-invalid` and not written. The key is `cardTimeline`, never
  `timeline`: that name was v1's map delta and `normalizeAdminEdits` drops it on read. The rollout began with
  the first 20 cards of The Second World War (11 carry the field). By 24 Oct 2026 it covers the event, era, battle and war cards of WW2, China, the United States, Russia, Korea, World History, Ancient Greece, Ancient Rome, Japan and Ancient Egypt — left off are myths, festivals, cards marked undatable, open-ended eras and dates beyond the six-digit year (the Mya cards). The axis ladder runs to 500,000-year steps and a BCE month tick reads "480 BCE", both for those collections.
  THE WAY BACK FROM THE WHOLE TIMELINE (2026-11-19, on request): the section's "whole timeline" link (`.tl-all`, one delegated listener) opens `#timeline/<collection>` and fills `tlHold` (`{ card, rec }`, the study record captured before routing, as `bookHold` does); PAGES.timeline then shows the book reader's "Back to card" pill (`#tlpToCard`), which resumes the study session on the same card with its answer showing, else opens `#card/<id>`; it survives moves within the timeline page and route() drops it on any other.
  Re-run after touching `cardTimelineSpan` / `cardTimelineItems` / `cardTimelineHTML` / `tlLayout` / `tlHold` /
  `mountCardTimelines` / `set-timeline.js` / the `.tl-` rules: `node .claude/test-card-timeline.js`.
- **Card image (optional):** `card.image = { src, title, desc, credit, alt }` — rendered by `buildBack` as
  a **16:9 frame** (`.card-img`, `cardImageHTML`) at the top of the Background section. Clicking it opens
  the **fullscreen viewer** (`openImageViewer`: wheel and pinch zoom 1–8×, tap toggles 1↔2.5×, drag pans
  when zoomed, **only the × and Escape close**, `closeImageViewer()` runs in `render()`). One
  **delegated** document click/keydown listener opens it from any `.card-img` — and, since Sep 2026, from
  a geography card's `.av-flag` — via the figure's `data-img-*` attributes; the pair is `IMG_OPEN_SEL`,
  and there is no per-render wiring.
  · **THE VIEWER'S TITLE OPENS ON A CAPITAL**, done at DRAW time through `gameCapFirst` as every other
    label on the site is, so it covers a community deck's picture and anything added later with no pass
    over the data; a numeral or a Han character passes through untouched.
  · **NOTHING INSIDE THE STAGE CLOSES IT** — a click on the image toggling zoom while a click beside it
    CLOSED is the same gesture a few pixels apart doing opposite things. **A VIDEO KEEPS ITS BACKDROP
    CLOSE**: the player owns every pointer inside its frame, so there is no zoom to protect.
  · **THE TAP TOGGLE IS RECORDED AT POINTERDOWN, NEVER AT POINTERUP** — `stage.setPointerCapture()`
    **RETARGETS every later event to the STAGE**, so a `e.target === im` test at pointerup is false for a
    real finger even dead centre of the picture. **A synthetic `PointerEvent` bypasses that retargeting
    entirely**, so a test written with synthetic events passes on the broken code — **reproduce a gesture
    bug with real input before believing it fixed.**
  · **`alt` is a field of its own, not a reuse of `title`**: a title NAMES the picture for someone who can
    see it, alt text DESCRIBES it to someone who cannot, and folding them together is the commonest way
    alt text ends up useless. Readers get `alt || title || "Card illustration"`. It rides in
    `MEDIA_FIELDS`, so the one media panel, the source gate, the store and the clearing path all carry it
    with no special case.
  · **A file that will not load is handled**: there is deliberately no upload path, so every picture and
    clip is somebody else's URL and link rot is a certainty. A delegated **capture-phase `error`**
    listener (`error` does not bubble) marks the figure `.media-dead`. **A READER gets nothing** — a
    broken illustration is worse than none — while an **AUTHOR keeps the frame**, labelled, being the one
    person who can fix it.
  **📖 `docs/media.md` — READ BEFORE CHANGING THE IMAGE VIEWER'S GESTURES OR A PICTURE'S `alt`.**
- **Card video (optional):** `card.video = { src, title, desc, credit }` — the **same four fields and the
  same frame as the image** (`.card-img` plus a `.card-vid` modifier), rendered by `cardVideoHTML`.
  **ONE FRAME PER CARD: the image and the video are alternatives, never companions.** Every writer enforces
  it (`setCardImageEdit`/`setCardVideoEdit` via `retireOtherCardMedia`, `uCardSetImage`/`uCardSetVideo`, the
  glossary pair, the deck-ingest sanitizers) and `buildBack`, `renderGlossImage`, `serializeCardData`,
  `serializeGlossary` and the publish payload all keep the rule as a backstop, **with the picture winning**
  so a hand-authored `data.js` carrying both renders as it always did. **`retireOtherCardMedia` asks
  `PRISTINE_CARDS`, not the live card**, when deciding whether to write a null tombstone: it runs on every
  keystroke, and by the second one the live field is already gone.
  **Links only — there is deliberately no upload path**: the only place an uploaded file could live is
  inline as a data-URI, which for a curated card rides into the eagerly-downloaded `data.js`.
  **`videoSource(src)`** is the single resolver → `{ kind: "youtube"|"vimeo"|"file", url }` or **null** for
  anything else, and null renders NOTHING. YouTube and Vimeo become `<iframe>`s on **youtube-nocookie.com**
  / **player.vimeo.com**; a `.mp4/.m4v/.webm/.ogv/.ogg/.mov` URL becomes a `<video controls>`. **An iframe
  src is only ever built by `videoSource` from a matched video id — never from raw input**, which is what
  keeps a stranger's deck from framing an arbitrary page; **the regexes are the security boundary**, so
  don't loosen them to "anything that looks like an embed URL". The figure is **not** a `role="button"`
  (the player owns clicks inside it): the viewer is reached by an explicit `.cv-expand` control placed
  **top**-right, because a `<video>`'s native control bar owns the bottom edge. `_headers` carries
  **`media-src 'self' https:`** and **`frame-src`** for the two embed hosts. `.ces-imgpanel[hidden]{display:none}`
  is **required** — the author `display:flex` beats the UA `[hidden]` rule. Guarded by
  `.claude/test-video.js` (89 assertions).
- **MAP CARDS — a shape on a globe as the question** (the `MAP CARDS` block in app.js, just above
  `cardFrontHTML`; `us-states.js`; the Geography collection. Aug 2026, on request). The card shows a place
  shaded on a globe the reader can turn and zoom but not click, and asks what it is; the back names it and
  adds a box of figures. Two fields carry it — **`map`** (`{ layer, key, zoom? }`) and **`facts`**
  (`[[label, value], …]`) — and everything else about such a card is an ordinary curated card.
  · **`key` MAY BE A LIST** (Aug 2026, on request), for a place `world.js` files as separate polygons —
    `"key": ["Cyprus", "N. Cyprus", "Cyprus U.N. Buffer Zone"]` shades them as ONE place. The names are
    joined with a **pipe** for the markup's single attribute (no place name in either layer contains one,
    and `add-card.js` refuses one that does), **every name must resolve or the window fails** rather than
    shading a shape that is not the country, and the fill and outline are laid down as **one path over all
    of them** — stroking each would draw the internal lines that naming them together is meant to hide.
    With several shapes the opening view centres on the UNION's bounding box; with one it still centres on
    that shape's own published label point, **so no existing card's opening view moves by a pixel**.
  · **IT IS A BUILT-IN FORMAT AND NOT A COMMUNITY CARD TYPE**: a card type is templates plus scoped CSS and
    **cannot run code**, deliberately, since a type is a stranger's content — and a globe needs a canvas,
    an animation frame and pointer handlers.
  · **NOTHING IS CLICKABLE, which is the point of the exercise** — no click handler, no hit test, no hover.
    Asserted, since a map that has become clickable looks exactly like one that has not.
  · **A MAP CARD IS KEPT OUT OF EVERY DAILY MINIGAME BY CONSTRUCTION** (`gameCardIdSet` tests
    `cardMapSpec`): the games deal a question cold with no map beside it. Unlike `difficulty` and
    `undatable` this needs no editorial judgement and so needs no field — and it means **`undatable` should
    NOT be set on one**, Timeline being behind that filter already.
  · **THE FIT IS READ OFF THE SHAPE** rather than hand-tuned per state, and `map.zoom` is an override no
    shipped card needs. **The shaded place is the Atlas's own selection gold**, `TINT_SEL` hoisted to module
    scope so there is ONE of it — two golds for one idea drift INVISIBLY here, a card and the Atlas never
    being on screen together — and the treatment is the Atlas's three marks exactly.
  · **A CITY IS A DOT** (`map.dot`, `window.US_CAPITALS`). The coordinates are **generated, never typed** —
    fifty hand-entered ones are fifty chances to put a city in the wrong state, and a dot a degree out
    still draws.
  · `add-card.js` validates the key against the real data file, refuses a dot the table has not got or one
    outside the card's own state, refuses extra phrasings, and holds the question to 5–20 words.
  · **AND IT IS HONESTLY INACCESSIBLE TO A READER WHO CANNOT SEE IT** — a shape is the whole question, so
    there is no text alternative that does not answer it. The card can be READ where it cannot be ANSWERED;
    stated in `docs/geography-card-plan.md` rather than papered over.
  · **THE WINDOW IS A WAY THROUGH TO THE READER'S OWN ATLAS, AND BACK** (`atlasHold` / `atlasFocus` /
    `focusMineCard` / the `data-mc="go"` button / `#atlasBack`; Sep 2026, on request). It is
    `studyHold`'s shape exactly and for its reason: the Atlas is a PAGE, so reaching it routes, and
    `route()` clears the study record by design — so the record is CAPTURED when the button is pressed
    and written back by the Back button in the atlas tab row. **`atlasFocus` carries the CARD ID, never
    a coordinate**, so the place is resolved through `atlasRegister` — the one rule that decides what
    that globe draws — rather than by a pair of numbers free to disagree with the mark beside them.
    **THE YEAR IS SET BEFORE THE FLIGHT**: a mark outside the rail's year is not drawn AT ALL, so flying
    to a civilisation's ground in a year it did not stand lands the reader on empty map.
    **THE HANDLER IS CAPTURE-PHASE**, for the footnotes' reason — `startCardGlobe`'s own `.mc-btn`
    listener calls `stopPropagation()` on every press in that stack, so a bubbling listener never sees
    this button and the press does nothing, silently. And that listener now dispatches on the three
    names it knows rather than on "anything that is not home", which had the atlas button zooming out
    as well as routing.
  · **AND IT SAYS "DISCOVERED!" WHEN THE REVEAL HAS EARNED A PLACE** (`atlasPlaceIsNew` /
    `cardAtlasDiscover` / `_atlasHeard` / `.mc-new`; Sep 2026, on request). **THIS IS THE DISCOVERY THE
    PERSONAL ATLAS DELIBERATELY DOES NOT ANNOUNCE** (see `showMinePopup`), arriving where it actually
    happens: clicking a mark on that globe is not news, because the place is drawn there BECAUSE its
    card has a record. **Three things must hold** — the card has no record yet, it registers something,
    and what it registers is not already on the globe from another card, since two cards on Athens are
    one place. **The chip is a STATEMENT and the chime an EVENT**: the chip is drawn on every render of
    the card, the sound plays once a sitting. **It is called AFTER `buildBack`, not beside
    `cardMapReveal`** — the locator window is part of the card's BACK, so up there it finds nothing, and
    silently, a card with no atlas window being the ordinary case.
  · **`atlasUnlocks` IS NOW A FILTERED VIEW OF `atlasRegisterAll`** (Sep 2026, on request: the reader can
    toggle a collection's places off). `atlasRegister` is the per-card rule, lifted out so there is ONE
    definition of it — `atlasRegisterAll` asks it of every studied card and `atlasPlaceIsNew` of the card
    in hand. **A hidden collection is still EARNED**, so `atlasPlaceIsNew` reads the whole register and
    never the view. The hidden ids live in `S.settings.atlasHidden` — stored as what is OFF, so a
    collection that ships later is shown — and the panel takes the LEGEND's own corner, the world
    atlas's legend being hidden on that tab. It is drawn only with two or more collections: with one,
    the switch could only turn the map off.
  Guarded by `.claude/test-map-cards.js`. **Re-run after touching the `MAP CARDS` block, `startCardGlobe` /
  `cardMapSpec` / `cardMapHTML` / `mountCardMaps` / `cardFacts` / `CMAP_ZMAX` / `TINT_SEL` /
  `serializeCardData` / `revertCard` / `gameCardIdSet`, `.claude/build-us-states.js`, or after adding a map
  card.**
  · **A LONG STRAIGHT SEGMENT IS A LIE ON A SPHERE, AND `addRing` NOW WALKS ONE IN STEPS** (`CMAP_SEG`,
    0.5°): two files drawing the same ruler-straight border with different vertex counts sag by different
    amounts in orthographic projection, which reads as a doubled border. **A segment wider than 180° is
    left alone** — the only one is Antarctica's base, which would otherwise interpolate the wrong way
    round the planet. **`addRing` is SHARED with the locator's rivers, which pass `close: false`** — a
    river is a POLYLINE — so the walk is hoisted into `ringStep` and the flag read at the end of it; the
    two arrive as one merge conflict on adjacent lines and **must be resolved together**, since taking
    either side whole loses the other and both losses render perfectly.
  · **A LOCATOR SHOWS THE REST OF ITS COLLECTION, AND THE WORLD AROUND IT** (`cardCollectionRoot` /
    `locatorSiblings` / `_locSibCache`). **The two halves are paid for differently and that is the whole
    design**: the siblings are FREE, being in `data.js`, so they ship unconditionally; the rivers are the
    `atlas` bundle, so they are **warmed at IDLE and never awaited**, and skipped outright under
    `saveData`. **A sibling is drawn once its card has a record in `S.cards`** — the map fills up the more
    the reader studies — and **studied siblings GROUP by the `within` city they stand in**, or thirty-nine
    Rome locators draw thirty-nine dots on one pixel. **THE MODERN CITIES LAYER IS GONE ALTOGETHER**: a
    history card's map carries the collection's places, and the coastline, the rivers and the borders are
    the world it sits in. **EVERY RIVER THE ATLAS DRAWS IS DRAWN HERE TOO, AND NOT ONE OF THEIR NAMES** —
    the exception being the card's OWN river, which is the answer's mark — and **the thin ones are ONE
    path, stroked once**, not 1,073 strokes a frame. **What is drawn is labelled with Folio's own name for
    it, not Natural Earth's**, matched through the paired glossary term's ALIASES (the Tiber is `Tevere`
    in `rivers.js`), and **the sibling dots are named too**, de-collided first-come at the river labels'
    weight, with the card's own dot and label reserved first. `_locSibCache` is declared beside
    `uCacheBust`, for the temporal dead zone's reason.
  · **…AND A PLACE WITH EXTENT IS DRAWN WITH ITS EXTENT** (`LOC_KINDS` / `locPts` / `locOwnTerms` /
    `drawSwords`). A dot on a 1,200 km range does not merely under-describe the place, it makes a false
    claim about it — so the kind decides the mark: `point`, `battle` (crossed swords), `river` (traced out
    of `rivers.js`), `range` (triangles along an authored `spine`), `region` (an authored `area`, washed
    under a **DASHED** edge). **`area` AND `spine` ARE APPROXIMATE AND THE DRAWING SAYS SO** — the dash
    reads as *about here* where a crisp gold line would assert a frontier Folio had surveyed — and they
    are the one part of a locator that is AUTHORED rather than fetched, which is why `add-card.js`
    validates them. **NONE OF THE FOUR DRAWS A DOT AS WELL**, the one exception being a river whose bundle
    has not landed. **THE VIEW FRAMES THE SHAPE AND THE NAME STAYS AT `at`**, except on a region, where
    the name goes to the shape's middle too. **A REGION, A RANGE AND A RIVER ARE LEFT OFF EVERY OTHER
    CARD'S MAP.** **AND EVERY NAME ON THE MAP OPENS ON A CAPITAL**, done at DRAW time through
    `gameCapFirst` rather than in the data.
  · **A LOCATOR'S NAME IS A PLACE, NOT THE CARD'S ANSWER** — the rule is that the label names somewhere a
    reader could stand; where the card's subject has no place of its own, the city is the honest answer
    and the hill is false precision.
  · **…AND IT DOES NOT OPEN ON "THE"**. It is **REFUSED IN `add-card.js` AND `add-locators.js` RATHER
    THAN STRIPPED AT DRAW TIME**, because **The Hague** and **The Valley** are real place names and a rule
    clever enough to tell those from a definite article will eventually be wrong about one of them.
  · **A REGION IS CLIPPED TO THE LAND** (`landMask`, `effRings`, `tc`): an `area` is a dozen authored
    points and a coast is a thousand, so the polygon is drawn generously and multiplied by the land —
    **two offscreen canvases combined with ONE `destination-in`**. It cannot be `source-in`, which erases
    the fill the dashed stroke is painted over, and it cannot be `clip()`, which carves hairlines down
    every border because the countries do not tile exactly.
  · **HI-RES COASTLINES, PER COLLECTION** (`CMAP_HIRES`, `hiresCoastIngest`, `coast/<region>.js`) — 10m
    coast chains SPLICED into world.js's own rings, since a hi-res copy drawn over the low-res one doubles
    every LAND border. Warmed at IDLE by the locator windows of the collection that frames it, never
    awaited and never by the Atlas. **A MAP CARD GETS ONE TOO, KEYED BY ITS LAYER** (`CMAP_LAYER_HIRES`),
    the world layer deliberately absent since a `gw-` card frames any country on earth. **WHAT IT BUYS
    VARIES BY TWO ORDERS OF MAGNITUDE AND IS ALWAYS MEASURED** — 117 pixels on the California card
    against a 220 KB gzipped file, and **3,033 of 169,520 on the Russia collection's Pontic-Caspian
    steppe card** against 86 KB — so **state the figure before building the next frame, and measure it on
    the view the card OPENS at.** The two are so far apart because a MAP CARD's own shape layer is
    already the coast the reader sees and all a world coast can sharpen is the overhang, where a LOCATOR
    is drawn on world.js and nothing else; and because a frame full of enclosed sea (the Black Sea, the
    Azov, the Caspian) is nearly all coastline, where a state's frame is nearly all land border.
    **THE FOURTH FRAME IS RUSSIA** (Sep 2026, on request), and its entry is where to read what a request
    naming a collection that does not exist was resolved to: there is **no Russia GEOGRAPHY collection** —
    the geography section is the world, the United States and China — so the row is `col-42`, the Russia
    HISTORY collection, whose locator windows are where Russia is actually drawn. **Its rivers needed
    nothing**: `wantRivers` is true for every locator, so `rivers.js` has always been drawn there.
    **ITS BOX IS THE COLLECTION'S FRAME AND NOT THE COUNTRY** — the Arctic and Pacific shores are left
    out on the arithmetic the China entry gives about Russia, whose mainland ring is the largest in
    world.js — so **extend the box and re-run when a card frames something outside it.** **A SPLICED RING CAN BE THE COUNTRY TRACED TWICE,
    AND IT RENDERS PERFECTLY**: this window fills EVEN-ODD, where two windings cancel, so `edgeChain` must
    take the shorter arc. **The check that finds it is the SIGNED AREA of a spliced ring against
    world.js's own** — a near-integer ratio is a ring traced that many times — and nothing else in the
    pipeline can see it.
  · **HI-RES RIVERS, ON THE SAME TWO FRAMES** (`hiresRiverIngest`, `effRivers`, `rivers/<region>.js`).
    **DELIBERATELY NOT THE COAST'S SPLICE**: a river shares nothing and is drawn INSTEAD, so the file
    names the `rivers.js` entries it `supersede`s. **The one way it can go wrong is a name the region
    carries that `rivers.js` also has and `supersede` does not name**, which draws the same river twice
    about five kilometres apart; `test-card-locator.js` section 4 checks that on the DATA.
  · **A MODERN CAPITAL WAS A SQUARE, THEN A SMALLER ONE, AND IS NOW NOTHING** — three requests in one
    month, each taking more off the same layer. **The shape of that retreat is the argument against ever
    adding a layer of places the collection is not about.** `capAt` and `nearSib` are DELETED rather than
    left unread.
  · **A COLLECTION MAY DRAW ITS COUNTRY'S MODERN SUBDIVISIONS, DOTTED** (`CMAP_SUBDIV` / `subdivInner` /
    `_subdivFor` / `_subdivLines`), keyed by COLLECTION ROOT so no other collection pays for it. **ONLY
    THE INTERNAL EDGES ARE DRAWN, and they are found by ownership rather than by clipping** — an edge two
    divisions share is internal, one only one division has is the national border `world.js` already
    draws — and the shared edges are **walked back into RUNS rather than stroked one at a time**, or the
    dash pattern restarts at every vertex and reads as a smear. Warmed at idle; the cache is dropped when
    the bundle lands.
  · **THE LAND IS FILLED, THEN THE RIVERS, THEN THE BORDERS.** A river painted over a border does not
    merely obscure a line — where a border FOLLOWS a river it deletes a country's edge, and what is left
    is a perfectly good map with one frontier missing. **A river is water on the land and a border is a
    line drawn over it; the fix is the ORDER, not the weight.** It costs one geometry pass and not two:
    each country's projected outline is built ONCE into a `Path2D`, filled from it, and added to a single
    border path stroked after the water (`addRing` writes through `tc`); the thin-river pass is
    `drawThinRivers()`. The card's own river, which is the ANSWER, still goes on last and over everything.
  · **AND A MAP CARD ON A FRAMED LAYER DRAWS RIVERS TOO** (`wantRivers`) — `rivers.js` rides in the
    `usstates` and `chinaprov` bundles, which is free, since it ASSIGNS `window.RIVERS` rather than
    pushing onto a queue. **A row in `CMAP_LAYER_HIRES` turns the water on as well as the coast.** **AND
    THE SHAPE LAYER WAS PAINTING OVER THEM**: the shapes are filled and their outlines collected into a
    `Path2D` FIRST, the water goes down over the fill, and the borders and subdivision lines are stroked
    afterwards. **Measured by TAKING IT AWAY** — read the pixels, empty `window.RIVERS`, redraw, read
    again — and **a 0 on a framed layer is that fault returning**, so re-measure rather than reading the
    figures back.
  · **A RIVER IS DRAWN IN ITS OWN BLUE IN DAYLIGHT, NOT IN THE OCEAN'S** (`riverInk`): the ocean colour is
    right at night and measured 1.03:1 against the land by day. It is a variable set in the theme sync
    rather than a literal at the draw, so the two maps cannot come to disagree about what colour water is.
  · **AND A RIVER IS THINNER WHEN THE FRAME IS WIDE** — `0.10 + zoom * 0.13`, floored at 0.25 and capped
    at 1.8. The Atlas draws its rivers only past a zoom; this window draws all 1,073 at every zoom. The
    deep end is untouched, that being where a river IS the subject.
  · **THE COLLECTION'S HOME CITY IS ON EVERY MAP IN IT** (`CMAP_ANCHOR`). **Its coordinate is DECLARED
    rather than looked up, and both obvious sources fail the word ALWAYS**: `cities.js` is the `atlas`
    bundle, warmed at idle, so a mark taken from it is absent for the first second of every card; and the
    collection's own locators would give Rome and not Athens. It is dropped on the card that IS that city,
    suppresses the studied sibling group of the same name, and **its label is placed BEFORE the siblings
    take their boxes**, so the one mark on every map is also the one always named.
  · **📖 `docs/map-cards.md` — READ BEFORE CHANGING ANY OF IT.** Why the globe is drawn here rather than
    by reusing the Atlas, the fit's near-rings rule and its exceptions, the three attempts it took to
    prove the fill is a tint, where the facts box sits and why — and, moved out of here, the full account
    behind every rule above: the bug report each came from, the measurements (117 pixels, 5,980
    and 10,631 river pixels, the 0.0138 R sag), the Sep 2026 batch's seven changes, and the
    generalisations that were tried and abandoned.
- **ARTWORK CARDS — the picture is the WHOLE question, and there are THREE answers** (`card.artwork` +
  `image` + `facts` + the date line; `cardArtSpec` / `cardArtAnswers` / `cardArtHTML` / `artMatch` /
  `gradeArtFields` / `cardArtReveal` / `ART_FIELDS` / `.art-shot` + `.art-ask` in styles.css; the Visual
  Art collection. Sep 2026, on request: *"on the question side it should show no words but an image of a
  famous painting, sculpture etc, and the user must guess the title, artist, date of creation, and current
  ownership/location in the answer box"*). A **built-in format like the map card and for the map card's
  own reason** — a community card type is templates plus scoped CSS and cannot run code, and this needs a
  picture promoted to the front, its metadata withheld, and typed answers graded separately.
  · **WHERE THE WORK IS NOW IS SHOWN AND NOT ASKED** (Sep 2026, on request: *"remove the 'where is it
    now' from the question but ensure it's mentioned on the answer side"*). It was the fourth field and
    is now none of them: `location` is still derived by `cardArtAnswers`, still REQUIRED of every card by
    `add-card.js`, and still printed on the answer side by `cardFactsHTML` — which reads `facts`
    directly, so the row the reader sees is the row the label table is matching. **What changed is one
    entry in `ART_FIELDS` and nothing else**, so asking for it again is one line back. Both halves fail
    silently and in opposite directions — a fourth input returning is a question the format no longer
    asks, and a grid that stops drawing the row is a fact the reader simply never gets — so
    `test-artwork-cards.js` asserts both.
  · **THE FRONT DRAWS NO PROSE AT ALL.** `question` is stored `""` and `questions` is `[]`;
    `cardFrontHTML` returns the picture and the fields and never `q`; `add-card.js` REFUSES an
    artwork card that stores anything else, and `check-questions.js` skips the format outright. A
    sentence sitting in a field nothing renders is a thing a later reader of the data cannot tell from a
    bug, which is why it is refused rather than ignored. What says what to do is the answer box's own
    three labels — Title, Artist, Date — which are the FORM rather than a clue.
  · **`artwork: true` SAYS THE PICTURE IS THIS CARD'S OWN SUBJECT**, which is the whole of what the flag
    means and why it is a flag rather than an inference from `image`: an ordinary card's picture
    ILLUSTRATES its subject — a hand-axe under `Acheulean`, a flag under a country — and must never be
    dealt as "what is this?".
  · **THE ANSWERS ARE DERIVED, NEVER STORED TWICE.** The title is `answerText`; the DATE is the first
    labelled row of `answerDate`, which is also what `cardStartYear` files the collection by; the ARTIST
    (and the LOCATION the grid states) are read out of the `facts` grid BY LABEL. A second copy of them
    would be the same strings written twice on every card, and that is the shape that goes quietly out of
    step — the grid saying the Rijksmuseum while the grading went on accepting the Louvre, with nothing
    on the page able to say so. **What makes reading a row by its label safe is that the labels are
    DECLARED** (`ART_ARTIST_LABELS` / `ART_PLACE_LABELS`, the same two in `add-card.js`) **and that
    `add-card.js` REFUSES a grid matching neither** — without that a row labelled "Owner" silently asks
    two questions instead of three, or states no location at all, and looks perfectly finished. A `Date`
    ROW IN THE GRID IS REFUSED TOO: the date line is already the date, so a row beside it would be a
    third copy of one fact.
  · **EACH FIELD IS MARKED IN ITS OWN WAY, AND THE MARKING IS FEEDBACK RATHER THAN A SCORE** — the reader
    still grades themselves Again/Hard/Good/Easy. A title takes `nearMiss`, the one-slip tolerance the
    cloze box already uses. A NAME is routinely given short, so a value whose whole significant
    vocabulary sits inside the other counts **in both directions** ("Rembrandt" for "Rembrandt van Rijn",
    and the reverse); "Unknown" and "Anonymous" are one answer. The rule is written for any value of that
    shape rather than for names alone — it is what graded the location while that was a field.
  · **THE DATE HAS A THIRD STATE, AND ITS BAND SCALES WITH THE WORK'S AGE** (`ART_YEAR_NEAR` 25 years,
    `ART_YEAR_NEAR_FRAC` 3%, `artYearBand`). It is the only field where being nearly right is a fact
    rather than a judgement. **A FIXED BAND CANNOT WORK and the format's own test caught it on the first
    card written**: 25 years is right for a dated painting and absurd for a carving 40,000 years old,
    whose published date is a round number with a margin of thousands. The band is the WIDER of the floor
    and 3% of how long ago the work was made — so the floor decides everything after about 1200 CE, the
    Parthenon gets seventy-odd years and the Swabian ivories a millennium. **It is a proportion of the
    AGE and never of the year number**: 3% of "1642" would be fifty years, which is two generations of
    painting.
  · **THE `Location` CELL IS READ BY A READER WHO HAS NEVER HEARD OF THE MUSEUM, SO IT CARRIES THE
    TOWN** (Sep 2026, on `art-007`). It was a GRADING rule first and is now a plain editorial one, which
    is a weaker reason for the same wording: *Naturhistorisches Museum Wien, Austria* refused **Vienna**
    when the cell was graded, the German form of the name being the only one in the string, and it tells
    a reader no more now that it is only printed. **A museum named after its town needs nothing (Museum
    Ulm, Blaubeuren, Tübingen, Brno); one that is not needs the town added.** Type at the three cells and
    read the fourth before shipping a card.
  · **THREE THINGS ARE HELD BACK UNTIL THE REVEAL, and the first is the whole difficulty.** A Commons
    credit line routinely reads "Rembrandt, The Night Watch, Rijksmuseum", so the front draws the picture
    and NOTHING else — no title, no description, no credit, no `data-img-*` and no way to enlarge it,
    since the viewer's own caption bar carries all three. It is the picture round's own trade: the
    attribution the licence asks for is given on the same card, one press away, rather than before the
    picture has done its job. **Anything that leaks `title` or `credit` onto the front has broken the
    collection and will look perfectly fine doing it**, which is what `test-artwork-cards.js` asserts
    first.
  · **THE ALT TEXT DESCRIBES AND NEVER NAMES**, which makes this format MORE accessible than the map card
    rather than less: a shape on a globe cannot be described without answering the question and a painting
    can, so a reader who cannot see it gets a real question rather than none. `add-card.js` refuses an alt
    that carries the answer term or the Artist fact, and refuses an artwork card with no alt at all.
  · **A DEAD FILE IS THE WHOLE QUESTION GONE, so it says so** (`.art-shot.media-dead`). The delegated
    capture-phase `error` listener names `.card-img, .art-shot`; elsewhere a dead picture is simply
    hidden, which here would leave four empty fields under nothing — and the browser's own fallback
    paints the ALT TEXT at full size in the frame, which is the question in words and reads as a broken
    page. Found by looking at the card rather than by a test.
  · **ONE PICTURE PER CARD, AND IT IS THE FRONT'S.** `buildBack` still emits the background slot, because
    every other surface that draws a card back — the browser, `openCardPeek`, Multiple Choice's
    `mountCardBack`, the editor preview — draws it WITH NO FRONT and would otherwise show no picture at
    all. The study page drops that copy at the reveal (`showAnswer`), which is the one place the two would
    be on screen together, and drops it from the BACK so that nothing the reader is already looking at
    moves. `cardArtReveal` likewise UPGRADES the element already on screen rather than re-rendering it.
  · **IT IS OUT OF THE TEXT-ONLY GAMES BY CONSTRUCTION AND IN THE PICTURE ROUND BY REQUEST** —
    `gameCardIdSet` tests `cardArtSpec` beside `cardMapSpec`, and `picturePool` reads the artwork cards
    off `availableCardIdSet` (see the picture-round bullet under "Home minigames"). Like the map card this
    needs no editorial judgement and so needs no field, and for the same reason **`undatable` should not
    be set on one**.
  · **AND A WORK FOLIO CANNOT SHOW CANNOT BE CARDED IN THIS COLLECTION AT ALL.** The old format let a
    picture-less work ship as an ordinary cloze card that described it in words; that escape hatch went
    with the words. The canon is narrowed to what is free, which is the restart's one real cost and is
    stated rather than hidden — see "Copyright" in `docs/art-card-plan.md` for where *Guernica* went.
  Guarded by `.claude/test-artwork-cards.js`. **Re-run after touching `cardArtSpec` / `cardArtAnswers` /
  `cardArtHTML` / `artMatch` / `artYearBand` / `gradeArtFields` / `cardArtReveal` / `ART_FIELDS` /
  `ART_ARTIST_LABELS` / `ART_PLACE_LABELS` / `ART_YEAR_NEAR` / `ART_YEAR_NEAR_FRAC` /
  `cardFrontHTML`'s artwork branch / `showAnswer`'s grading, reveal and duplicate-slot drop / the
  `ATTEMPT_SEL` pair / `setupCloze`'s focus / `IMG_OPEN_SEL` / the delegated media `error` listener /
  `picturePool` / `gameCardIdSet` / `serializeCardData` / `revertCard` / the `.art-shot` and `.art-ask`
  styles, or after adding an artwork card.**
- **WAR CARDS — who fought, and who won** (`card.war`; `cardWar` / `cardWarYears` / `warSide` /
  `cardWarKeyHTML` / `cardWarSwatch` / `TINT_WIN` / `TINT_LOSE` / `warSides` in `startCardGlobe` /
  `mineWarShapes` / `drawMineWar`; `.war-key` in styles.css. Sep 2026, on request: "cards in which the
  main answer term is a war, should in their atlas window highlight the countries of the two different
  sides in the conflict in two different colors — the victors green, the losers red. In the relevant
  years on the personal atlas it should also highlight countries involved in war in a similar way").
  Five things.
  · **A CARD DECLARES IT; NOTHING SNIFFS THE ANSWER TERM FOR "WAR".** The obvious rule — shade a card
    whose answer contains the word — is confidently wrong on the corpus as it stands: of the 68 answer
    terms carrying it, `rm-212` is the WAR ELEPHANT and `wh-403` the ART OF WAR. A declared block is the
    house rule for exactly this (`CROSSREF_WRONG`'s own), and it is also the only thing that could work:
    **no pattern can read an outcome off a title.**
  · **A SIDE IS NAMED ON A MAP FOLIO HAS, OR DRAWN AS AN AUTHORED EXTENT — NEVER BOTH.** `keys` is the
    list of names that belligerent goes by ACROSS Folio's maps, and every one the map in front of the
    reader carries is shaded — the card's window draws `world.js`, the personal atlas draws the era map
    for the year, and the 1938 map calls Japan the Empire of Japan and Russia the USSR. ONE list matched
    against whatever map is up, which is `map.key`'s own rule. `area` is the other half and exists
    because **Folio's era maps begin at 1500**: Rome and Carthage are on no map, so an ancient war's
    sides are authored as a civilisation's extent is — and drawn as one, **DASHED**, where a named side
    is stroked SOLID.
  · **BOTH SIDES OR NEITHER, AND A DRAWN WAR IS ONE THAT WAS DECIDED.** The block says who won, so a war
    that ended in stalemate or whose outcome the sources dispute carries NO block rather than half a one
    — the Lelantine War, the Archidamian War and the Corinthian War are the standing examples. **AND A
    NAME MAY NOT STAND ON BOTH SIDES**: a shape cannot be two colours, and which side Italy in 1943 or
    Romania in 1944 belongs on is a judgement rather than something the draw can resolve.
  · **THE YEARS COME OFF THE CARD'S OWN DATE LINE, and `years` is an override no ordinary card needs** —
    `map.zoom`'s bargain. It fails only where the line counts something other than the war: `wh-345`
    "Punic Wars" names one treaty year, which would put a 118-year subject on the globe for one year.
    `zoom` is the same bargain for the FRAME, and one card needs it — the Greco-Persian Wars opened on a
    view from the Atlantic to the Indus with the Greek allies a speck at the edge.
  · **A WAR WINDOW SPENDS RED ON THE DEFEATED SIDE, SO THE COLLECTION'S RED MARKS STAND DOWN ON IT — AND
    SO DOES A LOCATOR'S OWN AREA WASH.** The
    sibling dots and the `CMAP_ANCHOR` city are drawn "in a red that is nobody else's mark on this map",
    which stops being true here — the Second Punic War drew a solid red square labelled ROME in the
    middle of a green Italy; and `rm-350` carries a `region` locator whose area IS Gaul, which with a war
    block would have washed one shape gold and red at once. The dot and the NAME are untouched in both
    cases — it is the marks and the wash that have nothing left to add.
    **AND THE LEGEND IS THE ANSWER TO GREEN-AND-RED**, which about 8% of men
    cannot separate: it names both sides in markup (so a screen reader reads it), its swatches are built
    from `TINT_WIN` / `TINT_LOSE` rather than from a CSS rule, and it sits OUTSIDE `.card-loc` so the
    Atlas popup's `noLocator` keeps it.
  **IT RIDES IN THE LIGHT HALF OF `data.js`, BESIDE `locator`, AND HAS TO** — `atlasUnlocks` walks every
  studied card, and a `war` in the heavy half would put a war on the personal globe only when that
  collection's extra file happened to be loaded. **54 blocks cost the eager path 8,577 bytes gzipped**,
  159 bytes each. **MEASURE THAT BY GZIPPING `data.js`, NOT OFF `check-sizes.js`**, whose display is
  rounded to hundredths of a megabyte: the first batch was written up here as "about 10 KB" because a
  2 KB change showed as 0.01 MB, which is a figure five times too big taken off a tool that was right.
  **KNOWN LIMIT, STATED RATHER THAN PAPERED OVER: on a card's own window a named side is drawn in
  PRESENT-DAY borders**, `world.js` being the only shape layer a locator window loads — so the Second
  World War card shades modern Russia for the USSR and leaves Ukraine and the Baltic states grey. The
  personal atlas resolves the same card against the 1938 map and is right. Where the modern border
  misleads, the honest answer is an authored `area`.
  Guarded by `.claude/test-war-cards.js`. **Re-run after touching `cardWar` / `warSide` / `cardWarYears`
  / `cardWarKeyHTML` / `cardWarSwatch` / `warRingsAttr` / `cardLocatorHTML` / `TINT_WIN` / `TINT_LOSE` /
  the war block in `startCardGlobe`'s `draw()` / `warSides` / `warDrawable` / `fitTarget`'s `ext` /
  `atlasUnlocks`' war branch / `mineMarks` / `mineWarShapes` / `drawMineWar` / `mineAt` /
  `serializeCardData` / `revertCard` / `.claude/card-war.js`, or after a batch of war blocks.**
  **AND TWO AUTHORED EXTENTS MAY NOT OVERLAP**, which is the `keys` rule in geometry and which the eye
  does not catch: `checkWar` sweeps a grid for it, and found three on the day it was written — Roman
  Hispania against Lusitania, Laconia against Messenia, Rome against Samnium. **Where a frontier is
  uncertain, leave a GAP rather than an overlap.**
  **…AND TWO CARDS' BLOCKS MAY NOT CONTRADICT EACH OTHER**, which is a fifth fault and the one no
  per-card check can see, knowing only one card. The personal atlas draws every studied war on ONE globe,
  so two blocks whose years overlap and whose OPPOSING sides claim the same ground shade it green and red
  at once and whichever is painted second wins — with nothing wrong on either card. `checkClashes` sweeps
  every pair (a name on A's victors and B's losers; `overlapAt` for two authored extents), and it is a
  REPORT rather than a refusal, since the fix is a judgement about which of the two to narrow.
  **It found SEVEN pairs the day it was written and all seven were one fault**: `wh-345` the Punic Wars
  ran 264–146 BCE carrying Carthage's extent AS IT STOOD IN 264, so western Sicily and Sardinia stayed
  red through every later card that correctly has them on Rome's side. **AN EXTENT IS DATED AS WELL AS
  DRAWN** — the same rule made `CARTH_AFRICA_480`, the Daliang rump of Wei, a Chu whose capital has
  moved to Shouchun, **FOUR different Achaemenid rings** for four cards (546, 490, 460 and 334, each the
  empire on the day its own war opened) and a `USA_1779` that stops east of Iroquoia where `USA_1795`
  runs into Kentucky — sixteen years apart. **A great empire is usually TWO rings even in one year**, the
  Asian body and Egypt, so a place check that fails may be asking the wrong one of the two rather than
  finding a bad polygon. **A `keys` side and an `area` side are NOT compared**, being drawn on different
  surfaces; such a pair can still contradict and only the eye will catch it.
  **AND A WAR INSIDE A WAR MAY NOT CONTRADICT THE WAR IT IS INSIDE**, which is that rule's sharpest form:
  `ww2-001` carries the whole Second World War's alignment over 1937–1945, so a constituent card may carry
  a block only where BOTH its sides are on the sides the umbrella puts them. `ww2-096` passes; `ww2-124`
  the Italian invasion of Albania and `ww2-146` the Soviet invasion of Poland do not, each having a
  belligerent on the opposite side in 1939, and are refused rather than pending.
  **AND A POWER MAY NOT BE DRAWN WINNING ONE WAR AND LOSING ANOTHER IN THE SAME YEARS**, which is the same
  rule from a direction no umbrella-and-constituent test reaches. `rm-205` the Barcid conquest of Spain was
  written, verified and REFUSED: Carthage wins it over 237–221 and `wh-345` the Punic Wars has Carthage's
  African homeland red across 264–146, so the same ground would draw green and red at once for sixteen
  years, with no narrowing that saves it. `rm-355` Crassus' Parthian campaign is the same fault a century
  on — Rome loses it in 54–53, inside the years `rm-350` and `wh-354` have Rome winning in Gaul. **A great
  power is usually fighting in two places and the globe draws them all at once, so check a candidate's
  years against the umbrella wars of the same power BEFORE researching its extents.**
  **A BATTLE IS NOT A WAR**, and that is where most of the remaining pool goes: of the 178 conflict-shaped
  answer terms carrying no block, **114 are a battle, a siege or a sack** — an event inside a war, whose
  spot the card already marks with a `battle` locator's crossed swords. **AND THE PATTERN DOES NOT FIND
  EVERY WAR EITHER**: the Reconquista, the Fall of Constantinople and the unification of Egypt carry none
  of those words, so the next candidate is READ for rather than grepped for.
  **COVERAGE, AND EVERYTHING "MISSING" IS NOW THE RULES WORKING.** Run
  `node .claude/add-card-wars.js --check` for the figure rather than quoting one here. Of the 68 answer
  terms in the corpus containing "war", 38 carry a block and **not one of the other 33 is work waiting to
  be done**: **three are not wars** (the war elephant, the Art of War, a declaration of war), **ten had
  no decided outcome**, **eighteen put both sides on one ground**, and **two are too interleaved to draw** —
  `rm-142` the Latin War and `gr-698` the Third Sacred War, whose belligerents sit inside each other at
  ten to twenty kilometres, which is the Strait of Messina finding at a different scale. **THOSE FOUR
  FIGURES SUM TO THIRTY-THREE EXACTLY, AND THEY DID NOT SUM BEFORE** — a fifth row for `rm-355` made the
  table claim thirty and list thirty-one, that card's answer term not containing the word at all. **A
  table explaining a measured set has to sum to it, so RE-MEASURE IT after a merge**: three war-term
  cards arrived with the Greece and Rome batches of 2026-09-15 and every figure in this paragraph moved.
  **THREE MORE SHAPES OF REFUSAL CAME OUT OF THE FIFTH BATCH.** **A CARD THAT ARGUES ITS OWN SUBJECT WAS
  NOT AN EVENT CANNOT CARRY A BLOCK ASSERTING IT WAS A WAR** — `gr-154` the Dorian invasion says the idea
  "has been given up", and `wh-205` the unification of Egypt says archaeology gives no such moment. **A
  FRONTIER IS NOT A FRONT**: `wh-520` the Reconquista ran 780 years, so any pair of extents is a picture
  of one decade chosen silently. And **A LOSER STANDING INSIDE THE VICTOR DRAWS A DOT IN A FIELD** —
  `wh-452` the Fall of Constantinople, the empire by then being the city and its suburbs wholly enclosed
  by Ottoman ground.
  **ONE ROW OF THAT TABLE WAS WRONG AND THE CORRECTION IS THE USEFUL PART**: `gr-676` the Social War was
  filed under "both sides on one ground" because a hegemon fighting its own allies seems to have nowhere
  to put a second colour. True of `rm-305`; false here, Athens' four revolted allies being three islands
  and a city on the Bosphorus. **"A hegemon against its allies" is a description, not a test** — the test
  is whether the two sides stand on separable ground.
  **THE OPEN GROUND IS THE WIDER POOL, AND A CARD NEED NOT HAVE "WAR" IN ITS ANSWER TERM** — a conquest,
  an invasion and an expedition are all wars between two polities, and **sixteen** blocks sit on such cards
  (the Norman Conquest, the Qin conquests of the six states and of the south, the Roman conquests of
  Greece, Etruria, Umbria and Picenum, Cisalpine Gaul and Spain, the Persian conquest of Lydia, the
  Carthaginian invasion of Sicily, the Sicilian Expedition, the early Muslim conquests, the fall of the
  Achaemenid Empire, the fall of the Shang, the Soviet-Japanese border conflicts and the Sullivan
  Expedition — **every one of the fifth batch's five**). Taking the battles out by construction and the
  thirty-three above by the table, **exactly thirty-one conflict-shaped terms are left**: eleven revolts
  inside one polity, six episodes of a war already carded, eleven already refused, and **three open, of
  which two are refusals once read** — so the realistic remainder is `wh-537` the Mongol invasions of
  Japan and nothing else the corpus can name.
  **📖 `docs/war-cards.md` — READ BEFORE ADDING A WAR BLOCK OR CHANGING HOW ONE IS DRAWN.** The six
  decisions in full, the remainder broken down card by card with what each needs, the findings from
  authoring the extents (above all that the toe of Italy
  cannot be separated from north-east Sicily by an approximate polygon, and that a stand-off GAP can
  swallow a town — Pau and Perusia are asserted neither way), the seven American wars resolved one at a
  time, the rejected alternative of resolving a card window against the era map, why `ww2-001` names
  coalitions rather than states, why a war between a very small state and a very large one frames the
  large one with `zoom` unable to fix it — and, since the fourth batch, the two further shapes a refusal
  takes: **a side too small AND TOO SCATTERED to read** (`gr-478` was written, drawn, looked at and
  removed; `wh-319` is the same two powers and works, its small side being a compact block of mainland),
  and **a side that is not a polity at all** (`wh-507`, the First Crusade, whose victors were an
  expedition rather than any state that declared it). **Since the fifth batch it also carries the strait
  finding at a THIRD scale** (Arabia and Sasanian Persia overlapping across Hormuz, sixty kilometres
  apart, invisible by eye and found by the sweep), the rule that **a seaward vertex is free** because a
  region wash is clipped to the land, and the Mongolia measurement — **measure a mark by REMOVING it and
  counting the difference**, 979 green pixels of 12,938, rather than repairing what a screenshot's
  resolution is telling you.
- **ONE media panel on the card surface** (Aug 2026, on request — it was two, with a `.ces-media-swap` pill
  between them). A card shows one frame, so the editor offers one slot (`#cesMediaSlot`) and one panel
  (`#cesMediaPanel`, fields `data-mediafield="src|title|desc|credit"`), and the pasted URL decides which of
  the two stores it lands in: **`videoSource(url)` already recognises every link the player can take, so
  anything it does not recognise is a picture.** Asking the author to classify a URL Folio can classify
  itself was the whole of the old two-box design. The stores stay separate underneath (`card.image` /
  `card.video`, and the one-frame rule the writers enforce) — only the editor stops making the distinction
  the author's problem. Three details are load-bearing: **`mediaKind` must be settled BEFORE the gate stages
  the value**; **emptying the URL leaves `mediaKind` alone**, so the clear reaches whichever store holds the
  media; and **when the kind flips, the title, description and source are emptied first**, while
  `mediaKind` still names the old store, since a credit line silently re-attached to a new file is the same
  mistake as no credit at all. The glossary editors keep their own separate image/video panels.
- **Nothing is saved uncredited — the media source gate** (`wireMediaSource` / `askMediaSource`). The
  editors save on every keystroke, so a picture URL pasted in and forgotten used to ship credited to
  nobody — the one mistake that stays invisible until someone else points it out. The gate sits **between a
  media panel's fields and the store**: while the source box is empty a typed URL is **staged only**, an
  `.af-reqnote` says so where it was typed, and a modal asks the moment the URL field is left (`change`,
  not every keystroke). The whole staged object enters the store together as soon as a source exists;
  **clearing the source takes it back out**, so `src` and `credit` can never come apart in stored data.
  `render()` toasts on the way out if a panel is still pending, rather than losing the URL in silence.
  **All four surfaces use it** — the shared card surface's image and video panels, the curated glossary
  editor, and the Studio's term form — each passing its own `get`/`set`/`after`, so the writers stay dumb.
  Because a staged picture is deliberately NOT in the store, the panels' meta rows, the slot renderers and
  `imgSet()`/`vidSet()` **read `gate.staged()`, never the store**. It is **editor-side on purpose** — a
  hand-authored `data.js`, an imported deck file and an installed community deck are untouched, this being
  a guard against forgetting while writing rather than a validity rule imposed on other people's decks.
  `add-card.js` and `add-glossary.js` enforce the same rule at the content-pipeline end. Guarded by
  `.claude/test-media-source.js` (36 assertions).
- **Glossary video (optional):** `window.GLOSSARY_VIDEOS` (slug → the same object; `glossVideo(key)`,
  `ADMIN_EDITS.glossaryVideos`, baked by `serializeGlossary`), or `entry.video` inside `UGLOSS` for a
  community deck's own term. `renderGlossImage` puts it in the **same `.gloss-imgslot`** — **one frame per
  term, like a card**, so setting one retires the other and the picture wins if a hand-authored
  `glossary.js` carries both. Edited in the curated glossary editor's **EN view only** and in the Studio's
  term form; metadata is shared across languages, like an image's. The home page's Gloss-of-the-day plate
  stays image-only on purpose: it is a silhouette, not a player.
- **Glossary image (optional):** a term can carry the **same `{ src, title, desc, credit, alt }` object as a
  card**, read through `glossImage(key)` and rendered by `renderGlossImage` into the `.gloss-imgslot`, which
  is **floated to the TOP-RIGHT of the popup body**. It reuses `cardImageHTML`/`.card-img`, so the existing
  delegated listener opens the **shared** fullscreen viewer — no wiring of its own. The slot is therefore
  **first in `.gloss-body`, before `.gloss-dates`/`.gloss-desc`** — a float only wraps content that FOLLOWS
  it, so don't move it back after the prose (both markup sites: `openGlossWin` and the admin glossary
  editor's preview). **The 150px height and the half-popup width are the picture's MAXIMUM, not its shape**
  (`object-fit:contain`), so a tall picture is narrow and a wide one short, and both are whole — it was a
  fixed height with `cover`, which cut the sides off exactly the maps and diagrams a term carries.
  **THE WORDS WAIT FOR THE PICTURE** (`GLOSS_IMG_WAIT`, `.gloss-win[data-imgwait]`): a float of no intrinsic
  size lays the description across the whole popup and re-wraps when the file arrives, and **nothing can
  reserve the right box in advance, because the box IS the aspect ratio and no part of the entry records
  it** — so the body is held until the size is known. A cached picture resolves SYNCHRONOUSLY, the title bar
  is outside the held region, and `GLOSS_IMG_WAIT` is a ceiling. **The desktop placement waits with it**, or
  a too-short box is put on screen and then grown. A VIDEO needs none of this, its 16:9 box being stated in
  the stylesheet. The home page's Gloss-of-the-day tile shows the same image as a **profile-picture plate**
  (`.term-img`, a plain `<img>` — the tile is a `<button>`, so a `role="button"` figure cannot nest inside
  it), and the discovery row splits half and half on days its term has one. Curated terms live in
  `window.GLOSSARY_IMAGES`; a community deck's carry `entry.image` inside `UGLOSS` and travel with the deck.
  **The viewer's `z-index` (9800) must stay above the gloss stack** — popups sit at 8000+ and the mobile
  sheet at 9600, and a gloss image opens the viewer *from inside* a popup; `focusGlossWin` renormalizes its
  counter at `GLOSS_Z_CAP` so a long session cannot climb past it.
- **A GEOGRAPHY CARD'S FLAG ENLARGES, AND DOES SO WITH THE MARKER DOWN** (`answerFlagHTML` /
  `IMG_OPEN_SEL` / `.av-flag`; Sep 2026, on request: "ensure with stylus mode on i can still click flags to
  enlarge them"). The flag is drawn a couple of centimetres wide inside the answer box, which on a phone is
  a device whose charge, quarterings and canton cannot be made out at all. Two things.
  **IT IS NOT GIVEN THE `.card-img` CLASS to earn the delegated listener**, which is the shortcut the
  picture round already refused: that class carries a fixed 16:9 frame and a `height:100%` on the picture
  inside it, so adopting it would RESHAPE the very mark the reader is looking at. The listener names
  `IMG_OPEN_SEL` (`.card-img, .av-flag`) instead and the flag keeps its own small inline box.
  **AND IT IS A `TIP_SEL` TARGET**, which is the half the request is about: with the marker down the ink
  canvas is the pointer target for everything on the page, and a flag is neither a real control nor a
  `.card-img`, so under stylus mode the tap reached nothing at all. There it behaves as a glossary term
  does — a tap opens it, a line drawn across it is a line drawn across it. **Proved load-bearing by taking
  `.av-flag` back out of `TIP_SEL` and watching the tap stop opening the viewer.**
- **A PROFILE PHOTO IS CROPPED BY ITS OWNER AND ENLARGED BY ANYONE ELSE** (`openAvatarCropper` /
  `openAvatarViewer` / `AVATAR_PX` / `.av-crop` / `.iv-avatar`; Aug 2026, on request). The upload
  centre-cropped and there was no appeal — a portrait lost the head and the chin at once. The cropper is a
  round window the reader drags and zooms, handing back the SAME 128px JPEG data-URI, so `supaSetAvatar`,
  the `profiles` row and every monogram are untouched. **The image can never be smaller than the window**
  (`minScale` plus a clamp on both the zoom and the pan) and that is a hard guarantee rather than a nicety:
  a canvas saved as a JPEG has no alpha, so a hole is not a gap but a **black wedge in somebody's face**.
  Zoom is about a fixed point; one pointer pans and two pinch, by id, the whiteboard's rule; and the saved
  square is **re-rendered from the ORIGINAL** rather than scaled out of a preview sized to this screen.
  A friend's photo opens in the site's own viewer through an `img.viewClass` hook — round, being the shape
  it was composed in, and capped at ~320px, which is an honest limit: the stored square is small because a
  friends list fetches one per friend. **The button exists only where there IS a photograph**; a monogram
  is a letter already shown at the size a letter is worth. Guarded by `.claude/test-avatar.js`.
  **📖 `docs/media.md` — READ BEFORE TOUCHING ANY OF IT.** The viewer's zoom, pinch and pan arithmetic and
  the pointer-capture retargeting that made a real finger unable to fire the tap toggle at all, the video
  regexes as a security boundary, the alt-text reasoning, the dead-link treatment, the gate's four
  surfaces in full, and the profile-photo cropper's own five decisions.
- **Themes (6):** folio, synth, arcade, academy, marble, gazette — each light + dark, tokens **hex-only**
  (the canvas globe parses and blends them). **Seven themes were REMOVED on request** (atlas, press, bloom,
  tide, scroll, grove, dynasty), and clay and garden with them; a saved selection of one falls back to folio
  via the `THEMES` whitelist. **Don't reintroduce them, and read `THEMES` rather than quoting a count.**
  **The NAME Scroll came back (2026-12-19, on request) as a NEW theme** — a medieval fantasy RPG interface (parchment
  in gilt frames, bevelled plaque buttons, Cinzel capitals; torchlit leather at night); its block, with the reasoning, is
  the last in styles.css. Nothing of the retired "scroll" was reused.
  **Collection banners and all theme decorations are STATIC — no animated patterns** (removed on request).
  Themes register in `THEMES` plus the `THEME_OPTS` picker table, **both at module scope beside each other**
  since the chest overlay, the friends list and the admin tab all draw a theme. **Five of the six are
  COLLECTIBLE** — see the theme bullet under THE RELIQUARY (and `docs/reliquary.md`). **The one a reader
  wears is SYNCED, on `profiles` rather than in the progress blob** (`S.theme`, `themePushSoon`, schema
  section 14): `progress` is RLS-scoped to its owner, so a friends list would have to pull every friend's
  whole blob to read one string, where `profiles` is readable by any signed-in user. `themeSyncMissing`
  turns a 400/404 into silence — **a later schema block is never a prerequisite.**
- **Text size** (**Settings → Appearance → Text size**, `FONT_SIZES` / `setFontSize` /
  `S.settings.fontSize`): **very small / small / medium / large / very large**, written by `applyTheme` as
  `body[data-fs]` — so it is re-applied on every `render()` and at boot with no call site of its own — and
  read by styles.css as the multiplier **`--fs`**. The stored value is the NAME, so **no save is migrated**;
  the steps are deliberately UNEVEN, the middle three keeping the values they always had. **ON A PHONE
  (≤640px, the tab bar's breakpoint) THE WHOLE SCALE SITS ONE STOP LOWER** (Oct 2026, on request: "the
  'Small' text size should be the new default; shift the other sizes accordingly") — Medium renders at
  what Small is on a desktop, and so on down, a `@media` block beside the five `body[data-fs]` rules; the
  stored name and the slider are untouched. **It scales EVERY
  px font-size in the stylesheet** (519 of them, each `calc(<px> * var(--fs))`), and deliberately does NOT
  move the LAYOUT — which is what keeps a four-cell grade bar four cells at Large. **There is ONE declared
  exception and it is the crossword's letter** (`.xw-cell`, sized off the grid's width); **if a second is
  ever needed, say so here.** The picker is a **slider** whose value is the INDEX
  into `FONT_SIZES`, so the scale and the stored setting cannot drift apart.
  **AND IT REACHES THE ATLAS'S CANVAS LABELS SINCE SEP 2026, ON REQUEST** (`MAP_FS` / `readMapFs` /
  `mapFs`, declared beside `FONT_SIZES`). This bullet said for a year that the canvas was outside its
  reach "because the collision arithmetic is written against those numbers" — which named the difficulty
  and treated it as a wall, on the one surface where small type is hardest to read. **The multiplier is
  READ OFF THE STYLESHEET, never restated** (`getComputedStyle(body).--fs`, the idiom `cpSheetMode` and
  `--crit-slot` already use), so a sixth step needs no second table; it is **cached in `applyTheme`**
  rather than read per frame, that function being both where `data-fs` is written and something that runs
  on every `render()`. **The collision arithmetic was the real work and it mostly scaled itself**: every
  label layer builds its box from its own font size and a `measureText` taken after `ctx.font` is set, so
  scaling the size scales the box — **except the four layers that wrote a half height as a literal**
  (`y - 8 … 16` for the era cities, the ranges, the forests and the country names, and a bare `7` for a
  river's rotated box), which now move with it. A label that grows while its box does not overlaps its
  neighbours at Very large and nothing on the page says why.
  **THE CARD MAP WINDOWS ARE DELIBERATELY NOT IN IT**: a locator window is a small fixed box whose labels
  are already de-collided against a frame a third the Atlas's size, and the request was the Atlas. Say so
  here if that changes.
- **ANIMATIONS OFF** (**Settings → Appearance → Animations**, `S.settings.animations` / `motionOff()` /
  `body.no-anim`). ONE switch driving BOTH halves: the stylesheet's global killswitch gained a
  `body.no-anim` selector beside its `prefers-reduced-motion` query, and **`prefersReducedMotion()` now
  returns `motionOff()`** — so every JS-driven movement already written against it stops with the CSS-driven
  movement rather than half of it carrying on. It is an **OR, not an override**: an explicit OFF only adds
  to what the OS asked for and can never turn motion back ON over a reader who wants less of it.
- **HIGH CONTRAST** (**Settings → Appearance → High contrast**, `S.settings.contrast` / `body.hc`).
  **The check was run and the numbers are in the CONTRAST block at the top of styles.css.** It found the
  QUIET tokens below 4.5:1 — `--ink-faint`, `--ochre`, `--geo`, and `--zh`/`--good` on `--paper-2` — which
  are quiet on purpose, so re-toning them for everyone would flatten the hierarchy the design is built on;
  hence a mode. **The values are solved, not eyeballed**: each hue scaled toward the ink until it clears
  4.6:1 against the darkest paper. **One failure was NOT left to the mode** — night-mode `.btn` at 2.29:1 is
  a primary control, fixed for everybody — and **that fix then broke every GHOST button in dark mode for a
  fortnight**, putting near-black on the dark card so the label vanished outright. The rule is
  `body.night .btn:not(.ghost)` now; the `:hover` line beneath it had carried that `:not(.ghost)` all along.
  **Note `test-a11y.js` could not see it**: it only visits pages in its route list, and no game's results
  screen is in it. Guarded by `.claude/test-a11y.js`.
- **Light / dark FOLLOWS THE DEVICE by default** (`S.settings.themeAuto` / `systemPrefersDark` /
  `setThemeAuto`). `S.settings.night` stays the RESOLVED value — everything reads `body.night` and nothing
  else had to change — and `applyTheme` writes it from `matchMedia`, with a `change` listener repainting
  mid-session. Three deliberate things: **`setNight` turns `themeAuto` OFF**, or `applyTheme` immediately
  overwrites a hand-thrown switch; **the Night mode row stays on the page**, dimmed and never
  `pointer-events:none`; and **the migration is the part not to remove** — `defaultState()` carries
  `themeAuto: true` but the back-fill pins an OLDER save to `false`, an existing reader having chosen their
  `night` by hand.
- **Measurements: ONE system, the reader's** (`S.settings.units` / `unitizeText` / `unitizeTree` /
  `applyUnits`). Content stays authored **metric-first with the imperial in brackets** — the only form that
  carries both figures for a batch script, a citation pass or a translator — and what changes is what a
  READER sees. Both directions are idempotent, which is what lets it run from a `MutationObserver`.
  · **It is a DOM text-node pass, not a hook in `glossText()`/`cardLocalized()`**, and that is load-bearing:
    the editors read those same accessors, so a card whose stored text had lost half its measurement would
    be saved back that way on the next keystroke. Walking text nodes and skipping anything editable means
    the store is never involved. It skips `.notranslate`.
  · **Two patterns**: `U_CONV_RX` for the ordinary form, and `U_BARE_RX` for the second half of a pair
    sharing the first's unit, without which imperial mode leaves such a sentence half-converted.
  · **A RATE'S DENOMINATOR IS WRITTEN FOUR WAYS AND THE ENGINE KNEW ONE OF THEM** (Sep 2026, widening
    `U_RATE` and `U_FILL`). `U_RATE` took `an hour` and nothing else, so **"56 kilometres per hour
    (35 miles per hour)", "2 centimetres a year (0.8 inches a year)" and "5 km/h" were each a bracket the
    engine could not see** and both figures were shown to every reader. It now crosses `a` / `an` / `per`
    / `each` in front of `hour|second|minute|day|week|month|year`, and the `/h` and `/s` shorthands;
    `U_FILL` gained the same nouns so a run may be filled across one. **Measured over the corpus: 28
    metric rate figures across 18 subjects, of which 4 carried a convertible bracket and now transform,
    the other 24 being BARE figures that are a content pass of their own** (recorded in
    `docs/units-plan.md`). **PROVED
    BYTE-FOR-BYTE INERT** on all 23,019 other bracket-carrying fields, in BOTH directions — which is the
    only way to widen one of these patterns, an over-wide rule rendering perfectly in the authored view.
  · **A DENOMINATOR MAY STAND ON EITHER SIDE OF THE UNIT, AND THERE IS A RULE FOR EACH.** `U_RATE`
    crosses one standing AFTER it ("300 kilometres an hour (190 miles an hour)"); **`U_DENOM` crosses a
    DENSITY's, which stands BEFORE it** — "73.6 people to the square kilometre (191 to the square mile)",
    the shape 29 geography cards write, every one of which showed BOTH figures to every reader until it
    was added (Sep 2026). It lives INSIDE the captured gap, since a metric reader is re-emitted
    `num + gap + unit` and a rule that merely skipped the denominator would render "73.6 kilometre".
    **ITS NOUN LIST IS DECLARED, NEVER A WILDCARD**: `\s+\w+\s+` there would let the gap swallow ordinary
    prose between any number and any unit, which is this engine's worst failure shape — it corrupts text
    for the IMPERIAL reader only, so the authored view looks perfect and nothing reports it, exactly as
    "1,930 kilometres from Africa" once rendered "1,200 miles from Afric1,800 miles". Measured: 27 cards
    write "people", one "inhabitants", one has no noun at all.
  · **AN ENGINE CHANGE IS PROVED BY RENDERING THE WHOLE CORPUS BEFORE AND AFTER AND DIFFING IT.** There is
    no other way to check these regexes: a widening that eats prose renders perfectly in the authored
    metric view. `U_DENOM` was proved byte-for-byte inert on all 1,632 other transformed fields, with
    exactly the 29 density cards changing — and the pinned shapes in `test-units.js` include one the rule
    must NOT match, since a table of things that work cannot show that a widening stayed narrow.
  · **A UNIT SPELLED OUT IS A UNIT THE ENGINE CANNOT SEE, ON EITHER SIDE.** `U_METRIC` knows `°C` and not
    "degrees Celsius"; `U_IMP` knows `°F` and not "Fahrenheit" — and **test-units.js's own independent
    sweep did not list "Fahrenheit" either**, so four cards and sixteen glossary terms writing
    "19.9 degrees Celsius (67.8 Fahrenheit)" were invisible to BOTH of its corpus assertions and showed
    both figures to everyone. Measured 359 cards use a `°C` figure against 17 that spelled it, so the
    symbol is the house form and the words were rewritten to it; `STRONG` now lists "Fahrenheit" so the
    hole cannot reopen. **Write a temperature `−4 °C (25 °F)`, never in words.**
  · **…AND A TEMPERATURE WITH NO BRACKET AT ALL IS THE SHAPE NO SWEEP COULD SEE** (Sep 2026). Every
    corpus sweep in `test-units.js` returns early on a field holding no `(`, so a metric figure with no
    imperial one beside it is invisible to all of them: `bio-030` and its paired term wrote "raise one
    litre of water by **one degree centigrade**", a DIFFERENCE, shown to every reader in Celsius with
    nothing saying so. Both now read `1 °C (1.8 °F)`, and the suite FAILS on a temperature scale
    named in words anywhere in the corpus, with a liveness assertion pinning the pre-fix sentence. **A
    bare `degrees` is deliberately NOT in that rule** — 156 of the corpus's 172 are latitude, a slope
    or "a high degree of autonomy", so claiming the word would report the language rather than a fault;
    the **16 sites that really do write a bare temperature degree are a content pass of their own**, with
    their two absolutes (−3 °C is 26.6 °F, and −40 is the one figure the two scales share) listed in
    `docs/units-plan.md`.
  · **THE SWEEPS ONLY EVER LOOKED AT FIVE FIELDS, AND THE TRANSFORM REACHES EVERYTHING A READER IS
    SHOWN** (same batch). `question` / `answer` / `answerDate` / `abstract` / `answerText` and the
    question pool — while `unitizeTree` is a DOM text-node pass, so a picture's CAPTION, a WHY-answer
    and a map or artwork card's FACTS grid were all unswept. Widening the walk took the corpus sweep from
    1,667 fields to 2,003 and found both remaining faults at once: `gr-712`'s caption read "several
    kilometres (two miles) inland" (`U_RUN` needs a NUMBER and "several" is not one) and `art-005`'s Size
    row read `136 × 54 cm (54 × 21 inches)` (`×` is in neither `U_JOIN` nor `U_FILL`). **Teaching the
    engine `×` was built and proved inert over 56,702 renderings and is still REFUSED**: `U_FILL` governs
    what may be EATEN out of prose, and 9 of the corpus's 10 `×` sites are multiplication (`6.02214076 ×
    10²³`), so the character mostly does not mean what the widening would claim. `by` is the shape the
    suite already pins. **When a card format gains a field, the sweeps are part of the change.**
  · **A TEMPERATURE DIFFERENCE IS NOT A TEMPERATURE, AND THE TWO CONVERT BY DIFFERENT SUMS.** An
    absolute figure takes `°F = °C × 1.8 + 32`; a DIFFERENCE takes `× 1.8` and no offset — so "about
    6 °C colder than today" is **11 °F colder**, not 43. Measured Sep 2026 over the whole corpus: three
    cards carry a genuine delta (`gw-007` a basin warming by 3.3 °C, `gw-729` a mean risen by 0.5 °C,
    `bio-005` men born 0.59 °C cooler) and **all three are converted correctly**, so this rule exists to
    stop a future sweep BREAKING them rather than to fix anything. A mechanical °C→°F pass over the
    corpus would make every one of them wrong by a factor of four, and nothing would report it — the
    bracket is authored, so the engine simply prints whatever is in it. **The tell is the construction,
    not the unit**: `by`, `risen`, `a rise of`, or a comparative after the figure (`colder`, `warmer`).
    Beware the false friend — "15 to 22 °C (59 to 72 °F) **higher up**" is altitude, and those are
    absolutes converting the ordinary way.
  · **A CONVERSION MAY NOT SWALLOW A FIGURE ITS BRACKET DOES NOT STATE, AND THAT IS NOW A COMMITTED
    SWEEP** (Sep 2026). Every other check here asks what a bracket IS; this one asks what the replacement
    THREW AWAY, and it is arithmetic on the engine's own captures — **a run that states more figures than
    its bracket does is deleting one of them.** The shape is `from A (conv) in YEAR to B (conv)`, the
    commonest way anyone writes a change over time: `to`, `and`, `or`, `by`, `of` and the bare comma are
    all `U_JOIN`, so the run walks across the year between two measurements and the bracket eats it —
    "4,140 millimetres (163 inches) in 1981 to 1,420 millimetres (56 inches)" rendered as **"163 inches in
    56 inches"**. **Thirteen sites shipped this way**, eleven cards and two glossary terms, among them a
    magnitude ("an earthquake of magnitude **11 miles deep**") and a count of columns — numbers that are
    not measurements at all, eaten for standing next to one. **The repair is authorial and never a
    widening**: break the join with a word the engine does not list (`against`, `but`, `down to`,
    `standing`, `covering`), because every word added to `U_JOIN` is another word a run may swallow.
    **Two shapes it must let through and both were measured**: a bracket stating its figure as the ARTICLE
    (`(about a mile)` — `U_NW` counts `a`), and a FRACTION stating both figures (`40.1 of its 103 square
    kilometres (15 of 40 square miles)`), which is what `U_JOIN` swallows `of its` for.
  · **AND THE SIGN WORD IS THE ONE THAT CHANGES A NUMBER RATHER THAN HIDING IT.** `U_SIGN` is U+2212
    alone, deliberately (a hyphen there is a range separator), so a temperature written "minus 4°C (25°F)"
    leaves the word standing while the bracket supplies its own figure: an imperial reader was shown
    **"minus 25°F" where the truth is 25°F**, and "minus 0°F", "almost minus 19°F", "about minus 27°F" on
    three more cards and two glossary terms. Five cards and two terms were rewritten to U+2212. **Nothing
    in the pipeline can see this** — the bracket IS recognised, so both corpus sweeps pass.
  · **`isImperialParen` is the guard against eating an ordinary bracket** — measurement-shaped all through,
    carrying a number and a STRONG imperial unit, since `in` and `mi` alone would take "(in 1920)".
    Verified over the whole corpus: 341 fields transform and no other bracket is touched. **Re-run that
    check after a units batch.**
- **British or American spelling, the reader's** (`S.settings.spelling` / `SPELL_PAIRS` / `spellText` /
  `spellTree` / `applySpelling`). The units switch's shape exactly, so no field is authored twice. Ten
  things are decisions rather than plumbing.
  · **IT IS A DECLARED TABLE AND NEVER A RULE, and every trap in it was found in the real corpus** — a
    `-re`→`-er` rule turns `timetree` into `timetrer`, a `kerb`→`curb` rule reaches into `Kerberos`, an
    `-ll-`→`-l-` rule into `controlled` and the archaeologist `Conneller`. 148 rows of
    `[British, American, suffixes, one-way?]`, and the transform can only ever do what it says.
  · **THE SUFFIX LIST IS EXHAUSTIVE, AND THE BARE STEM ONLY BY AN EXPLICIT EMPTY ELEMENT** — the first cut
    always admitted the stem and rendered `emphasis` as `emphasiz`. **A suffix right for one side is not
    always right for the other** (`centre`+`d` → `centerd`), so every divergent inflection has its own row.
  · **IT IS TWO-WAY, WHICH THE UNITS SWITCH IS NOT, AND THE MEASUREMENT IS WHY**: the corpus is genuinely
    mixed in the -ise/-ize family, so a one-way transform would leave a British reader reading American
    spellings on half the cards. **EIGHTEEN ROWS ARE ONE-WAY ALL THE SAME** — `storey`→`story` is safe and
    the reverse catastrophic; the same for `program`, `meter`, `practice`, `license`, `catalog` and
    `medieval`. **FIVE FAMILIES ARE DELIBERATELY ABSENT AND FIVE WORDS EXCLUDED BY NAME**: American
    English writes `archaeology`, `ochre`, `aesthetic`, `dialogue`/`analogue` and `axe` the same way;
    `tyre` is the Phoenician city, `draught` the Knossos corridor, `kerb` excluded because `curb` is also
    a verb.
  · **AND A SIXTH FAMILY IS ABSENT WITHOUT HAVING BEEN DECIDED — `per cent` / `percent`** (measured Sep
    2026). It is a real GB/US pair, it is not in the table, and **`check-spelling-corpus.js` therefore
    reports Folio's prose CLEAN while 24 American spellings sit in it**: 23 cards and one True-or-False
    statement, against 594 card sites already writing the house form. The checker is not wrong — it tests
    the families the TABLE names, so a family nobody added is a family nobody can see, which is this
    corpus sweep's own blind spot and worth knowing before trusting its zero. **ADDING THE ROW IS AN
    ENGINE CHANGE, NOT A TABLE CHANGE**, which is why it has not simply been done: all 148 rows are
    SINGLE WORDS, the transform matches with word-boundary lookarounds around one token, and a phrase can
    be split across two text nodes by markup, so `spellTree` would have to learn to match across a space
    and across a node boundary. **The cheap half is a content pass** — normalise the 24 to `per cent`,
    which makes every reader see one form instead of two — and it touches abstracts, questions, date
    lines and `why` answers, so it is `fix-field.js` plus `set-date-line.js` plus `add-card-links.js`
    rather than one tool. Not done; recorded so the zero is not misread.
  · **A URL IS NOT PROSE, AND THE MASK IS IN `spellText` RATHER THAN `spellTree`** (`SPELL_URL_RX`):
    `mediaCreditHTML` renders a credit URL as its own visible text.
  · **AND THE ONE PART OF A FOREIGN-LANGUAGE CARD THAT IS CERTAINLY ENGLISH IS SWEPT** (`SPELL_EN_SEL`
    = `.uc-exe`). **The widening that suggests itself is the dangerous one**: the GLOSS blocks are English
    prose that QUOTES Spanish, and `color`, `favor`, `honor`, `meter` and `center` are Spanish words as
    well as American spellings, so sweeping those would rewrite the language the card is teaching. One
    class, declared, and no more.
  · **THE CITATIONS AND THE LIBRARY'S BOOKS ARE SKIPPED** (`.notranslate, .bk-page`) — rewriting *The
    Colour of Prehistory* invents a title that does not exist, and a book is somebody's translation.
  · **`gradeCloze` TRANSFORMS THE ANSWER, NEVER THE GUESS** — the stored `answerText` is British, so an
    American reader typing what is on their screen would be marked wrong.
  · **A TEXT NODE UNDER A NON-ENGLISH `lang` IS NOT ENGLISH AND IS LEFT ALONE** (`spellSkip` /
    `SPELL_LANG_EN` / `SPELL_FOREIGN_SEL`). This is a switch between two spellings OF ENGLISH and it was
    being run over every text node on the page, **a language deck's own Spanish, French, German, Italian
    and Portuguese included**, where the table's American forms are ordinary foreign words. **THE FIX
    NEEDED NO NEW MACHINERY**: `cardTypeSideHTML` has always written the card type's `speechLang` onto the
    `.uc-card` wrapper, and `<html lang="en">` is the declaring ancestor for everything else. It is asked
    **once per pass, not per text node**, a `closest("[lang]")` per node being measurably the slower of
    the two. An **empty** `lang` declares nothing and is not a reason to skip. **KNOWN GAP, STATED RATHER
    THAN PAPERED OVER**: the rule can only see a language that is DECLARED, so foreign text carrying no
    `lang` is still swept — a card type with no `speechLang`, and a deck's own GLOSSARY, whose popup is
    drawn outside the card wrapper and inherits no language.
  · **THE WORD BOUNDARY IS UNICODE-AWARE, AND `\b` CANNOT BE.** JS's `\b` is defined over ASCII `\w`, so
    an **accented letter is a non-word character and stands as a boundary of its own** — a `\b`-anchored
    pattern therefore matches INSIDE an accented word (`Moldávia` → `Mouldávia`). The fix is the
    lookarounds `buildGlossIndex` already uses for the mirror of this reason:
    `(?<![\p{L}\p{N}_]) … (?![\p{L}\p{N}_])` with the `u` flag.
  · **AND `spellSkip` IS ONE TEST FOR BOTH BRANCHES.** `spellTree`'s bare-text-node branch — the one the
    MutationObserver feeds — had **no skip test at all**, so a citation or a book's prose updated in place
    was rewritten while the same text reached through the walker was protected.
  · **A SUFFIX CAN MAKE A NON-WORD OUT OF A ROW THAT IS OTHERWISE RIGHT** (Sep 2026). British keeps the u
    in `honour` and `labour` and DROPS it in `honorary` and `laborious`, both straight from the Latin —
    and the `ary` and `ious` suffixes shipped on those two rows anyway, putting **`honourary`** and
    **`labourious`** into both maps. **ON THE SITE IT WAS INERT**, the live direction being GB→US only
    and no author having written the non-words; where it bit was the CHECKERS, which run the reverse
    direction, so `check-truefalse.js` REFUSED a statement carrying `laborious` and told the author to
    misspell it. Found writing one. Three shipped cards say `laborious` and one says `honorary`,
    correctly. **A row is judged by every word its suffix list makes, not by its stem** — and the change
    was proved over the whole corpus in both directions, 8 of 175,126 renderings changed, every one of
    them US→GB and every one a non-word becoming the right word.
  · **AND NOTHING ASKED THE CORPUS THE SAME QUESTION UNTIL SEP 2026, WHICH IS WHAT
    `node .claude/check-spelling-corpus.js` NOW DOES.** `check-style.js` has four rules and spelling is
    not one of them, and `check-truefalse.js` asks it only of the 216 statements in `truefalse.js` — so
    the cards, the glossary and the artefacts had never been swept, and since the transform is ONE-WAY an
    American spelling sitting in the data is what BOTH readers see. Measured over Folio's own prose it
    leaned British and hard — `centre`/`center` 641 to 3, `colonis`/`coloniz` 128 to 2,
    `civilisation`/`civilization` 112 to 0 — with **one family the other way round: `Palaeolith` 38 to
    90**, so a British reader met both spellings of the same term across the prehistory decks while an
    American met one. All of it is now converted (49 items over the palaeo family, 6 over `haematite`,
    and 16 one-off sites), the prose reads ZERO, and **nothing an American reader sees changed at all**.
    Three separations are what make the residue readable and each is a rule: **BORROWED TEXT is counted
    apart** — a citation names a published work and a picture's caption and credit are Commons's words,
    the same mask `check-style.js` puts over the citations before its own `--fix`; **a PROPER NAME is not
    a spelling**, so the Indian Reorganization Act, the Medal of Honor, the NAACP and the fur trader
    Robert Gray are DECLARED with a reason each and masked before the compare; and **a JUDGED spelling is
    declared too** (`KEPT`, keyed by item AND word on `CROSSREF_WRONG`'s rule), which is where `fetus` on
    a biology card and a glossary term naming itself out of its own Wikipedia slug live. **A GLOSSARY KEY
    IS NEVER TOUCHED** — `Paleolithic` is the article title the house rule asks for and already carries
    the British form as an ALIAS, which is why converting the prose broke no auto-link, and **the TAG
    vocabulary was already British** (`palaeolithic`, `palaeontology`), which is what said the house form
    was not in doubt. Report-only, exits 0. **Run it after a content batch.**
  **Known limit, stated rather than papered over**: the card browser searches stored card TEXT, so
  "color" will not find a card whose stored prose says "colour". Guarded by `.claude/test-spelling.js` (91
  assertions), and **its section 4 must stay in en-GB** — `favor` is an American form and the
  American-to-British direction is the one that corrupts it, so written against en-US it passes on the
  unfixed code. It carries a **liveness check** beside it for the same reason.
  **📖 `docs/reader-settings.md` also carries this bullet's measurements, moved out of here.**
- **ENGLISH ONLY — `const MULTILANG = false`** (app.js, beside `LANG_CODES`; Aug 2026, on request). The site
  ships in English while the work is on making the English as good as it can be. It is **one switch** and it
  shuts three doors: no Language card on Settings, `?lang=xx` no longer switches, and `setLang` refuses
  anything but English. It began with **nothing deleted**, and that is no longer true of the CONTENT: on
  2026-08-08, on request, the card `i18n` blocks and every `i18n/gloss-<lang>.js` were REMOVED — 2.06 MB of
  the eager path the gate put beyond every reader's reach. What survives is the ENGINE and the other three
  families (`ui-`, `games-`, `places-`), all still lazy, so flipping the flag brings the chrome, game pools
  and map labels back at once — but **not the cards and glossary**, which now fall back to English in every
  language and would have to be regenerated. `loadLangData` no longer requests the gloss bundle.
  **The migration back is the part not to remove**: `langFromURL` resets a stored non-English
  `S.settings.lang` to `"en"` on boot, or a reader who had chosen Spanish would be held there for ever with
  no control left to escape. The content pipeline has the same switch three times over
  (`REQUIRE_TRANSLATIONS`) and, since the removal, a second guard: `add-card.js` and `add-glossary.js`
  **DROP** a supplied `i18n` block with a warning. **AND IN SEP 2026, ON REQUEST, THE REST WENT TOO**: `i18n/ui-`, `games-` and `places-<lang>.js`, the
  whole `i18n/` directory, and the 44 tree-node title blocks in `data.js` — a further 2.1 MB of lazy
  files plus 14.6 KB off the eager path, **better than a quarter of it translating English strings
  app.js no longer contains**. `langBundle` is deleted with them; `loadLangData` and `gamesI18nPending`
  are stubs kept as named seams, `glossI18nFiles()` returns `{}` outright so no bake can recreate the
  directory, and the three ingest hooks are gone. **`.claude/add-lang.js` REFUSES and writes nothing**,
  because its writers `mkdirSync` on the way down and one run would have quietly put the folder back;
  `gloss-i18n-io.js`, `games-i18n-io.js`, `places-i18n-io.js` and `check-i18n-drift.js` are deleted.
  **WHAT SURVIVES IS THE ENGINE** — `t()`, `localizeTree()`, `applyLang()` — which costs an English
  reader nothing and is what a revival would be built ON. **What a revival can no longer do is flip a
  flag**: there is no table behind any of the nine, so it is a regeneration per family before
  `MULTILANG` moves. Guarded by `test-layout.js` and `test-i18n-lang.js`, which asserts the gate
  UNPATCHED, asserts the removal stays removed on disk, and then **serves an app.js with the flag
  flipped** to prove the engine falls back to English without throwing — which is what caught the one
  `langBundle` call left behind, invisible until the flag moved because `code === "en"` short-circuits
  it away.
- **Language picker + i18n** (**Settings → Language**, `langPickerHTML` / `wireLangPicker`; it moved off the
  top bar on request when the phone's top bar was removed). A grid of 10 languages (en/es/fr/de/it/nl/ru/ar/
  zh/ja) in `S.settings.lang`, each with an **inline SVG flag** (`FLAG_SVG` — NOT emoji flags, which render
  as bare letter pairs on Windows). The whole grid is `notranslate`: these are the languages' OWN names.
  **The site chrome IS localised** — `i18n/ui-<lang>.js` holds `I18N` exact strings, `I18N_RULES` regex
  patterns and `I18N_HTML` prose blocks, all keyed by the ENGLISH source text, and app.js's engine (`t()`,
  `localizeTree()`, `applyLang()`) walks rendered text nodes and title/aria-label/placeholder/alt after
  render, with a MutationObserver for later DOM. Originals are stashed on the nodes; anything untranslated
  stays English. Arabic flips `<html dir="rtl">`; `.notranslate` is skipped.
  **Adding a language** touches exactly three code sites — `LANGS` + `FLAG_SVG` and `CARD_I18N_LANGS` in
  app.js, plus the `I18N_LANGS` list in `add-card.js`/`add-glossary.js` — and everything else keys off
  `S.settings.lang`. **There is no content to back-fill INTO any more** — every translation file is
  deleted and `add-lang.js` refuses — so adding a language today means generating its tables from
  nothing; **add the code to `LANGS` LAST**, so the picker never offers a language that renders as
  English. **No CJK webfont is loaded, deliberately**:
  CJK falls through to the reader's own system font, giving correct per-language glyph forms, and the
  imported `Noto Sans SC` sits only in `--han` so it cannot impose Chinese forms on Japanese text.
  **Collection and deck titles carry their own `node.i18n` lang-map** read by `nodeTitle(n)` — deliberately
  NOT the exact table, because titles like `Prehistory` and `Bronze Age` also occur as answer terms inside
  card prose. `SHIPPED_NODES`, the `applyAdminEdits` rebuild and `serializeCardData` must ALL carry a new
  node field or it is silently dropped on the first admin edit. **`setLang(code)` is the single entry
  point** — it validates, persists, and calls `loadLangData()` first, since the tables are lazy and
  per-language. **Known gap:** `PAGE_META` has no translated entries, so `document.title` stays English.
- **UI sound effects** (the `/* UI sound effects */` block): tiny synthesized Web-Audio sounds, no files.
  **`click` IS A SOFT BUBBLE POP** (`sfxBubble`, Sep 2026, on request) — two sines whose pitch glides UP and
  then holds, no noise at all, since a bursting bubble is a pitched event rather than a transient and any
  noise at the onset is exactly the crispness the request asked to be rid of. **`dur` IS NOT THE AUDIBLE
  LENGTH, and that is the trap it was written wrong in first**: the gain ramps exponentially to 0.0001, so
  the sound is at 3% of peak a third of the way through, and a glide landing at 55% of `dur` arrives where
  nobody can hear it — a swoop rather than a pop. `rise` is 0.2, **measured by rendering the shipped call
  through an OfflineAudioContext** (top note by 26ms with a quarter of the level left; peak 0.056, 69ms
  above 2% of it). **Re-derive it if the decay shape changes.**
  **`toggle`, the chest lid and the common loot are still a soft TAP** (`sfxTap`) — a short burst of noise
  with a light body under it, which is what a finger on wood actually is, and which a pure oscillator cannot
  make. **The filter is a
  BANDPASS, and that is the second correction**: a low-pass keeps everything BELOW it, so the first version
  was mostly rumble over a sine falling 190→120 Hz — a bass drum, not a fingertip. A bandpass keeps a band,
  so the tap has a MATERIAL rather than a weight; **nothing goes below 500 Hz**, both parts are under 32ms,
  and the gains are LARGER for a quieter result. `sfxTap` deliberately has **no attack ramp**, a tap
  starting at full level on its first sample. `sfx(name)` covers click / toggle / pop / good / bad / win /
  discover, played by ONE delegated **capture-phase** click listener so a `stopPropagation` cannot swallow
  the tick. Gated by **Settings → Audio → Sound effects**; the shared `AudioContext` is created inside the
  gesture. **Volumes are deliberately tiny — keep them subtle.**
- **Read-aloud TTS — SET ASIDE (July 2026)**: the whole system is disabled site-wide (`ttsEnabled()`
  returns `false` unconditionally), which hides every play control, the card mute button, auto-read and
  the selection menu; the Settings "Audio" card was removed. The machinery and the baked `audio/` files
  stay dormant for a later revival — Web Speech plus four Piper-baked narrators, all **CC BY 4.0**, and
  **`hfc_male`/`ryan`/`lessac` are CC BY-NC and must not be used.** See `docs/reader-settings.md`.
  · **THE SECTION PLAY BUTTONS ARE ALSO LIVE (Oct 2026, on request)** — the small triangle beside Question,
    Answer and Background, on every card that has a collection ROOT (`ttsSectionOk(c)`, via `cardCollectionRoot`;
    History, Geography, Science, Philosophy, The Arts and Special — first History, Science and Special only, widened
    later the same month; language and community decks have no root and get none). They bypass `ttsEnabled()` like `.uc-tts` (a reader presses them),
    go through `ttsSectionClick` (a second press stops; a silent press toasts `ttsSilentNote`; the Chinese
    part of an Answer is dropped — English voice only) and need only the API (`ttsSupported()`), never a voice
    list. Baked `audio/` stays dormant, so it is always the device's English voice. Guarded by `test-speak.js` §4.
    **Settings → Audio** carries their three controls: `S.settings.ttsButtons` (default on; `ttsSectionOk` reads it),
    `ttsVoiceEn` (the select, re-filled by `_ttsVoicesHook` because voices arrive async; a stored voice the device
    lacks stays selectable) and `ttsRate` (`slow`/`normal`/`fast` → `TTS_RATES`, read by `ttsRateEn()`), plus a
    "Play sample". **With the marker down** `.tts-play` is asked about FIRST in `controlUnder` (before `CTL_SEL`):
    it is a `role="button"` span that `CTL_SEL` cannot see, and the Background one sits inside the `.bg-head`
    button, which `CTL_SEL` would find first and fold instead. `.tts-play::before` gives it a 6px halo as the tap
    target. Guarded by `test-speak.js` §5–6 (real mouse input; reverting `controlUnder` fails them).
    **THE UTTERANCE'S `lang` IS THE CHOSEN VOICE'S OWN** (`speakTTSPart`): Chrome's network voices and some Android
    engines pick the voice from `lang` and ignore `voice` when they disagree, so a fixed `en-US` made every
    voice in Settings sound like the default one. Choosing a voice or a speed plays the sample at once
    (`ttsSample`; the speed only where `ttsCanSpeak()`). Guarded by `test-speak.js` §6.
    **PAUSE**: `ttsPlayHTML` emits a `.tts-pause` right after each `.tts-play`, shown by CSS only while that
    play button has `.tts-playing`; `ttsPauseToggle` calls `speechSynthesis.pause()`/`resume()` (`_ttsPaused`,
    mirrored by `ttsPausedMarks`), a press on the play button while paused resumes, and `ttsStop` resumes the
    queue after `cancel()` (Chrome keeps a cancelled-while-paused queue paused). It is in `controlUnder` too.
    Some mobile engines ignore `pause()`; nothing detects that. Guarded by `test-speak.js` §4b.
  · **A COMMUNITY CARD TYPE'S `.uc-tts` IS NOT PART OF THAT AND IS LIVE** — it deliberately bypasses
    `ttsEnabled()`, being a control a reader presses rather than something Folio does to them. So
    "read-aloud does nothing" reported on a LANGUAGE DECK is never the site-wide switch, and answering it
    with that switch sends the next session looking in the wrong place.
  · **AND A PRESS MUST NEVER COME BACK AS SILENCE** (`TTS_SILENT_MS` / `ttsSilentNote` / `ttsCanSpeak`).
    A browser can carry `speechSynthesis` and `SpeechSynthesisUtterance` and have **no voice installed
    behind them** — ordinary on Linux, on some Android WebViews, and in **headless Chromium**, where
    `speak()` returns with no sound, no error and no `onstart`. **THE OUTCOME IS MEASURED, NEVER
    PREDICTED, and that is the whole of the design**: refusing up front on an empty voice list is wrong
    twice over, since `getVoices()` **arrives asynchronously** and on some engines is empty while speech
    works. `cardSpeak` therefore always attempts and asks afterwards whether the engine actually started
    (`onstart`, then `speaking`/`pending` after `TTS_SILENT_MS`). `ttsSilentNote()` picks the message from
    `ttsCanSpeak()` — **no voices at all is a fact about the DEVICE**, where an engine that has voices and
    still produced nothing is a failure of this one attempt — and the first **tells the reader what to
    do**, the fix being an operating-system one. **The advice is deliberately PLATFORM-NEUTRAL**: naming
    the menu path is more helpful when right and worse than silence when wrong, and a reader sent to a
    screen that does not exist gives up on something that would have worked. It rides a longer dwell
    (`TTS_NOTE_MS`, via `toast`'s optional second argument).
    **`.toast` had to learn `width:max-content` for it, and that fixed every toast on a phone**:
    positioned `left:50%` with no `right`, a shrink-to-fit box may only be as wide as the space to the
    right edge — HALF the viewport — so on a 360px phone every message was capped at 180px.
    **`ttsSupported()` STILL ANSWERS ONLY "IS THE API HERE"** and must not be taught otherwise: it gates
    `body.no-tts`, which takes the button's chrome away, and **the shipped language decks' control is an
    EMPTY span** that collapses to 0px wide under that class — so widening it would make the control
    vanish rather than explain itself. Guarded by `test-speak.js`'s last section, which asserts all three
    cases including that **an engine which really speaks is never nagged**.
    **AND ITS PEN-DOWN SECTION HAS TO SEED THE MARKER'S OWN COACH CARD AWAY** (Sep 2026): opening the
    marker panel calls `openMarkerHelp()` the first time, and `pageHelp`'s card lays a full-screen
    overlay over the page — so the tap meant for `.uc-tts` landed on `.page-help`, nothing was spoken,
    and the suite reported the read-aloud control as having stopped answering. `folio_marker_tour_v1` is
    seeded in the fixture's `addInitScript`, which is what `test-layout.js` already does. **The
    companion assertion was passing for the wrong reason** and now proves the ink: a drag that says
    nothing is equally true of a drag that drew a line and of a gesture that never reached the canvas.
  **📖 `docs/reader-settings.md` — READ BEFORE CHANGING ANY OF IT.** Every measured contrast ratio, the
  spelling table's traps in full, the units sweep's awkward shapes, the i18n engine's `I18N_HTML` gating
  and its cap, the whole dormant narration system — the voice scoring, the chunking, the baked manifest's
  hashing gotcha and the `--rehash` flag — and, moved out of here, the bug report behind the silent-press
  rule and the measurements behind the toast's width.
- **THE MASTHEAD — the wordmark and its tagline** (`.brand` in index.html's top bar; `homeBrandHTML` beside
  `versionLineHTML` for the home page; `.brand` / `.home-brand` in styles.css. Sep 2026, on request: "on
  tablet and desktop in the top menu bar, and on mobile at the top of the home page, there should be a folio
  logo with the tagline 'Memorize anything'"). It stood in the top bar once and was taken out; the `.brand`
  styles and the `route("home")` click handler were both LEFT BEHIND against its return, so this is the
  markup coming back to them rather than a new control. Three things.
  **THE SPLIT IS THREE-WAY AND EVERY THRESHOLD IS MEASURED, NOT CHOSEN.** The obvious rule is "bar logo
  wherever the bar is shown, home logo below 640px", and it does not fit: in a browser, with the seventh
  tab in, **the brand costs the top bar 88px at Medium text and 186px at Very large** (171 and 292 before
  the tagline went under the wordmark), and the bar has that much to spare only from 1180px up. Below it the
  tabs are pushed off the end, which takes a DESTINATION away to make room for an ornament. So `.topbar
  .brand` shows from 1180px up and `.home-brand` from 1179px down — **and a PHONE now gets neither** (Sep
  2026, on request: "on mobile, remove the logo and tagline from the top of the home page"), which reverses
  the rule at the one width where it is the right answer: below 640px the wordmark and its tagline are the
  first 60px of a page whose whole job is the day's study. Re-measured after the bar change: the bar's
  overflow is identical with the brand and without it at every width and both text sizes.
  **THE TAGLINE IS AUTHORED BRITISH, like every other string on the site.** `spellText` runs over the whole
  document body, so an American reader is shown "Memorise" → "Memorize" by the same table that handles the
  rest of the prose — which needed a **`memoris`/`memoriz` row added to `SPELL_PAIRS`**, since the word was
  not in it. Writing it American instead would have made it the one string on the site a British reader
  cannot get their own spelling of.
  **THE HOME PAGE'S COPY IS A HEADING, NOT A BUTTON** — the reader is already on the home page, so a control
  that routed there would do nothing — and between 641 and 900 it is ranged left, as `.page-head` is there.
  (The rule that centred it below 640px went with the block itself.) Guarded by `test-layout.js`.
- **THE VERSION LINE** (`versionLineHTML`, just above `PAGES.home`; `.site-ver` in styles.css — Aug 2026, on
  request). The shipped version and the moment it went out, very small in the **top-left corner of the home
  page**, above the greeting. Four decisions in it are load-bearing.
  · **The record lives in `changelog.js`, not in app.js** — see the golden rule. Bumping it and writing the
    day's changelog line are then one edit in one file.
  · **It is read at RENDER, never captured at boot.** A reader on a service-worker-cached copy of the site is
    running an older build, and the number they are shown must be that build's, since the whole point of it is
    to be quotable in a bug report. It also means a missing record prints **nothing** rather than a
    placeholder, which is the honest failure.
  · **The instant is stored in UTC and printed in the READER's own clock and locale**, like the day boundary
    and unlike the changelog's day headings, which are deliberately fixed to the site language: this is a
    moment in time rather than a day of publication. **That is also why the stored stamp has to be CAPTURED
    rather than typed** — see the golden rule: a local hour written with a `Z` on the end is shown shifted by
    the writer's own offset, which is how a morning release came to be announced in the afternoon (reported
    Aug 2026). Nothing in the code can detect that, since a wrong instant is a perfectly valid one; the fix
    is `date -u` at the moment of writing it.
  · It is a **sibling BEFORE `.page-head`, not inside it**, and carries its own `text-align:left`: below 640px
    and in the academy and gazette themes the page head is centred or boxed in a rule, and a centred version
    number reads as a title rather than as a stamp. `notranslate` for the reason the discovery chip's figure
    carries it. Its colour is `--ink-faint`, the site's own quiet token — so it joins the captions and source
    lines that the **High contrast** mode re-tones, and `test-a11y.js` covers it with no change of its own
    (3.25:1 reported in the default mode, clearing the bar with the mode on). Guarded by `test-layout.js`.
- **THE GUIDED WALKTHROUGH — a first visitor's few minutes** (the `THE GUIDED TOUR` block in app.js:
  `TOUR_KEY` / `TOUR_STEPS` / `tourStart` / `tourGo` / `tourPaint` / `tourPlace` / `tourAfterRender` /
  `tourOfferHTML`; `.folio-tour` in styles.css). Ten steps that dim the page, put one card in the middle
  of it, and point at the thing being described. **It deliberately stops short of the Atlas and the
  Library**, which explain themselves the first time they are opened.
  · **THE OFFER IS INLINE, NOT MODAL** — a site that seizes the screen before the reader has seen it is a
    site they leave. `tourOfferHTML()` is a card at the head of `.banners`, shown to a reader who has
    **never graded a card** and never answered it; either answer writes the key for good, and **Settings
    → Study → Walkthrough** is the way back. It is also what keeps every Playwright test that boots a
    fresh reader from meeting an overlay it never asked about.
  · **THE SCREEN STAYS DARK: the target is RINGED, not spotlit.** Each step draws an **arrow** from the
    card to a **dashed ring**; a step whose target is missing draws neither and still reads — **a tour
    must never depend on the state of the page it describes.**
  · **IT NAVIGATES, so it is NOT in `render()`'s close list** — a `render()` that dismissed it would do so
    at exactly the moment it was doing its job. What it does need is re-measuring: `tourAfterRender()`.
  · **THE CARD IS NUDGED OFF ITS OWN TARGET, and the base rect is COMPUTED, never measured** — from
    `offsetWidth`/`offsetHeight` plus the viewport centre, **not from `getBoundingClientRect()`**, the
    card's transform being transitioned, so a rect read mid-change compounds into a card that walks off
    the side of the screen taking its own Next button with it.
  · **…AND ON A PHONE IT IS DOCKED TO THE FOOT OF THE SCREEN INSTEAD.** The layout is a **STYLESHEET
    decision read back in JS** (`tourPlace` asks the overlay for its computed `align-items`), not a
    breakpoint written twice, and `tourReveal` scrolls the target into the band ABOVE the docked card.
  · **A RING IS CLAMPED TO THE SCREEN, AND DROPPED WHERE IT WOULD RING THE SCREEN ITSELF** — past 60% of
    the screen nothing is drawn, the step's own words being what it has to say. **The ARROW goes with
    it**, and also whenever the card ends up inside the ring.
  · **THE STUDY STEPS ARE ILLUSTRATED, NOT PERFORMED** — dealing a real card would hijack the reader's
    schedule — **with the four intervals read from the real scheduler**, a tutorial teaching a schedule
    the site does not use being worse than one teaching none.
  Escape and Skip close it; the **backdrop deliberately does not**, a stray tap on a dimmed page being the
  likeliest gesture there is. `.folio-tour` is in `swipeEnabled()`'s overlay list. Guarded by
  `.claude/test-tour.js`.
  **📖 `docs/chrome-navigation.md` — READ BEFORE CHANGING THE WALKTHROUGH'S PLACEMENT.**
- **A PAGE'S OWN FIRST-VISIT COACH MARKS** (`pageHelp` / `closePageHelp`; `.page-help` in styles.css). The
  Atlas has had these since it shipped (`folio_atlas_tour_v1`, reopened by `#gzHelp`); the walkthrough stops
  short of the Atlas and the Library on purpose, so **the Library has its own — and TWO**:
  `folio_library_tour_v1` on the shelf (reopened by `#libHelpBtn`) and `folio_book_tour_v1` the first time a
  book is opened (reopened by `#bkHelp`). Same card, same three ways out; the reasoning for the split is in
  `docs/library-feature.md`. **IT LIVES ON `document.body`, AND THAT IS NOT A PREFERENCE.** The Atlas's card
  can be `position:absolute` inside its own full-bleed stage; an ordinary page has none, so this one must be
  fixed to the VIEWPORT — and `.page` carries `animation:… both`, which makes it the containing block for
  every fixed descendant. Written into the page, `inset:0` resolves to the page's own box: on the Library
  that is several screens tall, so the card centres itself a screen and a half below the fold and the reader
  sees a dimmed page with **nothing on it**. It shipped that way for an hour. On the body it is `render()`'s
  to close — hence `closePageHelp()` in the close list.
  **📖 `docs/chrome-navigation.md` — READ BEFORE CHANGING ANY OF IT.** The repaint path, the `touch-action`
  finding in full, the swipe order's history and the cross-slide's geometry, the page ghost's stripped ids
  and the radio-group fault that forced them, and the walkthrough's placement arithmetic.
- **Home page** (`PAGES.home`), one column at **every** width: greeting → **daily quote** → **review
  banner** (+ the Collections button under it) → a **Minigames** heading over the 3 × 3 game grid → a grey
  **About Folio** line. That is the whole page. The operational half:
  · **THE DAILY QUOTE** comes from `SHIPPED_QUOTES` + `ADMIN_EDITS.quotes` through `quotesMerged`, **keyed by
    a quote's shipped English text, never its index** — an index moves the moment one is inserted above it.
    Clicking one **flips it to the original language** where the entry has an `o` block, crossfading and
    holding the figure at the taller of the two languages; the words are selectable and the flip is
    classified in JS (a live selection or a press that MOVED is not a flip). The day's quote follows
    **`QUOTE_ORDER`**, not the array: no author two days running and none more than twice in seven, solved on
    a circle so the rule holds for ever, rebuilt at load — so **adding quotes needs no thought, but the pool
    must stay solvable** (`test-daily-quote.js`).
  · **`fresh` IS "NO HISTORY *AND* NOTHING TO STUDY"** — `S.cards` empty AND `activeCardIds()` empty. Keyed
    on emptiness alone it also caught a reader who had just used **Reset progress**, and it hides the deck
    list, so the one thing they wanted back was the one thing taken away. Fresh draws a hero whose button
    routes to the **collections** rather than choosing a subject for them.
  · **THE BANNER COUNTS ANKI'S THREE PILES** — New (blue), Learning (red), Review (green), from `pileCounts`,
    repeated unlabelled in the same colours on every added deck's row from the SAME function, so a row can
    never claim work the banner does not. Its hue **changes every day** (`DAY_HUES` / `dayHue`, set inline,
    turning over at the reader's own day boundary) unless the reader has chosen one. (An opal gradient
    replaced it for an hour in Sep 2026 and was reverted on request — do not bring it back.) A finished day offers
    **no button at all**, and completion is a small green check or a gold **Perfect!** ribbon.
  · **EVERY SESSION ENDS AT THE HOME PAGE**, whatever its scope — one answer rather than a rule per surface.
  · **THE COLLECTIONS BUTTON IS THE ONLY ROUTE TO `#decks` ANYWHERE ON THE SITE**, and the About line the only
    route to `#mission`: both ship at every width and in every state, so **do not gate either on a breakpoint
    or on having decks**. The routes themselves are untouched — every link ever shared points at one.
  · **THE DISCOVERY ROW IS GONE** (Card of the day, Term of the day, the Atlas teaser), and with it
    `dailyPick` and `startMiniGlobe` — deleted, not left lying about, which is also why the home page no
    longer fetches the ~1.6 MB `world` bundle at idle. The Card-of-the-day PSEUDO-ENTRY (`COTD_ENTRY`,
    `S.cotd`) survives untouched.
  · **THERE IS NO `phone` FLAG AND NO RESIZE LISTENER** — nothing here is BUILT at one width and not the
    other; what differs is layout, and the stylesheet answers for that alone.
  · **Guarded by `test-layout.js`, `test-daily-quote.js` and `test-tour.js` section 5b.**
  **📖 `docs/home-page.md` — READ BEFORE CHANGING THE PAGE.** The quote flip's timings and height lock, the
  running order's arithmetic, the banner's meta row and the day's study timer, what each removal was for,
  and the faults that made a working page look broken — a first-run screen keyed on emptiness alone, and a
  heading whose class collided with the map game's and rendered hard left with a computed `text-align:center`.
- **Home minigames** (game-grid tiles → `PAGES.*`), a 3 × 3 grid under a **Minigames** heading:
  **Multiple Choice** (`challenge`), **Timeline** (`chrono`), **True or False** (`truefalse`), **Who said
  it?** (`whosaid`, from `quotes.js`), **Find it** (`findit`, on the real Atlas globe), **Common Thread**
  (`thread`, the only one built on the GLOSSARY), **Crossword** (`crossword`, clued from the cards' own
  questions), **Picture round** (`picture`, from the ARTEFACTS alone since Sep 2026) and **What year?**
  (`whatyear`, from `whatyear.js`). The operational half:
  · **EVERY CARD-FED GAME DRAWS THROUGH `gameCardIdSet()`, NEVER `availableCardIdSet()`** — the well-known
    terms only, at or below `GAME_MAX_DIFFICULTY`, since a game deals a term COLD. A tenth game reaches for
    that function; `test-difficulty.js` asserts there is no other path. **Timeline has a second filter**
    (`card.undatable`) and nothing else may borrow it. **Three games are not card-fed at all**: the
    crossword (`crossword.js`), What year? (`whatyear.js`) and the picture round (the artefacts).
  · **TIMELINE'S REVEALED DATES SAY WHAT THE DATE IS** (`cardYearBasis` / `dateLineRows`): the card's place
    in the order is `min(cardYears)` over the whole `answerDate`, so the row names which of its dates that
    was, READ BACK OUT of the date line rather than stored a second time. **It is derived and may honestly
    come back empty, which is the whole of its honesty** — a row is the basis only when that row's own
    earliest year equals the card's sort year, and printing a label over a year that did not come from it
    would be worse than printing nothing. `chronoPool` reads it ONCE when the pool is built.
  · **AND TIMELINE SETS A LITERARY WORK IN ITALIC, WITH ITS AUTHOR AFTER IT** (`CHRONO_WORKS` /
    `chronoNameHTML` / `.ci-by`; Sep 2026, on request: "literary works should be italicised and mention the
    author its by to make it clear that its a literary work"). A row is a bare term in a list of five, so
    *Histories*, *Birds* and *Frogs* read as an event, a bird and an animal until the year is revealed — by
    which time the puzzle is answered. **IT IS A DECLARED TABLE, NEVER A TAG TEST**, `FINDIT_NAMES`'s own
    rule: 108 cards lead with the kind `text` and they are the Code of Hammurabi, the Amarna letters and
    the Knossos Linear B archive as much as the Odyssey, so a rule keyed on the tag would italicise four
    wrong things to get one right — and adding `literature` does not save it, `Solon's poems` being a body
    of verse rather than a title and `Old Oligarch` the AUTHOR rather than the work. **AN EMPTY AUTHOR IS
    AN ANSWER**: the Rigveda and the Classic of Poetry have none and *Prometheus Bound*'s attribution is
    disputed on the card's own prose, so those take the italic and no by-line rather than an invented one.
    **The scriptures are out of the table altogether**, being set in roman by every style this site
    follows. **The key is the CARD ID**, so a retitled card keeps its entry and a second work of the same
    name cannot inherit one.
  · **THE PICTURE ROUND IS THE ARTEFACTS AND THE ARTWORK CARDS, AND NOTHING ELSE.** A card's or a term's
    picture ILLUSTRATES its subject, which is a different thing from depicting it; an artefact is a
    photograph of ONE object and an ARTWORK card is the one card whose picture IS its answer
    (`cardArtSpec`), so **"does this picture depict its subject?" is answered by which table the picture
    came out of.** It is **`availableCardIdSet`, never `gameCardIdSet`** — the picture is on screen and the
    answer is one of four, and the artefact half has no rating to filter on. Its decoys are ranked on tags
    DERIVED from what each carries, and **the first tag is `artefact` or `artwork` for all of them**, which
    is what keeps the two apart in the draw.
  · **…AND ITS REVEAL IS THE ARTEFACT'S OWN PLATE, MINUS THE PLATE** — the five sentences with their
    footnote markers intact and `sourcesHTML` under them, wired by `wireFootnotes`. **The SUMMARY screen
    strips the markers** (`picNoteBare`): there is no list under it, and `sup.fn:empty::before` prints a
    marker's own digit.
  · **…AND THE REVEAL CARRIES NO CREDIT AND OPENS ITS SOURCES SHUT** (`picCaption`, `sourcesHTML`'s `shut`
    option and the `src-nopref` class). **Taking `.pic-credit` away was only half of it: half the pool
    carries the attribution a second time inside the caption**, so `picCaption` cuts it — **an EXACT match
    against that item's own credit rather than a pattern that looks like an attribution**, so it cannot eat
    a caption that merely mentions a photographer. **The fold's two halves had to come apart**: `shut` is
    the forced-shut half without `compact`'s gloss-popup typography, and **`src-nopref` is what the
    delegated header handler tests**, or opening the fold in one round would open it on every card the
    reader studies afterwards.
  · **MULTIPLE CHOICE SHOWS THE WHOLE ANSWER SIDE OF THE CARD** (`mountCardBack` / `.mc-cardback`), which
    is the elaborated feedback the learning-science batch measured at d = 0.49 against a bare
    right-or-wrong's 0.05. **`mountCardBack(inner, c, opts)` IS THE ONE WIRING PATH AND THAT IS THE
    POINT**: a card's back is not markup alone — the footnotes have to be numbered, the glossary terms
    wired, the fold made to open, the map mounted and revealed — so any surface rendering `buildBack` is
    otherwise one forgotten line away from a card with dead links or a blank map window.
  · **TRUE OR FALSE EXPLAINS ITSELF WITH THE SITE'S OWN APPARATUS** (`tfWhyHTML` / `tfWireWhy`, above
    `PAGES.truefalse`; Sep 2026, on request: the explanations "should have gloss terms, source citations
    and metric/imperial uk/us versions"). A statement's `why` was escaped text; it is **rendered through
    `sanitizeHTML`** now, so `<b>` and `<i>` work and a footnote marker is a marker rather than printed
    tags — and an optional `src` array of Chicago notes draws `sourcesHTML(it.src, { shut: true })` under
    it, collapsed and carrying `src-nopref` so a fold opened in a game never opens every card the reader
    studies afterwards. `tfWireWhy(scope)` is the one wiring path — `wireFootnotes`, then
    `autoLinkGlossary`, then `setupTooltips` — and **the SUMMARY passes it the summary element, which
    wires each `.tf-sum-row` SEPARATELY**: `wireFootnotes` finds one `.src-note` per scope, so wiring the
    page numbers five lists 1..7 down it instead of 1 per row. The summary's folds are `compact` rather
    than `shut`, five rows having room for the smaller type.
    **THE UNITS AND THE SPELLING NEEDED NOTHING**: `unitizeTree` and `spellTree` are standing
    MutationObservers over the document, so an explanation written metric-first with the imperial in
    brackets, in British spelling, is converted for whoever is reading exactly as a card's prose is — the
    work was writing the pool that way, not teaching the page a rule. **`truefalse.js` is authored to the
    site's content rules and its header says so.**
    · **`node .claude/check-truefalse.js` is the checker and `node .claude/add-truefalse.js <batch.json>`
      the writer.** The checker refuses a malformed statement, a duplicate `q`, a non-British spelling, a
      marker pointing past the end of the `src` list, a citation with no URL and a tag outside the
      allowlist, and reports the unit and citation coverage; **it SLICES `spellText` and `unitizeText` out
      of the real `app.js` by text and exits 2 if either slice fails**, since a second copy of a 148-row
      word list goes stale on a change made in a file nobody editing the pool has reason to open. Its
      `PROPER_NOUNS` table is the declared exception: the spelling transform is **one-way from authored
      British**, so an AMERICAN form inside a name is never corrected for anybody and the BRITISH form
      would be — *Elisha Gray* is the standing row.
      The writer takes `{ "cite": { "<exact q>": {why, src} }, "add": [ {q,a,why,cat,src} ] }`, **keyed
      by the statement's own `q` and never by its index**, validates the whole batch before writing
      anything, re-parses and then runs the checker. **It emits `"\n];"` and that semicolon is
      load-bearing**: without it the file still parses under ASI, and the NEXT run's `lastIndexOf("];")`
      finds nothing and reads the array as garbage — a fault only a second run can see, so a missing
      terminator is now a refusal.
      **`cite` MAY ALSO REWRITE THE STATEMENT ITSELF**, which is what the citation pass does when one
      turns out to assert something no openable work carries: the pool predates the apparatus, so several
      of its statements were written from memory, and the honest repair is to say what can be shown
      rather than to attach a source that does not bear the claim out. **`a` is deliberately NOT
      rewritable** — a statement whose truth value flips is a different statement and belongs in `add`,
      where the duplicate check can see it — and **the duplicate test is re-asked over the FINISHED
      pool**, since the per-entry checks read a snapshot in which two rewrites landing on one wording
      both pass. A rewrite MOVES THE KEY: a later batch addresses that statement by its new `q`.
    · **📖 `docs/truefalse-citation-plan.md` — READ BEFORE CITING A STATEMENT OR ADDING ONE.** The bar
      (**three DIFFERENT works per statement since Oct 2026, on request — counted on the URL and REFUSED
      under three by `check-truefalse.js` and `add-truefalse.js`**; one openable source before that,
      against a card's five, and why it was lower), the recipe for
      lifting a citation out of a card that already makes the claim — **by marker and index,
      programmatically, never retyped** — the standing to run rather than quote, and the three statements
      known to need work, of which one asserts more than Folio's own cited prose does. **RUN `node
      .claude/check-truefalse.js` FOR THE COVERAGE AND THE BATCH LOG FOR THE COUNT RATHER THAN QUOTING
      EITHER HERE**: this line said "the ten batches" while the file held thirty-two, which is the shape
      `check-claims.js` cannot see — a figure in prose, about a document, measuring nothing in the code.
      **The plan's most reusable half is its HOST MAP**, re-measured on every batch: which scholarly,
      museum and government hosts answer from this sandbox, which are 403, and — the category that costs
      the most time — which answer 200 and serve a JavaScript shell with no text in it.
    · Guarded by **`.claude/test-truefalse.js`**, which **serves a five-statement pool of its own** in
      place of `truefalse.js`: the day's five are drawn from 216 by `dayPick`, so a suite run against the
      real pool asserts whatever that day's draw happens to carry, which is the shape of a test that
      passes while the feature is broken. **That the shipped pool is now cited end to end does NOT
      retire the fixture** — the apparatus this suite exists to check is a glossary term, an element an
      escaped `why` would print as tags, a marker, a measurement and an American-convertible spelling,
      and no draw of five can be relied on to carry all five. **Every fixture statement carries a glossary term, an element
      an escaped `why` would print as tags, and a citation with a marker**, because `dayPick` decides
      which round is dealt first and an assertion reading only that round is a coin toss on the fixture's
      own order. The shipped pool is still checked in Node for what a fixture cannot see.
  · **A ROUND ANSWERED STAYS ANSWERED** (`gameProgress` / `setGameProgress`): the one-play lock is only set
    when a run FINISHES, so the outcomes are written as each round is answered — before the reader can
    press Next, since the reader who never presses it is the case. It holds the OUTCOMES rather than an
    index, so the round to resume at and the score cannot disagree; the row's own `date` scopes it.
  · **A PICTURE IS ENLARGEABLE ONLY AFTER THE REVEAL**, and it calls `openImageViewer` directly rather than
    earning the `.card-img` class: that class carries a fixed 16:9 frame and a `height:100%`, so adopting
    it at the reveal would RESHAPE the picture the reader is looking at.
  · **A NEW GAME IS WIRED IN SIX PLACES AND FIVE OF THEM FAIL SILENTLY**: `PAGES.<key>`, the `valid` route
    list, `PAGE_META`, `DAILY_GAMES`, `GAME_NAMES` + `GAME_SET_WORD`, and the tile plus its click handler
    in `PAGES.home`. `test-minigames.js` asserts all six, against the tiles the home page actually paints.
  · **THE DAY'S DRAW IS THE SAME DRAW FOR EVERY READER, AND `dayPick(key, arr, n)` IS THE ONE WAY TO MAKE
    ONE.** A daily game's score is written to the tile as TODAY'S, shown beside a site-wide average and
    read off a friend's account beside your own — so a set drawn from `Math.random` makes every one of
    those comparisons a comparison of two different tests, silently. **NEVER `pick` IN A GAME'S DRAW**; the
    one legitimate `Math.random` left is Common Thread's Shuffle button. **The key names the DRAW, not the
    game** — two draws sharing a seed shuffle in step, which on a four-option round puts the answer in the
    same position every round — and a per-round key carries something STABLE about that round (the card's
    id, the pool index), never its position and never a LOCALISED string. It reads the reader's OWN day
    boundary: everyone sharing a date shares a quiz.
  · **ONE PLAY A DAY** (`gameLockedToday(root, key)`, called as each page's first act) — every game is
    daily, its rounds are drawn once and its score is today's, so a second run is a run with the answers in
    hand. The placard wears the game's own tile icon (`ICON`, at module scope so the tile and the placard
    cannot disagree). Each records `S.games[key] = { date, played, won }` through `markGamePlayed`, where
    **`won` is a PERFECT score, not a play**.
  · **A PLAYED TILE WEARS ITS STATE — the tile's OWN hue is swapped, not painted over** (`--gt-accent`):
    played, the whole treatment turns green, or gold on a perfect score, with one very large tick washed
    across the tile behind the words. **`--gt-accent` exists because `--tile` CANNOT BE RE-SET**, the
    game's hue arriving inline and an inline declaration beating any selector without `!important`. **The
    corner marks are clipped to 1px, never `display:none`** — they carry `role="img"` and are the only
    thing on the tile that STATES the completion, where the tick is decoration and says nothing — and they
    are scoped to `.game-tile`, the review banner drawing the same two marks. Where the tick sits is the
    one thing that needed a breakpoint. All nine `won` in one day is the **Clean Sweep** badge and a chest,
    and the badge gets harder each time the grid grows, deliberately.
  · **AND IT TURNS OVER TO ITS RECORD** (`gameBackHTML` / `flipGameTile` / `gameStatsPost` /
    `gameStatsLoad` / `.gt-face` / `.gt-back`). A HOLD flips it, through `wireHoldMenu`'s own gesture.
    **THAT GUARD'S WINDOW IS MEASURED FROM THE RELEASE, NOT FROM THE FIRE** — the click it has to swallow
    is dispatched when the finger comes UP, so a long hold released past the window flipped and instantly
    unflipped, and **the longer you held the more reliably it did**; a synthetic `el.click()` cannot see
    this at all. **The back is a different LAYOUT on a phone**, and every state keeps its own short form,
    since "Not collected", "Unavailable" and "None yet" say three different things. **The site-wide half is
    a pooled counter table** (`game_stats` + `bump_game_score`, schema section 15 — **run on the live
    project since Sep 2026**); a project without the block says so in a sentence rather than showing a
    zero, and **a fetch
    that merely FAILED says something different again**. **THE DAY IS THE SERVER'S UTC DAY**, and the tile
    says "today" without claiming it is theirs. **THE FLIP IS 2D AND THAT IS FORCED**: `.game-tile` carries
    `overflow:hidden`, which flattens `transform-style` to `flat`. **And the two halves swap
    `aria-hidden`**, or a flipped tile reads out its front and never its record.
  · **A MAP LABEL IS NOT A QUESTION** (`FINDIT_NAMES` / `finditName`): `world.js`'s labels are written to
    FIT ON A MAP — abbreviated, and in one case genuinely ambiguous, `Congo` being the everyday name of two
    neighbouring countries — so a declared table gives the ROUND TEXT a reader-facing name and nothing
    else. **The answer is still matched on the map's own label**, so this cannot change what counts as
    correct.
  · **WHAT YEAR? LISTS ITS FIVE IN ORDER, AND ITS YEAR IS STEPPED AS WELL AS DRAGGED** (`wyOrder` /
    `.wy-readrow` / `.wy-step`). All five clues share one year, so the only order they can be listed in is
    the order they HAPPENED: **`d` is a `"MM-DD"` sort key and is never shown**, which keeps it inside the
    pool's own rule that an entry may not name a date, and **an entry whose day is not known deliberately
    carries none** — a made-up day reads exactly like a researched one. The chevrons repaint through the
    SAME `paint()` the slider does, a second writer being a second answer to "where is the marker".
  · **THE CROSSWORD IS NOT CARD-FED, AND IS THE ONLY GAME THAT WAS AND STOPPED** (`crossword.js`,
    `xwPool`): a card question is a CLOZE of 20–34 words carrying markup where a grid wants a phrase, the
    pool was whatever the deck happened to hold, and a reader who had studied the card had already seen the
    clue. `crossword.js` is the game's own bank of 1237 answers of 4–11 letters with a short clue each, on
    `whatyear.js`'s model and under the rules in its header. `check-style.js` reads the file (rule 4 only)
    and `test-difficulty.js` asserts the game no longer reaches for the cards.
  · **`event` IS TOO BROAD TO BE A COMMON THREAD CATEGORY** — it is the site's kind tag for anything that
    HAPPENED and held 51 terms, which is not a group a solver can see. In `THREAD_BROAD` with the other
    sixteen.
  · **…AND A GOOD CATEGORY CAN STILL BE THE WRONG PLACE TO FILE ONE TERM** (`THREAD_KINDS` / `THREAD_NOT` /
    `threadFits`; Sep 2026, on request: "genealogy should not be in the 'asia' category, and 'water' should
    not be in biology. Scan all possible minigame items for other unusual categorisations that a user would
    not realistically confine the term to"). `THREAD_BROAD` throws out a TAG that is not a category; this is
    the same argument one level down. Genealogy carries `asia` because the card that teaches it is Korean
    and Water carries `biology` because its card is in the Biology collection — both tags are right about
    the CARD, and neither is something a solver could confine the term to. **A grid with Water in the
    Biology four is not a hard puzzle, it is an unfair one.**
    **THE FIRST RULE IS MECHANICAL, because the glossary's own convention makes it so**: tag 1 is the KIND
    and the rest are subject areas and specifics, so a term may stand for a KIND group only where that kind
    is its own — **the first TWO tags**, since the convention writes a broad kind and then a narrower one
    (`person, ruler`; `place, city`; `event, battle`). **MEASURED over the shipped pool**, that drops
    exactly the associative memberships and no real ones: Ramesses II out of Buildings (a ruler), Spartacus
    out of Practices (a person), **California out of States** (a place — the pun nothing else could see),
    the Kingdom of Benin out of Cities, Genghis Khan and Timur out of States, Biology and the Domesday Book
    out of Institutions. The price is a few real members filed under a broader kind (Stonehenge and Karnak
    leave Buildings), which is a group of 24 losing two rather than a category losing its meaning.
    **THE SECOND RULE CANNOT BE MECHANICAL AND IS DECLARED**, which is this repo's answer wherever a rule
    needs reading rather than matching. **The obvious pattern was built, MEASURED and thrown away**: the
    bad tag sits LAST in the term's list on both reported terms — and by the same convention the last tag
    is usually the most SPECIFIC and most correct one, so that rule drops Cicero from Rome, **Babylon from
    Iraq leaving none at all**, Persepolis from Iran and the scientific method from Research methods. There
    is no signal; what is left is a judgement per term, read out of the group and recorded with its reason.
    **A term excluded loses one group, not the grid** — Water still answers for Chemistry, Vikings for
    Europe, Attila for Warfare. **Re-measured after: 730 days, 0 blank, 730 distinct grids, 61 categories
    in rotation** (the baseline was 726 of 730).
  · **…AND SINCE OCT 2026 A CATEGORY MUST DESCRIBE THE TERM, NOT MERELY TOUCH IT** (`THREAD_NARROWS` /
    `THREAD_DESCRIBES` / the Oct 2026 rows of `THREAD_NOT`; on request — "'Feudalism' is not a law, but is in
    the Law category; Ancient Rome is in the culture category … the category Hominins is perfect, as it
    actually only contains hominins"). A kind is the FIRST tag, or the second only under the kind it narrows; a
    subject is a category only with a declared row of the kinds it describes, and a subject with no row is not
    a category; `culture` is in `THREAD_BROAD`. Measured: 96 → 84 seatable categories, 0 blank days in 730,
    730 distinct grids. 📖 `docs/minigames.md` has the rule in full. Re-run `test-minigames.js` after touching any of the three tables.
  · **`THREAD_FAMILY` HAD HOLES AND THEY WERE REAL** (same batch). It is the list of tags that NEST, at most
    one per puzzle — and it named `italy` without `rome`, `greece` without `athens`, `asia` without `iran`,
    `iraq` or `korea`, `north america` without `mexico` or `americas`, `britain` without `england`, and the
    ages without `archaic`, `classical` or `20th century`. **The seating's own overlap guard hides that most
    of the time** — an Athens term almost always carries `greece` too — which is exactly why it was never
    noticed, and "almost always" is not the guarantee the rule exists to give. The list is now every place
    and every period tag a group can be seated on.
  · **A DAILY POOL IS SEEDED AND ITS ANSWER MUST BE REACHABLE** — the crossword's letters must fit its own
    squares, What year?'s answer must sit on a tick of its own rail, and Common Thread's four groups must be
    provably disjoint. Each generator retries rather than giving up, and a starved pool is the failure mode
    to watch: **a generator that works on a large pool can fail on a third of days when the pool is narrowed,
    with nothing on the page to say so.**
  · **Guarded by `test-minigames.js`** (including a 730-day sweep in Node) **and `test-difficulty.js`.**
  **📖 `docs/minigames.md` — READ BEFORE ADDING A GAME OR CHANGING A POOL.** What each game is, why Common
  Thread's four rules exist and why "disjoint is not the same as distinguishable", the crossword's layout
  search and its mark-as-you-fill scoring, the picture round's held-back metadata, What year?'s lattice and
  its rotation, and the faults a one-day test cannot see — 730 distinct grids collapsing to 60 on a flat
  draw cap, and 271 blank days out of 730 when a pool was narrowed.
- **Settings and Account fill the stage** (Aug 2026). Both were a narrow column hard-LEFT inside the 800px
  stage — the settings cards stopped 180px short of a heading that spanned the whole width, and the signed-out
  sign-in form 340px short — so each page read as half-drawn on a laptop. `.settings` is now a grid that fills
  the stage and pairs the cards into two columns at ≥900px (`.set-wide` for the theme picker and `.danger`,
  which should never sit quietly beside something else, span both). Centring the column instead would have
  broken the left edge's alignment with the heading, which is why it isn't done that way. **The pairing is two
  explicit `.set-col` stacks, not auto-placement** (Oct 2026, on a report of "big empty spaces" on desktop):
  auto-placed cards pair by row, so a one-row card beside the ten-row Study card left ~1900px blank; Study
  filled the left column with Audio under it, and Reading (units and spelling, moved out of Appearance), Atlas, Data
  and a Guides card (the tour and "How Folio studies you", moved out of Study) stacked on the right. **Regrouped
  Nov 2026, out of the page audit** (`docs/reader-settings.md` "The Settings page, compacted"): Study and Data on
  the left; Accessibility, Reading, Audio and Atlas on the right; Guides and the credits row are one "Help and
  about" strip of links spanning both, above the danger zone; and the stage is 1120px wide for this page alone
  from 1200px (`.stage:has(.settings)`). Re-run `test-layout.js` §6 and `test-settings-page.js` after touching it. The signed-out
  account page splits into `.auth-split`: the form on the left and the three `.auth-perks` bullets — already
  written, previously stacked under it — in a column beside it at ≥820px, saying what an account is for at the
  moment a reader is deciding whether to make one.
- **Collection identity (Library)**: `COLL_THEME` (app.js) maps each collection id → `{ bg }`, a signature hue
  (`--coll-bg`, consumed by every theme's STATIC banner treatment in styles.css — the old drifting SVG motif system
  AND the gold `COLL_SEAL` emblem circles were both removed on request; banners carry only the hue wash + level
  numeral). The **default folio theme has a "bookplate" deco** (quiet hue wash + fine inner rule); coming-soon rows
  show a ghost of their hue (row opacity .62). Deck rows inside a collection take the collection hue as their left
  hairline (`--coll-bg` inherits from the `.collection` root; branches stay ochre). If a collection is ever recreated
  under a new id, update `COLL_THEME` (and `COLLECTION_ICON` — a collection with no row there falls through
  to a stack-of-cards mark, which is honest but says nothing about the subject).
- **Collections layout (`PAGES.decks`)** — a TAB BAR over five sections (`COLLECTION_TABS` / `collTab` /
  `collTabSections` / `collTabBarHTML`): **History · Geography · Language · Other · Community · All**,
  defaulting to All, filtering the shelves that were already there rather than splitting them into pages.
  **A tab is a group of SECTIONS, not a new level in the tree**, so `COLLECTION_SECTIONS` and
  `COLLECTION_SECTION` are untouched and "put Psychology in Other" costs one row. **The choice is
  module-level, not in `S`** — a way of looking at one page, like the glossary record's sort — so a
  shared `#decks` link still opens the whole shelf. **A tab with nothing in it is still drawn** and says
  so in a sentence, unlike an empty SECTION: a tab that came and went as collections shipped would be a
  bar whose shape a reader cannot learn.
  Under it, five sections — **History**, **Geography**, **Languages**, **Your decks** (the reader's own,
  and the way into the Studio), then **Shared decks** — and **the order is the point**: the curated
  shelves first, by subject; then your own; then strangers'; one page.
  **THE SUBJECT SECTIONS ARE A DECLARED TABLE, NOT A LEVEL IN THE TREE** (`COLLECTION_SECTIONS` /
  `COLLECTION_SECTION` / `sectionOf`, just above `PAGES.decks`), and **anything the table does not name is
  History**. **IT IS A TABLE FOR THE REASON `COLL_THEME` AND `COLLECTION_ICON` ARE**: a section is how
  this ONE PAGE is arranged, and making it a node would put every collection a level deeper in `S.active`,
  in `entryCardIds`, in the daily-study list and in every `#decks` link ever shared.
  **THE PLANNED FOLD SITS BELOW ALL THREE SUBJECT SECTIONS**, because **a fold under one heading is a
  claim that what is in it belongs to that subject** — so the day a Geography or Languages collection goes
  coming-soon it would land under History with nothing on the page to say so. There is deliberately still
  ONE of it rather than a fold per section. **AN EMPTY SECTION IS DRAWN ONLY FOR HISTORY, AND ONLY FOR AN
  ADMIN** — that one has a drop target worth offering, where a "Geography" heading over nothing would
  advertise a section a drag cannot put anything into. History keeps the slot id **`collection-list-all`**,
  which five test files and the admin drag both name; Geography is `collection-list-geo`.
  **THE ADMIN DRAG OVER THIS PAGE IS GONE** (Oct 2026, on request: "the dragging system … doesn't work at
  all and should be removed"): `wireLibraryDnd`, `libGripHTML`, `.lib-grip` and `setNodeSoon` are removed.
  It was HTML5 drag, which never fires on a touch screen, so on a phone the handles did nothing; the admin
  page's own tree editor still reorders the tree. The `data-libitem` family of attributes stays on the
  rows because the tests address rows by them.
  **THE SECTION IS CALLED "PLANNED"**, and so is the status pill on every row in it. **The INTERNAL names
  are deliberately unchanged** — `isComingSoon`, `setNodeSoon`, the `soon` flag,
  `.collection-group-soon`, `.pill.soon` and `ADMIN_EDITS.tree.soon` — for the reason the
  Library-to-Collections rename kept its route: a label is what a reader sees and a class is what five
  test files and the admin drag name. So **"coming-soon" survives in this file and in the code as the name
  of the STATE**, and "Planned" is what is on screen. It is a `<details>` disclosure, **collapsed for
  everyone, admins included**.
  **THE DRAG HANDLE (`.lib-grip`) IS GONE WITH THE DRAG** (Oct 2026, above); the lesson it taught stands —
  **a discoverability fault reads exactly like a broken feature**: check whether the affordance is on the
  page before looking for the handler.
  **ON A PHONE (≤640px) A ROW HAS NO "STUDIED N / M CARDS" LINE** (`.page .collection-row .xp` is hidden;
  Oct 2026, on request) — the tint is the figure — **and a reader's own deck row wraps into two lines**, the
  controls right-aligned beneath the title's block. **The home page's Continue reading title always shows
  WHOLE** (`.hb-body b` wraps; Oct 2026, on request).
  **A COLLECTION STATES ITS SIZE ONCE, ON THE BAR**, the count behind the title having said the same
  number in a second register. **The DECK rows inside keep theirs** (`.node-count`) precisely because they
  have no bar; a coming-soon collection keeps its pill for the same reason.
  **…AND HOW MUCH OF THE DOWNLOAD IT IS** (`.node-size` / `cardBytes` / `nodeBytes` / `fmtDeckSize`).
  **THE TWO SHELVES ARE MEASURING DIFFERENT THINGS AND THE WORDING SAYS SO**: a language deck's figure is
  the SIZE OF THE FILE and its row reads "20.6 MB to download", where a curated deck's cards ship inside
  `data.js`, so its row says the bytes alone and its `title` says they are already downloaded — writing
  "to download" on both would promise a fetch that happened before the reader saw the page. **ONE
  FORMATTER** (`fmtDeckSize`), `langDeckMB` being DELETED rather than left beside it, and under a megabyte
  it says kilobytes. **`TextEncoder`, NEVER `String.length`** — a code-unit count undercounts every
  accented and CJK character, which is a figure that is quietly wrong rather than visibly missing. **THE
  BYTES ARE CACHED PER CARD AND PER NODE, AND BUSTED WITH THE REST** (`uCacheBust`), the two caches
  declared BESIDE that function rather than near the code that fills them, since it runs at boot from
  `applyAdminEdits`. **AND THE FIGURE WRAPS RATHER THAN HIDING ON A PHONE** — `.node-title-row` carries
  `flex-wrap:wrap; row-gap:4px` in its base rule, hiding it below 430px having taken the download size
  away from exactly the readers who most need it.
  **A DECK ROW SAYS HOW MANY CARDS IT HOLDS, not what years they cover** (`.node-count`). What is dropped
  is the AUTO-DERIVED span (`nodeSpanText`); a date an editor has set BY HAND on the node still shows. An
  empty deck says so, since "0 cards" reads as a figure that failed to load. `nodeSpanText` is still what
  the admin editor's date field reads.
  **A coming-soon collection shows its name and the pill, and nothing else** — it used to carry a level
  badge over an XP bar, a progress meter towards a level in a collection that cannot be studied. The row's
  fade eases `.62` → `.78`, and it **cancels `.collection-title-row`'s 9px bottom margin**, a flex item
  establishing its own formatting context so the margin cannot collapse away by itself.
  **📖 `docs/collections-page.md` — READ BEFORE CHANGING THE COLLECTIONS PAGE, A SECTION OR THE PLANNED
  FOLD.** The requests each rule came from, the Geography node's promotion and what it did to readers who
  had added it, the two names one status nearly ended up with, and the grip that looked like a feature in
  the one place it was an accident.
- **A collection wears a SUBJECT ICON and a PROGRESS BAR** (`COLLECTION_ICON` / `collectionIconMarkup(id)` /
  `deckProgMarkup(studied, total)`, Aug 2026, on request). Both replace something a level used to occupy:
  the icon stands where the per-script level numeral stood (`.coll-ic`, at the same 56px width, so nothing
  around it moved) and the bar where the XP bar did. It is one line-drawn mark per collection, chosen for the
  SUBJECT rather than for the script — a pagoda for China, a Doric column for Greece, a **laurel wreath** for
  Rome, a pyramid for Egypt, a torii for Japan, an onion dome for Russia, a lotus for India, a star for the
  United States, an aeroplane for the Second World War, a globe for World History, and a stack of cards for
  anything with no row (a community deck, or a collection added later). Three decisions are load-bearing.
  They are **decorative** (`aria-hidden`), because the collection is named in words directly beside them.
  (**Rome's arch became a LAUREL WREATH on request, Aug 2026.** Worth carrying from drawing it: an icon here
  renders at 34px on a banner and **28px on a deck row**, and a wreath is where that bites — the first cut gave
  each branch four leaves and read as a blob at 28px, so it is three a side, each leaf a teardrop whose base
  sits just OUTSIDE the branch arc with a visible gap. Mind that SVG y grows downward, so the bottom of the
  ring is at 90° and the wreath's opening at the top; the mirror of an angle about the vertical is `180 - a`,
  not `360 - a`, which is the slip that drew one branch and a stub of the other.)
  They take the **same gold the numeral did** rather than the collection's own hue: the banner wash IS that
  hue, and the gold is the one colour already proven to read over all ten of them in all eight themes, light
  and dark (the `body.hc` re-tone moved across with it). And `deckProgMarkup` **reuses the `.xp` markup**
  rather than `.prog` — every theme rule, the collection hue and `animateProgs` are already written against
  that shape, so swapping the head's words ("Studied" / "N / M cards") was the whole change and nothing else
  had to be restyled; `.deck-prog .xp-lvl` takes the quiet ink, a caption not being a level. The same pair
  is used by the community-deck rows and by the account page's "Collection progress" section, so the three
  places a collection's standing is shown cannot come to disagree about what they are showing.
- **…AND A READER CAN PUT THEIR OWN MARK ON ONE** (`ICON_SYMBOLS` / `ICON_PATH` / `ICON_NAME` /
  `symbolIconMarkup` / `entryIcon` / `setEntryIcon` / `entryIconMarkup` / `iconFromFile` / `ICON_MAX_BYTES`
  / `ICON_PX` / `openIconPicker` / `iconRowNote`; `.ip-grid` in styles.css. Aug 2026, on request: a symbol
  from a list the site provides, or a small PNG of their own.) Five decisions are load-bearing.
  **`COLLECTION_ICON` IS A TABLE OF KEYS NOW, NOT OF PATHS**, which is the whole feature: a picker needs
  names and a stored choice must be a short stable thing rather than a path, so `ICON_SYMBOLS` is an
  ordered `{k, n, d}` list — the 13 marks the collections already wore plus 20 drawn to sit beside them —
  and `ICON_PATH` / `ICON_NAME` are derived from it on load. **Nothing that DRAWS an icon changed shape**:
  `symbolIconMarkup` emits the same `.coll-ic` div, which is why five suites reading `.coll-ic svg` needed
  no change at all.
  **IT LIVES IN `S.deckGroups` BESIDE THE COLOUR, and that is what made it small.** That record is already
  keyed by ENTRY ID, already in `PROGRESS_FIELDS` and `RESET_KEEPS`, and already where a row's presentation
  is stored — so the icon syncs, survives a reset, and needs no new field, no migration and no schema
  block. A record holding only a `color` or an `icon` is a presentation override; one holding a `title` is
  a group the reader made.
  **A PNG IS RE-ENCODED AT 64px AND CAPPED, AND IS NOT DRAWN IN THE GOLD.** An uploaded file is read, drawn
  contained and centred into a 64×64 canvas and re-encoded, so what is stored is the site's own bytes
  rather than a stranger's file, bounded at `ICON_MAX_BYTES` (24 KB) whatever came in — which matters
  because this rides in the synced blob. **Every failure path resolves to `{ error: "<sentence>" }` rather
  than rejecting**, so the picker can say what went wrong. A symbol takes `currentColor` and therefore the
  collection gold; a PNG cannot, so it renders as an `<img>` and keeps its own colours.
  **IT IS NOT INHERITED DOWN THE TREE**, unlike the colour beside it. A colour cascades because it is a
  wash and reads as one family; an icon is an IDENTITY, and repeating it on nine subdeck rows would say
  each of them is the collection. `adIconKey` returns a mark only for a ROOT collection, a whole community
  deck, or a row the reader has given one — **asserted both ways**, since a mark on every row and a mark on
  none look equally deliberate from one side.
  **…AND A DECK DRAWN INSIDE A LANGUAGE GETS NONE EITHER** (Aug 2026, on request: "decks within language
  collections shouldn't get their own icons in the active decks section, only the collection itself
  should"). A language deck is a COMMUNITY deck, so it took the whole-deck card stack above and a reader
  who added seven levels of Spanish met one speech bubble over seven identical stacks — the same crowding
  the tree rule prevents, one store over. It is the curated side's own rule restated, where a deck inside a
  collection carries no icon; what differs is that a language's decks are its MEMBERS rather than its
  children in a tree, so **`adIconKey` takes the row's PARENT** and the whole-deck branch stands down under
  a `langctx:` one. A deck dragged OUT of its language sits at the top level with nothing above it to say
  what it is and keeps its stack, and an icon the reader set themselves still wins — this is the automatic
  mark, which `entryIconMarkup` reads as a fallback.
  **AND THE PICKER IS A SUB-SHEET THAT DOES NOT CLOSE ON A CHOICE.** Choosing re-marks the grid in place;
  only `[data-act="close"]` closes and repaints. The sheet's row sits directly after `colorRow` and before
  Remove — **`test-review-decks.js` pins BOTH sheet row lists EXACTLY**, so a row added here fails there
  until that assertion is updated, which is the point of pinning it.
- **THE ABOUT PAGE HANDS THE READER THE AI PROMPTS** (`AI_PROMPTS` / the `msn-ai` section / `CHIP.ai` /
  `.ai-pre`; the Studio's `#stAiHelp` / `.studio-aihint`. Aug 2026, on request). Three prompts — a whole
  deck as an importable `.folio-deck.json`, more cards for a deck already open, and vocabulary cards — each
  with a Copy button, over three steps saying what to do with what comes back. Four decisions.
  **THE PROMPTS DESCRIBE PATHS THAT WERE VERIFIED END TO END.** A prompt whose output the importer refuses
  is worse than no prompt, the reader having no way to tell their own file from the instructions — so the
  deck-file shape was derived from `uDeckImportText` / `uDeckSanitizeMeta` / `uCardSanitize` rather than
  from memory, and a file written to the published shape was imported through the real picker. **A check
  that imports one is the only thing that can see this go stale.**
  **PROMPT 3 ASKS FOR THE VOCABULARY PRESET'S FIVE FIELD NAMES, NOT FOR TEMPLATES AND CSS.** A card type is
  templates plus scoped CSS, and asking an AI for those is asking for markup a reader cannot check; asking
  for `Word | Word type | Translation | Conjugations | Notes` is asking for content the preset already
  knows how to render.
  **THE COPY BUTTON READS THE `<pre>`'s OWN `textContent`**, never `AI_PROMPTS`, so what is on screen and
  what lands on the clipboard cannot differ. **And the lines are wrapped at ~78 characters** because
  `.ai-pre` at 11.5px mono holds ~95 and hard breaks any longer re-wrap into rags.
  **THE STUDIO'S LINK IS `route("mission", { scrollTo: "aiPrompts" })`, NOT A FRAGMENT** — the About page's
  address stays `#mission`, so a shared link cannot land a reader mid-page on reload; `PAGES.mission` takes
  `params` and scrolls once, honouring `prefersReducedMotion()`.
- **THE DESKTOP'S TOP BAR NAMES ITS TABS AT ALL TIMES** (`.tab .tab-label`, Aug 2026, on request). They were
  icon-only, the name unfolding beside the icon on hover / keyboard focus and staying open on the page
  currently shown — so finding out what the four icons were meant pointing at each of them in turn, and the
  one name on screen belonged to the page the reader was already on, which is the one they least needed
  told. There are four destinations and the bar has room for all four (measured: 0px of overflow at 1280px,
  and every label rendering at its own `scrollWidth`), so the name is simply there. `.active` still says
  which page you are on, in the indigo and the underline. The collapse went with it — no `max-width`, no
  `opacity`, no width transition, so nothing animates — and **the `.ink` underline is unchanged**, since it
  was already positioned from `--ink-start` (padding + icon + the open label's margin) rather than from the
  animation. The phone's own rule still overrides `margin-inline-start` and still needs its extra `.tab` for
  specificity; the two bars now differ only in where the name sits relative to the icon (beside, against
  under). One cost, stated: an inactive label is `--ink-faint`, which is 3.25:1 and below the bar — it is one
  of the quiet tokens `body.hc` re-tones, exactly as the version line and the games heading are, and
  `test-a11y.js` covers it with no change of its own.
- **Mobile** (`@media max-width:640px`): page content is centred (`.page-head{text-align:center}`) and **the top
  bar is hidden outright** — see the next bullet.
- **The bottom tab bar (`.tabbar`, phones only — Aug 2026, on request).** Every destination lives in it —
  home / map / account / settings — and **not admin, not decks and not mission**; light-dark and the
  language picker live on the **Settings page**. That leaves the top bar with nothing on it on a phone:
  `.topbar{display:none}` there, and **`--bar-h` goes to 0px** so `.globe-stage` and every other rule
  already written against it follows with no change of its own.
  It is **static markup in index.html** and reuses `.tab` + `data-route`, so `setActiveTab` and the
  boot-time `querySelectorAll(".tab")` wiring cover it with no new code — but that query runs ONCE over
  the static DOM, so **a nav item added later still has to live in index.html**.
  **COLLECTIONS is on the DESKTOP's top bar** (`#decks`, Sep 2026, on request), **and on the phone's bar
  again since Oct 2026** (on request), between Home and Library on both: the home page's "+ Add decks"
  link was taken out the same day (the legend of the three colours stands in its place in `.rv-sec-h`),
  so the tab is the ONE route to the collections at every width. The phone's bar has six cells, and
  **the page swipe follows the bar** — `SWIPE_ORDER` carries `decks` again, and `test-layout` derives the
  expected order from the bar itself. Seven tabs do not fit the desktop bar between 641 and 900px, so
  that band tightens the padding and the tracking **rather than dropping a name**; `setActiveTab` also
  lights this tab on `#studio` and `#deck`.
  (The tab labelled **Library** is the books one, `#library`, which is a different page — see the Library
  bullet. Two pages called Library was exactly the confusion the rename settled.) **About is not in the
  bar** either, so `#mission` is the second route with nothing marked in it.
  `applyMode` hides `.tab-admin` with `querySelectorAll` rather than `querySelector`, because the entry
  point can exist more than once. The bar is a **flex row of `flex:1 1 0` cells**, not a fixed column
  count, so a tab hidden or added closes the gap on its own. At that width the label may not wrap (a
  second line pushes the icons off centre), so it is `nowrap` + `text-overflow:ellipsis` at 8.5px —
  `test-layout.js` asserts each label's rendered width against its own `scrollWidth`, so a longer name
  added later fails there rather than silently clipping.
  **The label rule is written `.tabbar .tab .tab-label`, and the descendant `.tab` is SPECIFICITY, not
  decoration** (Aug 2026, on a bug report): the top bar's own rule sets `margin-inline-start:8px`, and at
  two classes against three this rule lost to it whatever the source order. `test-layout.js` measures every
  tab's icon centre against its label's, active included.
  Every tab is labelled here, under its icon; the TOP bar names its tabs too, beside theirs. Hidden while
  `body.grading`: the grade bar owns that edge, and a session is a place you finish rather than browse from.
  **The admin area's way in is `showAdminEditBtn(cardId)`** (`.admin-edit-fab`), a button on the page rather
  than a nav tab. Called with a card id from the study page — it opens THAT card in the editor — and with
  `null` from the home page; the plain variant carries `.aef-plain` and is **phone-only**, the top bar's
  Admin tab still being there above the breakpoint. **The card variant says "Edit" and the plain one says
  "Admin"**: the tab names the PLACE and this names what pressing it does to the card in front of you. On a
  phone both sit **top-right** (`right:12px`, `top:10px + safe-area-inset-top`); on a desktop the study
  card's copy stays bottom-left. It is **admin-gated inside the function**, not by the caller, and **its
  phone rules must live BELOW the base `.admin-edit-fab` rules in styles.css** — media queries add no
  specificity, and a `bottom:calc(var(--tabbar-h) + 16px)` sitting up in the tab-bar block is silently
  overridden by the base `bottom:24px` further down and never applies at all.
  **Three custom properties keep everything anchored in step**: `--tabbar-h` (0 above the breakpoint, 58px
  below), `--timebar-h` (96px, 118px once the Atlas timeline goes to two rows) and `--bar-h` (60px, 0 below
  the breakpoint). `.globe-stage` and `.atlas-timebar` are each written ONCE against them rather than
  restated per breakpoint; `.stage`, `#toast` and `.admin-edit-fab` take the same offset.
  **📖 `docs/chrome-navigation.md` also carries this bullet's account, moved out of here** — what the top
  bar used to hold, why each control left it and when, and the two faults that bit.
- **THE WHITEBOARD MARKER — a floating pen over a study card, a book's page and the Atlas globe**
  (`ensureWBTools` / `showWBTools` / `setupWhiteboard` / `wbMakeDraggable`; `.wb-tools` in styles.css).
  · **It can be turned off altogether** (**Settings → Study → Whiteboard marker**, `S.settings.marker`,
    default ON): **ONE predicate, `markerOn`, asked in the two places that bring the marker into
    existence** — `showWBTools` and `setupWhiteboard` — so a disabled marker costs a page neither the
    panel, the canvas nor the pointer listeners. It needs no third gate, the panel being the only way to
    put the pen DOWN. The guard in `setupWhiteboard` sits AFTER that function's own teardown, or a
    listener from the previous page would outlive it; the switch calls `hideWBTools()` when thrown OFF.
    Ink already drawn is kept — this decides whether the marker APPEARS.
  · **A STUDY CARD OPENS A BLANK BAND TO WRITE ON WHILE THE PEN IS DOWN** (`body.wb-down`, set by
    `applyWBState`; `.study-card .scratch`; Sep 2026, on request: "if the marker is turned on, the bottom
    of the card below the question should expand to create an empty space to write on. When the answer is
    revealed it should remain as an empty space between the question and the answer box"). A card is a
    page or two of prose with nowhere on it to work an answer out.
    **IT IS KEYED ON `WB.enabled`, NOT ON `markerOn()`** — the SETTING is on by default for everybody, so
    reading it would put nine empty centimetres on every card on the site; the PEN being down is the
    reader asking for somewhere to write.
    **IT IS ONE BODY CLASS RATHER THAN A BRANCH IN `renderCard`**, which is what lets the band appear and
    go on the card already on screen, with no re-render to take a revealed answer away. The class is set
    BEFORE `applyWBState`'s `wbToolsRef` guard, or a page whose panel has not been built would keep the
    class from the page before it, and `hideWBTools` clears it.
    **IT SITS BETWEEN `.question` AND `.reveal` IN THE MARKUP**, which is the whole of the request's second
    half: revealing the answer opens the answer box UNDER the band, so the working stays where it was
    rather than being pushed away or written over. It is `aria-hidden` and takes no focus — there is
    nothing in it to read, and what goes on it is ink on the marker's own canvas rather than text.
    **AND ON A CARD TYPE WHOSE BACK DRAWS ITS OWN FRONT, THE BAND IS WHAT MADE A DEAD SELECTOR VISIBLE**
    (Sep 2026, on a bug report that "the question side of chinese vocabulary cards turns invisible" once
    the marker is on). A `{{FrontSide}}` back redraws the question itself, so
    `.study-card:has(.uc-back.uc-hasfront) > .label, … > .question` hides the shell's copy of both — and
    the `.label` half had addressed NOTHING since the `q-head` restructure moved the label to
    `.q-head > .q-lead > .label`. **A selector written against a DOM shape goes stale in silence when the
    shape moves**, and this one stayed invisible because the orphaned "Question" heading still landed
    directly above the front the back redraws. The band opening between the two is what exposed it: the
    card then read as *Question* over nine centimetres of nothing, with the question below the band.
    **THE BAND IS RIGHT TO STAY WHERE IT IS AND MUST NOT BE MOVED OR HIDDEN AT REVEAL** — the reader's
    working is on it, and the ink is in PAGE coordinates on a canvas over the whole page, so a band that
    moved or vanished would orphan the very strokes it is holding. The HEADING is what had to go. The
    curated path is untouched, a curated card having no `.uc-back` at all.
  · **`WB.enabled` (the pen is down) and `WB.panelOpen` (the tools are showing) are TWO states.** The
    marker button only opens and closes the panel; what puts the pen down is **choosing a tool inside
    it**. **Opening the tools selects NOTHING** — `enabled` lays a canvas over the whole visible page, so
    a reader who opened the panel to reach Undo or a colour would find the card underneath already taken.
    **`wbSetEnabled` is the one place `enabled` changes**, because the Atlas owns its own cursor, hover
    and spin state and has to be told through `WB.onToggle`.
  · **It is DRAGGABLE anywhere on screen, can be THROWN, and SNAPS HOME** near the corner it started in —
    at which point the stored position is FORGOTTEN, since the default is a stylesheet corner that MOVES.
    The position is device-local (`localStorage["folio_wb_pos_v1"]`, clamped on every apply and on resize)
    and the element is positioned by `right`/`bottom`, never `left`/`top`.
  · **HOLDING the marker TOGGLES the pen**, restoring the tool and colour last drawn with, with a toast
    saying which way it went. **There is no Draw button: the three SIZE buttons ARE the pen.**
  · **Controls under the ink stay usable** — the canvas hit-tests underneath itself on pointerdown and
    hands the press to any real control it finds. **A z-index cannot fix this**: `.page` and `.cardwrap`
    both animate with a fill mode, so nothing inside them can paint above a sibling of the stage.
    `CTL_SEL` is real controls only; a **glossary term** (`TIP_SEL`, plus a community deck's `.uc-tts`) is
    a third kind of target decided at POINTERUP — a tap opens it, a drag through it draws.
  · **AND A CARD'S MAP WINDOW IS A FOURTH KIND: A SURFACE THAT OWNS ITS OWN DRAG** (`mapUnder`). It cannot
    join `CTL_SEL`, which claims a press at pointerdown and activates it as a CLICK — a click is not a
    drag, and a drag is the whole of what that window is for — so the ink canvas keeps the pointer (it
    must, or the moves stop arriving) and forwards the DELTA through a small `pan` the map exposes for it.
    **It is scoped to a FINGER IN STYLUS MODE and nothing else, deliberately**: everywhere else the finger
    IS the pen.
  · **A STYLUS TAKES THE PEN and fingers go back to scrolling** once one has been seen on this device
    (`WB.stylusSeen` / `WB.penOnly`, device-local). The scroll is **performed, not permitted** —
    `touch-action` is a property of the ELEMENT and cannot tell a pen from a finger, so the canvas keeps
    `touch-action:none` in every state and a finger's scroll is done by hand with momentum.
  · **ONE POINTER OWNS THE GESTURE, AND THE REST ARE NOT THIS STROKE** (`gid` / `gpen` / `dropGesture`).
    A stylus rests a palm and a phone has two thumbs, and the four handlers share one `WB.drawing`,
    `WB.last` and `passScroll`, so a second contact walks into the first one's gesture — a crooked line is
    the palm's coordinates sewn into the pen's stroke, and not drawing is another pointer's `pointerup`
    taking `WB.drawing` down mid-stroke. **The one preemption is a PEN over a finger**, because the palm
    usually lands first and a plain first-wins rule would leave a stylus reader unable to draw at all;
    nothing preempts a pen. **Capture cannot do this** — the canvas covers the visible page, so it is the
    hit target for every contact regardless. Guarded by `.claude/test-whiteboard.js`.
  · **IT EXPLAINS ITSELF THE FIRST TIME IT IS OPENED** (`MARKER_TOUR_KEY` / `MARKER_HELP_TIPS` /
    `openMarkerHelp`), through `pageHelp`'s card, with the **`.wb-help` button on the Undo/Redo row**
    bringing it back — a tutorial that can be met once is a tutorial nobody can re-read. It is called at
    the END of the toggle's open branch, after `applyWBState()`, or the card would be laid over a panel
    that has not finished drawing. The one thing a reader cannot discover by pressing things is that
    **choosing a tool is what puts the pen down**, the panel opening with nothing selected on purpose.
  · **A DRAW CARD DOES NOT USE IT, AND THAT IS THE SECOND ANSWER RATHER THAN THE FIRST** (Sep 2026, on
    request: "keep the floating marker separate, simply put a separate whiteboard menu in the top of the
    white canvas which can only be used within that canvas"). The Draw-the-flags pad began as a FRAME
    over THIS canvas, with the marker PINNED to its corner and the pen put down for the reader — which
    reused everything here and cost nothing, and could not answer the request: ink on a page-wide canvas
    is bounded by nothing, and there is nowhere in it for a FILL to stop. The pad has a canvas and a menu
    of its own now, and this one is untouched: not pinned and not auto-enabled. **With its pen down it
    no longer draws over the pad** (Sep 2026, on request, reversing an earlier refusal): a press over
    the pad's own canvas is forwarded to the pad (`padUnder` / `_dpFwd`), so a flag is always drawn where
    the pad's tools can reach it. Everywhere else it annotates exactly as before, and the pad's menu is
    reached through `CTL_SEL`.
  **📖 `docs/whiteboard.md` — READ BEFORE CHANGING ANY OF IT.** The fling's sample-window arithmetic, the
  snap-home probe and the transition that must be turned off to take it, the inline colour picker and why
  an `<input type="color">` was refused, the pass-through's `preventDefault` consequence, the hand-rolled
  scroll that replaced a `touch-action` rule which lost every stylus stroke, the per-page default corners,
  and — moved out of here — the bug reports behind the gesture-ownership rules and the reproduction that
  settled them.
- **Reduced motion:** styles.css ends with a **global killswitch** — `@media (prefers-reduced-motion:reduce){ *,*::before,*::after
  { animation-duration:.001ms !important; animation-iteration-count:1 !important; transition-duration:.001ms !important; } }`.
  It covers every CSS animation and transition in the file (entrance animations land on their end state), so a new one usually
  needs no extra handling — only add a targeted override when the *end* state is wrong (e.g. `.lu-conf`/`.lu-burst` are
  `display:none`, the gold tile shine is `animation:none`). What it **cannot** reach is JS-driven motion, which must be gated
  by hand: `prefersReducedMotion()` (module-level, read live so the OS setting can change mid-session) covers `render()`'s
  smooth `scrollTo` and the home mini globe; inside the Atlas closure the same check is cached as `REDUCED`, gating
  `pulseChanges`, the era crossfade and `flyTo`'s duration. Globe drag inertia is deliberately left alone — it's the
  continuation of a direct gesture, not decorative motion.
- **FLIP — animating a layout change CSS cannot transition** (`flipMove` / `flipHeight`, beside
  `prefersReducedMotion`; Aug 2026, on two reports of hard cuts). CSS transitions a PROPERTY; it cannot
  transition a REFLOW. Move an element between two grid areas or reorder two siblings and it is simply in
  the new place on the next frame — which is what the grade bar's fold and the Timeline game's drag both
  looked like, and a hard cut does not read as fast, it reads as broken. `flipMove(els, mutate, opts)`
  measures where everything is, runs the mutation, and animates each element from its old paint position
  back to its new one; `flipHeight(el, mutate)` does the same for a container's content height, which is
  not an animatable value on its own. **`Element.animate`** — the Web Animations API, part of the platform,
  off the main thread, no dependency. Three deliberate choices: **scaling is opt-in** (`opts.scale`), since
  scaling a button squashes the text in it and a translate-only FLIP over an element whose SIZE is
  transitioned in CSS looks better than either alone; an element that has not moved is **skipped**, so
  calling it over a whole list costs nothing for the rows that stayed put; and `composite:"add"`, so it
  layers over a transform the element already has rather than replacing it. Both helpers gate on
  `prefersReducedMotion()` internally, so no caller has to. Used by `gbSetCompact` and by the Timeline
  game's drag and arrows — **reach for it rather than adding a transition that cannot fire.**
  **BOTH RETURN WHAT THEY CREATED** (`flipMove` an array of animations, `flipHeight` one or null; Aug 2026,
  on the grade bar's fold jam). They returned nothing, so a caller firing a second FLIP over a first had no
  way to cancel it and the two settled wherever they disagreed — which on the grade bar is a control stuck
  half folded. **A helper that starts an animation must hand it back**, or every caller that can be
  re-entered is one press away from that. An empty array is still an array, so a caller can cancel
  unconditionally.
- **THE ATLAS SHEET'S × SITS ON THE TITLE'S OWN LINE** (Aug 2026, on a bug report: "the cross to close
  them in the top right should be on the same horizontal line as the chevron and state title"). It was a
  sibling of `.cp-head`, absolutely positioned at the sheet's corner, which put it nine pixels above the
  name it belongs to and beyond the reveal chevron — three controls along one edge and none of them lined
  up. It is written INSIDE `.cp-titlerow` now and **stays `position:absolute` on the desktop**, where the
  panel runs the height of the stage and the corner is the right place for it: a positioned element is out
  of flow, so being in that row changes nothing there. The sheet sets it `position:static` and it becomes
  the row's last flex item, matching the chevron's 30px box rather than keeping its own 24px one — two
  controls of different sizes side by side read as two different kinds of thing. The row's 20px right
  margin goes with the absolute positioning, that margin having existed only to clear the corner button.
  **AND A SHUT SHEET PUTS THE CHEVRON BEHIND THE NAME** (Sep 2026, on request: "on mobile when only the
  name is shown in the popup with the rest collapsed, put the chevron just behind the name instead of in
  the top right next to the X close button"). Open, the chevron is the far end of a full row and belongs
  with the ×; SHUT, that row IS the whole sheet — a name at the left and two similar marks at the right,
  the control that opens the thing pressed against the one that closes it. Three lines in the sheet block:
  `.cp-shut .cp-titlemain` stops growing, so the chevron walks back to the name it opens, and
  `margin-left:auto` moves from the chevron to the ×, which keeps the corner every close lives in.
- **THE ATLAS SHEET IS ONE PAGE, WITH THE FIGURES AT THE TOP OF IT** (Sep 2026, on request: "users
  currently need to swipe right to see the country data boxes — instead, move them to above the country
  background paragraphs so it is all in one page"). The four sections lay SIDE BY SIDE and were swiped
  between, with dots under them saying how many there were. That answered a real fault — a bottom sheet is
  short, and four sections stacked in it buried the figures three scrolls down — but it answered it by
  putting the figures behind a GESTURE, which is worse than putting them low: a page reached only by
  swiping is one a reader who does not swipe never learns is there. Reading the figures first retires the
  fault the pager was built for, so the pager goes with it and the sheet scrolls as the desktop panel
  always has. Four things. **`.cp-statsec` is lifted by `order:-1` in the ≤1024px block rather than by
  moving the node**, so the desktop column — which has room for both, and where the paragraph is what the
  reader came for — keeps the order it has always had; the cost is a sheet whose visual order and DOM order
  differ by one section. **The section heads FOLD again** (they were inert while they were pages) and a
  fold re-applies the sheet's height. **`#cpDots`, `cpSyncDots`, `cpActiveDot`, `cpPanes`, `cpFitH`,
  `scroll-snap-stop:always` and `wireOnePageSwipe` are DELETED** — the last had no other caller. And
  **both halves of the height measurement had to stop reading BOXES**: the head is measured by its own
  `scrollHeight`, since it is `flex:0 1 auto` inside the box being resized and is measured while that box
  is still at the height it is opening FROM, so it read squeezed and the sheet opened ~26px shy of its
  content; and the sections are added up by `cpColsContentH` rather than read off `.cp-cols`'s
  `scrollHeight`, which can never be less than the padding box we have just given a height — so folding a
  section away measured as a no-op and left the sheet as tall as the paragraph that was no longer in it.
- **…AND ITS ROOM IS THE STAGE'S, NOT THE SCREEN'S** (`cpRoomH`; Sep 2026, on a bug report: on mobile the
  popup expanded "too tall … i can't see the top of the popup or the button to close it"). `cpMaxH` is the
  smaller of what the content needs and what there is room for, and the second half asked
  `documentElement.clientHeight` — the whole viewport. The sheet is `position:absolute` inside
  **`.globe-stage`**, which is a FIXED box running from the top bar down to the top of the timeline
  (`bottom:calc(var(--timebar-h) + var(--tabbar-h) + …)`) and which **CLIPS its overflow** — so on a phone
  the ceiling overshot by about **154px**, and a long country's sheet grew straight past the top of the
  stage: measured at 390×844, the sheet's top sat at **−168px** and the × at **−152**, cut away entirely,
  leaving no way to shut it but the chevron that had gone with them. Asking the box the sheet is actually
  positioned in is also what makes `CP_BOTTOM_GAP` agree with the `bottom:14px` it stands for, both being
  offsets from one edge. **`closest(".globe-stage")` rather than `offsetParent`**, which is null while the
  popup is hidden, with the viewport as a fallback that is never the answer. **A short place cannot see
  this at all** — France and Spain fit inside either ceiling — so the guard in `test-layout.js` opens the
  United States, and checks the × as a RECT inside the stage rather than by its size, a control clipped by
  an ancestor's overflow still measuring its full height and reporting itself perfectly visible.
- **…AND THE TITLE ROW NO LONGER WRAPS, so the × keeps the corner** (`.cp-titlemain`; Sep 2026, on a bug
  report: a country name long enough "pushes the X button for closing the popup to the next line,
  especially when the new place chip is there, so it appears in the bottom left"). Four items on one
  `flex-wrap:wrap` line means the last two — the chevron and the × — are the ones pushed over, and the
  close button of a panel then sits as far from where a reader looks for it as the box allows. The name
  and its chip go in `.cp-titlemain`, the only item allowed to shrink or to wrap; the row is `nowrap`, and
  the two controls are `align-self:flex-start`, so a two-line name keeps them at the TOP right rather than
  centring them against it. **The discovery chip reads "New discovery!" and carries no counter** (same
  request): a running "7 / 258" beside a place's name is a second number competing with the one thing that
  line is for, and the reader's tally is on the account page, read on purpose rather than glanced at over a
  map. The Atlas's own `geoNameSet` / `countriesSeenCount` went with it — `placesSeen` is still written and
  `countrySeenCount` still reports it.
- **A GLOSS LINK IN AN ATLAS POPUP IS DEAD FOR A SECOND AFTER THE PANEL MOVES** (`CP_GLOSS_ARM_MS` /
  `cpArmGloss` / `cpGlossArmed`; Sep 2026, on request: "when an atlas popup opens, or is uncollapsed,
  there should be a 1 sec delay before a user can click any gloss links"). The panel arrives under the
  finger that summoned it, and the sheet grows UPWARD past that finger when the chevron opens it — so the
  tap that opened a place, or the one that pressed the chevron, lands a moment later on whatever prose has
  just slid beneath it. Of everything on the panel a glossary term is the one that punishes that: it raises
  a modal window with a scrim over the map the reader was pointing at. **IT IS A CAPTURE LISTENER ON THE
  PANEL**, not a flag inside `setupTooltips`, so every other surface goes on opening its terms exactly as
  it did and nothing outside those few lines has to know the rule exists. **CLICKS ONLY, DELIBERATELY**: a
  keyboard reader has to tab to a term to reach it, which is not a mis-tap, and a key that silently does
  nothing for a second is worse than the accident it prevents. **THREE CALL SITES ARM IT** — both popups'
  `hidden = false` and `cpSetShut(false)` — and the third is its own to lose, so `test-personal-atlas.js`
  section 10 presses the chevron at phone width rather than trusting it.
- **THE ATLAS PLACE PANEL'S BREAKPOINT IS DECLARED ONCE, IN CSS** (`--cp-sheet` on `.country-pop`, read
  back by `cpSheetMode()`; Aug 2026, on request that tablets get the phone's sheet). It was a
  `matchMedia("(max-width:720px)")` in app.js beside a `@media (max-width:720px)` in the stylesheet — one
  decision in two files, so widening it meant finding both, and getting one meant a window laid out as a
  sheet by CSS while JS went on treating it as the desktop panel (fold inert, height unfitted, the sheet's
  own controls unreachable). **It is 1024px now** — the iPad's landscape width, so both orientations land on the sheet.
  A custom property rather than a geometric read-back: `getComputedStyle().top` on a positioned element
  hands back the USED value, so `top:auto` cannot be told from `top:16px` that way. **The panel also never
  scrolls sideways and draws no scrollbar** — `overflow-x:clip` (never the shorthand, never `hidden`)
  beside `min-width:0` on the grid items and `overflow-wrap:anywhere`, since a citation's visible text IS
  a URL and contains no break opportunity.
- **Atlas:** an orthographic **Canvas-2D** globe, full-bleed between the nav and a fixed bottom timeline
  (1000 BCE → present). Drag to rotate, wheel/pinch to zoom, plus on-screen `+`/`−` (`#gzIn`/`#gzOut`) and
  the keyboard, all through `zoomStep()`; `ZMIN 0.82 … ZMAX 120` (10 → 30 → 120, twice in Sep 2026 on
  request — the coast, the rivers and the era borders all carry more detail than zoom 10 could reach; both
  tabs share the constant). **It stops short of the card maps' `CMAP_ZMAX` 400 on purpose**: those splice
  in a hi-res coastline where this globe does not, and `world.js` is 2dp — about a kilometre — so past
  ~120 the coast is visibly polygonal and a deeper ceiling only magnifies the data's own steps. Zooming
  scales the disk radius
  (`R = baseR·zoom`). It opens centred on `S.settings.home` (**Settings → Home location**, default the
  Netherlands). The operational half:
  · **THE WHEEL LISTENER IS ON `window`, IN THE CAPTURE PHASE** (`onGlobeWheel`) and normalises
    `e.deltaMode` — a canvas-only listener never fires in hosts that route `wheel` to a scroll container,
    and a line/page-mode mouse barely zooms without the normalisation. It is **zoom-to-cursor**.
  · **LIMB SHADING AND THE HALO ARE DOM LAYERS, NEVER CANVAS GRADIENTS** (`#globeHalo` / `#globeShade`,
    sized by `updateLimbDom`, tinted by `paintLimbDom`) — a limb-sized gradient shifting per frame is what
    some hosts onion-skin into a page-wide gold bloom. `drawLimb` draws only the rim stroke.
  · **AN ERA USES ONE GEOMETRY SOURCE — NEVER A MIX**, or every shared border draws twice, slightly offset.
    A **merger-only** era stores just `groups` (present-day country → group name) and is rendered from
    `world.js` at full resolution via `synthGroups`; an era whose borders genuinely moved stores its own
    `geo`. Either way a past era keeps the present-day land, coast, lakes and rivers and changes **only the
    political borders on land**, through a per-ring edge mask — `'0'` inter-group (bold), `'2'` intra-group
    (light), `'1'` coast (skipped, `coastEdges()` draws it), `'3'` hidden.
  · **`c` MEANS TWO DIFFERENT THINGS**: an edge mask on an era territory or a UK subunit, a label centre
    `[lon,lat]` on a `world.js` country. Passing one as the other threw for every present-day selection.
  · **FRAME-COST RULES, all load-bearing**: coalesce input renders through `scheduleDraw`; borders are
    PRE-CHAINED (`_htRuns`), never re-walked per edge; cull before projecting; the wilderness pass
    COMPOSITES into an offscreen layer (`landLayer`) and **never `ctx.clip()`s over world-scale geometry**;
    motion frames skip the city layer, the selection coastline and `shadowBlur`; a selection paints as ONE
    batch (`paintFillGroups`) and is cached into `selCv`; big buffers are released; and the idle warm
    reschedules itself while anything is moving.
  · **ONE RIVER WEIGHT, AND IT IS THINNER THE FURTHER OUT YOU ARE** (`riverWidth`, Sep 2026, on request:
    "further decrease the width of Rivers as you zoom out"). It was `0.4 + zoom * 0.16` floored at 0.5,
    written out three times — the era branch, the present-day branch and the personal atlas — so at world
    scale all 1,073 rivers were drawn at half a pixel over a coast stroked at about the same, which is a
    blue haze on the continents rather than water in them. The deep end is unchanged (the 1.8 cap still
    decides it); ONE function rather than three copies, so the three branches cannot come to disagree.
    The card maps keep their own curve — see the map-card bullet.
  · **CITY LABELS THIN OUT WITH ZOOM** (`CITY_SEP` / `CITY_CAP`): a pin whose name cannot be placed is
    dropped WHOLE, pin and all, and `CITIES` is already sorted by significance so the drops are the right
    ones. A pin and its label go together, so the whole layer waits for the settled frame.
  · **CLICKING DRILLS DOWN**: one tap the empire (territories sharing a `.mother`), two the territory, three
    the UK's constituent countries — two on a merger or present-day era, where there is one level less.
    `#map/<year>/<slug>` deep links are parsed at boot and on hashchange and **must keep working**.
  · **GAME MODE IS `PAGES.findit` → `PAGES.map(root, {game:true})`** — five date-seeded rounds on the real
    globe, with the search, legend, hover chip, city labels and the whole timebar gated off, since each of
    them is the answer.
  · **A GLOSSARY TERM CAN PUT ITSELF ON THE MAP** (`glossPlace` / `focusPlace`), joined at BUILD time by
    `.claude/fetch-place-coords.js` — a country is lit in the map's own gold with no info panel, a point
    gets a dot and its name and is drawn only while focused.
    **THE PIN MUST BE A BUTTON THE BAR'S DRAG IGNORES** (Oct 2026, found by Atlas v2 Phase 3c): `makeGlossDraggable`
    captures the pointer on any press in `.gloss-bar`, which retargets the `click` to the bar — so for months a REAL
    mouse click on `.gloss-map` did nothing (only a programmatic `.click()` worked, which is why nothing caught it). It now
    skips every `button`. `test-atlas-study.js` §7c clicks with a real mouse. The same button opens `#map2` at the term's
    registry id (`atlas/data/glossary-places.js`) only behind `localStorage["folio.atlas2.preview"] = "1"`.
  · **Guarded by `test-atlas-places.js` and `test-layout.js`**; eras are built by
    `node .claude/build-era.js <year> [label]` and edited in **Admin → Timeline → Open globe editor**.
  · **YOUR OWN ATLAS — A SECOND TAB, AND THE ONE THE PAGE OPENS ON** (`atlasTab` / `MINE` /
    `atlasUnlocks` / `mineShapes` / `mineMarks` / `mineAt` / `mineSel` / `drawMineShapes` /
    `drawMineMarks` / `mineCoastSkip` / `mineCoastCut` / `mineDotRects` / `landDim` / `showMinePopup` /
    `eraIsModern` / `.atlas-tabs` /
    `.atlas-empty` / `.cp-mine`). The globe starts EMPTY — land, ocean, lakes, rivers and coast, and no
    border, dot or name anywhere — and studying a card is what puts a place on it.
    **THE REGISTER IS DERIVED FROM `S.cards`, NEVER STORED**: a place is unlocked iff its card has a
    record, so this needed no progress field and nothing to keep in step. **A COUNTRY IS UNLOCKED BY NAME
    AND RESOLVED THROUGH THE ERA** — every era files its territories by name, so an unlocked France is
    drawn in whatever shape the year's map gives it and does not appear in a year whose map has no such
    state; **Folio's own maps already carry the answer**, so no table of independence dates was needed. A
    `us-states` or `china-provinces` shape belongs to no era and is drawn only where the map IS
    present-day (`eraIsModern`).
    **A LOCATOR CARRIES ITS OWN YEARS, AND ONLY THE START OF THEM BINDS**: a dot on a map is the place
    rather than the episode, so a place appears at its earliest date and stays; a card with no dates at
    all is a place rather than a period and is drawn in every year. **The rail is linear here and bent
    there, and nothing snaps** — every year has a map, so a bent scale would only lie about how far apart
    two years are — and **the chevrons step ONE YEAR**. **THE POPUP IS THE CARD**, through
    `mountCardBack`, with the Atlas's own year paragraph, Wikidata figures and citation fold hidden;
    `.cp-tools[hidden]{display:none}` is required.
    **NO LEGEND AND NO SEARCH** (the search is the WORLD atlas's index, so a hit would open a panel about
    a place the reader has not unlocked), which makes `riversOn` the one toggle that tab reads, forced ON.
    **THE EARTH IS COLOURLESS UNTIL IT IS EARNED, AND A CLICK IS THE ONLY GOLD**: two shades of the land
    colour, `landDim` for the earth at large and `land` for the states this reader has reached, with the
    selection gold spent on the one shape just clicked — tracked in `mineSel` as a NAME, not an index,
    the shape list being rebuilt whenever the era or the register changes. **`landDim` IS NOT `landWild`**:
    the era branch's wilderness is a minority of the map and carries a stipple, where this is nearly the
    whole earth on a reader's first day, and too dark reads as unlit rather than as unearned.
    **A MARK IS A RED DOT, AND ONLY EVER A DOT** — the locator windows' own red, so a place looks the same
    here as on the card it came from. A REGION and a RANGE are dropped from the register outright, and
    **NOT demoted to a dot**, a dot in the middle of Etruria being the false claim the card maps stopped
    making. **A SHAPE CARRIES ITS BORDER AND NO NAME** — the country's SOLID in the map's own `border`
    ink, a **PROVINCE's DOTTED** — and **a DOT KEEPS ITS NAME**, having no outline. **AND A PROVINCE IS
    THE SECOND CLICK** (`mineAt(px, py, sub)`): a state's shape and its province's coincide over most of
    their border, so "smallest wins" would make the country unreachable.
    **A CULTURE OR A CIVILISATION IS DRAWN WITH ITS OWN EXTENT, IN THE YEARS IT STOOD** (`MINE_POLITY`,
    `drawMineAreas`) — Folio's era maps begin at 1500, so everything older has no shape to be drawn in and
    what it does have is the authored `area` on its own card. **THE DISCRIMINATOR IS THE CARD'S OWN KIND
    TAG** — `culture`, `people`, `state`, `dynasty`, `empire`, and NOT `place`, which is the regions the
    earlier request took off this globe. **BOTH ENDS OF THE SPAN BIND**, unlike a place's. Drawn DASHED,
    in the marks' red, and CLIPPED TO THE LAND with a `ctx.clip()` rather than the card maps' second
    canvas, since it runs only in a frame that HAS a live civilisation in it. **A RIVER IS NEITHER A DOT
    NOR A NAME**, being drawn already as one of the Atlas's blue threads. **EVERYTHING DRAWN ANSWERS A
    CLICK**: dot, culture, province, country, in that order of how specific a claim each is —
    **and a place's NAME answers one too** (`mineDotRects`, Sep 2026, on request), which is the bigger half
    of the target: a dot is three or four pixels beside a word several times its width, and the word was the
    only thing on this layer that did nothing, so a reader aiming at *Olduvai Gorge* hit the name and got
    silence. The box is RECORDED BY THE PASS THAT DRAWS IT, `mineWaterRects`' own rule — a name is placed to
    the right of its dot or to the left, and only that pass knows which side it took. It is tried after the
    marks and before the water, so a press between two names reaches the one whose DOT it is nearest.
    Measured: the target went from 18px wide to 54px.
    **THE STRAY BORDERS ARE THE COAST CLASSIFIER'S GENEROSITY, AND THE FIX IS A MASK** (`mineCoastSkip`):
    `coastEdges` calls an unshared chain a coast if OCEAN is within its bbox plus 1.2°, which on the world
    atlas nobody could see because a border is drawn there anyway. The discriminator is `coastEdges`'s own,
    two DIFFERENT countries across the chain; **a shortcut that skipped CLOSED loops was tried and
    removed**, a country's whole outline chaining as one closed loop.
    **…AND THE ONES THAT ARE NOT A WHOLE CHAIN, WHICH NO WHOLE-CHAIN TEST CAN REACH** (`mineCoastCut`, Sep
    2026, on a bug report naming lines across Egypt, Arabia, Tanzania, Senegal and the Gulf of California).
    world.js's straight desert and colonial borders are traced by BOTH countries a hundredth of a degree
    apart, so neither edge cancels and the chain builder threads the surviving pair into whatever coast it
    meets — the Kenya/Tanzania line rides inside the ONE chain carrying the whole Afro-Eurasian coastline.
    **THE SIGNATURE IS A SEGMENT WITH A REVERSE TWIN**, which a real shore never has, found by hashing each
    long segment on its midpoint. **AND THAT IS STILL NOT ENOUGH: 244 of the 259 pairs are REAL** — a fjord,
    an estuary or a strait simplified to 2dp collapses to the same hairline (the Hardangerfjord, the Rosetta
    branch of the Nile, the neck of Lake Maracaibo) — so a pair is cut only where `mineCoastSkip`'s own
    discriminator agrees, TWO DIFFERENT COUNTRIES across it. 30 segments of 7,473, every one a named
    straight border. **MEASURE IT OVER THE CHAINS THAT ARE DRAWN**, which is what its own `skip[k]` line
    makes it: the first figures written here were taken without that line and named borders this pass never
    sees, `mineCoastSkip` having already dropped those chains whole. **THE FLOOR IS 0.3° AND BOTH HALVES MUST CLEAR IT**: a first cut at 0.4° left the
    Arava, traced 0.48° down and 0.39° back, with only one half a candidate and so HALF the spike still
    drawn — which reads as a stray exactly as the whole one did. **Set a floor by the SHORTER half.**
    It returns PIECES rather than a mask, so `coastCaps()` stays indexed in step with `coastEdges()`.
    **THE POPUP SAYS NOTHING THE CARD ALREADY SAYS** (`.cp-mine`), taken off by a stylesheet class rather
    than by four writes — the title bar has to come BACK when the sheet is collapsed, and the "Answer"
    label is inside markup `showMinePopup` does not build. The name is still WRITTEN, being what a
    collapsed sheet shows and what a screen reader reads.
    **A COUNTRY ARRIVES IN THE YEAR IT WAS FOUNDED** (`mineFounded`): the era maps BRACKET the answer and
    the card's own cited date line supplies it. **IT CAN ONLY EVER MOVE A COUNTRY EARLIER, and that clamp
    is what makes it safe to run over all 233 rather than hand-writing 233 founding years** — unclamped it
    DELAYS 264 countries and takes France off three maps on a recognition date. **A MARK IS NEVER DRAWN
    WITHOUT ITS NAME** (`MINE_SEP`, `dotHalf`, `mineDotsShown`, `mineDotRects`; Sep 2026, on request:
    dots and squares "should never appear without labels", appearing "progressively as you zoom in", with
    a label never hidden behind another dot). The label is placed FIRST and the mark drawn only if it was
    placed, so the two cannot come apart — **`MINE_LBL_Z`, the zoom below which no name was drawn at all,
    is DELETED**, that gate having left a world view covered in unlabelled dots. The thinning is
    `MINE_SEP` alone and is therefore progressive by construction: zooming in only ever adds. **A NAME
    AVOIDS OTHER PLACES' DOTS as well as other names** (`dotBoxes`), or a label is written across the very
    mark it does not belong to. **Which mark survives is RANKED** — a capital first, then the title — so
    the set is stable between frames; **`mineAt` reads `mineDotRects`, what was actually DRAWN**, rather
    than re-deriving the list, or a click on empty ground opens a popup about a place that is not there.
    **The water names lost the gate with it**, `mineWaterShown` having refused to place any below it. A capital is a square; a civilisation's wash is GREEN, red having made it read
    as one of the reader's places writ large. **THE RAIL LOST THE WORLD ATLAS'S YEAR MARKS AND GAINED A
    RANGE** (`MINE_STARTS`, `mineStart`, `setMineRange`, `.tl-range`): on a rail where every year is
    reachable the thirteen stops mark nothing while suggesting the pin will jump to them, and the range is
    closure state rather than a setting, like the glossary record's sort.
    **THE TAB IS MODULE-LEVEL AND `route()` RESETS IT** — a `S.settings` value would send a reader who
    once looked at the world atlas back to it for ever — and switching tab is `render()`, not `route()`,
    or the reset would undo the press. The two tabs keep SEPARATE coach-mark keys
    (`folio_mine_tour_v1`).
  **📖 `docs/atlas.md` — READ BEFORE TOUCHING THE RENDER PATH, AN ERA OR THE TIMELINE.** Why every rule
  above exists, the host quirks behind `forceComposite`, the non-linear rail, the popup's own sections and
  pager, the era build's topology-preserving simplify, its region supplement and overlap cleaning, and the
  faults that rendered perfectly while being wrong — a centroid test that silently deleted the Ottoman
  Empire from the 1900 map, gold coast fragments round inland seas, and the clip mask that made the older
  maps unusable.
- **COMMUNITY DECKS — the reader's own decks, and other people's** (the `COMMUNITY DECKS` block in
  app.js; `PAGES.studio` / `PAGES.deck`; the shared-decks section at the foot of the Collections page).
  **Since Oct 2026 the Studio is a section of the Collections page** — see `docs/collections-page.md`.
  Nine phases were built between July and Aug 2026: **Phase 0** the seams (`sanitizeHTML`, the separate
  `UCARDS` store, scoped glossary indexes, the shared card surface), **Phase 1** local decks and
  `.folio-deck.json` files, **Phase 2** publishing and moderation, **Phase 3** ratings and staff picks,
  **Phase 4** a deck's own glossary, then **subdecks**, a **direction** level below them, **both
  directions together**, and **card types**. The operational half:
  · **THE STORES ARE SEPARATE AND MUST STAY SO** — `UDECKS` / `UCARDS` / `UGLOSS`, read through
    `cardById(id)` / `isCommunityCard(id)`. Community content must NEVER enter `CARDS` / `CARD_BY_ID` /
    `TREE` / `window.GLOSSARY` / `ADMIN_EDITS`, and the daily GAMES draw from `ALL_CARD_IDS` (tree-derived),
    so unvetted cards can never reach them. Four existing behaviours force this and `test-community.js`
    asserts it.
  · **`uDeckNormalize` IS THE SINGLE INGEST CHOKE POINT** — everything entering the store passes through
    it, imports and IndexedDB reads alike, because that store is writable by anything on the origin. A
    record this build's own sanitizer wrote carries `srev` and is trusted (see `test-deck-trust.js`);
    nothing else ever is. **Bump `SANITIZE_REV` whenever a sanitizer or allowlist changes.**
  · **PERSISTENCE IS TWO IndexedDB STORES** (`folio-community` v2): `decks` holds a small record per deck
    with a note INDEX, `notes` one record per note. **Boot reads only the first**; content is warmed
    before it is needed (`uWarm` / `uWarmDeck`), never fetched at the moment `cardById` is called.
    A blocked IndexedDB falls back to `localStorage` in the old whole-record shape.
  · **CAPS:** `UDECK_MAX_CARDS` 85,000 (rows in the FILE, not cards to study) and `UDECK_MAX_BYTES` 208 MB,
    both **kept in step by hand** and both moved by a legitimate deck that will not fit. A file over either
    is REFUSED with both numbers named, never trimmed.
  · **IDS:** a card is `u_<deck8>_<n>`, a note's later cards `…~N` (template 0 keeps the bare id, so adding
    a reverse card never moves an existing schedule); an entry is `u:<deckId>`, a subdeck
    `u:<deckId>/<path>` with `::` between segments, a direction `…#<0-based template>`.
  · **SCHEMA BLOCKS, each optional and each degrading to a sentence rather than an error**: phase 2 (the
    `user_*` / `deck_*` tables), `6) RATINGS`, `8) CARD TYPES`, `9) GLOSSARY OFF`, `11) user_decks.color`.
  · **A PUBLISHED DECK'S CARDS ARE ROWS, NOT ONE BLOB** (`user_cards`) — that is the paywall seam — and
    every fetch of them is **PAGED** (`SUPA_PAGE`), PostgREST capping a response at 1,000 rows silently.
  · **INSTALLS SYNC PER ACCOUNT** (`deck_installs` + `communitySyncInstalls`), so a deck added on the phone
    reaches the laptop; the decks themselves are device-local and reader-specific (`DECK_OWN_KEY`).
  · **Guarded by `test-community.js`, `test-publish.js`, `test-deck-glossary.js`, `test-card-types.js`,
    `test-deck-lazy.js`, `test-deck-trust.js`, `test-subdecks.js` and `.claude/decks/check-nesting.js`.**
  **📖 `docs/community-decks.md` — READ BEFORE TOUCHING ANY OF IT.** Why each phase is shaped this way,
  what every guard was written for, and the faults that shipped silently — a published deck whose cards
  went up EMPTY because the publish payload used `CARD_FIELDS` on a typed card, a deleted deck that stayed
  on the shared shelf its author could no longer reach, a subdeck that dealt one direction for thirty days,
  and the several counts that read healthy while the thing they counted was wrong.
- **Reader feedback (beta, July 2026).** Readers write to the editors from the **foot of the About page**
  (`.msn-feedback`); admins triage the messages in **Admin → Feedback**, which **replaced the Accounts
  tab**. **⚠ Needs the `7) FEEDBACK` block at the end of `.claude/supabase-schema.sql` run once**; until
  then every call 404s and `feedbackErr()` says "Feedback isn't set up on this site yet." rather than
  leaking PostgREST's error, and nothing else breaks.
  · **ANONYMOUS INSERTS ARE ALLOWED, DELIBERATELY** — the reader most likely to spot a wrong date is the
    one who never made an account. The only rate limit is a **device-local cooldown**
    (`folio_feedback_sent_v1`, 30s): honest friction, **not security**. If it is ever abused, narrow the
    insert policy to `to authenticated`; no application code has to change.
  · **`guard_feedback_columns()` IS WHAT ACTUALLY MATTERS**, the same lesson as `guard_user_deck_columns`:
    **RLS picks the ROWS you may write, never the COLUMNS** — without it a sender could POST
    `status:'done'` alongside their message and file it away before an editor saw it. **If you add a
    server-maintained column here, add it to the guard.**
  · **The message is sanitized on INGEST** (`feedbackPlain` → `sanitizePlain` **per line**, since
    `sanitizePlain` collapses all whitespace and a textarea's paragraph breaks have to survive) **and
    escaped again on render** — the server copy is not trusted just because it came from our own API.
  · **The user-facing strings are localised in all 9 languages; the queue itself stays English**, like
    the rest of the editor.
  · `adminState.tab === "accounts"` is a **retired value**: `restoreAdminUI` drops it so a session saved
    before this change opens on the editor's default tab rather than one that no longer exists.
  **📖 `docs/admin-editor.md` — READ BEFORE TOUCHING THE FEEDBACK FORM OR ITS QUEUE.**
- **THE EDIT PAGE IS THE ADMIN PAGE (Aug 2026, on request).** The top bar's tab and the route's `PAGE_META`
  title say **Admin**; the route, the hash (`#admin`), `adminState` and every internal name are untouched, so
  nothing shared or stored moves. **The per-card button KEEPS saying "Edit"** — `showAdminEditBtn(cardId)`
  labels itself "Edit" with a card and "Admin" without one, because the two are answering different
  questions: the tab names the PLACE, and the button on a study card names what pressing it does to the card
  in front of you. Prose in this file and in app.js says "Admin → Feedback" / "Admin → Timeline" to match;
  the per-item Edit actions (a glossary term's pencil, a deck's Edit in the Studio) are unchanged, being the
  same kind of label as the card button.
- **Admin → Quotes: the home page's daily quote, seen, edited and PLANNED (Aug 2026, on request).**
  `adminRenderQuotes`, a fifth tab taking over the admin area the way Feedback, Timeline and the Dashboard
  do (`.quotes-mode`, the same hide list). The data layer is the `SHIPPED_QUOTES` + overlay design described
  under the Home page bullet; three things about the TAB are decisions rather than plumbing.
  · **It lists in RUNNING ORDER, not array order, and dates every row.** The order is solved from the pool
    (no author two days running, none more than twice a week), so where a quote sits in the source says
    nothing about when a reader will meet it. Today's is marked; the rest carry "tomorrow", "in N days" and
    the date. That is the whole of what "plan" means here.
  · **The form covers the English AND the original-language block** (`o`: lang, text, speaker, source).
    **An `o` is written only when the language and the words are both filled in** — an empty one would make
    the home page offer a flip that turns the quote into nothing. The nine-language chrome translations are
    not editable here, and no longer exist at all: `i18n/ui-<lang>.js` was deleted in Sep 2026.
  · **"Copy as JS" hands the whole pool back as the `SHIPPED_QUOTES` literal**, for pasting into app.js when
    a batch is settled. It is the bake path this tab has instead of `autoSaveFiles`, which writes data files
    and **must never be pointed at app.js**.
  **…AND A THIRD LIST, "Myth or fact?", EDITS AND REMOVES THE TRUE OR FALSE POOL** (Sep 2026, on
  request). `truefalsePool()` is the game's one door, as `whoSaidPool()` is Who said it?'s, over
  `ADMIN_EDITS.truefalse` — keyed by the statement's SHIPPED `q`, a value being the whole replacement
  `{ q, a, why, cat, src }` or `null` for removed. The overlay key must stay in `normalizeAdminEdits`.
  Saving the shipped wording back clears the edit; the form refuses a source with no URL and a marker
  past the end of the list, as `check-truefalse.js` does. **`truefalse.js` is never rewritten by the
  app** — an edit lives in the overlay and reaches readers through `content_overrides`.
  **A TAB THAT TAKES OVER THE ADMIN AREA MUST LIFT THE ≤860px PANEL CAP** (Aug 2026, on a bug report).
  `.admin-list-items` is capped at `max-height:300px` on a phone, which is right for the Cards and Glossary
  lists — they are one column of a two-column layout — and traps a whole page in a 300px scroll box for a tab
  that owns the screen. All FIVE are listed now — **keep the list in step with the `*-mode` classes
  `adminRefresh()` sets**, or the next tab added will look broken the same way. Guarded by `test-layout.js`,
  which reads the cap back and checks the pane is not clipped, and by `test-artefacts.js` for the Artefacts
  tab's own copy of it.
  **AND A TAB NEEDS A COLOUR, for the same reason and with the same failure mode** (Aug 2026, on a bug
  report). `.admin-tab` on its own is transparent in the inherited ink, so a tab with no rule of its own
  **reads as DISABLED beside the ones that are lit**. The hues are placed rather than picked: blue (cards),
  green (glossary), amber (timeline), red (feedback), purple (dashboard), teal `#118e96` (quotes), magenta
  `#a8478f` (artefacts), olive `#6d8f1f` (themes). **Every `data-atab` needs a pair of rules** (the rest
  state and `.active`); adding a tab and not adding them is invisible in code review and obvious on screen.
  **📖 `docs/admin-editor.md` — READ BEFORE ADDING A TAB TO THE ADMIN AREA.** Both bug reports in full, and
  why each colour sits where it does.
- **Admin → Artefacts: the pool a chest draws from (Aug 2026, on request).** `adminRenderArtefacts`, a
  sixth tab taking over the admin area the way the Dashboard, Quotes, Timeline and Feedback do
  (`artefacts-mode`, the same hide list, the same panel-cap exception). It follows the Quotes tab exactly
  — `artefacts.js` is the shipped literal and `ADMIN_EDITS.artefacts` an overlay over it, so an edit made
  on a phone reaches every reader through `content_overrides` with no deploy, and **Copy as JS**
  (`serializeArtefacts`) hands the whole file back for baking in.
  · **The key is the artefact's `id`, not its text**, because the reader's own inventory is keyed by that
    id. So the id field is editable only while an artefact is NEW and locked once it exists — a renamed
    id takes the artefact out of every collection that holds it, silently.
  · **The description carries a live word/sentence counter** against the house bar (five sentences, 200
    words ±10%), so prose drifting long is visible as it is written rather than at review time.
  · **A picture is never saved uncredited** — the same rule `add-card.js`, `add-glossary.js` and the
    editors' media gate enforce, and for the same reason: the editors save on every keystroke.
  · **THE FORM SHOWS THE READER'S PLATE, LIVE**, drawn by `artefactPlateHTML` — the reader's own builder,
    not a second rendering of the same fields — and repainted on every keystroke. It is built from the
    **FORM, never from the store**, so it shows the edit in progress rather than the last thing saved;
    **`wireArtefactPlate` runs on every repaint**, or the citations render as an unnumbered list under
    blank superscripts; and the listeners bind **`change` as well as `input`**, the rarity being a
    `<select>` and so the one field that would silently stop updating on an `input`-only preview.
  · **The citation bar is a refusal here too** — a save under `ARTEFACT_SRC_TARGET`, or with a citation
    carrying no URL, is turned away with a reason.
  **`serializeArtefacts` writes the file's whole head comment out rather than preserving what is on
  disk**: it is the only copy of it once the file has been round-tripped, and a serializer that drops the
  documentation is how a file stops explaining itself. Wired into `autoSaveFiles`, `adminExport`
  (including its download fallback) and `folioSave.files`, each gated on the overlay holding something.
  **📖 `docs/admin-editor.md` — READ BEFORE TOUCHING THE ARTEFACTS TAB OR `serializeArtefacts`.**
- **Admin → Dashboard: Folio in numbers (Aug 2026, on request).** The editor's FIRST tab and the one a fresh
  session opens on (`adminState.tab` defaults to `"dashboard"`; a session interrupted mid-edit still comes back
  to the card it was on — `restoreAdminUI` exists because auto-save can live-reload the page between
  keystrokes). It takes over the admin area the way Feedback and Timeline do (`.dash-mode`, the same hide
  list). **Its tab is PURPLE and spans both columns of `.admin-tabs`** — `grid-column:1 / -1`, not
  `span 2`, so it stays full width if the grid ever gains a third column.
  **Two halves, and the split is not cosmetic.** `dashContentStats()` is derived from the shipped data files
  and the admin overlay on top of them, so it is exact, instant and works offline. `dashLoadRemote()` has to
  ASK, and what it can ask is bounded by the RLS in `.claude/supabase-schema.sql`: `profiles` is readable by
  any signed-in user and the published-deck tables are public, but **`progress` is readable only by its owner
  and their accepted friends — an admin included**. So there is no honest site-wide "cards studied" figure and
  **none is invented**; the panel says so in prose rather than leaving a reader to read a missing number as a
  zero. **If you add a figure here, check the policy before the query.**
  Counting uses PostgREST's `Prefer: count=exact`, whose total arrives in **Content-Range** — which `supaFetch`
  parses into `r.count`. It is not a CORS-safelisted response header, so it is readable only because Supabase
  names it in `Access-Control-Expose-Headers` — hence `count()` also asks for up to `DASH_CAP` ids and falls
  back to counting them, flagged with a `+` if it filled the page, an honest floor beating a row of em dashes
  that looks like a broken panel. **A mock must send the expose header too**, or every figure comes back null
  and the panel reports a connection failure that is really a CORS one.
  **A THIRD HALF SINCE AUG 2026 — THE DEV FIGURES** (`dashDelivery` / `fmtBytes`, on request). Folio has no
  server to ask, so **every figure here is MEASURED on the page rather than asserted**: the browser's own
  **Resource Timing** gives each request's `encodedBodySize`, its `transferSize` (**0** for a file the cache
  or the service worker already had) and its duration, so the card reports what a reader on this machine
  really paid rather than what the files weigh on disk, and the eight biggest same-origin files are listed
  with a row reading **cached** where nothing was fetched. It is same-origin only — a font from Google is not
  Folio's weight — and `navigator.connection` supplies the connection class, downlink and round trip **where
  it exists**, which is Chromium and not Safari or Firefox, so those tiles read an em dash rather than a
  guess. **WHERE READERS CONNECT FROM IS NOT COLLECTED AND IS NOT GUESSED AT**: the only geography on the
  page is THIS machine's `Intl` time zone and browser language, both labelled as such and neither sent
  anywhere.
  **📖 `docs/admin-editor.md` — READ BEFORE ADDING A TAB TO THE ADMIN AREA OR A FIGURE TO THE DASHBOARD.**
- **Admin → Themes: who wears what (Aug 2026, on request).** `adminRenderThemes` / `themeLoadUsage`, a
  seventh tab taking the admin area over the way the Dashboard, Quotes, Artefacts, Timeline and Feedback do
  (`themes-mode`, the same hide list, the same ≤860px panel-cap exception, and olive `#6d8f1f` for its own
  colour pair).
  **THE QUESTION THE DATABASE CAN ANSWER IS WHO WEARS ONE, and that is why the column is on `profiles`.**
  `profiles.theme` is public to any signed-in user, so an editor can count it, where a reader's own
  `S.themes` register lives in `progress` and RLS keeps it private — **so there is no figure here for how
  many people have UNLOCKED a theme without wearing it, and the panel says so rather than leaving a gap to
  be read as a zero.** One `count=exact` request per theme plus a total, which needs no paging.
  **A DATABASE WITHOUT SECTION 14 SAYS SO AND NAMES THE BLOCK**, exactly as the publish path does for the
  deck-colour column: PostgREST answers 400/404 on a column that does not exist, which the loader turns into
  a `missing` flag rather than an error, and every account simply presents itself in the default meanwhile.
  **The live project HAS run it** (Sep 2026), so a `missing` flag there is a fault rather than a block to ask
  for — the degradation is for a fresh database, and that is the state to keep it working in.
- **ONE DECK PER CARD (Aug 2026, on request).** The card editor's deck picker was checkboxes — a card could be
  cross-listed into any number of decks with one set of scheduling. Nothing shipped ever used it (all 119 cards
  sit in exactly one deck) and it made "which deck is this card in" a question with no single answer, which the
  editor header, the study bar and the home review row all had to hedge around. It is **radios** now, and
  `setCardMembership` is passed a list of one; the collapsible header reads `Deck: <name>` rather than
  `Appears in N decks`. **The data model still holds a SET, deliberately** — `membership` deltas, `cardLeaves`
  and `serializeCardData` are all written against one, and narrowing them would be a rewrite of the overlay
  format to enforce in storage what the editor now enforces at the point of choice. A card that somehow holds
  two decks still renders honestly (every one of its decks is marked, with a note saying so) and the next
  choice made collapses it to one. The bulk **"Move to deck…"** in the selection bar already wrote a single
  leaf, so it needed no change.
- **The account page's identity actions** (Aug 2026, on request): **Change password sits beside Sign out**
  inside the profile card (`.acct-idacts`), not a section lower among the photo controls — the two act on the
  same thing — and the "Progress synced to your account" line moved directly under them (`.acct-syncnote`),
  with the password panel following it so it opens where the button is. `.acct-tools` survives for the
  Remove-photo button and renders only when there is a photo.
  **THE FOUR BUTTONS SIT IN A 2×2 BLOCK ON A WIDE SCREEN** (Aug 2026, on request): in one row they ran the
  width of the card and squeezed the name and picture beside them into a column of two or three words.
  `grid-template-columns:repeat(2, minmax(0, 1fr))` with `flex:none`, so the block takes only what four
  buttons need and the identity beside it takes the rest. **The ≤640px rule sets `display:flex` back
  explicitly** — a phone stacks them full width, and a media query adds no specificity, so the grid would
  otherwise carry straight through.

## Generating cards & glossary entries

**Content style rules (all card fields + glossary descriptions, current AND future):**
- **Reading level: a bright 17-year-old must understand it — and the length is fixed.** Two requirements:
  1. **Length: about 300 words** for the abstract, and always within **270–330** (a 10% margin). Treat this as a hard
     target — under 270 reads thin, over 330 turns dense. The abstract stays **exactly 10 sentences in two blocks of
     5**, so sentences now average about **30 words**. Vary the rhythm: mix shorter, punchier sentences with longer
     well-structured ones, rather than making all ten the same length. (This supersedes an earlier, shorter
     ~190–230-word house style — the cards were rewritten up to this length and level in July 2026.)
  2. **Vocabulary: upper-secondary — neither childish nor academic.** Precise words are welcome and need no apology at
     this level: *sedentary*, *surplus*, *hierarchy*, *reciprocity*, *domestication*, *subsistence*, *nomadic*,
     *successive*. What still earns a brief gloss on first use is genuinely specialist vocabulary a general reader
     would not meet outside the field (*conchoidal fracture*, *Levallois*, *Mousterian*, *debitage*, *knapping*,
     *immediate-return*). Avoid jargon for its own sake, but equally avoid over-explaining what a 17-year-old already
     knows.
  Keep the tone of a good popular-history book or a well-written museum panel for older students — never childish,
  never a lecture, and **never at the cost of accuracy or of the hedges**: contested facts stay hedged, in clear prose
  ("scholars still disagree about exactly when…"). This applies to every field, in English **and** in all 8
  translations, which must hit the same length and register in their own natural idiom — never a literal calque of the
  English. (Flesch–Kincaid lands around **11–13** for this register; treat it as a rough check only, since proper nouns
  like "Paleolithic" inflate it — judge by sentence construction and word choice.)
- **Non-round numbers above 20 are numerals** ("27 chapters", never "twenty-seven chapters"). Round numbers may
  stay as words ("thirty kings", "eight hundred years"). Proper names keep their words (*Twenty-Four Histories*,
  *Twenty-four Filial Exemplars*).
  **A COMPOUND IN FRONT OF `thousand` IS ONE NUMBER AND IS WRITTEN WHOLE** — "32,000", never "32 thousand"
  and never "thirty-two thousand". The scale word survives for MILLION and BILLION ("37 million") and does
  not for thousand, which is why only that case needs a rule; `check-style.js --fix` carried it into a card
  question and a glossary description as "32 thousand" before it had one (Sep 2026). **And converting one
  figure in a sentence makes its NEIGHBOUR a judgement**: "32,000 foot and four thousand five hundred horse"
  is half numerals and half words, and the round sibling — which rule 1 permits in words — usually has to
  follow it into numerals. The tool deliberately leaves that to the eye.
- **Centuries and millennia are always numbered** ("11th century", "2nd millennium BCE" — never "eleventh century"),
  whatever the ordinal.
- **A COUNT of centuries is in words** (2026-11-16, on request: "before the word centuries … two centuries should
  always be written in words rather than numbers; before the singular century it should still be numbers, 21st
  century"). The one exception to the numerals-for-time-spans rule of 2026-11-13. `check-style.js` rule 6 reports
  "N centuries", "N or M", "N to M", "N–M", and `--fix --only=6` converts (367 at once on the day; rule 1 no longer
  turns "twenty-five centuries" back). The Roman voting and army units are a count of UNITS and keep their numerals:
  `CENT_UNIT_EXCLUDE` masks those phrases by name, because context words ("legion", "cohort", "Servius") also stand
  beside real spans.
- **Eras are BCE and CE, and NEVER BC or AD** (Aug 2026, on request: "ensure the use of BCE and CE always … across
  the whole website"). It reaches everywhere a reader can see one — a card's question, its background and its date
  line, a glossary description and its date line, an artefact, an Atlas country description, **and the text a
  picture carries** (`image.title` / `alt` / `desc`), which is where most of them were: those strings come from
  Wikimedia Commons and arrive saying "c. 2700 BC", and a caption is as much the site as a sentence is. The
  numeral LEADS, so "AD 301" is "301 CE" and not "CE 301". Enforced by **rule 4 of
  `node .claude/check-style.js`** — which, unlike the other three, also runs over `artefacts.js` and
  `countries.js` — so run it after any content batch. **Two things are deliberately out of scope and must stay
  out**: a **citation** (a published title is the author's, and `--fix` renamed six real works the one time that
  guard was missing — the mask is the whole reason rule 4 can be automatic at all), and a **book in the Library**,
  whose text is somebody's published translation and is transcribed rather than edited. The DOTTED forms
  (`B.C.` / `A.D.`) are report-only for a third reason as well as those two: fixing one means deciding whether
  the closing period was the abbreviation's or the sentence's, which is a judgement by eye. And the rule is
  anchored to a digit or to a unit word (`century`, `millennium`, `cal`, `cen.`) rather than matching a bare
  `\bAD\b` — "96.AD.258" is the Getty's accession number for a votive head and "A. D. Godley" translated the
  Histories, and a blanket sweep renames both.
- **Literature titles are italicised** (`<i>Bamboo Annals</i>`) — except in plain-text fields (`answerText`) and in
  glossary alias/title keys, which must stay unstyled or matching breaks. Person-vs-book names (Zhuangzi, Mencius,
  Laozi…) are italicised only when clearly the text — "the <i>Zhuangzi</i>" — never the person.
- **A WORD MENTIONED AS A WORD is quoted** (Aug 2026, on request, after a reader met "given a Latin name for
  handy"). Whenever the prose glosses a name — translating it, or naming the sense a coiner chose — the sense
  goes in **single quotes**: "a Latin word for 'handy' or 'skilful'", "its name means 'hollow rock'", "the Greek
  for 'old stone'". Single, not double, because that is what the deck already used where it got this right, and
  because a card's fields are stored in double-quoted JS strings. Where the FOREIGN word itself is given, it is
  italicised and its sense quoted: "the Greek <i>epi</i>, meaning 'upon'". The same holds for a term named as a
  term rather than used — "specialists now hedge the word 'cremation'", "he proposed the word 'Minoan'".
  What is NOT quoted: an explanation rather than a translation ("in everyday speech it means a single cold
  spell"), and a definition of a thing rather than a gloss of a name ("the Maasai word for the sisal plant that
  grows there"). Fixed across 14 abstracts, 2 questions, 3 question extras and 5 glossary terms on 2026-08-03;
  **the ENGLISH only**, since a quotation mark is a per-language convention (French takes « », German „ ", CJK
  「 」) and rendering the English mark in nine languages would be a typographic error nine times over. When
  translations resume, each language quotes in its own.
- **Measurements are METRIC FIRST, with the imperial equivalent in parentheses** — "over 2,400 kilometres
  (1,500 miles)". This is the ONE documented exception to the no-parentheses rule below; the ban stands for
  everything else. Round the conversion to the source figure's own precision (1,500 miles → 2,400 km, never
  2,414), leave the footnote marker on the metric figure the source actually states, and leave scientific units
  bare — "940 cubic centimetres (57 cubic inches)" is worse, not better.
  **THE WORD LIMITS DO NOT COUNT A CONVERSION** (Aug 2026, on request). A question is held to 20–34 words and
  an abstract to 270–330, and four measurements cost about twelve words, so without this the rule above could
  not be applied to the cards already near the ceiling. It is enforced rather than trusted: `add-card.js` and
  `add-questions.js` strip a parenthetical containing a digit and an imperial unit (`IMPERIAL_PAREN`) before
  counting (the leading space with it, or the stripped parenthetical leaves a stray token behind), so the
  **prose** limits stay exactly as binding as they were: the finished corpus has the SAME 4 over-length
  abstracts and 1 out-of-range question it had before the pass, against 11 and 4 counting the conversions.
  The exemption is for the parentheses, not for the sentence around them.
  **…AND A TOKEN OF PURE PUNCTUATION IS NOT A WORD EITHER** (`COUNTS_AS_WORD` in `add-card.js`, Sep
  2026). `plain` replaces a tag with a SPACE — right, since it keeps the words either side apart — and
  that also cuts a footnote marker out from between a word and its terminal stop, leaving the stop
  standing as a token of its own. Measured over the corpus, **2,448 punctuation-only tokens were being
  counted**: 1,173 lone full stops across the 114 cards that write the marker BEFORE the stop rather than
  after it (30,093 sit after), plus 718 standalone em dashes, which are the house form of a parenthetical
  dash. **Fifty-two Greece cards cleared the 270-word floor on that punctuation alone** and hold 260–269
  words of prose, and `wh-145` was reported over the ceiling on it. **THE UNDERSCORE IS DELIBERATELY A
  WORD CHARACTER**: `_____` is the cloze blank and the question rule says in terms that the blank counts
  — without it every one of the 8,381 questions loses a word and 30 leave their band, which is how that
  clause was found rather than guessed. **`add-card.js` owns the predicate and `card-length.js`,
  `check-questions.js`, `add-questions.js` and `gloss-length.js` SLICE IT OUT by text, stopping if the
  slice fails**, since eight tools counted words with eight copies of the rule. **AND SLICING A PATTERN IS
  NOT SLICING A FUNCTION**: the helper that found this sliced `IMPERIAL_PAREN` out of the owning tools and
  then re-implemented the counting around it, stripping tags with `""` rather than `" "`, and reported 62
  cards short against the real 9. **Run `node .claude/card-length.js` for the figure rather than quoting
  one here** — it was 67 under and 1 over as this was written, and the 58 newly visible cards were a
  content pass of their own, **now COMPLETE**: `card-length.js` and `gloss-length.js` both read zero outside
  the bar. Recorded in `docs/units-plan.md`.
  **AND `IMPERIAL_PAREN` IS NOW SLICED THE SAME WAY, WHICH CLOSES THE SCAR THE BULLET ABOVE NAMES** (Sep
  2026). It had been copied into NINE files and had drifted into THREE patterns: `check-questions.js` lacked
  `tons?` where every other copy had it, so a question carrying a tonnage conversion was charged for it there
  and not by `add-card.js` — four words apart on `gr-004`, `gr-065` and `wh-249`, none over a bar today and
  every one a contradiction waiting for the card that is; and the two artefact tools had a third list widened
  with VOLUME units, on the reasonable argument that an artefact is a jar rather than a landscape. **The
  measurement settles that argument**: the union of all three eats **0 extra brackets in 4,945**, so the
  per-corpus lists bought nothing and one file now holds the union. **`add-card.js` owns it and the other
  eight slice it out by text, stopping if the slice fails** — proved by renaming the anchor and watching all
  eight exit 2. **The alarming member is `in`, which would eat "(in 1920)" and has been in the pattern since
  the beginning**: over the whole corpus every one of those 4,945 brackets is a measurement, the 53 not
  shaped `<number> <unit>` being hyphenated attributives ("(100-foot)"), densities ("(191 to the square
  mile)"), "(4 fluid ounces)" and "(11 Roman miles)" — not one ordinary aside. **Re-run that check before
  widening it again**: a pattern that eats prose makes the budget looser for the cards that happen to carry
  a bracket, and does it in silence.
  **THE PASS IS COMPLETE** (`docs/units-plan.md`): 486 conversions across all 119 cards and all 414 glossary
  terms, and **nothing metric is left bare**. Two sweeps say so and BOTH are needed: one for a digit before
  a unit, and one for a **spelled-out** number before a unit (`about four miles inland`, `a third of a
  metre down`) — the second found the corpus's second imperial-first figure, which the first is blind to. That plan also holds the conventions settled once and to be
  followed rather than re-argued — feet-and-inches under 4 m, sq mi keeping the source's significant figures,
  a range taking ONE parenthetical for both ends ("between 400 and 700 m (1,300 to 2,300 feet)"), and
  °C → °F carrying the sign. **ENGLISH ONLY**, like every content change since the `MULTILANG` gate: the
  translations keep their bare metric figures until translations resume.
- Enforcement: `node .claude/check-style.js` reports violations; `--fix` applies the safe ones (it masks the proper-name
  exceptions, skips plain-text fields and the glossary alias sections). Run it after bulk content additions. **Card text
  edits invalidate baked narration hashes — re-run `build-tts.js` for all four narrators after a style pass.**
  **READ ITS `FILES` LIST RATHER THAN COUNTING THEM HERE** — this line said FOUR for a year while the list
  grew to seven and then to twenty-three. What is a RULE rather than a number: rules 1–3 are a card's or a
  term's own conventions and run over the card and glossary files; **rule 4 (BCE/CE) additionally sweeps
  `artefacts.js`, `countries.js` and `crossword.js`** (the `ERA_ONLY` set), which are prose a reader reads
  and were the last files still saying "1500 BC".
  **AND `data-extra/<collection>.js` WAS MISSING FROM IT FOR AS LONG AS THE CARD SPLIT EXISTED** (added Sep
  2026). `abstract`, `why` and a card's `image` moved into those sixteen files, so the checker went on
  sweeping `data.js` — a question, an answer and a date line — and **reported a clean pass over the
  MAJORITY of the site's text**: 261 findings were standing in the heavy halves the day it was added,
  across every collection that has shipped a card. It is the fault `glossary-extra.js` and
  `artefacts-extra.js` each had and each fixed, arriving a third time in the one file nobody thought to
  add, and **the directory is READ rather than listed** so a collection added later is swept with nobody
  remembering. All four rules bind there, unlike the two `-extra` files: a card's abstract is a card's own
  prose. **The remaining backlog is a content pass of its own, per collection** — run it for the figure
  rather than quoting that 261. Two masks are what make `--fix` safe to run at all and neither may be dropped: the
  CITATIONS (three spellings now — a card's `"sources":[…]`, glossary.js's whole `GLOSSARY_SOURCES` block, and
  artefacts.js's unquoted `sources: [`), and any **URL**, since a Commons file really is called
  `…c_2700_BC_(10465349433).jpg` and renaming it in an href breaks the picture.
  **THE CENTURY RULE HAS A DELIBERATE GAP AND IT SHOULD STAY** (Aug 2026): `ORD_RE`'s lookahead is `\s*`, so
  it does not see the ATTRIBUTIVE hyphenated form — "nineteenth-century city", "second-millennium BCE".
  Measured when it was found: **32 hyphenated century NUMERALS against 2 hyphenated WORDS**, so the house
  convention plainly covers the shape and the rule simply cannot reach it. **Widening it to `[\s-]*` was
  tried and reverted**, because the cases it then finds are not all violations and `--fix` would damage two
  of them: `Eighth-century_revival` is a GLOSSARY KEY and the term's own name, and "A Seventeenth-Century
  manual of arms" sits inside an image credit quoting the scan's own book title — neither of which the
  citation mask covers. It wants a pass that masks glossary keys and quoted titles first, which is a job of
  its own rather than a character class. The reasoning is in the script's own header too.

**FOLIO IS A HISTORY SITE, NOT AN ARCHAEOLOGY SITE (Aug 2026, on request).** A card is about the PAST it
names, not about the people who dug it up: the excavation is how we know, not what the reader came for.
So the **question must be answerable from the past, not from the dig** (`gr-008`'s opening clue was
"Schliemann tried to arrange a dig at ___ and never came to terms with the owners", which a reader could
answer knowing nothing about Bronze Age Crete); **at most about two of an abstract's ten sentences may be
discovery history**, and only where the discovery is itself the fact worth knowing or the dating is
contested; and **the date line carries the dates of the THING, not of the dig** — `Found`, `Excavated`,
`First dug`, `Named` and `Published` belong only on a card whose subject IS a modern act (`wh-006` the
three-age system, `gr-007` Arthur Evans), and `Built` / `In use` / `Occupied` / `Destroyed` everywhere else.
What does not change is the apparatus: saying less about the dig is not saying less about how we know, and
the 5-source bar stands. **24 of the 119 cards shipped in Aug 2026 are flagged**, measured rather than guessed (a card
scores on how many of its ten sentences carry a year between 1800 and 2029, whether its question carries
one, and whether its date line uses a discovery label) — `docs/history-focus-plan.md` holds the measure, the
table and the six rewrite batches. Re-run the measure after each batch; and read the card before rewriting
it, because on a few of them the modern years ARE the subject.

**…AND NOT A HISTORIOGRAPHY SITE EITHER (Aug 2026, on request).** The rule above was written about the
people who DUG the past up; it binds equally on the people who ARGUE about it. A card is about its answer
term's history — not about the modern debate over that history — and the two go wrong in the same way, by
teaching a reader the state of a scholarly literature instead of the past that literature is about. Two
parts, and the first is absolute:
- **A QUESTION MAY NEVER NAME A RESEARCHER OR SCHOLAR — IN A HISTORY COLLECTION.** **`psych` is
  EXCLUDED from this rule outright (on request, Aug 2026), and so is `phil`**, because in psychology and
  philosophy the literature IS the subject matter: a finding is a study, an argument carries its author's
  name, and both disciplines are mostly "modern" by this rule's own measure, so applying it would make
  most of those two collections unwriteable. Their questions may name anybody, and `card-focus.js`'s
  flags on a `ps-` or `ph-` card are noise rather than findings — do NOT clear them one at a time through
  `EXEMPT`; the exclusion is collection-wide, is recorded here and in each plan, and **since `ps-002` the
  script itself carries it** (`RULE1_EXCLUDED`), listing such cards under their own heading rather than as
  work to do. **The historiography
  cap below still binds on both.** Everywhere else the rule is absolute: not "Hans van Wees calls…", not "Lambert argues
  that…", not "Evans noted in a footnote…". A clue built on who said a thing is answerable by someone who
  knows the modern literature and nothing whatever about Greece, which is the exact inversion of what a
  study card is for. **Naming the THEORY is fine and often better** — "the older view that they were
  artificial creations", "the middle-class hoplite army is a myth" — so the fix is almost always to keep
  the claim and drop the name, which costs a card nothing and usually buys back words. **An ANCIENT author
  is not a researcher**: Herodotus, Pausanias and Strabo are sources FOR the past and are welcome in a
  question. The line is the modern arguer, not the ancient witness.
- **HISTORIOGRAPHY MAY NOT BE THE PRIMARY FOCUS OF AN ABSTRACT.** Briefly touching on it is fine and often
  necessary — a contested date, a term whose meaning was overturned, a dissent worth hedging with — but a
  background that runs *Scholar A argues, Scholar B answers, A's reviewer is unpersuaded* for six of its ten
  sentences is a literature review with a Greek word at the top of it. The bar is **at most 3 of 10
  sentences**, which is where the corpus itself puts the break (206 of 269 cards score 0 or 1).
- **THE ONE EXEMPTION is a card whose ANSWER TERM is itself a modern theory, debate, method or scholar** —
  `gr-007` Arthur Evans, `wh-006` the three-age system, `wh-064` the Toba catastrophe theory. There the
  modern argument IS the subject and neither part applies. Keep that list short; it is `EXEMPT` in the
  measure, and every entry carries its justification.

**`node .claude/card-focus.js` is the measure** (`--prefix=gr-`, `--all`, `--card=<id>`), and it detects a
researcher from the card's OWN source list, parsing the author positions of each citation rather than
sweeping it for capitalised words — the first cut did the latter and flagged 187 of 269 cards, because
place names, period names and ancient authors all leak out of a citation's TITLE. **It is a proxy, not a
verdict: read the card before rewriting it.** **RUN IT FOR THE BACKLOG RATHER THAN QUOTING ONE HERE** —
this sentence said "45 of the 269 cards need revision" for a year, and by Sep 2026 the corpus was 3,215
cards and rule 1 was reporting 34 of which NOT ONE was real (batch F6: the questions were sound and the
name extraction had drifted). `docs/history-focus-plan.md` holds the verified tables and the six batches.
The worst offenders under rule 1 were `gr-174`–`gr-180`, written in the session that produced this rule;
that a whole run of cards can drift this way without anything complaining is precisely why the measure is
committed rather than done by eye — **and F6 is the other half of that lesson, a measure drifting the
other way with nothing to say so.**

**A NEW CARD, GLOSSARY TERM OR ARTEFACT SHIPS WITH A PICTURE, OR WITH A STATED REASON WHY NOT (Aug 2026,
on request).** A picture is part of a content item the way its citations are, and the picture pass that put
an illustration on 771 glossary terms, 360 cards and 99 of the 100 artefacts was a BATCH over the whole
corpus — which is the right shape for 836 terms at once and the wrong shape for the one term written this
morning. A batch goes out of date the next day; a rule does not. So the three content tools now LOOK, on
their own: `add-card.js`, `add-glossary.js` and `add-artefacts.js` each call `.claude/suggest-image.js` at
the end of a successful add and print the candidates, their licences, their sizes and their Commons pages.
· **THEY SUGGEST AND NEVER INSTALL, and that is not caution for its own sake.** The candidate list is a
  name match, and a name match is confidently wrong in exactly the way this site must never be — see the
  `Jason_E._Lewis` case in `pick-images.js`'s own header. **Look at the picture before using it**, and
  watch for the three faults the pass kept finding: the right name and the wrong person, an unlabelled
  plaster CAST standing in for the object, and a modern reproduction sold as the ancient thing.
· **THE BAR IS THE PIPELINE'S BAR** — public domain, CC BY or CC BY-SA (never NC or ND, which Commons does
  not host and which would forbid selling access to the site), an attributable author where the licence
  needs one, ~900px on the long side, no watermark. `suggest-image.js` applies it, so anything it offers
  could actually ship.
· **📖 `docs/card-pictures-plan.md` — READ BEFORE OPENING A PICTURE BATCH ON THE CARD BACKLOG.** The
  four-tool pipeline in order, which step is the slow one and what its cache costs to lose, and the
  measured state of the cards that have no illustration — **run its commands rather than quoting its
  figures.** Two findings from the Sep 2026 crawl are worth knowing before starting: the review step
  cannot be skipped (`Abolition_of_the_fengjian_order` resolves to the article *Feudalism*, so its top
  candidates are a Bayeux Tapestry knight and a Slovak castle), and **116 cards' answers name no
  glossary term at all**, which is why they can have no picture — a PAIRING-RULE gap rather than a
  picture one, and 99 of the 116 are in a single newly merged collection.
· **A PICTURE THAT IS NOT FOUND IS RECORDED, not silently skipped.** Where nothing openable exists — 65
  glossary terms and one artefact today, most of them abstract concepts and living scholars — say so in the
  commit message rather than leaving the gap looking like an oversight. `--no-image` skips the lookup for a
  batch run with no network.
· **A THUMBNAIL WIDTH MUST COME FROM WIKIMEDIA'S OWN LIST, AND THIS BULLET RECOMMENDED A WIDTH THAT IS
  NOW REFUSED** (corrected Sep 2026). Commons serves a thumbnail only at **20, 40, 60, 120, 250, 330,
  500, 960, 1280, 1920 or 3840** pixels and answers anything else **400**, naming the list at
  `w.wiki/GHai` — so the `?width=900` this bullet advised, and `800` and `640` beside it, are dead, while
  `1280` is served on first request. **A COMMONS FETCH THAT FAILS IS A SIZE QUESTION BEFORE IT IS A RATE
  QUESTION: READ THE ERROR BODY.** A 400 names the rule and a 429 says *too many requests*, and treating
  the two alike is how a working host is written off; it cost a picture pass its afternoon, recorded here
  first as throttling.
  **AND A FILE NARROWER THAN THE WIDTH ASKED FOR HAS NO THUMBNAIL AT ALL** — MediaWiki will not upscale,
  so `iiurlwidth=1280` on an 829-pixel original hands back the ORIGINAL url under `thumburl`, flagged
  `thumbnail_unscaled`, and the original is the path that really is rate-limited. **Drop to the next
  listed width DOWN.**
  The file DESCRIPTION page keeps working throughout, which is where the licence and author are read
  from. **A host that will not serve a picture is a reason to keep trying or to ship without one, never
  to install one unseen.**
· **AND THE `src` IS COPIED FROM THE API, NEVER BUILT BY HAND** (Sep 2026). An upload URL carries a
  two-character shard — `…/commons/0/07/<FILE>` — which is the first characters of the file name's MD5
  and CANNOT be guessed; a hand-typed one is a 404 on a card that otherwise looks finished. Ask
  `api.php` for `imageinfo` with `iiprop=url` and take `url` (or `thumburl`, minus its tracking query);
  where a `src` cannot be fetched to confirm it, compare it against the API's own string instead.
  **AND THE HOST IT ANSWERS WITH HAS CHANGED, SO NEVER GREP FOR ONE** (Sep 2026). `thumburl` now
  returns **`thumb.wikimedia.org`** where it used to return `upload.wikimedia.org`; both resolve, both
  serve byte-identical files, and `img-src` is `https:` so the CSP does not care. Measured over the
  corpus: **3,064 cards on the old host and 71 on the new one**, the 71 being the most recent picture
  batches. **Nothing is rewritten** — overriding the API's own answer on a consistency preference is
  how a working URL becomes a broken one — so a sweep for `upload.wikimedia.org` silently misses those
  65 and will miss more with every batch. **Match on `wikimedia.org` or on `/wikipedia/commons/`.**
  **📖 `docs/media.md` — READ BEFORE FETCHING A CANDIDATE PICTURE OR WRITING AN IMAGE `src` BY HAND.**
· It writes the same fields the pass writes: a card and a term take `{ src, title, desc, credit, alt }`, an
  artefact `{ src, credit, alt }`, and **`credit` is required in all three** — a picture on Folio is always
  somebody else's file, and `add-card.js`, `add-glossary.js`, `add-artefacts.js`, `add-images.js` and the
  editors' media gate all refuse an uncredited one.

**A GEOGRAPHY CARD'S PICTURE FOLLOWS TWO RULES (Sep 2026, on request).** "Cards about regions like
states, provinces, etc., should feature a picture of the most famous or significant natural
wonder/landmark. Cards about cities should feature a picture of the city — NOT a particular building or
small place within the city, but the city zoomed out, as a skyline or aerial view."
· **WHICH LANDMARK IS AN EDITORIAL JUDGEMENT AND NO METADATA MAKES IT.** `pageimages` for `Arizona`
  returns the state FLAG, and for a country its flag; the batch therefore NAMES the subject
  (`{"subject": "Grand Canyon"}`) and the fetcher takes that article's picture. The judgement stays with
  the author, the licence and the size are read off Commons — the division `fetch-images.js` argues for.
· **A CITY'S SUBJECT IS ESTABLISHED BY CATEGORY, NEVER BY A SEARCH.** A candidate must be IN one of the
  city's own view categories (or on its article) AND carry the city's name AND have a title that reads as
  a wide view. **A city name is ambiguous far more often than it looks**, so a capital's search carries
  its state and the result is still read.
· **AND EVERY PICTURE IS LOOKED AT**, through `.claude/contact-sheet.py`, which tiles a fetched batch so
  fifty of them are one image to read. Roughly one in eight of the 421 shipped had to be replaced and
  almost none was a near miss; three families — a picture from ORBIT, a MAP, a MONTAGE or banner — are
  now refused by `SPACEBORNE` / `SURVEY` / `NOTAPHOTO`, and **the other two, the right name in the wrong
  place and a thing that is not the place at all, cannot be, which is the whole argument for the sheet.**
· **📖 `docs/geography-card-plan.md` — READ BEFORE OPENING A PICTURE BATCH ON A GEOGRAPHY COLLECTION.**
  The pass's own record, moved out of here: what was completed, how far a name match alone gets you (41
  of 158 pinned by hand), and the full taxonomy of what the contact sheet caught, family by family.
**A NEW CARD SHIPS WITH A GLOSSARY ENTRY FOR ITS OWN ANSWER TERM, IN THE SAME COMMIT (Aug 2026, on
request).** Not afterwards and not in a later batch: a card's answer is exactly the word its siblings will
use in their own backgrounds, and a term with no entry auto-links to nothing. Write it **cited, at the
`GLOSS_SRC_TARGET` bar**, while the card's research is still open — that is how the glossary pass stayed at
401/401 through sixty-eight new terms — and to the GLOSSARY's rules rather than the card's: three sentences,
impartial, deck-agnostic, self-contained, never written as a companion to the card that prompted it. Where
the answer is a phrase the glossary would never head, give the entry the head noun and add the card's exact
answer as an **alias**. **THE BACKFILL IS COMPLETE: every shipped card has such an entry** (42 of 119 did when the rule was written),
and the glossary stands at **477 terms, every one at the bar**. `docs/card-glossary-pairing.md` holds the
record of the ten batches and what each turned up — the rule itself is what remains in force. Worth knowing
before writing the next one: give the NARROWER thing its own key and let the broader one take the short
alias (`Clovis_point` as a key, `Clovis` as an alias of `Clovis_culture`), since `buildGlossIndex` sorts
surfaces longest-first; and **ask whether a one-word term is also an everyday word** before adding it —
`Boreal` needed `caseSensitive: true` or four country and region terms saying "boreal forest" would have
linked to a Holocene chronozone.
**AND CHECK WHETHER THE TERM ALREADY EXISTS BEFORE RUNNING `add-glossary.js`, WHICH OVERWRITES IN
SILENCE** (Aug 2026, on `wh-294`). The collections share a vocabulary: `Phoenician_alphabet` had been
written for Ancient Greece long before World History reached it, and the helper answered a fresh entry
with **`updated glossary term`** rather than `added` — one word, in a line nobody reads twice — having
replaced a four-source description, its tags and its whole citation list with a two-source one. Nothing
failed: the audits still reported 1,595 terms all at the bar, because a REPLACED term is still cited.
What was lost was the part the older entry had and the newer did not, namely that whether a script with
no vowel signs should be called an alphabet at all is disputed. **The pairing rule is satisfied by a term
that already exists**, so the check is one command before the work rather than a repair after it, and the
repair is `git checkout` on `glossary.js` and `glossary-extra.js` — which is only clean because nothing
else in the batch had touched them.

The deck and glossary are being regrown one entry at a time, each researched from **Wikipedia and
academic sources** — accuracy is non-negotiable, never invent dates, names, or definitions. The kept
template entries are the canonical format: card `cnh-001` in `.claude/backup/data.js` (it is NOT in the
shipped `data.js` — the China deck was trimmed to nothing and regrown as `wh-`/`gr-`), glossary term `Sima_Qian` in
`glossary.js`. The full pre-trim originals are backed up in `.claude/backup/`.

**The China collection was SET ASIDE in July 2026 and was OPENED again in Aug 2026, on request** — the
`placeholder: true` on its tree node is gone, so `availableCardIdSet()` (app.js) now lets its forty
`cnh-` cards into the daily review, the games, the card of the day and study deep links, and the Library
lists it under Collections. **Its empty decks need no change**: `isComingSoon` is `!!node.placeholder ||
subtreeCardIds(node).length === 0`, so a deck with no cards is coming-soon on its own account and
becomes visible the day one lands in it.

**THE PLANNED COLLECTIONS, IN THIRTY-TWO PLANS — the index (Aug 2026).** Every one is grown the same way: **"generate
the next <collection> card" means take the lowest id not yet in `data.js`, read its topic and deck from
that collection's plan, research it, and add it** with `node .claude/add-card.js <card.json> <deckId>`.
**Always pass the deck id** — without one `add-card.js` falls back to the first leaf in the whole tree,
which is `cn-myth`, in China. The bullets below each collection give the reasoning; this table is the
lookup.

**ONE ROW PER PLAN, AND A COLLECTION MAY HAVE TWO** — Flags does, its two decks each having a running
order, a numbering and a card format of their own — so the `id` and the deck counts repeat on both of its
rows, which is the truth about that collection rather than a duplicate. `test-card-plans.js` is
keyed by PLAN SLUG for the same reason; keyed by collection the two could not both be declared.

| collection or deck | id | prefix | plan | decks / leaves | state |
|---|---|---|---|---|---|
| World History | `col-8` | `wh-` | `docs/world-history-card-plan.md` | 8 / 39 | 600 cards, contiguous — next is `wh-601` |
| Ancient Greece | `col-13` | `gr-` | `docs/greece-card-plan.md` | 6 / 19 | **COMPLETE, 1000 of 1000** — `gr-001` to `gr-1000`, the first of the thousand-card plans to close |
| Ancient Rome | `col-40` | `rm-` | `docs/rome-card-plan.md` | 7 / 25 | 500 cards, contiguous — next is `rm-501` |
| United States | `col-41` | `us-` | `docs/us-card-plan.md` | 9 / 33 | 100 cards, contiguous — next is `us-101` |
| Russia | `col-42` | `ru-` | `docs/russia-card-plan.md` | 9 / 29 | 100 cards, contiguous — next is `ru-101` |
| India | `col-43` | `in-` | `docs/india-card-plan.md` | 9 / 31 | empty |
| China | `china` | `cnh-` | `docs/china-card-plan.md` | 7 / 39 | 259 cards, `cnh-001` to `cnh-260` with `cnh-070` retired in Sep 2026 — next is `cnh-261`; the collection is open to study |
| Ancient Egypt | `egypt` | `eg-` | `docs/egypt-card-plan.md` | 9 / 26 | 10 cards, contiguous — next is `eg-011` |
| The Second World War | `ww2` | `ww2-` | `docs/ww2-card-plan.md` | 8 / 30 | 160 cards, contiguous — next is `ww2-161` |
| The First World War | `ww1` | `ww1-` | `docs/ww1-card-plan.md` | 9 / 37 | empty |
| Architecture | `arch` | `arch-` | `docs/architecture-card-plan.md` | 9 / 39 | empty — not a history collection |
| Middle-earth | `middleearth` | `mid-` | `docs/middleearth-card-plan.md` | 9 / 40 | empty — fiction, not a history collection |
| Westeros | `westeros` | `wes-` | `docs/westeros-card-plan.md` | 9 / 41 | empty — fiction, not a history collection |
| The Cold War | `coldwar` | `cw-` | `docs/coldwar-card-plan.md` | 9 / 36 | empty |
| The Viking Age | `vikingage` | `vk-` | `docs/vikingage-card-plan.md` | 9 / 39 | empty |
| Japan | `japan` | `jp-` | `docs/japan-card-plan.md` | 9 / 34 | 100 cards, contiguous — next is `jp-101` |
| Psychology | `psych` | `ps-` | `docs/psychology-card-plan.md` | 9 / 38 | 50 cards — not a history collection |
| Philosophy | `phil` | `ph-` | `docs/philosophy-card-plan.md` | 9 / 38 | empty — not a history collection |
| Biology | `bio` | `bio-` | `docs/biology-card-plan.md` | 9 / 46 | 100 cards — not a history collection |
| Dinosaurs | `dino` | `dino-` | `docs/dinosaurs-card-plan.md` | 9 / 43 | DORMANT (2026-11-12) — replaced by Palaeontology (`paleo`, `pal-`, `docs/palaeontology-card-plan.md`) |
| Astronomy | `astro` | `astro-` | `docs/astronomy-card-plan.md` | 9 / 45 | empty — not a history collection |
| Economics | `econ` | `ec-` | `docs/economics-card-plan.md` | 9 / 40 | empty — not a history collection |
| Korea | `korea` | `ko-` | `docs/korea-card-plan.md` | 9 / 43 | 100 cards, contiguous — next is `ko-101` |
| France | `france` | `fr-` | `docs/france-card-plan.md` | 9 / 43 | empty |
| Ancient Mesopotamia | `mesopotamia` | `me-` | `docs/mesopotamia-card-plan.md` | 9 / 40 | empty |
| Visual Art | `art` | `art-` | `docs/art-card-plan.md` | 9 / 39 | REMOVED AND RESTARTED Sep 2026; 10 cards, contiguous — next is `art-011`; not a history collection |
| Geography | `geo-us` | `geo-` | `docs/geography-card-plan.md` | 3 / 3 | the 50 states and 50 capitals are **COMPLETE**; the third deck, **the largest cities** (`geo-701`–`geo-749`, 33 numbers — the states whose largest city is not the capital), was added Sep 2026 on request and is **COMPLETE, 33 of 33** — and it is NOT a 1000-card plan, see below |
| World Geography | `geo-world` | `gw-` | `docs/world-geography-card-plan.md` | 2 / 2 | **COMPLETE but for three deferred capitals**: 468 of 471 (233 countries, 235 of 238 capitals) — 471 rather than 1000, and sorted by POPULATION, see below |
| Flags | `flags` | `fl-` | `docs/flags-card-plan.md` | 2 / 2 | **A COLLECTION OF ITS OWN in the Geography section** (Sep 2026, on request, after a week as two decks of World Geography) — it carries two plans, so this row shares its id and deck counts with the one below; **COMPLETE, 229 of 229 writable** (Sep 2026) across 233 numbers — `fl-001`–`fl-233` less the DEFERRED `fl-036`, `fl-171`, `fl-180` and `fl-218`, whose numbers stay reserved, so the next-card command prints a deferral rather than work, one per `gw-` COUNTRY card and numbered to match it, see below |
| Draw the flags | `flags` | `fd-` | `docs/flags-draw-card-plan.md` | 2 / 2 | **THE FLAGS DECK RUN BACKWARDS** (Sep 2026, on request) — the reader is given a canvas with its own pens, colours and a fill, and draws the flag from memory, then reveals it and judges themselves. The second deck of the Flags collection, so this row shares that collection's id and its deck counts; **COMPLETE, 229 of 229 writable** across 233 numbers — `fd-001`–`fd-233` less the DEFERRED `fd-036`, `fd-171`, `fd-180` and `fd-218`, which are the Flags deck's own four and are deferred here for the same reason one step on: a card that asks for a flag to be drawn and then shows it has nothing to show. `fd-NNN` is the same entity as `fl-NNN` and `gw-NNN` — in this collection the NUMBER is the entity and the PREFIX is the question asked about it, which is why it is NOT numbered +500 like the capitals, see below |
| China (Geography) | `geo-china` | `gc-` | `docs/china-geography-card-plan.md` | 2 / 2 | **COMPLETE, 58 of 58** — 58 rather than 1000, and sorted by POPULATION, see below |
| Russia (Geography) | `geo-russia` | `gru-` | `docs/russia-geography-card-plan.md` | 2 / 2 | **COMPLETE, 162 of 162 writable** across 163 numbers — the 83 federal subjects and 79 of the 80 centres; **163 rather than 1000** (83 subjects + 80 centres), sorted by POPULATION. **`gru-502` Krasnogorsk is DEFERRED, and its number stays reserved**: the deck's question asks for *the administrative centre of the federal subject shaded around it*, and no source of the kind this site cites says which city that is for Moscow Oblast — its own charter of 2022 names none, nor does any law on the state portal. A FACT refusal, `gw-596` Jerusalem's shape one level down, see below |
| Politics: East Asia | `pea` | `pea-` | `docs/politics-east-asia-card-plan.md` | 24 / 24 | 100 cards — a COURSE rather than a subject shelf, planned a lecture at a time, see below |
| Gateway to Global Affairs | `gga` | `gga-` | `docs/gateway-to-global-affairs-card-plan.md` | 21 / 21 | a COURSE (Leiden, 2026), the second after Politics: East Asia, but **planned in full** — 300 numbers over 7 lectures and 14 readings, because every deck's source was supplied before the first card; Lecture 7 awaits slides and takes `gga-301` on |

The next id for any of them (substitute the prefix):

    node -e "global.window={};require('./data.js');const h=new Set(window.CARD_DATA.map(c=>c.id));for(let i=1;i<=1000;i++){const id='jp-'+String(i).padStart(3,'0');if(!h.has(id)){console.log(id);break}}"

**Two traps when looking a number up in a plan.** A deck heading is `## Title — \`id\`` OR
`### Title — \`id\`` — the shallower level is a **flat deck**, one that is itself a leaf (`gr-iron`,
`ru-federation`, `cn-myth`), so reading only `###` misses it. And **`docs/world-history-card-plan.md`
carries an APPENDIX** — the 2026-08-04 renumbering record, under its own `#`-level heading — which
lists 109 ids in the OLD numbering; the running order stops there, so a lookup that runs past
`# The 2026-08-04 renumbering` will find the wrong entry.

**`node .claude/test-card-plans.js` checks all of this** (463 assertions, no browser, no dependencies):
every deck a plan names exists in that collection, every leaf in `data.js` is named by its plan, each
running order covers the numbers its own collection declares with no gaps or duplicate ids or repeated
topics, **every SHIPPED card's number appears in its plan's running order and — wherever a plan line
names the ANSWER rather than a subject to research, i.e. the three geography plans — the card sitting at
that number IS the city the plan put there** (both added Sep 2026, after eight capitals shipped at other
cities' ids, one of them at a number its plan deliberately leaves unused, with nothing complaining
because every card was correct in itself), and CLAUDE.md names each plan, carries a working next-id command and states each prefix in the
index table (the command is asserted ONCE as a template and the prefix per collection — the rule is
shape plus prefix, and eleven copies of the shape guarded nothing the pair does not). **Re-run it after editing a plan, after changing a tree in
`data.js`, and after adding a collection** — every fault it catches is silent, and the worst of them
(a plan naming a deck id the tree hasn't got) files cards into China without throwing.

**Every collection is grown the same way and the plan is the authority.** Take the lowest id not yet
in `data.js`, read its topic and deck from that collection's plan, research it, and add it with
`node .claude/add-card.js <card.json> <deckId>` — **always passing the deck id**, since without one
`add-card.js` falls back to the first leaf in the whole tree, which is `cn-myth`, in China.
**Do not create leaf decks as topics demand**: a topic with nowhere to go means the plan needs
changing, in the same commit, and saying so. A plan line is a **subject to research, not a fact to
assert**, and not always the finished answer term — rename, split or drop a line when the research
says so, in the same commit as the card.

**EACH PLAN CARRIES ITS OWN SCOPE ARGUMENT AND YOU MUST READ IT BEFORE WRITING FOR THAT COLLECTION.**
Every `docs/*-card-plan.md` has the same sections — *What this collection is about*, *Six decisions
this plan forced on the tree*, *History, not … — and the pulls*, *Dates, names and spellings*,
*Sourcing* — and they are where the judgement lives. Getting one wrong makes a claim without noticing:
that India before 1947 is the SUBCONTINENT and after it the Republic; that Rus' is the shared
inheritance of three countries and is never "early Russia"; that the United States collection covers
the territory that BECAME the United States and opens with Native America as a deck rather than a
prologue; that Egypt runs to the Arab conquest because Egyptian religion outlives Egyptian
independence; that Japan's annexations are carded in the Ainu and Ryukyuan decks rather than in
somebody else's expansion.

**Four rules hold across all eleven.** **No state's account of its own actions is repeated as
established fact** — in any direction. **A contested figure is given as a RANGE with whose it is
named**, never the highest or lowest stated flat. **Modern scholars are capped at two per collection**
and are spent only where an account itself became an event. And **the glossary term ships with the
card, cited at the bar** — see the pairing rule above; a collection's own vocabulary starts from
nothing, and a short surface that is also an ordinary English word needs `GLOSSARY_CASESENSITIVE` or a
narrower head word.

**📖 `docs/china-card-findings.md` — READ BEFORE WRITING A `cnh-` CARD.** China is the one collection
whose per-card findings have no batch log to live in: which sources are reachable from this sandbox
(the French sinology on Persée, the Chinese-language journals, the out-of-copyright reference shelf),
how to read a CJK PDF, how to search an OCR'd volume whose romanisation nobody now uses, and the
traps that have already cost a card. The other ten keep theirs in their own plan and in
`docs/citation-plan.md` / `docs/glossary-citation-plan.md`.

**ENGLISH ONLY (Aug 2026, on request): a new card or glossary term does NOT need its nine translations.**
The site ships in English while the work is on making the English as good as it can be, so put the effort
that went into nine translations into the English instead — the sourcing, the sentence rhythm, the
question pool. `add-card.js`, `add-glossary.js` **and `add-questions.js`** each carry a
`REQUIRE_TRANSLATIONS = false` beside their `I18N_LANGS`, which is the content-pipeline half of
`MULTILANG` in app.js; flip all three back and new entries are held to all nine again. (`add-questions.js`
gained its copy in Aug 2026, having demanded nine translations that no longer exist since 2026-08-08 — so
it could only be run with `--partial`, a flag documented as being for a deliberate staged batch rather
than for the only shape the corpus can now have. **A gate lifted in one tool has to be lifted in every
tool the same content passes through**, or the pipeline refuses work the rule says is finished.) **Translations that ARE supplied are still written and still checked**
(question length, footnote-marker parity) — the requirement is lifted, the machinery is not, and the
existing 105 cards and 333 terms keep the translations they have. What is written below about the nine
languages is the rule to resume, not the rule in force.

**Add a card** — build a card object with all 13 fields, write it to a temp `.json` file, then run:

```
node .claude/add-card.js <card.json> [deckId]
```

It appends the card to `window.CARD_DATA`, registers the id in a leaf deck's `cardIds` (defaults to
the first leaf deck), keeps the collection `total` ≥ card count, and re-parses to confirm valid JS.
This stays cheap as `data.js` grows (it never re-Edits the whole file). Content rules:

- `question` — an HTML clue whose answer is the term, with the term itself blanked as
  `<span class="blank">_____</span>`; use `<i>…</i>` for work titles. **Place the blank in the MIDDLE
  of the sentence, never at the end** — the clue must keep going after the blank, not stop on it
  (write "The `___` is the god of the east…", not "…the god of the east is `___`.").
  **Length: ONE sentence of about 28 words, and always within 20–34** (the blank counts as a word).
  The questions were rewritten down to this length in July 2026 — they had grown to ~46 words on
  average, which reads as a paragraph on the study card. Keep one strong identifying clue and the
  detail that makes it guessable; push the rest into the background, which is where the depth belongs.
  `add-card.js` refuses an English question outside 20–34 words and warns on a translation that has
  not been shortened with it. **The translations follow the same rule in their own idiom** — a
  language does not get to keep the long version.
  **READ EVERY PHRASING BACK FOR ITS ARTICLE BEFORE THE CARD SHIPS** (Sep 2026, on request). The
  answer term never carries an article (see the `answer` bullet below), so the article belongs to the
  sentence: wherever the term needs one, the question supplies it in front of the blank — "the first of
  the `___`", "one region of the `___`", never "the first of `___`" — and wherever the surrounding words
  already supply it, not a second time. **No checker can see this**: the blank is grammatical in every
  shape, and `wh-461` (Five Pillars of Islam) and `gr-381` (Achaemenid Empire) shipped with the article
  missing from all six of their phrasings. Read the `question` and both `questions` extras with the
  answer term put back in place of the blank, and fix all three together.
- `questions` — **REQUIRED for every new card: exactly 2 EXTRA phrasings of the question** (3 in all —
  the study page asks one of the three at random each time the card comes up, so students remember the
  concept rather than the shape of one sentence). Each extra follows every `question` rule above
  (mid-sentence blank, ~28 words, 20–34) and must **approach the concept from a genuinely different
  angle** — lead with a different fact from the card's background (a function, a date, a place, a
  consequence), never a reworded copy of the same clue. All three must stay answerable from the card's
  own background. `add-card.js` refuses a new card without exactly 2 well-formed extras.
  **Backfilling existing cards** is batched through `node .claude/add-questions.js <batch.json>`
  (`{ "cards": { "<id>": { "questions": [q2, q3], "i18n": { "es": [q2, q3], … all 9 } } } }`) — it
  merges ONLY the question pools, per language, without touching any other field or language
  (`update-cards.js` would clobber the whole `i18n` object; don't use it for this).
- Chinese fields (`hanzi, pinyin, traditional, translations`) — fill only if the term has a Chinese
  form, else `""`. `translations` wraps the pinyin: `<div class="tr-pinline"><span class="tr-pin">…</span></div>`.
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
  `add-card.js` hold the field to `.claude/date-line.js`: at most 4 rows (6 for the **person template**, a
  line whose first label is `Birth` — Birth/place, term, biggest moment with age, Death with age/place,
  in date order; written by `.claude/set-person-dates.js`, which computes the ages with no year 0 and
  refuses a line that runs backwards; `.claude/person-cards.js` inventories the individuals, Nov 2026),
  and the WAR / BATTLE / CITY templates keyed by their first label (`Start`, `Date`, `Founding`: `TEMPLATES` in
  `date-line.js`, which also names the labels that may hold text — Result, Location, Peak), written by
  `.claude/set-template-dates.js`, inventoried by `.claude/template-cards.js`; a casualty or population
  figure groups its thousands with commas because `cardYears` would read a bare "1500" as a year, a label of at most 16
  characters, a value of at most 64 characters and 10 words, a number in every labelled row, and no
  sentence. **Deep spans are written in the compact notation** — `115,000 – 11,700 BP`, `c. 4.2 – 2 Mya`,
  `c. 2.6 Mya – 9700 BCE` — all of which `cardYears` parses, which is what keeps the deck in
  chronological order (see the "Deep time" bullet).
  **A CENTURY IS NOT A DATE `cardYears` CAN READ**, and a date line whose ONLY dates are centuries
  therefore yields no sort year at all — the card falls to 0, "timeless", which on a deck running in
  BCE puts it after every other card. Write the span the century MEANS — `c. 700 – 600 BCE` — which
  asserts no precision the source has not got, since that interval IS the 7th century; a second row
  may then say "7th century" in words. **The fix is in the DATE LINE, not in `cardYears`**: 52 of the
  447 shipped date lines carry a century form beside a plain year, so teaching that function to read
  centuries would silently move their sort years too.
  **AND AN ERA MARKER ONLY REACHES THE YEAR IT FOLLOWS**, so a row naming two alternative years —
  `1188 or 1177 BCE` — is read as 1188 **CE** beside 1177 BCE. Write the era on both:
  `1188 BCE or 1177 BCE`. The sort year is usually unaffected, which is why nothing reports it:
  `cardStartYear` takes the MINIMUM, so the stray positive hides there and surfaces only in
  `cardSpanYears`.
  **AND A `c.` INSIDE A RANGE BREAKS THE ERA'S LEFTWARD CARRY.** A range writes the era once and lets it
  carry back to the first number — `668 – 631 BCE` yields −668 and −631 — but `668 – c. 631 BCE` yields
  only **−631**, the approximation mark standing between the two. The failure is the opposite way round
  from the one above and LOUDER, since the lost year is usually the EARLIER one and `cardStartYear` takes
  the minimum: the card silently sorts by whatever else its date line happens to name. Write the era
  twice (`668 BCE – c. 631 BCE`) or move the `c.` to the front (`c. 668 – 631 BCE`) — both parse.
  **Read the sort year back after writing a date line**, which is two lines of Node against `cardYears`
  and is the only thing that can see this.
  **📖 `docs/date-lines.md` — READ BEFORE OPENING A BATCH OF DATE LINES.** The whole-deck conversion of
  Aug 2026 in full: the paragraph the field used to be, the fifteen cards whose sort year changed and why
  every change was a correction, the card that lost its only deep date and sorted 5,000 years late, and
  the three parsing faults with the cards they were each found on.
- `abstract` (the background) — **exactly 10 sentences and about 300 words** (keep within 270–330, which
  `add-card.js` has ENFORCED since 2026-08-06 — it never measured the abstract before, which is how seven
  cards reached 331–342 unremarked; they are recorded in the changelog and left as they are), as two
  blocks of 5 split by ` <br><br> `: sentences 1–5 give the general meaning/context, 6–10 the meaning in this
  card's question.
  **AND THE SHAPE IS ENFORCED TOO SINCE SEP 2026, WHICH IT SAID IN ITS OWN ERROR MESSAGE FOR A YEAR AND
  NEVER CHECKED.** `add-card.js` measured the WORDS and named the two blocks of five in the message it
  printed when they were wrong — so four cards in 3,215 shipped outside the form and nothing anywhere
  reported it: `gr-639` and `gr-678` with NINE sentences, `cnh-128` and `cnh-258` with ten split 6+4 and
  4+6. **Every one reads perfectly and every one is in band on words**, which is the whole reason this
  needs a count rather than an eye. **THE BLOCKS ARE CHECKED SEPARATELY, NOT JUST THE TOTAL**: two of the
  four carried all ten sentences and were still wrong, the citation passes placing markers by sentence
  index ACROSS both blocks while the reader meets them as two paragraphs — so a mis-placed break moves
  where the card pauses without moving a word. It uses **`split-abstract.js`'s own splitter**, not a
  second copy, so a card `add-card.js` accepts is a card the citation passes can mark; and that splitter
  reads a sentence ending on a LONE CAPITAL as an initial (the deliberate `V. Gordon Childe` guard),
  which is how `gr-639`'s "the letters A and N." counted as one sentence — **reword so the stop follows
  a word** rather than reaching for the splitter. `node .claude/card-length.js` reports the whole corpus's
  shapes at the foot of its output. Information-heavy and precise, at the 17-year-old register set out above. **The only `<b>` bold is the answer term, at its first mention
  opening the background**; use `<i>` for titles (and foreign terms). **No parenthetical asides** —
  never put information between parentheses. **No glossary links** — plain text only (`cnh-001`
  still uses the old `ttip`/`data-k` links and bolded facts; new cards omit both).
  **COVER THE WHOLE ANSWER TERM, not the part the sources talk about most** (Aug 2026, on request).
  A background is the card's account of its term, so every region, period, group or strand the term
  contains has to be in it, in something like proportion. No single aspect may stand in for the whole
  — and the failure is quiet, because a card can be accurate in every sentence and still be a card
  about something narrower than its own answer. **The test is to read the ten sentences back asking
  which part of the term each one serves**; if a part the term names gets nothing, the card is not
  finished, whatever its word count. **`gr-001` is the standing example**: *Aegean Bronze Age* is
  three traditions by definition — Minoan, Cycladic and Helladic — and a first rewrite gave seven
  sentences to Crete, two to the islands and one to the mainland, because Crete is where the palaces,
  the writing and the best sources are. It was reported by a reader and rebalanced to 7 / 5 / 4 the
  same day. **Where the evidence really is lopsided, say so in the card rather than letting the
  proportions say it silently** — an imbalance the reader can see explained is history; one they
  cannot is a gap. The pull is strongest exactly where one part of a term is better served by open
  scholarship than the others, so this bites hardest on the terms most worth getting right.
- `sources` — **REQUIRED for every new card: an array of Chicago note-form citations** for the claims the
  background makes, and **at least one `<sup class="fn" data-fn="N"></sup>` marker in the abstract**
  pointing at each of them. Write the marker EMPTY — the digit is drawn from the list at render time, so
  re-ordering the list can never leave a wrong number in the text. Chicago **note** form (not
  bibliography form), **ending in the URL that lets a reader check it**:
  `Author, “Article Title,” <i>Journal</i> 546, no. 7657 (2017): 289–92, https://doi.org/10.1038/nature22336.`
  Italicise the title with `<i>`, as everywhere else, and write the **URL as PLAIN TEXT** — the page turns
  it into a link (`linkifySrcItem`), so the href and the visible text can never disagree. **Every citation
  must carry a link** and all four helper scripts refuse one that does not, which by design restricts the
  citable literature to what is **publicly reachable**: a DOI, an open-access paper, a museum or agency
  permalink. That restriction is the point — a page number nobody can open is a page number nobody
  checked. **AND A URL THAT OPENS SAYS NOTHING ABOUT THE NAME IN FRONT OF IT.** A search result prints
  `Wani PD`, a Chicago note wants a given name, and the expansion that FEELS right gets written — it was
  Pinaki, not Pooja. **`node .claude/check-cite-authors.js [--prefix=] [--all]`** checks every PMC-backed
  citation's author names against the Europe PMC record and reports only a mismatch where BOTH sides
  carry a full given name — an initial, or a record holding only initials, is not a finding, since Europe
  PMC often stores `B Cavalazzi` for a byline printing Barbara. **Verify a finding on the PMC page before
  rewriting** — the record can be wrong too — and note it tries every author sharing a surname, since a
  paper with two Hamiltons on it is not a finding.
  **AND THE TOOLS CHECK THAT A CITATION ENDS IN A URL, NEVER THAT THE URL OPENS** — so an
  archive.org identifier or a DOI written from MEMORY ships as a 404 and nothing anywhere reports it.
  Curl every citation URL of a new card before committing it; a 302 is a DOI resolving and is fine, a 404
  is a source the reader cannot check. **A CURL IS NOT A CITATION CHECK, EITHER — IT CHECKS THE URL AND
  NOTHING ELSE**: an edition composed from a page's "substantive revision" date, a title read off a
  browse label and a dropped co-author all ship under a URL returning 200 the whole time. **The
  Stanford Encyclopedia states its own preferred citation** at
  `plato.stanford.edu/cgi-bin/encyclopedia/archinfo.cgi?entry=<slug>` — authors, exact title, archive
  edition, editors and the stable `archives/<ed>/entries/<slug>/` URL to cite instead of the live one.
  **Read a source's own metadata page before citing it**; the archive URL is also what pins the wording a
  marker points at. **Every source must be referenced by at least one marker** — a citation
  nothing points at is a reading list, not a footnote — and `add-card.js` refuses a card that breaks
  either rule. Cite the scholarship the claim actually rests on: a monograph, a survey, a journal
  article, a museum or excavation report. **A Wikipedia article is not a source here** — it is where the
  research starts, not what a study card stands on; follow it to what it cites. **Never invent a
  citation, a page number, a DOI or a publisher.** If a claim cannot be tied to a work you can actually
  name, soften the claim or drop it — that is the whole point of the apparatus. **A source in any language
  qualifies**, and an English card may cite a French or German work where that work carries detail no
  English source does — common for European prehistory, where the excavation reports are written where the
  site is. English is preferred only where it serves equally well, since most readers of the English card
  can check an English source themselves. Cite a foreign-language work under its own title, untranslated:
  a citation names a work that exists, and a translated title names one that does not.
  **WHEN A CITED HOST IS REBUILT, MIGRATE TO AN ARCHIVED COPY OF THE WORK CITED — NEVER RE-POINT THE
  TITLE AT THE NEW SITE** (Sep 2026, on `data.un.org`). A citation names its work by title, so pointing
  that title at whatever now stands at the address is the fabrication the rules above forbid, however
  official the replacement: UNdata's country profiles became an SDG indicator dashboard that carries no
  capital, no currency and no membership date, and a URL rewrite would have left 864 citations naming a
  document that is not there. Chicago provides for the repair — keep the author, the title and the
  publisher, make the address a Wayback permalink and add `archived <D Month YYYY>, ` before it, replacing
  any `accessed` date, which the page's death has made false. **Resolve the snapshot with
  `web.archive.org/web/<year>/<url>`, which redirects to the newest capture and proves it serves; the
  `archive.org/wayback/available` API reports real captures as absent** and a sweep built on it invents a
  coverage hole. **📖 `docs/world-geography-card-plan.md` — READ BEFORE MIGRATING A DEAD HOST OR CITING
  UNDATA AGAIN**, for the measurements behind every clause here and the
  two-process diff that is the only way to prove such a batch changed nothing but the URLs.
  **A TRANSLATED ANCIENT WORK IS CITED ANCIENT-AUTHOR-FIRST, WITH THE TRANSLATOR AFTER** — `Livy,
  <i>The History of Rome</i> 2.1, trans. Canon Roberts`, `Plutarch, <i>Life of Pyrrhus</i> 21, trans.
  Bernadotte Perrin` — and an ANONYMOUS one opens on its own title (`<i>The Greek Anthology</i> 7.18,
  trans. W. R. Paton`; `<i>The Shû King</i>, trans. James Legge`). Putting the translator in the author
  slot is not merely untidy: `check-cards.js` takes a citation's author from that slot, so five
  different Chinese classics translated by one Victorian read to it as one modern scholar cited five
  times, which is the opposite of what its first rule is for (Sep 2026; fixed on 14 cards, and **304
  citations across 145 more cards still carry the old form**, measured rather than estimated). The
  translator becomes the AUTHOR only where the citation is to his own prolegomena or introduction, which
  is his scholarship rather than his translation — and telling those apart is a judgement per citation,
  which is why the rest of that sweep is a pass of its own rather than a regex. Sources are **not
  translated** (they do not appear in the `i18n` blocks), but the **markers do**: put the same markers on
  the same claims in all 9 translated abstracts, or that language silently loses the apparatus
  (`add-card.js` warns when the counts differ). Escape hatch: `"skipSources": true`, only for a
  deliberate maintenance edit of a card written before citations existed.
  **📖 `docs/citation-plan.md` — READ BEFORE TRUSTING A CITATION WHOSE URL RESOLVES.** The 24 wrong given
  names found across 18 works in one sweep, every one on a citation whose URL opened perfectly, and the
  four Stanford Encyclopedia citations that were wrong four different ways under a 200.
- `tags` — **REQUIRED for every new card: 3–8 lowercase category tags**, in the glossary's own vocabulary:
  tag 1 is the KIND (`era`, `place`, `object`, `person`, `industry`, `culture`, `event`, `concept`,
  `fossil`, …), then the subject areas (`archaeology`, `history`, `prehistory`, `science`, `geography`,
  `art`, …), then the specifics — a country, a region, a period. **Reuse what the glossary and the shipped
  cards already carry** rather than coining a near-synonym: a tag no other card shares can never group
  anything. They are what **Multiple Choice** draws its three wrong answers from (`cardKinship`), so a card
  without them falls through to the coarse `answerType` fallback and its distractors get quietly worse —
  which is why `add-card.js` REFUSES a card with none rather than defaulting, exactly as it refuses one with
  no `difficulty`. The bounds and the tag pattern are sliced out of `.claude/add-card-tags.js`, which is the
  batch tool for cards already shipped. See the card-tags bullet under "How the app is wired".
  **A TAG IS MATCHED WITH `\p{Ll}` AND NOT `a-z`, AND THE CAP IS 40 CHARACTERS, BECAUSE THE SHIPPED
  CORPUS CARRIED TAGS `TAG_RX` REFUSED** (Sep 2026, found writing `fl-217`). It was
  `/^[a-z0-9][a-z0-9 '–-]{1,28}$/`: an ASCII class **cannot say that `åland` is a lowercase word** — the
  `\b` trap this file records in three other places — and 29 characters is shorter than
  `saint vincent and the grenadines` and `democratic republic of the congo`, which are 32 and are the
  longest entities the geography decks name. **Nothing had ever asked the question**, because a tag is
  written once with its card and never re-validated; **a FLAG card inherits its twin's tags**, so the
  first thing to ask was a new card reusing a shipped one's. Measured over the cards and the glossary
  together: **499 distinct tags, exactly one non-ASCII, exactly two over the cap, and NOT ONE carrying an
  uppercase letter** — so `\p{Ll}` states the "lowercase" rule BETTER than `a-z` did, which said nothing
  about `É`, and the cap is set from that measurement plus headroom rather than chosen. **`add-glossary.js`
  CHECKS NO TAG PATTERN AT ALL**, which is how all three got in and is why a glossary tag can be illegal
  as a card tag. **And a refusal STOPS the batch**: `fl-217` refused and the two cards after it were never
  attempted, so one cause read as three missing cards — **count what is missing before diagnosing what
  failed.**
- `difficulty` — **REQUIRED for every new card: an integer 1–5 rating how well known the ANSWER TERM is to
  the general population.** **1** household name (Stone Age, Homer, Sparta, Neanderthal); **2** generally
  familiar, an ordinary secondary education reaches it (Neolithic, Knossos, phalanx, Lascaux); **3** known
  to the interested (Linear B, hoplite, helots); **4** specialist (Gravettian, megaron, bucchero); **5**
  highly obscure, named in the scholarship and almost nowhere else (`qa-si-re-u`, Nichoria, Iguvine Tables).
  **It rates the WORD, not the card** — how hard the prose is, how subtle the point and how tricky the cloze
  are separate questions, and conflating them is the one way the scale stops meaning anything: a subtle card
  about `Homer` is still a 1 and a beautifully clear one about `qa-si-re-u` is still a 5, because a reader
  who has never met a word cannot be eased into recognising it by prose. It decides only whether the daily
  minigames may deal the term (see the card-difficulty bullet under "How the app is wired"); **every card is
  studiable at every rating**, and most cards worth writing are 3s, 4s and 5s. `add-card.js` REFUSES a card
  without one rather than defaulting — the safe default is invisible, since the card simply never appears in
  a game and nothing says so. Batch-rate older cards with `.claude/add-card-difficulty.js`.
- `undatable` — **OPTIONAL, and only where the answer term does not happen at a time**: `true` says the
  term names a process, a condition, a material, a category, a modern method or a physical feature, so the
  **Timeline** game must not ask a reader to place it. Ask whether the year the deck would sort the card at
  is a date the term is CONVENTIONALLY GIVEN — `human evolution` sorts at the ape split 8 Mya, which is one
  end of the span the term names rather than when it happened, and `Tiber` has no date at all. **A long
  process is not automatically undatable**: `domestication` and the `Neolithic Revolution` each sort at the
  onset a reader would give them and stay in the game. It is not required, is never guessed at, and applies
  only to a card the games can reach (rated at or below the bar); the deck's own chronological order, the
  other games and studying are all unaffected. See the "SOME TERMS DO NOT HAPPEN AT A TIME" bullet under
  "How the app is wired", and flag an older card with `.claude/mark-undatable.js`.
- `why` — **OPTIONAL: three why-questions about the answer term, each with its own brief answer**, as
  `[{ "q": "Why …?", "a": "Because …" }, …]` — elaborative interrogation (see the learning-science bullet
  under "How the app is wired"). It is shown after the reveal, above the Background, under the heading
  **Think it through**, each question with a **Show answer** button that uncovers its paragraph. Each `q`
  must END IN A QUESTION MARK and run 4–24 words; each `a` runs 12–60 words and is not itself a question;
  all three questions must differ. **Never generate any of it**: choosing which three questions a card is
  worth being asked is the editorial act the whole apparatus exists for, and a guess is a guess presented
  to a reader as a question worth thinking about. **AND THE ANSWER SAYS WHAT THE CARD'S OWN CITED PROSE
  SAYS** — write it out of the abstract, whose claims already carry their sources; an answer researched
  from anywhere else is an uncited claim wearing a card's apparatus, and nothing in the pipeline can see
  it. Written onto an existing card with `node .claude/add-card-links.js <batch.json>`. (The retired
  single-question shape, `{ "q": …, "at": 1|2 }`, is refused by both tools; app.js still renders one, for
  a live cloud overlay's sake.)
- `leadsTo` — **OPTIONAL: at most three `{ id, how }` edges to cards this one led to** — the causal strip
  at the foot of the answer (see the same bullet). **Four rules, all enforced by `.claude/card-links.js`
  and none of them visible to an author when broken**: the target must exist (a dangling edge draws
  nothing at all), must be in the SAME collection, must be LATER by `cardStartYear` (which catches an edge
  written the wrong way round — it renders perfectly while asserting that the later thing caused the
  earlier), and **`how` is a historical claim and needs the card cited like any other**, in 4–28 words.
  Write it deliberately and sparingly: a list of every consequence is a list nobody reads.
  **AND A `how` MAY NEVER NAME A MODERN SCHOLAR** (Sep 2026, on request: "the 'what came of this' section
  should never name modern scholars"). It is the no-researchers-in-a-question rule one field over, and for
  the same reason: the strip says what came of the thing, and a line reading "Childe made the farming
  surplus the engine of the first cities" teaches a reader the state of a literature instead. **Name the
  ARGUMENT, not the arguer** — `wh-112`'s now reads "The farming surplus was proposed as the engine of the
  first cities", which costs the sentence nothing. An ANCIENT witness is welcome here exactly as in a
  question: Livy dating the Republic and Plutarch presenting the Rhetra are sources FOR the past.
  **Enforced by rule 8 of `.claude/check-cards.js`**, which is rule 2's machinery over a WIDER verb list —
  `made`, `credits`, `presents`, `attributes`, `treats` — and **that list may not be folded back into rule
  2**: measured, adding those verbs to the question sweep reports 107 findings, nearly all of them false
  ("Copper made an inland member of the ___ worth taking"). A question is 20–34 words of narrative where
  the shape is common; the whole corpus carries 22 `how` lines, so the wider net can be afforded here and
  nowhere else. **The two collection-wide exclusions do NOT apply**: `ps-` and `ph-` are exempt from the
  QUESTION rule because their literature is their subject matter, and a causal strip is still narrative.
- `locator` — **OPTIONAL, and ASK FOR IT ON EVERY NEW HISTORY OR SCIENCE CARD** (Sep 2026, on request:
  "henceforth all new history and science cards should check whether there's an appropriate Atlas location
  to include"). `{ name, at: [lon, lat], kind?, area?, spine?, within? }` draws the card's own Atlas window
  — the globe under the answer — and puts the place on the reader's personal atlas the day they study the
  card. **The question to ask is not "does this card mention a place" but "is there somewhere a reader
  could stand?"**: a card about an object asks where it was found, a card about a people or a state asks
  where they were, a card about an event asks where it happened. Where the honest answer is nowhere — a
  concept, a technique, a word — the card takes none, and that is a decision rather than an omission.
  · **THE NAME IS A PLACE, NEVER THE CARD'S ANSWER TERM.** Thirty Rome locators were once named
    `imperium`, `collegiality`, `Fasti Consulares`, so the map put a labelled dot on a place called
    collegiality. Where the subject has no place of its own the CITY is the honest label and the hill is
    false precision. It also may not open on "The" — `add-card.js` and `add-locators.js` refuse one, for
    the four real place names (The Hague, The Valley) a strip-at-draw rule would eventually mangle.
  · **THE KIND DECIDES THE MARK, AND A THING WITH EXTENT MAY NOT BE A DOT.** `point` (a dot), `battle`
    (crossed swords), `river` (traced out of the rivers layer by the term's own name and aliases), `range`
    (triangles along an authored `spine`), `region` (an authored `area`, washed and clipped to present-day
    land), `sea` (a water wash and a blue name, unclipped), `shelf` (an authored area that is NOT clipped
    to the land, for ground now drowned — Doggerland, Beringia). A dot in the middle of the Apennines does
    not merely under-describe the range; it makes a false claim about it.
  · **`area` MAY BE SEVERAL RINGS, separated by `;`**, which is how a civilisation is drawn as the blocks
    it actually held rather than as one blob containing everything between them.
  · **THE COORDINATE IS FETCHED, NEVER TYPED**: `node .claude/add-locators.js <batch.json>` takes a named
    Wikipedia article or Wikidata id and reads the published coordinate off it. Only the SHAPE — `area`,
    `spine` — is authored, which is exactly why both tools validate it: a transposed pair draws a region in
    the wrong ocean and nothing throws.
  · **A MAP CARD NEVER TAKES ONE** — a geography card's globe IS its question — and a locator is drawn
    beside the collection's other studied places, so it also decides what a reader's own atlas fills up
    with. Coverage is uneven and deliberately so: run
    `node -e "global.window={};require('./data.js');const c=window.CARD_DATA.filter(x=>x.id.startsWith('rm-'));console.log(c.filter(x=>x.locator).length+'/'+c.length)"`
    for a collection's own figure rather than quoting one here.
- `war` — **OPTIONAL, and the thing to ask for on a card whose ANSWER TERM IS A WAR — INCLUDING a war
  under another name**, a conquest, an invasion or an expedition between two polities being a war:
  `{ victors: { name, keys | area }, losers: { name, keys | area }, years?, zoom? }` shades the two sides
  on the card's atlas window — the victors green, the defeated red — and puts them on the reader's own
  atlas in the years the war ran. **It also GIVES the card its window**, so a war card needs no researched
  coordinate: the two sides are the place. See the WAR CARDS bullet under "How the app is wired".
  · **A SIDE IS `keys` OR `area`, NEVER BOTH.** `keys` lists the names that belligerent goes by on Folio's
    maps — `world.js` for the card's own window and the thirteen eras for the personal atlas, which call
    Japan the *Empire of Japan* and Russia the *USSR*, so a side names both — and `area` is a hand-drawn
    approximate extent for a belligerent no map holds, which is every ancient one, Folio's era maps
    beginning at 1500. Run `node .claude/add-card-wars.js --names=<year>` for what a given era's map
    actually calls its territories; it is the commonest thing to get wrong.
  · **THE BLOCK SAYS WHO WON, so a war that ended in stalemate or whose outcome the sources dispute gets
    NO BLOCK** rather than a guess in two colours, and **no name may stand on both sides**. Both are
    refused by `add-card.js`, which also refuses a key on none of Folio's maps and a side that resolves
    nothing on `world.js` — that last one is the side that would shade on the personal atlas and be
    invisible on the card's own window.
  · **AN `area` IS AUTHORED, SO IT IS THE ONE PART THAT MUST BE CHECKED RATHER THAN LOOKED AT.** A ring
    whose interior is on the wrong side of an edge draws a beautiful map of somewhere else, and nothing
    downstream can tell. **A BATCH ENTRY CARRIES ITS OWN ASSERTIONS** — a `places` block of "Rome inside,
    Palermo outside" beside the `war`, which `add-card-wars.js` REFUSES the batch over and which is never
    written to the card; `test-war-cards.js` pins a readable subset so a shipped extent edited later fails
    too, and the 49 extents shipped were checked against 1,485 assertions. **Compose a
    side's "out" list GEOMETRICALLY rather than by name** — Catania is in Sicily and no table named it,
    so Rome in 218 BCE was briefly asserted not to cover it. **AND AN EXTENT IS DATED AS WELL AS DRAWN**:
    Carthage in 480 is not Carthage in 264, and reusing the later ring both claims ground the city did
    not hold and frames the card on the wrong sea. **A GAP CAN SWALLOW A TOWN, and the answer is to drop
    the assertion rather than move the line** — Pau falls inside the stand-off between France and English
    Gascony and is asserted neither way.
  · The years come off the card's own date line; `years: [from, to]` (negative for BCE) is the override
    for a card whose line counts something other than the war, and `zoom` the override for a frame the
    union of the two sides chooses badly. Written onto a card already shipped with
    `node .claude/add-card-wars.js <batch.json>`.
- `answer` / `answerText` — **the answer term NEVER carries an article** (Aug 2026, on request): it is
  `polis`, `Iliad`, `rhapsode`, `cist grave`, not "the polis" or "a cist grave". What the reader is being
  asked to recall is the term; "the" is a fact about the sentence around it, so it belongs to the QUESTION
  (`... ran together in the <span class="blank">_____</span>, of which ...`) and to the BACKGROUND
  (`The <b>polis</b> is ...`, with the article **outside** the `<b>`, never `<b>The polis</b>`). Keeping it
  out is also what keeps the answer matching its glossary key and the way a reader would say it aloud.
  **53 cards were fixed on 2026-08-06** — 52 with "the" and one with "a" — and `add-card.js` refuses a new
  one, checking `answer`, `answerText` and the opening `<b>` of the abstract. Two things that pass came out
  of that sweep and are the shape to watch for: a question whose surrounding words ALREADY supply the
  article reads "the first the rhapsode" once the term keeps its own (so `gr-134` gets no insertion), and a
  plural subject can be left with a singular complement ("17 of the 34 tombs are a cist grave"), which the
  article was hiding. Read every phrasing back after the change; the length rule bites too, since inserting
  the article costs a word.
  **THE ONE EXEMPTION IS A PLACE ACTUALLY NAMED "The X"** (`ARTICLE_IS_NAME` in `add-card.js`, Sep 2026,
  on `gw-719`): Anguilla's capital is **The Valley** on its own government's facts page and the Dutch seat
  of government is **The Hague**, so stripping the article there renames a town rather than baring a term
  — and `test-card-plans.js` compares a shipped answer against its plan's own name, so the mangled form
  fails there instead. It is a **DECLARED table with the reason beside each row**, exempting
  `answer`, `answerText` and the abstract's opening `<b>` together, for the reason `CROSSREF_WRONG` is
  declared: a rule clever enough to tell a name from a phrase would let the real fault through. **Add an
  entry only after checking how the place's own authority writes it**, and never to get a card past the
  check.
  **AND ITS FIFTH ENTRY IS NOT A PLACE AT ALL** (Sep 2026, on `wh-527`): "An Lushan" opens on the Chinese
  surname An (安), which the check cannot tell from the English indefinite article — the same trap one
  language over, and the same answer, since a matcher clever enough to see it would let a real "an" through.
  **Expect the table to grow through the transliterations rather than through the places**: a Chinese,
  Korean or Japanese name beginning `A`, `An` or `The-` is a bare term wearing an article's clothes.
- `answerText` — the answer as plain text, no HTML.
- `image` / `video` (optional, one or the other) — `{ src, title, desc, credit }`. **`credit` is required**:
  `add-card.js` refuses a `src` with no source line, matching the editors' media gate.
- `i18n` — **OPTIONAL while the site is English-only** (it was required, and will be again — see the
  English-only note above): the card translated into all 9 site languages,
  `"i18n": { "es": { "question": …, "questions": [q2, q3], "answer": …, "answerDate": …, "abstract": …,
  "answerText": … }, "fr": …,
  "de": …, "it": …, "nl": …, "ru": …, "ar": …, "zh": …, "ja": … }`. Each language mirrors the English fields under the
  SAME formatting rules (blank `<span class="blank">_____</span>` mid-sentence, a question of the same
  ~28-word brevity as the English, **a `questions` array with the same 2 extra phrasings translated**, 2×5-sentence abstract with one
  `<b>` on the answer term, `<i>` for titles, no parentheses). **`answerDate` is NOT translated** — the
  date line was cut to a list of dates in Aug 2026 and the translated ones were cleared with it
  (`set-date-line.js`), so every language falls back to the English line: numerals under a one-word
  label. Restoring them means translating the labels, and only the labels. Translate
  meaning-for-meaning at native quality — **not a literal, word-for-word rendering of the English.** Each language
  must read as though it were written by a native speaker for teenagers in that language: use its own natural phrasing,
  idiom and word order, at the same plain 14-year-old reading level as the English. Do not transliterate proper names
  that have established forms in the target language, and use each language's own standard scholarly term for the
  answer. The study page, card of the day and games show the `i18n[lang]` fields when the site
  language matches (`cardLocalized()` in app.js); English is the fallback. With `REQUIRE_TRANSLATIONS`
  back on, `add-card.js` refuses a new card with a missing language/field.

**Add a glossary term** — write `{ "slug": "Wikipedia_Article_Slug", "description": "<3 sentences>",
"date": "<optional>", "tags": ["<kind>", "<subject>", "<specific>"],
"sources": ["<Chicago note-form citation>", …],
"translations": { "es": "<3 sentences>", "fr": …, "de": …, "it": …, "nl": …, "ru": …, "ar": …, "zh": …, "ja": … } }`
(translations OPTIONAL while the site is English-only, and required again when it isn't — the description
in all 9 site languages, same three-sentence, impartial, self-contained rules; they land in
`i18n/gloss-<lang>.js` → `window.GLOSSARY_I18N`) to a temp `.json` file, then run:

```
node .claude/add-glossary.js <entry.json>
```

The key is the Wikipedia article slug (spaces → underscores, keep diacritics, e.g. `Nüwa`). The
description is **exactly three sentences**, and must stay **impartial and deck-agnostic** — a gloss
popup is shared across every deck, so define the term on its own terms the way a neutral encyclopedia
would, never within the context of a particular deck, card, or example. A term that is not *inherently*
Chinese (a general concept like *culture hero*, *creation myth*, or *dynasty*, or a comparative one
like *Ymir* or *Tiamat*) must **not** use China — or any single culture — as its framing or example;
only terms that are themselves Chinese should mention China. This holds **even for things invented or
chiefly developed in one place**: a general term gets a general description, never a portrait of its
local instance — an *abacus* is a bead-frame calculator used in many cultures (not "the Chinese
suanpan"); *gunpowder* is an explosive mixture of saltpetre, charcoal, and sulfur (not "invented in
China"); a *compass*, *crossbow*, or *water clock* is defined by what it is, with no country, dynasty,
or inventor attached. Only terms that are themselves inherently tied to one culture — a proper noun or
a named tradition/practice (e.g. *acupuncture*, *Dujiangyan*) — may reference it. The description must also be
**self-contained / not "aware" of other glossary entries**: describe the term on its own, never
defining or positioning it by comparison or contrast with a sibling gloss item — no *"the opposite of
X"*, *"in contrast to / as opposed to / unlike X"*, *"distinct from X"*, *"should not be confused with
X"*, *"together with X it forms Y"*, *"superseded by / grew out of X"*, or *"the counterpart of X"*.
Stating an intrinsic fact that merely names a related entity (a figure's parent, consort, or author;
a work it is part of; the members of a group) is fine — it is *comparative or contrastive framing*
that is banned, not every mention. Include `date` only when relevant (a
lifespan, dynasty, or dated event), e.g. `"c. 145–86 BCE"` or `"1644–1912"` — it lands in
`window.GLOSSARY_DATES`.

**Every new term carries `"sources"`** — Chicago note-form citations for its three sentences, in the same
form and under the same rules as a card's (see the `sources` bullet under "Add a card": real scholarship,
never Wikipedia, never an invented page number). They land in `window.GLOSSARY_SOURCES` and show as a
numbered fold at the foot of the popup. **Markers are REQUIRED, exactly as on a card** (they were optional
through batches G1–G4; changed on request 2026-08-01). Point each claim at the work it rests on with
`<sup class="fn" data-fn="2"></sup>`, written empty — the digit is drawn from the list at render time — and
put the SAME markers on the same claims in **whatever translations the term carries** — which for a term
written while the site is English-only is none — since a language that loses them shows the fold with no
in-text links and a language that carries a different set points at the wrong work.
`add-sources.js` refuses a term with no marker, a marker past the end of the list, or a source nothing
points at, and `node .claude/gloss-source-audit.js` reports both over the whole glossary. (The
per-language marker-parity warning went with the translations in Sep 2026.) **`split-abstract.js` exports `pieces()` and `mark()`** for exactly this: split
each language into its three sentences and apply one sentence-index → source-number map to all ten at once,
after checking that every language really does split into three. The citations themselves are not
translated (a citation names an edition that exists in one language). Escape hatch: `"skipSources": true`,
only for a maintenance edit of an older term.

**Every term carries `"tags"` — at least 3 lowercase category tags** (lands in `window.GLOSSARY_TAGS`;
the helper refuses a new term without them). They drive the tag filter in the admin glossary's left bar
and are shown as the list's second column and in the "Link term" picker. **Reuse the established
vocabulary** (check `window.GLOSSARY_TAGS` for tags already in use) rather than coining near-synonyms:
tag 1 = the kind (`person`, `ruler`, `deity`, `creature`, `place`, `mountain`, `river`, `city`, `state`,
`dynasty`, `era`, `event`, `battle`, `text`, `festival`, `food`, `plant`, `animal`, `object`, `concept`,
`practice`, `title`, `institution`, `school of thought`, `symbol`, `constellation`, `unit`, …), then
subject areas (`mythology`, `religion`, `philosophy`, `history`, `geography`, `astronomy`, `literature`,
`warfare`, …), then specifics that apply (a dynasty/period like `han dynasty`; a school like `taoism`,
`buddhism`, `confucianism`; a non-Chinese culture like `japan`, `greece` — there is deliberately **no
`china` tag**, China being the default context). Tags are also editable per-term on the admin glossary
page.

**A KEY WITH A DISAMBIGUATING PARENTHETICAL DOES NOT CLAIM ITS BARE NAME** (Aug 2026, on a bug report
that a Paleo-Indians card's "Archaic period" opened the gloss for the GREEK one). `glossKeyTitle` strips a
trailing `_(…)`, and a Wikipedia slug carries one for exactly one reason — the bare name is ambiguous — so
registering the stripped form as an auto-link surface is the one thing that must not follow from it. A term
that WANTS the bare name says so with an ALIAS, which is how all five parenthetical keys predating the rule
were already written (`Georgia_(country)` carries "Georgia"). **`node .claude/check-gloss-links.js` reports
what is left**: an auto-link whose term is bound to a different part of the world (a proxy, report-only, 34
findings) and — exactly — two keys competing for one surface.
**RUN IT PER CARD WHEN CHECKING A BATCH — `--card=<id>`** (Sep 2026, writing `ww2-101`–`ww2-110`): over the
whole corpus it did not finish inside five minutes and was still going at twenty, the glossary having grown
to 3,400-odd terms and 11,700 surfaces since the figure above was measured, where one card answers in a
couple of seconds. **And read the finding before acting on it, which is what "proxy" means here**: the one
it returned for that batch was `ww2-108`, tagged italy/africa/ethiopia, linking "Anti-Comintern Pact" to a
term tagged germany/japan — correct, because the sentence really is about Germany and Japan.

Optional `"aliases": ["alt spelling", …]` lists extra background spellings that should open the same
popup (lands in `window.GLOSSARY_ALIASES`); **plural forms link automatically**, so only add aliases
for forms the auto-pluralizer misses. Aliases are also editable per-term on the admin glossary page.

Optional `"image": { "src": "https://…", "title": "…", "desc": "…", "credit": "…" }` adds an illustration
shown at the foot of the term's popup, clickable into the fullscreen viewer (lands in
`window.GLOSSARY_IMAGES`; same shape and rules as a card image, and likewise **not** translated — the
metadata is shared across all 9 languages). Also editable per-term on the admin glossary page. Only add
one where the picture genuinely teaches something, and put its provenance in `credit`. **`credit` is
required** — `add-glossary.js` refuses an `image` or `video` that has a `src` and no source line, the same
rule the editors' media gate enforces (see the "Nothing is saved uncredited" bullet above).

Optional `"video": { "src": "https://…", "title": "…", "desc": "…", "credit": "…" }` adds a clip shown in
the same frame in the popup (lands in `window.GLOSSARY_VIDEOS`). **Links only** — a YouTube or Vimeo page
URL, or a URL ending in `.mp4`/`.m4v`/`.webm`/`.ogv`/`.ogg`/`.mov`; anything else silently renders nothing.
**A term shows one frame, so `image` and `video` are alternatives** — giving an entry both renders only the
image. Not translated, like the image metadata, and also editable per-term on the admin glossary page.

To remove a term, run the helper on `{ "slug": "Some_Slug", "delete": true }`.

When the user pastes one of the generation prompts and then sends bare terms one per message, treat
each as "research it and add it via the helper script," then reload to confirm no console errors.

**Citing the Atlas** — a place panel's citations do not come from `add-card.js` / `add-glossary.js`; they are
batched through `node .claude/add-country-sources.js <batch.json>` (`{ "general": { "<place>": [citations] },
"years": { "<place>": { "1938": [citations] } } }`). Keys are the place name **as it appears on the map**,
lowercased — the helper refuses a name that is in neither `countries.js` nor `country-years.js`, and warns when
year citations are filed against a year that has no paragraph. Same content rules as everywhere else: real
scholarship, Chicago note form, nothing invented. The number grid is untouched — it already names Wikidata in
its hover bubble.

**Backfilling citations onto existing content** — `node .claude/add-sources.js <batch.json>`
(`{ "cards": { "<id>": { "sources": [...], "abstract": "<with markers>", "i18n": { "es": "<with the same
markers>", … } } }, "glossary": { "<slug>": { "sources": [...], "description": "<optional>" } } }`).
add-card.js refuses a duplicate id and add-glossary.js rewrites a whole entry, so neither can do this;
`update-cards.js` would clobber the rest of `i18n`. It merges surgically — only `sources` and, where given,
the prose the markers live in — enforces the same marker rules as add-card.js, **warns for every language
whose abstract carries a different number of markers than the English** (that language shows the list but
none of the in-text links), and reports running coverage, which is how a multi-batch pass is tracked.

**Fixing a figure OUTSIDE the abstract** — `node .claude/fix-field.js <batch.json>`
(`{ "cards": { "<id>": { "field": "answerDate", "sub": { "en": [[find, replace], …], "es": […], … } } } }`).
add-sources.js touches only `sources` and the abstract, and `update-cards.js` ASSIGNS whole fields, so an
`i18n` patch through it replaces the card's entire `i18n` object and drops the other languages. Neither can
fix a wrong number sitting in **`answerDate`** — which is exactly where a citation pass keeps finding them,
because the date line repeats the abstract's figures. This does find/replace inside one named field, per
language, and **refuses to write unless every `find` string is present**: a silent no-op would leave a
corrected card still showing the wrong figure on its date line. Batch 6 needed it for three cards, all of
which would otherwise have shipped corrected prose above an uncorrected date line.
(A figure that is only on the date line and nowhere else is now usually easier to REWRITE than to patch —
the whole field is a handful of words. Use `set-date-line.js` for that and `fix-field.js` when the same
figure also sits in another field.)

**Rewriting a date line** — `node .claude/set-date-line.js <batch.json>`
(`{ "cards": { "wh-013": [["Lived", "c. 4.2 – 2 Mya"], ["Named", "1925, by Raymond Dart"]], "wh-080": [] } }`).
Rows are `[label, value]` pairs and the script builds the markup, so the shape cannot drift; a row with an
EMPTY label is a continuation line under the value above it, and `[]` is an empty date line. It validates
through `.claude/date-line.js` — the same module `add-card.js` holds a new card to, which is what stops the
field growing back into a paragraph — clears the field from every translation the card carries
(`--keep-i18n` opts out), and reports running coverage over the whole deck.
**A card that states no era of its own needs the sort year putting back by hand**, so **run the
before/after comparison over `cardStartYear`, not just the eye, after a batch**: a card can lose its only
deep date to a trim and sort thousands of years late with nothing saying so.
**📖 `docs/date-lines.md` — READ BEFORE OPENING A BATCH OF DATE LINES.** The Aug 2026 whole-deck
conversion in full — the paragraph the field used to be, and the fifteen cards whose sort year changed,
every one of them a correction.

**Citing the existing content (as of July 2026)** — **most of the shipped content still has no citations.** The
109 cards, 333 glossary terms and every Atlas description were written before this system existed, from Wikipedia
and its sources, and were fact-checked rather than referenced. A batched pass is working through the cards —
**every shipped card carries sources and meets the 5-source bar** (`docs/citation-plan.md`; `add-sources.js`
reports both on every run, `node .claude/source-audit.js` reports them per card, and the Edit page's card list
shows each card's coverage as an amber or red chip) — and **a second pass has started on the glossary**, batched
through `docs/glossary-citation-plan.md` at a bar of **2 citations per term** (`GLOSS_SRC_TARGET`), with
`node .claude/gloss-source-audit.js` and the glossary list's own coverage chip reporting it; **all 401 terms are cited — THE GLOSSARY PASS IS COMPLETE** (batches G1–G11, which complete Phase 1;
P1–P7, which complete Phase 2 — all 45 US presidents; C0–C12, which take Phase 3 through every region;
D1–D3, which clear the European and Asian deferral lists and the last four terms; and **N1–N10,
sixty-eight new Palaeolithic terms written cited rather than cited afterwards** — which is how the pass stays
complete: a term added after it joins at the bar instead of reopening a backlog). `country-sources.js` carries **56 places and 282 citations** — it was empty when this paragraph was
written and that sentence stood after it had been filled, which is what a hand-written claim about a data
file does; **count it rather than quoting this**. The Atlas panel shows a Sources fold on a cited place
and none on the rest, and since Sep 2026 that fold opens SHUT (see the source-footnotes bullet).
**📖 `docs/glossary-citation-plan.md` — READ BEFORE OPENING A CITATION BATCH, AND BEFORE CONCLUDING A
SOURCE OR A HOST IS UNUSABLE.** The N1–N10 and G3–G8 findings that stood here are in it, moved verbatim.
Six of them are rules rather than history and stay:
**AN ENCYCLOPEDIA MAY BE CITED ONLY IF THAT ENCYCLOPEDIA CITES ITS SOURCES**, tested per ARTICLE, for that
article's own claims, and not by the publisher's reputation — **a named author is not enough**, and the two
that read most like they would qualify do not.
**A 503 ON EVERY PATH IS A MOVED DOMAIN, NOT AN OUTAGE** — a genuine outage usually still answers
something, so **look for a sibling domain before recording a third refusal**.
**A DOI THAT 403s IS USUALLY OPEN ONE HOST OVER**, resolved with `search?query=DOI:"…"&resultType=core`
at Europe PMC — **a guessed PMCID returns a different paper** — and **retest a host with `curl -L` and a
browser user-agent before trusting a WebFetch refusal**: WebFetch will not follow a cross-host redirect, so
it reports as unreachable an article curl completes the cookie handshake for and serves whole.
**WHEN A SOURCE'S CONTENT ARRIVES WITHOUT ITS METADATA, LOOK THE METADATA UP, AND NEVER COMPOSE A CITATION
FROM WHAT THE PROSE SOUNDED LIKE** — a fabricated author was caught in draft, and nothing else in the
process would have caught it: the URL resolves, the claims are real, the marker rules pass, and
`gloss-source-audit.js` counts citations rather than checking them. **A CURL IS NOT A CITATION CHECK
EITHER — it checks the URL and nothing else**; read a source's own metadata page (the Stanford
Encyclopedia states its preferred citation at
`plato.stanford.edu/cgi-bin/encyclopedia/archinfo.cgi?entry=<slug>`) rather than composing an edition from
a "substantive revision" date or a browse label.
**A SOURCE REUSED FROM `.claude/sources-register.md` IS REUSED FOR THE CLAIM THE REGISTER RECORDS; A NEW
CLAIM NEEDS A RE-READ** — all three wrong markers the pass produced were a registered source stretched to
a new claim. **And open a source whose title reads as a refutation before citing it.**
**BEFORE ADDING A SYNONYM ALIAS, ASK WHETHER THE TWO NAMES BELONG TO THE SAME SCHEME** (the Later Stone Age
is Africa's division and not the Upper Palaeolithic), and note that **`add-glossary.js` clears an alias
list only when the `aliases` key is PRESENT** — omit it on an update and the old list stands, so two terms
end up claiming the same surfaces. **When a term is the only one in the glossary for its subject area,
check whether it is being made to carry the whole subject**; the fix is a sibling term, not a correction.
A term whose prose is corrected used to need an `add-lang.js` run per language in the same batch, since
`add-sources.js` writes only the ENGLISH description; **that is gone with the translations (Sep 2026)**.
What still holds is that **a correction does not travel between surfaces or between SIBLING TERMS** — when a card is corrected, grep the glossary for the figure, on the day.
**Do not paper over the rest by attaching plausible-looking citations to existing prose** — a citation that was
not the actual source of a sentence is worse than no citation, because it invites a reader to trust a page number
nobody checked. The honest routes are the ones the pass follows: open every work before citing it, re-derive the
passage from it, and correct the prose where the source does not bear it out.

**Splicing footnote markers into the translations** — `node .claude/split-abstract.js <cardId …>` splits a
card's abstract into its 2 blocks of 5 sentences in all ten languages and reports whether each one runs 5+5
and round-trips byte for byte. **Run it before placing markers by sentence index**: a language that splits
differently maps the markers onto the wrong claims and nothing downstream notices. It carries every guard
the batches have turned up — decimals, the era abbreviations in five languages (incl. Russian `н. э.`,
which needs no `\b` since JS's is ASCII-only), initials — **runs of them AND lone ones**, the lone case
added in batch G5 after "the archaeologist **V.** Gordon Childe" split a glossary term in half in English and
five translations, with a matching Arabic clause since Arabic has no case to test for — a day-ordinal before a
month name, a bare ordinal
before `Jahrhundert`, the CJK full stop, and **markers already placed by an earlier batch** (the marker sits
between the full stop and the following space, and in zh/ja with no space at all — without that guard a
top-up batch sees one enormous sentence, or splits every marker off as its own).
**A SENTENCE MAY CLOSE ON A QUOTATION** — the terminator sits inside the quotation marks, so the
splitter allows a closing quote between the full stop and the space, and a `hold` refuses the split
where that quote is followed by a LOWERCASE word, a quotation INSIDE a sentence being the same shape.
**Do not simplify either clause**; the second is the one that matters.
**📖 `docs/glossary-citation-plan.md` — READ BEFORE CHANGING `split-abstract.js`'s SENTENCE RULES.**

**Backfilling a site language — THE TOOL IS RETIRED AND REFUSES (Sep 2026, on request).**
`node .claude/add-lang.js` used to be how one site language was added to content that already existed,
writing five targets at once: `i18n/ui-<lang>.js`, `i18n/games-<lang>.js`, `i18n/places-<lang>.js`,
`i18n/gloss-<lang>.js` and the per-card and per-node `i18n` blocks in `data.js`. **Every one of those is
now deleted.** The tool prints why and exits 1.

**IT IS A REFUSAL RATHER THAN A DELETED FILE, and that is the point.** Its writers call
`fs.mkdirSync(DIR, { recursive: true })`, so running it would not have failed — it would have silently
recreated the `i18n/` directory and left one language's files that nothing loads and nothing checks,
which the next session reads as evidence the removal was reverted. `test-i18n-lang.js` asserts the
directory is gone, so such a run would now be caught; refusing says so at the moment somebody reaches
for the tool rather than at the next CI run.

**What a revival actually needs**, now that no table survives behind any of the nine languages:
regenerate the chrome, games and places families per language **before** `MULTILANG` moves in app.js;
re-register the bundles (`langBundle` is deleted, `loadLangData` and `gamesI18nPending` are stubs kept
as the named seams); re-add the three ingest hooks; and regenerate the card and glossary translations
from nothing, there being no partial state to top up. It is a regeneration, not a flag flip.

## Generating timeline eras (historical globe maps)

The Atlas globe has a timeline (1000 BCE → present). The present year always shows the present-day map
(`world.js`); past years can show a **historical border era** — a snapshot of the world's political
borders, built from **curated historical GeoJSON**. **A past era keeps the present-day land, coastline,
lakes, rivers and mountains** (from `world.js`/`lakes.js`/`rivers.js`/`ranges.js`/`forests.js`, at full
resolution and exact position) and changes **only the political borders on land**. Each era territory
carries a per-ring `c` bitmask (built by `build-era.js`) marking which edges are *coastal* vs *interior*;
the render strokes **only the interior land borders** and draws the coast from the exact present-day
coastline (`coastEdges()` — the GEO edges not shared between two countries), so the era's own lower-res
coastline never shows.

**`build-era.js` is topology-preserving**: it quantizes every vertex to a shared grid so a border shared
by two countries stays *bit-identical* in both rings (drawn twice it overlaps exactly instead of
doubling), classifies each edge interior-vs-coast *topologically* (interior ⇔ its reverse edge exists in
another territory), with a **`landAcross` fallback** for NON-tiling sources: an unshared edge is still a
LAND border if another territory lies ~0.06° across it. It thins with a local cyclic collinear test that
keeps junctions so shared edges stay matched. **The old per-ring Douglas–Peucker diverged shared borders
into double borders and stray artifacts; do not reintroduce it.**

**Region SUPPLEMENT** (`SUPPLEMENT` map): some snapshots are sparsely *digitized* in a region — gaps, not
real history — so the era is filled there from a complete neighbouring snapshot, keeping its own data
everywhere else. **Region membership is a fraction-of-the-feature test (`SUP_MIN`, 80% of a feature's
vertices), NEVER a centroid** — a state straddling the region's edge has a centre of mass that says
nothing about where its land is, and the centroid rule silently DELETED whole empires from a map.
**A rebuild also carries the era's `id`, label, researched period `cities` and per-territory `.mother`
across from the era it replaces** (mothers travel by territory name; a territory the rebuild introduces
falls back to being its own mother and is listed in the build output to be checked by eye) — without
that, re-running a year silently discards the capitals and the empire-grouping classification. `RENAME`
keeps a source name the site has standardised elsewhere ("Manchu Empire" → "Qing dynasty", which is how
`countries.js` is keyed).

**It also cleans the source first** (`removeOverlaps`): some snapshots ship STALE / ANACHRONISTIC /
DUPLICATE features that *overlap* the correct territories, and overlapping polygons render as **double
borders + desert strays**. It drops unnamed features, then greedily drops whichever remaining feature is
≥60% contained inside a *single* other feature — a real base territory is never mostly inside one
neighbour, and a valid enclave with a proper hole is kept. **No cleaner external source was adopted**:
CShapes isn't topology-clean and OHM is too sparse, and the artifacts were source data-quality errors,
fixable in place.

**It also WELDS coast-junctions to the present-day coastline** (step 4.6), or an interior border meeting
the sea terminates at the era's OWN shore and floats off the drawn coast. Each junction vertex is snapped
onto the nearest present-day coast vertex within **EPS=0.6°**, shared junctions snapping by quantized key
so both neighbours move identically and the shared interior edge stays bit-identical. **Residual
far-floats are LEFT as-is** — borders through lakes, a sea that has since dried, and genuine
1900-vs-today coastline divergence — and **EPS must not be widened much: a 1°+ snap can yank a border
onto the WRONG coast**, which is worse than a float.

**Each era uses ONE geometry source — never a mix** (mixing world.js and the era source for one border
draws two slightly offset lines; do not reintroduce a render-time overlay that draws both).
`build-era.js` classifies each snapshot: a **merger-only** era (differs from today only by merged or
split countries, on a sampling consistency check ≥97%) is stored as just `groups`
{ presentCountryName: groupName } with **no geometry**, and the renderer reuses `world.js`'s own high-res
geometry, so unchanged borders are pixel-identical to the present-day map; an era with genuinely **moved**
borders keeps its own topology-preserving `geo`. At render time `histTerr()` returns, for a groups era,
`synthGroups(era)` (cached by era.id): it groups the GEO countries by `groups[name]` and per ring edge
writes a 3-state mask — **'0' inter-group** (reverse owned via `worldEdgeOwners()` by a country in a
different group → drawn bold at full res), **'2' intra-group** (a sub-country border, e.g. a Soviet
republic inside the USSR → drawn light, `globalAlpha 0.5`, `lineWidth ≈ bw*0.62`), **'1' coast** (skipped,
`coastEdges()` draws it). Geo eras have no '2'; editor-drawn territories have no mask and stroke their
full outline. **An intra-group '2' edge is downgraded to '1' when either side is an entity that did not
exist yet in the era's year** (`ENTITY_SINCE`: Baikonur 1994, S. Sudan 2011, Kosovo 2008, Timor-Leste
2002, Eritrea 1993, N. Cyprus 1983; disputed and military zones = `1e4` = never), the *external* border
still drawing as '0'. `countryAt` / `paintFill` / the click popup all read `histTerr()` and hit-test the
whole group territory, so single-click selects the union and double-click drills to the sub-country.
Editing a groups era (`enterMapEdit`) **materializes** it to deep-copied `geo` first.

A past era's **territories are clickable/selectable** exactly like present-day countries. Every legend
layer shows at **ALL zoom levels** (`updateLegendVisibility` applies no per-layer min-zoom gate).
**Capitals (`citiesToggle`) and Borders (`bordersToggle`) are separate legend layers in EVERY year** —
every era ships period capitals, so `citiesToggle` is not in `PRESENT_ONLY` and gates `drawEraCities` on
historical eras too. **Country names (`countryToggle`) also draw in every era**: `drawEraNames` labels the
era territories, with anchors computed once per era by `eraLabelAnchors` (largest-ring lon-unwrapped
centroid, nudged inside concave shapes), sized by territory area, de-collided big-first, long names
wrapped to two lines, and era capital labels yielding to them via `countryLabelRects`. Only major cities
(`majorToggle`) remains present-day-only, and its legend row is **dimmed and disabled** (`.legend-na`)
rather than hidden. The **"Divisions" (admin-1 borders, `drawAdmin`) and "Division capitals" layers were
removed** — `adminOn`/`divCapsOn` default `false` with no way to enable them, so `drawAdmin` and the
division-capital city tier are inert dead code.

- **Data:** `window.TIMELINE = [ { id, year, n:label, EITHER groups:{presentCountryName:eraTerritoryName} OR geo:[ { n, p:[rings], c:[coastal-bitmask/ring] } ], cities:[ { n, lon, lat, cap } ] } ]`
  in `timeline.js`. A **merger-only** era carries `groups` (tiny — geometry comes from `world.js`); others
  carry `geo` territories — `world.js`-shaped polygons (even-odd rings) with `c` marking coastal edges.
  `cities` are the era's own capitals and cities (`cap:true` = a capital), drawn at that era's year by
  `drawEraCities`, which calls the **same `drawPin`** as the present-day map so the dots look identical;
  labels show once zoomed past `CAP_Z`, **sized exactly like the present-day map**
  (`clamp(10+(zoom−2)·1.1, 10, 13.5)`, weight 600 — **`ctx.font` MUST include a px size**, not just the
  family, or the browser ignores it and the labels render tiny). **Every shipped era carries
  COMPREHENSIVE period-accurate capitals**, with PERIOD names and capital relocations correct for the year
  (St. Petersburg→Moscow in 1918, Constantinople→Ankara in 1923, Calcutta→Delhi→New Delhi). Added by
  `.claude/add-era-cities.js <capitals.json>` (matches eras by year, sets `cities`, keeps any non-capital
  cities, re-parses to confirm valid JS). An era applies from its `year` until the next era's (a step
  function). The timeline only **stops on map-years** — each era's `year` plus the present: dragging or
  clicking the rail snaps to the nearest map-year, and the chevrons and arrow keys step between adjacent
  map-years (`mapYears` / `snapYear` / `stepYear`). Small rail ticks (`.tl-mark`, drawn by
  `renderMapYearMarks`) mark the stops.
  Shipped eras: **1500, 1600, 1700, 1800, 1900, 1920, 1938, 1960, 1994, 2000, 2010, 2015, 2020** (+ the
  present-day map). **The dataset's latest snapshot is 2010**, so a requested year lands on the nearest
  snapshot and is stored at that snapshot's real year; 1500–1938 are `geo`, 1960/1994/2000/2010 are
  merger-only `groups`, and **2015 and 2020 carry empty `groups: {}`** — which `synthGroups` renders as
  the full present-day map — plus 2010's capitals and Juba.
- **Primary method — `node .claude/build-era.js <year> [label]`** (**use this when the user wants a
  year**): fetches accurate world borders for the nearest available snapshot from the
  *historical-basemaps* GeoJSON dataset (https://github.com/aourednik/historical-basemaps, CC-BY-SA 4.0;
  ~53 snapshots 123000 BCE → 2010), topology-preservingly simplifies (grid-quantize + topological
  interior/coast classification, **NOT per-ring Douglas–Peucker**), and writes `timeline.js`. Already
  accurate lon/lat — no tracing, no projection guessing. Re-running a snapshot replaces it; eras carry
  `src:"historical-basemaps"`. (Needs a build-time network fetch.)
  Era rings are stored **closed** (first vertex == last) so the per-ring `c` mask and the globe's
  `i+1 < ring.length` border stroke both cover every edge *including* the closing one — **don't
  reintroduce open rings**, a missing closing edge leaving 1-segment gaps in landlocked outlines.
  **Gotcha:** if an era was ever opened in the in-app editor, a copy is persisted to `localStorage`
  `ADMIN_EDITS.timeline` and **shadows the rebuilt `timeline.js` at startup** — clear that overlay key
  (or re-import the era in the editor) to see a fresh `build-era.js` run.
- **The in-app editor — Edit → Timeline → "Open globe editor"** (sets `atlasEditEraId`; the Atlas enters
  edit mode for that era). Enter a year (existing or new) and edit on the globe via a toolbar
  (`#mapEditBar`). Tools: **Select** (tap a territory/place to select; **drag a vertex** to reshape; drag a
  place to move; **Delete** the selected territory/place), **Draw** (tap to drop vertices → **Finish
  polygon** → name it), **City** / **Capital** (tap to place + name). Edits mutate the era in
  `window.TIMELINE`, bump `mapEditRev` (invalidates the render cache via `viewKey`) and persist to the
  overlay; **Done** returns to the editor. Drawn territories carry no `c` mask, so their full outline is
  stroked. (The old PNG image-tracer was removed; `traceMapToGeo` remains in `app.js` but is unused. Not
  yet in the editor: inserting/deleting individual vertices — move existing ones or redraw.)
- **Seeding accurate borders:** `build-era.js` (above) imports real historical borders for a year; open the
  result in the globe editor to clean it up, reshape, or add capitals/cities.
- In-app eras live in `ADMIN_EDITS.timeline` until **Save to project** writes `timeline.js`. Verify on the
  globe at the era's year (no console errors).
- **📖 `docs/atlas.md` — READ BEFORE BUILDING OR REBUILDING AN ERA.** Besides the render path it now
  carries this section's own account, moved out of here: the centroid test that silently deleted the
  Ottoman Empire and Greece from the 1900 map, what `world_1900` actually digitizes in Africa and what
  the supplement bought, the 1938 snapshot's stale and duplicate features by name, the coast-weld's
  before-and-after counts and the residual far-floats it deliberately leaves, and the consistency figures
  that decide whether a snapshot is stored as `groups` or as `geo`.


## Testing

- **CI RUNS ON EVERY PUSH** (`.github/workflows/checks.yml`, Aug 2026). Two jobs, deliberately split.
  **`fast`** is the GATE and must stay green: `node --check` over every root `.js` and every
  `.claude/*.js`, then the eight no-browser suites (`test-card-plans`, `test-daily-quote`,
  `test-date-line`, `test-difficulty`, `test-discovery`, `test-scheduler`, `test-streak-chest`,
  `test-tense-notes`) and the
  three checkers (`check-docs`, `check-questions`, `check-style`). Seconds, no install, no network.
  **`browser`** runs the Playwright suites, since Oct 2026 as a matrix of shards (three at first, four since 2026-10-19, SIX since 2026-12-05 — the suites had grown to ~131 predicted minutes and four shards were 34 min each, over the cap; `.claude/ci-shards.js` plans them from each suite's
  measured duration, so the 75-minute single job is four of at most 28 minutes with their install, and `ci-shards.js --check` in `fast` fails when a suite is in no shard or the
  heaviest is predicted over `SHARD_CAP_MIN` = 28). **Why four (2026-10-19):** nine browser suites were added in a day (land-changes alone is about six minutes) and the plan was re-measured
  piecemeal; the three-shard plan predicted 35.5 minutes for its heaviest shard, over its own 35-minute cap, and shard 3 of run 3785 ran to the job's 40-minute ceiling. The suites sum to about 107
  minutes, so four shards of 26.7 is the smallest count that fits 28 with the install (three could not fit under 37). **Cost per push:** the suites' own minutes are the same; the fourth shard pays one
  more checkout and Playwright install (about a minute), so a push costs about one runner-minute more. **Re-measure** the `MEASURED` rows from
  the `PASS <suite> (Ns)` lines of the latest full runs when a suite is added or changes by a minute, and never from a single run (a runner varies by 30 % on the same suite: atlas-windows ran 236 s and 368 s on the same code). It
  `needs: fast`, because if the cheap job is red the answer is already known. A red suite fails its shard AND the run (the job's `continue-on-error`
  of Aug 2026 went, on request) and is named by `::error` annotations and the shard's summary table. `check-sizes` runs
  `continue-on-error`, deliberately: a size is not a failure, and the point of it there is that the eager
  path's real weight lands in every run's log — which is the one thing prose in this file could not
  manage to stay honest about.
  **Playwright is installed into `$RUNNER_TEMP` and reached through `NODE_PATH`**, never into the repo:
  the zero-dependency rule is about what the SITE ships, and this is the same way the Testing bullets
  below say to run them locally, so CI and a developer's machine run the suites identically.
  **The shards are built from `grep -l playwright .claude/test-*.js`** (`ci-shards.js` scans the directory) rather than a list, so a suite
  added later is picked up with nobody remembering this (it weighs 120 s in the plan until its measured row is added), and each shard runs ALL of its suites before failing, so one
  broken suite does not hide the state of the others.

- Fastest check: open `index.html` in a browser and watch the console for errors. The app uses
  `localStorage`, which works from `file://` in Chrome.
- After editing JS, run `node --check app.js` to catch syntax errors before reloading.
- For automated checks, Playwright + headless Chromium works well (navigate via `location.hash`,
  screenshot pages, assert zero console errors). Loading `data.js` / `glossary.js` / `world.js`
  under Node requires setting `global.window = {}` first.
- Put any Unicode (Chinese text) used in a test script into a file — don't pass it inline via
  `node -e`.
- **58 committed regression tests** (in `.claude/`, not loaded by the site — the count excludes
  `test-noise.js`, which is a shared console-noise filter rather than a suite): most drive a real browser with
  Playwright; `test-card-plans.js`, `test-daily-quote.js`, `test-date-line.js`, `test-difficulty.js`,
  `test-discovery.js`, `test-panels.js`, `test-scheduler.js`, `test-streak-chest.js` and `test-tense-notes.js` are plain Node with
  no dependencies at all (`test-card-types.js` is half and half — its XP, CSS-scoper and template-engine assertions need
  no browser). **Neither number is one to keep in your head — count them**: `ls .claude/test-*.js | wc -l`
  for the total and `grep -L playwright .claude/test-*.js` for the split. The headline had drifted TWO
  behind by 2026-08-10, having been corrected once already for the same reason, so the bullet list below is
  the thing to trust; two files are described in prose elsewhere rather than listed here
  (`test-speak.js`, `test-subdecks.js`).
  Each slices what it tests out of the real `app.js`/`_headers` by text, so they can't drift from what ships.
  **Gotcha when writing more of them:** `page.goto()` to a URL that differs only in the `#fragment` is a
  same-document navigation — the app keeps running and its module state survives. Use `page.reload()` when
  a test means "start fresh", or navigate through the UI. Several early failures were this, not real bugs.
  **And close any IndexedDB connection the test itself opens** — an idle one blocks the app's own open after a
  reload, which silently pushes it onto the localStorage fallback, and the test then goes looking for a deck in
  the store the app has just stopped using (`test-card-types.js` learned this the hard way).
  · `node .claude/test-deck-trust.js` — **the sanitizer revision stamp** (9 assertions), which is what
    lets boot skip re-cleaning a deck it has already cleaned. **Re-run after touching `SANITIZE_REV` /
    `uDeckNormalize` / `uDeckIndexRecord` / `communityBoot`, or any `sanitize*` function.**
  · `node .claude/test-deck-lazy.js` — **the split store** (27 assertions, Aug 2026): a deck's cards live
    one record per note and are loaded when needed, and EVERY failure that change can produce is
    invisible from the outside, which is why this is a file of its own. **Re-run after touching
    `cdbPutDeck` / `cdbGetNotes` / `cdbAllNotes` / `uDeckIndexRecord` / `uNoteRecord` / `uDeckRecordFull`
    / `uNoteIndexEntry` / `uIndexSanitize` / `uNoteStub` / `uDeckMount` / `uDeckSave` / `uCardTouched` /
    `uWarm` / `uWarmDeck` / `uAdoptNotes` / `communityBoot`'s migration, or the loading placards in
    `PAGES.study` / `PAGES.studio` / `PAGES.browse`.**
  · `node .claude/test-sanitize.js` — 48 XSS vectors through `sanitizeHTML()`, each one also injected
    into a live DOM to confirm nothing executes. **Re-run after touching `SANITIZE_*` or `sanitizeUrl`.**
  · `node .claude/test-csp.js` — serves the site with the real `_headers` CSP and walks every route,
    failing on any violation. **Re-run after changing `_headers`, or adding an inline script/`eval`.**
  · `node .claude/test-community.js` — 40 assertions end-to-end: write a deck in the Studio, reload,
    study it, export, import, delete; plus that a hostile deck file executes nothing, and that community
    content never reaches `CARD_DATA` / the tree / the glossary / the admin overlay / the daily games.
    Re-run after touching the `COMMUNITY DECKS` module or the Studio** — including the ownership register
    (`uDeckOwned` / `uDeckClaim` / `deckOwnBackfill`): its "deck survives a reload" is the only assertion
    on the shelf that can see a deck that mounts from nothing, and it is what caught `uDeckCreate` not
    claiming the deck it had just created.
  · `node .claude/test-admin-editor.js` — the curated-content editor: open a card, type, confirm the
    overlay records it, revert, the HTML source box, and gloss popups. **Re-run after touching
    `liveCardEditorHTML` / `wireLiveCardEditor`** — that surface is shared with the Studio.
    **AND IT HOLDS `/rest/v1/**` OPEN, BECAUSE A SUITE THAT READS THE LIVE ACCOUNT DATABASE HAS A
    DIFFERENT VERDICT ON EVERY MACHINE** (Sep 2026, after it ran green in the sandbox and red on CI
    for weeks). Its Dashboard check asserts the People panel draws NO tiles signed out — and the
    reasoning behind that was wrong: `user_decks`, `deck_installs`, `deck_ratings`, `feedback` and
    `deck_reports` are PUBLICLY readable, so a machine that can reach Supabase gets seven real tiles,
    which is the panel working. It passed here only because egress to supabase.co fails. Holding the
    route open makes "before the database has answered" a state the fixture CREATES, and takes the
    live `content_overrides` overlay — which rides the same path and can add, edit or retire cards —
    out of a run that compares card counts. **Reach for the same route in any suite whose figures come
    off the shipped files.**
  · `node .claude/test-publish.js` — 145 assertions across seven browser sessions (an author, a reader, an
    admin, and four more DEVICES of that reader's) driving publish → browse → install → update → report
    → hide → rate → staff-pick → fork → export → delete → sync. **ITS LAST SESSION IS HELD IN THE WINDOW
    THE FIX ABOVE IS ABOUT**: its card fetch answers 503, so the install cannot complete and the pending
    row stays observable — and the assertion that matters presses a `+` on the Collections page and reads
    `S.active` back, since the loss only happens when something REWRITES that list. **Re-run after
    touching the publishing
    functions, `communitySyncInstalls` / `communitySyncSoon` / `communityFetchDeckById` /
    `sharedPendingMap` / `sharedPendingSet` / `sharedPendingForget` / `entryPending` / `[data-shareddl]` /
    `localIdForRemote` / `uDeckInstall` / `uDeckUninstall`, `uDeckDelete` / `uDeckRemoteDelete` /
    `confirmDeleteDeck` / `myRemoteDecksLoad` / `orphanSectionHTML` / `uDeckSetColor` /
    `colorColumnMissing`, the shared-decks table on the Collections page (`COMMUNITY_COLS` /
    `sharedDecksHTML` / `wireSharedDecks`), or `.claude/supabase-schema.sql` — and keep the mock in step
    with the policies, since it is only a stand-in for them, never a proof that the real RLS is right.**
  · `node .claude/test-deck-glossary.js` — 22 assertions on per-deck glossaries: the `glossMode`s, the
    popup, and above all **isolation** (a curated card never links a deck's term; a second deck never
    sees the first's), plus a hostile glossary in an imported deck. **Re-run after touching
    `glossSourcesFor` / `buildGlossIndex` / `uGlossSanitize`.**
  · `node .claude/test-i18n-lang.js` — **21 assertions**, in two halves. First the **English-only gate**,
    on the real app.js: **Re-run after touching `MULTILANG` / `langBundle` / `loadLangData` /
    `DATA_BUNDLES`, after adding a language, or after anything that writes card or glossary content.**
  · `node .claude/test-account-switch.js` — assertions on switching accounts on one device, and on
    CREATING one, against an in-memory mock of the Supabase auth + progress endpoints. Its **sections 7
    and 8 are ACCOUNT CREATION** and its **section 6 is the RECONCILE** — that an edit made while the
    progress pull is still in flight is not overwritten, that an IDLE device still adopts another
    device's write, and that a boot which is genuinely in sync sends **no push at all**. **Re-run after
    touching `supaAfterSignIn` / `supaSignOut` / `supaBoot` / `_supaOwner` / `PROGRESS_FIELDS`, or any of
    `supaSignIn` / `supaEmailForUsername` / `supaSwitchTo` / `supaRemember` / `supaForget` /
    `supaSetEmail` / `supaSetUsername` / `authThrewMsg` / `SUPA_ACCTS_KEY`, the auth forms' `busy` / `msg`
    helpers, or `supaBoot`'s reconcile, `progressBlob` / `extractProgress` / `applyProgress` /
    `_supaLastSent` / `supaPull` / `supaPush`.**
  · `node .claude/test-video.js` — 100 assertions on card + glossary videos **and the fullscreen
    viewer's gestures**, above all that every accepted link shape resolves to the embed this code builds
    and **every other URL resolves to no player at all** — the check that keeps an `<iframe src>` off
    untrusted input. **Re-run after touching `videoSource` / `cardVideoHTML` / `openMediaViewer` /
    `retireOther*Media` / the delegated `error` listener / `.media-dead` / the media panel, or the
    `media-src`/`frame-src` CSP.**
  · `node .claude/test-gloss-image.js` — 44 assertions on glossary images: the popup floats one to the
    top-right within a 150px × half-the-popup box — the LIMITS, not the shape — shown whole rather than
    cropped, it opens the SHARED fullscreen viewer, that viewer stacks above the popup, the editor
    overlay survives a reload, and a deck term’s `javascript:` src is dropped on ingest. **Re-run after
    touching `glossImage` / `renderGlossImage` / `setGlossImageEdit` / `uGlossSetImage`, or any z-index
    in the gloss/viewer stack.**
  · `node .claude/test-media-source.js` — 36 assertions on the media source gate: that an uncredited URL
    really is **absent from the store** rather than merely marked, that it is still shown to the author
    and flagged, that leaving the URL field asks for the source, that an answer commits the whole object
    at once, and that clearing the source takes the picture back out — on all four surfaces. **Re-run
    after touching `wireMediaSource` / `askMediaSource` or any media panel's wiring.**
  · `node .claude/test-feedback.js` — 51 assertions on reader feedback: the About-page form (a message
    that reaches the row with its line breaks intact and its markup gone, the device-local cooldown, and
    that **the sender never supplies a triage status** — the client half of what the column guard
    enforces) and the Edit-page queue (the filters, that **no two statuses paint the same row edge**, the
    toggling swatches, the private note, the two-step delete, and that a session saved on the retired
    Accounts tab opens on Cards). **Re-run after touching the feedback functions, the queue, or the `7)
    FEEDBACK` schema block.**
  · `node .claude/test-sources.js` — 81 assertions on source footnotes, on all three surfaces. **Re-run
    after touching the `SOURCE FOOTNOTES` block, `wireFootnotes` / `sourcesHTML` / `normSources` /
    `linkifySrcItem` / `replaceInSrcText`, the `.src-access` styles, the editors' sources boxes, the
    community store's record shape, or the `fn` / `data-fn` sanitizer allowlists.**
  · `node .claude/test-layout.js` — 345 assertions on **the shell**: the rules that break silently
    because nothing throws when a layout is wrong. **ITS FIXTURE MUST DISMISS EVERY FIRST-VISIT OVERLAY
    AND LAND ON THE TAB IT MEANS TO MEASURE** — when a feature gains a first-run card or a new default
    tab, the fixtures are part of the change. **Re-run after touching `.tabbar` / `--tabbar-h` /
    `--timebar-h` / `layoutTicks` / the Atlas chrome's media queries / `.settings` / `.auth-split` / the
    coming-soon rows / `.home-collections` / `.games-sec` / `.home-about` /
    `gameSub` / `pileCounts` / `adProg` / `.active-deck` / `gbWireResize` / `.gb-fold` /
    `body.gb-compact` / `.brand` / `homeBrandHTML` / `.home-brand` / `wirePageSwipe` / `SWIPE_ORDER` / `makePageGhost` / `clipStageFor` / the
    `.page-next`/`.page-prev` keyframes / `applyTheme`'s `data-fs` / `var(--fs)` / `.fs-slide` /
    `#fsRange` / `MULTILANG` / `ensureWBTools` / `.wb-pick` / the `.wb-toggle` click handler /
    `wbDefaultPos` / `wbGoHome` / `wbStopHome` / `.wb-homing` / `.tab .tab-label` / the ink layer's
    pass-through / `GB_FOLD_EASE` / `flipHeight` / `.gk` / `.ghb-keys` / the `*-mode` list on
    `.admin-list-items` / `cpResize` / `cpContentNeedH` / `cpColsContentH` / `cpRoomH` / `cpMaxH` /
    `.cp-titlemain` / `lockHeight` / `atlasTab` / `MARKER_TOUR_KEY` / the `.wb-panel` row markup, or
    after adding an overlay to `document.body`.**
  · `node .claude/test-discovery.js` — 22 assertions on the counting behind the discovery chips and the
    "Beyond the cards" meters, run against the **real** `world.js` / `timeline.js` / `glossary.js` —
    including that **`SEEN_CAP` still clears the shipped universe with room to spare**, since every geo
    era grows it and a prune would make a completion count go backwards. Re-run after touching `markSeen`
    / `SEEN_CAP` / the `*SeenCount` helpers, **and after adding a timeline era or a batch of glossary
    terms** — the sizing, not just the logic, is what it guards.
  · `node .claude/test-a11y.js` — the accessibility floor (Aug 2026), and every one of its three passes
    covers something that fails SILENTLY. **Re-run after touching a control's markup, `body.hc`, or any
    theme's colour tokens.**
  · `node .claude/test-card-plans.js` — 463 assertions on **the join between the card plans and
    `data.js`**, which is what makes "generate the next `<collection>` card" work. **Re-run after editing
    a plan, after changing a tree in `data.js`, and after adding a collection.**
  · `node .claude/test-daily-quote.js` — 7 assertions on the home page's daily-quote running order: it
    simulates 400 days off the real `QUOTE_ORDER` and checks every seven-day window in them, so a repeat
    two days running or a third appearance inside a week fails here rather than on the live page.
    **Re-run after adding or removing quotes** (a fifth Confucius line tightens the pool) as well as
    after touching `quoteRunningOrder` — the rule is a property of the ARRANGEMENT, so it breaks
    silently.
  · `node .claude/test-streak-chest.js` — 34 assertions on the weekly streak chest (Aug 2026; the press
    since Oct 2026). **Re-run after touching `bumpStreak` / `owedStreakChests` / `claimStreakChest` /
    `maybeStreakChest` / `streakChestProgress` / `STREAK_CHEST_EVERY` / `S.streak`.**
  · `node .claude/test-scheduler.js` — 136 assertions on **the schedule itself**, which is the thing a
    study site is most worth getting right and the thing that fails most silently: a wrong interval is
    still a number on a button, and a card that graduates a step early looks exactly like a card being
    studied. **Re-run after touching anything named `sched*`, `SCHED`, `fmtInterval`, or the load map
    (`loadMapNow` / `easyDays` / `LOAD_AVOID` / `LOAD_NEAR`)**
  · `node .claude/test-cards.js` — **flags, Set due date, Forget and the card browser** (114 assertions,
    Aug 2026), in two halves for the reason `test-card-types.js` is. **Re-run after touching
    `schedSetDue` / `schedForget` / `parseSetDue` / `browseTokens` / `browseTerm` / `browsePredicate` /
    `browseRowData` / `BROWSE_COLS` / `PAGES.browse` / `openFlagSheet` / `openSetDueSheet` /
    `openForgetSheet` / `openCardInfo` / `cardFlag` / `setCardFlag` / `S.flags`, or the account page's
    and the deck sheet's entries.**
  · `node .claude/test-revlog.js` — 58 assertions on **the per-review log**, Card info and the
    Answer-buttons card (Aug 2026), and every one of them is for a silent failure: a log that stops being
    written throws nothing and looks exactly like a reader who has not studied, and a duration that stops
    being measured leaves a card of dashes that reads as a reader who answers instantly. **Re-run after
    touching `logReviewEntry` / `revRead` / `revForCard` / `revWindow` / `grade()`'s logging / `shownAt`
    / `undoRevRow` / `openCardInfo` / `answerButtonsHTML`.**
  · `node .claude/test-date-line.js` — 15 assertions on the card date line, run against the real
    `data.js`: that every shipped `answerDate` is still a LIST OF DATES and not the paragraph it replaced,
    that the limits in `date-line.js` still describe a glance, that every card stating a date still yields
    a sort year from it, and that **no card naming a deep date sorts by the year it was dug up**. **Its
    section 4 is the date line read by a THIRD consumer** — the personal atlas draws a polity's authored
    `area` in the years its date line names, and BOTH ends of that span bind, so a line yielding a SINGLE
    year draws the shape in one year and in no other, which looks like nothing at all from every other
    angle; it reads `MINE_POLITY` OUT of app.js rather than restating it. Re-run after touching
    `cardYears` / `date-line.js`, **and after any batch of date lines** — the field is edited card by card
    and grew into a paragraph the same way.
  · `node .claude/test-review-decks.js` — the daily review's decks and the study session that comes out
    of them. **Re-run after touching `reviewQueue` / `reviewLimits` / `REVIEW_ENTRY` /
    `deckLimits` / `globalLimits` / `mixPiles` / `orderPile` / `DECK_ORDERS` / `deckOrderMode` /
    `setDeckOrderMode` / `sortByDifficulty` / `refillAfterSuspend` / `UNDO_GUARD_MS` / `studyHold` /
    `clearStudySession` / `clearDeckLimits` / `deckDoneToday` / `entryPiles` / `openDeckMenu` /
    `openDeckLimits` / `addActive` / `maxActiveDecks` / `STUDY_KEY` / `qIdx` / `S.deckOrder` /
    `orderedIds` / `setupDeckDrag` /
    `setEntryTitle` / `adOwnTitle` / `rowTitle` / `adDay` / `doneMarkHTML` / `--dk-accent` /
    `.dk-done` / `.dk-won` / `.dk-grip` /
    `S.deckGroups` / `S.deckNest` / `groupCreate` / `groupDelete` /
    `setNestParent` / `nestChildren` / `openDeckSched` / `setDeckSched` / `setDeckRetention` /
    `setDeckFsrsParams` / `schedModeOf` / `deckSchedCfg` / `cardEntryId` / `schedCfgFor` / `revFetchAll`
    / `fsrsSequences` / `defaultState().settings.newPerDay` / `buildChallengeQuestions`, `buildSession`'s
    per-deck allowances, or anything named `sched*` or `fsrs*`.**
  · `node .claude/test-card-locator.js` — **what a locator draws, and what SHAPE it draws it in** (14
    assertions). The marks are on a canvas, so the honest test is a PIXEL COUNT; its second section
    measures the SHAPE of the ink, since a river card that has quietly gone back to a dot draws a
    perfectly good map; and its third **measures the RIVERS BY TAKING THEM AWAY** — read the pixels, empty
    `window.RIVERS`, redraw the same view, read them again — because a "before the bundle lands" reading
    measures nothing and **the previous form of that check passed for the wrong reason**. Its fifth
    section asks the same question of the RUSSIA frame's hi-res coast — fetched, ingested, and changing
    the canvas when it is taken away, on the view the card opens at — since a bundle that stops arriving
    leaves a perfectly good map drawn on world.js and nothing says so. **Re-run after
    touching `locatorSiblings` / `cardCollectionRoot` / `locOwnTerms` / `LOC_KINDS` / `locPts` /
    `drawSwords` / the extras block in `startCardGlobe`'s `draw()` / `fitTarget`'s extent branch / the idle
    `ensureData("atlas")` beside it / `uCacheBust` / `CMAP_HIRES` / a `coast_*` bundle, and after giving a
    card a locator `kind`.**
  · `node .claude/test-learning.js` — **the learning-science batch**, and every one of its subjects
    fails SILENTLY. **Its §7 asserts that the difficulty order opens on the deck's easiest card with no pretest first** (the pretest was removed Oct 2026). Sections
    1–5 need no browser. **Re-run after touching anything in the "HOW A READER MEETS A CARD" bullet's own
    list.**
  · `node .claude/test-card-quote.js` — **a card quoting the book it cites** (19 assertions, Aug 2026; the paragraph and Back to card 2026-11-14),
    and every part of it fails silently: a quotation appended after the prose instead of standing between
    the two blocks looks deliberate, one that wraps around the floated illustration looks deliberate, and
    a book address that has stopped honouring its section fragment simply opens the book. **Re-run after
    touching `cardQuote` / `cardQuoteHTML` / `buildBack`'s abstract split / the `.cq-go` listener /
    `PAGES.book`'s `params.n` / the `#book` branches in boot and hashchange / `serializeCardData` /
    `revertCard`, or `add-card.js`'s quote guard.**
  · `node .claude/test-deck-update.js` — **updating a language deck this device already holds**, and
    **fetching its files again when nothing says it is out of date**, the reported faults reproduced.
    **Its second half is the harder case and is what the Redownload row exists for.** Run it for the
    figure rather than quoting one here. **Re-run after touching
    `langDeckFetch` / `langDeckDownload` / `langDeckStale` / `langDeckUpdate` / `entryLangDecks` /
    `uDeckIdOf` / `uDeckNormalize`'s `langRev` / `uDeckIndexRecord` / `UDECK_META_KEYS`, the
    `data-langup` row or button, the sheet's `redownload` row, or `build-lang-decks.js`'s `rev`.**
  · `node .claude/test-panels.js` — **the arithmetic behind the Sep 2026 panels and the map in words**
    (37 assertions, no browser, no dependency): every function is sliced out of the real `app.js` by text
    and the map half runs against the real `us-states.js`. **Its map section is the one that has already
    caught two faults.** **Re-run after touching `slowCards` / `medianOf` / `mapNeighbours` /
    `mapNeighbourCells` / `NBR_MIN_CELLS` / `andList` / `streakLive` / `daysStudied` / `lightMode`, or
    after adding a route.**
  · `node .claude/test-tense-notes.js` — **the conjugation headings' explanations** (15 assertions), no
    browser and no dependency: the table and the marking pass are sliced out of the real `app.js` by text
    and run over every deck in `decks/`. Each check is for a silent failure. **Re-run after touching
    `TENSE_NOTES` / `tenseNote` / `ucMarkTenses` / `openTenseWin` / `cardTypeSideHTML`, or after adding a
    deck whose conjugation table is new.**
  · `node .claude/test-char-network.js` — **tapping a character on a Mandarin card** (12 assertions,
    Sep 2026). Every way it can break is quiet: a missing `data-ucdeck` never opens the panel, an
    unwarmed deck answers "no other words", and an empty result is a REAL answer for some characters —
    so it asserts a count only a warmed deck can reach, and that an empty one says so in words rather
    than showing nothing. **Re-run after touching `openCharWin` / `charNeighbours` / the `.uc-chc`
    listener / `cardTypeSideHTML`'s `data-ucdeck` / the `.charwin` styles.**
  · `node .claude/decks/check-say.js` — **a language card's speaker says what the card shows**: where the
    headword displays ONE article, the spoken field must carry it. It found 3,674 cards that dropped it —
    3,640 French and 34 Italian — and `--fix` repairs them. **A common-gender noun (`il/la complice`,
    three article spans) is exempt and must stay so**: the slash cannot be spoken and picking one gender
    asserts what the card declines to. Report-only, exit 1 on a finding. **Re-run after rebuilding any
    deck, and after touching `say_text` in cils/build_deck.py or the `say` block in delf/build_deck.py.**
  · `node .claude/test-personal-atlas.js` — **the Atlas's second tab** (36 assertions), and every fault
    it guards is silent. The counts are PIXELS, in two colours, with the light land shade COMPUTED from
    the same two CSS variables and formula `readColors` uses rather than sampled. **A BORDER cannot be
    found by colour and is measured as a DIFFERENCE**, on a view zoomed in four presses first — at the
    opening zoom the two renders came back 22 pixels apart, a real difference indistinguishable from
    noise, where zoomed it is 526. **A province's dotted border is asserted through the CLICK LADDER**
    rather than by counting dashes. **Label ink must be ZERO.** **Re-run after touching `atlasTab` /
    `MINE` / `atlasUnlocks` / `mineShapes` / `mineMarks` / `mineAt` / `mineSel` / `drawMineShapes` /
    `drawMineMarks` / `drawMineAreas` / `MINE_POLITY` / `areaBBox` / `mineCoastSkip` / `mineCoastCut` /
    `countryAtLL` / `mineDotRects` / `CP_GLOSS_ARM_MS` / `cpArmGloss` / `cpSetShut` / `landDim` /
    `mineFounded` / `mineDotsShown` / `mineWaterShown` / `dotHalf` / `MINE_SEP` / `mineAreaFill` /
    `mineAreaLine` /
    `MINE_STARTS` / `mineStart` / `setMineRange` / `tickList` / `tickHTML` / `renderMapYearMarks` /
    `showMinePopup` / `eraIsModern` / `renderStatic`'s MINE branch / `updateHoverName` / `snapYear` /
    `stepYear` / `frac2year` / `year2frac` / `ZMAX` / `cpSection` / `mountCardBack`'s `shutSources` / the
    `.atlas-tabs` markup / `.atlas-empty` / `.cp-mine` / `.cp-shut` / `.tl-range`, or after changing which
    cards carry a `map` or a `locator`.**
  · `node .claude/test-atlas-places.js` — the Atlas's label crowding, its heightmap strength slider, and
    a glossary term's way onto the map (Aug 2026) — **and, since Sep 2026, that the reader's TEXT SIZE
    reaches the canvas**, measured as LABEL INK over one view at three sizes. **The bar there is a
    DIRECTION rather than a ratio**: ink does not scale with the multiplier, a thin stroke being
    antialiased out of the colour window at Very small and a big name crowding its neighbours out of the
    de-collision at Very large, so what is ruled out is the three coming back EQUAL. **Re-run after
    touching `glossPlace` / `focusPlace` /
    `CITY_SEP` / `computeCityLayout` / `gsIndex` / `hmOpacity` / `MAP_FS` / `readMapFs` / `mapFs`, or
    after re-running `.claude/fetch-place-coords.js`.**
  · `node .claude/test-map-cards.js` — **the geography map-card format** (Aug 2026; its count scales with the corpus, since it walks every map card — run it rather than quoting one), half
    of it with no browser. **Re-run after touching the `MAP CARDS` block, `startCardGlobe` /
    `cardMapSpec` / `cardMapHTML` / `mountCardMaps` / `cardFacts` / `CMAP_ZMAX` / `serializeCardData` /
    `revertCard` / `gameCardIdSet`, `.claude/build-us-states.js`, or after adding a map card.**
  · `node .claude/test-war-cards.js` — **`card.war`, the two sides of a war** (57 assertions), sections
    1–3 with no browser (`--data-only`). **EVERY FAULT IT GUARDS RENDERS PERFECTLY**: a belligerent named
    off the map shades nothing and leaves a war with one participant, the two sides drawing in one colour
    is a map that looks finished and says nothing, and a war bounded at one end only appears in every
    year after it. It counts GREEN and RED pixels and asserts each AGAINST THE OTHER, asserts the legend
    names both sides (a coloured map with no key being the one state this feature must not ship in), and
    asserts the personal atlas draws the war inside its years and NOT outside them, in both directions.
    **Its section 1b pins the authored extents against named places and 1c asserts that no two blocks
    contradict each other**, both with LIVENESS probes beside them — a geometry sweep that has quietly
    stopped sweeping reports a clean corpus exactly as a clean corpus does.
    **Re-run after touching anything in the WAR CARDS bullet's own list, or after a batch of war blocks.**
  · `node .claude/test-artwork-cards.js` — **the artwork card format** (155 assertions, and per-card
    checks grow it as the collection does), and every fault
    it guards RENDERS PERFECTLY. **The pool half and the date band are asserted through a PATCHED
    app.js**, `picturePool` and `artMatch` being closure variables and a sweep of real days a coin toss
    that would say nothing if it saw none; the LABEL TABLES are sliced out of app.js by text and the run
    STOPS if the slice fails, since a second copy of the rule would go stale in a file nobody had reason
    to open. **It typed a real answer into a real card and that is what caught the fixed date band** —
    "c. 39,000 years ago" marked wrong about a 40,000-year-old carving — so keep the three verdicts
    exercised on a shipped card rather than asserted from the source.
    **AND IT SERVES THE PICTURE ITSELF, which is not a convenience**: an artwork card's `src` is a
    Commons URL, so without the route stub the suite tests whether Wikimedia is reachable — and when it
    is not, the card's own dead-file handling fires and the viewer correctly REFUSES to open, which
    reads as the format being broken. A real 2×2 PNG is fulfilled so the `load` event fires and the LIVE
    path is what gets tested; the dead path is then exercised deliberately by aborting the same route.
    **Re-run after touching anything in the ARTWORK CARDS bullet's own list.**
  · `node .claude/test-draw-cards.js` — **the draw card format** (3,700-odd assertions, per-card checks
    growing it with the deck; sections 1 and 2 need no browser, `--data-only`), and every fault it guards
    LOOKS FINE ON THE PAGE. **The one it was written for is the CANVAS's SIZE:** `getBoundingClientRect`
    is transform-aware and the page's entrance animation scales `.page` for its first third of a second,
    so a canvas sized from a rect at mount comes out several pixels narrow and STAYS that way — a
    transform changes no layout box, so the ResizeObserver never fires to correct it. Measured before the
    fix: 349px of canvas inside a 355.6px frame. It is asserted against the frame's own LAYOUT width
    rather than a rect, or the check has the fault it is checking for. It also **draws a real stroke and
    counts the ink on the PAD's canvas** — "it did not draw" is the one failure that makes this format
    useless and says nothing on the page — **counting ANY ink rather than dark ink**, since the pad opens
    on the marker's first colour and a check for dark pixels measures which swatch was pressed; it
    exercises **fill, undo and clear as arithmetic on the bitmap**; and it asserts the floating marker is
    **left alone**, unpinned and with its pen up, as an ABSENCE in the source as well as in the browser,
    a pin added back being invisible in review. **`fn()` takes a WHOLE function** where `slice()` caps at
    2,600 characters: `mountDrawCard` is longer, so assertions about its second half were passing on
    whether the function happened to be short. It serves the flag locally for `test-artwork-cards.js`'s
    reason, and **waits for the picture rather than sleeping at it** — the image is created at the
    reveal, so a fixed pause races the decode and reports `naturalWidth: 0`, which reads exactly like the
    dead file the same section is there to tell apart.
    **Re-run after touching anything in the `docs/flags-draw-card-plan.md` bullet's own list.**
  · `node .claude/test-minigames.js` — the three games added on 2026-08-09 **plus Common Thread's
    restricted pool** (114 assertions), and every one of its checks is for something that fails SILENTLY.
    **AN ASSERTION CAN COME TO GUARD THE OPPOSITE OF THE RULE** — the picture round's reveal check
    demanded the credit the request later removed, and a stale check reads exactly like a broken feature —
    so it now asserts the shipped rule from both ends, **asserting an absence alone passing just as
    happily on a round that had dropped the attribution outright**. **`crosswordForPage` MATCHES THE DAY
    ON THE SQUARES, NEVER ON THE CLUE NUMBERS**: consecutive days routinely share a clue-number
    fingerprint, so the first candidate won and the suite died on a square that grid has not got, taking
    every check after it with it — and the clue TEXT cannot be the key either, the page rewriting its own
    prose for spelling and units. **Re-run after touching `PAGES.crossword` / `PAGES.picture` /
    `PAGES.whatyear`, `xwNorm` / `xwPool` / `xwLayout` / `dailyCrossword` / `xwLocked` / `nextOpen` /
    `xwMarkGaveUp`, `chronoPool` / `cardYearBasis` / `dateLineRows` / `CHRONO_WORKS` / `chronoNameHTML`, `picturePool` /
    `dailyPictureRounds` / `tagKinship`, `dayPick` / `buildChallengeQuestions` / `buildWhoSaidRounds` /
    `PAGES.truefalse`'s draw, `threadEasyKeys` / `dailyThreadPuzzle` /
    `THREAD_GROUP_MIN` / `THREAD_TRIES` / `THREAD_KINDS` / `THREAD_NOT` / `threadFits` / `THREAD_FAMILY`,
    `wyStep` / `dailyWhatYear`, `DAILY_GAMES` / `GAME_NAMES` /
    `PAGE_META` / the `valid` route list, `gameCardIdSet` / `GAME_MAX_DIFFICULTY`, `whatyear.js` /
    `truefalse.js` / `quotes.js`, `gameBackHTML` / `flipGameTile` / `gameStatsPost` / `gameStatsLoad` /
    `markGamePlayed`, `gameAnswerNote` / `gameGlossKey`, `gameTap` / `gameCommit` / `gameClearPick` /
    `gameFound` / `TINT_PICK` / the `.mg-acts` buttons, or the home page's tile grid.**
  · `node .claude/test-truefalse.js` — **True or False's explanations** (22 assertions, Sep 2026): that
    the `why` renders as HTML rather than escaped, that its Sources fold is there, collapsed and carrying
    `src-nopref`, that a marker is NUMBERED and is a control, that the citation's URL is a link, that a
    glossary term in the prose is linked, that the units and spelling passes reach it in both directions,
    and that the summary carries the same apparatus numbered PER ROW. **Every one of those fails
    silently** — an escaped `why` merely prints its own tags, a marker with no entry behind it is REMOVED
    by `wireFootnotes` so the sentence just loses a number, an unlinked term looks like a term Folio does
    not have, and a figure with no bracket is simply shown in metric to a reader who asked for feet.
    **It serves a five-statement pool of its own** for the reason given in the True-or-False bullet above.
    **Re-run after touching `tfWhyHTML` / `tfWireWhy` / `PAGES.truefalse`'s reveal and summary /
    `sourcesHTML`'s `shut` and `compact` options / `wireFootnotes` / `autoLinkGlossary` / `unitizeTree` /
    `spellTree`, `.claude/add-truefalse.js` or `.claude/check-truefalse.js`, or after a batch of
    statements.**
  · `node .claude/test-avatar.js` — **the profile photo's crop, and enlarging someone else's** (17
    assertions), and all three of its subjects fail SILENTLY, so it reads PIXELS off the canvas and off
    the saved data-URI. It reaches the cropper through a **patched app.js** and **fails if the tail it
    appends to is gone**, so a refactor cannot leave it testing nothing. **Re-run after touching
    `openAvatarCropper` / `openAvatarViewer` / `AVATAR_PX` / `supaSetAvatar` / `monogramHTML` / the
    `img.viewClass` hook in `openMediaViewer`, or the `.av-crop` / `.avc-*` / `.iv-avatar` / `.mono-view`
    styles.**
  · `node .claude/test-difficulty.js` — **card difficulty and the minigames' pool filters** (72
    assertions, Aug 2026). **Re-run after touching `cardDifficulty` / `difficultyOK` / `gameCardIdSet` /
    `GAME_MAX_DIFFICULTY` / `cardUndatable` / `chronoPool` / `cardStartYear` / `serializeCardData` /
    `revertCard`, any game's pool function, `add-card.js`'s difficulty or undatable guard,
    `add-card-difficulty.js`, `mark-undatable.js`, or `whatyear.js` — and after any batch of ratings or
    flags.**
  · `node .claude/test-tour.js` — the first visitor's walkthrough and the pages that explain themselves
    (Aug 2026), 71 assertions. **A LABEL READ OUT OF `app.js` MAY BE AN EXPRESSION RATHER THAN A
    LITERAL, AND THE SLICE HAS TO SAY SO** (Sep 2026): the reveal button's markup became
    `>" + (recallOn ? "Reveal and compare" : "Reveal answer") + "<` when *Recall in full* shipped, so the
    slice captured a fragment of JavaScript and the suite failed against it for weeks — the CHECK being
    wrong rather than the tour. It reads every label the expression can produce now and asks the tour to
    name one of them; **the capture opens and closes on the concatenation's own quote**, so the outer
    pair is stripped before the quoted runs are taken, or the pairing lands on the glue and yields
    nothing. An empty candidate list still fails loudly. **Re-run after touching the `THE GUIDED TOUR`
    block, `pageHelp` / `closePageHelp` / `LIB_HELP_TIPS` / `BOOK_HELP_TIPS`, `PAGES.home`'s `fresh`
    branch, `tourOfferHTML`'s place on the home page, the Atlas / Library / book help cards, `render()`'s
    close list, or the reveal button's own label.**
  · `node .claude/test-units.js` — the two Settings that REWRITE what is already on the page (Aug 2026):
    measurements, and light/dark from the device. **Re-run after touching `unitizeText` / `unitizeTree` /
    `applyUnits` / `applyTheme` / `setNight` / `setThemeAuto`, and after any units batch.**
  · `node .claude/test-whiteboard.js` — **the marker's gesture ownership** (9 assertions), and every one
    of them is silent on the page. It drives TWO contacts as raw PointerEvents with independent ids and
    measures **pixels in a row band** rather than state, since a straight line marks its own row and a
    line sewn to a second contact marks rows where that contact is. **Re-run after touching
    `setupWhiteboard`'s pointer handlers, `gid` / `gpen` / `dropGesture` / `beginStroke` / `end` /
    `passScroll` / `passCtl` / `pendTip` / `passMap` / `CTL_SEL` / `TIP_SEL` / `wbPenOnly` /
    `wbNoteStylus`, `applyWBState`'s `body.wb-down` class, the `.scratch` band in `PAGES.study` and its
    stylesheet rules, or `wbResize`.**
  · `node .claude/test-artefacts.js` — **THE RELIQUARY, the collection banners, and the two colour swaps
    that went with them** (Aug 2026). **Re-run after touching the `THE RELIQUARY` block,
    `artefactPlateHTML` / `openCollectionWin` / `wireReliquary`, `rollChestItem` / `spendChest` /
    `claimTheme` / `unlockTheme` / `themeGrandfather` / `THEME_DROP` / `THEMES` / `ACHIEVEMENTS` /
    `progStats`, `artefacts.js`, `COLLECTION_ICON` / `deckProgMarkup` / `addActive`,
    `serializeArtefacts`, `PAGES.reliquary` / `RELIQ_SORTS` / `artefactYear` / `reliquaryHTML`'s `entry`
    option, or the `--newterm` / `--rar-*` tokens.**
  · `node .claude/test-deck-ux.js` — **49 assertions on six things asked for in Aug 2026, every one of
    which fails silently**: a card type's `<details>` remembering how it was left, the structure line's
    typography, a community deck's colour, the sheet's ×, **the pinyin being set in a face that has the
    third tone**, and **studying past the daily limit staying inside the subdeck**. **Re-run after
    touching `ucRestoreDetails` / `ucDetailsKey` / `ucSetOpen` / the capture `toggle` listener /
    `cardTypeSideHTML` / `deckSheet` / `.dm-x` / `containerHasChildren` / `reviewHue` / `uDeckColorOf`,
    the cram branch in `PAGES.study`, or `deckcore.js`'s `.uc-exst` / `PINYIN_FONT`.**
  · `node .claude/test-glossary-page.js` — the discovered-terms list and the page transition (Aug 2026).
    **Re-run after touching `makePageGhost` / `.page-ghost` / `PAGES.glossary` / `GLOSS_SORTS` /
    `glossSeen`.**
  · `node .claude/test-lang-decks.js` — **the Collections page's Languages section**, in two halves and
    both for silent failures. **Re-run after touching `langCollectionsHTML` /
    `langCollectionHTML` / `langRowHTML` / `langRowSpecs` / `langNodeSpecs` / `langCollId` /
    `wireLangDecks` / `entryPending` / `langDeckDownload` / `langCatalogById` / `langCatalogNode` /
    `entryScope`'s language branch / `buildSession`'s group branch / the deck list's `.dk-del` walk / the
    `.dk-pending` row in `PAGES.home` / `cardBytes` / `nodeBytes` / `fmtDeckSize` / `.node-size` /
    `buildNode`'s `nodeSpanText` / the `lang-*` rows of `COLL_THEME` / `.claude/build-lang-decks.js`, and
    after adding, rebuilding or removing a deck in `decks/`. Section 4 covers the LANGUAGE HEADER's own
    options sheet, so re-run it after touching `langCtxId` / `langCtxName` / `langCtxEntries` / the
    `.dk-langhead` row and its `data-langhead` wiring / `entryExists` / `entryInfo` / `entryChain` /
    `entryHasSpeech` / `containerHasChildren` / `removeActive` / `openDeckMenu`'s container branch, and
    section 4b the ALLOWANCE rows — re-run it after touching `langCtxLimits` / `langCtxOf` /
    `entrySkippedToday` / `bumpDeckExtra` / `deckLimits` / `entryPiles` / `entryNoun` / the buckets in
    `reviewQueue` / `openDeckLimits` / `openCustomStudy` / `openDeckSched`.**
  · `node .claude/test-reset.js` — **Settings → Danger zone → Reset progress, and who the home page
    thinks you are** (21 assertions, Aug 2026). **Re-run after touching `resetProgress` / `RESET_KEEPS` /
    `PROGRESS_FIELDS` / `emptyProgress`, the home page's `fresh`, or the Settings reset row.**
  · `node .claude/summa-witness.js` — **the Summa against a second transcription of the same
    translation**, the only scanner that can see text that is simply GONE. **Read the heading's ORDINAL
    WORD, never its bracket.** **EVERY DISAGREEMENT IS ADJUDICATED and the report is by KIND.** **The
    probe is five runs of sixty characters, not one.** **`--selftest` asks whether the adjudicator is
    blind or deaf.** It exits 0 whatever it finds. **Re-run after any change to that book.** Not part of
    the site.
  · `node .claude/check-counts.js` — **a book's own account of itself, checked against itself**: every
    book opens by counting things and nothing else compares those hand-written figures to the file.
    **The signal is the NEAR MISS**, with two measured floors, and the legitimate misses DECLARED with
    reasons — a row excusing a claim only while the book, the claimed number AND the actual count all
    still agree. **Its header states the three things it cannot see.** Report-only, exits 0. **Re-run
    after changing what a book holds.** Not part of the site.
  · `node .claude/check-cutoff.js` — **a chapter that STOPS rather than ends**, whose only tell is
    terminal punctuation, so **neither other structural scanner can see it**. A finding is settled by
    asking what the NEXT chapter opens with — a lowercase word means the division falls mid-sentence and
    nothing is missing. Exits 0 whatever it finds. **Re-run after adding a book.** Not part of the site.
  · `node .claude/check-twins.js` — **a chapter carrying another chapter's text, over the whole shelf**.
    **It compares runs of eight words, never vocabulary** — two chapters of one work share their author's
    whole vocabulary, so a bag-of-words test scores every pair high and finds nothing. The bar is half the
    shorter chapter's runs, low enough that a partial paste shows. It exits 0 whatever it finds. **Re-run
    after adding a book.** Not part of the site.
  · `node .claude/check-pairing.js` — **the two columns paired the way the READER's page pairs them**.
    **A check that reads a different field from the one the reader's page reads is not a check**, so this
    one **slices the rule out of app.js by text and stops if it is not there**, names each chapter by the
    shipped record's own title, and calls out separately any book pairing under half its sections. Exits
    0 whatever it finds. **Re-run after adding an original-language column.** **📖
    `docs/library-importer.md` — READ BEFORE WRITING OR CHANGING A BOOK SCANNER**, for what each of these
    five compares and the approaches that find nothing. Not part of the site.
  · `node .claude/test-library.js` — the Library (413 assertions): the rename, the shelf, one book, and
    the reader's place. **Re-run after touching `PAGES.library` / `PAGES.book` / `BOOKS` / `bookIngest` /
    `bookIntroChapter` / `bookNotesHTML` / `linkProperNounsOnly` / `readingPos` / `setReadingPos` /
    `bookSections` / `bookRows` / `applyLangMode` / `anchorNow` / `slideChapter` / `BOOK_SORTS` /
    `sortDirHTML` / `setBookSort` / `openBookMenu` / `shareBook` / `isBookFav` / `toggleBookFav` /
    `bookQuery` / `bookMatches` / `shelfHTML` / `teiPagedBooks` / `teiDramaDivisions` / `dramaNotes` /
    `dramaText` / `extractShloka` / `splitAlternating` / `markLikiHeads` / `markLikiSections` /
    `applyGlyphs` / `markChapterHead` / `markArticuli` / `extractSukta` / `suktaBody` / `suktaLines` /
    `suktaVerses` / `suktaSanskrit` / `SUKTA_VERSE` / `extractQuixote` / `extractSatyricon` /
    `satyriconSection` / `cutAcrossSections` / `extractRamayan` / `ramSanskrit` / `RAM_BOOKS` /
    `ramSarga` / `extractPtahhotep` / `PTAH_KEYS` / `extractBede` / `bedeChapter` / `bedeLatin` /
    `BEDE_CHAPTERS` / `sanKuoHead` / `sanKuoRoman` / `originalChapter`'s `dropTables` / `extractBoethius`
    / `boethiusLatin` / `boeGreek` / `boePoem` / `BOE_BOOKS` / `markMaloryHeads` / `MALORY_RUBRIC` /
    `MALORY_CHAPTERS` / `dropNotes` / `closeQuotesAt` / `balancedSpan` / `betaGreek` / `cleanBody`'s
    `body: "plain"` slice / `extractCaput` / `extractTerzina` / `terzinaLines` / `terzinaHtml` /
    `teiVerseBooks`' `prose` branch and its two spacing rules / `cardMarks`' `both` sweep / the mid-line
    card lift / `teiVerse`'s `<choice>` resolver / `reconcileCards`' `langName` / `stripTags`'s `data-n`
    carry and its `VOID_TAGS` guard / `teiBookChapters`' `data-n` scale / cleanBody's
    `sections: "bookchapter"` marker rule / `dropEscapedTagsIn` and `writeOriginal`'s footnote-marker
    strip / `teiSectionProse`'s `type="Com"` rule and `teiSections`' lost-marker warning, after running
    `fetch-book.js`, after changing a book's `about`, or after renaming anything on the Collections
    page.**
  · `node .claude/test-account-page.js` — the SIGNED-IN account page and the Edit dashboard's account
    figures (Aug 2026; the tabs, Manage account, the folds and Delete account since Nov 2026 —
    `docs/accounts-sync.md` "The account page, compacted"). **Re-run after touching `acctSelfView` /
    `acctAuthView` / `acctTilesHTML` / `acctStatsHTML` / `wireAcctStats` / `badgesHTML` /
    `renderCollectionLevels` / `supaDeleteAccount` / `showcaseHTML` / `openCollectionWin` /
    `adminRenderDashboard` / `dashLoadRemote` / `supaFetch`'s count parsing.**
  · `node .claude/test-card-types.js` — the XP curve, community-deck **card types**, reverse cards,
    **bury siblings** and **one card per cloze**, 229 assertions in five parts. **Re-run after touching
    the CARD TYPES block, `cardTypeSideHTML` / `ensureCardTypeStyle` / `cardTypeFieldGetter` /
    `.uc-hasfront` / `uCardSanitize` / `uDeckSanitizeMeta` / `typeCards` / `uCardIdFor` / `uDeckStudyIds`
    / `clozeMark` / `clozeOrds` / `clozeOrd` / `CLOZE_RX` / `type.cloze` / `isBuried` / `buryCard` /
    `burySiblings` / `deckBurySiblings` / `entryHasSiblings`, the Studio's Types tab, or `levelFromXP`.**
## Environment

- Developed on Windows. Use forward-slash relative paths inside the site.
- The project is a **Git repo** (initialized Jul 2026) so any change can be reviewed and rolled back — commit meaningful
  changes as you go.
- **THE REPOSITORY WEIGHS ABOUT HALF A GIGABYTE, AND THAT IS DATA.JS's HISTORY** (Sep 2026, measured out
  of the field audit). `git count-objects -vH` for the figure rather than quoting this. Where it comes
  from: **3.8 GB of raw `data.js` blobs across 423 commits**, then 654 MB of `glossary-extra.js`, 521 MB of
  `glossary.js` and 298 MB of one Mandarin deck file — the corpus is one enormous line-per-card file that
  every content batch rewrites, so each batch stores another near-copy. Delta compression is what takes
  3.8 GB to a few hundred MB, and it is already doing its job.
  **A FULL REPACK BUYS 14% AND NOBODY ELSE EVER SEES IT.** `git repack -a -d --depth=250 --window=250`
  took the pack from **533.62 MiB to 458.61 MiB in 32 seconds**, with no history change and nothing to
  re-clone. It is worth running in a container that will be reclaimed anyway; what it is NOT is a fix,
  because **GitHub packs server-side**, so a `git clone` downloads whatever GitHub's own gc produced and
  a local repack cannot reach it.
  **THE ONLY REAL LEVER IS REWRITING HISTORY, AND THAT IS NOT A DECISION TO TAKE UNILATERALLY.** Dropping
  or truncating `data.js`'s history would change every commit id after the rewrite: every existing clone
  breaks, every commit link ever shared 404s, and the PRs this project is merged from a phone would have
  to be reopened. It is the user's call, it is cheap to defer, and **half a gigabyte costs a cloud session
  nothing** — the clone at session start is the only time it is paid, once. Recorded here so the next
  session measures rather than re-derives, and does not quietly rewrite anything.
- **Cloud sessions (claude.ai/code, driven from the phone)** — when this project is worked on from an Anthropic cloud
  sandbox instead of the desktop: (1) the sandbox clones from **GitHub** — anything uncommitted on the desktop is
  invisible, and desktop sessions must push before/after a travel period; (2) cloud sessions **cannot push to `main`** —
  work lands on a feature branch and a PR, which the user merges from the GitHub mobile app (merge to main = the
  Cloudflare Pages deploy); (3) there is **no live-preview browser panel** — verify with `node --check`, Node scripts
  (`global.window = {}` then `require(...)` for the data files), and if visual verification is needed install
  Playwright + headless Chromium in-session (see Testing above); (4) the desktop machine's Claude memory files do NOT
  load in the cloud — **this CLAUDE.md is the only operational memory**, so keep it current exactly as the golden rule
  says; (5) the user may also make content edits from their phone via the LIVE site's admin editor (the
  `content_overrides` cloud overlay) — before shipping content-file changes from a cloud session, check that overlay
  isn't carrying unbaked live edits, and after baking remind the user to reset `content_overrides.data` to `{}`
  (Supabase Table Editor) per the hygiene rule above.
- **Online accounts + sync (Supabase)** — LIVE in app.js (the `/* Supabase */` module after the legacy
  accounts block). Static hosting on Cloudflare Pages fed by GitHub pushes (`git push` = deploy). Schema
  + RLS: `.claude/supabase-schema.sql` (applied; tables `profiles` / `progress` / `friends`, plus the
  later blocks' `user_*` / `deck_*` / `feedback` / `content_overrides` / `review_log`, plus
  **sections 11 `user_decks.color`, 12 `login_email()` and 13 `card_stats` + `bump_card_grades()`,
  run on the live project on 2026-09-13 on the owner's own report, and 14 `profiles.theme` and
  15 `game_stats`, confirmed run on 2026-09-14 by the owner's own `schema-check.sql` query returning true
  for both** — so **THIS PROJECT'S DATABASE CARRIES EVERY BLOCK IN THE FILE**, and a feature reporting one
  missing is a fault to investigate rather than a block to ask for). **A LATER BLOCK IS NEVER A PREREQUISITE**: every feature
  that needs one degrades to a sentence rather than an error, so the site works on a database that has
  only the first block — **keep it that way**, a block the owner has not run yet being the normal case
  rather than the broken one. **Which blocks a given database already has is answered by
  `.claude/schema-check.sql`**, read-only, one true/false row per block. Plain `fetch()` (no SDK — the
  zero-dependency rule); the publishable key in app.js is safe to ship, security being RLS.
  **Offline-first**: localStorage stays the working copy; `save()` → `supaQueuePush()` (6s debounce,
  skips no-ops) PATCHes the whole `PROGRESS_FIELDS` blob into `progress.data`; boot (`supaBoot`)
  refreshes the session, pulls, and reconciles — server wins when its `updated_at` ≠ the device's
  `S._supaTs` baseline, else local pushes.
  **`progressBlob()` is what it sends, and that is NOT `extractProgress()`** — the per-review log has a
  table of its own precisely because this blob is PATCHed whole, so **anything that must grow without
  bound belongs beside it rather than in it: if you add a field that grows per review, give it a table
  and keep it out of `PROGRESS_FIELDS`.**
  **…AND THE RECONCILE MUST COMPARE THE BLOB IT ACTUALLY SENDS**, or the "in sync, do nothing" branch is
  unreachable and every signed-in boot re-uploads. **The pull is a NETWORK ROUND TRIP the reader is not
  waiting for**, and `applyProgress` replaces every progress field — so the blob is snapshotted before the
  wait and compared after it: **a write made in the meantime is the newer write and wins outright**, and
  is pushed rather than merged, so the other device converges on its next pull. **THE ADOPT IS A
  THREE-WAY MERGE PER FIELD, NOT AN ALL-OR-NOTHING SKIP** — what was local when the pull started, what is
  local now, and what the server holds — so a field the reader did not touch takes the server's copy and
  one they did is theirs. Skipping the adopt outright whenever anything had moved is wrong because
  **background writers exist** (`setFriendCount` writes from the friends list), and merging per field
  needs no list of "fields a reader may edit" and so **cannot rot as more background writers arrive**.
  Sign-in adopts server progress, or MIGRATES local progress up if the server row is empty; the
  pre-sign-in device state is stashed (`folio_supa_guest_v1`) and restored on sign-out. **That migration
  is OWNERSHIP-GATED by `S._supaOwner`** — the account id the progress in localStorage belongs to,
  device-local like `_supaTs` so it never syncs itself. Migrating up is right for a guest who studied
  before ever making an account and **WRONG for every account after the first**. `supaClaimGuestStash()`
  marks the stash claimed at the moment it migrates, the stash carries its `owner` back on sign-out, and
  `supaBoot` back-fills ownership for sessions signed in before the field existed. Guarded by
  `.claude/test-account-switch.js`.
  Auth = email+password (`/auth/v1/*`); emailed links land with tokens in the URL hash → `supaBoot`
  adopts them (requires the Supabase **Site URL** to point at the deployed app). Friends use the
  `friends` table (request → accept, RLS lets accepted friends read each other's `progress`).
  **Admin gating** (`adminEligible()` / `isAdmin()`): a signed-in user is admin-eligible iff
  `profiles.role === 'admin'`; a signed-in non-admin is NEVER eligible; a signed-out guest is eligible
  only on a **dev origin** (`isDevOrigin()`) with no legacy local accounts. `isAdmin()` additionally
  honours `S.settings.adminMode === false` — **but nothing writes that false any more**, the Editor /
  Visitor chip having been removed on request, so `load()` back-fills a stored `false` to true; `setMode`
  and `.mode-switch` are DELETED rather than left unreachable. The **Project W route survives**
  (`PAGES.warofages`, its `PAGE_META` row, `ADMIN_ROUTES` and the `valid` entry are untouched), so
  putting its tab back is one markup block in `index.html`.
  **📖 `docs/accounts-sync.md` — READ BEFORE TOUCHING SIGN-IN, THE PROGRESS BLOB OR THE RECONCILE.**
- **SIGNING IN WITH A USERNAME, SWITCHING ACCOUNTS, AND CHANGING YOUR EMAIL.**
  · **A USERNAME IS RESOLVED BY A PASSWORD-VERIFYING RPC, NEVER BY A LOOKUP** (`supaEmailForUsername` /
    `looksLikeEmail` / `supaSignIn(idOrEmail, pw)`; `public.login_email(uname, pw)` in section 12 of
    `.claude/supabase-schema.sql`, **run on the live project since Sep 2026**). Selecting the email out of `profiles`
    is an **email-enumeration oracle**. The RPC is `security definer`, takes the PASSWORD as well as the
    name, checks it with pgcrypto's `crypt()`, and returns the address only on a match — so it tells a
    caller nothing they could not have learned by signing in anyway. **Wrong password, wrong username and
    no such user are one answer.** A 404 becomes "use your email address", so a database without section
    12 still signs everybody in. The field is `type="text" autocomplete="username"` and labelled **Email
    or username** — `type="email"` would have the browser refuse a username before submit.
  · **SWITCHING ACCOUNTS KEEPS THE OTHER TOKEN, WHICH IS WHY IT IS NOT A SIGN-OUT** (`SUPA_ACCTS_KEY` /
    `supaAccounts` / `supaRemember` / `supaForget` / `supaSwitchTo` / `supaSignOut({keepToken})`).
    GoTrue's `/logout` **revokes the refresh token globally**. `supaSwitchTo` tears the session down
    LOCALLY, keeping the outgoing account's tokens in `folio_supa_accts_v1` (device-local, never synced,
    since which accounts this browser remembers is a fact about the browser). **A plain Sign out FORGETS
    that account**, its token having just been revoked. The progress side needs no new machinery:
    `_supaOwner` already gates the migration, so a switch can never carry the outgoing account's levels,
    badges or streak across — which is the failure this feature would otherwise have industrialised.
  · **THE EMAIL ADDRESS IS SHOWN AND CHANGEABLE** (`supaSetEmail`, `#emPanel` / `#emToggle`): with
    confirmations on the change lands when the emailed link is followed, so the panel says so rather than
    reporting a change that has not happened yet. `openPanel(want)` keeps the email, password and switch
    panels mutually exclusive — three folds open at once on a phone is the whole account page.
- **CREATING AN ACCOUNT — three faults, all silent.** They are one bullet because they compound: the form
  could refuse a sign-up, say nothing about it, and leave a button that still looked as though it were
  working.
  · **STASH A BUTTON'S LABEL BEFORE OVERWRITING IT.** `busy(f, on)` wrote `"…"` and only THEN asked
    whether it had a stored label, so the first press stored `"…"` AS the label and every restore
    afterwards put `"…"` back, on all three auth forms, for the rest of the visit. `.auth-btn:disabled`
    now dims too, a busy button that looks exactly like an idle one being the other half of the illusion.
  · **A TAKEN USERNAME RENAMES THE ACCOUNT AND THE FORM MUST SAY SO.** `handle_new_user` catches the
    `unique_violation` and signs the reader up under `scholar_<8 hex>` — the right call, since refusing a
    whole sign-up over a handle would be worse — so `supaSignUp` hands back the handle the profile
    ACTUALLY got and the form says so, on a long toast. **A pre-flight availability check is impossible
    anyway**: `profiles` is readable `to authenticated`, and the reader creating the account is nobody yet.
  · **…AND THERE MUST BE A WAY BACK FROM IT** (`supaSetUsername`, `#unPanel` / `#unToggle` / `#unShown`).
    The account page's field edits the DISPLAY NAME; `username` was written once by the signup trigger and
    never again. **The uniqueness stays the DATABASE's answer** — a look-up first would be a race AND a
    second, weaker copy of the rule in the client — so this reads the 409 and says it in words.
  · **AND A THROW ON THE AUTH PATH MUST REPORT ITSELF** (`authThrewMsg`, plus a `finally` round every
    `busy`). `supaSignUp` awaits `supaAfterSignIn`, which loads a profile, pulls progress, applies it and
    remounts the community decks — any of which can raise on odd stored state, and every one threw
    straight out of the submit handler as an unhandled rejection, leaving a reader whose account HAD been
    created to meet "User already registered" over a form that had told them nothing.
  · Guarded by **`.claude/test-account-switch.js` sections 7 and 8**, whose mock had to learn three things
    the real backend does: the trigger's `scholar_<hex>` fallback, the unique and check constraints on a
    `profiles` PATCH, and `login_email` — **a mock that always grants the handle asked for cannot see any
    of this.**
- **Live content editing (cloud overrides)** — the `/* cloud content overrides */` module in app.js + the
  `content_overrides` table (single row `id=1`, in `.claude/supabase-schema.sql`; **the user must run the
  SQL once** — until then every fetch 404s and the module degrades silently). The row's `data` holds an
  admin-edit overlay in the exact `folio_admin_v1` delta format. Every visitor (anonymous included, RLS
  select = public) runs `cloudBootOverrides()` after `supaBoot`: if the row's `updated_at` differs from
  the device's baseline (`localStorage["folio_cloud_ts_v1"]`), the overlay is adopted via
  `reapplyAdminOverlay(row.data)` + persisted, so live-site edits reach all visitors within seconds of
  their next load. A **signed-in admin** publishes automatically: `writeAdminEdits()` (the single overlay
  write choke-point) calls `cloudQueuePush()` (4s debounce, skips no-ops).
  **DEV ORIGINS NEITHER PUBLISH NOR ADOPT, SIGNED-IN OR NOT** (`cloudBootOverrides` returns early on
  `isDevOrigin()`; `cloudCanPublish()` requires `!isDevOrigin()`): the dev machine's in-flight local
  overlay is never clobbered by the cloud copy, and it never publishes — a dev overlay empties whenever it
  is baked into the data files, so publishing it would wipe live edits. **This actually happened in
  testing: a signed-in localhost tab auto-published its empty overlay over a fresh live edit; don't weaken
  these guards.** Live editing is therefore live-site-only.
  Adopted overlays pass through `normalizeAdminEdits()`, which guarantees every overlay section exists
  whatever the input, and **must list every overlay key — `mission` was once missing from the load path,
  silently dropping Mission-page edits on reload.**
  **Hygiene:** after baking the overlay into the data files and deploying, reset `content_overrides.data`
  to `{}` so a stale cloud overlay cannot shadow the newer shipped files.
  · **AN OVERLAY DELTA IS KEYED BY ID, SO RENUMBERING IDS SILENTLY REPOINTS EVERY EDIT.** The key is the
    ONLY thing joining an edit to its subject, and it lives in a Supabase row that no repo operation
    touches — so the day an id changes meaning, the delta goes on being applied and paints its content
    onto whoever inherited the number. **Nothing throws and no count can see it**, the question, answer,
    date line and rating all being read from `data.js`. **Renumber the overlay in the same pass as the
    cards, or clear it.** **AND THE SAME ROW ACCUMULATES DAMAGE NOBODY IS WATCHING** — a live overlay was
    also deleting two live collections, re-creating retired decks and shadowing a fixed era map. **`node
    .claude/check-overlay.js` is the audit; run it after any renumbering and after baking.**
  · **A CONTENTEDITABLE ROUND TRIP IS NOT LOSSLESS, AND WHAT IT DROPS IS THE APPARATUS.** Several edits
    had lost **every** `<sup class="fn">` marker while the prose stayed word-for-word identical, so the
    citations were still listed and nothing pointed at them — which `add-sources.js` refuses and no
    render-time check can see. Others moved a space inside an opening `<b>`, dropped an image's `alt`, or
    dropped the licence line out of a picture's `desc`, losing a required CC BY-SA attribution. Ordinary
    typing is safe; it is select-all, paste and heavy restructuring that strip them. **Check the marker
    count after editing prose that carries citations**, which is what `check-overlay.js` does.
  **📖 `docs/accounts-sync.md` also carries this bullet's account, moved out of here.**
### Card example section (2026-11-20)

On request (phi-049: "between the background section and sources section, add an Example section showcasing a truth
table"), a card may carry the optional HEAVY field `example` — `{ intro?, table: { head: [...], rows: [[...]] }, note? }` —
listed in `CARD_EXTRA_FIELDS` (app.js) and `EXTRA_FIELDS` (`.claude/card-io.js`), which `split-cards.js --check` keeps
equal. `cardExampleHTML` draws it as `.card-example` directly under the Background fold and above the Atlas box; the
cells are DATA and are escaped (the intro and note keep only `<b>`, `<i>`, `<sup>`), so no table markup lives in a card
A cell may also carry a hand-made glossary link, `<span class="ttip" data-k="Key">text</span>`, restored after escaping like the footnote markers (2026-12-13, rm-360: "Spain" in a table of 49 BCE is Hispania, not the modern state).
file. `serializeCardData` carries it through the editor's export. Re-run after touching `cardExampleHTML`, the field
lists or the `.card-example` rules: `node .claude/test-card-example.js`.
**2026-12-12 (wh-003):** an optional `label` replaces "Example" (plain, ≤ 40 characters), and a head or body cell may carry `<b>`, `<i>`, `<br>`
and the card's empty footnote markers — restored after escaping, so nothing else in a cell is markup; the refinement audits count those markers
(`greece-audit.js` `exMarks`). wh-003's "Two ways to divide it" pairs Europe's divisions of the Stone Age with Africa's; `test-card-page-extras.js` §5.
Every head and body cell, the intro and the note are glossary-linked, ONE PASS EACH (`processAbstract`, after `linkOverviewGloss`), so a term the
Background already linked is linked again in its row (wh-004's hominins); `test-card-page-extras.js` §7.

### Date line citations (2026-12-03)

On request ("ensure the dating sections on all cards have source citation"), every row of a card's date line closes
with footnote markers into the card's own source list. **The markers are derived at render time and never stored in
`answerDate`**: `dateLineCites` (the `DATE LINE CITATIONS` block above `buildBack` in app.js) reads the background,
whose sentences already carry their markers, and `dateLineCitedHTML` puts them inside each row's `.dt-v` on the card
back only, where `wireFootnotes` numbers them like any other marker. Stored markers would print as bare numbers on
every other surface that shows the date line (Timeline, the place panel, the editor, exports) and would break the
parsers of the field (`dateLineRows`, `cardYears`). Three tiers, strictest first: the background sentence sharing the
most of the row's years (a tie goes to the one naming more of the row's words); a source whose TITLE or address
states every year of the row (a constitution, a charter — never a publication year); and, for a row with no figure
at all (Result, Location), the sentence naming the row's own words. **A row none of them reaches stays uncited** —
never given the card's main source on trust. At introduction 22,401 of 25,555 rows were cited; 3,154 rows on 2,410
cards were not (mostly Birth, Death, Troops, Result and reign rows whose figure the background never states — those
need a source found by hand, or the figure added to the background with its citation).
`node .claude/test-date-cites.js` (CI) holds the uncited count under a ceiling (lower it as content work closes
rows) and `--list` writes every uncited row to `$SCRATCH/date-cites-uncited.txt`. Re-run after touching the block,
the date line format or `.dt-v`: `node .claude/test-date-cites.js`.

## Country graphs (2026-12-10)

On request: "for every geography collection card that is about a country, add a Graphs section right above the Sources section, with as many as possible of the following graphs (depending on which ones you can find data for): a climate chart, population pyramid, pie chart of religious demographics, pie chart of ethnic demographics. Ensure that on all device formats the section looks neatly organised." `cardGraphsHTML` (app.js, inserted before `sourcesHTML` in the card body) writes a placeholder for a World Geography map card whose map is the country (`map.layer` "world", no `dot`); `mountCardGraphs`, called from `mountCardMaps` so every surface gets it, loads the lazy bundle `countryGraphs` (`country-graphs.js`) and draws `cgClimate` (temperature line over precipitation bars, two aligned charts, never a dual axis; °F / inches when imperial), `cgPyramid` (share of the population by five-year group and sex) and `cgPie` (religion, ethnic groups; at most eight slices, residual groups grey). `country-graphs.js` is GENERATED by `.claude/build-country-graphs.js` (`--fetch` to fill its cache outside the repo, then build; `--check` offline) from the World Bank CCKP ERA5 1991–2020 climatology, UN WPP 2024 and the CIA World Factbook — a Factbook field is drawn only when its percentages sum to 80–105 %; nothing is estimated. Never hand-edit it. No chart text holds a "(" so `unitizeTree` never rewrites it. Re-run after touching any of these: `node .claude/test-card-graphs.js`.

### The family explorer and families.js (2026-12-12)

On request: "Implement 5. Explorer for all. Ensure family trees for card subjects in the same family are linked so that behind the scenes they refer to the same family tree rather than duplicating the trees for each card." The heavy per-card `family` tree of 2026-12-10 became ONE graph per family in `families.js` (lazy bundle `families`) and a LIGHT card pointer `family: "<family>:<person>"` (`cardFamilyRef`); `cardFamilyHTML` writes a placeholder, `mountCardFamily` (from `mountCardMaps`) loads the bundle, `famGraph` builds the family's edges and the person → cards index from the light field, `famMount` draws the explorer, `famRelation` names the focus's relation to the card's subject in neutral words, `famLines` draws the SVG lines. `check-families.js` (CI) validates the file and every pointer, and refuses the old object form. Re-run after touching any of these: `node .claude/test-family-explorer.js`. 📖 docs/family-trees.md.

### A card read as a first-time reader: wh-001 (2026-12-12)

On request ("one by one … read it as if you were a first-time reader … check all the gloss links"), starting with World History's first level-1 card.
Three site-wide pieces came out of it; `.claude/test-card-page-extras.js` guards all three. Re-run after touching `glossRedirectsFor`,
`cardAncientYear`, `mountCardBack`'s `opts.elab`, or `cardLocator`'s `note` / `frame`.

- **Ancient mentions open ancient entries** (`GLOSS_REDIRECT_ANCIENT`): on a card whose subject begins (its timeline's start, else `cardStartYear`)
  between a redirect's own year and 500 CE, "Egypt" opens Ancient_Egypt (from 3400 BCE), "Greece" Ancient_Greece (1500 BCE), "Rome" Ancient_Rome
  (1000 BCE). The start, not the latest year, because an ancient object's line also says when it was found; the per-redirect year, because a site of
  8600 BCE "in southern Egypt" means the land. Italy is left out (Roman_Italy or Ancient_Italy cannot be told apart by a date). A collection's own
  `GLOSS_REDIRECT_IN` wins. Known limit: a modern clause on an ancient card ("Napoleon's campaign in Egypt" on the Rosetta Stone) is redirected too —
  only the first mention links, and there an earlier "Egyptian" usually takes it.
- **Think it through on the card page and Try ten cards** (`mountCardBack(inner, c, { elab: true })`), not only in a review session.
- **A card quotes only a book on the Library's shelf** (2026-12-12, on request): an off-shelf quotation (Nyerup's "thick fog" of 1806) was tried
  on wh-001 and withdrawn the same day; the card quotes Lucretius, Book 5 (letters came late, so "our age" sees back only "where reason shows us a footprint").
- **A locator's `note` and `frame`** — docs/map-cards.md, last section.
- **wh-003 (Stone Age), the next card**: the background put in time order, the Greek of Palaeolithic and Neolithic, Africa's Middle Stone Age told apart from
  the Mesolithic; the Example table (above, `label`); Darwin's *Descent of Man* quoted; the number section's "Ended first c. 3300 BCE" (uncited) became
  "Bronze Age c. 3300 BCE", pinned to Aşınmaz et al. by `dateCites`; a Cintegabelle handaxe as the picture.
  Its third Think-it-through question became "Why does Africa use a different periodisation system than Europe and Asia?" (Malan 1957, Villa et al. 2012).
- **wh-004 (human evolution)**: an Example table of eight members of the human family (dates from each species card's sources, brain sizes from Tattersall
  2023 table 1); a point locator of key African finds (gold, role "site") and two Eurasian sites; Skull switched off (`GLOSS_OFF_CARD`: the entry is
  written for archosaurs); hand links to Hominini, Omo_remains and Lactase_persistence; a new glossary term Chimpanzee; "Chimp split"; a free
  silhouette after the "march of progress" (Zallinger's 1965 original is in copyright) captioned as the misleading picture it is.
  **A card shows at most 50 sources** (`SRC_MAX`, 24 until 2026-12-12, raised on request): markers past the limit render as nothing and no checker says so — keep a card's list within it; the add helpers refuse more.
- The refinement audits' Think-it-through rules follow docs/card-authoring.md: answers 12–120 words, no "Why" opener required (`W.not-why` retired).
