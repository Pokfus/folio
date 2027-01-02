# Folio — project guide for Claude Code

Folio is a study companion: an Anki-style flashcard site with spaced repetition, daily games, a
glossary, a library of whole books, an admin editor and an interactive globe. It is a plain static
website — open `index.html` and it runs. Hosted on Cloudflare Pages at https://folio.study; merging to `main` deploys.

**This file is deliberately short.** It used to be 930 KB and every session paid for all of it on every
step. Everything it used to say is in **`docs/reference.md`** — the archive of why every rule exists.
**📖 `docs/reference.md` — READ BEFORE TOUCHING ANYTHING IT NAMES, BY GREPPING FOR THAT NAME — NEVER
WHOLE.** Read only the paragraph around the hit. **📖 `docs/README.md` — READ BEFORE LOOKING FOR A DOC**: the index of
`docs/`, one line per file. Rules live here; reasoning lives in `docs/`.

## Working cheaply (read first — this is why the file is short)

- **Never read a large file whole.** `app.js` is ~3.5 MB, `data.js` and the `data-extra/` files are
  megabytes, `docs/reference.md` is 930 KB, the card plans are thousands of lines. Use `grep -n` and
  `sed -n 'A,Bp'`. `node .claude/app-map.js --find <name>` locates anything in `app.js`.
- **Read a doc only when a pointer below says to**, and only the section you need.
- **Before changing a function, grep `docs/reference.md` for its name** — that finds the rule, the
  fault it was written for, and the test that guards it, for the cost of a few lines.
- **Do the task asked, then stop.** No unrequested audits, refactors or sweeps. Report findings you
  trip over in one line rather than fixing them.
- **Prefer the helper scripts in `.claude/`** over hand edits of data files: they validate, splice one
  line, and are far cheaper than reading and rewriting a file.
- **Keep the final reply short**: what changed, what was verified, what was not.

## Which checks to run (and which to skip)

Every push runs CI (`.github/workflows/checks.yml`): the fast Node checks as a gate, and **every
Playwright browser suite** as a second opinion. So a session does not need to re-run what CI will run.

