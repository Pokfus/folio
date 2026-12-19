# The Ancient Greece refinement audit (Sep 2026)

The whole Ancient Greece collection (`col-13`, `gr-001`–`gr-1000`) is complete, and this is the pass that
audits and refines ALL of it, in small batches, to one set of rules. It follows the 500-card audit in
`docs/greece-audit-2026-09.md`, which fixed the collection's formatting and pictures and cleared the
Rutter concentration; this pass goes card by card through every field.

**The rules below are settled decisions, on request, and are applied rather than re-argued.** What is
mechanical is measured by `node .claude/greece-audit.js` (report-only; `--range=gr-001:gr-010`,
`--card=`, `--summary`); what only a reader can judge is read by eye and recorded in the ledger at the
foot of this file, batch by batch, so a later session can tell a card that was read from one that merely
passed a checker.

## The rules

### Decisions

- **A Think-it-through answer may go beyond the background**, but every factual claim in it carries a
  citation marker into the card's OWN source list.
- **Register: a 15-year-old new to the topic.** (This will eventually apply to the whole site.)
- **The source bar is tiered by difficulty**: level 1 → 9 sources, 2 → 8, 3 → 7, 4 → 6, 5 → 5. This is
  site-wide — `SRC_TARGET_BY_DIFFICULTY` in app.js, sliced by `.claude/src-target.js`, so the Edit page's
  chip, `add-card.js` (which refuses a new card under its bar), `add-sources.js`, `source-audit.js`,
  `drop-candidates.js` and `mark-sources-blocked.js` all measure the same bar.
- **Author cap**: a modern author appears in at most 2 sources on a card; an ancient author in at most 2,
  or 3 where the card's subject IS that author or work. **At least half of each card's sources are modern
  scholarship.**
- **No dates in a question.** Siblings are told apart by who, where and what.
- **The existing Greece rules stand**: no modern scholar named in a question, historiography ≤ 3 of 10
  sentences, history not archaeology.

### Consistency

- `docs/greece-chronology.md` holds the dates and spellings the collection commits to. Every date line and
  every date in prose agrees with it; a genuinely disputed date is a range, saying whose it is.
- No card contradicts another on any fact.

### Think it through (every card)

- Exactly three questions: the FAQ a newcomer would actually ask, usually opening "Why".
- Written separately from the background, not paraphrased: answer-vs-abstract 4-gram overlap aims under
  25% and is a fault at 50% or more.
- The three ask about different things, and none asks what the card's own question already answers.
- Each answer 12–120 words (12–60 until 2026-12-12); a question need not open "Why".
- Factual claims carry markers with an EXPLICIT number, `<sup class="fn" data-fn="N"></sup>` — never a bare
  marker, which `wireFootnotes` would number ahead of the abstract's (the block sits above the Background).
  A source added for an answer goes in the card's list like any other. `card-links.js` refuses a bare or
  out-of-range marker; `.claude/test-why-markers.js` proves the numbering survives in a real DOM.
- Glossary links are automatic; hand-write `data-k` only where the surface differs from every key and alias.

### Questions (all three phrasings)

- Broad enough to target the whole concept, concrete enough never to fit another card — each checked
  against its siblings.
- Articles: read every phrasing back with the answer in place of the blank; where the term needs "the"
  (periods, states, cultures, wars) the question supplies it. The answer term itself never carries one.
- No year, century, millennium or decade. Period names are allowed.
- One sentence, 20–34 words, blank mid-sentence (`check-questions.js`).

### Date line

- Start and end as completely as the sources allow; an open end is stated as open.
- A historical person: Born, Died, and one or two rows between for what they are known for.
- A mythical or Homeric figure takes no life dates; the line dates the text or cult that attests them.
- A date no source gives is omitted, never estimated. ≤ 4 rows, labels ≤ 16 characters (`date-line.js`).
- Line and background agree. The sort year is read back against `cardYears`; every date under 1000 carries
  its era, and no `c.` sits inside a range.

### Images

- The picture depicts the answer term as a whole; landscape for places, sites and events; objects keep
  their natural shape; never crop — choose another file.
- A real photograph beats a drawing, plan or map unless the thing no longer exists or the drawing is itself
  the evidence.
- PD, CC0, CC BY or CC BY-SA only; no watermark or burned-in text; every candidate looked at on a contact
  sheet (`.claude/contact-sheet.py`).
- The description says exactly what is shown and never names the source, photographer, licence, museum
  number or file name — those belong in the credit.
- No picture on two cards (`check-image-free.js` before fetching). `src` copied from the Commons API.
- **The `src` is any standard Commons thumbnail of the file** (2026-12-19, on request: "whatever is most practical"): a
  `thumb.wikimedia.org` URL at 960, 1280 or 1920 pixels wide all pass, so the 551 cards already at 1920 or 1280 need no
  change. A new or replaced picture takes the **960-pixel** thumbnail (`iiurlwidth=960` from the Commons API), or the
  file's original `upload.wikimedia.org` URL when the file itself is under 960 pixels wide. Never the full-size original
  of a larger file (it is several megabytes and Wikimedia rate-limits it), and never a query string (`?utm_source=…`).
  The old wording ("the largest of 1920, 1280 and 960 that does not exceed the file") is retired: it asked for a width
  lookup per file and gained nothing a reader can see on a card.

### Background

- 10 sentences, 5 + 5; 270–330 words (imperial conversions and punctuation do not count).
- Understandable by a 15-year-old new to the topic; mean ≤ 25 words a sentence.
- Complete: the term's Wikipedia article is a CHECKLIST of what a general account covers (what, where,
  when, who, why it mattered, what became of it, how we know). A significant missing fact is added from
  real scholarship, with its marker — never citing Wikipedia — by cutting the weakest sentence.

### Atlas

- Coordinates fetched with `add-locators.js`, never typed. Regions: better inland and sea edges; a
  two-block region is two rings; a gap rather than an overlap where a frontier is uncertain.
- Place, building, city and battle cards with no locator get one where there is somewhere to stand.

### Citations

- Every citation is real, its URL opens (curled), and the page or section it names carries the claim its
  marker points at. DOIs real; author names and titles read off the work's own metadata
  (`check-citations.js --card=<id>`).
- English first; at most one source per non-English language per card, each ending in its chip.
- The tiered bar is met, and every source is pointed at by at least one marker.

### Glossary

- The "Terms worth adding" list in `docs/greece-audit-2026-09.md` is extended as batches go, ranked by
  how many cards use each term. Before adding a term, grep the existing keys AND aliases —
  `add-glossary.js` overwrites in silence.

## The tools (Batch 0)

| tool | what it does |
|---|---|
| `.claude/greece-audit.js` | report-only per-card check of every mechanical rule above |
| `.claude/src-target.js` | the tiered bar, sliced out of app.js for every helper |
| `.claude/card-links.js` `checkWhyMarkers` | an answer's markers are explicit and have an entry behind them; enforced by `add-card-links.js`, `add-card.js` and `add-sources.js` |
| `.claude/add-sources.js` | counts a Think-it-through answer's markers as references, and takes the new `why` in the same batch as the list its markers point into |
| `.claude/add-card.js --replace` | a PATCH over a shipped card, the merged card then held to every rule a new card is — the one writer for a card refined end to end |
| `.claude/audit-gate.js` | (2026-12-04) this audit as `add-card.js`'s GATE: every card written is audited (its collection's wrapper, else these rules under its prefix) and refused on any finding that is not a lead (`isLead` in `greece-audit.js`); on `--replace` only a NEW fault is refused. A new card never needs this audit run after it |
| `.claude/test-why-markers.js` | answer markers survive `wireFootnotes` without shifting the abstract's (Playwright) |
| `docs/greece-chronology.md` | the dates and spellings, with a `chronology-pins` block `greece-audit.js` checks |

**The baseline, measured before any batch** (`node .claude/greece-audit.js --summary`, 2026-09-24):

```
greece-audit: 1000 card(s), 0 with no finding
  B.sentence-length 1000 card(s)
  D.c-in-range      5 card(s)
  D.era             70 card(s)
  D.label           33 card(s)
  D.not-a-date      387 card(s)
  D.not-in-prose    703 card(s)
  D.pin             3 card(s)
  I.caption-source  3 card(s)
  I.duplicate       7 card(s)
  I.none            208 card(s)
  L.missing         74 card(s)
  Q.date            397 card(s)
  Q.sibling         102 card(s)
  S.ancient-cap     236 card(s)
  S.bar             737 card(s)
  S.chip?           100 card(s)
  S.modern-cap      3 card(s)
  S.modern-half     579 card(s)
  W.no-marker       1000 card(s)
  W.overlap         597 card(s)
  W.overlap-high    491 card(s)
```

Three of those figures are the new rules arriving rather than faults found: `W.no-marker` (no answer was
marked before the rule existed), `S.bar` (the bar rose from a flat 5), and `B.sentence-length` (the house
register was ~30 words a sentence). `D.not-a-date` is a real finding and a sizeable one — 387 date lines
carry a row stating a fact ("1 god, Heracles", "eight years after Salamis") rather than a date.

## The batches

### Phase A — collection-wide sweeps

| batch | what | state |
|---|---|---|
| A1 | language chips on non-English sources; the duplicate picture `gr-598`/`gr-950` (resolved by B63: `gr-598` now shows an Etruscan vase); captions naming their source | open |
| A2 | glossary backlog, starting with *Constitution of the Athenians* | open |
| A3 | date lines reconciled against `docs/greece-chronology.md` | open |
| A4 | missing locators | open |

### Phase B — card by card, up to 10 per batch, deck by deck in plan order

Per card, in this order: questions → date line → background → sources → Think it through → image →
locator. After each batch: `greece-audit.js`, `check-cards.js --prefix=gr-`, `check-questions.js`,
`card-length.js`, `check-style.js`, `check-citations.js` and `check-gloss-links.js --card`; the ledger;
one changelog line and a version bump; commit and push.

| batch | deck | cards | n | state |
|---|---|---|---|---|
| B1 | Crete and the Cyclades (`gr-crete`) | `gr-001`–`gr-010` | 10 | **done 2026-09-24** |
| B2 | Crete and the Cyclades (`gr-crete`) | `gr-011`–`gr-020` | 10 | **done 2026-09-24** |
| B3 | Crete and the Cyclades (`gr-crete`) | `gr-021`–`gr-030` | 10 | **done 2026-09-24** |
| B4 | Crete and the Cyclades (`gr-crete`) | `gr-031`–`gr-040` | 10 | **done 2026-09-25** |
| B5 | Crete and the Cyclades (`gr-crete`) | `gr-041`–`gr-050` | 10 | **done 2026-09-25** |
| B6 | Crete and the Cyclades (`gr-crete`) | `gr-051`–`gr-055` | 5 | **done 2026-10-01** |
| B7 | Mycenaean Greece (`gr-mycenae`) | `gr-056`–`gr-065` | 10 | **done 2026-10-01** |
| B8 | Mycenaean Greece (`gr-mycenae`) | `gr-066`–`gr-075` | 10 | **done 2026-10-01** |
| B9 | Mycenaean Greece (`gr-mycenae`) | `gr-076`–`gr-085` | 10 | **done 2026-10-01** |
| B10 | Mycenaean Greece (`gr-mycenae`) | `gr-086`–`gr-095` | 10 | **done 2026-10-01** |
| B11 | Mycenaean Greece (`gr-mycenae`) | `gr-096`–`gr-105` | 10 | **done 2026-10-02** |
| B12 | Mycenaean Greece (`gr-mycenae`) | `gr-106`–`gr-110` | 5 | **done 2026-10-02** |
| B13 | Early Iron Age (`gr-iron`) | `gr-111`–`gr-120` | 10 | **done 2026-10-02** |
| B14 | Early Iron Age (`gr-iron`) | `gr-121`–`gr-130` | 10 | **done 2026-10-02** |
| B15 | Early Iron Age (`gr-iron`) | `gr-131`–`gr-140` | 10 | **done 2026-10-02** |
| B16 | Early Iron Age (`gr-iron`) | `gr-141`–`gr-150` | 10 | **done 2026-10-02** |
| B17 | Early Iron Age (`gr-iron`) | `gr-151`–`gr-160` | 10 | **done 2026-10-02** |
| B18 | Early Iron Age (`gr-iron`) | `gr-161`–`gr-170` | 10 | **done 2026-10-02** |
| B19 | Polis and colonisation (`gr-polis`) | `gr-171`–`gr-180` | 10 | **done 2026-10-02** |
| B20 | Polis and colonisation (`gr-polis`) | `gr-181`–`gr-190` | 10 | **done 2026-10-02** |
| B21 | Polis and colonisation (`gr-polis`) | `gr-191`–`gr-200` | 10 | **done 2026-10-02** |
| B22 | Polis and colonisation (`gr-polis`) | `gr-201`–`gr-210` | 10 | **done 2026-10-02** |
| B23 | Polis and colonisation (`gr-polis`) | `gr-211`–`gr-220` | 10 | **done 2026-10-02** |
| B24 | Polis and colonisation (`gr-polis`) | `gr-221`–`gr-230` | 10 | **done 2026-10-02** |
| B25 | Sparta (`gr-sparta`) | `gr-231`–`gr-240` | 10 | **done 2026-10-02** |
| B26 | Sparta (`gr-sparta`) | `gr-241`–`gr-250` | 10 | **done 2026-10-02** |
| B27 | Sparta (`gr-sparta`) | `gr-251`–`gr-260` | 10 | **done 2026-10-02** |
| B28 | Sparta (`gr-sparta`) | `gr-261`–`gr-270` | 10 | **done 2026-10-02** |
| B29 | Sparta (`gr-sparta`) | `gr-271`–`gr-275` | 5 | **done 2026-10-02** |
| B30 | Athens (`gr-athens`) | `gr-276`–`gr-285` | 10 | **done 2026-10-02** |
| B31 | Athens (`gr-athens`) | `gr-286`–`gr-295` | 10 | **done 2026-10-02** |
| B32 | Athens (`gr-athens`) | `gr-296`–`gr-305` | 10 | `gr-296`–`gr-300` **done 2026-10-02**; `gr-301`–`gr-305` **done 2026-10-03** |
| B33 | Athens (`gr-athens`) | `gr-306`–`gr-315` | 10 | **done 2026-10-03** |
| B34 | Athens (`gr-athens`) | `gr-316`–`gr-320` | 5 | **done 2026-10-03** |
| B35 | Archaic art, verse and thought (`gr-archaic-culture`) | `gr-321`–`gr-330` | 10 | **done 2026-10-03** |
| B36 | Archaic art, verse and thought (`gr-archaic-culture`) | `gr-331`–`gr-340` | 10 | **done 2026-10-03** |
| B37 | Archaic art, verse and thought (`gr-archaic-culture`) | `gr-341`–`gr-350` | 10 | **done 2026-10-03** |
| B38 | Archaic art, verse and thought (`gr-archaic-culture`) | `gr-351`–`gr-360` | 10 | **done 2026-10-03** |
| B39 | Archaic art, verse and thought (`gr-archaic-culture`) | `gr-361`–`gr-370` | 10 | **done 2026-10-03** |
| B40 | Archaic art, verse and thought (`gr-archaic-culture`) | `gr-371`–`gr-380` | 10 | **done 2026-10-03** |
| B41 | Persian Wars (`gr-persian-wars`) | `gr-381`–`gr-390` | 10 | **done 2026-10-03** |
| B42 | Persian Wars (`gr-persian-wars`) | `gr-391`–`gr-400` | 10 | **done 2026-10-03** |
| B43 | Persian Wars (`gr-persian-wars`) | `gr-401`–`gr-410` | 10 | **done 2026-10-03** |
| B44 | Persian Wars (`gr-persian-wars`) | `gr-411`–`gr-420` | 10 | **done 2026-10-03** |
| B45 | Persian Wars (`gr-persian-wars`) | `gr-421`–`gr-430` | 10 | **done 2026-10-03** |
| B46 | Persian Wars (`gr-persian-wars`) | `gr-431`–`gr-440` | 10 | **done 2026-10-03** |
| B47 | Persian Wars (`gr-persian-wars`) | `gr-441`–`gr-450` | 10 | **done 2026-10-03** |
| B48 | Athenian Empire (`gr-athenian-empire`) | `gr-451`–`gr-460` | 10 | **done 2026-10-03** |
| B49 | Athenian Empire (`gr-athenian-empire`) | `gr-461`–`gr-470` | 10 | **done 2026-10-03** |
| B50 | Athenian Empire (`gr-athenian-empire`) | `gr-471`–`gr-480` | 10 | **done 2026-10-03** |
| B51 | Athenian Empire (`gr-athenian-empire`) | `gr-481`–`gr-490` | 10 | **done 2026-10-03** |
| B52 | Athenian Empire (`gr-athenian-empire`) | `gr-491`–`gr-500` | 10 | **done 2026-10-03** |
| B53 | Athenian Empire (`gr-athenian-empire`) | `gr-501`–`gr-510` | 10 | **done 2026-10-04** |
| B54 | Athenian Empire (`gr-athenian-empire`) | `gr-511`–`gr-520` | 10 | **done 2026-10-04** |
| B55 | Peloponnesian War (`gr-peloponnesian-war`) | `gr-521`–`gr-530` | 10 | **done 2026-10-04** |
| B56 | Peloponnesian War (`gr-peloponnesian-war`) | `gr-531`–`gr-540` | 10 | **done 2026-10-04** |
| B57 | Peloponnesian War (`gr-peloponnesian-war`) | `gr-541`–`gr-550` | 10 | **done 2026-10-04** |
| B58 | Peloponnesian War (`gr-peloponnesian-war`) | `gr-551`–`gr-560` | 10 | **done 2026-10-04** |
| B59 | Peloponnesian War (`gr-peloponnesian-war`) | `gr-561`–`gr-570` | 10 | **done 2026-10-04** |
| B60 | Peloponnesian War (`gr-peloponnesian-war`) | `gr-571`–`gr-580` | 10 | **done 2026-10-04** |
| B61 | Peloponnesian War (`gr-peloponnesian-war`) | `gr-581`–`gr-585` | 5 | **done 2026-10-04** |
| B62 | Classical arts and thought (`gr-classical-culture`) | `gr-586`–`gr-595` | 10 | **done 2026-10-04** |
| B63 | Classical arts and thought (`gr-classical-culture`) | `gr-596`–`gr-605` | 10 | **`gr-596`–`gr-600` done 2026-10-04; `gr-601`–`gr-605` done 2026-10-15** |
| B64 | Classical arts and thought (`gr-classical-culture`) | `gr-606`–`gr-615` | 10 | **done 2026-10-15** |
| B65 | Classical arts and thought (`gr-classical-culture`) | `gr-616`–`gr-625` | 10 | **done 2026-10-15** |
| B66 | Classical arts and thought (`gr-classical-culture`) | `gr-626`–`gr-635` | 10 | **done 2026-10-15** |
| B67 | Classical arts and thought (`gr-classical-culture`) | `gr-636`–`gr-645` | 10 | **done 2026-10-15** |
| B68 | Classical arts and thought (`gr-classical-culture`) | `gr-646`–`gr-655` | 10 | **done 2026-10-15** |
| B69 | Fourth century and the rise of Macedon (`gr-fourth-century`) | `gr-656`–`gr-665` | 10 | **done 2026-10-15** |
| B70 | Fourth century and the rise of Macedon (`gr-fourth-century`) | `gr-666`–`gr-675` | 10 | **done 2026-10-15** |
| B71 | Fourth century and the rise of Macedon (`gr-fourth-century`) | `gr-676`–`gr-685` | 10 | **done 2026-10-15** |
| B72 | Fourth century and the rise of Macedon (`gr-fourth-century`) | `gr-686`–`gr-695` | 10 | **done 2026-10-15** |
| B73 | Fourth century and the rise of Macedon (`gr-fourth-century`) | `gr-696`–`gr-700` | 5 | **gr-696–700 done 2026-10-15** |
| B74 | Alexander the Great (`gr-alexander`) | `gr-701`–`gr-710` | 10 | **done 2026-10-22** |
| B75 | Alexander the Great (`gr-alexander`) | `gr-711`–`gr-720` | 10 | **done 2026-10-22** |
| B76 | Alexander the Great (`gr-alexander`) | `gr-721`–`gr-730` | 10 | **done 2026-10-22** |
| B77 | Alexander the Great (`gr-alexander`) | `gr-731`–`gr-740` | 10 | **done 2026-10-22** |
| B78 | Alexander the Great (`gr-alexander`) | `gr-741`–`gr-750` | 10 | **done 2026-10-22** |
| B79 | Successor kingdoms (`gr-successors`) | `gr-751`–`gr-760` | 10 | **done 2026-10-22** |
| B80 | Successor kingdoms (`gr-successors`) | `gr-761`–`gr-770` | 10 | **done 2026-10-23** |
| B81 | Successor kingdoms (`gr-successors`) | `gr-771`–`gr-780` | 10 | **done 2026-10-23** |
| B82 | Successor kingdoms (`gr-successors`) | `gr-781`–`gr-790` | 10 | **done 2026-10-23** |
| B83 | Successor kingdoms (`gr-successors`) | `gr-791`–`gr-800` | 10 | **done 2026-10-23** |
| B84 | Alexandria and Hellenistic science (`gr-alexandria`) | `gr-801`–`gr-810` | 10 | **done 2026-10-23** |
| B85 | Alexandria and Hellenistic science (`gr-alexandria`) | `gr-811`–`gr-820` | 10 | **done 2026-10-23** |
| B86 | Alexandria and Hellenistic science (`gr-alexandria`) | `gr-821`–`gr-830` | 10 | **done 2026-10-23** |
| B87 | Alexandria and Hellenistic science (`gr-alexandria`) | `gr-831`–`gr-840` | 10 | **done 2026-10-23** |
| B88 | Alexandria and Hellenistic science (`gr-alexandria`) | `gr-841`–`gr-845` | 5 | **done 2026-10-23** |
| B89 | Greece under Rome (`gr-under-rome`) | `gr-846`–`gr-855` | 10 | **done 2026-10-23** |
| B90 | Greece under Rome (`gr-under-rome`) | `gr-856`–`gr-865` | 10 | **done 2026-10-23** |
| B91 | Greece under Rome (`gr-under-rome`) | `gr-866`–`gr-875` | 10 | **done 2026-10-23** |
| B92 | Greece under Rome (`gr-under-rome`) | `gr-876`–`gr-880` | 5 | **done 2026-10-23** |
| B93 | Olympians and cosmogony (`gr-olympians`) | `gr-881`–`gr-890` | 10 | **done 2026-10-23** |
| B94 | Olympians and cosmogony (`gr-olympians`) | `gr-891`–`gr-900` | 10 | **done 2026-10-23** |
| B95 | Olympians and cosmogony (`gr-olympians`) | `gr-901`–`gr-910` | 10 | **done 2026-10-23** |
| B96 | Olympians and cosmogony (`gr-olympians`) | `gr-911`–`gr-920` | 10 | **done 2026-10-23** |
| B97 | Heroes and the epic cycle (`gr-heroes`) | `gr-921`–`gr-930` | 10 | **done 2026-10-23** |
| B98 | Heroes and the epic cycle (`gr-heroes`) | `gr-931`–`gr-940` | 10 | **done 2026-10-23** |
| B99 | Heroes and the epic cycle (`gr-heroes`) | `gr-941`–`gr-950` | 10 | **done 2026-10-23** |
| B100 | Heroes and the epic cycle (`gr-heroes`) | `gr-951`–`gr-960` | 10 | **done 2026-10-23** |
| B101 | Heroes and the epic cycle (`gr-heroes`) | `gr-961`–`gr-965` | 5 | **done 2026-10-23** |
| B102 | Cult, oracles and festivals (`gr-cult`) | `gr-966`–`gr-975` | 10 | **done 2026-10-23** |
| B103 | Cult, oracles and festivals (`gr-cult`) | `gr-976`–`gr-985` | 10 | **done 2026-10-23** |
| B104 | Cult, oracles and festivals (`gr-cult`) | `gr-986`–`gr-995` | 10 | **done 2026-10-23** |
| B105 | Cult, oracles and festivals (`gr-cult`) | `gr-996`–`gr-1000` | 5 | **done 2026-10-23** |

## Ledger

Newest last. Each entry says what changed, what was refused and why, and which of the rules no checker
can see were read by eye: the article, confusability with siblings, whether the image depicts the whole
term, and coverage against the term's own article.

### Batch 0 — tooling (2026-09-24)

Shipped the tools in the table above and the chronology. The tiered bar is site-wide from this batch, so
the Edit page's source chip now reads e.g. `5/8` on a difficulty-2 card that read clean before; that is
the rule arriving, not a regression. Nothing on any card changed.

### B1 — `gr-001`–`gr-010`, Crete and the Cyclades (2026-09-24)

