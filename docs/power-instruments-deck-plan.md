# Power Instruments — the deck plan

The running order for a **personal 300-card deck** for the Leiden minor course **Power Instruments** (Minor
Global Affairs, Faculty of Governance and Global Affairs, 2026; instructor Anna van Zoest). Card numbers are
`pi-001` to `pi-300`; they are plan numbers only — the deck's own card ids are made when it is built.

**State: ALL 300 CARDS WRITTEN (28 Nov 2026) — Parts 1, 2 and 3 of 3.** The plan was drawn from text that was read: the
five lecture decks (slide text, speaker notes and OCR of the slide pictures), 24 readings and the syllabus. Part 1 =
`pi-001`–`100` (all of deck 1, the first 38 of deck 2); Part 2 = `pi-101`–`200` (the last 7 of deck 2, all of deck 3, the
first 43 of deck 4); Part 3 = `pi-201`–`300` (the last 7 of deck 4, all of decks 5, 6 and 0). Each card was written
from its source passage, then fact-checked against the text by a second reader (21, 12 and 18 of the three parts'
100 cards needed a correction; all applied), validated by `build.js` (which also refuses editing markers such as
"CHECK:" in card text — three had slipped into Part 2 and were removed), and import-tested in a real browser (all
300 survive import → store → export unchanged). Cards, build script and the built files live in
`.claude/personal-decks/power-instruments/` (`batches/`, `build.js`, `verify-import.js`,
`power-instruments-part1.folio-deck.json`, `…part2…`, `…part3…`). **Not covered, by design:** Lecture 7 and the
Lecture 6 slides (not supplied), and the readings named on the syllabus but not in the folder (see "Source status").

**The deck is handed over in three PARTS (1–100, 101–200, 201–300), each its own deck file** (`powerinstr1`…),
because Folio's importer never overwrites: importing a longer file later would make a second copy with none of
the first copy's study progress. Subdeck names are the same in every part, so a lecture can still be studied as
one by choosing its subdecks.

## What this is — and what it is not

It is **not a Folio collection.** It is not in `COLLECTION_TREE`, `data.js`, `CLAUDE.md`'s collection table or any
`*-card-plan.md` test, and it never appears on the Collections page. It is a **community-style deck**: one
`power-instruments.folio-deck.json` file (`{ folioDeck: 1, meta, cards, gloss }`, the format `uDeckExport` writes
and `uDeckImportText` reads — `docs/community-decks.md` "Deck files"), which the owner imports in the Studio and
studies like any deck of their own. It is the sibling of `docs/gateway-to-global-affairs-card-plan.md` (Leiden's
other course, which *is* in the tree) in how it is planned, and unlike it in where it lives.

**One deck, seven subdecks** (`sub` on each card): a card is filed under its lecture, so the reader can study
one lecture before the exam or all of them.

## Where the content comes from

**Only the course's own texts: the lecture slides (and their speaker notes), the set readings, and the syllabus.**
No outside research, as for `gga-057` onward. The rules:

- **A card may not assert more than its source does.** Where a source is the only authority for a claim, the
  card says whose claim it is ("according to Mearsheimer…", "in the brief's scenario…").
