# Glossary audit and handover

**25 December 2026 · Folio 1.2175 · ongoing.** All 16,726 live terms screened. **86 fully reviewed (0.514%)** including one new term, 2 partially investigated (0.012%), 16,638 screened only (99.474%). Of the 16,640 unfinished terms, two belong to archaeology 001. All 38 in that batch have had individual reviews, 36 signed off and two blocked on geography.

## Resume here

All 39 entries in `object-001` are complete, including Sestertius from the previous pass. Continue with `object-002` in the same subject queue. Start with Kantharos, Kofun and Krater. Investigate 17 possible sentence marker gaps and review all 39 entries individually, including unflagged ones. Compare Kofun with the revised Haniwa entry and jp-050. Escalate known factual contradictions ahead of this order. Jeongok-ri in archaeology 008 and Pompeion in archaeology 002 were reviewed early. Keep Fa-Hien Lena and Yuchanyan Cave blocked until survey evidence can be reconciled with the Atlas registry. See the latest investigation below.

Run from the root with Node 22 or later. The report is local working material. Keep it outside the site.

```sh
node .claude/gloss-audit.js --check --batch=object-002 --out=/tmp/folio-audit.json
node .claude/check-links.js --batch=object-002
node -e 'const a=require("/tmp/folio-audit.json");console.log(a.rows.filter(r=>r.batch==="object-002"&&r.status!=="complete"))'
```

With a proxy, Node 24 supports `node --use-env-proxy .claude/check-links.js --batch=pilot`. A batch bypasses the monthly link cache. Inspect actual GET responses, redirects, article contents, dates and access conditions. Treat the link checker's “broken” bucket as leads. Record the observed failure separately from the editorial decision.

### Queue and register

* `.claude/gloss-audit.jsonl` is the generated, slug-sorted index, one array per term. Columns in order are slug, subject, primary batch, digest, rendered word count, sentence count, source count, presence flags, exact answer card IDs and findings. The five positions in `IPWDA` mean image, Atlas pin, window, date, aliases. A dash means absent.
* `--out` expands each row to named fields including the display title, review status, mention count and paired card digest. Use `inbound[slug]`, `collisions[slug]`, `twins[slug]`, `unmatched`, `ambiguous` and `changes` to investigate. The title honours special titles. Descriptions and pictures stay in the actual glossary. Neither audit file is requested by the site.
* The 438 batches comprise a nine-entry pilot and 437 subject groups of 20–40 each. Place kinds, country windows, historical states, first tags and subject tags guide grouping. Priority within each original subject queue favours citation failures and excessive length, then link and geography warnings, then visual and length gaps. Ties use slug order. The printed batch is in slug order. A batch is an editorial assignment, independent of later corrections to tags. New terms fill available space before starting another batch. Always include a term even when it has no flags.
* `.claude/gloss-reviews.json` holds only human decisions and open investigations, keyed by slug. No record means screened only. For partial work, omitted fields are unreviewed. Use `in-progress`, `research`, `blocked`, `awaiting` or `complete` for status. Use `ok`, `improved`, `na` or a pending status per check. Record `action` as unchanged, improved or added at sign-off. Separately record image and window actions, omissions and reasons, evidence, cross-checks, dated issues and `reviewedOn`. For media, check identity, appearance, context, credit, licence, caption, alt text and loading. For Atlas, consider the subject itself, independently verify pin and window, then check location, framing and any historical layer. See the pilot for examples.
* `--check` compares the live data with the index. It reports additions, removals, changed rows, new or recurring flags and stale reviews. Look at both sides of a possible rename before removing anything. A duplicate slug or an empty assignment in the index fails. The digest covers all loaded term tables, pin, window, Wikipedia target and exact answer IDs. Reviews also store `cardDigest` for those cards, or null. A changed review is excluded from the complete count even after regenerating the index. The digest cannot detect changed web pages, changes to other related terms, non-answer cards or every change in linking behaviour. Revisit those relationships explicitly.
* Inspect changes **before** running `node .claude/gloss-audit.js --write --out=/tmp/folio-audit.json`. This regenerates the index only. Resolve or reopen affected reviews, using the new fingerprints only after examining the changes. Preserve prior evidence and record any removals or renames here. Run `--check` again. Commit the updated index, reviews and progress with the changes. Never mark a record complete by copying a check result.