All ten rewritten in the rule order and applied with `add-card.js --replace`. `greece-audit.js
--range=gr-001:gr-010` reads **10 of 10 clean**; `check-questions`, `card-length`, `check-citations
--card` (0 mismatched on every card) and `check-gloss-links --card` (no cross-region link) all pass;
`check-cards --prefix=gr-` reports nothing on these ten (its one violation is the `gr-598`/`gr-950`
picture, which is A1's). Every sort year was read back against `cardYears` and is the card's own start
(`gr-008` sorts at −6900, its first settlement).

**What changed, card by card.**

| card | bar (by difficulty) | sources | the main changes |
|---|---|---|---|
| `gr-001` Aegean Bronze Age | 7 | 8 → 8 | rewritten for the register; the Thera date now follows Graziadio 2025 (below); map with burned-in title replaced by a satellite view of the whole Aegean |
| `gr-002` Cycladic civilisation | 6 | 5 → 7 | question and picture no longer about the figurines, which are `gr-003`'s subject; picture now the hill of Skarkos |
| `gr-003` Cycladic figurines | 6 | 5 → 8 | caption lost its museum catalogue number; forgery question given its own source |
| `gr-004` Keros | 5 | 6 → 6 | third Renfrew citation dropped (author cap); "more than 7,000 tonnes" **removed** (below); ferry-rail picture replaced by Dhaskalio from the sea |
| `gr-005` Early Minoan Crete | 6 | 5 → 6 | Cherry's BMCR review added for the kiln revolution and the "rough equals" reading; a scholar's name taken out of the prose; sealstone (a later object) replaced by the Myrtos hamlet |
| `gr-006` Minoan civilisation | 8 | 5 → 9 | date line brought to the chronology (1720 → 1750, 1050 → 1075); earthquakes, DNA, the naming, and the Mycenaean-conquest debate each now cited |
| `gr-007` Arthur Evans | 7 | 6 → 7 | **"he named the culture Minoan" was wrong** (below); a year taken out of the question; date line reordered Born → Died |
| `gr-008` Knossos | 8 | 5 → 10 | coverage rebuilt: the old background was the palace's floor plan, which is `gr-009`'s; now Neolithic to Strabo's Greek city, with the Final Palatial and the 1375 destruction; fresco fragment replaced by the rebuilt North Entrance |
| `gr-009` Minoan palace | 7 | 5 → 7 | 1922 plan with printed labels replaced by an aerial of Malia; building method (timber frame, earthquakes) added |
| `gr-010` Throne Room | 6 | 6 → 7 | Manning 2022 (cited for 1470, which it does not carry) replaced by Graziadio; discovery date taken out of the caption |

Every Think-it-through set was rewritten from scratch as three questions the card itself does not
answer, each with a numbered marker into the card's own list; the old sets were the background's own
sentences with "Because" in front, which is what the 4-gram rule was written against.

**Refused or removed, and why.**
- **`gr-004`'s "more than 7,000 tonnes (7,700 tons) of marble".** No openable source carries it: the
  British School's own report says only that the marble "had to be brought by sea from … Naxos", Carter
  et al. 2025 say "imported in tonnes", and the Museum of Cycladic Art is silent on a figure. The
  Renfrew 2022 PDF could not be reached (the journal serves its landing page only). Cut rather than kept
  on a citation that may not carry it.
- **`gr-007`: "the culture … he called Minoan".** Momigliano's review of Gere (BMCR 2009.08.20) says the
  term "has been in use since the 1830s" and was not invented by Evans, citing Karadimas and Momigliano
  2004. The card, one of its questions, and `gr-006`'s why-answer now say he made an existing word the
  culture's name.
- **`gr-010`'s Manning citation** was on the 1470 BCE sentence; the paper is about Thera. Replaced.
- **A question naming Arthur Evans on `gr-008`** — he is a modern scholar, and only `gr-007` (his own
  card) is exempt.

**One source could not be re-verified: the Watrous excerpt** (`assets.cambridge.org`) closes the
connection from this sandbox (`ws_closed`, three tries). Its claims on `gr-001`, `gr-006`, `gr-008` and
`gr-009` are kept as the earlier pass wrote them — Crete never one kingdom, Mount Jouktas as Knossos's
peak shrine — and no new claim was hung on it. **Re-open it in B2 before citing it again.** The two 403s
(`doi.org/10.2307/506716` JSTOR, and the British Academy behind Cloudflare) are known walls, and the
first is labelled Paywalled.

**Two rules turned out to conflict, and the floor wins.** A 25-word mean over ten sentences is 250 words,
under the 270 floor, so no compliant card can meet both. `greece-audit.js` now caps the mean at 285 ÷ the
sentence count (28.5 for ten), which is the top of the 270–285 band these cards aim at; 25 still binds on
a longer abstract. All ten sit between 27.0 and 28.5.

**The chronology moved.** Graziadio 2025 (p. 56) reports that IntCal20 makes 1611 BCE unlikely for the
Thera eruption and 1561 BCE a reasonable hypothesis; `docs/greece-chronology.md` now says so, and
`gr-043`/`gr-044` are flagged there for B5. Keros (2750–2250), Knossos's first settlement and the
Early Minoan subphases gained rows, and pins were added for `gr-004`, `gr-005`, `gr-007` and `gr-010`.

**Read by eye.** *Article:* every phrasing read back with the term in the blank ("the Aegean Bronze
Age", "a Minoan palace", "the Throne Room"; "Knossos" and "Keros" bare). *Confusability:* each checked
against `gr-011`–`gr-069` — `gr-005`'s round-tomb clue cannot be `gr-035` Mesara tholos tombs because the
blank takes a period; `gr-008`'s concrete clue was moved off because `gr-007` uses it. *Image depicts the
whole term:* yes for all ten; for `gr-002` a settlement stands for the culture, since nothing else free
does, and the figurine was the one subject it must not show. *Coverage:* against each term's Wikipedia
article as a checklist — `gr-008` was the one real gap (nothing after the palace).

**Locators.** `gr-005`, `gr-006` and `gr-009` were labelled "Minoan civilisation" / "Minoan Crete",
which are not places; all three now read **Crete**, on one Crete-only ring (the old `gr-005`/`gr-006`
ring ran north to Thera). `gr-004`, `gr-008` and `gr-010` were re-fetched through `add-locators.js`.

### B2 — `gr-011`–`gr-020`, Crete and the Cyclades (2026-09-24)

All ten were rewritten in the rule order and applied with `add-card.js --replace`. The ten abstracts run
272–284 words.

Checks, all passing:
- `greece-audit.js --range=gr-011:gr-020` reads **10 of 10 clean**.
- `check-questions` and `card-length` pass.
- `check-citations --card` reports 0 mismatched on every card.
- `check-gloss-links --card` reports one link to read by eye: `gr-055`'s "Egyptian" goes to `Ancient_Egypt`, which is right.
- Every citation URL was curled and answers 200. Graziadio's DOI 302s to the publisher.
- `check-gloss-links --card` reports one proxy finding, on `gr-015`: "Egyptian" links to `Ancient_Egypt`. That is the right term.
- `check-cards --prefix=gr-` reports nothing new.

Sort years were read back and each is the card's own start: −1900 for the palaces and the scripts' sites, −1925 for `gr-015` (Rutter's earlier figure), −1750 for `gr-014` and `gr-016`, and −1800 for Linear A.

**What changed, card by card.** Each "sources" figure below is the count before the batch → after.

| card | bar | sources | the main changes |
|---|---|---|---|
| `gr-011` Phaistos | 6 | 7 → 7 | Question no longer echoes `gr-008`: it now asks about the Hellenistic town that Gortyn razed (Strabo). La Rosa's earthquake argument added. "Pillars" corrected to the one pillar. The picture is now a wide view of the palace. |
| `gr-012` Malia | 5 | 6 → 5 | The dates are now the École française d'Athènes' own (Old Palace to 1700, reoccupied 1375–1200). Lespez 2021 added for the tsunami deposit. The question echoed `gr-041` and was replaced by the Cyprus and Anatolia metal clue. The locator moved from the modern town to the palace, 2.5 km east. |
| `gr-013` Zakros | 5 | 6 → 5 | Rebuilt from the Greek ministry's description (the unrobbed treasury, the archive, the cistern hall) instead of Hogarth's dig. Hogarth is kept for the sealings. The house is now "home of a local chief or governor". The old picture was also on the glossary term `Late_Minoan_I`, so the card has a new one. |
| `gr-014` Gournia | 5 | 5 → 5 | Rebuilt from the Gournia Excavation Project's own pages. The date line now reads 1750–1490 (the project's figures). "A dam at the river mouth" corrected to "a dam by the river". |
| `gr-015` Protopalatial period | 5 | 5 → 7 | Both dating schemes shown, with a date line of two rows. Eggshell ware, the two scripts, peak sanctuaries and Quartier Mu each now cited. The picture is Quartier Mu, not a single cup. |
| `gr-016` Neopalatial period | 5 | 5 → 7 | Question no longer echoes `gr-006`: it now asks about the villas; Kastri and Trianda moved to an extra phrasing. Adlung 2020 (in German, carrying the language chip) added for the villas; Manning 2022 for the gap after the Thera eruption. A fresco picture replaced by the villa at Tylissos. |
| `gr-017` storerooms and pithoi | 5 | 6 → 6 | Evans's 1900 report, read in full, now carries the stone chests lined with lead and the corridor's length. Christakis 2011 carries the argument over who benefited. A Louvre pithos, which is not a storeroom, replaced by the Knossos magazines. |
| `gr-018` palace economy | 6 | 6 → 8 | **The ingot claim was wrong** (see below). Linear A accounts, roundels and the Quartier Mu craftsmen added. The picture is now Malia's granaries, not the Pillar Crypt. |
| `gr-019` Cretan hieroglyphic | 6 | 5 → 6 | Rebuilt on the 2024 Cambridge volume: the share of inscribed seals, the count of sound signs, and why it cannot be read. "Clay bars" corrected to tablets, medallions and cones. A 1921 plate replaced by a photograph of real inscriptions. |
| `gr-020` Linear A | 7 | 6 → 7 | SigLA carries the sign counts and the 168 tablets from Ayia Triada. Manning carries the mid-15th-century end. A PNG drawing replaced by a photograph of a tablet from Ayia Triada. |

The Think-it-through sets were written from scratch to the B1 rule: three questions the card does not
answer, each with explicit markers.

**Corrected, refused and not usable.**
- **`gr-018`: "the copper came from Cyprus" was wrong for Crete.** Rutter's Lesson 22 says most oxhide
  ingots around the eastern Mediterranean are of Cypriot copper, but the LM I ingots tested from Ayia
  Triada are incompatible with that and may be Anatolian. The card now says both.
- **Steele 2024 (OAPEN) and Pomadère 2021 (OpenEdition)** both sit behind the Anubis bot wall from this
  sandbox and were dropped rather than cited unseen. The Nepal 2024 MDPI paper answers "Access Denied" and
  was not used.
- **La Rosa 1995 is a scanned PDF with no text layer.** It is cited only for what its abstract states: the
  earthquake hypothesis and its political reading.
- **The Watrous excerpt still closes the connection** (`ws_closed`). No B2 card cites it; B1's four stand
  as they were.
- **The Rutter cap bound on six cards.** It was met by choosing which two of his pages each card needs.
  The chronology page stands in wherever a card needs only the 1900 or 1470 figure.
- **Three questions were confusable with siblings** and were rewritten after `Q.sibling` fired:
  - `gr-011` against `gr-008`
  - `gr-012` against `gr-041`
  - `gr-016` against `gr-006`

  `gr-011`'s first redraft opened on "Its", which `check-questions` refuses, and was recast.

**Read by eye.**
- *Article:* "the Protopalatial period", "the Neopalatial period", "the Minoan palace economy" and "the Cretan hieroglyphic script" take "the" before the blank. The site names and Linear A are bare. `gr-017`'s term carries no article and its questions supply "for" and "among the".
- *Confusability:* checked against `gr-001`–`gr-069`, with the three fixes above. `gr-019` and `gr-020` share a subject but each question names what only its own script has: the seals for the hieroglyphic script, and the cuttlefish-ink cup and the offering tables for Linear A.
- *Image depicts the whole term:* for a site, a wide view of the ruins. For a period, a building typical of it. `gr-018` shows the granaries, since storage is the one part of the economy a photograph can show. For each script, a real inscribed object.
- *Coverage:* against each Wikipedia article as a checklist. `gr-013` was the real gap (all about the dig, nothing about the palace); `gr-014` lacked the town's plan and the recent excavations.

**Locators.**
- `gr-011`, `gr-013`, `gr-014` and `gr-017` were fetched through `add-locators.js`. `gr-017` now points at Knossos, where its storerooms are.
- `gr-012` now points at the palace (Wikipedia's *Malia (archaeological site)*), not the modern town.
- `gr-015`, `gr-016` and `gr-018` take B1's Crete-only ring. `gr-018`'s old locator was named "Minoan civilisation", which is not a place, and its ring reached Thera.
- `gr-019` and `gr-020` take none: a script is not a place.

**Chronology.** Rows added for Malia, Phaistos, Zakros, Gournia, the two scripts and the LM IB horizon. Pins added for all ten cards. Malia is the one site whose own excavators break the Old and New Palace ages at 1700 rather than 1750; the card follows them and says so.

### B3 — `gr-021`–`gr-030`, Crete and the Cyclades (2026-09-24)

All ten were rewritten in the rule order and applied with `add-card.js --replace`.

Checks, all passing:
- `greece-audit.js --range=gr-021:gr-030` reads **10 of 10 clean**, and `gr-001`–`gr-030` read 30 of 30.
- `check-questions` passes.
- `check-citations --card` reports 0 mismatched on every card.
- `check-gloss-links --card` reports one link to read by eye: `gr-055`'s "Egyptian" goes to `Ancient_Egypt`, which is right.
- All 38 citation URLs answer 200.
- `check-gloss-links --card` reports no cross-region link on any card.
- `check-cards --prefix=gr-` reports nothing new.

The ten abstracts run 276–285 words. Every sort year was read back. `gr-030` now has an empty date line: a symbol used from the palaces into the Iron Age has no single date worth memorising, and the old line gave the date of one fresco and of one house.

**What changed, card by card.** Each "sources" figure below is the count before the batch → after.

| card | bar | sources | the main changes |
|---|---|---|---|
| `gr-021` Phaistos Disc | 7 | 5 → 7 | The Cambridge chapter by Meissner and Salgarella (pp. 142–44) now carries the date (MM IIIA), the signs shared with the Arkalochori axe and the refuted forgery claim. Pernier and Evans stand for the first argument, Cretan work against Anatolian import. The Catania site page was dropped: a second Italian source would break the one-per-language rule. A question carrying the sign count "241" was rewritten. |
| `gr-022` Minoan frescoes | 7 | 5 → 7 | Rebuilt around what the paintings show and how they were painted, not around the Cup-bearer's find-spot. Chapin's review adds the Ayia Triada workshop that kept painting after Knossos fell. **The Akrotiri antelopes picture was Theran**, and Rutter counts Thera as its own island school, so the card and its glossary term now show the Knossos monkey fresco. |
| `gr-023` Bull-leaping fresco | 7 | 5 → 7 | The museum's date (soon after 1550) replaces a bare "Neopalatial". The ivory leaper, and Crowley's stock moments of the sport on seals (from Weingarten's review), were added. |
| `gr-024` Snake Goddess figurines | 7 | 5 → 7 | **The picture was the Walters statuette, which is not from Knossos**; the card and its glossary term now show the Heraklion figure. Boze 2016 carries how much of both figures is restoration: the smaller was found headless. Karatzoglou's review of Lapatin carries the Boston forgery. A question carrying "1700" was rewritten. |
| `gr-025` Kamares ware | 5 | 5 → 5 | The date moved from 2000 to 1900 BCE (see "the chronology" below). The Heraklion bowl from Phaistos and the vases found at Kahun were added. Evans's Knossos jar, a find-spot detail, was dropped. |
| `gr-026` Marine Style pottery | 5 | 5 → 6 | The two museum rhyta, from Phaistos and Zakros, were added. The Phaistos rhyton is the one Mosso watched being dug (pp. 260–61, **not 261–63 as the old citation said**). Manning's gap between the eruption and the fires now qualifies the refugee-artist idea. |
| `gr-027` Minoan sealstones | 5 | 5 → 7 | Rebuilt on the Heidelberg page's three uses of a seal. Weingarten's review of Crowley, the Archanes fourteen-sided seal and the tree-worship ring were added. **The old picture showed a lentoid bead edge-on**, with no engraving visible; the card and its glossary term now show seals beside casts of their impressions. |
| `gr-028` Peak sanctuaries | 5 | 5 → 6 | The date line's 1750 and 1470 are now in the prose. Added: the Zakros sanctuary rhyton; Déderix and colleagues on shared tombs giving way to regional sanctuaries; the later Cretan tradition that Juktas held the tomb of Zeus. |
| `gr-029` Cretan cult caves | 5 | 5 → 5 | Rutter's chronology page replaces his Lesson 10, so a Rutter page can carry the 1075 end date. The inscribed offering table and the Zeus legend (*Scripta Minoa* 14–15) were added. |
| `gr-030` Horns of consecration | 6 | 6 → 7 | Rutter's Lesson 12 adds the West Court horns at Knossos, and the École française page adds Malia's Sanctuary of the Horns. Evans 1903 is now read for what it says: the limestone pair from the South-East House had no socket. Chapin's review moved to `gr-022`, which it actually concerns. |

The Think-it-through sets were written from scratch to the B1 rule.

**Corrected, refused and not usable.**
- **Mosso's pages.** Read off the scan, the Kamares passages are pp. 41–42 and 54, not 44 and 54, and the argonaut rhyton is pp. 260–61. Both citations are corrected.
- **Baldacci's chapter on the disc** (Oxford, 2024, open access) answers 403 at OUP and sits behind the Anubis wall at OAPEN. It is not cited unseen; Meissner and Salgarella cover the same ground and could be read.
- **Banou 2008 on horns of consecration** (*Mediterranean Archaeology and Archaeometry*): the journal site answers 403. OpenAlex's anonymous daily budget ran out mid-batch; that is a quota, not a refusal.
- **Picture credits.** Four of the old credits were bare Commons URLs naming no author, among them a CC BY and a CC BY-SA picture. All ten now name the author and the licence.
- **`glossary-extra.js`.** The serializer dropped two duplicate keys, `Huns` and `Attila`. The two copies were identical, and the effective table was compared before and after: only the three intended images changed.

**Read by eye.**
- *Article:* the Phaistos Disc, the bull-leaping fresco, the Snake Goddess figurines, the peak sanctuaries and the cult caves take "the". Kamares ware, Marine Style pottery and the frescoes are bare where the grammar allows. The sealstones read "one of the".
- *Confusability:* the three picture-subject cards (`gr-022`, `gr-023`, `gr-024`) each lean on a clue only they have, the skin colours having moved off `gr-023`'s questions. `gr-028` and `gr-029` are told apart by the bones.
- *Image depicts the whole term:* for a class of object, a set of examples: cups, seals. For a single object, the object. For a class of place, one real example: Petsofa, Psychro.
- *Coverage:* `gr-021` was missing the parallels and the forgery question; `gr-024` was missing the restoration problem and the Boston fake.

**Locators.**
- `gr-021` points at Phaistos. `add-locators.js` named it "Phaistos Disc" when no `name` was given, **so pass `name` for any object card**.
- `gr-023` and `gr-024` point at Knossos.
- The seven class cards take B1's Crete-only ring.


### B4 — `gr-031`–`gr-040`, Crete and the Cyclades (2026-09-25)

All ten were rewritten in the rule order and applied with `add-card.js --replace`.

Checks, all passing:
- `greece-audit.js --range=gr-031:gr-040` reads **10 of 10 clean**, the chronology pins included.
- `check-questions` passes.
- `check-citations --prefix=gr-03` reports 0 mismatched.
- Every citation URL answers 200. Three Commons files answered 429 on the check, which is a busy host; all three `src` strings were copied from the API.
- `check-gloss-links --card` reports no cross-region link on any card.
- `check-cards --prefix=gr-03` and `--prefix=gr-040` report nothing.

The ten abstracts run 273–285 words. Every sort year was read back.

**What changed, card by card.** Each "sources" figure below is the count before the batch → after.

| card | bar | sources | the main changes |
|---|---|---|---|
| `gr-031` Labrys | 6 | 5 → 6 | The Heraklion page for the Malia sceptre-head, a leopard at the front and a double axe at the back, carries the axe as an emblem of power. The Postpalatial end date is now in the prose. |
| `gr-032` Minoan religion | 6 | 5 → 7 | The Isopata ring, a bronze worshipper and the Gazi Poppy Goddess were added from the museum's pages. Karatzoglou's review now carries the forged snake goddesses. The North House bones, a finding revised down from eight or more children to four, were dropped as too much for one sentence. **The old picture's description named no object**; it is now the Isopata ring with its impression. |
| `gr-033` Ayia Triada sarcophagus | 5 | 5 → 5 | The museum page replaces *Tree and Pillar Cult*. The card gives the end chariot as "wild goats or a horse", because Rutter and the museum disagree. Nilsson, by name, is gone from the prose; Burke's argument is kept, from his abstract alone. |
| `gr-034` Larnax | 5 | 5 → 5 | Rebuilt around what the chests say about burial. Galanakis's review now carries the Mochlos cemetery: pithoi in 18 tombs, chest larnakes in 5 and tub larnakes in 4; only adolescents and adults in larnakes; the richest tombs holding one; and the east-central preference over the west and the rest of the Aegean. |
| `gr-035` Mesara tholos tombs | 5 | 5 → 5 | **Over the author cap** with three Rutter pages. The chronology page and Mosso were dropped. The Heraklion page for the clay shrine model from the Kamilari tholos was added. The start date moved to c. 3000 BCE, cited to Warren's table in Déderix and colleagues, the other half of the collection's 3100/3000. Rebuilt around who the tombs served: family groups, within 250 metres of a village, alike in wealth. A question carrying "decades" was rewritten. The card now has a picture and an authored Mesara ring. |
| `gr-036` Minoan roads | 5 | 5 → 5 | **The French BCH article carried no language chip**; it does now. The Knossos West Court test pit, an excavation detail, was dropped. The picture is now the Royal Road at Knossos, not Malia's processional way. |
| `gr-037` Minoan water management | 5 | 5 → 5 | **Two modern sources out of five**, below the half; Mosso out, the INSTAP Pseira page in, with its two dams. **Evans calls the Corridor of the Draught Board pipes drain-pipes** (1902, pp. 13–14), so the card no longer lets them read as a supply line. **The old picture was a diagram carrying a printed caption**; it is now a photograph of the Knossos drains. |
| `gr-038` Mochlos | 5 | 5 → 5 | Rebuilt as a history of the town on the INSTAP page: the early workshops, the Syrian cylinder seal, the house of the metal merchant, the destruction and the Limenaria cemetery. The Soles-and-Watrous debate on rank, which named two scholars, is gone. Questions carrying "180" and "150" were rewritten. |
| `gr-039` Pseira | 5 | 5 → 5 | The INSTAP page adds the MM IIB destruction, the rebuilt town of more than 60 houses, the Shrine's reliefs, the Plateia Building and the dams. A question carrying "240" was rewritten, and the Q.sibling overlap with `gr-038` is cleared. |
| `gr-040` Palaikastro Kouros | 5 | 5 → 5 | **Three French sources**, against one per language. Poursat stays, with a chip; Faure and Touchais are dropped. Sturgeon's BMCR review of Lapatin (piecing, and the young Zeus) and the British School's page (the town, the c. 1450 destruction and the 8th-century sanctuary of Diktaean Zeus) carry the rest. **"Several hundred fragments" was not what Poursat says**: the fragments lay scattered over more than ten metres. The date-of-discovery sentence went with the archaeology. |

The Think-it-through sets were written from scratch to the B1 rule.

**Corrected, refused and not usable.**
- **Plutarch's *Greek Questions*** is not on LacusCurtius, so the labrys etymology stays on Rutter's statement of it rather than on a translation that could not be opened.
- **No Heraklion exhibit page shows a double axe.** A scan of object ids 7860–7960 and 8955–8970 found none; the Malia sceptre-head is the nearest.
- **Picture credits.** All ten old credits were bare Commons URLs. All ten now name the author and the licence.

**Read by eye.**
- *Article:* the labrys, the larnax, the Ayia Triada sarcophagus, the Mesara tholos tombs, the Minoan roads and the Palaikastro Kouros take one; Minoan religion, Minoan water management, Mochlos and Pseira are bare.
- *Confusability:* `gr-038` leans on its gold and its merchant, `gr-039` on its reliefs and its cliffs. `gr-033` and `gr-034` share the idea of a burial chest, so each question names what only it has.
- *Image depicts the whole term:* for a class of object, one example (the gold axe, the Palaikastro-type larnax). For a class of tomb, one real tholos (Kamilari). For roads and drains, the best-known Knossos stretch.

**Locators.**
- `gr-033` points at Ayia Triada and `gr-040` at Palaikastro, each with `name` passed.
- `gr-035` takes an authored ring round the Mesara plain and the Asterousia foothills.
- `gr-038` and `gr-039` keep their points.
- The five class cards take B1's Crete-only ring.

### B5 — `gr-041`–`gr-050`, Crete and the Cyclades (2026-09-25)

All ten were rewritten in the rule order and applied with `add-card.js --replace`.

Checks, all passing:
- `greece-audit.js --range=gr-041:gr-050` reads **10 of 10 clean**, the chronology pins included.
- `check-questions` passes.
- `check-citations --prefix=gr-04` and `--card=gr-050` report 0 mismatched. The one name to check by eye, Paraskevi Nomikou against Crossref's "P.", is her published given name.
- Every citation URL answers 200.
- `check-gloss-links --card` reports no cross-region link on any card.
- `check-cards --prefix=gr-04` and `--prefix=gr-050` report nothing.

The ten abstracts run 273–283 words. Every sort year was read back.

**One tool change: `greece-audit.js` S.chip? had two false positives.** The proxy matched "des" in the journal title *Chronique des fouilles en ligne* and "der" in the surname van der Plicht. Both are now masked before the test, and nothing else changes. A Chronique notice in French still needs its chip, and still gets one: `gr-042`'s 1976 notice, which is Touchais's French text, carries `[in French]`.

**What changed, card by card.** Each "sources" figure below is the count before the batch → after.

| card | bar | sources | the main changes |
|---|---|---|---|
| `gr-041` Petras | 5 | 5 → 5 | The skull-count and trephination detail from the rock shelter was dropped. The card is rebuilt as the town's history. Caloi's review carries a multi-stage burial, fire in the rites, and Petras as the leading centre of its district before its palace. Smith's review carries House I.1 as a working building for wine, cloth and meals, its imports, and the reoccupation after the LM IB fire. Rupp's reading that the later buildings on the cemetery hill honour the ancestors is also Caloi's. A question carrying "000" was rewritten. |
| `gr-042` Akrotiri | 7 | 5 → 7 | Rebuilt around the town: storeys, workshops, a public building and Linear A (Odysseus); Cretan ways on a Cycladic base (Graziadio 80, 91–92). Manning and Pearson were added for the date. The beetle date, c. 1607 BCE, stays in the prose as one study's result, off the date line. The 1976 Chronique notice now carries its French chip. A question carrying "1607" was rewritten. The fisherman fresco, which is another card's subject, was replaced by a view over the town. |
| `gr-043` Thera eruption | 7 | 6 → 7 | The date-line row "Caldera filled: within 2 days", which states no date, is gone. The date line now gives the collection's `c. 1610 – 1540 BCE` range, as the chronology's Thera note requires, and `gr-042`, `gr-044` and `gr-045` give the same range. Graziadio pp. 56–57 carries the finding that the 1628 BCE ice spike is Alaska's Aniakchak. Bruins and van der Plicht carry the spread of the tephra and pumice and the pre-Ahmose date. The Global Volcanism Program was dropped; the Smithsonian host answered only with its outage page. The satellite picture was replaced by an aerial photograph of the caldera. |
| `gr-044` Flotilla fresco | 5 | 5 → 6 | Odysseus now carries the identification of the arriving town as Akrotiri and the eight stern cabins in the next room. Manning is kept for the date the prose now states. The Marinatos-dug-it sentence went with the archaeology. The picture is now the south wall's town-and-fleet stretch rather than one town detail. |
| `gr-045` Theran tephra | 5 | 5 → 6 | Bruins and van der Plicht carry the distribution, including the pumice reaching Egypt and Sinai and the tsunami layer at Palaikastro. Manning and Graziadio now carry the date and the Aniakchak correction. A question carrying "century" was rewritten. The date-line row "mid-16th century BCE", which yields no sort year, and the ice-core years that were not in the prose are gone. |
| `gr-046` Minoan trade with Egypt | 6 | 6 → 6 | **The old abstract carried no bold answer term**; it does now. **The Evans citation was wrong**: the Gurob and Nubia vessels are in *Palace of Minos* vol. 4, part 1 (1935), p. 267, not vol. 1, pp. 266–70. Cannata's review now also carries the Tod cups and the Tell el-Dab'a rhyta. A question carrying "century" was rewritten. |
| `gr-047` Keftiu | 5 | 5 → 5 | Hall's BSA article, now cited to pp. 163–66 and 182, carries the four quarters, the Great Ring, the Ptolemaic mistake and the Cup-Bearer match. Palaima's review carries the Mari record of the Caphtorian merchant, with its date in the prose. RCH is out; Palaima is in. The bull's-head rhyton, which is not the Keftiu, was replaced by the Rekhmire copy of Aegean gift-bearers. |
| `gr-048` Minoan thalassocracy | 6 | 5 → 7 | Herodotus 3.122 was added: Polycrates as the first Greek sea-ruler, with Minos set aside. Graziadio and Pullen were added. **"Rutter answers yes" named the scholar in the prose**; it now reads as the claim alone. The copper ingot, which shows no sea power, was replaced by the Chania clay ship model. |
| `gr-049` Minoan Kythera | 5 | 6 → 5 | **Evans's *Shaft Graves* sentence was historiography** and went with its source. **The Graziadio pages were wrong**: Kastri's Cretan look is p. 80, the Naram-Sin tablet p. 81, and the "friendly newcomers" and Chania exports pp. 91–92. R18 replaces R14 as the source that calls Kastri a colony. **The card had no picture**; it now has the Avlemonas–Palaiopoli coast, where Kastri stands. |
| `gr-050` Destruction of the Minoan palaces | 6 | 5 → 6 | Odysseus carries Zakros: the only unrobbed Minoan treasury, and the site farmed afterwards. Galanakis's review carries Mochlos rebuilt beside its ruins until c. 1250 BCE. The Q.sibling overlap with `gr-016` was cleared by rewriting the main question. The Knossos North Portico, a building that was not destroyed, was replaced by the Zakros central court. |

The Think-it-through sets were written from scratch to the B1 rule.

**Corrected, refused and not usable.**
- **The Global Volcanism Program host** answered with "site temporarily unavailable" on every try. It was dropped rather than cited unseen.
- **Kastri on Kythera** has no Wikipedia article and no Wikidata item a search could find. `gr-049`'s point stays on the island's own coordinate and is labelled Kythera.
- **Picture credits.** All ten old credits were bare Commons URLs. All ten now name the author and the licence.

**Read by eye.**
- *Article:* the Thera eruption, the Flotilla fresco, the Minoan thalassocracy and the destruction of the Minoan palaces take one; the other six are bare.
- *Confusability:* `gr-043` and `gr-045` share one event, so the eruption card asks about the explosion and its waves and the tephra card about where the layer lies. `gr-048` and `gr-049` share Kastri, so the thalassocracy card leans on Thucydides and Thera's warships, and the Kythera card on the shrine and the Laconian stone.
- *Image depicts the whole term:* for a town, a view over it. For an eruption, the caldera it left. For tephra, a pumice cliff. For trade and the Keftiu, the two Rekhmire copies. For sea power, a ship. For the destruction, a palace that was never rebuilt.

**Locators.**
- `gr-041` points at Petras.
- `gr-042` and `gr-044` point at Akrotiri.
- `gr-043` and `gr-045` point at the Santorini caldera, labelled Santorini.
- `gr-049` points at Kythera.
- `gr-047` and `gr-050` take B1's Crete-only ring.
- `gr-046` and `gr-048` take none. Each is a relation between places rather than a place.

### B6 — `gr-051`–`gr-055`, Crete and the Cyclades (2026-10-01)

The last five cards of the deck. All five were rewritten in the rule order and applied with `add-card.js
--replace`. The deck ends at `gr-055`, so B6 is five cards, not ten; B7 opens `gr-mycenae`.

Checks:
- `greece-audit.js --range=gr-051:gr-055` reads **3 of 5 clean**, the chronology pins included. The two
  findings are `S.chip?` proxies, read by eye and English: Judson's BMCR review of an Italian corpus
  (`gr-053`) and Mikrakis's English entry in the Italian-titled *Dizionario Enciclopedico della Civiltà
  Fenicia* (`gr-055`). See the tool change below for why neither is masked.
- `check-questions`, `check-style`, `check-cards --prefix=gr-05`, `check-docs` and `split-cards --check` pass.
- `check-citations --card` reports 0 mismatched on every card.
- `check-gloss-links --card` reports one link to read by eye: `gr-055`'s "Egyptian" goes to `Ancient_Egypt`, which is right.
- Every citation URL answers 200 except the three PA-I-TO pages on `gr-052`. Each answered 200 and was
  read in full while the card was written; later re-checks timed out with no body (the host is
  `webx.aruba.it`), so a later batch should curl them again.

The five abstracts run 274–285 words. Every sort year was read back.

**One tool change: `greece-audit.js` S.chip? masks a Greek phrase that opens an English title.** Whitley's
BSA article (`gr-054`) is titled "ΚΑΤΕΣΚΑΨΑΝ ΙΕΡΑΠΥΤΝΙΟΙ: The Destruction of …", and a Greek run followed by
a colon and an English subtitle is now masked. **Three wider masks were tried and refused on measurement.**
Masking a reviewed book's title cleared some fifty BMCR reviews of foreign books, and BMCR also publishes
reviews in Spanish, German and Italian. Masking a foreign-titled container hid a German article in *Mètis*,
and masking a publisher hid a German edition of Philo. So those stay flagged and are read by eye.

**What changed, card by card.** Each "sources" figure below is the count before the batch → after.

| card | bar | sources | the main changes |
|---|---|---|---|
| `gr-051` Mycenaean Knossos | 6 | 5 → 6 | Rebuilt as the history of who ruled Knossos: Linear B in Greek; Bennet's almost 100 place names, the reach over half to two-thirds of Crete, and no place in the far east; the Warrior Graves; and the 2024 BSA paper's strontium result, which shows the dead at Knossos and Sellopoulo grew up locally. **The old card said the chamber tombs' wooden coffins were a mainland idea**; Rutter and the BSA paper both say Cretan coffins go back to MM III. **Chania was not among Rutter's Warrior-Grave sites.** The date line moves from c. 1490 to the collection's c. 1470. Two named scholars are gone from the prose. |
| `gr-052` Knossos Linear B archive | 5 | 5 → 9 | Now opens on the size of the archive: the largest anywhere, about 3,400 records in over 10,000 fragments (PA-I-TO), about three times Pylos's. It covers the sheep tablets (about 990), the collectors, cloth, the Room of the Chariot Tablets (Evans: over 350 pieces) and Phaistos as the second commonest place name. **"Written c. 1400" was in no source**; the line now gives the Chariot Tablets c. 1390 – 1370 BCE (Driessen, via Lane) and the bulk at c. 1375 or c. 1250 BCE (Firth and Skelton, n. 38, for Hallager). **"Redated by twenty years" was not what Lane says.** **Hands 103 and 105** contradicts the review's own body text, so it is gone. |
| `gr-053` Postpalatial Crete | 5 | 5 → 9 | Now covers the whole period to c. 1075 BCE. It adds Building P's size (Scotton), Chania's inscribed stirrup jars (Judson), and the hilltop refuges from c. 1200 BCE: Karphi, the Kavousi Kastro at 713 metres, and Vronda's 26 goddesses (INSTAP; Antoniadis; Kotsonas). **"16 kilometres" to Kommos overstated Rutter's "less than ten miles"**; the distance is gone. **The claim that rock-cut chamber tombs were "the island's commonest" was in no source.** The date line's "c. 1385 – 1375" is now the collection's c. 1375. |
| `gr-054` Eteocretan | 5 | 5 → 9 | Homer is cited directly (Murray's "great-hearted native Cretans"). It adds the corpus of six texts and 422 letters from c. 650 BCE (Zitelli, after Duhoux), the Linear A hypothesis left open (Mnamon), the Dreros bilingual (PECS) and Praisos razed between 145 and 140 BCE (Whitley 2023). **"Staphylus gave the Dorians the east" made Strabo's source an allotter**; Strabo only reports where the peoples lived "according to Staphylus". **"Occupation from about 1200 to 500 BCE" misread Chaniotis**, who gives the survey's earliest phase. **The 1884 find was cited to Conway**; it is Bosanquet, p. 232. The date line's "c. 600 – 200" was in no source. |
| `gr-055` Idaean Cave | 5 | 7 → 7 | **The card's Kamares-ware date belonged to a different cave**: Kamares ware is named after the Kamares cave on Ida's south slope, and Evans's 1900 report does not date this one. The new dates come from Mikrakis (DECF 2016): shelter from the late 4th millennium BCE, cult from c. 1700 BCE, the greatest age 900 – 600 BCE, the 8th-century bronze shields, and a last initiation under Julian, 361 – 363 CE. **Four Strabo sources against a cap of two**: there is now one, which carries Minos's ninth-year visits with the story's own hedge (Strabo names only "the cave of Zeus", and Dionysius set it on Dicte, per Hogarth). Diodorus 5.70 and Porphyry's Pythagoras were added. **The Evans citation's title was wrong**; Evans is no longer cited. |

The Think-it-through sets were written from scratch to the B1 rule.

**Corrected, refused and not usable.**
- **"Idaean Cave" on English Wikipedia redirects to the Psychro (Dictaean) Cave.** `add-locators.js` followed the redirect and wrote the wrong cave's coordinate onto `gr-055`. It is now Wikidata Q935991's P625, read off the item that Greek Wikipedia's *Ιδαίο Άντρο* links to. **A Cretan cave card should check the `←` article name `add-locators.js` prints.**
- **The research subagents' Commons traffic tripped Wikimedia's rate limit for this container for over an hour.** Picture licences and authors were then read off the File pages' HTML rather than the API; every `src` is the upload URL those pages and the earlier API answers give.
- **Not usable:** the Kernos 1988 Sakellarakis article (behind an Anubis challenge); Nafplioti 2008 in *JAS* (closed, no abstract; its finding reaches `gr-051` through the 2024 BSA paper); and the Heraklion Museum's object pages (TLS errors, then 503).
- **Picture credits.** All five old credits were bare Commons URLs. All five now name the author and the licence.

**Read by eye.**
- *Article:* the Knossos Linear B archive and the Idaean Cave take one; Mycenaean Knossos, Postpalatial Crete and Eteocretan are bare.
- *Confusability:* `gr-051` and `gr-052` share the tablets, so the Knossos card asks about the graves, the place names as reach, and the bones, while the archive card asks about the deposits, the sheep and Phaistos as a count. `gr-053` asks about Building P and the refuges, which no sibling has. `gr-055` and `gr-029` Cretan cult caves share the caves of Zeus, so `gr-055` asks about Pythagoras, the shields and the Roman initiation, none of which is `gr-029`'s.
- *Image depicts the whole term:* for Mycenaean Knossos, the Throne Room; for the archive, one Knossos tablet; for the period, Karphi, its emblematic refuge; for the language, a Praisos inscription in it; for the cave, its mouth.

**Locators.**
- `gr-051` and `gr-052` point at Knossos.
- `gr-053` takes B1's Crete-only ring.
- `gr-054` points at Praisos.
- `gr-055` points at the Idaean Cave (Wikidata Q935991).


### B7 — `gr-056`–`gr-065`, Mycenaean Greece (2026-10-01)

The first ten cards of `gr-mycenae`. All ten were rewritten in the rule order and applied with `add-card.js
--replace`, the picture in a second `--replace`.

Checks:
- `greece-audit.js --range=gr-056:gr-065` reads **10 of 10 clean**, the chronology pins included.
- `check-questions`, `check-style`, `check-cards --prefix=gr-05` and `--prefix=gr-06`, `check-docs` and
  `split-cards --check` pass.
- `check-citations --card` reports 0 mismatched on every card.
- `check-gloss-links --card` reports no cross-region link on any card.
- All 49 citation URLs answer 200. The Galanakis chapter (`gr-064`) is a 5 MB PDF and times out under a
  60-second limit; it answers 200 given longer.
- **The three PA-I-TO pages on `gr-052`, re-curled as B6 asked:** `/en/class-d-2/` and
  `/en/the-pa-i-to-linear-b-epigraphic-project-2/` answer 200; `/en/knossos/` still times out with no
  body after three tries. It stays on the card, and a later batch should try it again.

The ten abstracts run 270–285 words. Every sort year was read back.

**`gr-058` needs `"undatable": false` in every patch.** `add-card.js` asks a difficulty-2 place card to say
whether it is datable, but the flag is not stored when false, so a picture-only patch is refused until it
carries the flag again.

**`cardYears` reads a range before a single year.** `gr-058`'s first draft opened `First rulers c. 1700 BCE`
and sorted at −1350, its second row's range. The line now opens `Bronze Age rule c. 1700 – 1100 BCE`.

**What changed, card by card.** Each "sources" figure below is the count before the batch → after.

| card | bar | sources | the main changes |
|---|---|---|---|
| `gr-056` Mycenaean civilisation | 8 | 10 → 9 | Rebuilt for the register around the palace states: shaft graves, palaces from c. 1400 BCE (Rutter L20), the wanax, Linear B as Greek, Cyclopean walls and their cost (Blackwell on Boswinkel), Ahhiyawa, the collapse (Middleton 2024) and what went on after (Mikrakis). **The old date line ended at 1050, which no source on the card gave**; it now ends c. 1100 BCE (the Athens museum). A question carrying "1200" was rewritten. The Gilliéron facsimile drawing was replaced by a photograph of the Warrior Krater. |
| `gr-057` Heinrich Schliemann | 8 | 6 → 10 | Calder 1972 carries the self-invention (the California citizenship, really New York, 1869); Gill on Traill carries the field notes disagreeing on Sophia's part and the date; Kennell carries the smuggling and the lawsuits; the Athens museum carries Stamatakis and the four-century gap. **"Demolishing the upper strata, by his own account" and "the Ottoman government was owed half" were in no source read**, and are gone. A question carrying "1876" was rewritten, and one opening on "His" was reworded. The 1892 almanac drawing was replaced by a Library of Congress photograph; its mount carries a small handwritten catalogue mark in the margin, outside the picture. |
| `gr-058` Mycenae | 8 | 8 → 8 | Now the citadel's whole history from the ministry's history tab: first rulers c. 1700 BCE, walls c. 1350, the Lion Gate c. 1250, abandonment c. 1100, the sack of 468 BCE, and the Hellenistic village Diodorus' "uninhabited down to our own times" leaves out. Thucydides went; Holoka on Gere and the Mukanu statue base came in. **The picture was a boar's-tusk helmet fresco, which is `gr-089`'s subject**; it is now the citadel under Profitis Ilias. A question carrying "468" was rewritten. |
| `gr-059` Lion Gate | 7 | 7 → 9 | **The old prose named Blackwell and Evans.** Tsountas and Manatt (1897) now carry the measurements, the separate heads and the seven-abreast approach; Blackwell's AJA abstract carries the heads turned back and the Anatolian sawing, cited at `ajaonline.org` because the DOI resolves to a 403. The two head readings are both given. The Underwood stereograph was replaced by a photograph. **The card had no locator**; it now has one. |
| `gr-060` Grave Circle A | 6 | 5 → 8 | **"The ring cuts a corner off two of the graves" was not found in Schuchhardt**, and is gone. Added: the 870 gold objects of Grave III and over 15 kg of gold (Tsountas; Rutter), the refurbishment for ancestor cult (Odysseus), and Frank et al. 2026 (PLOS One) on non-local burials. The Q.sibling overlap with `gr-062` was cleared. **The picture's description ended on the photographer's name**, and the credit was a bare URL. |
| `gr-061` Grave Circle B | 5 | 6 → 8 | **Bouwman et al. 2008, cited for "reported kinship", could not be read** (closed, 403); Brown et al. 2000, the first DNA report, replaces it on its free abstract. Spantidaki (CHS 2022) now carries Grave N's cloth as the oldest tapestry in Greece. The dates are given as Rutter's 1650 – 1550 BCE with the ministry's c. 1700 BCE as a second row. The sword from Grave Alpha was replaced by a view of the circle. A question carrying "1995" was rewritten. |
| `gr-062` Mask of Agamemnon | 7 | 5 → 9 | Rebuilt on Schliemann's own description (pp. 311–12) and the 1999 *Archaeology* dossier: Calder, Traill, Demakopoulou and Lapatin each cited on their own page. **The "gazed on the face of Agamemnon" telegram is now called a legend**, as Harrington and Lapatin both say. A question naming Schliemann (a modern scholar, outside his own card) and one carrying "centuries" were rewritten. **The picture's description and alt were the file name and the photographer.** |
| `gr-063` shaft grave | 6 | 5 → 7 | **The old sizes, "2.7 by 3 metres to 5 by 6.7", did not convert Tsountas's feet**, and his larger figure is an uncertain OCR fraction, so only the 24-foot length and the 16-foot depth are used. Boyd 2015 carries the roofed chamber as the innovation and the rise of the elite; Eder and Zavadil carry Plasi at Marathon. **The picture was shared with the glossary's `Shaft_grave`**; it is now two open shafts in Grave Circle B. |
| `gr-064` tholos tomb | 6 | 5 → 8 | Zavadil and Galanakis (2021, open access) carry the Messenian origin, about 300 known tholoi and the end of the great ones by c. 1250 BCE; Pausanias 9.38.2 carries the Orchomenos "keystone". Two questions carrying "1879" were rewritten. The German section drawing with printed labels was replaced by the passage of the Tomb of Aegisthus. **The tags now open on `practice`**, as `gr-063`'s do: the card is a building type with no place to point at, and a dot would be invented. |
| `gr-065` Treasury of Atreus | 6 | 5 → 7 | **The chamber was "15 metres across and as high"**; the ministry's page (Psychogiou) gives 14.20 × 13.20 m. **The date line "c. 1300 – 1275 BCE" is now the disputed c. 1350 – 1250 BCE**, saying whose each end is. Evans's Amarna comparison went. The ministry page calls the lintel "granite", which it is not, so the card gives its size only. **The card had no locator**; it now has one. |

The Think-it-through sets were written from scratch to the B1 rule.

**Corrected, refused and not usable.**
- **Not usable:** the Met's essays (429 bot checkpoint), Smarthistory, Britannica, UNESCO and the British
  Museum collection pages (403 challenges), the ASCSA Schliemann papers (TLS error), Wace's *Mycenae* and
  Mylonas's books on archive.org (borrow only), Dickinson's 2005 *Hesperia* article (verification wall),
  and Bouwman et al. 2008 (closed).
- **Skourtanioti et al. 2023 does not include Mycenae**, so it is not cited for Grave Circle B.
- **Picture credits.** All ten old credits were bare Commons URLs. All ten now name the author and the licence.

**Read by eye.**
- *Article:* the Mycenaean civilisation, the Lion Gate, the Mask of Agamemnon and the Treasury of Atreus
  take one; Mycenae, Heinrich Schliemann and the two grave circles are bare; shaft grave and tholos tomb
  take "a" or "the" as the sentence needs.
- *Confusability:* `gr-060` and `gr-061` share the shaft graves, so A asks about the Lion Gate, Pausanias
  and the ancestor cult, and B about the walls it stayed outside, Grave Gamma and the faces. `gr-063` asks
  about the type's roof and the twenty tombs, which neither circle card asks. `gr-064` asks about the
  vault, Messenia and Menidi; `gr-065` about its passage, its façade and its name.
- *Image depicts the whole term:* for the civilisation, its soldiers on the Warrior Krater; for the
  citadel, the whole hill; for each monument, the monument itself; for the two types, an open shaft and a
  tholos passage leading to its door.

**Locators.**
- `gr-058` was re-fetched at Mycenae.
- `gr-059` Lion Gate, `gr-060` Grave Circle A, `gr-061` Grave Circle B and `gr-065` Treasury of Atreus
  point at their own articles' coordinates, each `within` Mycenae.
- `gr-056` keeps its region ring.
- `gr-057`, `gr-062`, `gr-063` and `gr-064` take none: a person, an object and two types.

### B8–B10 and half of B11 — `gr-066`–`gr-100`, Mycenaean Greece (2026-10-01)

Thirty-five cards of `gr-mycenae`, done as one run on request ("the next 35 cards"): B8 (`gr-066`–`gr-075`),
B9 (`gr-076`–`gr-085`), B10 (`gr-086`–`gr-095`) and the first five of B11 (`gr-096`–`gr-100`). Each was
rewritten in the rule order and applied with `add-card.js --replace --no-image`, the picture in a second
`--replace`. Research went out to six agents (neutral User-Agent, spaced calls); every key quote was then
checked against the saved copy before it was written.

Checks:
- `greece-audit.js --range=gr-066:gr-100` reads clean on every card but one: `gr-091` keeps an
  `S.chip?` for Judson's English review of an Italian corpus (`delle` in the reviewed title), read by eye
  as English, as on `gr-053`.
- `check-questions`, `check-style`, `check-cards --prefix=gr-06`…`gr-10`, `check-docs` and
  `split-cards --check` pass; `check-citations --card` reports 0 mismatched on every card.
- `check-gloss-links --card`: four cards link a term from another region (*Egyptian* on `gr-073`,
  `gr-089` and `gr-093`, *Pharaoh* on `gr-093`, *Etruscan* on `gr-075`); each was read and means what it
  links to.
- All 167 citation URLs answer 200. **Graziadio's DOI (`gr-092`) answered 200 on one try in three**: the
  proxy drops the tunnel to edizionicafoscari.it mid-exchange. **Powell et al. 2022 (`gr-094`) is cited at
  its PMC copy**: the DOI goes to science.org, which answers 403 to scripts. The AJA articles are cited at
  `ajaonline.org`, as in B7.
- The abstracts run 270–285 words. Every sort year was read back with app.js's own `cardYears`;
  **`gr-092`'s "15th century BCE" was not read as a year** and sorted at 1889, so its line is now
  c. 1500 – 1400 BCE.

**What changed, card by card** (sources before → after).

| card | bar | sources | the main changes |
|---|---|---|---|
| `gr-066` Cyclopean masonry | 6 | 5 → 8 | **"The stones were held to be past the strength of men" is in neither Strabo 8.6.11 nor Pausanias 2.16.5**; Pausanias 2.25.8's mules now carry it. **The site list leaned on an Odysseus page that names only Mycenae**; Rutter 21 alone carries it. Added Boswinkel's labour figures (Blackwell's BMCR), the Tiryns circuit (Odysseus) and Midea's wall (Swedish Institute). The Lion Gate photograph (`gr-059`'s subject) was replaced by the walls of Tiryns. |
| `gr-067` Tiryns | 6 | 6 → 9 | **"The lower citadel was left undug" was Schuchhardt's 1891 position**; Kilian dug it in 1976–83. **The Homeric-house passage is Leaf's introduction, p. xxxi, not Schuchhardt pp. xxi–xxii**, and is no longer cited. Added the post-palatial Lower Citadel (Kramer-Hajos on Damm-Meinhardt), the lower town rebuilt at once (Bennet, *Chronique* 5591), Heracles (Apollodorus 2.4.12). The Dodwell engraving was replaced by a photograph. |
| `gr-068` Palace of Nestor | 6 | 6 → 10 | **"The worst depopulation of any part of Greece" drops Rutter's "southern"**; restored. **The why-answer's 1,107 tablets and 32 scribes came from a lesson not on the card** and disagreed with the abstract; Judson's c. 1,000 and 30–40 are used throughout. Added the 1939 discovery and war stoppage (the excavation project's site), *pu-ro* and Messenia (Petrakis), and the Griffin Warrior. |
| `gr-069` Mycenaean Thebes | 6 | 5 → 7 | **The two round towers of the Electran Gate are Kassander's (315 BCE)**, not Mycenaean, and are gone. The 1993–95 tablets are now 238 (Dickey's BMCR review), found in the Armoury in Pelopidou Street (the Thebes museum reconciles the two names). The destruction is "not long after 1225 BCE" (Aravantinos et al.) against "around 1200" (museum). |
| `gr-070` Midea | 5 | 6 → 6 | **"Two gates, east and west" was only implied by the old source**; the Swedish Institute's page now carries the East and West Gates and the sally port (Rutter 21 says one gate and a postern). Added the wheat sealing, the crushed skeletons, and Millek's warfare reading (Middleton 2024). |
| `gr-071` Gla | 5 | 5 → 7 | **The old "destroyed before 1200 BCE, earlier than the Argive citadels" is superseded**: the excavators (Lane and Kountouri, MYNEKO 2016) date it ca. 1300 – 1190 BCE, burnt, rebuilt, burnt again ca. 1190. **"A palace" softened** to Rutter's "a citadel but arguably not a palace". Added the 2,000 tonnes of grain (AROURA) and the Thebes–Orchomenos joint-venture reading (Knodell on Kramer-Hajos). The plan was replaced by a photograph of the slab walls. |
| `gr-072` megaron | 6 | 5 → 7 | **The Leaf quotation was cited to the wrong pages**; dropped. Added Homer's hall (*Od.* 6.303–9), Tsountas's measurements and Darcque's doubt about a cult role. The tags now open on `practice`: a building type with no place of its own. |
| `gr-073` Mycenaean fresco | 6 | 5 → 7 | **"Earliest c. 1500 BCE" is out of date**: Egan and Van de Moortel put the first mainland fragments at Pylos in MH III. **"Painted on wet plaster" is the disputed half of a debate** (Brecoulaki's secco against Brysbaert); both are given. The Gilliéron facsimile was replaced by a photograph of the Tiryns boar-hunt fragments. |
| `gr-074`–`gr-086`, `gr-096` | | | Rewritten before this ledger entry was drafted, on the Linear B and institutions sources (Palaima's PASP papers, Nakassis, Nikoloudis, Lupack, Judson, the AJA 2011 redistribution forum, the Cambridge Mycenaean Epigraphy Group). **Dropped as unsourced or wrong**: Linear A "unread", Linear B "forgotten after the collapse", "40–50 tusk plates", "~100,000 sheep" and the Pylos A-series head-counts. |
| `gr-087` Mycenaean chariot | 6 | 6 → 10 | **Rutter's "no chariots in northern Europe" was a point in a debate**, not a fact, and is gone. Added the Knossos force as 500 – 1,000 (Drews, via Gill) against 173 – 250 (Palaima 1999), the 151 wheels, Nestor's order of battle (*Il.* 4.297–309) and the Mycenae wheel ruts. |
| `gr-088` Dendra panoply | 5 | 5 → 6 | **"Buried c. 1500 BCE" is now c. 1400 BCE** (Swedish Institute: end of the 15th century). **Tomb 12 held a single man and was reached by a shaft**, so "among his relatives" and "a long passage" are gone. **Drews said cavalryman, not chariot rider.** "Hellenic Army marine brigade" is now "Greek marines"; the PLOS paper is 2024, not 2023. |
| `gr-089` boar's tusk helmet | 6 | 5 → 7 | **"40–50 tusk plates" is in no open scholarly source**; Tsountas's sixty tusks from Shaft Grave IV replace it. Added the Battle in the Glen seal (Lewartowski 2019), the Griffin Warrior's helmet and the 12th-century disappearance (Rutter 28). |
| `gr-090` figure-of-eight shield | 5 | 5 → 9 | **The chevron "decoration" was a sentence about shading**, and "named from its two lobes" was in no source. **The silver Battle Krater page says nothing about shields**; dropped. Periphetes is cited at 15.645–51. Added Weilhartner (Minoan cult symbol), Janko and van Wees (Bloedow) for and against Homeric memory. |
| `gr-091` stirrup jar | 5 | 5 → 9 | The Cretan origin and the Uluburun jars (Bachhuber 2006), the trade from Sardinia to the Levant (Capra), the WA fragment from Gla (Lane). |
| `gr-092` Vapheio cups | 5 | 5 → 7 | **Graziadio's pages and site were wrong** (pp. 125 and 128; the painted cup is from Ayia Irini, not Toumba tou Skourou). **The "xenia" reading is Wiener's, not Davis's.** "Buried c. 1500 BCE" was unsourced; the date line is the tomb's 15th century (the Athens museum's seal) and the 1889 dig. Riegl (via Blakolmer) added for the both-Minoan view. |
| `gr-093` Mycenaean trade | 6 | 5 → 8 | Kelder 2009 is cited at its open AJA abstract (the DOI is a 403). Added the Gelidonya excavation (INA), the Amenhotep III objects (Bachhuber) and Anatolia's little pottery (Kelder 2004–5). |
| `gr-094` Uluburun shipwreck | 6 | 5 → 7 | **Berger et al. 2019 was framed as an answer to Powell 2022**, three years later; dropped. **"Tin in far greater quantity than any earlier find" was in no source.** The date line keeps INA's c. 1320 BCE, and the prose gives the debate (Smith; Bachhuber on the superseded 1305 dendro date). |
| `gr-095` Ahhiyawa | 5 | 5 → 7 | **Melchert's "frontier outposts" was one possibility**, stated as fact; now a why-answer saying so. **"Hiyawa-men as mercenaries" overstated** and is gone. The spelling is Nagy's *a-ah-hi-ya-a*. *The Ahhiyawa Texts* (2011) was **not** cited: the only copy found is a third-party archive.org upload whose open status the publisher's page could not confirm. Tags now open on `concept`. |
| `gr-097` Mycenaean expansion | 5 | 5 → 6 | Kalamianos is "thought to have been" Mycenae's main harbour **on the Saronic Gulf**, as Earle has it. Added Kos, Naxos and Keos (Petrakis's AJA review) and Rhodes (Lewartowski). The map with printed labels was replaced by Phylakopi's Mycenaean wall. |
| `gr-098` Mycenaean Miletus | 5 | 5 → 7 | **The Bronze Age town is by the temple of Athena, not on Kalabaktepe** (the Hamburg excavation). The two Hittite conquests (end of the 14th century, c. 1200 BCE) and the Ionian refoundation come from the same site. |
| `gr-099` drainage of Lake Copais | 5 | 5 → 8 | **"Reflooded c. 1100 BCE" traces to Mamassis's misreading of Strabo**; the date line drops it. **"The greater part of the Kephisos"** is now "one branch". The dyke is mid-13th century (Kountouri et al.), and the modern drainage 1882 – 1931 (AROURA). |
| `gr-100` Mycenaean road network | 5 | 5 → 6 | **Karaś and Tuan 2017 dropped** (predatory publisher), and with it **the mixing of the Kazarma bridge with an abutment near Mycenae**. The Kazarma bridge is 22 × 5.6 × 4 m, "about 1300 BC" (Odysseus). Added the Iklaina paved road (Cosmopoulos) and Tsountas on pack animals. |

**Corrected, refused and not usable.**
- **Not usable:** the Hesperia pages at ascsa.edu.gr (TLS failure), Heidelberg journals and Arctos (Anubis
  challenge), Project MUSE (verification page), science.org (403), the Batagianis thesis (no body).
- **Picture credits.** All 35 credits now name the author and the licence (29 were bare URLs, six cards had
  no picture). The Commons API was rate-limited for most of the run, so licences were read from the file
  pages. **Replaced:** `gr-066` (the Lion Gate, `gr-059`'s subject), `gr-067` (Dodwell's engraving),
  `gr-071` (a plan), `gr-073` (a Gilliéron facsimile), `gr-082` (the Pylos hearth, not the economy),
  `gr-086` (an Archaic Artemis Orthia plaque), `gr-095` (the Lady of Mycenae; now a Hittite-court
  letter from Hattusa) and `gr-097` (a map with printed labels). **Added:** `gr-079`, `gr-080`, `gr-081`,
  `gr-096` (Pylos tablets), `gr-098` (the site of Miletus) and `gr-099` (Dodwell's drawing of a Kopais
  sinkhole). No free photograph of the Bronze Age levels at Miletus or of Pylos's storerooms was found.
  **`gr-076`'s old caption said the tablet was "Minoan"** and named its excavator; it is now a Linear B
  tablet recording oil for the gods. Every caption that carried a museum number, a photographer or a
  Commons wrapper ("Information Description:") was rewritten.

**Read by eye.** Tiryns, Midea, Gla and Thebes are bare; the megaron, the Palace of Nestor and the
Vapheio cups take "the". `gr-093` and `gr-094` both ask about ships; `gr-094`'s first question was
reworded off `gr-093`'s Gelidonya question (Q.sibling 44%).

**Locators.** `gr-099` points at Lake Copais and `gr-100` at the Kazarma (Arkadiko) bridge, neither
title a redirect. `gr-072` megaron and `gr-095` Ahhiyawa take none: a building type, and a land with no
agreed place.

### B11–B14 — `gr-101`–`gr-135`, Mycenaean Greece and the Early Iron Age (2026-10-02)

Thirty-five cards: the last ten of `gr-mycenae` (`gr-101`–`gr-110`) and the first twenty-five of `gr-iron`
(`gr-111`–`gr-135`). The text was rewritten in the four WIP commits on `claude/greece-refinement-b12`
(merged as #381): questions, date lines, backgrounds, sources and Think-it-through, quote-checked against
saved copies. This entry closes the batch with the pictures, the last two locators, one correction to
`gr-123`, the chronology and this record.

Checks:
- `greece-audit.js --range=gr-101:gr-135` reads clean on 31 of 35 cards. The other four:
  - `gr-115` depopulation and `gr-122` cist grave have no picture (see below).
  - `gr-121`, `gr-122` and `gr-123` keep `S.chip?` flags, read by eye and all English. Two are chapters in
    the Austrian Academy volume *Brandbestattungen von der mittleren Donau bis zur Ägäis* (Lagia et al.;
    Palaiologou). The third is Papadopoulos's BMCR review of *Kerameikos* 18.
- `check-citations --card` matches every checkable citation on all 35 cards. `check-questions`,
  `check-style`, `check-cards --prefix=gr-1`, `check-docs` and `split-cards --check` pass.
- All 144 distinct citation URLs were re-curled:
  - The eCampusOntario chapters answer 403 to a bare User-Agent and 200 to a browser one.
  - The Perseus passages answered 503 while seven research agents were also reading Perseus. They
    answered 200 on a later retry.

**Pictures.** Every one of the 35 old pictures carried its file name as caption and alt, and a bare
Commons URL as credit. All 33 cards with a picture now carry a description of what is shown, a visual
alt, and a credit naming the author and the licence.

Replaced:
- **`gr-101`**: a labelled German map → a satellite view of the Isthmus.
- **`gr-103`**: a plan → a 1937 photograph of the dig, with the storage jars sunk in a house floor. The
  Troy VII wall photograph stays on the glossary's `Troy_VII`.
- **`gr-105`**: a 1915 war map → the strait.
- **`gr-106`**: a plan → the clay tablet of the Alaksandu treaty.
- **`gr-107`**: a Medinet Habu drawing → the ruins of Ugarit.
- **`gr-108`**: Champollion's printed list → the Philistine captives relief.
- **`gr-109`**: a gold seal → the palace ruins.
- **`gr-110`**: a pair of terracotta boots → a 12th-century figurine from the Tiryns lower citadel.
- **`gr-111`**: Early Geometric jewellery → the Lefkandi centaur, released by `gr-116`, which now shows
  the Xeropolis promontory.
- **`gr-112`**: a Protogeometric lekythos labelled Submycenaean → a Submycenaean amphora.
- **`gr-113`**: BM A1123 (PD, catalogue-number caption) → BM A1124 with its concentric circles.
- **`gr-114`**: a pot → a Geometric bronze horse, so the period and `gr-125`'s pottery differ.
- **`gr-120`**: a French furnace diagram → a Kerameikos cremation burial of 950 – 900 BCE with its iron sword.
- **`gr-121`**: a Hungarian Vatya urn → a Protogeometric cremation amphora from Attica.
- **`gr-123`**: a 1915 dig photograph → the site today.
- **`gr-125`**: a skyphos → an Attic Late Geometric ekphora krater.
- **`gr-126`**: a relief from a later hero cult → the Menidi tholos passage.
- **`gr-127`**: an illustration of the *Odyssey* → the Protogeometric bronze lyre-player from Crete, chosen over the Pylos lyre
  fresco, which is a watercolour reconstruction.
- **`gr-128`**: the Townley Homer manuscript, which is not Homer, → the British Museum bust. The
  manuscript stays on the glossary's `Homer`.
- **`gr-129`**: a Rembrandt painting → a page of the Venetus A.
- **`gr-131`**: a crop of a 15th-century manuscript → the Penelope Painter's Odysseus drawing his bow on
  the suitors. The Sirens stamnos BM E440 was refused: it is already on `gr-960`.
- **`gr-132`**: a scansion diagram with printed text → P. Oxy. 551. The Hawara papyrus was refused: it is
  already on `wh-314`.
- **`gr-133`**: none → Murko's 1925 photograph of the Bosniak guslar Osman-beg Selmanović with his gusle.
- **`gr-134`**: a Tiepolo picture → the Kleophrades Painter's rhapsode.
- **`gr-135`**: none → the Met's Hirschfeld krater, with chariots and soldiers.

Kept with new captions and credits: `gr-102`, `gr-117`, `gr-118`, `gr-119`, `gr-124` and `gr-130`.

Pictures still missing:
- **`gr-115` depopulation has no picture**: an absence of people has no honest photograph.
- **`gr-122` cist grave has none either.** Three Commons searches found only northern European cists
  (Denmark, Scotland, Jersey). A Greek card should not show one, so the card waits for a Greek photograph.

**Locators.**
- `gr-106` Wilusa now points at Troy, labelled "Troy". The text says Troy is widely identified as its
  capital, and the dot is not the kingdom.
- `gr-119` was re-fetched from Wikidata `Q140345` ("archaeological site in Andros island"). English
  Wikipedia has no article. The dot moved from [24.9, 37.8333], a rounded figure, to [24.8656, 37.7742].

**`gr-117`'s second question opened on "Its"**, which `check-questions` refuses; it now opens "The owner of the site" (the same fix had reached main from another session, and the merge keeps its wording). **Corrected.** `gr-123` said the Submycenaean "began about 1100 BCE", against `gr-112`'s c. 1070. The
figure is the ministry's (Iliopoulos), and the card now says so ("dated by the ministry from about 1100
BCE"). Two words were trimmed elsewhere to hold the sentence mean.

**Chronology.** Rows added for every date the 35 cards print, and pins for all 35. The provisional Early
Iron Age rows are corrected:
- **Submycenaean** c. 1075 – 1050 → **c. 1070 – 1000 BCE**. The end is Toffolo et al.'s radiocarbon date;
  the start is another team's figure, which they take as likely.
- **Protogeometric** keeps the conventional c. 1050 – 900 BCE, with its radiocarbon start of c. 1020 –
  1000 BCE as a second row.

**Read by eye.** Each new picture was looked at on a contact sheet before it was chosen. The article,
sibling and coverage reading of the text was done when it was written, in the WIP commits.

### B15–B18 — `gr-136`–`gr-170`, the Early Iron Age (2026-10-02)

Thirty-five cards: the rest of B15 (`gr-136`–`gr-140`), B16, B17 and B18. Together with B11–B14 they
finish the `gr-iron` deck.

Method:
- Seven research agents drafted the patches in the scratchpad, five cards each. Each patch came with a
  saved copy of every source and one verbatim quote per marker. No agent touched Wikimedia.
- Two scratch checkers gated every patch: a quote verifier (every quote occurs in its saved copy, every
  marker has a quote behind it) and a lint wrapper (greece-audit on the merged card, then a dry run of
  `add-card.js --replace` in a private sandbox).
- Every draft was then read by eye before it was written with `add-card.js --replace --no-image`.
- Pictures were applied with a second `--replace`, after Commons searches run one at a time and a
  contact sheet.

Checks:
- `greece-audit.js --range=gr-136:gr-170` finds nothing but two missing pictures and eleven `S.chip?`
  flags.
- The chip flags were read by eye. Each saved copy was word-counted, and all are English reviews and
  chapters of French-, German-, Italian- or Greek-titled books. The cards' one Italian source
  (`gr-137`, Gazzano) and one German source (`gr-161`, Schmidt) carry their chips.
- `check-citations --card` matches every checkable citation. `check-questions`, `check-style`,
  `check-cards --prefix=gr-1`, `check-docs` and `split-cards --check` pass.
- All 243 distinct citation URLs answer 200 (curled with up to three tries; Perseus answers 503 under
  load).
- With all 35 patches merged together, `Q.sibling` fired on none of them.

**Corrected or dropped in the old cards** (the full notes per card are in the run's scratchpad; the main
finds):
- **Unsourced date-line years removed:**
  - `gr-139` "c. 1050 – 700 BCE" is now Rutter's c. 1200 – 1000 BCE for the title's rise.
  - `gr-141` and `gr-142`: the "1,022 lines" and "828 lines" rows went.
  - `gr-149`'s "c. 800 – 700" became Vacek's dates.
  - `gr-153`'s "c. 1100 – 1000 BCE" was in no source, and no open source gives a BCE date, so the line is
    now empty.
  - `gr-156`: "8th century" and "c. 300" are now Buck's c. 400 – 300 for the koine.
  - `gr-158`: "Abolished 312 BCE" was Kition's last king, and is now labelled so.
  - `gr-159`'s end of 200 BCE became c. 300 BCE.
  - `gr-165`: "Cult from c. 1100 BCE" went.
  - `gr-170`'s "c. 800 – 700" became c. 750 BCE.
- **Claims their sources did not carry:**
  - `gr-136`: the swineherd's hut, and the suitors' burial as the last scene.
  - `gr-137`: the gift-exchange and swineherd claims.
  - `gr-138`: "kleos means something heard".
  - `gr-142`: "the best evidence" for the calendar; the source says "a better idea" than Homer.
  - `gr-143`: Mariaud's review carries Ascra only in a footnote.
  - `gr-146`: "ypsilon and chi are on the pot" was cited to a review that never mentions the jug.
  - `gr-145` treated Ugarit's cuneiform alphabet as the Phoenician script.
  - `gr-155` read Larson's "perhaps as early as" the 7th century as "by". **`gr-234` may carry the same
    misreading and should be checked in B25.**
  - `gr-168`'s citation called the author "Athanasios Christou Papalexandrou". He is Nassos Papalexandrou.
- **Modern scholars named in prose or questions** (Ridgway, Woolley and Boardman on `gr-148` and
  `gr-149`; López-Ruiz on `gr-151`; Nagy on `gr-138`; Piérart and Thompson in questions on `gr-157` and
  `gr-160`): gone.
- **Every old Think-it-through answer opened "Because" and restated the background.** All 105 are new,
  each with its markers.
- **Scope:**
  - `gr-150` mostly repeated `gr-197` (Chalcis and Eretria) and `gr-198` (the Lelantine War), and is now
    about the trade network itself.
  - `gr-169` had drifted to Macedonia and Cyprus.
  - `gr-163` and `gr-164` are about each place as a whole and its early history, and ask nothing that
    the cult deck's cards on the games, the Pythia or the oracle ask.

**Read by eye, and changed in review:**
- `gr-140`'s first question mirrored `gr-143`'s (father from Cyme, a miserable hamlet). It now asks
  about Hesiod paired with Homer as an expert on justice.
- `gr-153`'s third question leaned on an unnamed modern linguist. It now asks about Strabo's four
  generations.
- `gr-164` spelled Pisistratus. It now spells Peisistratus, as the chronology does.
- Three date-line labels said nothing about the date: `gr-145` "Phoenician coast", `gr-149` "Late Greek
  ware" and `gr-166` "Corinthian". They now read "In use by", "Still trading" and "Taken by Corinth".
- `gr-137`'s first why-answer read "as well understood as burglars as guests". It now reads "as burglars
  at least as much as guests".
- *Article:* "the Greek alphabet", "the Phoenician alphabet", "the Dorian invasion", "the Ionian/Aeolian
  migration", "the Return of the Heracleidae" and "the Cypriot syllabary" take "the" before the blank.
  "Hesiod", "Ascra", "Olympia", "Delphi", "Pithekoussai" and "Al Mina" are bare. "An oikos", "an ethnos",
  "a polis" and "a synoecism" take what the sentence needs.
- *Confusability:*
  - The four migration and invasion cards are split into the eastward traditions (`gr-152`, `gr-153`),
    the modern theory (`gr-154`) and the myth (`gr-155`).
  - `gr-157`, `gr-158` and `gr-159` are the dialect, the states and the script.
  - `gr-140` asks about neither poem nor the village, which are `gr-141`–`gr-143`'s.
  - `gr-167`, `gr-168` and `gr-170` share the 8th-century shift of wealth from graves to sanctuaries,
    and their questions each hold to their own object: the dedication, the tripod, the revival.

**Pictures.**
- Eleven cards had none; 33 of 35 now carry one, each with a description, a visual alt and an
  author-and-licence credit.
- **Replaced:**
  - `gr-136`: Classical Olynthos → a clay house model from the Kerameikos.
  - `gr-140`: Moreau's painting → the Monnus mosaic portrait, the only one with his name.
  - `gr-142`: an old print captioned in German → a ploughing scene.
  - `gr-143`: a map → the Valley of the Muses.
  - `gr-144`: the Dipylon jug, which is `gr-146`'s subject → the Marsiliana abecedarium.
  - `gr-145`: Barthélemy's 18th-century letter chart → the Nora Stone.
  - `gr-146`: a small photograph → the whole jug.
  - `gr-148`: a 17th-century atlas map of Ischia → Monte Vico.
  - `gr-156`: a Triphylian decree → the Gortyn law code.
  - `gr-159`: a decipherment plate → the Idalion tablet.
  - `gr-164`: Edward Lear's watercolour → the sanctuary from the Phaedriades.
  - `gr-165`: a kore in the Louvre → the site.
  - `gr-166`: a village photograph → the sanctuary.
  - `gr-167`: an Etruscan votive head of the 3rd century BCE → the Mantiklos bronze.
  - `gr-168`: a Late Helladic IIIC tripod → the oldest tripod cauldron at Olympia.
- **Kept with new captions and credits:** `gr-141`, `gr-147`, `gr-157`, `gr-161` and `gr-163`.
- **Refused as already on another card:** the Ahiram inscription (`wh-294`), the Panionion theatre
  (`gr-201`), a Megalopolis theatre photograph (`gr-863`) and Bini's photograph of the Idalion tablet
  (glossary `Idalion`).
- **Refused on sight:** a reconstruction drawing of the Lefkandi building, for its printed caption, and
  a Samos photograph that turned out to be an information board.
- **`gr-139` basileus and `gr-169` warrior burial have no picture.** Commons has no free photograph of
  the Toumba burial or of a Greek warrior grave or bent sword. The bent swords it has are Celtic, Polish
  and Viking.

**Locators.**
- Re-fetched through `add-locators.js`: `gr-143` Ascra, `gr-149` Al Mina (← "Al-Mina"), `gr-163` Olympia
  (title "Olympia, Greece"), `gr-164` Delphi and `gr-165` Heraion of Samos.
- `gr-148`'s article redirects to Ischia, which would put the dot in the middle of the island. It is now
  fetched from Lacco Ameno, where Monte Vico stands: [13.8833, 40.75].
- `gr-166` now points at the Heraion of Perachora, [22.8525, 38.0281], not the modern village.

**Chronology.** Rows and pins for every date the 35 cards print. The section is now headed as
confirmed through `gr-170`. Flores's 7th-century *Works and Days* and Waal's 11th-century alphabet are
recorded as minority views that the cards give in prose only.

### B19–B28 — `gr-171`–`gr-270`, Polis and colonisation and Sparta (2026-10-02)

A hundred cards: the whole `gr-polis` deck (`gr-171`–`gr-230`) and the first forty of `gr-sparta`
(`gr-231`–`gr-270`). `gr-271`–`gr-275` (B29) are not yet done. **First, B15–B18 was checked:**
`greece-audit.js --range=gr-101:gr-170` showed only the known leftovers. `gr-122` cist grave now has a
picture, a jar from an 11th-century BCE cist grave on Salamis. `gr-115`, `gr-139` and `gr-169` still have
none.

Method: as B15–B18. Twenty research agents drafted five cards each in the scratchpad, with a saved copy of
every source and one verbatim quote per marker. Six of them were cut off by a session limit and re-run. The
same two checkers gated every patch: the quote verifier, and the lint wrapper that merges the patch, runs
`greece-audit` and dry-runs `add-card.js --replace` in a sandbox. Every draft was then read by eye before
it was written.

Checks:
- `greece-audit.js --range=gr-171:gr-270` finds nothing but missing pictures (27 cards, below), missing locators on
  five cards (below) and 34 `S.chip?` flags.
- Every flagged source's saved copy was word-counted. Each is English, with an English-word ratio of 0.25 –
  0.38 (a German or Italian text scores near 0). The cards' real foreign sources carry their chips:
  - Italian: De Rossi (`gr-171`), Di Fazio (`gr-179`), Muccioli (`gr-208`), Struffolino (`gr-222`),
    Squillace (`gr-254`).
  - German: Kleu (`gr-190`), Ghetta (`gr-242`).
  - French: Lafond (`gr-235`, `gr-239`), Lévy (`gr-250`), Pontier (`gr-257`).
  - Russian: Darvin (`gr-234`).
- `check-citations --card` matches every checkable citation on all 100. `check-questions`, `check-docs`,
  `split-cards --check` and `test-card-plans` pass.
- `check-style` prints only its standing false alarms: the "A. D. Godley" era hits, also on main.
- `check-cards --prefix=gr-` reports only the known `gr-598`/`gr-950` picture.
- With all 100 patches merged together, `Q.sibling` fired on none of them.
- All 524 distinct citation URLs answer 200 when re-curled (up to three tries each; a few OpenEdition and HAL pages answer only a plain curl User-Agent).

**The date-line rules, applied across all 100:**
- A row is a date. Counts went to the prose: "Members 30", "Number 5 a year", "Six morai", "Length 3 days",
  "Number 300", "Cities 12", "Length about 1,040 m", "Works 5 books" and "Mess size about 15 men".
- **Where a source gives only a century, the card says the century.** A review read on this run caught
  rows that had turned a source's "8th century" or "second half of the 8th century" into "c. 800 –
  700 BCE" or "c. 750 – 700 BCE" (`gr-180`, `gr-190`, `gr-195`, `gr-197`, `gr-203`, `gr-214`, `gr-218`,
  `gr-219`, `gr-220`, `gr-231`, `gr-234`, `gr-235`, `gr-239`, `gr-196`).
  - A line left with only centuries yields no sort year, so it is empty and the century stays in prose
    (`gr-220`, `gr-232`, `gr-251`, `gr-254`, `gr-259`).
- **Unsourced years removed:**
  - `gr-171`: 650 – 600 (its only source answers 403).
  - `gr-179`: "Dominant c. 700 – 500".
  - `gr-180`: "Superseded 4th century".
  - `gr-186`: "Age of tyrants c. 650 – 500".
  - `gr-198`: "Fought c. 700 – 650".
  - `gr-204`: "c. 750 – 550".
  - `gr-211`: a century and a year mixed.
  - Founding rows on `gr-209`, `gr-212`, `gr-213`, `gr-223`.
  - `gr-228`: "complete by 573".
  - `gr-230`, `gr-229`: "393 CE"; the games are now dated to Theodosius II, 408 – 450 CE, after Kennell's
    review of Remijsen, who calls 393 baseless.
  - `gr-232`: "c. 1000".
  - `gr-235`: "c. 460".
  - `gr-237`: "c. 635".
  - `gr-238`: "633".
  - `gr-240`: "7th century".
  - "Attributed to Lycurgus, c. 700 BCE" on `gr-242`, `gr-250`, `gr-251` and `gr-252`.
  - `gr-248`: "754 BCE".
  - `gr-258`: "until c. 250".
  - `gr-261`: "c. 900".
  - `gr-263`: "c. 630".
  - `gr-265`: "c. 550" and "366".
  - `gr-266`: "556/555".
  - `gr-268`: "c. 515 – 491".
  - `gr-269`: "c. 550".
- **`gr-234` carried the misreading the B15–B18 ledger flagged.** Its line said "In the genealogy by c. 700
  BCE", where Larson's review says "perhaps as early as". It now reads "Earliest claim c. 700 BCE", as
  `gr-155` does.
- **Cyrene's 631 BCE** (`gr-206`, `gr-207`) rested on a bare "B. C. 631" in an 1854 translator's footnote. Both
  cards now give Larson's "around 630 BCE", and Larson was added to `gr-207`.
- **Lechaeum:** Hawkins gives 391 BCE, but Xenophon's Perseus edition and `gr-180` give 390. `gr-256` keeps
  390.

**Corrected in the old cards:**
- **Wrong citations:**
  - `gr-203`: Delp's volume was "ed. Lieve Donnellan"; its editors are Colombi and others.
  - `gr-214`: Larson's review was credited as of "Massimo Nafissi and others"; the book is by Mait Kõiv.
  - `gr-215`: the author is Margherita Catucci, not "Marina".
  - `gr-222`: Struffolino's article is in Italian, on pp. 7–18.
  - BMCR misprints Adolfo Domínguez as "Dominquez"; the cards spell him correctly.
  - BMCR 2002.02.13 (`gr-231`) prints no reviewer, so that citation names none rather than a guessed one.
- **Wrong facts:**
  - `gr-171` called the Dreros law the first *text* to use the word polis (Homer has it); it is the first
    inscription.
  - `gr-210` and the glossary's `Acragas` said Acragas had no named founders; Thucydides 6.4 names
    Aristonous and Pystilus.
  - `gr-232` applied a four-zone *Lakonike* and an 8,000 km² territory that belong to Laconia *and* Messenia.
  - `gr-185`'s 60 m mound and 230 objects came from a source behind a bot wall, and were cut.
  - `gr-259`'s "cheesecakes given out instead" contradicts Gulick's Athenaeus.
  - `gr-269`'s "the city lies further on" misread Pausanias.
  - `gr-217`'s abstract carried three broken `+m[1]+` placeholders where Greek letters had been lost.
  - `gr-179` had a claim contradicting `gr-363` (the symposium's Eastern origin).
- **Sources dropped as unreachable, with the claims only they carried:** Carugati et al. (`gr-171`),
  ascsa.net (`gr-189`), Pettegrew and Saitis (`gr-190`), Kuciak (`gr-192`), Parker's *Chiron* article
  (`gr-236`–`gr-238`), Girard (`gr-247`), Kulesza's OAPEN copy (`gr-266`–`gr-270`; archive.org serves it to
  the other Sparta cards), and every Wikisource citation (a Wikimedia site).
- **Scope:**
  - `gr-189` Corinth, `gr-208` Syracuse, `gr-215` Cumae, `gr-216` Massalia and `gr-231` Sparta now cover each
    city's whole ancient history.
  - `gr-223` Magna Graecia is the region, not single sites.
  - `gr-224` is coinage in general and `gr-225` the Lydian coins.
  - `gr-233` is the state and `gr-232` the region.
  - `gr-234` is the kings' claim, not the myth (`gr-155`).
  - `gr-245` is the institution and `gr-246` the two houses.
- **Plan lines:** `gr-269` "Sparta and Croesus" → Thornax and `gr-270` "Sparta against the tyrants" → Socles,
  the cards' actual subjects.

**Read by eye, and changed in review:**
- `gr-195`'s second answer repeated `gr-196`'s (a building inscription naming no builder, from the same
  Vance chapter). It now asks about Argos's fourth tribe, and Vance left the card.
- `gr-269`'s third question described the *other* Mount Thornax, near Hermione. It now asks about Pausanias's
  version of Croesus's gold.
- `gr-174`'s first answer asked why ancient writers call the agora the Kerameikos, which no source on the card
  says. It now asks why its ground is called a potters' field.
- `gr-201` placed the Panionion "in the Mycale"; it now says "on Mount Mycale".
- `gr-176`'s "fought grouped by phyle" became "fought beside men of their own phyle".
- Date-line values that carried commentary were split or cut: "…, on one view", ", at Cumae", "483 BCE or
  482 BCE", "Fought, one view".
- `gr-245`'s 17-character label became "Abolished".
- `gr-181` (phalanx) and `gr-254` changed their `undatable` flags to match their date lines.
- Edmonds's *Lyra Graeca* page numbers on `gr-263` came from an unchecked OCR and were dropped. The quotes
  were read against the OCR text, which is clean.

**Pictures.**
- 73 of the 100 cards now carry one. Every picture has a description of what is shown, a visual alt and an
  author-and-licence credit; nearly all of the 62 old pictures had carried a file name or a bare Commons URL instead.
- **Replaced:**
  - `gr-174`: the Stoa of Attalos at Athens (`gr-514`'s subject) → the agora of Thasos.
  - `gr-180`: a phalanx amphora → a bronze hoplite statuette; the amphora moved to `gr-181`, replacing the
    Sumerian Stele of the Vultures.
  - `gr-185`: a detail → the whole Chigi vase.
  - `gr-190`: an ISS photograph of the Isthmus → the excavated Diolkos.
  - `gr-195`: Coronelli's printed plan of 1688 → the theatre of Argos.
  - `gr-198`: a map with a printed title → the river Lelas in the Lelantine plain.
  - `gr-199`: an 1837 engraving → a Wild Goat style jug.
  - `gr-202`: a 1572 engraving → the Artemision site.
  - `gr-209`: a coin with a French caption → the site.
  - `gr-210`: none → the temple of Concordia at Acragas, moved from `gr-223`; `gr-223` now shows the temple
    of Hera at Poseidonia.
  - `gr-214`: jewellery → the Doric columns of Taras.
  - `gr-215`: Clérisseau's painting → the acropolis of Cumae.
  - `gr-219`: a 1784 map → a coin of Byzantium.
  - `gr-235`: an 1882 engraving of `gr-237`'s hero → the walls on Ithome.
- **Added where there was none:** `gr-122` (B15–B18's leftover), `gr-172`, `gr-191`, `gr-194` (an Aeginetan
  stater), `gr-197`, `gr-204`, `gr-222`, `gr-225` and `gr-230`.
- **Kept with new captions and credits:** 49 cards. Paintings and engravings were kept only where no
  ancient likeness or site exists (`gr-192`, `gr-237`–`gr-239`, `gr-246`, `gr-248`, `gr-266`), and each
  description dates the artwork. Three labelled maps stay (`gr-203`, `gr-218` and `gr-240`):
  a movement across a whole sea has no single site to photograph.
- **Refused as already on another card:**
  - the Erechtheid casualty list (`gr-473`);
  - the kleroterion (`wh-318`, `gr-466`);
  - an Olbia view (`ru-009`);
  - the Leonidas statue (`gr-423`);
  - the Ithome walls photograph (`gr-461`);
  - a Diolkos photograph (`gr-657`);
  - a Lelantine plain view (glossary `Cleruchy`);
  - a Thasos agora photograph (glossary `Thasos`).
- **Refused on sight:** the Pylos shield and a Laconian banqueter, each photographed with its museum label;
  graffiti photographs from Abu Simbel showing only modern names.
- **27 cards have no picture** (`gr-175`–`gr-178`, `gr-187`, `gr-205`, `gr-207`, `gr-220`, `gr-227`,
  `gr-242`, `gr-244`, `gr-245`, `gr-247`, `gr-249`–`gr-252`, `gr-254`–`gr-259`, `gr-267`–`gr-270`). Most are
  institutions and practices with no honest photograph. For the rest, Commons has no free picture that
  is not already on another card.
- `gr-115`, `gr-139` and `gr-169` from B15–B18 still have none: further searches found no Greek photograph.

**Locators.** Fetched through `add-locators.js`: `gr-190` Diolkos, `gr-193` Tunnel of Eupalinos,
`gr-206` Cyrene, `gr-208` Syracuse, `gr-209` Megara Hyblaea, `gr-210` (at Gela, labelled Gela),
`gr-211` Selinus (← Selinunte), `gr-212` Sybaris, `gr-213` Croton (← Crotone), `gr-214` Taras (← Taranto)
and `gr-215` Cumae. Still without: `gr-173` acropolis, `gr-174` agora and `gr-228` Panhellenic sanctuary
(each a kind of place, not one), `gr-223` Magna Graecia (a region wanting a drawn area) and `gr-269` Thornax
(no article carries a coordinate).

**Chronology.** A new section, "The polis, colonisation and Sparta", holds the rows for every date the 100
cards print, with pins for all 83 that print a year. The provisional Croesus row is corrected (Sardis taken
547 BCE by the Nabonidus Chronicle, 546 BCE in Eusebius). The Heracleidae row's B25 note is closed.

**Glossary.** Candidates are added to the backlog list in `docs/greece-audit-2026-09.md` (Olympiad,
Theopompus, Thurii and others), and that list notes that `Thrasybulus` auto-links the Athenian democrat on
`gr-188`, whose Thrasybulus is the tyrant of Miletus.

### B29–B32 — `gr-271`–`gr-300`, the end of Sparta and Athens to the fall of the tyrants (2026-10-02)

Thirty cards: B29 (`gr-271`–`gr-275`), which finishes `gr-sparta`, and the first twenty-five of `gr-athens`
(B30, B31 and the first half of B32). **First, B19–B28 was checked:** `greece-audit.js --range=gr-171:gr-270`
shows only the known leftovers (27 `I.none`, 5 `L.missing`, and `S.chip?` flags on English reviews). No new
search was made for those 27 pictures in this run.

Method: as B19–B28. Six research agents drafted five cards each in the scratchpad, with a saved copy of every
source and one verbatim quote per marker. The quote verifier and the lint wrapper gated every patch, and with all
30 patches merged together `Q.sibling` fired on none. Every draft was read by eye before it was written.

Checks:
- `greece-audit.js --range=gr-271:gr-300` finds nothing but ten missing pictures (below) and seven `S.chip?`
  flags.
- The flagged sources are English reviews or articles of foreign-titled books (Rhodes on Sève, Geraci,
  Joyce on Schmitz, Arrington on Filser, Ambrose on Braun, Wallace on de Bruyn), and Valdés Guía's 2025
  *Gerión* article, which is in English though the journal's metadata says Spanish. The cards' real foreign
  sources carry their chips:
  - Italian: Di Fazio (`gr-281`), Cecchet (`gr-291`).
  - French: Bartzoka (`gr-292`).
  - Spanish: Valdés Guía 2005 (`gr-293`).
  - Portuguese: Carvalho and Jácome Neto (`gr-291`).
- `check-citations --card` matches every checkable citation on all 30. Cecchet's *Erga-Logoi* issue is labelled
  2025 but Crossref dates it 2026, so the citation says "2025, published 2026".
- `check-questions`, `check-docs`, `split-cards --check`, `test-card-plans` and `check-gloss-links --card` pass.
  `check-style` prints only its standing alarms on other collections; `check-cards --prefix=gr-` only the known
  `gr-598`/`gr-950` picture.
- All 150 distinct citation URLs answer 200 when re-curled.

**Date lines:**
- **Solon's year is 594/593 BCE on every card that prints it** (`gr-279`, `gr-281`, `gr-283`, `gr-285`–`gr-293`,
  `gr-295`, `gr-296`). `gr-279` and `gr-296` had a bare 594; the cards now cite Whitehead's "probably 594/3".
- **Unsourced years removed:**
  - `gr-271`: "c. 560" became Kulesza's c. 575 – 560 BCE, the reigns in which Herodotus sets the defeat.
  - `gr-274`: "Attributed to Lycurgus, c. 700 BCE".
  - `gr-276`: "Occupied from c. 5000 BCE" and "One polis by the 7th century BCE".
  - `gr-277`: "Theseus, before 1200 BCE" and "Complete by c. 700 BCE"; the date is disputed and both views are in prose.
  - `gr-279`: 683/682 BCE and "c. 580".
  - `gr-281`: the ten archons' "580 BCE", which was Poste's own insertion into his 1891 translation.
  - `gr-282`: "c. 632", which rested on a translator's note to Pausanias.
  - `gr-286`: "Lived c. 630 – c. 560".
  - `gr-294`: "c. 594 – 560".
  - `gr-296`: the anarchy years 590/589 and 586/585 BCE, which were the card's own arithmetic on "the fifth year".
  - `gr-297`: the birth "c. 600".
  - `gr-298`: "c. 556" for the second bid, which is genuinely disputed (560/559 to 545) and now stated in prose.
  - `gr-299`: years with no source on the card.
  - `gr-300`: "Died c. 490".
- **Counts and durations out of date rows:** "Factions 3" (`gr-296`), "Classes 4" (`gr-288`), "Threshold 500
  measures" (`gr-289`), "under 200 measures" (`gr-291`), "Abroad 10 years" (`gr-286`, `gr-295`).
- **Rows that dated another subject:** `gr-278`'s citizenship-law row (that is `gr-474`'s), `gr-284`'s "409/8" in a
  question, and `gr-288`'s "Introduced 594/593", although the *Constitution of the Athenians* says Solon kept a
  division that already existed (now "Solon's reform").
- `gr-290` said the zeugitai reached the archonship in 457/456 BCE; both its sources say 457.
- Disputed dates are two rows saying whose each is: `gr-273` (usually 494 BCE; Pausanias c. 520 BCE) and
  `gr-298` (Pallene 546/545 BCE; also dated c. 534/533 BCE).

**Corrected in the old cards:**
- **Ancient sources over the cap, modern under half:** most old Athens cards cited four or five chapters of the
  *Constitution of the Athenians* and nothing modern. Each card now cites Aristotle at most twice and is at least
  half modern scholarship.
- **Wikisource and dead links:** `gr-272`'s Thucydides moved to Perseus; Bershadsky's and Kulesza's OAPEN handles
  became archive.org and the DOI.
- **Wrong details:**
  - `gr-272`: Kulesza's pages were 176–77; they are 174–75.
  - `gr-273`: Macaulay's Gutenberg volume 2 is the 1914 edition, not 1890.
  - `gr-281` said office went by birth and wealth "before Solon"; the source says before Draco.
  - `gr-285` called Solon's *horoi* mortgage stones, which no source on the card says; what they were is now a
    why-answer.
  - `gr-275` had a "she-goat" (Xenophon and Kulesza say goat), "diabateria" (no source uses the word) and Agis at
    Caryae (Thucydides names him only at Leuctra).
  - `gr-274` named the Kerameikos tomb and a manuscripts-against-emendation dispute that no saved source carries.
- **Scope:**
  - `gr-276` and `gr-277` had the same two sentences on when Attica became one state; the debate is now only
    `gr-277`'s.
  - `gr-277` keeps to the Theseus tradition and does not repeat `gr-160`.
  - `gr-280` and `gr-279` dropped questions that duplicated `gr-465`, `gr-466` and `gr-315`.
  - `gr-286` is the man and his reforms as a whole. The poems (`gr-294`), the travels (`gr-295`) and the
    seisachtheia (`gr-287`) keep their own ground, and each class card (`gr-289`–`gr-291`) keeps to its own class.
- **Plan lines:** `gr-273` "Sparta and Argos" → Battle of Sepeia and `gr-278` "Athenian foundation traditions" →
  Athenian autochthony, the cards' actual subjects.

**Read by eye, and changed in review:**
- `gr-276`'s sentences on the unification debate repeated `gr-277`'s nearly word for word, from the same two
  reviews. They were replaced with the Attic countryside sites and the 4th-century frontier forts.
- `gr-299` wrote 546 BCE where `gr-297` and `gr-298` write 546/545 BCE. It now has 546/545, after Loomis's review.
- `gr-292`'s "501/0 BCE" became 501/500 BCE, and `gr-293`'s "Heliaea" became Heliaia.
- `gr-275`'s "Cinadon" became Kinadon, as on `gr-241`.
- **Wrong glossary links stopped:**
  - The Athenian Lycurgus (`gr-296`, `gr-298`) would have opened the Spartan lawgiver.
  - Peisistratus's father Hippocrates (`gr-297`) would have opened the physician.
  - The regent Pausanias at Plataea (`gr-275`) would have opened the travel writer.
  - The first two are inside `<span class="ans-term">`, which the linker skips; the third carries a hand-written
    `data-k`.
- `gr-295` dated Amasis from "about 569 BCE" (Branscome) against `gr-221`'s 570 BCE; it now prints no year for him.

**Pictures.**
- 20 of the 30 cards carry one. Each has a description of what is shown, a visual alt and an author-and-licence
  credit, and every painting and engraving is dated.
- **New or replaced:**
  - `gr-275`: none → the Kleophrades Painter's warrior reading the entrails.
  - `gr-277`: none → Theseus and the Minotaur on a red-figure cup.
  - `gr-280`: an albumen print → the bare rock of the Areopagus.
  - `gr-282`: none → the Acropolis from the Areopagus.
  - `gr-283`: none → an engraved portrait of 1833, described as imagined.
  - `gr-284`: a drawing of two words → the top of the stele itself.
  - `gr-286`: none → Blondel's *Solon* of 1828.
  - `gr-287`: none → a 5th-century BCE *horos* from Lemnos.
  - `gr-291`: none → the rowers of the Lenormant relief (a different photograph from `gr-490`'s).
  - `gr-295`: none → Knüpfer's *Solon before Croesus*.
- **Kept with new captions and credits:** `gr-271`–`gr-273`, `gr-276`, `gr-278`, `gr-279`, `gr-293`, `gr-294`,
  `gr-298` and `gr-299`.
- **Dropped:** `gr-274`'s Tomb of the Lacedaemonians, which is `gr-241`'s subject and no longer named on the card.
- **Refused:** a ploughing cup in the British Museum and the full Draco stele, each photographed with its museum label;
  the Olympieion drums, with a site sign; the Baalbek mosaic of the Seven Sages and a Lenormant photograph, already
  on other cards; a Kroisos kouros, which is `gr-336`'s subject.
- **Ten cards have no picture:** `gr-274`, `gr-281`, `gr-285`, `gr-288`–`gr-290`, `gr-292`, `gr-296`, `gr-297` and
  `gr-300`. They are classes, councils, customs and men with no ancient likeness, and Commons has no honest picture
  of any of them that is free.

**Locators.** Fetched through `add-locators.js`: `gr-271` (at Tegea), `gr-273` (at Tiryns, since the site of
Sepeia is unknown), `gr-280` Areopagus, and `gr-272` Thyrea (← "Thyrea (Greece)" by way of "Thyreatis").

**Chronology.** The Sparta table takes the three battles. A new section, "Athens to the fall of the tyrants", holds
the rows for every date the Athens cards print, with pins for all 24 cards that print a year. The provisional
Draco, Solon, Peisistratus, Hipparchus and Hippias rows are confirmed.

**Glossary.** Candidates are added to the backlog in `docs/greece-audit-2026-09.md` (Tegea, polemarch, Megacles,
Cecrops and others). `Acragas` still says Acragas had no named founders, and `Thrasybulus` still auto-links the
tyrant of Miletus on `gr-188`; the glossary was not touched in this run.

### B32–B35 — `gr-301`–`gr-330`, the end of Athens and the first of Archaic art (2026-10-03)

Thirty cards: the second half of B32, B33 and B34, which finish `gr-athens`, and B35, the first ten of
`gr-archaic-culture`. **First, B29–B32 was checked:** `greece-audit.js --range=gr-171:gr-300 --summary` shows
only the known leftovers (37 `I.none`, the five `L.missing`, and `S.chip?` flags on English reviews). No new
search was made for those pictures in this run.

Method: as B29–B32. Six research agents drafted five cards each in the scratchpad, with a saved copy of every
source and one verbatim quote per marker. The quote verifier and the lint wrapper gated every patch, and with all
30 patches merged together `Q.sibling` fired on none. Every draft was read by eye before it was written.
Several OCR copies (GRBS, Walters, Gardner) print an opening quotation mark as `<`, which the verifier read as
a tag; the agents replaced it in the saved copies only, and say so in their notes.

Checks:
- `greece-audit.js --range=gr-301:gr-330` finds nothing but seven missing pictures (below) and eight `S.chip?`
  flags, every one an English review or article of a foreign-titled book (word-counted). The cards' real
  foreign sources carry their chips: French on `gr-323` (Márton) and `gr-325` (Pailler), Italian on `gr-326`
  (Bianco).
- `check-citations --card` matches every checkable citation on all 30. Crossref orders the authors of the
  Laurion chapter (`gr-318`) with Vaxevanopoulos first, as the volume's contents do, so the card follows it.
- `check-questions`, `check-docs`, `split-cards --check`, `test-card-plans` and `check-gloss-links --card` pass.
  `check-style` adds nothing to main's standing alarms, after four number-words and century-words were put
  in figures. `check-cards --prefix=gr-` reports only the known `gr-598`/`gr-950` picture.
- All 156 distinct citation URLs answer 200 when re-curled.

**Date lines:**
- **Rows that were not dates went to the prose:** "Tribes 10, replacing 4" (`gr-308`, `gr-309`), "Number about
  140" (`gr-310`), "Number 30, three to a tribe" (`gr-311`), "Members 500, 50 a tribe" (`gr-312`), "Quorum
  6,000" (`gr-314`), "Number 48 by tradition" (`gr-315`), "Main coin the 4-drachma tetradrachm" (`gr-319`).
- **Rows that dated another subject:** `gr-306` opened on "Expelled Hippias 510 BCE", which is `gr-305`'s
  event.
- **Unsourced or invented years removed:**
  - `gr-304`: "Cursed c. 632 BCE"; Cylon's coup is the 7th century BCE in prose, and `gr-282` keeps its own 636.
  - `gr-307`: "Archon 508/507 BCE"; Kenyon dates Isagoras's archonship only by its distance from the expulsion.
  - `gr-313`: "Current from c. 525 BCE" and "In Herodotus 5th century BCE"; the line is empty.
  - `gr-314`: "Last used 417 BCE"; Hooper's review gives c. 416 BCE, and the first ostracism is now 488/487 BCE
    after the *Constitution of the Athenians* and Forsdyke.
  - `gr-315`: "Attested before 508/507 BCE"; the line is empty.
  - `gr-322`: "c. 700 – 600 BCE"; no reachable source gives the years, so the line is empty and the chronology
    file's c. 720 – 620 BCE row now gives the centuries.
  - `gr-327` "Active c. 570 – 560 BCE" and `gr-328` "Active c. 560 – 515 BCE"; each line now dates two of the
    painter's works.
  - `gr-329`: "Reaches Etruria c. 620 BCE" and "In most tombs c. 550 – 400 BCE".
  - `gr-330`: the century-only "Still made 4th century BCE" became Neils's c. 330 BCE.
- **The Archaic period ends in 479 BCE** on `gr-321`, as its histories do; the chronology row is corrected.

**Corrected in the old cards:**
- **No modern scholarship:** every Athens card cited only ancient texts, and most broke the cap of two sources
  per ancient author (eight Herodotus chapters on `gr-306`, five on `gr-313`, six on `gr-320`). Herodotus and
  Thucydides are now cited as one Gutenberg source each for several chapters, as Kenyon's *Constitution* is.
- **Wrong citations:**
  - `gr-331`'s BMCR 2018.05.17 is Brendle's review of Morais, not the book it was credited as.
  - `gr-314` cited Plutarch from Wikisource; it now cites Perrin on Perseus.
  - `gr-313` put the word *isonomia* into Godley's translation, which reads "equality".
  - `gr-329`'s Franceschini review is in Italian and carried no chip; it was dropped.
  - `gr-327`, `gr-328` and `gr-325` cited metmuseum.org pages, which cannot be reached; their claims went
    with them.
- **Wrong facts:**
  - `gr-319`'s second question gave the owls an incuse-square reverse, which belongs to the earlier heraldic
    coins.
  - `gr-324`'s firing chemistry rested on an MDPI paper and a paywalled one; the card now says only that the
    colours took their final look in a three-stage firing.
- **Scope:**
  - `gr-301` is Hipparchus's court, the herms and Onomacritus; `gr-302` the two men and the killing; `gr-303` the
    statues and the honours; `gr-305` the expulsion of 510 BCE; `gr-306` the intervention of 508/507 and 506 BCE.
  - `gr-308`'s second question copied `gr-304`'s Agariste question, `gr-309` used `gr-311`'s twelve-or-ten
    argument and `gr-310` used `gr-315`'s demarch–naukrary point; all are gone.
  - `gr-317` carried `gr-429`'s sack and `gr-502`'s sea-water and trident; it is now the building.
  - `gr-318` dropped two questions on `gr-411`'s ground and is the district over its whole history.
  - `gr-319` and `gr-320` dropped `gr-227`'s Solonian standard, `gr-224`'s *Frogs* passage and `gr-196`'s
    Corinthian ships.
  - `gr-326` is the vase and `gr-327` the painter; `gr-330` dropped Euthymides' boast, which is `gr-653`'s.

**Read by eye, and changed in review:**
- `gr-306` and `gr-317` had the same why-answer (Cleomenes' occupation defiling the Acropolis, from van Wijk's
  review of Paga). `gr-306` now asks why Athens ignored the Boeotian and Chalcidian raiders.
- `gr-308` and `gr-311` had the same sentence on Cleisthenes' simple arithmetic (Eckert's review). `gr-308` now
  says his aim was a new civic identity across Attica, and `gr-309` dropped a sentence on the aim of mixing
  the citizens that repeated `gr-308`'s.
- `gr-303`'s opening sentence said the Tyrannicides "were" the two men; it now says they are the statues.
- `gr-304`'s "seventh-century coup" became "a coup in the 7th century BCE"; `gr-310`'s deme row became "Reformed",
  since demes existed before Cleisthenes.
- `gr-329`'s "Adolfo Dominguez" is Domínguez.

**Pictures.**
- 23 of the 30 cards carry one, each with a description of what is shown, a visual alt and an
  author-and-licence credit; the old ones carried a bare Commons or Met URL, a photographer's name in the
  caption, or "Public domain" as the description.
- **New or replaced:**
  - `gr-302`: none → the murder of Hipparchus from the Würzburg stamnos, in a drawing of 1884.
  - `gr-311`: none → a Piraeus boundary stone of two trittyes.
  - `gr-315`: none → an ostrakon against Xanthippus.
  - `gr-316`: an early photograph of the Hadrianic columns → the unfluted Peisistratid column drums.
  - `gr-318`: miners of 1903 → the ore-washery beside the theatre at Thorikos.
  - `gr-320`: none → the temple of Aphaia on Aegina.
  - `gr-321`: none → the temple of Apollo at Syracuse.
  - `gr-322`: `gr-168`'s kind of griffin protome → a Protocorinthian jug with an animal frieze.
  - `gr-323`: an 1889 drawing → a photograph of the Macmillan aryballos.
  - `gr-324`: a thumbnail shared with 21 cards → a black-figure amphora by Lydos.
  - `gr-325`: a Met photograph → Exekias' Dionysus cup in Munich (the Vatican amphora is already `gr-138`'s).
  - `gr-327`: the Met stand, no longer in the text → a handle of the François Vase.
  - `gr-328`: the Met loom lekythos, no longer in the text → Dionysus and maenads on the Paris amphora.
- **Kept with new captions and credits:** `gr-303`, `gr-309`, `gr-310`, `gr-312`, `gr-314`, `gr-317`, `gr-319`,
  `gr-326`, `gr-329`, `gr-330`.
- **Refused:** the Delphi pediment torsos of the Alcmaeonid temple, photographed with a museum label; the
  Gigantomachy gallery, which shows the hall rather than the pediment; a modern bust called Cleisthenes.
- **Seven cards have no picture:** `gr-301`, `gr-304` – `gr-308` and `gr-313`. They are men with no ancient
  likeness, an event and an ideal.

**Locators.** Fetched through `add-locators.js`: `gr-317` Old Temple of Athena and `gr-318` Laurion
(← Lavrio).

**Chronology.** New sections, "Athens from the tyrant-slayers to Aegina" and "Archaic art, verse and thought",
hold the rows for every date the 30 cards print, with pins for the 27 that print a year. The Archaic period,
Orientalising, Hippias and Cleisthenes rows are corrected or confirmed.

**Glossary.** Candidates are added to the backlog in `docs/greece-audit-2026-09.md` (herm, Agariste, Leocoreum
and others), with the five wrong auto-links stopped. `gr-321`'s Learn-more link pointed at the North American
Archaic period; `wiki-links.json` now gives Archaic Greece.

### B36–B38 — `gr-331`–`gr-360`, Archaic sculpture, building and early verse (2026-10-03)

Thirty cards of `gr-archaic-culture`: the red-figure pioneer, the kouros and kore, the archaic temple and its
orders and parts, the treasuries at Delphi, bronze casting, and the lyric, elegiac and iambic poets to Ibycus.

Method: as B32–B35. Six research agents drafted five cards each, with a saved copy of every source and one
verbatim quote per marker; the quote verifier and the lint wrapper gated every patch, and with all 60 patches
of the run merged together `Q.sibling` fired on none. Every draft was read by eye before it was written.

Checks:
- `greece-audit.js --range=gr-331:gr-360` finds nothing but three missing pictures (`gr-348`, `gr-352`,
  `gr-357`), one missing locator (`gr-338`, a building type) and seven `S.chip?` flags, every one an English BMCR
  review of a foreign-titled book. The real foreign sources carry their chips: French on `gr-336` (Lemerle),
  `gr-337` (Lechat), `gr-348` (des Courtils) and `gr-349` (Zimmer); Italian on `gr-342` (Giaccone); German on
  `gr-350` (Bitto).
- `check-citations --card` matches every checkable citation on all 30.
- `check-questions`, `check-docs`, `split-cards --check`, `test-card-plans` and `check-gloss-links --card` pass.
  `check-style` adds nothing to main's standing alarms; `check-cards --prefix=gr-` reports only the known
  `gr-598`/`gr-950` picture.
- All 200 distinct citation URLs answer 200 when re-curled. Estrin's dissertation (`gr-336`) answers a bot
  check (202) at its item page, so the card cites the PDF, which answers 200.

**Date lines:**
- **Rows that were not dates went to the prose:** every height ("Height 1.18 m", "1.94 m", "1.65 m"), plan and
  footprint (`gr-342` – `gr-344`), "Canon 9 melic poets", "Edition 9 books", "Exile 15 years", "Corpus c. 1,400
  elegiac lines", "Edition 5 books", "Wandered 67 years", "Poem c. 800 verses" and their like.
- **Rows that dated other buildings:** `gr-338` had four rows each dating a different temple and `gr-339`
  ended on the Parthenon and Vitruvius; each line now dates its own subject.
- **Unsourced or invented years removed:**
  - `gr-331` "Active c. 530 – 515 BCE"; the line dates three of the painter's vases.
  - `gr-341` (the peripteral plan) and `gr-349` (lost-wax casting): their sources give only centuries, so
    both lines are empty and the prose says the centuries.
  - `gr-345`'s "c. 700 – 601 BCE" and unsourced 413 BCE.
  - `gr-347`'s Temple C dates were the building's; Marconi, by Barletta's review, dates the metopes
    c. 550 – 530 BCE.
  - `gr-348`'s "c. 550 – 500 BCE" was built from a source's "second half of the 6th century"; the line now
    holds the excavators' Old Smyrna date and the prose gives both views.
  - Estimated life dates on the poets: every remaining row is a source's own date and says whose
    ("Suda's date", "Suda's floruit", "Eusebius", "Pittacus rules").
- `gr-342`'s superseded "c. 650 BCE" stays in the prose only.

**Corrected in the old cards:**
- **Ancient sources over the cap, modern under half:** most cards leaned on 1898–1917 handbooks and three or
  more chapters of one ancient author (Vitruvius three times on `gr-339`); each now meets the bar and the caps.
- **Wrong citations:** `gr-336` had two French sources; `gr-347` listed Gardner twice.
- **Wrong facts:** `gr-332`'s "Dipylon head about 3 m" (Ridgway calls it erroneous); `gr-344`'s footprint and
  marble; `gr-342`'s Polemo claim, which had no source; `gr-346`'s Aegina figure counts, not in the source it
  cited.
- **Dates in questions:** `gr-337`, `gr-348`, `gr-349` and `gr-350` each had one, now gone.
- **Scope:** `gr-338` gave up the Heraion's wooden columns (`gr-342`) and the Dreros altar (`gr-171`);
  `gr-332` no longer leads with Kroisos (`gr-336`) and `gr-333` not with the Peplos Kore (`gr-335`); `gr-335`
  dropped its Moschophoros comparison (`gr-337`'s ground).

**Read by eye, and changed in review:**
- `gr-331` and `gr-328` had the same why-answer (Psiax and the Amasis Painter's outline women, from Neils's
  review of Robertson). `gr-331` now asks why the white ground mattered for outline drawing, and Neils left it.
- `gr-341` and `gr-338` shared a question and a sentence on mould-made roof tiles (Patay-Horváth's review of
  Wilson Jones). `gr-341` now asks about the later, shorter plans of Olympia and the Parthenon.
- `gr-356` and `gr-355` both said Pittacus gave Mytilene back its independence; `gr-356` now says only that
  the citizens gave him sole power to end the strife.
- `gr-357`, `gr-358` and `gr-360` wrote unspaced year ranges in prose; `gr-358`'s "Born (Suda)" became
  "Suda's date" and `gr-357`'s "Flourished" "Suda's floruit", since the Suda's word can mean either.
- `gr-333` and `gr-340` wrote numbers as words ("seventeen", "twenty-four"); they are figures.

**Pictures.**
- 27 of the 30 cards carry one, each with a description, a visual alt and an author-and-licence credit.
- **New or replaced:**
  - `gr-335`: an 1887 watercolour plate with a printed caption → a photograph of the Peplos Kore.
  - `gr-339`: a labelled diagram → the first temple of Hera at Poseidonia.
  - `gr-340`: Vitruvius's engraved Ionic order → an archaic Ionic capital from Naxos.
  - `gr-342`: an 1878 plate whose caption named its source → the Heraion from the east.
  - `gr-344`: a 1910 photograph with printed captions → the giants' battle on the north frieze.
  - `gr-345`: a 1910 view with printed captions → the rebuilt Athenian treasury.
  - `gr-346`: the Classical Olympia pediment → the Archaic west pediment of Aegina.
  - `gr-349`: a casting mould photographed with its museum signs → the Piraeus Apollo.
- **Dropped:** `gr-348`'s Aeolic capital, photographed with its museum label (the only other free picture is a
  drawing with printed words); `gr-352`'s revellers, which show nothing of iambus.
- **Kept with new captions and credits:** 19 cards. `gr-341` keeps an 1849 dictionary plan, since the subject
  is a plan; `gr-360` keeps Schwemminger's 19th-century painting, described as an imagined legend.
- **Refused:** the Siphnian east pediment and the Alcmaeonid torsos at Delphi, each with a label in frame; a
  drawing of the Neandria capital with its title lettered on it.

**Locators.** Fetched through `add-locators.js`: `gr-343` Temple of Artemis at Corfu, `gr-344` Siphnian
Treasury and `gr-345` (at Delphi). `gr-342` keeps its Olympia locator.

**Chronology.** The "Archaic art, verse and thought" section takes rows for every date the 30 cards print, with
pins for the 28 that print a year.

**Glossary.** Candidates are added to the backlog (Gorgon, Pittacus, Terpander and others), with the wrong
auto-links stopped.

### B39–B42 — `gr-361`–`gr-400`, later lyric, the Presocratics and the Persian Wars to Marathon's eve (2026-10-03)

Forty cards: B39 and B40, which finish `gr-archaic-culture`, and B41 and B42, the first twenty of
`gr-persian-wars`. Eight research agents drafted five cards each; the quote verifier and the lint wrapper gated
every patch, and with all 100 patches of the run merged together `Q.sibling` fired on none. Every draft was read
by eye before it was written. `gr-361`–`gr-385` were pushed first as a checkpoint; this entry covers all forty.

Checks:
- `greece-audit.js --range=gr-361:gr-400` finds nothing but seven missing pictures (`gr-362`, `gr-364`,
  `gr-366`, `gr-369`, `gr-373`, `gr-383` and `gr-393`), the Royal Road's missing locator (a
  route, not a place) and `S.chip?` flags on English reviews of foreign-titled books.
- `check-citations --card` matches every checkable citation on all forty. `check-questions`, `check-docs`,
  `split-cards --check`, `test-card-plans` and `check-gloss-links --card` pass; `check-style` adds nothing to
  main's standing alarms; `check-cards --prefix=gr-` reports only the known `gr-598`/`gr-950` picture.
- Every distinct citation URL answers 200 when re-curled. Encyclopaedia Iranica pages sometimes answer a bot
  challenge; each answered 200 on retry.

**Date lines:**
- **Every poet's and philosopher's row is a source's own date and says whose** ("Suda: born", "Prime
  (Diogenes)", "Prime (Clement)", "Suda's date"). Estimated life dates are gone: Phrynichus's "c. 540" and
  "c. 470" (an editor's note) stay in prose only, and Aesop (`gr-365`), a semi-legendary figure, has an empty
  line although one source cites ancient dates for him.
- **Lines with only centuries are empty:** `gr-363` symposium, `gr-366` the Presocratics, `gr-389` and `gr-390`
  (institutions, `undatable`).
- **Rows that were not dates went to the prose:** "Strength 10,000, per Herodotus", "Land force 1,700,000",
  "Provinces 20", "Stations 111", "Ionian fleet 353 triremes", "Fine 1,000 drachmas", "Army 700,000",
  "At Sparta offered 50 talents", "Lands claimed 23", "30 years less one", "Members 4", "Works 2, both lost",
  "Book 1, in 3 discourses" and their like.
- **Disputed dates are two rows:** Sardis taken 547 BCE / 546 BCE (`gr-383`), Sardis burned 498 / 499 BCE
  (`gr-395`), Lade 494 / 495 BCE (`gr-396`), Darius's heralds 491 / 493/492 BCE (`gr-400`), Pythagoras's
  prime by Diogenes and by Clement (`gr-371`), Ibycus by the Suda and by Eusebius (`gr-360`, B38).
- **The Ionian Revolt** is 499 BCE to its crushing in 493 BCE, with Miletus taken in 494 BCE (`gr-394`); the
  chronology row keeps 499 – 494 BCE for the cities' revolt and adds the 493 BCE settlement, so `gr-199` and
  `gr-200` still agree with it.
- **`gr-384` dates Harpagus's conquest c. 540 BCE** after Dandamayev's Iranica entry; the old card's c. 545 BCE
  had no source. `gr-359` had Anacreon leave Teos "in 545 BCE" after Smyth's handbook of 1900; to keep the two
  cards from contradicting each other it now gives no year.
- Two of Hicks's Olympiad conversions differ by a year between his notes (the 60th as 540 – 536 BCE for
  Pythagoras, 540 – 537 BCE for Xenophanes; the 84th as 444 – 440 BCE for Melissus, 444 – 441 BCE for
  Empedocles). Each card prints its own source's figure and the chronology says so.

**Corrected in the old cards:**
- **No modern scholarship, or too much of one ancient author:** the poet cards leaned on Smyth and Murray;
  the Persian cards on four or five Herodotus chapters each. Every card now meets the bar, the caps and the
  modern half.
- **Wrong citations:** the BMCR misprints "Simplico" and "Vladmir" are corrected in the citations; `gr-379`'s
  Suda translator is William Hutton, as the Suda On Line credits him.
- **Other cards' ground given back:** `gr-367` dropped Thales's Teos council (`gr-200`'s question); `gr-370`'s main
  question was nearly `gr-199`'s, and it dropped the fall of Miletus (`gr-397`, `gr-398`); `gr-368` dropped
  Herodotus laughing at the mapmakers (`gr-379`); `gr-361` dropped a palinode why that repeated `gr-943`;
  `gr-388` dropped Aristagoras's map (`gr-392`). `gr-365`'s Wojciechowski source no longer answers and went,
  with the one claim it carried.
- Two old questions on `gr-371` – `gr-375` carried a year or opened on a pronoun; both are rewritten.

**Read by eye, and changed in review:**
- `gr-373`'s why on Xenophanes mocking Pythagoras and the puppy repeated `gr-371`'s question; it now asks
  about his honey-and-figs fragment.
- `gr-306` (B32–B35) had a why on the Athenian envoys at Sardis giving earth and water, which is `gr-400`'s
  ground. It now asks how the rising against Cleomenes may have shaped ostracism and the fleet.
- `gr-361`'s first why ended on an unmarked claim; it now carries its marker.
- `gr-376` and `gr-377` repeated the same marker in a row ("[8][8]"); runs are de-duplicated.
- `gr-394`'s opening sentence and line were reshaped so the revolt's end in 493 BCE does not contradict the
  494 BCE that `gr-199` and `gr-200` give the fall of Miletus.
- `gr-387`'s "In use 550 – 330 BCE" became "Achaemenid era" (the institution outlived the empire) and
  `gr-388`'s "Built up" became "Under Darius I".
- Number-words and unspaced year ranges were put in house style throughout.

**Pictures.**
- 33 of the 40 carry one, each with a description, a visual alt and an author-and-licence credit.
- **New or replaced:** `gr-372` (a labelled 1492 woodcut → Bronnikov's imagined Pythagoreans of 1869),
  `gr-384` (none → a satrap's coin struck at Phocaea), `gr-386` (`gr-381`'s Behistun relief → Darius's tomb at
  Naqsh-e Rustam), `gr-391` – `gr-400` given descriptions of what they show.
- **Dropped:** `gr-362`'s modern plaque of the Thermopylae epitaph (`gr-443`'s subject); `gr-366`'s Derveni
  papyrus case, photographed with its museum cards; `gr-373`'s engraving with the name lettered on it;
  `gr-393`'s Temple of Artemis at Sardis, which shows nothing of Histiaeus.
- **Kept with new captions:** the rest, each dated where it is a later artwork (`gr-376`'s Escorial fresco of
  1588 – 1595, `gr-379`'s 1879 reconstruction of Hecataeus's map, `gr-360`'s 19th-century painting).
- **Refused:** a modern bust of Cleisthenes (B33); the Myson amphora of Croesus on the pyre, already `gr-226`'s;
  the front view of Darius's tomb, already `wh-301`'s.

**Locators.** None new: the forty are people, works, institutions and events, and `gr-396` keeps Lade.
`gr-388` the Royal Road is a route and has none.

**Chronology.** The "Archaic art, verse and thought" table is finished, and a new "Persian Wars" section holds
the rows for every date the twenty Persian cards print, with pins for every card that prints a year. The Cyrus,
Darius and Ionian Revolt rows of "Events and reigns" are confirmed.

**Glossary.** Candidates are added to the backlog (Apollodorus the chronographer, Diogenes Laertius,
Artaphernes and others). Three glossary faults were fixed in the same PR: the alias `Milesians` is gone from
`Milesian_school` (the bare word now opens `Miletus`); `Acragas` now names its founders, Aristonous and Pystilus,
from Thucydides 6.4, which is added to its sources; and `gr-188`'s Thrasybulus of Miletus is wrapped in
`<span class="ans-term">` so it no longer opens the Athenian democrat.

### B43–B45 — `gr-401`–`gr-430`, Marathon to Salamis (2026-10-03)

Thirty cards of `gr-persian-wars`: the expedition of 490 BCE and Marathon, Themistocles and the fleet, Aristides,
Xerxes and his preparations, the Greek alliance, Thermopylae, Artemisium, the evacuation and sack of Athens and
Salamis. **First, B32–B42 was checked:** `greece-audit.js --range=gr-301:gr-400 --summary` shows only the known
leftovers (17 `I.none`, `L.missing` on `gr-338` and `gr-388`, and `S.chip?` flags on English reviews).

Method: as B39–B42. Six research agents drafted five cards each, with a saved copy of every source and one verbatim
quote per marker; the quote verifier and the lint wrapper gated every patch, and with every patch of the run merged
together `Q.sibling` fired on none. Every draft was read by eye before it was written.

Checks:
- `greece-audit.js --range=gr-401:gr-430` finds nothing but missing pictures and `S.chip?` flags on English BMCR
  reviews of foreign-titled books (`gr-406`, `gr-412`, `gr-413`, `gr-418`, `gr-429`).
- `check-citations --card` matches every checkable citation on all 30, the three Laurion chapters (`gr-411`)
  against their Crossref records.
- `check-questions`, `check-docs`, `split-cards --check`, `test-card-plans` and `check-gloss-links --card` pass;
  `check-style` adds nothing to main's standing alarms. Every citation URL answers 200 when re-curled.

**Date lines:**
- **Rows that were not dates went to the prose:** "Fleet 600 triremes", "Siege of Eretria 6 days", "At Delos 300
  talents of frankincense", "Persian dead about 6,400", "Athenian dead 192", "Charge 8 stades", "Force 10,000",
  "Spartans 300", "Fine 50 talents", the fleet counts at Artemisium and Salamis, Troezen's 2 obols and their like.
- **A disputed day is not a second row** when both readings fall in one year: Marathon (mid-August or
  mid-September 490 BCE), Thermopylae (12 – 14 August or September 480 BCE) and Salamis (late September) give the
  year, and the prose or a why gives the dispute.
- **Disputed years are two rows:** the wooden wall oracle (481 or spring 480 BCE, `gr-420`) and the Troezen stone
  (c. 300 BCE, or the 3rd century BCE, `gr-428`).
- **Rows dating other subjects or estimates removed:** `gr-406`'s "Browning's poem 1879" and "First marathon
  1896" (the prose keeps both); Themistocles' and Miltiades' birth years (estimates; `gr-409` keeps "about 525 BCE"
  in prose); Xerxes' birth (an estimate); `gr-405`'s "504" for the reform of the generals, which the
  *Constitution of the Athenians* gives only as the archonship of Hermocreon; `gr-428`'s find and publication
  years, whose only source (a BCH article on persee.fr) cannot be read.
- `gr-418` dates Athens' break with Sparta 463 – 461 BCE (Loomis, citing Thucydides 1.102.4); `gr-455` and
  `gr-463` say c. 462 BCE, which falls inside it, and are settled when their batch comes.
- `gr-423` dates Leonidas's reign c. 490 – 480 BCE after the Suda On Line's editors; Livius's 488 – 480 BCE is noted
  in the chronology, and the old card's unsourced figures are gone.

**Corrected in the old cards:**
- **No modern scholarship:** every one of the 30 cited only ancient texts, most below the bar. Each now meets the
  bar, the caps and the modern half, much of it from the open *Marathon – 2,500 Years* (each chapter's author
  counted separately), Encyclopaedia Iranica, Livius, Kulesza's *Sparta* and BMCR.
- **Wrong facts:** `gr-423`'s second question gave Leonidas the "fight in the shade" line, which Herodotus (7.226)
  gives to Dieneces; it is now a why. `gr-430` cited a Perseus page of the *Persians* that does not carry the
  "thousand ships" line; the figure is now cited through Tuplin.
- **Other cards' ground given back:** `gr-401` gave up the siege of Eretria and the battle; `gr-403` the burial
  and the Spartan delay (`gr-406`, `gr-407`); `gr-409` the oracle, the decree and the wall (`gr-420`, `gr-428`,
  `gr-444`); `gr-410` the 10 drachmas and Maroneia (`gr-411`); `gr-411` Nicias, Decelea and the slag (`gr-318`);
  `gr-418` the meetings of 481 BCE (`gr-419`) and the Serpent Column couplet (`gr-438`); `gr-419` the whole of 480
  BCE; `gr-420` the snake and honey cake (`gr-427`); `gr-422` the epitaphs (`gr-443`); `gr-424` Brennus's Gauls.
- **Questions that copied other cards:** `gr-405`'s third (the Painted Stoa, `gr-515`), `gr-418`'s first (the
  medisers' oath, `gr-442`), `gr-420`'s first (Aristonice, close to `gr-979`).

**Read by eye, and changed in review:**
- `gr-410`'s first why (Athenian memory merging several assemblies, from Steinbock's review of Blösel) repeated
  `gr-420`'s third; it now asks why old-fashioned Athenians accepted the plan.
- `gr-417`'s first why (Persia alarmed only by the new Athenian fleet, from Potter's review of Wallinga) repeated
  `gr-410`'s second; it now asks why 10 years passed between Marathon and the invasion, and Potter gave way to Rous.
- `gr-404` wrote "Pheidias"; the house form is Phidias.

**Pictures and locators:** `gr-407` the Soros (← Marathon tumuli) and `gr-416` the Athos canal (← Xerxes Canal) now
carry locators.

**Pictures.** 29 of the 30 carry one, each with a description of what is shown, a visual alt and an
author-and-licence credit; the old credits read "Photograph by X, via Wikimedia Commons (licence)", several
licences were wrong (`gr-434` said CC0 for a CC BY-SA 2.0 file), and several descriptions named a museum number.
- **New or replaced:**
  - `gr-405`: a museum hall with visitors and a sign in frame → the reassembled Nike of Callimachus alone.
  - `gr-410`: a silver owl → the reconstructed trireme *Olympias*; the owl moved to `gr-411`, whose washery
    picture shows 4th-century works.
  - `gr-413`: a museum case of numbered sherds → a single ostrakon of Aristides son of Lysimachus.
  - `gr-416`: none → an Austro-Hungarian survey map marking the canal's traces across the isthmus.
  - `gr-417`: none → Persian soldiers in relief at Persepolis.
- **Kept with new captions and credits:** the rest. `gr-418` keeps a photograph of the Serpent Column (a different
  file from `gr-438`'s), since the column lists the League's members; `gr-430` keeps a modern diagram of the fleets
  drawn over an aerial photograph, described as such.
- **Refused:** the photograph of the strait of Salamis without the diagram, already the glossary's `Salamis`; a
  drawing of Datis and Callimachus with printed names; the Athos canal from a roadside with a site sign; a labelled
  simulation of the canal.
- **No picture:** `gr-431` Eurybiades, a man with no ancient likeness.

**Chronology.** A new section, "The Persian Wars, Marathon to Salamis", holds the rows for every date the 30 cards
print, with pins for every card that prints a year. The Marathon, Xerxes I, Thermopylae, Artemisium and Salamis rows
of "Events and reigns" are confirmed.

**Glossary.** Candidates are added to the backlog in `docs/greece-audit-2026-09.md`. Wrong auto-links stopped with
`<span class="ans-term">` or a hand-written key: `Malian` (opens Mali, `gr-422`, `gr-424`), `Thebes` (`gr-425`),
`Pausanias` the regent (`gr-418`, `gr-423`), `Hippocrates` father of Megacles (`gr-408`), `Aeschines` son of Nothon
(`gr-402`), the elder `Cimon` (`gr-404`), "Older Parthenon" (`gr-429`), and `gr-404`'s Salamis keyed to the battle.

### B46–B48 — `gr-431`–`gr-460`, Salamis's aftermath, the Sicilian war and the first Athenian Empire cards (2026-10-03)

Thirty cards: B46 and B47, which finish `gr-persian-wars` (Eurybiades and Artemisia to the idea of the barbarian),
and B48, the first ten of `gr-athenian-empire` (the Delian League to the revolt of Thasos).

Method: as B43–B45. Six research agents drafted five cards each, with a saved copy of every source and one verbatim
quote per marker; the verifier and the lint wrapper gated every patch, and with every patch merged `Q.sibling` fired
on none. Every draft was read by eye before it was written.

Checks:
- `greece-audit.js --range=gr-431:gr-460` finds nothing but `gr-431`'s missing picture and `S.chip?` flags on
  English work with foreign titles (`gr-435`'s English chapter in a German-titled volume, `gr-443` and `gr-448`'s
  BMCR reviews). The real foreign sources carry their chips: Italian on `gr-447` (Castiglioni).
- `check-citations --card` matches every checkable citation on all 30. `check-questions`, `check-docs`,
  `split-cards --check`, `test-card-plans` and `check-gloss-links --card` pass; `check-style` adds nothing to
  main's standing alarms. All 162 distinct citation URLs of `gr-431`–`gr-470` answer 200 when re-curled.

**Date lines:**
- **Rows that were not dates went to the prose:** fleet and army sizes at Mycale, Plataea and Himera, "Tegeans 16",
  "Tribute 460 talents", "Ships 200", "Talents 2,000", "Height 5.35 m" and their like.
- **Disputed years are two rows, saying whose:** Eion 476/475 or 477/476 BCE (`gr-456`), the Eurymedon 466 or
  470/469 BCE (`gr-458`), Thasos 465 or 464 BCE (`gr-460`), the Piraeus wall begun 493/492 BCE with Diodorus's 477
  BCE (`gr-445`). The chronology's Eurymedon row is widened to 470/469 – 466 BCE.
- **Lines without a year:** `gr-443` (a genre) and `gr-450` (an idea) are empty and `undatable`.
- **Estimated and unsourced years removed:** Herodotus's birth stays only as Gellius's 484 BCE, labelled; Cimon's old
  "c. 450" now rests on Blackman's 451/450 campaign; `gr-459`'s "c. 469" had no source and is Livius's 470 BCE.
- **Within one dispute:** Plataea's day (August or September 479 BCE) and Pausanias's death (about 471 BCE, with
  474 to 466 BCE also proposed) stay in prose.

**Corrected in the old cards:**
- **No modern scholarship:** all 30 cited only ancient texts, most below the bar and many over the ancient cap
  (Diodorus five times on `gr-446` and `gr-448`, Herodotus five times on `gr-447` and `gr-442`, six Aeschylus pages
  on `gr-441`, Thucydides cited as three separate sources on `gr-459`).
- **Wrong facts:** `gr-431` gave Eurybiades the "runners who start too soon" jibe, which in Herodotus is the
  Corinthian Adeimantus's (it is now a why); `gr-432` gave Artemisia I a stratagem of Artemisia II; `gr-435` said
  17 Tegeans fell where Herodotus and Plutarch say 16; `gr-438` gave the column a height of 5.7 m (5.35 m).
- **Other cards' ground given back:** `gr-436` dropped Plataea in detail and the erased couplet (`gr-435`, `gr-438`);
  `gr-441` the Strymon, the ship numbers and Phrynichus's fine; `gr-443` the Chalcidian chariot and the tripod
  names; `gr-449` the Marathon and Plataea tithes; `gr-450` the Delian League; `gr-452` the history of Delos;
  `gr-453` Lysicles and the Pericles "gilding" answer (`gr-479`); `gr-455` Ithome and jury pay.

**Read by eye, and changed in review:**
- `gr-440`'s second why (Pritchett's defence of Herodotus's travels) was the same debate as `gr-439`'s second
  from the other side; it now asks why he wrote in Ionic.
- `gr-436`'s first why and `gr-438`'s third both explained Constantine's moving the column; `gr-436` now asks only
  why Byzantium honoured Pausanias.
- `gr-457`'s first why (Athens calling the islanders medisers as a pretext) repeated `gr-442`'s; it now asks why a
  rocky island was worth keeping, from its grain harvest of 329 BCE.

**Pictures.** 29 of the 30 carry one, each with a description, a visual alt and an author-and-licence credit.
- **New or replaced:**
  - `gr-432`: none → Kaulbach's imagined Artemisia at Salamis, painted in 1868.
  - `gr-445`: a numbered plan → a tower of the rebuilt Piraeus sea wall.
  - `gr-451`: a 1912 map → Delos.
  - `gr-453`: a stone already on `wh-323` → the second stele of the tribute lists.
  - `gr-455`: a modern bust silhouetted at sunset → the south wall of the Acropolis, built from his spoils.
  - `gr-456`: herm heads in a case with a museum label → the site of the Persian fort at Eion from Amphipolis.
  - `gr-458`: the river's upper gorge → the Eurymedon on the plain near Aspendos.
  - `gr-464`: a sherd painted with inventory numbers → a clean ostrakon of Cimon from the Agora.
- **Kept with new captions and credits:** the rest; `gr-448` keeps a modern map of Sicily, `gr-443` a page of the
  Byzantine manuscript of the Greek Anthology.
- **Refused:** an engraving of the Serpent Column with printed captions; the snake's head photographed with its
  museum label; a modern bust of Cimon; a map of Sulla's siege for the Piraeus wall.
- **No picture:** `gr-431` Eurybiades.

**Locators.** Fetched through `add-locators.js`: `gr-444` (← Kerameikos) and `gr-445` (← Munichia).

**Chronology.** New sections "The Persian Wars, Salamis to the aftermath" and "The Athenian Empire" hold the rows for
every date the 30 cards print, with pins for every card that prints a year. The Plataea, Mycale, Delian League and
Eurymedon rows of "Events and reigns" are confirmed.

**Glossary.** Wrong auto-links stopped with `<span class="ans-term">`: `Hamilcar` (opened Hamilcar Barca, `gr-446` –
`gr-448`), `Hannibal` (`gr-448`), `Hippocrates` of Gela (`gr-447`), `Himera` the city (`gr-448`), `Pausanias` the
regent (`gr-435`, `gr-438`, `gr-442`, `gr-451`), `Thebes` (`gr-442`), `Democritus` of Naxos (`gr-459`), `Salamis`
the battle (`gr-458`).

### B49–B52 — `gr-461`–`gr-500`, Ithome to the Parthenon (2026-10-03)

Forty cards of `gr-athenian-empire`: the helot revolt and the break with Sparta, Ephialtes and the radical democracy
and its institutions, Pericles, the First Peloponnesian War and the Peace of Callias, the instruments of empire,
Piraeus, the fleet and its financing, and the Periclean buildings to the architects of the Parthenon.

Method: as B43–B48. Eight research agents drafted five cards each; the verifier and the lint wrapper gated every
patch, and with every patch of the run merged `Q.sibling` fired on none. Every draft was read by eye before it was
written.

Checks:
- `greece-audit.js --range=gr-461:gr-500` finds nothing but four cards without a picture (`gr-473` strategos,
  `gr-486` Athenian empire, `gr-491` trierarchy, `gr-493` the navy and the thetes) and `S.chip?`
  flags on English reviews of foreign-titled books. The real foreign sources carry their chips: French on `gr-461`
  (Lafond), `gr-467` (Payen), `gr-468`, `gr-474` (Guicharrousse) and `gr-498`; Italian on `gr-482`, `gr-483` and
  `gr-486` (Squillace); Spanish on `gr-469`; German on `gr-496` (Bauer).
- `check-citations --card` matches every checkable citation on all 40. `check-questions`, `check-docs`,
  `split-cards --check`, `test-card-plans` and `check-gloss-links --card` pass; `check-style` adds nothing to
  main's standing alarms. All 168 distinct citation URLs of `gr-461`–`gr-500` answer 200 when re-curled.

**Date lines:**
- **Rows that were not dates went to the prose:** "Dead over 20,000", "Houses left 5", "Hoplites 4,000", "Quorum
  6,000", "Jurors 6,000", "Rate 3 obols", "1 per cent", "Lasted 14 years", "7 cities", "10,000 drachmas", "Ships
  200", "Sheds 372", "Cost 700 – 1,000 talents" and their like; two values that carried words ("432 BCE, at
  Sparta", "507 – 506 BCE, Chalcis") were split into label and date.
- **Disputed years are two rows, saying whose:** the earthquake 464 or 469 BCE (`gr-462`); the helot war 464 or
  469/468 BCE to 455 or 458/457 BCE (`gr-461`); Tanagra and Oenophyta 457 or 458 BCE (`gr-476`, `gr-477`); the
  Egyptian expedition c. 460 – 454 or 465 – 457 BCE (`gr-478`); the Peace of Callias 449 BCE or an earlier peace
  about 465 BCE (`gr-480`); the revolt of Samos 440 – 439 or 441 – 439 BCE (`gr-485`); the Pnyx c. 500 or c. 460 BCE
  (`gr-469`); the Nike decree c. 450 or c. 438 BCE (`gr-500`); the Coinage Decree in three rows, mid-440s, 420s and
  c. 415 – 414 BCE (`gr-484`).
- **Lines without a year:** `gr-493` (an idea) is empty.
- **Estimated and unsourced years removed:** Pericles' "c. 495" birth (prose only); Ephialtes' "c. 461" death;
  Cimon's recall "c. 457"; the Long Walls' "c. 458"; Hippodamus's "c. 500 – 400" life span (the line now dates three
  of his cities); the trireme's "c. 700 BCE"; Coronea's unsourced "447". `gr-490`'s rows for Salamis and Arginusae
  dated battles rather than the ship and went; `gr-470` keeps the late prytany decree of c. 120 – 130 CE because
  the board's long life is part of its subject.

**Corrected in the old cards:**
- **No modern scholarship:** all 40 cited only ancient texts, most below the bar; Aristotle's *Constitution* was
  cited up to five times on one card, Plutarch four or five times on `gr-464` and `gr-465`, Pausanias five times on
  `gr-496`, Thucydides six times on `gr-481`, and Lambert as translator of four Attic Inscriptions Online pages on
  `gr-483`.
- **Wrong facts:** `gr-466` built a question on the *Constitution*'s story of Themistocles joining Ephialtes, which
  cannot be true since he had already been ostracised; `gr-479` said no surviving historian narrates the treasury's
  move (Diodorus and Plutarch both do); `gr-498` dated the frieze by the gables' 432 BCE.
- **Other cards' ground given back:** `gr-461` the earthquake and the dismissal; `gr-466` the zeugitai and jury pay;
  `gr-468` the Old Oligarch (`gr-518`); `gr-482` Chalcis's fetters (`gr-197`); `gr-483` the Thoudippos decree;
  `gr-487` the Eetioneia wall (`gr-445`); `gr-490` pay and the Mytilene race (`gr-491`, `gr-537`); `gr-495` Vitruvius
  (`gr-500`); `gr-499` the myths of the Lapiths (`gr-919`).
- **Questions that copied other cards:** `gr-467`'s "first citizen" (close to `wh-324`), `gr-473`'s Amphipolis exile
  (`gr-522`), `gr-476`'s plot against the democracy (`gr-488`), `gr-481`'s arbitration (`gr-528`), `gr-482`'s
  Chalcis settlers (`gr-197`), `gr-483`'s sixtieth (`gr-479`), `gr-500`'s Nike temple (`gr-504`).

**Read by eye, and changed in review:**
- `gr-462`'s second why rested on Herodotus's 300 Spartans killed at Stenyclerus, which is `gr-461`'s first question;
  it now asks only why historians think the damage lasted. `gr-462` also takes the house spelling Taenarum.
- `gr-470`'s third why asked whether the Arginusae trial was legal, which is `gr-575`'s ground; it now asks about the
  state tokens found round the Tholos.
- `gr-498` ran to 291 words and was cut to 284; number-words were put in figures on `gr-475`, `gr-477`, `gr-478`,
  `gr-482` and `gr-485`.

**Pictures.** 35 of the 40 carry one, each with a description, a visual alt and an author-and-licence credit.
- **New or replaced:**
  - `gr-466`: a kleroterion already on `wh-318` → the summit of the Areopagus.
  - `gr-471`: none → a juror's bronze ticket.
  - `gr-478`: Memphis ruins already on `eg-070` → the Erechtheid casualty list naming the dead in Egypt (from
    `gr-473`).
  - `gr-485`: a view of the modern town → the ancient walls of Samos.
  - `gr-489`: none → a street of the Piraeus grid.
  - `gr-490`: the Lenormant relief already on `wh-317` → a model of a 5th-century trireme.
- **Kept with new captions and credits:** the rest; `gr-488` keeps towers of the rebuilt Piraeus circuit, described
  as such, since almost nothing of the Long Walls stands.
- **Refused:** a 19th-century photograph of Memphis with a printed caption; an engraving of Piraeus and the Long
  Walls with a printed caption; a map of Sulla's siege; colossal pharaonic statues at Memphis, which show nothing of
  the expedition.
- **No picture:** `gr-473`, `gr-486`, `gr-491`, `gr-493`, institutions and an idea with no fitting free image.

**Locators.** Fetched through `add-locators.js`: `gr-415` (← Abydos), `gr-488` (← Kallithea, on the walls' line)
and `gr-495` (← Parthenon). The battle and island cards keep theirs.

**Chronology.** The "Athenian Empire, to the Parthenon" section holds the rows for every date the 50 cards of
B48–B52 print, with pins for every card that prints a year.

### B53–B55 — `gr-501`–`gr-530`, the end of the Athenian Empire and the outbreak of the Peloponnesian War (2026-10-04)

Thirty cards: B53 and B54, which finish `gr-athenian-empire` (the Propylaea to the Kleinias decree: the rest of the
Periclean Acropolis, the Agora and its buildings, metics, slaves and the public finances), and B55, the first ten of
`gr-peloponnesian-war` (the overview, Thucydides, the causes and the crises of 435 – 431 BCE, the Archidamian War and
its king). **First, B43–B52 was checked:** `greece-audit.js --range=gr-401:gr-500 --summary` shows only `I.none` on
`gr-431`, `gr-473`, `gr-486`, `gr-491` and `gr-493` and `S.chip?` flags on English reviews of foreign-titled books.

Method: as B43–B52. Six research agents drafted five cards each, with a saved copy of every source and one verbatim
quote per marker; the verifier and the lint wrapper gated every patch, and with every patch of the run merged
`Q.sibling` fired on none. Every draft was read by eye before it was written.

Checks:
- `greece-audit.js --range=gr-501:gr-530` finds nothing but missing pictures and locators (both the next commit's)
  and `S.chip?` flags on English BMCR reviews of foreign-titled books (`gr-501`, `gr-506`, `gr-529`). The real
  foreign sources carry their chips: German on `gr-511` (Vaucher), French on `gr-518`.
- `check-citations --card` matches every checkable citation on all 30. `check-questions`, `check-docs`,
  `split-cards --check`, `test-card-plans` and `check-gloss-links --card` pass; `check-style` adds nothing to
  main's standing alarms and loses two (`gr-505`'s spelled-out century). All 180 distinct citation URLs of
  `gr-501`–`gr-531` answer 200 when re-curled.

**Date lines:**
- **Rows that were not dates went to the prose:** "Completed in 5 years, per Plutarch", "Figures 6, one taken by
  Elgin", "Architects 3 by Plutarch, 1 by Strabo", "Raised by them 500 – 1,000 talents", "Black Sea corn c. 400,000
  bushels a year", "Paintings 4 subjects", "Ostraka 2 found in the agora", "War reserve 1,000 talents", "Length 27
  years", "Corinthian fleet 150 ships" and their like.
- **Every row dates the card's own subject.** `gr-509`'s draft dated Pericles' death, Lysicles' death and a play; it
  now dates her own life (with Lysicles 429 – 428/427 BCE, mocked on stage 425 BCE). `gr-516`'s old line dated the
  Painted Stoa, not the painter; `gr-520`'s a neighbouring reassessment.
- **Lines without a year:** `gr-510` metic, `gr-511` slavery (institutions), `gr-523` prophasis (a word, whose draft
  dated the war instead) and `gr-531` the Periclean strategy (a plan) are empty and `undatable`.
- **Disputed years are two rows, saying whose:** the Erechtheion begun 421 or 425/424 BCE (`gr-502`); the
  Hephaisteion 449 – 444 or 460 – 420 BCE (`gr-505`); the Lesche paintings before 467 or 458 – 447 BCE (`gr-516`);
  Thucydides son of Melesias ostracised 444/443 or 442 BCE (`gr-517`); the Old Oligarch 425 – 424 or 431 – 413 BCE
  (`gr-518`); Archidamus' death 427 or 426 BCE (`gr-530`). The Kleinias decree keeps one row (425/424 BCE): no
  reachable source gives the old 448/447 BCE, so the earlier dating stays in prose as "the early 440s or 430s BCE".
- **Unsourced and estimated years removed:** the Odeon's and the Telesterion's "c. 450 – 430 BCE" (no source gives
  them; the glossary entries carry the same ranges); the caryatids' carving years; Thucydides' "c. 460 – c. 400 BCE";
  the Stoa Poikile's "500 – 450 BCE" (from the Agora database, no longer cited); "Corn ships seen 480 BCE" (Herodotus
  gives no year).
- **Within one dispute:** the Nike temple pulled down 1686 CE (YSMA) or 1687 CE (the Acropolis Museum); Thucydides'
  banishment in 424 or 423 BCE; Epidamnus' war 435 BCE (Oldfather) against Lendering's 436 BCE.

**Corrected in the old cards:**
- **No modern scholarship:** almost all of the 30 cited only ancient texts, inscriptions or excavation database pages, most below the bar; Thucydides
  was cited as five to seven separate Perseus chapters on `gr-521` – `gr-525`, Plutarch twice for one chapter on
  `gr-506`, Vitruvius twice on `gr-503`, Xenophon's *Ways and Means* twice on `gr-510`, and three Lambert pages on
  `gr-504` and `gr-520`.
- **Wrong facts and citations:** `gr-509` named the *Menexenus* translator as Bury (Perseus gives Lamb); `gr-526`
  named Lambert and Osborne as translators of IG I³ 1179 (the page gives Robert Pitt); `gr-527` credited the
  *Acharnians* translation to O'Neill (it is anonymous); `gr-520` cited Thucydides 2.13 for a silence it cannot show;
  `gr-506` had Sulla burn the Odeon, which Vitruvius dates only to the Mithridatic war.
- **Other cards' ground given back:** `gr-502` the 406 BCE fire (`gr-317`) and Herodotus' olive shoot (`gr-429`);
  `gr-504` the decree's architect clause (`gr-500`); `gr-507` the Mysteries' secrecy and first-fruits (`gr-990`);
  `gr-508` the coffins and the empty bier (`gr-999`); `gr-511` the Old Oligarch (`gr-518`); `gr-512` the Herms
  scandal (`gr-554`) and Laurion (`gr-318`); `gr-513` the funeral oration and the Odeon's barley queue; `gr-514` the
  Tholos (`gr-470`) and the Painted Stoa; `gr-515` Polygnotus' unpaid work (`gr-516`) and the Stoics' name
  (`gr-838`, `gr-839`); `gr-517` Pericles' offer to pay for the works (`gr-494`); `gr-518` the ships and the slaves
  (`gr-493`, `gr-511`); `gr-519` the 6,000 talents and the iron reserve (`gr-494`, `gr-531`); `gr-520` Thoudippos'
  reassessment (`gr-453`); `gr-521` the night raid on Plataea and the surrender terms; `gr-522` the method statement
  of 1.22 (`gr-618`) and Eion (`gr-544`); `gr-523` the details of Potidaea and Megara (`gr-526`, `gr-527`).
- **Spellings:** Mnesicles, Callicrates, Agoracritus, Cecrops, Cimon and Callias (not the K- forms) in prose; the
  cited titles keep theirs.

**Read by eye, and changed in review:**
- `gr-510`'s third why (the silver-bowl lists, tithes or manumissions) was the same inscriptions as `gr-511`'s last
  sentence; it now asks why the metic class faded after the Classical age.
- `gr-508`'s second question read "Pericles told the widows in Pericles' funeral oration" with the answer in place.
- `gr-519` wrote Kallias; the house form is Callias.
- **Wrong auto-links**, stopped with a hand-written key, `<span class="ans-term">` or a rewording: the Athenian
  `Council` (opened a generic entry; now `Council_of_Five_Hundred` on `gr-505`, `gr-511`, `gr-512`, `gr-514`, `gr-518`
  – `gr-520`), `Sulla` (`gr-502`, `gr-506`, keyed to `Marius_and_Sulla`), "reconstruction" (opened the American
  Reconstruction era, `gr-515`), `Callicrates` (opened Callicrates of Leontium, `gr-504`), `Acharnians` (opened
  Acharnae, `gr-509`, `gr-517`, `gr-527`), "British Museum" (`gr-520`, `gr-526`), `Dyrrachium` (opened the battle,
  `gr-524`), `Republic` (`gr-510`), `Pausanias` the regent (`gr-528`), `Pylos` (keyed to the battle, `gr-529`),
  "an Italian study" (`gr-518`), every bare `Thucydides` on `gr-517`, the Tholos (`gr-514`).

Pictures and locators for these 30 follow in the next commit.

**Chronology.** The "Athenian Empire" section now covers B48–B54 and holds rows for `gr-501` – `gr-520`; a new
section, "The Peloponnesian War", holds `gr-521` onward, with pins for every card that prints a year. The
Peloponnesian War row of "Events and reigns" is confirmed.

### B56–B58 — `gr-531`–`gr-560`, from Pericles' war plan to the destruction in Sicily (2026-10-04)

Thirty cards of `gr-peloponnesian-war`, written in two commits: `gr-531`–`gr-556` first, then `gr-557`–`gr-560` with
the rest of this entry. Method as B53–B55: six research agents, a saved copy of every source with one verbatim quote
per marker, the verifier and the lint wrapper on every patch, `Q.sibling` checked with every patch merged, and every
draft read by eye before it was written.

Checks on `gr-531`–`gr-556`: `greece-audit.js` finds nothing but missing pictures and locators and `S.chip?` flags
on English BMCR reviews of foreign-titled books; `check-citations --card`, `check-gloss-links --card`,
`check-questions`, `split-cards --check` and `test-card-plans` pass; `check-style` adds nothing to main's standing
alarms; all 114 distinct citation URLs answer 200.

`gr-557`–`gr-560` pass the same checks, and their citation URLs answer 200 as well.

**Date lines:**
- **Rows that were not dates went to the prose:** "Athens had 300 galleys, 13,000 hoplites", "Its hoplites 3,000",
  "Dead 4,400 hoplites, 300 horse", "Trophies 9, per Plutarch", "Executed just over 1,000", "Garrison 400 Plataeans, 80
  Athenians", "Blockaded 72 days", "Athenian dead 600", "Term 50 years", "Oath-takers 17", "Term 100 years", "Relief
  pay 3 obols", "Promised pay 60 ships", "Harbour mouth c. 1.6 km", "On the march c. 40,000 men" and their like;
  values that carried words ("422 BCE, at Amphipolis", "425 BCE, to Cleon", "Saved 424 BCE, by a night") were split.
- **Every row dates the card's own subject:** on a person their own acts (Cleon's Mytilene decree, Brasidas saving
  Methone, Nicias taking Minoa); `gr-544` Eion lost its row for Thucydides' 20-year exile (`gr-522`'s).
- **Lines without a year:** `gr-531` (a plan) is empty and `undatable`; `gr-562` epiteichismos, a method, gave up a row
  dating Decelea, which is `gr-561`'s.
- **Disputed years:** Amphipolis founded 437/436 BCE (437 BCE and 438/437 BCE noted in the chronology); the treaty
  with Egesta 418/417 BCE (now favoured) or 458 BCE, two rows; Archidamus' accession (469 BCE, or 475 BCE in a why).
- **Wrong years corrected:** `gr-556` dated the siege of Syracuse from 415 BCE (the investment began with Epipolae
  in 414 BCE); `gr-553` dated Egesta's appeal 416 BCE (the sources say 415 BCE); `gr-551` had the second Melian sortie
  in the following summer (Thucydides puts it in the winter).
- **Estimates removed:** Alcibiades' "born c. 450" and Nicias' birth (both now "about" in prose only).

**Corrected in the old cards:**
- **No modern scholarship:** all 30 cited only single chapters of Thucydides (five to seven separate Perseus pages a
  card) with a little Plutarch and Diodorus; each is now built on Crawley's Thucydides as one source, the other
  ancient writers once each, and modern scholarship (BMCR, GRBS, Livius, Kulesza, Nudell, the Princeton Encyclopedia,
  Attic Inscriptions Online). Andocides, the main witness, was not cited on `gr-554` at all.
- **Wrong facts:** `gr-549` said relieving troops were fed by the city they came to (Thucydides 5.47 and the stone say
  the sending city), and named the wrong translators of IG I³ 83; `gr-540` had the generals burn Sphacteria's scrub
  (Thucydides 4.30: a soldier's accidental fire); `gr-558` gave the Great Harbour's mouth as a mile and a half (nearly
  a mile in Crawley); `gr-552` cited Thucydides 6.8 for events of 6.53 – 7.87.
- **Other cards' ground given back:** `gr-532` the later invasions (`gr-529`); `gr-534` the ravaging of the Megarid;
  `gr-535` Cleon's boast and Nicias calling it (`gr-546`); `gr-538` the Plataeans' oaths to Archidamus (`gr-530`);
  `gr-539` the 292 prisoners (`gr-540`) and Demosthenes' reasons for the headland (`gr-562`); `gr-540` Cleon's
  twenty days; `gr-541` the hero cult as a question (`gr-205`); `gr-542` the treaty clause (`gr-545`); `gr-544`
  Thucydides' command and exile (`gr-522`); `gr-545` the 27 years as one war (`gr-521`); `gr-550` the siege and the
  killings (`gr-551`); `gr-554` and `gr-555` Alcibiades' recall in detail (`gr-547`); `gr-556` Gylippus and
  Demosthenes; `gr-559` Pylos; `gr-560` Thucydides' verdict on the disaster (`gr-552`).

**Read by eye, and changed in review:**
- `gr-541`'s second why (how Thucydides knew his private thoughts) repeated `gr-547`'s; it now asks why Sparta sent
  him no reinforcements.
- `gr-544`'s second question and a sentence (the Persian capital in Europe; the League's first deed) were `gr-456`'s
  ground; the card now asks about the delta site and keeps the capture to one clause.
- `gr-536`'s second why ended on Lysicles killed in Caria, already `gr-520`'s third why; cut. `gr-539`'s second why
  ended on the shield set on the trophy, the card's own third question; cut.
- `gr-537`'s first question opened on "Its"; `gr-535` misread "after its reversal over 1,000 prisoners"; `gr-553`
  wrote Akragas (the house form is Acragas) and labelled a sack "Destroyed"; `gr-538` cites *Against Neaera* as
  [Demosthenes] 59.
- **Wrong auto-links** stopped with a hand-written key or `<span class="ans-term">`: `Demosthenes` (keyed to
  `Demosthenes_(general)` on `gr-539`, `gr-540`, `gr-556`, `gr-558` – `gr-560`), `Pylos` (to the battle),
  `Mantinea` (to the battle of 418 BCE on `gr-545`, `gr-549`), "alliance with Argos" (to `Argive_alliance`),
  `Thebes`, `Phyle` (opened the tribe), `Orchomenus` (the Boeotian city), `Aetolians` (the later League), `Olpae`
  (opened the jug), `Perdiccas`, `Heraclea`, `Himera`, `Antiphon` (the archon, not the orator), `Nicias` father of
  Hagnon, "cynicism" (opened the Cynics), "odes" (opened the Chinese *Classic of Poetry*), "Attic Stelai".
- **Open:** the glossary key `Siege_of_Syracuse` is Rome's siege of 212 BCE, so the surface "siege of Syracuse" would
  open it; no card in this batch links it, and the key wants a parenthetical.

Pictures and locators for `gr-531`–`gr-560` follow with the pictures commit.

**Chronology.** "The Peloponnesian War" section holds rows for every date the 30 cards print, with pins; the Peace of
Nicias and Sicilian Expedition rows of "Events and reigns" are confirmed.

**Pictures for `gr-501`–`gr-560`** (one commit after the text). 46 of the 60 carry one, each with a description of
what is shown, a visual alt and an author-and-licence credit; the old credits read "Photograph by X, via Wikimedia
Commons (licence)" and several descriptions named a museum. Every candidate was checked with `check-image-free.js`
and looked at on a contact sheet.
- **New or replaced:**
  - `gr-519`: none → the stone of the Callias decrees. `gr-520`: none → a fragment of the Kleinias decree.
  - `gr-523`: none → a page of the oldest manuscript of Thucydides (10th century CE).
  - `gr-524`: none → the Roman amphitheatre of Dyrrachium. `gr-525`: a relief map labelled in Russian → the bay of Sybota.
  - `gr-527`: an engraving with a banner lettered MEGARA → the fountain house of Megara.
  - `gr-528`: none → the acropolis of Sparta, where the Brazen House stood.
  - `gr-531`: none → an engraving of 1900 imagining Piraeus and the Long Walls.
  - `gr-533`: none → a painting of about 1652 – 1654 CE imagining a city struck by plague.
  - `gr-537`: none → the Pnyx. `gr-543`: none → the walls of Amphipolis.
  - `gr-540`: the Pylos shield above its museum label → the same shield photographed without one.
  - `gr-547`: none → the Capitoline head later labelled Alcibiades, described as an idealised head on a modern
    inscribed pillar. `gr-551`: none → Klima, below the site of ancient Melos.
  - `gr-552`: none → the Syracuse quarry, moved from `gr-560`, which now shows the river Asinaro itself.
  - `gr-555`: none → the Lenormant relief fragments, thought to show the Paralus. `gr-556`: none → Syracuse from
    Epipolae. `gr-558`: none → the Great Harbour of Syracuse.
- **Kept with new captions and credits:** the rest.
- **Refused:** a reconstruction drawing of Polygnotus' *Nekyia* with a printed title; book illustrations of
  Eurybiades with printed captions; Roman busts of Archidamus III (a different king) for `gr-530`; an invented
  engraved portrait of Nicias; stick insects of the genus *Brasidas*; the Plataea wall photograph already on
  `gr-435`; the Pnyx bema photographs already on `gr-805` and the glossary's `Democracy`; the Mycenaean tomb at
  Menidi for `gr-532` (the deme is not the tomb); a theatre of Argos for the Argive alliance.
- **No picture:** `gr-516`, `gr-529`, `gr-530`, `gr-532`, `gr-535`, `gr-538`, `gr-541`, `gr-544`–`gr-546`,
  `gr-549`, `gr-550`, `gr-557`, `gr-559`: men with no ancient likeness, treaties and texts, and places with nothing
  fitting free. The B43–B52 leftovers (`gr-431`, `gr-473`, `gr-486`, `gr-491`, `gr-493`) were searched again and
  stay without one: the candidates were captioned illustrations, a tribute-list stele already on `gr-483`, or a
  trireme model that its file calls a relief.

**Locators for `gr-501`–`gr-560`**, fetched through `add-locators.js`: `gr-501` (← Propylaea (Acropolis of Athens)),
`gr-502`, `gr-504`, `gr-506`, `gr-507`, `gr-514`, `gr-515`, `gr-524` (← Epidamnos), `gr-525` (← Syvota), `gr-526`,
`gr-532`, `gr-536`, `gr-539`, `gr-540`, `gr-542`, `gr-543`, `gr-544`, `gr-548` (← Battle of Mantinea (418 BC)),
`gr-553` (← Segesta), `gr-558` (← Ortygia) and `gr-560` (← Asinaro). `gr-505`'s article publishes no coordinate, so
the Hephaisteion has none yet.

### B59–B61 — `gr-561`–`gr-585`, the Decelean War to the amnesty of 403 (2026-10-04)

Twenty-five cards that finish `gr-peloponnesian-war`: the last phase and its strategy, Persia's satraps and treaties,
the coup of 411 and the fleet at Samos, the sea battles of 411 – 405 BCE, the trial of the generals, the fall of
Athens, the Thirty and the restoration. Method as before: five research agents, saved sources and verbatim quotes,
the verifier and the lint wrapper, `Q.sibling` with every patch merged, every draft read by eye.

Checks: `greece-audit.js --range=gr-561:gr-585` finds nothing but missing pictures (the next commit's), `gr-567`'s
locator, and `S.chip?` flags on English BMCR reviews of German-, French- and Italian-titled books and on the LSJ entry
for `gr-562` (all read and confirmed English). `check-citations --card`, `check-gloss-links --card`,
`check-questions`, `split-cards --check` and `test-card-plans` pass; `check-style` adds nothing to main's standing
alarms; every citation URL answers 200.

**Date lines:**
- **Rows that were not dates went to the prose:** "Fort at Decelea, c. 22 km from Athens", "Rejected 2 treaties",
  "Outside the wall c. 1.6 km", "Voted 400 councillors", "Lasted c. 4 months", "Members c. 5,000", "Ships c. 100",
  "Athenian ships 76", "Spartan ships 60", "Tithe 1 tenth", "Generals tried 8", "Executed 6", "Escaped 9 ships",
  "Spared 1 man", "Ships kept 12", "Members 30", "Roll of citizens 3,000", "Depth of line 50 shields", "Envoys sent 15"
  and their like; values that carried words ("Died at Miletus, 411 BCE", "Seized 403 BCE, with c. 70 men", "Pulled
  down to the music of flute-girls") were split.
- **Lines without a year:** `gr-562` epiteichismos (a method) is empty and `undatable`.
- **Disputed or two-source years:** the amnesty sworn 403 BCE, with Xenophon mentioning the oaths only after 401 BCE
  (two rows); Pharnabazus satrap from at least 413 BCE to 388/387 BCE; Amorges' capture 412 BCE (Lendering's order
  gives winter 412/411 BCE, in the chronology).
- **Wrong or unsourced years removed:** `gr-562`'s "Proposed 431 BCE" (the Corinthian speech is 432 BCE and no source
  on the card dated it); `gr-566`'s "Commissioner 412 BCE" and Lichas' death year (Thucydides gives none; the
  glossary's "d. 411 BCE" is unsourced and is now gone); `gr-564`'s "c." before an exact year; `gr-565`'s "Met Agesilaus 395 BCE"
  (winter 395/394 BCE).
- **Thrasybulus died in 389 BCE** on every source reached (Nudell, Brownson's note to Xenophon, the Princeton
  Encyclopedia); the glossary entry's 388 BCE now reads 389. The same pass took the unsourced "c. 450 – 430 BCE" off
  the `Odeon_of_Pericles` and `Telesterion` entries and set `Classical_period_(Greece)` to the house 480 – 323 BCE.

**Corrected in the old cards:**
- **No modern scholarship:** all 25 cited only ancient texts, Thucydides or Xenophon chapter by chapter; each now
  meets the bar and the modern half with Iranica, Kulesza, Nudell, BMCR, GRBS and Attic Inscriptions Online.
- **Wrong facts:** `gr-563` claimed a Spartan envoy said the war began over Amorges' revolt (Thucydides 8.54 does not
  say so); `gr-584` asserted without a source that depth counted for little uphill; `gr-580`'s old third why asserted
  Xenophon's reticence without a source; the Paralus, not the Salaminia, seized the oligarchs' envoys (Thucydides 8.86;
  Kulesza's "Salaminia" is a slip, not followed on `gr-570`).
- **Other cards' ground given back:** `gr-561` Decelea's effects (`gr-562`) and the harbour tax (`gr-453`); `gr-562`
  Demosthenes' reasons at Pylos (`gr-559`); `gr-563` Pharnabazus' embassy (`gr-565`); `gr-564` the garrisons thrown out
  (`gr-565`); `gr-565` Cyzicus (`gr-572`); `gr-566` Alcibiades' use of the quarrel (`gr-547`); `gr-567`–`gr-569` each
  keep their own regime; `gr-572` the cloak-and-timber consolation (`gr-565`); `gr-574` the trial (`gr-575`); `gr-576`
  the siege, terms and walls (`gr-578`–`gr-580`); `gr-578` the fear of Melian treatment (`gr-551`); `gr-579` the flute
  girls (`gr-580`); `gr-580` the strategy the walls served (`gr-488`); `gr-582` Theramenes' death and Munychia
  (`gr-581`, `gr-584`); `gr-583` the Samos oath (`gr-570`); `gr-585` the war and the herald (`gr-584`).

**Read by eye, and changed in review:**
- `gr-579`'s first why ended on Lysander's rivals fearing his wealth, the same point as `gr-576`'s second why; cut.
- `gr-562` gave up a line dating Decelea.
- **Wrong auto-links** stopped: `satrap` (keyed to `Satrapy`), `Cyrus` (opened Cyrus the Great; wrapped on `gr-561`,
  `gr-564`, `gr-565`, `gr-576`), `Phrynichus` (opened the tragic poet; `gr-563`, `gr-568`, `gr-573`), `Agis` (opened
  Agis IV), `Academy` (Plato's school), `Pausanias` the king, `Lycurgus` the orator, "public enemy" (the Roman term),
  `Pericles` the younger, `Thebes`, `Phyle`, `Prometheus` the Thessalian, "castle", `Salamis` (keyed to the battle) and
  `Sulla`.
- **Wikipedia links corrected** in `.claude/wiki-links.json` (marked `manual`): `gr-501` Propylon → Propylaea
  (Acropolis of Athens); `gr-567` Colonus (person) → Colonus (Attica); `gr-568` 400 (number) → Athenian coup of 411 BC;
  `gr-534` (Princeps, the Roman title) and `gr-578` (an index page) now carry none. The new title "Athenian coup of 411 BC" joins
  the 9 Wikipedia titles with "BC" that `check-style` already reports on main; it is the article's name, not prose.

**Chronology.** "The Peloponnesian War" section holds rows for every date the 65 cards of the deck print, with pins;
the Peloponnesian War and Aegospotami rows of "Events and reigns" are confirmed.

### B62–B63 — `gr-586`–`gr-600`, the Classical period and tragedy from Thespis to Euripides (2026-10-04)

Fifteen cards that open `gr-classical-culture`: the period itself, tragedy as a form, the City Dionysia, the chorus,
Thespis, and the three tragedians with eight of their plays. Method as before: three research agents, saved
sources and verbatim quotes, the verifier and the lint wrapper with every patch merged, every draft read by eye.
B63 stops at `gr-600`; `gr-601`–`gr-605` are the next session's.

Checks: `greece-audit.js` over `gr-586`–`gr-600` finds only `S.chip?` flags on English BMCR reviews of German-titled
books and on the LSJ entry for `gr-589` (read and confirmed English). `check-citations --card`, `check-gloss-links
--card`, `check-questions`, `check-cards --prefix=gr-`, `split-cards --check`, `apply-wiki-links --check` and
`test-card-plans` pass; `check-style` adds nothing to main's standing alarms; every citation URL answers 200.

**Date lines:**
- **Lines without a year:** `gr-587` Greek tragedy (a genre) and `gr-589` the tragic chorus (an institution) are
  empty and `undatable`; so are `gr-596` *Oedipus Tyrannus* (no year recorded: the 430s BCE on one edition, the 420s
  BCE on another, both in prose) and `gr-598` *Ajax* (probably the 440s BCE, prose only).
- **Disputed years, two rows each said whose:** Thespis (the Parian Marble about 534 BCE, the Suda's Olympiad
  536/535 – 533/532 BCE); *Prometheus Bound* (460 – 450 BCE if Aeschylus wrote it, 440 – 430 BCE on a stylometric study
  that denies him the play); Euripides' birth (485 BCE on the Parian Marble, 480 BCE by the tradition).
- **Estimated life dates kept off the lines:** Aeschylus' birth (about 525/524 BCE) and Sophocles' (about 497 BCE)
  are in prose only.
- **Unsourced years left out:** Euripides' first victory in 441 BCE (no reachable source gives it); the unsourced
  "Sophocles' play c. 429 BCE" row came off the date lines of `gr-938` and `gr-939` (their prose still says 429 BCE,
  for their own batch to source).

**Corrected in the old cards:**
- **No modern scholarship, or too little:** the old cards leant on Aristotle and the play texts; each now meets the bar
  and the modern half with BMCR, GRBS, the Stanford Encyclopedia and Jebb's and Norwood's introductions.
- **Other cards' ground given back:** the actor count and Aristotle on the dithyramb to `gr-587` from `gr-591`; the
  chorus of 15 to `gr-589` (one clause on `gr-595`); the 468 BCE contest to `gr-595` from `gr-591`; the Samian
  generalship tied to *Antigone* used once, on `gr-597`; the *Medea* to `gr-601`; the myth of Oedipus to `gr-938`.

**Read by eye, and changed in review:**
- `gr-600` counted 6 surviving plays of Aeschylus against `gr-591` and `gr-593`'s 7 (the count turns on *Prometheus
  Bound*); reworded to a comparison both counts support. `gr-595`'s third question wrote "ten generals"; `gr-589`'s first
  wrote "twelve … fifteen"; set as figures (`gr-595`'s "a hundred plays" stays in words, which the audit would read as a
  date). `gr-597`'s line dropped "c." from a 2-year range.
- **Wrong auto-links** stopped with a hand-written key or `<span class="ans-term">`: the bold `Ajax` (keyed to
  `Ajax_(play)`), `Frogs` (keyed to `Frogs_(play)`), `Thebes` (to `Theban_hegemony` on `gr-586`, wrapped on the
  plays), `Lycurgus` the Athenian, `Archelaus` the king, `Paris` the Trojan, `Lydian`, and `Oedipus`, `Antigone`,
  `Agamemnon` and `Phoenician Women` on the play cards, and "Parian Marble" (the bare "Marble" opened the stone).
- **Wikipedia links corrected** in `.claude/wiki-links.json` (marked `manual`): `gr-597` Antigone → Antigone
  (Sophocles play); `gr-599` Philoctetes → Philoctetes (Sophocles play); `gr-589` none → Greek chorus.

**Chronology.** A new "Classical arts" section holds rows for every date the 15 cards print, with pins; the
Early Iron Age table's Classical period row is confirmed.

**Pictures for `gr-561`–`gr-600`** (with the text, in one commit). 26 of the 40 carry one, each with a description of
what is shown, a visual alt and an author-and-licence credit. Every candidate was checked with `check-image-free.js`
and looked at on a contact sheet.
- **New or replaced:**
  - `gr-568`: none → a tower at Eetioneia, where the Four Hundred built their fort. `gr-571`: none → the narrows of
    the Hellespont at Kilitbahir. `gr-572`: none → the ruins of Cyzicus. `gr-574`: none → the Arginusae islands on
    an 1890s map. `gr-577`: none → a coin of Aegospotami with its goat. `gr-584`: none → the hill of Munychia.
  - `gr-586`: none → the temple of Apollo at Bassae in a print of 1821 (the Kritios Boy was refused: it is
    `gr-644`'s picture). `gr-587`: none → the Pompeii mosaic of actors preparing. `gr-589`: none → a drawing of the
    Pronomos Vase. `gr-590`: none → the 14th-century relief of Thespis' cart from Florence.
  - `gr-591`: a labelled bust → the Berlin portrait of Aeschylus. `gr-592`: none → Python's vase of Orestes at Delphi.
    `gr-593`: none → Rubens's *Prometheus Bound*, dated and described as imagined. `gr-594`: none → Capaneus scaling the
    walls on a Campanian vase. `gr-595`: none → the Capitoline bust of Sophocles. `gr-596`: none → the Vatican cup of
    Oedipus and the Sphinx. `gr-597`: none → Lenepveu's drawing of Antigone. `gr-599`: none → the New York flask of
    Philoctetes on Lemnos.
  - **`gr-598`: Exekias' Ajax, also on `gr-950`, → an Etruscan vase of Ajax's death** (the A1 duplicate, resolved).
- **Kept with new captions and credits:** `gr-563`, `gr-564`, `gr-565`, `gr-580` (its licence corrected to CC0),
  `gr-583`, `gr-600`. `gr-588` moved from the Lysicrates monument (`gr-616`'s) to the choregic monument of
  Thrasyllus. Every image link was re-checked after the first pass hit Wikimedia's rate limit on full-size files:
  all of them are now 960-, 1280- or 1920-pixel thumbnails and answer 200.
- **Open:** `gr-589`'s drawing and `gr-605`'s photograph show the same Pronomos Vase (different files, one object);
  four more searches found no other picture of a tragic chorus that is free and unlabelled. The refiner of
  `gr-605` may prefer another vase.
- **Refused:** a book illustration of a mounted man in a crowd filed as Lysander (nothing on its page ties the
  rider to Lysander); an 1880 engraving for `gr-580` (the real Long Walls stay); a photo
  of the Orestes vase with its museum label; views of Dionysus' sanctuary with signboards.
- **No picture:** `gr-561`, `gr-562`, `gr-566`, `gr-567`, `gr-569`, `gr-570`, `gr-573`, `gr-575`, `gr-576`, `gr-578`,
  `gr-579`, `gr-581`, `gr-582`, `gr-585`: men with no ancient likeness, decrees, regimes and the places of 411 BCE
  with nothing fitting free.

**Locators for `gr-561`–`gr-600`**, fetched through `add-locators.js`: `gr-567` (← Colonus (Attica)), `gr-571`,
`gr-572`, `gr-574`, `gr-577` and `gr-584`, the last five as battles.

### B63–B65, and the first half of B66 — `gr-601`–`gr-630`, the plays of Euripides to the trial of Socrates (2026-10-15)

Thirty cards: the last five tragedies (*Medea*, *Bacchae*, *Trojan Women*, *Hippolytus*, the satyr play), Old Comedy and
Aristophanes with four of his plays, the theatre (the Theatre of Dionysus, the *theatron*, the *skene*, the mask, the
*choregos*), the historians' words (*historiē*, *ktēma es aei*) with Xenophon, the *Hellenica* and the *Anabasis*, the
sophists with three of them, and Antiphon, Socrates, the elenchus, the trial and the *Apology*. Method as before: one
research agent per five cards working to the same brief (`.claude/wh-refine/`, Greek addendum), every quote checked
against a saved copy of its source, every draft linted with all drafts merged, then read by eye here.

Checks: `greece-audit.js` over `gr-601`–`gr-630` finds only `S.chip?` on three English texts (the LSJ entry on
`gr-613`, and BMCR reviews of German-titled books on `gr-620` and `gr-624`) and `W.not-why` on question wording;
`check-questions`, `check-cards --prefix=gr-`, `split-cards --check` and `check-citations --card` pass; `check-style`
adds nothing to main's standing alarms; every citation URL (153 distinct) answers 200.

**Date lines:**
- **Empty and `undatable`:** `gr-613` (*theatron*), `gr-614` (*skene*), `gr-615` (the mask), `gr-617` (*historiē*),
  `gr-618` (*ktēma es aei*), `gr-622` (the sophist: a profession located only as "the later 5th century BCE"),
  `gr-628` (the elenchus).
- **Estimated life spans kept in prose only** ("about"): Xenophon (IEP 430 – 354 BCE; Lee about 427 and about 355),
  Protagoras (about 490 – 420 BCE on the Stanford and Internet encyclopedias), Gorgias (about 485 – 380 BCE; 483 – 375 BCE),
  Antiphon (born about 480 BCE) and Aristophanes (a birth between 460 and 444 BCE; the old "Lived c. 446" row had no source).
  The agents' first drafts of `gr-619`, `gr-623` and `gr-624` printed them as rows; they were taken off in review.
- **Two rows saying whose:** none new; `gr-612` prints the Suda's date for the collapse of the wooden benches (about 499 BCE)
  beside Lycurgus' term of office (338 – 326 BCE), which is not a building date.
- **Non-dates removed from lines:** counts ("Children 2", "Choregoi 5", "Plays surviving 11", "Books 7"), a cost, and rows
  naming an event of another card.

**Corrected in the old cards:**
- **Ancient-only citations:** most of the old lists were all Perseus pages of the play or of Aristotle; each card now meets the
  bar with at least half modern (BMCR, Stanford and Internet Encyclopedias, JHS, GRBS, Histos, *Greece & Rome*, Murray, Norwood,
  Haigh, Jebb and the Smith dictionaries). Perseus serves David Kovacs for the *Medea* pages the old card credited to Coleridge.
- **Unsourced claims dropped:** "four hundred years older", the Sicilian fleet's figures (`gr-603`); the Aristotle ties of
  `gr-602`; "a year before the surrender" and "the earliest sustained literary criticism" (`gr-610`); "never staged because it
  did badly" (`gr-608`); the vote tallies of `gr-629`; "the earliest orator" (`gr-626`); the claimed descent of English "history"
  from *historiē* (`gr-617`); the 1906 papyrus year (`gr-620`).
- **A tradition said as one:** the abolition of the liturgical *choregia* (`gr-616`: a debated 316 – 307 BCE, with no ancient
  writer saying why); the posthumous *Bacchae* (about 405 BCE); the trial and book-burning of Protagoras (probable legend,
  `gr-623`); Prodicus' atheism (`gr-625`).
- **Other cards' ground given back:** the *Hellenica*'s Cunaxa and the march to `gr-621`; the Thirty's amnesty to `gr-629`.

**Wrong auto-links** stopped with `<span class="ans-term">`: `Thebes` (`gr-602`, `gr-620`), `Lycurgus` the orator (`gr-612`),
`Cyrus` the younger (`gr-619`, `gr-621`), `marble` (`gr-612`), `Hippias` the sophist, `Genealogies` (`gr-617`), `censors`
(`gr-609`), `embassy` and `Concord` (`gr-626`), `horse` (`gr-630`).

**Chronology.** A new section, "Classical arts and thought, tragedy to Prodicus", holds a row for every date the 30 cards
print, with pins. The Events and reigns row for Socrates' execution (399 BCE) is confirmed by `gr-627` and `gr-629`.

### B66–B68 (to `gr-645`) — the Memorabilia and medicine, mathematics and atomism, the Severe Style (2026-10-15)

Fifteen cards: Xenophon's *Memorabilia*, Hippocrates, the Hippocratic Corpus and Oath, humoral theory, incommensurability,
Hippocrates of Chios, Anaxagoras, Democritus, Leucippus, atomism, Classical sculpture, the Severe Style, the Kritios Boy and
the Charioteer of Delphi. Method as for `gr-601`–`gr-630`.

Checks: `greece-audit.js` finds only `S.chip?` (English BMCR reviews of German-titled books on `gr-643` and `gr-644`) and
`W.not-why`; `check-questions`, `check-cards --prefix=gr-`, `split-cards --check`, `check-gloss-links` and `check-style`
add nothing; every citation URL (71 distinct) answers 200.

**Date lines:** empty and `undatable` for `gr-633`, `gr-635`, `gr-636` (the discovery of incommensurability is dated
from about 500 BCE to the 430s – 410s BCE by different scholars, prose only), `gr-637`, `gr-638`, `gr-640` and `gr-641`;
`gr-639` has two rows, Apollodorus 460 – 457 BCE and Thrasyllus 470/469 BCE, each saying whose; `gr-645` has the Polyzalos
and Hieron victories (478 or 474 BCE; 470 BCE). Estimated life spans of Hippocrates (the "c. 460 – 370" row), Anaxagoras
and Democritus are prose only.

**Corrected in the old cards:** the Hippocratic Corpus' "two dialects" (all Ionic) and unsourced 430 – 200 BCE range;
Galen as the maker of the fourfold scheme; "c. 400 BCE" for the Oath; "found 1896" and "c. 475 BCE" for the Charioteer;
the "conjecture of 1895" behind the Kritios Boy's name; the sun as a "stone" for Anaxagoras (Burnet and Diogenes have
red-hot iron); unsourced claims about the discovery of irrationals and the Hippocratic lunes.

**Wrong auto-links:** none new beyond the `ans-term` wraps of `compass` (`gr-637`), the Pythagorean theorem
(`gr-636`) and `Cyrus` (`gr-631`).

### B68–B70 (`gr-646`–`gr-675`) — sculptors and vase painters, the Corinthian War, Thebes' day (2026-10-15)

Thirty cards: the Riace bronzes, Myron and the Discobolus, Polykleitos and the Doryphoros, symmetria, contrapposto,
Euthymides, Euphronios and the white-ground lekythos; then the Spartan hegemony, the Corinthian War with its battles
(Nemea, Coronea, Cnidus), Conon, the King's Peace, Agesilaus II and the battle of Sardis, the seizure of the Cadmea,
the liberation of Thebes, the Second Athenian League, Epaminondas, Pelopidas and the Sacred Band, Leuctra, the Theban
hegemony, the liberation of Messenia, Megalopolis and the second battle of Mantinea. Method as before.

Checks: `greece-audit.js` finds only `S.chip?` / `W.not-why`; `check-questions`, `check-cards --prefix=gr-`,
`split-cards --check`, `check-gloss-links` and `check-style` add nothing to main's standing alarms (the BC-titled
Wikipedia articles `check-style` already reports are article names); every citation URL (119 distinct) answers 200.

**Date lines:** `gr-646` – `gr-648`, `gr-650` – `gr-655` are empty and `undatable` (every date for a statue or a vase style is
an estimate: Riace 460 – 430 BCE by style only, the Discobolus about 450 BCE, the Doryphoros 450 – 440 BCE); `gr-649` carries
the one pinned fact, Polykleitos' statues for Olympic victors of 452 BCE. The battles each carry one row; `gr-662` keeps the
387/386 BCE split (sworn at Sparta in 387, elsewhere in 386); `gr-674` gives Pausanias' 371 BCE and Diodorus' 368 BCE for
the founding of Megalopolis as two rows saying whose; `gr-663` and `gr-668` – `gr-669` carry event dates only.
Estimated life spans of Myron, Polykleitos, Euphronios, Euthymides, Epaminondas and Pelopidas are prose only.

**Corrected in the old cards:** the two-workshop claim for the Riace bronzes (a 2016 study excludes Athens and Corinth);
the Lancellotti Discobolus as a restored head (the British Museum copy is the one whose head does not belong);
"five" signed vases of Euthymides (four survive); "ten signed vases" of Euphronios (ten to twelve, by count);
Plutarch's dogs and nets set beside Xenophon's seven exiles for the liberation of Thebes; "eight years later"
for Conon's fleet (405 to 394 BCE is eleven); the founding of the Second Athenian League as 378 BCE (the decree is
378/7 BCE); and an unsourced "nine years" for the Corinthian War.

**Wrong auto-links** stopped with `<span class="ans-term">`: `Thebes` throughout `gr-656` – `gr-675`, `marble` copies
(`gr-642` – `gr-650`), `Pythagoras` of Rhegion (`gr-649`), `compass` (`gr-637`).

**Chronology.** A new section, "Classical arts and the Corinthian War to Mantinea", holds rows and pins; Leuctra (371 BCE)
in Events and reigns is confirmed by `gr-671`.

### B71–B73 (`gr-676`–`gr-700`) — Plato and Aristotle, the Cynics and the orators, Philip's Macedon (2026-10-15)

Twenty-five cards: the Social War, Plato, the Academy, the *Republic*, the theory of Forms, the *Symposium*'s ladder
of love, Aristotle, the Lyceum, the *Politics*, the *Nicomachean Ethics*, the *History of Animals*, Diogenes and
Cynicism, Isocrates, the Attic orators, Lysias, Demosthenes, the Philippics, Aeschines, Philip II, the Macedonian
phalanx, the sarissa, the Third Sacred War, Chaeronea and the League of Corinth. Method as before.

Checks: `greece-audit.js` finds only `S.chip?` (the English BMCR review of a German-titled book on `gr-686`) and
`W.not-why`; `check-questions`, `check-cards --prefix=gr-`, `split-cards --check`, `check-gloss-links` and `check-style`
add nothing to main's standing alarms; every citation URL answers 200 (Perseus answered 503 once on `Diod. 16.60`
and 200 on three retries).

**Date lines:** empty and `undatable` for `gr-679` – `gr-681`, `gr-685` and `gr-686` (works whose dates are estimates)
and `gr-688` (Cynicism, a school with no pinned start). The estimated life spans of Plato's tradition (`gr-677`
keeps the two-row device: born 428/427 BCE in the tradition, died 348/347 BCE on Hermippus), Demosthenes (born about
384 BCE, prose only; `gr-692` carries Chaeronea 338, the crown speech 330 and his death 322 BCE), Isocrates and Lysias
are otherwise pinned only where an ancient source or event fixes them (`gr-691`: his brother's death 404 and the
citizenship vote 403 BCE).

