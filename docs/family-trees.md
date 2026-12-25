# Family trees on cards

> 2026-12-10: "For all cards about gods/goddesses, mythical heroes, or dynastic rulers, add a family tree section, up to 2 generations up
> and down. Names in these sections should be clickable gloss links."
>
> 2026-12-12: "Implement 5. Explorer for all. Ensure family trees for card subjects in the same family are linked so that behind the
> scenes they refer to the same family tree rather than duplicating the trees for each card (e.g. Jupiter and Mars cards)."

## One graph per family — `families.js`

Every family tree lives ONCE, in `families.js` (root, lazy bundle `families`, authored by hand, no generator). A card carries only the
LIGHT field `family: "<family id>:<person id>"` — Jupiter's card `"roman-gods:jupiter"`, Mars's `"roman-gods:mars"` — and both draw the
SAME graph, each centred on its own subject. Before 2026-12-12 `family` was a HEAVY field holding a whole tree per card (grandparents …
grandchildren as lists, relations only in notes such as "by Coronis"); that form is gone and `check-families.js` refuses it.

```js
window.FAMILIES = {
  "roman-gods": {
    "title": "The Roman gods",
    "people": {
      "jupiter": { "n": "Jupiter", "k": "Jupiter_(god)", "parents": ["saturn", "ops"], "full": true },
      "minerva": { "n": "Minerva", "k": "Minerva", "parents": ["jupiter"], "note": "born from Jupiter's head" },
      "orpheus": { "n": "Orpheus", "parents": ["apollo", "calliope"], "doubt": true, "note": "in some accounts" },
      "nero":    { "n": "Nero", "parents": ["agrippina"], "adopted": ["claudius"] },
      "drusilla": { "n": "Drusilla", "grandparents": ["cleopatra-vii"], "note": "…parents unnamed" }
    },
    "unions":  [{ "a": "jupiter", "b": "juno", "kind": "married", "note": "brother and sister" }],
    "notes":   [{ "about": ["jupiter", "mars"], "text": "One plain sentence on where the sources disagree." }],
    "sources": ["Cicero, <i>On the Nature of the Gods</i> 2.63–64, …"]
  }
}
```

- A relation is written once, **on the child**: `parents` (one where the sources name only one), `adopted` (drawn dashed),
  `grandparents` (a grandchild whose parent is unnamed; drawn dotted). `doubt: true` marks a variant parentage ("in some accounts",
  "by report"); its lines are dashed. Siblings, children and grandchildren are never written — they follow from the parents.
- `unions` record marriages (`married`) and named partnerships (`partner`). Parents who share a child need no row; a row is what makes
  the parents' line double and labels a group of children "= Juno" rather than "with Maia".
