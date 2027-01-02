# The nine daily minigames

**Read this before adding a game, changing a pool, or touching `gameCardIdSet` / `markGamePlayed`.**

`CLAUDE.md`'s "How the app is wired" carries the operational summary: the nine games, the six places a
new one has to be wired, the one-play-a-day gate, the pool filters and which suites guard them. This
file carries the rest — why each game is built the way it is, the several generators that were flawless
on the day they were written and degenerate on a date nobody tried, and the pools that quietly starved.

The five bullets below are as they stood in CLAUDE.md, verbatim.

- **Home minigames** (game-grid tiles → `PAGES.*`). **Four of the nine are fed by the cards and all four draw
  through `gameCardIdSet()`, not `availableCardIdSet()`** — the well-known terms only, at or below
  `GAME_MAX_DIFFICULTY`; see the card-difficulty bullet above, and reach for that function rather than the
  wider one when adding a tenth game. **What year? left the cards entirely in Aug 2026** and has its own
  event pool in `whatyear.js`; True or False, Who said it and Find it never used them. The games:
  **Multiple Choice** (`PAGES.challenge`, formerly "Daily Challenge" — the
  rival bots + timer were removed; it's now a plain 5-question quiz whose 3 wrong options are the cards most AKIN
  to the answer, by `cardKinship` — see the card-tags bullet below. **It always asks a card's FIRST phrasing**
  (`firstQ` in `buildChallengeQuestions`, Aug 2026, on request): a card carries three ways of asking the same
  thing and the study page deals one at random, which is right there and wrong here, where the round is
  answered from four options rather than from recall — so the phrasing has to be the one written to stand on
  its own, and `question` is that one while the extras are angles on it. It also makes the day's quiz
  reproducible, which the results summary and the score both read better for. `firstQ` CUTS the pool rather
  than pinning an index, the study page's own move for a deck with question variety off), **Timeline** (`chrono` — **the FIRST "Check order" of the day is the answer that counts**, Aug 2026, on
  request: checking used to record the BEST of any number of tries, and since a check reveals every event's
  date a reader could check once, read the years off the rows and reorder to a perfect score every day. Later
  checks still mark the rows and show the dates — the puzzle stays usable for learning the order — they just
  no longer rewrite the score, and the result says so.
  **It is the one game with a SECOND pool filter** (`card.undatable`, Aug 2026, on a bug report): it is
  also the only one that asks WHEN rather than what, so a term that does not happen at a time — `human
  evolution`, `Tiber`, `Ice age` — is kept out of it and out of nothing else. See "SOME TERMS DO NOT
  HAPPEN AT A TIME" above.
  **An admin sets that flag from the game itself** (Oct 2026, on request): each row carries Remove / Restore
  (`chronoAdminBtn`), writing the same `undatable` delta as the editor's "no single date" box; today's rows
  stay put, struck through, and the day's five are redrawn from the smaller pool on the next visit.
  **Its DRAG was rewritten in Aug 2026, on a report that it felt unpleasant** (`setupChronoDrag`). The old
  one called `insertBefore` on every `pointermove` and did nothing else, so the row being dragged never
  went anywhere under the finger — it was re-inserted at the new index and appeared there — and every other
  row CUT to its new place, a reorder being a reflow. The two are now held apart: the dragged row is moved
  by **transform** and follows the pointer exactly, and its siblings are reordered in the DOM and then
  **FLIPped** around it. Four things are load-bearing. The row **stays in the flow** — never absolutely
  positioned, no placeholder — so the list's height never changes, the DOM order is the answer at every
  instant, and an interrupted drag cannot leave the puzzle in a state the reader did not choose. Reordering
  moves the dragged row's own layout slot out from under it, so its transform is **recomputed against the
  new layout on every reorder** (`pinToPointer`), or it jumps by exactly one row's height at the moment it
  swaps. The target index is measured against the siblings' **LAYOUT** positions (`chronoLayoutTop`), never
  their painted ones — a sibling mid-FLIP is painted somewhere it is not, and reading that makes the list
  flicker between two orders. And `.chrono-item.dragging` must NOT set `transform` (the JS owns it) or a
  `transition` on it (the row would lag the finger by its own duration); it lifts with shadow and z-index
  instead. The ‹ › arrows FLIP the same way, or they would be the one remaining way to reorder with a cut),
  **True or False** (`truefalse`),
  **Who said it?** (`whosaid`, from `quotes.js`), **Find it** (`findit`, renamed from "Find it on the map" Aug 2026 on request — see `docs/atlas.md`
  below; 5 date-seeded locate-on-the-globe rounds, score = first-try finds), **Common Thread**
  (`thread` — see its own bullet below), and the three added on 2026-08-09 on request — **Crossword**
  (`crossword`), **Picture round** (`picture`) and **What year?** (`whatyear`), each with a bullet of its
  own below. The rival-bot race is **gone, not merely unreachable**: `drawRace`
  and the podium had already been deleted, and `BOTS` plus the write-only `S.daily.podiums` field followed on
  2026-08-08 (nothing read either; `S.daily.wins` stays, since the Victor/Champion badges read it).
  Each of the 9 games records a per-day result in `S.games[key] = { date, played, won }` (`markGamePlayed(key, won)` at each
  game's end; `won` = a perfect run, or `solved` for Timeline).
  **A NEW GAME IS WIRED IN SIX PLACES AND FIVE OF THEM FAIL SILENTLY**: `PAGES.<key>`, the `valid` route
  list (a deep link that is not there simply goes home), `PAGE_META` (a missing row inherits the HOME page's
  title into the browser tab and every link preview), `DAILY_GAMES` (a game on the grid but not in that list
  is one the Clean Sweep badge and the daily chest claim without measuring), `GAME_NAMES` + `GAME_SET_WORD`
  (the played-today placard), and the tile plus its click handler in `PAGES.home`. `.claude/test-minigames.js`
  asserts all six, and asserts the sweep against **the tiles the home page actually paints** rather than
  against a list copied into the test, so a tenth game fails on the rule rather than on a stale copy of it.
  **ONE PLAY A DAY, AND THE GATE IS `gameLockedToday(root, key)`** (Aug 2026, on request). Every one of the
  nine is a DAILY game — its rounds are drawn once for today, its score is today's on the tile, the tile turns
  gold for a perfect run — and a **Play again** button under the results contradicted all of it: the set had
  been revealed answer by answer, so a second run was a run with the answers in hand, and the tile's figure
  came from whichever attempt went best. The three "Play again" buttons are gone, each results screen carries
  a `.tf-tomorrow` line saying when the next set arrives instead, and **each of the six `PAGES.*` calls the
  gate as its first act** — `challenge`, `truefalse`, `whosaid`, `chrono`, `thread`, and `findit`, where it
  goes in `PAGES.findit` rather than inside `PAGES.map` (that is the whole Atlas and knows nothing about
  daily games, and it is the only route into game mode). It renders an `emptyPlacard` naming today's score.
  **ITS MARK IS THE GAME'S OWN TILE ICON, NOT A HAN GLYPH** (Aug 2026, on a report: "the 'Played today'
  screen should not contain a Chinese character"). `GAME_NAMES` carried 选 / 真 / 言 / 序 / 紐 / 地 — the
  glyphs the game TILES wore back when Folio was a China deck, and which the tiles gave up for the
  line-drawn `ICON` marks when the site stopped being one. This placard kept its copy, and because it is
  what a reader meets EVERY day once they have played it was the last place on the site regularly showing
  a Chinese character to a reader of an English page — one that says nothing whatever about Timeline or
  Find it. **`ICON` therefore moved out of `PAGES.home` to module scope** rather than being copied: two
  tables of the same SVGs is how a tile and its placard come to disagree about which mark a game wears.
  `.placard .big` sizes an inline SVG to the same 54px square a character occupied and **thins the stroke
  from the tiles' 2 to 1.5** — at this size a 24-viewBox stroke of 2 draws 4.5px, which reads as a logo.
  The OTHER placards still carry Han glyphs (`emptyPlacard`'s "Coming soon" / "Not enough cards" branches
  inside the games); they are states a reader effectively never reaches, and they were deliberately left
  rather than swept up with this — say so if one is ever seen.
  **TWO GAMES HAD GROWN THEIR OWN LOCAL VERSION OF THIS RULE AND BOTH ARE NOW RETIRED**, which is the shape
  of a rule that wants stating once rather than six times: Timeline recorded the FIRST check and ignored
  later ones (it now takes ONE check — `.chrono-done` on the list stops the grips and the arrows, in JS as
  well as in CSS, and the check button is removed), and Find it called a same-day replay "practice" and
  recorded nothing (`gamePractice` is **deleted**, not left unreachable). **The cost is real and worth
  naming**: a reader can no longer re-read today's Timeline order or walk today's five places again. What is
  bought is that the figure on the tile is the answer they gave when they did not know the answers.
  Two smaller things went with it: the four "…try again" closing lines no longer invite a replay there
  isn't, and **`gameCapFirst`** capitalises Multiple Choice's options, its revealed answer and its summary
  (on request). That is DISPLAY only — `options`/`correct` are matched by identity elsewhere in the round —
  and it is `\p{L}`-anchored so a term opening on a numeral or a Han character is passed through rather than
  sliced through a surrogate pair. The study card makes the same move for the same reason and makes it in
  CSS (`.answer .val::first-letter`), which is not available to a text node inside a button.
  **TIMELINE'S ROWS TAKE IT TOO** (Aug 2026, on request): a row of that list is a heading naming the thing,
  not a word inside a sentence, and a good half of the deck's answers are common nouns stored lower-case.
  Applied at the one DISPLAY site (`.ci-name`) rather than in `chronoPool`, so the row is still tracked and
  compared by its card id and nothing downstream ever sees the capital.
  The home tile has **three daily states** (state classes set by
  `tile()`) — playing EARNS the colour: **unplayed** = a whisper of the tile's hue (a ~10% wash + hue-tinted title,
  theme colour only in the left bar, faint corner icon — `button.game-tile:not(.done):not(.won)`); **played today** (`done`, via
  `gamePlayedToday` — challenge/chrono still also derive it from `S.daily.lastPlayed` / `S.chrono.date`) = the tile FILLS with
  its theme colour (bright top-left → darkened far corner, dark icon, white text) + the green **✓ checkmark**; **perfect score
  today** (`won`, via `gameWonToday`) = a **shining gold** tile (`gt-gold-shine` sweeps a white band across the gold via
  animated `background-position`; icon/text darken; check stays). In **light mode** the filled (non-gold) tile skips the
  darkened far corner (`body:not(.night)` override). A played tile's tagline becomes **today's best score** ("4/5 correct!",
  chrono: "in order!") — `markGamePlayed(key, won, score, total)` stores `{s, n}` per day, `gameSub()` renders it. The
  Daily-review banner's CTA sits at the **bottom-left inside `.body`** (below the full-width xp bar), on mobile too. The **"Clean Sweep" achievement**
  (`sweep`, 🎯) unlocks when **every game on the grid is `won` on the same day** — nine of them since
  2026-08-09, `DAILY_GAMES` being the list and `allGamesWonToday` → `progStats().dailySweep` the test.
  **`won` IS A PERFECT SCORE, NOT A PLAY, AND THE BADGE'S OWN DESCRIPTION SAID OTHERWISE** until Aug 2026
  (on a report): `gameWonToday` documents `won` as a perfect run and `markGamePlayed(key, won, …)` is
  called with it, so the rule was always the stricter one — only the badge's `desc` and
  `maybeSweepChest`'s toast said "win". Both now say a perfect score, and **no scoring changed**. Check
  what a rule actually tests before changing it to match a description that misstates it. **The
  badge gets harder each time the grid grows, and that is deliberate**: it is the honest reading of "every
  game today", and the alternative is a sweep that means less every year. Nobody loses one they already
  hold, `checkAchievements` only ever adding. A perfect Multiple-choices run also increments `S.daily.wins`, which **revived
  the previously-dead `win1`/`win10` (Victor/Champion) badges** (`wins` was never written after the bot race was removed).
  `S.games` is in `defaultState()` (back-fills old saves) and `PROGRESS_FIELDS` (mirrors to the account).
  The grid is **3 × 3 since 2026-08-09**, Common Thread having taken the sixth slot earlier that month and
  the crossword, the picture round and What year? the last three; **`blankTile` survives unused** (a tenth
  game would leave a hole again) and reads "Coming soon / More games", having once been
  "Coming soon / —", which names nothing and looks like a tile that failed to load. Below 430px the
  tile type shrinks, or "Multiple Choice" breaks across two lines and its tagline across two more. The **Card-of-the-day tile carries the card's DECK** in its head
  row (`.cod-where` ← `cardLeaves(id)[0]` → `nodeWhere`) — the tile is a fixed height, so a short question left
  a band of nothing under it. Deliberately the deck and **not** the era: on a prehistory card the era is most
  of the answer.
