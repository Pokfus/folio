# The reader's own settings — appearance, language, units, spelling and sound

**Read this before touching `THEMES` / `THEME_OPTS` / `applyTheme` / `setTheme`, `FONT_SIZES` /
`setFontSize` / `var(--fs)`, `motionOff` / `prefersReducedMotion`, `body.hc`, `setNight` /
`setThemeAuto`, `unitizeText` / `unitizeTree` / `applyUnits`, `SPELL_PAIRS` / `spellText` / `spellTree`,
`MULTILANG` / `LANGS` / `setLang` / `loadLangData` / the i18n engine, `sfx()`, or the dormant TTS block.**

`CLAUDE.md`'s "How the app is wired" carries the operational summary of each — what the setting is,
where it is stored, the one predicate or choke point it goes through, and the rules that must not be
broken. This file carries the rest: the measured contrast figures behind the high-contrast mode, the
spelling table's 144 rows and the traps that made a rule impossible, the units patterns and the shapes
it took to cover them, the whole i18n engine, and the shipped-but-dormant text-to-speech system.

Ten bullets, in the order they appeared in CLAUDE.md:

1. **Themes** — the eight, the removed seven, and the sync on `profiles`.
2. **Text size** — the five stops, why the steps are uneven, the 519 rewritten px values, the one
   declared exception, and the slider.
3. **Animations off** — one switch driving both the CSS killswitch and `prefersReducedMotion`.
4. **High contrast** — every measured ratio, the solved values, and the ghost-button regression that
   `test-a11y.js` could not see.
5. **Light / dark follows the device** — the three deliberate decisions and the migration not to remove.
6. **Measurements** — the two patterns, `isImperialParen`, and the shapes the sweep needed.
7. **British or American spelling** — the declared table, the eight decisions, the excluded families, and
   the URL mask.
8. **English only** — the one switch, what it shuts, and the migration back.
9. **Language picker + i18n** — the ten languages, the three tables, the engine, and adding a language.
10. **UI sound effects** and **Read-aloud TTS (set aside)** — the tap's two corrections, and the whole
    dormant narration system including the baked Piper voices.

- **Themes (8):** folio, clay, garden, synth + four full-overhaul themes: arcade (16-bit), academy (formal faculty),
  marble (antiquity inscriptions), gazette (1940s newsprint, two-column About prose) — each light + dark, tokens
  hex-only. The overhaul themes change layout/chrome/ornament per theme (scoped `body[data-theme="…"]` blocks in
  styles.css; fonts in the single @import). **Seven themes — atlas, press, bloom, tide, scroll, grove, dynasty — were
  REMOVED on request** (a saved selection of one falls back to folio via the `THEMES` whitelist); don't reintroduce
  them. **Six more — marble, ruby, jade, amethyst, aquamarine, carnelian — were REMOVED on 2026-12-18, on request**, leaving
  nine: folio, synth, arcade, academy, gazette, diamond, emerald, amber, bloodstone. **Every token and surface added after a
  theme was written must get that theme's own value** (2026-12-18, on request — the read-term colour, the reward gold, the
  played tile's wash and the Library panels had all leaked the default's): the reward gold and the perfect-score seal are
  tokens (`--gold*`, `--seal*`, `--gt-gold`), and styles.css's last block, THEMES ACROSS EVERYTHING, holds each theme's row
  and the `:is()` lists of newer panels — add a new token's row and a new panel's class there.
  **Collection banners and all theme decorations are STATIC — no animated/moving patterns (removed on request).**
  Themes register in `THEMES` (app.js) + the `THEME_OPTS` settings-picker table (mini-mockup previews, hover try-on),
  **both at module scope beside each other since Aug 2026** — `THEME_OPTS` lived inside `PAGES.settings` until the
  chest overlay, the friends list and the admin tab all needed to draw a theme too. **Folio (default), Default 2 and Spark are
  available to everyone** through `FREE_THEMES`. Default 2 offers a study-first home page (see `docs/home-page.md`).
  Spark's home page offers three illustrated Try ten samples before
  the first collection. Once a reader starts studying it shows the usual review queue. The artwork lives in
  `spark/` and is cached by `sw.js`. All other themes are collectible.
  See the theme bullet under THE RELIQUARY (and `docs/reliquary.md`) for the drop, the grandfathering and why a locked
  theme's button stays pressable. **AND THE ONE A READER WEARS IS SYNCED, on `profiles` rather than in the progress
  blob** (`S.theme`, `themePushSoon`, schema section 14) — a friend's row on the Account page is drawn in that
  friend's own theme, which is what makes it "how your account is presented to others" rather than a private
  preference. The column choice is the whole of the design and is argued in the schema: `progress` is RLS-scoped to
  its owner and their accepted friends, so a friends list would have to pull every friend's whole blob to read one
  string and an editor counting themes could not read it at all, where `profiles` is readable by any signed-in user
  and its column-level grant makes adding one column the entire permission change. `themeSyncMissing` turns
  PostgREST's 400/404 into silence, so a database that has not run section 14 simply presents every account in the
  default — **a later schema block is never a prerequisite.**
