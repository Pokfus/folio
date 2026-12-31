# The admin editor's tabs

> **PHASE 5 (Oct 2026) — the map editor and `ADMIN_EDITS.timeline` are REMOVED (owner decision Q-A1 a).** The admin area has no Timeline tab, no era tracing and no `timeline.js` entry in "Save to project"; `normalizeAdminEdits`
> rebuilds the overlay field by field, so a `timeline` key in a stored `ADMIN_EDITS` or in the published `content_overrides` row is **ignored on read and never written back** (an admin's next publish writes a blob without it). Nothing
> else about `ADMIN_EDITS`' shape, the publish path or the dev-origin rule changed. **After deploying, reset the `content_overrides` row to `{}` if it carries a timeline delta** (it is dead weight, and a published blob
> is fetched by every visitor). The Atlas's content comes from generated files (`docs/atlas.md` §3), not from the editor. Everything below that names the Timeline tab describes the removed v1 editor.


## Navigation and editing on phones (2026-12-24)

`ADMIN_SECTIONS` supplies the desktop navigation and the **Sections** menu. Each section has an
`adminIcon` and an accent colour for its resting and active states. Cards and Glossary share the
resizable deck or tag tree, results and editor. At 960px and below, `adminPane` shows one at a time.
Back returns to the mounted results with the search and selection intact. Open the deck or tag
selector to reach the tree and its project controls. The other sections use the full available height.
The old 300px cap and its exceptions, described in the history below, have been removed.

In the card editor, tap text on a phone, double-click on desktop or focus the field and press Enter.
Links and footnotes keep their own tap actions. Expand **Card details** for metadata. The same fields,
preview, save handlers and local overlay serve both layouts.

Dashboard search uses card answers, IDs and glossary titles and keys. The editor waits for the selected
record’s extra fields before showing its form. Source and media statistics count only loaded records.
**Load full statistics** requests the remaining card, glossary and Atlas data on demand.

## Admin → Dashboard (2026-09-11)