**Corrected in the old cards:** the Perseus *Symposium* text is Fowler's, not Lamb's (`gr-681`); the *Republic* is not
Plato's longest dialogue, the *Laws* is (`gr-679`); the "Alexandrian canon" of ten orators is stated as an assumption,
not a fact (`gr-690`); the sixteen-deep Macedonian phalanx belongs to Polybius 18.30, not Diodorus 16.3, and the
invented "c. 150 BCE" and "16 ranks" date-line rows are gone (`gr-696`); the unsourced "inherited seat" of the League
of Corinth (`gr-700`) and the "hinge" claim of the Third Sacred War (`gr-698`) were dropped; the Athenian Constitution's
authorship is hedged on `gr-684`; Diogenes' death on the day Alexander died is kept as one row naming Demetrius and the
prose calls it a modern historian's "invention" (`gr-687`).

**Wrong auto-links** stopped with `<span class="ans-term">`: `Sulla` (`gr-678`), `reconstruction` (`gr-680`), `concord`
(`gr-689`) and `hegemon` (the Chinese system, `gr-700`).

**Open, for the glossary pass:** `gr-692`'s card still maps to the key `Demosthenes_(general)` through its answer, so its
popup shows the Peloponnesian War general; its own key `Demosthenes_(orator)` has not been written. `gr-679`'s answer
`Republic` opens the generic state's key.