### Review workflow

1. Read CLAUDE.md and the indexed authoring, sources, media, pairing and Atlas rules. Load the complete data through `.claude/gloss-io.js` and `.claude/card-io.js`. Empty eager descriptions are intentional. Read the actual prose, notes, metadata and related entries before editing. Search the code and data for aliases, manual links, suppressed links, variants and competing senses.
2. Identify the subject, period, defining characteristics, mechanism and significance. Verify each claim against the relevant passages. Check chronology, places, measurements and uncertainty across the site. Keep excellent prose where it works. Write up to five sentences, normally 100–120 rendered words. Support every sentence with markers and every term with at least two suitable works. Raise a genuine space problem here before changing the limit. No pilot entry required an exception.
3. Inspect media visually, including at popup size. Check existing card assets first. Follow the established authoring helpers. Preserve unedited fields. Keep stable slugs. Rebuild generated Wikipedia and geography data with their own tools. Use the reviewed input or fix the upstream registry for eligible locations. Never edit generated output.
4. Check the actual reader path on desktop and phone, including search, other entry points, keyboard and scrolling, images, footnotes, maps, controls, navigation, themes and accessibility. Run the tests below, inspect the diff for unrelated loss and complete the review records. Record disagreements, blocked sources and work deferred even if the prose is improved.

## Baseline and live counts

The baseline is the complete data at `716a53aaa`, inventoried before editing in `bf127bf55`. The initial splitter overcounted 17 entries, including times, law numbers and punctuation inside italic titles. The baseline below remeasures the unchanged text with the corrected splitter. The first index also predates the final balancing of subject groups. Use the current index for assignments.

| Measure | Baseline | After pilot and Arbon | Live · 1.2175 |
|---|---:|---:|---:|
| Live terms / empty descriptions | 16,724 / 0 | 16,725 / 0 | 16,726 / 0 |
| Words in range / short / long at 100–120 | 9,586 / 7,136 / 2 | 9,593 / 7,130 / 2 | 9,632 / 7,092 / 2 |
| Mean / minimum / maximum words | 100.5 / 39 / 125 | 100.5 / 48 / 125 | 100.5 / 48 / 125 |
| Two / three sentences | 3 / 16,680 | 2 / 16,675 | 1 / 16,599 |
| Four / five / six sentences | 26 / 13 / 2 | 26 / 22 / 0 | 25 / 101 / 0 |
| With / without picture | 3,854 / 12,870 | 3,860 / 12,865 | 3,901 / 12,825 |
| With / without Atlas window | 2,941 / 13,783 | 2,942 / 13,783 | 2,960 / 13,766 |
| Pins / pins only / windows only | 1,840 / 0 / 1,101 | 1,841 / 0 / 1,101 | 1,859 / 0 / 1,101 |
| Both image and window | 1,212 | 1,213 | 1,230 |
| No date / no aliases | 8,495 / 5,115 | 8,496 / 5,112 | 8,491 / 5,108 |
| Fewer than three tags | 1 | 0 | 0 |
| Zero sources / one source | 0 / 37 | 0 / 35 | 0 / 23 |
| Possible missing sentence markers | 556 | 554 | 527 |
| Malformed markers / out of range / unused works, by term | 0 / 0 / 1 | 0 / 0 / 1 | 0 / 0 / 0 |
| Distinct terms matching answers | 12,166 | 12,167 | 12,167 |
| No estimated mentions / one mention | 5,240 / 1,930 | 5,240 / 1,931 | 5,240 / 1,935 |

Arbon was shortest. Yew is now shortest and Ramayana longest. The following counts are **review candidates**, often overlapping. Where no change is given, counts were unchanged.