- `life` (2026-12-19, on request: "for real historical figures, put their birth and death year (and age in parentheses) on the row
  below their names") — a REAL person's years: `{ b, d }` (negative = BCE; either absent where unknown), `c` an approximate birth year,
  `ac` an age approximate only because the birthday is unknown, `age` where the birthday fell after the death date in the last year
  (Caesar 55, Agrippina 43, Nero 30, Britannicus 13). `famMount`'s `lifeOf` draws it under the name as "10 BCE – 54 CE (63)", "born
  40 BCE" or "died 41 BCE" (no age without both years); the page's era pass turns it into BC / AD for those readers. Never on a god or a
  legendary figure (the Uruk kings have none), never guessed — a year no standard account gives stays out. `check-families.js` checks
  the shape; `test-family-explorer.js` checks Claudius's line and that no god has one.
- `k` is the glossary term the name opens — only an explicit `k` links (two people may share a name: Thebes's Adrastus is not the king
  of Argos). Add the term with `add-glossary.js` first.
- `full: true` marks a person whose OWN tree (two generations up and down) has been researched. Anyone else shows only what other trees
  recorded, and the section says so in a line under the tree.
- `sources` are the family's own citations. Since 2026-12-12 (on request) they are listed in the CARD'S OWN Sources section, after the
  card's sources and the borders', never under the tree: `cardFamilySources` → `cardSourcesShown`, a source the card already cites listed
  once (`famCiteSources`, which redraws the Sources section in place when `families.js` lands after the back). **The markers stand
  behind the NAMES, not on the Family label** (2026-12-15, on request: "put the proper source citations behind the right names"): a person's
  `src` lists the family sources whose cited passage names them — read off each passage, never guessed — and `famMount` draws ONE of them
  (the lowest-numbered) as a `sup.fn` directly behind the name, inside `.fx-nm`, like any citation (`fnFor`, numbered against the card's list; 2026-12-19, on request — from 2026-12-17 every marker sat on its own line below the name); a person no cited passage names has none. Only relations an ancient (or, for rulers, a documentary) source states go in — lovers are not spouses, an adoption is
  `adopted` — researched against the sources, never from memory. Never name a modern scholar in a note.
- **One family is one connected group.** If a new tree shares a person with an existing family, it goes INTO that family (Claudius's
  grandfather Mark Antony is Cleopatra's partner, so the Ptolemies and the Julio-Claudians are one family). Never copy a person into a
  second family; never give a card a tree of its own.

## Adding a tree (the rollout)

1. Find the family: `node .claude/check-families.js --list` prints each family's people and the cards pointing at them.
2. Add the people and relations to that family (or a new family, if no one in it is in any other), with the sources; mark the subject `full`.
3. Point the card at its person: `node .claude/set-family.js <card id>… <family>:<person>`. Point every other card whose subject is
   the same person too, in the same call (several collections may have one — Cleopatra VII is `rm-384` and `gr-876`).
4. `node .claude/check-families.js` (CI runs it).

The first trees (2026-12-10) were gr-897 Apollo, gr-938 Oedipus, rm-904 Jupiter, rm-384 Cleopatra VII and rm-430 Claudius; on
2026-12-12 they became four families (`greek-gods`, `thebes`, `roman-gods`, `ptolemies-julio-claudians`) and 31 more cards whose
subject was already a person in one of them were pointed in (Zeus, Hera, Mars, Juno, Mark Antony, Nero …). Those 31 subjects are not
`full`: their own trees are still to be researched.

The Greek gods' tree was widened in the audit of `gr-801`–`900` (the Titans, the children of Cronus and of Zeus). On 2026-12-24 the audit
of `gr-901`–`1000` made it "The Greek gods and heroes": 200 people, with the monsters of the *Theogony*, Prometheus to Hellen, the sons
of Aeolus, Perseus to Heracles, Minos, Theseus, Jason and Medea, the houses of Aeacus, Priam, Tyndareus and Pelops, and Odysseus. The same
audit gave `thebes` the king of Argos, Amphiaraus and his sons, and pointed 34 more cards in. Every relation was read off the cited passage;
where writers disagree a `notes` row says so. The theoi.com links of the two Greek families became the same translations at Perseus.
- **Cadmus is left out on purpose.** He is the father of Semele and Autonoe (`greek-gods`) and the ancestor of Labdacus (`thebes`); adding him
  would join the two families, which must then be merged into one. Their notes say "daughter of Cadmus of Thebes" instead.
- **Aeneas lives in `roman-gods` only**, so `gr-965` and `rm-055` share that tree (a person is never copied into a second family). His
  father, Anchises, was added there.

## The explorer (`cardFamilyHTML`, `mountCardFamily`, `famMount` in app.js)

`cardFamilyHTML` writes a placeholder directly below the reader's note (2026-12-15, on request; from 2026-12-13 it sat directly above the Sources, and before that between the Overview and the Background); `mountCardFamily` (called from `mountCardMaps`, so every
surface that mounts a card back gets it) loads `families` and `famMount` draws one generation up and one down around the focus:
a normal family tree (2026-12-19, on request), laid out as a CSS grid with one column per person on the middle row: parents above
(joined by a double line only where a union says they married; an adoptive parent dashed to the side); ONE row holding the siblings
on the LEFT of the focus and its partners on the RIGHT, each partner joined to the box before it (double where married); every
sibling joined to the parents by its own line — full siblings and the focus to the parents' union, a half-sibling to the one parent
it shares (half-siblings through the first parent leftmost, then through the second, then full siblings beside the focus); each
partner's children drop STRAIGHT DOWN from the middle of that partner's link into one children's row, where `famLines` places each group
as near as it fits under its line — under the focus or left of it when the row is crowded (overlapping groups are pooled and shifted
together; the grid takes a margin when a group passes its edge); children with no other parent named (or two) hang from the focus
through a chip. Partners stay CHAINED (2026-12-19, on request: a bracket from the focus to each partner was tried and dropped). Each child shows how many children it has. The lines are an SVG measured after layout (`famLines`), redrawn on resize. A click on any person
moves the focus; a breadcrumb leads back. The line above gives the focus's note and how it is related to the card's subject in neutral
words (`famRelation`: "Apollo's grandchild, through Asclepius" — the data records no one's sex) (the "Open card" chip beside it was removed on 2026-12-15, on request);
it no longer repeats the focus's name (2026-12-13): the name in the centre of the tree, not a button, is the glossary link. A family wider than the card scrolls inside the section, opening with the focus centred; a finger pans it and a mouse drags it sideways (`.fx-wide`, 2026-12-13 — a mouse wheel scrolls the page, so a mouse had no way to see the rest of a wide tree); it shows NO scrollbar (2026-12-15, on request — the visible bar of 2026-12-13 was removed: scrolling is by dragging only).

Re-run after touching any of it: `node .claude/test-family-explorer.js` (and `node .claude/check-families.js` after editing families.js).