- **Text size** (**Settings → Appearance → Text size**, `FONT_SIZES` / `setFontSize` / `S.settings.fontSize`, Aug
  2026, on request): **very small / small / medium / large / very large**, written by `applyTheme` as
  `body[data-fs]` — so it is re-applied on
  every `render()` and at boot with no separate call — and read by styles.css as the multiplier **`--fs`**
  (`:root{--fs:1}`, plus `.8`/`.9`/`1.14`/`1.32` on the four `body[data-fs]` rules).
  **It was three stops until Aug 2026 and gained the two ends on request.** The stored value is the NAME
  (`tiny` / `small` / `medium` / `large` / `huge`), so the three existing ones keep working untouched and **no
  save is migrated**; `FONT_SIZE_LABELS` carries the display text because "Very small" is two words and
  `tiny`/`huge` are not what a reader should be shown. The steps are deliberately UNEVEN — the middle three
  keep the values they always had, so nobody's chosen size moves under them, and the two new ends sit further
  out than that spacing would give, a reader asking for "very large" wanting a real difference rather than one
  more nudge. Two of the five names are two words, and five labels have no room to run on one line across a
  390px row, so **the tick label WRAPS and is centred under its own specimen** rather than being abbreviated.
  **It scales EVERY px font-size in the stylesheet** — 519 of them, each rewritten as
  `calc(<its own px> * var(--fs))`, plus the four `clamp()` headings as `calc(clamp(…) * var(--fs))`. It reached
  only the reading prose for a fortnight (a card's question and background, a glossary popup, an Atlas panel)
  and was widened on a second request; **the wording on the Settings row names what it now reaches, so keep the
  two in step.** What it deliberately does NOT do is move the LAYOUT: the boxes are still laid out in px and
  only the text inside them grows, which is what keeps a four-cell grade bar four cells at Large.
  **There is ONE declared exception in the stylesheet and it is the crossword's letter** (`.xw-cell`, added
  2026-08-09): a square's SIZE comes from the grid's own width rather than from a px value, so a letter
  scaled by `--fs` would grow out of a box that cannot grow with it. It is `clamp(13px, 3.4vw, 20px)`, which
  tracks the board instead. Everything else on that page — the clues, the enumeration, the pinned clue —
  scales as usual. **If a second exception is ever needed, say so here**: an unstated one is how the claim
  above stops being true.
  **The one thing outside its reach is the Atlas's own map labels**, which are `ctx.fillText` on a canvas —
  CSS cannot see them, and their collision arithmetic (`computeCityLayout`'s grid, the leader lines, `CITY_SEP`)
  is written against those numbers, so scaling them would rearrange the map rather than enlarge it. The setting
  says so. **The picker is a SLIDER across the full width of the row** (`.fs-slide` / `#fsRange` /
  `.fs-ticks`, Aug 2026, on request — it was a three-cell segmented control, `.fs-pick`, which ran to 186px
  and left the rest of the row empty). Three sizes are an ORDERED SCALE and a segmented control says nothing
  about that ordering; a native `<input type="range">` is the one control the browser already gives arrow
  keys, Home/End and a drag to. **Its value is the INDEX into `FONT_SIZES`**, not the name, so the scale and
  the stored setting cannot drift apart, and `setFontSize` writes the range's `value` + `aria-valuetext` back
  so a change made anywhere else moves it. The tick marks under the track are `aria-hidden` — the range
  itself announces the size, and labelling them again would read the scale twice. **`.fs-pick` stays** and is
  still the Measurements picker, which is a CHOICE between two systems rather than a point on a scale.
  Guarded by `test-layout.js`, which asserts the prose AND the chrome grow, that the control fills its row,
  and that nothing in the shell is clipped or wrapped by the growth.
- **ANIMATIONS OFF** (**Settings → Appearance → Animations**, `S.settings.animations` / `motionOff()` /
  `body.no-anim`, Aug 2026, on request: "since they may cause lag on some devices"). ONE switch driving BOTH
  halves: the stylesheet's global killswitch gained a `body.no-anim` selector beside its
  `prefers-reduced-motion` media query, and **`prefersReducedMotion()` now returns `motionOff()`**, which
  reads the same setting — so every JS-driven movement already written against it (the page ghost, the sheet
  exits, `render()`'s smooth scroll, the globe's camera, the era crossfade, `pulseChanges`) stops with the
  CSS-driven movement rather than half of it carrying on. It is an **OR, not an override**: an explicit OFF
  only ever adds to what the operating system has asked for, and cannot turn motion back ON over a reader
  whose OS wants less of it. Written to the body by `applyTheme`, which runs on every render and at boot, so
  it needs no call site of its own.
- **HIGH CONTRAST** (**Settings → Appearance → High contrast**, `S.settings.contrast` / `body.hc`, Aug 2026,
  on request: "check whether colour contrasts have a ratio of at least 4.5:1 — if they don't, add a high
  contrast mode"). **The check was run, and the numbers are in the CONTRAST block at the top of styles.css.**
  What it found: in LIGHT mode `--ink-faint` (3.0–3.5), `--ochre` (3.3–3.9) and `--geo` (3.0–3.5) are below
  the bar on every paper, and `--zh` / `--good` are below it on `--paper-2`; in NIGHT mode everything clears
  it except `--ink-faint` on `--card`, at 4.19. Those are the QUIET tokens — an eyebrow, a caption, a source
  line — and they are quiet on purpose, so re-toning them for everyone would flatten the typographic
  hierarchy the design is built on. Hence a mode: `body.hc` re-tones exactly those, plus `--rule` (a hairline
  at 1.2:1 is invisible to a reader who needs this at all) and the focus ring. **The values are solved, not
  eyeballed** — each is its own hue scaled toward the ink until it clears 4.6:1 against `--paper-2`, the
  darkest of the three papers, so it clears the bar on all three.
  **One failure was NOT left to the mode**: in night mode `.btn` was `#FFF` on the light-lavender `--indigo`
  at **2.29:1**, and that is a primary control rather than a caption, so `body.night .btn{color:var(--paper)}`
  fixes it for everybody at 7.9:1. **…and that fix then broke every GHOST button in dark mode for a
  fortnight** (found Aug 2026 while adding Common Thread, whose Shuffle and Clear are ghosts): the ink is
  right for a FILLED button and a `.btn.ghost` is transparent, so it put near-black on the dark card and the
  label vanished outright — on the True or False and Timeline results' "Home" too, which is how long a
  control that is *invisible rather than merely low-contrast* can sit there unreported. The rule is
  `body.night .btn:not(.ghost)` now; **the `:hover` line beneath it had carried that `:not(.ghost)` all
  along**, so the exemption was always intended and was simply missed on the base rule. A ghost keeps
  `.btn.ghost`'s own `var(--indigo)` — the same light lavender, on the card rather than behind the text —
  which reads 7.9:1. **Note that `test-a11y.js` could not see it**: it compares a text colour against its
  background, and near-black on near-black is a contrast failure it *would* have caught — but only on a page
  it visits, and no game's results screen is in its route list. Guarded by `.claude/test-a11y.js`, which measures every text node's
  computed colour against the background it actually renders on and demands that NOTHING falls short with
  the mode on.
- **Light / dark FOLLOWS THE DEVICE by default** (**Settings → Appearance → Match my device**,
  `S.settings.themeAuto` / `systemPrefersDark` / `setThemeAuto`, Aug 2026, on request). `S.settings.night` stays
  the RESOLVED value — every stylesheet rule and the canvas globe read `body.night`, and nothing else had to
  change — and `applyTheme` writes it from `matchMedia("(prefers-color-scheme: dark)")` whenever `themeAuto` is
  on. A `change` listener on that query repaints mid-session (a laptop crossing sunset does it without a reload),
  and it `save()`s, since the resolved value is what a later manual flip starts from.
  Three things are deliberate. **`setNight` turns `themeAuto` OFF**: flipping the switch by hand is an explicit
  choice, and without this `applyTheme` would immediately overwrite it, which reads as a broken control.
  **The Night mode row stays on the page while the device decides**, dimmed (`.row-locked` / `.switch-locked`)
  rather than removed and never `pointer-events:none` — a reader needs to see that the site knows it is dark,
  and clicking it is the way back to deciding for themselves. And the **migration is the part not to remove**:
  `defaultState()` carries `themeAuto: true` but the back-fill beside the other `S.settings` back-fills pins an
  OLDER save to `false`, because an existing reader chose their `night` by hand and handing that choice to the
  operating system would flip the site under someone who had already decided. Guarded by `test-layout.js`, which
  still asserts `#sw-night` is on the page.
- **Measurements: ONE system, the reader's** (**Settings → Appearance → Measurements**, `S.settings.units` /
  `unitizeText` / `unitizeTree` / `applyUnits` / `setUnits`, Aug 2026, on request). The content stays authored
  **metric-first with the imperial equivalent in brackets** — `about 37 kilometres (23 miles)` — which is what
  `docs/units-plan.md` put across all 119 cards and 414 glossary terms, and it is the only form that carries both
  figures for a batch script, a citation pass or a translator. What changed is what a READER sees: metric (the
  default) drops the bracket, imperial replaces the metric figure with what the bracket says. Both directions are
  idempotent — after either pass the bracket is gone — which is what lets it run from a `MutationObserver`
  without tracking what it has already touched.
  · **It is a DOM text-node pass, not a hook in `glossText()`/`cardLocalized()`**, and that is the load-bearing
    decision: the editors read those same accessors, and a card whose stored text had already lost half its
    measurement would be saved back that way on the next keystroke. Walking text nodes and skipping anything
    editable means the store is never involved. It skips `.notranslate` for the reason the i18n engine does.
  · **Two patterns.** `U_CONV_RX` is the ordinary `<number><unit> (<imperial>)`. `U_BARE_RX` is the second half
    of a pair sharing the first's unit — "averaging 151 centimetres (4 ft 11 in) and females 105 (3 ft 5 in)" —
    without which imperial mode leaves that sentence half-converted.
  · **`isImperialParen` is the guard against eating an ordinary bracket.** It must be measurement-shaped ALL
    THROUGH, carry a number, and carry a STRONG imperial unit — `in` and `mi` are allowed as fillers inside a
    `4 ft 11 in` but never qualify a bracket alone, or "(in 1920)" would read as a measurement. Verified over the
    whole corpus: 341 fields transform, no imperial bracket is missed and no other bracket is touched. **Re-run
    that check after a units batch**, and mind the shapes it took to cover: `km²` and the bare `m`/`g` need a
    lookahead rather than `\b`; a hyphenated `175-metre (574-foot)`; `2.2 million km²`; and spelled numbers up
    to ninety.
  · The `MutationObserver` is permanent (both modes transform, so there is no "off"), and `render()` also calls
    `unitizeTree(root)` directly, since an observer callback is a microtask and would otherwise let one frame of
    the other system through.
- **British or American spelling, the reader's** (**Settings → Appearance → Spelling**, `S.settings.spelling` /
  `SPELL_PAIRS` / `_spellMaps` / `spellText` / `spellTree` / `applySpelling` / `setSpelling`, Aug 2026, on
  request: "just as users can switch between metric and imperial units, they should also be able to switch
  between British and American English"). The units switch's shape exactly — content stays authored in en-GB
  and a text-node pass rewrites at render — so no field is authored twice and a card written next year is
  covered without anybody remembering. Eight things are decisions rather than plumbing.
  · **IT IS A DECLARED TABLE AND NEVER A RULE, and every trap in it was found in the real corpus rather than
    reasoned about.** A `-re` → `-er` rule turns `timetree` into `timetrer`; a `kerb` → `curb` rule reaches
    into `Kerberos` and `Lockerbie`; an `-ll-` → `-l-` rule reaches into `controlled`, `paywalled` and the
    archaeologist `Conneller`; an `axe` → `ax` rule matches `taxes` and `Saxe`. `SPELL_PAIRS` is 144 rows of
    `[British stem, American stem, suffixes, one-way?]` and the transform can only ever do what it says.
  · **THE SUFFIX LIST IS EXHAUSTIVE, AND THE BARE STEM IS ADMITTED ONLY BY AN EXPLICIT EMPTY ELEMENT**
    (`"|s|ed"` → `["", "s", "ed"]`). The first cut always admitted the stem, which rendered `emphasis` as
    `emphasiz` and `paralysis` as `paralyzis` — a stem that is itself a word with another meaning. **And a
    suffix right for one side is not always right for the other**: `centre` + `d` gives `centerd` and
    `catalogue` + `d` gives `catalogd`, so every divergent inflection (`centred`, `catalogued`, `storeyed`,
    `manoeuvred`, `manoeuvring`) has a whole row of its own.
  · **IT IS TWO-WAY, WHICH THE UNITS SWITCH IS NOT, AND THE MEASUREMENT IS WHY.** The corpus is genuinely
    mixed in the -ise/-ize family — 82 `organized` against 54 `organised`, 68 `civilization` against 51
    `civilisation`, 47 `colonization` against 55 `colonisation` — so a one-way transform would leave a
    British reader reading American spellings on half the cards while the setting claimed otherwise.
  · **EIGHTEEN ROWS ARE ONE-WAY ALL THE SAME, and the fourth column is what says so.** `storey` → `story`
    is safe and `story` → `storey` is catastrophic; the same holds for `program`, `meter`, `practice`,
    `license` and `catalog`, each of whose American form is a British word with another meaning — and for
    **`medieval`**, which the reverse sweep caught: it is the standard modern British spelling, `mediaeval`
    is archaic, and the corpus has none of it.
  · **FIVE FAMILIES ARE DELIBERATELY ABSENT AND FIVE WORDS ARE EXCLUDED BY NAME.** American English writes
    `archaeology` (1,923 sites), `ochre` (91), `aesthetic`, `dialogue`/`analogue` and `axe` the same way, so
    a row for any of them rewrites correct prose into a spelling nobody asked for. `tyre` is the Phoenician
    city in all four of its sites, `draught` includes the Corridor of the Draught Board at Knossos, `kerb`
    is excluded because `curb` is also a verb, and `sulphur` and `gaol` are left as written.
  · **A URL IS NOT PROSE, AND THE MASK IS IN `spellText` RATHER THAN IN `spellTree`** (`SPELL_URL_RX`).
    Measured: 173 of the corpus's 10,108 URLs carry a mapped word (`/pub/data/paleo/`,
    `Panionium_theatre.jpg`, `Mycenaean_armour_from_chamber_tomb_12`). Most sit in an `src` attribute, which
    a text-node walk can never reach, and the citations are behind `.notranslate` — but `mediaCreditHTML`
    renders a credit URL as the VISIBLE TEXT of its own link, so without the mask a reader would meet a link
    reading `palaeo` whose href still said `paleo`. Masked at the transform, so every rendering site added
    later is covered without anybody remembering.
  · **THE CITATIONS AND THE LIBRARY'S BOOKS ARE SKIPPED** (`.notranslate, .bk-page`), and it matters more
    here than it does for units: a citation names a published work, and rewriting *The Colour of Prehistory*
    into *Color* invents a title that does not exist. A book is somebody's published translation,
    transcribed rather than edited, so it keeps whatever its translator wrote.
  · **A QUOTATION IS SKIPPED BY BOTH PASSES, ALWAYS (`.verbatim`, 2026-10-19).** The rule is a principle, not something derived from data: a quotation is someone's words, in a spelling and units we did not choose. The spelling
    pass was written for prose Folio authored, and `render()` runs it for every reader, a British one's turning an American spelling into the British one: King's "color of their skin" and Du Bois's "color line" were printed
    "colour". The same class is honoured by the UNITS pass (`unitSkip`; it skipped only `.notranslate`, so "10 km (6 miles)" inside a quotation lost its bracket for a metric reader). EVERY place a quotation is shown carries it:
    the Home daily quote's blockquote (`dailyQuoteHTML`), a card's quote block (`cardQuoteHTML`: a passage of a Library translation), Who said it?'s round and results, and the two quotation lists of the admin's Quotes tab;
    the Library's pages are `.bk-page`. NOT quotations, not marked: True or False's statements, Find it, What year, clues, a card's abstract, and the speaker/source caption under a quotation (that is Folio's line).
    **Why there is no per-quote branch (corrected the same day):** #509 made the Home daily quote `.verbatim` only when it had no original-language form (`o`), on the premise that such a quote is Folio's own translation. The premise
    was false: the daily pool is defined, in code (the comment above `SHIPPED_QUOTES`) and in the admin form's note, as standard PUBLISHED translations only, so every entry is a named translator's text (Legge, Giles, Cohen, Sachau,
    Hultzsch…) and 38 of the 40 were being respelled and unit-converted for American readers ("labor lost" for Legge's "labour lost"), altering a translator's published words. Who said it?'s pool has no `o` at all and was
    already verbatim throughout. Whether a quotation has an `o` decides nothing. The admin's daily-quote form says the quote is shown exactly as typed, in the translator's spelling.
    To mark a new kind of quotation: put `verbatim` on its element and add it to the list in `test-quotes-verbatim.js`.
  · **QUOTATION MARKS FOLLOW THE READER'S ENGLISH (`usQuotesTree` / `usQuotePairs`, 2026-11-13, on request: "single
    apostrophes for British and quotation marks for American English").** Content is authored British, so a translation or a
    word-as-word sits in curly single quotes, and for an en-US reader each ‘…’ pair becomes “…” (a “…” nested inside becomes
    ‘…’). Only CURLY pairs: a straight ' cannot be told from an apostrophe, and the content sweep of the same day put every
    translation in cards and glossary (2,057 places) in ‘…’. A pair opens on a ‘ not after a letter and closes on the first
    ’ not followed by one, so "Egypt’s" and "Emperor’s" inside a pair are passed over; the pair is found across one block's
    text nodes (a glossary link splits them) with one-for-one swaps, and every `spellSkip` region is skipped. Guarded by
    `test-spelling.js` §1 (the pure pairs) and §3 (wh-209's ‘great house’ in en-US).
  · **PLACE NAMES THAT DEPEND ON THE READER'S ENGLISH (`SPELL_NAMES` / `spellNames` / `FolioPlaceNames`, Oct
    2026, on request: "if the user uses American English spelling for the website, they are shown as Gulf of
    America, etc. If they use the British spelling, use the old names").** Executive Order 14172 (January 2025)
    renamed the Gulf of Mexico and Denali for US federal use, and Executive Order 14422 (August 2026) Lake Ontario
    (Lake America; the Atlas's bare lake label is renamed by a kind-scoped row, `SPELL_NAMES_ATLAS`). Content keeps the older names and the table
    rewrites them for an American reader only: a WHOLE NAME, case-sensitive, ahead of the word table inside
    `spellText` (so the cloze grading follows it too). One-way on purpose — "Mount McKinley" was the federal
    name from 1917 to 2015, and a reverse row would rewrite history. `Denali` carries a lookahead that leaves
    Denali National Park, the Denali Fault, Highway and Borough alone; `Mount Denali` is its own row. A name a
    sentence must keep for every reader is wrapped in `.keep-name`, which `spellSkip` skips like `.verbatim`
    (and the sanitizer keeps). The Atlas's names are canvas, out of the text pass's reach, so `atlas.js` puts
    `FolioPlaceNames()` (the whole-label table, or null) into the worker's layout message and the worker's
    `rn` renames a label before it is laid. Guarded by `test-spelling.js` §1.
  · **AND `gradeCloze` TRANSFORMS THE ANSWER, NEVER THE GUESS.** It is the one place the switch has to reach
    past the DOM: the cloze compares what was typed against the stored `answerText`, which is authored in
    British, so an American reader typing exactly what is on their screen would be marked wrong.
    Transforming the guess instead would be the same fault upside down.
  **Its known limit, stated rather than papered over**: the card browser (`PAGES.browse`) searches stored
  card TEXT, so an American reader typing "color" will not find a card whose stored prose says "colour".
  The case of the word on the page is preserved in the three shapes a sentence actually produces (all
  lower, Capitalised, ALL CAPS); anything else is left alone, a mixed-case word being a name far more often
  than a spelling. Guarded by `.claude/test-spelling.js` (64 assertions) — **re-run after touching
  `SPELL_PAIRS`, `spellText`, `spellTree`, `SPELL_URL_RX` or `gradeCloze`**, and note that most of it needs
  no browser: what goes wrong with a declared table is arithmetic over the shipped corpus and reads far
  better as a failed comparison than as a screenshot.
- **ENGLISH ONLY — `const MULTILANG = false`** (app.js, beside `LANG_CODES`; Aug 2026, on request). The site
  ships in English while the work is on making the English as good as it can be. It is **one switch**, and it
  shuts three doors: the Language card is not rendered on the Settings page, `?lang=xx` no longer switches,
  and `setLang` refuses anything but English. It began as a switch with **nothing deleted**, and that is no
  longer true of the CONTENT: **on 2026-08-08, on request, the card `i18n` blocks and every
  `i18n/gloss-<lang>.js` were REMOVED** — 2.06 MB of the eager path plus 3.1 MB of repo weight that the gate
  put beyond every reader's reach. What survives is the ENGINE and the other three families: `ui-<lang>.js`,
  `games-<lang>.js` and `places-<lang>.js` are all still on disk and still lazy, `langPickerHTML` /
  `wireLangPicker` / `loadLangData` are still wired, and flipping the flag brings the chrome, the game pools
  and the map labels back at once. What it does NOT bring back is the cards and the glossary: those now fall
  back to English in every language, and restoring them means regenerating the files, not flipping a switch.
  **`loadLangData` no longer requests the gloss bundle** — a bundle pointing at a deleted file is a 404 per
  language.
  **The migration back is part of the gate, and is the part not to remove**: `langFromURL` resets a stored
  non-English `S.settings.lang` to `"en"` on boot. Without it, a reader who had chosen Spanish would be held
  in Spanish for ever with no control left on the page to escape — the one way removing a setting can
  genuinely strand someone. The content pipeline has the same switch twice over
  (`REQUIRE_TRANSLATIONS` in `add-card.js`, `add-glossary.js` and `add-questions.js`) and, since the
  removal, a second guard
  beyond it: both content tools **DROP** a supplied `i18n` / `translations` block with a warning rather than writing
  it, so the eager path cannot regain megabytes because one batch file still carried its nine languages. The
  changelog rule in the golden rules is suspended to match. Guarded by `test-layout.js` (the gate) and `test-i18n-lang.js`, which asserts the
  gate UNPATCHED and then **serves an app.js with the flag flipped** so the machinery behind it stays tested
  rather than quietly rotting.
  One consequence to know rather than to fix: **the editors can no longer reach a translation.** The editing
  language IS the site language, so with English forced the card editor edits the base fields and the
  glossary editor the English description — `setCardI18nEdit` / `setGlossI18nEdit` are unreachable from the
  UI, and `serializeGlossaryI18n` bakes nothing, since it only ever writes languages whose file is loaded.
  Translations are edited by `.claude/add-lang.js` alone while this stands — and since the removal its
  `cards` and `glossary` sections would RECREATE what was deleted, so only its `chrome` and `tree` sections
  are live. Its header says so.
- **Language picker + i18n** (**Settings → Language**, `langPickerHTML` / `wireLangPicker`; it was a `#lang-switch`
  dropdown in the top bar until Aug 2026, moved on request when the phone's top bar was removed — a preference
  belongs on the preferences page, and the picker had nowhere else to live once that bar was gone): a grid of
  10 languages (en/es/fr/de/it/nl/ru/ar/zh/ja) stored in `S.settings.lang`, each option showing an **inline SVG
  country flag** (`FLAG_SVG` in app.js — NOT emoji flags, which render as bare letter pairs on Windows) plus the
  language's native name. The whole grid is `notranslate`: these are the languages' OWN names, and translating
  "Deutsch" into German is how a reader loses the one row they were looking for. The light/dark switch made the
  same move and had a home there already (Settings → Appearance → Night mode, `#sw-night` — `applyTheme` keeps it
  in step and is now the only thing it looks for). **The site chrome IS localised**: `i18n/ui-<lang>.js` holds one language's tables (`window.I18N` exact strings /
  `I18N_RULES` regex patterns for dynamic labels / `I18N_HTML` whole prose blocks, all keyed by the ENGLISH source
  text), and app.js's engine (`t()`, `localizeTree()`, `applyLang()`) walks rendered text nodes +
  title/aria-label/placeholder/alt attributes after render, with a MutationObserver localizing later DOM (toasts,
  popups, menus). Originals are stashed on the nodes so switching back restores cleanly; anything untranslated stays
  English (graceful fallback). Arabic flips `<html dir="rtl">`. Elements with class `notranslate` are skipped.
  **Adding a language** — the language set is defined in exactly three code sites: `LANGS` + `FLAG_SVG` (app.js,
  the picker) and `CARD_I18N_LANGS` (app.js, the card editor's translated fields); plus the `I18N_LANGS`
  validation list in `.claude/add-card.js` and `.claude/add-glossary.js`. Everything else is keyed off
  `S.settings.lang` and needs no change. Backfill the CONTENT with **`node .claude/add-lang.js <batch.json>`**
  (see "Backfilling a site language" below) — and add the code to `LANGS` **last**, once the chrome table is
  translated, so the picker never offers a language that renders as English. Ship an EMPTY
  `i18n/gloss-<lang>.js` at that point too, or every page load 404s on it until the glossary is translated
  (`ensureData` degrades gracefully, but the console noise is real). **No CJK webfont is loaded, deliberately**: `--serif` ends in the generic
  `serif` and none of the Latin faces carry CJK glyphs, so Chinese and Japanese body text falls through to
  the reader's own system CJK font — correct glyph forms per language. The imported `Noto Sans SC` sits only
  in `--han` (level numerals, hanzi lines) and is NOT in the body chain, so it can't impose Chinese glyph
  forms on Japanese text. Don't "fix" this by adding a CJK webfont; it would be a multi-MB download for no
  gain. **Japanese (`ja`) is COMPLETE**: the chrome
  (531 strings / 72 rules / 12 prose blocks), all 30 cards and 333 glossary terms are translated and live,
  at full parity with the other eight languages. (The **sixty-three terms added on 2026-08-03 are English-only**,
  like every entry written since the `MULTILANG` gate went up — so all nine languages stand at 333 of 401,
  together, and a language is still "complete" in the sense that matters: none is behind the others.)
  **Content localisation is separate**: cards carry per-language `i18n` blocks (`cardLocalized()`), glossary
  descriptions live in `i18n/gloss-<lang>.js` (`window.GLOSSARY_I18N`, read by `glossText()`), and **collection /
  deck titles carry their own `node.i18n` lang-map in `data.js`, read by `nodeTitle(n)`** — deliberately NOT the
  I18N exact table, because titles like `Prehistory`, `Paleolithic`, `Neolithic` and `Bronze Age` also occur as
  answer terms and glossary links inside card prose, where a global exact key would override wording the card and
  glossary pipelines have already translated (verified empirically before choosing the helper). `nodeTitle` feeds
  `nodePath`/`nodeWhere`/`nodeParentPath`, so the Library, study bar, home review list, account rows, deck picker
  and level-up popup all follow; the **admin tree deliberately keeps reading `node.title`** so the editor always
  edits the English base, like the glossary editor's EN-view-only fields. An admin **rename retires** that node's
  translations (`i18n: null`), since a stale translation beside a new English title is worse than falling back.
  `SHIPPED_NODES`, the `applyAdminEdits` rebuild and `serializeCardData` all carry `i18n` through — **a new node
  field must be added to all three or it is silently dropped on the first admin edit** (this bit once: the rebuild's
  `nodeById` literal omitted it and every title stayed English).
  **The `I18N_HTML` whole-block pass is gated on key membership, not tag name.** It was once limited to
  `P|LI|H1…`, which skipped the About walkthrough's `<span>`s and `div.mf-row` blurbs; the exact pass then
  translated only their inline `<b>`s and stranded the surrounding prose in English. It now tests any element,
  with an `isConnected` guard and cheap `children.length`/`textContent.length` bounds against `_i18nHtmlCap`
  (the longest key in that language's table) so it does not serialize `innerHTML` for every element on the page.
  **`setLang(code)` is the single entry point** for a language change (the picker calls it; don't set
  `S.settings.lang` directly): it validates against `LANG_CODES`, persists, and — since the translation files are
  **lazy and per-language** (`langBundle`) — calls `loadLangData()` first, repainting with `applyLang(); render();`
  once the chrome table lands. A non-English reader therefore sees English for the moment the table takes to
  arrive; an English reader never fetches any of them, and never pays a second render. Switching language pulls
  only the new language's two files; the previous one stays resident.
  **`?lang=xx` links the site in a given language** (e.g. `/?lang=es#decks`) and, like the picker, becomes
  the stored preference. Its IIFE runs at load, before the first `render()`, so the Settings page paints with
  the chosen language already marked. Base-tag matching (`es-ES` → `es`); an unknown code is ignored, not stored.
  **Known gap:** the `PAGE_META` titles/descriptions have no `i18n/ui-<lang>.js` entries yet, so `document.title` stays
  English in other languages (the documented graceful fallback). Adding them is a content task.
- **UI sound effects** (the `/* UI sound effects */` block in app.js): tiny synthesized Web-Audio sounds, no files —
  **`click` IS A SOFT BUBBLE POP since Sep 2026** (`sfxBubble`, on request: "replace the default clicking sound
  effect we have with a soft bubble pop sound effect") — two sines whose pitch glides UP and then HOLDS,
  and no noise at all, because a bursting bubble is a pitched event rather than a transient and any noise at
  the onset is exactly the crispness the request asked to be rid of. **`dur` is not the audible length, and
  that is the trap it was written wrong in first**: the gain ramps exponentially to 0.0001, so the sound is
  at 3% of peak a third of the way through `dur`, and a glide landing at 55% of it arrives where nobody can
  hear the bubble — a swoop rather than a pop. `rise` is 0.2, and both readings were **measured by rendering
  the shipped call through an OfflineAudioContext**: at 0.55 the pitch is still climbing at 42ms and 3% of
  peak; at 0.2 it reaches the top note by 26ms with a quarter of the level left and holds it through the
  tail (peak 0.056, 69ms of it above 2% of that). Re-derive `rise` if the decay shape changes. The quieter
  partial an octave up — `sfxBubble` is called twice — sharpens the attack and dies first, which is what
  keeps a pure-tone pop from sounding hollow without putting a transient back into it.
  **`toggle`, the chest lid and the common loot are a soft TAP since Aug 2026** (`sfxTap` / `sfxNoiseBuf`, on
  request: "something more
  akin to a low soft tapping sound than a high chirp"): a short burst of noise with a light body under it,
  which is what a finger on wood actually is — a broadband transient that dies at once, with no pitch to
  speak of. A pure oscillator cannot make one, which is why the click before it was a triangle sliding
  1900 → 1300 Hz. **The filter is a BANDPASS, and that is the second correction** (Aug 2026, on a report that
  the tap had become "a low thud"): a low-pass at 780 Hz keeps everything BELOW it, so most of what was left
  was rumble, and under it sat a sine falling 190 → 120 Hz — which is a bass drum, not a fingertip. A
  bandpass keeps a band and throws the rest away, so the tap has a MATERIAL rather than a weight, and the
  centre frequency is what says whether a finger landed on wood or on glass. **Nothing goes below 500 Hz
  now** (~1.9 kHz band, a 560 Hz body, both under 32ms — the decay mattered as much as the pitch), and the
  gains are LARGER than the low-pass version's for a quieter result, a band being less energy than
  everything below a corner. `sfxTap` deliberately has **no attack ramp** where `sfxTone` does: a tap starts
  at full level on its first sample, and a 5ms fade-in turns it into a small swell. The noise buffer is
  built once and reused, a toggle being played often enough to notice. —
  `sfx(name)` with click / toggle / pop / good / bad / win / **discover** (a term or place opened for the first
  time — see the discovery-marks bullet above), played by ONE delegated **capture-phase** click listener
  (so a handler's `stopPropagation` can't swallow the tick) that maps button-likes to sounds (grades → good/bad,
  `#reveal-btn` + `.card-img` → pop, switches → toggle, everything else → click), plus hooks in `congratsPopup`,
  `checkAchievements` and `markGamePlayed(won)` → win. Gated by **Settings → Audio → Sound effects**
  (`S.settings.sfx`, default ON); the shared `AudioContext` is lazily created + resumed inside the gesture (autoplay-safe).
  Volumes are deliberately tiny — keep them subtle.
- **Read-aloud TTS — SET ASIDE (July 2026)**: the whole system is disabled site-wide — `ttsEnabled()` in app.js
  returns `false` unconditionally, which hides every play control, the card mute button, the pronunciation button,
  auto-read and the selection Read-aloud menu; the Settings "Audio" card was removed. The machinery below and the
  baked `audio/` files stay dormant for a later revival — everything in this bullet describes that dormant system.
  (Web Speech API, zero-dependency; the `/* text-to-speech */` block in app.js): a slow MALE English voice
  (`ttsVoiceEn`, rate 0.85) + a slow FEMALE Chinese voice (`ttsVoiceZh`, rate 0.7 — also used by the `.tr-play` pronunciation
  buttons via `speak()`). **Voice choice is quality-scored** (`ttsPickVoice`): neural/natural/enhanced/premium names +8, network
  (`localService===false`) +2, wanted gender +4, wrong gender −3 — so Edge's free "… Online (Natural)" neural voices and iOS
  "Enhanced" voices win automatically; a voice picked in **Settings → Reading voices** (`S.settings.ttsVoiceEn/ttsVoiceZh`,
  stored by `voiceURI`, "" = auto; EN + ZH selects with Test buttons, refreshed on `voiceschanged` via `_ttsVoicesHook` since
  mobile delivers the list async) always beats the auto-pick. **The API can only use voices installed on the device** — Android
  Chrome often exposes a single female Google voice per language, so no in-app fix can produce a male voice there (the user must
  install/select a better system TTS voice, or pick the least-robotic option in the picker). Studying a card auto-reads the question (the cloze `____` is read as **"blank"** — `ttsQuestionText`);
  revealing auto-reads answer title → hanzi (ZH) → background. English text is **chunked into ~220-char sentences** (`ttsChunks`)
  or Chrome's engine cuts out mid-paragraph. Two gates: the Settings-page **Text-to-speech** toggle (`S.settings.tts` — off hides
  every control) and the card's top-right **mute** button (`S.settings.ttsMuted`, **persisted** so leaving a card muted keeps all
  future cards/decks muted until unmuted; muting `ttsStop()`s dead — unmuting never resumes). Tiny `[data-tts]` play triangles sit
  behind the Question/Answer/Background section titles (Background's is a `role=button` SPAN inside the `.bg-head` button — a
  nested `<button>` would be invalid HTML) and behind the gloss-popup title; `wireTTS(container, c)` binds them (study, admin
  previews). **Opening a gloss popup interrupts the current read, waits 500ms, then reads title + dates + description**
  (`ttsSay(parts, 500)`; a generation counter `_ttsSeq` kills superseded delayed reads — `ttsSay` also defers ≥60ms because Chrome
  swallows a `speak()` issued synchronously after `cancel()`). Right-clicking a text selection inside the background paragraph
  shows a custom **Copy / Read aloud** menu (`wireReadAloudMenu` → `.ctx-menu`; native menu when TTS is off or nothing is
  selected). `render()` calls `ttsStop()` so navigation always silences reading.
  **Baked narration** (`audio/cards/<narrator>/*.mp3` + `manifest.json` + `_sample.mp3`, built by `node .claude/build-tts.js
  [--narrator=key]`): card sections (question/answer/background) pre-rendered with a local neural TTS (**Piper**). FOUR shipped
  narrators (Settings → **Narrator**, `S.settings.ttsNarrator`, default `us-male`): `us-male`/`us-female` =
  `en_US-libritts_r-medium` speakers 5/12, `gb-male`/`gb-female` = `en_GB-vctk-medium` speakers 13/14 — both datasets
  **CC BY 4.0, commercial-safe**; do NOT switch to `hfc_male`/`ryan`/`lessac`, they're CC BY-**NC**. 48 kbps mono MP3, ~85 MB
  per narrator. The runtime loads the selected narrator's manifest (`loadBakedManifest()`; re-fetched on picker change; the
  Test button plays `_sample.mp3`) and plays a baked file when `bakedUrl()` finds one whose manifest hash (`hashStr` of the
  section text) still matches — an admin-edited card silently falls back to the Web Speech engine, as do missing files,
  `file://` (manifest fetch fails), and autoplay-blocked plays. **Gotcha:** the build's text-canonicalization must mirror DOM
  `textContent` EXACTLY — tags strip to "" (not a space), else every background hash mismatches and reads with the robotic
  device voice (this happened; `--rehash` updates manifest hashes without re-synthesis after canonicalization-only changes).
  `ttsSay` is a sequential part-driver (`runTTSPart`: baked `<audio>` → engine fallback per part); `ttsStop()` also halts
  `_ttsAudio`. Chinese hanzi stays on the device voice (no commercially-clear zh Piper voice). The bake is incremental
  (manifest hash check; `--force` re-bakes; `--scan-speakers=N` pitch-scans voices; toolchain auto-downloads into gitignored
  `.claude/tts-cache/`). Gloss popups + selection read-aloud always use the engine.


---

## The Settings page, compacted (2026-11-16)

Out of an audit of `#settings`, which measured it at 5,455px (5.7 screens) on a 1440×950 laptop and 8,074px
(9.6 screens) on a 390×844 phone. It is 3,066px and 4,755px now. `node .claude/test-settings-page.js` guards
everything below; re-run it after touching `PAGES.settings`, `inlineModal` or the `.set-*` rules.

- **One sentence, and the rest behind "More"** (`info(title, short, more, sub)` in `PAGES.settings`; one
  delegated `.set-more` listener). Description prose was 47% of the phone page. `more` is the old paragraph
  itself, not a summary of it; the button is tied to the sentence's last word (`.set-tail`) so it never
  wraps to a line of its own, and is named "More about <row>" for a screen reader. A row's status line
  (storage, last backup, the review order's note) is `sub`, always shown.
- **The cards.** Appearance (theme, Match my device, Night mode) spans both columns. Left: Study, Data.
  Right: Accessibility (Text size, High contrast, Animations, Describe geography maps — out of Appearance and
  Study), Reading, Audio, Atlas. Then **Help and about** — the walkthrough, "How Folio studies you", the
  keyboard sheet and Sources and credits as one strip of links (`.set-links`; the ids `#replayTour`,
  `#howLink`, `#creditsBtn` and `[data-keysheet]` are unchanged) — and the danger zone. The two columns are
  grouped to come out level; re-measure when a row is added.
- **Width and padding.** `.stage:has(.settings)` is 1120px from a 1200px viewport (two 393px columns left the
  sentence beside a control 200–280px to wrap in); a row's padding is 12px, not 18.
- **Theme tiles** are three across on a phone, a swatch and a name (the unlock date is in the tooltip), and
  as many as fit from 1200px. The worn tile carries `aria-pressed`. The "hover to try it on" sentence is said
  only where `(hover: hover)` matches.
- **Review order** is a `<select>` of `deckOrdersFor(REVIEW_ENTRY)`, not a switch — see `docs/daily-study.md`.
- **Daily limits** opens `openGlobalLimits()`: the "All decks" half of the Daily limits dialog on its own.
  The figures themselves stay in that dialog, where they went in Aug 2026; an untouched Save writes nothing
  (it would set `limitsCustom` and take every kind of deck off its own default).
- **Rows that belong to a switch are in the page only while it is on**: the read-aloud voice and speed
  (`.tts-dep`, `ttsRowsOn()`), and the reminder's time (`#remindTimeRow`, `hidden`). "Play sample" stands
  beside the voice select. The reminder's platform note is behind "More", and is opened by the switch when
  the browser cannot fire one in the background.
- **Back up and restore** are one row with both buttons under the prose.
- **Faults fixed.** Night mode had two keydown listeners, so Enter or Space flipped it twice and it could not
  be worked from a keyboard. `.ed-day:focus-visible` (and the card browser's search) used `var(--focus)`, a
  token defined nowhere, so no ring was drawn. Text size said the Atlas's names keep their size a month
  after they stopped. The seven day buttons are a seven-cell grid (they wrapped to two lines at 390px) and
  44px tall on a phone, as are the speed buttons; a switch's hit area is padded to 46px by `::before`. "Day
  ends at" carries `max="12:00"` and says so. At night the time field is `color-scheme:dark` (its clock icon
  was dark on dark). "Use less data" is drawn locked where the browser's own Data Saver forces it on.
- **Reset progress** says what it clears (history, streak, badges, artefacts) on the row as well as in the
  dialog, says when signed in that it reaches the account, and the dialog offers "Download a backup first".
- **`inlineModal`** (every `inlinePrompt` / `inlineConfirm` on the site) is named by its message
  (`aria-labelledby`), labels its field, keeps Tab inside itself, returns the focus to what opened it, and no
  longer confirms on Enter while the focus is on Cancel. `opts` is optional: `inputLabel`, `danger` (focus
  starts on Cancel — Restore uses it), `extra: { label, run }` (a third button that does not close).
- **Left as it was, on purpose**: the scheduler choice, the day's end, the days off and load balancing stay
  per device (`S.settings` is not in `PROGRESS_FIELDS`); the Scheduling row now says so. Two devices can
  therefore run different schedulers over the same synced cards — moving these into the synced blob is a
  decision for the owner, not a tidy-up. The dormant TTS keys (`tts`, `ttsMuted`, `ttsNarrator`) were not touched.
- **Not rendered by the suite**: reminders switched on (a dev origin has no service worker), and a device's
  real voice list.

## Read-aloud, set aside — moved out of `CLAUDE.md` (2026-09-11)

**READ BEFORE CHANGING THE TTS GATE OR A DECK'S SPEECH CONTROL.** The account as it stood in
`CLAUDE.md` until it was moved here verbatim. The RULES stay in `CLAUDE.md`.

- **Read-aloud TTS — SET ASIDE (July 2026)**: the whole system is disabled site-wide (`ttsEnabled()`
returns `false` unconditionally), which hides every play control, the card mute button, auto-read and the
selection menu; the Settings "Audio" card was removed. The machinery and the baked `audio/` files stay
dormant for a later revival — Web Speech plus four Piper-baked narrators, all **CC BY 4.0**, and
**`hfc_male`/`ryan`/`lessac` are CC BY-NC and must not be used.** See `docs/reader-settings.md`.
· **A COMMUNITY CARD TYPE'S `.uc-tts` IS NOT PART OF THAT AND IS LIVE** — it deliberately bypasses
`ttsEnabled()`, being a control a reader presses rather than something Folio does to them (see the
`.uc-tts` bullet above). So "read-aloud does nothing" reported on a LANGUAGE DECK is never the
site-wide switch, and answering it with that switch sends the next session looking in the wrong place.
· **AND A PRESS MUST NEVER COME BACK AS SILENCE** (`TTS_SILENT_MS` / `ttsSilentNote` / `ttsCanSpeak`,
Aug 2026, on a bug report that read-aloud "is not working at all" on the Spanish decks). A browser can
carry `speechSynthesis` and `SpeechSynthesisUtterance` and have **no voice installed behind them** —
ordinary on Linux without speech-dispatcher, on some Android WebViews, and in **headless Chromium,
where it is measurable**: the API is present, `getVoices()` is empty, and `speak()` returns with no
sound, no error and no `onstart`. Every guard on the path passed, so the control drew itself as a live
button and answered a press with nothing at all.
**THE OUTCOME IS MEASURED, NEVER PREDICTED, and that is the whole of the design.** Refusing up front
on an empty voice list was written first and is wrong twice over: `getVoices()` **arrives
asynchronously**, so the same list is empty at boot and full a second later, and on some engines it is
empty while speech works — so refusing would silence a control that WOULD have spoken. `cardSpeak`
therefore always attempts, and asks afterwards whether the engine actually started (`onstart`, then
`speaking`/`pending` after `TTS_SILENT_MS`); only then does it report. `ttsSilentNote()` picks the
message from `ttsCanSpeak()` — **no voices at all is a fact about the DEVICE**, where an engine that
has voices and still produced nothing is a failure of this one attempt.
**AND THE FIRST OF THOSE TELLS THE READER WHAT TO DO** (Aug 2026, on request): the fix is an
operating-system one, so it reads *"No speech voice installed — add one in your device's settings"*
rather than the true-but-dead-end "Speech isn't available on this device". **The advice is
deliberately PLATFORM-NEUTRAL**: naming the menu path is more helpful when right and worse than
silence when wrong — it differs across Windows, macOS, Android, iOS and the Linux desktops,
`navigator.platform` is unreliable and deprecated, and a reader sent to a screen that does not exist
gives up on something that would have worked. It rides a longer dwell (`TTS_NOTE_MS`, via `toast`'s
optional second argument), a message that asks for an action being read rather than glanced at.
**`.toast` had to learn `width:max-content` for it, and that fixed every toast on a phone**: positioned
`left:50%` with no `right`, a shrink-to-fit box may only be as wide as the space to the right edge —
HALF the viewport — so on a 360px phone every message was capped at 180px, and "Daily limits saved"
already wrapped to two lines while this one ran to five. Measured before and after at 360/390/768/1280:
the long note goes 5 lines to 2 on a phone and 2 to 1 at 768, nothing overflows at any width, and
nothing that already fitted on one line moved.
**`ttsSupported()` STILL ANSWERS ONLY "IS THE API HERE"** and must not be taught otherwise: it gates
`body.no-tts`, which takes the button's chrome away, and **the shipped language decks' control is an
EMPTY span** (`<span class="uc-tts uc-say" data-say="{{Word}}"></span>`) that collapses to **0px wide**
under that class — measured — so widening it would make the control vanish rather than explain itself.
Guarded by `test-speak.js`'s last section, which asserts all three cases including that **an engine
which really speaks is never nagged**.
**📖 `docs/reader-settings.md` — READ BEFORE CHANGING ANY OF IT.** Every measured contrast ratio, the
spelling table's traps in full, the units sweep's awkward shapes, the i18n engine's `I18N_HTML` gating
and its cap, and the whole dormant narration system — the voice scoring, the chunking, the baked
manifest's hashing gotcha and the `--rehash` flag.


---

## The spelling switch's faults in full, moved out of `CLAUDE.md` (2026-09-11)

**READ BEFORE ADDING A ROW TO `SPELL_PAIRS` OR WIDENING THE SWEEP.** The account as it stood in
`CLAUDE.md` until it was moved here verbatim. The RULES stay in `CLAUDE.md`.

- **British or American spelling, the reader's** (`S.settings.spelling` / `SPELL_PAIRS` / `spellText` /
`spellTree` / `applySpelling`). The units switch's shape exactly, so no field is authored twice. Ten
things are decisions rather than plumbing.
· **IT IS A DECLARED TABLE AND NEVER A RULE, and every trap in it was found in the real corpus** — a
`-re`→`-er` rule turns `timetree` into `timetrer`, a `kerb`→`curb` rule reaches into `Kerberos`, an
`-ll-`→`-l-` rule into `controlled` and the archaeologist `Conneller`. 144 rows of
`[British, American, suffixes, one-way?]`, and the transform can only ever do what it says.
· **THE SUFFIX LIST IS EXHAUSTIVE, AND THE BARE STEM ONLY BY AN EXPLICIT EMPTY ELEMENT** — the first cut
always admitted the stem and rendered `emphasis` as `emphasiz`. **A suffix right for one side is not
always right for the other** (`centre`+`d` → `centerd`), so every divergent inflection has its own row.
· **IT IS TWO-WAY, WHICH THE UNITS SWITCH IS NOT, AND THE MEASUREMENT IS WHY**: the corpus is genuinely
mixed in the -ise/-ize family, so a one-way transform would leave a British reader reading American
spellings on half the cards.
· **EIGHTEEN ROWS ARE ONE-WAY ALL THE SAME** — `storey`→`story` is safe and the reverse catastrophic; the
same for `program`, `meter`, `practice`, `license`, `catalog` and `medieval`.
· **FIVE FAMILIES ARE DELIBERATELY ABSENT AND FIVE WORDS EXCLUDED BY NAME**: American English writes
`archaeology` (1,923 sites), `ochre`, `aesthetic`, `dialogue`/`analogue` and `axe` the same way; `tyre`
is the Phoenician city, `draught` the Knossos corridor, `kerb` excluded because `curb` is also a verb.
· **A URL IS NOT PROSE, AND THE MASK IS IN `spellText` RATHER THAN `spellTree`** (`SPELL_URL_RX`): 173 of
10,108 URLs carry a mapped word, and `mediaCreditHTML` renders a credit URL as its own visible text.
· **AND THE ONE PART OF A FOREIGN-LANGUAGE CARD THAT IS CERTAINLY ENGLISH IS SWEPT** (`SPELL_EN_SEL`
= `.uc-exe`; Sep 2026, on request). A language deck's card wrapper carries its `speechLang`, so
the language guard above rightly skipped everything inside it — and took the TRANSLATION of every
example sentence with it, which is English and is the half a learner reads first. **The widening
that suggests itself is the dangerous one**: the GLOSS blocks are English prose that QUOTES
Spanish, and `color`, `favor`, `honor`, `meter` and `center` are Spanish words as well as American
spellings, so sweeping those would rewrite the language the card is teaching — the 5,568-rewrite
fault one element in. One class, declared, and no more.
· **THE CITATIONS AND THE LIBRARY'S BOOKS ARE SKIPPED** (`.notranslate, .bk-page`) — rewriting *The
Colour of Prehistory* invents a title that does not exist, and a book is somebody's translation.
· **`gradeCloze` TRANSFORMS THE ANSWER, NEVER THE GUESS** — the stored `answerText` is British, so an
American reader typing what is on their screen would be marked wrong.
· **A TEXT NODE UNDER A NON-ENGLISH `lang` IS NOT ENGLISH AND IS LEFT ALONE** (`spellSkip` /
`SPELL_LANG_EN` / `SPELL_FOREIGN_SEL`; Aug 2026, on a bug report that the Spanish `por favor` was shown
as `por favour`). This is a switch between two spellings OF ENGLISH and it was being run over every text
node on the page, a **language deck's own Spanish, French, German, Italian and Portuguese included** —
where the table's American forms are ordinary foreign words. Measured over the 52 shipped decks: **5,568
rewrites of somebody else's language**, of which the worst is that the Spanish verb `saber` was shown as
`sabre` **on the FRONT of DELE A1's card 108**, so the word a learner was being taught to produce was
the misspelling. German `Labor` became `labour`, Portuguese `valor` `valour`, Spanish `color` `colour`.
**THE FIX NEEDED NO NEW MACHINERY, WHICH IS THE POINT**: `cardTypeSideHTML` has always written the card
type's `speechLang` onto the `.uc-card` wrapper, so the Spanish card was sitting inside `lang="es-ES"`
the whole time and the pass simply was not asking; the daily quote's original-language block carries its
own `lang` for the same reason, and `<html lang="en">` is the declaring ancestor for everything else, so
Folio's own prose is untouched. It is asked **once per pass, not per text node** — measured on `#decks`
(8,848 text nodes), a `closest("[lang]")` per node costs 2.74ms against 0.15ms for the flag, so a reader
with no foreign text on screen pays for none of it. An **empty** `lang` declares nothing and is not a
reason to skip. **KNOWN GAP, STATED RATHER THAN PAPERED OVER**: the rule can only see a language that is
DECLARED, so foreign text carrying no `lang` is still swept — a card type with no `speechLang` (all 52
shipped decks declare one on every type, so the shipped corpus is covered; a stranger's imported deck
need not), and a deck's own GLOSSARY, whose popup is drawn outside the card wrapper and inherits no
language (`UGLOSS` is empty across all 52, so there is nothing to fix yet; a deck that ever carries one
would want `lang` on `.gloss-win`).
· **THE WORD BOUNDARY IS UNICODE-AWARE, AND `\b` CANNOT BE** (same report). JS's `\b` is defined over
ASCII `\w`, so an **accented letter is a non-word character and stands as a boundary of its own** — a
`\b`-anchored pattern therefore matches INSIDE an accented word: `Moldávia` became `Mouldávia`,
`literário` `litreário`, `élaborer` `élabourer`, `honoré` `honouré`, `réorganiser` `réorganizer`. The
fix is the lookarounds `buildGlossIndex` already uses for the mirror of this reason (`Æsir` and `Vé`
could never MATCH): `(?<![\p{L}\p{N}_]) … (?![\p{L}\p{N}_])` with the `u` flag. **Folio's own corpus
was measured clean of it** — the fault only ever reached accented content, which is the decks — and it
is what keeps the known gap above from mangling the inside of words.
· **AND `spellSkip` IS ONE TEST FOR BOTH BRANCHES.** `spellTree`'s bare-text-node branch — the one the
MutationObserver feeds — had **no skip test at all**, so a citation or a book's prose updated in place
was rewritten while the same text reached through the walker was protected.
**Known limit, stated rather than papered over**: the card browser searches stored card TEXT, so
"color" will not find a card whose stored prose says "colour". Guarded by `.claude/test-spelling.js` (91
assertions), most of which needs no browser — and its section 4 must stay in **en-GB**, since `favor` is
an American form and the American-to-British direction is the one that corrupts it; written against
en-US it passes on the unfixed code. It carries a **liveness check** beside it for the same reason: a
change that stopped the en-GB pass running would otherwise make every assertion there pass while testing
nothing.

---

## The spelling switch's measurements, moved out of CLAUDE.md (2026-09-12)

**Read this before widening `SPELL_PAIRS` or the selectors around it.** CLAUDE.md keeps the rules; these
are the figures behind them, verbatim as they stood there.

- **5,568 rewrites of somebody else's language** were happening before the `lang` rule — a language deck's
  own Spanish, French, German, Italian and Portuguese — **the worst of them a misspelling on the FRONT of
  a card teaching the word**.
- Asking `closest("[lang]")` per text node costs **2.74ms** against **0.15ms** for a flag read once per
  pass, which is why `spellSkip` is asked once per pass and not per node.

- **British or American spelling, the reader's** (`S.settings.spelling` / `SPELL_PAIRS` / `spellText` /
`spellTree` / `applySpelling`). The units switch's shape exactly, so no field is authored twice. Ten
things are decisions rather than plumbing.
· **IT IS A DECLARED TABLE AND NEVER A RULE, and every trap in it was found in the real corpus** — a
`-re`→`-er` rule turns `timetree` into `timetrer`, a `kerb`→`curb` rule reaches into `Kerberos`, an
`-ll-`→`-l-` rule into `controlled` and the archaeologist `Conneller`. 144 rows of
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
and Portuguese included**, where the table's American forms are ordinary foreign words — 5,568
rewrites of somebody else's language, the worst of them a misspelling on the FRONT of a card teaching
the word. **THE FIX NEEDED NO NEW MACHINERY**: `cardTypeSideHTML` has always written the card type's
`speechLang` onto the `.uc-card` wrapper, and `<html lang="en">` is the declaring ancestor for
everything else. It is asked **once per pass, not per text node** — measured, a `closest("[lang]")`
per node costs 2.74ms against 0.15ms for the flag. An **empty** `lang` declares nothing and is not a
reason to skip. **KNOWN GAP, STATED RATHER THAN PAPERED OVER**: the rule can only see a language that
is DECLARED, so foreign text carrying no `lang` is still swept — a card type with no `speechLang`, and
a deck's own GLOSSARY, whose popup is drawn outside the card wrapper and inherits no language.
· **THE WORD BOUNDARY IS UNICODE-AWARE, AND `\b` CANNOT BE.** JS's `\b` is defined over ASCII `\w`, so
an **accented letter is a non-word character and stands as a boundary of its own** — a `\b`-anchored
pattern therefore matches INSIDE an accented word (`Moldávia` → `Mouldávia`). The fix is the
lookarounds `buildGlossIndex` already uses for the mirror of this reason:
`(?<![\p{L}\p{N}_]) … (?![\p{L}\p{N}_])` with the `u` flag.
· **AND `spellSkip` IS ONE TEST FOR BOTH BRANCHES.** `spellTree`'s bare-text-node branch — the one the
MutationObserver feeds — had **no skip test at all**, so a citation or a book's prose updated in place
was rewritten while the same text reached through the walker was protected.
**Known limit, stated rather than papered over**: the card browser searches stored card TEXT, so
"color" will not find a card whose stored prose says "colour". Guarded by `.claude/test-spelling.js` (83
assertions), and **its section 4 must stay in en-GB** — `favor` is an American form and the
American-to-British direction is the one that corrupts it, so written against en-US it passes on the
unfixed code. It carries a **liveness check** beside it for the same reason.

---

## Is the corpus authored British? (2026-09-17)

Nothing had ever asked. `check-style.js` has four rules and spelling is not one of them;
`check-truefalse.js` asks it, but only of the 220 statements in `truefalse.js`. And it matters more than
it sounds, because **`applySpelling` returns at once under en-GB**: the transform is one-way from the
authored system, so an American spelling sitting in the data is never corrected for anybody — it is
simply what BOTH readers see, while a British-authored word is converted correctly for each of them.
Authoring British is therefore strictly better for readers, which is why the house rule says British.

`.claude/check-spelling-corpus.js` is the measure. What it found on its first run:

| family | British | American |
|---|---|---|
| `centre` / `center` | 641 | 3 |
| `colonis` / `coloniz` | 128 | 2 |
| `civilisation` / `civilization` | 112 | 0 |
| `standardis` / `standardiz` | 36 | 1 |
| **`Palaeolith` / `Paleolith`** | **38** | **90** |

Everything leaned British except the `palaeo-` family, which leaned the other way by more than two to
one — so a British reader met both spellings of the same term across the prehistory decks while an
American reader met one. **The tag vocabulary had been British all along** (`palaeolithic`,
`palaeontology`), which is what said the house form was not in doubt, and **all eleven `Paleolithic`
glossary keys already carried the `Palae-` form as an alias**, so nothing was broken by the mixture and
nothing was broken by converting it: the keys are Wikipedia slugs and were not touched.

**What was converted**: 49 items over the `palaeo-` family, 6 over `haematite`, and 16 one-off sites
(`colonization`, `standardized`, `encyclopedia`, `Orientalization`, `hybridization`, `fossilized`,
`organizer`, `colonizer`, `decolonization`, `organized`, `civilization`). The prose now reads zero.
**Nothing an American reader sees changed at all.**

**What was NOT converted, and why it is declared rather than swept.** Three kinds:

- **Borrowed text** — 124 distinct American spellings across citations, picture captions and credits. A
  citation names a published work and a Commons caption is somebody else's words. It is the same mask
  `check-style.js` puts over the citations before its own `--fix`, and the one time that mask was missing
  it renamed six real works.
- **Proper names**, seventeen declared rows with a reason each: the Indian Reorganization Act, the
  Secretary of Labor, the Medal of Honor, the National Association for the Advancement of Colored People,
  the International Trade Organization, the Oglala Sioux Civil Rights Organization, Pearl Harbor, the fur
  trader Robert Gray, the University of Wisconsin Armory, the Paleo-Indian culture name, and the word
  `'civilized'` quoted AS a word in a card explaining why the name fell out of use.
- **Judged spellings**, seven rows keyed by item AND word on `CROSSREF_WRONG`'s rule, so a different
  American spelling creeping into an excused item still reports: `fetus` on a biology card (the form
  modern British scientific writing uses, and the Latin is *fetus*), and four glossary terms naming
  themselves out of their own Wikipedia slug — `Saber-toothed_cat`, `Smilodon`, `Periodization` and
  `Functional_specialization_(brain)`, the last of which already writes `localisation` in its next
  clause.

**Two faults the pass turned up in the tooling, both silent.**

- **A SUFFIX CAN MAKE A NON-WORD OUT OF A ROW THAT IS OTHERWISE RIGHT.** `SPELL_PAIRS` carried
  `honour`+`ary` and `labour`+`ious`, putting `honourary` and `labourious` into both maps. Inert on the
  site, the live direction being GB→US only; where it bit was the CHECKERS, which run the reverse
  direction — `check-truefalse.js` refused a statement carrying `laborious` and told the author to
  misspell it. Fixed and pinned in `test-spelling.js`, having been proved over 175,126 renderings of the
  whole corpus in both directions: 8 changed, every one US→GB and every one a non-word becoming the right
  word.
- **`fix-field.js` REPLACES THE FIRST OCCURRENCE OF A PAIR AND NO MORE.** `find` is a string, so
  `text.replace(find, repl)` is a single substitution — right for a figure, which is what the tool was
  written for, and a trap for a word. The first run of this pass patched 38 abstracts, reported success,
  and left 13 of them still carrying a second copy of the word. The remedy is to repeat the pair once per
  occurrence; the `includes` guard is re-asked each time, so a pair too many is a refusal rather than a
  silent no-op. Now in the tool's own header.

## Date labels: BCE / CE or BC / AD (2026-11-18)

On request ("add the option to switch between BC/AD and BCE/CE. This should automatically apply across the entire
website"). Settings → Reading → **Dates** (`#eraPick`, `S.settings.era`: `"ce"` as authored, or `"ad"`). Content stays
authored BCE / CE; the switch is a text-node pass like spelling's (`eraText`, `eraTree`, `applyEra`, `setEra` in
`app.js`), run by `render()` after the spelling pass and by a standing observer (child lists AND character data, so a
`textContent` update is caught) for a BC / AD reader only — a BCE / CE reader pays nothing. Rules: `BCE` → `BC`
everywhere; a CE year becomes `AD` placed BEFORE it, with any range or list it ends (`c. 200 – 900 CE` → `c. AD 200 –
900`, `800 BCE – 50 CE` → `800 BC – AD 50`); `century CE` / `millennium CE` → `… AD`; a bare `CE` with no number before
it is left alone. It skips what spelling skips (`spellSkip`: citations, `.verbatim` quotations, the Library, a foreign
card). The Atlas's year box (`fmtYear`, atlas.js) and the card windows' timeline labels (`yearText`, `fi2Year`,
atlas-windows.js) ask `window.FolioEra()` because an `<input>` value and a canvas are out of the pass's reach.
**Not covered**: attributes (`aria-label`, `title`) and text drawn on a canvas. `node .claude/test-era.js` guards it.