- **COMMON THREAD — the sixth daily game, and the first built on the GLOSSARY** (`PAGES.thread` at `#thread`,
  the `PAGE: COMMON THREAD` block in app.js; Aug 2026, on request). Sixteen glossary terms in a 4×4 grid,
  four hidden groups of four, four mistakes to spare. It fills two gaps at once: the glossary is ~680 cited
  terms and was the largest curated body of content on the site that no game touched, and CATEGORISATION is
  the one study task the other five (recall, ordering, judgement, attribution, place) leave out.
  · **The puzzle is GENERATED from `GLOSSARY_TAGS`, so the game ships no content of its own** — and a tag set
    that groups well for the editor's filter bar does NOT automatically make a solvable puzzle. Three of the
    four rules exist because the naive version produced puzzles that cannot be solved while every group was,
    on the data, correct. **The broad tags cannot be groups** (`THREAD_BROAD` — `history` is on 427 terms and
    `place` on 314; a group indistinguishable from the rest of the grid is not a group). **One tag per family**
    (`THREAD_FAMILY`) — the first version paired an `africa` group with a `tanzania` one, which are disjoint
    tags and an unsolvable puzzle, because Laetoli is in Tanzania which is in Africa and nothing tells a
    solver which group wants it: **disjoint is not the same as distinguishable**, and only geography and
    period nest that way, which is why those are the two families declared. **A term may not be its own group
    label** (`Africa` inside `africa` gives the row away). **No two terms may share a word stem**
    (`threadStems`) — `Swabia` beside `Swabian Jura` reads as a pair whatever groups they are in.
  · **The disjointness is CHECKED, not assumed**: a term joins a group only if it carries none of the other
    three groups' tags, so all sixteen provably belong to exactly one group. Measured over 365 days before it
    shipped — **0 days fail to generate, 31 distinct group tags across the year, no duplicate or ambiguous
    term in any puzzle**. Re-run that sweep after a batch of glossary terms or a tag rename: the pool is
    derived, so new content silently changes what the game can build.
  · **A term needs ≥2 tags to enter the pool.** One with a single tag can be a red herring for nothing, and a
    grid of those is four obvious rows.
  · **…AND, SINCE AUG 2026 ON REQUEST, IT MUST BE A CARD'S ANSWER TERM RATED 1 OR 2** (`threadEasyKeys` —
    "it's currently too challenging"). The glossary is 836 terms and most of them are specialist, so a grid
    could ask a reader to group four words they had never met — which is a vocabulary test rather than a
    categorisation puzzle. `card.difficulty` is the rating that already exists for exactly this question and
    the pairing rule already gives every card's answer a term, so the pool is those answers resolved through
    `glossIndexFor("site")`'s **`byAnySurface`** (an answer is often the plural of its key) at or below
    `GAME_MAX_DIFFICULTY` — the same bar the other card-fed games draw under, read from the same constant.
    **THE RESTRICTION NEARLY BROKE THE GENERATOR AND THE FIX IS THE FINDING.** The pool falls from ~680 terms
    to ~90, so the four groups have far fewer tags to choose from: measured over 730 days, **271 of them
    produced no puzzle at all** — a blank page, silently, on more than a third of days. Two changes together
    took it to **0 blank days and 726 of 730 distinct grids**: `THREAD_GROUP_MIN`, the number of terms a tag
    needs before it can be a group, came down from 6 to **5** (measured at 6, 5 and 4 — 4 admits tags with no
    slack at all, and 5 is where the category count stops falling), and `dailyThreadPuzzle` **retries the
    seeded shuffle up to `THREAD_TRIES` (40) times** rather than giving up on the first arrangement that will
    not seat four disjoint groups. **A generator that works on a large pool can fail on a third of days when
    the pool is narrowed, and nothing on the page says so.** `test-minigames.js` guards the starved case on
    TODAY's grid (see its entry under Testing — and note that a 730-day sweep of this game is deliberately
    not committed, the resolution being the thing under test); the sweep quoted above was run against a
    browser page while the restriction was tuned, and is the check to repeat by hand after a change to the
    pool or a batch of glossary terms.
  · **Both the groups AND the grid order are date-seeded** (`hashStr`/`mulberry32`/`seededShuffle`, as the
    other games seed their rounds), so a reload cannot reshuffle a puzzle the reader is half way through.
    Shuffle is the reader's own control and is deliberately unseeded. The board saves its order, selection,
    solved groups and failed combinations. Changing the order of the four selected tiles costs no extra life.
    The fourth group has a reveal button. Finished groups link to the glossary and can show a sentence from it.
    `seatThread` checks whole groups against the previous week of generated boards, with a week of warm-up.
    If no board fits, the original seeded draw takes precedence over avoiding repeats.
  · **A solved term opens its glossary popup.** The reader has just been shown a word they may not know, and
    the definition is the point of playing on the glossary — which also means playing genuinely counts terms
    towards the account page's "Glossary terms opened" meter, since `openGlossWin` marks them seen.
  · **"One away"** is counted over the four submitted, so it can only ever report a genuine 3-of-4. Without it
    a wrong guess teaches nothing, which is most of the texture of a grouping puzzle.
  · `won` (the gold tile) is **solved with NO mistakes**; `score` is groups found, out of 4.
  · **A CATEGORY MUST DESCRIBE THE TERM, NOT MERELY TOUCH IT** (`THREAD_NARROWS` / `THREAD_DESCRIBES` and the
    Oct 2026 rows of `THREAD_NOT`; on request: "a term should only be in a category if that category describes
    the term specifically, and there is not just a relation. I.e. 'Feudalism' is not a law, but is in the Law
    category; Ancient Rome is in the culture category, but the term refers to much more than just a culture;
    the category Hominins is perfect"). Three rules, in `threadFits`: **a KIND is the term's first tag**, or
    its second only where the first is the kind it narrows (`person, ruler`; `place, city` — so Patrician,
    `people, institution`, leaves Institutions and Cao Wei, `state, dynasty`, leaves Dynasties); **a SUBJECT
    is a category only with a row in `THREAD_DESCRIBES`**, and then only for terms whose kind the subject
    describes (Laws takes a law, a treaty or a legal text, so Feudalism is out and the Napoleonic Code stays;
    a subject with no row — `society`, `islam`, `economy`, `homer` — is a relation, not a category); **a
    PLACE or PERIOD stays a category** with the relational members declared (Battle of Marathon is tagged
    `iran` for the side it was fought against). `culture` joined `THREAD_BROAD` by name. **Measured over the
    shipped pool (1,158 terms) and 730 days**: seatable categories 96 → 84, 0 blank days, 730 distinct grids.
    `test-minigames.js` asks `threadFits` the user's own questions against the shipped tags.
- **CROSSWORD — the seventh daily game, and the first whose CLUE IS A CARD'S OWN QUESTION** (`PAGES.crossword`
  at `#crossword`, the `PAGE: CROSSWORD` block in app.js; 2026-08-09, on request). Nine entries clued from
  the cards' answer terms. It needed no authored content at all, and that is the point of it: a Folio
  question is already a fill-in-the-blank clue with the answer taken out of the middle, so the crossword is
  the study deck read sideways — the same 28-word clue the study card asks, answered a letter at a time.
  · **FOUR RULES DECIDE WHAT MAY BE AN ENTRY, and three are about the ANSWER rather than the clue.**
    **ONE WORD ONLY** — a crossword entry is an unbroken run of letters, so `cist grave` and `control of
    fire` would have to be run together into CISTGRAVE and CONTROLOFFIRE, which a solver cannot enumerate
    and would not recognise as the term they studied. Measured over the shipped deck: **134 of the 381
    answers are single words of a usable length**, far more than a nine-word grid needs. **FOUR TO ELEVEN
    LETTERS** (under four there is nothing to cross; over eleven the grid outgrows a 390px phone).
    **THE ENUMERATION IS SHOWN** — `(9)` beside each clue — because `xwNorm` drops diacritics and hyphens,
    so `Cro-Magnon` is entered CROMAGNON; that is the ordinary crossword convention and it is what makes
    the dropped punctuation honest rather than a trap. And **THE LETTERS KEY THE POOL, NOT THE ID**, or two
    answers normalising alike would be two clues to one entry.
  · **`repeat(N, minmax(0,1fr))`, NEVER a bare `1fr`.** A grid item's automatic minimum is its content's,
    and the content of a square is an `<input>` — about 150px of intrinsic width — so with `1fr` the
    thirteen tracks each claim that much, the board runs to some 2,000px and hangs off the side of a phone.
    It reads as a board too big for the screen rather than as a sizing rule that never fired, and it
    shipped that way for an hour. `.xw-sq` / `.xw-block` / `.xw-cell` carry `min-width:0` with it.
  · **IT MARKS ITSELF AS IT IS FILLED, AND THERE IS NO CHECK BUTTON** (Aug 2026, on request — it was a
    single "Check the grid" that scored the board, filled every wrong square in and locked the lot). The
    moment an entry's last square is typed it is judged: right, it turns green and its squares lock;
    wrong, it turns red and every square of it can be typed over. Since nothing is ever revealed, nothing
    is spent by coming back — so **THE GRID STAYS OPEN ALL DAY** (`gameLockedToday(…, {untilSolved:true})`,
    the letters kept in `XW_KEY`, device-local like the marker's position) and **the only way to lose is
    for the day to end with an answer still missing**, which is the whole shape of the request. Four
    things hold it up and each fails silently.
    **THE MARKS ARE DERIVED FROM THE WHOLE BOARD, never toggled square by square.** A crossing square
    belongs to TWO entries, so anything marking one entry at a time has to answer for both at once and the
    square ends up carrying whichever verdict ran last; `evaluate()` recomputes every square from the
    letters on the board instead, so a crossing shared by a solved entry and a wrong one is GREEN — the
    letter is right, and it is the other entry's remaining letters that are not. (The old check had the
    same fault in its worst form: it marked and filled in one pass, compared each crossing against the
    letter it had just written itself, and every crossing came out marked wrong AND right at once — 65
    squares yielding 65 `bad` and 10 `ok` — **with the SCORE correct throughout**, since that ran in an
    earlier pass.)
    **A SOLVED ENTRY'S SQUARES ARE LOCKED** (`readOnly`), which is what stops a reader typing away a
    crossing letter they have already earned and is also what makes the marking stable: a green entry can
    never become ungreen, so the derivation cannot oscillate.
    **THE SCORE IS WRITTEN UP AS IT RISES**, through `markGamePlayed`'s new `progress` flag — a grid
    abandoned at four still reads four on the tile, and the flag is what keeps the LIFETIME tally at one
    play and one win for the day however many times the score changes.
    And **"Clear the wrong letters" is not a shortcut for anything** — a red square can simply be typed
    over — but it says outright that red is erasable, which the old check (whose red squares were the
    final verdict, filled in and locked) had taught a reader it was not. It appears only while there is
    something red to clear, and touches nothing else.
  · **A SOLVED SQUARE IS OUT OF THE TYPING PATH ENTIRELY, AND THE CARET JUMPS ON** (`xwLocked` / `nextOpen`,
    Aug 2026, on request). Locking a square stopped it being TYPED into and left it a tab stop the caret
    still walked through, so filling a crossing word meant stepping over letters already earned; and
    finishing an entry left the caret sitting on its last square, so the reader picked the next clue by
    hand every time. **One predicate answers both** — `xwLocked(r,c)` is consulted by `step`, by `go`, by
    `focusEntry` and by a `focusin` redirect (a CLICK is the one path no movement rule can intercept), so a
    fifth way of reaching a square added later is covered by the same rule rather than by a fifth copy of
    it; a locked cell also gets `tabIndex = -1`, which is what takes it out of the keyboard order as well as
    out of the arrows. Completing an entry then calls `nextOpen`, which finds the next entry still holding
    an unsolved square **and wraps**, so the last clue on the board leads back to the first rather than
    stopping dead.
  · **A REVEALED LETTER IS RED, NOT GREEN** (Aug 2026, on request). Green is what a solved entry paints and
    what locks a square against being typed over — it means "you got this" — so painting the whole board
    green on a give-up told the reader they had answered a grid they in fact gave up on, and took away the
    one thing they want to see afterwards: which letters were theirs. What each square WAS is read BEFORE the
    answers are written over it, so a square whose own letter already matched stays green and every square
    that was empty or wrong turns red; the clue rows keep their tick only where the reader earned it. The
    whole square goes red for free, `.xw-sq:has(.xw-cell.bad)` already washing it.
  · **AND A GIVE-UP BUTTON REVEALS THE ANSWERS, WHICH HAD TO BE RECORDED** (`xwGaveUpToday` / `xwMarkGaveUp`,
    same request). The letters go into the very store the grid is restored from, so a revealed board reads
    back on the next visit as a board somebody filled in — a perfect score, a gold tile and a lifetime win.
    The flag therefore lives in the day-stamped record beside the letters, `markGamePlayed` is called with
    the score as it stood, and `PAGES.crossword` turns the day away at the top with a placard rather than
    letting a solved-looking grid be reopened. **A reveal is not a score, and nothing but a flag can tell
    the two apart afterwards.**
  · The layout is the ordinary greedy crossing search under a seeded RNG, best of `XW_TRIES` word orders,
    scored on **most words placed and then tightest bounding box** — a grid that crosses once per word
    strings out into a chain, which is a word list rather than a crossword. Its adjacency rule (an empty
    square may not touch anything sideways) is what stops parallel entries forming words nobody clued;
    `.claude/test-minigames.js` re-derives every maximal run on the board and demands each one be a clue,
    which is the only check that can see that rule going.
  · **MEASURED OVER 730 DAYS BEFORE IT SHIPPED, and the check is committed rather than thrown away**
    (`simulate` in `.claude/test-minigames.js`, which slices the generator out of app.js and stands it on
    the real `data.js` with no browser at all): **not one blank day, all nine entries every day, no grid
    over 13 squares a side, 730 distinct grids, and no unclued run or unnumbered entry anywhere.** A
    generator can be flawless on the day it is written and degenerate on a date nobody tried, which is what
    a one-day browser test cannot see.
