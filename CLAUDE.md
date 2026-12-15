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
- **One question per card, about the whole term** (2026-12-11, on request): no second or third phrasings, no
  question variety — the `questions` extras were deleted from every card, `CARD_MAX_QUESTIONS` is 1 and `add-card.js`
  refuses any (`add-questions.js` is retired). The one question covers the answer term in general — its main
  significance within the collection's subject and its chief achievements or features — never one specific part of it.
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
  artefacts.js → lang-decks.js → app.js` (read the real list from `index.html`; the four game pools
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
  an empty text) plus dates, aliases, tags; `glossary-extra.js` the definitions, citations and pictures. Ask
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
  the checkers), `vendor/earcut.js`; `atlas/data/` — generated: `topology.bin` + `tiles/`, `water.bin` + `water/`, `relief/`, `relief-detail/` (the 15″ hillshade, one JPEG per 2.5° land tile, `build-relief-detail.js`, 2026-10-25), `biomes/` (the biome land tint, a class raster — on by default, the Legend's Biomes switch; in every card and glossary window always on since 2026-12-15, with relief — no leaf or relief button; `build-biomes.js`, `check-biomes.js` in CI, `test-atlas-biomes.js`; docs/atlas.md §2 "Biomes", 2026-12-05),
  `gazetteer.js`, `places.js` (the places the cards need beyond the gazetteer, Phase 3a), `card-places.js` (the LIGHT card → places index, Phase 3b, built by `build-card-places.js`, 200 KB budget), `glossary-places.js` (term → registry id for the glossary popup's pin on the Atlas, Phase 3c, `build-glossary-places.js`), `polity-index.js` (polity names and the year ranges each is mapped, for the search, Phase 3c, `build-polity-index.js`), `history-wars.bin` + `.bin.js` (Phase 4c: the war windows' slice of `history.bin`, 1.8 of its 9.1 MB, with its own small `file://` twin; `build-war-slice.js --check` in CI fails when it lags — run `build-war-slice.js --install` after any rebuild of `history.bin` or `wars.js`), `country-names.js` (the 257 countries and the 55 v1 spellings), `card-faces.js` + `card-neighbours.js` (a map card's key → engine entity; the "describe the map" sentence), `findit-areas.js` (Find it's frozen area rings), `credits.js`, and the `.bin.js` twins for `file://` (at most 12 MB in all). `.claude/atlas-build/` — the pipeline (`npm ci` there;
  nothing ships; `frozen/` holds what v1's deleted files still gave it). Routes: `#map` (the Atlas; `#map2` redirects to it and `#map/<year>/<name>` still opens), `#credits` (Sources and credits, linked from Settings, the home footer,
  About and the map's `?`).
- `_headers` — CSP. `manifest.json`, `icon*.svg`, `sw.js` — PWA (never registered on a dev origin).

## Invariants that fail silently (one line each — grep `docs/reference.md` before touching)

- **Lazy data**: `DATA_BUNDLES` / `ensureData(name)`. A lazy file whose global is read at boot needs an
  `after` hook re-applying `ADMIN_EDITS`. 📖 `docs/eager-path.md` — READ BEFORE SPLITTING ANYTHING OFF THE EAGER PATH.
- **Admin edits are deltas** (`ADMIN_EDITS`, applied at boot); the shipped data files are never
  rewritten by the app. Live edits publish through the `content_overrides` Supabase row — after baking
  them into data files, remind the user to reset that row to `{}`. Dev origins never publish or adopt.
  📖 `docs/admin-editor.md` — READ BEFORE TOUCHING THE ADMIN AREA.
- **Accounts/sync**: offline-first, `progressBlob()` PATCHed whole; anything that grows per review gets
  its own table, never `PROGRESS_FIELDS`. **A push is conditional on `updated_at` and a reconcile merges per field against `S._supaBase`** — never adopt one
  blob over another (2026-12-04, study lost between two devices; `test-account-switch.js` §6b). 📖 `docs/accounts-sync.md` — READ BEFORE TOUCHING SIGN-IN OR SYNC.
