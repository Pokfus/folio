# Modern scholars named in backgrounds — the cards to fix

**The rule** (`CLAUDE.md` golden rules, `docs/card-authoring.md` "Background"): a history or geography card's
background never names a modern scholar — one **born after 1800** — with two exceptions: whoever **coined,
devised or discovered the answer term** (Thomsen and Lubbock on the three-age system, Dubois on *Pithecanthropus*,
Wrangham on the cooking hypothesis), and writers of the period itself. A person named for what they DID rather
than what they argued — an explorer, a general, a witness, an official — is not a scholar for this rule. Science
and philosophy collections are exempt. Never mention Wikipedia in a background. Written 2026-12-05, on request,
after Egypt and India cards were found still naming them a day after the rule was written; refined the same day
(born after 1800, the discoverer exception).

**How the list is made.** `node .claude/scholar-names.js --list` reads every in-scope card, takes the personal
authors of its own sources, and reports a surname the background contains, unless:
- the card's entry in `.claude/scholar-allow.json` lets it through (`{cardId: {Surname: "VERDICT: why"}}`);
- it is in the answer, or is a historical figure with a glossary term;
- the author was born before 1800 (`.claude/scholar-births.json`, filled from Wikidata by
  `NODE_USE_ENV_PROXY=1 node .claude/scholar-births.js`; with no birth year, a work printed before 1830).

The allowlist was written from a reading of all 1,220 remaining name-in-sentence pairs (2026-12-05): 467 were
modern scholars (the list below); 53 coined or discovered the answer (ORIGINATOR), 417 were actors not scholars
(ACTOR), 155 were born before 1800 where the birth cache had the wrong person (PRE1800), and 128 sentences
named someone else of the same surname (NOMATCH). `add-card.js` refuses a NEW named scholar through the audit
gate's `B.modern-scholar` rule; a name the shipped card already had is printed as a lead.

**What it misses.** A scholar the background names but no source cites, and a modern book cited in translation.

**How to fix a card.** Restate the view without the name ("one radiocarbon model puts it…", "an older reading
held…") and leave the name in the footnote; `node .claude/add-card.js <patch.json> --replace` then accepts it.
A name the rule allows goes in `.claude/scholar-allow.json`. Re-run `node .claude/scholar-names.js --list --md`
and replace the list below when cards are fixed.

**The sweep of 2026-12-05.** The 362 cards listed that day were all read: 327 backgrounds were reworded through
`add-card.js --replace`, and the other 35 were cleared by allowlist entries alone. For 69 of them the rewrite first
needed a fault the shipped card already had put right, on the owner's word ("you may cut content, just make sure
they conform"): a source no footnote pointed at was read and its marker put on a claim it supports, or the source
was dropped or replaced where it supported nothing or could not be reached; a card below its difficulty's source
bar gained open editions read at the cited pages; a background off its shape was cut to two blocks of five.

## The list — flagged: 0 card(s) name a modern scholar (born after 1800) in the background