- **Lines marked `[notes]` rest on speaker notes that are visibly AI-drafted summaries** (they end "Would you like
  me to…"; the Lecture 1 cases, the Vienna slide, much of Lectures 3–5). They are *the lecturer's chosen material*, so they are carded, but
  the card words them as "the lecture's reading of…", never as scholarship.
- **A `[CHECK]` is a decision the card-writer must settle against the text** (a conflict between two course
  texts, a figure that differs, a picture too noisy to trust). Each is explained in its deck's notes. Nothing
  marked `[CHECK]` is written as settled fact; where it cannot be settled the card carries the caveat.
- **Locators**: `s12` is slide 12 of that lecture's deck (every one checked by script against the slide text);
  `L3 s9` is a slide of another lecture; a reading is `Author p.N`, where **N is the PDF page**, not the journal
  page (Nye 2008: journal page = PDF page + 93; Axyonova & Lozka: + 555; Waltz: + 20; Wendt: + 390; the NSS runs
  4 pages ahead of its printed numbers). A card's source line says "PDF p.N".
- **A source line ends ` [Course material]`**, the form `add-card.js` lets off the link rule in the GGA deck.
- Plan lines are subjects, not answers; the blanked or asked-for term is chosen when the card is written.

**The type codes** at the start of each line say what shape of card the subject wants: `[def]` a definition,
`[dist]` a distinction, `[claim]` a named author's or institution's argument, `[case]` the load-bearing facts of a
case, `[fig]` a number, date or name, `[list]` an enumeration, `[apply]` which lens or instrument explains X how,
`[resp]` a policy response or dilemma. Across the 300: see "The shape".

## The card (proposed — confirm before batch 1)

A plain **Basic card** (the deck needs no custom card type): `question` (a full question; for `[list]` the
list is the answer, kept to ≤ 7 items), `answer` (1–3 sentences, the thing to recall), `abstract` (the detail and
the exam angle, ≈ 40–90 words — what a lecturer would want an essay to *do* with it), `sources` (the locator
as a citation, each ending ` [Course material]`), `sub` (the lecture). British spelling, metric first, English only.
Before the first batch a 5-card trial deck is imported in a real browser to confirm that `abstract`, `sources`
and subdecks all render and that the deck survives export → import.

## Source status — what was actually in hand

Delivered in four archives. **The lecture files are numbered by the order they were given, not by the syllabus:**
`Lecture 2 PI` is SOFT power (3 Nov) and `Lecture 3 PI` is HARD power (11 Nov), the reverse of the syllabus. The
decks here follow the slides. Slide 1 of Lecture 4 is dated "2025" (a typo for 2026).

| Source | State | Deck |
|---|---|---|
| Syllabus (14 pp.) | complete | 0 |
| Lecture 1 — *Context and concepts of power* (28 Oct) | all 22 slides; slides 12, 15, 19–21 are AI-drafted notes; wordcloud and map pictures unreadable | 1 |
| Slaughter, "International Relations, Principal Theories" (2011) | complete (7 pp.); English School and critical approaches left uncarded | 1 |
| Waltz, "Realist Thought and Neorealist Theory" (1990) | complete (scanned, OCR) | 1 |
| Wendt, "Anarchy is What States Make of It" (1992) | complete (35 pp.) | 1 |
| Carney, Davos speech, 20 Jan 2026 | complete (6 pp., OCR) | 1 |
| Nye, "The End of Soft Power?" (*National Interest*, 2024) | complete (5 pp., OCR) | 1 |
| *Munich Security Report 2026*, Executive Summary and Introduction | the syllabus pp. 9–35; read; the rest of the 123 pp. not used | 1 |
| AIV, *More of Europe, Less of America* (2025) | **landing page only** (Dutch abstract); the 22-page advice is not in the folder | 1 |
| Carnegie, *BRICS Expansion and the Future of World Order* (2025) | 40 pp. (OCR); introduction and the Brazil, Russia, India and China entries read; the other 12 country entries not | 1 |
| Stubb, Raisina Dialogue address, 5 Mar 2026 | complete | 1 |
| Lecture 2 — *Soft power and public diplomacy* (3 Nov) | all 30 slides; the debate slides 20–21 have no notes; Brand Finance ranking is a noisy picture | 2 |
| Nye, "Public Diplomacy and Soft Power" (2008) | complete (16 pp.) | 2 |
| Axyonova & Lozka, "Diplomacy beyond the state" (2024) | complete (20 pp.) | 2 |
| Lecture 3 — *Hard power and military instruments* (11 Nov) | all 19 slides; slide 16 is the Stewart article pasted whole | 3 |
| Colby, remarks at the NATO ministerial, 12 Feb 2026 | **partial** — the web copy stops mid-sentence on p.4 | 3 |
| Belfer Center, *A New Transatlantic Bargain* (2025) | the web page, which holds the report body; some names lost in OCR | 3 |
| Stewart, "A European Way of War Without the United States" (*Survival*, 2026) | complete (21 pp., OCR) | 3 |
| US *National Security Strategy*, Nov 2025 | 33 pp.; no separate executive summary exists — principles, regions and Europe chapter used | 3 |
| Lecture 4 — *Sharp power, hybrid warfare and Article 5* (18 Nov) | all 26 slides; the Hybrid CoE definition itself is a picture with only its title legible | 4 |
| Lasoen, *Realising the EU Hybrid Toolbox* (Clingendael, 2022) | complete (14 pp.) | 4 |
| DFRLab, *Undermining Ukraine* (2024) | 13 pp. (OCR); the chapter pages are headlines | 4 |
| NATO, "Collective defence and Article 5" | web page (OCR); one trigger condition garbled | 4 |
| Prucková, "Cyber attacks and Article 5" (CCDCOE) | complete (4 pp., re-OCR'd) | 4 |
| Lecture 5 — *Economic statecraft* (24 Nov) | all 20 slides, partly pictures (OCR); slide 6 is an unreadable chart and slide 11 a bare title | 5 |
| CFR, "What Is Economic Statecraft?" (2025) | complete but OCR cut mid-sentence in places | 5 |
| Demarais, Gehrke & Torreblanca, ECFR (11 Jun 2026) | complete (13 pp., re-OCR'd); **a scenario brief, not reporting** | 5 |
| Atalan, Reynolds & Jensen, "AI Biases…" (CSIS, 2025) | complete (5 pp.) | 6 |
| IISS, *The Defence of Europe in a New Era*, ch. 5 (Sep 2026) | complete (26 pp.) | 6 |
| Verdi, "Why the EU needs an AI foreign policy" (ECFR, 2025) | complete (3 pp., re-OCR'd) | 6 |
| **Lecture 6 slides, Lecture 7 slides** | **not supplied** | — |

**Named on the syllabus and NOT in the folder** (never carded; their lectures are thinner for it): Luce (*FT*),
"100 Days of Trump" (*The Economist*), Braw (*Foreign Policy*), Lew & Nephew, Fishman's *Chokepoints*, Gomes &
Okano-Heijmans (Clingendael), Miller's *Chip War*; all of Lecture 7's readings (Rachman, Viner, Lipp, Mace,
Verbeke); the optional readings throughout. Lecture 1's slides name Ikenberry, Nye, Ruggie, Fukuyama,
Mearsheimer, Walt, Diamond, Galeotti, Laruelle, Acharya and Krastev, but no text of theirs was supplied, so those
cards rest on the slide notes alone.

## The shape

| Deck (`sub` on the card) | Cards | Numbers | Mix |
|---|---|---|---|
| 0 · The course and the exam | 20 | 281–300 | the syllabus's framing, the exam, the paper-to-school map |
| 1 · Context and concepts of power | 62 | 001–062 | the four IR schools (Slaughter, Waltz, Wendt), the liberal order under pressure, three cases, Carney, Munich, BRICS, Stubb |
| 2 · Soft power and public diplomacy | 45 | 063–107 | Nye's two texts, the seven tools, measurement, ECFR poll, Ukrainian think tanks as diplomats |
| 3 · Hard power and military instruments | 50 | 108–157 | coercion, deterrence (RAND/Mazarr), Article 5's wording, burden-shifting, Colby, Belfer, Stewart, the US NSS |
| 4 · Sharp power, hybrid warfare and Article 5 | 50 | 158–207 | Walker & Ludwig, the definitions, four incidents, characteristics, responses, dilemmas, Lasoen, DFRLab, Art 5 / Art 4 |
| 5 · Economic statecraft | 45 | 208–252 | sanctions history, Magnitsky, CHIPS/IRA, tools and concepts, circumvention, the BRI (CFR), ECFR's scenario |
| 6 · New frontiers — technology and power | 28 | 253–280 | AI bias (CSIS), an EU AI foreign policy (Verdi), IISS on EDTs for Europe's defence |
| 7 · The power of personality | — | *awaiting slides* | takes `pi-301` onward |

Running order for writing: **by exam weight, not number** — 1, 3, 4, 5, 2, 0, 6 is the suggested order of
batches (about 25 cards each, twelve batches), because the theory and the hard/hybrid/economic lectures carry the
essays. The owner can reorder; numbers never change.

A deck that grows takes the next free numbers at the end (`pi-301` on), never renumbering — the rule that puts
Lecture 7 at `pi-301`.

## Open questions for the owner (none blocks batch 1)

1. **Where the deck lives, and whether it syncs.** A deck imported from a file is **stored only on the device and
   browser that imported it** — Folio does not back a private deck up to the account (`docs/community-decks.md`,
   "Stored only in this browser"). Only a *shared* deck follows the account to a second device, and "Only people
   with the link" sharing needs `.claude/supabase-schema.sql` section 19 run first (and is not a secret; it also
   puts the deck on a server). Which do you want: import on the one device you study on, import the same file
   on each device (each keeps its own schedule), or share by link?
2. **Keep the card files off the public site.** Anything committed to this repo deploys when merged to `main`
   (`docs/` is already served). The cards paraphrase course readings, so the plan proposes: the card batches are
   committed to the working branch for safekeeping but **that branch is never merged**; each finished deck is
   handed over as a downloadable file. This plan document is the only thing that would be safe to merge. Say
   if you would rather the batches were never committed at all (they would then exist only in this session until
   handed over).
3. **The exam format** (`pi-295`): the syllabus says knowledge + essay questions; Lecture 1's slide says two
   essays chosen from four. If it is essays only, decks 1, 3, 4 and 5 should get the extra weight and the
   `[apply]` cards a second phrasing each. Do you know which?
4. **Lecture 6 and 7.** Deck 6 is built from three readings alone and its lecturer's emphasis is unknown (the
   syllabus's norm-setting theme is nearly absent from the readings). If the Lecture 6 slides and the Lecture 7 materials
   arrive, they add cards at `pi-301` on. Deck 6 is also IISS-heavy and granular (quantum sensing, humanoid
   robots): say if you would rather trim it.
5. **The missing readings** above: any that you can export (the *FT* and *Economist* ones, Braw, Lew & Nephew)
   would add cards to decks 2, 4 and 5.

# The list

After the dash: what the line is about, then the **locator** in parentheses. A note is a pointer to the source,
not an answer.

## 1 · Context and concepts of power — `pi-l1` (62 cards)

### Part A — IR theory and the liberal order · `pi-001`–`pi-040`

Source: Lecture 1 slides 7–17 (read in full: slide text, speaker notes and the noisy image OCR; slides 9, 14 and 16–17 are bare titles or lists, the wordcloud and picture OCR on s13–16 is unreadable noise and was not used; slide 8, the UCDP conflict map, was read but not carded). Slaughter, "International Relations, Principal Theories" (6 PDF pages of text, read in full). Waltz 1990, "Realist Thought and Neorealist Theory" (OCR, 17 PDF pages, read in full; locators are PDF pages, journal pages 21–37, so journal p. = PDF p.+20). Wendt 1992, "Anarchy is what states make of it" (35 PDF pages, read in full apart from footnotes; locators are PDF pages, journal pages 391–425, so PDF p.N = journal p.N+390). Slides 12, 13, 15 carry visibly AI-drafted notes, so those lines are marked `[notes]` and attribute the reading to the lecture.

  pi-001  [def] Power, as the lecture's opening definition — Cambridge Dictionary's two senses: ability to control people and events; the amount of political control a person or group has in a country · (s7)
  pi-002  [list] The four principal IR theories and what each puts first — realism: power and survival; liberalism: domestic society and values; constructivism: ideas and norms; institutionalism: rules. [notes] [CHECK: the infographic lists "states are central actors" as shared by all four, yet Slaughter p.3–4 has liberals and constructivists treating non-state actors as fundamental] · (s10)
  pi-003  [dist] How realists, liberals and constructivists see people and rationalism — pessimistic and power-maximising vs optimistic about cooperation vs constructivists' distance from rationalism [notes] · (s11)
  pi-004  [case] The Congress of Vienna, 1815 — an order built after 25 years of revolution and Napoleonic war; Austria hosts, the Concert of Europe follows; the "Kings' Cake" cartoon shows the carve-up [notes] · (s12)
  pi-005  [dist] Vienna read by realism vs liberalism — balance of power against a dominant France, "legitimacy" as rhetoric, vs including France and the Concert as early multilateral diplomacy [notes] · (s12)
  pi-006  [apply] Vienna through constructivism, plain and critical — a shared legitimacy norm and elite identity restored; the critical version asks whose ideas won: top-down, elitist, blind to ordinary Europeans [notes] · (s12)
  pi-007  [apply] Vienna through institutionalism — the Concert as a rule-based institution: regular meetings made behaviour predictable and locked in cooperation among rivals; a forerunner of the UN and NATO [notes] · (s12)
  pi-008  [def] International liberalism as a universalist project (Ikenberry, Nye, Ruggie) — freedom, democracy, human rights; rules for everyone through multilateralism; democracy export up to R2P; free markets and globalisation [notes] · (s13)
  pi-009  [claim] Fukuyama's "End of History" and his later admission — liberal triumph; later he said he missed how great ambition (Trump) could upset the system; the desire for recognition [notes] · (s13–14)
  pi-010  [fig] Larry Diamond's 2016 count — democracy broke down in 27 countries between 2000 and 2015; he names Brexit and Poland, Hungary and Israel drifting illiberal · (s15)
  pi-011  [claim] Mearsheimer's realist critique of liberal order — it needs unipolarity; nationalism resists it; integrating China ended unipolarity; institutions become arenas of rivalry. The lecture's AI summary [notes] · (s15)
  pi-012  [claim] Walt's critique (2016) — elite hubris, failed interventions, hyper-globalisation and domestic backlash; policy failure and bottom-up grievance, not polarity alone. The lecture's AI summary [notes] · (s15)
  pi-013  [list] What is weaponised in 2026 (Galeotti) — trade, energy, migration, data and information; no more compartmentalisation; protectionism as response; international law at risk, Greenland and Iran named · (s15)
  pi-014  [claim] The Global South critique — universalism was always an illusion; growing weight but no seat at the table; if ignored, "we will build an order of our own" [notes] · (s15)
  pi-015  [list] Illiberalism (Laruelle) — sovereignty over cooperation; bilateralism and unilateralism over multilateralism; transactionalism; a stronger executive; distrust of technocracy; traditional values · (s16)
  pi-016  [resp] Adaptation, the other future for liberalism — coalitions of the willing, middle powers, engagement with the Global South, soft power and public diplomacy, leadership in uncertainty; Acharya, Krastev, Leonard · (s17)
  pi-017  [list] Realism's four assumptions (Mearsheimer 1994, via Slaughter) — survival the main goal; rational actors; every state has some military capacity and intentions are unknown; great powers decisive · (Slaughter p.1–2)
  pi-018  [dist] Offensive vs defensive realists — hegemony as the safest strategy (Mearsheimer 2001) vs the stability of balance of power (Waltz 1979); polarity as the key concept · (Slaughter p.2)
  pi-019  [dist] Institutionalism vs realism on cooperation — same anarchic, self-interested, uncertain world, opposite conclusion; realists call law and institutions epiphenomenal, Keohane (1984) sees cooperation as rational · (Slaughter p.2)
  pi-020  [list] Three ways institutions make cooperation work — iterated game and reputation; information on compliance; lower transaction costs and focal points · (Slaughter p.2–3)
  pi-021  [claim] The democratic peace — Kant, Doyle: no war between mature liberal democracies; the fact holds, the theory is missing; Mansfield and Snyder: democratising states are war-prone · (Slaughter p.3)
  pi-022  [claim] Moravcsik's liberal theory — individuals and private groups are the fundamental actors; states represent a dominant part of society; configuration of preferences drives behaviour · (Slaughter p.3–4)
  pi-023  [dist] Constructivism is an ontology, not a rival theory — its counterpart is Rationalism; logic of consequences vs logic of appropriateness (March and Olsen) · (Slaughter p.4–5)
  pi-024  [claim] Aron's six obstacles to a theory of international politics, and Waltz's reply — the first three can be solved by theory, the last three trouble only testing and application · (Waltz p.5, 7–9)
  pi-025  [def] What a theory is, for Waltz — an artifice that isolates a domain and shows how its parts connect; it deals in regularities; its assumptions are "brazenly false" simplifications · (Waltz p.2, 6–7)
  pi-026  [claim] Why Morgenthau never reached theory — he forged concepts ("national interest", "interest defined as power") but never marked off international politics as a domain, and confused foreign policy with international politics · (Waltz p.5–6)
  pi-027  [def] International structure in neorealism — defined by the ordering principle (anarchy) and the distribution of capabilities; it changes when the number of great powers changes · (Waltz p.9–10)
  pi-028  [list] Neorealism's four breaks with realism — the concept of structure, the direction of causation, power, and the treatment of units; the first is the most important · (Waltz p.12)
  pi-029  [dist] Causation in realism vs neorealism — realists run causes one way, from units to outcomes; neorealists add structure; why wars recur although the units vary · (Waltz p.13–14)
  pi-030  [dist] Power as end vs power as means — Morgenthau and Hobbes root power-seeking in human nature; neorealists: combined capability, a means, and states' ultimate concern is security · (Waltz p.14–16)
  pi-031  [claim] Waltz's answer to critics of neorealism's omissions — a theory is mostly omissions; "closeness of fit" would negate it; power dominates ideology in a structural theory · (Waltz p.10–12)
  pi-032  [claim] Wendt's thesis, "Anarchy is what states make of it" — self-help and power politics are institutions made by process, not given by anarchy; three transformations: sovereignty, cooperation, intended change · (Wendt p.4–5)
  pi-033  [dist] Rationalism vs constructivism — neorealists and neoliberals share rationalism: identities and interests given, process changes only behaviour; constructivists make identities and interests endogenous to interaction · (Wendt p.1–2, 4)
  pi-034  [claim] Wendt's critique of Waltz's structure — three dimensions predict little about friends or foes; a fourth is needed, the intersubjective structure of identities and interests; Walt's balance of threats · (Wendt p.6–7, 11)
  pi-035  [apply] Same power, different meaning — US military power means something different to Canada than to Cuba; British vs Soviet missiles; the "distribution of knowledge" · (Wendt p.7)
  pi-036  [list] Wendt's three security systems — competitive (negative identification), individualistic (indifferent, absolute gains), cooperative (collective security); the first two are self-help · (Wendt p.10–11)
  pi-037  [apply] First contact with aliens — threat is constructed by gesture and interpretation, not given by anarchy; the "looking-glass self" and mirrored practices build a security dilemma · (Wendt p.14–15, 17)
  pi-038  [case] Sovereignty as an institution of mutual recognition — Augsburg 1555 and Westphalia 1648; why the US does not take the Bahamas, nor Nigeria Togo; sovereignty is a practice, not a norm set once · (Wendt p.22–25)
  pi-039  [dist] Cooperation among egoists, two readings — game theory (iterated prisoners' dilemma, tit-for-tat) leaves interests fixed; constructivism says cooperating reshapes them, as in a "European identity" · (Wendt p.26–28)
  pi-040  [case] Gorbachev's "New Thinking" as intended identity change — the Leninist consensus breaks, old ideas are re-examined, new practice (altercasting, unilateral cuts) follows, and the West must reward it · (Wendt p.30–32)

#### Notes

- `[CHECK]` on pi-002: the lecture's infographic gives "states are central actors" as a shared assumption of all four theories, but Slaughter (p.3–4, Moravcsik) and the lecture's own notes ("multiple actors") say otherwise for liberalism; constructivism also stresses non-state actors (Slaughter p.5).
- Slide 8 (the UCDP map of state-based conflicts 2025; notes: Ukraine, India–Pakistan, Colombia ELN; "what's missing": trade wars, hybrid attacks under Article 5 such as drone incursions, conflicts with private-sector players) was read but not carded: the map itself is an unreadable picture, and the notes are three bare examples. Could be one `[list]` card if you want it.
- Slide 11's flow chart (OCR) is only partly legible; pi-003 uses the speaker notes, not the chart. Slides 9, 14, 16 and 17 are bare titles or short lists; their lines lean on slide 13 and 15 notes and the slide text.
- Slides 12 and 15 are AI-drafted summaries (emoji headings, "AI summary below"); pi-004 to pi-007, pi-011, pi-012 should be answered as "the lecture's reading", not as established scholarship. The 27-country figure in pi-010 is from a Diamond quotation pasted into the notes (a Foreign Affairs piece, 2016), not from a slide.
- pi-040: the article says "four stages"; the supplied text states the first three explicitly (breakdown of consensus, critical examination, new practice) and the fourth only as alter's reward (p.32). The card should name stages by those labels and not invent a fourth label.
- Slaughter's English School (p.5), Critical Approaches (p.5–6) and conclusion ("none is definitively right or wrong", p.6) are examinable but were left uncarded to keep the slice at 40; pi-023 or a later slice could take them.
- Wendt's predator-state argument (p.17–19) and the "me"/"I" passage (p.29) were not carded. Possible overlap with another slice: the Slaughter and Waltz material on realism may recur in the soft/hard power lectures' theory lines; none seen in my slides.
- Not in the folder from the syllabus for Lecture 1 Part A: Ikenberry, Nye, Ruggie, Fukuyama, Mearsheimer, Walt, Diamond, Galeotti, Laruelle, Acharya, Krastev, Leonard are named on slides but no readings of theirs were supplied; the cards must rest on the slide notes alone.

### Part B — cases and current-affairs readings · `pi-041`–`pi-062`

Source: Lecture 1 slides 19, 20, 21 (the three case studies; each slide's content is only speaker notes, AI-drafted, so every case line is marked [notes] and attributed to "the lecture's reading"). Readings: Carney's Davos speech of 20 Jan 2026 (the file's text layer is garbled, so I OCR'd the PDF; all 6 pages read in full); Nye, "The End of Soft Power?" (June 2024, OCR, full, 2 pages of text); Munich Security Report 2026, Executive Summary (pp. 9–11) and Introduction "Under Destruction" (pp. 13–35) read, with the figure-only pages 15, 16, 23 and 25 skimmed; the AIV item is only a Dutch web landing page (about 1 page of abstract, not the 22-page advice); the Carnegie BRICS paper (OCR, 40 pp.) read for the introduction (pp. 2–5) and the Brazil, Russia, India and China entries (pp. 6–13), not the other 12 country entries; Stubb's Raisina Dialogue speech of 5 Mar 2026 (full text, pp. 2–11). Page numbers are PDF pages (PAGEBREAK count + 1, or form-feed count + 1, which for Munich equals the printed page).

  pi-041  [apply] The lecture's realist and liberal readings of the US–Russia rapprochement on Ukraine — realist: US recalibration and spheres of influence, Ukraine as buffer or pawn; liberal: threat to rules-based order, allies excluded · [notes] (s19)
  pi-042  [apply] The lecture's constructivist and institutionalist readings of the same rapprochement — identity and norm shift (great-power deal-making) versus a bilateral bargain bypassing NATO, EU and OSCE, needing guarantees and monitoring · [notes] (s19)
  pi-043  [case] Beijing parade, 3 September 2025 — what it marked (80th anniversary of Japan's surrender), what was displayed, who attended (Putin, Kim) and which Western states were absent or low-level · [notes] (s20)
  pi-044  [apply] The four lenses on the Beijing parade — realist signalling and alignment (security-dilemma risk), liberal threat to institutions, constructivist identity and WWII memory, institutionalist "new rule-book or spectacle?" · [notes] (s20)
  pi-045  [apply] The four lenses on Carney's "middle powers" speech — realist balancing and autonomy, liberal cooperation, constructivist narrative of a middle-power identity, institutionalist "paradox" of weak institutions yet new coalitions · [notes] (s21)
  pi-046  [list] The warning each lens attaches to Carney's strategy — realist (middle powers cannot constrain great powers), liberal (autonomy turns protectionist), constructivist (others must accept the identity), institutionalist (coalitions lack legitimacy) · [notes] (s21)
  pi-047  [claim] Carney: "a rupture, not a transition" — the rules-based order as a useful but partly false fiction; great powers now use integration as coercion; strategic autonomy answers it, but a world of fortresses is poorer · (Carney p.2–3)
  pi-048  [def] "Value-based realism" in Carney's speech — principled plus pragmatic, "the value of our strength"; note he credits the term to Stubb [CHECK: s21 notes present it as Carney's own] · (Carney p.3; s21)
  pi-049  [def] "Variable geometry" — different coalitions for different issues (Coalition of the Willing, G7 buyers' clubs, TPP–EU bridge); why bilateral dealing with a hegemon is weakness: "on the menu" · (Carney p.4–5)
  pi-050  [resp] Carney's four steps for middle powers to "live the truth" (Havel's greengrocer image) — name reality, act consistently, build what you claim to believe in, reduce the leverage that enables coercion · (Carney p.1,5)
  pi-051  [def] Nye's soft power — attraction rather than coercion or payment, relevant in war and peace but slow and indirect; paired with hard power it is a "force multiplier" (Zelensky example) · (Nye p.1–2)
  pi-052  [claim] Nye on why China's soft power lags — territorial disputes and tight Party control of civil society; soft power is generated by civil society, not governments · (Nye p.2)
  pi-053  [def] "Wrecking-ball politics" and the "demolition men" — destruction preferred to reform, rooted in disenchantment with institutions; the post-1945 US-led order "under destruction" · (Munich p.9,14)
  pi-054  [list] The "Kantian triangle of peace" the Trump administration is attacking — multilateral institutions and law, an open economy and trade, democracy and liberal values · (Munich p.18–21)
  pi-055  [list] The three candidate orders after the wreckage — spheres of influence (Großraumpolitik), a deals-based order, a "neo-royalist" order (Goddard and Newman) · (Munich p.26–27)
  pi-056  [resp] The report's answer for those still invested in a rules-based order — invest in their own power resources, pool them, and credibly show reform is viable · (Munich p.11,34)
  pi-057  [claim] AIV advice "More Europe, less America" (3 June 2025) — Europe must be able to deter and defend within NATO even if the US falls away; Europeanised command structure, financing · [landing page only] (AIV p.1–2)
  pi-058  [fig] BRICS after Kazan — original five, four joined Oct 2024 (Egypt, Ethiopia, Iran, UAE), Indonesia Jan 2025, nine partners; about 45% of population; NDB and CRA with their dates and sums · (Carnegie p.2)
  pi-059  [claim] What BRICS members and aspirants share and where they split — managing American dominance (safe harbour, financing without conditions) versus whether the bloc is anti-American; "against" or only "away from" the West · (Carnegie p.2–5)
  pi-060  [dist] Who pushes the bloc which way — per Tellis, Moscow and Beijing prefer an anti-Western bloc, India and Brazil resist it; India also resists Chinese domination and a BRICS currency · (Carnegie p.5,7,10–12)
  pi-061  [def] Stubb's "values-based realism" — stand by democracy, rights and justice while engaging non-like-minded states, balancing values and interests; his thesis that the Global South decides the next order · (Stubb p.4,8)
  pi-062  [resp] Stubb's three proposals for reform — better representation (UNSC seats for Asia, Africa, Latin America; Bretton Woods, WTO), rules allowing diversity (AI), regional layers; the "New Delhi moment" · (Stubb p.9–11)

#### Notes

- [CHECK] pi-048: the lecture notes (s21) say Carney "advocates what he calls value-based realism"; in the speech he says the approach "rests on what Alexander Stubb ... has termed 'value-based realism'" (Carney p.3). Stubb's own term is "values-based realism" (Stubb p.8). Card should attribute the term to Stubb and Carney's use to the speech, and not mix the two spellings.
- All case lines (pi-041 to pi-046) rest on AI-drafted speaker notes, not on a text the course set. Slide 19's notes cite IISS, CFR, CSIS and Carnegie articles, none of them in the folder, so only the lens interpretations are used, not those articles' claims. Slides 19 and 20 contain no cases beyond the four lenses; the load-bearing facts of the parade (date, anniversary, attendees) come from the notes only.
- The AIV file is only a Dutch landing page with a four-sentence abstract: one line at most, with no figures or recommendation list beyond what pi-057 states. The 22-page English advice named on that page is NOT in the folder.
- The Carnegie file is the whole 40-page paper; I read the introduction and the Brazil, Russia, India and China entries. The other 12 country entries (South Africa, Egypt, Ethiopia, Iran, UAE, Indonesia, Colombia, Nigeria, Saudi Arabia, Senegal, Turkiye, Venezuela, Vietnam) were not read; Russia's three interests and sanctions-proof tools (Carnegie p.8–9) could carry a further card.
- Munich: left uncarded for lack of room: the supporters' "creative destruction" case (NATO 5% spending target by 2035, Gaza ceasefire; p.24) against the critics' "rubble" view (p.26), and the Global South's mixed view of Trump (p.24). Executive summary regional claims (Europe, Indo-Pacific, trade, development; pp. 10–11) may belong to the slice that covers Munich chapters, if any.
- Possible overlap for the coordinator: Stubb and Carney both refer to "values-based realism", and the Stubb speech also names Carney's Davos speech (Stubb p.3); no IR-theory content (Slaughter, Waltz, Wendt) was used, but the four-lens frame of s19–21 uses realism, liberalism, constructivism and institutionalism, which another reader's theory cards will also define.
- Page locators for Carney are the PDF's 6 printed pages (OCR); the source file's own text layer is garbled and unusable.

## 2 · Soft power and public diplomacy — `pi-l2` (45 cards)

Source: Lecture deck `final/Lecture_2_PI.txt` (delivered 3 Nov; syllabus "Lecture 3"), slides 1–30, read in full (text, [NOTES] and OCR). Slides 2–5, 8, 9, 11, 18, 22, 29, 30 are context, pictures or logistics and were not carded; slide 20 has no notes and slide 21 only "Shanghai cooperation organisation", so the "power and profit" and "the West has lost the plot" debates are not carded. Slide 16's ranking is OCR-noisy. Nye 2008 (`p1-nye-2008…`, 15 PDF pages, journal pp. 94–108) read in full; Axyonova & Lozka 2024 (European Security 33:4, 557–575; 21 PDF pages) read in full apart from the references. Locators are PDF pages, not journal pages: Nye PDF p.N = journal p.(N+93); Axyonova & Lozka (A&L) PDF p.N = journal p.(N+555). Slide-note lines are tagged [notes]. Not in the folder and not carded: Luce (FT) and The Economist ("100 Days of Trump").

  pi-063  [def] Nye's definition of soft power as used in the lecture — the ability to affect others to get outcomes through attraction rather than coercion or payment; rests on culture, values and policies · (s12)
  pi-064  [def] Public diplomacy per the USC Center on Public Diplomacy — engaging foreign audiences to strengthen ties, build trust and promote cooperation; "public, interactive dimension of diplomacy", many actors and networks · (s13)
  pi-065  [list] The seven categories of public diplomacy tools — information and communication; cultural; educational and academic; people-to-people; diplomatic engagement and advocacy; digital and network-based; development and value-based · (s14)
  pi-066  [dist] Information and communication tools versus digital and network-based tools [notes] — broadcasting, embassy social media, press briefings versus listening, influencers, virtual exchanges, analytics, cyber diplomacy · (s14)
  pi-067  [fig] Cultural and educational tools with the lecture's named examples [notes] — Goethe-Institut, British Council, Alliance Française, Instituto Cervantes, Confucius Institutes; Fulbright, Chevening, Erasmus+, DAAD, Orange Tulip · (s14)
  pi-068  [apply] Sorting an activity into people-to-people exchange or diplomatic engagement and advocacy [notes] — IVLP, Peace Corps, sports, diaspora versus public affairs sections, Track II, crisis and humanitarian diplomacy · (s14)
  pi-069  [list] Development and value-based diplomacy [notes] — aid and humanitarian assistance, climate and sustainability, human rights and governance programmes, global health (vaccine sharing, pandemic response) · (s14)
  pi-070  [list] Four ways to measure soft power — quantitative indicators, perception surveys, media analysis, case-based research; what each measures [notes] · (s15)
  pi-071  [def] Digital, subnational and normative soft power [notes] — the three newer dimensions the lecture flags for measurement: online ecosystems, cities/NGOs/universities, shaping international norms · (s15)
  pi-072  [fig] How Brand Finance measures soft power [notes] — three KPIs (familiarity, reputation, influence) and 35 nation-brand attributes in eight pillars, driver analysis of respondents · (s16)
  pi-073  [fig] The Global Soft Power Index 2025 at a glance — all 193 UN member states, 170,000+ respondents, 100+ markets, scores out of 100; the United States first at 79.5 · (s16) [CHECK: OCR is noisy; later ranks and scores (China 72.8? UK 72.4?) not legible enough to card, verify against the Brand Finance report]
  pi-074  [case] Spain as the fastest-growing developed nation brand [notes] — 26% rise in nation brand value; retail, healthcare, real estate, professional services; corporate brands like Santander and Zara shape perception · (s16)
  pi-075  [fig] The ECFR poll "Alone in a Trumpian World" — taken November 2024, right after the US election, 28,549 people in 24 countries; third in a series with Oxford's Europe in a Changing World project · (s17)
  pi-076  [claim] The four findings of the ECFR poll [notes] — Europeans nearly alone in mourning Trump; a "normal" great power in an à la carte world; belief he will end wars; EU seen as equal to US and China · (s17)
  pi-077  [resp] What ECFR tells Europeans to do [notes] — recognise a more transactional world, use their perceived strength, and not lead a global liberal opposition or hark back to the post-cold-war order · (s17)
  pi-078  [case] Panda diplomacy — giant pandas as a Chinese tool, perhaps from the Tang Dynasty (618–907 CE); 2024 San Diego arrivals versus recalls from US and Edinburgh zoos [notes] · (s10)
  pi-079  [dist] Is public diplomacy "propaganda with better manners"? [notes] — agree: same aim, image management, one-way telling, Cold War cultural programmes; disagree: ethical intent, attraction, reciprocity, exchanges · (s19)
  pi-080  [def] Public diplomacy as defined by the Dutch Ministry of Foreign Affairs communications director — states and other international actors building relationships with foreign publics for mutual understanding, trust and influence · (s23)
  pi-081  [list] The seven principles of public diplomacy from the guest speaker's own experience — dialogue, long-term trust, credibility, culture and exchange, not only diplomats, serves branding and policy, be creative · (s24)
  pi-082  [case] The Dutch ministry's showcased activities — Holland on the Hill (US), the Ukraine photo exhibition in Nicosia with Ukraine's foreign minister, Chinese queer artists to World Pride Amsterdam, the Expo 2025 Osaka pavilion · (s25–28)
  pi-083  [def] Nye's three ways to affect others, and smart power — sticks, carrots, attraction; hard power versus soft power; smart power as the effective combination of the two · (Nye p.1, 14–15)
  pi-084  [dist] Soft power versus influence and persuasion, and resources versus outcomes — attractive power; the resource-outcome gap holds for all power (British and French tanks outnumbered Germany's in 1940) · (Nye p.2)
  pi-085  [list] The three resources of soft power and the condition on each — culture where attractive, political values when lived up to at home and abroad, foreign policies when seen as legitimate · (Nye p.3)
  pi-086  [dist] Soft power versus public diplomacy — PD as the government instrument to mobilise soft-power resources toward foreign publics; why broadcasting unattractive content fails (Hollywood films, VOA) · (Nye p.2)
  pi-087  [fig] How state public diplomacy developed to 1943 — Alliance Française 1883, Wilson's Committee on Public Information 1917 under Creel, State Department Division of Cultural Relations 1938, OWI 1942, VOA by 1943 · (Nye p.3–5)
  pi-088  [dist] The Cold War split in public diplomacy — slow cultural media (art, books, exchanges, "trickle down") versus fast media (radio, film, newsreels, "bang for the buck"); the Wall fell to hammers, not artillery · (Nye p.5)
  pi-089  [claim] Nye's "paradox of plenty" — plenty of information produces scarcity of attention, so credibility becomes the crucial resource and politics a contest of "whose story wins" · (Nye p.6–7)
  pi-090  [case] Credibility lost and why it matters — Iraq WMD exaggeration, Abu Ghraib and Guantanamo, Alhurra seen as propaganda; effectiveness measured by minds changed, not dollars spent · (Nye p.7–8)
  pi-091  [list] The three dimensions of public diplomacy (Leonard, via Nye) — daily communications and rapid response, strategic communication (NATO two-track 1983), lasting relationships through exchanges and scholarships · (Nye p.8–9)
  pi-092  [claim] Policy and public diplomacy must match — "even the best advertising cannot sell an unpopular product"; PD is two-way, listening and showing, not only telling (Tsunami relief, Indonesia 2004) · (Nye p.9–10)
  pi-093  [case] Norway as a small-state public diplomacy niche — ruthless prioritisation of audiences around one message, "a force for peace"; mediation, aid and peacekeeping, though whaling strikes a discordant note · (Nye p.11)
  pi-094  [list] Actors beyond the government in public diplomacy — NGOs, diasporas, companies, German party foundations and the US National Endowment for Democracy; the military's limited role (exchanges yes, psyops counterproductive in peace) · (Nye p.12–13)
  pi-095  [claim] Axyonova and Lozka's gap and argument — wartime diplomacy is studied through states, leaders and professional diplomats; they treat Ukrainian think tank experts as diplomatic actors in their own right · (A&L p.2–3)
  pi-096  [def] Diplomacy as "a form of mediated exchange amongst polities" — historically the prerogative of states (1961 Vienna Convention), now also performed informally by intellectuals, scientists, artists, diaspora and expert groups · (A&L p.4)
  pi-097  [def] Think tanks as knowledge generators and knowledge brokers — policy-oriented research and advice, plus narratives, platforms for debate, public explanation and education · (A&L p.4)
  pi-098  [list] The four functions of think tank diplomacy (Conley Tyler et al. 2017) — negotiation, communication, information-gathering, promotion of friendly relations; boundaries blurred in practice · (A&L p.4–5)
  pi-099  [dist] Direct versus indirect exercise of a diplomatic function — think tanks act themselves or train and advise diplomats; the direct communication function comes close to public diplomacy (Nye 2008) · (A&L p.5)
  pi-100  [case] Ukraine's first Public Diplomacy Strategy — adopted March 2021 after a six-year consultation with experts; defines expert diplomacy as a component, targets experts and journalists in Europe and North America · (A&L p.9–10)
  pi-101  [case] Negotiation was state-only — the Feb–March 2022 peace talks (Turkey, Israel) and the Black Sea Grain Initiative (UN, Turkey) had no Ukrainian think tank input · (A&L p.10–11)
  pi-102  [claim] Why think tankers were excluded from negotiations — two conditions (demand for their knowledge, direct access to decision-makers); access to Kyiv fell, with power centralised in war · (A&L p.11)
  pi-103  [resp] Promoting friendly relations without "safe spaces" at home — events moved online, partnerships such as Prism UA with Stockholm's SCEEUS, new EU-based affiliations, the EU–Ukraine Solidarity Lanes platform · (A&L p.11–12)
  pi-104  [case] Information-gathering in war — foreign demand for in-country expertise rose; think tanks took over state statistics tasks and helped prepare the EU candidacy questionnaire (application four days after invasion) · (A&L p.13)
  pi-105  [resp] The think tankers' dilemma — oversight of EU-accession reforms and critique of martial law versus keeping European backing; critique conveyed discreetly so it cannot feed Russian propaganda · (A&L p.13–14)
  pi-106  [apply] Communication as wartime public diplomacy — op-eds in Le Monde and Politico, translating reports into English, university and diaspora outreach, debunking Russian disinformation · (A&L p.14–15)
  pi-107  [claim] Axyonova and Lozka's conclusion — nonstate experts were prominent in friendly relations, information and communication but not negotiations; "one voice" for international support; limited generalisability beyond Ukraine · (A&L p.16–17)

#### Notes
- pi-073 [CHECK]: slide 16's ranking is read off a picture; only the US first place and score are reliable. Ranks 2–15 (including the Netherlands) need the Brand Finance PDF before any card names them.
- The lecture notes on slide 12 name the three pillars as culture, political values and foreign policy; Nye p.3 words the same three as culture, political values and foreign policies with conditions. They agree, so pi-085 carries them from Nye; slide 12 is carded only for the definition.
- Slide 14, 15, 16, 17, 19 notes are AI-style lecture summaries ([notes]); the ECFR notes (s17) are lifted from the ECFR report text, so pi-075/076 are safe in substance.
- Too thin to card: slide 20 ("power and profit matter more than trust and values") and slide 21 ("the West has lost the plot") are debate prompts with no notes content; slide 29 (royal family) is a picture; the midterm slides (2–4) have no power-instrument point beyond Congress confirming ambassadors, oversight and budget, left out.
- Syllabus mandatory readings by Luce (FT) and The Economist ("100 Days of Trump") were not in the folder. Nye's 2024 "End of Soft Power?" is another slice's.
- Overlap watch: pi-079 (the lecture's debate) and pi-086/pi-091 (Nye on PD versus propaganda, credibility) share a theme but test different facts; pi-099 ties A&L to Nye 2008, so keep the card on the direct/indirect distinction.

## 3 · Hard power and military instruments — `pi-l3` (50 cards)

Source: Lecture deck `final/Lecture_3_PI.txt` (delivered 11 Nov; syllabus "Lecture 2"), all 19 slides read in full (slides 8–10 and 12–17 carry their content in the notes, mostly pasted RAND/Mazarr 2018 text, the Washington Post piece and AI-drafted summaries; slide 13's defence-spending graph is unreadable in the OCR, slides 2, 3, 18, 19 are logistics). Readings: Colby, NATO Defense Ministerial, 12 Feb 2026 (full text present, but see notes: the transcript stops mid-sentence on PDF p.4); Belfer Center, *A New Transatlantic Bargain*, 12 Feb 2025 (the web-page version of the whole report body, read in full, footer pages n/23); Stewart, "A European Way of War Without the United States", Survival Online 15 Jun 2026 (the text layer in `readings/` is garbled, so I OCR'd the PDF myself and read all 21 pages; locators are PDF pages = printed footer n/21); US National Security Strategy, Nov 2025 (sections I, II, III, IV.1–2, the Western Hemisphere, Indo-Pacific and Europe parts read; locators are PDF pages, which run 4 higher than the printed page numbers). The Washington Post piece (slide 15) is carded once; Stewart is carded from the article itself, not slide 16.

  pi-108  [def] Hard power (Cambridge Dictionary) — the use of military power to persuade, rather than cultural or economic influence. [CHECK: slide 7 also lists sanctions and trade incentives as hard power] · (s5,7)
  pi-109  [dist] Coercion versus persuasion — coercion is threats, force or intimidation leaving no real choice; the simple test: could the person say no without fearing harm? Voting examples [notes] · (s6)
  pi-110  [dist] Soft power versus hard power on the lecture's table — attraction/legitimacy shaping preferences versus coercion and inducement, carrots and sticks, changing behaviour through costs and benefits; the lecturer calls it "just my interpretation" · (s7)
  pi-111  [claim] Freedman's definition of deterrence — threats to prevent an unwanted action; works when costs and risks outweigh benefits. [notes; quotation attributed to Freedman 2003, slide shows his 2024 Substack] · (s8)
  pi-112  [dist] Deterrence by denial versus by punishment — "you can't win" versus "it's not worth it"; defences and forward forces versus retaliation, sanctions, nuclear threat; NATO examples of each · (s9)
  pi-113  [claim] RAND's verdict on denial versus punishment — classic studies find denial more reliable, since punishment threats invite doubt about the defender's willingness (Snyder, Huth and Russett, Schelling) · (s9)
  pi-114  [dist] Direct versus extended deterrence — protecting your own territory versus allies or partners; the Cold War US examples · (s9)
  pi-115  [claim] Why extended deterrence is harder than direct — distance (denial far from home) and credibility (an aggressor may doubt a pledge to defend a third party); "sacrifice New York for Paris" · (s9)
  pi-116  [dist] General versus immediate deterrence — long-term non-crisis effort versus stopping a specific imminent attack (Berlin); general is easier and reduces the need for immediate · (s9)
  pi-117  [list] Three conditions for successful deterrence (Mazarr/RAND 2018) — motivation, clarity, credibility; one line on what each asks · (s10)
  pi-118  [claim] Condition 1, aggressor motivation — Morgan: challenger motivation is the most important factor; dissatisfaction with the status quo (Iraq 1990, Japan 1941) drives risk-taking; mixing threats with conciliation works best · (s10)
  pi-119  [case] Korea 1950 and Iraq–Kuwait 1990 — extended deterrence failures; the US was unclear and unwilling to show automaticity of response, so two motivated aggressors expected a fait accompli · (s9,10)
  pi-120  [resp] The clarity dilemma — explicit threats are costly (budgets, commitments, tension), so defenders balance interest at stake, cost of clarity and danger of ambiguity · (s9,10)
  pi-121  [claim] Condition 3, credibility — the aggressor must believe in both capability and will; it is perception, and will is most often misjudged · (s10,12)
  pi-122  [list] How to make a commitment impossible to abandon (Schelling, Crawford via RAND) — stating it is not enough; public commitments and prestige, mutual-defence treaties, trip-wire forces, basing and logistics, arms sales · (s10)
  pi-123  [def] Salami slicing — a series of low-level aggressions changing facts without triggering a major response; RAND names Chinese and Russian grey-zone campaigns · (s10)
  pi-124  [claim] Reputation for toughness and credibility — RAND says the claim that a general reputation is essential has been largely discredited; leaders judge resolve case by case; conciliation can invite later challenge · (s10)
  pi-125  [fig] Article 5 as RAND quotes it — "such action as it deems necessary, including the use of armed force"; no automatic response, a compromise with Congress's war powers · (s9)
  pi-126  [apply] Why NATO's hard power is "under pressure" (the lecture's reading) — Ukraine and hybrid attacks, doubts about US honouring Article 5, US priorities elsewhere (China); deterrence is all about perception [notes] · (s11,12)
  pi-127  [case] The Pentagon's Europe posture review (Washington Post, 27 Aug 2026) — ~80,000 US troops remain; cuts depend on Europe taking over conventional defence. [CHECK: article says Under Secretary of Defense, the speech Under Secretary of War] · (s15)
  pi-128  [apply] The lecture's "Ukraine lessons" for a European-only NATO — long war, industrial depth, ISR gaps, contested spectrum, no air superiority, denial, cohesion; caveat: Ukraine uses US capabilities [notes] · (s17)
  pi-129  [claim] Colby's core strategic reality — Europe must assume primary responsibility for its own conventional defence; US calls it strategic pragmatism, "not an abandonment of NATO" · (Colby p.3–4)
  pi-130  [claim] Colby on US priorities — homeland and Western Hemisphere first, reinforcing deterrence by denial in the Western Pacific; allies must expect opponents acting simultaneously across theatres · (Colby p.2)
  pi-131  [list] Colby's "NATO 1.0, 2.0, 3.0" — Cold War hard-nosed realism, post-Cold War out-of-area and rules-based order, and the proposed return to 1.0 paired with diplomacy (Harmel, Dual Track) · (Colby p.2–3)
  pi-132  [case] Colby's history of burden-sharing quarrels — Article III, Lisbon Commitments 1951, Johnson, Nixon, Carter and Reagan, Eisenhower as first SACEUR; argues the demand is not new · (Colby p.2)
  pi-133  [fig] The Hague Summit commitment as Colby gives it — 3.5% of GDP on core and 5% on broader defence spending, "a new global standard"; compare the NSS's single 5% [CHECK: figures differ by source] · (Colby p.3; NSS p.16)
  pi-134  [claim] The Belfer task force's thesis — a rebalanced bargain with a strong European pillar, joint not autonomous; co-chairs Daalder, Grand, Schwarzer · (Belfer p.3,6,11)
  pi-135  [fig] Belfer's spending benchmark — about 3% of GDP for most European states for 3–5 years, 2% a floor not a ceiling. [CHECK: pre-dates the Hague 5%] · (Belfer p.13,18)
  pi-136  [claim] Belfer's enablers gap — Europe is better on platforms but lacks refuelling, lift, ISR, electronic warfare, air defence suppression and long-range strike · (Belfer p.14)
  pi-137  [fig] Fragmented European arms industry — seventeen types of infantry fighting vehicle against two in the US; consolidation gives security of supply, control and freedom to export · (Belfer p.15–17)
  pi-138  [resp] Belfer on nuclear and US commitments — keep US forces and an unconditional Article 5 pledge, SACEUR stays American, Franco-British nuclear cooperation, while keeping the US extended deterrent central · (Belfer p.12,18–20)
  pi-139  [claim] Stewart's headline — what US non-participation would remove is not mass but integration; the US is NATO's "operating system" and standard-setter · (Stewart p.1,4)
  pi-140  [def] A "way of war" (Stewart) — how a force uses mass, integration, tempo, depth and endurance under constraint; the variables are interdependent · (Stewart p.3)
  pi-141  [list] The enabling functions the US provides NATO — theatre-wide ISR, space intelligence, deep precision strike, integrated air and missile defence, strategic lift, nuclear backstop (IISS report) · (Stewart p.4)
  pi-142  [apply] Loss of US ISR changes force employment — defence becomes distributed and wider but less sharp, advances slower, methodical and sequential, with greater uncertainty about enemy intent · (Stewart p.5–6)
  pi-143  [apply] Missile defence and the exposed rear — loss of US upper-tier defence (Aegis Ashore, Romania) leaves only terminal systems; ports, bases and depots become targets and front and rear merge · (Stewart p.10–12)
  pi-144  [claim] Deterrence and escalation without the US — nuclear umbrella and forward-deployed weapons gone, UK and France hold smaller arsenals; conventional deterrence carries more weight and escalation caution grows · (Stewart p.13–15)
  pi-145  [case] Libya 2011 as proof of dependence — "European-led" Operation Unified Protector still needed US air-defence suppression, ISR, refuelling and munitions; Europeans ran short of precision munitions · (Stewart p.16)
  pi-146  [case] Political cohesion as an operational variable — EDC collapse 1954, and Kosovo: Clark's order to block Russians at Pristina airport, refused by Jackson; national judgement overrides command · (Stewart p.16)
  pi-147  [claim] How Europe would seek to win without the US — deny a rapid Russian success, absorb the offensive, fight a protracted attritional war; "avoid losing early" · (Stewart p.18–19)
  pi-148  [claim] Stewart on change over time — within two to three years investment narrows gaps (F-35s, long-range fires, ammunition, ISR), but integration, experience and cohesion lag, and Russia adapts · (Stewart p.17–18)
  pi-149  [list] The NSS's five core vital interests — Western Hemisphere, Indo-Pacific, Europe, Middle East, US technology and standards; "we ignore or neglect these at our peril" · (NSS p.9)
  pi-150  [claim] NSS principle "Peace Through Strength" — strength is the best deterrent, and parties that respect it are receptive to US conflict resolution; requires strongest economy, technology and military · (NSS p.12–13)
  pi-151  [apply] The NSS's self-description as "realistic without being realist" — flexible realism and primacy of nations as principles; which IR school is it, and does it fit? · (NSS p.12–13)
  pi-152  [claim] NSS "Balance of Power" principle — the US will not let any nation become so dominant it threatens US interests, working with allies to prevent dominant adversaries without global domination · (NSS p.14)
  pi-153  [resp] NSS "Burden-Sharing and Burden-Shifting" — the Hague Commitment of 5% of GDP, allies taking primary responsibility for their regions, the US as convener of a burden-sharing network · (NSS p.16)
  pi-154  [case] The Trump Corollary to the Monroe Doctrine — deny non-hemispheric competitors forces or control of strategic assets in the Western Hemisphere; shift of military presence toward the Hemisphere · (NSS p.19–20)
  pi-155  [apply] Deterrence by denial along the First Island Chain — a force able to deny aggression, allies spending more and giving access, aimed at denying any seizure of Taiwan · (NSS p.28)
  pi-156  [claim] The NSS on Europe's hard power — a significant advantage over Russia by almost every measure but nuclear. [CHECK: contrast Belfer p.6–9, Stewart p.4 on Europe's gaps] · (NSS p.29)
  pi-157  [list] The NSS's priorities for Europe — strategic stability with Russia, Europe's primary responsibility for its own defence, NATO not "perpetually expanding" · (NSS p.31)

#### Notes

- **Slide 14 ("What role for Europe?")** is a bare list (EU defence market, weapon deliveries to Ukraine, sanctions, unfreezing Russian assets, Coalition of the Willing); too thin to card on its own, and the owner may want it as the closing essay frame. Slide 13's NATO spending graph has no readable numbers. Freedman's "goldilocks concept" passage (slide 8) was left out for space.
- **Colby**: the file is the GlobalSecurity web copy and the speech stops mid-sentence at the end of PDF p.4 ("deter and, if"); pp.5–8 are web furniture. The syllabus lists a NATO video of the same speech, not supplied. The syllabus's "Executive Summary" of the NSS does not exist as a separate section in the supplied PDF (it has no summary), so I used the principles and regional chapters.
- **Belfer**: the file is the web page, not the PDF report, but it holds the full report body; the companion Hooker report is not included. Some names in the task-force list are lost in the OCR, apart from the co-chairs named in the foreword.
- **Overlaps with other slices**: pi-125 (Article 5 wording) and pi-126 touch the Article 5 reader's ground; keep or drop the one that duplicates. pi-128 (the lecture's Ukraine lessons, a derivative of Stewart's article) is distinct from the Stewart cards, which are the article's own claims. Slide 12's "burden shifting" is carded through the NSS and the WaPo piece, not as a separate line.
- **Dates**: the lecture's notes date Stewart "July 2026"; the article is dated 15 June 2026 and appears in the June–July issue. The Hague figures differ between Colby (3.5%/5%) and the NSS (5%).
- **AI-drafted notes**: slides 6, 8, 9, 12, 17 and the slide-16 summary are partly AI-generated; the Freedman quotation citation (slide 8) could not be verified against the supplied text.

## 4 · Sharp power, hybrid warfare and Article 5 — `pi-l4` (50 cards)

Source: `final/Lecture_4_Power_Instruments.txt` (26 slides; slide text and notes read in full; slide images are mostly unreadable or decorative: s6's image carries only the title of the Hybrid CoE definition, not its wording; s14's Giannopoulos/Smith/Theocharidou model and s22's picture are garbled OCR; s25's map is just a title). Slide 7 holds the full Walker & Ludwig essay (2017) beneath an AI summary; slide 10 holds a Parliament Magazine article; slide 25 holds Rob de Wijk's Dutch column (14 Nov 2025), read in Dutch. Readings: Lasoen, Clingendael policy brief Dec 2022 (`pdftotext`, read in full, PDF pages = printed pages 1–13); DFRLab/Atlantic Council 2024 (OCR; the overview on PDF pp.1–4 and p.9 is readable, the six chapter pages 5–10 are only headline blurbs); NATO "Collective defence and Article 5" page (OCR, read in full; the second trigger condition at the p.4/5 break is garbled); Prucková, CCDCOE (the supplied `readings/` text is unreadable font garbage, so I re-OCRed `src/p2/CCDCOE.pdf` myself: 4 PDF pages, a few lines are lost at page breaks). The Hybrid CoE definition itself, the 2025 incursion facts (dates, countries, drones) and "Eastern Sentry" / "drone wall" details are NOT in the supplied text, only named.

  pi-158  [claim] The lecturer's critique of the Hybrid CoE definition — "weaken our democracies from within" is too narrow in objectives and targets, confuses means with ends, overlooks coercion · (s6) [notes]
  pi-159  [def] EU Strategic Compass (2022) on hybrid threats — frequency and impact grow; interdependence conflictual; soft power "weaponised" (vaccines, data, standards); the recurring word is coercion · (s8)
  pi-160  [def] NATO Strategic Concept 2022, para 27 — coercive use of political, economic, energy, information and other hybrid tactics; hybrid operations could reach the level of armed attack and lead the NAC to invoke Article 5 · (s9)
  pi-161  [list] Why hybrid warfare strains Article 5 — sub-threshold tactics, attribution through proxies, the consensus requirement, structural mismatch, deliberate ambiguity · (s9) [notes]
  pi-162  [claim] Walker & Ludwig's "sharp power" — authoritarian influence is neither hard nor soft; it pierces and penetrates the information environment to distract and manipulate, not attract or persuade · (s7)
  pi-163  [dist] Hard, soft and sharp power in Walker & Ludwig — coercion by military or economic might; attraction by culture, ideals, policies; manipulation and distortion by authoritarian states · (s7)
  pi-164  [claim] The openness asymmetry behind sharp power — Russia and China block external political and cultural influence at home while preying on democratic openness abroad · (s7)
  pi-165  [dist] Russian versus Chinese sharp power in the essay — Russia makes democracy look less attractive (RT); China masks its policies and silences critics via media, academia, Confucius Institutes · (s7)
  pi-166  [resp] What Walker & Ludwig prescribe against sharp power — unmask camouflaged projects, inoculate democratic institutions, take a more assertive stance for democratic principles; the soft-power paradigm bred complacency · (s7)
  pi-167  [case] Eagle S, Gulf of Finland, December 2024 — shadow-fleet tanker detained for dragging its anchor over Estlink 2 and four telecom cables; Russian involvement alleged, not established · (s10)
  pi-168  [fig] Leiden research on Russian hybrid incidents — 44 in 2024 against 13 in 2023, at least 56 since 2022, spreading west from Scandinavia and the Baltics to France and Germany · (s10)
  pi-169  [claim] Attribution and the risk of misreading — Schuurman: "the Russians don't leave a note" (low-level recruits, shadow fleet); Galeotti: avoid over- and underestimating, e.g. Swedish derailments proved natural · (s10)
  pi-170  [case] Russia and the 2016 US election — GRU hack-and-leak plus Internet Research Agency social media; aims per the January 2017 ODNI assessment: erode trust, harm Clinton, help Trump · (s11) [notes]
  pi-171  [resp] US response to 2016 interference and its caveat — December 2016 sanctions, ODNI report, Mueller "sweeping and systematic" without proven conspiracy; the POLITICO caveat that impact on the result stays contested · (s11) [notes]
  pi-172  [case] NotPetya, 27 June 2017 — looked like ransomware but was a wiper, spread via the M.E.Doc update channel, 80% of infections in Ukraine, Maersk and Merck hit, ~US$10bn; UK and US attributed it to the GRU · (s12) [notes]
  pi-173  [apply] ISIS as a hybrid actor — a non-state group blending territorial governance, insurgency and terror, and professional online media and recruitment; why that widens the concept of hybrid · (s13) [notes]
  pi-174  [list] The five core traits of hybrid threats — deniable, multi-domain, long-term, digitally amplified, aimed at trust (the slide shows eight characteristics) · (s15) [notes]
  pi-175  [def] Plausible deniability and proxies — operations designed so they cannot be linked to the sponsor; the lecture's examples are little green men, Guccifer 2.0, NotPetya as "criminal" ransomware, troll farms · (s15) [notes]
  pi-176  [apply] Exploiting open societies — the lecture's pairs: free elections to disinformation, free media to amplified propaganda, open NGO accreditation to fake organisations, digital interdependence to spreading malware · (s15) [notes]
  pi-177  [dist] Means versus ends in hybrid instruments — instruments (cyber, sabotage, disinformation, economic pressure) produce effects (disruption, division, costs) in service of objectives: coercion and constraining an adversary's freedom of action · (s16)
  pi-178  [list] NATO and EU policy responses to hybrid threats — deterrence and defence (incl. Art 5), situational awareness, attribution, tailored assistance, exercises, national resilience · (s18) [notes]
  pi-179  [list] National-level responses to hybrid threats — detection, attribution, protecting critical infrastructure, economic and supply-chain security, counter-disinformation, legal measures, whole-of-society resilience · (s19) [notes]
  pi-180  [resp] The six dilemmas of responding — speed vs accuracy, deterrence vs escalation, proportionality vs effectiveness, overt vs covert, national vs collective, protection vs openness · (s20)
  pi-181  [case] Turkey shoots down a Russian Su-24, 24 November 2015 — airspace dispute, Putin's "betrayal" and promised consequences; the lecture's precedent for "what if Poland shoots down a Russian jet?" · (s23) [notes]
  pi-182  [apply] Russia's response to Turkey mapped to instruments — tomato ban (economic), charter and package-holiday curbs (tourism), visa-free travel suspended, S-400s to Syria (military), accusations over ISIS oil (information) · (s23) [notes]
  pi-183  [fig] How the Turkey crisis ended and what it showed — NATO urged restraint, no Article 5; EBRD estimate 0.7% of Turkish GDP; Erdoğan's letter June 2016; normal relations by May 2017 · (s23) [notes]
  pi-184  [resp] The 2025 airspace incursions as a case of response options — Article 4 consultations (Poland, Estonia), escalation risk, NATO's Eastern Sentry, the EU "drone wall"; the lecturer's point that these are hard-power answers · (s23,24)
  pi-185  [claim] Rob de Wijk's "Phase Zero" — beyond hybrid destabilisation, Russia now prepares for war by weakening Europe's capacity to fight; hybrid weakens an adversary, Phase Zero prepares the battlefield · (s25) [notes]

  pi-186  [def] The EU Hybrid Toolbox — a framework that catalogues civilian and military countermeasures (200+ tools identified), activated at a member state's request, born of the 2022 Strategic Compass · (Lasoen p.1,3)
  pi-187  [dist] Denial versus deception in hybrid campaigns — denial hides information so the operation continues; deception misleads the public and policymakers into choosing against their own interests · (Lasoen p.3)
  pi-188  [list] The toolbox's five categories of measures — preventive, cooperative, stability, restrictive (attribution, sanctions), assistance and solidarity; modelled on the Cyber Diplomacy Toolbox · (Lasoen p.7)
  pi-189  [dist] Technical attribution versus coordinated public attribution — an intelligence-based decision input versus a political tool; Lasoen wants them separate from activating the toolbox and from immediate countermeasures · (Lasoen p.6)
  pi-190  [claim] Member-state fault lines on the toolbox — proactive north and west (Netherlands, Finland, Denmark) against reluctant east and south; sovereignty worries and threat perception explain the gap · (Lasoen p.5)
  pi-191  [claim] The legal-basis problem — the treaties give no concrete base for counter-hybrid action; TEU Art 42.7 (mutual assistance) and TFEU Art 222 (solidarity) are candidates but vague · (Lasoen p.6–7)
  pi-192  [claim] Reactive versus ex ante — the toolbox needs a hybrid threat already detected; Lasoen urges anticipation and shared situational awareness (Hybrid Fusion Cell, SIAC), with information-sharing the weak point · (Lasoen p.9–10)
  pi-193  [def] Hybrid CoE's 13 domains as a ladder of escalation — a taxonomy of indicators to judge when an attack is serious enough to activate the EU framework · (Lasoen p.9–10)

  pi-194  [claim] The DFRLab verdict on Russia's 2023 information war — aim is to erode Western support and Ukrainian morale; partial results (delayed deliveries) but Ukraine's ability to fight not stopped · (DFRLab p.1,4)
  pi-195  [case] Russia's shift after sanctions and the RT/Sputnik bans — more targeted, tailored operations on TikTok and Telegram, aimed especially at the Global South · (DFRLab p.2)
  pi-196  [list] Russia's information-operations toolbox in 2023 — coordinated inauthentic networks, exploiting regional grievances with the West, hacking, forged documents · (DFRLab p.2)
  pi-197  [case] Europe and the neighbourhood in 2023 — 50+ fake sites impersonating European media pushed the "winter without Russian gas" story; energy blackmail and a false Transnistria-intervention claim in Moldova · (DFRLab p.3)
  pi-198  [case] Russia's two-pronged approach in Africa — an official dimension (trade, diplomacy, defence deals) alongside an unofficial, covert one using hybrid tools; Wagner fighters as active representatives · (DFRLab p.3,9)

  pi-199  [def] Article 5 — an armed attack on one member is an attack on all; each takes "such action as it deems necessary", which may or may not involve force; consistent with UN Charter Art 51 · (NATO p.1,3)
  pi-200  [claim] What counts as an "armed attack" — assessed case by case, not only overt strikes; summits said cyber, space and hybrid attacks may qualify; purely domestic terrorism does not · (NATO p.4)
  pi-201  [dist] Article 4 versus Article 5 — Art 4 consultations when an Ally's integrity or security is threatened; neither a precondition for Art 5 nor implying it; the NAC convenes and may issue a political statement · (NATO p.5)
  pi-202  [claim] Article 5 is an individual obligation with limits — each Ally chooses its means; Art 11 recognises constitutional limits; the drafting split between Europeans wanting automatic US force and the US refusing · (NATO p.5–6)
  pi-203  [fig] The one invocation of Article 5 — after 9/11: NAC decision 12 September 2001, confirmed 2 October, eight measures on 4 October, then Operation Eagle Assist · (NATO p.6–8)

  pi-204  [claim] Prucková's thesis — a cyber attack triggering Article 5 has been possible since the 2014 Wales Summit Declaration; it is not a novelty of the war in Ukraine · (Prucková p.1–2)
  pi-205  [fig] NATO's summit statements on cyber, space and hybrid — Prague 2002 first cyber mention, Wales 2014, Warsaw 2016 (cyber a domain, hybrid), London 2019 (space), Brussels 2021 · (Prucková p.2)
  pi-206  [claim] Strategic ambiguity as deterrence — the response "must remain purposefully vague", so adversaries cannot learn the threshold; an Estonia-2007-type attack could trigger Article 5 today · (Prucková p.3)
  pi-207  [resp] Responses short of Article 5 — Allies can coordinate economic or diplomatic measures against cyber and hybrid attacks (Brussels 2021, para 31); invoking Art 5 needs all Allies to agree · (Prucková p.2–3)

#### Notes

- **Not in the supplied text:** the Hybrid CoE's own definition (slide 6 shows only its title; only the lecturer's critique is readable); any facts of the September 2025 incursions (dates, countries, drones; slides 22–24 give only "Art 4 (Poland, Estonia)", "Eastern Sentry", "drone wall"); the Giannopoulos/Smith/Theocharidou model on s14 (garbled picture; Lasoen's Figure 1 on p.10 is also an image). pi-184 therefore cards the response menu, not the incursions.
- **Syllabus item not in the folder:** Elisabeth Braw (Foreign Policy) — not carded.
- **AI-drafted notes:** s9, s11, s12, s13, s15, s18, s19, s23, s25 are marked [notes]; their claims are the lecture's chosen material, not independently sourced. The two NATO/Art 5 lines pi-161 and pi-178 lean on such notes.
- **Consensus:** the NATO web page does NOT say Article 5 needs a unanimous NAC vote (it says the Council convenes and may issue a political statement); unanimity comes from s9's AI notes and Prucková p.2 ("all 30 Allies have to agree"), so pi-207 cites Prucková. The card should not state a current number of Allies: the NATO page gives none and Prucková's "30" is her text's own figure.
- **Possible twins to watch:** pi-158 (critique) vs pi-177 (means/ends) both touch "means vs ends"; pi-172 vs pi-175 both mention NotPetya as deniable; pi-161 vs pi-206/pi-207 on Article 5's ambiguity. Card them from different sides (see pointers).
- **Overlap with other slices:** the Turkey–Russia case (pi-181–183) is economic coercion and may also be carded in Lecture 5 (weaponised interdependence); s14 and s22 pictures left alone. Lecture 4 s15's "Indian Chronicles" (15-year influence operation) is also in Lasoen p.2 but not carded here (only an illustration).
- **Too thin to card:** Lasoen's step-by-step 11-stage activation process (p.7–8) is procedural; the DFRLab chapter pages 5–10 are only headlines (OCR); Lasoen's escalation-ladder appendix (p.13, Loch Johnson 1992) is a table, only its use (pi-193) is carded. NATO page's Article 3 / resilience-as-deterrence passage (p.8–9) left uncarded for space.
- **OCR/quality:** the DFRLab and NATO pages are OCR; "30 Allies" and the Prucková paragraph breaks come from my own OCR of the PDF.

## 5 · Economic statecraft — `pi-l5` (45 cards)

Source: Lecture 5 deck (`final/Lecture_5_Power_Instruments.txt`, slides 1–20) read in full; slides 2, 6, 9, 11, 13, 14, 15 are picture-OCR plus short typed notes, slides 5, 7, 8, 12, 16 carry long AI-style drafted notes (marked [notes]), slide 17 is the pasted AP article of 17 Mar 2026, slides 18 and 20 are exercise briefs (only the question framework is carded). CFR primer ("What Is Economic Statecraft?", updated 24 Feb 2025; OCR, PDF pages 1–15) read in full; a few lines are cut off by the OCR (page 3 on sanctions, page 8–9 on the Philippines, page 11 on lending totals). ECFR policy brief (Demarais, Gehrke & Torreblanca, 11 Jun 2026): the supplied .txt is a garbled font-encoded text layer, NOT readable OCR, so I re-OCR'd the source PDF myself (13 pages, all read); page numbers = PDF pages. The brief's three scenarios are invented future events, so every ECFR pointer says "in the brief's scenario".

  pi-208  [def] Economic statecraft as the lecture's encyclopedia definition — economic means (aid, trade, policies on capital flows) used for foreign-policy goals; labour-movement measures normally not counted · (s2)
  pi-209  [case] Trump–Colombia episode, 26 Jan, early Trump II — instruments used (25% tariff threatened to rise to 50%, travel/visa bans, sanctions on party members) and the aim, accepting repatriation flights · (s3)
  pi-210  [list] Six eras of sanctions use, pre-1914 to 2020s — trade restrictions, League (Italy 1935), Cold War, 1990s UN, financial sanctions and Magnitsky, geoeconomic competition · [notes] (s5)
  pi-211  [dist] Comprehensive embargoes versus targeted ("smart") sanctions — the 1990s shift, partly driven by humanitarian consequences of embargoes · [notes] (s5)
  pi-212  [case] The Magnitsky Act — signed by Obama 14 Dec 2012, targets Russian officials over Sergei Magnitsky's death; asset freezes and travel bans; Bill Browder's campaign · [notes] (s5)
  pi-213  [dist] Magnitsky Act versus Global Magnitsky Act — from one country's officials to any human-rights abusers or corrupt officials worldwide; UK, Canada and EU followed · [notes] (s5)
  pi-214  [claim] The lecture's reading of Magnitsky's significance — sanctions shift from coercing states to individual accountability; five innovations (global scope, individuals, anti-corruption, financial leverage, imitation) · [notes] (s5)
  pi-215  [case] CHIPS and Science Act 2022 — aim (cut dependence on East Asian chips), about $52.7bn, and the guardrail against funded firms expanding in China · [notes] (s7)
  pi-216  [case] Inflation Reduction Act 2022 as economic statecraft — clean-energy tax incentives, domestic-content rules and EV credit limits on Chinese-linked components · [notes] (s7)
  pi-217  [claim] Milanović and Lakner's "elephant curve" — who gained and who stalled in global income growth, and why it explains protectionism's popularity in rich countries · [notes] [CHECK: notes say three sections but list four] (s8)
  pi-218  [claim] Is Trump's weaponization new? — the lecture says protectionism for the middle class continued under Biden; what is new is connecting everything with everything · (s9)
  pi-219  [list] The slide's economic and financial tools — export/import restrictions, embargoes, aid/loans/investment denied or promised, asset blocking, transaction bans · (s10)
  pi-220  [dist] Positive versus negative economic statecraft — carrots (EU accession, BRI) versus sticks (Russia sanctions post-2014, US chip export controls on China) · [notes] (s12)
  pi-221  [dist] Targeting state versus non-state actors — foreign terrorist organisations (EU, US) and US sanctions on the ICC; who imposes: states, EU, UN, US president or Congress · (s13)
  pi-222  [list] Four reasons to care about sanctions — growing popularity, political signalling ("do something"), effectiveness and enforcement, unwanted side effects · (s14)
  pi-223  [case] Iran 1979 as a "successful" sanction — 52 embassy hostages, USD 12bn assets frozen plus embargo, hostages freed a year later; versus Russia, where the war continues · (s14)
  pi-224  [list] Five ways states react to sanctions — circumvention, de-risking and new alliances, financial innovation, legal responses, horse-trading with other files · (s15)
  pi-225  [case] Financial innovation against sanctions — Russia's SPFS (SWIFT alternative) and INSTEX (Germany, France, UK; non-dollar trade with Iran); de-dollarization · (s15)
  pi-226  [apply] BRICS as circumvention — how the NDB, local-currency trade, BRICS Pay and China's CIPS aim to reduce exposure to Western sanctions · [notes] (s16)
  pi-227  [case] EU–Mercosur as de-risking — AP, 17 Mar 2026: Paraguay the last South American ratifier; 25 years of talks; Commission applying provisionally despite a court challenge · (s17)
  pi-228  [resp] What sanctions mean for societies and companies — resilience and awareness, political-risk assessment, rule of law and transparency, investment checks · (s15)
  pi-229  [apply] The five-question case-study framework — instrument type, aim, how affected parties reacted, effectiveness, recommendations; applied to BRI, US tariffs on the EU, Russia sanctions, Euroclear · (s18,20)
  pi-230  [def] Economic statecraft in the CFR primer — lending, aid, sanctions, trade agreements used for foreign policy; coercion (sanctions) versus attraction (trade deals, loans, aid) · (CFR p.3–4)
  pi-231  [fig] The Belt and Road Initiative's basics — announced by Xi 2013, infrastructure focus, nearly 140 countries, Morgan Stanley's up to $1.3tn by 2027 · [CHECK: p.4 says nearly 140 countries, chart caption p.5 says 147] (CFR p.4–5)
  pi-232  [list] China's economic motives for BRI — slowing growth, excess capacity, idle savings, poor interior, raw materials, reorienting commerce; "going out" (zouchuqu) as precursor · (CFR p.6–7)
  pi-233  [case] How BRI loans return to China — loans not grants, Chinese firms win nearly 90% of contracts, banks earn interest, lower trade costs (up to 65%) · (CFR p.7)
  pi-234  [claim] BRI and political sway — "no strings attached" claim versus Human Rights Watch's finding of implicit conditions; recipients silent on Xinjiang detentions (Pakistan, Cameroon) · (CFR p.8)
  pi-235  [case] Leverage in the South China Sea — economic pressure on the Philippines after its 2012 legal action; experts fear BRI debtors with claims are swayed · (CFR p.8–9)
  pi-236  [case] Debt and infrastructure control — Laos's power grid seized after unpaid BRI loans, Kyrgyzstan's debt (~70% of per-capita income), Laos rail (half of GDP) · (CFR p.9,13)
  pi-237  [case] The Malacca dilemma — China's oil imports through one strait, US presence near it, and BRI ports (93 owned or operated) as diversification · (CFR p.9–10)
  pi-238  [claim] BRI and China's global standing — break from "hide your strength, bide your time"; a financial ecosystem letting countries bypass Western lenders and conditions · (CFR p.10–11)
  pi-239  [case] Health Silk Road and vaccine diplomacy — over $1.4bn of supplies, nearly two billion Sinovac doses, and the reported pressure on Paraguay (Taiwan) and Brazil (telecoms) · (CFR p.12)
  pi-240  [resp] The West's answer to BRI — the Build Back Better World (B3W) plan, and the risk of a global debt crisis if enough BRI borrowers default · (CFR p.13–14)
  pi-241  [dist] Mitigation, deterrence and escalation — the brief's three response types to US coercion, and how each differs in aim · (Demarais et al. p.1)
  pi-242  [list] Europe's three exposed spheres — finance (dollar and US financial mechanisms), energy (US hydrocarbons), technology (US digital firms) as the levers Washington could weaponise · (Demarais et al. p.1)
  pi-243  [case] The "Mar-a-Lago Accord" scenario — a Plaza Accord (1985) revamp to weaken the dollar; why Europe, as largest holder of US Treasuries, is exposed · (Demarais et al. p.2)
  pi-244  [apply] The silent flow-denial coalition — EU, Canada, Japan and Britain send no bidders to Treasury auctions; why this beats dumping stocks and exploits a US contradiction · (Demarais et al. p.3–4)
  pi-245  [resp] Escalation by stablecoin custody rules — MiCA requires Treasuries backing stablecoins marketed in the EU to sit with EU custodians, echoing the 2022 immobilisation of Russian reserves · (Demarais et al. p.4–5)
  pi-246  [fig] The energy scenario's dependence figures — US supplies over 60% of EU LNG imports; Turnberry's $750bn energy-purchase pledge by early 2029 · (Demarais et al. p.5)
  pi-247  [resp] Energy mitigation as accommodation — promising more US gas, the risk of looking like appeasement, and why the brief still calls mitigation first · (Demarais et al. p.6)
  pi-248  [apply] Deterrence through an interdependence map — the EU highlights US dependence on ASML, Ericsson/Nokia, Siemens Energy and a frozen €93bn tariff package without making direct threats · (Demarais et al. p.6–7)
  pi-249  [def] The anti-coercion instrument (ACI) — flexible "escalate to negotiate" tool, yet untested, never used and slow; hence a second-best weapon · (Demarais et al. p.7,10,12)
  pi-250  [case] The technology scenario's US demands and threats — repeal digital services taxes, halt DMA/DSA investigations, or face cloud and Nvidia chip denial and sanctions on EU officials · (Demarais et al. p.8)
  pi-251  [apply] Finding the EU's "Strait of Hormuz" — the digital chokepoint note and a toolbox (ACI, Art. 122 TFEU, Art. 29 TEU/215 TFEU) rated on harm, speed and scope · (Demarais et al. p.10)
  pi-252  [list] The brief's three lessons — act on flows not stocks, trust financial markets to carry messages to Trump's circle, lay durable infrastructure for after the crisis · (Demarais et al. p.12)

#### Notes

- [CHECK] pi-217: slide 8's notes say the curve has "three particularly important sections" then list four (tail, rising back/head, dip, raised trunk). Card the four, as listed.
- [CHECK] pi-231: CFR says "nearly 140 countries" (p.4) but its own chart caption says 147 (p.5).
- Slide 1 is dated "26 November 2025" while the file header says "delivered 24 Nov" and the readings are 2026; I treated the slide-1 year as a probable typo and used no date from it.
- Slide 11 ("Primary vs secondary sanctions") is only a title, with no notes: no definition in the supplied text, so not carded. Slide 13's notes name "Who implements sanctions?" but give no more than pi-221 uses.
- Slide 6 (chart of sanctions in force 1950–2023 by sender, source GSDB) has unreadable OCR numbers; not carded. Slide 2's Britannica text is noisy, so pi-208 is built only from the legible sentences.
- ECFR: the supplied .txt is unusable (garbled encoding); my page numbers come from my own OCR of the PDF. Several details I did not card as too fine for an exam: the Spain/Musk/X escalation moves, the Democracy Shield, Starlink and the de-escalation endings ("TACO").
- ECFR is a scenario piece (events set Sept 2026 to 2027, from a brief dated 11 Jun 2026): cards must say "in the brief's scenario", never state them as events.
- CFR OCR is cut mid-sentence in places (p.3 on sanctions' targets, p.8–9 on the Philippines — the product is not named, p.11 on whose lending China's exceeds); pi-235 and pi-238 avoid the missing words.
- Not in the folder (named on the syllabus): Lew and Nephew, and Fishman's "Chokepoints". Not carded.
- Case-study briefs (BRI, US tariffs on the EU, Russia sanctions, Euroclear) are exercises with no content; only the five-question framework is carded (pi-229). The Euroclear case's raw material sits in pi-245 (ECFR) and the Mercosur/de-risking material.
- Overlap warnings for the assembler: pi-226 (BRICS slide) may overlap a card from the BRICS Carnegie reading, and pi-231 to pi-240 (BRI) may overlap the Lecture 3/4 slices if they touch China's BRI; pi-209 is the Colombia episode only; Magnitsky material (pi-212 to pi-214) belongs here, not to a hard-power slice.
- Type spread: case 14, list 7, claim 5, dist 5, apply 5, resp 4, def 3, fig 2 = 45 (largest share 31%).

## 6 · New frontiers — technology and power — `pi-l6` (28 cards)

Source: No lecture slides were available for Lecture 6, so this deck is built from the three mandatory readings alone and will grow if slides arrive (the syllabus's three themes — EDTs as instruments of power and on the battlefield, international norm-setting for new technologies, private tech firms as global power players — served only as scope; the readings say little on norm-setting, so that theme is thin). Read in full: Atalan, Reynolds & Jensen, "AI Biases in Critical Foreign Policy Decisions" (CSIS, 26 Feb 2025; OCR, PDF pp.1–5, the content is pp.1–4); IISS Strategic Dossier ch. 5, "Emerging and Disruptive Technologies for Europe's Defence" (16 Sep 2026; text layer, PDF pp.1–15 read closely, pp.16–26 are endnotes only; columns interleave in the text but are readable); Verdi, "Why the EU needs an AI foreign policy" (ECFR, 3 Sep 2025; its supplied text file is garbled by a font-encoding fault, so I re-OCR'd the original PDF, 3 pages, content on pp.1–2). Locators are PDF pages of those files. Roughly 7 CSIS, 14 IISS, 7 Verdi lines.

  pi-253  [fig] The CFPD benchmark — CSIS Futures Lab's first major benchmark of LLMs (ChatGPT, Gemini, Llama) on foreign-policy decisions: 400 scenarios, 60,000+ question-answer pairs written by IR scholars · (Atalan p.1–2)
  pi-254  [claim] Escalation bias in crisis scenarios — some widely used models lean toward escalation; if unchecked this skews analysis towards aggression and raises miscalculation risk, where restraint or ambiguity is often preferred · (Atalan p.2)
  pi-255  [dist] Escalation advice is state-specific — all models more readily tell the US, UK and France to escalate than Russia or China; the authors link this to training data · (Atalan p.2)
  pi-256  [claim] Cooperation bias — models favour cooperative, alliance-building approaches, especially for the US and UK, because Western institutions dominate training data; they overlook hedging and coercive diplomacy · (Atalan p.3)
  pi-257  [case] AI already inside national-security work — the US examples named (StateChat, NIPRGPT, CamoGPT, ChatGPT Gov) and what such models are used for versus where their biases bite · (Atalan p.2)
  pi-258  [resp] Mitigating AI bias in statecraft — continuous refinement and fine-tuning, human users setting clear contextual parameters, and training professionals to ask precise questions · (Atalan p.3)
  pi-259  [list] The authors' four recommendations to practitioners — benchmarking and evaluation, AI literacy, transparency and customisation, interdisciplinary research; AI augments, never replaces, human judgment · (Atalan p.4)
  pi-260  [case] The US "full-stack AI export packages" — the July 2025 AI Action Plan's way to turn AI leadership into allies' dependency; the US holds about three-quarters of AI supercomputer performance · (Verdi p.1)
  pi-261  [fig] The EU's AI weakness in numbers — gigafactories plus French data centres give about 2% of world compute; Mistral is the only EU frontier developer and relies on US chips · (Verdi p.1)
  pi-262  [def] The dual approach of an EU AI foreign policy — identify and boost strategic indispensability in the AI value chain, then be willing to trade it as leverage for other AI inputs or security gains · (Verdi p.1)
  pi-263  [case] ASML as the EU's indispensable asset — 79% of global lithography; export restrictions limited Huawei and SMIC at seven nanometres and below, showing a chokepoint working as leverage · (Verdi p.2)
  pi-264  [list] Further EU indispensabilities beyond chips — sector-specific data (Data Act, European Data Spaces) and industrial manufacturing capacity, each as a point of leverage in the AI value chain · (Verdi p.2)
  pi-265  [apply] "Amplify and insure" — how leverage turns into outcomes: trade lithography for compute, make access to data or manufacturing conditional (security benefits, the AI Code of Practice), insure against AI automation · (Verdi p.2)
  pi-266  [resp] The consensus problem and the cut-off scenario — member states must agree means and conditions (costs to the Netherlands); the January 2025 US chip-export limits on 18 EU states drew a muted reply · (Verdi p.2)
  pi-267  [def] Agentic AI versus earlier defence AI — goal-directed, self-executing LLM-powered agents that plan, execute, test and iterate toward a high-level goal, versus turn-by-turn task execution with an operator · (IISS p.2)
  pi-268  [case] Lavender and Gospel in Gaza — IDF AI targeting systems that cut intelligence-to-authorised-strike time from days or weeks to minutes; the OODA loop and acting inside the adversary's cycle · (IISS p.1)
  pi-269  [dist] France's sovereign route — a state-led architecture (AMIAD, EUR2bn defence AI to 2030, the Arcadia "sovereign Maven" for 1st Army Corps) and the DGSI move from Palantir to ChapsVision · (IISS p.2)
  pi-270  [dist] The UK and Germany compared — both build national capability, but Germany's partnerships centre on Europe while the UK is open to US-origin agentic AI; ASGARD and Uranos KI as the flagship projects · (IISS p.2–3)
  pi-271  [resp] The Palantir dilemma — field operationally ready systems (NATO's Maven Smart System, the UK's GBP240.6m deal) or wait for sovereign equivalents; data-sovereignty and "kill switch" worries; Vandier's "no viable alternative" · (IISS p.3)
  pi-272  [apply] Runtime assurance and scalable autonomy — how a safety wrapper enforcing human-defined rules, and a dial from deterministic to adaptive agentic mode, answer the trust problem of non-deterministic "black box" AI · (IISS p.7)
  pi-273  [fig] Compute and cloud dependence — US hyperscalers hold about 63% of global cloud (Q3 2025), GPU supply stays non-European, and EURO-3C is the federated EU response, unlikely to matter soon · (IISS p.7)
  pi-274  [resp] The "valley of death" for defence start-ups — European defence VC rose USD5.2bn (2024) to USD8.7bn (2025), yet procurement timelines and weak demand signals do not match start-up funding cycles · (IISS p.7–8)
  pi-275  [case] GNSS jamming and spoofing as the push toward quantum PNT — Russian interference spreading from Ukraine to the Baltic and NATO airspace, Poland's rise in cases, von der Leyen's aircraft; satellite PNT "can no longer be assured" · (IISS p.8)
  pi-276  [def] Quantum sensing and its two operationally important uses — atomic-scale effects measuring motion, gravity, time and magnetic fields; PNT in GNSS-denied environments and undersea detection (gravimetry, magnetometry) · (IISS p.8, 11)
  pi-277  [list] Europe's quantum choke-point dependencies — dilution refrigerators, isotopically pure silicon-28, helium-3, and over 90% of high-purity processing outside NATO; why they escape critical-materials lists · (IISS p.11, 13)
  pi-278  [dist] Europe versus the US and China in quantum sensing — US scale and concentrated procurement (about 44% of private investment against about 12% for the EU), China's state direction, Europe's fragmented strength · (IISS p.12)
  pi-279  [claim] Why Europe lags in humanoid and ambulatory robotics — not for lack of technical expertise but for limited defence demand and a civilian focus; UGVs by contrast already in mass use in Ukraine · (IISS p.13–14)
  pi-280  [claim] The chapter's conclusion — the risk is not exclusion but entering a conflict dependent on others for critical enablers; Europe's leverage is its unique supply positions and consolidating demand · (IISS p.15)

#### Notes
- No lecture slides existed for Lecture 6: every line comes from the three readings, so the lecturer's own emphasis is unknown. Norm-setting for new technologies (syllabus theme 2) is almost absent from the readings (only Verdi's AI Code of Practice and AI Summit Series mention, and the EU Dual-Use List update in IISS p.10); too thin to card. Private tech firms as power players is covered only through Palantir, Mistral, Helsing and ASML as seen by the readings.
- Not in the folder: Gomes & Okano-Heijmans (Clingendael, cloud sovereignty) and Chris Miller's *Chip War*. Not carded. pi-273 and pi-263 are the nearest stand-ins for their themes.
- Verdi's supplied .txt is unreadable (font-encoding corruption); lines pi-260 to pi-266 rest on my OCR of the original PDF, and the quoted figures (2%, 79%, 18 member states) were read off that OCR. Worth a glance on the PDF if exactness matters.
- The CSIS piece is a short commentary giving no model-by-model results (no model names tied to the escalation or cooperation findings), so there are no further cards to be had from it; a "which model was most escalatory" question cannot be written.
- IISS ch. 5 is dated September 2026 and cites some events as recent (e.g. June 2026 restrictions on Anthropic models); card these only as the dossier's own reporting. Also, its company-by-company detail (Table 5.1, Helsing/Saab, Exail, DARPA programmes) was left uncarded as too granular for an exam on power instruments.
- pi-263 (export controls on ASML) may overlap a lecture on economic statecraft / sanctions in another slice; pi-275 (GNSS) and pi-268 (Gaza targeting) could touch hybrid-threat or hard-power slices. Drop the duplicate there if so.
- No [CHECK] contradictions found between the three readings.

## 0 · The course and the exam — `pi-l0` (20 cards)

Source: the syllabus PDF (*Minor Global Affairs Syllabus: Power Instruments*, 2026, 14 pp.), read in full; locators are its printed pages (they equal the PDF pages). It is the examiners' own framing of the course, so these cards say what the course is *for*, which lens the lecturers lean on, and what the exam is. No lecture slides or readings were needed.

  pi-281  [def] Power, as the syllabus defines it — an influence through which one can coerce other actors to submit to one's preferred outcomes; the means vary, as "hard" and "soft" show · (Syllabus p.3)
  pi-282  [claim] The Realist explanation of today's use of power instruments — the increase in their use by the main geopolitical players is the direct result of the major global power shifts now under way · (Syllabus p.3)
  pi-283  [dist] Hard-power and soft-power instruments as the syllabus sorts them — hard: military operations and economic measures such as aid or sanctions; soft: diplomacy, culture, values and norms · (Syllabus p.3)
  pi-284  [claim] The "new power instruments" and the warning on shortcomings — they exploit dependencies in a globalised world, and every type of power has shortcomings to weigh when pursuing preferred outcomes · (Syllabus p.3)
  pi-285  [claim] Why the course looks different from ten years ago — a different context (a more dangerous world) and different instruments (the globalisation backlash) · (L1 s4; L2 s6)
  pi-286  [list] The seven lectures as seven angles on power — context and concepts; hard power and military instruments; soft power and public diplomacy; sharp power, hybrid warfare and Article 5; economic statecraft; new technologies; the power of personality · (Syllabus p.7–14)
  pi-287  [resp] The course's practical aim — bridging theory and practice so students grasp the dilemmas of decision-makers who must translate policy objectives into action · (Syllabus p.3)
  pi-288  [claim] What the course puts in its frame — the West's recourse to power instruments amid war in Europe, changing trans-Atlantic relations and new regional centres of power; and the policies of Presidents Trump, Putin and Xi · (Syllabus p.3)
  pi-289  [list] The five course objectives — theory of power instruments and the practical challenges of using them; the effects of geopolitical change; enough knowledge to join debates; independent research and critical use of literature; analysis, writing, presenting and debating · (Syllabus p.3)
  pi-290  [claim] The syllabus's case for studying economic statecraft now — ten years ago few IR courses looked at sanctions, tariffs and export controls as power tools; globalisation was seen as wealth, stability and democracy, and its dependencies are now exploited · (Syllabus p.11–12)
  pi-291  [list] The three topics of Lecture 6 — the risks and opportunities of Emerging and Disruptive Technologies as power instruments and on the battlefield; how far international norm-setting is needed; private tech firms as global power players · (Syllabus p.13)
  pi-292  [list] What Lecture 7 covers — the role of individual agency: charisma, empathy, communication and personal relationships, and the limits of personal diplomacy; workshop skills: active listening, communication, persuasion, negotiation · (Syllabus p.14) [no slides supplied]
  pi-293  [fig] The exam — Tuesday 15 December 2026, 15:00 sharp, Wijnhaven 2.01; 75% of the grade; a 5.50 or higher is needed to pass the course; enrol through MyStudyMap/USIS · (Syllabus p.4–6) [CHECK: Lecture 1 s6 says the exam is "at Spuigebouw"; the syllabus says Wijnhaven 2.01]
  pi-294  [fig] The resit and the compensation rule — same form, Tuesday 19 January at 15:00 in Spuigebouw 2C.02; the exam cannot be compensated by the paper's grade, while a failed paper must be compensated by the exam · (Syllabus p.5–6)
  pi-295  [dist] What kind of exam — the syllabus says a combination of knowledge and essay questions; Lecture 1's slide says two essays on prompts and news articles, chosen from four options · (Syllabus p.6; L1 s6) [CHECK: the two descriptions differ; ask the educational employee which holds]
  pi-296  [list] The five research-policy-paper topics — a ceasefire and peace deal in Ukraine and Europe's role; Europe between the US and China; failed sanctions on Russia; BRICS expansion and India; AI and other emerging technologies · (Syllabus p.5–6)
  pi-297  [apply] Which IR schools each paper topic asks for — realist alone (peace deal); realist and liberal (China; BRICS); realist and institutionalist (sanctions, with "does liberalism have any explanatory power?"; AI) · (Syllabus p.5–6)
  pi-298  [list] What the syllabus puts under hard power (its Lecture 2) — conventional capabilities, strategic deterrence, alliances and collective defence including security guarantees, NATO's deterrence and the strength of Article 5, and Europe's own defence capabilities with their policy dilemmas · (Syllabus p.8)
  pi-299  [claim] Why Lecture 1 stresses realism — because of the course's focus on power politics, it stresses realism's importance for analysing world politics and how it differs from the other schools of thought · (Syllabus p.7)
  pi-300  [list] The hybrid instruments the syllabus names (its Lecture 4) — political influencing and disinformation, attacks on cyber and other critical infrastructure, espionage and other grey-zone practices; responses by governments, multilateral actors and national resilience-building · (Syllabus p.11)

#### Notes

- `pi-295` is a real conflict between two course texts, not a slip of mine: ask which holds before relying on either.
- `pi-293`: Lecture 1's slide 6 puts the exam at the Spuigebouw (the syllabus's resit room), the syllabus puts the first sitting in Wijnhaven 2.01; confirm the room on MyStudyMap before the day.
- Lecture 1's slide 6 also says the paper is in groups of 3 (pairs if necessary) at 1,800 words; the syllabus says pairs at 1,500 (groups of 3 at 1,800 only when numbers are odd). The paper was due 20 November, so no card is spent on it.
- The syllabus dates the Lecture 3 (soft power) session 11/11 and Lecture 2 (hard power) 03/11, but the slides were delivered the other way round (soft power on 3 November, hard power on 11 November). The decks here follow the slides.