- **Scheduler** (`sched*`, FSRS) is pure and arithmetic-tested. 📖 `docs/scheduler.md` — READ BEFORE TOUCHING THE SCHEDULE.
- **Daily study / deck limits**: 📖 `docs/daily-study.md` — READ BEFORE TOUCHING THE REVIEW OR A DECK'S OPTIONS.
- **Minigames** draw cards only through `gameCardIdSet()`; daily draws only through `dayPick()`.
- **Card timeline** (Oct 2026): the light field `card.timeline` (`{at}` an event, `{from,to}` a period) is the ONE switch — it shows the section AND makes the card a neighbour; nothing is read off the date line. Write it with `node .claude/set-timeline.js` (refuses a kind that is not event/era/battle/war — **except a ruler** (2026-11-20): an emperor, king, president or prime minister gets the section, its reign as a period; `node .claude/set-ruler-timelines.js --write` sets every ruler's from the reign row, `--check` lists one missing); the editor's switch is the delta `ADMIN_EDITS.cardTimeline[id]` ("none" | {at} | {from,to}; `cardTimelineField` resolves, `serializeCardData` bakes it — never `ADMIN_EDITS.timeline`, v1's ignored map delta); the section sits directly below the note (the reader's note is always the first thing under the answer box, 2026-12-14) and shows the three cards before and the three after on every width (2026-12-13; the whole-collection rail of the same day was reverted on request), opens with the card's own name centred, and a crowded rail is dragged by script for every pointer (`tlDrag`, the box `touch-action:pan-y`); a neighbour's name opens its glossary term; `test-card-timeline.js` guards it. 📖 `docs/reference.md` "Card timeline".
  📖 `docs/minigames.md` — READ BEFORE ADDING A GAME OR CHANGING A POOL.
- **Atlas (`#map`, Atlas v2 since Phase 5, Oct 2026; v1 is deleted)**: 📖 `docs/atlas.md` — READ BEFORE TOUCHING THE ATLAS, ITS DATA OR ITS ROUTES (addresses, render path, data, fallbacks, reader data, and the "re-run after touching" table). `atlas/` is the lazy `atlas2` bundle; every file under
  `atlas/data/` is GENERATED by `.claude/atlas-build/` and carries a `sources` header — never hand-edit one, and never
  touch `topology.bin`, `tiles/`, `water*` or `relief/` without the land files staying byte-identical (`sha256sum`). A new data file gets a `sources` header.
  The `#credits` page is generated from those headers (`build-credits.js`; `check-credits.js` in CI fails when it lags) and lists only sources of files that ship.
  The frame gate (`test-atlas-perf.js`, its own CI job) must be green on every head (at most 0.5 % of the frames DURING a gesture over 100 ms, none over 200 ms; the release frames after a drag or pinch are measured apart: the first full frame ≤ 300 ms, none over 300); on a slow GPU the view degrades
  in two sticky stages during a gesture (half resolution, then one coarser level — `gestureFrame` in `atlas.js`, design
  §7 Phase 1d). Names are English, one row per Wikidata item per kind (`build-gazetteer.js`, `check-gazetteer.js`).
  **Phone (Oct 2026)**: up to 640 px the frame is full-bleed; on a phone the controls are one search button, one menu button (its sheet holds Standard/Personal, the layers and legend, the help), one zoom pill and a one-row year rail with "more"; **no name is placed farther from its anchor than its half-height + 28 px** (worker `nearAnchor`; `test-atlas-phone.js` measures it in every draw) — `docs/atlas-v2-design.md` §7 "The phone, decluttered".
  **Addresses**: `#map2…` is rewritten to `#map…` (view, year and place intact) at boot and on `hashchange`; v1's `#map/<year>[/<name-slug>]` is decoded by `atlasLegacyLink` and opened by `openLegacy` — **both must keep working for ever**; the per-viewer preview switch (`folio.atlas2.preview`) is gone and nothing reads it. `test-atlas-redirects.js` guards every form.
  **Study layer (Phase 3b; proximity stacks removed 2026-10-14; city stacks, the tap rules, glyphs and label text 2026-10-17)**: a flagged place is its own mark at its own position — never clustered by screen proximity; the ONE grouping is a CITY's: the places of one city (the registry's parent, else the largest settlement within 3 km) that chain within 28 px are one ring with a count, whose popup pages through them (`study.js` `cityMembership`, `stackGroups`; `docs/atlas-v2-design.md` §7 "Popups and stacks"); a tap on marks that overlap fans them out. **A tap opens a popup only for what has a card** (`tappableSet`: Personal the reader's own, Full any of a collection that is on, Map any) — no hit area, highlight or popup otherwise, the name still drawn; no nearest-sea fallback. **A tap on empty land inside a state, a people or a culture that has a card selects the WHOLE of it** (2026-10-18): the card windows' gold (`SEL_GOLD` — the land blended with gold at 0.24 in `entColour`, the outline and glow stroked by `drawSelection` from the worker's `face-rings`), kept through a drag, a zoom and a year it is alive in; marks and names keep priority; the hidden keys list is the keyboard route; `test-atlas-popups.js` §12. **The popup is its name and its cards, nothing else** (2026-10-19, the owner's phone): a bottom sheet on a phone (peek — the height of its content, one to three rows — half, full; `reflectSheet`, `sheetHeights`, `setSnap`), a 360 px panel elsewhere; the name (two lines at most), a close button, one 56 px row per card (title, deck beneath, DUE at the right), a small selector of names only where two or more states lie under the tap, and a city stack's pager — no kind chip, years, facts, description, Wikipedia link, sources, wars, "New discovery!" chip or "N more cards" line (the `placesSeen` bookkeeping still runs, silently); `test-atlas-popups.js` §14 is the whitelist, §15 the format. **The Personal Atlas draws ONLY what a studied card discovered (2026-10-18, decision a): no name, mark, fill or border for an undiscovered state, people, capital, place, base-map city, mountain, desert, strait, ocean, sea or continent — its ground is the darker empty land; a river's line is drawn whenever the layer is on but its name only when discovered; with no studied cards it is land, water, relief and the empty-state sentence (`aliveShown` in `atlas.js`, the worker's gazetteer loop; `test-atlas-personal.js`). Map and Full are unchanged.** Seven glyph classes by SHAPE (`markClass`; a capital — the gazetteer's kind, or a period capital of `polity-index.js` joined by `capitalIds` — is a square and a building a house, 2026-10-17 b; areas have no mark, a name only; **a state, a people or a culture has NO mark since 2026-10-18** — named, tappable by its face or name where it has a card, no star; the Legend lists the seven). **Places by year, battles in their year (2026-12-05)**: a place's `years` are GENERATED by `build-places.js` from Wikidata's dates (`lib/place-years.js`; sourced overrides only in `place-years.json`; the Polish Corridor's hand row is no longer the only one) and in a past year outside them the page neither marks nor names it; a battle is marked in its own year only (`card-places.js` `battles`, from the battle cards' timelines), as the LARGE saltire (`battleHalf`, 12 px half, 10 on a phone — the one glyph not at half size) with its bold name laid before every other; `test-atlas-years.js`; docs/atlas-v2-design.md §7 "Places by year, battles in their year". **A start Wikidata does not give comes from `place-dates.json` (2026-12-06)** — generated by `build-place-dates.js` from the place's own card's founding row, Wikidata P1249 and Pleiades (never a start later than a card that links the place); `check-places.js` fails when it lags the cards: run `node .claude/atlas-build/build-place-dates.js --install && node .claude/atlas-build/build-places.js --install`. **Every glyph but the capital's square and a battle's saltire is drawn at half its half-extent** (`markScale`, 2026-10-18 a; the outline never under 1.25 px, `markLine`; the hit area stays 32 px; the city ring is 9.5 px half so a 9 px two-digit count fits, `ringHalf`; **a stack whose city is a capital is the capital's SQUARE with its count inside, 10 px half, 20 across, at every zoom** — `squareHalf`, the worker's `cap` on the stack, 2026-10-18 d; Rome, Athens, Vatican City). **The year rail draws no ticks** (2026-10-18 c): a plain CSS line and the pin; the change years stay as data for `[` / `]` and the "no states" note. A label never shows a parenthetical or a trailing ", <country / region>" qualifier (`labelText`, `bareName`; the worker keeps the qualifier for two names of one layout that share a bare name), wraps past 22 characters, uses the short name past 28; the popup and the search keep the full name. In a dark theme every name is light text on a dark halo 3.2 px wide (`labelColours`: the own/selected ochre is lightened to ≥ 7:1 against the halo; `test-atlas-dark-labels.js`), **and so is every mark: a light fill on the names' halo, 3.2 px wide, stroked under it — never a dark fill with a light ring** (`paintMark`, `drawMarker`, 2026-10-18 a; **and by day a mark is the mirror: a glyph on the names' light halo, 2.6 px wide, stroked under it (2026-10-18 b, the seventh look); since 2026-10-25 every mark's fill is red (`markCss`: `#b22a20` by day, `#ec9e97` at night; v1's was `#c8453c`) and every name but a water's and the selected one is black by day, the reader's own included; a count is the halo's colour; `test-atlas-mark-outline.js` reads the outline and the contrast off the pixels**). **No label style's halo is wider than 3.2 px at Medium, scaling with Text size** (`HALO_W_MAX`, `haloWidthFor`: the people styles' 5.4 px halo and the selected name's 3.4 / 4 are gone, 2026-10-18 b; `test-atlas-halos.js` measures every style off the canvas). Rivers and relief are drawn at every zoom to the cap, 0.15 km/px — no river floor, no relief fade (`test-atlas-zoom-layers.js`). **Names never overlap (2026-10-17)**: every mark drawn clear is hard ground for every name of every pass (no soft marks, no fallback over a lesser dot), a name with no clear box is not drawn, a city ring's name is laid before every other name, **a mark's name (a place's, a ring's or square's, a capital's) stands directly RIGHT or LEFT of its mark, vertically centred, 3 px from its edge — the right side first — or is NOT drawn; only at the zoom cap may it stand above or below instead** (the worker's study pass and the flagged-settlement branch of `layCand`, 2026-10-18 c: no 64-box search, no corner, slide or 10 px-out try, no ring last resort, no 28 px allowance for a mark's name; an area's name keeps its tries), a nudged ring's name is anchored where the ring is drawn, a name may lie over its OWN mark only, and a polity's or country's name that no card links comes after the study names (a card-linked one is laid by the study pass at its flag's turn, `layCand`); `test-atlas-overlaps.js` (phone and desktop, light and dark, Rome — to the cap —, Naples, Athens, Jerusalem, Kyoto) asserts it and the side rule and prints the names dropped per view. **The page's switch is Standard | Personal (2026-12-13)**: `ST.view` is the button, `ST.mode` the EFFECTIVE mode every rule reads — `map` on Standard, on Personal `full` while the Legend's **Undiscovered places** (`layers.undiscovered`, default OFF since the owner's second look) is on, with every mark and name not the reader's own grey at 50 % opacity (`greyNow`, `GREY_ALPHA`; the mark's fill `greyMarkCss` = the name's `greyInkCss`), and `personal` when it is off; `study.setMode` takes the effective mode (the suites' handle), `study.setView` the button. The Map / Personal / Full flags are COMPUTED from the host's `studiedCards()` — "studied"
  **The legend's switches own the marks (2026-10-19)**: Cities → the city and town discs, the capital squares and the city stacks; Places → sites, battles and buildings; Physical → peaks — `CLASS_SWITCH` in `atlas-worker.js`; a class that is off is dropped before the stacks are grouped (not drawn, not tappable, not in the hidden list, its name not laid; a mixed stack keeps only the members whose class is on, its count theirs, gone when none is); `test-atlas-popups.js` §16. **A capital stack's own name** (Rome at 18 CE, 0.3 km/px): when both sides are taken, its ring moves once more (≤ 12 px an axis, never past 20 px from its true point) to a place where a side is free (the `NAME_NUDGE_PX` block of the worker's study pass); §17. **A capital stack's name may also stand above or below its square at any zoom** (right, left, above, then below; every other mark's only at the cap — `capStack`, 2026-10-19; `test-atlas-capital-names.js`; Rome and the Vatican at 0.6 km/px stay unnamed: a mark on all four sides, `docs/atlas-v2-design.md` §7 "A capital stack's own name"). 📖 `docs/atlas-v2-design.md` §7 "The popup, simplified".
  (the keys of `S.cards`, a card with a record) — and the lazy `card-places.js` + `places.js`; never stored, never in the progress
  blob (only the view and the collections switched off sit in localStorage). A place is ONE place per physical site (period names
  are aliases; `migrate-places.js` merges, ambiguous only across kinds or beyond 25 km); `card-places.js` is a pure function of the
  cards' heavy `places` and `check-places.js` fails when it lags — run `build-card-places.js --install` after any hand edit.
  **Reader data (Phase 5)**: a place card's "New discovery" chip and the meters read and write the EXISTING `placesSeen` register (`markSeen`), no new field; its country keys were v1's spellings for 55 countries, and `atlasPlacesSeenMigrate()` (when `country-names.js` lands) adds the new key with the old key's time — additive, one-way, idempotent, never over `SEEN_CAP`, the old key kept; `PROGRESS_FIELDS` and the sync are unchanged. `test-progress-registers.js` guards it. The glossary pin opens `#map/…/<place>` from `glossary-places.js`; `glossary-places.js` and `polity-index.js` are generated (`migrate-places.js` and `build-polity-index.js`), and `check-places.js` fails when either lags. `ADMIN_EDITS.timeline` and the map editor are gone (Q-A1 a): a stored or published `timeline` delta is ignored on read and never written back.
  **Peoples and cultures (Phase 2c)** are a PRESENCE, not a territory: `history.bin` entities of kind `people` (the eight Cliopatria series the audit keeps as peoples) and
  `culture` (the Cyclades and Crete as their islands, the Yangshao and Longshan as outlines of the pinned Hosner 2016 sites) are each conflated ALONE onto the coast
  (own arcs `KIND.SOFT`, face class soft), so they overlap states and one another by design and the state partition, `check-history.js`'s per-epoch checks and the
  state colouring never see them; `study.js` `layerOf` is the one classification, the legend's `layers.peoples` (`off` | `linked` | `all`) the one switch
  (`peoplesShown`), the worker's `presenceMesh` the soft face (edge alpha), `atlas-gl.js` `drawHistoryPresence` the stipple (multiply on a light theme, screen on a dark
  one), the label style `people-*` the spaced italic. `test-peoples.js` (Node) guards the arithmetic and the mesh. A culture's years are not bounded by Cliopatria's 3400 BCE.
  **Wars and the front (Phase 2d) — since 2026-10-19 THE ATLAS PAGE (`#map`) DRAWS NO WAR** (no tint, front, wash, Wars switch, war legend or `&war=` focus; `atlas.js` keeps the war machinery for the card windows' hub only, `focusWarNow`, and the page never fetches `wars.js`; `test-atlas-no-wars.js`), and **each war window has a timeline** (`mountTimeline` in `atlas-windows.js`: the war's change years, or the Second World War front's plate dates with months; the window opens at the HALFWAY point of the rail (Oct 2026, `startStep`); the front's plates are in the Second World War's own slice `history-ww2.bin` (4.7 MB, `build-ww2-slice.js`, `histKind` "ww2"; `WAR_FRONT_CARDS`), never the whole history; `node .claude/war-timeline-inventory.js` lists which wars get one; `test-war-timeline.js`; docs/atlas-v2-card-windows.md "The war window's timeline"): every `card.war` side resolves (`lib/war-resolve.js`, `war-sides.json`, `war-series.json`) to entities of `history.bin` — a series, or an authored/derived `extent` — and `atlas/data/wars.js` is the generated table (`build-wars.js --check`; never hand-edit); the card's `war` field is untouched (the windows read it) and `test-war-sides.js` pins its hash. An extent is drawn as a labelled soft wash, never traced from a source that is not clearly open; three are derived from pinned open sources (`build-war-extents.js`). The Second World War front is four `front` entities of dated steps (`fronts-plates.json`, 138 plates, nothing for January–June 1943); every plate carries its uncertainty. `history.bin` is 9.1 MB against a 12 MB stop rule; the `file://` twins total at most 12 MB (`build-war-slice.js` and `build-ww2-slice.js` enforce it; the war slice's, the Second World War slice's and the water twin are gzip, decoded by `DecompressionStream`).
  **Card windows and Find it on the engine (Phase 4; the only path since Phase 5)**: `atlas/atlas-embed.js` mounts the controller ONCE as a headless hub
  (`opts.embed`: no saved layers, year or address bar, no gazetteer, no frame loop) and every window is a 2D canvas the hub draws into — one WebGL2 context for the page, disposed after the idle time and recreated by the next window.
  `atlas/atlas-windows.js` (lazy, bundle `atlas2embed`) is the map-card / locator / war window and Find it; `app.js` keeps only the dispatcher `startCardGlobe`, `atlas2Ctx()` and
  `atlas2OpenFromWindow`. **Without WebGL2, or with the bundle refused, a window runs on the engine's Canvas 2D path** (`atlas-canvas.js` through the same hub: no outline glow, no war tint, Find it plays), and when even that cannot start it prints one plain sentence — v1's window is gone; `test-window-fallbacks.js` guards all of it. A map card's key is joined to an engine entity by `atlas/data/card-faces.js` (generated from `.claude/atlas-build/frozen/layers.json`; `build-card-faces.js --check` in CI fails when it lags, and when a map card does not resolve). A war window is drawn at the
  war's timeline step (the last, unless the card names one year inside the war) on the history (other states plain), a year outside the war tints nothing. Find it deals the SAME five rounds as before the swap (its pool builder `finditRegister` moved into `atlas-windows.js`; `compare-findit-deal.js` proved 60 dates equal) and scores a country or a state by the
  ID pass. The display-name overrides (`polity-names.json`, Wikidata-dated, audited by `audit-polity-names.js`) change what the Atlas shows for a polity in a year, never `history.bin`.
  **The old fields' later phase (2026-11-15): nothing stored twice.** A map card's `map.key` is GONE where its `places` say it — the shape is the card's places read through `card-faces.js` (layer → key → entity id = registry id; `cardMapKeys` in `app.js`, `.claude/map-places.js` in Node); `map` keeps `layer`, `dot`, `zoom` (the question's format), and `key` only where the places cannot say it (India's `india-states`, whose units are no registry rows; Cyprus's ordered list). `add-card.js` writes a new map card in that shape; **after adding map cards any other way run `node .claude/migrate-places.js --finish`** (idempotent; `--check` in CI fails on a key stored twice). **`locator` and `war` STAY whole**: they are the windows' drawing and question spec — the card's own point and label (the registry's Wikidata point differs on most cards, and 1,412 cards with an old field have no place), authored extents, kinds, sides and outcome — not a place reference. 📖 `docs/map-cards.md` "The key is the card's places".
  **A polity's Wikidata item and Wikipedia title are Cliopatria's own pair, corrected by `.claude/atlas-build/polity-qids.json`** (`fixes`, applied in `build-history.js` at the row; the QID audit of 2026-10-13 found 26 polities on the wrong item). `audit-polity-names.js --check` (CI) fails when an entity's item has dates that reach no year of its span or is not a polity, unless `allow`ed with a reason. Rebuild `history.bin` with `--no-cache` (a cache replay is not byte-identical); a polity that gains a QID makes a `places-spec.json` row with the same QID a duplicate. 📖 `docs/atlas-v2-polity-qids.md` — READ BEFORE TOUCHING A POLITY'S QID.
  **A row's GEOMETRY is corrected only through `.claude/atlas-build/geometry-fixes.json`** (one fix, 2026-10-18: the Roman Kingdom's polygon, which left Rome 2.8 km outside; the build verifies the fix's `check` and refuses a stale one, the overlap precedence is the fix's `over`, and history.bin's header names it as Folio's adaptation of CC BY data so the `#credits` page does) — never bend a border anywhere else, and never move a seat to fit one. 📖 `docs/atlas-v2-border-audit.md` §7 — READ BEFORE ADDING OR CHANGING A GEOMETRY FIX.
  **A second open source for Rome's borders (2026-12-06)**: AWMC's extents of the Empire in 117 and 200 CE (ODbL; pinned as `awmc-roman-extent-117` / `-200`; they hold NO province polygons). A fix may `add` an area to a series' rows of given years, but the ring is DERIVED, never drawn — `derive-awmc-fixes.js --write` (the two sources intersected, clipped to the fix's box; `--check`), and the build refuses a re-pinned source or a changed row (two fixes: the Rhine mouth and the Nile south of Syene, Rome's rows of 91–206). A fix may also be derived from a Cliopatria row and the side of Natural Earth's river line (`derive.row`, `derive.side`, 2026-12-10: Samosata, Osroene's lobe west of the Euphrates, 78–113; §8.1). 📖 `docs/atlas-v2-border-audit.md` §8.
  **Islands with no owner (2026-12-06)**: `build-history.js` gives an unclaimed island of 30–5,000 km² to the ONE state that owns every claimed coast within 30 km (`ISLAND_*`; never between two states, never one any Cliopatria row holds, never chained, never a people / extent / front / border pack) — an inference from distance, not a source: never widen it without measuring the file (`history.bin` against 12 MB). 📖 `docs/atlas-v2-border-audit.md` §9.
  📖 `docs/atlas-v2-card-windows.md` — READ BEFORE TOUCHING `startCardGlobe`, A CARD WINDOW OR FIND IT (the inventory, the contract, what has no engine primitive). Re-run `node .claude/test-atlas-embed.js` and `node .claude/test-window-fallbacks.js` after touching either path. **Phone fixes (Oct 2026)**: nothing a reader does to a window's map (tap, click, drag, pinch, wheel) opens the Atlas, and since 2026-12-15 no window has a globe button, zoom buttons or relief / biome buttons (a pinch or the wheel zooms; relief and biomes always on where they can draw; on request); a war window has one legend (the key under it); a gesture frame keeps the shaded place's outline from the rim the last full frame kept (never a mask pass); a war side's name stands on a point inside its own face (the worker's `face-anchors`); a locator's names never cover a mark. `node .claude/test-card-windows-fixes.js` guards all five; read `docs/atlas-v2-card-windows.md` "Phone fixes" first.
  **2026-11-18**: a window's legend stands ABOVE the map inside `.card-loc` (`noLocator` lifts it out); war and members windows name every state of their year (`otherStateNames`); a locator's `also[].role` (birth / death / capital — the square) is the card's own gold and framed with its dot; the top-left Card / Collection switch (`mountScope`; Card = the card's own places only, 2026-12-13 — the old "All" is gone; **Card is always the default, nothing remembered**, 2026-12-15); **every window has a full-screen button and an X top right to close it** (`mountFull`, 2026-12-15); `test-atlas-scope.js`; docs/atlas-v2-card-windows.md last section.
  **Phase 4b**: a hub is ready at LOD 0 and its windows redraw as the finer levels arrive; its first level comes from IndexedDB (`CORE_CACHE_REV` in `atlas.js` — run `node .claude/atlas-build/check-core-cache.js --install` after ANY edit to `atlas-worker.js`, `atlas-format.js`, `vendor/earcut.js` or `topology.bin`, CI fails when it lags); the page's idle warm-up creates the hub; a country's face and its admin-1 children are two draw lists (`bucketFaces` / `drawFaces`), never a second face pass; a war window names its sides and draws a legend, and falls back to the plain sentence where the loaded history has none of its faces (`file://` carries only the war slice of the history); the idle warm-up skips cellular, save-data and light mode; the locators that get the finer water level are `ATLAS_CARD_FACES.water`, from the registry kind of the locator's place (`build-card-faces.js`); `test-atlas-windows.js` is the engine-only suite; `docs/atlas-v2-card-windows.md` maps every V1 window assertion to its engine counterpart and `docs/atlas-v2-phase5-plan.md` §8 every v1 page assertion to its successor.
  **Spotlight (2026-12-04) supersedes the next paragraph on the Atlas PAGE**: every past state is one of five slot colours, no two neighbours alike (`assignSlots`, `pageFill`) — **but since 2026-12-05 the map is MONOCHROME: every state and country, on the page and in every window and game, is the one grey (`greyOf`) and only the page's SELECTED state shows its slot colour (`litBySel`, `slotColour`; the slots are still assigned for it; `histFill` / `fillAudit().grey` for the suites)**, borders 1.0 px in a softened dark ink (`edgeInk`, 2026-12-05), the coast in the same ink; with relief on every fill is laid over the hillshade as a linear map that never clips (`uMul`, 2026-12-05); a selection greys the others and lifts the state (shadow + outline, no gold); names in Archivo Narrow, the selected one the Poster (`poster-*`, worker `styleFor`; a window's own name too); present-day countries too (`refreshModernBase`, `R.setFaceBase`); a window's shaded place is `TINT_SEL` (amber 0.7, dark outline, dark shadow; war sides and groups keep their hues, as strong); the hub's windows, Find it and How far? take the slots too (`setSpot`, greyed round a shaded place), every border dark, the still renderer included — `docs/atlas.md` §2 "The Spotlight design".
  **No state fill (2026-10-18 c; first "one neutral fill")**: a plain historical state has NO fill — the land and the relief show through at full opacity, its border stays (`isBare`, `BARE_ALPHA`; the stencil still marks it, so only empty land darkens); a war side, a game pick, the selection and `debugFill` still fill (`entColour`), a people's stipple is the border ink (`presInk`), the selected state is `palette.selected`; the land no state or people covers in a past year is darker (`drawHistoryDim`: half as bright on the Personal Atlas, `HIST_DIM`; slightly, 0.88, on Map and Full since 2026-11-29, `HIST_DIM_MAP` — never a window or Find it); a past year's borders are 0.58 of the ink, 1.1 px (`HIST_BORDER_W`; 1.6 px was "excessively thick", 2026-11-29); a selected name is black on the selection's gold by day (`haloFor`); a card window draws relief when the Atlas's Legend has it on, at its strength (`AtlasEmbed.reliefSetting`, the `atlas2:layers` event), never Find it, never Canvas 2D. `test-atlas-neutral.js` guards all three; `docs/atlas.md` §2 has the rules.
  **Post-swap (Oct 2026)**: the names follow Text size (`labelScaleNow`), the cold load is ordered globe → prose, land → water, cached first frame (`whenIdleAfterGlobe`, `topologyIn`; `test-atlas-first-globe.js`), the heap gate is an absolute CI-read budget, and the sources of every polity, people and culture are on `#credits` (the popup names none since 2026-10-19; `test-atlas-card.js` §3b keeps every source id's wording) — all in `docs/atlas.md` §2/§4.
  **Unlinked states (2026-12-05)**: `.claude/atlas-build/unlinked-series.json` lists states NO CARD LINKS (34, from the year audit of 100 CE); `history.bin` carries each for its whole Cliopatria span as an entity with `unlinked: true` and no cards. On the page they are drawn, named and SELECTABLE in Map and Full (`tappableSet`'s fourth argument; the popup is the name, no card row) and NEVER in Personal; `places-registry.js` leaves them out, so no card, card face, past-states question, war side or glossary place resolves to one, and a hub (windows, Find it) never draws one (`aliveShown`). To link one to a card move its row to `polity-spec.json` and rebuild. `test-atlas-personal.js` §6; 📖 `docs/atlas.md` §2 "Unlinked states" — READ BEFORE ADDING OR LINKING ONE.
  **The dated land-change layer (2026-10-18)**: `atlas/data/land-changes.js` is the ONE way a coast changes by year — rows that were water until a sourced year (the Zuiderzee polders), drawn over the present-day coast; `build-land-changes.js --check` in CI; a lake's holes are wound clockwise (`build-water.js`; `test-land-changes.js`). 📖 `docs/atlas-v2-historical-coastlines.md` — READ BEFORE TOUCHING THE LAYER OR PROPOSING ANY COAST BY YEAR.
  **Border packs (2026-11-20) — a state's borders for a card window NEVER need a history.bin rebuild**: `node .claude/atlas-build/add-border.js <key> --cliopatria "<Name>" --years A,B --card <id>` (one row of `border-packs.json`, one pack `atlas/data/borders/<pack>.bin` built by `build-history.js --pack` from the committed extract, the index `border-packs.js`; `check-border-packs.js --rebuild` in CI), then the card's `members.groups[].ids: ["pol:<key>"]` with `members.year` one of its years. Card windows only — not the page, Personal, past-states, search, glossary or seats; http only. The cards are an input of history.bin (an extent's years), which is why a rebuild looked non-reproducible. 📖 `docs/atlas-v2-border-packs.md` — READ BEFORE ADDING A STATE'S BORDERS.
  **More countries' states (designed 2026-10-30; steps 1–2 built 2026-11-14, step 3 2026-11-15, India; Japan's 47 prefectures 2026-12-10, layer `japan-prefectures`)**: never by adding a country to `ADMIN1` in `build-admin.js` (a whole-Atlas rebuild; the core's 3 MB CI cap) — the lazy `atlas/data/admin1.bin` in `history.bin`'s format, conflated onto the committed core (`build-admin1.js`, `check-admin1.js`, both in CI); card windows shade its units (map layer `india-states`); the Atlas page draws them under the legend's one "States and provinces" switch (saved key `provinces`; the file fetched the first time the lines are on over a country of `ADMIN1_FILE_BOXES`, which `check-admin1.js` guards), the Personal Atlas a discovered unit only, and `places-registry.js` carries the `adm1:ind:` ids (`test-atlas-admin1-page.js`). 📖 `docs/atlas-v2-admin1-layer.md` — READ BEFORE ADDING ANY COUNTRY'S STATES OR PROVINCES.
  📖 `docs/atlas-v2-design.md` — READ BEFORE BUILDING ANY PART OF ATLAS V2 (the design, §7's as-built notes per phase, the owner's gate rules).
  📖 `docs/atlas-v2-build.md` — READ BEFORE RUNNING OR CHANGING ANY SCRIPT IN `.claude/atlas-build/` (pipeline order, every checker, every CI job).
- **Map cards / locators / war cards**: 📖 `docs/map-cards.md` and 📖 `docs/war-cards.md` — READ BEFORE CHANGING EITHER FORMAT. **A state of the past as the question (2026-11-19)**: the `past-states` map layer is generated from `history.bin` (`build-card-faces.js` `PAST_LAYERS`; year = `entityExtent`'s greatest extent), the window waits for the whole history and is the plain sentence where it cannot have it (`pastLayer` in `atlas-windows.js`), and an `hs-` card's question and `Map year` row name the layer's year; `test-past-states.js` guards it (docs/map-cards.md, last section). The Peloponnesian War's two sides are drawn year by year from `.claude/atlas-build/war-poleis.json` (an authored, cited table of poleis; `build-war-extents.js` → `history.bin`); `card.members` may carry `year` + `groups` (the League on the borders of 1920, from the `snapshot` `*_1920` series of `polity-spec.json`, which never answer a war side or a card's place).
- **Areas in windows (2026-12-04)**: an island, lake, sea, range or region a card or glossary window is about is SHADED from `atlas/data/area-outlines.js` (generated by `.claude/atlas-build/build-area-outlines.js`, OSM answers cached in `area-outlines-osm.json`; then `build-card-faces.js --install` for `marks.outline`), never a dot. 📖 `docs/atlas-v2-card-windows.md` "Areas shaded, never a dot".
- **The date line is called the "number section"** wherever a reader or the owner sees it (2026-12-10, on request: it holds figures as well as dates); code, fields and helpers keep `answerDate` / `set-date-line.js`.
- **Family trees** (2026-12-12): ONE shared graph per family in `families.js` (lazy bundle `families`); a card carries only the LIGHT pointer `family: "<family>:<person>"` (Jupiter `roman-gods:jupiter`, Mars `roman-gods:mars` — the same graph), never a tree of its own. Drawn by `cardFamilyHTML` / `famMount` as the explorer (one generation up and down around the focus, lines between relatives, a click re-centres). A new tree goes INTO the family that already holds any of its people; `check-families.js` (CI), `test-family-explorer.js`. 📖 `docs/family-trees.md` — READ BEFORE ADDING ONE.
- **Date-line citations** are derived at render time (`dateLineCites`); the admin editor's panel stores a per-row override in the light field `dateCites` (`dateLineRowCites`); `test-date-cites.js`.
- **Footnotes**: markers are written EMPTY (`<sup class="fn" data-fn="N"></sup>`); `wireFootnotes`
  numbers them. 📖 `docs/source-footnotes.md` — READ BEFORE TOUCHING THE APPARATUS.
- **Glossary Atlas windows (2026-10-23)**: a popup's map is for a term that IS a location only (the town, never the treaty — `locationClass` in `build-glossary-places.js` decides by tags), a state or a people shaded at the year of its greatest extent, the card windows' recentre button (2026-10-24; no zoom, relief, biome or globe button since 2026-12-15), never a `placesSeen` write; `atlas/data/glossary-places.js` format 2 is generated (`--install`; `check-places.js` fails when it lags); `test-gloss-atlas-window.js` guards it. 📖 `docs/glossary-atlas-windows.md` — READ BEFORE TOUCHING THE GLOSSARY POPUP'S MAP, ITS TABLE OR `mountGlossAtlas`.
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

### The planned collections

| collection or deck | id | prefix | plan | decks / leaves | state |
|---|---|---|---|---|---|
| World History | `col-8` | `wh-` | `docs/world-history-card-plan.md` | 8 / 39 | complete |

📖 `docs/wh-refinement-audit.md` — READ BEFORE TOUCHING ANY `wh-` CARD (the Oct 2026 refinement: Greece's rules plus deep time, batches, ledger; `node .claude/wh-audit.js`). 📖 `docs/wh-chronology.md` — READ BEFORE WRITING A DATE ON A `wh-` CARD.

| Ancient Greece | `col-13` | `gr-` | `docs/greece-card-plan.md` | 6 / 19 | complete |

📖 `docs/greece-refinement-audit.md` — READ BEFORE TOUCHING ANY `gr-` CARD (the Sep 2026 refinement: rules, batches, ledger; `node .claude/greece-audit.js`, and `add-card.js --replace`). 📖 `docs/greece-chronology.md` — READ BEFORE WRITING A DATE ON A `gr-` CARD. A card's source bar is tiered by difficulty (`srcTargetFor`: 1 → 9 … 5 → 5). `node .claude/test-why-markers.js` guards Think-it-through markers.

| Ancient Rome | `col-40` | `rm-` | `docs/rome-card-plan.md` | 7 / 25 | complete |

📖 `docs/rome-refinement-audit.md` — READ BEFORE TOUCHING ANY `rm-` CARD (the Oct 2026 refinement: Greece's rules plus tradition against fact, batches, ledger; `node .claude/rm-audit.js`; the harness is `.claude/wh-refine/` with `REFINE_PREFIX=rm-`). 📖 `docs/rome-chronology.md` — READ BEFORE WRITING A DATE ON AN `rm-` CARD.

| United States | `col-41` | `us-` | `docs/us-card-plan.md` | 9 / 33 | complete: 1000 plan lines, 1000 cards |
| Russia | `col-42` | `ru-` | `docs/russia-card-plan.md` | 9 / 29 | complete: 1000 plan lines, 1000 cards |
| India | `col-43` | `in-` | `docs/india-card-plan.md` | 9 / 31 | complete: 1000 plan lines, 1000 cards |
| China | `china` | `cnh-` | `docs/china-card-plan.md` | 7 / 39 | complete: 1000 plan lines, 1000 cards (`cnh-070` retired in Sep 2026, rewritten as *Shang bronze inscriptions* in Oct 2026 on request); all 1000 refined, Nov 2026 (pictures and locators still to redo) |

📖 `docs/china-refinement-audit.md` — READ BEFORE TOUCHING ANY `cnh-` CARD (the Nov 2026 refinement: Greece's rules plus legend against history, the PROTECTED date lines of the individuals, the Chinese name, house spellings, the myth register, batches, ledger; `node .claude/cnh-audit.js`, `node .claude/check-cnh-spellings.js`; the harness is `.claude/wh-refine/` with `REFINE_PREFIX=cnh-`). 📖 `docs/china-chronology.md` — READ BEFORE WRITING A DATE OR A NAME ON A `cnh-` CARD.

| Ancient Egypt | `egypt` | `eg-` | `docs/egypt-card-plan.md` | 9 / 26 | complete: 1000 plan lines, 1000 cards; `eg-001`–`100` refined, Nov–Dec 2026 (pictures and locators paused) |

📖 `docs/egypt-refinement-audit.md` — READ BEFORE TOUCHING ANY `eg-` CARD (the Nov 2026 refinement: Greece's rules plus a construct chronology, dynasties as dates, legend against history, the PROTECTED date lines of the individuals, the myth register, batches, ledger; `node .claude/eg-audit.js`, `node .claude/check-eg-spellings.js`; the harness is `.claude/wh-refine/` with `REFINE_PREFIX=eg-`). 📖 `docs/egypt-chronology.md` — READ BEFORE WRITING A DATE OR A NAME ON AN `eg-` CARD.

| The Second World War | `ww2` | `ww2-` | `docs/ww2-card-plan.md` | 8 / 30 | live |
| The First World War | `ww1` | `ww1-` | `docs/ww1-card-plan.md` | 9 / 37 | empty |
| Architecture | `arch` | `arch-` | `docs/architecture-card-plan.md` | 9 / 39 | empty |
| Middle-earth | `middleearth` | `mid-` | `docs/middleearth-card-plan.md` | 9 / 40 | empty |
| Westeros | `westeros` | `wes-` | `docs/westeros-card-plan.md` | 9 / 41 | empty |
| The Cold War | `coldwar` | `cw-` | `docs/coldwar-card-plan.md` | 9 / 36 | empty |
| The Viking Age | `vikingage` | `vk-` | `docs/vikingage-card-plan.md` | 9 / 39 | empty |
| Japan | `japan` | `jp-` | `docs/japan-card-plan.md` | 9 / 34 | live |
| Psychology | `psych` | `ps-` | `docs/psychology-card-plan.md` | 9 / 38 | live |
| Philosophy | `phil` | `phi-` | `docs/philosophy-card-plan.md` | 9 / 38 | live: 100 cards, contiguous — next is `phi-101` |
| Biology | `bio` | `bio-` | `docs/biology-card-plan.md` | 9 / 46 | live |
| Palaeontology | `paleo` | `pal-` | `docs/palaeontology-card-plan.md` | 10 / 46 | live: the 100 Dinosaurs cards renumbered into it (scattered, appendix of the plan); next is `pal-001` |
| Astronomy | `astro` | `astro-` | `docs/astronomy-card-plan.md` | 9 / 45 | live: `astro-001`–`200` written, next is `astro-201` |
| Economics | `econ` | `ec-` | `docs/economics-card-plan.md` | 9 / 40 | live: `ec-001`–`100` written, next is `ec-101` |
| Korea | `korea` | `ko-` | `docs/korea-card-plan.md` | 9 / 43 | live |
| France | `france` | `fr-` | `docs/france-card-plan.md` | 9 / 43 | empty |
| Ancient Mesopotamia | `mesopotamia` | `me-` | `docs/mesopotamia-card-plan.md` | 9 / 40 | empty |
| Visual Art | `art` | `art-` | `docs/art-card-plan.md` | 9 / 39 | 30 cards, contiguous — next is `art-031`; not a history collection (artwork-card format) |
| Geography | `geo-us` | `geo-` | `docs/geography-card-plan.md` | 5 / 5 | complete: map decks, plus water (`geo-801`–`840`) and mountains (`geo-901`–`940`), map questions on a locator (`locator.ask`, `cardLocatorFront`) |
| World Geography | `geo-world` | `gw-` | `docs/world-geography-card-plan.md` | 5 / 5 | complete but 3 deferred: map decks, plus water (`gw-801`–`850`), mountains (`gw-901`–`950`) and the largest islands (`gw-301`–`330`, 2026-11-19), map questions on a locator |
| Flags | `flags` | `fl-` | `docs/flags-card-plan.md` | 2 / 2 | complete (4 deferred) |
| Draw the flags | `flags` | `fd-` | `docs/flags-draw-card-plan.md` | 2 / 2 | complete (4 deferred) |
| China (Geography) | `geo-china` | `gc-` | `docs/china-geography-card-plan.md` | 4 / 4 | complete: map decks, plus water (`gc-801`–`840`) and mountains (`gc-901`–`940`), map questions on a locator (`locator.ask`) |
| Russia (Geography) | `geo-russia` | `gru-` | `docs/russia-geography-card-plan.md` | 4 / 4 | map decks complete (`gru-502` deferred); water complete (`gru-801`–`840`), mountains 33 of 40 (`gru-901`–`940`; seven ranges deferred, no honest spine), map questions on a locator (`locator.ask`) |
| India (Geography) | `geo-india` | `gin-` | `docs/india-geography-card-plan.md` | 5 / 5 | live: 34 cards — states `gin-001`–`018` and capitals `gin-501`–`508`, `511`–`518` on the `india-states` map layer (`gin-509`, `510` deferred, plan "As written"); next is `gin-019`; the cities and physical decks (`gin-701` on, locator map questions) are not begun |
| Japan (Geography) | `geo-japan` | `gjp-` | `docs/japan-geography-card-plan.md` | 5 / 5 | live: 68 cards — the 47 prefectures `gjp-001`–`047` complete, capitals `gjp-501`–`521` (2026-12-11); the 47 prefectures `gjp-001`–`047` and capitals `gjp-501`–`547` on the `japan-prefectures` map layer (the lazy admin-1 file's second country), the 100 most populous other cities (`gjp-701`–`800`, no distance rule) and physical decks (`801`–`840`, `901`–`940`) as locator map questions; next is `gjp-522` |
| Historical States | `geo-states` | `hs-` | `docs/historical-states-card-plan.md` | 7 / 7 | live: 14 of 137 written, the first two of each period deck; a state of the PAST as the map question (layer `past-states`, drawn at the year of its greatest extent from `history.bin`; the question names that year and `build-card-faces.js --check` holds it) |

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