- **WHAT LANGUAGE? IS DORMANT (2026-11-15, on request: "Make the following minigames completely dormant: What language?").** Multiple
  Choice's recipe: out of `DAILY_GAMES` (the sweep needs nine again), no home tile, not in `valid`, in `DORMANT_GAMES` (so `#whatlang`
  lands on home). `PAGES.whatlang`, its dealer, the lazy pool `whatlang.js` (and CI's `build-whatlang.js --verify`), name, icon and
  meta stay; `test-whatlang.js` asserts the dormancy and keeps the game's own checks behind `WL_DORMANT`. To revive: the same four
  steps as the Picture round below, plus flipping that flag.
- **MULTIPLE CHOICE IS DORMANT (2026-10-31, on request: "Make the multiple choice minigame dormant").** The Picture round's
  recipe: out of `DAILY_GAMES` (the sweep needs nine), no home tile, not in `valid`, in `DORMANT_GAMES` (so `#challenge` lands on
  home). `PAGES.challenge`, its dealer, name, icon and meta stay, and `test-minigames.js`'s Node sweep still deals it; §3b asserts
  the dormancy, and the browser checks that played it (the `[seed]` row, `test-review-decks.js` §10 behind `MC_DORMANT`) are
  parked. To revive: the same four steps as the Picture round below, plus those two.
- **PICTURE ROUND IS DORMANT (2026-10-30, on request).** Out of `DAILY_GAMES` (the sweep needs nine), no home tile,
  not in `valid`, and `DORMANT_GAMES` in `app.js` sends `#picture` home in `route` and the hashchange reader. Its page,
  pool, name, icon and meta stay; `test-minigames.js` §4 asserts the dormancy and keeps the game's own checks behind
  `PICTURE_DORMANT`. To revive: put it back in `DAILY_GAMES` and `valid`, re-add its tile, empty `DORMANT_GAMES`, flip the flag.
- **PICTURE ROUND — the eighth daily game** (`PAGES.picture` at `#picture`; 2026-08-09, on request). Five
  pictures, four options each, drawn **from the ARTEFACTS and from nothing else** since Sep 2026.
  · **IT WAS EVERY ILLUSTRATION FOLIO HOLDS UNTIL THEN** — a card's `image`, a glossary term's
    `GLOSSARY_IMAGES` entry, an artefact's — and the request that narrowed it ("The game 'Picture round'
    should only use pictures from artefacts") settles an argument the game had been having with itself
    since it shipped. A card's or a term's picture ILLUSTRATES its subject; it does not necessarily DEPICT
    it. A hand-axe under `Acheulean`, a temple under `Classical antiquity`, a flag under a country: each
    is a perfectly good illustration and none of them is a question. Two filters had grown up around that
    — `PIC_ABSTRACT_KINDS`, a declared list of kinds whose pictures can only exemplify, and the difficulty
    bar reaching past the cards into the glossary through `threadEasyKeys()` — and both are **deleted**
    with the halves they were guarding. An artefact needs neither: it is a photograph of one object, the
    object is the answer, and there is nothing to rate or to except. "Does this picture depict its
    subject?" is now answered by which table it came out of.
    **What it costs is the pool's size**, 157 subjects to 99 — an order above `PIC_MIN_POOL` (8) — and
    what it buys is a game where every round is the same kind of question.
    **The decoys had to be re-derived**, since an artefact is filed under no tags at all. Two are built
    from what it does carry: an ERA bucket off `artefactYear` (prehistory / antiquity / medieval /
    modern), which does the work — a Roman sword is answered against other objects of antiquity rather
    than against a medieval crown — and its `origin`, which matches only where two objects really share
    one, most origins being a find-spot and a museum and so unique. That costs nothing and is honest;
    inventing a taxonomy for a hundred objects would not be.
  · **THE REVEAL IS THE ARTEFACT'S OWN PLATE, MINUS THE PLATE** (Sep 2026, same request: "below it should
    show that Artefacts background paragraph with citations"). The paragraph used to be the same prose
    with every `<sup class="fn">` stripped out, because the reveal had nowhere to put the works they point
    at. It carries its `sources` beside it now and the reveal renders `sourcesHTML` under the prose with
    `wireFootnotes` over it — so the markers number themselves, the works link, the access chips show and
    the jump works both ways, with no wiring of this game's own.
    **The SUMMARY screen strips them** (`picNoteBare`). There is no source list there — five artefacts'
    lists under a score would BE the page — and a marker with no entry behind it prints its own digit
    through `sup.fn:empty::before`, so leaving them in would set stray numerals through five paragraphs
    pointing at nothing. `wireFootnotes` removes such a marker where it runs; this is the same answer one
    step earlier.
  · **AND THE PICTURE ENLARGES, BUT NOT BEFORE THE ANSWER IS OUT** (same request). It calls
    `openImageViewer` directly rather than earning the `.card-img` class the delegated listener watches
    for, and that is not a shortcut: `.card-img` carries a fixed 16:9 frame and a `height:100%` on the
    picture inside it, so adopting it at the reveal would RESHAPE the picture the reader is looking at — a
    crop and a jump at the exact moment they are told what they were looking at. The frame keeps
    `.pic-frame`'s own shape and gains only `.pic-open`: a cursor, the zoom mark and a tab stop.
    It is held back for the same reason the caption is, rather than for tidiness — the viewer's meta bar
    carries the title and the credit, and both name the subject, so a frame that opened before the guess
    would hand the answer over in one tap.
  · **A ROUND ANSWERED STAYS ANSWERED** (Sep 2026, on a bug report: "halfway through the minigame i could
    go back to the home page, re enter the game, and start from the first question again and get it right
    this time"). Every daily game is played once, and this one held its place in a CLOSURE — so leaving the
    page threw it away, and the one-play lock, which is only set when a run FINISHES, had nothing to say
    about a run abandoned half way. `setGameProgress` writes the answered rounds to `S.games.picture.prog`
    — the row that already holds today's date, score and lock, is already a `PROGRESS_FIELD` and so
    already syncs. Four decisions in it: it is written **before the reader can press Next**, since the
    reader who never presses it is the whole case; it holds the **outcomes rather than an index**, so the
    round to resume at and the score already earned cannot come apart; the row's **own `date`** scopes it,
    so yesterday's can never be read as today's; and it is **cleared when the run ends**, where the lock
    takes over — a `prog` left behind would be a resume point inside a finished run. A reader who answers
    all five and never presses "See results" comes back to the results, which is `renderEnd` on a resume
    index that has run past the last round.
    The helpers are general (`gameProgress` / `setGameProgress`, beside `gameLockedToday`); only the
    picture round uses them so far, and a second game adopts them in three lines.
  · **THE CORPUS GAP IT SHIPPED INTO IS CLOSED** (2026-08-09, later the same day). It went out with one
    picture in the whole of Folio — `data.js` had a single card image, `glossary.js` had no
    `GLOSSARY_IMAGES` table at all — so the game could only show its placard, which was recorded here as a
    CONTENT gap rather than a wiring one. The picture pass (see `.claude/fetch-images.js` and friends in the
    File map) took it to **300 card images, 684 glossary images and 92 artefact images**, far past
    `PIC_MIN_POOL` (8), so the game now deals real rounds from all three kinds. The lesson worth keeping is
    that the game was built BEFORE the content and the gap was written down — which is why closing it
    needed no change to the game at all.
    **ITS TEST HAD TO LEARN THE SAME THING**: the planted pool used to be ten entries ADDED to the table,
    which was only ever the whole pool because the table was empty. It now REPLACES `GLOSSARY_IMAGES` and
    clears the card and artefact pictures, so the seeded draw is deterministic at any corpus size.
  · **THE TITLE, DESCRIPTION AND CREDIT ARE HELD BACK UNTIL THE GUESS IS IN.** Every one of them names the
    subject and the credit is usually a URL that spells it out, so showing any of them early leaves a game
    that works perfectly and teaches nothing — the one failure here nobody would report. The `alt` is
    deliberately generic for the same reason. `test-minigames.js` asserts the page contains none of the
    three before a choice is made.
  · The decoys are other real subjects from the same pool, which is Who said it?'s rule: three plausible
    wrong answers teach something, three obvious ones teach nothing.
  · **…AND SINCE AUG 2026, ON REQUEST, THEY ARE RANKED BY KINSHIP RATHER THAN DRAWN AT RANDOM** ("ensure the
    answers are as much as possible of the same categories, like in multiple choice, so increase the
    difficulty"). Multiple Choice has scored its distractors on shared tags since the card-tags pass, and
    that scorer is now `tagKinship(ta, tb)`, lifted out of `cardKinship` so both games read one
    implementation — the kind is worth four subject areas, and the score is capped when the kinds differ.
    A picture therefore carries its subject's TAGS into the pool and the three decoys are the closest
    three, so a stone industry was answered against three stone industries rather than against a cave, an
    ice age and a fossil. (Written when the pool was cards and glossary terms, whose tags come from
    `card.tags` and `GLOSSARY_TAGS`; since Sep 2026 the pool is the artefacts, whose tags are derived —
    see the era bucket above. The scorer is unchanged.)
    **WHO SAID IT? TAKES THE SAME RULE ON ITS OWN AXIS** (`buildWhoSaidRounds`, same request), which is a
    `cat` field added to all 64 entries in `quotes.js` — five families (philosophy, statecraft, science,
    reform, letters). A speaker is not a card and has no tags, so kinship there is simply the category, and
    the round prefers three speakers of the same one before falling back to the rest of the pool. **The
    categories are read off the RAW `window.QUOTEGAME`**, not off the localised copy: `quoteLocalized` may
    return a translated entry with no `cat` on it, so keying on the localised object would silently drop
    every round back to a random draw the day translations resume.
  · **`mediaCreditHTML` is shared with the fullscreen viewer** rather than copied, or the two would come to
    disagree about whether a credit is a link. A dead `src` marks its frame (`.pic-dead`) instead of asking
    the reader to name an empty box — a certainty rather than an edge case, there being no upload path.
- **WHAT YEAR? — the ninth daily game** (`PAGES.whatyear` at `#whatyear`; 2026-08-09, on request). Five
  events from one year, and a timeline to put that year on. It is worth saying how it differs from Timeline:
  **that one gives five different years and asks for their ORDER, this one gives five things from ONE year
  and asks what the year was.** Ordering needs no absolute knowledge at all — a Timeline puzzle is solvable
  knowing only which came first — and this cannot be solved without it.
  · **FIVE ROUNDS SINCE NOV 2026, on request** ("like the other minigames"): `dailyWhatYear` returns five
    puzzles, five different years, round r of day d being step 5d + r of the year ring (`wyRotation`'s
    half-cycle floor holds over the flattened rounds); a round's outcome is kept by `setGameProgress`, so a
    run left half way resumes; the score is years found of five, and five of five is the perfect run.
  · **IT LEFT THE CARDS IN AUG 2026, on request** (`wyPool`, `whatyear.js` — the reasoning is in that file's
    map entry). It was built on `chronoPool` and the cards were the wrong material twice over: a card names
    a TERM where this wants an EVENT, and the game needs five things sharing one exact year, which a corpus
    of terms almost never supplies — 19 years of 409 cards carried five, and once the minigames were
    narrowed to well-known terms **exactly one** did. `wyPool` hands back `chronoPool`'s own
    `{ id, name, year }` shape, so nothing downstream of it changed.
  · **THE RAIL IS A LATTICE, NOT A CONTINUUM**, and the whole game turns on it. The pool reaches back to
    conventional round figures rather than calendar dates, and a free-dragging picker over a range
    running from 3.3 Mya to the present would be a pixel lottery in which no guess is ever exactly right. So
    the rail carries `WY_TICKS` (33) ticks a round `step` apart, the answer sits on one, and a guess is right
    or wrong with nothing in between.
  · **`wyStep` CAPS THE SPAN, and the first cut did not.** It took the largest divisor leaving four ticks,
    which for a Late Bronze Age puzzle gave a step of 100 and therefore a rail running **1600 BCE to 1600
    CE** — every clue naming a Mycenaean palace and half the rail the Renaissance. Capping at `|year|` keeps
    the rail as precise as the date it asks about: 800 years around 1200 BCE, 1.6 My around 2.6 Mya, 32
    years around a date given to the year. It also means **a BCE answer's rail can never reach across 0**,
    which is what stops a tick reading "0 CE", a year the calendar has not got.
  · **The answer is NOT at the centre** — its tick is seeded, `WY_EDGE` in from either end — or the midpoint
    would be the answer every day.
  · **It is a native `<input type="range">`**, which snaps to the lattice for nothing and is the one control
    the browser already gives arrow keys, Home/End and a drag to. The same call the Text size setting makes
    about the same problem.
  · **A WRONG GUESS NARROWS THE RAIL** rather than merely being marked: told "too early", the range's own
    `min` moves past the guess, so three tries are a real search. The ruled-out span stays DRAWN, greyed
    (`.wy-out`), so the scale does not silently change under the reader between guesses.
  · **THE ANSWER ROTATES; IT IS NOT DRAWN AT RANDOM** (`wyRotation`), and this is the subtlest thing in
    the three games. The pool holds only so many years carrying five events — 15 — so a year WILL come round
    again; what a random draw adds is clumping — measured over 365 days, one answer landed 28 times against
    another's 16, with nothing to stop two falling in the same week. The years therefore lie on a ring and
    the day walks one place along it. **The ring is TURNED between cycles rather than reshuffled**, because
    a fresh shuffle bounds nothing: the year closing one cycle can open the next or fall second in it, and
    a first attempt that guarded only the JOIN still let a repeat land **two days apart**. Turning by `r`
    moves every year exactly `n - r` days later than last time, so capping `r` at `n - ceil(n/2)` floors
    every gap at half a cycle while the order still changes. `wyRotation` is cumulative for that reason
    (cycle c's ring is defined against c-1's) — a few hundred short hashes, once per page open. **Measured
    over 730 days: 48–49 turns each on the 15-year pool, and the closest repeat 8 days apart.** A rule
    about a WINDOW cannot be enforced by a rule about one boundary — `quoteRunningOrder`'s lesson in
    miniature.
  · **THE HONEST LIMIT, visible to a reader who plays for a fortnight**: **15 years** is the whole pool, so
    a year comes round about that often. The five events are drawn separately from however many that year
    has, so a repeat is at least a different puzzle — which is why a year already carrying five is still
    worth a sixth and a seventh — and the cycle lengthens with every year added to `whatyear.js`.
  · **FIVE STATES, ONE-YEAR RAIL, 37 YEARS (Dec 2026, on request)**: every entry of `whatyear.js` lists the
    states it names in `s`, and a round's five are the first five of the shuffled year whose lists share no
    name (`wyDisjoint`; a year without such a five is not dealt, and `test-difficulty.js` fails on one); the rail
    steps one year at a time in every round (`wyStep` returns 1 unless `WY_ANY_STEP`); a clue may run to about
    thirty words, and the list's gap is 16px. The pool grew from 15 years to 37 (276 events).
  · `score` is the guesses left when it landed (3/2/1, `total` 3 — Common Thread's precedent for a total
    that is not 5); `won`, and the gold tile, is first go.

## The day's draw is the same draw for everyone (Aug 2026, on a bug report)

> "When playing the True or False minigame, I'm seeing different questions than another user. Every user
> should see the same minigame questions every day in the same order so comparing stats actually makes
> sense."

Six of the nine were already seeded off the day — Timeline, Common Thread, Find it, the crossword, the
picture round and What year? all build their set from `mulberry32(hashStr("<game>-" + todayStr()))`.
**Multiple Choice, True or False and Who said it? drew through `pick`, which is `Math.random`**, so every
reader got a private quiz. That is fine for a game played for its own sake and wrong for these three,
because the whole surrounding apparatus treats the result as comparable: the score is written to the tile
as TODAY'S, the tile's own record card shows it beside a site-wide average for the day, and a friend's
account shows theirs beside yours. Two readers comparing 4/5 against 3/5 were comparing two different
tests, and nothing on either screen said so.

**`dayPick(key, arr, n)` is `pick`'s seeded twin** — same signature, same Fisher–Yates, with the day
standing in for the entropy — so each call site changed by the name of the function and a key. It lives in
the ONE PLAY A DAY block beside `gameLockedToday`, which is where the rest of the daily-game plumbing is;
`hashStr` / `mulberry32` / `seededShuffle` are function declarations further down the same IIFE and hoist,
so the three games above them can call it.

Four things about it are decisions rather than plumbing.

**The key names the DRAW, not the game.** A round draws its questions and then its options, and two draws
handed the same seed shuffle in step — which on a four-option round means the right answer lands in the
same position in every round of the day. So every draw carries its own suffix (`challenge`,
`challenge-d-<id>`, `challenge-o-<id>`).

**A per-round key carries something stable about that round, never its position.** `challenge-o-<card id>`
and `whosaid-o-<pool index>`, not the round number: a key built on position moves every later round's
options the day an earlier card drops out of `gameCardIdSet`, which would look like the seeding not
working rather than like the pool changing. Who said it? draws its rounds as POOL INDICES for exactly this
reason — `it.who` is the LOCALISED speaker name, so keying on it would deal a Spanish reader different
decoys from an English one, which is the same bug one language over.

**Day-to-day variety is kept; reader-to-reader variety is what goes.** Multiple Choice deliberately
shuffles its distractor candidates before the stable kinship sort, so a card with several equally-close
siblings does not offer the same three every day. Seeding that shuffle on the day keeps all of it — the
draw still turns over at midnight, it just turns over identically for everybody.

**It is seeded on the READER'S own day** (`todayStr` → `dayKey`), not on UTC. That is the same boundary the
one-play-a-day lock, the streak and every other per-day record use, so a reader whose day rolls at 3am gets
yesterday's set until then and gets it consistently with their own lock — rather than being shut out by the
gate from a set they had never been shown. The consequence to state plainly: two readers on opposite sides
of the date line are a day apart, as they are on every other daily thing on the site. What the fix
guarantees is that **everyone sharing a date shares a quiz**, not that the planet turns over at once.

One thing was NOT seeded and should not be: Common Thread's **Shuffle** button (`tiles = pick(tiles)`). That
is the player jumbling their own board mid-puzzle, not a draw.

The failure is silent from every angle — each reader's game works perfectly, deals five well-formed rounds
and scores them correctly — so nothing but two people talking to each other could have found it, and
nothing but a check that the same date twice yields the same set can keep it fixed.

**A QUOTATION IS SHOWN AS IT IS STORED, AND THE 400-DAY SWEEP (Oct 2026, on a red `test-minigames`).**
`spellTree` rewrites American spellings into British ones across the page, and it skips `.notranslate` and
`.bk-page`; it did not skip Who said it?'s quotations, so King's "colour of their skin" and Du Bois's "colour
line" reached a British reader in a spelling neither man used. **Only on the days one of them LED**: the pass
runs when the page is rendered, and rounds two to five (and the results) are painted by the game itself
afterwards, outside `render()`, where a British reader has no observer (`applySpelling` returns early for
`en-GB`). So nothing was wrong for most of the year, and on 2026-10-19 the draw put King first. The quotation
(`.ws-quote`) and its row on the results screen now carry **`.verbatim`**, which `spellSkip` leaves alone —
use the class for any other text that must reach the reader exactly as stored. EVERY quotation carries it, always (`docs/reader-settings.md`): a quotation is someone's words, in a spelling and units we did not choose; Who said it?'s pool is the speaker's English or a published translator's (named in its `src`), and the rule would hold if it were not. `test-minigames.js` section
`[sweep]` deals 400 days from 2026-10-01 in Node from the shipped builders (Who said it?, True or False,
Multiple Choice, the crossword, What year?), names the failing DAY NUMBER and date, and the `[ws]` block
plays, on the real page and a fixed clock, every pool quotation the spelling pass would change on a day it
leads (derived, so a new one is covered). Its `gameCardIdSet` shim now leaves out artwork, flag and draw
cards as the real rule does; before that a Multiple Choice sweep dealt an `art-` card with no question.

## Find it: a tap selects, a button commits (Aug 2026, on request)

> "In the Find It minigame, clicking a country shouldn't immediately guess, but only selected before the
> user should click a confirmation button. At the end of that minigame it says x/5 questions correct, but
> it only counts answers that were correct first-try — second and third guesses should still count if they
> were correct."

Two faults in one report, and they compound: a guess could be spent by accident, and the score then
punished you for it.

**The tap was the answer, and a tap on a globe is not a confident gesture.** The reader has spent the
whole round dragging and pinching that same surface; the target may be four pixels wide at the zoom they
happen to be at; and there was no way to look closely at a place, because the tap that brought you to it
was your guess. `gameTap` now only ever PICKS — it lights the place in a blue that is none of the game's
three verdict colours, names it on the button ("Guess Chad"), and waits. `gameCommit` is the old function
from the judging line down.

Four things about the split:

- **A pick is replaceable and withdrawable.** Tapping elsewhere moves it; **Clear** takes it off. A mis-tap
  therefore costs nothing at all, which is the entire point.
- **It is a `gameMarks` entry, not a fourth highlight mechanism.** The pending mark is painted, replaced and
  cleared by the same list that already carries the wrong guesses and the revealed answer, so nothing had to
  learn a new kind of mark and a pick can never outlive its round. `gameClearPick` is the one function that
  knows what clearing means — the polygon mark, the point pin and both buttons.
- **A capital round needs a pin rather than a tint**, since a point guess has no polygon to fill. Drawn
  hollow in the pick blue: a crosshair, not a mark.
- **From the keyboard, Enter picks and Enter again confirms.** Aiming with the arrows and then having to Tab
  out of the globe to reach a button would make the accessible route the slow one; two presses of one key is
  what the mouse does with two clicks.

**And `gameFound` is the score now, where `gameFirstTry` was.** "4 / 5 found on the first try" is a true
sentence about a figure nobody could see being computed that way while they played — the running counter
beside the round number just said "points", so a reader who found four places and was told they scored two
read it as the game losing an answer. The headline is what was FOUND, at whichever attempt; the first-try
tally survives as a second line on the results, said only when it differs from the score, since "5 found,
5 of them first try" is the same sentence twice. A perfect run is now five found rather than five found
cold, which is a real loosening and the one the request asks for.

**Note the round still allows two tries, not three.** The report says "second and third guesses", which
describes what it counts rather than how many there are; nothing was asked about the number of attempts and
it is unchanged. With a mis-tap no longer able to spend one, two is a more forgiving allowance than it was.

**Its test section is the first coverage this game has ever had**, which is how a score that disagreed with
the reader's own arithmetic went unremarked. The target has to be HUNTED rather than computed — the rounds
are built inside the Atlas closure and turning a lon/lat into a screen point needs the globe's rotation and
zoom, neither reachable from outside — so the board is swept and the confirm button read, it being exactly
the readout this change added. About 850 clicks sweep a hemisphere in eleven seconds, and the globe is spun
a quarter turn and swept again when the day's target is on the far side. It fails rather than skipping when
the target is never found: a hunt that quietly gives up is a test that passes on the day the feature breaks.

## A round ends on something learned (Aug 2026, on request)

> "The games Picture Round and Multiple Choice don't offer any explanation for why that answer is correct
> or about the answer, so the user doesn't learn from it."

True of both, and it is the one complaint a quiz game cannot shrug off. True or False has printed a `why`
since it shipped, Find it opens the place's own Atlas panel, Timeline reveals every date, the crossword's
clues are the cards' own questions — those two named the answer and moved on.

**The explanation is the answer term's glossary entry**, and reaching for that rather than authoring a new
field is the whole of the design. It is three sentences, impartial, self-contained and written to be read
away from any particular card — which is exactly the brief here — it is already cited at the bar, it is what
a reader meets by tapping the term anywhere else on the site, and the card→glossary pairing rule guarantees a
card ships with one for its own answer. Nothing to author, nothing to keep in step: a term corrected in the
glossary is corrected here.

**A card's own abstract was the obvious alternative and is the wrong one.** Ten sentences and about 300 words
is a wall of prose between a guess and the next round, so it would have to be cut to its first sentence — and
splitting a sentence off English prose is what `split-abstract.js` exists for and needed a dozen guards to get
right (initials, `c. 2600 BCE`, abbreviated binomials, a sentence closing on a quotation). A three-sentence
field that needs no splitting beats a 300-word one that does.

**Where there is no term, nothing is shown** — never a manufactured sentence. `fallbackSentence` would
happily produce *"X is a person, place, or concept referenced in this card's background"*, which teaches less
than silence while reading as though the site had something to say. Measured over the shipped corpus: 223 of
the 231 cards the games can deal carry a term, so the silent case is about 3% and shrinks as the pairing rule
is applied.

**The Picture round had a description all along and it describes the PICTURE, not the subject** — which is
why the complaint is right about a game that already printed a paragraph. `desc` is the image's own caption
("Delineations on pieces of antler. Public domain, via Wikimedia Commons."): it says what is in the
photograph and nothing whatever about what the thing is. The reveal now reads *what it is called* → *what it
IS* → *what this picture shows*, the third line quieter than the first, since a caption set as loud as the
title reads as a second title. An **artefact** resolves to no glossary term and gets its own plate
description instead, that being three to five sentences about the object already.

`gameAnswerNote` lives beside `dayPick` in the daily-game plumbing and resolves through `byAnySurface`, the
map built for the question "which term is this card's answer?" — the same door Common Thread and the picture
pool already use, so a deck's own term is excluded here as it is there. It emits HTML through `sanitizeHTML`
rather than escaping (a description carries `<i>` on a work's title) and strips footnote markers, a
superscript number with no list under it pointing nowhere.

## Find it asks for the Full Atlas's places (Oct 2026, on request)

> "Since we're no longer using the World Atlas, ensure that the Find It minigame now uses locations from
> the Full Atlas instead."

The game used to deal from the WORLD atlas's own lists — every country on `world.js`, every named territory
on every era map, every capital an era file marks — and then ask whether any card taught the name (the
old `finditTaughtNames`, now deleted). The Full Atlas is that question answered the other way round:
`atlasRegisterAll(true)` is every place any card puts on the globe, so `finditPools()` builds the pool
from it and nothing is checked against the cards afterwards. A day is still five rounds, in a fixed order
that `test-minigames.js` ("Find it asks for the Full Atlas's places") reads off the questions:

| round | pool | asked as | answered by |
|---|---|---|---|
| 1, 3 | a country name a geography card files under `world.js` (`reg.names`) — 235 | "Find X on today's map" | tapping the country, matched by name, as before |
| 2, 4 | an `area` mark: a historical state or people — 29 | "Find X — as it stood in <year>", the middle of its years | a tap INSIDE its extent in that year: the dated series where the card has one, its authored outline where it does not |
| 5 | a `dot` mark: a city, site, battlefield or a country's capital — 180 | "Find X on today's map" ("the city of X" for a capital) | a tap within 300 km of a capital, 150 km of any other place |

**What stays out.** A war's sides and a province are ground a state or a country already gives; a river or
sea is a label with no point; a province capital is a dot nobody could be asked for cold. A place or a
people is dealt only when one of ITS cards passes the rating bar every cold-dealing game uses
(`GAME_MAX_DIFFICULTY`, "generally familiar") — **a state or people gets one grade more**
(`FINDIT_AREA_MAX_DIFFICULTY` = 3, "known to the interested"), because the Full Atlas holds about 60
distinct states and peoples in all and the stricter bar leaves 10, which repeat within a week. A country is
not held to the rating: it is asked for as a shape, and the geography cards that name them are map cards,
which `gameCardIdSet` excludes by construction. Only available cards count, never a community deck's.

**One place is one round however many cards name it** (`atlasStackKey`, the Atlas's own merge), and its
reveal opens that place's whole stack of cards, easiest first, with the same swipe bar as the Full Atlas
(`showMinePopup`). A country still ends on its own country panel.

**A place inside a better-known place's tolerance is not asked for.** The Palatine Hill is 2 km from Rome,
and "within 150 km" would mark Rome right and the Palatine wrong in the same breath, so the easier card's
place keeps the neighbourhood (180 of 387 places survive) and the rest are left to its reveal.

**A state or people is found on the Full Atlas in its year; a country or a place on today's map** (Oct
2026, on a bug report: "When the Find It minigame asks for historical places, it currently still shows the
modern map; it shouldn't. It should show the full atlas borders of that specific year"). The board was
today's map for every kind, so a reader asked for a state as it stood in 300 BCE was looking at the
countries of today. `gameBoard` now flips the page onto the Full Atlas's draw path for a state's round —
`MINE` is a `let` in `PAGES.map` for this one reason, `_atlasFull` is true for the whole game, and the
Full tab's lazy bundles (`polities`, `countrysteps`, `fronts`) ride with the game — at the year the question
names, so the globe draws what the Full tab draws there: every state, people, country and war of that
year, the target among them. It is unlabelled: `drawMineMarks` is skipped in the game, as the world board's
capitals and country names are, and the hover chip stays silent. A wrong guess there is marked by the rings
of whatever `mineStackAt` finds under it (a state, a people or a country of that year) and opens its card; a
war side or a front has no single outline and is not marked. The world board keeps its country hit-test
(`countryAt`), which a state's round skips. The cartouche reads "FULL ATLAS · <year>" on a state's round and
"TODAY" on the others, which is what `test-minigames.js` reads. A wrong guess at a state is given the
distance to the nearest point of its outline, not to a centre that an empire's width makes meaningless.

**The rounds are built after two lazy bundles have landed** — `worldcaps` (a capital is a row of it) and
`polities` (the dated outlines) — because built before them the pool is smaller on a cold load than a
warm one and "the same five rounds all day" would depend on the browser's cache.

**Limits.** 29 states and peoples is a small pool: two a day, so the same ones come round about every
fortnight. Some are authored outlines of a dozen points and judge a tap generously or harshly accordingly;
the reveal draws the outline so a reader can see what they were measured against.

Re-run after touching `finditPools` / `buildGameRounds`: `test-minigames.js`.

## A tile turns over to its record (Aug 2026, on request)

> "When long-pressing a minigame tile on the home page, the tile should flip around and reveal the user's
> general stats and site-wide average statistics for that minigame that day."

**The gesture was free.** `wireHoldMenu` already classifies a hold and is used by the deck rows and the
review banner, so a hold here is classified exactly as a hold there — and a tap still opens the game,
because the document-level guard that swallows the click after a hold is the same one. The tiles are wired
in ONE walk over `.game-tile[data-game]` rather than nine `querySelector` lines, so a tenth game is wired
by putting it in the grid and nothing else.

**The back is an element inside the button, not a second button.** The tile is already a `<button>`, and a
control inside a control is exactly what forced the review banner's own "+ New group" out of it.

### What the site-wide half can say, and why it needed a schema block

`S.games[key]` is device-local and `progress` is RLS-scoped to its owner and their accepted friends, so
**there is no way to average across readers from the tables the site already had** — the same wall the
Edit page's Dashboard states in prose about site-wide study figures. Section 15 of
`.claude/supabase-schema.sql` adds a pooled counter of exactly the shape the community card rating uses:

- `game_stats` — `(day, game)` primary key, four integers, **public to select and with no write policy at
  all**, so RLS's deny-by-default makes it read-only to every client;
- `bump_game_score(g, score, rounds, won)` — `security definer`, which clamps the score to the round count,
  the win to 0 or 1 and the game key to `^[a-z]{3,16}$`, and stamps the SERVER's UTC day. The worst a
  client can do is add one honest-shaped play.

**The day is the server's UTC day, not the reader's.** A reader sets their own boundary (`dayKey`), so two
people finishing the same daily game can disagree by up to twelve hours about which day it was — and a
counter that took the caller's date could be moved onto any day by a client that lied. The tile says
"Everyone, today" without claiming it is the reader's own day, which is what makes it honest.

**A project that has not run the block says so in a sentence.** `_gameStatsOff` latches on a 404, exactly
as the card statistics do, and the column reads "Site-wide figures aren't collected on this site." rather
than showing a zero, which would read as "nobody played". A fetch that merely FAILED gets a **different**
sentence — claiming a site does not collect a figure because a connection dropped is a claim made out of a
dropped connection.

Only a FINISHED run is posted: `opts.progress` marks a game reporting itself mid-play, and counting those
would make "plays" a count of rounds.

### The flip is 2D, and that is forced rather than preferred

The badges' flip is a 3D `rotateY` between `.badge-front` and `.badge-back`, and it cannot be reused here:
`.game-tile` carries `overflow:hidden`, and **an element with a clipped overflow is flattened to
`transform-style:flat`** — so the back would paint mirrored and unreadable. Two `scaleX` squashes about
opposite origins (the face collapsing to its left edge, the back opening from its right) read as one card
turning, at one duration and one easing.

**The two halves swap `aria-hidden`.** The face is hidden by a transform, which a screen reader cannot see,
so without that a flipped tile would read out its front and never the record it had just been turned over
to show.

Two smaller things. The back is filled **before** the class lands, so nothing is seen half-drawn
mid-rotation, and the site figures are dropped in when the fetch settles — guarded on the tile still being
flipped and still in the document, since a reader can turn it back or leave the page. And wrapping the
front in `.gt-face` broke two theme rules that used `>` on the tile's children; both now match the wrapped
and the unwrapped form, because `blankTile` (the grid's spare slot, unused since Common Thread took the
sixth tile) still puts them directly on the tile.


---

# The minigames' wiring rules in full, moved out of `CLAUDE.md` (2026-09-11)

**READ BEFORE ADDING A GAME OR CHANGING A POOL.** The operational account of the nine games as it stood
in `CLAUDE.md` until it was moved here verbatim: the request or bug report behind each rule, the
measurements, and the faults that reached a reader. The RULES stay in `CLAUDE.md`, in their imperative
form.

  left that rule by being asked to: the crossword (`crossword.js`), What year? (`whatyear.js`) and the
  picture round (the artefacts).
· **TIMELINE'S REVEALED DATES SAY WHAT THE DATE IS** (`cardYearBasis` / `dateLineRows`, beside
  `cardSpanYears`; `.ciy-n` / `.ciy-b`. Sep 2026, on request: when the answers are revealed "each year
  should also say what that starting date is based on"). A card's place in the order is
  `min(cardYears)` over the whole `answerDate` field, which is a bare number: on a card dated
  `Born 100 BCE / Died 44 BCE` the ordering fact is the birth, and on `Built c. 447 BCE /
  Destroyed 1687 CE` it is the building, and the row said neither. The date line already names both in
  its `dt-k` labels, so the basis is READ BACK OUT of it rather than stored a second time.
  **IT IS DERIVED AND MAY HONESTLY COME BACK EMPTY, WHICH IS THE WHOLE OF ITS HONESTY**: a row is the
  basis only when THAT ROW'S own earliest year equals the card's sort year, so a card with no date line,
  one whose sort year comes from a continuation line, and one an admin has given a manual chronology
  override all print the year alone, exactly as before. Printing "Era" over a year that did not come
  from the Era row would be worse than printing nothing. **Measured over the shipped corpus: 1,617 of
  the 1,627 datable cards yield a basis**, the commonest being Independence, US recognition, In use,
  Founded and Era. `chronoPool` reads it ONCE when the pool is built rather than at reveal time.
· **THE PICTURE ROUND IS THE ARTEFACTS AND THE ARTWORK CARDS, AND NOTHING ELSE** (Sep 2026, on two
  requests: "The game 'Picture round' should only use pictures from artefacts", and then "the artworks
  should also show up in the Picture It minigame"). A card's or a term's picture ILLUSTRATES its
  subject, which is a different thing from depicting it — a hand-axe under `Acheulean`, a flag under a
  country — and the two filters that had grown up around that (`PIC_ABSTRACT_KINDS`, and the difficulty
  bar reaching into the glossary through `threadEasyKeys()`) are **DELETED** with the halves they
  guarded: an artefact is a photograph of ONE object, so there is nothing to rate and nothing to except.
  **The second request is not that narrowing undone, and the distinction is what lets it back in**: an
  ARTWORK card is the one card on the site whose picture IS its answer (`cardArtSpec`), so the rule the
  narrowing established — "does this picture depict its subject?" is answered by which table the picture
  came out of — still decides it, and this is a second table that answers yes. A STYLE card in the same
  collection carries a representative work, no flag, and is not here.
  It is **`availableCardIdSet`, never `gameCardIdSet`**: that door filters on `difficultyOK` because the
  games behind it deal a term cold, where here the picture is on screen and the answer is one of four —
  and the artefact half has no rating to filter on either, so filtering one half and not the other would
  deal two kinds of round. Its decoys are ranked on tags DERIVED from what each carries — an era bucket
  off `artefactYear` or `cardStartYear`, plus an artefact's `origin` or a card's own tags — and **the
  first tag is `artefact` or `artwork` for all of them**, which is what keeps the two apart in the draw:
  `tagKinship` weights `tags[0]` fourfold and caps the score where the kinds differ, so an artwork is
  answered against artworks wherever there are three, and meets an artefact across the shared era bucket
  only when there are not.
· **…AND ITS REVEAL IS THE ARTEFACT'S OWN PLATE, MINUS THE PLATE** (same request): the five sentences
  with their footnote markers intact and `sourcesHTML` under them, wired by `wireFootnotes`, so the
  apparatus behaves exactly as it does on the plate itself. **The SUMMARY screen strips the markers**
  (`picNoteBare`) — there is no list under it, and `sup.fn:empty::before` prints a marker's own digit,
  so leaving them in sets stray numerals through five paragraphs pointing at nothing.
· **…AND THE REVEAL CARRIES NO CREDIT AND OPENS ITS SOURCES SHUT** (`picCaption`, `sourcesHTML`'s
  `shut` option and the `src-nopref` class; Sep 2026, on request: the reveal "still shows the credits of
  the image … delete these, they're already available when the user clicks on the image", and "ensure
  that in this minigame, the sources section is always collapsed by default"). Three things.
  **TAKING `.pic-credit` AWAY WAS ONLY HALF OF IT: HALF THE POOL CARRIES THE ATTRIBUTION A SECOND TIME
  INSIDE THE CAPTION** — measured, **96 of the 192 artefact pictures end `image.desc` with the opening
  clause of their own `image.credit`** — so with the credit element gone the last line of the reveal was
  still "Ardon Bar-Hama, public domain, via Wikimedia Commons." `picCaption` cuts it, and **it is an
  EXACT match against that item's own credit rather than a pattern that looks like an attribution**: the
  credit's text up to its URL is compared with the end of the caption and only a byte-for-byte tail is
  removed, so it cannot eat a caption that merely mentions a photographer. Verified over the whole pool:
  96 trimmed, 96 untouched, none left carrying an attribution. **The DATA is deliberately left alone** —
  what remains on those 96 is usually the Commons file's own name ("CairoEgMuseumTaaMaskMostlyPhotographed"),
  so cleaning it is a rewrite of 96 captions rather than a deletion, and that is a content pass.
  **THE FOLD'S TWO HALVES HAD TO COME APART.** `opts.compact` already forced a fold shut and kept it out
  of the reader's `S.settings.srcCollapsed` — but it also restyles the list to a gloss popup's size, which
  a game round set at the card's own size does not want. So `opts.shut` is the second half alone, and
  **`src-nopref` is now what the delegated header handler tests** (with `src-compact` carrying it as well
  as its own styling). Without that guard, opening the fold in one round would open it on every card the
  reader studies afterwards.
· **MULTIPLE CHOICE SHOWS THE WHOLE ANSWER SIDE OF THE CARD** (`mountCardBack` / `.mc-cardback`; Sep
  2026, on request). It is the one game built on a real card, and it was answering with a one-sentence
  note where the card itself has a date line, a picture, an atlas window, its background and its
  citations — the elaborated feedback the learning-science batch measured at d = 0.49 against a bare
  right-or-wrong's 0.05, already written and simply not shown. It replaces `gameAnswerNote`'s
  paragraph rather than standing beside it.
  **`mountCardBack(inner, c, opts)` IS THE ONE WIRING PATH AND THAT IS THE POINT**: a card's back is
  not markup alone — the footnotes have to be numbered, the glossary terms wired, the fold made to
  open, the map mounted and revealed — and `openCardPeek` had its own copy of that list, so any surface
  rendering `buildBack` was one forgotten line away from a card with dead links or a blank map window.
  Both go through it now. It sits BELOW the round rather than inside it, in `.dc-shell`'s own column
  with a rule across the top, so the game has plainly ended before the card begins.
· **A ROUND ANSWERED STAYS ANSWERED** (`gameProgress` / `setGameProgress`; Sep 2026, on a bug report
  that leaving the picture round half way and re-entering dealt the same questions again with the
  answers known). The one-play lock is only set when a run FINISHES, so an abandoned run was free; the
  outcomes are written to `S.games[key].prog` as each round is answered — before the reader can press
  Next, since the reader who never presses it is the case — and re-entering resumes there. It holds the
  OUTCOMES rather than an index, so the round to resume at and the score cannot disagree; the row's own
  `date` scopes it. Finishing the game clears `prog` and locks the score for the day.
· **Review and practice in the four active games.** The same dated row retains a small `run` snapshot.
  Common Thread uses it for the board. What share? and How far? retain guesses and outcomes.
  Find it retains the places dealt, including any substituted historical target, and the share marks.
  Its unfinished first miss stays in `prog` with the pin position and selected map features.
  `dailyLocked` offers review when a snapshot exists. Review and practice preserve the original score,
  discoveries, achievements and play count. Archived puzzles never use these snapshots.
  The daily chest unlocks on completion of all four and requires a press to claim.
· **A PICTURE IS ENLARGEABLE ONLY AFTER THE REVEAL** (same request), and it calls `openImageViewer`
  directly rather than earning the `.card-img` class the delegated listener watches for: that class
  carries a fixed 16:9 frame and a `height:100%` on the picture inside it, so adopting it at the reveal
  would RESHAPE the picture the reader is looking at. It is held back for the same reason the caption is
  — the viewer's meta bar carries the title and the credit, both of which name the subject.
· **A NEW GAME IS WIRED IN SIX PLACES AND FIVE OF THEM FAIL SILENTLY**: `PAGES.<key>`, the `valid` route
  list, `PAGE_META`, `DAILY_GAMES`, `GAME_NAMES` + `GAME_SET_WORD`, and the tile plus its click handler in
  `PAGES.home`. `test-minigames.js` asserts all six, against the tiles the home page actually paints.
· **THE DAY'S DRAW IS THE SAME DRAW FOR EVERY READER, AND `dayPick(key, arr, n)` IS THE ONE WAY TO MAKE
  ONE** (Aug 2026, on a bug report: two readers comparing True or False scores had been answering
  different statements). A daily game's score is written to the tile as TODAY'S, shown beside a
  site-wide average on the tile's own record card, and read off a friend's account beside your own — so
  a set drawn from `Math.random` makes every one of those comparisons a comparison of two different
  tests, silently. Six of the nine were seeded off `todayStr()` already; **Multiple Choice, True or
  False and Who said it? were not**, and now are. `dayPick` is `pick`'s seeded twin — same signature,
  same shuffle, the day in place of the entropy — and lives beside `gameLockedToday`. **NEVER `pick`
  IN A GAME'S DRAW**; the one legitimate `Math.random` left in the games is Common Thread's Shuffle
  button, which is the player jumbling their own board rather than a draw.
  **The key names the DRAW, not the game**: a round draws its questions and then its options, and two
  draws sharing a seed shuffle in step, which on a four-option round puts the answer in the same
  position every round. And a per-round key carries something STABLE about that round — the card's id,
  the pool index — never its position, which would move every later round's options the day an earlier
  card left the pool, and never a LOCALISED string, which would deal a Spanish reader different
  decoys. It reads the reader's OWN day boundary, like the lock and the streak: everyone sharing a date
  shares a quiz, which is the guarantee — not that the planet turns over at once.
· **ONE PLAY A DAY** (`gameLockedToday(root, key)`, called as each page's first act) — every game is
  daily, its rounds are drawn once and its score is today's, so a second run is a run with the answers in
  hand. The placard wears the game's own tile icon (`ICON`, at module scope so the tile and the placard
  cannot disagree). Each records `S.games[key] = { date, played, won }` through `markGamePlayed`, where
  **`won` is a PERFECT score, not a play**.
· **A PLAYED TILE WEARS ITS STATE — the tile's OWN hue is swapped, not painted over** (`--gt-accent`,
  Sep 2026, on request, choosing design 8 of eight rendered alternatives). Unplayed, a tile washes in
  its game's colour with a corner ornament; played, that whole treatment — the wash, the left bar, the
  hover border, the focus ring, the title — turns green, or gold on a perfect score, and one very
  large tick is washed across the tile behind the words. **THREE ANSWERS CAME BEFORE IT AND ALL THREE
  PAINTED A NEW SHAPE ONTO THE TILE**: a full fill, then a small corner mark (a green disc, a gold wax
  seal), then a green/gold BAND across the top of a phone tile with a big white tick on it — the last
  rejected twice in the words "I still don't like how the gold/green completed minigames tiles look".
  Re-tinting the shape the tile already has is what none of them tried.
  **`--gt-accent` IS WHY IT IS A SMALL CHANGE, and it exists because `--tile` CANNOT BE RE-SET**: the
  game's hue arrives inline (`style="--tile:…"`) and an inline declaration beats any selector without
  `!important`, so `.done` sets a SECOND property that every treatment reads and which merely defaults
  to `--tile`. One line per state, and every derived rule — including the synth, arcade and gazette
  overrides — followed by being repointed once.
  **THE CORNER MARKS ARE CLIPPED TO 1px, NEVER `display:none`.** `.gt-check` / `.gt-seal` carry
  `role="img"` and the aria-label, and are the only thing on the tile that STATES the completion; the
  tick is decoration and says nothing. Same trade the folded grade bar makes with its labels. Scoped to
  `.game-tile`, since the review banner draws the same two marks and still shows them.
  **WHERE THE TICK SITS IS THE ONE THING THAT NEEDED A BREAKPOINT**: a phone tile is nearly square with
  its words along the foot (the tick goes bottom-left, and the title is read over it — the arrangement
  that was chosen), where a wider tile is a letterbox with an empty right half and the same placement
  lays the tick through the title. All nine `won` on one day is still the **Clean Sweep** badge and a
  chest, and the badge gets harder each time the grid grows, deliberately.
  Guarded by `test-minigames.js`'s `[home]` block, which asserts the accent really switches, that the
  left bar is painted from it, that the tick is drawn — and that the state is **still stated in words**.
· **AND IT TURNS OVER TO ITS RECORD** (`gameBackHTML` / `flipGameTile` / `gameStatsPost` /
  `gameStatsLoad` / `.gt-face` / `.gt-back`; Aug 2026, on request). A HOLD flips it — `wireHoldMenu`'s
  own gesture, the deck rows' and the review banner's, so a tap still opens the game and the guard that
  swallows the click after a hold is the same one. Four things.
  **THAT GUARD'S WINDOW IS MEASURED FROM THE RELEASE, NOT FROM THE FIRE** (Aug 2026, on a bug report:
  "the minigame tiles … when flipping them they immediately flip back"). `wireHoldMenu` fired at
  `HOLD_MS` and armed the swallow for 700ms from THERE — but the click it has to swallow is dispatched
  when the finger comes UP, so a reader holding a tile for a second and a half to see what happens
  released past a window that had already shut. The click then reached `onTap`, which on a flipped tile
  means "turn it back": the record appeared and vanished in the same gesture, and **the longer you held
  the more reliably it did**. The release re-arms it. Measured through CDP touch input — a 600ms hold
  flipped and a 1,400ms hold flipped and instantly unflipped — and **a synthetic `el.click()` cannot see
  this at all**, never following a real pointer sequence, which is why nothing caught it.
  **AND THE BACK IS A DIFFERENT LAYOUT ON A PHONE** (same report: the stats "don't display correctly on
  mobile"). Three tiles to a 390px row is about 110px each, and the back was two columns of three rows
  plus a heading and a footer — measured, 167px of content in a 110px box, clipped by the tile's own
  `overflow:hidden` into two 34px columns of overlapping half-words. So the columns STACK, the type comes
  down a step, "Tap to play" goes (a phone reader knows a tile is tapped) and the SITE half falls back to
  a one-line form, `.gtb-brief`, **emitted beside the full one and chosen by the stylesheet** rather than
  by a breakpoint read in JS. Every state keeps its own short form — "Not collected", "Unavailable",
  "None yet" say three different things, and collapsing them to a dash would tell a reader nobody had
  played when the truth is that this site does not count.
  **THE SITE-WIDE HALF IS A POOLED COUNTER TABLE** (`game_stats` + `bump_game_score`, section 15 of
  `.claude/supabase-schema.sql` — **the user must run it once**), for the reason the community card
  rating is: `progress` is RLS-scoped to its owner and their friends, so there is no averaging across
  readers from the tables the site already had. **A project without the block says so in a sentence**
  rather than showing a zero, which reads as "nobody played" — and a fetch that merely FAILED says
  something different again, since claiming a site does not collect a figure because a connection dropped
  is a claim made out of a dropped connection. **THE DAY IS THE SERVER'S UTC DAY**, not the reader's, and
  the tile says "today" without claiming it is theirs. **THE FLIP IS 2D AND THAT IS FORCED**:
  `.game-tile` carries `overflow:hidden`, which flattens `transform-style` to `flat`, so a 3D rotation
  would show the back mirrored — two `scaleX` squashes about opposite origins read as one card turning.
  **AND THE TWO HALVES SWAP `aria-hidden`**, or a flipped tile reads out its front and never its record.
· **A MAP LABEL IS NOT A QUESTION** (`FINDIT_NAMES` / `finditName`, Aug 2026, on a bug report: "when the
  Find it minigame says what state to find, it should differentiate between the two Congos"). A Find it
  round's name comes straight out of `world.js`, whose labels are written to FIT ON A MAP: they are
  abbreviated ("Dem. Rep. Congo", "Central African Rep.") and, in one case, genuinely ambiguous —
  **`Congo` is the everyday name of the Republic of the Congo AND of its neighbour**, so "Find Congo"
  asked a question with two right answers and marked one of them wrong. A declared table gives the ROUND
  TEXT a reader-facing name and nothing else: the answer is still matched on the map's own label, so
  this cannot change what counts as correct. Every key is a label `world.js` actually carries, and the
  four abbreviations it does not cover are the four that no `countryDesc` lets into the pool.
· **WHAT YEAR? LISTS ITS FIVE IN ORDER, AND ITS YEAR IS STEPPED AS WELL AS DRAGGED** (`wyOrder` /
  `.wy-readrow` / `.wy-step`, Aug 2026, on request). All five clues share ONE year, so the only order
  they can be listed in is the order they HAPPENED — which needs a month and a day, and `whatyear.js`
  recorded none: a 1066 puzzle opened on Edward's death in January, jumped to Halley's comet in April,
  then put the fleet sailing from the Somme after the battle it sailed to. **`d` is a `"MM-DD"` sort key
  and is never shown**, which is what keeps it inside the pool's own rule that an entry may not name a
  date. **91 of the 98 entries carry one and seven deliberately do not** — the sack of Zhongdu (May or
  June, depending on the source), four of 1517's Ottoman entries, the finding of the Dead Sea Scrolls and
  1960's seventeen independences, which is a whole year rather than a day — and those sort last: a
  made-up day reads exactly like a researched one, and an unordered entry costs the reader nothing.
  The chevrons step the marker one tick and repaint through the SAME `paint()` the slider does, since
  a second writer would be a second answer to "where is the marker"; their disabled state is recomputed
  on every paint, because a wrong guess narrows the rail under them.
· **THE CROSSWORD IS NOT CARD-FED, AND IS THE ONLY GAME THAT WAS AND STOPPED** (`crossword.js`,
  `xwPool`; Sep 2026, on request: "the crossword puzzles should no longer use questions from the cards;
  create completely unique, simple history-based crossword puzzles"). A card question is a CLOZE written
  round a blank, 20–34 words by house rule and carrying markup — a paragraph where a grid wants a phrase
  — the pool was whatever the deck happened to hold, and a reader who had studied the card had already
  seen the clue. `crossword.js` is the game's own bank of 1237 answers of 4–11 letters with a short clue
  each, on `whatyear.js`'s model and under the rules in its header. **Measured over 730 days: no blank
  day, all nine entries every day, and 730 DISTINCT grids** where the card pool had collapsed to 60.
  `check-style.js` reads the file (rule 4 only — a four-word clue has no business carrying a card's
  conventions), and `test-difficulty.js` asserts the game no longer reaches for the cards.
· **`event` IS TOO BROAD TO BE A COMMON THREAD CATEGORY** (Sep 2026, on a report). It is the site's kind
  tag for anything that HAPPENED and held 51 terms — a naval battle, a volcanic eruption, the
  decipherment of a script, a flood myth — which is not a group a solver can see. In `THREAD_BROAD` with
  the other sixteen. Sweeping 730 days without it: still 0 blank days, 728 distinct puzzles, and 42
  categories reachable rather than the handful `event` was crowding out.
· **`institution` IS TOO BROAD TOO** (2027-01-02, on request: "Remove the 'institutions' category … it's too broad"). In
  `THREAD_BROAD`; the tag stays on the terms, and a subject row may still name it as a kind.
· **A DAILY POOL IS SEEDED AND ITS ANSWER MUST BE REACHABLE** — the crossword's letters must fit its own
  squares, What year?'s answer must sit on a tick of its own rail, and Common Thread's four groups must be
  provably disjoint. Each generator retries rather than giving up, and a starved pool is the failure mode
  to watch: **a generator that works on a large pool can fail on a third of days when the pool is narrowed,
  with nothing on the page to say so.**

## Phase 4, Stage A and B: Find it on the engine (Oct 2026; the default since Stage B)

**Stage B (Oct 2026): this is the DEFAULT board** — `PAGES.findit` plays on the engine unless `localStorage["folio.atlas2.preview"]` is `"0"` (the way back, `#map2?preview=0`, kept for one release) or the engine cannot start (no WebGL2, a refused bundle), when v1's board (the Atlas page in game mode, below in this file) plays the same day. **`test-minigames.js` guards v1's board and game logic, so it sets the switch to `"0"` for every context it opens**; the engine's board is guarded by `test-atlas-embed.js` §1 and §6 and `test-findit-learn.js`.

Played on the engine, `PAGES.findit` plays on `atlas/atlas-windows.js` `findIt` instead of the v1 Atlas page in game mode. **The game does not change**: the same five rounds (a copy of `finditPools` /
`buildGameRounds`, asserted equal to v1's by `test-atlas-embed.js`), the same wording, two tries, "found" as the score, one play a day (`gameLockedToday`). What moved is the board and the judging: the board is the engine at
the round's year (the Full Atlas's states and peoples for an area round); the pick, miss, find and answer are highlights; a country or a state is scored by the ID pass (the entity ids under the tap) against the entity
the round names (`atlas/data/card-faces.js` for a country, `pol:<slug>` from the card's polity link for a state); a place is still scored by distance and an extent with no polity behind it by its own ring.
**KNOWN ISSUE, UNRESOLVED (reported Oct 2026): Find it sometimes scores a tap clearly inside the correct polity as wrong, with "X km away".** A reader put the pin well inside the borders of the polity named and got "N km away — one more try!". Not reproduced. What was checked: an AREA round is judged by the ID pass (`commit()` in `atlas-windows.js`: the `pol:<slug>` ids under the tap, `hubRef.idsAt`, against the round's frozen `slugs`), and the km figure comes from `edgeKm`, which measures to the nearest VERTEX of the frozen v1 ring (`atlas/data/findit-areas.js`), not to its edge. In a headless sweep of ~25 rounds across 12 dates, taps at points inside the frozen ring returned the target id every time except where no state is drawn at all (`ids` empty: the frozen ring covers ground `history.bin` leaves empty). Country rounds only mis-score microstates, territories and disputed areas (N. Cyprus, Kosovo, Western Sahara are their own faces). Leads not yet run to ground: a tap landing where a different polity overlies the target's drawn face (the pick returns the top face only), a slug in `findit-areas.js` that no longer names the drawn entity for its year, and `edgeKm` reporting a distance for a tap that is inside the DRAWN border but outside the frozen ring. Next step: a sweep of every key in `ATLAS_FINDIT_AREAS` against the drawn faces for its year (`idsAt` with `year` set), then decide between accepting a tap inside the ring as well as the id match, and a multi-face pick.

**REMOVED (Oct 2026, on request — "remove this whole window/section for all questions/answers"): the reveal opens NO panel now.** A round ends on the question's own card ("Found it" and Next); `revealPanel` survives only to record a first-seen country on the Atlas silently (`study.discover`). `test-findit-learn.js`, `.fi2-reveal*` and `.fi2-learn*` are gone. What follows is the history of what the panel was.

The reveal opened THE LEARN PANEL (Phase 4c; `atlas-windows.js` `revealPanel`) where v1 opened its country panel (`showCountryPopup`) and card stack (`showMinePopup`): the place's name, "New discovery!" for a first-seen country (the `placesSeen` register v1 wrote, no sound in a game), a country's prose (v1's `stripInfoNoise`, through `sanitizeHTML`), a state's year, **the place card's list of cards** (`AtlasStudy.cardsFor`: the reader's own first, the cap and "and N more", the collection beside each, "studied"), each a link to the card's own address, a Next button in the panel, a close button and Escape. v1's swipe through the cards' answers is not rebuilt — a card is one tap away. A hub that began on a war window's slice (`history-wars.bin`) is recreated for Find it (`AtlasEmbed.ensure({ needHistory: "full" })`): an area round asks for any year. Re-run: `test-minigames.js` (v1), `test-atlas-embed.js` section 6 and `test-findit-learn.js` (plays a seeded day on both boards and compares the panels).

**The pick and the flat colour (Oct 2026, the owner's phone: "clicking countries does not light them up as it should"; "historical states are displayed in varying colours").** *Causes:* the pick was a blue wash (alpha 0.30) with an outline on a country round only; on an area round `atlas.js` `put` replaced the state's own fill by the pick's colour (no outline, no glow — `atlas-embed.js`'s past-year branch had no mask pass), which among states in the history's own golden-angle hues read as one more hue, not a selection; a place round showed a thin blue cross. An area round drew the year's states in `entColourAt`'s hues, a clue the borders already give. *Now:* the pick is the card windows' own selection — `TINT_SEL` gold, alpha 0.24, outline and glow — on a country AND on a state of the year (highlights carry `exact: true`: a past year's tint takes the highlight's own alpha as a 4th number, so it is the same translucent blend over land as a modern country's; the outline comes from a mask pass of the year's states, `E.setMask` — those states white at full alpha, every other state, the borders and the peoples black); `win.flash()` draws one fast frame (the fill, at once) and the full frame with the outline and glow follows within 140 ms; an area round is `layers.flat` (`E.setFlat`: every state in `palette.land`, the history border in `palette.border` at a modern border's width — the Atlas page's own year map is unchanged); where there is no region to light (a place round, a tap on no state of the year, an area round on the still renderer, which has no states) the pick is the same gold marker; the still renderer outlines a highlight that says `exact`. The peoples' stipple is unchanged (a presence, not a state). Re-run: `test-findit-pick.js` (pixels at 390 × 844 touch and 1280 × 800), `test-window-fallbacks.js` section d (Canvas 2D), `test-findit-learn.js`, `test-atlas-embed.js`.

## Find it: a sea or an ocean is scored on its outline (2026-10-31, on a report)

A place round was scored by the distance to ONE point (150 km), which is right for a town and wrong for water: the
Atlantic's locator point is 0°, 30° W, and a tap in the middle of the North Atlantic was "4,045 km away". A point round
whose name is a Natural Earth marine polygon's (36 of them: the oceans, seas, gulfs, straits and bays the cards ask
for) is now scored on that outline — inside it, or within `FI2_WATER_SLACK_KM` (50 km) of its edge, is found, and a miss
reports the distance to the nearest edge (`fi2WaterRings`, `fi2EdgeKm` in `atlas-windows.js`). The outlines are
`atlas/data/findit-waters.js`, generated by `.claude/atlas-build/build-findit-waters.js --install` (lazy, bundle
`atlas2findit`, ~110 KB); a sea's IHO subdivisions are joined to it (the Aegean into the Mediterranean — `PARTS`), an
ocean's marginal seas are not (the Caribbean is its own round). A lake keeps the point rule. Re-run the builder after
adding a water locator card, then `build-credits.js --install`. On a phone Find it's board is full-bleed, as How far?'s
is, with its zoom stack at the foot.

## Find it: an area round needs a face on the board (2026-11-15, on a report)

The report: "it asked me to find East Slavs and Clovis Culture. But that one has no borders or area displayed on the map … places without
borders, areas, dots, icons etc. on the map should not be in the Find It minigame." *Cause:* the board draws an area round only as its
polity's face in the round's year (`targetIds` → `pol:<slug>`); the 14 area stacks with no entry in `findit-areas.js` (a people's or a
culture's authored extent — East Slavs, Clovis culture) had no face, so the reader hunted over blank land and was scored on an invisible
ring. *Fix:* `fi2Pools` deals an area only when `datedAreas` gives it slugs; every one of the 103 dated areas resolves to a polity of
`polity-index.js` mapped in its year (checked when the rule was written). This changes the deal on dates that drew one of the 14.
Point rounds (a city on today's map) are unchanged: the countries' borders are the board there.

## True or False: an admin edits or removes a statement from inside the game (2026-10-29, on request)

> "As an admin, allow me to edit and remove True or False minigame questions."

The admin list (Admin → Quotes, last of the three pools, now headed **True or False**) had done this since Sep 2026 but sat
below two other lists and was not found. An admin now gets an **Edit / Remove** bar under the statement in each round and
under each row of the results. Both doors write through the same functions — `tfFormHTML`, `tfFormSave`,
`tfToggleRemoved` beside `truefalsePool` in `app.js` — into `ADMIN_EDITS.truefalse`, keyed by the statement's shipped
English `q` (null = removed), so an edit travels through `content_overrides` like every other. The game keeps each pick's
shipped key (`truefalseKeyed`), so a saved edit rewrites the round in place; a removal takes effect from the next draw.

## How far? — the distance game (2026-10-30, on request)

The request: "the user is shown an atlas window where a line is straightly drawn between 2 random locations on the atlas. The user must guess how far the distance is between these 2 points in a straight line. If the user is within a 10% margin of the correct answer, they win. If it is outside of that margin, they lose the round." Five rounds.

- **Route and wiring**: `PAGES.howfar` (key `howfar`) in `app.js`, wired in all six places (`PAGES`, `valid`, `PAGE_META`, `DAILY_GAMES`, `GAME_NAMES` + `GAME_SET_WORD`, the tile in `PAGES.home`). The game itself is `howFar` in `atlas/atlas-windows.js`, beside Find it, on the same headless hub (`AtlasEmbed.view`); the places come from the lazy bundle `atlas2gaz` (`atlas/data/gazetteer.js`, the file the Atlas page already loads). It is the TENTH daily game, so the Clean Sweep badge and the daily chest now ask for ten, the home grid's desktop 3 × 3 gains a fourth row of one tile, and the sweep miniature is two rows of five.
- **"Random locations" are named places, not random coordinates**: a random point is open ocean most of the time and has no name to ask about. The pool is the gazetteer's capitals of rank ≤ 3 and cities of rank ≤ 1 (197 names); a question names each with its country.
- **The draw**: seeded on `"howfar-" + todayStr()` (the same five for everyone). One round per distance band, dealt in a seeded random order since 2026-11-03 (on request; it was shortest first) — 300–1,500, 1,500–3,500, 3,500–6,000, 6,000–9,000, 9,000–12,500 km — ten different places. Swept over 730 days: every day deals five.
- **"A straight line" is the great circle** (the shortest path over the surface, drawn as a slerp of the two points); the distance is the haversine on a 6,371 km sphere, within about 0.5 % of the ellipsoid — far inside the margin.
- **The judging**: one guess a round; won when |guess − distance| ≤ 10 % of the distance. An empty guess is refused, not scored. A reader on imperial units (`unitSystem()`) guesses in miles; the margin is a ratio, so nothing else changes. A perfect run is 5 / 5.
- **Distance feedback.** The inclusive bounds use the full distance in kilometres. A loss that rounds to 10% says “just over 10%”. The comparison bars use a shared scale and the next question shows the previous route. The recap identifies the smallest relative error.
- **The board**: the card sits at the FOOT of the board (`.howfar .hf-game`) and `fitOf` zooms and centres the line in the free area above it. The distance label appears on the line only after the guess.
- **The reveal colours the guess** (2026-10-30, on request): the reader's number is `.hf-guess.ok` (`--good`, green) inside the margin and `.hf-guess.no` (`--zh`, the games' red) outside it — the pair True or False and Multiple Choice already use, so it follows every theme.

Re-run after touching `howFar`, `hfRounds` or `PAGES.howfar`: `node .claude/test-howfar.js` (and `test-minigames.js` for the wiring).

## What share? — the pie-chart game (2026-10-31, on request)

The request: "a new minigame where users have to guess percentages. They are shown a pie chart and have to drag within this pie chart to select a certain portion of it to answer a question. For example, what percentage of the world population lives in India? If they are within a 10% margin of the correct answer, then they pass. There should be 5 questions per. And each time the answer is revealed, it should have a small explanation paragraph and cite at least 2 sources to ensure that the information is accurate."

- **Route and wiring**: `PAGES.pie` (key `pie`) in `app.js`, wired in all six places (`PAGES`, `valid`, `PAGE_META`, `DAILY_GAMES`, `GAME_NAMES` + `GAME_SET_WORD`, the tile in `PAGES.home`). The tenth game in play (the Picture round is dormant), so the Clean Sweep badge and the daily chest asked for ten again (nine since Multiple Choice went dormant the next day); the sweep miniature's two rows of five fit it.
- **The pool is `pie.js`**, lazy (bundle `pie`, `ensureData("pie")`), never on the eager path: `{ q, a, why, cat, src }`, `a` a whole per cent from 2 to 98. The reveal reuses True or False's apparatus (`tfWhyHTML`, `sourcesHTML(…, { shut: true })`, `tfWireWhy`), so the explanation carries footnotes, glossary links, units and spelling exactly as that game's does.
- **Two sources at least, checked**: `node .claude/check-pie.js` (CI's fast gate) refuses a question with fewer than two DIFFERENT works (counted on the URL), a marker with no source or a source with no marker, American spelling, markup the sanitiser drops, an explanation over 600 characters and an answer outside 2–98. A figure that moves with time names its year in the question.
- **The margin is ten PERCENTAGE POINTS**, not ten per cent of the answer: the answer is already a percentage, and a relative margin would give a 3 % answer a window of 0.3 of a point. |guess − answer| ≤ 10 wins; 10 off wins, 11 off loses.
- **The pie is a slider**: a press or drag anywhere on it sets the slice from twelve o'clock clockwise to the pointer, in whole per cent, and a drag over twelve o'clock stops at 0 or 100 rather than wrapping (a fresh press is taken where it lands). `role="slider"` with arrows ±1, Page Up/Down ±10, Home, End and Enter to lock in; the ‹ › buttons step one point. It starts at 50 %.
- **The reveal**: the reader's slice turns green inside the margin and red outside it (`--good` / `--zh`), the answer is drawn over it as a dashed outline, the verdict names both figures and how far off, then the explanation and its sources (shut by default, as on the Picture round).
- **The draw.** `dailyPieIndices` shuffles blocks within a shared cycle and uses `dayPick` to order the day's five. With at least 40 questions, seven full days separate repeats, including across cycle boundaries. A perfect run is 5 / 5 within the margin. The recap reports exact hits and mean absolute error in percentage points.

Re-run after touching `PAGES.pie`, `pieSlicePath` or `pie.js`: `node .claude/check-pie.js` and `node .claude/test-pie.js` (and `test-minigames.js` for the wiring).

## What language? — name the language of a passage (2026-11-09, on request)

The request: "Create a new minigame titled What Language? In this minigame, users will be presented with a brief paragraph from a random language, and they must guess what the language is by guessing from four options. Ensure those four options are all languages from the same language family or at least similar languages to make it more difficult. Find appropriate brief paragraphs from 200 of the most spoken languages in the world to draw the questions from."

- **Route and wiring**: `PAGES.whatlang` (key `whatlang`) in `app.js`, wired in all six places (`PAGES`, `valid`, `PAGE_META`, `DAILY_GAMES`, `GAME_NAMES` + `GAME_SET_WORD`, the tile in `PAGES.home`). It is the tenth game in play, so the sweep and the daily chest ask for ten again (the miniature's two rows of five fit it); the tile's deep petrol `#206878` is in `GAME_HUE`.
- **Every passage is the same text: Article 1 of the Universal Declaration of Human Rights.** It is the one short paragraph that exists, officially translated and freely reproducible, in every one of the 200 languages, so no passage is Folio's own writing, none can be invented, and the reveal can print what it means in English. The texts are the UDHR in XML project's transcriptions (`github.com/eric-muller/udhr`, the successor of "UDHR in Unicode"), only those at its stage 3 or above (a checked text; stage 2 files carry no text or the wrong document — Chuvash's "Article 1" is a different text).
- **The pool is `whatlang.js`, GENERATED** — lazy (bundle `whatlang`, `ensureData`), never on the eager path, never hand-edited. `.claude/whatlang-languages.json` is the authored part: one row per language, `[UDHR file key, id, English name, family, branch, like?]`. `node .claude/build-whatlang.js <udhr-checkout>` reads Article 1 from each file and writes the pool; `--check` fails when it lags; `--verify` (CI, offline) checks the shape: exactly 200, every field, unique ids and names, 40–700 characters, no markup, every `near` / `like` id known.
- **Which 200**: widely spoken languages that the project has a checked text for, one row each, chosen across every major family. It is not a ranked "top 200": speaker rankings disagree and Folio prints no speaker figure. Several large languages have no checked text there and are missing for that reason alone — Odia, Assamese, Sindhi, Awadhi, Chhattisgarhi, Marwari, Santali, Kashmiri, Sorani Kurdish (the project's `ckb` file is a copy of the Kurmanji text) — and would need another sourced text.
- **The decoys are the language's nearest relations** (`whatLangDecoys`): every other language scores same branch 4, same family 3, in the answer's hand-picked `like` 3, same script 2, and the top three are taken, ties broken by a shuffle seeded on the day and the answer. So a relation always outranks a stranger that shares the script (Arabic gets three of Hebrew, Maltese, Amharic and Tigrinya — its family, as asked), and within a family the same script wins (Hindi gets Marathi, Bhojpuri, Maithili or Nepali, all Devanagari). `like` exists for a language whose family has fewer than four members in the pool (Korean, Japanese, Basque, Georgian, Mongolian, Armenian, Sango…).
- **`near` keeps the game answerable**: the builder measures every pair's character-trigram Jaccard and lists a pair at ≥ 0.6 as `near` — two texts no reader could tell apart. They are never offered together. Today only Spanish ~ Galician; the two that were identical (Bosnian = Croatian, the `ckb` = `kmr` copy) were dropped from the list instead.
- **The passage** is `.verbatim` + `notranslate` (the spelling and units passes and a browser's translator leave it alone), set upright in the serif, `dir="rtl"` where the project marks the language right-to-left, and carries **no `lang` attribute**, which would have a screen reader announce the answer.
- **The reveal**: Correct / Not quite with the name, the family › branch and script, the English of Article 1, and two sources (the UN resolution and the project's file for that language). The draw is `dayPick("whatlang", …, 5)`; a round answered stays answered (`setGameProgress`), cleared at the end; the lock is `gameLockedToday`; a perfect run is 5 / 5.

Re-run after touching `PAGES.whatlang`, `whatLangDecoys`, `whatlang-languages.json` or `build-whatlang.js`: `node .claude/test-whatlang.js` (it checks every one of the 200 languages' decoys through the page's own dealer) and `test-minigames.js` for the wiring.

## Share result, and the admins' games archive (2026-11-14, on request)

**Share result**: every daily game's results screen (and the "Played today" placard, score only) carries a
`.gshare-open` button built by `gameShareHTML(key, score, total, grid, note)`; one delegated listener opens
`openGameShare`, a `deckSheet` with the spoiler-free text (game, day, score, one square a round), the
platform's own share sheet where `navigator.share` exists, Copy (`copySelText`) and plain links to the
public web share addresses of X, Bluesky, Facebook, Reddit, WhatsApp, Telegram, LinkedIn and Threads
(`SHARE_TARGETS`, new tab, `rel="noopener"`; no SDK, nothing fetched, CSP untouched). Find it and How far?
reach the helper through `atlas2Ctx`.

**The games archive** (`#gamearchive[/<date>/<game>]`, an `ADMIN_ROUTES` entry, linked under the home grid
for admins only): every draw seeds on `gameDayStr()`, which is the archive's `GAME_DAY` while an archived day
is played and `todayStr()` otherwise. **The archive is a sandbox**: with `GAME_DAY` set, `markGamePlayed`,
`setGameProgress`, Timeline's `S.chrono`, the crossword's letters (kept in memory) and Find it's discoveries
write nothing, `gameProgress` resumes nothing and `gameLockedToday` locks nothing; `route` clears it on the
way to any other page, and the banner says "Archive — not recorded". The day runs from yesterday back 365
days (the code keeps no start date). An archived day replays TODAY'S pools on the past seed, so a day whose
pool has changed since deals what it would deal now. `test-minigames.js` shims `gameDayStr` for its Node sweep.


## Today among friends (2026-11-15, on request)

Every results screen goes through `gameShareHTML`, so the board (`gameFriendsHydrate`) rides under its Share
button and a new game gets it for nothing. **Nothing new is stored or synced**: a day's result is already
`S.games[key]` (`{ date, played, won, s, n }`) in the progress blob, and an accepted friend's blob is readable
under the existing RLS; the board asks for that one key (`/progress?user_id=in.(…)&select=user_id,games:data->games`),
at most once a minute (`_gfCache`). A friend counts as having played when their record's `date` is today's
`todayStr()`; their figure is as fresh as their last sync. Ranked by won, then score share; ties share a rank.
Signed-out readers and the games archive get no board; a reader with no friends gets one line pointing to the
Account page.

## Who is this? — name the person in a portrait (2026-11-19, on request)

The request: "the player is shown a picture of a historical figure and must pick, from four options, who it is." Five rounds.

- **Route and wiring**: `PAGES.whoisthis` (key `whoisthis`) in `app.js`, wired in all six places (`PAGES`, `valid`, `PAGE_META`, `DAILY_GAMES`, `GAME_NAMES` + `GAME_SET_WORD`, the tile in `PAGES.home`); the archive picks it up from `DAILY_GAMES`. It is the tenth game in play, so the sweep and the daily chest ask for ten. The tile's aubergine `#754B81` is in `GAME_HUE` (the note on the tile call has the sweep); the mark is a head and shoulders in an upright frame.
- **It is not the Picture round revived**: that game (dormant) names an object or a work of art; this one names a PERSON from a picture that depicts that person, and it draws its answers from the cards through `gameCardIdSet()`.
- **The pool rule** (`.claude/build-whoisthis.js`, applied offline over the joined cards): tagged `person` and none of `mythology`, `hero`, `deity`, `god`, `legend`; not an artwork card; a picture whose title or caption says it depicts someone (portrait, bust, photograph, photographed, photo, statue, likeness, effigy) and names the card's person (a word of three letters or more of the answer); minus the builder's `EXCLUDE` — eight cards a read of every match rejected, each with its reason (a workshop, a god, a coin with two heads, a group photograph…). 199 cards on 2026-11-19; 92 distinct people once intersected with `gameCardIdSet()`.
- **Why the pool is a generated list**: `image` is a heavy field (`data-extra/<prefix>.js`), so the page cannot see which cards carry a portrait without fetching every collection. `whoisthis.js` (lazy, bundle `whoisthis`) holds only the ids; the page intersects it with `gameCardIdSet()` (one card per name: Caesar's two portraits are one person), deals five with `dayPick`, and fetches the heavy half of those five cards alone (`ensureCardExtra`). `node .claude/build-whoisthis.js --check` (CI's fast gate) fails when the list lags the cards — re-run the builder after adding or re-picturing a person card.
- **The decoys** (`whoIsThisDecoys`) are other `person` cards the games may deal, picture or not (only the name is shown), one per name: same collection 3, same era bucket 2, sharing the answer's `women` tag or both lacking it 3, plus `tagKinship`; the best three, ties broken by a shuffle seeded on the day and the card. There is no gender field: the `women` tag is the only signal, and a woman not so tagged can still be set against three men.
- **Nothing names the answer before the guess**: a neutral alt, no title, caption or credit, and the picture enlarges only after the guess (the viewer's caption names the sitter). Some pictures carry the name themselves (an inscribed herm, Cicero's socle) — that is the object, and the round is still a portrait. The reveal is the verdict, the picture's title and caption (minus a repeated credit), the card's abstract and its sources, shut.
- A round answered stays answered (`setGameProgress`), cleared at the end; the lock is `gameLockedToday`; a perfect run is 5 / 5.

Re-run after touching `PAGES.whoisthis`, `whoIsThisPool`, `whoIsThisDecoys` or `build-whoisthis.js`: `node .claude/test-whoisthis.js` (it checks every answer's decoys through the page's own dealer) and `test-minigames.js` for the wiring.

## Dormant games are one switch; Common Thread is household names only (2026-11-28, on request)

> "Make these minigames dormant: Timeline, True or False, Who Said It, Crossword." · "Common Thread should only include level 1
> difficulty terms."

- **`DORMANT_GAMES` in `app.js` is the one switch.** `DAILY_GAMES` is now DERIVED: `DAILY_GAMES_ALL` (the grid's full order)
  less `DORMANT_GAMES`. So a dormant game leaves the sweep, the meter's chips, the chest's count ("all 6"), the gilded chest,
  the games archive and the account page's tallies at once; `tile()` in `PAGES.home` draws nothing for a dormant key
  (`gameDormant`); `route`, the hashchange handler and the boot parse (`initName`) send its address home; and the idle warm-up
  skips its pool. Its page, pool file, `GAME_NAMES` / `PAGE_META` rows, `valid` row and admin editing all stay. **Reviving
  Timeline, True or False, Who said it? or the crossword is deleting its key from `DORMANT_GAMES` — nothing else.** (Picture
  round, Multiple Choice and What language? predate this: they are not in `DAILY_GAMES_ALL` or `valid` and have no tile, so
  reviving one of them is the old three-place change.) The chest's sentences that said "all nine" / "all ten" now read the count
  or say "all the daily games", so they cannot go stale again.
- **`test-minigames.js` still plays the dormant games**: the sections for the crossword, Who said it? and the seed check serve
  `app.js` with `DORMANT_GAMES` cut back to the old three (`revive`), proving the code still works; section 3a proves that as
  shipped each has no tile, its address lands home mid-session and at boot, and the sweep unlocks on the six in play.
- **Common Thread draws only from cards rated 1** (`THREAD_MAX_DIFFICULTY` in `threadEasyKeys`). The door is still
  `gameCardIdSet()` (rating ≤ `GAME_MAX_DIFFICULTY`, 2, for every other game); Common Thread narrows what comes through it.
  Measured on the shipped corpus: 541 eligible terms, and a puzzle on 730 of 730 days from 2026-11-28 (the pool is site-wide,
  not per scope). If it ever starves, the placard says so; there is no fallback to rating 2. `test-minigames.js`'s `[ct]`
  check re-derives the bar as 1.
- **Every authored pool is editable in Admin → Minigames** — see `docs/admin-editor.md` "Admin → Minigames".

## What year? and Who is this? are dormant (2026-12-10, on request)

> "Remove the 'Who is this?' and 'What year' minigames."

- Done with the one switch: `"whatyear"` and `"whoisthis"` added to `DORMANT_GAMES`. Four games stay in play (Find it, Common
  Thread, How far?, What share?), so the sweep and the chest ask for four. Pages, pools (`whatyear.js`, `whoisthis.js`,
  `build-whoisthis.js --check` in CI), names, meta and admin editing stay; reviving either is deleting its key again.
- `test-minigames.js` plays What year? revived (its `revive` patch) and lists both in section 3a; `test-whoisthis.js` serves
  `app.js` with `"whoisthis"` taken out of the list (so its tile check runs on the revived grid).