- **Admin → Dashboard.** Every ordinary visit and reload opens at the top of the dashboard.
`route()` resets the section on navigation so a repaint can keep the current editor open.
Explicit Edit buttons still take you straight to the selected card or glossary term.
The dashboard takes over the admin area the
way Feedback and Timeline do (`.dash-mode`, the same hide list). **Its tab is PURPLE and spans both columns
of `.admin-tabs`** (Aug 2026, on request) — it is the only one of the five that describes the whole site
rather than a kind of content, so it sits above the four as a header rather than beside them as a fifth
peer. `grid-column:1 / -1`, not `span 2`, so it stays full width if the grid ever gains a third column.
**Two halves, and the split is not cosmetic.** `dashContentStats()` is derived from the shipped data files
and the admin overlay on top of them, so it is exact, instant and works offline — it is the same data the
site is rendering. `dashLoadRemote()` has to ASK, and what it can ask is bounded by the RLS in
`.claude/supabase-schema.sql`: `profiles` is readable by any signed-in user and the published-deck tables are
public, but **`progress` is readable only by its owner and their accepted friends — an admin included**. So
there is no honest site-wide "cards studied" figure and **none is invented**; the panel says so in prose
rather than leaving a reader to read a missing number as a zero. **If you add a figure here, check the policy
before the query.**
Counting uses PostgREST's `Prefer: count=exact`, whose total arrives in **Content-Range** — which `supaFetch`
now parses into `r.count`. Two things about that header: it is not a CORS-safelisted response header, so it
is readable only because Supabase names it in `Access-Control-Expose-Headers` (a proxy in front of it might
not, which is why `count()` also asks for up to `DASH_CAP` ids and falls back to counting them, flagged with
a `+` if it filled the page — an honest floor beats a row of em dashes that looks like a broken panel); and
**a mock must send the expose header too**, or every figure comes back null and the panel reports a
connection failure that is really a CORS one.
**A THIRD HALF SINCE AUG 2026 — THE DEV FIGURES** (`dashDelivery` / `fmtBytes`, on request: "list some
dev-side statistics such as server file size, connection speeds, where users are connecting from"). Folio
has no server to ask, so every figure here is MEASURED on the page rather than asserted: the browser's own
**Resource Timing** gives each request's `encodedBodySize` (what was sent over the wire), its
`transferSize` (**0** for a file the cache or the service worker already had) and its duration, so the
card reports what a reader on this machine really paid rather than what the files weigh on disk, and the
eight biggest same-origin files are listed with a row reading **cached** where nothing was fetched. It is
same-origin only — a font from Google is not Folio's weight — and `navigator.connection` supplies the
connection class, downlink and round trip **where it exists**, which is Chromium and not Safari or
Firefox, so those tiles read an em dash rather than a guess. **WHERE READERS CONNECT FROM IS NOT
COLLECTED AND IS NOT GUESSED AT**, which is the People card's own rule about RLS applied to a question no
policy could answer either way: the only geography on the page is THIS machine's `Intl` time zone and
browser language, both labelled as such and neither sent anywhere.

---

## Admin → Quotes, and the two rules every later tab is held to (2026-09-11)

The notes below record the original layout bugs. See “Navigation and editing on phones” above for the current layout.

- **Admin → Quotes: the home page's daily quote, seen, edited and PLANNED (Aug 2026, on request).**
`adminRenderQuotes`, a fifth tab taking over the admin area the way Feedback, Timeline and the Dashboard
do (`.quotes-mode`, the same hide list). The data layer is the `SHIPPED_QUOTES` + overlay design described
under the Home page bullet; three things about the TAB are decisions rather than plumbing.
· **It lists in RUNNING ORDER, not array order, and dates every row.** The order is solved from the pool
(no author two days running, none more than twice a week), so where a quote sits in the source says
nothing about when a reader will meet it — and when they will meet it is exactly what an editor adding
a fifth Confucius line needs to know. Today's is marked; the rest carry "tomorrow", "in N days" and the
date. That is the whole of what "plan" means here, and it is a question nothing else on the site answers.
· **The form covers the English AND the original-language block** (`o`: lang, text, speaker, source),
which is what a reader actually flips the quote over to see. An `o` is written only when the language
and the words are both filled in — an empty one would make the home page offer a flip that turns the
quote into nothing. The nine-language chrome translations are not editable here: they are `chrome.exact`
rows managed by `.claude/add-lang.js`, and the site is English-only behind `MULTILANG` anyway.
· **"Copy as JS" hands the whole pool back as the `SHIPPED_QUOTES` literal**, for pasting into app.js when
a batch is settled. It is the bake path this tab has instead of `autoSaveFiles`, which writes data files
and must never be pointed at app.js.
**A TAB THAT TAKES OVER THE ADMIN AREA MUST LIFT THE ≤860px PANEL CAP, and TWO of the four had not**
(Aug 2026, on a bug report). `.admin-list-items` is capped at `max-height:300px` on a phone, which is right
for the Cards and Glossary lists — they are one column of a two-column layout — and traps a whole page in a
300px scroll box for a tab that owns the screen: the Quotes tab's edit form filled the box, its Save button
sat at the fold, the running order beneath was cut off mid-row and the rest of the screen was left empty.
Timeline and Feedback were in that rule's exception list from the day they were built; the **Dashboard and
Quotes arrived later and were not**, which is the whole of the bug. All FIVE are listed now (Artefacts
joined in Aug 2026) — **keep the list in step with the `*-mode` classes `adminRefresh()` sets**, or the next
tab added will look broken the same way. Guarded by `test-layout.js`, which reads the cap back and checks the
pane is not clipped, and by `test-artefacts.js` for the Artefacts tab's own copy of it.
**AND A TAB NEEDS A COLOUR, for the same reason and with the same failure mode** (Aug 2026, on a bug
report). `.admin-tab` on its own is transparent in the inherited ink, so **Quotes and Artefacts — the two
that arrived after the colours were placed — read as DISABLED beside five that are lit**, which is what a
tab with no rule of its own looks like rather than what it is. Both hues are placed rather than picked:
the original four took blue (cards), green (glossary), amber (timeline) and red (feedback) with purple
spanning both columns above them (dashboard), so what was free was TEAL and MAGENTA — Quotes takes the
teal (`#118e96`) and Artefacts the magenta (`#a8478f`), which also puts the two tabs that write back into
app.js's own literals at opposite ends of the wheel. **Every `data-atab` needs a pair of rules** (the rest
state and `.active`); adding a tab and not adding them is invisible in code review and obvious on screen.