* **Citations.** 291 terms repeat a first URL, sometimes for different passages. 1,078 need URL inspection for format, insecure links, home pages or known problematic hosts. 109 have more than half explicitly paywalled. The existing source audit separately flags 314 at or above the source threshold with open counts no higher than paid counts, and 107 with missing labels. The stricter end-of-note pattern flags 148. Investigate formatting and qualifying exceptions individually.
* **Discovery.** Of 13,782 cards, 13,477 have a literal case-folded answer match, 305 lack one and 62 have competing claims. Investigate gr-076 “Linear B scribes” and gr-214 “Taras” before adding or redirecting terms. A match can still point to the wrong sense, as astro-080 did. The audit uses the app's primary names, aliases, plural and exact-case registration. Estimated mentions use token lookup in card backgrounds and glossary prose before contextual exclusions, may include nested words and miss explicit links, books and spelling transformations. 1,088 terms have neither an estimated mention nor an answer match. Verify in the reader before calling anything unreachable.
* **Names.** 214 terms share a claimed surface, 221 lack a winning automatic surface, 19 have unusual alias forms and 222 overlap by folded title or Wikipedia target. Georgia and Luxembourg each have legitimate homonyms. No duplicate was established. Wikipedia tiles are suppressed for 2,260 terms. A further check flags 868 ledger entries for destination review, with possible overlap. A deliberate omission is valid.
* **Classification and time.** 597 potentially dateable entries lack dates, 19 date strings need inspection, 505 paired terms have a possible year mismatch, and 682 had a different first tag from a paired card, now 681. These heuristics miss ancient dates and may compare an event with a lifespan. 146 have both geographic and excluding tags.
* **Atlas and images.** 820 place candidates lacked a window, now 804, plus 805 group candidates. A tag alone cannot establish eligibility. No window failed the basic class or coordinate-range screen. Existing generation warnings include unresolved reviewed IDs for Aqua Marcia, Orchomenos and Thessaly. Investigate these alongside ambiguous card joins. Pictures have no missing alt fields or malformed HTTPS references, but Baton Rouge has incomplete metadata. 24 alt texts warranted review, now 23. Strong visual subjects without pictures went from 3,155 to 3,130 under a conservative first-tag test.

## Word range change · 25 December 2026

The current standard is **100–120 rendered words inclusive**, still at most five sentences. All three snapshots above use the new range. The original baseline had 16,340 entries in the former range, 239 short and 145 long. The shift in outstanding work reflects the new standard. Keep the existing queues and assess each entry individually. Ramayana and Su Qin are the two entries over 120 words.

The first ten reviewed entries were below 100 words. Each has been revised against the cited passages, including the comparison of moving clocks, the full set of rules in the Discourse, the 29.5-day lunar phase cycle and the sample of 39 cattle teeth at Arbon. The two writing helpers warn on out-of-range prose. The audit requires a term to be in range for sign-off. Source-only and metadata edits can still proceed without rewriting unrelated prose.

## Review log

### Ancient Egypt · 1.2172

