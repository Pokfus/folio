<!-- The brief each research helper follows when rewriting a Flags card's background (Dec 2026). $SCRATCH is
     the session's scratchpad directory. Not part of the site; see docs/flags-card-plan.md. -->
# Brief: rewrite a Flags card's background as the FLAG's history and meaning

Repo: /home/user/folio (a static flashcard site). You are rewriting the "background" (`abstract`) of cards in
the Flags deck (`fl-NNN`). Today each one is a copy of the World Geography card about the COUNTRY. The owner
asked: "rewrite all the background sections to give the history and meaning of the flag specifically."
You write a PATCH file per card. You do NOT write to the repo, commit, or touch any other file.

## Output, per card
`$SCRATCH/flags/cards/fl-NNN.json`, holding exactly:
`{ "id", "answerDate", "abstract", "sources" }` — see a shipped worked example — print fl-001 (India) with the loadCards one-liner below, and
copy its shape and voice exactly. Then dry-run it from the repo root:

    cd /home/user/folio && node .claude/add-card.js $SCRATCH/flags/cards/fl-NNN.json --replace --dry-run

It must end with "passes every guard". Leads printed as `audit lead` are fine EXCEPT `B.sentence-length`
and `D.not-in-prose`, which you must clear. NEVER run it without `--dry-run`.

See the card as it stands: `node -e "global.window={};const {loadCards}=require('./.claude/card-io.js');console.log(JSON.stringify(loadCards().cards.find(c=>c.id==='fl-NNN'),null,1))"`
(its `difficulty` sets how many sources you need; its `answerFlag.alt` describes the current flag).

## The background (`abstract`) — hard rules
- EXACTLY 10 sentences: 5, then ` <br><br> `, then 5. Sentences 1–5: the flag as it is — design, colours,
  emblems, what each element officially or traditionally means, proportions/legal status/rules of use.
  Sentences 6–10: its history — earlier flags, who designed or proposed it, when and how it was adopted,
  later changes, notable episodes.
- **270–285 words** in all (counted on the text with tags stripped). The gate refuses under 270 and the
  mean-sentence-length rule (≤28.5 words) refuses over 285. Aim 278.
- Opens `The flag of <b>India</b> is …` — the answer term exactly as the card's `answer`, in bold, the ONLY
  bold; an article goes OUTSIDE: `The flag of the <b>United States</b>`.
- Every sentence ends with one or more footnote markers AFTER the full stop:
  `<sup class="fn" data-fn="2"></sup>` (empty; the number = 1-based position in `sources`). Every source is
  pointed at at least once. Every marker must point at a source that really supports that sentence.
- Numbers from 11 up are numerals ("24 spokes", "50 stars"); ten and below in words is fine. Metric first.
- British spelling (colour, centre, recognised). No double spaces. Don't end a sentence on a lone capital.
- NO modern scholar/historian (born after 1800) named in the background (no "Smith argues…"). Designers,
  politicians, legislators, monarchs, witnesses ARE fine — they are named for what they did.
- Never mention Wikipedia or name a website in the background.
- If meanings are disputed or only traditional/unofficial, say so ("popularly read as…", "officially…").
- NEVER invent a date, name, figure or meaning. If you cannot source it, leave it out.

## The date line (`answerDate`)
Replace the country's date line with the FLAG's: 1–3 rows, format exactly
`<div class="dt"><span class="dt-k">Adopted</span><span class="dt-v">22 July 1947</span></div>` (several rows =
several k/v span pairs inside ONE `<div class="dt">`, as in fl-001). Labels ≤16 chars ("Adopted",
"First hoisted", "Current version", "Stars"…). **Every year it prints must appear in the background.**

## Sources — the hard part
- How many: the card's `difficulty` → **1 → 9, 2 → 8, 3 → 7, 4 → 6** at least. Do not pad: each must be cited
  by a marker on a sentence it truly supports.
- Chicago note form, each ENDING in a plain-text URL then ` [Open access]` (or ` [Paywalled]`). Mirror fl-001.
- **Cite only pages you fetched yourself in this session and read the relevant text on.** Never compose a
  URL from a pattern; never cite from memory. Use `curl -sL --max-time 30 URL -o file` and strip tags
  (`python3 .claude/flag-txt.py file "regex" 400` prints matches with context).
  Save downloads under `$SCRATCH/flags/web/`.
- No author (modern or "ancient") in more than 2 of one card's sources; at least half must be modern works (a
  law, a government page, a debate record and a modern book/article all count; an ancient text does not).
- Not Wikipedia; not Britannica (403 here anyway). The CIA World Factbook was shut in Feb 2026 — don't cite it.
  The Wayback Machine is unreachable from here.
- **What works from here** (measured): Flags of the World `https://www.crwflags.com/fotw/flags/<code>.html`
  and its history sub-pages (cite ≤2 FOTW pages per card; they are compilations — cite them as
  `“India,” Flags of the World, last modified <date on page>, URL.`); constitutions on
  `https://www.constituteproject.org/constitution/<Country>_<year>` (most define the flag — find the article);
  official government / parliament / presidency / embassy pages describing the national symbols; national
  flag laws (national legislation portals, legislation.gov.uk, govinfo.gov, law.cornell.edu, eCFR); court
  judgments; archive.org PUBLIC-DOMAIN books with full text: get the text via
  `https://archive.org/metadata/<id>` (find the `_djvu.txt` file) then `https://archive.org/download/<id>/<file>`.
  Useful ones: `flagsofworldpast00gord` (W. J. Gordon, *Flags of the World, Past and Present*, New York: F.
  Warne, 1915), `flagsofworld00mccarich` (Byron McCandless and Gilbert Grosvenor, *Flags of the World*,
  Washington: National Geographic Society, 1917 — check the title page text), `flagsofworldthei00hulmiala`
  (F. Edward Hulme, *The Flags of the World*, 1890), `britishflagsthei00perruoft` (W. G. Perrin, *British
  Flags*, 1922), `historyofflagofu00preb` (George Henry Preble on the US flag). archive.org's advanced search
  (`https://archive.org/advancedsearch.php?q=...&fl[]=identifier&fl[]=title&output=json`) finds more
  (period documents, Collected Works, official gazettes). Also crossref/DOAJ for open journal articles
  (e.g. *Raven: A Journal of Vexillology* where open), Library of Congress country studies if reachable,
  the UN, national museums, national archives. Test a host once with curl; if it's 403/000 move on.
- A page in another language is fine — ANY language (add ` [in Spanish]`, ` [in Malay]` etc. before the access
  tag; at most one source per non-English language; English preferred and first).
- If you truly cannot reach the bar with real sources after a good search, stop at what you have, still
  write the card, and say so in your report (the gate will refuse it; I'll decide).

## Report back (short)
For each card: the dry-run's last line, word count, sources count vs bar, and any claim you softened or
couldn't source. Do not paste the card text.

## Lessons from batch 1
- Worked examples: any shipped fl- card whose background opens "The flag of" (fl-001 … fl-051) — print one or two for voice and source form.
- Do not cite any Wikimedia project (Wikipedia, Wikisource, Wikimedia Commons) — find the law elsewhere or leave it out.
- Avoid a source whose own facts on the flag are wrong; prefer one you can trust on the sentence you cite it for.
- Where sources disagree on a date, give only the part they agree on (month or year), and say so in your report.
- Never disguise a request (no browser user-agent spoofing or similar) to get past a site that refuses you — drop that site.