---

## Retired Themes tab

Spark is the only website theme. The editor no longer queries profile theme counts.

## Reader feedback (beta, July 2026)

**Read this before touching the feedback form, its queue or the `7) FEEDBACK` schema block.**
CLAUDE.md keeps the rules; this is the bullet as it stood there, with the row shape, the queue's
colour scheme and the reasoning behind the anonymous insert, verbatim.

- **Reader feedback (beta, July 2026).** Readers write to the editors from the **foot of the About page**
(`.msn-feedback`, between the FAQ and the changelog); admins triage the messages in **Edit → Feedback**,
which **replaced the Accounts tab** — that tab managed the legacy device-local accounts (`folio_acct_v1`)
and had had nothing to manage since accounts moved to Supabase. **⚠ Needs the `7) FEEDBACK` block at the
end of `.claude/supabase-schema.sql` run once**, on top of the phase-2/3 blocks; until then every call
404s and `feedbackErr()` says "Feedback isn't set up on this site yet." rather than leaking PostgREST's
error, and nothing else breaks.
· **`public.feedback`** — one row per message: `kind` (bug / correction / suggestion / praise / other),
`message`, the optional `name` + `email`, the `page` the reader was on, a `meta` jsonb (`lang`, `ua`),
and the triage pair `status` (**new / seen / approved / done / discarded**) + `admin_note`.
· **Anonymous inserts are allowed, deliberately.** The reader most likely to spot a wrong date is the one
who never made an account, and a sign-in wall is exactly the friction that loses that correction. The
cost is that the publishable key lets anyone POST; the only rate limit is a **device-local cooldown**
(`folio_feedback_sent_v1`, 30s) — honest friction, **not security**. If it is ever abused, narrow the
insert policy to `to authenticated`; no application code has to change.
· **`guard_feedback_columns()` is what actually matters**, and it is the same lesson as
`guard_user_deck_columns`: RLS picks the ROWS you may write, never the COLUMNS. Without it a sender
could POST `status:'done'` alongside their message and file it away before an editor saw it, or plant
an `admin_note`. A non-admin's triage columns are silently restored on insert, and a non-admin update
returns `old` unchanged. **If you add a server-maintained column here, add it to the guard.**
· **The message is sanitized on INGEST** (`feedbackPlain` → `sanitizePlain` **per line**, because
`sanitizePlain` collapses all whitespace and a textarea's paragraph breaks have to survive). It is
escaped again on render in the queue — the server copy is not trusted just because it came from our
own API, and this one is written by anonymous strangers.
· **The status IS the colour** (`FEEDBACK_STATUS`, hex per status, set inline as `--fb-col`): the row's
left edge, its kind chip and its state label all take it, so scanning for what still needs a decision
is a glance. The swatches **toggle** — clicking the status a row already carries clears it back to New.
Changes are applied optimistically and rolled back if the PATCH fails, so a triage pass never waits on
the network between clicks. The queue opens on "Needs a decision" (new + seen), and the tab carries an
unread badge fetched once per admin-page mount.
· **The user-facing strings are localised in all 9 languages** (`chrome.exact` + two `chrome.html` rows
for the `<small>(optional)</small>` labels); the **queue itself stays English**, like the rest of the
editor.
· `adminState.tab === "accounts"` is a **retired value**: `restoreAdminUI` drops it so a session saved
before this change opens on the editor's default tab rather than one that no longer exists.
· **Report a problem, from a card (Nov 2026).** Every curated card's answer side ends with a small
"Report" button in its bottom right corner (`cardReportHTML`, last in `buildBack`; never on a community
card). It opens a sheet (`openCardReport`) whose four reasons map onto the existing kinds —
fact / typo → `correction`, broken image or link → `bug`, something else → `other`, because the `kind`
CHECK admits no new value — and sends through `feedbackSend` with `card` + `issue`: the row's `page` is
`card:<id>`, `meta.card` the id, `meta.issue` the reader's reason. No new table or column. The queue shows
the id as a link to `#card/<id>` (`.fbq-card`) and the reason as a chip (`.fbq-issue`).

## The card editor — one live card, and how it saves

**Read this before touching `adminRenderEditor`, the live card surface or the auto-save path.**
CLAUDE.md keeps the rules; this is the bullet as it stood there, with the surface's own layout and
the whole Save-to-project and auto-save account, verbatim.

- **Card editor = single live card** (`.card-edit-single` in `adminRenderEditor`): no fields/preview split — ONE
card-styled surface (`.admin-live-card`) whose question / answer / answerDate / abstract are `.ces-field`
contenteditables, **double-click to edit in place** (blur locks again; every keystroke saves). Above it: the
formatting ribbon + a meta row (id, chronology, plain `answerText`) + a collapsible "Appears in N decks" picker.
The Background uses the reader's `formatBackground` on opening and after changes in the HTML source.
`fieldVal` strips generated bold and glossary links from the saved copy. Turning bold off on an alternate
name leaves a plain `span.ans-term` so the next render respects the edit.
Below: a collapsible **whole-card HTML source** (`#cesSrcTa`, sections delimited by `<!-- QUESTION -->`-style
markers, two-way synced; `.af-src[hidden]{display:none}` is required — the author `display:block` would defeat the
hidden attribute and leave it permanently expanded). The picture or clip renders in place in **ONE media slot**
(`#cesMediaSlot`, click = edit panel; the **title / description / source fields (`#cesMediaMeta`) only appear once
a URL is set** — `syncMediaMeta()` gates them on the GATE's staged src, not the store; the fullscreen
viewer is suppressed inside the editor via stopPropagation); a card with neither shows an **editor-only**
"Add an image or a video" placeholder (`.ces-img-ph` — deliberately NOT `.card-img`, so the delegated viewer/study
page never see it). `.card-edit-single .admin-live-card` carries auto margins (the card caps at 680px inside the 780px
column — without them it sat off-centre). The meta row also carries the **timelines** switch (Oct 2026): not on timelines / an event / a period, with date boxes, written as the `ADMIN_EDITS.cardTimeline` delta — see `docs/reference.md` "Card timeline". **traditional / hanzi / pinyin / translations / citation were REMOVED from the editor on request**
(the data fields still exist and render on study cards). **The admin tree drags two ways**: dropping on a
same-parent sibling REORDERS (insert-before, `reorderSiblings` — the Library follows this order); dropping on a
node with a different parent MOVES INTO it, as before. The
shipped data files are never rewritten by the app; edits live in this override layer and can be
exported as JSON. **"Save to project"** (`adminExport`) writes `data.js`/`glossary.js`/`timeline.js` via the File System Access
API (Chrome over `http://localhost`) then prunes the overlay + reloads. **"Auto-save: on"** (`adminAutosave` toggle, pref
`folio_autosave_v1`) writes those same files on **every** edit (debounced ~20s after you stop typing) with NO prune/reload — the folder handle is kept in
IndexedDB (`folio-fs`), and since `applyAdminEdits` is idempotent (created-card guard + set-based) the untouched overlay re-applies
cleanly on reload. Chrome's write permission is per-session, so after a reload the toggle shows an amber **"reconnect"** state you
click (a user gesture) to re-grant. Only works in real Chrome over localhost — not `file://` or the Claude Code preview webview.
`saveAdminUI` keeps the selected card, deck and term, search, sort, tree expansion and list position in
`localStorage["folio_admin_ui_v1"]`. `restoreAdminUI` ignores the tab and preview flags from older versions.
Even a reload triggered by a file watcher opens the dashboard. Edits live in the separate overlay.

## Save to the card files (2026-12-17, on request) — phase 1

**Why.** A live edit used to live only in the `content_overrides` overlay: every visitor downloaded it and re-applied it at
boot, the shipped files fell further behind with each edit, and a session baking the overlay had to merge it against cards
that had changed since (the bake of 2026-12-17 met 44 such fields). Now an edit to an existing card's fields **changes
`data.js` and `data-extra/<prefix>.js` themselves**, in one commit to `main`, and Pages deploys it like any other merge.

**Prehistoric dates.** Both editors load `admin/card-lines.js` before editing. The saved text spells out
millions and billions of years ago and expands both ends of ranges in thousands of years. For example,
`625–500 kya` becomes `625.000–500.000 years ago`. The field updates when it loses focus to keep the
caret in place. The card save API also checks the submitted text. Citation titles keep their original wording.

**The flow.** Edits stay local while typing (the `ADMIN_EDITS` delta, as before). The card editor's head carries a
**Save** button (`cardSaveHeadHTML`, armed by `adminSaveRefresh` whenever the card has unsaved fields). Save
(`adminSaveCard`) uses the same `cardLines` bundle to compute the card's **base** — sha256 of its
shipped light line + `"\n"` + its heavy row, rebuilt from `PRISTINE_CARDS` by `FolioCardLines.baseOf`, no refetch — and
POSTs `{ id, fields, base }` to `/api/admin-save` with the Supabase access token. The Pages Function
(`functions/api/admin-save.js`) checks the token at `/auth/v1/user`, reads `profiles.role == "admin"`, reads both files from
`main` through the git data API (ref → commit → trees → blobs; never the contents API, which refuses files over 1 MB),
runs `prepareSave` (the same module the browser loaded), and commits the changed files in ONE commit, "Admin edit: <id>",
fast-forwarding the ref (three tries when the ref moved under it). On success the editor says **"Saved, live in about 2
minutes"** and keeps the delta, with a marker (`folio_admin_saved_v1`), only until the deployed files carry the change:
`cardDeltaPrune` drops every delta field equal to `PRISTINE` at boot and when a heavy file arrives (`cardExtraIngest`); a
marker 30 minutes old with the files still behind clears the delta anyway. **409**: the card's lines on `main` no longer
hash to `base` — the panel shows "On main now" beside "Yours — still in the editor", `PRISTINE` takes the newer card, and
the next Save is based on it. **Dev origins never call the function** (`cardSaveCanCall` keeps `isDevOrigin`'s rule;
the head says "Local copy").

**One module, both sides.** `admin/card-lines.js` (UMD) holds the line format (`KEY_ORDER`, the frozen light key order
that `card-io.js` `writeCards` now uses too), the splice (`spliceCard`: the card's ONE line in `data.js`, its ONE row in
the heavy file, the row's own key order kept, a missing row inserted after the nearest earlier card that has one), the
field rules (`SAVE_FIELDS`; anything else is refused with 400) and a DOM-free port of `sanitizeHTML` with the editor's
allowlists (every shipped HTML value passes through it unchanged — `test-card-lines.js` §2). The light/heavy split must
equal `card-io.js`'s and `app.js`'s; `test-card-lines.js` §1 fails when they drift. Re-run after touching any of it:
`node .claude/test-card-lines.js` (in CI) and `test-admin-editor.js` §7.

**Phase 1 covers** field edits on existing cards: `question`, `answer`, `answerDate` (the data section), `abstract`,
`answerText`, `difficulty`, `undatable`, `timeline` (the editor's `cardTimeline` delta, saved as `card.timeline`),
`sources`, `dateCites`, `image`, `video`, `questions` (emptied only). **Not covered — these keep the old overlay path and
still publish to `content_overrides`**: created and deleted cards, deck moves and membership (`COLLECTION_TREE`), the
glossary, quotes, Who said it? / True or false and the other game pools, artefacts, book intros, the Mission page,
`glossOff`, chronology, colours. A created card's head says "New card · overlay".

**The overlay row.** `cards` and `cardTimeline` are never published to `content_overrides` again (`overlayForCloud`) and
never adopted from it (`overlayFromCloud`); every other kind is published and adopted as before. The migration was
`.claude/bake-overrides.js` (fetch the row, three-way merge each delta against the files as they stood at the edit's
`meta` time, write through `card-io.js`; `--dry` prints only). Run on 2026-12-17: 68 cards, 78 fields baked (33 merged
word by word), 11 fields kept as the files have them where the two sides changed the same words (cnh-512 abstract and
data section, eg-001 abstract, eg-673 question, gr-897 data section, jp-289 abstract, jp-333 abstract, rm-371 number
section, ru-716 abstract, wh-403 abstract and data section). After deploy the row's `cards` and `cardTimeline` keys are
dead weight; remove them with
`update public.content_overrides set data = data - 'cards' - 'cardTimeline' where id = 1;` (the touch trigger stamps
`updated_at`).

**The owner's setup.** (1) GitHub → Settings → Developer settings → Fine-grained tokens: repository `pokfus/folio` only,
permission Contents: Read and write. (2) Cloudflare → the Pages project → Settings → Variables and Secrets: add
`GITHUB_TOKEN` (type Secret) for Production. (3) Redeploy. Optional variables: `GITHUB_REPO`, `GITHUB_BRANCH`. A save
costs about 100 ms of CPU (decoding and re-encoding the 11 MB `data.js`), over the Workers free plan's 10 ms — on the free
plan it fails with Cloudflare error 1102 (the editor shows "Save failed (503)" or similar); the Workers Paid plan lifts it. A branch protection rule on `main`
that refuses direct pushes refuses the token too. Each admin commit to `main` runs CI like any other push.

**Deploy.** Pages reads `functions/` from the repository root, whatever the build output directory, and routes only
`/api/admin-save` to it; `.cloudflare/build.sh` leaves `functions/` out of `dist/` so the source is never a static file
(docs/deploy.md). `admin/card-lines.js` ships (the editor loads it). The CSP is unchanged: a same-origin `/api/` call is
`connect-src 'self'`.

## Admin → Artefacts — the pool a chest draws from (Aug 2026)

**Read this before touching the Artefacts tab or `serializeArtefacts`.** CLAUDE.md keeps the rules;
this is the bullet as it stood there, with the live plate's three supports in full, verbatim.

- **Admin → Artefacts: the pool a chest draws from (Aug 2026, on request).** `adminRenderArtefacts`, a sixth
tab taking over the admin area the way the Dashboard, Quotes, Timeline and Feedback do (`artefacts-mode`,
the same hide list, and the panel-cap exception above). It follows the Quotes tab exactly — `artefacts.js`
is the shipped literal and `ADMIN_EDITS.artefacts` an overlay over it, so an edit made on a phone reaches
every reader through `content_overrides` with no deploy, and **Copy as JS** hands the whole file back
(`serializeArtefacts`) for baking in. Three things differ from Quotes and all three matter.
· **The key is the artefact's `id`, not its text**, because the reader's own inventory is keyed by that id.
So the id field is editable only while an artefact is NEW and locked once it exists — a renamed id takes
the artefact out of every collection that holds it, silently.
· **The description carries a live word/sentence counter** against the house bar (five sentences, 200 words
±10%), so prose drifting long is visible as it is written rather than at review time.
· **A picture is never saved uncredited** — the same rule `add-card.js`, `add-glossary.js` and the editors'
media gate enforce, and for the same reason: the editors save on every keystroke, so a URL pasted in and
forgotten about would otherwise ship credited to nobody.
· **THE FORM SHOWS THE READER'S PLATE, LIVE** (Aug 2026, on request), drawn by `artefactPlateHTML` — the
reader's own builder, not a second rendering of the same fields — and repainted on every keystroke.
Three things hold it up. It is built from the **FORM, never from the store**, so it shows the edit in
progress rather than the last thing saved, which is the difference between a preview and a receipt; the
description goes through `sanitizeHTML` on the way in exactly as `artefactSanitize` would, so a typo in
a tag looks here the way it will look to a reader. **`wireArtefactPlate` runs on every repaint**, or the
citations render as an unnumbered list under blank superscripts. And the listeners are bound with
**`change` as well as `input`**, because the rarity is a `<select>` — the one field that would silently
stop updating on an `input`-only preview.
· **The citation bar is a refusal here too** — a save under `ARTEFACT_SRC_TARGET`, or with a citation that
carries no URL, is turned away with a reason, and a counter beside the sources box reports both the
count and how many markers the description carries.
`serializeArtefacts` writes the file's whole head comment out rather than preserving what is on disk: this
is the only copy of it once the file has been round-tripped, and a serializer that drops the documentation
is how a file stops explaining itself. It is wired into `autoSaveFiles`, `adminExport` (including its
download fallback) and `folioSave.files`, each gated on the overlay actually holding something.

## Who said it? — its own tab (Nov 2026, on request)

"Add a new tab with all the Who Said It quotes so I can edit or remove them manually." The remove-only list
that sat under the daily quotes on the Quotes tab moved to a tab of its own (`data-atab="whosaid"`,
`adminRenderWhoSaid`), drawn the way True or False's is: every entry of `quotes.js` in file order, Edit (a
form in place of the row: quotation, speaker, family, era, explanation, sources) and Remove/Restore. Edits are
the overlay `ADMIN_EDITS.whosaid` — whole replacement entries keyed by the SHIPPED `q`, the shape of
`ADMIN_EDITS.truefalse` — and removals stay `ADMIN_EDITS.whosaidOff`; `whoSaidPool` applies both, so they
travel through `content_overrides` like every other delta and `quotes.js` is never rewritten. Typing the
shipped entry back clears the edit rather than storing a copy.

## Admin → Minigames — every game's own pool (2026-11-28, on request)

"Each minigame's questions and answers should be editable in the Admin edit page." A tab (`data-atab="games"`,
`adminRenderGames`, borrowing `quotes-mode`; an orchid colour pair, and Feedback now spans both columns again) with a picker of
every game in `GAME_NAMES`, dormant ones marked. For a game with an authored pool of its own — the crossword (`crossword.js`:
clue, answer), What year? (`whatyear.js`: event, year), What share? (`pie.js`: question, answer %, explanation) and What
language? (`whatlang.js`: passage, language name; no Add, since a language also needs its family, branch and script) — every
item is listed in file order with Edit (a form in place of the row), Remove/Restore, Revert, and Add where cheap
(`GAME_EDIT_SPECS` holds each game's fields and checks). True or False and Who said it? keep their own tabs and are linked; a
game dealt from the cards, the glossary, the artefacts or the Atlas says so in one sentence (`GAME_EDIT_ELSEWHERE`).

**The delta is `ADMIN_EDITS.games[game][key]`**: the key is the item's SHIPPED key (the crossword's answer `a`, What year?'s
sentence `e`, What share?'s question `q`, What language?'s `id`) → the edited fields only, merged over the shipped item, or
`null` to take it out of play; a key that matches nothing shipped is an item the admin added (the whole item). Typing the shipped
words back clears the edit, and an emptied game's map is deleted. `normalizeAdminEdits` keeps `games`, so it publishes and adopts
through `content_overrides` like every other delta. It is applied at READ time by `gamePoolEdited` inside `xwPool`, `wyPool`,
`piePool` and `whatLangPool` — the True or False pattern, not an `after` hook — so the lazy pool files are never rewritten and a
late bundle has nothing to clobber. `test-admin-editor.js` §6 guards the tab, the delta's shape, its survival across a reload,
Remove → null and Restore.