**Chronology.** A new section, "Fourth-century thinkers, orators and Macedon", holds rows and pins; the Events and reigns
rows for Philip II (359 – 336 BCE) and Chaeronea (338 BCE) are confirmed.

**Wikipedia links for `gr-601`–`gr-700`** corrected in `.claude/wiki-links.json` (marked `manual`): `gr-604` Hippolytus (play), `gr-608`
The Clouds (the resolver had Cloud), `gr-614` Skene (theatre), `gr-617` none (the resolver had a French film, Historié),
`gr-628` Socratic method, `gr-631` Memorabilia (Xenophon), `gr-636` Commensurability (mathematics), `gr-655` White-ground
technique, `gr-659` Battle of Coronea (394 BC), `gr-662` Peace of Antalcidas, `gr-664` Battle of Sardis (395 BC),
`gr-676` Social War (357–355 BC), `gr-678` Platonic Academy, `gr-683` Lyceum (classical), `gr-692` Demosthenes (the resolver
had the general). **Locators** fetched through `add-locators.js` for the battles, sites and cities among these cards.

**Pictures for `gr-601`–`gr-700`** (own commit). 64 of the 100 cards now carry one, each with a description of what is shown, a
visual alt and an author-and-licence credit; every `src` is a 960-, 1280- or 1920-pixel thumbnail on `thumb.wikimedia.org`
(the web client `cm2.py` did the searching, because the Commons action API refused the shared address; the wikitext head and
the licence categories were read for author and licence), every candidate was checked with `check-image-free.js` and looked at,
and every link answers 200.
- **New (11):** `gr-601` Medea in the Sun's chariot (an Italian bowl), `gr-603` Leighton's captive Andromache (painted about
  1886 – 1888, imagined), `gr-604` Hippolytus and Phaedra on a sarcophagus, `gr-611` the bird-chorus jug, `gr-614` the theatre
  at Priene, `gr-621` a manuscript of the *Anabasis*, `gr-630` the 895 CE manuscript of the *Apology*, `gr-633` a medieval page
  of the Hippocratic writings, `gr-642` the Doryphoros as the face of Classical sculpture, `gr-643` the bronze god from Cape
  Artemision, `gr-649` the Diadumenos.
