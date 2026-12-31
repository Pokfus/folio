# The combined audit — every audit in one pass, 100 cards at a time

Read this before auditing any batch of cards under the owner's Dec 2026 instruction. One thread takes one
collection and 100 cards; many threads run at once. It joins the audits that had each reached only some
collections: the refinement, the full audit, the data sections, the example tables, the pictures, the answer
steers, the geography backgrounds and the source and number-word backlogs. Not part of the site.

## Authority and aim

- **The owner has approved every card-specific change in advance.** Do not ask. Rewrite, cut, re-source, re-date,
  re-title, replace a picture, change an answer term: decide whatever gives the greatest accuracy, and record it.
- This includes personal admin edits and all affected cards, timelines, glossary entries and chronology pins across collections. Correct verified discrepancies in the same change. Report unrelated site changes separately.
- **This is an audit that fixes, not a report.** A finding is fixed in the same thread or listed as open with the reason.
- **Accuracy beats every length, coverage and style target.** Never fabricate; soften or drop what cannot be sourced.
  A shorter source list or a missing picture, stated as such, is better than a padded one.
- **Being shipped, or refined before, is not evidence.** Verify every claim afresh against a page you opened.

## 1. Set up

1. Read `CLAUDE.md`; `docs/card-authoring.md`; the sections "The rules" of `docs/greece-refinement-audit.md` and "The
   four tidbits" of `docs/date-lines.md`; and the collection's own section in §4 below. Where they differ, the latest
   dated owner's rule wins; for data sections that is the four tidbits.
2. Fix the batch: the first 100 cards are the first 100 *existing* ids in number order. The second 100 are the next.

       node -e 'global.window={};require("./data.js");const[p,n]=process.argv.slice(1);const a=window.CARD_DATA.map(c=>c.id).filter(i=>i.replace(/-\d+$/,"")===p).sort((x,y)=>x.split("-")[1]-y.split("-")[1]);console.log(a.slice((n-1)*100,n*100).join(" "))' us 1

3. Create `docs/full-audits/<prefix>-<first id number>-<last>.md`: a progress table with one row per card (researched,
   written, verified), then the baseline from step 4. **Keep it current and commit it with every ten cards**: it is what
   lets the thread resume after its context is compacted. If it already exists, resume from it.
4. Record the baseline. Run these together, each to its own file in the scratch directory:
   - `node .claude/<wh|rm|cnh|eg>-audit.js` or `greece-audit.js`, with `--range=<first>:<last>`. For any other prefix:

         node -e 'const p=process.argv[2];global.AUDIT_CFG={prefix:p,chronology:p+"-chronology.md",name:p+"-audit",max:9999};require("./.claude/greece-audit.js")' x us --range=us-001:us-100

     `W.count` is retired, so ignore it. The `Q.` rules do not apply to map, flag or locator-question cards.
   - `check-question-data.js --prefix=<p>- --range=…`, `house-numbers.js`, `scholar-names.js --list`, `source-audit.js`,
     `check-cards.js --prefix=<p>-`, `check-cite-authors.js --prefix=<p>-`.
   - Every distinct source URL of the batch, curled once. Retry failures once later. A 403, 429 or 5xx is
     *unconfirmed*, not dead.

## 2. Every card, every check

Work in batches of ten. For each card, read the whole card and its glossary entry, its plan line, its siblings and any
card in another collection on the same subject. Then:

1. **Claims.** List every factual claim on the card: answer, question, data section, background, table, caption, quote,
   overview, Think it through, facts grid. Open the source its marker points at and find the claim there. Correct,
   soften or drop what the source does not say. Check disputed or central figures against a second independent source.
   Give a disputed date or figure as a range and say whose it is. Tell legend, model and estimate as what they are.
2. **Completeness.** Use the term's Wikipedia article as a checklist only, never as a source. Add a significant missing
   fact from real scholarship by cutting the weakest sentence.
3. **Answer term.** It must be the plain, most famous term for the plan line. Where a card was steered away because
   another collection or the glossary held the term, rewrite it to the famous one (`docs/answer-steer-audit.md`), unless
   that makes a twin inside the same collection.
4. **Question.** One question on the term as a whole, that no sibling card also fits, with no date, no modern scholar
   and the strongest identifying clues, even if they repeat facts in the data section. Read it back with the answer in place.
