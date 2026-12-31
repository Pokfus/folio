# The daily study — per-deck limits, the pooled review, order, groups and the deck list

**Read this before touching `reviewQueue`, `deckLimits`, `entryCardIds`, `buildSession`, the deck
long-press sheet, or the review list on the home page.**

`CLAUDE.md`'s "How the app is wired" carries the operational summary: what the entries are, where a
deck's options live, the rules a change must respect, and which suites guard it. This file carries the
rest — why the allowance is per deck rather than global, why the pooled review is itself an entry, why
every count is derived rather than tallied, and the faults that left a reader studying one deck for
thirty days while the other never appeared.

**The alphabet comes first (Nov 2026, on request).** In a language whose ALPHABET deck the reader has added
(a catalogue file matching `Alphabet|Hiragana|Katakana`), the language's row (`buildSession`'s group branch),
its count (`entryPiles`) and the pooled review (`reviewQueue`) deal no new card from a word or phrase deck while
any alphabet card is still new (`langAlphabetPending`, `isScriptCard` — a "Sounds and spelling" deck is never
held). Reviews are untouched; a word deck studied on its own row still deals its words; a language set to
Random is not held.

The four bullets below are as they stood in CLAUDE.md, verbatim.

- **Daily review order** (`S.settings.reviewRandom`): **Ordered** (labelled "Chrono" until Aug 2026, renamed on
  request — the old key is retired from all nine language tables) presents cards in their in-deck order;
  **Random** shuffles the session order. The **draw** of the day's new cards is date-seeded-random across the decks in BOTH
  modes now (see the next bullet) — the setting decides presentation order only.
  **THERE ARE THREE ORDERS SINCE AUG 2026, AND ORDERED NO LONGER MEANS "EVERY REVIEW FIRST"** (`DECK_ORDERS` /
  `deckOrderMode` / `setDeckOrderMode` / `mixPiles` / `orderPile` / `deckByDifficulty` / `sortByDifficulty` /
  `cardDifficultyRank`, on request). **Ordered**, **Random** and **By difficulty** (easiest first, on
  `cardDifficultyShown` — so a card with enough answers is ranked by how hard readers actually found it and one
  without by how obscure its answer term is).
  **IT IS REACHED BY A CYCLER, NOT A SWITCH** (`cyRow` / `.dm-cycle` / `.dm-cyval` / `DECK_ORDER_LABEL` /
  `DECK_ORDER_NOTE`, Aug 2026, on request). The data layer shipped a batch ahead of the control, which
  this file recorded as a warning at the time — a setter nothing calls being the next person's bug — and
  the control is what closes it. **A switch cannot express three answers**, so the row states the order
  currently in force and steps to the next on a press, wrapping; its `small` line says what that order
  DOES rather than what the next one would do, so it reads as a sentence in whichever of the three
  positions it is in. Three things about the shape carry over from the switch beside it and one does not.
  It is a `<div>` carrying `role="button"` (the row is the target, and a control inside a button is
  invalid); pressing it must NOT close the sheet and must NOT repaint, since `render()` closes this very
  sheet through `closeDeckMenu`; and it is **excluded from the generic command selector** in
  `openDeckMenu`'s click handler, or one press would step the order and then run the sheet's ordinary
  dismiss-and-act path on top of it. What does not carry over is that a cycler cannot be answered by a
  keyboard's Space alone the way a `role="switch"` can — it takes Enter and Space through the row, which
  is what `role="button"` buys, and there is deliberately no arrow-key handling, three values in a ring
  having no "up". **`test-review-decks.js` pins the sheet's row list EXACTLY**, so the cycler was an
  assertion change as well as a UI one, and it asserts the full ring (Ordered → Random → By difficulty
  → Ordered) with the store read back at each step rather than only that the label moved. Three things
  about the ORDERS themselves are load-bearing.
  **`mixPiles(due, fresh)` INTERLEAVES THE TWO PILES IN EVERY BRANCH**, weighted by what is left of each and
  preserving both piles' own order, because a session that deals every due card and then every new one is two
  sessions rather than one — and on a large deck the new cards, which are the reason a reader added it, arrive
  after forty reviews or not at all. It replaces the bare `[...due, ...fresh]` in all five `buildSession` branches
  and in the review's own queue, so a deck studied from its row and the same deck studied from the pooled review
  cannot come to disagree about what a session looks like.
  **AND `setDeckOrderMode` IS NAMED THAT WAY BECAUSE `setDeckOrder` WAS ALREADY TAKEN** — it is the DRAG order
  setter (`setDeckOrder(parentKey, ids)`, writing `S.deckOrder`), and a second `function setDeckOrder` at the same
  scope wins for the whole scope, silently: the drag setter simply stopped existing and a reader's arrangement of
  their own deck list stopped being saved, with nothing thrown and the rows still moving under the finger.
  `test-review-decks.js` section 8 is what caught it. **A duplicate function declaration at module scope is
  invisible** — sweep for one when a working feature stops working for no reason a diff explains.
  **IT IS PER ENTRY, LIKE QUESTION VARIETY AND THE DAILY LIMITS** (`deckRandom` / `deckOrderMode` /
  `setDeckOrderMode`, Aug 2026, on request: the switch appeared on the review banner's sheet alone, so a
  deck held on its own row had no way to ask for a shuffled session). `S.deckOpts[id].order` where the
  reader has chosen on that deck, the older `S.deckOpts[id].random` boolean read as a fallback beside it,
  and `S.settings.reviewOrder` / `reviewRandom` as the default everywhere else, so **nothing migrates**.
  **`setDeckRandom` is RETIRED** — `deckRandom` is now derived from `deckOrderMode`, so one function decides
  which of the three orders is in force and the two shuffles in `buildSession` cannot come to disagree with
  the control that set it. Two things are decisions rather than plumbing. **The REVIEW writes the GLOBAL rather than a per-entry flag** — Settings → Random review
  order shows that value, and giving the review a private copy would leave two controls disagreeing about the
  pooled session with nothing on either page to say which was in force (this is where it differs from
  `deckVariety`, whose review flag is per-entry because Settings has no switch for it). And **`buildSession`
  shuffles the DECK and UDECK branches too**: those queues were never shuffled at all, so without that the
  switch would appear on a deck's sheet and do nothing — the piles are chosen first and shuffled after, so the
  setting decides presentation order and never which cards the day's allowances let through. **The one exception
  is By difficulty (Oct 2026, on request): a deck's or group's unseen pile is sorted by rating BEFORE the day's
  allowance is cut, so the day's new cards are the deck's easiest and the first card dealt is its easiest — sliced
  first, a reader who chose "easiest first" opened on a difficulty-3 card while the deck's 1s sat beyond the slice.**
  **It was chosen by HOLDING THE BANNER** (`openReviewMenu` → `openDeckMenu(REVIEW_ENTRY)`, Aug 2026, on request)
  until Oct 2026, when the banner lost its hold menu on request ("the daily study banner should have no long press
  menu") — it starts no session any more, so the sheet set options nothing could use; `openReviewMenu` is kept but
  nothing wires it. What is left is the Settings page's own control — a "Random review order" switch until
  Nov 2026, and a **Review order picker** of every order the review can take since (`#reviewOrderSel`,
  `deckOrdersFor(REVIEW_ENTRY)`): the switch could say only Random or not, read as "chronological" while By
  difficulty (the default) was in force, and on-then-off left Ordered behind. `test-settings-page.js` guards it. **The banner's sheet IS the deck sheet now** (Aug 2026,
  on request: "the same menu, without the delete option"): Custom study, Daily limits and Skip today above it, no
  Remove — there is nothing to take the review out OF. It was a `.review-order` pill absolutely positioned in the banner's top-right
  corner: a permanent control, in the corner of the one block on the home page that has something to say, for a
  setting almost nobody changes twice. The sheet is the same `deckSheet` shell the deck rows use one level down,
  so the gesture is the same one step up the hierarchy.
  **IT IS A SWITCH, NOT A PAIR OF ROWS** (`swRow` / `.dm-switch`, Aug 2026, on request). It was two
  `.dm-choice` rows one of which carried a tick — two rows for one bit of state, and on a phone a third of
  the sheet spent saying what one line says. The row's LABEL under the title states what the switch is
  currently doing rather than what it could be changed to, so it reads as a sentence in both positions.
  Three things about the shape are load-bearing and apply to **question variety** beside it too: the row is
  a `<div>` (it CONTAINS a `role="switch"`, and a control inside a button is invalid and unreachable by
  keyboard); a click anywhere on the row throws it, while the switch itself takes the tab stop and the
  keys; and **throwing one must NOT close the sheet and must NOT repaint** — `render()` closes this very
  sheet through `closeDeckMenu`, so a switch that repainted would dismiss itself on every flip, and there
  is nothing on the page behind that either setting changes (both decide what a SESSION deals out).
  `.dm-choice` survives for the book shelf's own favourite row. **The long-press wiring is `wireHoldMenu(el, onHold, onTap)`** (beside
  `openDeckMenu`), shared with the deck rows. Its one subtlety: the click that follows a hold is swallowed by a
  **document-level CAPTURE listener** keyed off `_holdUntil`, not by a flag the element's own handler checks —
  the banner already had a click listener before this ran, and listener order on one element is registration
  order, so an element-level guard registered second would fire after the very handler it exists to stop.
