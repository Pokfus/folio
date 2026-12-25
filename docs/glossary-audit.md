# Glossary audit and handover

**25 December 2026 · Folio 1.2164 · ongoing.** All 16,725 live terms screened. **10 fully reviewed (0.060%)**, including one new term. 16,715 remain. The pilot is complete. Archaeology batch 001 is open, 1 of 38 complete. A link check alone has been logged for Dipylon Gate.

## Resume here

Start with `Dipylon_Gate`, then `Choga_Mami`, `Fa-Hien_Lena` and the other single-source entries in `archaeology-001`. Work through the entire batch, including apparently sound terms. Compare the Swiss sites with wh-165, Yoke and Arbon, and Preseli Hills with Stonehenge. Next take `object-001` beginning with Sestertius. Its five listed works include an unused one. Escalate known factual contradictions ahead of this order.

Run from the root with Node 22 or later. The report is local working material. Keep it outside the site.

```sh
node .claude/gloss-audit.js --check --batch=archaeology-001 --out=/tmp/folio-audit.json
node .claude/check-links.js --batch=archaeology-001
node -e 'const a=require("/tmp/folio-audit.json");console.log(a.rows.filter(r=>r.batch==="archaeology-001"&&r.status!=="complete"))'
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

| Measure | Baseline | After pilot and Arbon |
|---|---:|---:|
| Live terms / empty descriptions | 16,724 / 0 | 16,725 / 0 |
| Words in range / short / long at 100–120 | 9,586 / 7,136 / 2 | 9,593 / 7,130 / 2 |
| Mean / minimum / maximum words | 100.5 / 39 / 125 | 100.5 / 48 / 125 |
| Two / three sentences | 3 / 16,680 | 2 / 16,675 |
| Four / five / six sentences | 26 / 13 / 2 | 26 / 22 / 0 |
| With / without picture | 3,854 / 12,870 | 3,860 / 12,865 |
| With / without Atlas window | 2,941 / 13,783 | 2,942 / 13,783 |
| Pins / pins only / windows only | 1,840 / 0 / 1,101 | 1,841 / 0 / 1,101 |
| Both image and window | 1,212 | 1,213 |
| No date / no aliases | 8,495 / 5,115 | 8,496 / 5,112 |
| Fewer than three tags | 1 | 0 |
| Zero sources / one source | 0 / 37 | 0 / 35 |
| Possible missing sentence markers | 556 | 554 |
| Malformed markers / out of range / unused works, by term | 0 / 0 / 1 | 0 / 0 / 1 |
| Distinct terms matching answers | 12,166 | 12,167 |
| No estimated mentions / one mention | 5,240 / 1,930 | 5,240 / 1,931 |

Arbon was shortest. Yew is now shortest and Ramayana longest. The following counts are **review candidates**, often overlapping. Where no change is given, counts were unchanged.

* **Citations.** 291 terms repeat a first URL, sometimes for different passages. 1,100 need URL inspection for format, insecure links, home pages or known problematic hosts. 109 have more than half explicitly paywalled. The existing source audit separately flags 314 at or above the source threshold with open counts no higher than paid counts, and 108 with missing labels. The stricter end-of-note pattern flags 149. Investigate formatting and qualifying exceptions individually.
* **Discovery.** Of 13,782 cards, 13,477 have a literal case-folded answer match, 305 lack one and 62 have competing claims. Investigate gr-076 “Linear B scribes” and gr-214 “Taras” before adding or redirecting terms. A match can still point to the wrong sense, as astro-080 did. The audit uses the app's primary names, aliases, plural and exact-case registration. Estimated mentions use token lookup in card backgrounds and glossary prose before contextual exclusions, may include nested words and miss explicit links, books and spelling transformations. 1,088 terms have neither an estimated mention nor an answer match. Verify in the reader before calling anything unreachable.
* **Names.** 214 terms share a claimed surface, 222 lack a winning automatic surface, 19 have unusual alias forms and 222 overlap by folded title or Wikipedia target. Georgia and Luxembourg each have legitimate homonyms. No duplicate was established. Wikipedia tiles were suppressed for 2,262 terms, now 2,263. A further check flags 872 ledger entries for destination review, with possible overlap. A deliberate omission is valid.
* **Classification and time.** 597 potentially dateable entries lack dates, 19 date strings need inspection, 505 paired terms have a possible year mismatch, and 682 had a different first tag from a paired card, now 681. These heuristics miss ancient dates and may compare an event with a lifespan. 146 have both geographic and excluding tags.
* **Atlas and images.** 820 place candidates lacked a window, now 819, plus 807 group candidates. A tag alone cannot establish eligibility. No window failed the basic class or coordinate-range screen. Existing generation warnings include unresolved reviewed IDs for Aqua Marcia, Orchomenos and Thessaly. Investigate these alongside ambiguous card joins. Pictures have no missing alt fields or malformed HTTPS references, but Baton Rouge has incomplete metadata. 24 alt texts warranted review, now 23. Strong visual subjects without pictures went from 3,155 to 3,153 under a conservative first-tag test.

## Word range change · 25 December 2026

The current standard is **100–120 rendered words inclusive**, still at most five sentences. Both columns above use the new range. The original baseline had 16,340 entries in the former range, 239 short and 145 long. The shift in outstanding work reflects the new standard. Keep the existing queues and assess each entry individually. Ramayana and Su Qin are the two entries over 120 words.

All ten reviewed entries were below 100 words. Each has been revised against the cited passages, including the comparison of moving clocks, the full set of rules in the Discourse, the 29.5-day lunar phase cycle and the sample of 39 cattle teeth at Arbon. The two writing helpers warn on out-of-range prose. The audit requires a term to be in range for sign-off. Source-only and metadata edits can still proceed without rewriting unrelated prose.

## Review log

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

Of 80 citation URLs in this batch, 58 responded normally, 10 redirected off host, six returned 403, three returned 503, two fetches failed and one Persée address returned 404. The last returned “Document n’existe pas” on a separate GET. Locate the correct Delvoye review for Dipylon Gate. The other failures require independent verification. Of 37 remaining entries, 12 have only one source and 22 have potential place gaps.

### Validation at handover

* Run `node .claude/gloss-audit.js --check`, `node .claude/test-gloss-prose.js`, `node .claude/gloss-length.js --sentences` and `node .claude/gloss-source-audit.js --issues`. Length ceiling and register pass. Existing citation findings above remain. The card abstract rule is unchanged.
* Ran the split checks for cards and glossary, Wikipedia generation check, questions, style, card plans and standards, house numbers, deployment sizes, place generation and migration checks. Style is advisory and reports legacy findings. The two edited cards pass individually. The Astronomy collection check still flags 27 other cards for overuse of one author. The Crossref helper checked one indexed work on astro-125 and left eight for manual inspection. Reviewed the evidence directly, including the GRAIL authors’ abstract via Europe PMC.
* Registry suite passed 154 checks. Playwright covered glossary search, source navigation, images, Atlas windows, Library linking and admin editing. A separate local run opened all ten entries at 1280 and 390 pixels, light and dark respectively. All nine images decoded, footnotes responded to Enter, no horizontal overflow appeared and Arbon’s pin navigated to the Atlas. Checked image enlargement and Escape, card popups and unrelated uses of the same words. Other viewports, devices and every possible route remain outside this sample.
