# Family trees on cards (2026-12-10, on request)

> "For all cards about gods/goddesses, mythical heroes, or dynastic rulers, add a family tree section, up to 2 generations up and
> down. Names in these sections should be clickable gloss links."

## The field

`family` is a HEAVY field (`EXTRA_FIELDS` in `.claude/card-io.js`, `CARD_EXTRA_FIELDS` in `app.js`), drawn by `cardFamilyHTML` between the
Overview and the Background:

```js
"family": {
  "grandparents": [{ "n": "Cronus" }, { "n": "Rhea", "k": "Rhea_(mythology)" }],
  "parents": [ … ], "siblings": [ … ], "spouses": [ … ],
  "children": [{ "n": "Asclepius", "note": "by Coronis" }], "grandchildren": [ … ],
  "note": "One plain sentence on a major variant.",
  "cite": [2, 11]
}
```

Every list is optional; an entry is a string or `{ n, k, note }`. A name links to its glossary term: `k` where given (and present), else
the name itself where it is a glossary key; otherwise it is plain text. Write `k` for every name with a term, and add a term
(`add-glossary.js`) before writing a name that should link and has none. `cite` numbers the card's own `sources` (append the
genealogy's sources to the card first); `note` records where the ancient sources disagree. The card's subject is drawn in the middle
row between its siblings and its spouses. Only relations an ancient (or, for rulers, a documentary) source states go in — lovers are not
spouses, and an adoption says so in its `note`.

## Rollout

Started on gr-897 (Apollo), gr-938 (Oedipus) and rm-904 (Jupiter). The other god, hero and dynastic-ruler cards are filled in batches,
each tree researched against its sources, never from memory.