5. **Data section.** The four facts a beginner would memorise with the term, dated rows in chronological order. Every
   figure stands in the background with a marker. A card with none gets one; a fact need not be a date. Check
   the `undatable` mark and the sort year. Preserve the fullest supported day, month and year. Compare the
   old version, all other collections and the timeline. When a ruler served until death, show only the start
   of service and a separate death row. Print date (age N) with the location beneath in a `dt-sub` span.
6. **Background.** 10 sentences, 5 + 5, 270–330 words, mean at most 25 words a sentence, clear to a 15-year-old new to
   the topic, about the thing and not its excavation. Numerals from 11 up, metric first, British spelling, BCE/CE.
   History and geography cards name no modern scholar.
7. **Sources.** Real, opened, and carrying the claim on the page cited. Meet the bar for the difficulty (1 → 9, 2 → 8,
   3 → 7, 4 → 6, 5 → 5); at least half modern scholarship; an author at most twice; one source per
   non-English language; every source used by a marker. Take names and titles from the work's own metadata and run
   `check-citations.js --card=<id>`. Replace dead links. Never Wikipedia.
8. **Difficulty and tags.** Correct a clear misrating or a wrong tag. A new difficulty moves the source bar.
9. **Example table.** Every difficulty gets a table. Write a cited `example.table` for a useful sequence,
   comparison or breakdown. Verify existing tables. On cards without one, check the automatic history for
   chronology, relevant milestones and accurate citations. Write the history by hand when needed.
10. **Picture.** Look at the image itself. It must show the answer term, under PD, CC0, CC BY or CC BY-SA, on no other
    card, with a caption that says exactly what is shown and names no source. Replace a wrong one and add a missing one.
    Run `node .claude/review-card-images.js gr-001:gr-100` for the actual range and rerun with the ids of
    incorrect pictures and `--replace`. Save the JSON lines for review. The tool batches page images, caches
    results, honours server cooldowns and also searches the Cleveland Museum of Art. On a block, check other
    open collections and scholarly figures. Verify the licence, author, subject and uniqueness before installing
    with `add-images.js`. Record unresolved ids and retry the range at the end. Never publish a guess.
11. **Optional parts, where the card has them or clearly should:** `quote` (verbatim, against the edition), `timeline`,
    `overview`, `war`, `family`, `places`, `locator`, `wiki`. Check each for truth, and use its own writer script.
    For every battle or war overview, verify who won **this event** against the cited end and consequences.
    Check that the winner is on the blue left and the loser on the red right, including all figures and leaders.
    Use `set-overview.js` with `winner` equal to the winning side’s exact name, or `null` for a draw, disputed
    result or ongoing conflict. The shared audit flags a missing or misplaced winner as `O.winner`.
    Coordinates are fetched, never typed. Mark a summit as `mountain`, `hill` or `peak`, including secondary points. Do not write new Think-it-through sets; verify the ones there.
12. **Glossary.** The entry must agree with the card on every date and fact; correct whichever is wrong. Find links on the
    card that open the wrong sense and fix them at the linker or by an opt-out.
13. **Consistency.** No card contradicts another. Search by article, aliases and events across the whole site. Correct the
    wrong card even outside this range. Check dates against evidence before resolving differences in calendars,
    regional periods or titles. Run `node .claude/test-card-standards.js` and review timeline differences with
    `node .claude/test-card-standards.js --timelines`.

**Subagents.** Use them for research, about five cards each, at most four at a time. Give each this file, its cards and
the scratch directory. They draft and list evidence (claim, URL, the words that support it); they never write to the
repo. The main thread reads every draft, re-opens the source for each date, figure and surprising claim, and does all the
writing. For `wh`, `rm`, `cnh` and `eg` the harness in `.claude/wh-refine/` can be used; its brief yields to this file.

**Writing.** `add-card.js <patch.json> --replace`, `--dry-run` first, then the field writers `CLAUDE.md` lists. Never
hand-edit `data.js` or a generated file. A checker's false positive is recorded, not "fixed" by worsening a card.

## 3. Finish

1. **Second reading.** When all 100 are written, a fresh subagent that has not seen the drafts checks 20 cards, chosen
   at random, claim by claim against their sources. If more than two cards have a factual fault, re-check all 100.