- **PER-DECK DAILY LIMITS, and a review pooled from all of them (Aug 2026, on request).** There used to be ONE global
  allowance (`S.settings.newPerDay`) sliced off the front of the pooled card list, so a reader with two decks got every
  new card from whichever came first and never saw the second deck at all. That was the bug; per-deck allowances are
  the fix, and the shape is Anki's.
  · **`deckLimits(id)`** → `{ newPerDay, maxReviews, newIgnoresReview }`, stored in **`S.deckOpts`** keyed by the same
    entry id as `S.active` and written only for decks the reader has actually changed — an absent deck follows
    `S.settings.newPerDay`, exactly as before. **`DECK_MAX_REVIEWS` is 50** (Aug 2026, on request; it was
    Anki's own 200) — a view about what a day's studying should feel like rather than a technical bound, and
    a DEFAULT only: a deck or the review can still be set as high as anybody likes in its own Daily limits
    sheet, and a reader who has already chosen one keeps it, `deckLimits` reading the constant only where
    nothing has been chosen.
  · **`S.deckDay`** holds TODAY only — `{ d, extra, skip }`, the Custom-study bump and "Skip today" — and resets in
    place, dropping every other stale record with it, so the table can never outgrow the decks in use.
  · **The COUNTS are DERIVED, never tallied** (`deckDoneToday`). `grade()` writes **`c.first`** — the day a card was
    introduced — onto the card record, and every per-deck new count is read back off it. That is what makes the
    figures right for a deck that is not in the review, right after an undo, and right for a card sitting in two decks
    at once; a per-deck tally would have to be kept in step with all three by hand.
  · **`reviewQueue` now builds deck by deck and then pools**: each entry offers its due cards up to
    `deckReviewRemaining` and its unseen cards up to `deckNewRemaining`, the new ones are **date-seeded-shuffled across
    the decks** and sliced to `newRemainingToday()`. Dedupe happens BEFORE the slice, or a card an earlier deck already
    claimed eats one of this deck's places. So with two decks at 5/day the review draws 5 in all — say 3 and 2 — and
    each row then shows the 2 and 3 that deck still has of its own, which is exactly what a reader sees under a
    cleared banner and is correct rather than a bug.
  · **…and the REVIEW ITSELF is an entry, under `REVIEW_ENTRY` (`"review:all"`)** — Aug 2026, on a bug report. It is
    Anki's parent deck: it pools what its decks offer and caps the pool, and it had no settings of its own, so the cap
    came from Settings → New cards per day while each deck's came from its own sheet. Two decks at five a day pooled
    ten and then handed back three — a figure no deck had agreed to, and nothing on the page explained it.
    `deckLimits` / `deckDoneToday` / `deckNewRemaining` / `deckDay` / `entryCardIds` / `entryInfo` and the long-press
    sheet all answer for that id as they do for a deck, which is what makes the banner and the rows under it
    arithmetically incapable of disagreeing. Two things about it are decisions rather than plumbing.
    **Its DEFAULT new-card limit is the LARGEST any added deck offers** (`reviewLimits`), not the global number: a
    pooled view must not impose a figure none of the things it pools has agreed to. An explicit limit set in its own
    sheet wins outright, exactly as a parent deck's does in Anki, and the **"All decks" tab of the Daily limits
    dialog** — which is where Settings → New cards per day moved to in Aug 2026 — remains what a DECK follows until
    it is given limits of its own. **And `newRemainingToday()` is now `deckNewRemaining(REVIEW_ENTRY)`,
    derived from the card records** — it used to read `S.intro.count`, a running tally `grade()` increments on ANY
    card's first grade, so a Card of the day or a deck tapped into directly silently ate the review's allowance and an
    undo did not give it back. The decks' counts were derived all along; the banner above them was not, and the two
    drifted apart. `S.intro` is still written and still rides in the synced blob; nothing reads it for a limit.
  · **STUDYING AHEAD IS THE ENTRY'S PILE, ORDERED, AND WARMED** (the `queue.length === 0` branch in
    `PAGES.study`; Aug 2026, on a bug report: "when I keep studying beyond the daily limit it stops showing
    both directions and becomes one directional again", and "it shows in the top right how many cards are
    remaining in that entire collection instead of that specific subdeck"). **Both symptoms were one fault**,
    and a third and worse one was underneath.
    The ahead pile was built from `subtreeCardIds(sd)` / `uDeckStudyIds(ud.cardIds)` — the whole tree and the
    whole deck — where every other queue in the session is `studyOrder(entry, entryCardIds(entry))`. So it
    reached past the subdeck or direction actually being studied (the count, which is `remainingCounts()`
    over the queue and so was never a second bug), and it skipped `studyOrder`, which is what interleaves the
    subdecks and what pulls a note's two cards together under "both directions together" — the raw expansion
    is TEMPLATE-MAJOR, so the pile was every forward card before any reverse. Reproduced exactly: a subdeck of
    6 offered "Study 14 ahead" and dealt `2f 3f 4f 5f 6f 7f`. It takes the same `availStudy` and `isBuried`
    filters as `buildSession`'s two branches, and the placard quotes **this entry's** allowance rather than
    the global default.
    **AND THE PILE IS WARMED BEFORE IT IS DEALT**, which is the one a reader would report first and which
    predates the rest: a community deck's cards are loaded per note when needed, the session warms its own
    queue behind a `.data-loading` line, and this pile is assembled AFTER that — so every card in it was a
    stub and **rendered BLANK, with a working grade bar under it**. Nothing threw and every count was right.
    Found by the test written for the scope fix, not by looking.
  · **A deck's row wears its COLLECTION's hue**, not the review's bronze (Aug 2026, on request): `rowHue` in
    `PAGES.home` walks up to the root collection and sets `--coll-bg` from `COLL_THEME` — the same colour the
    Library banner uses — and the row's wash, left bar and hover all read it, falling back to the bronze for a
    community deck or the Card-of-the-day list, which belong to no collection.
    **…AT THE BANNER'S OWN STRENGTH, which it was not for a fortnight** (Aug 2026, on request). The hue was
    right from the start and the MIX was half of it — 14% by day and 9% at night against the banner's 30% and
    22% — and a colour at half strength does not read as a paler version of itself, it reads as another
    colour, which is the whole of what was reported. `.active-deck` now writes the same 105deg wash at the
    same percentages fading at the same 64%, so a row's gradient start is byte-identical to its collection
    banner's (measured: World History `srgb 0.862 0.828 0.774` by day and `0.235 0.210 0.189` at night, on
    both). **Keep the four figures in step with `body[data-theme="folio"] .collection-deco` and its `.night`
    pair** — the two rules exist to say one thing, and nothing enforces it. The other themes' banners are not
    a plain wash at all (arcade dithers, academy sets a side band, gazette hatches) and are deliberately NOT
    matched: a row is 46px of `var(--ink)` text and a saturated banner gradient under it would be unreadable.
    **A CONTEXT ROW NEEDED ITS OWN NIGHT RULE**, found while making that change and fixed with it:
    `body.night .active-deck` is (0,2,1) against `.active-deck.context`'s (0,2,0), so source order never came
    into it and on every dark theme an ancestor signpost row silently lost both its wash and the `--paper-2`
    under it and rendered as an added deck's row. What marks a context row is the paper and the quieter title,
    never a weaker hue — it names the very collection its children are washed in.
  · **A pile at ZERO is grey** (`.dkc-zero` on a row, `.stat-zero` on the banner, Aug 2026, on request): the
    colour means "there is work of this kind here", so it has nothing to say on a 0.
  · **`entryPiles(id)`** is what a deck's row shows, and it is deliberately NOT that deck's share of the pooled review.
    `buildSession` uses the same per-deck allowances for a `deck` / `udeck` scope, so tapping a row studies what its
    row promised.
  · **THE ROWS ARE DRAGGED INTO THE READER'S OWN ORDER** (`S.deckOrder` / `orderedIds` / `setDeckOrder` /
    `setupDeckDrag` / `.dk-grip`, Aug 2026, on request — Anki lets a reader arrange their deck list, and this
    is the same thing done by dragging). The list is built from the collection tree, so until now its order
    was the editorial one; a reader working through four collections at once has their own idea of which
    belongs at the top. Seven things are decisions rather than plumbing.
    **THE ORDER IS PER LEVEL, keyed by PARENT** (`""` for the top level), so an arrangement is scoped to
    where it was made: dragging one subdeck above another says nothing about where its collection sits.
    **THE TOP LEVEL IS ONE RUN** — the collections, the reader's own community decks and the Card-of-the-day
    list used to be three blocks appended in a fixed order, so a community deck could never sit above a
    collection and the two tail rows could not be moved at all; they are one ordered level now, and the tail
    rows are ordinary rows in the build rather than markup pasted on the end. **NOTHING ELSE READS IT**: the
    Collections page keeps the editorial order (it is the shelf every reader shares, and one reader's study
    habits rearranging it would make it a different page for each of them), and the scheduler does not read
    it either — the day's new cards are drawn at random across the added decks, so a row's position says how
    the reader wants to LOOK at their study, not what it deals them.
    **A ROW BRINGS ITS SUBTREE**: a collection's row is followed in the DOM by every deck under it, so what
    moves is a contiguous BLOCK — the row plus every following row of greater depth, folded ones included, or
    a shut collection would leave its children behind. **IT MOVES AMONG ITS SIBLINGS, AND — SINCE GROUPS
    (Aug 2026, on request) — INTO ANY CONTAINER**: the note that used to stand here said re-parenting was
    deliberately not on offer, because a subdeck dragged under another collection would carry cards that
    collection does not contain and its indent, its hue and its counts would all then be lying. The request
    reversed the policy, and the "lying" half of it is answered rather than accepted — see the GROUPS
    bullet: a container counts what is drawn UNDER it, so a branch dragged out of a collection stops being
    counted by it.
    **THE HANDLE TAKES THE PRESS OUT OF THE ROW'S OWN HANDS** — the row is a tap (study this deck) and a hold
    (its options sheet), so the grip stops its pointerdown and swallows the click that follows, exactly as
    the fold chevron beside it does — and it is a real `<button>` answering to ↑/↓, because a reorder
    reachable by pointer alone is one a keyboard reader simply has not got. It is drawn wherever the LIST
    holds a second row — it used to be wherever a LEVEL did, which is too narrow now that the only row in
    its level can still be dropped into a group — and it sits ABSOLUTELY in the row's left padding rather
    than taking a column: the base indent went 16px → 22px to make room, because at 390px the deck's NAME is
    the only part of the row with a shorter form and a handle in the line would have been paid for out of it.
    **AND THE ROW'S OWN `pageIn` ANIMATION HAS TO GO before it can be moved** — `both`-filled, so its last
    keyframe (`transform:none`) outranks an inline style and `deckSetY` would be silently ignored, leaving a
    row that does not follow the finger while the list around it FLIPs perfectly (a script animation wins,
    which is why only the carried row would have been stuck). This file's third instance of that trap, after
    `.bk-page` and `gbSetCompact`.
    `S.deckOrder` is in `defaultState` AND `PROGRESS_FIELDS` — an arrangement is a fact about the reader, so
    the list a phone shows is the list the laptop shows. Guarded by `test-review-decks.js` section 8.
  · **GROUPS — the reader's own containers in the review list** (`S.deckGroups` / `S.deckNest`, `GROUP_PREFIX`
    / `isGroupId` / `groupCreate` / `groupDelete` / `groupTitle` / `groupColor` / `setNestParent` /
    `nestChildren` / `nestForget` / `nestWouldLoop` / `repaintReviewHues`; `.deck-group` / `.dk-into` /
    `.rv-foot` / `.dm-swatch` in styles.css. Aug 2026, on request). A group holds decks dragged into it,
    folds with a chevron, can be renamed, can be given a colour every deck inside takes, and studies
    everything under it.
    **⚠ NO NEW GROUP CAN BE MADE — THE FUNCTION WAS REMOVED FROM THE DAILY STUDY BLOCK** (Aug 2026, on
    request: "remove the group function from the daily study/active decks banner"). "+ New group" stood
    inside the banner, then at the bottom left of the DECK LIST for a fortnight, and is now gone along with
    `promptNewGroup`, `.rv-tools` and `.rv-newgroup`; `.rv-foot` survives, carrying the day's timer
    (`.rv-time`) alone at the left end it vacated — and is now drawn only once there is a time to report,
    the Collections button having left that row for a place of its own under the whole group.
    **WHAT DELIBERATELY STAYS is everything a reader who ALREADY made one needs**: the group row in the
    list, its hue, dragging a deck in, and Rename / Colour / Ungroup in its own options sheet. Deleting
    that code would leave such a reader a container on their home page that nothing could open — and there
    is no dead UI in keeping it, because a group row exists only where a group does and nobody can make a
    new one. If the stored groups should be dissolved too, that is a second decision and has not been
    taken. **The rest of this bullet describes a feature that can no longer be created**, and is kept
    because it still runs for anyone holding a group. **AN ADDED
    COLLECTION IS ONE TOO** — that is the request's own reasoning and it decided the shape of the rest: a
    collection holds no cards itself, only the decks inside it do, so a root collection with rows under it is
    drawn as a group header rather than as a deck row.
    Nine things are decisions rather than plumbing.
    **A GROUP IS NOT IN `S.active`.** It has no cards of its own, so putting it there would make `reviewQueue`
    offer its members' cards a second time under the GROUP's allowance as well as each member's — deduped to
    the same set, but drawn against the wrong limits. It is a display-and-scope construct; the decks inside it
    are what the daily review iterates, exactly as before, so a group can be made, filled and taken apart
    without the review's arithmetic moving at all.
    **A CONTAINER COUNTS WHAT IS DRAWN UNDER IT, which is what answers the old "its counts would be lying"
    objection.** `entryCardIds` on a tree node walks its subtree MINUS any branch dragged out from under it,
    and adds whatever has been dragged in — so a collection that has lost two decks to a group stops claiming
    their cards, and the two rows do not both offer the reader the same five new cards. Nothing is lost from
    the review: the deck dragged away is still in `S.active` and still offers its own cards on its own
    account. `buildSession`'s deck branch and `entryInfo` read `entryCardIds` for the same reason — **a row,
    its sheet and the session it starts must all be counting one thing.**
    **THE ID CARRIES A COLON** (`g:`), like `COTD_ENTRY` and `REVIEW_ENTRY`, so it can never collide with a
    node id (plain slugs) or with the `u:` of one of the reader's own decks.
    **`deckGroups` IS KEYED BY CONTAINER, NOT BY GROUP.** A colour set on an added collection has to live
    somewhere, and a second register for tree nodes would be two lookups and two chances to forget one: a
    record with a `title` is a group the reader made, a record with only a `color` is an override on
    something the tree already names.
    **THE HUE IS INHERITED DOWN THE CONTAINER CHAIN** rather than looked up per row — that is the whole of
    "changes the colour of all decks inside it" — and **only the header is darkened** (38% against the rows'
    30%, with its own `body.night` pair at 28%, which `.active-deck.context` already had to learn: `body.night
    .active-deck` is (0,2,1) and outranks a (0,2,0) rule whatever the source order). It was 52% / 40% and
    came down on request (Aug 2026): the three pile counts sit at the LEFT of the header, in the darkest end
    of the gradient, and at that strength they were hard to read.
    **A HEADER IS SET AND FURNISHED LIKE THE ROWS UNDER IT** (Aug 2026, on request). Its title used to take
    `--display` two sizes down, bolder, letterspaced and in capitals, and it carried a small mono `.dg-count`
    ("N cards") where a deck row carries its progress bar. Both are gone: `.active-deck .dk-title` answers for
    the header too, and it draws `adProg` like everything else on the list, so a header and its decks no
    longer answer the same question two different ways. What still marks it as a header is the wash above and
    the indent of the rows below. `adProg` gained `data-total` / `data-studied` with it — nothing renders
    them, but a percentage alone cannot say how many cards a row counts, which is exactly what has to be
    readable when a deck is dragged from one container into another (`test-review-decks` reads them).
    **THE MIDDLE OF A ROW MEANS "INSIDE", THE EDGES MEAN "BESIDE"** (`dropTargetAt`, `DROP_EDGE` 0.34). One
    gesture does both "drag a deck into a group" and "drop a deck on another deck to make it a subdeck", and
    without that split there would be nowhere left to aim between two rows. Positions are read from the
    LAYOUT, never the paint, for the reason the reorder is — and `elementFromPoint` is no use, since
    `.dk-reordering` takes the rows out of hit-testing. A drop into a container goes through `render()`
    (depth, indent, hue and fold are all derived at build time) where a reorder does not, and the container
    is opened first or the deck reads as having been swallowed.
    **…AND A NESTING IS SIDEWAYS WHERE A REORDER IS VERTICAL** (`NEST_DX` 28, Aug 2026, on a bug report from
    a phone: "when I try to drag active collections to reorder them, they disappear"). The middle band alone
    cannot tell the two apart, and on a phone it decides against the reader: a row is 46px, so the band is
    about fifteen of them, and a thumb travelling straight down to move a collection two places lands in one
    about a third of the time. Reproduced with real touch at 390×844 — **an 88px drag, less than two rows,
    filed a whole collection inside its neighbour**, eleven rows down and indented under a 43-row subtree;
    nothing was lost and nothing threw, and from the top of the list, where the reader was looking, it was
    simply gone. The pointer must now ALSO have travelled `NEST_DX` in the writing direction from where the
    grip was taken — the outline-editor convention (drag right to indent), which a straight-down drag can
    never satisfy. It stays discoverable because `.dk-into` lights the row the moment the threshold is met,
    and it costs the deliberate gesture nothing: the grip sits in the row's left padding, so a drop aimed at
    another row's middle is a rightward move already. Guarded by `test-review-decks.js` section 8, whose new
    assertion is that a straight-down drag leaves `deckNest` EMPTY — the one place the fault would show.
    **A DESCENDANT CANNOT BE A DROP TARGET, and it is the BLOCK that says so** rather than a tree walk:
    `blockOf` is the row plus every following row of greater depth, folded ones included, so a collection's
    whole subtree is skipped when the collection itself is being carried. `nestWouldLoop` is the belt to that
    braces, for a cycle that could only arrive out of an older save or two devices reconciling — and
    `entryCardIds` / `nestDescendants` / `adChainVisible` all carry a guard for the same reason: a cycle must
    draw a wrong list, never hang the page.
    **THE FOLD NOW WALKS THE CONTAINER CHAIN, NOT THE TREE** (`adChainVisible`, and `adSyncFold` reading
    `data-parent`/`data-drag` off the DOM). It used to walk `node.parentId`, which stopped being the whole
    answer the moment a row could be drawn somewhere the tree does not put it. A group seeds OPEN where an
    added collection seeds shut: the reader has just built it and put things in it. **A LANGUAGE CONTAINER
    AND A COMMUNITY DECK WITH SUBDECKS SEED SHUT TOO** (Oct 2026, on request: "language and community
    collections should by default appear collapsed in the active decks list, like the other collections
    already do") — both used to seed open, the language because it lay above everything the reader added and
    an own deck because its subdecks are the reason it has rows; a fold the reader sets is remembered
    (`adFoldSet`) and still beats the default.
  · **Continue with** uses Home's `activeDeckRowsHTML` and `wireDeckFolds`, including on a reload directly
    into study. `nextStudyRows` keeps unfinished rows in Home order with their section headings. A parent
    with no work can still label its open children. **Keep studying** uses `nextStudyRow` to find the
    next visible, eligible row after the one just studied, wrapping once. It skips folded descendants,
    skipped entries, finished entries and the current row. When there is no next row, Back home becomes
    the primary action. Opening a spent deck explicitly still offers study ahead.
  · **The completion summary covers the subject's study day.** `subjectToday` reads each card in the
    subject once, including cards studied separately in its decks. `grade` keeps `dayStats` on the card
    as [answers, Agains, active milliseconds] for the study day of `last`. This fixed-size total follows
    the card through Undo and sync. Older cards fall back to their local review log for that day.
    `first` and the third recall in `crit` date the gains. A cram keeps its own in-memory summary.
    Section 22 of `.claude/test-review-decks.js` covers both paths.
  · **Reading the completion screen.** `progressRow` puts today's New cards and Learned counts above
    the subject ring. The ring and each deck bar show the share of all cards studied so far. Tap either
    for the learned, still learning and untouched counts. Below the bar, a deck with no new or newly
    learned cards shows how many cards were reviewed today.
    **UNGROUP DISSOLVES, IT DOES NOT DELETE.** The members are freed to the level the group stood at, keeping
    the order they had inside it — losing a deck because you tidied a container away is the one outcome a
    grouping feature must never produce — and `removeActive` re-homes a container's children one level up for
    the same reason, since a child whose container is no longer drawn would be in the review and invisible.
    **THE COLOUR SWATCHES REPAINT IN PLACE** (`repaintReviewHues`): the sheet is where a colour is chosen and
    `render()` closes that sheet, so repainting the ordinary way would dismiss the very control the reader is
    using to compare two colours. Both registers are in `defaultState`, `PROGRESS_FIELDS` **and
    `RESET_KEEPS`** — a group is how the reader has arranged the decks `active` already keeps.
    **AND SINCE AUG 2026, ON REQUEST, EVERY ROW IN THE LIST IS OFFERED A COLOUR — INCLUDING THE BANNER**
    (`containerHasChildren` / `reviewHue`). It was offered on a container alone (a group, an added
    collection, the whole-deck row of an imported deck) and the gate is **gone**: a subdeck, a curated deck
    inside a collection and the daily study banner itself all take one now. **Almost nothing had to change,
    and that is the thing to know before reaching further in** — `emit` and `repaintReviewHues` already read
    `groupColor(id)` for any row whatever, and `S.deckGroups` has always been keyed by ENTRY ID rather than
    by group, so every row was colourable in every respect except being asked. `isContainerEntry` is
    **deleted**, not left unreachable; `containerHasChildren` survives only to word the row's own note,
    since "every deck inside" is a promise a deck with no subdecks cannot keep.
    **THE BANNER IS `REVIEW_ENTRY`, WHICH IS WHAT MAKES IT FREE**: the pooled review has been an entry with
    a sheet of its own since the per-deck limits landed, so it stores its colour in the same register as
    everything else. `reviewHue()` is `groupColor(REVIEW_ENTRY) || dayHue()` — a chosen colour wins and, with
    none chosen, the **day hue still turns over every morning**, which is the behaviour a reader who never
    opens that sheet keeps. It is set inline on the banner element by the two markup sites AND by
    `repaintReviewHues`, which must reach `#b-review` explicitly: the banner is not a `.active-deck` row, so
    the sweep over those rows cannot see it and the swatch would answer for every deck but the one whose
    sheet it was opened from.
    **A COMMUNITY DECK MAY ALSO SHIP WITH A COLOUR ITS AUTHOR CHOSE** (`deck.color` / `uDeckSetColor` /
    `uDeckColorOf`, same request; the Studio's Deck details). It is the deck's DEFAULT, not the reader's
    choice: `emit` reads `groupColor(id) || hue || uDeckColorOf(id)`, so a colour set on the row always wins
    and a fresh install simply arrives wearing the author's. It rides in `UDECK_META_KEYS`, so the export
    file, the import and the fork carry it with no plumbing of its own, and `uDeckSanitizeMeta` holds it to
    a six-digit hex — a colour from a stranger's file is set as a custom property and read by the stylesheet,
    so anything else is a value the page would have to make sense of.
    **PUBLISHING IT NEEDS SECTION 11 OF THE SCHEMA AND DOES NOT WAIT FOR IT** (`colorColumnMissing` /
    `colorColumnMsg`). `user_decks.color` is one `alter table … add column if not exists`, and until it is
    run PostgREST answers PGRST204 — so `uDeckPublish` **retries once without the colour** and returns a
    `warn` the Studio toasts, which is the card-types column's own pattern (an ADMIN gets a different
    sentence naming the block to run, being the one person who can clear it). A deck therefore publishes
    from an un-migrated database and simply arrives in the generic indigo.
  · **A SHEET IS NOT LIVE THE INSTANT IT APPEARS** (`DECK_SHEET_ARM_MS`, Aug 2026, on a bug report: "when
    the long-press menu loads, I sometimes accidentally immediately press a menu item"). A hold opens the
    sheet UNDER the finger that is still down, so the lift that ends the gesture lands on whichever row
    happens to be beneath it and fires it — a Remove or a Skip today the reader never chose. **The
    document-level capture guard that swallows the click after a hold cannot help**: it deliberately steps
    aside inside `.deck-menu`, which is what lets a fast deliberate click through. So `deckSheet` guards its
    own clicks, on TWO tests. The first is EXACT rather than a guess at how fast a finger is: a pointer click
    whose own pointerdown never landed in this sheet is by definition the tail of the press that opened it,
    and is swallowed however long that press ran (`e.detail` is 0 for a keyboard or programmatic click, which
    has no pointerdown to have seen and must go through). The second is a 500ms arming window, covering a
    fresh tap made before the sheet has settled — half the second the report asks for, because the exact test
    is what fixes the reported misfire and a full second is long enough that a reader reaching straight for a
    row would meet a sheet that ignores them, which is the same complaint again.
  · **A × IN THE TOP RIGHT OF EVERY SHEET** (`.dm-x`, Aug 2026, on request). Escape and a backdrop tap both
    closed it already and neither says so: Escape is a key a phone has not got, and "tap outside" is a
    convention a reader has to know in advance. Three decisions.
    **IT IS BUILT BY `deckSheet` RATHER THAN BY EACH CALLER**, so the options menu, Custom study, Daily
    limits, Scheduling, Card info and the flag picker all have one — and a sheet added later cannot ship
    without it, which is the same argument the shared shell already wins on Escape and the exit animation.
    **STICKY, AND FIRST IN THE DOM.** Sticky because `.ds-sheet` scrolls its whole box, where an absolute ×
    would scroll off the top; first in the DOM so a screen reader meets "Close" on the way in rather than
    after forty rows of card history. Its own height is cancelled with a negative bottom margin so it costs
    the head no room, and `.dm-head` carries the right padding that keeps a long title and the studied count
    clear of it — asserted as a box OVERLAP rather than as "right of the head", which is false by
    construction since the head spans the whole box.
    **AND IT IS SKIPPED WHEN THE INITIAL FOCUS IS CHOSEN**, or every sheet would open with the ring on the
    way out. That is the one line a later tidy-up is likeliest to undo, and it is asserted.
  · **EVERY SHEET IS CAPPED TO THE SCREEN AND SCROLLS** (`.dm-box`'s `max-height` + `overflow-y`, Aug 2026,
    on a bug report from a phone: "sometimes on mobile not the whole long-press menu is visible"). Only the
    two sheets that were BORN long — Scheduling (`.ds-sheet`) and Card info (`.ci-sheet`) — declared a
    height, so the OPTIONS menu, which has since grown to five switches, five commands, a swatch row and an
    icon picker, simply outgrew a 640px screen. **`.deck-menu` is a centred flex container, so a box taller
    than it overflows equally at BOTH ends and neither end can be scrolled to**: the head is off the top,
    Remove is off the bottom, and nothing on screen says so — which is why it reads as a menu that is
    missing rows rather than as one that is too tall. It belongs on the SHARED SHELL rather than on that one
    sheet, because the next sheet to grow will grow the same way and the two that already state a cap are
    more specific and untouched; `dvh` is what makes it right on a phone whose address bar comes and goes,
    with `vh` under it for anything that lacks it, and `overscroll-behavior:contain` keeps the page behind
    from scrolling once the sheet reaches its end.
    **AND THE STICKY × IS NOW BACKED IN THE SHEET'S OWN PAPER**, which it did not need while only two
    sheets scrolled: sticky means it floats over whatever row the scroll brings to the top, and an unbacked
    × sitting across a switch reads as a rendering fault and swallows the tap meant for that switch. At rest
    it sits inside the 38px `.dm-head` already reserves for it, where the colour is invisible.
  · **The sheet is CENTRED at every width and leaves the way it arrives** (Aug 2026, on request). It was a
    bottom sheet below 560px, on the reasoning that the row held was near the thumb; what that produced was a
    dialog rising out of the tab bar at the very bottom of the screen, furthest from where the reader was
    looking. It also had an entrance and no exit, so dismissing it cut it away on the frame of the click —
    the one abrupt half of a control that is otherwise entirely animated. `deckSheet`'s close adds `.closing`
    and removes the element after `DECK_SHEET_OUT_MS` (keep that in step with the CSS), and clears
    `_deckMenuClose` at the same moment so a second close cannot restart the timer; the overlay stops
    hit-testing the instant the class lands, so the gesture is finished whatever the paint is still doing.
  · **A MODAL SCRIM IS THEME-INDEPENDENT BLACK, NEVER `var(--ink)`** (Aug 2026, on a bug report: "the whole
    background is whited out"). Five full-screen overlays — `.inline-prompt`, `.deck-menu`, `.levelup-pop`,
    `.artefact-pop` and `.chest-pop` — were each `color-mix(in srgb, var(--ink) 38–58%, transparent)`, which
    reads as "the darkest thing this theme has" and IS exactly that in light mode (`--ink` is #1B1A17, so
    those figures are unchanged there). **At night the token flips to #ECEAE3**, so every one of them became
    a 38–58% WHITE veil: holding a deck's row, opening a chest or an artefact on any dark theme whited the
    whole page out behind the sheet. A scrim's job is to push the page BACK, which is a DIRECTION rather
    than a colour the theme gets a say in — the rule `.folio-tour`, `.page-help` and the media viewer were
    already written to, each spelling its black out. **The failure is invisible from the light side**, which
    is why it survived: nothing throws, the sheet is perfectly readable, and every screenshot taken in light
    mode is correct. `.gloss-scrim` and `.atlas-help` are deliberately NOT in the list: both are mixes of
    `var(--paper)`, which is DARK at night, so they already darken — a paper mix follows the theme correctly
    where an ink mix inverts.
  · **The row's options are a LONG PRESS** (`openDeckMenu` / `deckSheet` / `openCustomStudy` / `openDeckLimits`), and
    the small bin that used to sit at the right of every row is gone with it — one command holding a permanent column
    on a 390px row, with three more that had nowhere to live. Custom study bumps the deck's allowance for today AND
    `S.intro.extra` by the same amount (or the extra cards would be unreachable from the banner the reader pressed to
    ask for them); Skip today sits the deck out of `reviewQueue`; Remove is the old bin. A press is CLASSIFIED like
    the whiteboard marker's drag — a finger that moves more than `AD_SLOP` is scrolling, not holding — and
    `contextmenu` plus the ContextMenu key give a mouse and a keyboard the same way in. The sheet lives on
    `document.body`, so **`render()` closes it** (`closeDeckMenu`).
  · **REDOWNLOAD — the door for a staleness the revision check cannot see** (`entryLangDecks`, the sheet's
    `redownload` row; Sep 2026, on request: "in the active decks long press menu, there should be an option
    to redownload the collection files, since sometimes updates don't load appear correctly").
    `langDeckUpdate` has re-fetched and merged since the 蛋糕 report, and the reader had no way in from a
    deck the catalogue calls CURRENT — a content revision can only say the two copies were built from
    different sources, so a download that was cut off, a merge that half-applied or a file a cache handed
    back stale all look identical to a deck that is up to date, and a reader looking at a card they know was
    repaired had nothing to press. **It deliberately does not ask whether the deck is stale.**
    · **It is offered only where there is a file to fetch.** `entryLangDecks` resolves an entry to the
      catalogue decks this device actually holds — a language container covers every level under it, a
      subdeck or a direction row is part of a single file, and `uDeckIdOf` flattens all three shapes — so a
      curated collection, a deck the reader imported from a file of their own, and a deck added and never
      downloaded (whose row already offers Download) all get no row at all.
    · **It is NOT in the danger block, and the order is the claim.** The merge keeps every card id, so the
      schedule, the flags and the suspensions survive it and a note the shipped deck has since dropped is
      kept rather than deleted; the row sits before Remove, which stays last, and its note says the
      progress is kept rather than warning about anything.
    · **It reports WHAT IT DID rather than that it did something**, which is the Update button's own rule:
      a reader told "Redownloaded" cannot tell a deck that gained a repair from one that gained nothing, so
      the toast names the number of cards refreshed and the number of files. The fetches run SEQUENTIALLY —
      a language may be nine files and each is megabytes — and the FIRST error stops the run and is
      reported, since carrying on after one failure leaves the reader told a mixed result they cannot act
      on. Guarded by `test-deck-update.js` section 5.
  · **DAILY LIMITS HAS TWO TABS, and the Settings page has no allowance any more** (`globalLimits` /
    `setGlobalLimits` / `clearDeckLimits` / `.dm-tabs`, Aug 2026, on request). **This deck** writes
    `S.deckOpts[id]`, as it always did; **All decks** writes the DEFAULT every deck follows until it has
    limits of its own — which is where **Settings → New cards per day** moved to when it was removed from
    that page. The value is the same (`S.settings.newPerDay`, so no save migrates) and its companion is new
    (`S.settings.maxReviewsPerDay`, back-filling from `DECK_MAX_REVIEWS` by its own absence): the maximum
    reviews a day had only ever been settable per deck, so the two halves of one idea lived in two places
    three navigations apart, and the global one read as a rule about Folio rather than as the fallback
    behind a per-deck figure.
    Three things are decisions. **The two sets of figures are two SECTIONS of one pane, All decks above This
    deck** (Oct 2026, on request: "put the all decks information above the this deck section"; they were two
    tabs swapping panes from Aug 2026), and Save writes both, so a reader can change the default and this
    deck's override in one visit. `.dm-sect[data-for]` heads each, `.dm-pane[data-pane]` still wraps each. **The per-deck tab shows the INHERITED figure where nothing has
    been set**, and says so under the fields — `deckLimits` already falls back, so the box would otherwise
    show a number the reader might take for something they had chosen. And **saving with the own-limits
    switch OFF DELETES the three keys** rather than writing the global's current values into them, which is
    the whole difference: a deck cleared this way follows a later change to the default, where one holding a
    copy of today's figures would silently stop following it. **THE SWITCH** (Oct 2026, on request: "more clear
    when the collection follows its collection specific settings or when it follows the default settings,
    perhaps through a toggle switch") stands at the top of the deck tab, `data-lim="dOwn"`: off while the deck
    follows "All decks", the fields dimmed under it (`.dm-following`); on when it has figures of its own.
    Typing a figure turns it on, turning it off puts the default's figures back, and Save reads it. It
    replaced the "Clear back to the default" button, which did the same deletion. For a language it reads
    "Cap this language", since a language's own figure caps its decks rather than replacing a default.
    `.dm-pane[hidden]{display:none}` is required — the author `display` beats the UA rule, the trap
    `.ces-imgpanel[hidden]` already carries.
  · **A SETTING CASCADES TO WHAT IS UNDER IT** (`DECK_OPT_INHERIT` / `entryChain` / `deckOpt` /
    `deckOptFrom` / `deckOwnOverrides` / `clearDeckOverrides`, Aug 2026, on request). A community deck may
    nest nine levels deep and end in a direction row, and until this every one of those rows answered for
    itself — so setting FSRS, or a review order, or read-aloud on the DECK did nothing at all to the levels
    inside it, which is where the reader actually studies. `entryChain(id)` walks outward from an entry to
    everything that contains it — a direction to its subdeck, a subdeck path to its parents, a subdeck to
    its deck, a tree node to its ancestors, and anything to the GROUP it has been dragged into — and
    `deckOpt(id, key)` returns the nearest answer with `from` (which entry gave it) and `own` (whether that
    was this one). Four things are decisions rather than plumbing.
    **THE DAILY LIMITS DELIBERATELY DO NOT INHERIT, and that is the whole of `DECK_OPT_INHERIT`.** A POLICY
    — how to order, whether to shuffle, which scheduler, whether to speak — means the same thing wherever it
    is applied, so handing it down is what a reader means by setting it on a deck. A QUANTITY does not:
    handed down to nine levels, "five new a day" becomes forty-five, and the pooled review would then draw
    a number no deck agreed to, which is the exact bug the per-deck limits were built to fix. So
    `newPerDay`, `maxReviews` and `newIgnoresReview` are absent from that list and `deckOpt` answers for
    them from the entry alone; `deckLimits` keeps its own fallback to the All-decks default, which is a
    different mechanism and is where a limit is meant to be inherited from.
    **THE CHAIN IS WALKED ONCE PER QUESTION, NEVER ONCE PER KEY.** `deckOrderMode` has to ask each entry for
    BOTH the new `order` string and the older `random` boolean before moving outward — two passes would let
    a deck's stale boolean beat a subdeck's explicit choice, which is a setting silently ignored rather than
    an error.
    **THE ROW SAYS WHERE ITS VALUE CAME FROM** (`.dm-from`, `fromMark`): "Set here" on an entry that carries
    its own, or "From &lt;the entry's title&gt;" where it is inherited — because a sheet showing a value that
    is not this entry's, with nothing to say so, teaches a reader that a setting they never made is theirs.
    `markOwn(rowEl)` re-marks the row in place when a switch is thrown, since throwing one must not repaint
    (`render()` closes this very sheet), and `.dm-from[hidden]{display:none}` is spelled out for the reason
    every `[hidden]` in this file is.
    **AND "FOLLOW &lt;PARENT&gt;" IS OFFERED ONLY WHERE THERE IS SOMETHING TO CLEAR**, `clearDeckOverrides`
    DELETING every inherited key on that entry rather than writing the parent's current values into it —
    the Daily limits tab's own rule, and the same difference: an entry cleared this way follows a later
    change made higher up, where one holding a copy of today's answers would silently stop following it.
  · **QUESTION VARIETY** (`deckVariety` / `setDeckVariety` / `scopeEntryId` / `S.settings.questionVariety`,
    Aug 2026, on request). Whether a card asks one of its three phrasings at random or always the first.
    It is **PER ENTRY with a global default**, exactly like the daily limits and for the same reason: this
    sheet is opened on a deck's own row as well as on the pooled review, and a setting that silently
    answered for every deck when thrown from one of them is the one thing a reader could not predict.
    `S.deckOpts[id].variety` is written only where the switch has actually been thrown; everything else
    follows `S.settings.questionVariety` (default true), so **nothing migrates**. `scopeEntryId(scope)` is
    what a study session resolves its scope to — a deck's own for a `deck`/`udeck` scope, the review's for
    everything else — and `PAGES.study` reads it ONCE per session, since the setting is changed from the
    home page and a card requeued ten minutes later must not suddenly be asked a different way.
    **The pool is CUT rather than the index pinned** (`cardQuestions(base).slice(0, 1)`): the ‹ › chevrons
    and the "1 / 3" counter are drawn from `pool.length`, so they simply do not appear, and there is no
    second state in which the counter says 1 / 3 and the arrows do nothing. The daily GAMES are untouched
    — they draw from every card and are not deck-scoped, so a per-deck setting has no business there.
  · **AUTOMATIC READ-ALOUD** (`deckAutoSpeak` / `setDeckAutoSpeak` / `entryHasSpeech` / `typeSpeaks`, and the
    `fromReader` argument to `PAGES.study`'s `showAnswer`; Aug 2026, on request — Anki's "read the answer
    aloud"). Revealing a card speaks it, with no button pressed. Four things are decisions rather than
    plumbing.
    **IT IS PER ENTRY WITH NO GLOBAL DEFAULT, AND SINCE AUG 2026 IT STARTS ON** (on request; it was opt-in,
    on the reasoning that a site which makes a noise by itself should be asked first). **What makes the
    default safe is the gate below it rather than a change of view about consent**: the switch — and the
    behaviour — exist only where the deck's own card TYPE marks a run `.uc-tts`, so the person who wrote
    the deck has already asked for those words to be speakable, and a deck that marks nothing is silent
    whatever this says. The reader who does not want it throws one switch, and it cascades to that deck's
    subdecks. It rides in `S.deckOpts`, so it syncs and survives a reset (`deckOpts` is in `RESET_KEEPS`)
    with no field of its own and **nothing migrates** — an absent key is the new default, which is the
    intended behaviour for everyone who has never opened the sheet, and a reader who explicitly turned it
    OFF keeps that. `.claude/test-speak.js` asserts the default in both directions.
    **THE SWITCH APPEARS ONLY WHERE SOMETHING CAN SPEAK** (`entryHasSpeech`), because a control that answers
    a press with silence is worse than none — the test `.uc-tts` already applies to its own chrome through
    `body.no-tts`. A curated card has no templates and so never speaks; a community deck speaks when one of
    its own card types marks text with `.uc-tts`. It is **derived on each open rather than stored**, so the
    pooled review grows the switch the day such a deck is added to it and loses it when the deck is removed.
    **ONLY A READER'S REVEAL SPEAKS** — hence `fromReader`, passed by the Reveal button and by Enter/Space
    and by nothing else. `showAnswer` also runs from `renderCard`'s own tail (`if (studyRevealId === id)`),
    which re-opens an ALREADY-revealed card after a reload, a language switch or an **undo**; without the
    flag a card would speak again on every repaint, which is a card nobody can leave open. Guarded in both
    directions by `.claude/test-speak.js`, and the undo path is how that test reaches the restore branch.
    **THE FIRST MARKED RUN IS THE ONE SPOKEN.** A type that marks several is asking for a control on each,
    not for a recital — and `cardSpeak` calls `ttsStop()` first, so queuing several would cancel all but the
    last anyway.
  · **The N/N STUDIED figure lives in the sheet's head, not on the row** (`.dm-studied`, Aug 2026, on request).
    It sat at the right of the row, where on a 390px line it competed with the deck's own name — the one part
    of the row with a shorter form, so the name is what gave way. The **bar stays on the row** and says the
    same thing at a glance, which is all a row of a list is for; the exact count is something a reader goes
    looking for, and holding the row IS that. It is derived from `entryCardIds(id)` + `isSeen`, so it answers
    for a deck, a community deck, the Card-of-the-day list and the pooled review alike, and is omitted
    outright on an entry with no cards. `.dm-head` is a `justify-content:space-between` row on
    **`align-items:baseline`**: the left-hand block (`.dm-headmain`) is a column, and a column flex item
    aligns on its own FIRST line's baseline — which is what puts the figure on the title's line rather than
    on the block's centre. `adProg` no longer emits `.count`.
  · **Remove carries its red in the TEXT and nothing else** (Aug 2026, on request). It had `--zh-wash` behind
    it on hover, and on a phone a hover state can be left behind by the very tap that opened the sheet — a
    highlighted row in a menu reads as one already chosen. The rule is gone; `.dm-item.dm-danger b` keeps
    `--zh` and the row hovers like every other. `test-layout.js` asserts it HOVERED, against an ordinary
    row's own hover wash — reading the resting style would pass whatever the rule says.
- **THE DAILY REVIEW HAS NO DECK CAP** (Aug 2026, on request). The Folio level used to be one — one deck at level
  1 and one more per level — and it was removed because it was the only thing a level decided and it decided it
  by taking something away: a reader who had found two collections worth studying was told to go and study more
  before they could have both. **`maxActiveDecks`, `activeDecksFull` and `countedActiveEntries` are deleted**, as
  is the Library's `.lib-cap` line and the toast that said why an add was refused. `addActive` still returns a
  boolean and every caller still tests it — it simply never returns false for a cap now — so nothing else moved.
  A level buys an artefact chest instead; see THE RELIQUARY. Guarded by `test-review-decks.js` section 5, which
  now asserts the OPPOSITE of what it used to: a reader who has studied nothing may add every collection offered.
  **The cap lived in three places** (`addActive`, `wireAddButton`'s toast, the page head), and dropping it from
  one of them would still have let almost every add through — which is why that assertion is worth having.
- **ADDING A COLLECTION ADDS WHAT IS INSIDE IT** (`nodeSubtreeIds` / `nodeAncestorIds` / `addActive` /
  `removeActive` / `refreshAddButtons`, Aug 2026, on request). A collection used to enter the review as a
  single entry with its decks showing under the banner as greyed CONTEXT rows — present, but not something
  you could tap into, hold for options, or drop one of. Adding one now adds the collection **and every deck
  and subdeck beneath it**, so each arrives as a row of its own. Three things follow, and each is the part
  that would otherwise bite:
  · **The CAP counts choices, not entries.** `countedActiveEntries` skips a node with an active ANCESTOR —
    it is in `S.active` because the collection is — or a level-1 reader adding a collection of four decks
    would instantly be five decks over their cap and unable to add anything at all. `addActive` therefore
    tests the cap ONCE, against the thing the reader actually pressed.
  · **Removing takes the node, its subtree AND its ancestors**, because an ancestor left active would go on
    offering the very cards just removed and its + button would still read "added". What must not go with
    the ancestor is its OTHER branches, so each is re-added explicitly first. Usually they are already
    there (the cascade put them there); the exception is what makes it necessary — a save written before
    this existed, where only the collection is listed and its decks are implied by it.
  · **`wireAddButton` re-reads EVERY + on the page** (`refreshAddButtons`), not just the one pressed: one
    press can change a dozen of them further down, and updating only the one clicked leaves the rest
    showing what they meant a moment ago, which reads as the tick landing on the wrong row. It is a sweep
    of the buttons rather than a `render()` because the collections page is a tree the reader has expanded
    by hand, and rebuilding it would fold that back up.

## The editor mode (Aug 2026, on request) — REMOVED Oct 2026

> **Gone, on request (Oct 2026): "remove that button and its system entirely."** The Edit button, the
> mode, its undo stack, the crosses, the click-to-rename, the Icons switch and their CSS are all removed.
> The options sheet still removes a deck and renames a group or language header. The handles stay hidden at
> rest and `setupDeckDrag` stays wired, but nothing shows the handles now, so a reader cannot reach a drag;
> `test-review-decks.js` reveals them itself to keep the gesture guarded. The rest of this section is the
> history of the mode as it was built.

> "Rather than the drag handles being visible at all times, make them invisible by default and shift the
> contents of the banners to the left. Add a button in the bottom left, just below the active decks list,
> vertically centered to the study timer. Pressing it opens an editor mode where the drag handles appear on
> the left, red crosses on the right, and titles can be renamed by clicking on them. The button becomes
> three buttons (save, exit, undo), and the study timer disappears until the editing mode is closed."

### Live, with an undo stack — and why the alternative was a rewrite

The reader was asked how Save and Undo should behave and chose **live with an undo stack**: every edit
lands at once, Undo pops one, and closing keeps everything. That is the small design, and the reason it is
small is that the two edits it has to cover — the drag and the removal — already wrote through `save()`
before this mode existed. The staged alternative (nothing touches `S.active` until Save, Exit discards)
would have meant rendering the whole list from a working copy rather than from state, which is a rewrite
of the list rather than a mode over it.

`deckEditCheckpoint()` takes a snapshot of five fields — `active`, `cotd`, `deckOrder`, `deckGroups`,
`deckNest` — BEFORE each edit, which is `adminCheckpoint`'s shape and for its reason: **a removal is
lossy.** A deck removed takes its subdeck rows, its nesting and its place in the saved order with it, and
none of that can be derived back out of what is left. Five small objects as JSON is a few hundred bytes,
and the stack is capped at 60. It is a **no-op when the mode is shut**, so an ordinary drag outside the
editor costs nothing and cannot leave a stack behind for the next opening to pop.

### Three buttons, and two of them are not called what was asked for

**In a live editor "save" and "exit" are the same button pressed twice.** There is nothing staged for one
to keep and the other to throw away, so a control named Save would be promising a decision it is not
making, and one named Exit would leave a reader guessing whether leaving keeps their work. What shipped is:

| button | what it does | when it is live |
|---|---|---|
| **Undo** | steps back one edit | disabled until something has been changed |
| **Revert** | restores the BOTTOM of the stack — the list as it stood when Edit was pressed — and closes | ditto |
| **Done** | closes, keeping everything | always |

Revert restores the bottom of the stack in one go rather than popping repeatedly, which would do the same
thing N times and fire N saves. Undo and Revert are **disabled rather than hidden** while there is nothing
to undo: a control that comes and goes as the reader works is a control they have to look for, and a
greyed one says what the mode can do before it has anything to do it to.

### The handles

They sat at `opacity:.32` on every row at rest, which is six handles competing with six deck names. They
are `visibility:hidden` now until the mode opens, and both halves of that are deliberate:

- **not `display:none`**, because the row's `padding-left` reserves a column for the handle, and removing
  the box would shift every title 20px left on entering the mode and back again on leaving;
- **not `opacity:0` alone**, because an invisible control that still swallows the press meant for the row
  underneath is the worse of the two failures — the row is a tap (study this deck) and a hold (its options
  sheet), and a dead 20px strip down its left edge would break both silently.

`test-review-decks.js` therefore opens the mode before every drag, exactly as a reader now does, and
asserts the handle's `visibility` in both states: a mode that stopped hiding them and a mode that stopped
showing them look the same from one side.

### The crosses are injected, not written into the six row templates

There are six row shapes (a language header, a group, a pending download, one of the reader's own decks, an
added node, and the quiet context row), and a control that is absent from the page almost all the time
would have had to be added to each of them and kept in step. The wiring appends one `.dk-del` per row
instead. A **context row gets none** — it is an unadded ancestor drawn only to show where a deck hangs, so
it is not in `S.active` and there is nothing there to remove. The cross stops `pointerdown` as well as
`click`, because `wireHoldMenu` arms its hold timer on the former.

### Renaming works on every row, and needed no new field

`groupTitle(id)` has always read `S.deckGroups[id].title` and fallen through to the node's own title, so
one override field already served the whole list; `setEntryTitle` is the writer. It goes in the record the
colour and the icon are already in, which is what makes it **sync, survive Reset progress, and need no
schema block of its own** — the same reasoning as the per-row icon.

Two rules keep the synced blob clean: an **emptied name** clears the override (which is how a reader puts a
deck's own title back), and a name **equal to the shipped one** clears it too rather than storing a copy.
That second test is what `data-shipname` exists for — it rides on the shared attribute string every row
template already interpolates, so all six carry it from one edit, and the alternative would have been a
second copy of the build's own title logic, which is the thing that drifts. A GROUP is the exception: its
record IS its name, so there is nothing to fall back to and an empty one is refused.

The field replaces the title **in place** rather than raising a prompt: the reader is looking at the list
they are arranging, and a modal over it would take the thing being renamed off the screen. Enter and blur
commit, Escape abandons, and the row's own click is stopped throughout — otherwise naming a deck would deal
its first card.

### Where the button sits, and the one state that would strand a reader

It began at the bottom left, in `.rv-foot` beside the day's timer, which is what the request above asked
for. It is at the **banner's top right** now, on a later request — *"move the active decks edit button and
study timer to the top right of the Daily Study banner (edit button in the top right, timer to the left of
it) vertically centered to the Daily Study title"* — and then, the same day, *"move the timer back to where
it was before"*, so the corner holds the button alone and `.rv-foot` went back to holding the timer alone,
which is what it held before this mode existed.

**The row is a sibling of the banner, not a child of it, and that is forced rather than chosen.** The
banner is a `<button>`; a `<button>` inside a `<button>` is not merely invalid but is hoisted straight back
out by the parser, and the last control that tried to live in there (the "+ New group" tab) had to be a
`role="button"` span the banner's own handler deferred to. So `.rv-topacts` is laid OVER the banner's
corner — `position:absolute` against `.review-group`, which has been `position:relative` since the
Ordered/Random pill sat in that same corner — with `pointer-events:none` on the row and `auto` on its
children, so the rest of the banner is still one big pressable tile and these buttons are ordinary
`<button>`s with ordinary keyboard behaviour.

**The vertical centring is the title's own line box rather than a number.** `top` is the banner's padding
plus its border and the row's `height` is `.review-title`'s font-size at its `line-height:1`, so the row is
exactly the box the title's first line occupies and `align-items:center` does the rest — and both halves
follow the text-size setting on their own.

**Three things share that corner and all three had to be measured.** The title's `padding-right` is the
reservation that keeps it out from under the row: it was a flat 132px, left over from the Ordered/Random
pill, and is now `calc(132px * var(--fs))` — and `calc(156px * var(--fs))` on a phone, taken from the
widest the row ever gets, which is the three buttons of the open mode at Very small text, since a button's
padding and border do not scale with the text inside it. The completion mark (`.gt-check` / `.gt-seal`) is
in the same corner and appears exactly when the day is cleared, so the row insets under `.rv-done` /
`.rv-won` to clear its left edge. And below 640px the three buttons give up their padding, their tracking
and Undo's icon (187px → 143px), with a second step below 360px (→ 132px), which is where the title's own
longest WORD and three buttons still cannot share a 246px card. Measured at 320/360/390/430/640/768/1440
in all five text sizes; the tightest clearance left is 10px, at 320px with Very large text and the mode
open.

The row is drawn **whenever there are decks**, never only when the timer has something to say — a control
that only appears once you have studied a card is a control most mornings do not have. It also **survives
the list emptying while the mode is open.** Remove the last deck and the list goes, and with it the three
buttons — including the Revert that is the only way to get that deck back. The condition is
`!fresh && (activeIds.length || deckEditOn)`. `.rv-foot` went back to being conditional on the timer
itself, and on the mode being SHUT — which is what it was before, and what the mode's own request asked
for ("the study timer disappears until the editing mode is closed"). That was written when the timer
shared the row with the three buttons and they needed its width; the buttons have left, so the reason is
now the request rather than the space, and a later session may reasonably ask whether it should still go.

### And one repaint that was still a navigation

Dragging a deck INTO a group called `render()`, which scrolls to the top of the page and replays every
block's entrance animation — on the one page where the reader has just posed the list by hand. Both
branches of that path are `renderInPlace()` now, which is the rule CLAUDE.md states as "a repaint is not a
navigation" and which the editor mode's own repaints use throughout.

## A language's own header, and its options (Aug 2026, on a bug report)

> "when I long-press an active language collection, I don't see the popup menu to see/change its settings"

A language is not a tree node — it is a row in a generated catalogue — so its decks have no ancestors for
the list to walk, and the container they are gathered under is **synthesised at render time** under a
`langctx:` id (see `langCtxId` in app.js). It was built deliberately claiming nothing: no `data-review`,
because "study all of Spanish" is a scope nobody asked for and that row deals no cards.

The home page's hold-menu wiring is two walks, one keyed on `data-review` and one on `data-pending`. The
language header carries neither, so it fell between them and **answered a hold with nothing at all** —
one row in a list where every other row opens a sheet.

**A row that does nothing when held looks exactly like a row that was never meant to**, which is why this
sat unreported for as long as it did and why the fix is asserted rather than left to the eye
(`test-lang-decks.js`, section 4).

### Its one action is the sheet, so the tap opens it too

Every other row here is tap-to-study and hold-for-options. This one has no session to open, so folding the
two together is not a slip: a press that does nothing is what was reported, and a container with no cards
has nothing else a press could mean. It also buys the **keyboard** route — the row is a real
`role="button"` with a tab stop now, and `wireHoldMenu` binds Enter and Space to the tap handler, where a
hold is something that cannot be typed. What it did *not* gain is `data-review`: it is pressable, not
studiable, and the suite asserts both halves, since a container that had quietly become a study scope
would look identical from the row.

### It takes the GROUP's shape of the sheet, not a deck's

A language holds no cards itself, so like a group it is offered the session settings that cascade to its
members, a name, a colour and an icon — and **not** Custom study, Daily limits, Scheduling or Skip today,
which belong to something the review actually iterates. A number the reader set on a container the review
never looks at would apply to nothing. Its last row is Remove rather than Ungroup: a language cannot be
taken apart, being derived from `S.active` rather than stored.

### Four helpers had to learn about it, and each was silent in its own way

- **`entryChain`** now pushes the language above a language deck. It is neither a nest parent nor a tree
  node, so neither existing branch could find it — and without it every switch on the header would have
  been stored under an id nothing reads: a sheet of controls that change nothing. It reads the
  **catalogue** rather than `UDECKS`, so a deck not yet downloaded inherits the same settings the moment
  it lands.
- **`entryInfo`** names it, from the reader's own rename first and the catalogue second — the order the
  row itself resolves a title in, so the sheet and the row it was opened from cannot disagree. Without it
  the sheet was headed `langctx:spanish`.
- **`removeActive`** removes the decks gathered under it, the container not being in `S.active` at all —
  the ordinary path filtered out an id that was never there, so Remove would have plainly done nothing.
  Anything **dragged** into the language is freed to the level above instead of removed with it, which is
  `groupDelete`'s rule one container over: that deck belongs to somebody else's collection.
- **`entryExists`** answers for it, which fixed a second fault found on the way: a deck dropped onto a
  language header had no parent as far as `nestParentOf` was concerned, so it was drawn **twice** — once
  under the language and once loose at the top of the list — with no way back out, the sheet's
  "Move out of…" row being offered on the same answer.

`containerHasChildren` learned it too, so the Colour row said "Every deck inside takes this colour" rather
than "This row takes this colour" — which on a language is simply true, the hue being passed down the
list's own build. **The Colour and Icon rows are gone from every sheet since Oct 2026** (on request: "in the
Active Collections long press menus, remove the following options. Icon. Color."); a colour or icon set before
is still stored and drawn, only the controls went. **Recall in full and Scheduling** apply
to every deck through Settings. Readers can reveal a card without entering an answer.

## The four allowance rows on a language, and the third level of the draw (Aug 2026, on request)

> "custom study, scheduling, daily limits, and skip should also be options on the language collections"

Putting the rows on the sheet was the small half. Making them **mean** something split the four in two,
along a line CLAUDE.md already draws: **an option cascades and a quantity does not.**

### Skip and Scheduling cascade, because they are policies

Two states mean the same thing nine levels down. `entrySkippedToday(id)` is now what every reader of "is
this sitting today out" goes through — the queue and the row alike, or a deck the queue will deal nothing
would go on showing a pile. Scheduling needed no plumbing at all: `sched`, `retention` and `fsrsParams`
are `DECK_OPT_INHERIT` keys and `entryChain` already reaches a deck's language, so choosing FSRS on the
language really does put every deck of it on FSRS.

### Daily limits and Custom study CAP, because a quantity cascaded multiplies

"A LIMIT handed down to nine levels becomes nine times itself" is the exact bug the per-deck allowances
were built to fix, so a container cannot hand a figure down — it can only slice what its members hand up.
That is what the pooled review already does one level further on, so **the draw is three levels deep**:
each entry fills its language's bucket at its own allowance, the language slices that bucket, and the
review slices what all the buckets pooled. A deck belonging to no language buckets under `""` and is never
sliced there, which is every curated deck and every deck of the reader's own.

`seen` stays global across the buckets, so a card claimed by one deck cannot be dealt twice. A card a
language's cap then drops is out of the session — which it would be anyway, the only decks it can sit in
also being that language's.

### The default is the SUM of its members, and that is the load-bearing choice

The review's default is the **widest** allowance any added deck offers, on the reasoning that a pooled
view should impose no figure none of the things it pools agreed to. A language's is the **sum** — chosen
so the cap is arithmetically incapable of changing anything until the reader sets one: an untouched
container slices at exactly the number its decks supplied. It is also the honest answer to the question
the sheet asks, which is how many new cards a day this language currently offers. The suite asserts it as
the language row's own pile against the sum of its decks' piles (10 against 5 + 5), because a wrong
default and a cascade would each show those two disagreeing.

A **pending** deck counts towards the sum, and it was excluded for an hour on the reasoning that a deck
not on this device supplies no cards. That is true, and it is about the wrong thing: these figures are an
**allowance** — a policy the reader sets and reads back — not a forecast of today. Excluded, a language
whose decks have not been downloaded yet reads "0 new/day", which looks exactly like a cap somebody set to
zero; and the figure would then change on its own the moment a file landed, so what a reader saw yesterday
would differ from today's for nothing they did. Counting them costs nothing: a cap only ever removes, and
a cap looser than the supply is a no-op. What says a language can deal nothing today is its **row**, whose
piles read 0, and the "not on this device" line on each deck under it.

It was caught by looking at the sheet rather than by any assertion, which is the case for the golden rule
about verifying visual work on the page: every suite was green with the exclusion in, because no fixture
had a language whose decks were all pending.

### Custom study is the cap run backwards, and it is spread rather than repeated

A cap only ever removes, so raising the language's own figure alone raises a ceiling nothing can reach:
the decks are already holding their own allowances. The bump therefore has to reach the supply as well —
the same two-sided move `bumpDeckExtra` already makes for a deck, which bumps the deck and the pooled
review above it.

It is **spread across the members, not given to each of them.** Both deliver the number asked for, since
the container's own bump fixes the total either way — but handing every deck the whole N leaves three rows
each promising five more cards where five more will be dealt between them, and a row that overstates what
it holds is the thing this list is written to avoid. Spreading costs only the case where one deck has run
out of unseen cards, and there the shortfall is true. Asking for **fewer** moves the cap alone: the
members have nothing to give back, and taking the amount off each of them would remove it several times
over.

### A group gets none of the four, and that is not an oversight

The two containers are not alike. A group is an arrangement the reader dragged together, holding decks
from anywhere, so a figure on it would cap several collections at once from a row that names none of them.
A language is a real body of work with its own decks, its own progress bar and its own place on the
Collections page, and "five new Spanish cards a day" is a sentence about it.

### What a language's limit deliberately does NOT do to its decks' rows

Nothing. A cap belongs to the container and cannot be attributed to any one row beneath it, and a deck's
row has always stated what that DECK still holds for today — the same rule that already lets the rows
under a cleared banner show "2 new" and "3 new". **Skip is the exception**, and consistently so: it is a
policy, it cascades, and a row it reaches will genuinely be dealt nothing.


---

# The daily study's rules in full, moved out of `CLAUDE.md` (2026-09-11)

**READ BEFORE TOUCHING THE REVIEW OR A DECK'S OPTIONS.** The operational account as it stood in
`CLAUDE.md` until it was moved here verbatim: the bug reports behind the learn-ahead tail step and its
two halves, the ad-blocker class-name fault in full, the language container's three-level draw, the
synthesised language header and the four helpers that were each silent in their own way, and the deck
editor's live-with-undo decision. The RULES stay in `CLAUDE.md`, in their imperative form.

· **`deckLimits(id)` → `{ newPerDay, maxReviews, newIgnoresReview }`**, stored in **`S.deckOpts`** keyed by
the same entry id as `S.active` and written only for decks the reader has actually changed;
`DECK_MAX_REVIEWS` (50) and `S.settings.newPerDay` (5) / `maxReviewsPerDay` are the DEFAULTS behind them,
set in the Daily limits sheet's **All decks** tab. `S.deckDay` holds TODAY only and resets in place.
· **EVERY COUNT IS DERIVED, NEVER TALLIED** (`deckDoneToday`): `grade()` writes `c.first`, the day a card
was introduced, and every per-deck new count is read back off it — which is what makes the figures right
for a deck outside the review, right after an undo, and right for a card in two decks at once.
· **A CARD ON A LEARNING STEP IS ALWAYS REACHABLE** (`learnAheadIds` / `scopeAllIds`; Aug 2026, on a
bug report that a deck row showed a red count and then said the day was finished). `entryPiles` and
`pileCounts` count a learning card from the moment it is failed until it graduates, and every
queue-builder selected on `isDueNow` — both right, and contradicting each other for the nine minutes
the step lasts. **The fix is NOT to drop the timer**: the requeue already puts a failed card at the
back of the queue WITHIN a session, and across sessions the delay is the whole of what a step is. So
the queue learns ahead instead, Anki's `collapseTime` answer — **ONE TAIL STEP in `buildSession`
rather than a fix in each of its six branches**. **It carries no window, unlike `SCHED_AHEAD_MS`**,
which bounds the in-session requeue: a bound here would put the disagreement back the day a step ran
longer than it. Guarded by `test-review-decks.js` section 21, which asserts the two AGREE rather than
any figure.
· **…AND IT IS APPENDED, NEVER SUBSTITUTED** (Sep 2026, on a second report: "sometimes when i complete
a study session of cards, i go back to the home page and find the deck i was studying still has a red
number and cards left to study"). It fired only on an EMPTY queue, which closed the half of the first
report where the row's red count OPENED a completion screen and left the other half standing: a card
already on a learning step when the session is BUILT is in none of the six branches, so a deck
offering four new cards and one learning card dealt the four, said "Session complete" and left the
red 1 exactly where it was. Measured on a five-card deck, the row read `4 1 0` before the session and
`0 1 0` after. **They go at the END of the queue**, so every ordering promise the branches made is
kept and the reader meets the day's real work before a step that has not come round — which is what
the in-session requeue already does with a card failed a moment ago — and they are PUSHED rather than
concatenated, since the queue carries `_sd` / `_ud` / `_unseen` as properties a new array would drop.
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
`buildSession` and on the "Study N ahead" pile; Sep 2026, on request, "unless they are the last two cards
left"; widened Oct 2026, on request). **Since Oct 2026** a later side closer than a third of the session
(`sibGap`: 2–10 cards) to the side before it moves to a RANDOM place at least that far on, a side already far
enough away stays put, and **a paired deck is no longer exempt** — "both directions together" decides which
words the day brings, this decides how far apart their sides arrive; on a paired deck a NEW word's sides
also trade places half the time, so the direction asked first is random (an unpaired deck keeps forward
first). `test-learning.js` §2b and `test-deck-ux.js` §8 guard it. The paragraph below is the Sep 2026 form. A vocabulary note
studied both ways is two cards with two schedules, and every branch orders by deck, pile and
difficulty without asking which NOTE a card came from — so a word could be asked one way and then, on
the very next card, the other, with the answer still on screen. **It DEFERS rather than shuffles**: a
card that would follow its sibling is held back and the next non-sibling dealt first, so every
ordering promise the branches made is kept except at the one seam that had to move. It honoured
`deckPairNew` until Oct 2026 (no longer), and works **IN PLACE**, the queue carrying
`_sd` / `_ud` / `_unseen` as properties a copy would drop.
· **THREE ORDERS** (`DECK_ORDERS`): Ordered, Random, By difficulty, per entry with a global default,
reached by a CYCLER on the deck's long-press sheet. **`studyOrder` deals a multi-subdeck entry
round-robin, each subdeck a day behind the last**, so a two-way deck asks the reverse the NEXT day rather
than a second later.
· **THE ROW IS ONE LINE, WEARS ITS COLLECTION'S HUE, AND IS DRAGGED INTO THE READER'S OWN ORDER**
(`S.deckOrder`, per level, keyed by parent). Holding it opens the sheet — Custom study, Daily limits,
Scheduling, Skip today, Colour, Icon, Remove. **NEVER NAME A CLASS `ad-…`**: `.ad-body` and `.ad-title`
are real ad class names, so EasyList hid the deck's NAME for every reader with an ad blocker; the prefix
is `dk-` and `adBaitCheck()` in `test-layout.js` is a static guard against it.
· **THE READER'S OWN CONTAINERS** (`S.deckGroups` / `S.deckNest`): a group holds decks dragged into it,
folds, can be renamed and coloured, and studies everything under it. **A container counts what is drawn
UNDER it**, so a collection that has lost two decks to a group stops claiming their cards. **⚠ No new
group can be MADE** — the control was removed on request; everything a reader who already has one needs
still works.
· **BOTH DIRECTIONS TOGETHER IS ON BY DEFAULT ON A LANGUAGE DECK, AND ITS ROW SHOWS BEFORE THE FILE
ARRIVES** (`entryCatalogPairs` / `entryHasSiblings` / `deckPairNew`; Sep 2026, on a bug report — "the
Spanish collection doesn't have a 'Both directions together' option" — and on request, "in all language
collections, this option should be on by default"). Three things, and the first is the fault.
**THE ROW VANISHED ON A DECK THAT HAD BEEN ADDED AND NOT YET DOWNLOADED.** Add and Download are two
presses, so an added deck holds no cards on this device — `entryCardIds` is empty, so `entryHasSiblings`
was false, so both sibling switches were left off the deck's sheet AND off its language's. A row that is
not drawn looks exactly like a feature that is not offered rather than one waiting on a file.
**THE CATALOGUE ALREADY KNEW.** A `lang-decks.js` row carrying more cards than notes is a deck whose
words are studied both ways — the same fact its subtitle prints on the shelf — so `entryCatalogPairs`
answers from there and needs no file. It is also what the default reads.
**AND `deckPairNew` NOW ANSWERS FOR A LANGUAGE CONTAINER.** It returned false for one whatever was
stored, so the row on a language's own sheet rendered permanently OFF and could be switched on but never
off again. Nothing migrates and nothing is written: the default is what an UNSET option now MEANS, so a
reader who has turned it off keeps it off, and a curated deck is untouched — `entryCatalogPairs` answers
for the Languages shelf alone.
· **A LANGUAGE CAPS ITS DECKS; IT DOES NOT CASCADE TO THEM** (`langCtxLimits` / `langCtxOf` /
`entrySkippedToday` / the buckets in `reviewQueue`; Aug 2026, on request: "custom study, scheduling,
daily limits, and skip should also be options on the language collections"). **THE DRAW IS THREE
LEVELS DEEP NOW** — the deck, then its language, then the pooled review — because a QUANTITY handed
down to nine decks is nine times itself, which is the exact bug the per-deck allowances were built to
fix, so a container can only ever slice what its members hand up. **Its default is the SUM of its
members'** (the review's is the WIDEST, because the review is meant to cap a whole day and a language
is not), which makes an untouched container arithmetically incapable of changing what is dealt. **A
PENDING deck counts towards that sum** — these are an ALLOWANCE the reader sets and reads back, not a
forecast of today, and excluding one made a language whose decks are not downloaded read "0 new/day"
and then change on its own when a file landed. **Custom study is the cap run backwards and
needs the supply raised too** — spread across the members rather than given to each, or three rows
each promise five more where five will come. **SKIP AND SCHEDULING ARE POLICIES AND DO CASCADE**: two
states mean the same thing nine levels down, so `entrySkippedToday` is what every reader of "is this
sitting today out" goes through, and `sched`/`retention`/`fsrsParams` were already reaching a deck's
language through `entryChain`. **A GROUP still gets none of the four**, deliberately: it is an
arrangement holding decks from anywhere, so a figure on it would cap several collections at once from
a row that names none of them.
· **A LANGUAGE'S HEADER IS A SYNTHESISED CONTAINER, AND IT IS STUDIED AND REMOVED LIKE ANY OTHER**
(`langCtxId`, `.dk-langhead`, `data-langhead`; Aug 2026, on a bug report that holding one opened
nothing, and Sep 2026, on one that it could be neither studied nor removed). It carried no
`data-review` — the reasoning being that it deals no cards — so neither of the home page's two
hold-menu walks reached it, and a row that answers a hold with nothing looks exactly like a row that
was never meant to. The first fix made it a real `role="button"` with a tab stop whose ONE action, tap
and hold alike, was the sheet. **That reasoning was wrong twice and the second report is what showed
it**: `entryCardIds` unions its members, which is what draws its three coloured pile counts and its
progress bar, so the row DOES claim cards — and a row that claims cards and refuses to deal them is
the only one on the list that does. It carries `data-review` now, so the generic walk gives it the
TAP-studies / HOLD-opens-the-options pair every other container row has, and its own walk is retired
(two walks on one row would open the sheet twice). **It studies as a GROUP, not as a deck**
(`entryScope`): both are containers with no cards of their own and their own allowances, order and
skip, which is exactly `buildSession`'s group branch, where the deck branch would look a synthesised
id up in `NODE_BY_ID` and find nothing. **AND THE EDIT MODE'S CROSS REACHES IT**: it was skipped there
because it is not itself in `S.active`, but `removeActive` has always known what removing one means —
take out the decks gathered under it and free anything dragged in — and its own sheet has carried
Remove all along, so the mode simply had a hole in it. **It takes the GROUP's shape of the sheet** — the cascading session settings, a name, a
colour and an icon, never the daily allowances, which belong to something the review iterates — and its
last row is Remove, a language not being something that can be taken apart. **Four helpers know about
it and each was silent in its own way**: `entryChain` (or a switch is stored where nothing reads it),
`entryInfo` (or the sheet is headed `langctx:spanish`), `removeActive` (the container is not in
`S.active`, so the ordinary path removes nothing) and `entryExists` (without which a deck dropped on the
header is drawn twice, once under it and once loose). Guarded by `test-lang-decks.js` section 4.
· **ADDING A COLLECTION ADDS EVERY DECK INSIDE IT**, removing takes the node, its subtree AND its
ancestors, and `refreshAddButtons` re-reads every `+` on the page rather than the one pressed. **There is
no deck cap** — the Folio level used to be one, and it was the only thing a level decided.
· **THE HANDLES, THE CROSSES AND THE RENAMES LIVED IN AN EDITOR MODE — REMOVED Oct 2026, on request; see
the note at the head of "The editor mode" above** (`deckEditOn` /
`deckEditCheckpoint` / `deckEditBarHTML` / `setEntryTitle` / `.rv-editing`; Aug 2026, on request). The
grips used to sit at `.32` on every row at rest, which is six handles competing with six deck names;
they are `visibility:hidden` until an **Edit** button is pressed — hidden that
way rather than with `display:none`, so the column the row's padding reserves for them does not
collapse and re-open, and `visibility` rather than `opacity` alone because an invisible control that
still swallows the press meant for the row underneath is the worse failure of the two. Six things.
**IT IS LIVE, WITH AN UNDO STACK**, chosen by the reader when asked: every edit lands at once, exactly
as before the mode existed, and the stack is what makes that safe — a STAGED editor would mean
rendering the list from a working copy rather than from state, which is a rewrite of the list rather
than a mode over it. **THE SNAPSHOT IS OF FIVE FIELDS** (`DECK_EDIT_FIELDS`), taken BEFORE each edit,
`adminCheckpoint`'s shape and for its reason: a removal is lossy — a deck takes its subdeck rows, its
nesting and its place in the order with it — and none of that can be derived back out.
**THE THREE BUTTONS ARE Undo / Revert / Done, NOT save/exit/undo as asked**: in a live editor "save"
and "exit" are the same button pressed twice, so Revert is the one that puts everything back and Done
is the one that just closes. **A RENAME WORKS ON EVERY ROW** — `groupTitle` has always read
`S.deckGroups[id].title` and fallen through to the node's own title, so one override field already
served the whole list, and it rides in the record the colour and icon are in, so it syncs and survives
a reset with no schema of its own; `data-shipname` on every row is what lets `setEntryTitle` tell a
real rename from the reader typing the existing name back, which CLEARS the override rather than
storing a copy of it. **THE BUTTON IS AT THE BANNER'S TOP RIGHT** (`.rv-topacts`, Aug 2026, on request:
"move the active decks edit button and study timer to the top right of the Daily Study banner …
vertically centered to the Daily Study title" — and then, the same day, "move the timer back to where
it was before", so the corner holds the button alone and `.rv-foot` still holds the timer). It is a
SIBLING of the banner rather than a child of it, and that is forced: the banner is a `<button>`, so a
real `<button>` inside it is hoisted straight back out by the parser — the row is laid over the corner
with `pointer-events:none` and `auto` on its children, which keeps the rest of the banner one big
pressable tile. The vertical centring is the title's own line box (the banner's padding for `top`, the
title's font-size for the row's `height`), so it follows the text-size setting with no second set of
numbers; the title's `padding-right` is the reservation that keeps the two apart and MUST be kept in
step with the row's width; and the row steps aside for the completion mark, which is in the same
corner. **It is DRAWN WHENEVER THERE ARE DECKS**, never only when the timer has something to say,
which would have hidden the Edit button every morning — **and it survives the list emptying while the
mode is open**, the one state that would otherwise strand a reader with no Revert to get the last deck
back. **AND IT IS A MODE, NOT A SETTING**: module-level, so it survives a repaint and resets on reload.


---

# XP, levels and the deck row, moved out of `CLAUDE.md` (2026-09-11)

**READ BEFORE CHANGING `XP_PER_LEVEL`, THE BANNER'S BAR OR A DECK ROW'S LAYOUT.** The account as it
stood in `CLAUDE.md` until it was moved here verbatim: why the step was raised and how it and the daily
allowance came apart, what the collection levels and their numerals were, the deck row's two-line past
and the measurements that made it one line, and the ad-blocker class-name fault in full. The RULES stay
in `CLAUDE.md`.

- **XP / levels** (`levelFromXP` / `xpBarMarkup` / `levelBadgeMarkup` in app.js): **XP = the number of distinct cards
studied** (derived from `S.cards`; no separate persistence). Each level costs **`XP_PER_LEVEL × level`** more cards,
and **`XP_PER_LEVEL` is 5** (bar starts at 0/5, then 0/10, 0/15, …). It was 3 until Aug 2026 and was raised on
request, because the daily allowance defaults to FIVE new cards: at a step of three a level turned over in the
middle of an ordinary day's work, which made the badge mean nothing. **Keep the step and the default allowance in
step** — the number is a constant precisely so the two can be read against each other, and the two had come
APART: this paragraph said the allowance was five from the day the step was raised and
`defaultState().settings.newPerDay` said 3 until Aug 2026, when it was set to 5 on request. Nothing migrates
there either — the key has been in that object since the beginning, so every existing save carries its reader's
own figure and only a first-time visitor meets the new one. Nothing migrates for the level: XP is
derived from `S.cards` on every read, so an existing reader's level simply recomputes on the new curve (roughly
×0.77 of the old level number at the same card count). Guarded by `test-card-types.js`, which slices `levelFromXP`
out of app.js and walks every threshold through level 13.
**THERE IS EXACTLY ONE LEVEL NOW, AND IT IS FOLIO'S** (`folioXP` = `Object.keys(S.cards).length`), shown on the
**home Daily-study banner**. Collections had their own (distinct cards studied within them) and it was removed on
request in Aug 2026, along with the per-script numerals that counted it — `COLLECTION_NUMERALS`, `numeralIn` and
the five numeral functions (`cnNumeral` / `romanNumeral` / `greekNumeral` / `devanagariNumeral` / `cyrillicNumeral`)
are **deleted**, as are their `.level-badge.zh` / `.num-*` rules. A collection banner carries a **subject icon**
and a **studied/total bar** instead — see the collection-icon bullet under "How the app is wired". *(The
`COLLECTION_NUMERALS` paragraphs in `docs/*-card-plan.md` are historical from that date: read them as a record of
what each collection would have counted in, not as something to wire up.)*
**What a level buys is an ARTEFACT CHEST** — see THE RELIQUARY. It used to cap how many decks the daily review
would hold, which is the opposite of a reward, and that cap is gone.
**`levelBadgeMarkup` AND `.level-badge` / `.lb-num` / `.lb-lbl` ARE GONE**, and that is a second removal
finishing a first: the home banner gave its own big numeral up earlier in Aug 2026 on request (see the
`pileBadgeMarkup` note in `PAGES.home`), which left the badge rendering only on collection banners — so when
those lost their levels, nothing was calling it at all. The level is still spelled out **in words** by the
banner's xp bar, which **runs in gold** (`.banner .xp-fill` + `.xp-lvl`): the Library's bars take each
collection's hue and the account's are indigo, so one indigo bar read as another. Its "Level N" label is a
DEEPER gold than the fill — `#C39A2E` on the card is only 3.6:1, too thin for 10px text. The earned
`.done`/`.won` fills override both with their own on-fill colour, since gold on gold reads as nothing.
**The Daily-review list got one back** in July 2026, on request: each added row carries an `X/X studied` bar
(`adProg` in `PAGES.home` → `.prog.dk-prog`, animated by the existing `animateProgs`) where a blue `.dk-dot` used to
sit. (The bin at the right of each row went in Aug 2026 — Remove moved into the row's long-press options sheet;
see `docs/daily-study.md`.) The dot and the ancestor rows' hollow `.dk-branch` went together — the branch existed only to line the two up,
and alone it would have pushed every parent title 21px right of the deck beneath it; the `data-depth` indent carries
the hierarchy. The bar's label also replaced the `.dk-count` "N cards" chip, which stated the same total twice.
**THE BAR UNDERLINES THE ROW AT EVERY WIDTH** (Aug 2026, on request), where it was a bottom edge on a
phone and an inline track between the name and the figure above 640px — two rules answering one
question. The phone's answer is the better one and its reason holds everywhere: an underline costs the
line no width, where an inline track's length is paid for out of the deck's NAME, the one part of the
row with no shorter form. The media query is gone and the base rule is the phone's; the row is still
`position:relative; overflow:hidden`, which is what clips the track to the last row's rounded corners.
**AND THE FOLD SURVIVES A RELOAD** (`adFoldMap` / `adFoldSet`, `localStorage["folio_ad_open_v1"]`, same
request): only an EXPLICIT choice is stored, so a row nobody has touched still takes its seeded default,
exactly as a card type's disclosure works.
**A FINISHED COLLECTION GOES GOLD** — `deckProgMarkup` and `adProg` both write `prog-done` on the BAR
when studied ≥ total > 0, and the stylesheet takes the NAME from there with `:has()`, so the two halves
cannot come apart and every surface drawing one of those bars is covered without a rule apiece.
**The row is ONE horizontal line** (Aug 2026, on request): piles · name · figure · bin, all centred on the same
level, with the row's vertical padding down to 10px. It was two lines — the title on top and the bar indented
under it — which left a band of empty card either side of a short deck name. Two things had to give for five
things to share a 390px screen. **Below 640px the bar leaves the line and becomes the row's own bottom edge**
(`.dk-prog .track` absolutely positioned along it; the row is `position:relative; overflow:hidden` so the last
row's rounded corners clip it), an underline costing no width at all — measured, the label alone is ~88px and
the name needs ~100, so an inline track of any useful length can only be paid for by cutting the deck's name.
**Above the breakpoint it stays in the line**, stretched between the name and the figure, which is what fills
the middle of a wide row; the phone block must therefore sit BELOW those rules, a media query adding no
specificity. And the label was shortened to **`X/X studied`** (its `I18N_RULES` pattern moved with it in all nine
languages, the old one retired). The `data-depth` indent went with them, from `22 + depth*21` to
`16 + depth*16`. The name is the only thing that ellipsises, since it is the only part of the row with a
shorter form.
**NEVER NAME A CLASS `ad-…`, AND THIS WHOLE ROW WAS RENAMED `ad-` → `dk-` BECAUSE OF IT** (Aug 2026, on a
bug report: "on desktop, the active decks don't display their names"). The row's parts were named for the
ACTIVE DECK they belong to — and `.ad-body` and `.ad-title` are also real advertisement class names, so
**EasyList and its relatives carry generic cosmetic filters for them**: on any reader with an ad blocker
the deck's NAME and the bar beside it were `display:none`, leaving a row of bare numbers with the chevron
slid left against them. An ad blocker injects those rules as an **origin-level user stylesheet**, so no
specificity, no `!important` and no inline style can outrank one — renaming is the only fix. Three things
are worth carrying. **It is the quietest failure shape this file records**: the markup was perfect (the
name is right there in `innerHTML`), nothing threw, every other page was untouched — the Collections page
renders the same titles through `nodeTitle` and uses no `ad-` names — and it could not be reproduced at
any width, font size, theme or state, because **Playwright runs no extensions**. It was settled only by
reading `getComputedStyle` off the reader's own machine. **The blocker took `.ad-body` and `.ad-title` and
left `.ad-counts`, `.ad-grip` and `.ad-chev` alone**, which is why the whole prefix went rather than the
two that were caught: being in the lists is a matter of which names real ad markup happens to use, and the
next list update is not something to find out about from a bug report. `ads-`, `advert…`, `sponsor…`,
`promo…` and `banner-ad` are the same trap. **It has fired since**: the Aug 2026 pending-deck row was written
`.ad-pending`, for the ACTIVE DECK it belongs to, and is `.dk-pending`. **The guard is a STATIC check** — `adBaitCheck()` at the top of
`.claude/test-layout.js` scans the stylesheet's selectors and every `class="…"` in `app.js`/`index.html`
and fails the build on one — because a browser test cannot see this at all; and the row's own assertion
now measures that the name is **drawn** (text, width, and a `.dk-body` that has not collapsed), the old
"not cut off" test having passed on a hidden title, whose `scrollWidth` and `clientWidth` are both 0.
Each collection's PROGRESS is also listed on the **profile** (`renderCollectionLevels` in
`acctSelfView` — the name is historical; the section is headed "Collection progress" and shows an icon and a
studied/total bar; since Nov 2026 only collections with a card studied, the rest behind a fold). `grade()` calls `announceLevelUps()` on a freshly-studied card, which grants a chest and
**opens the chest overlay** — that overlay IS the level-up celebration now, so `congratsPopup` is no longer
raised behind it (two overlays for one event). `congratsPopup(items)` (a `.levelup-pop` overlay modelled on
`inlineModal`) survives for anything else that wants it and is **dismissed by clicking anywhere on screen**
(or Esc/Enter) — the click-to-close listener is wired a tick later (`setTimeout 0`) so the click that spawned
it doesn't instantly dismiss it.
**`render()` closes it too** (`closeCongrats`, beside `closeImageViewer`, Aug 2026). Dismiss-on-any-click made
it look as though it could not outlive its page — clicking a nav tab takes it away — but a back/forward, a
deep link and any programmatic hash change move the route without a click, and it then sat over whatever
rendered next. It lives on `document.body`, so like every other overlay there it is `render()`'s to clear.
Clicking a **deck row in the home Daily-review list** starts a study session scoped to just that deck
(`data-review` → `route("study",{scope:{type:"deck",id}})`). On the **Library page, clicking a collection's body studies its
whole subtree** (`wireExpander`'s optional `rowClick` → `route("study",{scope:{type:"deck",id}})`, since a collection is in
`NODE_BY_ID` and `subtreeCardIds` covers it); its **chevron still expands/collapses** the decks within (the chevron's
`stopPropagation` keeps it from also studying). A coming-soon / empty collection falls back to toggling.

## A deck finished for the day (Sep 2026, on request)

> "When an active deck has been completed for the day, (i.e. no new/review cards remaining), it should turn
> green and have a checkmark in the right of the deck background, in the same way as a completed minigame,
> and gold if the review cards were completed perfectly."

So this is `.game-tile.done` / `.game-tile.won` transposed onto a row, and the tile's own block in
`styles.css` is the thing to read before changing it. What is worth writing down is the four decisions the
transposition forced, and the one fault it produced while it was being written.

**What "done" is.** The reader's own words define it — no new or review cards remaining — so the test is
`entryPiles(entryId)` returning three zeroes, which is the function that DRAWS the three counts sitting at
the left of the same row. Taking it from anywhere else would let the mark and the numbers beside it
disagree, which on this list is the one thing they must never do. Two states are deliberately excluded.
A **skipped** deck already returns three zeroes (`entrySkippedToday`), and green there would tell a reader
they had finished work they have only put off. A row claiming **no cards at all** is not green either: it
has completed nothing. Everything else that reads 0/0/0 goes green, including a deck that simply has
nothing due today and was never opened — which is the row saying *there is nothing here for you now*, and
is what a reader reads a list of decks to find out.

**What "perfectly" is, and why it is the banner's reading rather than a narrower one.** The request says
"the review cards"; the rule shipped counts every card's FIRST attempt today, new and review alike. That is
`reviewDayRec()`'s own reading, and the review banner sits *directly above* these rows turning gold on
exactly that test — so a row measuring something else would be a second answer to the same question on one
screen. It is measured per deck out of `S.revlog`, the only record that says which cards were answered:
two Sets (answered, missed) are built ONCE for the whole list rather than per row, and built BACKWARDS from
the end so the walk stops at the first row that is not today's. Walking backwards also means the last thing
written for a card is its EARLIEST row today, which is the first attempt — the only one that can decide
"right first try".

**Known limit, stated rather than papered over.** `revlog` is not in the synced progress blob (it has a
table of its own, precisely so it can grow per review), so a deck finished perfectly on a phone shows
**green** rather than gold on a laptop that has not pulled the log. That is an understatement rather than a
false claim, which is the right way round for a flourish.

**The specificity fault, which is the one to remember.** `--dk-accent` is `--gt-accent`'s lesson word for
word: the row's hue arrives INLINE as `--coll-bg`, an inline declaration beats any selector without
`!important`, so `.dk-done` cannot re-set the hue and sets a second property instead that the wash, the
left bar, the hover wash and the tick all read. What the tile did not have to deal with is that a **group
header and a language header declare a fallback hue of their own** — `#5AA9DC` rather than the deck row's
`#9A6634` — at the same *two* classes, further down the file. On source order alone that declaration wins,
so the first build painted a finished collection in its collection's red with a gold tick over it and a
gold left bar: half the treatment, and it looks like a rendering bug rather than a cascade one. The fix is
`.prog-done`'s own: outrank on selector COUNT rather than on position, hence `.active-decks
.active-deck.dk-done`. `test-layout.js` asserts the row's left bar is in the state's colour for this
reason, and that assertion is what caught it.

**Three smaller decisions.** The **bar is not touched**: `.prog-done` already turns a row's bar and its
title gold and means something else entirely — every card in this deck studied, ever, against this deck
*today* — so the two are kept on different parts of the row and a reader can hold both at once. The
**subject icon keeps the collection's hue**, where the tile's corner glyph is `display:none` once played:
that glyph names a game whose name is written underneath it, while a row's mark names WHICH collection the
deck belongs to, and is the reader's own where they have set one. And the **tick's height is arithmetic
rather than taste** — the polyline runs y 6→17 of a 24 viewBox, so its ink is the middle 46% of a square
box; at 152% of the shortest row kind (a group header, 7px padding, 41px against a deck row's 47px) that
is a 29px tick on the line, with nothing but empty space spilling into `overflow:hidden`. Raising it starts cutting the top-right arm
off on that row and nowhere else.

**A container and its children can disagree, and that is the existing design.** Every level has an
allowance of its own, so a collection whose day is spent reads 0/0/0 over a subdeck still offering its own
share — which is what the counts have said since the per-deck limits shipped. This only paints it. Expect
a green collection header above a red subdeck row, and do not "fix" it here: the fix, if one is ever
wanted, is a decision about what a container's allowance means.