`eg-841` now pairs with the new illustrated `Tomb_of_Nebamun` entry. The earlier cuisine entry remains available. The [British Museum’s account](https://courses.lumenlearning.com/suny-ncc-zeliart/chapter/new-kingdom-the-tomb-chapel-of-nebamun/) places the chapel opposite Thebes but says its exact location is uncertain, so the new entry has no Atlas pin. The register still flags it as a building without a window.

### Mixed pilot · complete

Eight existing descriptions substantially revised, one new answer term, none retained unchanged. Eight use five sentences and one uses four. All now have 101–111 words. The 20 original citations became 31. Six works were replaced within their respective entries, 11 citations added net and two further source links changed from XML to readable full text. All 28 distinct final destinations opened and were inspected. No old URL was declared dead on the strength of a blocked request. The retired NASA fact sheet returned 503 and the retired Wiley route 403. Eight Wikipedia articles matched. Totality redirects to the solar event only, so the broader term deliberately has no tile.

* **Light-year.** The previous claim put the other naked-eye stars hundreds to thousands of light-years away. Sirius is only 8.6 light-years away. The revision uses it to explain why distance also tells us how far back we see. The related card now specifies 365.25 days instead of any Julian calendar year.
* **Moon.** A permanently fixed view gave way to nearly the same face. The card explains how libration reveals the edges of the far side and distinguishes an extremely thin atmosphere from a complete absence of air. The 27.3-day orbit and 29.5-day phase cycle are distinct. Capitalisation now prevents Saturn’s moons linking to Earth’s Moon.
* **Solar eclipse and Totality.** The reader can now see why eclipses miss most new moons and what observers see in each part of the shadow. The phase has its own entry for astro-080 including the lunar case and safe viewing. “Totality of natural numbers” stays plain.
* **Albert Einstein.** A job search previously displaced the science. The entry now explains what moving observers agree on, why clocks can disagree and the result for which he received the Nobel Prize.
* **René Descartes and Discourse on the Method.** The two six-sentence entries now separate the dream argument from the practical rules for testing reasoning. Each has five individually supported sentences.
* **Shang Yang.** The reader learns how fighting could win land and how groups of families were punished. Restored the only missing tag set and retained the distinction between Wey and Wei.
* **Stonehenge.** Added the circle and horseshoe arrangement and both solstice sight lines. Distinguished likely origins of sarsens, bluestones and the Altar Stone. Retained the correct site pin and window.

Five images added, none replaced, two existing metadata sets improved, one statue retained and one deliberate omission for Light-year. Three existing tag sets improved and one new set supplied. Five entries gained or transferred aliases and one gained case protection. Two cards corrected, astro-007 and astro-125. No date changes, slug changes, merges or Atlas window changes in the pilot.

### Archaeology 001 · in progress

**Arbon** went from 39 to 101 words, one to three sources and two to five sentences. The new text distinguishes the Swiss town from the excavated village, explains how tree rings dated the houses and how teeth reveal seasonal grazing. The cited paper supports the paired-yoke claim in Yoke. Dating the town itself to the occupation of that village would mislead. Added one aerial photograph, city and geography tags, one pin and one window. No dates, aliases or cards changed. No windows removed or corrected.

The first place lookup rejected a living Swiss city because the broad territorial class also occurs under polity. The helper now accepts the inherited shared class only where the migration selects the same settlement kind and no other entity classification blocks it. The generator and tests retain the rule for actual states and peoples. Both reviewed points open at the engine's default zoom 4, useful for continental orientation. Local detail requires zooming.

Of 80 citation URLs in the initial sweep, 58 responded normally, 10 redirected off host, six returned 403, three returned 503, two fetches failed and one Persée address returned 404. The last returned “Document n’existe pas” on a separate GET. This was the open Dipylon Gate finding at the end of the pilot.

### Archaeology 001 and Pompeion · 1.2169

Resumed from merged PRs #1232 and #1233. The second had already added two windows. No register drift, additions, removals or renames at intake. Nine individual investigations, all nine improved, none retained unchanged. Six signed off, including Pompeion from archaeology 002. Three still need geographic research. The initial link-only record for Dipylon Gate was superseded after checking the failure and the replacement.

* **Dipylon Gate and Pompeion.** The Persée review URL was wrong in both entries. Banou and Bournias explain the defensive courtyard and firing angle, the ceremonial ship and the wheel tracks. The classical Pompeion belongs around 400 BCE. Pausanias described a successor. Added both date spans, separated the two photographs’ captions and restored the Dipylon article without making the bare name an automatic link.
* **Choga Mami and Shivta.** Distinguished visible ditches and possible canal banks from an inferred water supply. Contrasted Shivta’s private cisterns and communal pools with its runoff farming. No verified free Choga Mami site view or cleared museum plate. Pictures of other Samarran settlements would mislead.
* **Fa-Hien Lena and Grotte Mandrin.** The Sri Lankan shelter and the adjacent cave are distinct. The securely dated ochre bead came much later than the early bone points. Removed competing priority claims. The French tooth identification and the interpretation of impact damage both need qualifications.
* **Ljubljana Marshes and Yuchanyan Cave.** Replaced a 70 cm wheel radius with the published 72 cm diameter and the 120 cm axle with 124 cm, matching wh-166. Explained the square joint. The Yuchanyan pot photograph from cnh-051 distinguishes surviving pottery from modern filling. Charcoal and bone around the fragments supplied the dates.
* **Preseli Hills.** Set the quarry evidence beside the burial mounds and later hillfort. Compared wh-139 and Stonehenge. The hills supplied some of the bluestones.

Nine rewrites of 100–105 words and five sentences each. The 12 source listings became 20, with 12 additions and four removals including the shared 404 twice. Inspected 19 distinct final destinations. The batch sweep now has 88 URLs, 67 normal responses, ten off-host redirects and eleven inconclusive responses (six 403, three 503, one 500, one fetch failure). No checker-confirmed break remains in this batch. The wider sweep does not certify individual claims. Fixed the Fa Hien Cave destination and used Mandrin Cave for the French shelter. Six images added, none replaced, two existing metadata sets improved. Nine tag sets and five alias sets improved. No card text, slugs or duplicate merges changed.

Added five pins and five windows. Four site dots use zoom 4 for regional context. Preseli uses a shaded range. Retained the Pompeion pin and window. No windows removed. The area rebuild also attached available outlines to Lemnos and ten existing card windows. Those generated changes do not count as separate reviews.

**Open at 1.2169.** Obtain surveyed locations for Fa-Hien Lena and Yuchanyan before installing points. Compare the former with wh-082’s approximate locator. For Ljubljana obtain a wetland outline independent of the protected park boundary. See the review records for candidate coordinates and identifiers. Keep all three out of the signed-off total until both their pins and windows have been checked.

**Three further source checks only.** At Mezhyrich compare the open peer review with the dwelling interpretation. At Stellmoor distinguish the recorded shafts destroyed in 1944 from possible fragments traced in 2013. For Sestertius the unused Berlin catalogue entry matches the Colosseum photograph on rm-747. The Smith HTTPS request returned 503. These are leads for full reviews. They account for the other three partial records.

### Archaeology validation at 1.2169

* Confirmed the live glossary, cards and historical assignments before refreshing the nine changed rows. The earlier Dipylon link investigation was the only prior record affected. No new automatic collisions or missing answer matches. Source and length checks still flag unrelated backlog above. The place registry passed 154 checks and the study index passed 158. Run these suites sequentially because the registry test temporarily changes a card and rebuilds its index.
* Checked glossary search, footnote activation with Enter, source counts, photo decoding, alt text, viewer captions, Escape and horizontal overflow in Chromium at 1280 and 390 pixels. Six windows loaded with the expected labels and framing, without historical overlays. Compared links from wh-167, gr-843, wh-082, wh-166, wh-139 and cnh-051. The nine desktop and mobile glossary checks preceded the mobile performance changes in #1234. Rechecked the added Yuchanyan illustration separately. After #1234, opened wh-166 and wh-139 links with Enter on mobile and followed the Preseli pin. At the initial scale its label covers much of the small range. Zoom in for local detail. Subsequent toolbar and first-visit changes in #1235 and #1236 did not alter glossary or card data.
* A slow admin reload exposed a race in the image test. It could pick an already illustrated term before the lazy image table arrived. The test now waits for the table and for the selected editor. All credit and overlay assertions remain in place.

### Archaeology 001 and Jeongok-ri · 1.2172

Resumed from merged #1232 and #1237. The live register agreed with the 16,725 entries on intake. No glossary work overlapped in #1238 or #1239. Rechecked the 32 outstanding entries, plus Jeongok-ri in archaeology 008. Thirty rewrites of 100–109 words, all five sentences. The 76 citation listings became 78. Eleven pictures added, 14 metadata revisions, three illustrations retained, two deliberate omissions among those rewrites. No renames, additions, removals or merges. Individual evidence, including earlier partial investigations, is in `.claude/gloss-reviews.json`.

* **Mezhyrich, Pavlov, Sion, Stellmoor and Tell Sabi Abyad.** All five now have at least two works. Dating bones does not establish that people slept inside the structures. The clay mammoth illustrates possible learning, without assigning an age to the maker. Distinguished early plough marks from Arbon’s later yoke and documented wooden shafts from possible survivors. The open Leiden paper distinguishes early mineral additions from later plant matter in pots.
* **Amnisos, Anemospilia, Archanes, Gla, Gournia, Kalapodi, Kommos, Kouloura and Krisa.** Distinguished tradition from excavation, including competing explanations of a death and two possible sanctuary identifications. The contents of filled pits cannot establish their first use. Kouloura describes a type, so no single window. Corrected the Krisa and Kommos Wikipedia destinations.
* **Grave Circle A and Grave Gamma.** The ring of slabs and the burials are centuries apart. The carved grave marker belongs to Gamma. The evidence examined does not identify a particular wearer of the mask. No valid separate marker for this shaft in Circle B.
* **Banpo, Daisenryō Kofun and Funadomari.** Distinguished millet from collected foods and ancient DNA coverage from a dietary inference. Corrected jp-049 using Japan’s nomination, pp. 53–54. The 1872 drawings record a stone coffin and grave goods. Distinguished the 49 inscribed tombs from all the surviving mounds. Restored the ministry credit.
* **Hantan, Imjin, Jeongok-ri and Komun Moru.** The Korean archaeology dictionary, pp. 14–15 and 78–80, places Jeongok-ri on a bend in the Hantan, which flows into the Imjin. Corrected the entry and ko-022. The age of animal fossils cannot establish whether people worked the stones at Komun Moru.
* **Border Cave, Buhen, Giza and Kumma.** Separated the bedding from later finds, the two settlements at Buhen, the city from its pyramid complex and the records of trade from the marks of Nile floods. Linked eg-961 to its derived place. Decoding the regenerated study index confirms this is the only changed association.
* **Cosquer Cave, Iberia and Le Moustier.** Identified the replica, traced ancestry through two teeth belonging to one individual and distinguished experimental hand grips from glue for a separate handle.

**Geography.** Added 13 pins and 11 windows. Grave Circle A and Kumma already had coordinate windows. The rivers display names, Iberia its outline. Ljubljana Marshes now has the wetland registry pin Q619970 and a regional label without a dot. OpenStreetMap way 420208918 is a three-node line. The protected park has a different extent. The documented area fallback applies until a wetland polygon exists. Funadomari and Komun Moru have no P625 in their registry items. Deliberately omitted inappropriate island and town substitutes. A future registry update could support new pins.

**Two checks blocked.** Keep both out of the signed-off count. The two publications and the edit histories rule out treating the following matches as independent surveys. Neither popup shows a guessed point.

* At Fa-Hien Lena, Wedage et al. locate Shelter B about 20 metres east of Cave A. [OSM node 5679936821](https://www.openstreetmap.org/node/5679936821) agrees with wh-082 but marks a visitor attraction. Q3721993 lies about five kilometres away. Seek an excavation survey tied to a corrected registry location.
* At Yuchanyan, [changeset 102211824](https://www.openstreetmap.org/changeset/102211824) cites Wikipedia, Wikidata and imagery. Its entrance agrees with Wikipedia but lies about 2.9 kilometres from Q915738 and wh-128. The published coordinates are too coarse to decide. Seek an independent entrance survey and corresponding registry point.

### Archaeology checks at 1.2172

* Inspected the 31 changed index rows and affected card fingerprints before writing the register. A fresh check reports no drift. Ten of the 89 distinct links redirected off host, 77 answered normally and two were inconclusive. The Manchester report returned 403 to the batch sweep and the Japanese catalogue timed out. Both returned readable text on separate GETs. No checker-confirmed break. The Gournia project home page flagged by the audit contains the site description. The only new flag was the deliberate suppression of the Mezhyrich village tile.
* Opened the 33 entries from search in Chromium at 1280 and 390 pixels, light and dark. Checked Enter on footnotes, source counts, scrolling, image enlargement and Escape, labels, pin presence, map controls and horizontal fit. Used locally replayed image bytes from the individual downloads. Checked card links from wh-084, wh-128, wh-165, wh-082, wh-166, ko-022, gr-061 and eg-194 and followed the Mezhyrich and Ljubljana pins. The popup sweep preceded final source and wording edits. Retested the card routes on the updated branch.
* Ran the card and glossary split checks, Wikipedia generation, length, sources, style, questions, plans, standards, house numbers and sizes. The style report includes legacy findings. The Crossref helper checked one work each for jp-049 and ko-022 without a mismatch and left five each outside its coverage. Keep the individual source notes alongside these automated results.

### Object 001 · Sestertius · 1.2173

Revised the first entry to five sentences and 108 words. Rowan’s tables and the two versions of Augustus’s account explain how a sum in sestertii could be paid in denarii. The precise year of the Augustan reform differs between the metallurgical study and the museum. Estiot separates the end of regular western issues in 262 CE from the Italian withdrawal of old coins and the revival under Aurelian. Compared rm-747, Denarius, As, Postumus and Colosseum. No map for a denomination.

Read all five original works. Smith’s HTTP page answered, HTTPS returned 503. Retired the older dictionary and replaced the blocked Nature route with the full article on PubMed Central. The Berlin catalogue now supports a specific coin, including the spectators visible on its reverse. Reused the rm-747 photograph with Saczewski’s credit. The four final works were accessible. No unused work remains in the live register.

The first batch sweep found 117 distinct URLs. After the edit, 93 of 116 answered normally, 13 redirected off host, nine returned 403 and one returned 503. None of the ten inconclusive results belongs to Sestertius. The Alabastron, Aryballos and Hydria responses warrant attention. These are leads only. No other object entry has been signed off.

### Final checks at 1.2173

* The Sestertius row was the only change after the archaeology commit. Rechecked its four notes, the link from rm-270, its link to Roman Republic, the absence of a map and the museum image at 1280 and 390 pixels. One mobile load timed out. A fresh run decoded the 822 by 794 image, opened the viewer and returned to the entry. The final index check reported 48 complete, two blocked, no changes or stale records.
* Place migration, generation and study checks passed after regenerating the dates from eg-961. The Atlas derives the approximate start of 1870 BCE from the card. The registry suite passed 154 checks with subprocess access and the study suite passed 158. Glossary page, image and book suites passed. The Atlas window suite passed its table, map and phone checks but timed out in the no-WebGL2 section. Ran that section separately with a longer timeout. All four checks passed, including the point and the suppressed historical window. Left the test files unchanged.

### Reconciliation with #1240 · 1.2174

The new Tomb of Nebamun entry and the change to eg-841 arrived while the audit PR was opening. Retained both the new illustration and the cuisine entry, which no longer has an answer card. Neither has a full review record yet. The earlier totals in the log describe the checks before #1240. Checked the merged reader on mobile with Komun Moru and Sestertius, including the link to Roman Republic.

### Object 001 and cave follow-up · 1.2175

Started on merged #1241 after #1232 and #1237. The initial check returned 48 complete, two blocked and no drift. Kept the signed Sestertius review and checked each of the other 38 objects. All 39 now have five sentences, 100–120 rendered words and individual decisions in the review file.

* All 12 marker findings were real. The opening definitions lacked support in Alabastron, Alloy, Aryballos, Carnelian, Chert, Diadem, Gold, Granite, Haniwa, Hydria, Iron and Ivory. Checked the definitions and the remaining sentences against the works. Replaced inaccessible or mismatched sources. The batch link check returned 102 normal responses and four cross-host redirects. Confirmed the Cambridge, Internet Archaeology and PLOS papers and the Hoover paper on its storage host. Some working HTTP pages lacked a working HTTPS equivalent. Check those again on the next visit. The Crossref helper left all seven jp-050 sources for manual inspection.
* Added 22 glossary illustrations and revised the metadata for 15 others. Checked crops, attribution and rights, and left Golden Urn without an image because the photograph in the article lacked a reuse licence. The military eagle appears on a third-legion denarius in the image and a sixth-legion example in the cited discussion. Replaced the quasar and foreground star on astro-010 with Almach. Revised jp-050 to distinguish the 89 surviving mounds from the 49 inscribed by UNESCO and to reflect continued production in Kantō. Gold has broader scope than its Ancient Egypt card. The tag warning is expected.
* Checked Wikipedia targets and restored Chinese National Currency for Fabi. The folded Huizi collision remains deliberate. The currency has a lower-case alias with case-sensitive matching so that Hui Shi no longer links his own name to money. Moved the ship names in Hell ship to the caption after the reader linked them to Sturgeon and Montevideo. Also removed the misleading link from New Britain to Great Britain. No object here calls for an Atlas locator. Neither a findspot nor a museum places a portable object, and the two constellations have no terrestrial extent.
* Used Chromium at 1280 and 390 pixels, day and night respectively. Checked search, keyboard activation, source destinations, scrolling, Wikipedia, image enlargement and Escape. Replayed downloaded image bytes locally. The first long run met the 25-discovery achievement dialog. Dismissed it in the rerun. Checked the revised cards and the Hui Shi, currency and cave paths separately. A short desktop timeout on Hell ship cleared on a fresh run. The two revised popups no longer link to the unrelated terms. Reopened Sestertius at both widths. The glossary page, image and Library linking suites passed 27, 44 and 17 checks respectively.
* Inspected the 38 object changes and the follow-up edits, including the stale fingerprint for Yuchanyan. Preserved all 48 prior sign-offs and both open histories. The final live comparison returned 86 complete, two blocked and no changes or stale records. The 39 objects have 112 citations and 38 pictures. Syntax, prose, length, split files, Wikipedia, questions, card plans and standards, both individual cards, date citations, card serialisation, house numbers, sizes and documentation checks passed. The card serialisation test required subprocess access. The style report still lists advisory findings. The source report still lists 23 shortfalls in other batches.

**Geography remains open.** Both cave records retain their earlier findings. No change to Atlas data or historical framing.

* **Fa-Hien Lena.** [Premathilake and Erandathee Kumari](https://doi.org/10.29173/anlk656), figs. 1 and 3b, distinguish the excavation east of the larger chamber. [Stock et al.](https://doi.org/10.29173/anlk637), figs. 1–2, show the regional setting and burial FH8 in context 248 of the 2012 section. Neither anchors Shelter B to a surveyed latitude and longitude. Q3721993 cites an import from English Wikipedia. Seek a georeferenced field plan or control point for the excavated shelter and independent agreement with the registry. Do not shift the visitor marker east by an estimated distance.
* **Yuchanyan Cave.** [Boaretto et al.](https://doi.org/10.1073/pnas.0900539106), fig. 1, show the entrance, a local excavation grid and a height mark. There is no horizontal geographic tie. The national inset cannot resolve a 2.9 km discrepancy. Q915738 still has no source for its coordinate. Wiley did not return the full [micromorphology study](https://doi.org/10.1002/gea.21771). Seek a surveyed entrance or a grid tied to a known datum and an agreeing registry source. Used the published spelling Daoxian to avoid linking the county to Tao.

### Pilot validation

* Run `node .claude/gloss-audit.js --check`, `node .claude/test-gloss-prose.js`, `node .claude/gloss-length.js --sentences` and `node .claude/gloss-source-audit.js --issues`. Length ceiling and register pass. Existing citation findings above remain. The card abstract rule is unchanged.
* Ran the split checks for cards and glossary, Wikipedia generation check, questions, style, card plans and standards, house numbers, deployment sizes, place generation and migration checks. Style is advisory and reports legacy findings. The two edited cards pass individually. The Astronomy collection check still flags 27 other cards for overuse of one author. The Crossref helper checked one indexed work on astro-125 and left eight for manual inspection. Reviewed the evidence directly, including the GRAIL authors’ abstract via Europe PMC.
* Registry suite passed 154 checks. Playwright covered glossary search, source navigation, images, Atlas windows, Library linking and admin editing. A separate local run opened all ten entries at 1280 and 390 pixels, light and dark respectively. All nine images decoded, footnotes responded to Enter, no horizontal overflow appeared and Arbon’s pin navigated to the Atlas. Checked image enlargement and Escape, card popups and unrelated uses of the same words. Other viewports, devices and every possible route remain outside this sample.
