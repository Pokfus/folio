# Map cards — a shape on a globe as the question

> **PHASE 5 (Oct 2026) — READ THIS FIRST; the body below is the history of v1's window.** The shape files this page names (`us-states.js`, `china-provinces.js`, `russia-subjects.js`, `world.js`, `world-capitals.js`,
> `us-cities.js`) and their builders (`build-us-states.js` …) are **deleted**, and so is `startCardGlobeV1`. A map card is drawn by the Atlas engine through the headless hub (`atlas/atlas-windows.js`,
> `docs/atlas-v2-card-windows.md`): `cardMapSpec` reads the card's `map` field (`{ layer, dot, zoom }`, and `key` only where the card's places cannot say it — **since 2026-11-15
> the key is the card's places**, the section below), and `atlas/data/card-faces.js` joins a key to an engine entity. What the remaining code needed from the deleted shapes — each shape's name, short code, label point, the box of its rings, the layer's dots and the
> neighbours of every key a card uses — is frozen in `.claude/atlas-build/frozen/layers.json` (`.claude/atlas-build/frozen/README.md`). `build-card-faces.js` reads it and writes `card-faces.js` and `card-neighbours.js`
> (`--check` in CI also fails when a card's layer, key or dot resolves to nothing), and `add-card.js` validates a new map card against it; **a card on a shape the table does not have needs the row added to `layers.json` first.**
> `CARD_MAP_LAYERS` in `app.js` shrank to `{ what, plural, points, pointsAlt, dotWhat }` (the words the card and the "describe the map" sentence use). Without WebGL2 (or with the bundle refused) the window draws on the engine's Canvas 2D
> path with the tint but without the outline glow, and when even that cannot start it prints one plain sentence (`.mc-plain-note`). The accessibility sentence under a map (Settings → Describe geography maps) comes from
> `card-neighbours.js`, the same grid-proximity rule frozen at build time. Re-run `test-map-cards.js`, `test-atlas-windows.js` and `test-window-fallbacks.js` after touching any of it.


## The key is the card's places (2026-11-15 — the old fields' later phase)

**A map card no longer names its shape twice.** It used to carry `map.key` ("California", a name in the layer's own
list) AND the heavy `places` ("adm1:usa:us-ca", the registry id `migrate-places.js` derived from the key). The two
are one fact: `atlas/data/card-faces.js` joins layer → key → entity id, that entity id IS the registry id, and the
join is one to one within a layer (every one of the 793 map cards that then had places carried exactly its keys'
entity ids — measured). So the key is retired and the windows read the places through the join.

- **The rule** (`cardMapKeys` in `app.js`; `.claude/map-places.js` `mapKeys` in Node, `build-card-faces.js` the
  same inline): a card's keys are its authored `map.key` where it has one, else every id of its `places` that is an
  entity of the layer, by its key there, in the places' sorted order. The browser reads the places from the heavy
  field when its bundle is in, else from the light index `card-places.js` (`atlas2places`); with neither (or no
  `card-faces.js`) the answer is `[]`, the markup's `data-map-key` is empty, and the WINDOW resolves the keys once
  it has loaded both (`keyCard` in `atlas-windows.js`) and writes them back into `data-map-key`, so the host
  contract holds once the window has its model. A sibling map card on another window is resolved the same way, and
  Find it loads `atlas2places` too (a world map card's country is its places).
- **What stays on `map`, and why.** `layer` — the question's words ("which state", "which federal subject") and
  which join; `dot` — the city the question asks about, a row of the layer's dot table, which no card's `places`
  carries; `zoom` — the frame. These are the question's format, not a place reference.
- **Where `key` stays.** Only where the places cannot say it: a layer whose entities are not registry rows (India's
  `india-states`, whose units live in `admin1.bin` — `docs/atlas-v2-admin1-layer.md` step 3 is unbuilt), and an
  ordered key LIST whose order the sorted places would lose (Cyprus, `gw-158` and `gw-658`: three polygons as one).
  `finishCard` drops a key only when the card without it gives back the same keys in the same order.
- **The places are derived through the same join.** `migrate-places.js` used to resolve a map key by NAME against
  the gazetteer, which left 28 keys ambiguous (Washington, Shanxi, Moscow and the Russian republics whose short
  names differ); it now takes the join's entity id (the layer's ISO code) when that id is a registry row, so all 821
  map cards resolve and those 28 gained their place (on the Personal Atlas and in the glossary's joins too).
- **Writing.** `add-card.js` still takes `map.key` as the AUTHORING input (an author knows "California", not
  `adm1:usa:us-ca`), validates it as before, then writes the card in the new shape (`finishCard`) and rebuilds
  `card-places.js` and `glossary-places.js`. Anything that writes map cards otherwise is followed by
  **`node .claude/migrate-places.js --finish`** — idempotent (a second run changes no byte); `migrate-places.js
  --check` (CI) fails on a key its places already say, and on a key-less card whose places name no shape of its
  layer. To CHANGE a key-less card's shape, change its places (`add-places.js`), not its `map`: an id of the layer
  added to its places is shaded too.
- **Why `locator` and `war` were NOT retired** (the same decision, recorded here because the question will come
  back). A locator's `name` and `at` are the card's own label and point — the registry's point is Wikidata's and
  differs on most cards (452 of 1,899 resolved locators within a metre, median 0.56 km, 90th percentile 8.8 km; the
  name differs on 334) — and 1,412 cards with an old field have no place at all; its `kind`, `area`, `spine`,
  `within`, `label`, `hide`, `alone` (2026-11-18: the place is drawn on its own card's window only, never as a sibling), `also`, `rivers`, `ask` and `zoom` are the drawing and the question. The sibling dots
  read every locator of a collection on the eager path, where `places` and the registry are lazy and the windows'
  hub deliberately loads no gazetteer. A war block's sides, outcome, names (the legend), authored extents, years and
  `group` are the question; its places are derived from it (`wars.js`, `test-war-sides.js`'s pinned hash) and say
  nothing about which side won. Retiring either would move dots, rename labels and lose data.

**Read this before touching the `MAP CARDS` block in app.js, `startCardGlobe` / `cardMapSpec` /
`cardMapHTML` / `mountCardMaps` / `cardFacts` / `CMAP_ZMAX` / `TINT_SEL`, `.claude/build-us-states.js`,
or before adding a map card.**

`CLAUDE.md`'s "How the app is wired" carries the operational summary — the two fields, that such a card
is kept out of every minigame by construction, and that its question is short by design. This file
carries the rest: why the format is built in rather than a community card type, why the globe is drawn
here rather than by reusing the Atlas, the fit arithmetic and the Alaska and District of Columbia
exceptions, the shared selection gold and the three attempts it took to prove it is a tint, the capital
dot, and the honest accessibility limitation.

- **MAP CARDS — a shape on a globe as the question** (the `MAP CARDS` block in app.js, just above
  `cardFrontHTML`; `us-states.js`; the Geography collection. Aug 2026, on request). The card shows a place
  shaded on a globe the reader can turn and zoom but not click, and asks what it is; the back names it and
  adds a box of figures. Two new card fields carry it — **`map`** (`{ layer, key, zoom? }`) and **`facts`**
  (`[[label, value], …]`) — and everything else about such a card is an ordinary curated card. Six decisions
  are load-bearing.
  · **IT IS A BUILT-IN FORMAT AND NOT A COMMUNITY CARD TYPE, and that was settled before anything was
    written.** A card type is templates plus scoped CSS and cannot run code — deliberately, since a type is a
    stranger's content and `sanitizeHTML` plus the CSP exist to keep it inert. A globe needs a canvas, an
    animation frame and pointer handlers, so it cannot be one, and the reasoning is worth keeping because
    the request said "a new card type" and the honest answer was that the machinery it needs is exactly what
    a card type may not have.
  · **THE MAP IS DRAWN HERE RATHER THAN BY REUSING THE ATLAS.** `PAGES.map` is one enormous closure holding a
    timeline, an editor, twelve layers, a search index and a game mode, all keyed to a full-bleed stage —
    none of which belongs in a 260px window on a study card, and half of which (clicking a country to open
    its panel) is exactly what this must NOT do. What is shared is the ARITHMETIC: `startCardGlobe`'s
    orthographic basis is the Atlas's `setBasis`/`proj`, so a state sits where the Atlas would put it.
  · **NOTHING IS CLICKABLE, which is the point of the exercise.** No click handler, no hit test, no hover.
    The pointer turns the globe and the buttons zoom it — a reader who could tap the shaded state and be
    told its name would not be studying. Asserted in `test-map-cards.js`, since a map that has become
    clickable looks exactly like one that has not.
  · **A MAP CARD IS KEPT OUT OF EVERY DAILY MINIGAME, BY CONSTRUCTION** (`gameCardIdSet` tests
    `cardMapSpec`). The games deal a question cold with no map beside it, so "the state shaded on the map is
    ____" is unanswerable there. Unlike `difficulty` and `undatable` this needs no editorial judgement and
    so needs no field: a card whose clue is its map is by definition unanswerable without it. It also means
    **`undatable` should NOT be set on one** — Timeline is behind that filter and can never reach it.
  · **THE FIT IS READ OFF THE SHAPE**, centred on Natural Earth's published label point and zoomed so the
    longest side fills a little over half the window, with `map.zoom` as an override no shipped card needs.
    (2026-12-10: the engine window now opens JUST FITTING the shape in its width and height — `fitView`, docs/atlas-v2-card-windows.md "The opening view just fits".)
    Fifty hand-tuned numbers would be fifty things to keep right. Two subtleties: the fit is taken from the
    rings NEAR the label point (`nearRings`, ±25°), or **Alaska's bbox spans the antimeridian and it opens on
    the whole planet** — while every ring is still SHADED, or the Aleutians drop out of Alaska — and
    `fitTarget` takes those rings as an ARGUMENT rather than narrowing `target.p`, since `shapes[i] ===
    target` is what stops the target being drawn twice.
  · **AND IT IS HONESTLY INACCESSIBLE TO A READER WHO CANNOT SEE IT.** A shape is the whole question, so
    there is no text alternative that does not give the answer away — an `alt` describing the outline has
    answered the card. The canvas says what it IS and what to do with it, and the answer is announced
    normally once revealed, so the card can be READ where it cannot be ANSWERED. That is the Picture round's
    position; it is stated in `docs/geography-card-plan.md` rather than papered over.
  **THE SHADED PLACE IS THE ATLAS'S OWN SELECTION GOLD, AND `TINT_SEL` IS HOISTED SO THERE IS ONE OF IT**
  (Aug 2026, on request — it was `--ochre`, which renders as a mid brown, then briefly a gold of the
  widget's own). That constant lived inside `PAGES.map`'s closure where a card could not see it, so the
  card had a second gold; it is module scope now, beside `CARD_MAP_LAYERS`, and the Atlas closes over it.
  **Two golds for one idea is exactly how they drift**, and this pair drifts INVISIBLY — a card and the
  Atlas are never on screen together, so a second copy is just a slightly different gold nobody can see is
  wrong. Hence `test-map-cards.js` asserts both halves: `app.js` defines `TINT_SEL` **exactly once** (a
  re-copied local inside the closure would shadow the module one in silence) and the canvas really paints
  it, with the expected values **read out of `app.js` rather than written into the test** — a literal
  there pins today's value instead of the rule, which is `test-tour.js`'s own lesson about a button's
  label.
  **AND THE TREATMENT IS SHARED TOO, WHICH IT WAS NOT FOR A DAY** (Aug 2026, on a second request: "the
  gold overlay doesn't really look the same as when I click a country on the atlas page"). The card
  filled SOLID with a darkened edge, on the reasoning that the Atlas tints at 24% because a country
  there sits over borders, cities, terrain and an era fill, where a card's land is a flat wash — so a
  24% tint would leave the answer barely distinguishable. That reasoning was written down here and in
  app.js and **it was wrong**, in the way this file keeps warning about: it was reasoned about rather
  than LOOKED at. The tint is most of what the Atlas's selection looks like, and at a card's zooms one
  state fills a third of the window, so it reads perfectly well. It is now the Atlas's three marks
  exactly — `fillA` tint, `shadowBlur 9` glow, `lineWidth 2.6` stroke in `TINT_SEL.line`.
  **The three numbers are written out rather than derived from `TINT_SEL.rgb`**: the outline is a
  LIGHTER amber than the fill and the glow lighter still, and deriving them from one triple is exactly
  what would quietly flatten that.
  **PROVING IT IS A TINT NEEDED THREE ATTEMPTS AND THE FIRST TWO PASSED ON A SOLID FILL.** Picking the
  fill out of a histogram by how WARM it is skips it entirely — a 24% tint is nothing like as saturated
  as the solid gold it replaced, `r - b` falling from 209 to 54 — so the check measured an antialiased
  fringe. SEARCHING the histogram for any pair of bulk colours satisfying the blend is worse: the glow
  lays the same gold over the land at every alpha there is, so some pair always satisfies it. What works
  is the pixel at the CENTRE of the window, which is inside the shaded shape by construction (`fitTarget`
  centres on the target's label point, and Natural Earth's label point is inside its polygon) — the land
  is then solved back out of the blend and required to be a real bulk colour on the canvas. Verified by
  reintroducing the solid fill and the darkened edge; each fails.
  **AND `h2r` HAD TO LEARN `rgb()`**, since `TINT_SEL` states its colour as a triple: without that branch
  `parseInt` reads it as NaN, `|| 0` makes it black, and the state fills BLACK — which reads as a
  rendering fault rather than as a colour that failed to parse.
  **THE FIGURES SIT BESIDE THE ANSWER, NOT UNDER IT** (Aug 2026, on request), as a sibling of
  `.answer-main` inside the coloured box — the slot `.answer-tr` already occupies on a Chinese card — which
  is what lets them be a two-column grid rather than a row that wraps. They cannot be inside `.answer-av`
  and be to the right of it. Below 640px `.answer` stacks, so "on the right" has nowhere to be and
  `.card-facts` goes back under the answer at full width, still two columns, which at 390px is what the
  tiles were sized for anyway.
  **`facts` IS NOT THE DATE LINE and the two are easy to confuse**: `isDateList` caps the date line at four
  rows and demands a number in every labelled row, so `Capital · Sacramento` cannot go there — the date line
  carries dates and the facts box everything else, and a card may have both (`CARD_FACTS_MAX` 8, plain text).
  **A CITY IS A DOT, AND A STATE ALONE CANNOT ASK ABOUT ONE** (`map.dot`, `window.US_CAPITALS`; Aug 2026,
  on request — "when the answer term is a city, it should appear as a dot on the globe, not just show the
  state"). A capital card shaded Rhode Island and asked for Providence, which says only which state: every
  capital card in a state's subdeck would have been answerable from the same picture as its state card.
  `map.dot` names a point in the layer's own `points` table (`CARD_MAP_LAYERS` gained `points` and
  `dotWhat`) and it is drawn as **the Atlas's own focus mark** — the same gold at full strength, the same
  5.5px radius, the same dark ring — on top of the shaded state, so the state answers "where" and the dot
  answers "which place". Its NAME is held back until the reveal, and the reveal labels the DOT where there
  is one, left-aligned beside it rather than centred over it, or the mark it names is under the word.
  **THE COORDINATES ARE GENERATED, NEVER TYPED** — `build-us-states.js` emits `US_CAPITALS` from the same
  Natural Earth download as the shapes (10m populated places), because fifty hand-entered coordinates are
  fifty chances to put a city in the wrong state and a dot a degree out still draws, inside the shaded
  state, on a card that looks entirely correct. **`cities.js` is the wrong source and was checked**: it is
  in the ~9.9 MB `atlas` bundle, and it drops sub-100k capitals, so Juneau is simply absent.
  **THE MARKER IS `FEATURECLA: "Admin-1 capital"`, NOT `ADM1CAP`** — that field does not exist in this
  vintage, so the first extraction returned zero and a rule testing only the flag ships a dotless deck in
  silence; both are read now. Each entry carries the state it is IN (`{s, c}`), which is what makes the
  card's claim machine-checkable: `add-card.js` refuses a dot the table has not got, refuses one whose `s`
  is not the card's own `key` (the dot would fall outside the shape), and warns if the answer is not the
  city. The test asserts the same three off the shipped files, plus that every capital falls inside its
  own state's bounding box.
  **`add-card.js` validates the key against the real data file** and suggests a near match on a typo, since a
  key naming nothing paints an empty window and throws; it also refuses extra phrasings on a map card and
  holds its question to 5–20 words rather than 20–34, the picture being the clue.
  **THE ZOOM CEILING IS WHAT THE POLYGONS SUPPORT** (`CMAP_ZMAX` 180), not what a place wants: at 3dp every
  vertex sits on a 0.001° grid, which is half a CSS pixel at 180× on a 340px window and a visible step past
  it. The District of Columbia is 0.15° across and wants roughly twice that, so it is the one entry of the
  layer's 51 that is capped — measured, and reported by name by the test so a second cannot appear quietly.
  Guarded by `.claude/test-map-cards.js`, which sweeps the fit over all 51 shapes, **asserts the VIEW rather
  than sampled pixels** (an earlier drag check compared two pixels and reported "the drag did nothing" on a
  globe that had turned four degrees — both samples sat on the same flat fill), and pins its own copy of the
  fit formula against app.js so it cannot go stale. Its **section 7 is the dot**, and both ends of it are
  needed because they fail differently and silently: a dot that never resolves leaves a perfectly good STATE
  card under a city's question, and a dot drawn but never named on the reveal leaves the reader looking at a
  gold speck nothing accounts for. It asserts the pure `TINT_SEL.rgb` triple appears in a small ROUND
  quantity — which on a card is the dot and nothing else, the outline being a different colour and the fill a
  blend of this one — and that `mc-failed` is NOT set, a missing capitals table being exactly what would take
  the dot away without a word. **Re-run after touching the `MAP CARDS` block, `startCardGlobe` /
  `cardMapSpec` / `cardMapHTML` / `mountCardMaps` / `cardFacts` / `CMAP_ZMAX` / `TINT_SEL` /
  `serializeCardData` / `revertCard` / `gameCardIdSet`, `.claude/build-us-states.js`, or after adding a map
  card.**

## The frame's own water, and the marks a locator carries (Sep 2026)

Three changes on one request — "modern capitals should not have their text labels shown, only their
squares", "Rivers in Italy in the Roman deck and Greek rivers in the Greek deck should have a much higher
resolution … and there should be more of them", and "Rome should always be visible in the Roman collection,
with a slightly larger red square as icon, and Athens should have the same in the Ancient Greek collection".
The rules are in CLAUDE.md's map-card bullet; the reasoning is here.

**A NAME ON THIS MAP BELONGS TO THE COLLECTION.** The capitals layer was labelled once the frame was a
region rather than a continent — a rule written so that a card about the Roman Republic, whose opening view
is the whole Mediterranean, would not name every capital from Nassau to Colombo. That guard was right about
the crowd and wrong about the principle: at any zoom close enough to pass it, Tirana, Valletta and Podgorica
were set in the same face and weight as Cumae and Veii, and a reader glancing at the map could not tell
which of the words were the collection's. The square is what that layer is for — it gives a site a seat of
government to be placed against — and the square survives untouched. `capAt`, the register the labels were
drawn from, is DELETED rather than left unread: a list nothing consumes is the next session's bug.

**A RIVER IS REPLACED, NOT SPLICED, AND NEVER CLIPPED.** The hi-res coastlines are spliced ring by ring
because a land border is shared with a neighbour and a hi-res copy over a low-res one traces the Alps twice.
None of that applies to a river: it is a polyline nothing else owns, so the honest fix is to draw the better
one INSTEAD — which is what `supersede` is for, and the only way a river can be doubled is if a name in the
region file that `rivers.js` also carries is missing from that list.

What was rejected is the obvious build: hi-res inside the region box and `rivers.js` outside it. `rivers.js`
is simplified at 0.05°, so the two chains are up to 5 km apart, and the box is well inside a card's opening
~50° view — the seam would be on screen, a river visibly stepping sideways as it left the frame. So a river
with any point in the box is taken at hi-res over its WHOLE course and its low-res entry dropped, Danube and
Rhône included. That is affordable only because a river is a thin thing: the Danube is 547 points at full
10m detail, and the two files come to ~89 KB and ~47 KB — the size of `coast/italy.js`, lazy on the same
bargain, warmed at idle and never awaited.

The extra rivers are Natural Earth's own doing. `rivers.js` is built from the world centreline set alone,
which carries 21 named rivers in the Italian box and 8 in the Greek one — the Po and the Tiber and not much
else. The **European supplement** (`ne_10m_rivers_europe`) is the file with the Arno, the Adige, the
Volturno, the Ofanto, the Simeto, the Acheloos, the Haliacmon and the Enipefs in it: together they give 53
named rivers for Italy and 30 for Greece.

**THE HOME CITY IS THE ONE MARK THAT IS NOT EARNED.** Since the studied-siblings rule, a red mark on a
locator's map means *you have met this place* — which is what makes the map fill up as a collection is
worked through, and which leaves a reader three cards into Ancient Rome looking at the Mediterranean with
one gold mark on it and nothing to place it against. The city the whole collection is about is the fixed
point worth giving them, and it is drawn studied or not.

Its coordinate is declared in `CMAP_ANCHOR` rather than looked up, and both obvious sources fail the word
ALWAYS. `cities.js` is the `atlas` bundle, warmed at idle, so a mark taken from it would be missing for the
first second of every card — which is exactly the second a reader is looking at the map for the first time.
The collection's own locators would serve Rome, where 39 cards stand `within` the city, and NOT Athens,
which no Greek card has a locator for yet. Two cities, each named beside its own numbers, is a table the
next session can check by eye.

Three suppressions go with it, each for the same reason — one place, one mark. It is dropped on the card
that IS that city or stands inside it, where the answer's gold mark is already there; the studied sibling
group of the same name is dropped, the anchor being that mark; and the grey capital square under it stands
aside, exactly as it does for a sibling. Its label is placed BEFORE the siblings take their boxes, so the
one mark that is on every map in the collection is also the one that is always named.


---

# The locator and card-globe findings, moved out of `CLAUDE.md` (2026-09-11)

**READ BEFORE CHANGING THE CARD GLOBE, A LOCATOR KIND OR A HI-RES FRAME.** The full account of the map
card's locator machinery as it stood in `CLAUDE.md` until it was moved here verbatim: the bug report
each rule came from, the measurements behind each figure, the Sep 2026 batch of seven changes, and the
generalisations that were tried and abandoned. The RULES stay in `CLAUDE.md`, in their imperative form.

· **A LONG STRAIGHT SEGMENT IS A LIE ON A SPHERE, AND `addRing` NOW WALKS ONE IN STEPS** (`CMAP_SEG`,
  0.5°; Aug 2026, on a report that the northern border of the US looked doubled). It was: `world.js`
  draws the whole US–Canada border west of the Great Lakes as ONE chord 27° of longitude long, and
  `us-states.js` draws the same parallel as five shorter ones, so in orthographic projection the two sag
  by different amounts — **0.0138 R against 0.0026 R**, which at a state card's zoom is forty pixels of
  open land between two grey lines. Neither file was wrong; a straight line between two points on a
  sphere simply is not the border. Subdividing fixes every ruler-drawn edge at once — **Colorado is six
  vertices** — and costs 5,330 extra points across all of world.js, nearly all culled per frame. **A
  segment wider than 180° is left alone**: the only one is Antarctica's base, (180,-90) to (-180,-90),
  which interpolates 720 steps the wrong way round the planet.
  **IT SHARES `addRing` WITH THE LOCATOR'S RIVERS, whose own change landed the same week** — a river is
  a POLYLINE and passes `close: false` — so the two arrive as ONE merge conflict on adjacent lines and
  must be resolved together: the walk is hoisted into `ringStep` and the `close` flag is read at the end
  of it. Taking either side whole silently loses the other, and **both losses render perfectly**: one
  doubles the northern border again, the other draws every river's mouth back to its source across a
  continent.
· **A LOCATOR SHOWS THE REST OF ITS COLLECTION, AND THE WORLD AROUND IT** (`cardCollectionRoot` /
  `locatorSiblings` / `_locSibCache`; Aug 2026, on request). Four layers under the card's own gold dot:
  the collection's other card places as smaller RED dots and its rivers. **The two halves are paid for
  differently and that is the whole design.**
  The siblings are FREE — every locator is in `data.js`, which every visitor downloads before flipping a
  card — so they ship unconditionally; the rivers are the `atlas` bundle (~600 KB), so they
  are **warmed at IDLE and never awaited**, which is `glossExtra`'s bargain, and skipped outright under
  `saveData`, which is `startMiniGlobe`'s. A card with a locator therefore paints at once with its own
  places and fills in a moment later. **THE MODERN CITIES ARE GONE ALTOGETHER** (Sep 2026, on request:
  "in all atlas windows in all history decks, modern capitals/cities should no longer be marked with
  small black squares, but should not appear at all — unless they’re a card answer term e.g. Athens,
  which should always appear"). The layer was `cities.js` filtered to national capitals and million-plus
  cities, and its whole history is one long retreat: 2,665 dots covered Europe in a grey rash, so it was
  thinned by zoom; the 2,057 division capitals went; the rest were made smaller and greyer twice; and a
  capital falling under one of the collection's own marks stood aside for it. Every one of them was a
  place no card in the collection is about, which is what the request settles — **a history card's map
  carries the collection's places, and the coastline, the rivers and the borders are the world it sits
  in.** The exception the request names needed nothing added: **a city that IS a card's answer is drawn
  already**, as a studied sibling, or as the collection's home city through `CMAP_ANCHOR`. `nearSib`
  went with the layer, having existed only so a grey square could stand aside for a red one.
  **EVERY RIVER THE ATLAS
  DRAWS IS DRAWN HERE TOO, AND NOT ONE OF THEIR NAMES** (Aug 2026, on request: "the same Rivers
  displayed on the Atlas should also be displayed in Atlas windows in cards (only without their
  labels)"). For a fortnight a river was drawn only where the collection taught one, and that narrowing
  was the answer to a REAL fault: **`addRing` closed every path**, and a river is a POLYLINE, so all
  1,073 were drawn with their mouths joined back to their sources across a continent. It takes a `close`
  flag now, `false` for a river, which is the flag the Atlas has always passed its own `addClipped` —
  and with the fault fixed the narrowing could go, a map that draws the Rhine only for a collection with
  a Rhine card being one whose water means something different on every card. **WHAT DOES NOT COME BACK
  IS THE NAMES**: on the Atlas a river label is a layer of its own, drawn only past a zoom and against a
  de-collision pass, and a thousand of them in a window this size buries the marks the card is about.
  The one exception is the card's OWN river, which is not a river label at all but the answer's mark,
  named after the reveal exactly as a dot's is. **THE THIN ONES ARE ONE PATH, STROKED ONCE** — it was a
  `beginPath`/`stroke` per river, which is right for the handful a collection teaches and is 1,073
  strokes a frame for all of them, on a globe the reader is dragging. **`sib.terms` WENT WITH THE RULE
  IT EXISTED FOR**: the only question left about a river is which one is the card's SUBJECT, which
  `locOwnTerms` answers per card, and that set's keys were `termName`'s keys exactly — one table in two
  copies, which is the kind of thing that comes to disagree. **Natural Earth labels a river in the
  language of the country it runs through**, which is why that match reads the term's GLOSSARY ALIASES:
  the Tiber is in `rivers.js` as `Tevere` (the Danube also as `Donau`, the Yangtze as `Chang Jiang`), so
  a Tiber card takes the gold and gets its name by carrying `Tevere` as an alias on the paired glossary
  term — and one that does not, visibly does not. **That alias was added in Aug 2026 and the mechanism
  now has a live instance**: `rm-003` is the first card whose answer is a river. **WHERE NO ALIAS IS SAFE
  THE LOCATOR NAMES THE RIVER ITSELF** (Oct 2026, China's physical deck): Natural Earth calls the Yellow
  River `Huang` and the Pearl's trunk `Xi`, and an alias `Huang` would auto-link every Huang Chao on the
  site, so a river locator may carry `rivers: ["Huang"]` — rivers.js names, read only on `kind: "river"`,
  checked by `add-card.js` and `add-locators.js` (`locRiverNames` folds them into `locOwnTerms` and the
  `termName` map). A card naming several stretches draws ALL of them (the window used to stop at the first
  match). The US river cards (`geo-801`…) answer "Mississippi River" where rivers.js says `Mississippi`,
  so they match nothing and draw their dot; they want the same field. **AND WHAT IS DRAWN IS
  LABELLED WITH FOLIO'S OWN NAME FOR IT, not Natural Earth's** — a map that draws the Tiber and prints
  "Tevere" beside it has answered a question nobody asked — so `locatorSiblings` hands back a `termName`
  map from every matchable surface to the term the collection teaches. **IT IS THE LOCATOR'S LAYER AND
  NOT THE MAP CARD'S**: a geography card asks the reader to name a shape and deliberately never fetches
  the `atlas` bundle, so it draws no rivers and pays for none.
  **AND THE SIBLING DOTS ARE NAMED** (Aug 2026, on the same report: "the other dots don't have their
  labels"). They went up bare, which made them decoration rather than information on a map whose whole
  job is to say where. A sibling's name gives nothing away — `locatorSiblings` excludes the card itself —
  so unlike the card's own label it is drawn BEFORE the reveal. They are **de-collided first-come**, the
  Atlas's city rule in the form this window can afford, with the card's own dot and label reserved first,
  and set at the river labels' 11px/500 rather than the answer's 13px/600, so the card's own place still
  reads as the subject: at the opening 50° view about seven of Ancient Greece's 55 are named and zooming
  in frees the rest. **Fewer names, each readable, beats every name in a heap.**
  `_locSibCache` is declared beside `uCacheBust` rather than beside its own function, for the temporal
  dead zone's reason.
· **…AND A PLACE WITH EXTENT IS DRAWN WITH ITS EXTENT** (`LOC_KINDS` / `locPts` / `locOwnTerms` /
  `drawSwords`; Aug 2026, on request: "For river cards like 'Tiber' ensure it is displayed on the map as
  an actual river and not just a dot. Same goes for mountain ranges like the Apennines … Also regions …
  Battle locations should be identified by a crossed swords icon instead of the red dot"). A locator was
  one thing — a coordinate with a gold dot on it — which is the right mark for a cave, a palace or a city
  and the WRONG one for anything with extent: the Apennines run 1,200 km and got a dot in the middle of
  Italy, the Tiber 400 km of river and got a dot at Rome. A dot there does not merely under-describe the
  place, it makes a false claim about it. So the locator declares a **`kind`** and the kind decides the
  mark — `point` (the dot, unchanged), `battle` (crossed swords, because a battle HAPPENED at a place
  rather than being one), `river` (traced out of `rivers.js` by the term-and-aliases match above and
  drawn in the answer's gold), `range` (black triangles walked along an authored `spine`) and `region`
  (an authored `area`, washed in the answer's gold under a **DASHED** edge). Five things.
  **`area` AND `spine` ARE APPROXIMATE AND THE DRAWING SAYS SO**: a region has no border to be right
  about — Ionia is a stretch of coast, the Fertile Crescent a schematic — so the dash reads as *about
  here* where a crisp gold line would assert a frontier Folio had surveyed. They are the one part of a
  locator that is AUTHORED rather than fetched, which is exactly why `add-card.js` validates them: a
  coordinate can be looked up and an extent cannot, so a transposed pair draws a region in the wrong
  ocean and nothing throws. **A card ALREADY SHIPPED gets one through `.claude/add-locators.js`**, which
  takes the same `kind` / `area` / `spine` and applies the same validation, and still FETCHES the `at`
  from a named article — the shape is the only part of a locator that may be typed.
  **NONE OF THE FOUR DRAWS A DOT AS WELL** — "not just as dots" was the request, and a gold dot inside a
  shaded region says "and specifically HERE", which is the false precision the shape exists to be rid of.
  The one exception is a river the `atlas` bundle has not landed yet: the dot stands until the river is
  actually traced, since a globe with nothing on it for two seconds is worse than a dot.
  **THE VIEW FRAMES THE SHAPE AND THE NAME STAYS AT `at`** — except on a region, where the name goes to
  the shape's middle too. Centring the view on `at` was tried and Doggerland showed why not: the point an
  author picks is somewhere INSIDE a region rather than at its middle, so the zoom that fitted the shape
  framed it half off the top of the window. A RANGE keeps `at` for its name, a spine's bbox centre being
  out in the Tyrrhenian Sea.
  **A REGION AND A RANGE ARE LEFT OFF EVERY OTHER CARD'S MAP** (the request says so), and **so is a
  river** — the only thing a sibling entry could carry is one red dot at the middle of them, which is
  exactly the claim their own cards stopped making, and a river is already drawn on every map in its
  collection as the thin blue thread above.
  **AND EVERY NAME ON THE MAP OPENS ON A CAPITAL** (same request), done at DRAW time through
  `gameCapFirst` rather than in the data — so it covers the sibling names, Natural Earth's river names
  and anything added later without a pass over `data.js` that would then have to be kept up.
  Guarded by `.claude/test-card-locator.js`, whose second section measures the SHAPE of the ink — a
  river is long and thin where a dot is a blob that fills four fifths of its own box — and whose third
  measures the river layer BY TAKING IT AWAY, the water falling when `window.RIVERS` is emptied and the
  dark ink not moving by a pixel.
· **A LOCATOR'S NAME IS A PLACE, NOT THE CARD'S ANSWER** (Aug 2026, on the same request: "A card like
  'founding of Rome' should simply have Rome as its atlas window location, and not a dot titled 'founding
  of Rome' which is obviously not a real location"). Thirty of the Rome collection's locators were named
  after the card's answer term — `imperium`, `patricians`, `collegiality`, `Fasti Consulares` — so the
  map put a labelled dot on a place called "collegiality". They are named for the place the coordinate
  actually marks, read off each card's own prose and its coordinate: the Forum cluster is **Roman
  Forum**, the Campus Martius pair the **Campus Martius**, the Palatine and Capitoline abstractions
  simply **Rome**, and the handful whose subject pins a place get it (`Pons Sublicius`, `Collatia`,
  `Gabii`, `Clusium`, `Aventine Hill`, `Lake Regillus`). **The rule is that the label names somewhere a
  reader could stand**; where the card's subject has no place of its own, the city is the honest answer
  and the hill is false precision.
· **…AND IT DOES NOT OPEN ON "THE"** (Sep 2026, on request: "the atlas location for the card 'Hongshan
  culture' should not include the word 'The' in its label. The same goes for other locations in the
  atlas windows, in all collections"). A map label is a place NAMED rather than a phrase in a sentence,
  and no atlas prints "The Apennines" beside the range. Eight carried one across four collections and
  they were stripped in `data.js`. **IT IS REFUSED IN `add-card.js` AND `add-locators.js` RATHER THAN
  STRIPPED AT DRAW TIME**, and the reason is a handful of real place names: **The Hague** is the seat of
  the Dutch government and **The Valley** the capital of Anguilla, both labels this same window draws off
  the capitals tables. A rule clever enough to tell those from a definite article is one that will
  eventually be wrong about one of them; a refusal at the point of writing cannot be.
· **WHAT CHANGED IN SEP 2026, ON ONE REQUEST ABOUT THE CARD ATLAS WINDOWS.** Seven things, and three
  of them are decisions rather than tuning.
  **THE SIBLINGS ARE THE PLACES THE READER HAS ALREADY STUDIED** — a sibling is drawn once its card has
  a record in `S.cards`, which a card gets on its first grade — "so that the map fills up the more they
  study a collection". A fresh reader's map is the card's own mark and the world.
  **A GEOGRAPHY MAP CARD IS A SIBLING TOO, AND ITS WINDOW DRAWS THEM** (2026-11-07, on request: "once a
  card has been studied once, its location should be displayed within all other cards within that
  collection"). `locatorSiblings` lists a map card beside the locators: a capital card (`map.dot`) is a red
  dot and its name, a state or country card is its NAME alone at its card-faces label point (a shape is
  drawn with its extent or not at all). The name is the card's answer, not Natural Earth's key. A map
  card's window carries `data-map-sib` (never `data-map-card`, which makes a window a locator) and
  `atlas-windows.js` resolves the coordinates off `ATLAS_CARD_FACES`. A sibling of the SAME shape as the
  card (France's card and Paris's) is left off: it would answer the question. `test-atlas-windows.js` §8b.
  **AND A CITY IS ONE MARK, HOWEVER MANY CARDS ARE INSIDE IT.** A locator declares `within`, the city
  it stands in, and the studied siblings GROUP by it: thirty-nine Rome locators sit within four
  kilometres of each other and drew thirty-nine dots on one pixel. The group is drawn at the city's own
  coordinate where a member IS the city, and the card's own city is left out — a red "Rome" over the
  gold "Roman Forum" says nothing.
  **A LOCATOR'S NAME MUST BE A PLACE A READER COULD STAND**, which is a content rule the same request
  forced: thirty Rome locators were named after the card's ANSWER (`imperium`, `collegiality`), so the
  map put a labelled dot on a place called collegiality.
  The rest: the "Drag to turn" chip is gone (the canvas's aria-label still says what to do, which is
  the one reader the words were for); a CAPITAL is a square and the battle swords are steel with no
  outline; label boxes are MEASURED rather than reserved at a flat 141px and may be placed to the LEFT
  of their mark, so far more names fit; `CMAP_ZMAX` is 400 rather than 180; and the Vatican is in
  `CMAP_SKIP`, world.js rounding it to a 0.06° box that is six kilometres a side.
· **A REGION IS CLIPPED TO THE LAND** (`landMask`, `effRings`, `tc`; Sep 2026, on request: "ensure
  displayed areas accurately follow coastlines … and do not extend into the ocean"). An `area` is a
  dozen authored points and a coast is a thousand, so the polygon is drawn GENEROUSLY and then
  multiplied by the land: two offscreen canvases, one holding every country under its own even-odd
  rule with the lakes cut back out, the other holding the region's fill AND its dashed edge, combined
  with ONE `destination-in`. **It was one canvas and `source-in` for an hour and that erased the
  fill** — `source-in` makes everything outside the NEW shape transparent, so the dashed stroke painted
  after the fill wiped the fill. A canvas rather than `clip()` because the countries do not tile
  exactly and an even-odd clip over all of them carves hairlines down every border.
· **HI-RES COASTLINES, PER COLLECTION** (`CMAP_HIRES`, `hiresCoastIngest`, `coast/<region>.js`, the
  `coast_italy` / `coast_greece` / `coast_china` bundles; Sep 2026, on request). Natural Earth 10m coast
  chains SPLICED into world.js's own rings — a hi-res copy drawn over the low-res one doubles every LAND
  border, so a country keeps world.js's vertex chain wherever an edge is shared with a neighbour and
  only the runs no neighbour owns are replaced. Warmed at IDLE by the locator windows of the collection
  that frames it, never awaited and never by the Atlas. **📖 read
  `.claude/build-hires-coasts.js`'s header before touching it** — it records why the coast is classified
  off the 10m data rather than off world.js, and why Russia is left out of the China frame.
  **A MAP CARD GETS ONE TOO, KEYED BY ITS LAYER** (`CMAP_LAYER_HIRES`, the `coast_usa` bundle; Sep 2026,
  on request: "ensure that in the China geography collection, rivers are visible in China, and China's
  borders are of a higher resolution, like in the China history collection. Do the same for the US
  states geography collection"). A map card carries no `data-map-card`, so it cannot be looked up by
  collection the way a locator is — and does not need to be: its LAYER already says which part of the
  world it frames, one layer per geography collection. **The world layer is deliberately absent**, a
  `gw-` card framing any country on earth and a world-wide hi-res coast being a second world.js.
  **WHAT IT BUYS IS SMALL AND IT IS MEASURED**: A/B in a browser with the bundle dropped and the same
  view redrawn, it changes **117 pixels on the California card and 377 on Texas**, out of 224,322 —
  because a map card is not a locator, the state layer is drawn OVER world.js and IS the coast the
  reader sees, and `us-states.js` is already 0.002°/3dp, one device pixel at this window's zoom ceiling.
  All it can sharpen is where world.js overhangs that layer and the neighbours' own shores, and it costs
  220 KB gzipped against China's 63. **State the figure before building the next frame.**
  **A SPLICED RING CAN BE THE COUNTRY TRACED TWICE, AND IT RENDERS PERFECTLY** (Sep 2026, on a bug
  report: "in the Ancient Greece collection I can no longer see the landmass of Turkey"). The splice
  walks the 10m chain between a low-res edge's two ends in the RING's own direction, decided once by
  majority — and for a few edges the index mapping runs the other way, so the walk went the long way
  round and brought back nearly the whole ring. The result has every vertex in the right place and twice
  the signed area: stroked it is flawless, and under a NONZERO fill it is flawless, but **this window
  fills EVEN-ODD, where two windings cancel** — so Turkey's mainland was drawn and then unfilled by its
  own second copy, leaving Anatolia as open sea. China's was traced THREE times and so still filled, at
  three times the points (20,610 for one ring). `edgeChain` now takes the shorter arc, which is the only
  one a low-res edge can stand for. **The check that finds it is the SIGNED AREA of a spliced ring
  against world.js's own** — a near-integer ratio is a ring traced that many times — and it is worth
  running after any change here, since nothing else in the pipeline can see it.
· **HI-RES RIVERS, ON THE SAME TWO FRAMES** (`hiresRiverIngest`, `effRivers`, `rivers/<region>.js`, the
  `river_italy` / `river_greece` bundles; Sep 2026, on request: "Rivers in Italy in the Roman deck and
  Greek rivers in the Greek deck should have a much higher resolution … and there should be more of
  them"). **DELIBERATELY NOT THE COAST'S SPLICE**: a coastline is spliced ring by ring because a land
  border is shared with a neighbour and a hi-res copy over the low-res one doubles it, where a river
  shares nothing and can simply be drawn INSTEAD — so the file names the `rivers.js` entries it takes
  over and `effRivers` hands the draw loop that set minus those, plus the region's own. **The one way it
  can go wrong is a name the region carries that `rivers.js` also has and `supersede` does not name**,
  which draws the same river twice about five kilometres apart; `test-card-locator.js` section 4 checks
  that on the DATA rather than on the ink, that being where it can actually happen. Warmed at idle beside
  the coast and never awaited, so the card paints on `rivers.js` and the water sharpens when the file
  lands. **📖 read `.claude/build-hires-rivers.js`'s header before touching it** — why a river is
  replaced whole rather than clipped to the frame, and where the extra rivers come from.
· **A MODERN CAPITAL WAS A SQUARE, THEN A SMALLER ONE, AND IS NOW NOTHING** — three requests in one
  month, each taking more off the same layer, and the third took the layer. The reasoning is in the
  locator bullet above; what is worth keeping here is the shape of the retreat, because it is the
  argument against ever adding a layer of places the collection is not about: every step of it was
  "make this quieter" and the end of that road is "take it away". `capAt` and `nearSib` are DELETED
  rather than left unread, a register nothing draws from being the next session's bug.
· **A COLLECTION MAY DRAW ITS COUNTRY'S MODERN SUBDIVISIONS, DOTTED** (`CMAP_SUBDIV` / `subdivInner` /
  `_subdivFor` / `_subdivLines`; Sep 2026, on request: "in the China history collection, add dotted
  lines for modern province borders in the atlas windows"). A history card's map already carries the
  coast, the rivers and the modern national borders; what a reader placing Anyang or Erlitou has no way
  to do is say which province it is in. The table is keyed by COLLECTION ROOT — `china` alone today —
  naming a bundle and the global it assigns, so it rides the locator's own machinery and no other
  collection pays for it.
  **ONLY THE INTERNAL EDGES ARE DRAWN, and they are found by ownership rather than by clipping.** Every
  edge of every province is keyed on its two endpoints sorted (`"lon,lat|lon,lat"`); an edge two
  provinces share is internal and one only one province has is the national border, which
  `world.js` is already drawing solid — so drawing the whole province outline would double it. The
  shared edges are then walked back into RUNS rather than stroked one at a time, or a dash pattern
  restarts at every vertex and the line reads as a smear rather than as a dotted rule.
  **IT IS WARMED AT IDLE AND NEVER AWAITED**, the rivers' own bargain: the card paints at once with its
  national borders and the provinces appear a moment later, and the cache is dropped when the bundle
  lands so the next frame recomputes. **`chinaprov` carries `lakes.js` beside it** for the reason
  `usstates` does.
· **THE LAND IS FILLED, THEN THE RIVERS, THEN THE BORDERS** (Sep 2026, on two bug reports: "in the
  atlas windows of the world history collection, rivers appear on top of borders, making the borders
  invisible", and "in the China collection atlas windows, the northeast border with Russia is
  invisible"). **Those are one fault seen twice, and the second is the one that shows why it matters**:
  the Amur and the Ussuri ARE China's north-eastern frontier, so the river drawn over the border did not
  merely obscure a line, it deleted a country's edge — and nothing about it looks like a fault, since
  what is left is a perfectly good map with one border missing. The rivers were painted after the
  countries, in the ocean colour and at up to 1.8px against a border stroked at 0.7, so anywhere a
  border FOLLOWS a river it was painted out. A river is water on the land and a border is a line drawn
  over it; the fix is the ORDER, not the weight. **It costs one geometry pass and not two**: the obvious
  split walks all 117,000 vertices twice a frame on a globe the reader is dragging, so each country's
  projected outline is built ONCE into a `Path2D`, filled from it, and added to a single border path
  stroked after the water — `addRing` writes through `tc`, so pointing that at a path rather than at the
  context is the whole of it. The thin-river pass moved out of the sibling block into `drawThinRivers()`
  for the same reason; the card's own river, which is the ANSWER, still goes on last and over everything.
· **AND A MAP CARD ON A FRAMED LAYER DRAWS RIVERS TOO** (`wantRivers`; Sep 2026, same request as the
  hi-res coast above). A locator has drawn them since Aug 2026 and a geography card drew none:
  `rivers.js` is in the `atlas` bundle, which is ~600 KB of era maps, a timeline and a city index that a
  card asking which state is shaded has no use for. It rides in the `usstates` and `chinaprov` bundles
  instead — the one file listed three times, which is free, `rivers.js` ASSIGNING `window.RIVERS` rather
  than pushing onto a queue, exactly as `lakes.js` does. **A row in `CMAP_LAYER_HIRES` turns the water on
  as well as the coast**, and the two are one decision rather than two: both halves of the request ask
  for the window a history card already draws, and every layer that wants the finer coast wants the
  water on it. **Measured by TAKING IT AWAY** — read the pixels, empty `window.RIVERS`, redraw the same
  view, read them again, which is `test-card-locator.js` section 3's method: the water paints **5,980
  pixels on a China card and 10,631 on a United States one**, and **0 on a world card, which never loads
  `rivers.js` at all**.
  **AND THE SHAPE LAYER WAS PAINTING OVER THEM, so on both framed layers the figure was 0 for a
  fortnight** (Sep 2026). The bullet above put the rivers before the BORDERS and that is only half the
  order: a map card also fills its own layer's shapes — the states, the provinces — and that fill ran
  after the water, so every river inside the United States or inside China was covered by the state it
  ran through. **Nothing about it looks like a fault**: the map is complete, the coast and the borders
  are right, and what is missing is a layer nobody has seen there before. The shapes are filled and
  their outlines collected into a `Path2D` FIRST, the water goes down over the fill, and the borders and
  the subdivision lines are stroked from the collected paths afterwards. **The figures above are the
  only thing that can see this** — a screenshot of a map with no rivers in it is a perfectly good map —
  so re-measure them rather than reading them, and treat a 0 on a framed layer as the fault returning.
· **A RIVER IS DRAWN IN ITS OWN BLUE IN DAYLIGHT, NOT IN THE OCEAN'S** (`riverInk`; the Atlas's own
  `riverCol`. Sep 2026, on request: "on the atlas, rivers are quite hard to see on light mode"). Both
  maps drew a river in the OCEAN colour, which is right at night — the sea is dark against dark land —
  and nearly invisible by day, where the light paper's ocean is a pale wash: measured at **1.03:1**
  against the land it crosses, which is no contrast at all. The night value is unchanged (the ocean
  still), and daylight takes a saturated `rgba(31,122,170,…)` instead, at **3.56:1**. It is a variable
  set in the theme sync rather than a literal at the draw, so the two maps cannot come to disagree
  about what colour water is.
· **AND A RIVER IS THINNER WHEN THE FRAME IS WIDE** (Sep 2026, on request), and the thinning now reaches
  further in (Sep 2026, on a second: "in atlas windows on cards, start make rivers thinner at a lower
  level of zoom"). The weight was the Atlas's own `0.4 + zoom * 0.16` floored at 0.5, then
  `0.15 + zoom * 0.18`, and is **`0.10 + zoom * 0.13` floored at 0.25** — which takes zoom 2 from 0.51 to
  0.36, zoom 4 from 0.87 to 0.62 and zoom 6 from 1.23 to 0.88, and reaches the 1.8px cap at zoom 13 where
  the middle version reached it by zoom 9. The deep end is untouched, that being where a river IS the
  subject. The Atlas draws its rivers only past a zoom; this window draws all 1,073 of them at every
  zoom, so at a card's opening ~50° view the old weight is a continent of blue thread over a map whose
  coast is stroked at 0.7.
· **THE COLLECTION'S HOME CITY IS ON EVERY MAP IN IT** (`CMAP_ANCHOR`; Sep 2026, on request: "Rome
  should always be visible in the Roman collection, with a slightly larger red square as icon, and Athens
  should have the same in the Ancient Greek collection"). Every other red mark is EARNED — a sibling
  appears once its card has been studied — so a reader three cards into Ancient Rome met the
  Mediterranean with one gold mark on it and nothing to place it against. **ITS COORDINATE IS DECLARED
  RATHER THAN LOOKED UP, and both obvious sources fail the word ALWAYS**: `cities.js` is the `atlas`
  bundle, warmed at idle, so a mark taken from it is absent for the first second of every card; and the
  collection's own locators would give Rome (39 cards stand `within` it) and NOT Athens, which no Greek
  card has yet. Two cities, each named beside its own numbers, is a table this file's reader can check.
  It is dropped on the card that IS that city or stands inside it — the answer's gold mark is already
  there — it suppresses the studied sibling group of the same name and the grey capital square under it,
  and its label is placed BEFORE the siblings take their boxes, so the one mark on every map is also the
  one always named.
**📖 `docs/map-cards.md` — READ BEFORE CHANGING ANY OF IT.** Why the globe is drawn here rather than by
reusing the Atlas, the fit's near-rings rule and the Alaska and District of Columbia exceptions, the three
attempts it took to prove the fill is a tint, `h2r` learning `rgb()`, where the facts box sits and why,
and the ten-times-finer trace and its zoom-ceiling arithmetic.

---

## The MAP CARDS bullet as it stood in CLAUDE.md (2026-09-11)

**Read this before changing a map card's draw order, its hi-res layers or a locator's marks.** CLAUDE.md
keeps the rules; this is the bullet verbatim as it was written, with the request behind each rule and the
sentences of justification that were condensed out of it.

- **MAP CARDS — a shape on a globe as the question** (the `MAP CARDS` block in app.js, just above
`cardFrontHTML`; `us-states.js`; the Geography collection. Aug 2026, on request). The card shows a place
shaded on a globe the reader can turn and zoom but not click, and asks what it is; the back names it and
adds a box of figures. Two fields carry it — **`map`** (`{ layer, key, zoom? }`) and **`facts`**
(`[[label, value], …]`) — and everything else about such a card is an ordinary curated card.
· **`key` MAY BE A LIST, AND CYPRUS IS WHY** (Aug 2026, on request: "ensure the country Cyprus encompasses
the whole island"). `world.js` files a partitioned island as separate polygons — `Cyprus`, `N. Cyprus`
and `Cyprus U.N. Buffer Zone` are three — so a card naming one shaded two-thirds of what the reader can
see and asked them to name it. `"key": ["Cyprus", "N. Cyprus", "Cyprus U.N. Buffer Zone"]` shades them
as ONE place: the names are joined with a **pipe** for the markup's single attribute (no place name in
either layer contains one, and `add-card.js` refuses one that does), every name must resolve or the
window fails rather than shading a shape that is not the country, and the fill and outline are laid
down as **one path over all of them** — stroking each would draw the internal lines that dividing them
is exactly what naming them together is meant to hide. With several shapes the opening view centres on
the UNION's bounding box; with one it still centres on that shape's own published label point, **so no
existing card's opening view moves by a pixel**.
· **IT IS A BUILT-IN FORMAT AND NOT A COMMUNITY CARD TYPE**, settled before anything was written: a card
type is templates plus scoped CSS and **cannot run code**, deliberately, since a type is a stranger's
content — and a globe needs a canvas, an animation frame and pointer handlers. The request said "a new
card type" and the honest answer was that the machinery it needs is exactly what a type may not have.
· **NOTHING IS CLICKABLE, which is the point of the exercise** — no click handler, no hit test, no hover.
A reader who could tap the shaded state and be told its name would not be studying. Asserted, since a
map that has become clickable looks exactly like one that has not.
· **A MAP CARD IS KEPT OUT OF EVERY DAILY MINIGAME BY CONSTRUCTION** (`gameCardIdSet` tests
`cardMapSpec`): the games deal a question cold with no map beside it. Unlike `difficulty` and
`undatable` this needs no editorial judgement and so needs no field — and it means **`undatable` should
NOT be set on one**, Timeline being behind that filter already.
· **THE FIT IS READ OFF THE SHAPE** rather than hand-tuned per state, and `map.zoom` is an override no
shipped card needs. **The shaded place is the Atlas's own selection gold**, `TINT_SEL` hoisted to module
scope so there is ONE of it — two golds for one idea drift INVISIBLY here, a card and the Atlas never
being on screen together — and the treatment is the Atlas's three marks exactly.
· **A CITY IS A DOT** (`map.dot`, `window.US_CAPITALS`): a capital card shaded its state and asked for the
city, which says only which state. The coordinates are **generated, never typed** — fifty hand-entered
ones are fifty chances to put a city in the wrong state, and a dot a degree out still draws.
· `add-card.js` validates the key against the real data file, refuses a dot the table has not got or one
outside the card's own state, refuses extra phrasings, and holds the question to 5–20 words.
· **AND IT IS HONESTLY INACCESSIBLE TO A READER WHO CANNOT SEE IT** — a shape is the whole question, so
there is no text alternative that does not answer it. The card can be READ where it cannot be ANSWERED;
stated in `docs/geography-card-plan.md` rather than papered over.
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
the world layer deliberately absent since a `gw-` card frames any country on earth. **WHAT IT BUYS IS
SMALL AND IT IS MEASURED** — 117 pixels on the California card against a 220 KB gzipped file — so
**state the figure before building the next frame.** **A SPLICED RING CAN BE THE COUNTRY TRACED TWICE,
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
adding a layer of places the collection is not about**: every step was "make this quieter" and the end
of that road is "take it away". `capAt` and `nearSib` are DELETED rather than left unread.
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
THE SHAPE LAYER WAS PAINTING OVER THEM**, so the figure was 0 on both framed layers for a fortnight
and nothing about it looked like a fault: the shapes are filled and their outlines collected into a
`Path2D` FIRST, the water goes down over the fill, and the borders and subdivision lines are stroked
afterwards. **Measured by TAKING IT AWAY** — read the pixels, empty `window.RIVERS`, redraw, read
again — and **a 0 on a framed layer is that fault returning**, so re-measure rather than reading the
figures back.
· **A RIVER IS DRAWN IN ITS OWN BLUE IN DAYLIGHT, NOT IN THE OCEAN'S** (`riverInk`): the ocean colour is
right at night and measured 1.03:1 against the land by day, which is no contrast at all. It is a
variable set in the theme sync rather than a literal at the draw, so the two maps cannot come to
disagree about what colour water is.
· **AND A RIVER IS THINNER WHEN THE FRAME IS WIDE** — `0.10 + zoom * 0.13`, floored at 0.25 and capped
at 1.8. The Atlas draws its rivers only past a zoom; this window draws all 1,073 at every zoom, so at
a card's opening ~50° view a heavier weight is a continent of blue thread. The deep end is untouched,
that being where a river IS the subject.
· **THE COLLECTION'S HOME CITY IS ON EVERY MAP IN IT** (`CMAP_ANCHOR`). **Its coordinate is DECLARED
rather than looked up, and both obvious sources fail the word ALWAYS**: `cities.js` is the `atlas`
bundle, warmed at idle, so a mark taken from it is absent for the first second of every card; and the
collection's own locators would give Rome and not Athens. It is dropped on the card that IS that city,
suppresses the studied sibling group of the same name, and **its label is placed BEFORE the siblings
take their boxes**, so the one mark on every map is also the one always named.
· **📖 `docs/map-cards.md` — READ BEFORE CHANGING ANY OF IT.** Why the globe is drawn here rather than
by reusing the Atlas, the fit's near-rings rule and its exceptions, the three attempts it took to
prove the fill is a tint, where the facts box sits and why — and, moved out of here, the full account
behind every locator rule above: the bug report each came from, the measurements (117 pixels, 5,980
and 10,631 river pixels, the 0.0138 R sag), the Sep 2026 batch's seven changes, and the
generalisations that were tried and abandoned.

## Phase 4, Stage A: the same windows on the Atlas v2 engine (Oct 2026, behind the preview switch)

With `localStorage["folio.atlas2.preview"]="1"` (or `#map2?preview=1` on a phone) a map card is drawn by the engine instead of `startCardGlobeV1`: one headless WebGL2 context for every window on the page
(`atlas/atlas-embed.js`), the shaded place is the entity's FACE (`atlas/data/card-faces.js`, generated by `.claude/atlas-build/build-card-faces.js`, joins a layer's key to an entity id, its label point and the
bounding box of the rings near it — the fit is the same arithmetic as `fitTarget`), with the selection gold as a TINT and an outline and glow from the engine's mask pass; the capital's gold square, the reveal's label and
every control are unchanged (`atlas/atlas-windows.js`, lazy). **Off is the default**, and the opt-in neighbours sentence (`S.settings.mapAlt`) keeps V1's window (it is computed from the layer's own shape files).
`docs/atlas-v2-card-windows.md` has the inventory and the contract. Re-run after touching either path: `test-map-cards.js` (v1, default) and `test-atlas-embed.js` (the engine).

## An organisation's members (`card.members`, 2026-10-25, on request)

> "The [League of Nations] card should have an atlas window with all countries who were ever in the league highlighted."

A light field on a text card, read by `cardMembers` in `app.js`:

```js
"members": { "name": "Members of the League of Nations", "note": "…", "keys": ["Afghanistan", …], "at": [6.1469, 46.2017], "atName": "Geneva" }
```

- **It is the locator's window** (`cardLocatorHTML`, class `map-members`), labelled "Members": the `keys` are written as
  `data-map-key` and drawn as the window's targets in the selection gold (`TINT_SEL`), exactly as a map card's shape;
  `at` is the organisation's seat, a gold dot named `atName`; the frame is centred on the seat and zoomed out to the
  members' extent (`isMembers` in `atlas/atlas-windows.js` `fit`). Under the window a one-row key (`cardMembersKeyHTML`)
  names the group and carries `note`. A war block wins over it (a card has one or the other).
- **The keys are present-day countries of the `world` layer**, because the window draws today's map. A former member is
  shaded as the countries that hold its land now (Czechoslovakia → Czechia and Slovakia, Yugoslavia → its seven
  successors, the Soviet Union → the twelve successor states that were not members in their own right, British India → India, Pakistan, Bangladesh and Myanmar), Åland is listed with
  Finland because Natural Earth draws it apart, and colonies and mandates are left unshaded. The `note` says so in words.
- **One unknown key makes the whole window the plain sentence** (`model()` refuses it), so `test-map-cards.js` §1 checks every
  key against `.claude/atlas-build/frozen/layers.json` and that the serializer and `revertCard` carry the field.
- It adds no place to the card's `places` and nothing to the Personal Atlas.

### On a past year's borders, in two groups (`members.year` + `members.groups`, 2026-10-25, on request)

> "Use the 1920 borders in its atlas window with the original members shaded in gold, and later joiners shaded differently."

`members` may add `year` (an integer) and `groups: [{ name, note, ids: ["pol:…"] }, …]` (at most two). The window then draws
that year's states from `history.bin` (the whole history, as a glossary window's state does) and tints the first group's
entities in the selection gold and the second in `TINT_LATE` (blue); each group is a row of the key. `keys` stay: they frame
the window and are what a browser without WebGL2 shades instead (today's countries, in gold). The League's 1920 states are
the `*_1920` series of `.claude/polity-spec.json` (Cliopatria's rows alive in 1920, `years: [1920, 1920]`); five states
Cliopatria folds into an empire or an occupation that year (Canada, South Africa, New Zealand, Haiti, the Dominican
Republic) are drawn with their own later row through `rowsAt: [[1920, 1920, rowYear]]`, their borders being the same, and
the entity's note says so; the Spanish empire's composite stands aside in 1920 (`exceptYears`) for Spain alone.
`cnh-656` uses the same block with `label: "Territory"` for one state's own present-day ground.
A group may also name history.bin **extents** (`pol:ext_…`, 2026-11-19, `gr-231`: Lacedaemon as `pol:ext_sparta` + `pol:ext_messenia` in 600 BCE): the window paints them itself — the group's tint and one outline round their union — at a year they are alive in, and on the still renderer leaves the present-day `keys` untinted (docs/atlas-v2-card-windows.md "An extent as a members group").

**A state `history.bin` does not carry** (2026-11-20): a group's id may be a BORDER PACK's state (`pol:russian_empire`, ru-276 and ru-341; `pol:goguryeo`, ko-106; `pol:silla`, ko-161) — the card is written the same way, `members.year` one of the pack's years. Add one with `node .claude/atlas-build/add-border.js <key> --cliopatria "<Name>" --years A,B --card <id>`, never by rebuilding `history.bin` (📖 `docs/atlas-v2-border-packs.md`).

**Contested ground explained in the key (`members.contestedKey: { name, note }`, 2026-12-17, on request, rm-384)**: ground that `history.bin`
gives as a `contested:` entity (Cyprus in 40 BCE, "Ptolemaic Egypt and Rome") is drawn hatched in its claimants' colours, not shaded gold,
and a reader took the half-striped island for a fault. `contestedKey` adds a second key row on a striped swatch (`.wk-contested`) saying why;
read only beside `groups` (`cardMembers` → `cardMembersKeyHTML`).

### Three groups, a zoom and a timeline (`members.span`, 2026-10-29, on request)

> "Add an atlas window with a timeline for the whole period." (the Chinese Three Kingdoms, `cnh-273`)

`groups` may hold **three** (the third in `TINT_THIRD`, a plum, with its own key row), `zoom` sets the window's zoom as a
locator's does, and `span: [y0, y1]` (integers, `year` inside it) puts the war windows' timeline under the window: its
steps are the years inside the span at which any of the groups' entities begins, ends or changes its face
(`entsTimeline` in `atlas/atlas.js`, exposed on the hub; computed once the history has arrived), and the pin opens at
`year` where that is a step, else at the halfway point. With no seat (`at`) a members window on a past year names nothing
of its own — its present-day `keys` are only the fallback and the frame.

**A group may name a people or a culture** (2026-11-20, on request: "in the atlas window I do not see the Hunnic empire highlighted",
`rm-630`, `pol:huns`). Such an entity is a presence, not a state face, and the window used to switch the peoples off, so it drew
nothing. A members window on a past year now sets `peoples: "all"` with `peopleOnly` = its groups' ids (`|`-joined; `presShown` in
`atlas.js` accepts one id or several), so only its own peoples are drawn and no other people's, and a people whose id the window
tints (`setTints`, not Find it's flat area round) takes the tint's colour for its stipple at 0.9 with a soft wash (`PRES_TINT_WASH`)
instead of the neutral ink (`presenceDraw`). The presence has no outline (the mask pass outlines states only).

## A locator's extra places and hidden siblings (`locator.also`, `locator.hide`, 2026-10-29, on request)

- `also: [{ name, at: [lon, lat] }]` — further places of the card's OWN subject, drawn as named dots beside its own
  (`jp-018`: Ōyu and Isedotai). The coordinates are fetched (Wikidata P625 or the article), never typed.
- `also[].role` (2026-11-18, on request: "all cards about specific individuals should have at least two locations highlighted: their birth
  location and death location … the state they ruled … including its capital with a square icon"): `"birth"`, `"death"` or `"capital"` draws the
  place in the card's own gold — a capital as the square — and names it before any sibling; the window then opens framed on the locator's dot and
  every role'd place together (`fit`, at most zoom 10). An entry with no role keeps its red sibling dot. `also[].label: true` is a region's name
  alone, italic, with no mark (`eg-004`'s Upper and Lower Egypt). A members window on a past year's borders draws its seat (`at`) as the square — only when the card has no locator: with one, the dot is the locator's place and is the square only by `locator.role` (2026-11-19: `rm-371`'s Nola, Augustus's death place, was drawn as a capital; `ownSquare` in `atlas-windows.js`). `locator.role: "capital"` marks the card's own dot as a ruler's capital and draws it as the square (61 ruler cards whose capital is
  their own dot, written by the person-places pass of 2026-11-18).
- `hide: ["Burkhan Khaldun"]` — names of other cards' places this card's window leaves off even when the reader has
  studied them (`ru-001`, the Eurasian Steppe). A studied sibling at the card's own place (same name, or within
  0.03°) is never drawn a second time.

### Another layer's names (`members.layer`, 2026-10-30, on request)

> "[Manchuria's] card should have an atlas window."

`members.layer` (optional) names the map-card layer the `keys` belong to — `china-provinces`, `us-states` or
`russia-subjects` — instead of `world`; `ko-006` shades Heilongjiang, Jilin and Liaoning as Manchuria. A present-day
members window with no seat (`at`) now names its group (`data-map-name`, written by `cardLocatorWindowHTML`) rather
than its first key. `test-map-cards.js` §1 checks the keys against the named layer.

## A state of the past as the question (the `past-states` layer, 2026-11-19, on request)

> "The cards should show an atlas window showing a highlighted state's borders and ask something along the lines of
> 'What was the highlighted state in the year [year when greatest extent of borders was reached]'."

The Historical States collection (`geo-states`, prefix `hs-`; 📖 `docs/historical-states-card-plan.md` has the rules of
its cards, what is in and what is left out) is a map card on a sixth layer whose shapes are not a shape file but the
polities of `atlas/data/history.bin`, each drawn in ONE year.

- **The layer** is generated: `build-card-faces.js` (`PAST_LAYERS`) writes `layers["past-states"]` into
  `atlas/data/card-faces.js` — key (the Atlas's name for the state in that year) → `[entity id, label lon, lat, west,
  south, east, north, year, view lon, view lat, zoom]` — for every `polity` of the history that is not a 1920
  `snapshot` series of `.claude/polity-spec.json`. The year, the zoom and the box are `entityExtent`
  (`build-glossary-places.js`, the glossary windows' rule: the first year in which the area of the state's faces is
  largest); the view's centre is the middle of the box (a box half the globe wide keeps the area-weighted centre); the
  label point is the anchor of the largest face alive that year, a point inside the state. `card-neighbours.js` gets
  the layer's neighbours, exact: the polities whose faces of that year share an arc with the state's.
- **The card**: `map: { layer: "past-states", key }`, the key dropped once `places` carries the registry id (`pol:…`,
  a registry row), exactly as every other map card. The YEAR is not stored on the card: the window reads it from the
  layer's row, and the card's question says it in words — `add-card.js` refuses a card whose question does not name
  the row's year, and `build-card-faces.js --check` (CI) fails when a rebuild of the history moves it.
- **The window** (`pastLayer` in `atlas/atlas-windows.js`; `past: true` in `CARD_MAP_LAYERS`): `needHistory: "full"`
  on the hub, then it WAITS for the history before it mounts (a glossary window draws today's map meanwhile; a
  question must not), and draws `year` with `neutral`, the entity as the one `exact` highlight, rivers and lakes on,
  today's provinces off. Before the answer nothing is named; after it the state is named by the card's `answerText`
  at the label point and the other states of the year by `otherStateNames`. No studied siblings, no scope switch.
- **Where the year cannot be drawn** — the still Canvas 2D renderer (no WebGL2), a refused or failed fetch of
  `history.bin` (`hub.historyFailed()`, new on the hub and on the engine's controller), a hub another window holds on
  a war slice, the file copy of the site (no twin of the whole history) — the window is the plain sentence
  (`.mc-plain-note`) and the rest of the card is intact.
- **Cost**: a card's window fetches the whole history (9.1 MB, cached by the browser after the first card) and the
  water file; `card-faces.js` grew by 16 KB for the layer's 157 rows.
- **Guarded by** `.claude/test-past-states.js` (the layer against `history.bin`, every `hs-` card's year in its
  question and date line, the window's spec and pixels before and after the answer, both fallbacks) — re-run after
  touching `pastLayer`, `PAST_LAYERS`, `entityExtent` or the layer's rows in `CARD_MAP_LAYERS` / `MAP_LAYERS`.

### A set of areas in two shades (`members.areas`, 2026-11-20, on request)

> "Add an atlas window depicting the areas of all current Indian reservations and a second shade for former Indian reservations." (`us-084`)

`members.areas: { set, shades: [{ name, note }, { name, note }] }` names a GENERATED set of rings, `atlas/data/<set>.js`
(lazy bundle `area:<set>` in `DATA_BUNDLES`), and the window paints its first part in a strong gold (`TINT_AREA1`) and its
second in a lighter gold (`TINT_AREA2`) on its own canvas, cut by the land mask exactly as a locator's authored `area` is
(`paintMasked` in `atlas-windows.js`) — no engine primitive, so WebGL2 and the Canvas 2D path draw it alike. `keys` may be
empty: the set's `frame` opens the window. The key above the window has one row per shade, then the card's `note`.
**The window draws only as many parts as the card names shades** (`data-map-areas-n`, 2026-11-26, on request: "Remove the
former Oklahoma territories from the atlas"): us-084 now names one shade, so the set's second part — the former Oklahoma
reservations — is in the file and is not drawn. Name the second shade again to bring it back.
- **The one set, `us-reservations`** (`.claude/atlas-build/build-area-sets.js`, 117 KB): the Census Bureau's 2023 AIANNH
  cartographic boundary file (public domain, pinned as `census-cb-2023-aiannh`), simplified at 500 m. "current" =
  reservations with their off-reservation trust land (MTFCC G2100) and legal joint-use areas; "former" = the Oklahoma tribal
  statistical areas (G2140, and their joint-use areas), which the Census Bureau defines as the boundaries of the former
  reservations in Oklahoma. **No open dataset classifies former reservations elsewhere** (the USFS digitisation of Royce 1899
  draws cessions and reservations without saying which is which), so the legend says "in Oklahoma", and the card's note
  says that courts since *McGirt v. Oklahoma* (2020) have held several of them never disestablished.
- **A second set, `lakota-reservations`** (2026-12-10, us-048: "Add an atlas window depicting the current Lakota reservations"): one part,
  the five reservations the Lakota card names (Pine Ridge, Rosebud, Cheyenne River, Standing Rock, Lower Brule), picked from the same
  file by GEOID with their trust land, framed on the Dakotas; its own file and bundle `area:lakota-reservations`. The builder's `SETS`
  array holds both; `us-reservations.js` is unchanged byte for byte.
- Guarded by `build-area-sets.js --check` (CI, offline), `test-map-cards.js` §1 and `test-atlas-windows.js` §11.
- **A members window's own frame (`members.frame`, 2026-12-10, us-239)**: `[w, s, e, n]`, the box the window opens on, just fitting — for
  a group whose modern `keys` are far wider than its year's borders (the United States of 1796 against today's, Alaska included), or
  a country across the antimeridian (Russia, ru-725). `cardMembers` parses it, the host writes `data-map-frame`, `atlas-windows.js`
  fits it last (`memFrame`); a card zoom still wins.
- **A peak among the also-marks (`also[].peak: true`, 2026-12-17, on request, rm-327)**: an `also` place with `peak` is drawn as the red
  peak triangle (Vesuvius) instead of a dot; `cardLocator` passes it, `atlas-windows.js` gives the sibling the kind "peak".
- **A present-day locator in a History collection (`locator.modern: true`, 2026-12-10, us-046)**: History locators are drawn plain
  (`histPlain`, no modern line); a locator of a place that exists only today (a present-day reservation) sets `modern`, and the window
  keeps today's borders with the admin-1 lines dotted, and the legend says "Present-day borders" (`data-map-modern`, `locModern`).

## A route as the locator (`kind: "route"`, `routes`, 2026-11-20, on request)

> "In the atlas window, remove Dunhuang and instead draw lines showing the common routes of the Silk Road." (`cnh-230`)

`locator: { name, at, kind: "route", routes: [[[lon, lat], …], …] }` — each route an ordered list of stopping places that a
source names, their coordinates the gazetteer's (or Wikidata's), never typed. `cardLocator` keeps the routes that validate
(`locPts`), `cardLocatorWindowHTML` writes them as `data-map-routes` (points by a space, routes by `;`), and
`atlas/atlas-windows.js` draws each as a DASHED gold line on a dark casing — schematic, the stops joined in order, which the
dashes say — with no dot (a route is drawn as a wall is: `isWall`), frames the window on them, keeps names off them, and
writes the card's own name at `at` (or `label`). The `at` point only places the name.

A route may also be a TRACED road (2026-12-12, on request, `rm-175`: "draw the main roads themselves and add labels to the roads"):
the eight great roads out of Rome are the Itiner-e dataset's segments (CC BY 4.0, Zenodo 10.5281/zenodo.17122148; the card cites it)
that its `Itinerary` field tags with each road, chained from Rome, reprojected from EPSG:3395 and simplified (Douglas–Peucker, 0.015°),
never drawn by hand; each road is named by an `also` entry with `label: true` placed in clear ground, since a name that touches a line
is dropped, and the towns where the roads end are plain `also` dots at the segments' own end points; the window's note names
no dataset (the owner: the source belongs in the Sources, not above the map). Every route and wall is painted BEFORE the marks (`atlas-windows.js`), so a town's dot
lies on top of the road that reaches it. The table's lengths are the same segments' `Shape_Leng` summed.

### Arrows and date boxes on a route (`arrows`, `tags`, 2026-12-12, on request)

> wh-042 (*Homo sapiens*): "Instead of a table and a map of dots, create a map which displays the routes with arrows through which Homo sapiens are theorized to have settled different parts of the world. To these routes, in the atlas window, attach small boxes saying the approximate years in which they reached those locations."

- **`arrows: true`** — each route ends in a gold arrowhead at its LAST point, pointing along its last leg (`paintRouteArrows`
  in `atlas-windows.js`, written as `data-map-arrows`). A route that ends on the antimeridian (split there to cross it) gets
  no head at the split. Order every route from its start to its end.
- **`tags: [{ at: [lon, lat], text, dx, dy }]`** — small boxes the window draws LAST, over every name (`paintRouteTags`,
  written as `data-map-tags`): plain text of at most 40 characters, no markup; centred `dx`, `dy` CSS pixels from the point
  (default 0, at most 160 / 120), with a leader line and a dot back to it. Use the offsets to keep a box off an arrowhead.
  Each date in a tag is a claim: the locator's `note` carries the footnote markers for every one.
- **`routeStyles: ["", "w", "ws", "n", …]`**, one entry per route (2026-12-12, on request: "for routes that have only been crossed by
  water, make the arrows and their lines blue"; "more arrows or smaller arrows"): `w` a sea crossing, its line and head blue on a navy
  casing (`ROUTE_SEA`); `s` a small arrowhead; `n` no arrowhead — a land leg a sea leg carries on (split a route where it takes to the
  sea), or a trunk a branch continues. Written as `data-map-route-styles`.
- **`curve: true`** (same request: "more smoothly curved instead of being blocky with straight lines") draws every route as a
  centripetal Catmull-Rom curve through its stops (`curveThrough`, in lon/lat, so a short leg never overshoots); the arrowhead
  follows the curve's last 10 px.
- Both are read only on a route locator (`cardLocator`). A tag is not drawn when its point is on the far side, near the rim
  (`p[2] < 0.2`) or out of the window; its box is kept inside the window, off the window's controls and off every box already
  drawn — its own offset, then mirrored, then pushed out — else it waits for a closer zoom. List the tags most important first.

### A group's `minus`, `overWar`, and a pack state's `rowYears` (2026-11-26, on request)

> "In the atlas window, highlight the Roman Republic borders at the time of his death, with a secondary shade for the areas that he added to it." (`rm-343`)
> "Remove the atlas map, I dislike the way it looks. Then rebuild it in our usual style, showing the states of Athens and Sparta in 431." (`gr-521`)

- **`members.groups[].minus: ["pol:…"]`** — ids whose ground the group's shade and outline leave out (`app.js` passes them as `-pol:…` in
  `data-map-groups`; `atlas-windows.js` `memMinus`, clipped even-odd in `paintExtents`). The ids must be painted ones (a border pack's state or an
  extent). rm-343: gold = the Republic as in 59 BCE (`pol:roman_republic_pre_caesar`), blue = the Republic of 44 BCE minus it, i.e. Caesar's gains.
- **`members.groups[].label`** (2026-12-13, on request, rm-343: "it should just say Roman Republic. And Gaul should say Gaul") — the poster name
  drawn on the group's ground, in place of the border pack's own name (`data-map-group-labels`, `memLabels` in `atlas-windows.js` `packStateNames`).
  The key's rows keep the group's `name`.
  The poster is placed where the WHOLE name lies on the group's ground if it can be (seven rows, three points along each), else where its
  middle does (narrow Italy). rm-350 is a war card drawn this way (`overWar`): its hand-drawn Gallic extent had straight edges and stood apart
  from Rome ("how straight the borders … look"; "how far away the Gallic tribes are from Rome"), so it shows rm-343's two packs instead.
- **`locator.plain: true`** (2026-12-13, on request, rm-350: "make the locations red dots instead of gold") — the card's own point is drawn as
  an ordinary red dot like its `also` places (`data-map-plain`); its name keeps the own name's weight.
- **`locator.course: { name, lines: [[[lon, lat], …]] }`** (2026-12-13, on request, rm-359: "the Rubicon should be displayed on the map as a drawn
  line, rather than just a dot") — a river of the card's own subject that `rivers.js` does not carry (the Rubicone is in no Natural Earth set), traced
  from a source and simplified to about 60 m (rm-359: OpenStreetMap relation 2498212, cited on the card). It is drawn as a card's own river is, the
  gold line with its name on it in water ink (`data-map-course`, `ownLines` in `atlas-windows.js`); not on a war window. The same request ("ensure the
  road itself is not so unrealistically straight") made rm-359's route the Via Popillia as Itiner-e traces it, with `curve: true` — trace a road from
  Itiner-e rather than joining its two towns.
- **`members.overWar: true`** — the card keeps its `war` block (wars.js, the war sides' pinned hash and history.bin's extents are built from it) but
  its window is the members window (`cardLocatorHTML`). gr-521 shows `pol:ext_athens_and_its_empire` and `pol:ext_sparta_and_its_allies` in 431 BCE.
- **A pack state's `rowYears: { "<year>": <rowYear> }`** (`lib/border-packs.js`, build-history.js `rowsAt`'s third element) draws the state in a
  year by another year's row — the Republic of 59 BCE in the window's year 44 BCE. Keep such a state in its OWN pack: in one pack two overlapping
  rows of similar size are a contested face, which the checker refuses.
- **A locator region's `land: true`** (2026-11-26, on request, wh-436: "when you select a broad region on the backend, all islands and land within
  that region is highlighted with its own borders"): draw the rings out into the sea as generously as you like — the fill is cut by the land mask, so
  the coast and every island inside the rings come from the land itself — and the dashed outline is the union's outer edge only (`LAND REGIONS` in
  `atlas-windows.js`), so a sea ring laid over a coast draws no seam across land. Only a border that crosses LAND needs authoring. Give every ring
  the same winding (the fill is non-zero). wh-436 keeps its land rings and adds four sea rings (the Aegean and Crete, the eastern Mediterranean and
  Cyprus, the central Mediterranean with Sicily, Sardinia and Corsica, the Balearics).

## A locator's legend line and frame (`locator.note`, `locator.frame`, 2026-12-12, on request)

> wh-001 (Prehistory): "Add the map you suggested. Ensure that Mesopotamia, Egypt, China, and Mesoamerica are highlighted as regions and not as dots."

- `frame: [w, s, e, n]` — the box the window opens on, just fitting, for a locator whose shapes are wider than half the globe (four regions on
  three continents would otherwise open on the middle of their box, the Atlantic). `cardLocator` reads it and `cardLocatorWindowHTML` writes it
  to the same `data-map-frame` as `members.frame`; `atlas-windows.js` fits any window's frame now, not only a members window's. A card zoom still wins.
- `note` supplies the caption above a locator (`.loc-key`), including when a war or members key explains the shading.
  Explain why each place appears. Group places with the same role together. For a shaded area, say what it shows and where it comes from.
  Use `<i>` and EMPTY footnote markers into the card's own sources as needed (`sanitizeHTML`, numbered by `wireFootnotes`).
  The refinement audits count its markers (`S.unreferenced`). Without a note, `locatorFacts` uses roles and facts from the card.
  Write a note for any extra place without a role or where the connection needs explaining. Card always shows the authored places,
  even if the background omits their names.
- **wh-001's shapes are derived, not drawn**: five rings from Cliopatria v0.2.0 (CC BY 4.0, already pinned in `.claude/atlas-build/sources.json`),
  each the row current when its region's first writing appears — Sumerian City-States 3200 BCE, Early Dynastic Egypt 3000 BCE, Shang 1240 BCE,
  Olmec 650 BCE, Zapotec 500 BCE — simplified (Douglas–Peucker at 0.04°) and rounded to 0.01°; the card cites Cliopatria as source 13 and Woods,
  *Visible Language* (source 1) for the four inventions. Lomekwi is an `also` place with `role: "site"` (2026-12-12: the card's gold dot, as a birth place is drawn; `cardLocator`); the locator's own `name` is empty, so all four regions are the same italic `also` labels rather than one region in the Poster. `test-card-page-extras.js`.
- **Every dot red, none gold** (2026-12-12, on request, `wh-165`): give the locator `kind: "region"` and no `area` — a region draws no own dot — and list every place as an `also` entry with no role, so each is a red sibling dot; `frame` sets the view. `test-card-page-extras.js`.

## An area across the globe's edge, and wh-051's ice sheets (`kind: "shelf"`, 2026-12-12, on request)

- **A `shelf` area fills over land AND sea** (a `region` is masked to land) and draws no dot, so it is the kind for a thing that lay on both,
  such as the ice sheets of the Last Glacial Maximum. The owner asked for wh-051's map with no dots at all.
- **A ring that passes behind the globe is closed along the rim** (`addAreaPath` in `atlas/atlas-windows.js`): the ring is densified and
  projected, and where it goes round the back the fill follows the visible rim between the exit and entry angles (the shorter arc), with a
  ring that encloses a pole handled too. The OUTLINE is still stroked by `addPath`, so the rim is never drawn as a border. Before this, a
  ring as large as the Laurentide or Antarctic ice sheet was filled across the face of the globe from its clipped edge.
- **wh-051's rings are derived, not drawn**: the Northern Hemisphere's best estimate for the Last Glacial Maximum from Batchelor et al. 2019
  (OSF data of a CC BY 4.0 article; the data deposit names no licence of its own), Patagonia from PATICE at 20 ka (Davies et al. 2020,
  CC BY) and Antarctica from RAISED's 20 ka scenario A (Bentley et al. 2014, CC BY): unioned, simplified (Douglas–Peucker at 0.25°, the ring
  split at its farthest point first) and rings under 40,000 km² dropped. Batchelor maps ice sheets over 50,000 km² only, so the Alps' ice
  is not drawn. The card cites the three as sources 7, 13 and 14 in the locator's note.
- **wh-084's woolly mammoth range is derived the same way, from fossils** (2026-12-12): the union of 400 km circles round every dated find in Nogués-Bravo et al. 2008's Dataset S1 (Eurasia, 1,275 radiocarbon dates, CC BY), Neotoma (taxon 6178) and the Paleobiology Database (both CC BY 4.0), plus the two Ural caves with painted mammoths (Dublyansky et al. 2021, CC BY; added on request so the Urals are not a false gap), closed by 6° (the Volga–Ural neck was a gap of the records, not of the animal), simplified at 0.3°. The card's note says it sketches where mammoths lived at some time, not a range at one moment. **A ring must stay inside -180…180**: a ring with longitudes past 180 is not drawn at all, so the range is split into two rings at the date line (their shared edge is a dashed seam along 180°, seen only when the globe is turned there).