| the change | run locally | skip |
|---|---|---|
| Cards, glossary terms, date lines, sources (content only) | the add/fix helper's own validation, then `node .claude/check-style.js`, `node .claude/check-questions.js`, `node .claude/test-card-plans.js` | all browser suites |
| Docs, plans, `CLAUDE.md` | `node .claude/check-docs.js`, `node .claude/test-card-plans.js` | everything else |
| JS logic with no visible change | `node --check app.js` + the ONE suite that guards it (grep `docs/reference.md` for the function's name to find its "Re-run after touching" line) | the other suites |
| Anything a reader SEES (layout, CSS, a new control) | `node --check app.js` + the one relevant browser suite + one screenshot | the rest |
| Before merging a big thread | nothing extra — read CI's result on the PR | — |

The user can override in a prompt: **"skip tests"** means syntax check only; **"full tests"** means run
every relevant suite. Playwright and Chromium are preinstalled in cloud sessions
(`PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`; never `playwright install`).

## Golden rules

- **No remote dependencies, vanilla JS, no build step.** No frameworks, bundlers, npm packages,
  `node_modules` or CDN scripts in the site. It must work from `index.html` directly. No inline
  `<script>`, no `eval` / `new Function` in the site (the CSP in `_headers` depends on it; never relax it).
  **The one exception is a vendored library** (Oct 2026): a small library under a permissive licence
  (MIT, BSD, ISC or Apache-2.0 — never GPL/LGPL/AGPL, non-commercial or share-alike) MAY be copied into
  `vendor/` as a plain, unminified or source-mapped JS file and loaded like any other script, when the
  task's PR says why. Each file has a `vendor/<name>.LICENSE` beside it and a row in `vendor/README.md`
  (name, version, upstream URL, licence, why). Vendored files are lazy (`DATA_BUNDLES` / `ensureData`)
  unless a reader needs them at boot. The offline generators in `.claude/` may use ANY Node library:
  their output is data files and the library never ships — install it outside the repo and reach it
  through `NODE_PATH`, exactly as Playwright is. 📖 `docs/reference.md` "Vendored libraries" has the reasoning.
- **Deploy copy** (2026-12-05): Pages publishes `dist/`, made by `.cloudflare/build.sh` — the repo root WITHOUT dot-entries, `docs/` and root `.md` files (an exclude list; a deploy-time copy, not a build step — the site still runs from `index.html`). Never put a file the site loads in an excluded place. 📖 `docs/deploy.md` — READ BEFORE CHANGING WHAT IS DEPLOYED OR MOVING A FILE THE SITE LOADS.
- **Touch only what the task needs.** Small, surgical diffs. Don't reformat or rename unrelated code.
- **No modern scholar named in a history or geography background** (2026-12-04, repeated 2026-12-05 after
  Egypt and India cards still named them): never "Parker dated…", "Macdonell called…"; state the view, let
  the footnote carry the name. "Modern" means born after 1800. Exceptions: whoever coined, devised or discovered
  the answer term, writers of the period itself, and a person named for what they did (explorer, general, witness).
  Science and philosophy collections may name researchers. `add-card.js` refuses it (`B.modern-scholar`,
  `.claude/scholar-names.js`, allowlist `.claude/scholar-allow.json`); `node .claude/scholar-names.js --list`
  lists the cards still breaking it (📖 `docs/modern-scholars-audit.md` — READ BEFORE FIXING A NAMED SCHOLAR). Never mention Wikipedia in a background.
- **Numbers from 11 up are numerals; a quotation's cite names no translator** (2026-12-06, asked several times): "aged 40",
  "about 18", "13 letters" — never "forty"; `quote.cite` is "Histories 1.32", never "…, trans. A. D. Godley". Enforced by
  `.claude/house-numbers.js` in `add-card.js`'s gate and in CI (`--check`, a ledger of the old backlog that only goes down);
  fix the words on any card you touch. Its header says why the rule kept slipping (check-style.js exits 0; the old rule allowed round words).
- **Spell out prehistoric dates on every new or revised card and glossary entry.** This includes data sections,
  tables, headings and prose. Write `4.5 billion years ago` for `4.5 Bya` or `4.5 Gya`, `2.6 million years ago`
  for `2.6 Mya` and `625.000 years ago` for `625 kya`. Expand both ends of a range. Keep BP dates in BP
  and preserve original source titles. The writers and `node .claude/test-date-line.js` check this rule.
- **One question per card, about the whole term** (2026-12-11, on request): no second or third phrasings, no
  question variety — the `questions` extras were deleted from every card, `CARD_MAX_QUESTIONS` is 1 and `add-card.js`
  refuses any (`add-questions.js` is retired). The one question covers the answer term in general — its main
  significance within the collection's subject and its chief achievements or features — never one specific part of it.
- **Battle and war overviews, including every deck audit.** Check the outcome of the event on the card against
  its sources. Put the winner on the left in blue and the loser on the right in red. Pass the winning side’s
  exact name as `winner` to `.claude/set-overview.js`, or explicit `null` if there is no clear winner.
  Run `node .claude/set-overview.js --check` to verify the order. See “The Overview” in `docs/war-cards.md`.
- **Never fabricate content.** No invented dates, names, figures, citations, authors, DOIs or page
  numbers. If a claim cannot be sourced, soften it or drop it, and say so.
- **Be honest about scope and tradeoffs.** Flag limitations plainly.
- **Changelog + version, on every user-requested change that reaches readers.** Append ONE
  plain-English line to TODAY's entry in `changelog.js` (newest day first; create the day if missing)
  and bump `window.FOLIO_VERSION = { v, released }` at the top of the same file in the same commit.
  `v` is MAJOR.MINOR (minor +1 per release). **`released` is captured, never typed**:
  `date -u "+%Y-%m-%dT%H:%MZ"`. One sentence per item (~120 chars, max 200); one line per KIND of
  change per day (raise an existing "N new cards" line's count instead of adding a second); a day
  title is ≤72 characters (`check-style.js` rule 5). Card/glossary changes are described by count and
  deck only, never naming a card. Items render as HTML (`<b>`, `<i>` allowed). English only.
  **A community deck in `decks/` is not a change to Folio** — no line. **Docs/CLAUDE.md/tooling-only
  changes are not reader-facing** — no line, no bump. `sw.js`'s `VERSION` is a cache generation and is
  NOT bumped for a release. 📖 `docs/changelog-and-version.md` — READ BEFORE CHANGING HOW THE CHANGELOG OR VERSION WORKS.
- **English only** (`MULTILANG = false` in `app.js`). New content needs no translations; the content
  tools drop a supplied `i18n` block. Never put translations into an eager-path file.
- **Commit as you go; push to the branch you were given.** Never push to `main`.

## File map (the essentials)

- `index.html` — shell. **Eager scripts, in order:** `data.js → changelog.js → mission.js → glossary.js →
  artefacts.js → lang-decks.js → date-clues/index.js → fact-clues/index.js → app.js` (read the real list from `index.html`; the four game pools
  `truefalse.js`, `quotes.js`, `crossword.js`, `whatyear.js` are lazy bundles — a reader goes through
  `gamePoolPending` / `ensureData`, 📖 `docs/eager-path.md`). Sizes: `node .claude/check-sizes.js`
  — never quote a size.
- `app.js` — all logic, one IIFE, hash routing via `PAGES`. Navigate it with `.claude/app-map.js`.
- `styles.css` — design system; themes are CSS custom properties, **hex only** (the canvas globe parses
  them). A new theme adds no webfont and must override `.collection-deco`.
- `data.js` + `data-extra/<collection>.js` — the cards, **split in two**: `data.js` holds the light
  half (question, answer, date line, tags, difficulty, locator, war…), `data-extra/` the heavy half
  (abstract, sources, why, quote, image, the `questions` phrasing pool, and the Atlas v2 `places` ids). **Every helper goes through `.claude/card-io.js`**
  (`loadCards`/`writeCards`); a helper that evaluates `data.js` alone sees empty abstracts and does not
  fail. `writeCards` ignores tree edits — edit `COLLECTION_TREE` as text.
- `glossary.js` + `glossary-extra.js` — the glossary, split the same way: `glossary.js` holds every KEY (with
  an empty text) plus dates, aliases, tags; `glossary-extra.js` the definitions and pictures, `glossary-sources.js` the citations (split 2026-12-18: **Cloudflare Pages refuses any one file over 25 MiB and the whole deploy fails** — CI's size step and `build.sh` now say so). Ask
  `k in window.GLOSSARY`, never whether its text is truthy. Go through `.claude/gloss-io.js`.
- `artefacts.js` + `artefacts-extra.js` — the Reliquary pool; go through `.claude/artefact-io.js`.
- `countries.js` (Find it's country descriptions, bundle `atlas2prose`; `country-stats.js`, `country-spans.js` and `country-sources.js` are read by nothing since 2026-10-19), `rivers.js`, `rivers/` (a river locator's own river) — map data,
  **lazy**; the rivers are generated by `.claude/build-rivers.js` / `build-hires-rivers.js` (never hand-edit generated files). **v1's data files are gone** (Phase 5: `world.js`, `timeline.js`, `polities.js`,
  the heightmaps, `us-states.js` … — `docs/atlas.md` §7 lists them, `git show f7aca62:<path>` has them); what the remaining scripts needed from them is frozen in `.claude/atlas-build/frozen/`.
- `listen/` — the Library's read-aloud player, lazy bundle `listen` (`segment.js` pure, `listen.js` the player, `pron/` the generated lexicons, bundle `pron:<id>`).
- `books/<id>.js`, `books/<id>.<lang>.js` — Library texts, lazy, generated by `.claude/fetch-book.js`.
  📖 `docs/library-importer.md` — READ BEFORE ADDING A BOOK OR TOUCHING ANY EXTRACTOR.
- `decks/*.folio-deck.json` + `lang-decks.js` — language decks (re-run `.claude/build-lang-decks.js`
  after changing a deck). 📖 `docs/lang-decks.md` — READ BEFORE TOUCHING ANY DECK OR GENERATOR.
- `docs/*-card-plan.md` — the fixed running orders for every collection (table below).
- `.claude/` — helper scripts and tests. Not part of the site.
- `atlas/` — Atlas v2 (Oct 2026): `atlas.js` (the page; `opts.embed` is the headless hub), `atlas-embed.js` + `atlas-windows.js` (Phase 4: the card windows and Find it, lazy), `study.js` (Phase 3b: the pure study arithmetic — the studied set, the Map / Personal / Full flags, the sentences, the place card's list, the marks' size, shape and fan; also `require`d by `.claude/test-study.js`), `atlas-gl.js` (WebGL2), `atlas-canvas.js` (the still 2D view without
  WebGL2), `atlas-worker.js` (geometry; also the main-thread shim on `file://`), `atlas-format.js` (the `.bin` reader shared with
  the checkers), `vendor/earcut.js`; `atlas/data/` — generated: `topology.bin` + `tiles/`, `water.bin` + `water/`, `relief/`, `relief-detail/` (the 15″ hillshade, one JPEG per 2.5° land tile, `build-relief-detail.js`, 2026-10-25), `biomes/` (the biome land tint, a class raster — on by default, the Legend's Biomes switch and each window's leaf button; `build-biomes.js`, `check-biomes.js` in CI, `test-atlas-biomes.js`; docs/atlas.md §2 "Biomes", 2026-12-05),
  `gazetteer.js`, `places.js` (the places the cards need beyond the gazetteer, Phase 3a), `card-places.js` (the LIGHT card → places index, Phase 3b, built by `build-card-places.js`, 200 KB budget), `glossary-places.js` (term → registry id for the glossary popup's pin on the Atlas, Phase 3c, `build-glossary-places.js`), `polity-index.js` (polity names and the year ranges each is mapped, for the search, Phase 3c, `build-polity-index.js`), `history-wars.bin` + `.bin.js` (Phase 4c: the war windows' slice of `history.bin`, 1.8 of its 9.1 MB, with its own small `file://` twin; `build-war-slice.js --check` in CI fails when it lags — run `build-war-slice.js --install` after any rebuild of `history.bin` or `wars.js`), `country-names.js` (the 257 countries and the 55 v1 spellings), `card-faces.js` + `card-neighbours.js` (a map card's key → engine entity; the "describe the map" sentence), `findit-areas.js` (Find it's frozen area rings), `credits.js`, and the `.bin.js` twins for `file://` (at most 12 MB in all). `.claude/atlas-build/` — the pipeline (`npm ci` there;
  nothing ships; `frozen/` holds what v1's deleted files still gave it). Routes: `#map` (the Atlas; `#map2` redirects to it and `#map/<year>/<name>` still opens), `#credits` (Sources and credits, linked from Settings, the home footer,
  About and the map's `?`).
- `_headers` — CSP. `manifest.json`, `icon*.svg`, `sw.js` — PWA (never registered on a dev origin).

## Invariants that fail silently (one line each — grep `docs/reference.md` before touching)

- **Lazy data**: `DATA_BUNDLES` / `ensureData(name)`. A lazy file whose global is read at boot needs an
  `after` hook re-applying `ADMIN_EDITS`. 📖 `docs/eager-path.md` — READ BEFORE SPLITTING ANYTHING OFF THE EAGER PATH.
- **Admin card edits save to the card files** (2026-12-17): the editor's Save posts `{id, fields, base}` to `/api/admin-save`
  (`functions/api/admin-save.js`, a Pages Function holding `GITHUB_TOKEN`), which splices the card's one line in `data.js` and
  `data-extra/` through `admin/card-lines.js` (the format `card-io.js` shares) and commits "Admin edit: <id>" to `main`; 409
  when `base` is stale. `cards` / `cardTimeline` are never published to or adopted from `content_overrides`; every other kind
  (created cards, the tree, glossary, quotes, pools, artefacts…) is still an `ADMIN_EDITS` delta through that row — after baking
  those, remind the user to reset the row. Dev origins never save, publish or adopt (`isDevOrigin`).
  📖 `docs/admin-editor.md` — READ BEFORE TOUCHING THE ADMIN AREA.
- **Accounts/sync**: offline-first, `progressBlob()` PATCHed whole; anything that grows per review gets
  its own table, never `PROGRESS_FIELDS`. **A push is conditional on `updated_at` and a reconcile merges per field against `S._supaBase`** — never adopt one
  blob over another (2026-12-04, study lost between two devices; `test-account-switch.js` §6b). 📖 `docs/accounts-sync.md` — READ BEFORE TOUCHING SIGN-IN OR SYNC.
- **Scheduler** (`sched*`, FSRS) is pure and arithmetic-tested. 📖 `docs/scheduler.md` — READ BEFORE TOUCHING THE SCHEDULE.
- **Daily study / deck limits**: 📖 `docs/daily-study.md` — READ BEFORE TOUCHING THE REVIEW OR A DECK'S OPTIONS.
- **Minigames** draw cards only through `gameCardIdSet()`; daily draws only through `dayPick()`.
- **Card timeline** (Oct 2026): the light field `card.timeline` (`{at}` an event, `{from,to}` a period) is the ONE switch — it shows the section AND makes the card a neighbour; nothing is read off the date line. Write it with `node .claude/set-timeline.js` (refuses a kind that is not event/era/battle/war — **except a ruler** (2026-11-20): an emperor, king, president or prime minister gets the section, its reign as a period; `node .claude/set-ruler-timelines.js --write` sets every ruler's from the reign row, `--check` lists one missing); the editor's switch is the delta `ADMIN_EDITS.cardTimeline[id]` ("none" | {at} | {from,to}; `cardTimelineField` resolves, `serializeCardData` bakes it — never `ADMIN_EDITS.timeline`, v1's ignored map delta); the section sits directly below the Atlas box (the “What came of this” links sit directly above the Atlas) and shows the three cards before and the three after on every width (2026-12-13; the whole-collection rail of the same day was reverted on request), opens with the card's own name centred, and a crowded rail is dragged by script for every pointer (`tlDrag`, the box `touch-action:pan-y`); a neighbour's name opens its glossary term; `test-card-timeline.js` guards it. 📖 `docs/reference.md` "Card timeline".
  📖 `docs/minigames.md` — READ BEFORE ADDING A GAME OR CHANGING A POOL.
- **Atlas (`#map`, Atlas v2 since Phase 5, Oct 2026; v1 is deleted)**: 📖 `docs/atlas.md` — READ BEFORE TOUCHING THE ATLAS, ITS DATA, ITS ROUTES, A CARD WINDOW OR FIND IT; its §0 holds every Atlas rule that used to sit here (moved 2026-12-17) — grep it for the name you are touching. The few that fail worst:
  every file under `atlas/data/` is GENERATED (`.claude/atlas-build/`, a `sources` header) — never hand-edit one; never touch `topology.bin`, `tiles/`, `water*` or `relief/` without the land files staying byte-identical; run `node .claude/atlas-build/check-core-cache.js --install` after ANY edit to `atlas-worker.js`, `atlas-format.js`, `vendor/earcut.js` or `topology.bin`; the frame gate `test-atlas-perf.js` must be green on every head; `#map2…` and v1's `#map/<year>/<name>` must keep working for ever (`test-atlas-redirects.js`); a state's borders for a card window go through a border pack, never a `history.bin` rebuild.
  📖 `docs/atlas-v2-design.md` — READ BEFORE BUILDING ANY PART OF ATLAS V2.
  📖 `docs/atlas-v2-build.md` — READ BEFORE RUNNING OR CHANGING ANY SCRIPT IN `.claude/atlas-build/`.
  📖 `docs/atlas-v2-card-windows.md` — READ BEFORE TOUCHING `startCardGlobe`, A CARD WINDOW OR FIND IT.
  📖 `docs/atlas-v2-border-audit.md` — READ BEFORE ADDING OR CHANGING A GEOMETRY FIX.
  📖 `docs/atlas-v2-polity-qids.md` — READ BEFORE TOUCHING A POLITY'S QID.
  📖 `docs/atlas-v2-border-packs.md` — READ BEFORE ADDING A STATE'S BORDERS.
  📖 `docs/atlas-v2-admin1-layer.md` — READ BEFORE ADDING ANY COUNTRY'S STATES OR PROVINCES.
  📖 `docs/atlas-v2-historical-coastlines.md` — READ BEFORE TOUCHING THE LAND-CHANGE LAYER OR PROPOSING ANY COAST BY YEAR.
- **Map cards / locators / war cards**: 📖 `docs/map-cards.md` and 📖 `docs/war-cards.md` — READ BEFORE CHANGING EITHER FORMAT. **A state of the past as the question (2026-11-19)**: the `past-states` map layer is generated from `history.bin` (`build-card-faces.js` `PAST_LAYERS`; year = `entityExtent`'s greatest extent), the window waits for the whole history and is the plain sentence where it cannot have it (`pastLayer` in `atlas-windows.js`), and an `hs-` card's question and `Map year` row name the layer's year; `test-past-states.js` guards it (docs/map-cards.md, last section). The Peloponnesian War's two sides are drawn year by year from `.claude/atlas-build/war-poleis.json` (an authored, cited table of poleis; `build-war-extents.js` → `history.bin`); `card.members` may carry `year` + `groups` (the League on the borders of 1920, from the `snapshot` `*_1920` series of `polity-spec.json`, which never answer a war side or a card's place).
- **Areas in windows (2026-12-04)**: an island, lake, sea, range or region a card or glossary window is about is SHADED from `atlas/data/area-outlines.js` (generated by `.claude/atlas-build/build-area-outlines.js`, OSM answers cached in `area-outlines-osm.json`; then `build-card-faces.js --install` for `marks.outline`), never a dot. 📖 `docs/atlas-v2-card-windows.md` "Areas shaded, never a dot".
**Card creation and audits at all difficulties (2026-12-23).** Apply these rules to every collection, including administrator-edited cards. Earlier protection lists and image pauses are historical. The combined audit in `docs/combined-audit.md` governs conflicts with older instructions.
- Include a table at every level. Prefer a cited, subject-specific `example.table`. Cards without one show a history of their topic. Check the sequence and write a cited history table if the card lacks enough evidence for the automatic one.
- Use the strongest identifying clues, including non-date facts in the data section. Keep all dates out of questions.
- Reconcile dates with other collections, glossary, background, timelines and chronology pins. Use day, month and year whenever supported. Check the previous version before shortening any date. Retain uncertainty and name differing scopes or conventions.
- For service until death, show accession or the start of service and a single death row. Keep the full period on the timeline. Put age in parentheses after a date and place in a dim continuation row.
- Remove unused sources and renumber every affected reference. Check the image even on a previously illustrated card. Use `node .claude/review-card-images.js gr-001:gr-100` with the actual range, adding `--replace` for replacement candidates, and inspect the files and licences before installation. Use `mountain`, `hill` or `peak` for individual summit locators.
- Run `node .claude/test-card-standards.js` before shipping. Resolve differences in the same change wherever the evidence allows.

- **The date line is called the "data section"** wherever a reader or the owner sees it (2026-12-19, on request, "to avoid confusion"; it was the "number section" from 2026-12-10); code, fields and helpers keep `answerDate` / `set-date-line.js`. **It lists the FOUR key tidbits a beginner would memorise with the answer** (2026-12-19, on request: a person's birth, death, reign or title and chief achievement; a god's aspect, temple, parents; a battle's date, numbers, outcome; a building's dates and size), a row may state a fact with no number, **its dated rows run in chronological order**, and **the question may use its non-date facts**; its facts may come from any credible source, not Wikipedia only (2026-12-19, on request); World History `wh-001`–`1000`, Ancient Rome `rm-001`–`1000` and Ancient Egypt `eg-001`–`1000` done, the rest still to audit (📖 `docs/date-lines.md` — READ BEFORE AUDITING A DATA SECTION, its section "The four tidbits").
- **Date questions are written by hand** (2027-01-02, on request), under the card questions' own rules. The text is in `date-clues/<prefix>.js` (lazy); the eager
  `date-clues/index.js` says which exist, and **an unwritten one is never asked** (`dateWritten`). A new or re-dated card needs its questions written: `node .claude/date-questions.js`. 📖 `docs/date-questions.md` — READ BEFORE WRITING A DATE QUESTION OR CHANGING A DATED ROW'S LABEL.
- **Fact questions are written by hand too** (2027-01-02, on request): every other value in a data section has its own sentence in `fact-clues/<prefix>.js`, an unwritten one is
  never asked (`factWritten`, eager `fact-clues/index.js`), and the boxes of geography and artwork cards have one wording a label (`FIGURE_QUESTIONS`). A new or changed card needs them written:
  `node .claude/fact-questions.js`. 📖 `docs/fact-questions.md` — READ BEFORE WRITING A FACT QUESTION OR CHANGING A DATA SECTION'S ROWS.
- **Family trees** (2026-12-12): ONE shared graph per family in `families.js` (lazy bundle `families`); a card carries only the LIGHT pointer `family: "<family>:<person>"` (Jupiter `roman-gods:jupiter`, Mars `roman-gods:mars` — the same graph), never a tree of its own. Drawn by `cardFamilyHTML` / `famMount` as the explorer (one generation up and down around the focus, lines between relatives, a click re-centres). A new tree goes INTO the family that already holds any of its people; `check-families.js` (CI), `test-family-explorer.js`. 📖 `docs/family-trees.md` — READ BEFORE ADDING ONE.
- **Date-line citations** are derived at render time (`dateLineCites`); the admin editor's panel stores a per-row override in the light field `dateCites` (`dateLineRowCites`); `test-date-cites.js`.
- **Footnotes**: markers are written EMPTY (`<sup class="fn" data-fn="N"></sup>`); `wireFootnotes`
  numbers them. 📖 `docs/source-footnotes.md` — READ BEFORE TOUCHING THE APPARATUS.
- **Glossary Atlas windows (2026-10-23)**: a popup's map is for a term that IS a location only (the town, never the treaty — `locationClass` in `build-glossary-places.js` decides by tags), a state or a people shaded at the year of its greatest extent, the card windows' zoom / recentre / relief buttons (2026-10-24; no globe button), never a `placesSeen` write; `atlas/data/glossary-places.js` format 2 is generated (`--install`; `check-places.js` fails when it lags); `test-gloss-atlas-window.js` guards it. 📖 `docs/glossary-atlas-windows.md` — READ BEFORE TOUCHING THE GLOSSARY POPUP'S MAP, ITS TABLE OR `mountGlossAtlas`.
- **Community decks** never enter `CARDS` / the tree / `window.GLOSSARY`; `uDeckNormalize` is the one
  ingest choke point; bump `SANITIZE_REV` when a sanitizer changes. **The Studio repaints in place**
  (`studioRepaint`, never `render()`), a field opens on one tap (`tapEdit`), the built-in card opens in its
  short form (`compact`), a list is previewed before it is stored (`openPasteCards`), and there is no picture
  upload on purpose — `docs/community-decks.md` "The authoring audit"; `test-deck-authoring.js` guards it.
  📖 `docs/community-decks.md` — READ BEFORE TOUCHING ANY OF IT.
- **Never name a CSS class `ad-…`** (ad blockers hide it; `adBaitCheck` in `test-layout.js`).
- **Units and spelling** are rendering passes over text nodes (`unitizeTree`, `spellTree`); content is
  authored metric-first with imperial in brackets, and in British spelling.
  **Place names follow the reader's English** (`SPELL_NAMES`, Oct 2026): content says Gulf of Mexico, Denali and Lake Ontario, an American reader sees Gulf of America, Mount McKinley and Lake America (cards, glossary, Atlas labels via `FolioPlaceNames`); one-way; `.keep-name` protects a name a sentence must keep.
  **Dates (2026-11-18)**: BCE / CE is authored; a BC / AD reader gets a third pass (`eraTree`, after spelling; the Atlas's year box asks `window.FolioEra()`); `test-era.js`.
  **A quotation carries `.verbatim` and both passes skip it** (the Home daily quote, a card's quote block, Who said it?, the admin's quote lists — `test-quotes-verbatim.js`); mark any new one.
  📖 `docs/reader-settings.md` — READ BEFORE CHANGING EITHER.
- **Library**: 📖 `docs/library-feature.md` — READ BEFORE TOUCHING THE LIBRARY.
- **Library texts (Nov 2026 audit)**: never hand-edit `books/`. A slip no printing can have meant is an entry in `.claude/book-emend.json` (a row, or a rule; `fixes` in fetch-book.js is for a slip read off the printed page), a wrong glossary link a row in `.claude/book-gloss-off.json`; `node .claude/book-emend.js --apply <id>` writes both into the book (`emended`, `glossOff`, `glossOffIn`) and seals it in `book-emend.lock.json`. A correction inside a passage a card quotes breaks the card — `check-cards.js` says which. The reader curls quotation marks one for one (`bookQuotes`), unlinks a glossary term dated after the book and, before 1500, a modern state (`unlinkLaterTerms`). `fetch-book.js` ends every import with `book-checks.js <id>`; CI gates on `check-library.js` (the catalogue row, the importer's entry and the shipped file agree — five books once fell off the shelf), `book-emend.js --check`, `test-book-quotes.js`. A row's `year` is the EARLIEST year its `written` states, and every row declares a `tradition` and a `form` (`BOOK_TRADITIONS` / `BOOK_FORMS`; `check-library.js`). **The Library page is two pages** (Nov 2026): from 1100px the Reading room (filters, rows, a pane; a click selects, a double click or Enter opens), below it the Desk (the book in hand, the others in progress, four figures) over the timeline shelf — `libWide()`, `test-library-room.js`; 📖 `docs/library-feature.md` "The Reading room and the Desk". The Popularity order counts OPENINGS (`book_stats.opens`). **A book's own pictures** (Dec 2026) never go into `books/<id>.js`: a row of `.claude/book-figures.json` (Commons file, chapter, an `after` phrase, the printed caption), `node .claude/book-figures.js --write <id>` → `books/figures/<id>.js`, `figures: true` on the catalogue row; `bookFigsApply` places them outside the highlight offsets (`--check` in CI, `test-book-figures.js`; 📖 `docs/library-feature.md` "A book's own pictures"). **Listen** (Dec 2026): the device voice reads a book sentence by sentence (`listen/listen.js`; the voice owns the reading place, pause restarts the sentence) — 📖 `docs/library-feature.md` "The read-aloud player", `test-listen.js`. 📖 `docs/library-audit.md` — READ BEFORE ADDING, RE-IMPORTING OR CORRECTING A BOOK.
- Other areas each have a doc — find it in `docs/README.md`.

## Generating cards & glossary entries

**Glossary descriptions only** use three to five sentences and 100–120 rendered words. Define the subject first.
Use four or five sentences when that makes a dense explanation easier to follow. Cite each sentence, using
at least three distinct verified works overall, a majority open. Check the date under the popup
title against the sources and paired cards. Give the most precise defensible date or period and
identify what it dates. Record why a date is inappropriate if the heading should stay blank. Run `node .claude/gloss-audit.js --check` after changes and follow
`docs/glossary-audit.md` to reconcile the register. A screen alone never counts as individual review.

**📖 `docs/card-authoring.md` — READ BEFORE WRITING A CARD OR A GLOSSARY TERM.** It is the complete,
self-contained spec (every field, every length, every style rule, a worked example) — the same file
the user pastes into ChatGPT, so the two always agree. Then read **only the section of the
collection's plan** covering the cards you are writing, plus the plan's short scope sections if you
have not this session.

- **The next cards**: `node .claude/next-cards.js <prefix> [n]` prints the next `n` unwritten plan
  lines with their deck ids — no need to open the plan file to find them.
- **Write one card**: `node .claude/add-card.js <card.json> <deckId>` (**always pass the deck id**, or
  it files into China). **It also runs the collection's refinement audit on the card and refuses any fault** (2026-12-04,
  `.claude/audit-gate.js`: the greece-audit rules — author caps, half modern, no date in a question, the date
  line's rules, … — through the gr/wh/rm/cnh/eg wrapper, else under the card's own prefix; leads only print; on
  `--replace` a fault the shipped card already had is a lead, a new one refused). No flag skips it. **It also resolves the card's Wikipedia article** and writes it as `wiki` (see
  "Wikipedia links" below) — read its output: a link marked CHECK wants a glance, "no dedicated article"
  is a normal answer, and "NOT RESOLVED" prints the command that finishes it. **Write one term**: `node .claude/add-glossary.js <entry.json>` — it
  **overwrites an existing term in silence**, so grep `glossary.js` for the slug first.
- **Import a batch** (from ChatGPT or written in bulk): `node .claude/import-batch.js <batch.json>` —
  adds the glossary terms (refusing existing slugs), then each card, and writes anything refused to a
  `.rejected.json` beside the input for fixing. **Verify every citation before committing** (curl each
  URL; `node .claude/check-citations.js --card=<id>`): a ChatGPT citation is a claim, not a fact.
- **An answer is unique within its collection, never across the site** (2026-11-26, on request): a Russia card answers the
  *Cuban Missile Crisis* although World History and the United States already do — use the line's plain, most famous term,
  and never steer away from it because ANOTHER collection owns it. Only a twin inside the same collection is steered
  (`add-card.js` refuses it; `--allow-twin` for two different things that share a name). **This retires "`ww2-133`'s
  rule"** ("the line has no term of its own left to teach"): a term held by another collection or by the glossary is no
  reason to steer. 📖 `docs/answer-steer-audit.md` — READ BEFORE REWRITING A CARD TO ITS FAMOUS TERM (the cards steered that way before the rule changed).
- **The plan is the authority**: the next card is the lowest unwritten number; don't create decks;
  a plan line is a subject to research, not a fact — retitle a line in the same commit when research
  says so.
- Other writers: `add-sources.js` (citations onto existing content), `set-date-line.js`,
  `fix-field.js`, `add-questions.js`, `add-card-links.js` (why / leadsTo), `add-locators.js`,
  `add-card-wars.js`, `add-card-difficulty.js`, `add-card-tags.js`, `mark-undatable.js`,
  `set-facts.js`, `add-images.js`, `set-overview.js` (a battle's or war's Overview — two sides, the end, the consequences — the heavy field `overview`; lifts the date line's Troops and Result rows; docs/war-cards.md "The Overview"), `add-places.js` (the Atlas v2 `places` ids on one card; `migrate-places.js` derives
  them from `locator` / `war` / `map`, `atlas-build/add-place.js` adds a place to the registry) — each documents itself in its header.
- After a batch: `check-style.js`, `check-questions.js`, `node .claude/check-cards.js --prefix=<p>`
  (report only), `test-card-plans.js`.
- **Wikipedia links** (the "Learn more" tile at the foot of a card, `learnMoreHTML`): `.claude/wiki-links.json` maps
  each card to its dedicated article and `node .claude/apply-wiki-links.js` writes it onto the cards as the heavy
  field `wiki` — the only writer of that field; never set it by hand. **A new card gets its link automatically**:
  `add-card.js` and `import-batch.js` run `find-wiki-links.js` + the applier for the cards they write (needs the
  network; `--no-wiki` skips it; a `--replace` re-resolves only if the answer changed). A card whose answer is a
  descriptive phrase has no article and shows no tile — that is an answer, not a fault. If Wikipedia could not be
  reached the output prints the command to run later, and CI's `node .claude/apply-wiki-links.js --check` (offline)
  fails until it is. To correct a link, edit its entry in `wiki-links.json`, add `"manual": true` (a re-run then never
  overwrites it) and run the applier. 📖 `docs/wikipedia-links-audit.md` — READ BEFORE CHANGING A CARD'S LINK OR THE RESOLVER (the cards still needing a human decision).

📖 `docs/combined-audit.md` — READ BEFORE AUDITING A HUNDRED CARDS OF ANY COLLECTION (every audit in one pass, many threads at once).

### The planned collections

| collection or deck | id | prefix | plan | decks / leaves | state |
|---|---|---|---|---|---|
| World History | `col-8` | `wh-` | `docs/world-history-card-plan.md` | 8 / 39 | complete; all 1000 through the combined audit with a second reading, Dec 2026 (records: `docs/full-audits/wh-001-100.md` … `wh-901-1000.md`) |

📖 `docs/wh-refinement-audit.md` — READ BEFORE TOUCHING ANY `wh-` CARD (the Oct 2026 refinement: Greece's rules plus deep time, batches, ledger; `node .claude/wh-audit.js`). 📖 `docs/wh-chronology.md` — READ BEFORE WRITING A DATE ON A `wh-` CARD.

| Ancient Greece | `col-13` | `gr-` | `docs/greece-card-plan.md` | 6 / 19 | complete |

📖 `docs/greece-refinement-audit.md` — READ BEFORE TOUCHING ANY `gr-` CARD (the Sep 2026 refinement: rules, batches, ledger; `node .claude/greece-audit.js`, and `add-card.js --replace`). 📖 `docs/greece-chronology.md` — READ BEFORE WRITING A DATE ON A `gr-` CARD. A card's source bar is tiered by difficulty (`srcTargetFor`: 1 → 9 … 5 → 5). `node .claude/test-why-markers.js` guards Think-it-through markers.

| Ancient Rome | `col-40` | `rm-` | `docs/rome-card-plan.md` | 7 / 25 | complete |

📖 `docs/rome-refinement-audit.md` — READ BEFORE TOUCHING ANY `rm-` CARD (the Oct 2026 refinement: Greece's rules plus tradition against fact, batches, ledger; `node .claude/rm-audit.js`; the harness is `.claude/wh-refine/` with `REFINE_PREFIX=rm-`). 📖 `docs/rome-chronology.md` — READ BEFORE WRITING A DATE ON AN `rm-` CARD.

| United States | `col-41` | `us-` | `docs/us-card-plan.md` | 9 / 33 | complete: 1000 plan lines, 1000 cards |
| Russia | `col-42` | `ru-` | `docs/russia-card-plan.md` | 9 / 29 | complete: 1000 plan lines, 1000 cards |
| India | `col-43` | `in-` | `docs/india-card-plan.md` | 9 / 31 | complete: 1000 plan lines, 1000 cards |
| China | `china` | `cnh-` | `docs/china-card-plan.md` | 7 / 39 | complete: 1000 plan lines, 1000 cards (`cnh-070` retired in Sep 2026, rewritten as *Shang bronze inscriptions* in Oct 2026 on request); all 1000 refined, Nov 2026 (pictures and locators still to redo) |

📖 `docs/china-refinement-audit.md` — READ BEFORE TOUCHING ANY `cnh-` CARD (the Nov 2026 refinement: Greece's rules plus legend against history, the Chinese name, house spellings, the myth register, batches, ledger; `node .claude/cnh-audit.js`, `node .claude/check-cnh-spellings.js`; the harness is `.claude/wh-refine/` with `REFINE_PREFIX=cnh-`). 📖 `docs/china-chronology.md` — READ BEFORE WRITING A DATE OR A NAME ON A `cnh-` CARD.

| Ancient Egypt | `egypt` | `eg-` | `docs/egypt-card-plan.md` | 9 / 26 | complete: 1000 plan lines, 1000 cards; `eg-001`–`100` refined, Nov–Dec 2026 (pictures and locators paused) |

📖 `docs/egypt-refinement-audit.md` — READ BEFORE TOUCHING ANY `eg-` CARD (the Nov 2026 refinement: Greece's rules plus a construct chronology, dynasties as dates, legend against history, the myth register, batches, ledger; `node .claude/eg-audit.js`, `node .claude/check-eg-spellings.js`; the harness is `.claude/wh-refine/` with `REFINE_PREFIX=eg-`). 📖 `docs/egypt-chronology.md` — READ BEFORE WRITING A DATE OR A NAME ON AN `eg-` CARD.

| The Second World War | `ww2` | `ww2-` | `docs/ww2-card-plan.md` | 8 / 30 | live |
| The First World War | `ww1` | `ww1-` | `docs/ww1-card-plan.md` | 9 / 37 | empty |
| Great Britain | `greatbritain` | `gb-` | `docs/great-britain-card-plan.md` | 9 / 40 | empty |
| The Middle Ages | `middleages` | `ma-` | `docs/middle-ages-card-plan.md` | 9 / 40 | empty |
| The Netherlands | `netherlands` | `nl-` | `docs/netherlands-card-plan.md` | 9 / 40 | empty |
| Architecture | `arch` | `arch-` | `docs/architecture-card-plan.md` | 9 / 39 | empty |
| Middle-earth | `middleearth` | `mid-` | `docs/middleearth-card-plan.md` | 9 / 40 | empty |
| Westeros | `westeros` | `wes-` | `docs/westeros-card-plan.md` | 9 / 41 | empty |
| The Cold War | `coldwar` | `cw-` | `docs/coldwar-card-plan.md` | 9 / 36 | empty |
| The Viking Age | `vikingage` | `vk-` | `docs/vikingage-card-plan.md` | 9 / 39 | empty |
| Japan | `japan` | `jp-` | `docs/japan-card-plan.md` | 9 / 34 | complete: 1000 plan lines, 1000 cards |
| Psychology | `psych` | `ps-` | `docs/psychology-card-plan.md` | 9 / 38 | complete: 1000 plan lines, 1000 cards |
| Philosophy | `phil` | `phi-` | `docs/philosophy-card-plan.md` | 9 / 38 | live: 100 cards, contiguous — next is `phi-101` |
| Biology | `bio` | `bio-` | `docs/biology-card-plan.md` | 9 / 46 | live |
| Palaeontology | `paleo` | `pal-` | `docs/palaeontology-card-plan.md` | 10 / 46 | live: 200 cards including 100 reused Dinosaurs cards (see plan appendix), next is `pal-141` |
| Astronomy | `astro` | `astro-` | `docs/astronomy-card-plan.md` | 9 / 45 | live: `astro-001`–`900` written, next is `astro-901` |
| Economics | `econ` | `ec-` | `docs/economics-card-plan.md` | 9 / 40 | live: `ec-001`–`200` written, next is `ec-201` |
| Korea | `korea` | `ko-` | `docs/korea-card-plan.md` | 9 / 43 | live |
| France | `france` | `fr-` | `docs/france-card-plan.md` | 9 / 43 | live: `fr-001`–`100` written, next is `fr-101` |
| Ancient Mesopotamia | `mesopotamia` | `me-` | `docs/mesopotamia-card-plan.md` | 9 / 40 | live, `me-001`–`me-300` written, next is `me-301` |
| Visual Art | `art` | `art-` | `docs/art-card-plan.md` | 9 / 39 | 30 cards, contiguous — next is `art-031`; not a history collection (artwork-card format) |
| Geography | `geo-us` | `geo-` | `docs/geography-card-plan.md` | 5 / 5 | complete: map decks, plus water (`geo-801`–`840`) and mountains (`geo-901`–`940`), map questions on a locator (`locator.ask`, `cardLocatorFront`) |
| World Geography | `geo-world` | `gw-` | `docs/world-geography-card-plan.md` | 5 / 5 | complete but 3 deferred: map decks, plus water (`gw-801`–`850`), mountains (`gw-901`–`950`) and the largest islands (`gw-301`–`330`, 2026-11-19), map questions on a locator |
| Flags | `flags` | `fl-` | `docs/flags-card-plan.md` | 2 / 2 | complete (4 deferred) |
| Draw the flags | `flags` | `fd-` | `docs/flags-draw-card-plan.md` | 2 / 2 | complete (4 deferred) |
| China (Geography) | `geo-china` | `gc-` | `docs/china-geography-card-plan.md` | 4 / 4 | complete: map decks, plus water (`gc-801`–`840`) and mountains (`gc-901`–`940`), map questions on a locator (`locator.ask`) |
| Russia (Geography) | `geo-russia` | `gru-` | `docs/russia-geography-card-plan.md` | 4 / 4 | map decks complete (`gru-502` deferred); water complete (`gru-801`–`840`), mountains 33 of 40 (`gru-901`–`940`; seven ranges deferred, no honest spine), map questions on a locator (`locator.ask`) |
| India (Geography) | `geo-india` | `gin-` | `docs/india-geography-card-plan.md` | 5 / 5 | live: 34 cards — states `gin-001`–`018` and capitals `gin-501`–`508`, `511`–`518` on the `india-states` map layer (`gin-509`, `510` deferred, plan "As written"); next is `gin-019`; the cities and physical decks (`gin-701` on, locator map questions) are not begun |
| Japan (Geography) | `geo-japan` | `gjp-` | `docs/japan-geography-card-plan.md` | 5 / 5 | complete: 274 cards — the 47 prefectures `gjp-001`–`047` and the 47 capitals `gjp-501`–`547` on the `japan-prefectures` map layer, the 100 most populous other cities `gjp-701`–`800`, the 40 waters `gjp-801`–`840` and the 40 mountains, volcanoes and plains `gjp-901`–`940` (2026-12-19) as locator map questions |
| Europe (Geography) | `geo-europe` | `geu-` | `docs/europe-geography-card-plan.md` | 5 / 5 | planned (2026-12-19), no cards: 55 countries and 53 capitals as twins of World Geography's `gw-` cards (UN M49 regions; the twin check must exist before the first), 100 cities (UN WUP 2025), 50 water and 50 mountains locators; the three locator decks can start now |
| Asia (Geography) | `geo-asia` | `gas-` | `docs/asia-geography-card-plan.md` | 5 / 5 | planned (2026-12-19), no cards: 52 countries and 51 capitals as twins of World Geography's `gw-` cards (UN M49 regions; the twin check must exist before the first), 100 cities (UN WUP 2025), 50 water and 50 mountains locators; the three locator decks can start now |
| Africa (Geography) | `geo-africa` | `gaf-` | `docs/africa-geography-card-plan.md` | 5 / 5 | planned (2026-12-19), no cards: 56 countries and 62 capitals as twins of World Geography's `gw-` cards (UN M49 regions; the twin check must exist before the first), 100 cities (UN WUP 2025), 50 water and 50 mountains locators; the three locator decks can start now |
| North America (Geography) | `geo-north-america` | `gna-` | `docs/north-america-geography-card-plan.md` | 5 / 5 | planned (2026-12-19), no cards: 38 countries and 38 capitals as twins of World Geography's `gw-` cards (UN M49 regions; the twin check must exist before the first), 100 cities (UN WUP 2025), 50 water and 50 mountains locators; the three locator decks can start now |
| South America (Geography) | `geo-south-america` | `gsa-` | `docs/south-america-geography-card-plan.md` | 5 / 5 | planned (2026-12-19), no cards: 13 countries and 15 capitals as twins of World Geography's `gw-` cards (UN M49 regions; the twin check must exist before the first), 60 cities (UN WUP 2025), 40 water and 40 mountains locators; the three locator decks can start now |
| Oceania (Geography) | `geo-oceania` | `goc-` | `docs/oceania-geography-card-plan.md` | 5 / 5 | planned (2026-12-19), no cards: 24 countries and 24 capitals as twins of World Geography's `gw-` cards (UN M49 regions; the twin check must exist before the first), 28 cities (UN WUP 2025), 40 water and 40 mountains locators; the three locator decks can start now |
| Historical States | `geo-states` | `hs-` | `docs/historical-states-card-plan.md` | 7 / 7 | live: 35 of 137 written — the whole first deck (`hs-001`–`016`), `hs-101`–`109`, and the first two of each other period deck; a state of the PAST as the map question (layer `past-states`, drawn at the year of its greatest extent from `history.bin`; the question names that year and `build-card-faces.js --check` holds it) |

**Dinosaurs (`dino`) is DORMANT** (2026-11-12): out of the tree, its plan kept, its cards renumbered into Palaeontology; `DINO_TO_PAL` / `migrateDinoIds` in `app.js` carry readers' progress — keep that table equal to the plan's appendix. **Philosophy's card ids are `phi-NNN`** (renamed from `ph-NNN` on 2026-11-26; its deck ids stay `ph-…`): `PH_CARD` / `idRemap` in the same migration carry progress, the review archive and a stored admin overlay (`normalizeAdminEdits`) — never reuse a `ph-NNN` id.

The lowest unused id for a prefix (substitute it); `next-cards.js` does this and also prints the topic:

    node -e "global.window={};require('./data.js');const h=new Set(window.CARD_DATA.map(c=>c.id));for(let i=1;i<=1000;i++){const id='jp-'+String(i).padStart(3,'0');if(!h.has(id)){console.log(id);break}}"

`node .claude/test-card-plans.js` checks this table against the tree and the plans — re-run it after
editing a plan, the tree, or this table.

## Testing (mechanics)

- `node --check app.js` before anything else. Data files load under Node after `global.window = {}`.
- Browser suites are `.claude/test-*.js` (Playwright, headless Chromium). Find the one guarding a
  function by grepping `docs/reference.md` for the function name near "Re-run after touching".
- Install Playwright **outside the repo** (nothing but `vendor/` ships a library) and reach it through `NODE_PATH`:
  `mkdir -p "$SCRATCH/pw" && cd "$SCRATCH/pw" && npm init -y && npm i playwright`, then run a suite
  with `NODE_PATH="$SCRATCH/pw/node_modules" node .claude/test-<name>.js` — exactly as CI does.
- `page.goto()` to a URL differing only in `#fragment` does not reload; use `page.reload()`.
- Put Unicode test strings in a file, not inline `node -e`.

## Environment

- Cloud sessions clone from GitHub, push to a feature branch, and the user merges the PR from their
  phone (merge = deploy). This file is the only memory a cloud session has.
- Outbound HTTPS goes through a proxy; Node's `fetch` needs `NODE_USE_ENV_PROXY=1` (curl does not).
  `node .claude/check-reach.js` says which scholarly hosts answer — never assume a host is shut.
- Supabase: schema in `.claude/supabase-schema.sql`; the live project has every block up to section 17 —
  **section 18 (`delete_my_account`, Nov 2026) is the owner's to run**; until then the account page's
  Delete account says it is not set up (📖 `docs/accounts-sync.md` "The account page, compacted"). **Section 19
  (link-only sharing, status `unlisted`, Nov 2026) is the owner's to run too**; until then the Studio's "Only
  people with the link" is refused with a sentence (`linkOnlyMsg`). **Section 20 (how many times a Library
  book has been opened, `book_stats.opens` + `bump_book_open`, Nov 2026) is the owner's to run as well**; until
  then the Library's Popularity order is by readers and says so. Every feature
  must degrade to a sentence on a database missing a later block.
- Never rewrite git history; the repo is ~0.5 GB and that is expected.