- **Replaced (30):** among them `gr-602` a Pompeian fresco of Pentheus for a lekanis photographed with its museum tag,
  `gr-605` a satyr-play bowl for the Pronomos Vase that `gr-589` already shows (the open item of B62 – B63 is closed),
  `gr-607` the uncropped Uffizi herm for a cropped bust, `gr-632` a Roman herm for a mezzotint with a burned-in caption,
  `gr-634` the Oxyrhynchus papyrus of the Oath, `gr-644` the Kritios Boy (a standard thumbnail for a 900-pixel original),
  `gr-615` a Hellenistic terracotta actor holding a mask for a Roman mosaic, `gr-657` an Athenian memorial relief for a Diolkos
  picture whose description overclaimed.
- **Kept (19):** with the description and credit re-checked, `gr-612`, `gr-613`, `gr-616` (the Lysicrates monument is still
  the choregos' own), `gr-648`, `gr-650`, `gr-670`, `gr-671`, `gr-673`, `gr-678`, `gr-683`, `gr-692`, `gr-694` – `gr-699`
  and others.
- **Removed (15):** pictures that are labelled, cropped, under 960 pixels or of a different subject: the Delos Diadumenos and the
  Westmacott Athlete (museum labels, `gr-651`, `gr-652`), a ruin at Sparta (`gr-656`), a modern marina for Conon (`gr-661`), a
  Persepolis relief (`gr-662`), the Eurotas valley (`gr-663`), the Sardis acropolis crop (`gr-664`), the Electran Gate
  (`gr-665`), a 1910 engraving of Pelopidas (`gr-666`), a Messene gate and an 1881 engraving for Epaminondas and Pelopidas
  (`gr-668`, `gr-669`), a map with its own legend for the Theban hegemony (`gr-672`), Mausolus for the Social War (`gr-676`),
  a printed title page for the *Philippics* (`gr-693`), a road photograph with a printed site sign (`gr-700`).
- **No picture (21 + the removals):** men with no ancient likeness, treaties, concepts and wars. Four pictures that are later
  paintings or a bust of one man stay (`gr-629`, `gr-680`, `gr-681`, `gr-690`), as the earlier batches' later paintings did.

The new titles Battle of Coronea (394 BC), Battle of Sardis (395 BC) and Social War (357–355 BC) join the Wikipedia article names with "BC" that `check-style` already reports on main (they are the articles' names, not prose).

**Locators for `gr-601`–`gr-700`**, fetched through `add-locators.js`: the battles (`gr-658` – `gr-660`, `gr-664`, `gr-671`,
`gr-675`, `gr-699`, all as battles), `gr-612`, `gr-646`, `gr-665`, `gr-666`, `gr-674` and `gr-678`. `gr-673` was fetched on a later try; `gr-683`'s
coordinate (23.7435, 37.9741) was read from the `wgCoordinates` of the English Wikipedia article "Lyceum (classical)" itself
after the coordinate service refused the shared address five times, and written through `add-card.js`.

### B74–B76 (`gr-701`–`gr-730`) — Alexander the Great: the man, the army, the first campaigns, the Persian heartland (2026-10-22)

Thirty cards of `gr-alexander`: Alexander, Olympias, Philip's murder, the accession, the destruction of Thebes, the army,
the Companion cavalry, the pezhetairoi, Parmenion, the Hellespont, the Granicus, Miletus, Halicarnassus, the Gordian Knot,
Issus, Darius III, Tyre, Gaza, Memphis, Alexandria, the oracle of Ammon, Gaugamela, the surrender of Babylon, Susa,
Persepolis, its burning, the death of Darius, Bessus, Persian dress and proskynesis. Method as before (drafts by research
agents, every claim re-sourced from the page, every draft read and re-checked here). The Alexander cards are the
legend-prone ones, so each says whose account a tale rests on (Arrian, Plutarch, Curtius, Diodorus, Justin) and where
they part: the Granicus (axe or scimitar, the night crossing), Miletus (Arrian's 300 mercenaries spared, Diodorus' sale),
Halicarnassus (the drunken pair or the old Macedonians), Tyre (Diodorus' bridge, Arrian's ships), Gaza (two months or four),
Alexandria (barley and birds), Gaugamela (Arrian's Darius flees first, the Babylonian diary's troops desert him),
Persepolis (vengeance or a drinking party), Darius's death (Arrian's Nabarzanes and Barsaentes, Diodorus' Bessus).

Checks: `greece-audit.js` finds only `I.none` on the cards with no picture and `Q.sibling` on `gr-724` (47 % against `gr-386`,
both about Susa as a place); `check-questions`, `check-cards --prefix=gr-`, `split-cards --check`, `test-card-plans`,
`check-docs`, `apply-wiki-links --check` pass; `check-style` adds nothing to main's alarms (the "BC" titles of the Tyre and
Gaza articles are known); `check-citations --card` finds no mismatch on any of the 30; every cited URL answers 2xx
(Wikisource answered 429 on two links on `gr-727`, a rate limit, not a dead page).

**Date lines:** empty and `undatable` for `gr-730` (proskynesis: the greeting is far older than the attempt of 327 BCE,
which stays in the prose). No estimated life dates: `gr-702` drops the old "c. 375" birth and keeps the marriage (357 BCE)
and her death (316 BCE); `gr-701` keeps only the born-356 and reigned 336 – 323 BCE rows of the chronology table;
`gr-709` carries Philip's advance party (336 BCE) and the killing (330 BCE); `gr-728` carries Livius' reign of Artaxerxes V
(330 – 329 BCE). Months are left out where the sources part: Philip's murder (`gr-703`: summer or October), Parmenion's
death (`gr-709`: October or December), the Gordian Knot (`gr-714`: Penn's page says 333 BCE, its own Expedition article
334/3 BCE, Livius has Alexander join Parmenion in winter), Issus (`gr-715`: 5 or 6 November).

**Corrected in the old cards:** Diodorus' own cavalry figures add up to 5,100, not the 4,500 he states (`gr-706`); the old
`gr-709` and its glossary entry said Diodorus puts "the whole infantry" under Parmenion (he gives 24,000 of the 32,000);
the glossary entry for the pezhetairoi said 16 – 20 ranks deep, Livius says 8 – 16 before Philip and 20 under him
(`gr-708`); the Granicus card put Diodorus' figures in Arrian's mouth (`gr-711`); "greatest harbour of Ionia" had no source
(`gr-712`); the Gordian Knot card cited the Penn home page for a 2023 listing it does not carry (`gr-714`); "half the
empire" was never in Arrian's letters of Darius (`gr-716`); the Carthage evacuation of Tyre is Diodorus 17.46 against 17.41
(dropped, `gr-717`); Alexander did not sail up the Nile to Memphis, his ships did and he marched by Heliopolis (`gr-719`);
the old Alexandria card said Arrian found the barley story unworthy of belief, Chinnock's Arrian says "not unworthy of
belief" (`gr-720`); the oasis width of 8 km at Siwa had no cited page (`gr-721`); Diodorus' Book 17 translator was named
Oldfather by the Perseus boilerplate and is no longer named (`gr-706`, `gr-723`, `gr-724`); the Apadana's "72 columns, 25 m"
counted the porticoes, the excavators' figure is six rows of six columns about 19 m high (`gr-725`); Arrian says the
officers wounded Darius, not "stabbed" him, and the date is July 330 BCE (`gr-727`); Alexander left out the trousers,
sleeved garment and tiara (`gr-729`); "failed to impose" proskynesis is dropped, the Persians went on performing it
(`gr-730`). **Glossary entries redrafted:** `Alexander_the_Great`, `Olympias` (date 357 – 316 BCE), `Assassination_of_Philip_II`,
`Pezhetairoi`, `Parmenion`, `Darius_III`, `Death_of_Darius_III`, `Bessus`, `Persian_dress`, `Proskynesis`.

**Wrong auto-links** stopped with `<span class="ans-term">`: `Pausanias` (the travel writer, `gr-703`), `Thebes`, `Cleopatra`
(Cleopatra VII) and `Thermopylae` (`gr-704`, `gr-705`), `Lade` and `Mycale` (`gr-712`), `Arses` (opens Saguntum, `gr-716`),
`Menes` (the pharaoh, `gr-724`) and `midway` (`gr-729`).

**Answer terms kept:** `gr-719` is answered by Memphis although its plan line reads "Alexander in Egypt" (an earlier batch's
choice; the Egypt landing is its subject), and `gr-729` by Persian dress although its plan line reads "Alexander's
Persianising policy" (the policy is the last half of the background).

**Chronology.** A new section, "Alexander the Great, accession to the Persian heartland", holds rows and pins; the Events
and reigns rows for Alexander III (born 356, reigned 336 – 323 BCE) are confirmed, and rows for the three great battles and
Tyre and Gaza are added.

**Pictures for `gr-701`–`gr-730`** (applied with the text). Replaced (4): `gr-703`
the theatre site at Aigai for a Vergina tomb facade whose identification with Philip is uncertain, `gr-715` the whole Alexander
Mosaic for a crop of Alexander alone, `gr-722` a clean 17th-century painting (imagined) for a gallery photo of a framed
painting, `gr-726` Rochegrosse's imagined burning of Persepolis (1890) for a ruin photo that does not show the fire.
Reformatted to standard thumbnails with the subject kept (6): `gr-701`, `gr-702`, `gr-716`, `gr-724`, `gr-727` (which now says
"imagined") and `gr-728`. Kept (14): `gr-704`–`gr-706`, `gr-710`, `gr-711`, `gr-714`, `gr-717`, `gr-719`–`gr-721`, `gr-723`,
`gr-725`, `gr-729`, `gr-730`. Removed (4): `gr-707` (a 1920s copy-drawing of an uncertain unit), `gr-708` (a 507-pixel photo),
`gr-712` (a silted harbour with a later monument), `gr-713` (the Mausoleum, not the siege). No picture and none before
(`gr-709`, `gr-718`). `gr-716` is still a detail of the Issus mosaic (the only likeness of Darius) and `gr-728` shows the
citadel mound at Balkh.

**Locators:** none new; every battle, siege, city and site among these cards already carried one.

### B77–B79 (`gr-731`–`gr-760`) — Alexander's last campaigns and death, the first Successors (2026-10-22)

Thirty cards: the fall of Philotas, the murder of Parmenion, the killing of Cleitus, the Pages' Conspiracy, Callisthenes,
Sogdiana, Roxana, the Indian campaign, the Hydaspes, Porus, the Hyphasis, Gedrosia, Nearchus, the Susa weddings, the Opis
mutiny, Hephaestion, Alexander's death, Alexandria Eschate, the Alexander historians and Hellenisation (which close
`gr-alexander`), then the Diadochi, the Partition of Babylon, Perdiccas, Antipater, the Lamian War, Crannon, Calauria,
Eumenes, Triparadisus and Cassander (the first ten of `gr-successors`). Method as for B74 – B76. The sources are set against
each other wherever they part: the trial of Philotas (Plutarch's tapestry and torture, Arrian's javelins, Curtius' stoning),
the quarrel with Cleitus (Arrian's flattery of the Dioscuri, Justin's defence of Philip, Plutarch's Euripides), Hephaestion's honours
(Arrian: Ammon refused; Plutarch: hero honours; Diodorus: worship approved), the death (the Journals; the poison tale as Arrian
disbelieves it and Justin tells it; the Last Plans from Diodorus after Hieronymus), the bride at Susa (Arrian's Barsine, Plutarch's
and Diodorus' Stateira), Perdiccas' end (Diodorus' stabbing in the tent, Photius' summary of Arrian's engagement) and Demades'
killer (Antipater in Diodorus, Cassander in Photius).

Checks: `greece-audit.js` finds only `I.none` on cards with no picture; `check-questions`, `check-cards --prefix=gr-`,
`split-cards --check`, `test-card-plans`, `apply-wiki-links --check` pass; `check-style` adds nothing to main's alarms; every
cited URL answers 2xx; `check-citations --card` finds no mismatch.

**Date lines:** empty and `undatable` for `gr-749` and `gr-750` (a body of writing and a process). Estimated life dates dropped:
`gr-754` (Antipater's old "399 – 319" becomes "put in charge 334, died 319"), `gr-758` (Eumenes' "c. 362 – 316"), `gr-760`
(Cassander's "born c. 350"), `gr-746` (Hephaestion's birth) and the glossary dates of `Hephaestion`, `Eumenes_of_Cardia`,
`Cassander` and `Roxana`. A disputed date is two rows saying whose: `gr-759` (low chronology 320 BCE, high chronology 321 BCE,
after Anson 2003 and the review of Boiy); `gr-737` prints Roxana's death as "311 – 310 BCE" (Smith and Wheeler give 311, Lendering
311/310); `gr-758` prints Eumenes' death as "316 – 315 BCE" (the year Diodorus numbers, and a reviewer's January 315);
`gr-760` gives Cassander's murder of Alexander IV as 311 BCE (Diodorus) in the prose and 309 BCE (Wünsch) beside it. Months are
left out where the sources part: the Hyphasis (end of July, or September), Gedrosia (August to December), the voyage of Nearchus
(15 September, or October), the Hydaspes and Crannon (7 Metageitnion, converted to July or 5 September).

**Corrected in the old cards:** the plotters Dimnus and Cebalinus were put in Arrian's mouth, and the trial of Philotas now sets Plutarch,
Arrian and Curtius side by side (`gr-731`); "not tried at all" for Parmenion is Bury against Diodorus' condemnation by the army (`gr-732`); the quarrel with Cleitus now differs by source (Arrian's flatterers, Justin's Philip, Plutarch's songs and Euripides; `gr-733`); the Pages' Conspiracy now rests on Arrian's chain
(Epimenes, Eurylochus, Ptolemy) and not on a stoning Arrian only mentions (`gr-734`); Callisthenes is a "relative" of Aristotle, not
his nephew (Livius says nephew, Smith and Plutarch a more distant kinsman) (`gr-735`); the Roxana card's "the rites were the
local ones" was not in Arrian (`gr-737`); the Indian-campaign card described only the first year and now runs to the Hyphasis, the river
voyage and Gedrosia (`gr-738`); the Hydaspes card leaned on Diodorus' figures and a Plutarch-only distance (`gr-739`); Plutarch alone
has the kneeling elephant (`gr-740`); Hephaestion's pyre cost 10,000 talents (Arrian, Plutarch) or over 12,000 (Diodorus) (`gr-746`);
the old death card's "Arrian gives no such scene" of the succession was wrong, Arrian 7.26 reports it (`gr-747`); Arrian's preface
does not say he rejected whatever Ptolemy and Aristobulus omitted, so the card and its glossary entry no longer say so (`gr-749`); the
month Metageitnion and the Munychia garrison were wrongly sourced at Crannon (`gr-756`); Pausanias did not "see" the tomb of
Demosthenes, he places it in the enclosure (`gr-757`); the "forty years" and "c. 275" of the Diadochi card are gone (`gr-751`);
"administration, not sovereignty" at Babylon had no source (`gr-752`); Anson's high and low chronologies are named wherever
Perdiccas dies (`gr-753`, `gr-759`). **Glossary entries redrafted:** `Sogdiana`, `Roxana`, `Hephaestion`, `Alexandria_Eschate`,
`Alexander_historians`, `Diadochi`, `Eumenes_of_Cardia`, `Cassander`.

**Wrong auto-links** stopped with `<span class="ans-term">`: `Thebes`, `Cleopatra` and `Parian Marble` (`gr-753`), `Antipater` (the page,
`gr-734`), `Hydaspes` and `Meroes` (`gr-740`), `Media` (the satrapy, which opens the Medes; `gr-732`, `gr-752`, `gr-759`), `Heracles`
(Barsine's son, `gr-752`), `Heraclea`, `Cleitus`, `Thebes` (`gr-755`), `horse` as cavalry (`gr-756`), `Poros` (the island, which opens
the stone; `gr-757`), `Silver Shields` (`gr-758`), `vulgate` (the Bible, `gr-749`), `Corinthian` (`gr-750`), `reconstruction`
(`gr-741`), `direct rule` (`gr-738`).

**Chronology.** Rows and pins added to "Alexander the Great" and a new section, "The Successors, the Partition of Babylon to Cassander";
Events and reigns gains the death of Alexander, the Lamian War and Crannon, and the date of Perdiccas' death and Triparadisus.
Spellings gains **Triparadisus** (Diodorus' and Anson's forms stay inside cited titles).

**Pictures for `gr-731`–`gr-760`** (applied with the text). Replaced (2): `gr-744` the ruins of the Apadana at Susa for a Castaigne
magazine illustration, `gr-748` the fortress at Khujand for an 1870s photograph of the modern town. Kept (11): `gr-736`, `gr-738`,
`gr-739`, `gr-741` – `gr-743`, `gr-749`, `gr-752`, `gr-755` – `gr-757`. Description fixed on one: `gr-732` (a whole 15th-century
manuscript leaf, now described as one). Removed (13): later paintings and engravings or conjectural
identifications, and two pictures found on the final contact sheet to carry a printed caption: `gr-733` (Castaigne's engraving has its caption line
under it) and `gr-751` (the map has a printed title and a credit in it and is dated about 240 BCE, not the whole of the Diadochi); and, earlier, `gr-734` (the Stag Hunt mosaic is not the conspiracy), `gr-737` (a Sodoma fresco), `gr-740` (Le Brun), `gr-745`
(Castaigne), `gr-746` (the Ecbatana file found was a skeleton, refused), `gr-747` (Piloty), `gr-750` (under 960 pixels, and the
replacements found were too small), `gr-753`, `gr-754`, `gr-758`, `gr-760`. No picture and none before: `gr-731`, `gr-735`, `gr-759`.

**Locators:** `gr-736` (Maracanda, from the Samarkand article) and `gr-739` (the Jhelum, as a battle) fetched through
`add-locators.js`; the Hydaspes article carries no coordinate, so the Jhelum river's is used. `gr-745`'s Opis has none (the
Wikipedia article gives no coordinates for the lost city).

### B80–B83 (`gr-761`–`gr-795`) — the Successors from Antigonus to the Aetolian League (2026-10-23)

Thirty-five cards of `gr-successors`: Antigonus Monophthalmus, Demetrius Poliorcetes, the siege of Rhodes, the Colossus, Ipsus,
Ptolemy I, Ptolemaic Egypt, Seleucus I, the Seleucid Empire, the Antigonid dynasty, Lysimachus, Corupedium, Hellenistic kingship,
ruler cult, the basilissa, Arsinoe II, Berenice II, the dioiketes, Seleucid colonisation, Antioch, Seleucia on the Tigris, Ai-Khanoum,
the Greco-Bactrian and Indo-Greek kingdoms, Menander I, the Milindapanha, the Gallic invasion, the Galatians, the Attalids, the Great
Altar of Pergamon, the Library of Pergamon, Antiochus III, the Syrian Wars, Raphia and the Aetolian League. `gr-796` – `gr-800`
follow in their own paragraph. Method as before; where the sources part the card says whose is whose (Diodorus against Appian on
why Seleucus fled, Diodorus against Plutarch on the helepolis and on who brokered the peace at Rhodes, Diodorus, Pausanias and
Strabo on Alexander's body, Strabo against Diodorus on Antigonia, Pausanias, Justin and Livius on the death of Agathocles, Pausanias,
Justin and Diodorus on the death of Brennus).

Checks: `greece-audit.js` finds only `I.none` on cards with no picture, `Q.sibling` on `gr-780` (43 % against `gr-219`, Byzantium)
and `W.not-why` on `gr-791` (two questions that do not open "Why", which is reported, not a fault); `check-questions`,
`check-cards --prefix=gr-`, `split-cards --check`, `test-card-plans`, `check-docs` and `apply-wiki-links --check` pass; `check-style`
adds nothing to main's alarms; every cited URL answers 2xx.

**Date lines:** empty and `undatable` for `gr-773` (Hellenistic kingship), `gr-774` (ruler cult), `gr-775` (basilissa), `gr-778`
(the dioiketes, whose office has no sourced start), `gr-779` (Seleucid colonisation) and `gr-786` (the Milindapanha, whose date runs
from soon after Menander to about 430 CE, three scholars giving three answers). Estimated life dates dropped from `gr-771`
(Lysimachus' "c. 361"), `gr-776` (Arsinoe II's "c. 316"), `gr-777` (Berenice II's "after 270") and `gr-768`, `gr-761` and `gr-762`
(the glossary dates of Seleucus, Antigonus and Demetrius now read "died 281", "died 301" and "king of Macedon 294 – 288 BCE").
Disputed dates are two rows saying whose: `gr-776` (the Mendes stele 270, the Pithom stele 268; Bevan's 269 in prose), `gr-785`
(Menander's reign 155 – 130 BCE in the American Numismatic Society's catalogue, about 140 – 115 BCE in Rhys Davids), and
`gr-783`, `gr-789` and `gr-788` print the dates their sources agree on and name the rest in the prose (the Kaikos battle, 230 or 233
BCE, is left undated). `gr-781` prints the founding of Seleucia as the window 309 – 301 BCE (Livius), and `gr-782` the founding of
Ai-Khanoum as the reign of Antiochus I (281 – 261 BCE).

**Corrected in the old cards:** Antigonus' "nobody had granted him" and the "evident intention" of his glossary entry (`gr-761`);
Demetrius' fall of Macedonia is 288 BCE, not 287 (`gr-762`); the Colossus did not "raise itself in thanksgiving" in Strabo, the
size is Pliny's and the "Strabo saw it lying" of the glossary entry is gone (`gr-764`); "outlasted every rival" and the grain-and-
troops tale of Ptolemy's surname had no source (`gr-766`); Seleucus' "died at 73 after reigning 42 years" and "those elephants decided
Ipsus" are dropped and the 800 + 200 men of Diodorus are set against Appian's 1,000 + 300 (`gr-768`); Appian's 72 satraps are flagged as an
exaggeration (`gr-769`); the Antigonid card's "fetters of Greece" was Philip V's phrase as the Greek envoys quoted it (`gr-770`);
the "every part of the empire except Egypt" of Corupedium's glossary entry had no source (`gr-772`); Demetrius "sent" grain and timber
to Athens in the old ruler-cult glossary entry, Plutarch has him promise it (`gr-774`); the "chariots at Nemea" and "Byzantine east"
claims about the basilissa had no source, and Polybius calls Arsinoe at Raphia the king's sister, not queen (`gr-775`); the Memnon
story of Heracleia is Arsinoe II's only in Memnon (`gr-776`, `gr-775`); Justin gives the army the killing of Demetrius the Fair and
calls Berenice's mother Arsinoe (`gr-777`); the "c. 300" of Antioch and the "capital from c. 240" had no source (`gr-780`); the "c. 300
BCE" of Ai-Khanoum and its Doric court and arsenal had none either (`gr-782`); the Rapson chapter of the Greco-Bactrian card was
George Macdonald's (`gr-783`); "Ended c. 10 CE" became c. 10 BCE (Simonin), Iranica's reading being blocked and so unchecked
(`gr-784`); the Gallic invasion's "280 BCE" death of Keraunos is 279 in Tarn and King (`gr-787`); the Great Frieze is 113 metres long,
not 90, and the glossary entry says so (`gr-790`); the Library of Pergamon's north-stoa rooms are a doubted identification and "c. 168"
for Crates is gone (`gr-791`); the "10,000 talents" of Antiochus III at Apamea is Polybius' 15,000 for the terms set after Magnesia
(`gr-792`); Popilius' circle was drawn "outside Alexandria" in no source (`gr-793`); the day "22 June" of Raphia is in none
(`gr-794`); the Roman treaty of "212 BCE" and "the first Greek state to ally with Rome" were the Roman commander's own speech and an
unsourced year (`gr-795`). **Glossary entries redrafted:** `Antigonus_I_Monophthalmus`, `Demetrius_I_Poliorcetes`, `Colossus_of_Rhodes`,
`Ptolemy_I_Soter`, `Ptolemaic_Egypt`, `Seleucus_I_Nicator`, `Seleucid_Empire`, `Antigonid_dynasty`, `Battle_of_Corupedium`, `Ruler_cult`,
`Basilissa`, `Arsinoe_II`, `Berenice_II`, `Dioiketes`, `Seleucid_colonisation`, `Antioch`, `Seleucia_on_the_Tigris`, `Ai-Khanoum`,
`Greco-Bactrian_Kingdom`, `Indo-Greek_Kingdom`, `Pergamon_Altar`, `Syrian_Wars`, `Battle_of_Raphia`, `Aetolian_League`, among others.

**Wrong auto-links** stopped with `<span class="ans-term">`: `Salamis` (the island of 480 BCE, hand-keyed `Salamis_(Cyprus)`, `gr-761`,
`gr-762`), `Egypt` (`gr-766`, `gr-767`), `Antipater` (`gr-770`), `epitaph` (the Korean key, `gr-772`), `Antioch` (several, `gr-779`),
`Magas` and `Conon` (`gr-777`), `Philadelphia` and `Chrysippus` (`gr-778`), `Michigan` (`gr-781`), `Syria` (`gr-783`), `Brennus` (the
Gaul who sacked Rome, `gr-787`, `gr-788`), `Media` (`gr-792`), `Cleopatra` (`gr-793`), `Syrian War` and `African` (`gr-794`), `Greek`
(`gr-795`); bare `Menander` is hand-keyed to `Menander_I` on `gr-783` – `gr-785`.

**Wikipedia links:** `gr-763` is the one manual entry (Siege of Rhodes (305–304 BC), which the resolver left as a disambiguation).

**Chronology.** Rows and pins added to "The Successors" (renamed "… to the Aetolian League"); the Ipsus row of Events and reigns is
confirmed.

**Pictures for `gr-761`–`gr-795`** (applied with the text; the agents ran `cm.py info` on every picture they kept). Replaced (4):
`gr-764` the Rhodes harbour mouth for a 16th-century print of the straddling pose, `gr-770` a tetradrachm of Antigonus Gonatas for
a museum board of six small bronzes, `gr-775` Arsinoe III's own gold coin for a bust labelled Arsinoe III, `gr-776` the portrait
obverse of Arsinoe II's gold coin for the reverse. Kept (23), several with a corrected description or credit: `gr-771` shows the
reverse of the Lysimachus coin, not Alexander's head; `gr-762` and `gr-768` now say the identification is traditional or modern; `gr-766`,
`gr-769` and `gr-773` had their credit or description corrected; `gr-782` keeps a find from Ai-Khanoum (the Cybele plate) because the
only site photograph is 600 pixels wide. No picture (8): `gr-761` (the old coin shows Heracles; the files of his own coin are under
400 pixels), `gr-763` (a hobbyist 3D model of the helepolis), `gr-765` (a Catalan-lettered map), `gr-772` (a Spruner plate with map
lettering), `gr-781` (a detail of a Heracles statuette), `gr-786` (a Victorian illustration), `gr-791` (a lettered plan plate) and
`gr-793` (the wars are six; a coin of one king is not the subject).

**Locators:** `gr-790` and `gr-791` (the Pergamon acropolis) and `gr-794` (Rafah, as a battle) added through `add-locators.js`.

**`gr-796`–`gr-800` (B83, the last five)**: the Achaean League, Aratus, Cleomenes III, Agis IV and the torsion catapult. The audit finds
nothing on any of the five; `check-style`, `check-questions`, `check-cards`, `split-cards`, `test-card-plans`, `check-docs` and
`apply-wiki-links --check` add nothing; `check-citations --card` finds no mismatch. Every cited URL answers 2xx except the DOI of the
Spanish article on Agis IV and Cleomenes III (Fornis, `gr-798`, `gr-799`), which resolves but whose redirect target `revistas.uned.es`
answers 503 over plain HTTP and 200 over HTTPS; Crossref matches the record.
- **Date lines:** `gr-800` empty and `undatable` (the torsion spring has no firmly sourced start; Diodorus' Syracuse workshop of 399 BCE
  is the earlier bow-shaped engine and one modern book's date). `gr-796` drops the "Sparta joined 192" row and prints Livius' c. 281 BCE
  for the re-founding (Polybius gives an Olympiad, about five years before Aegium); `gr-797` replaces the estimated life with the
  generalships (245 – 213 BCE: sixteen by Livius' count, seventeen by Plutarch's); `gr-798` drops the unsourced death in 219 and prints
  Sellasia as 222 BCE (Plutarch's Loeb note has June 221); `gr-799` prints the reign as 245 – 241 BCE and says in the prose that the
  accession is 245 (Pedersen) or 244 (Fornis, Shipley).
- **Corrected:** Vitruvius credits Polyidus, Diades and Charias with rams and towers, not with torsion artillery (`gr-800`); the glossary
  entry's "from c. 340 BCE" for the torsion engine had no source; the 15,000 lots of Agis' bill were for the provincials, not the
  Spartans (`gr-799`); Plutarch's "20,000 against 30,000" at Sellasia is not Polybius' own total of 28,000 foot and 1,200 horse
  (`gr-798`); the glossary entries `Aratus_of_Sicyon` ("for some thirty years", "c. 271"), `Cleomenes_III` ("killed himself at Alexandria in 219"),
  `Agis_IV` and `Torsion_siege_engine` were redrafted.
- **Wrong auto-links** stopped: `German` (`gr-796`), `Archidamus` (`gr-798`), `Lysander`, `Leonidas`, `Agesilaus` (`gr-799`), `Salamis` (`gr-800`).
- **Pictures:** each checked with `cm.py info`: `gr-796` a hemidrachm of the league, `gr-797` the theatre of Sicyon, `gr-798` a tetradrachm
  of Cleomenes III (for the Victorian engraving of the valley of Sellasia that the draft marked for replacement), `gr-799` Monsiau's
  painting of 1789, which shows this very scene and is described as imagined, `gr-800` a Saalburg reconstruction of torsion artillery.

### B84–B94 (`gr-801`–`gr-900`) — Alexandria and Hellenistic science, Greece under Rome, the Olympians (2026-10-23)

One hundred cards: `gr-alexandria` (`gr-801`–`gr-845`, B84–B88), `gr-under-rome` (`gr-846`–`gr-880`, B89–B92) and the first twenty of
`gr-olympians` (`gr-881`–`gr-900`, B93–B94). Method as before (twenty agents of five cards each, every page saved, every quote checked by
`precheck.js`, every draft read by the harness owner, `urlcheck.js` on every cited URL). Rules unchanged; the three that did most work
here: **no row dates another person's reign** (the draft rows "Under Euergetes", "Under Ptolemy I" and "Born, reported" were emptied),
**no conversion of an Olympiad or a regnal year into a BCE year** (`gr-815`'s "156 – 153 BCE" from the Suda's "156th Olympiad" is gone,
the prose keeps the Olympiad), and **every glossary redraft carries its own `date` key** (a draft without one leaves the old estimated
life date in place; the dates of `Philo_of_Byzantium`, `Herophilus`, `Erasistratus` and `Antikythera_mechanism` were set by hand for it).

#### `gr-801`–`gr-830` (B84–B86, committed first)

Thirty cards: Alexandria, the Library, the Mouseion, the Pharos, Demetrius of Phalerum, Zenodotus, Callimachus, the *Aetia*, Apollonius of
Rhodes, the *Argonautica*, Theocritus, bucolic poetry, the Hellenistic epigram, the *Pinakes*, Aristarchus of Samothrace, the Septuagint,
Euclid, the *Elements*, Archimedes, his principle, the claw, Apollonius of Perga, the conic sections, Eratosthenes, the circumference of the
earth, Aristarchus of Samos, heliocentrism, Hipparchus, precession and Ctesibius. Sources 5 → 6 – 9 on every card (the bar by difficulty
met on all thirty; modern share at least half). Where the sources part the card says whose is whose: the Suda against its own online editors, and a modern commentary, on who headed the Library after Zenodotus (`gr-806`, `gr-809`); Gellius against Plutarch on how the Library burned (`gr-802`); the Letter of Aristeas against modern accounts for the Septuagint (`gr-816`); Ptolemy's Callippic reckoning against a recent reading for Aristarchus' solstice (`gr-826`); the usual 300 – 280 BCE against Empereur's 285 – 280 BCE for the Pharos (`gr-804`); Athenaeus against Hedylus on the reign of Ctesibius (`gr-830`).

Checks: `greece-audit.js --range=gr-801:gr-830` finds only `Q.sibling` on `gr-810` (47 % against `gr-932`, a different subject),
`W.not-why` on `gr-812` and `gr-813` (reported, not a fault) and `S.chip?` on `gr-813`, `gr-817` and `gr-818` (all false positives: English
articles in the French-titled *Revue d'histoire des mathématiques*, and an English chapter in a Greek–Italian Festschrift). `check-cards.js`
reports `same-language` on `gr-817` (the same two articles; `check-cards` is a trend, not a gate, and the pair is left unlisted). `check-questions`,
`split-cards --check`, `test-card-plans` and `apply-wiki-links --check` pass; `check-style` adds nothing to main's alarms; every
cited URL answers 2xx (308 citations, 120 distinct).

**Date lines.** Empty and `undatable` for 20 of the 30: `gr-802`, `gr-803` (no source gives the start of either), `gr-806`, `gr-807`, `gr-809`
(the draft rows dated Euergetes' reign), `gr-810`, `gr-811` (Theocritus' only anchor is a translator's inference), `gr-812`, `gr-813`, `gr-814`,
`gr-815` (the Suda's 156th Olympiad is not converted), `gr-816`, `gr-817` and `gr-818` (Ptolemy I's reign is not Euclid's date), `gr-820`
("proved before 212" was a bound), `gr-822`, `gr-824` (Möller's 276/3 – 194/1 is a modern bracket, kept in the prose as "about 276 – 194"),
`gr-825`, `gr-827` and `gr-830` (Athenaeus and Hedylus give different reigns). Two rows saying whose: `gr-826` (Ptolemy's Callippic
date 281 – 280 BCE, a recent reading 280 – 279) and `gr-808` (Books 1 – 2 about 270 BCE, an inference from Apollonius; Books 3 – 4 from 245 BCE, the Nemean
victory of Berenice II). The rest print a date a source prints: `gr-801` (founded 331, Ptolemaic rule 323 – 30), `gr-804` (built about 300 – 280
BCE; Empereur's 285 – 280 in the prose), `gr-805` (317 – 307), `gr-819` (died 212), `gr-821` (213, 212), `gr-823` (credited to Menaechmus about 360 – 350),
`gr-828` (Ptolemy's observations of his, 161 – 126) and `gr-829` (129 – 128). Place and person suffixes ("212 BCE, to Rome") were stripped from
every value, which hold dates only.

**Corrected in the old cards:** the "capital 305 – 30 BCE" row (`gr-801`); every claim that rested on Murray's *Aitia* article (OpenEdition, behind a
bot wall) and the "c. 300 – 48" line (`gr-802`); "salaried" scholars (`gr-803`); the Suda translator Roth, who only coded the page (Malcolm Heath is the
translator), "first corrector", the asteriskos as Zenodotus' invention and "cited more than any other scholar" (`gr-806`); the poet's wife from Syracuse,
"the first attempt to describe a whole literature" and a glossary entry that was the polemarch of the same name (`gr-807`); a half-read fragment of
"Demeter outweighs the tall woman" (`gr-808`); the birth year 296 – 260 and the *P.Oxy.* 1241 claims (`gr-809`); "thirty poems" (`gr-811`); the
invention "about 275" and "boast" for Virgil's *Eclogue* 6, which is a compliment (`gr-812`); the Anyte locust epigram, whose attribution is
disputed, and the survival of the Garland, which preserved only a fraction (`gr-813`); "following two centuries" (`gr-816`); "most widely read" and "eight
centuries" (`gr-817`); Proclus' "aim" of the *Elements* is his own idea (`gr-818`); a birth year (`gr-819`); Polybius' Appius, not Marcellus,
starves the city out (`gr-821`); the estimated birth 262, "King Attalus" and the Euclid-pupil claim (`gr-822`); the Eratosthenes question that
carried a year (`gr-824`); Philo's "four books and part of a fifth" (the Dictionary of Scientific Biography counts four of nine surviving, `gr-831`, next paragraph).
The old Eratosthenes figure of 70,000 by 30,000 stadia is Strabo's own, not Eratosthenes' (`gr-836`, next paragraph).
**Glossary entries redrafted:** `Alexandria`, `Library_of_Alexandria`, `Mouseion`, `Demetrius_of_Phalerum`, `Zenodotus`, `Callimachus_(poet)`,
`Aetia_(Callimachus)`, `Apollonius_of_Rhodes`, `Argonautica`, `Theocritus`, `Bucolic_poetry`, `Hellenistic_epigram`, `Pinakes`, `Aristarchus_of_Samothrace`,
`Septuagint`, `Euclid`, `Euclid's_Elements`, `Archimedes`, `Archimedes'_principle`, `Claw_of_Archimedes`, `Apollonius_of_Perga`, `Conic_section`,
`Eratosthenes`, `Earth's_circumference`, `Aristarchus_of_Samos`, `Heliocentrism`, `Hipparchus_of_Nicaea`, `Precession_of_the_equinoxes`, `Ctesibius`
(the draft for `gr-807` found that the card's glossary key was the polemarch's, and filed the poet under `Callimachus_(poet)`).

**Wrong auto-links** stopped with `<span class="ans-term">`: `Thebes` (`gr-805`), `Aristophanes` (the comic poet, in "Aristophanes of Byzantium", `gr-806`, `gr-814`,
`gr-815`), `pastoral` and `behaviour` (`gr-811`, `gr-812`), `Leonidas`, `Palatine` and `epitaph` (`gr-813`), `cells` (the biological key, `gr-816`),
`coin` (`gr-817`), `Hippocrates` (`gr-821`), `Egypt`, `Athens`, `Heracles` and `Hipparchus` (the son of Peisistratus, `gr-824`); the plain `Hipparchus` is
hand-keyed to `Hipparchus_of_Nicaea` where the astronomer is meant.

#### `gr-831`–`gr-860` (B87–B89 and the first half of B90, committed second)

Thirty cards: Philo of Byzantium, Herophilus, Erasistratus, human dissection, the Antikythera mechanism, the oikoumene, Pytheas, Stoicism,
Zeno of Citium, Chrysippus, Epicureanism, Epicurus, the Garden, Pyrrhonism, Hellenistic sculpture (the end of `gr-alexandria`); Pyrrhus of Epirus,
the Pyrrhic War, symploke, Teuta, the Peace of Phoenice, Philip V, the siege of Abydos, Cynoscephalae, Nabis, eleutheria, the siege of Ambracia, Eumenes II,
the Treaty of Apamea, Callicrates of Leontium and Perseus (the start of `gr-under-rome`). The paired Rome cards (`rm-164`, `rm-237`, `rm-238`, `rm-239`, `rm-241`,
`rm-248`, `rm-250`) were read first and each Greek card is told from the Greek side. Sources 5 → 5 – 9 (the one card that comes out at five, `gr-848`
symploke, is difficulty 5 with three modern sources); the glossary entries shared with a Rome card (`Philip_V_of_Macedon`, `Siege_of_Abydos`,
`Battle_of_Cynoscephalae`, `Nabis`, `Eumenes_II`, `Treaty_of_Apamea`, `Perseus_of_Macedon`) were read against the Greek card and left, because none contradicts it.

Checks: the audit finds nothing but `W.not-why` on `gr-861` (reported) and `I.none` on the cards with no picture; every cited URL answers 2xx (382
citations, 231 distinct).

**Date lines.** Empty and `undatable`: `gr-831` (no source dates Philo to a year), `gr-832` and `gr-833` (the draft's estimated lives), `gr-834`, `gr-836`,
`gr-837` (the late 4th century stays in the prose), `gr-844` (Pyrrhonism has no sourced start; Pyrrho's own years are estimates) and `gr-855` (a status
has no date of its own, as the plan says). Two rows saying whose: `gr-835` (the lettering dates the making about 150 – 100 BCE in one study, about 100 – 50 BCE in
another; the wreck 84 – 67; recovered 1901) and `gr-842` (Epicurus died in 270 BCE by one reckoning, 271 or 270 by another). `gr-840` prints the headship, about 230 – 206 BCE,
and no life dates; `gr-838` and `gr-839` print the founding of the Stoa, about 300 BCE; `gr-841`, `gr-843` and `gr-842` print 307/06 BCE for Epicurus' return to
Athens, the form the Stanford Encyclopedia prints. `gr-845` prints 323 – 30 BCE, the span its sources give; the chronology file's 323 – 31 for the Hellenistic
period (Actium) stays as the other convention and says so. `gr-846` prints the two reigns in Epirus and the two in Macedon (306 – 302 and 297 – 272;
288 – 284 and 273 – 272) with the death at Argos in 272 and no birth year; `gr-847` prints the war, Sicily and the fall of Tarentum; `gr-848` the span 217 – 168 BCE
that Polybius' own phrase is read to cover; `gr-850` the peace of 205 and the Aetolian treaty of 211; `gr-854` Nabis' rule from about 207 (a Perseus heading, hence "about") to 192;
`gr-859` the embassy of 180 (Smith's dictionary prints 179 for the debate, which the abstract notes), the deportations of 167 and the death in 149.

**Corrected in the old cards:** Philo's "four books and part of a fifth" (the Dictionary of Scientific Biography counts four of nine surviving, `gr-831`); the
arteries-carry-air claim of Erasistratus, which the old Galen citations did not carry (it now rests on two papers in the history of cardiology, `gr-833`); the
Antikythera mechanism was not a "bronze model" and Cicero's word is "orrery" (`gr-835`); the old Eratosthenes figures of 70,000 by 30,000 stadia are Strabo's own, the
oikoumene of Eratosthenes is 38,000 by 77,800 (`gr-836`); Pytheas' "about 325 BCE", the tin and the "circuit of Britain" (`gr-837`); "six centuries" and "founded about 306" for
the Epicurean school (`gr-841`); Epicurus "born on Samos", which no source says (`gr-842`); Pliny's "descent of pleasure grounds" and "site not identified" for the Garden,
now the dispute between Pliny and Cicero over where it lay (`gr-843`); Pyrrhonists did not claim that nothing can be known, which would itself be a claim
(`gr-844`); Pyrrhus "twice king of Macedon before his western adventures", when the reigns fall either side of the west, the "fifteen generations" and the Aetolian
claims, and Holm's date of 1894, not 1898 (`gr-846`); Polybius overread on the Pyrrhic War (`gr-847`); the 211 treaty and Livy are Rome's card's ground and were
dropped from symploke (`gr-848`); Teuta's missing `[in Turkish]` chip (`gr-849`); the "Macedonian envoy" speech at Phoenice was made by neutral envoys (`gr-850`);
Aemilius asked Philip "did they attack you first", not "lay hands on him" (`gr-852`); Philip entrusted Argos to Nabis, the Argives did not hand it over (`gr-854`);
Mendels' article dated 2020 by Crossref and 1978 by its journal was dropped (`gr-854`); Polybius' chapter for the Treaty of Apamea is 21.48, not 21.45 (`gr-858`);
the "168 BCE" of the Callicrates glossary entry had no source (`gr-859`). **Glossary entries redrafted:** `Philo_of_Byzantium`, `Herophilus`, `Erasistratus`,
`Antikythera_mechanism`, `Ecumene`, `Pytheas`, `Zeno_of_Citium`, `Chrysippus`, `Epicureanism`, `Garden_of_Epicurus`, `Pyrrhonism`, `Hellenistic_sculpture`,
`Pyrrhus_of_Epirus`, `Pyrrhic_War`, `Symploke`, `Teuta`, `Peace_of_Phoenice` and `Callicrates_of_Leontium`, each with its own `date` key.

**Wrong auto-links** stopped with `<span class="ans-term">`: `compass` (`gr-831`), `water clock` and `pulses` (`gr-832`), `reconstruction` and `cells` (`gr-835`),
`Heracles` (`gr-836`), `Athens` (`gr-838`, `gr-839`, `gr-840`), `Republic` (the title, `gr-839`), `Diodorus Cronus` (`gr-840`), `water` and `republic` (`gr-841`, `gr-843`),
`marble` (`gr-845`), `Egypt`, `horse` and `Antigone` (`gr-846`), `Archidamus` and `horse` (`gr-847`), `Coele-Syria` (`gr-848`), `horse` (`gr-850`), `Achaean` (`gr-859`); the plain `Hipparchus` is
hand-keyed to `Hipparchus_of_Nicaea` on `gr-835` and `gr-837`. `gr-860` is filed by the card's answer ("Perseus"), which the glossary resolves to the hero; the key
`Perseus_of_Macedon` (Rome's `rm-250`) is the one that describes this king, and the same split exists on `rm-250` (an open item, not fixed here).

#### `gr-861`–`gr-900` (the second half of B90, then B91–B94, committed third)

Forty cards: the monument of Aemilius Paullus, the Via Egnatia, Diaeus, the sack of Corinth, Polybius, the mixed constitution, Delos, Attalus III,
Archelaus, the siege of Athens, Thessalonica, Thessaly, Philippi, Actium, Caesarion, Cleopatra VII, the province of Achaea, Carneades, the Second Sophistic,
Manuel Chrysoloras (the end of `gr-under-rome`); Greek mythology, cosmogony, Chaos, Gaia, Uranus, the Titans, Cronus, the Titanomachy, Rhea, Zeus, Hera,
Poseidon, Demeter, Hestia, Hades, Athena, Apollo, Artemis, Ares and Aphrodite (the first twenty of `gr-olympians`). The pairs with Rome (`rm-251`, `rm-255`,
`rm-256`, `rm-259`, `rm-309`, `rm-310`, `rm-362`, `rm-377`, `rm-384`, `rm-387`) were read first. Sources 5 → 6 – 10 (the bar by difficulty met on all forty; modern
share at least half). **The Olympians' rule held:** myth is told as what Hesiod, Homer, the hymns, Apollodorus and Pausanias TELL, no god has life dates, and the
modern disagreements (the Succession Myth's eastern sources; Aphrodite's province as *mixis* or as war) are stated as "one view … another view" with no scholar named.

Checks: the audit finds nothing but `W.not-why` on `gr-861` and `I.none` / `I.duplicate` on the cards whose picture the next paragraph settles; `check-questions`,
`check-style`, `check-cards` (apart from the `gr-817` pair named above), `split-cards`, `test-card-plans`, `check-docs` and `apply-wiki-links --check` pass; every
cited URL answers 2xx except the DOI of the *Humanities* article on the Second Sophistic (`gr-879`, MDPI), which answers 403 to every non-browser request and
200 on Crossref, where the record matches. `check-citations --card` finds no mismatch on any of the forty except `gr-876`, where Crossref holds Ana María Rosso's name with the given and family
fields swapped (`Rosso Ana María`) and the article's own title page reads "Ana María Rosso": the citation follows the page, and the checker's override list (`.claude/check-citations.js`) is the place for the fix, left alone here.

**Date lines.** Empty and `undatable`: `gr-866` ("about 150" was only a bound), `gr-872`, `gr-879` (the unsourced date line went), `gr-881` to `gr-885` (the
Theogony has no sourced date in the sources they cite) and `gr-898` to `gr-900` (no source prints a year for the cult). The gods whose sources do print one date the
text or cult that attests them and no life: `gr-886` to `gr-889` the *Theogony*, about 700 BCE; `gr-890` the Linear B tablets (about 1400 – 1200 BCE, the palatial tablets in general) and the
*Theogony*; `gr-891` to `gr-895` Hesiod, about 700 BCE (`gr-894` adds the Hymn to Aphrodite, about 675 BCE, from a translation's table); `gr-896` the Great Panathenaia, 566 BCE;
`gr-897` the first temple at Delphi, about 600 BCE, and its burning, 548. Two rows saying whose: `gr-865` (Polybius' detention 167 – 151 BCE in the Loeb introduction, 168 – 152 in Livius)
and `gr-867` (Delos granted to Athens, 167 BCE by the École française, 166 by the World History Encyclopedia). The Greek-side wars print what their sources date: `gr-861`
(erected 167, the battle on its frieze 168), `gr-863` (Diaeus general 150, died 146), `gr-868` (reign 138 – 133, the king's own letters of 135), `gr-869` (sent to Greece 88, Piraeus 87 – 86, Chaeronea 86,
peace 85; Orchomenus is left undated because the sources split between 86 and 85), `gr-870` (87 – 86, taken 1 March 86), `gr-873` (Krenides 360 – 359, taken 356 with 357 in the prose), `gr-875`,
`gr-876`, `gr-877` (27 BCE, from the Loeb note to Tacitus), `gr-878` (the embassy 155; death 129/8 as printed) and `gr-880` (1397 – 1400, 1411, 15 April 1415).

**Corrected in the old cards:** Justin and the triumph, which belong to Rome's cards (`gr-861`); Strabo, not Polybius, gives the 535 miles of the Via Egnatia, Polybius only the stade
reckoning and 267 miles (`gr-862`); Diaeus "twice elected" (`gr-863`); the span "220 – 146" and a Corinth-present row for Polybius (`gr-865`); the 1,000 Delians
and the resettlement in Achaea (`gr-867`); "first province in Asia" in the Attalus III glossary entry, which no source gives (`gr-868`); Archelaus was sent to Greece in 88, not 87
(`gr-869`); Aristion surrendered from thirst, not starvation, and the glossary entry for `gr-870` was the siege of 404 BCE, so the dated key
`Siege_of_Athens_(87-86_BCE)` was drafted (`gr-870`); the unsourced "49 – 48" row of Thessalonica (`gr-871`); the "last Hellenistic fleet" (`gr-874`); "Octavian kept her
children alive" and the misattributed "Queen of Kings" (`gr-876`); "kept no legion" (`gr-877`); "Cato had them voted out of the city", where Plutarch has Cato only urging the senate to decide (`gr-878`);
Ovid's *Metamorphoses* in the Golding translation, not Brookes More's (`gr-883`); the invented motive for hiding the children (`gr-885`); in Hesiod it is Earth, not Rhea, who hands Cronus the stone,
and the "Ionia" festival is hedged (`gr-887`); Eumelus' authorship of the *Titanomachy* is "perhaps" (`gr-888`); "no heir would end his reign" and the scholar names (`gr-891`); the "Pylos tablets about 1200" row and
Isthmia "best documented" (`gr-892`); "Thesmophoria kept by women alone" (`gr-893`); "few temples, almost no myths" and "eldest" (`gr-894`); "almost no cult" for Hades (`gr-895`); the apobatic race
(`gr-896`); "thousands of lead figurines" (`gr-898`); Sparta among the cults Aphrodite and Ares shared (`gr-899`). **Glossary entries redrafted:** `Monument_of_Aemilius_Paullus`, `Via_Egnatia`, `Diaeus`,
`Polybius`, `Attalus_III`, `Siege_of_Athens_(87-86_BCE)`, `Achaea_(Roman_province)`, `Carneades`, `Second_Sophistic`, `Manuel_Chrysoloras`, `Greek_mythology`, `Cosmogony`, `Chaos_(cosmogony)`, `Gaia`,
`Uranus_(mythology)`, `Titans`, `Cronus`, `Titanomachy`, `Rhea_(mythology)`, `Poseidon`, `Demeter`, `Hestia`, `Hades` and `Ares`. The shared pair entries (`Sack_of_Corinth`, `Cleopatra_VII`,
`Battle_of_Actium`, `Zeus`, `Hera`) were read against the Greek card and left; the draft notes that `Cleopatra_VII` carries a "34 BCE" its own source does not print (an open item).

**Wrong auto-links** stopped with `<span class="ans-term">`: `Dyrrachium` and `Heraclea` (`gr-862`), `horse` (`gr-863`), `Italy` (`gr-866`, `gr-867`, `gr-869`), `Greece` and `Asia` (`gr-867`), `Asia` (`gr-868`), `talent` (`gr-879`), `council` (`gr-880`),
`Italian` (the nationality, which opens Italy, `gr-883`), and `Poros`, `Corinth`, `Pylos` and `gold` (`gr-891` – `gr-895`). **Locators:** none added: every card in the hundred that lacks one is a text,
a concept, a god's name or a man (`gr-894` Hestia and `gr-895` Hades carry none deliberately, as their plan lines say).

#### Pictures for `gr-801`–`gr-900` (own commit)

Every one of the hundred pictures was looked at, the old ones included (`cm.py info` for width, author and licence, a downloaded thumbnail read by eye, `check-image-free.js` before any
new file), and the 49 that remain were looked at once more on contact sheets after they were applied; every `src` is the standard thumbnail on `thumb.wikimedia.org` (the largest of
1920, 1280 and 960 pixels that does not exceed the file) and every one answers 200. **49 of the hundred now carry a picture; 51 carry none**, where 97 carried one before: the draft
agents had marked most of the old pictures "ok" without looking, and the refusals the rules name took out far more than they kept (no `cm.py` search found a free, unlettered, uncropped replacement for most of them).
- **Replaced (12):** `gr-801` the Eastern Harbour for one corner of a late antique theatre; `gr-810` a 13th-century manuscript page of the poem for a vase painted before it; `gr-839` the Farnese bust of Zeno, clean, for a bust photographed with a museum label in frame;
  `gr-854` Nabis' own tetradrachm for the Roman-period theatre at Sparta; `gr-857` the Hierapolis relief bust of Eumenes II for a coin that carries the head of Philetaerus; `gr-867` a view of the island of Delos for one building;
  `gr-876` the denarius of Antony and Cleopatra for a posthumous, disputedly identified painting; `gr-877` the Roman forum of Corinth for a gate at Athens; `gr-878` the Munich Roman copy of the Carneades statue for a restored head on a modern bust with a spurious inscription;
  `gr-885` the whole Vasari panel for a crop; `gr-889` the Attic pelike of Rhea handing Cronus the stone for a carved dedication of 1743; `gr-890` a bronze statuette of Zeus for the Artemision bronze, which may be Poseidon.
- **Kept (37)**, each re-measured, its `src` normalised and its description or credit corrected where it was wrong: `gr-804` (a 1909 reconstruction drawing, now said to be imagined), `gr-818`, `gr-835`, `gr-838`, `gr-840` ("under Augustus" dropped), `gr-842`, `gr-845` (the find-spot dropped),
  `gr-846`, `gr-850`, `gr-851` (the mint dropped), `gr-852`, `gr-856`, `gr-860`, `gr-861` (one slab of the frieze, as the description says), `gr-862`, `gr-864` (the ground, not the sack), `gr-865` (a conservation ruler and colour strip, no label), `gr-868`, `gr-870`, `gr-871` – `gr-875`,
  `gr-884`, `gr-887` (Rubens' painting of 1636, imagined; a tiny inventory mark in one corner), `gr-888` (re-dated, imagined), `gr-891` – `gr-900` (`gr-894` credit corrected to CC BY 4.0 and its identification said to be doubtful, `gr-897` photographed through glass).
- **Removed (48) or none (3):** a later painting, engraving or crop of a man with no ancient likeness (`gr-817`, `gr-819`, `gr-822`, `gr-824`, `gr-832`, `gr-833`, `gr-837`, `gr-844`, `gr-863`, `gr-869`); a manuscript or papyrus that is not the man (`gr-806`, `gr-807`, `gr-809`, `gr-811`, `gr-815`) or not the form (`gr-812`, `gr-813`, `gr-814`, `gr-841`);
  lettering, labels or viewer controls burned in (`gr-816` the Rylands papyrus, `gr-823` English captions, `gr-826`, `gr-827`, `gr-828` and `gr-829` printed pages and charts, `gr-830` and `gr-831` reconstructions with text panels, `gr-834` a woodcut captioned CARPUS, `gr-836` a lettered map, `gr-880` Uccello's drawing with handwritten text and collection stamps, `gr-883` Goltzius with Latin lettering);
  the wrong subject (`gr-802` a Serapeum column, `gr-803` a sarcophagus of the Muses, `gr-805` the Pnyx, `gr-820` the bath legend, `gr-821` a crop of the Parigi fresco, `gr-825` a sundial, `gr-843` the double herm, `gr-847` a coin of Tarentum in a pendant mount, `gr-848` the walls of Nafpaktos,
  `gr-849` later Roman mosaics, `gr-853` a coin of the Roman-supervised kingdom, `gr-855` the temple at Isthmia, `gr-858` a mountain, `gr-879` Herodes Atticus, `gr-881` a composite plate of the François Vase, `gr-886` the Farnese Atlas); no good file (`gr-808`, whose only Aetia file is 749 pixels wide); none to start with (`gr-859`, `gr-866`, `gr-882`, where the Derveni papyrus is excluded by the plan).
  **An open item:** a second pass could look again for a coin, relief or vase for the men and wars among these (Hipparchus on a coin of Nicaea, Pyrrhus' elephants, Theocritus) once a free unlettered file of 960 pixels or more exists.

### B95–B105 (`gr-901`–`gr-1000`) — the last hundred: the Olympians, the heroes and the epic cycle, cult and festivals (2026-10-23)

The last hundred cards of the collection: the second half of `gr-olympians` (`gr-901`–`gr-920`, B95–B96), `gr-heroes` (`gr-921`–`gr-965`, B97–B101) and `gr-cult`
(`gr-966`–`gr-1000`, B102–B105). Method as for B84–B94 (twenty agents of five cards each, every page saved, every quote checked by `precheck.js`, every draft read by the harness
owner, `urlcheck.js` on every cited URL, `check-citations --card` on every card). The rules that did most work here: **myth is told as what the text tells**
("Hesiod says", "in Apollodorus' account", "the Homeric hymn tells"; no mythical act is stated as an event), **no god or hero has life dates** (the line dates the text that attests them, c. 700 BCE
for Hesiod and the Homeric poems, as Howe's and Pisano's Bryn Mawr reviews print them, and Linear B for the gods whose names are on the tablets), and **an ancient author is a source for what he reports**:
the old cards' sentences that rested on a modern scholar's name were rewritten as "one view is…".

#### `gr-901`–`gr-935` (B95–B97 and the first half of B98, committed first)

Thirty-five cards: Hephaestus, Hermes, Dionysus, the Twelve Olympians, Mount Olympus, Persephone, the *Homeric Hymn to Demeter*, Prometheus, the narthex, Pandora, the Ages of Man, Deucalion, the Gigantomachy,
Typhon, the Muses, the Moirai, the Erinyes, nymphs, centaurs and the Greek underworld (the end of `gr-olympians`); the Greek hero, Heracles, the Labours, the Nemean lion, the Lernaean hydra, Perseus, Medusa, Theseus, the Minotaur,
Ariadne, Daedalus, Jason, the Argonauts, the Golden Fleece and Medea (the start of `gr-heroes`). Sources 5–8 → 7–11 (the bar by difficulty met on all thirty-five; modern share at least half, with the Bryn Mawr
Classical Review the main modern voice, as the open journals for the myths are few). Where the sources part the card says whose is whose: Hesiod's two parentages of the Moirai (`gr-916`), Pindar's and Apollodorus' versions of who sets the
quest for the fleece (`gr-932`, `gr-934`), Homer's Dia against Apollodorus' Naxos (`gr-930`), Pausanias' one-headed hydra against Apollodorus' nine (`gr-925`), Plutarch's versions of the thread (`gr-928`), the Odyssey's and Apollodorus' Medea's children (`gr-935`).

Checks: `greece-audit.js --range=gr-901:gr-935` finds only `S.chip?` on `gr-910`, `gr-917` and `gr-918` (English Bryn Mawr reviews of German-titled books, no chip by the rule) and `L.missing` on `gr-920` (the plan
says the underworld carries no locator); `check-questions`, `check-cards` (apart from the standing `gr-817` pair), `split-cards --check`, `test-card-plans` (493 passed), `apply-wiki-links --check`
pass; `check-style` finds only its three standing `number-word` alarms on other collections. Every cited URL answers 2xx (`urlcheck`: 424 citations) and `check-citations --card` finds no mismatch on any of the thirty-five.

**Date lines.** One row dating the text, `Hesiod writing` c. 700 BCE (Howe, review of *Hesiod's Ascra*): `gr-901`, `gr-904`, `gr-906`, `gr-908` to `gr-911`, `gr-915`, `gr-921`, `gr-922`, `gr-924`, `gr-925`, `gr-930`; `gr-913` the Giants in Hesiod; `gr-916`,
`gr-917`, `gr-919`, `gr-920` "In Hesiod/Homer" (the same date, the label kept from the old line). Two rows: `gr-902` and `gr-903` Linear B (c. 1400 – 1200 BCE, the tablets that name Hermes and Dionysus, Palaima) with Hesiod; `gr-914` Hesiod and Pythian 1
(470 BCE as the Perseus translation's heading prints it); `gr-917` Hesiod and the *Eumenides*, 458 BCE (Ambrose); `gr-926` Hesiod and Pindar's ode, 490 BCE (the heading and Eckerman's review); `gr-927` also the Corinthian bowl, c. 625 BCE (Topper);
`gr-932` to `gr-935` Pythian 4, **the race** (462 BCE: the Perseus heading prints the year of the chariot victory the ode is for, not of the ode), with Hesiod, the *Odyssey* c. 700 BCE (`gr-933`, Pisano) and Euripides' *Medea*, 431 BCE (Dubischar, `gr-935`);
`gr-923` the temple of Zeus at Olympia, 470 – 456 BCE (the Cambridge cast museum's page); `gr-928` Delphi's order to fetch the bones, 476 – 475 BCE (the archonship of Phaedo, as Perrin's note to Plutarch prints it: a source's conversion, not ours).
Empty and `undatable`: `gr-905` (a mountain), `gr-907` (the only printed date is a century), `gr-929` (the Minotaur's bull-men on tripods are in the prose as "the 8th century"), `gr-931` (no source printed here dates the Iliad passage or Pausanias to a year); `gr-912` and `gr-915`,
`gr-918` to `gr-920` stay `undatable` with a date line, as `gr-896`/`gr-897` do (the text is dated; the subject is not located at a time). Old rows dropped as estimates, bounds, conversions or non-dates: "Tomb cult from c. 750 BCE" (`gr-921`), "Peisander's poem c. 645 BCE"
(`gr-923`, `gr-925`; the Loeb note says only "perhaps about 645", kept in the prose of `gr-923`), "Races 5, gold to iron", "Names 4, Erinyes to Semnai", "Number 3 to 9" (counts, `gr-911`, `gr-917`, `gr-915`), "Herms mutilated 415 BCE" (`gr-554`'s date, now one prose sentence, `gr-902`), "Altar in the Agora late
6th century BCE" (no source prints a year, `gr-904`), "In Homer c. 750 – 700 BCE" (`gr-931`, `gr-933`), "Works listed c. 175 CE" and "In Strabo c. 20 CE" (estimates), "1st – 2nd c. CE" for Apollodorus (`gr-912`, `gr-913`), "Attic vases c. 600 – 550 BCE", "Bones to Athens after 479 BCE" (a bound) and "Minotaur in art c. 800 – 700 BCE" (conversions of centuries).

**Corrected in the old cards:** the "settled condition rather than an injury" reading of Hephaestus' lameness (`gr-901`); the sibling subjects that two Hermes questions carried (`gr-554`, `gr-085`) and "commonest image" (`gr-902`); Dionysus "a return rather than an entry" (`gr-903`); the unsourced altar date and a century in a Twelve Olympians question (`gr-904`);
the Olympus distance of 18 km and the "weather-maker" passage, which rested on a geological paper (Styllas and Kaskaoutis, *Bulletin of the Geological Society of Greece*) that every host refused today with a 503, so the height now rests on two open papers that print 2,918 m (and a third, 2,917 m: the card says "about 2,918 metres") (`gr-905`);
"fullest ancient account" for the Hymn to Demeter (`gr-907`); Theogony line numbers that sat on the wrong Perseus page (`gr-908`); the botany of the narthex, which had no source (`gr-909`); three Hesiod pages for Pandora against the cap of two (`gr-910`); the golden race "put away" (`gr-911`); Q3 of Deucalion ("the one man Zeus spared"), which was wrong, and the Hesiod brazen race, which does not match the generation Apollodorus says the flood destroyed (`gr-912`);
the Delphi sculptures cited to a translation that never names Delphi (`gr-913`); "Typhoeus has all three marks of monstrosity" (`gr-914`); "an older count at Helicon" in the Muses questions (`gr-915`); "spindle of the universe" in the Moirai (`gr-916`); Phoenix and Amyntor, whom the Iliad passage cited does not name (`gr-917`); the German-language review cited without its chip (`gr-918`);
"Homer draws the moral" of the centaur and the wine, which is the suitor Antinous speaking (`gr-919`); "Tartarus below Hades, twice as far" (`gr-920`); the "half-divine used once" lexical count (`gr-921`); the "double Heracles" the old abstract never told (`gr-922`); four Apollodorus pages for the Labours against the cap (`gr-923`);
the hydra "child of Echidna and Typhon" (`gr-925`); a century and a half "earlier" for Euripides against Pausanias (`gr-925`); the Gorgon "as likely to be male as female, beautiful only from the 3rd century", which is Leeming's error as Topper's review quotes it, not Topper's finding (`gr-927`); the wrongly
dated vases of Theseus and the "by lot" of the tribute (`gr-928`); "the Labyrinth at Knossos is a modern identification", which is not in Whitley's review as cited (`gr-929`); "the oldest text to name her" (`gr-930`); Plato's *Meno* for the walking statues, which is the *Euthyphro* (`gr-931`); Pindar's version as Apollodorus' (`gr-932`); "about fifty" Argonauts for Apollodorus' 44 (`gr-933`);
"the earliest rationalisation" of the fleece (`gr-934`); the Hecate priestess and the "annual rite" at Corinth (`gr-935`). **Glossary entries redrafted:** `Hephaestus`, `Hermes`, `Dionysus`, `Twelve_Olympians`, `Mount_Olympus`, `Persephone`, `Homeric_Hymn_to_Demeter`, `Prometheus`, `Ferula_communis`, `Pandora`,
`Ages_of_Man`, `Deucalion`, `Gigantomachy`, `Muses`, `Moirai`, `Greek_underworld`, `Hero_(Greek_mythology)`, `Heracles`, `Labours_of_Heracles`, `Nemean_lion`, `Lernaean_Hydra`, `Perseus_(mythology)`, `Medusa`, `Theseus`, `Minotaur`, `Ariadne`, `Daedalus`, `Jason_(mythology)`, `Argonauts`, `Golden_Fleece`
and `Medea_(mythology)`, each with its own `date` key (empty for the figures, the date of the text for those whose entry names Hesiod). `Typhon`, `Erinyes`, `Nymph` and `Centaur` were read against the card and left.

**Wrong auto-links** stopped with `<span class="ans-term">`: `water` and `waters` (`gr-901`, `gr-910`, `gr-912`, `gr-916`, `gr-920`, `gr-925`), `behaviour` (`gr-901`, `gr-919`), `gold`, `silver`, `bronze` and `iron` for the races and the metals of arms (`gr-902`, `gr-906`, `gr-911`, `gr-919`, `gr-920`,
`gr-921`, `gr-927`), `clay` (`gr-906`), `settlement` (`gr-910`), `Aratus` (the poet, not Aratus of Sicyon) and `Timaeus` (the dialogue, not the historian) and `Bronze Age` (the myth's race, `gr-911`, `gr-912`), `sheep`, `armour`, `barley` and `Cimmerians` (`gr-916`, `gr-920`),
`Antinous` (the suitor, not Hadrian's favourite), `horse`, `horses` (`gr-919`, `gr-926`, `gr-927`), `councils` (`gr-928`), `marble` (`gr-931`), `Telamon` and `Heraclea` (`gr-933`: the hero and Heraclea Pontica, not the battles). `Thebes` is wrapped on `gr-911` only; on the myth cards the
`Mycenaean_Thebes` key is the Kadmeia, which is the city meant. **Locators:** none added: every card in the thirty-five that lacks one is a god, a hero, a text or a concept (`gr-904`, `gr-916`, `gr-917`, `gr-920`, `gr-933` carry none deliberately, as their plan lines say).

#### `gr-936`–`gr-950` (the rest of B98 and B99, committed second)

Fifteen cards: Bellerophon, Pegasus, Oedipus, the Sphinx, Amphiaraus, the Epigoni, the Judgement of Paris, Helen, the Trojan War, Agamemnon, Achilles, *mēnis*, Patroclus, Hector and Ajax the Great.
Sources 5–8 → 7–10 (the bar by difficulty met; modern share at least half). The Homer cards cite the *Iliad* and the *Odyssey* once each (Butler's whole texts on Project Gutenberg, as the author cap counts a work as one source);
the myth is told as the poem tells it and the modern disagreements are stated as "one view … another" with no scholar named. Checks: the audit finds only `S.chip?` on `gr-936` (an English review of a French-titled book); `check-questions`, `check-cards`, `split-cards --check`,
`apply-wiki-links --check` pass and `check-style` is at its standing count of `number-word` alarms (234 on main, 233 now); every cited URL answers 2xx (160 citations) and `check-citations --card` finds no mismatch on any of the fifteen.

**Date lines.** The Homeric cards print one row dating the text, c. 700 BCE: "Iliad composed" (`gr-936`, `gr-946` to `gr-950`), "Odyssey composed" (`gr-938`) and "In Homer" (`gr-941` to `gr-945`), from Pisano's review of Graziosi, who writes that the poems "cannot have been composed much before 700 BC"; the
old rows "c. 750 – 700 BCE", which no cited source printed, are gone. Hesiod cards: `gr-937` and `gr-939` "Hesiod writing" c. 700 BCE (Howe), `gr-937` with the stater c. 540 BCE (the Canellopoulos Museum's page); `gr-942` the Chigi Vase, c. 650 BCE (Powell);
`gr-940` "Cult introduced 424 – 414 BCE", one study's proposal as the Italian review prints it (the sanctuary's operators say only "the 5th century"). Dropped as bounds, conversions or unprinted: "Olympian 13 464 BCE" (an Olympiad conversion, `gr-936`, `gr-937`),
"Doubted by Herodotus c. 430 BCE", "Stesichorus c. 600 – 550 BCE", "Thucydides c. 410 BCE", "Chest of Cypselus c. 600 – 550 BCE", "Iliadic scenes in art after c. 630 BCE", "Later loves attested 5th century BCE onwards", "Invoked at Salamis 480 BCE", "Grave shown at Thebes 2nd century CE", "Croesus' gifts c. 550 BCE" and "Oropos shrine c. 420 BCE".

**Corrected in the old cards:** the Iliad's Bellerophon does not name Pegasus and Ephyre is not identified with Corinth by any source read (`gr-936`); the coin-myth and gulf-trade claims of Pegasus (`gr-937`); **the 429 BCE of the *Oedipus Tyrannus* is gone**: no source prints it, the card says one edition puts the play in the 430s and another in the 420s, as `docs/greece-chronology.md`
already records (`gr-938`; `gr-939` never printed it); the Sphinx "via Cyprus" and "earliest surviving notice" (`gr-939`); the Herodotus gold shield and spear stood at Thebes, not at Oropos, and "a thousand years" of oracle was no source's (`gr-940`); "the earliest surviving doubt about the authorship of a Greek poem" and "Herodotus names the Epigoni" (`gr-941`);
"Homer alludes to it exactly once", "the reason for the whole war" and the golden apple as the story's original form, which Frazer's note shows to be a late detail (`gr-942`); "no one else in the poem blames her" (`gr-943`); "the last great deed of the age of heroes" (`gr-944`); the mask of Agamemnon and "brother of Menelaus" (`gr-945`);
the Amazon queen and the "hired man" claims for Achilles (`gr-946`); ***mēnis* as "belongs to gods", a contested view stated as fact** (`gr-947`); "elder" and a debate "from the 5th century" for Patroclus (`gr-948`); "eldest son" and "the only fighter shown in a household" for Hector (`gr-949`); Ajax's suicide, which neither the Iliad nor the Odyssey says, now given through the vases and Sophocles (`gr-950`).
**Glossary entries redrafted:** `Epigoni`, `Judgement_of_Paris`, `Helen_of_Troy`, `Trojan_War`, `Agamemnon`, `Mēnis`, `Hector` and `Ajax_the_Great`, each with its own `date` key; `Bellerophon`, `Pegasus`, `Oedipus`, `Sphinx_(Greek_mythology)`, `Amphiaraus`, `Achilles` and `Patroclus` were read against the card and left.
**Wrong auto-links** stopped with `<span class="ans-term">`: `Paris` (the capital of France; every use except the Judgement's own, `gr-942`, `gr-943`, `gr-946`), `Alcmaeon` (Alcmaeon of Croton, `gr-941`), `Telamon` (the battle, `gr-950`), `Egypt` (the modern country, `gr-939`, `gr-943`), `Thebes` (`gr-938` to `gr-940`), `Salamis` and `Pausanias` (`gr-950`),
`Perseus` hand-keyed to `Perseus_(mythology)` (`gr-937`), and the ordinary words `horse`, `horses`, `silver`, `gold`, `bronze`, `goat` and `water` (`gr-936`, `gr-937`, `gr-940`, `gr-949`, `gr-950`). **Locators:** none added; every card here that lacks one is a hero, a text or a concept.

#### `gr-951`–`gr-960` and `gr-966`–`gr-975` (B100 and B102, committed third)

Twenty cards: Odysseus, the Trojan Horse, the Epic Cycle, the *Nostoi*, Clytemnestra, Orestes, the *Apologoi*, Polyphemus, Circe and the Sirens (the Odyssey half of `gr-heroes`); Greek religion, polis religion, the Greek temple, the cult image, the Greek altar, animal
sacrifice, the hecatomb, the libation, Greek priesthood and the temenos (the start of `gr-cult`). The Homer cards cite the *Odyssey* and the *Iliad* once each. Every Bryn Mawr citation on the cult cards was checked against the page: **the reviewer's name on many old
citations was wrong** (the pages name Mikalson, Barletta, Hamilton, Romano, Barbu, Hitch, Flores Rivas and Mackin where the old cards had Steinhauer, Olson, Wescoat, Bookidis, Pirenne-Delforge, Blakely, Cruz, Murray, Egan), and they were corrected from the pages. Checks: the audit finds only `I.none` on `gr-954` (no picture, as planned); `check-questions`, `check-cards`, `split-cards --check`, `apply-wiki-links --check` pass; every cited URL answers 2xx (227 citations) and `check-citations --card` finds no mismatch.

**Date lines.** One row dating the text: the Odyssey cards print `c. 700 BCE` ("Odyssey composed" on `gr-951`, `gr-952`, `gr-955`; "In Homer" on `gr-956`–`gr-960`), from Pisano's review (the poems "cannot have been composed much before 700 BC"); `gr-952` adds the Mykonos jar, c. 670 BCE (Powell's review), and `gr-955` the *Oresteia*, 458 BCE (Halleran's review of Goldhill).
`gr-968` prints `c. 600 BCE` for the architectural orders (Barletta's review of Pedley; the "8th century BCE" of the first temples is in the prose, because a bare century is not a value). **Empty and `undatable`:** `gr-953` and `gr-954` (the sources print only the 8th and 7th centuries, and the late 7th for the *Nostoi*), and the whole cult run `gr-966`, `gr-967`, `gr-969`
to `gr-975` (no fetched source prints a year for a practice or a word; the old rows "Gods named c. 750 – 700 BCE", "In Herodotus c. 430 BCE", "In Thucydides c. 400 BCE", "In Pausanias c. 150 CE" were estimates or the dates of the texts, not of the thing). Dropped: "Read as a sage 4th century BCE – 200 CE" (`gr-951`), "Digests made by c. 100 BCE" (`gr-953`, `gr-954`), "Bones fetched c. 560 BCE" (`gr-956`),
"On the Athenian stage c. 408 BCE" (`gr-958`), "Named by Apollodorus 1st – 2nd century CE" (`gr-960`) and the "In Hesiod c. 700 BCE" row of Circe (`gr-959`: no fetched page dates the lines).

**Corrected in the old cards:** "the argument is better documented than for any other hero" (`gr-951`); the Trojan Horse "as one of ten creatures through which Greeks examine the human", a list entry only (`gr-952`); the vague Cycle dating and the Aristotle page that did not carry the count of tragedies (`gr-953`); "Aeschylus made her the sole killer" and "the sole killer against her son" (`gr-955`);
"Homer treats the deed as settled and approved" and the court-and-acquittal sentence the cited review does not say (`gr-956`); "the word is a modern scholarly label" and "no other voice confirms the monsters" (`gr-957`); "which is why the return takes as long as it does" (`gr-958`); Circeii and "an ancestor in Italy", which the Theogony passage does not say, and the men turned into "domestic pigs
rather than wild boars" (`gr-959`); the Sirens' contest with the Muses without Pausanias (`gr-960`); "no creed and no clergy", cited to Herodotus 2.53, which says no such thing (`gr-966`); "the city owned the sanctuaries and appointed the officials by election or lot" (`gr-967`); the invented list of armour, plate and jewellery in the temple's treasury, and "the building carried the god's story on the outside", which overstates
the Parthenon's inside statue (`gr-968`); "washed, clothed, crowned and carried in procession" and Pausanias cited three times (`gr-969`); the Iliad split over two pages and "the one piece of equipment a sanctuary could not do without" (`gr-970`); "above all cattle, sheep, goats and pigs" (`gr-971`); "only a city could pay" and "hecatomb in all but the number", the poem itself calling the Pylos
sacrifice a hecatomb (`gr-972`); "the commonest religious act" and "no altar, no priest, no animal" (`gr-973`); "several hundred women known by name" and "Gelon ruled Syracuse" (`gr-974`); "in classical Greek the word means a sanctuary's ground and very little else" (`gr-975`). **Glossary entries redrafted:** `Trojan_Horse`, `Epic_Cycle`, `Nostoi`, `Clytemnestra`, `Orestes`, `Apologoi`, `Polyphemus`, `Circe`, `Siren`, `Ancient_Greek_religion`,
`Polis_religion`, `Ancient_Greek_temple`, `Cult_image`, `Greek_altar`, `Animal_sacrifice`, `Hecatomb`, `Libation`, `Greek_priesthood` and `Temenos`, each with its own `date` key.
**Wrong auto-links** stopped with `<span class="ans-term">`: `Lichas` (the commissioner of 412 BCE, not the Spartan of Herodotus, `gr-956`), `reconstruction` (`gr-953`, `gr-954`), `space` (Lebensraum, `gr-975`), `pastoral` (`gr-958`, `gr-974`), and `horse`, `gold`, `silver` and `water` (`gr-952`, `gr-968`, `gr-969`, `gr-970`, `gr-971` to `gr-973`, `gr-975`).
`Pausanias` opens the travel writer's key, which is right on these cards, and is not wrapped (a first draft had wrapped it on `gr-915`, `gr-950` and `gr-968` – `gr-970`; the wrap was taken out). **Locators:** none added; none of the twenty is a place with a dot to add (`gr-970` keeps its Olympia dot).

#### `gr-961`–`gr-965` (B101, committed fourth)

Five cards: Scylla and Charybdis, Calypso, Penelope, Telemachus and Aeneas in Greek myth (the end of `gr-heroes`). Sources 5–6 → 8–9; the Odyssey is one source (Butler's whole text) with one Murray page for the bed token; `gr-965` had no modern scholarship at all and now has five modern sources. Where the sources part the card says whose: the web of Penelope is the
suitor Antinous's account (the narrator does not tell it), Homer's Dia against the later Naxos (`gr-930`), Strabo's rival voyages of Aeneas against Homer's Aeneas who stays and rules at Troy (`gr-965`). **Date lines.** `gr-961` to `gr-964` print "Odyssey composed 750 – 700 BCE", the most probable range one review reports, said to be that review's in the prose; it ends where the collection's convention
(c. 700 BCE, "not much before 700", Pisano) sits, and the two do not contradict each other; `gr-965` prints the Iliad c. 700 BCE and the Hymn to Aphrodite c. 675 BCE (the translator's table, via Holmberg). Dropped: "In art from c. 450 BCE" (`gr-961`), "In Hesiod c. 700 BCE" (`gr-962`, `gr-965`: the closing lines of the Theogony are not dated by any fetched page).
**Corrected in the old cards:** the review of Hopman's *Scylla* credited to Gainsford is by Francese, and the review credited to Louden is by Sammons (`gr-961`, `gr-964`); the delay "pattern" and the landscape of Ogygia (`gr-962`); "poets will sing for ever" of Penelope, where the ghost says the immortals will compose a song (`gr-963`); Telemachus "about twenty" (`gr-964`);
"the only major Trojan the poem promises a future" as the card's own first sentence, now Poseidon's words (`gr-965`). **Glossary entries redrafted:** `Scylla`, `Calypso`, `Penelope`, `Telemachus`, each with its own `date` key; `Aeneas` is shared with Rome's card, contradicts nothing here and was left. **Wrong auto-links:** `water` (`gr-961`) and `Antinous` (the suitor, not Hadrian's favourite, `gr-963`).
Checks: the audit, `check-questions`, `check-cards`, `split-cards --check` and `apply-wiki-links --check` pass; every cited URL answers 2xx (53 citations).

#### `gr-976`–`gr-980` and `gr-991`–`gr-995` (first halves of B103 and B104, committed fifth)

Ten cards: the votive offering, the oracle, the Delphic oracle, the Pythia and the Delphic maxims; Eleusis, mystery cult, Orphism, the Dionysiac mysteries and Asclepius. Sources 5–6 → 6–9. Herodotus and Pausanias are held to two sources each, the Bryn Mawr reviews' reviewers are read off the pages, and **the five foreign-language reviews that stood without a chip now carry one**
(Spanish, Italian and French: `gr-977`, `gr-978`, `gr-979`, `gr-991`, `gr-992`, `gr-994`). Checks: the audit, `check-questions`, `check-cards` and `apply-wiki-links --check` pass; every cited URL answers 2xx (116 citations) and `check-citations --card` finds no mismatch.

**Date lines. Empty and `undatable`** on nine of the ten: no fetched source prints a year for a practice or a word, and a bare century gives no sort year (the old rows "In Herodotus c. 430 BCE", "In Pausanias c. 150 CE", "In Plato c. 380 BCE", "In Demosthenes 330 BCE", "Megaron B c. 15th century BCE" and "Pyre A c. 8th century BCE" were estimates of the authors' dates or bare centuries; the silence between the 11th century and the mid-8th century BCE at Eleusis, and the late-7th-century rise of the oracle, stay in the
prose, where the sources print them as centuries; the Bacchanalia decree's 186 BCE stays in the prose of `gr-994`). `gr-995` prints "Reached Athens" 420 BCE (the cult's arrival on the Athenian acropolis, as Marx-Wolf's review has it) and drops "In Homer c. 700 BCE".

**Corrected in the old cards:** the votive card's "largest body of physical evidence Greek religion has left" and "rarely thrown away" (`gr-976`); "thousands survive" at Dodona and "colonies, wars and laws" as the questions put to it (`gr-977`); Themistocles' reading of the wooden wall and the year 480, neither in the page cited (`gr-978`); **both card and glossary said Pausanias reports no male prophet at Delphi,
when he quotes a hymn naming Olen as the first prophet and says tradition reports *no other* man** (`gr-979`); the "forecourt" of Delphi, which Pausanias calls the fore-temple, and Plato's seven, where it is Pausanias who says the seventh on Plato's list is Myson, not Periander (`gr-980`); "twenty kilometres west" of Athens, where no source gives the direction, and the Hymn making the place the goddess's own choice (`gr-991`);
the unsourced list of other cults (`gr-992`); the Plato "spells" sentence, which is 364c and not about Orpheus (`gr-993`); Demosthenes' "boyhood" service, where the speech says manhood, and "open to women as well as men" (`gr-994`); "a mortal physician in the earliest poetry" and "something over 170 cult sites" (`gr-995`). **Glossary entries redrafted:** `Votive_dedication`, `Oracle`, `Delphic_oracle`, `Pythia`,
`Delphic_maxims`, `Eleusis`, `Greco-Roman_mysteries`, `Orphism_(religion)`, `Dionysian_Mysteries` and `Asclepius`, each with its own `date` key (empty). **Wrong auto-links** stopped with `<span class="ans-term">`: `cult` and `cults` (the alias of the mystery-cult key, on the cards that do not mean it: `gr-991`, `gr-993` to `gr-995`), `reconstruction`, `gold`, `silver` and `bronze`
(`gr-976`, `gr-977`, `gr-991`, `gr-993` to `gr-995`). **Locators:** none added.

#### `gr-986`–`gr-990` and `gr-996`–`gr-1000` (B104 and B105, committed sixth)

Ten cards: the Panathenaia, the festival calendar, the Thesmophoria, the Anthesteria and the Eleusinian Mysteries; Epidaurus, incubation, hero cult, Greek funerary practice and the curse tablet. Sources 5–6 → 6–8. Every foreign-language review that stood without a chip has one (`gr-997` Italian, `gr-999` Spanish, `gr-1000` German); the unchipped French review (Bonnet's, of a book by Parker)
that the old Panathenaia, calendar, Thesmophoria, Anthesteria and Mysteries cards cited for claims it does not carry was dropped from all five. Checks: the audit, `check-questions`, `check-cards` and `apply-wiki-links --check` pass; every cited URL answers 2xx (103 citations) and `check-citations --card` finds no mismatch.

**Date lines.** `gr-986` prints the Greater festival, 566 BCE ("one view", Meyer's review, and the prose says so), and the killing of Hipparchus, 514 BCE (Lateiner's review; Thucydides prints no year); `gr-996` the arrival of the cult at Athens, 420 BCE (Marx-Wolf's review) and the Tholos begun about 365 BCE (Miles's review; another review puts the building programme at 400 – 350 BCE, so the prose says "about");
`gr-997` *Wealth* staged, 388 BCE (Anderson's review of Sommerstein); `gr-999` Solon's laws, 594/593 BCE (Whitehead's review), and the public funeral of 431 BCE (Baebler's review); `gr-1000` the span 500 – 250 BCE over which the curse tablets spread (Dreher's review of Lamont's study). **Empty and `undatable`:** `gr-987` to `gr-990` and `gr-998` (no source prints a start year for a festival,
a cult or the Mysteries; the draft for `gr-990` kept "Profaned 415 BCE" as its only row and `gr-998` "Brasidas died 422 BCE", and both rows were taken off the line because they date a scandal and a death, not the cult, and would have given the term a sort year that is not its own; the years stay in the prose). Old rows dropped: "In Thucydides c. 400 BCE", "In Herodotus c. 430 BCE", "In Pausanias c. 150 CE",
"Marathon 490 BCE" (`gr-987`), "Sanctuary from c. 6th century BCE" and "Temple and statue c. 370 BCE" (`gr-996`), "Tomb cult from c. 10th century BCE" and "Orestes' bones c. 560 BCE" (`gr-998`), "In Plato c. 375 BCE" (`gr-1000`) and the draft's own "Corinth's fall 146 BCE" row (`gr-996`: another event's date).

**Corrected in the old cards:** the prize of the Panathenaia as "a jar of oil rather than a wreath" and the procession's route from the Kerameikos, which no source gives (`gr-986`); month-naming after festivals, which no source supports (`gr-987`); "camping" and "officers of their own" for the Thesmophoria, and Herodotus as "the earliest witness" (`gr-988`); "February", "the twelfth day", "three days" and "hundreds of jugs" for the Anthesteria (`gr-989`);
"women and slaves included", "held for a thousand years" and "more than twenty kilometres of road" for the Mysteries (`gr-990`); "east coast, a few kilometres inland, the most famous healing shrine in Greece" and a Roman senator "in the second century CE" (`gr-996`); "Aristophanes gives the fullest picture" and the cakes burnt on the altar (`gr-997`); the enormous coffin of Orestes, now Godley's twelve feet (`gr-998`);
"before dawn, at home" for the funeral (`gr-999`); "Plato knows the practice and dislikes it", when the passage is about begging priests (`gr-1000`). **Glossary entries redrafted:** `Panathenaia`, `Ancient_Greek_calendars`, `Thesmophoria`, `Anthesteria`, `Eleusinian_Mysteries`, `Epidaurus`, `Incubation_(ritual)`, `Ancient_Greek_funeral_and_burial_practices` and `Curse_tablet`, each with its own `date` key (empty); the `Hero_cult` entry was read against `gr-998` and left.
**Wrong auto-links** stopped with `<span class="ans-term">`: `Lichas` (the commissioner of 412 BCE, not the Spartan of Herodotus, `gr-998`), `Tholos` (the tomb, `gr-996`), `Italian` (`gr-1000`), `council` (`gr-987`), `Egypt` (`gr-988`), `cult` and `cults` (the alias of the mystery-cult key, `gr-986`, `gr-996`, `gr-997`), and `gold`, `silver`, `marble`, `coin`, `horse`,
`armour` and `reconstruction` (`gr-986`, `gr-990`, `gr-996`, `gr-999`, `gr-1000`). **Locators:** none added; `gr-998`, `gr-1000` and `gr-999` keep the dots they have.

#### `gr-981`–`gr-985` (the rest of B103, committed seventh)

Five cards: the omphalos, the oracle at Dodona, the Delphic amphictyony, divination and the crown games. Sources 5 → 6–8. `gr-981` had three Bryn Mawr reviews that never mention the omphalos; it is rebuilt on an open-access chapter on the omphalos itself (Kristensen), Frazer's commentary (for the shape and size on vases and coins, hedged as an early commentator), Plutarch, Strabo and Pausanias.
`gr-985` had three Pausanias sources and now has one; `gr-983` had one Aeschines speech cited as two pages that never held the lines cited. Checks: the audit finds only `S.chip?` on `gr-983` (an English review of a French-titled book); `check-questions`, `check-cards` and `apply-wiki-links --check` pass; every cited URL answers 2xx (53 citations) and `check-citations --card` finds no mismatch.
**Date lines.** `gr-983` prints the Crown Trial, 330 BCE, as "Speech given" (Engels' review; the card's Cirrha story is Aeschines' account in that speech, which the prose says); `gr-985` prints "Pythian founded" as 586 or 582 BCE, the two figures Childs' review gives (the chronology file already held them). **Empty and `undatable`:** `gr-981`, `gr-982` and `gr-984` (the old rows "In Strabo c. 20 CE", "In Pausanias c. 150 CE",
"In Herodotus c. 430 BCE", "Lead strips c. 550 – 50 BCE" and "In Plato c. 370 BCE" were estimates, and the strips and the oak are dated by sources only in centuries, which the line cannot sort; the 6th to 1st centuries of the strips, the early 4th century of the first temple at Dodona and the late 6th century of Delphi stay in the prose). **Corrected in the old cards:** "a carved stone of that shape survives, though it is Hellenistic or Roman",
which the three reviews cited do not say, and "geographers doubted Delphi's claim", which is not in Strabo (`gr-981`); the glossary entry's "Herodotus was told at Dodona that a priestess was carried off from Thebes" (he was told it by the priests in Egypt) and its "Plato has a speaker say the first prophecies came from an oak" (`gr-982`); "tribes... controlled the land and finances", "drew Athens, Thebes, Sparta and Macedon in" and "the city has been
written out of its history", none in the review cited (`gr-983`); "a travelling seer who read entrails... flight of birds and dreams" cited to a general textbook that never mentions seers, and the French review without its chip (`gr-984`); "two games fell in each Olympiad", the title *periodonikes* and "the pine was the Isthmian crown", which Pausanias does not say (`gr-985`). **Glossary entries redrafted:** `Omphalos`, `Dodona`, `Delphic_amphictyony`, `Divination`
and `Panhellenic_Games`, each with its own `date` key (empty). **Wrong auto-links:** `marble`, `iron`, `limestone`, `reconstruction` (`gr-981`), `council` (`gr-983`), `Thebes` and `Egypt` in "Thebes in Egypt" (`gr-982`). **Locators:** none added.

#### Pictures for `gr-901`–`gr-1000` (own commit)

Every one of the hundred pictures was looked at, the old ones included (`cm.py info` for width, author and licence, a downloaded thumbnail read by eye, `check-image-free.js` before any new file), and the 94 that remain were looked at once more on contact sheets after they were applied; every `src` is the standard thumbnail on `thumb.wikimedia.org` (the largest of
1920, 1280 and 960 pixels that does not exceed the file) and every one answers 200. **94 of the hundred now carry a picture; 6 carry none**, where all hundred carried one before. A second reading of every credit against its Commons file page found that **many of the old and of the draft credits named the wrong person**: a museum for the photographer (`gr-943`, `gr-945`, `gr-946`, `gr-948`, `gr-961`), a vase painter
for the photographer (`gr-917`, `gr-924`, `gr-933`), a photographer assumed from a neighbouring card (`gr-956` was credited to Jastrow and is Bibi Saint-Pol's), a derivative's uploader for the original's author (`gr-969`, Marsyas), and a title for an author (`gr-906`, `gr-936`, `gr-947`); eleven kept cards had a credit with no file-page URL, and sixteen kept cards still carried the upload host or a non-standard width.
All were rewritten from the pages. The kept `gr-934` had been the Commons crop of its own file; the whole photograph of the cup replaces it.
- **Replaced by another file (30):** `gr-910` the Niobid Painter's krater, whole, for the wrong side of the same vase in a cluttered case; `gr-918` the votive relief of Agathemeros for a crop; `gr-920` an Apulian krater of the underworld for a figure at its threshold; `gr-921` a marble votive relief to a hero for a vase of two warriors; `gr-922` Heracles and Apollo over the tripod for the infant strangling serpents, which the card no longer tells;
  `gr-936` a Greek cup for a Roman mosaic with no real author; `gr-937` the bronze Pegasos for a coin of Syracuse; `gr-939` the Naxian sphinx; `gr-943` a vase of Helen and Menelaus for a Roman fresco; `gr-946` Achilles and Ajax at the dice (not an Iliad scene, said so); `gr-952` the Mykonos jar's horse for a band that showed the sack; `gr-953` the Kleophrades Painter's *Iliou Persis* for the Tabula Iliaca, whose Greek captions are burned in;
  `gr-955` Collier's painting, imagined and said so, for Guérin's; `gr-956` Orestes, Electra and Pylades at the tomb; `gr-959` a cup of Odysseus' men turned into animals for Waterhouse's painting; `gr-962` Lairesse's painting; `gr-966` a calyx-krater of cult at a herm; `gr-970` the altar at Delphi; `gr-972` another slab of the Parthenon frieze, with its bull;
  `gr-973` an Attic lekythos of a libation; `gr-974` the priestess statue from Priene; `gr-975` an Athenian *horos* of the *temenos* of Athena; `gr-977` the ruins at Dodona for a lead strip with a museum label; `gr-980` the Roman skeleton mosaic with "gnothi sauton" for the Baalbek sages; `gr-982` the temple and the oak at Dodona for the theatre; `gr-983` an inscribed amphictyonic law for a valley;
  `gr-985` the stadium at Nemea for the vaulted passage at Olympia; `gr-986` a Getty Panathenaic amphora for one in glare; `gr-990` the whole Great Eleusinian relief for a crop; `gr-997` the abaton stoa at Epidaurus for the Oropos stoa.
- **Kept or re-captioned, the same file (64):** each re-measured, its `src` normalised to the standard thumbnail, its description cut back to what the file page says (dates, find-spots and sizes no page printed were dropped: `gr-946`, `gr-994`, `gr-999`) and its credit read off the page. Later paintings of the right subject say they are later and imagined (`gr-912` Rubens, `gr-955` Collier, `gr-957` Hayez, `gr-962` Lairesse);
  Roman works say they are Roman (`gr-902`, `gr-915`, `gr-923`, `gr-927`, `gr-931`, `gr-935`, `gr-947`, `gr-995`). Three mosaics carry the lettering of the mosaic itself, the names of the figures or the maxim (`gr-916`, `gr-931`, `gr-980`), as the vases of the earlier batches carry theirs; a small stand number shows in `gr-937`.
- **Removed (5) or none (1):** `gr-911` Cranach's painting, which shows only the golden age; `gr-913` the Athena and Alkyoneus slab with a museum label in frame; `gr-941` the urn of the *first* expedition, a stand-in; `gr-944` the Polyxena sarcophagus, one episode; `gr-964` the Chiusi skyphos, which is not a Telemachus scene (Lefkowitz's review says it matches no scene of the *Odyssey*);
  `gr-954`, a lost poem, had none and the plan says none. **An open item:** a second pass could look again for a vase or relief for the five removed cards (the Epigoni, the Trojan War, Telemachus, the Ages of Man, the Gigantomachy) once a free unlettered file of 960 pixels or more exists.