2. **Re-run the baseline** and put before and after side by side in the report.
3. **Many threads run at once, so shared files are left to the end.** First `git fetch origin main` and merge it. Then:
   - Generated files: take main's copy and regenerate with their own scripts (`migrate-places.js --finish`, and the
     `build-*.js` whose `--check` complains). Never merge them by hand.
   - `.claude/house-numbers-ledger.json`: take main's, then `node .claude/house-numbers.js --baseline`, only if the total
     goes down.
   - Cards, glossary entries and `app.js` tables: keep both sides' entries; re-read any card both sides changed.
   - `changelog.js`: only now add the one line and the version, by `CLAUDE.md`'s rules, on top of main's latest.
   - Do not edit `CLAUDE.md` or `docs/README.md`; the batch's record is its report file.
4. **Run the checks in parallel groups**, each writing to its own file: `check-style.js`, `check-questions.js`,
   `test-card-plans.js`, `test-card-standards.js`, `test-date-line.js`, `test-date-cites.js`, `test-difficulty.js`, `house-numbers.js --check`,
   `scholar-names.js --list`, `split-cards.js --check`, `split-glossary.js --check`, `migrate-places.js --check`,
   `atlas-build/build-card-places.js --check`, `apply-wiki-links.js --check`, `check-families.js`, `set-overview.js --check`, `check-docs.js`.
   If `app.js` changed, add `node --check app.js` and the suite that guards what changed. A failure that main has too
   is reported as such.
5. **Close the report**: cards changed, factual errors corrected (old → new, with the source), answers retitled, sources
   added and dropped, pictures and links still open and why, faults seen outside the batch.
6. Push the branch and open a pull request to `main`. Do not merge it. In the final reply give the numbers, the worst
   errors found, and what is still open.

## 4. What each collection adds

**All history.** Read the plan's scope, sourcing and "Names, dates and figures" sections. Hunt for: a date that belongs to
another event, a traditional date as fact, casualty and population figures without a range or an owner, modern borders and
names projected backwards, a victor's account told as neutral, and Old Style against New Style dates.

- `wh`, `gr`, `rm`, `cnh`, `eg`: read "The rules" of the collection's refinement audit and all of its chronology file. The
  chronology file is the authority on dates and spellings; where research proves it wrong, change it and every card
  that used it, across all collections. `gr`, `wh` and `rm` have reports of Dec 2026: start from their open findings.
- `eg`: 14 of the first 100 answers were steered; the list is in `docs/answer-steer-audit.md`.
- Check authored and automatic tables at every difficulty.
- `us`, `ru`, `in`, `jp`, `ko`, `ww2`: never refined, so expect the most faults. There is no chronology file: record the dates
  and spellings you settle on in the report, so that the next hundred keeps to them.

**All geography.** Check every `facts` row (capital, population, area, status, year) against an official or statistical
source, state the year of a population, and use the same source and year across the deck. Check that the shaded place or
the marker is the answer. The background covers landforms, water, climate and history, repeats nothing in the facts grid,
gives no list of neighbours, and mentions the United States only on a US place or where history demands it. State disputed
borders, names and capitals neutrally and as disputed. Rules: `docs/geography-background-plan.md`, `docs/map-cards.md`.

- `gw`: also run `gw-audit.js`. `geo`, `gw`, `gc`: also run `audit-geography.js`.
- `gjp`: `scholar-names.js` does not cover this prefix, so check that rule by eye.
- `hs`: the question's year and the `Map year` row must match the layer (`build-card-faces.js --check`); the past state
  also follows the history rules.

**All science.** Researchers may be named. Prefer recent reviews, primary papers and official data to old textbooks.
Give a measured value with its unit and uncertainty, or as a range, and say what is consensus, what is a leading model and
what is contested or superseded. Hunt for: popular myths, a hypothesis stated as fact, correlation as cause, a
discovery credited to the wrong person or year, and outdated names. A data section holds the key quantities or
features where the term has no date.

- `bio`: current taxonomy and gene names; most cards have no data section and are below the source bar.
- `pal`: formation, age in Ma on the current International Chronostratigraphic Chart, size as a published range, and
  valid taxon names. The ids are scattered; use the command in §1.
- `astro`: current values with their mission or survey; counts of moons, planets and the like carry a date.
- `ps`: say when a famous finding failed to replicate or was overstated; keep clinical terms to the current DSM or ICD.
- `ec`: separate definition, model and evidence; name the schools that disagree; date and place every statistic.
