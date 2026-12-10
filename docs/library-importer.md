# `.claude/fetch-book.js` — the Library importer

Moved out of CLAUDE.md (Aug 2026). **Read this before adding a book, before
adding or changing a `layout`, and before touching any shared extractor** —
every rule here was paid for by a silent failure.

`node .claude/fetch-book.js <id> [--from=N] [--to=N] [--force] [--only-original] [--skip-original]`

**Since the audit of Nov 2026 a run does two more things by itself** (`library-audit.md` §2 and §6): the last
step of `writeEnglish` is `.claude/book-emend.js`'s `finish()` — the emendation table, the house form
(title-case chapter titles, no stop after a title, `--` as a dash) and the book's `emended` / `glossOff` /
`glossOffIn` lines — and when the import is done it runs `node .claude/book-checks.js <id>`, whose report is
the last thing printed and whose gates fail the run. `--no-checks` skips that; `--fast-checks` drops its two
slow steps. A run that applies every emendation and does not land on the digest in
`.claude/book-emend.lock.json` says the import no longer reproduces the audited text: read the diff before
sealing it with `book-emend.js --apply <id>`.

- `.claude/fetch-book.js` — the importer that writes those files, from Wikisource. Standalone Node helper,
  zero deps, resumable (per-chapter cache in `.claude/book-cache/`, gitignored), safe to re-run:
  `node .claude/fetch-book.js seneca-letters [--from=N] [--to=N] [--force] [--only-original] [--skip-original]`.
  Adding a book = adding an entry to its `BOOKS` table (**and a matching one in app.js's eager `BOOKS`
  registry**, which must also say where the text is shelved: a `tradition` and a `form` from
  `BOOK_TRADITIONS` / `BOOK_FORMS` — `check-library.js` refuses the row otherwise and prints the lists — the importer writes the text, app.js holds the tile's metadata, and a book with only one of the
  two either never appears on the shelf or appears and cannot be opened; **plus a row in
  `BOOK_AUTHOR_COLOR` if the author is new to the shelf**, or the book falls through to the generic
  indigo every `--tile` rule already declares).
  **A second edition needs the entry to say HOW IT IS SET, not just where it is** (Aug 2026, adding the
  Meditations — the first book after Seneca, and every difference between them became a field):
  · **`sections`** — how the printed edition marks the numbers any passage is cited by. Gummere sets them as a
    raised bold numeral, which arrives as its own `wst-verse` element and is rewritten inside `cleanBody`;
    Haines sets them as plain text at the head of a paragraph ("1. Say to thyself at daybreak"), which is
    indistinguishable in the markup from a sentence opening on a figure, so `sections: "leading"` runs
    `markLeadingSections` over the CLEANED text and accepts a number only where it moves the sequence forward.
    That pass must match **both of its forms in ONE sweep**, in reading order: run as two passes the paragraph
    rule reaches the end of the book and leaves the counter at the last section, after which the forward-only
    guard rejects every mid-paragraph `(15.)` as going backwards — which is exactly how book 12 first shipped
    numbered 14, 16, 17.
    **A FOURTH form arrived with the Nicomachean Ethics (Aug 2026) and it is the first whose number is not
    an integer**: a Bekker page, a figure with a column letter, set in the margin as a NESTED `wst-verse`
    (`<sup><b>1094<sup>a</sup></b></sup>`). Neither rule above can read it — Gummere's wants nothing but
    digits between the `<b>` tags and Jowett's takes the trailing number, which here is the page with its
    letter thrown away. `sections: "bekker"` reads **the span's `id`** instead, which Wikisource sets to the
    clean citation however the visible number is dressed, and writes an explicit `data-n` sort key beside
    the text (see the `data-n` note under `books/<id>.<lang>.js`). It has to tell two kinds of marker apart:
    **this edition marks Bekker's LINE numbers the same way**, every fifth line, as `wst-verse` spans whose
    id is a bare figure — inventoried over all ten books, 176 pages against 1,141 line numbers. So the
    fallback DROPS rather than keeps, because a line number left alone survives the tag strip as a loose
    superscript mid-sentence that reads like a footnote marker opening nothing. That inventory also found
    exactly one marker that is neither — a line 5 mistyped `id="5:"` with an empty `<sup>` — which is why a
    dropped span carrying non-numeric text is **reported before it goes**, so a genuinely new kind cannot
    leave in silence.
  · **`titleOf(n)`** — a book whose contents page gives its chapters no names (the Meditations' twelve are
    headed "BOOK I" … "BOOK XII" and nothing else). `chapterTitles()` returns `{}` when there is no
    `indexPage`. **Transcribe a title, never compose one** — inventing "On Death" for book 4 would be an
    apparatus the work does not have.
  · **`dropHeads`** — the scan's own running head, which is not part of the text. By the time it is seen every
    centred div has become a `<blockquote>`, so a head left in place renders the words "BOOK IV" as a
    QUOTATION at the top of a chapter already headed Book IV. Matched on the block's TEXT, anchored to the
    start, and declared per book because a phrase worth deleting in one edition is prose in another.
  **A book whose PAGES ARE NOT ONE COLUMN OF PROSE declares `layout`** (Aug 2026, adding the Art of War — the
  third book, and the first whose page shape differs rather than only its typographic conventions). Giles's
  edition is a PARALLEL TEXT: each printed page is transcribed as a two-cell table, the Chinese left and the
  English right, and a chapter is a run of 7–33 of them. `layout: "parallel"` selects a second extractor
  (`extractParallel` and the functions above it) which splits the cells, keeps the columns apart, lifts the
  commentary into the notes, and reads BOTH columns out of ONE fetch — so the original costs no extra requests
  and `fetchOriginal` reads it back from the English side's own cache. Four things about it are worth carrying:
  · **The ordinary extractor does not merely do this badly, it fails — and in the worse case SILENTLY.** On
    these pages `prp-pages-output` wraps only the footnote list at the foot, so `cleanBody`'s opening slice
    returns the notes and none of the book (that half throws, which is the good outcome); and the two columns,
    both being `<td>`s that `stripTags` unwraps, would come through INTERLEAVED — a line of classical Chinese,
    a line of English, all the way down, with nothing throwing to say so.
  · **A commentary is not a translator's footnote and this one is ten times the length of the text.** Sun Tzŭ's
    thirteen chapters run to ~6,000 words and Giles's notes on them to roughly ten times that, set in small type
    under each sentence. They are lifted into Folio's existing per-chapter note fold (608 of them), one block to
    one note, anchored where the printed page anchors it. Left inline they would bury the book a reader opened
    and make the bilingual page useless — a line of Chinese beside a page of argument about it, since the
    columns pair by section.
  · **A note cannot contain a note.** Giles's own 20 footnotes are all inside commentary blocks, never on Sun
    Tzŭ's text, so each is spliced into its commentary **at the point it was cited, in square brackets**. Left
    as markers they would point into the flat per-chapter list at random or be deleted by `wireFootnotes` for
    running past its end.
  · **MediaWiki only wraps a paragraph in `<p>` where the wikitext had a blank line before it.** 138 of this
    book's 163 English cells open on a BARE TEXT RUN, and 14 section numbers sit in one mid-cell. A `<p>`-anchored
    section pass cannot see those, and the failure is this file's usual quiet kind: nothing throws, the prose is
    complete and the chapter is the right length — the section just drops out of the numbering, its sentence is
    swallowed into the one above, and the Chinese line it should have faced is left facing nothing. It was found
    only by **counting the two columns against each other**, which is the check to run after any parallel fetch.
    `wrapBareRuns` now wraps every top-level bare run; the count went 369 → 383.
  **A PARALLEL TEXT COMES IN A SECOND SHAPE, and it is not a table at all** (`layout: "interleaved"` →
  `extractInterleaved` / `splitInterleaved` / `cnNum` / `bothColumns`; Aug 2026, adding the Analects —
  the twelfth book). Legge's edition is as much a facing-page text as Giles's and is transcribed quite
  differently: the two languages **alternate down one column**, each chapter's Chinese inside a
  `wst-lang` span or div and its English in the paragraphs after it, with no table anywhere. Neither
  existing extractor can read it — `cleanBody` unwraps the Chinese containers and hands back one text
  with the languages interleaved line by line (the silent failure the Art of War entry names), and
  `extractParallel` finds no `wst-translation-table` and throws. So the columns are separated by their
  own markup instead of by table cell. Five things it settled:
  · **THEY DO NOT ALTERNATE ONE FOR ONE, and assuming they do is the trap.** A run of several
    chapters' Chinese often sits in a SINGLE element, followed by that run's English — 7 of the 20
    books do this. Pairing by position looks perfect on book 1 and drifts thereafter. Both columns are
    therefore gathered whole and paired on the NUMBER, which is what app.js does at render time
    anyway; measured over all 20 books, **499 chapters on each side, a clean 1–N run in every book**,
    nothing missing either side and no duplicates. Only the Art of War's facing page does better.
  · **A CHINESE NUMERAL WEARS SEVERAL COSTUMES IN ONE EDITION** (`cnNum`): 第一…第十 with the prefix
    and 十一 onwards without it, the compressed 廿 (20) and 卅 (30), and a tens digit run straight into
    a units digit (四五 for 45, which written out is 四十五). An unreadable mark is REPORTED rather
    than skipped, since a dropped mark takes a chapter of prose off the page with it.
  · **ONE REPAIR, recorded rather than smoothed away**: in book 2 the English marker for chapter 18 is
    printed "Chapter XVII." a second time while the Chinese beside it reads 十八 and the passage is
    what every edition cites as 2.18. The English column is numbered **forward-only** — a numeral is
    taken where it moves the count on and replaced by the next number where it does not, with a
    warning naming the book and both numbers on every run. It restores the printed page rather than
    composing anything, but it is a repair, so it is said out loud.
  · **CUT THE RUNNING HEAD AT THE SENTINEL, NOT AT THE MARKER.** The chapter marker sits INSIDE its
    paragraph, so slicing the page at the marker leaves the opening `<p>` behind and hands `stripTags`
    a closing tag it never saw opened — which its stack correctly discards, after which the first
    chapter of every book runs into the second with no paragraph break. Nothing throws and no prose is
    lost; the page just quietly stops having paragraphs. Caught by counting `<p>` against `</p>` over
    the shipped file, which is the cheap check to run after any new extractor.
  · **LIFTING ONE COLUMN OUT LEAVES SCARS IN THE OTHER, in both directions.** The printed page
    alternates line by line, so a Chinese block can interrupt an English SENTENCE ("in the giving pay"
    / "or rewards to men") — 26 of those, all in books 14–20 — and the rejoining of two Chinese
    fragments leaves a space in a script that has no word spaces (43 of those). Both are repaired on
    narrow tests: paragraphs are joined only where the first ends on no sentence punctuation AND the
    second opens lower-case (a real Legge paragraph always opens on its own number), and whitespace is
    dropped only BETWEEN two Chinese characters. Neither is visible in a count — the chapter is the
    right length either way.
  Legge's own emphasis is set in SMALL CAPITALS ("is not <i>reciprocity</i> such a word?"), which the
  reader has no style for, so it becomes ITALIC — safe here precisely because this transcription uses
  italics nowhere at all. **This edition has no footnotes** (measured: zero reference marks over all 20
  books), so the book renders with no note fold, as Ovid, Lucretius and the Oedipus Rex do; `notesOf`
  is still called and warns if one ever appears.
  **A PARALLEL TEXT COMES IN A THIRD SHAPE, and it is NUMBERED ON THE ORIGINAL'S SIDE** (`layout:
  "shloka"` → `extractShloka` / `splitAlternating` / `devNum` / `saPlain`; Aug 2026, adding the
  Bhagavad Gita — the twentieth book, and the ninth layout). Besant's 1922 Madras edition is as much a
  facing-page text as Giles's and Legge's, and the Devanagari sits in the very same `wst-lang` wrapper
  the Analects uses, so no new markup rule was needed. What is new is **which column carries the
  numbers**. Every earlier parallel book takes its structure from the ENGLISH — Giles's section numbers
  open a list item, Legge's chapters are marked in both columns and the English is walked. Here the
  Sanskrit carries an unbroken run of ॥ N ॥ verse numerals and the English is the damaged column, so
  the cut is made at the Sanskrit and the English numerals are demoted to a CHECK. **Ask which side is
  complete before deciding which side to cut at**; it is a measurement, not a habit. Four things it
  settled:
  · **MEASURE THE DAMAGE BEFORE CHOOSING A STRATEGY.** 702 Sanskrit numerals against 694 English ones,
    and the eight are not missing verses: four are a dropped closing parenthesis, so the marker reads
    `(42` where the sequence wants `(42)`, and four carry no numeral at all. In every one the
    translation itself is present and complete. Cut at the Sanskrit, 696 of 701 printed English
    numerals then agree with the place it puts them.
  · **A NUMERAL PRINTED ONE AHEAD IS NOT AN OFF-BY-ONE IN THE EXTRACTOR, and the way to tell is the
    re-sync.** The seventeenth discourse prints …17, 18, **20, 20**, 21… against a clean Sanskrit 1–28.
    Had the cut been wrong, every verse from 19 on would have disagreed; instead the two columns
    re-agree at 21 and stay agreed. So it is the 1922 printing that skips a number. Measured on the
    source page rather than inferred from the warning. Two such verses exist (17.19, 18.14) and their
    stray numerals are dropped, since this reader strips the printed numeral from all 701 verses anyway
    and leaving them would set a figure beside a verse contradicting the number Folio shows.
  · **CUT THE ORIGINAL AS A STREAM, NOT BLOCK BY BLOCK** — the Song of Roland's rule again, met from
    the other direction. A verse's Devanagari does not always sit in ONE element: where the scan's page
    breaks mid-verse the transcription opens a fresh one, so the second discourse alone holds 76 blocks
    for 72 verses, four of them carrying no numeral. Reading a block as a verse appends the opening of
    the NEXT verse to the one before it, and **it is invisible to every count** — the verse total is
    right, the two columns pair, the numbering is a clean 1–N, nothing throws. It shipped that way for
    an hour and was found by LOOKING AT THE RENDERED PAGE. The numeral closes a verse; the element does
    not.
  · **THE COLOPHON IS WHY THE NUMBERING IS FORWARD-ONLY.** Each discourse ends with the traditional
    closing formula, and the eighteenth's is numbered ॥ १८ ॥ — the CHAPTER's number, standing after
    verse 78. Read as a verse it would overwrite the real eighteenth. Measured: the only numeral in the
    book that does not move the sequence on. That formula also **names each discourse in the edition's
    own English** ("…the first discourse, entitled: THE DESPONDENCY OF ARJUNA"), so `extractShloka`
    reads all eighteen titles off the text — the second book to do so after Gilgamesh — and the
    capitals are kept for Aesop's reason. One is misspelt on the page and is kept as printed, recorded
    in the entry so it cannot later be read as an import fault.
  **THE PAIRING UNIT NEED NOT BE THE UNIT THE BOOK IS DIVIDED INTO** (`layout: "fitts"` →
  `extractFitt` / `fittBody` / `markFittLines` / `fittHtml` / `FITT_MARK`; Aug 2026, adding Beowulf —
  the twenty-fourth book, and the tenth layout). Both columns are the ordinary wiki walk, one page per
  chapter; what is new is a level BELOW the chapter. Every earlier book pairs on the unit its editions
  divide into — a letter, a chapter, a Stephanus page, a laisse, a verse. Beowulf's editions divide into
  fitts, but a fitt is 50–140 lines, so pairing there would set one whole column-page against another
  and the facing page would be useless. What both editions state far more finely is the LINE, printed in
  the margin every fifth line, and a line number is also how any passage of Beowulf is cited in any
  language. So the fitt is the CHAPTER and the printed line is the SECTION. **Ask what the two editions
  state IN COMMON, not what they are cut into.** Five things it settled:
  · **MEASURE BOTH COLUMNS END TO END BEFORE CHOOSING THE KEY.** 636 markers a side over an identical
    range, no duplicate either way, 40 of 42 chapters pairing on every line number. That is what makes
    the two exceptions below statements about the editions rather than suspicions about the extractor.
  · **A MISPRINTED NUMERAL IS TOLD FROM A BAD CUT BY THE RE-SYNC** — the Bhagavad Gita's rule on a
    second book. Six numerals across the two editions break a run that is otherwise a clean +5 and the
    very next marker is correct again; a wrong cut would have disagreed on every marker after the first
    instead of one. Repaired forward-only and each named on every run, as the Song of Roland's two are.
  · **THE SAME CLASS CAN MEAN TWO THINGS.** Wyatt marks his line numbers and his FOLIO references with
    the same `wst-pline` class, differing only in which margin they float to, so a class-only test reads
    "Fol. 175a." as a section number. `FITT_MARK` is anchored on digits and the folio marks are dropped
    afterwards. And the reverse: **one page in 85 uses a different template altogether** — Wyatt's
    prelude is set with `ppoem`, whose numbers are `ws-poem-versenum`, so a reader written for the other
    84 finds that chapter unnumbered and silently unpairable. Both shapes are matched in one sweep.
  · **DROPPING A HEADING CAN DROP A FOOTNOTE MARKER.** Each fitt opens on its own numeral, which
    duplicates the chapter tab and so goes — but Gummere's XXXI carries a footnote ON that numeral and
    the Old English title carries another, so the markers are carried down to the line below rather than
    deleted with the line. Otherwise the note stays in the list with no sentence opening it, which is
    the mirror of the dead marker the apparatus already refuses to draw.
  · **AN ORIGINAL MAY HAVE TO BE FOLDED TO MATCH THE TRANSLATION** (`foldInto`). Wyatt divides where the
    manuscript does and brackets a section [XXIX] that Gummere runs on inside his XXVIII; folding the
    two into one chapter is what keeps the columns dividing alike, the alternative being a chapter tab
    with an original and no translation.
  **A BOOK MAY BE NO MARKUP AT ALL, and then the structure is BUILT rather than read**
  (`layout: "journey"` → `extractJourney`, plus a per-book `runningHead`; Aug 2026, adding Journey to
  the West — the thirty-fourth book, and the eleventh layout). Every earlier reader is handed
  decisions somebody has already made: a wiki page whose paragraphs are `<p>`, a TEI file whose lines
  are `<l>`. Richard's translation exists in exactly one transcription anywhere — the Internet
  Archive's OCR of the Cornell copy — and that is a plain text file. **So this is the first extractor
  here that ESCAPES its input rather than stripping tags out of it**: it is given prose and puts tags
  in, so an ampersand or an angle bracket in the scan is content and becomes markup by accident if
  it is not escaped. Five things it settled:
  · **A RUNNING HEAD IS MATCHED ON SHAPE, NEVER ON WORDING.** The OCR spells this book's own title
    differently on almost every page, so a rule that knew the words would drop some and leave the
    rest standing mid-sentence; what does not vary is a short mostly-capital line with a page number
    at one end. 250 go that way and all 250 were read to confirm it.
  · **…AND LIFTING ONE OUT LEAVES A HOLE WHERE IT STOOD.** A blank line is what separates blocks, so
    a sentence running across a page arrives as two paragraphs broken at the word the page turned on
    — 359 of them, rejoined on the Analects' test and only on it (the first must end on no sentence
    punctuation AND the second open lower-case), which is narrow enough that no real paragraph can be
    swallowed.
  · **A HEAD THE OCR SPLIT IN TWO NEEDS A DIFFERENT RULE FROM ONE IT MERELY MISSPELLED**, and this is
    where the shape rule runs out: two heads arrive as two lines each, so neither half carries the
    shape at all. Caught as a BLOCK instead, on a `runningHead` pattern the book declares for itself
    exactly as `dropHeads` is declared per book — matching only a block that is WHOLLY the running
    title, which no chapter of a novel is — and counted, so a rule that starts eating text cannot do
    it quietly.
  · **A COUNT THAT MOVES IS HOW AN OCR SHAPE GETS FOUND.** The mark Richard prints on the chapters he
    condensed is mangled twenty-two ways, and it is bracketed at BOTH ends, so the closing "]" is
    read as "J" a third of the time and the opening "[" as "f" once. The count is printed on every
    run, and every widening of the matcher was prompted by that number being wrong — 85, then 87,
    then 88, then 89. Nothing else would have shown it: a mark not recognised is simply a chapter
    filed under the wrong description.
  · **A CONTENTS PAGE IS NOT ALWAYS THE BETTER READING**, which is worth knowing because the opposite
    is usually true. This edition heads its chapters in capitals and lists them in title case, so the
    case looked recoverable — and the contents agrees with the body on only 53 of the 100, the
    disagreements being its own OCR. The body headings ship, capitals and all, which is Aesop's
    outcome reached by measurement rather than by assumption.
  **AND `originalChapter` GAINED THE TWO GATES `cleanBody` ALREADY HAD** (`O.body === "plain"`,
  `O.verse === "dl"`), plus a balanced drop of that wiki's `headerContainer`, for the first original
  typed onto a wiki rather than transcluded from a scan. All three are gated per book for the reason
  the English-side gates are, and the change was proved inert on the shipped Prince byte-for-byte.

  **BOTH COLUMNS MAY BE PLAIN TEXT, AND THEN THEY FAIL IN OPPOSITE DIRECTIONS** (`layout: "chaucer"` →
  `extractChaucer`, and on the original side `source: "text"` + `layout: "skeat"` → `extractSkeat`;
  Aug 2026, adding The Canterbury Tales — the thirty-fifth book, the twelfth and thirteenth layouts,
  and the first pair of extractors written for one book). The rule that shipped with `journey` was
  that a text with no markup has to have its structure BUILT and its content ESCAPED; this is that
  rule on two texts at once, and the useful half is that the two difficulties are opposites. A
  MACHINE READING of a printed page has no marks at all, so the page furniture must be recognised on
  its SHAPE and the holes it leaves closed afterwards. A PROOFREAD TRANSCRIPTION OF A CRITICAL
  EDITION has the opposite problem: it is exact, and most of what it exactly carries is apparatus —
  variant readings, marginal summaries, marginal line numbers — none of which is the poem.
  Six things they settled, and every one is a rule about not guessing:
  · **AN APPARATUS BLOCK AND A PARAGRAPH OF VERSE OPEN AT THE SAME INDENTATION**, so the test cannot
    be indentation. Skeat's variant readings sit four spaces in where the verse sits two — and a
    verse paragraph also opens at four, so a rule written on the indent alone deletes a fifth of the
    poem. A block is apparatus only when its FIRST line also carries an opener (a line number, a
    capitalised label, an italic editorial word), and **every four-indent block the test does NOT
    take is counted and reported** — which is how `QUOTATION;`, `TITLE.` and `HEADING (` were found,
    each having leaked a paragraph of manuscript sigla into the middle of the verse.
  · **A PAGE MARKER MAY SHARE A LINE WITH A RUBRIC**, so it is BLANKED rather than dropped with its
    line. Exactly one in the volume does — the last, standing in front of the rubric that opens
    Chaucer's retraction — and dropping the line takes the retraction's own title with it.
  · **A MARGINAL-SUMMARY STRIP MUST BE ANCHORED TO A NON-SPACE.** The gloss Skeat prints in the
    margin is set between `=` marks at the end of a verse line, and the same transcription sets a
    RUBRIC between the same marks on a line of ITS own — so "two or more spaces, then `=…=`, then
    end of line" reads a rubric's own indentation as a margin and deletes it whole. 68 rubrics went
    across 21 chapters, and the only symptom is an empty paragraph where a heading was.
  · **A RUNNING-HEAD SWEEP ON SHAPE WILL EVENTUALLY EAT A REAL HEADING**, so the book declares its
    exceptions (`keepHead`) exactly as it declares `dropHeads`, and **every distinct line the sweep
    removes is printed on the run**. Here it is one: Chaucer's envoy at the end of the Clerk's Tale
    is set in the same capitals as the running heads and the plate captions around it.
  · **VERSE DETECTION WAS TRIED AND REJECTED**, which is the one to remember before writing the
    obvious rule. The editors versify a few short lyrics and the scan sets each line as its own
    block, so a run of short blocks looks exactly like a stanza — but the same scan fragments PROSE
    at the page edges, and the rule marked five prose passages as verse against seven real ones.
    A blockquote over prose tells the reader something untrue about the text where a short paragraph
    over verse merely looks plain, so every block is a paragraph and the lyrics read as short ones.
  · **AN APPARATUS SWEEP IS NOT FINISHED WHEN THE APPARATUS RULE IS, and the way to find out is to
    sweep the SHIPPED file for what the rule was written to remove.** The four-indent rule takes
    1,246 blocks of variant readings in one pass and reads as complete; five more shapes of the same
    editor's furniture were still standing, and every one of them ships as Chaucer without throwing,
    shortening a tale or disturbing the pairing. The lesson is in how each was then fixed: **write
    the rule from an inventory of the whole book, never from the example that prompted it.** The
    margin looked like `[T. 14772.` and wears three costumes (a Tyrwhitt line number, `[T. _om._` for
    a line he omits, and one `[See p. 256.`) — 39 lines in the poem end in a bracketed margin and a
    rule anchored on the first shape leaves 19 standing. The block-level notes looked like a Tyrwhitt
    reference beside a page number, and the test that actually separates them is **the page reference
    alone**: ten blocks in the poem carry one, nine are notes and the tenth is a real stanza of the
    Monk's Tale whose MARGIN carries one — which is why the margin rules run per line, before the
    blocks are built, and would be worth nothing after. And two notes carry no page reference at all,
    opening on `***` in the apparatus band, where they belong to the apparatus rule rather than to
    this one. Every removal is counted and reported, per the standing rule that a rule which starts
    eating text cannot do it quietly.

  **A SOURCE MAY PASS EVERY STRUCTURAL CHECK AND STILL BE THE WRONG ONE** (`layout: "quixote"` →
  `extractQuixote`; Aug 2026, adding Don Quixote — the fortieth book, and the sixteenth layout). The
  third book on the plain-text path after Journey to the West and the Canterbury Tales, and the only
  one that did not have to be: Wikisource carries Ormsby's translation complete, one page per
  chapter, cleanly typed, needing nothing but `body: "plain"` and `dropHeadings`. That version was
  built, fetched, swept and browser-checked, and was discarded because the check found "thirty forty
  windmills that there are on plain". See the `don-quixote` entry in the File map for the whole of
  it — the sixty dropped words, the four ways the alignment lied before it told the truth, the verse
  measurement that reversed the last argument for the wiki, and the repair deliberately NOT made.
  What the extractor itself is worth remembering for is small by comparison: **a plain text's
  furniture must be peeled LINE BY LINE, not sliced to the first blank line** (the chapter titles
  here run one to three lines and a slice generous enough for the longest ate the opening of the
  shortest chapters); **an edition may set no heading where a PART ends**, so Gutenberg's chapter 52
  span carries Part II's dedication and preface, 1,992 words of front matter cut at a bare
  `Volume II` line, and the epitaphs of the Academicians come BEFORE it and are the real end of
  Part I; and **a short-lined block is not always verse** — a heading is short-lined too, so a block
  that is WHOLLY CAPITAL is kept as a paragraph and every one is counted and printed, since a rule
  that started eating headings must not do it quietly.

  **AN EDITION MAY STATE ONE LEVEL OF CITATION AND NOTHING ELSE AT ALL** (`layout: "satyricon"` →
  `extractSatyricon` / `satyriconSection` / `cutAcrossSections` / `closeQuotesAt` / `balancedSpan` /
  `betaGreek`; Aug 2026, adding the Satyricon — the forty-first book, and the seventeenth layout).
  The fifth TEI reader. Every earlier one takes its numbers from a `<div>` or from a milestone
  standing inside a division; this edition has **zero `<div>`, zero `<head>` and 141 section
  milestones**, and says so in its own header (`<refState unit="section"/>`, one level). So the
  section is the chapter and the row at once, and no `bk-n` marker is written — see the `satyricon`
  entry in the File map for why that pairs deterministically rather than by luck. Five things it
  settled, and three are about not trusting a tag pair:
  · **MATCH BALANCED, ALWAYS.** `<quote>` nests inside `<l>`, `<note>` nests once and `<p>` sixteen
    times, and a non-greedy pair reported ten of 607 verse lines as standing outside any block when
    none does. Third instance of this fault in the file after the Prose Edda's `<dl>`.
  · **CLOSE AND REOPEN AT EVERY BOUNDARY THE TEXT IS CUT AT** — a section mark, a paragraph, and a
    display quotation lifted out of the flow. The Bellum Civile is one quotation with five section
    milestones inside it; an inline quotation may WRAP a block (a speech quoting a poem); and **the
    edition marks a quotation two ways**, so the walk tracks `<quote>` and `<q>` and closes whichever
    is open. Every one of those is invisible except by counting a tag against its closer over the
    SHIPPED file.
  · **CUT PARAGRAPHS WITH SENTINELS, NOT WITH A `<p>` WALK.** 92% of the Latin's text is inside a
    `<p>` and 8% is not, so a `<p>`-anchored reader loses a twelfth of the column in silence — the
    Art of War's `wrapBareRuns` fault in a TEI file — and replacing every `<p>` tag with one sentinel
    survives the sixteen nested ones for free, where a paired match would not.
  · **A LENGTH RATIO CANNOT SEE AN UNTRANSLATED PASSAGE**, because untranslated text is still text.
    Word overlap between the two columns of the same section can: a real translation shares only
    proper names. That is what found the ten sections this Loeb left in Latin.
  · **AND BETA CODE IS DECODED, NOT REPAIRED** — see `betaGreek`, which sorts the combining marks
    (Unicode never reorders two of the same canonical class, so `oi/)nw|` composes to nothing) and
    REFUSES any string whose marks will not compose, leaving the ASCII rather than inventing a Greek
    letter the language has not got.

  **A TRANSLATION MAY BE SHORT OF ITS ORIGINAL AND STILL PAIR WITH IT, IF IT NUMBERED AROUND THE
  GAPS** (`layout: "kanda"` → `extractRamayan` / `ramSanskrit` / `RAM_BOOKS` / `RAM_CANTOS` /
  `RAM_PARTS` / `ramAt` / `ramSarga`; Aug 2026, adding the Ramayana — the forty-second book, and the
  eighteenth layout). The sixth TEI reader and **the first whose file is not Perseus's**: Project
  Gutenberg's TEI of Griffith, in which not one of the 571 `<div>`s carries a `type` or an `n` and the
  structure is nesting and `<head>` alone. What it does carry is an `<anchor id="CantoVI-CXXX"/>` at
  the head of every canto — the citation, machine-readable — so the divisions are ignored and the poem
  is cut at the anchors, which are then CHECKED against the numeral each `<head>` prints beside them.
  Six things it settled, and the first is the one to carry furthest:
  · **A TRANSLATOR'S OWN GAPS ARE EVIDENCE ABOUT HIS NUMBERING.** Griffith ships 493 cantos of 645, so
    the question is whether his canto 60 is the sixtieth canto he wrote or the sixtieth sarga — and
    pairing on the wrong answer sets passage beside unrelated passage with both columns complete and
    every count healthy. A man numbering his own cantos produces an unbroken 1..N; Griffith's Book VI
    runs 1..130 with twenty-nine numbers missing. **Ask whether the numbering has holes in it before
    asking what the numbers mean.**
  · **A DIFFERENCE IN THE TOTALS IS NOT EVIDENCE OF A DIFFERENCE IN THE DIVISION.** Three books
    disagree with the Sanskrit on their totals and fitting a shift to each is right twice and wrong
    once — Book V's 66-against-68 is the translator STOPPING EARLY, and a shift there displaces the
    whole tail of the book. Only reading the passages showed it.
  · **CORRELATE A QUANTITY BOTH EDITIONS STATE ABOUT THE SAME UNIT, NOT THE VOCABULARY THEY SHARE.**
    A proper-name profile is the obvious instrument and is nearly useless on a poem whose cast recurs
    in every canto — it scored offset 0 best in 10 of 23 sampled cantos of one book, which reads as
    drift and is noise. The Sanskrit's verse count against the translation's line count settles it in
    one pass, r = 0.63–0.71 at offset 0 against 0.40 at best anywhere else.
  · **A CHANGEPOINT IS FOUND BY LENGTH AND CONFIRMED BY EPISODE, and neither alone is enough.** The
    length fit is decisive where the translation is dense (a log-ratio sd of 0.279 → 0.062) and
    useless where it is full of omissions — in the war book it put the boundary eleven cantos wrong,
    and eight unmistakable episodes put it right. See `RAM_BOOKS` for the passages each shift rests on.
  · **A CANTO WITH NO SARGA IS SKIPPED, NOT GIVEN THE ONE NEXT DOOR.** Three of the 493 are the
    translator's own extra divisions; they draw with an empty cell, which is the shelf's ordinary way
    of showing that two editions disagree, and filling them would invent a division neither prints.
  · **AND THE UNTRANSLATED SEVENTH BOOK IS NOT SHELVED AS 111 TABS OF DEVANAGARI**, though the
    Sanskrit for all of it is transcribed and complete — Beowulf's rule, that a chapter tab with an
    original and no translation is worse than not having it. `count` 493 against `total` 645, and the
    book's own front matter says at length what is absent and why.
  On the original side `ramSanskrit` met **four transcription shapes on one wiki** — `div.poem`,
  `div.verse` round a `<pre>`, a proofread `ws-poem`, and the verse typed into the page as bare `<p>`
  — and threw on the first page of each rather than returning a short sarga, which is the failure
  shape to want. The bare-`<p>` fallback is the narrowest of the four because those pages close with a
  स्रोतः section crediting the audio reciters: the page is cut at its first heading, the navigation
  tables go, and only a paragraph carrying a daṇḍa is taken.

  **A PRINTED BOOK'S OWN SECTION MARKS, AND NOTHING ABOVE THEM** (`layout: "ptahhotep"` →
  `extractPtahhotep` / `PTAH_KEYS`; Aug 2026, adding the Maxims of Ptahhotep — the forty-third book,
  and the nineteenth layout). The FOURTH book from Project Gutenberg and the first from its HTML
  rather than its plain text or its TEI, **which is the easiest of the three and is worth saying so
  nobody reaches past it**: a transcriber has already marked up the paragraphs, anchored the
  footnotes and tagged the page numbers, so this is the wiki path's problem and not the plain-text
  path's — `stripTags` does the work. Five things it settled, and every one is about the FURNITURE
  rather than the text:
  · **THE CHAPTER IS FOUND BY ITS ANCHOR AND NEVER BY ITS HEADING.** This volume holds three works
    and an introduction, and the introduction's own heading is the WORDS of this work's title — so
    slicing on the heading text takes the essay ABOUT the poem instead of the poem, silently and at
    the right sort of length. Gutenberg anchors each chapter (`id="chap02"`), which cannot be
    ambiguous; assert on the TEXT at both ends as well, which is what `test-library.js` does.
  · **A PAGE NUMBER SURVIVES THE TAG STRIP AS PROSE.** The transcription marks each printed page as
    `<span class="pagenum">{42}</span>`, and `stripTags` unwraps a span it does not recognise and
    KEEPS the words — so left alone a section reads "the words of them that hearken {42} to the
    counsel of the men of old time". Removed with their braces, and counted. This is the Rigveda's
    commentary rule at small scale: **a leak makes a chapter LONGER, so no count of chapters or of
    sections can see it** and the shipped file has to be swept for it.
  · **A MARKER MUST CARRY THE NOTE IT POINTS AT.** The apparatus is numbered 1..N across the WHOLE
    work and each chapter keeps only the notes its own markers cite, renumbered from 1 — so the
    printed number is written into `data-fn` and the reading-order fallback is never relied on. It is
    the Seneca rule on a printed page rather than a wiki one.
  · **AND THE WORK'S OWN TITLE LINE STANDS BEFORE THE FIRST MARK**, unnumbered — the incipit naming
    the vizier and his king. It is kept and given to the section after it, which is where the printed
    page puts it; exactly one such block exists, counted, and more than one is reported.
  · **A TAB MUST NOT REPEAT THE WORD `chapterWord` ALREADY PRINTS.** See the `ptahhotep` entry in the
    File map for the two-numbers-under-one-word fault that reading the page turned up, and for why
    the tab carries the translator's own "§ 32" instead.


  **A PAIRING WITH NO PRINTED CITATION TO PAIR ON** (`layout: "boethius"` → `extractBoethius` /
  `boethiusLatin` / `boeGreek` / `boePoem` / `BOE_BOOKS` / `BOE_LETTERS`; Aug 2026, adding The
  Consolation of Philosophy — the forty-fifth book, and the twentieth layout). The FIFTH book from
  Project Gutenberg and the second from its HTML, which the Ptahhotep entry above says is the
  easiest of the three paths. Two extractors for one book, as the Canterbury Tales needed, and for
  the opposite reason: not two kinds of damage but one file per column with nothing wrong with
  either. Six things it settled:
  · **ASK WHETHER THE NUMBER AN EDITION PRINTS IS UNIQUE INSIDE THE CHAPTER.** Every earlier book's
    sort key is a figure that occurs once — a letter, a chapter, a Bekker page, a laisse, a verse.
    Here the numeral IX. occurs twice in every book on each side, once over a poem and once over a
    prose chapter, and neither edition prints the compound citation anywhere; so the marker carries
    what each edition prints and the SORT KEY is the section's position in its book. That is safe
    only because it is arithmetic: both files were measured end to end first, and each book's
    sections agree in number, in order and in alternation, 13/16/24/14/11 a side, with only the first
    book opening on a poem.
  · **AND THEN ASK WHAT ELSE IN THE EDITION NAMES ITS OWN SECTIONS.** James heads a poem "SONG IV."
    and a prose chapter "IV.", so a marker taken from the headings alone would print a bare figure
    over half the book — but he writes summaries at the head of each book, and footnotes inside it,
    in citations: *CH. I. Philosophy appears to Boethius*, *see also below, ch. iii.* A summary, an
    index and a cross-reference are all places an editor writes down the form he cites his own book
    by, and taking it from there is transcription rather than composition.
  · **A LEADING UNNUMBERED BLOCK IS NOT ALWAYS A SALUTATION**, and `bookRows`' fold is written for
    one. See the `boethius-consolation` entry in the File map for why the book summaries are
    numbered 0 instead, and for what a folded quarter-page of English facing a Latin poem tells a
    reader that is not true.
  · **A KEPT HEADING MAY CARRY A FOOTNOTE MARKER TOO.** `dropFittHead`'s rule has always been about
    a heading that is DROPPED; three of this edition's nineteen notes hang off a section title that
    is kept, and flattening the heading to text before the anchors come out of it leaves the string
    "[I]" inside the title with its note in a list nothing points at. **And two more hang off a book
    summary, outside every section** — so the note lists are harvested from the whole book rather
    than section by section, which is the difference between finding nineteen and finding fourteen.
  · **A POEM PRINTED ACROSS A PAGE BREAK OPENS A FRESH BLOCK IN BOTH COLUMNS**, three times in the
    English and six in the Latin, and each must be rejoined — the Gita's stream rule, and here a
    stanza left standing apart from its own poem reads as an extra one, on a page whose subject is
    the alternation of prose and verse.
  · **AND A TRANSLITERATION IS DECODED ONLY WHERE IT IS AN ENCODING.** `[Greek: PI]` names a letter
    and is decoded; `[Greek: theoraetikae]` is a lossy romanisation and is left exactly as printed
    and counted. The Satyricon's `betaGreek` judgement, and the same refusal: never compose a letter
    the evidence does not carry.

  **TWO COLUMNS FROM TWO DIFFERENT KINDS OF SOURCE** (`layout: "bede"` → `extractBede` /
  `bedeChapter` / `bedeInline` / `bedeText`, and on the original side `layout: "bedeLatin"` →
  `bedeLatin`, with `BEDE_CHAPTERS` / `BEDE_ROMAN` / `BEDE_LATIN_BOOK`; Aug 2026, adding the
  Ecclesiastical History of the English People — the forty-seventh book, and the twenty-first
  layout). The SIXTH book from Project Gutenberg and the third from its HTML. Two readers for one
  book, as the Canterbury Tales and the Consolation needed — here because the columns come from
  different kinds of source, which is Thucydides' position with the sides swapped. Five things it
  settled, and the first two are about not trusting what a file offers you:
  · **COUNT WHAT A MACHINE-READABLE IDENTIFIER ACTUALLY COVERS BEFORE PREFERRING IT TO A HEADING.**
    The Ptahhotep reader's rule is to find a chapter by its anchor and never by its heading; this
    file's anchors are generated from the INDEX's cross-references, so they cover 117 of the 140
    chapters and only one of the five books. The headings are complete on both sides, checked, so the
    number is read off the heading and CHECKED against the count the edition states.
  · **AN INVENTORY TAKEN OVER THE FILE IS NOT AN INVENTORY OF THE BOOK.** The index uses the same
    `tei-lg`/`tei-l` markup as the verse, so a sweep of the whole file reports 1,851 line groups and
    3,086 lines of verse in a prose history; inside the five books there is exactly one, of one line.
    Take the inventory over the divisions actually being imported.
  · **A KEPT HEADING MAY CARRY A FOOTNOTE MARKER** — the Consolation's finding on a title that stays
    rather than one that is dropped, and it bites on four of 141 here. Flattened to text the marker
    becomes a bare figure inside the chapter title while its note sits in the fold with nothing
    pointing at it, and only an every-note-is-referenced assertion can see it.
  · **A MARK MAY WEAR A DIFFERENT COSTUME IN EACH BOOK OF ONE WORK.** The Latin sets its chapter
    numbers as `<h3>` headings in Liber Primus and as a bare `[N]` opening a paragraph in the other
    four, so both are converted BEFORE the tags come off — after `stripTags` a heading is a bare
    figure indistinguishable from a number in the prose. **And the rule is written from an inventory
    of all 106 bracketed marks rather than from the three that failed**: 69 open `<p><br/>`, 23 open
    `<p>`, 3 carry an empty anchor span, and against the first two shapes three chapters fold
    silently into their neighbours.
  · **AND PAGE FURNITURE IS PEELED IN A LOOP, NOT MATCHED ONCE.** One page of the Latin carries a
    stale chapter index — Book I's numbers on Book II's page — outside the wiki's own `ws-noexport`
    wrapper and BEFORE the running head, so a rule anchored to the start fires on whichever comes
    first and leaves the rest standing. The index is recognised by its shape (a paragraph of nothing
    but figures and dashes) rather than by its wording, and every removal is counted.

  **ONE BOOK PRINTED IN TWO FILES, AND AN APPARATUS TWICE THE SIZE OF THE TEXT** (`layout: "polo"` →
  `extractPolo` / `poloChapter` / `poloNotes` / `poloNoteRegion` / `poloSplice` / `poloVerse` /
  `poloSpan` / `poloInline` / `POLO_BOOKS` / `POLO_PARTS` / `poloAt`; Aug 2026, adding the Travels of
  Marco Polo — the forty-eighth book, and the twenty-second layout). The SEVENTH book from Project
  Gutenberg and the fourth from its HTML. The entry takes `urls: [...]` rather than `url`, and the
  branch caches each volume as `en-vol<N>.html` and reads them as one. Six things it settled:
  · **AN OFFSET MEASURED IN ONE LANGUAGE IS NOT AN OFFSET IN ANOTHER.** Boundaries probed in Python
    and carried into JavaScript as numbers all land short, JS counting UTF-16 code units where Python
    counts code points — three sweeps, three different chapter totals, nothing thrown. Search for the
    boundary in the language that will do the extracting and write no offset down.
  · **A COUNT TAKEN PER FILE IS A COUNT OF HALF A BOOK.** The chapters run continuously across the
    join and Book Second is split over it, so the book count, the chapter runs and the note numbering
    are all checked over both volumes together.
  · **THE NOTES ARE FOUND BY THEIR OWN LABEL — NEVER BY THE RULE ABOVE THEM, AND NEVER BY THE BOX
    ROUND THEM.** Five chapters print no rule at all and one spells it `class="r40 clear"`; the rule
    was then written on the blockquote, which is structural where a rule is decoration, and ONE
    chapter in 235 sets its notes as bare paragraphs with no box — so a page and a half of
    commentary ran on into the author's own prose, complete, well-formed and wrong. **Anchor on the
    thing the unit carries BY DEFINITION** (a Note has a label) and let the region open at whichever
    block encloses it.
  · **A CONTAINER MAY CARRY ATTRIBUTES AND MAY NEST**, which is the same lesson one element down:
    `<div class="footnote" lang="fr">` costs a bare-tag pattern 13 of 790 footnotes, and 22 that
    hold a plate or a stanza are truncated at their first inner block by a non-greedy closer. Loose
    on the opener, BALANCED on the closer, always.
  · **A NOTE INSIDE A NOTE IS SPLICED, NOT LISTED** — the Art of War's rule, at 266 of 295 rather
    than 20, and here the measurement is what tells the two tiers apart: only a dozen of the
    footnotes are cited on the author's own prose.
  · **AND A NOTE HUNG ON A CHAPTER'S TITLE IS CARRIED DOWN TO THE CHAPTER'S FIRST BLOCK**, in both
    tiers. The title is the TAB here, so splicing gives a 200-character tab and dropping loses a note
    about the whole chapter; three of the four were found by the every-note-is-referenced assertion
    and by nothing else. `dropFittHead`'s rule in a sixth edition.

  **A TITLE THAT IS ONLY ON THE CHAPTER'S OWN PAGE — AND THAT IS A HOOK, NOT A LAYOUT**
  (`head: "sankuo"` → `sanKuoHead` / `sanKuoRoman` / `SANKUO`; Aug 2026, adding Romance of the Three
  Kingdoms — the forty-fourth book). Worth reading for what it is NOT: the book goes through the
  ordinary wiki walk and `cleanBody` like every other proofread transcription here, so it took no
  layout, no new extractor and not one line of change to any shared reader. What it took is a single
  gated line in the fetch loop, running on the RAW page before the notes are gathered — because by
  the time `cleanBody` has finished, every centred div is a blockquote and the class the hook keys on
  is gone. **Reach for a hook before a layout**: three of the last four books grew a whole reader for
  a difficulty this size. Four things it settled:
  · **THE TITLE MUST BE READ BEFORE ITS BLOCK CAN BE DROPPED**, which is why `dropHeads` cannot do
    this alone. That option matches a leading block against a pattern the book declares — exactly
    right for "CHAPTER IX." and impossible for a title, whose whole text differs on every page, since
    a pattern loose enough to match all 120 would eat prose. Here the second block is removed because
    it has just been READ rather than guessed at.
  · **AND IT MUST HANDLE BOTH ARRANGEMENTS OF THE HEAD** — see the `three-kingdoms` entry in the File
    map for the two chapters of a hundred and twenty that put the number and the title inside one
    centred block instead of two, and for the printer's own hundred-less-n numerals, which were
    inventoried over the whole book from its contents pages before the check was written.
  · **`stripWikiCSS` RUNS BEFORE THE TAGS DO**, for the third time in this file: a template's inline
    stylesheet sits inside the very element being read, so dropping tags first leaves the CSS text
    standing in the middle of the title.
  · **AND THE COUNTS ARE PRINTED ON EVERY RUN** — how many chapters gave up a title, how many wore the
    odd numerals, how many boundary marks went. A rule that quietly stops firing looks exactly like a
    rule that had nothing to do.
  On the ORIGINAL side it needed no new reader either: `originalChapter`'s `body: "plain"` gate grew
  drops for the wiki's licence banner and its `noprint` divs and an unwrap for a `div class="prose"`
  that appears on some chapters and not others — all three provably inert on the one original already
  on that path, measured rather than argued (`ws-header`, `licenseContainer` and `div.prose` occur
  zero times on Journey to the West's pages) — plus a per-book **`dropTables`**, which is a statement
  about the SOURCE rather than about the markup and which reports any table it removes that was
  carrying prose rather than links.

  **THE CHAPTER MAY BE THE SMALLEST UNIT OF THE WORK, A THOUSAND TIMES OVER** (`layout: "sukta"` →
  `extractSukta` / `suktaBody` / `suktaLines` / `suktaVerses` / `suktaHtml` / `suktaSanskrit` /
  `SUKTA_VERSE` / `RV_PARTS` / `rvGriffith`; Aug 2026, adding the Rigveda — the thirty-ninth book,
  and the fifteenth layout). The ordinary wiki walk, one page per chapter; what is new is that the
  chapter is a single hymn and there are 1,028 of them, with the mandala demoted to a PART. Five
  things it settled:
  · **ASK WHETHER A KNOWN RECENSION SPLIT AFFECTS THE NUMBERING, and measure it by CORRELATING VERSE
    COUNTS AT EVERY OFFSET** — Journey to the West's rule with a method attached. Mandala 8's eleven
    Valakhilya hymns are numbered in place by the Sanskrit and printed as an appendix by Griffith, so
    the two run eleven apart from 8.49 to 8.92 and forty-four apart for the appendix itself. Nothing
    else could have found it: both columns are complete, every mandala is the right length, and the
    only signal is 31-of-39 agreement at k=11 against 10-of-39 at k=0. **The correlation sweep is the
    tool to reach for whenever two editions of one work might disagree about where something sits.**
  · **WHERE FOUR TRANSCRIPTION SHAPES EXIST, FLATTEN THEM ALL TO LINES AND WRITE ONE RULE.** A
    thousand pages of plain text, four proofread transclusions and one hand-typed page do not need
    four parsers; they need one normaliser and one verse rule, or the four drift apart silently.
  · **RESOLVE THE FOOTNOTE MARKERS BEFORE FLATTENING, AND CARRY DOWN THE ONES ON A DROPPED HEAD.**
    The flatten removes every tag, so a marker not rewritten into the shelf's own form first is gone
    while its note still reaches the fold — 27 entries no sentence opens. And Griffith hangs his note
    on a hymn as a whole off its printed TITLE, which is page furniture and is discarded: Beowulf's
    `dropFittHead` rule in a fourth edition. Both faults were found by `test-library.js`'s
    every-note-is-referenced assertion and by nothing else.
  · **A COMMENTARY IN THE ORIGINAL'S OWN LANGUAGE IS DROPPED, NOT LIFTED.** The Art of War's
    commentary is Giles explaining Sun Tzu in the reader's language and belongs in the note fold;
    Sayana's bhashya is another Sanskrit text about the hymn, ten times its length, and carries two
    further copies of the verse inside it. A leak makes a hymn LONGER, so it must be swept for in the
    shipped file rather than counted.
  · **AND THE PRINTED STOP AFTER A NUMBER IS ITSELF AN INVENTORY QUESTION** — see the `rigveda` entry
    in the File map for the four costumes and for why the bare form is admitted on a tighter test.

  **AN EDITION MAY NOT PRINT ENOUGH OF ITS OWN NUMBERS TO PAIR ON, AND THEN THEY ARE COUNTED**
  (`layout: "terzine"` → `extractTerzina` / `terzinaBody` / `terzinaLines` / `terzinaHtml` /
  `terzinaDropSpans` / `TERZINA_MARK` / `TERZINA_HEAD`; Aug 2026, adding the Divine Comedy — the
  thirty-sixth book, and the fourteenth layout). The ordinary wiki walk, one page per canto; what is
  new is where the section numbers come from. Every earlier book reads them off the page. Here the
  translation prints marginal line numbers for 37 of its 100 cantos and none at all for the other 63
  — **one work in one edition, transcribed two different ways on the same wiki**, the first 37 as a
  proofread transclusion of the scan and the rest typed straight in — so there is nothing to pair on
  for two thirds of the poem. The lines themselves are explicit in both shapes, being what the `<br>`
  separates, so the number is recovered by COUNTING and the printed numerals become the CHECK, which
  is the Gita's rule with the complete side chosen by measurement. Four things it settled:
  · **THE ARITHMETIC IS WHAT MAKES COUNTING SAFE, and it has to be done before a word is imported** —
    both columns 14,233 lines and the same count in every canto, every canto 3n+1 lines, and the
    original printing exactly one numeral per tercet with none disagreeing. Without those three the
    count is a guess.
  · **A MARKER OPENS ITS ROW AND CARRIES THE NUMBER PRINTED AT THE ROW'S CLOSE.** `bookSections` cuts
    at a marker and gives everything after it to that number, so the marker stands at the head of the
    three lines it labels while reading the tercet's LAST line — which is the figure the edition sets
    in its own margin there, so 4,711 of the 4,811 labels are read rather than composed.
  · **THE HEADING TEST MUST RUN ON THE TEXT WITH ITS INLINE TAGS OFF.** The canto heading is
    italicised, so a test against the raw line reads `<i>CANTO I.</i>` and matches nothing — which
    left one extra line at the top of each transcluded canto, shifted every label in it by one, and
    made all 37 disagree with their original **while every count read healthy**. Only comparing the
    two columns' section lists showed it.
  · **AND A TRANSLATOR'S FOOTNOTE SET AS VERSE IS NOT VERSE.** Longfellow leaves eight Provençal lines
    untranslated and Englishes them under the canto, cued by an asterisk at both ends; counted as
    verse they made that one canto eight lines longer than its original. Written from an inventory of
    the whole poem — two asterisks in 14,241 lines — counted and reported, so a second cannot appear
    unnoticed.

  **A WHOLE BOOK MAY ARRIVE ON ONE PAGE, and then the chapters are CUT rather than walked**
  (`layout: "laisses"` → `extractLaisses` / `extractLaissesFr` / `laisseHtml` / `laisseNumber` /
  `dropLineNumbers`; Aug 2026, adding the Song of Roland — the seventeenth book, and the eighth
  layout). Every wiki book before it fetches a page per chapter; both columns of this one are
  transcribed whole onto a single page per language, so the fetch is one request and the 291 chapters
  are split out of it. Four things it settled, and three are about not trusting the numerals.
  · **STRIP THE WHOLE UNIT BEFORE SPLITTING IT INTO LINES, never line by line.** `stripTags` balances
    openers against closers on a stack, so a fragment holding a `<p>` whose `</p>` lives in the next
    fragment is unbalanced ON ITS OWN and the opener survives. Splitting first emitted a stray `<p>`
    in most laisses of the poem — the usual quiet shape: nothing throws, not one word is lost, every
    line is present and in order, and **only counting a tag against its closer over the shipped data
    shows it**, which is the sweep this file already prescribes after any `stripTags`-adjacent change.
  · **CUT THE ORIGINAL AT ITS OWN SEPARATOR, NOT AT ITS NUMERALS.** Bédier's presentation simply does
    not carry six of its 291 laisse numerals (188, 238, 278, 283, 287, 288), so a cut made at the
    numerals loses six laisses and shifts everything after them. What it does carry, exactly 291 times
    across its six pages, is an `<hr>` between one laisse and the next, with the Old French in the
    first margin block of each unit and Bédier's modern French in the second. Cut structurally and
    number forward-only, and **285 of the 291 printed numerals then AGREE with the position the cut
    gives them** — which is what turns six inferences from a guess into the only reading consistent
    with the other 285. The English is cut at its numerals because it carries all 291.
  · **EACH EDITION HAS EXACTLY ONE MALFORMED NUMERAL**, and the forward-only rule (the Analects') fixes
    both with a warning naming the book and both numbers: CXXXXV for 135 in the English — **verified on
    the scan image, so it is the 1919 PRINTING and not the transcription** — and CCXXXVI for 286 in the
    French, an L dropped. Recorded in the front matter rather than corrected in silence.
  · **AND ONE LINE NUMBER IS TYPED AS ORDINARY TEXT.** Both editions set their running line-count in
    templates `dropLineNumbers` removes by balanced span-matching, and exactly one line in the whole
    poem has the figure keyed straight into the verse where no span-matching can see it. The rule that
    removes it is as narrow as the evidence — a digit run at the very head of a line, a multiple of
    five (which is how often the edition numbers), inside the poem's line range — **measured over both
    cached editions before it was written: one line matches, laisse 231's 3210** — and it is reported
    when it fires, so a second cannot appear unnoticed.
  **A book whose SCAN CONTAINS LEAVES THE EDITION NEVER NUMBERED declares `dropUnnumberedPages`** (Aug 2026,
  adding the Republic — the fourth book, and the first whose volume is illustrated). Jowett's 1901 printing
  binds engraved plates into the text: a facsimile of a Venetian frontispiece before Book V, the Gemma
  Augustea cameo before Book VII, each a caption, a paragraph about the engraving and the picture itself.
  None of it is Plato, and the reader drops images anyway (no `<img>` in `ALLOWED`), so left alone they
  arrive as a heading-shaped block, a paragraph on 16th-century Venetian printing, and an orphaned caption
  standing where the book should begin. **Matching that prose by its wording would be guessing about
  somebody else's page; the scan states it instead** — Wikisource's page markers carry the edition's own
  pagination in `data-page-number`, and these leaves are labelled `Caption` and `Plate` rather than
  numbered, because the binder inserted them outside the sequence. So the rule is structural (drop a scan
  page the edition did not number, marker to marker) and needs no knowledge of what is printed on it.
  Measured over all ten books: exactly two such leaves, both in the two illustrated books, every other page
  numbered. **It fixes the running heads for free**, and that is the part worth remembering: `dropHeads`
  only strips blocks from the START of a chapter, so while the plates stood in front of them Books V and
  VII kept heads the other eight lost — a rule that did not fire, reading as a rendering fault in two
  chapters out of ten.
  **IT TOOK A SECOND BOOK WITHOUT A LINE OF NEW CODE** (Aug 2026, the Book of Rites), which is the
  argument for having made it structural: Legge closes Book II's appendix with six charts of mourning
  degrees bound in outside the pagination, so Wikisource labels each of those leaves
  `data-page-number="table"` and the Republic's rule lifts them out knowing nothing about charts.
  Measured first, as there: eight unnumbered leaves in the whole book, all in Book II, every other page
  numbered. They are worth removing rather than keeping — three of the six were never transcribed and
  arrive as Wikisource's own "A table should appear at this position in the text. See Help:Table" box,
  which the tag stripper unwraps into the middle of Legge's prose as though he had written it; the three
  that WERE transcribed are flattened by that same stripper into a column of nouns with every relation
  between them gone; and the caption of the first is unproofread OCR ("( t>y a Man /ttr hit Kmamtn and
  Kiimpomtn." for "by a Man for his Kinsmen and Kinswomen"), which is the one thing a library must not
  ship as somebody's book.
  **`prp-pages-output` CAN OCCUR MORE THAN ONCE, so its opener is stripped globally** (same batch). A
  transclusion is broken into a fresh wrapper wherever something interrupts the run of scan pages — an
  inserted plate, or the footnote apparatus at the foot — and the Republic's pages carry two. Anchored to
  position 0, only the first was dropped and every later one survived as an opener with no closer inside
  the slice, so each of the ten books ended on a **stray empty `<blockquote>`**: an indented rule under the
  last line of Plato that nothing accounts for. The usual quiet shape — nothing throws, no prose is lost,
  the chapter is the right length. **Both changes were verified byte-for-byte against the shipped Seneca
  and Meditations chapters before being made**, which is the check to run on any edit to `cleanBody`: the
  extractor is shared, and its other three callers have already been proof-read by readers.
  **A WIKI PAGE NEED NOT BE A PROOFREAD TRANSCRIPTION AT ALL, and that breaks the extractor outright**
  (Aug 2026, adding the Peloponnesian War — the fifteenth book, and the first of the five wiki books
  whose page has no scan behind it). Every earlier one is a page-by-page transcription of a scan,
  transcluded into the chapter page and wrapped by MediaWiki in `prp-pages-output`; Crawley's Thucydides
  is typed straight onto the page, so there is no wrapper, `cleanBody`'s opening slice returned -1 and it
  threw **"no body"** on a page holding a whole book. That is the loud failure, and the good one. Three
  rules were needed and **all three are GATED per book**, which is what let the shipped Symposium be
  re-run end to end and diffed **byte-for-byte, both columns**, before any of them was kept:
  · **`body: "plain"`** — fall back to the parser's own container. Deliberately NOT tried automatically
    whenever the wrapper is missing: a proofread page HAS that container too, OUTSIDE the transclusion
    wrapper, so an automatic fallback would silently widen the slice of any of the four older books the
    day Wikisource next moves its markup, taking the navigation furniture in with the text.
  · **`dropHeadings: true`** — Crawley's summary headings would become BLOCKQUOTES under the generic div
    pass (the Meditations' running-head fault again), but the sharper reason is the pairing: they fall
    BETWEEN numbered chapters, and `bookSections` attaches an unmarked block to the section already open,
    so every one would print at the FOOT of the chapter before it, pointing backwards at prose it does
    not describe. A signpost at the wrong end of the road is worse than none.
  · **`sections: "bookchapter"`** — THE FIFTH WAY an edition marks its numbers, and the first read
    entirely out of the marker's `id`. The chapter marks are `wst-verse` spans whose id is the whole
    citation (`id="2:34"`), which none of the four older rules can read: Gummere's wants a `<b>` inside
    the `<sup>`, Jowett's wants the float class, Bekker's wants a page-and-column id. Unmatched they
    survive the tag strip as loose superscript digits mid-sentence — footnote markers opening nothing —
    and the book pairs as one 146-chapter block against a Greek column stating every number it has.
    The id carries the BOOK as well, so it is CHECKED rather than merely parsed (`expect`, set per
    chapter by the caller): a page transcluding the wrong book announces itself instead of silently
    filing 146 chapters under Book 2. No `data-n` is written — these numbers are integers, and app.js
    reads the marker's own text where the attribute is absent.
  · **`sections: "shu"`** — THE SIXTH WAY, and the first whose difficulty is the WRAPPER rather than the
    markup (Aug 2026, adding the Book of Documents). Legge numbers his paragraphs, and this transcription
    writes the number two ways: as plain text at the head of a paragraph, and as an ANCHOR SPAN carrying
    the citation as its id, because the volume's contents page links into some paragraphs and not others.
    **That second form costs nothing**, which is the opposite of what it looks like: `stripTags` runs
    BEFORE the section pass, so by then the anchor is unwrapped and both forms are the same plain "N.".
    What does cost is that **MediaWiki only wraps a run of text in `<p>` where the wikitext had a blank
    line before it**, so a document whose first paragraph follows its headnote directly arrives as a bare
    run with no tag round it — the Art of War's `wrapBareRuns` trap in another edition. Measured over the
    whole book: `markLeadingSections`, anchored to `<p>`, finds 167 of the 169 numbers, and the two it
    misses are the FIRST number of two documents, each of which would ship numbered from 2 with every word
    present and nothing throwing. So the pass matches a paragraph head OR a number opening a bare run
    where a block has just closed, in ONE regex scanned in reading order — the Meditations' rule, since
    two passes leave the counter at the end of the document and the forward-only guard then declines
    everything the second finds.
  · **`dropAuxToc`** — Wikisource's own auxiliary contents block (`wst-auxtoc`), which falls INSIDE
    `prp-pages-output` on a book page whose sections have pages of their own, and which the generic div
    pass would otherwise render as two quotations reading "Sections (containing the body text)" and
    "Section 1 Section 2 Section 3". Keyed on the wiki's own class rather than on its wording, like the
    `ws-noexport` rule, removed with a BALANCED match because it nests, and gated per book so it is
    provably inert on everything already shipped.
  · **`sections: "liki"`** — THE EIGHTH WAY, and the first whose count RESTARTS INSIDE A CHAPTER (Aug
    2026, adding the Book of Rites). Every rule above numbers a chapter once, straight through, under a
    forward-only guard that reads a number going backwards as prose. Legge numbers the paragraphs of the
    Lî Kî from 1 within each Section, and within each Part where a Section has Parts, so Book I starts
    over eight times and Book IV thirteen — and under the ordinary guard everything after the first Part
    is declined, so nine tabs in ten ship carrying their opening pages' numbers alone with every later
    paragraph's prose swallowed into the one above. **The counter is therefore reset by the HEADINGS**,
    which `markLikiHeads` fences off before the generic div pass, and the headings and the numbers are
    matched in ONE sweep in reading order — the Meditations' lesson, sharper here than anywhere, since as
    two passes there is no reading order at all and the reset cannot know which numbers it precedes.
    Three more things it settled. **A HALF-TITLE AND THE FIRST HEADING ARRIVE IN THE SAME BLOCK**, so
    `dropHeads` cannot help — it keeps or drops a block whole, and none of its three shapes can match
    Book I's block at all, that one holding a nested centred div (the volume's own title page). The block
    is opened and its paragraphs sorted instead, on the test that **a half-title is wholly CAPITAL** in
    this edition and nothing else is, so a line that is neither a heading nor capital is reported and
    KEPT rather than discarded on a guess. **DROPPING A HALF-TITLE DROPS A FOOTNOTE MARKER** — Beowulf's
    `dropFittHead` rule in another edition: Legge hangs his note on the whole treatise off its TITLE, so
    nine of the ten books would have shipped with a note 1 that no sentence opens, and every marker on a
    dropped line is carried down onto the heading below, where his note on the book belongs anyway. And
    **A PARAGRAPH NUMBER NEED NOT FOLLOW A FULL STOP**: Legge runs numbered paragraphs together where the
    sense runs on, so 4 of Book I's 31 and 82 of Book IV's 198 land mid-sentence — and three of those
    follow a comma or a footnote marker whose stop the printing drops. What all of them share is that the
    figure OPENS A PRINTED LINE, which this transcription preserves, so that is the signal rather than
    the punctuation. Watch the lookahead as well: Legge italicises the aspirated consonants of his
    romanisation, so a great many paragraphs open on `<i>K</i>ung-nî` and a rule wanting a capital
    immediately meets a `<`. All 45 numbered runs are a clean 1..N afterwards, measured, no gaps and no
    duplicates — which is the check to run, since every one of these faults is silent.
  · **`glyphs`** — a per-book table of exact characters applied to the fetched page BEFORE anything is
    extracted from it, so the prose, the footnotes and the chapter titles cannot come to spell one name
    differently (Aug 2026, same book). It exists because **a transcription may write ONE PRINTED LETTER
    SEVERAL WAYS**: Legge's romanisation needs a blackletter Z that Unicode has not got, and this one
    reaches for four characters to stand in for it — Cyrillic З 139 times in the running prose, a
    mathematical bold fraktur 𝖅 98 times and 𝖟 71 times in the headings and half-titles, and a
    blackletter ℨ twice, including on the volume's own contents page. Two of the four are also outside
    the Basic Multilingual Plane, so on a device with no mathematical-alphanumerics face they are 169
    empty boxes plus two chapter tabs. All four are written the way the transcription itself writes the
    letter most often. **It is a repair, so it is narrow and declared per book**, and it asserts nothing
    about which glyph Legge set — only that whatever he set, he set one.
  **A CHAPTER MAY BE PRINTED ACROSS SEVERAL WIKI PAGES, and `page(n)` may return an ARRAY** (Aug 2026,
  same book). Every earlier wiki book is one page to one chapter. Where Legge prints a book in sections,
  Wikisource gives each section its own page and leaves the book's headnote — and at the head of a Part
  his introduction to the whole Part — on the book's page, which carries no body text at all: fetching
  only the sections drops that prose on the floor, and giving it a chapter of its own puts an empty tab
  on the bar, since one of those four pages carries a title and nothing else. The pages are cleaned in
  order and joined, and **each later page's `data-fn` is offset by the notes already gathered** — the
  Seneca lesson (a marker must carry the note it points AT) applied across a join. Returning a string
  still means what it always did, so no shipped book's config is touched, and both a wiki book and a TEI
  book were re-run and diffed **byte-for-byte** to prove it. **The "no section numbers" warning became a
  property of the CHAPTER rather than of the page at the same time**: on a multi-page chapter the
  per-page one fires on the headnote page whether or not the sections that follow are numbered, which is
  three false alarms out of four — and a warning that cries wolf is one nobody reads.
  **AND THE TWO COLUMNS MAY COME FROM DIFFERENT KINDS OF SOURCE**, which is the same book's other first.
  `fetchOriginal`'s `chaptered` branch reconciles the original against the ENGLISH, and re-read that side
  out of `en-tei.xml` — which a wiki-side book does not have, and whose `BOOK.url` is `undefined`, so it
  asked `fetchText` for undefined and died AFTER the English had already been written. It now reads the
  English back out of whichever cache the translation actually used, keeping the discipline the verse,
  drama and TEI branches share: **the pairing is checked against the files that shipped, never asserted
  from the entry.**
  **A CHAPTER MAY BE ASSEMBLED FROM HUNDREDS OF PAGES, and then the whole wiki walk changes grain**
  (Aug 2026, adding The City of God — 687 pages for 22 chapters, where the Book of Rites' four-page
  chapter was the previous high). Five rules were needed and **every one is GATED per book**, which is
  what let two shipped books be re-run and diffed byte-for-byte before any of them was kept:
  · **`dropLinkLists`** — where a work is one chapter to a page, the wiki puts a bulleted list of links
    to those pages under a Contents heading. `dropHeadings` takes the heading; the `<ul>` is bare, and
    `ul`/`li` are not in `ALLOWED`, so `stripTags` unwraps both and it arrives as one run-on paragraph
    reading "Preface Chapter 1 Chapter 2 …" where the book should begin. **The test is structural**: a
    list goes only where every item is a single link and nothing else, which is what navigation IS and
    what an author's list never is. Measured first — one such list on each of the 22 book pages and
    none at all on the 665 chapter pages.
  · **`dropLeadParas`** — `dropHeads` is anchored to a leading `<blockquote>`, because in every edition
    that needed it the running head is a centred div. This transcription centres nothing: the volume's
    half-title, the book's number and the rule under it are three plain `<p>`s, so not one of
    dropHeads' three shapes can reach them. A SEPARATE option rather than a fourth shape, deliberately
    — a fourth shape would start dropping leading paragraphs in the six books that already declare
    dropHeads, whose patterns were written knowing only a centred block could match.
  · **`dropHeadMarkers`** — **A DROPPED HEAD MAY CARRY A FOOTNOTE MARKER**, Beowulf's `dropFittHead`
    rule in a third edition: two of these books hang the editor's note on the book's own number
    ("Book V.[1]"), so dropping the line strands the note. The markers are collected as the heads are
    peeled and planted afterwards, **never left in the string behind a sentinel** — every shape here
    is anchored to position 0, so a sentinel would make the SECOND head of a run unreachable, which is
    the fault dropHeads records for its own blank-line peel.
  · **`dropBlankParas`** — this transcription closes every page with the blank line the printing sets
    under a chapter. On a one-page-per-chapter book it falls at the end and is swept; on a joined run
    it lands between every pair of chapters, and an unnumbered block rides silently onto the end of
    the chapter above it.
  · **`pageMark`** — **THE NINTH WAY an edition marks its numbers, and the first read AND CHECKED.**
    Each page carries exactly one chapter number, at its head; the page NAME states the same number.
    Composing the marker from the name would be composing an apparatus and trusting the heading would
    be trusting a wiki, so `sections: "chapterhead"` reads the heading and compares it against
    `book.expect`, which the loop sets per PAGE from `pageMark(name)` — a page renamed or a heading
    mistyped is reported instead of being filed under the chapter before it. A page returning null
    (the book's own page, a preface) is left unmarked, which is what puts it at the head of the
    chapter as its opening unnumbered block.
    **ITS NUMBER IS ARABIC IN ONE EDITION AND ROMAN IN THE OTHER** (`chapterHeadRoman`, Aug 2026,
    adding the Confessions — the second book on this path and the second by this author). Dods heads
    his chapters "Chapter 1.—…" and Pilkington heads his "Chapter I.—…", **in the same series, the
    same volume set and the same decade**, which is the thing to expect rather than to be surprised
    by: a Victorian series is edited volume by volume and its conventions are not uniform across one.
    The Roman alternative is **GATED behind a flag rather than simply added to the pattern**, so the
    City of God is inert BY CONSTRUCTION rather than by a re-run — no page of it can reach the new
    branch — which is the cheaper half of the standing discipline for editing a shared extractor, and
    the half to reach for whenever the two readings could ever collide.
  · **`sections: "articuli"`** — **THE TENTH WAY an edition marks its numbers, and the first read off
    a HEADING** (Aug 2026, adding the Summa Theologica). Every rule above reads a number out of the
    PROSE, because that is where the editions this shelf had met printed them; the Dominican Fathers'
    Summa is transcribed with its own structure as HTML headings, so the number is a heading's own
    text. It runs at the **pre-strip hook** beside `markLikiHeads` rather than with the other section
    passes at the foot of `cleanBody`: `h4` is not in `ALLOWED`, so by the time those run stripTags
    has unwrapped every heading and "Art. 3 - Whether God exists?" is a bare run of words in the
    middle of the prose. Four things it settled, and every one was found by a count moving rather
    than by reading a page. **A HEADING'S ROLE IS READ FROM ITS TEXT AND NEVER FROM ITS LEVEL** —
    the transcription sets an article's heading at `h3` on two pages and the question's own at `h4`
    on three, so the first rule (drop every `h3`, keep every `h4`) deleted real articles, taking
    their titles with them. **AND THE QUESTION'S HEADING IS RECOGNISED BY THE ARTICLE COUNT IT
    CARRIES**, not by the word "Question", which is typed a dozen ways across the 614 pages; the one
    thing every one of them carries is the "(SIX ARTICLES)" the edition prints after the title — the
    City of God's rule about looking for a marker where it actually is rather than where the regular
    cases put it. **THAT COUNT IS WHAT MAKES THE NUMBERING A MEASUREMENT RATHER THAN A REPAIR**:
    where it and the number of headings agree (592 of 614) the headings are numbered 1..N in order
    and whatever is printed on them is ignored, which absorbs every misprinted number at a stroke and
    lets the one question whose eight headings carry no numbers at all be numbered without composing
    anything; where they disagree the printed numbers are kept and the gap reported, since
    renumbering there would file prose under the wrong number. **AND A DROPPED HEADING CAN DROP A
    FOOTNOTE MARKER while a KEPT one can lose its own** — Beowulf's `dropFittHead` rule in a fourth
    edition and in both directions at once: of the book's seven notes one hangs off a question's
    heading and one off an article's, so markers are carried down off a dropped head and lifted back
    into a rebuilt one.
  · **`sections: "malory"`** — **THE ELEVENTH WAY an edition marks its numbers, and the first whose
    number and TITLE are two separate elements printed one under the other** (Aug 2026, adding Le
    Morte d'Arthur). It runs at the same **pre-strip hook** as `articuli` and `liki`, and for the
    same reason: all three of the blocks it reads are `<div>`s, and the generic div pass turns every
    one of them into a blockquote. Four things it settled.
    **THE BOOK HEADING GOES AND THE RUBRIC STAYS**, which is `dropFittHead`'s rule in both directions
    at once. "Book I" duplicates the tab the reader is standing on and appears only on the first
    chapter of each book (ten of the twenty-one, counted); Caxton's descriptive rubric is printed
    nowhere else and on a bar of eighty-eight chapters it is the only thing telling one adventure
    from the next. **Ask what ELSE is on a heading before dropping it** — the Ramayana's finding,
    arriving here as a separate element rather than as words beside the number.
    **THE NUMBER IS READ AND THEN CHECKED against the page name**, the City of God's rule, and it
    earns more here than there: 503 pages are fetched under a title built out of a volume rule and
    two Roman numerals, and a mis-numbered one would sit in the right book at the wrong place with
    every count in the run reading healthy. The BOOK numeral is checked too, through a `bookNum` set
    per chapter beside `expect`.
    **A SECOND TEMPLATE ON ONE PAGE IN 503** — see the `morte-darthur` entry in the File map. Both
    shapes are tried in order and the odd one is COUNTED, so a rule that starts firing more often, or
    stops, cannot do it quietly.
    **AND CAXTON'S PREFACE IS LEFT UNMARKED ON PURPOSE**: it is fetched as the first page of Book I,
    `pageMark` returns null for it, and it therefore arrives as the chapter's leading unnumbered
    block — where the printed book puts it, and where app.js files a headnote. Writing a "0" over it
    would be composing a citation the edition has not got; nobody cites Caxton's preface as Malory
    I.0, where an unnumbered block claims nothing at all.
  · **`dropNotes`** on a WIKI book (same batch; the Satyricon's TEI path had its own already). Every
    note on that transcription is a Wikisource contributor's rather than the edition's, and says so
    in its own text. See the `morte-darthur` entry for the argument; what matters here is that the
    flag is per book, that the MARKERS go with the notes (a marker running past the end of the list
    is deleted by `wireFootnotes` at render, which is the right behaviour and the wrong place to find
    out), and that the count is printed on every run — a transcription that starts carrying the
    edition's own notes must not be able to do it unnoticed.
  **A book's ORIGINAL language is a second half of the same entry** (`original: { lang, langName, … }`),
  written to `books/<id>.<lang>.js` with its own cache under `book-cache/<id>/<lang>/`. **It comes in THREE
  shapes, and the wiki walk — the first one written — is the worst of them**, because it is the only one that
  has to read the section numbers back out of the prose:
  · **the facing page** (`layout: "parallel"`, above) — both columns out of ONE fetch of the translation's own
    page, numbered by the editor who set them side by side. Costs no extra requests; `fetchOriginal` reads it
    back from the English side's cache.
  · **`source: "tei"`** — one TEI/CTS file fetched over plain HTTPS (`fetchText` → `teiChapters`), where the
    section numbers are STRUCTURE. **Reach for one of these two first.** Its two editorial elements are
    resolved rather than passed through: `<add>` (the editor's supplement, part of the constituted text) is
    KEPT and `<del>` (what the editor marks as spurious) is DROPPED, so what ships is exactly what the printed
    page carries; `<quote>` becomes an inline `<q>`, because these quotations sit mid-sentence and a block
    element inside a `<p>` is invalid nesting.
    **A TEI edition of VERSE takes a second reader** (`layout: "verse"` → `teiVerseBooks` / `teiVerse`,
    Aug 2026, adding Ovid): `teiChapters` walks `<p>` elements and a poem has none — every line is an
    `<l>` and the stanza breaks are milestones between them — so pointing it at the Metamorphoses returns
    fifteen empty books. Three things about that reader are worth carrying. **Strip the `<note>` elements
    BEFORE sweeping for lines**: Magnus's apparatus notes CONTAIN `<l>`s (the variant readings, the lines
    he brackets as spurious), so the ordinary order pulls the apparatus into the poem — nothing throws,
    no book is missing, the text is just longer than Ovid wrote it. **Match the book divisions
    case-insensitively**: the English file spells Book 3 `subtype="BOOK"` and every other book lowercase,
    so a case-sensitive reader returns FOURTEEN books and quietly files Book 3's ten cards inside Book 2.
    And the unit both columns pair on is the **card** — a passage of 50–60 lines labelled with the LATIN
    LINE it opens at, which is how Ovid is cited and the only figure both editions state about the same
    thing (a verse translation cannot carry line numbers one-for-one: More runs 18,113 lines against the
    Latin's 11,927).
    **A FOURTH thing, added Aug 2026 by Lucretius, and it is the Suetonius attribute-order fault on a new
    element: READ A MILESTONE'S ATTRIBUTES INDEPENDENTLY OF THEIR ORDER.** Ovid's Latin writes its card
    boundaries `<milestone n="452" unit="card"/>` and Lucretius's writes them `<milestone unit="card"
    n="1"/>`, so the old order-fixed pattern returned every card of the one and **not one card of the
    other** — measured, 213 English cards against 0 Latin. It fails the quiet way: the fetch succeeds,
    the poem is all present, the English column looks flawless, and the whole original arrives as six
    unpaired blocks because there is nothing left to pair on. `cardMarks` now reads `unit`/`subtype` and
    `n` separately, and the change was **verified byte-for-byte over Ovid's own two files** (156 and 155
    cards, identical both ways) before being kept — the extractor is shared, which is the check to run on
    any edit to it.
    **And `<del>` does not always sit inside a note.** Ovid's every `<del>` was inside an apparatus note
    and so had already gone by the time the strip ran; Lucretius's edition has **no notes at all**, so its
    116 `<del>` marks are live in the text. All 116 sit *inside* a line rather than round whole ones: 84
    lines are shortened and survive, and **30 are bracketed entire and drop out**, taking the Latin from
    7,412 lines to 7,382. Dropping them is the same judgement the Meditations' Greek makes — what ships is
    the text the edition constitutes — but here it changes the COUNT, so measure it rather than assuming
    the rule is inert.
    **A FIFTH thing, added Aug 2026 by the Aeneid: AN EDITION MAY MARK ITS CARDS TWO WAYS AT ONCE, AND
    THEN BOTH MUST BE READ IN ONE SWEEP** (`cards: "both"`). Every earlier file here picks one mechanism
    and keeps to it, and Williams's Aeneid uses both — 327 `<div subtype="card">` and 69
    `<milestone unit="card"/>` — because the choice follows where the boundary falls: a card opening
    where an English line opens gets a division, and one opening PART WAY THROUGH a line cannot, so it
    is a milestone standing inside the line at the word the card begins on. Read with the Ovid setting
    the poem is complete, nothing throws, every book pairs, and 69 passages sit against Latin that is
    not theirs. One sweep in READING ORDER, never two passes — the Meditations' rule.
    **AND A MID-LINE MARK MUST BE LIFTED TO THE LINE'S EDGE BEFORE THE BOOK IS SLICED AT IT**, which is
    the quiet half: cards are cut by slicing, so a mark inside a line cuts the `<l>` in two, and
    `teiVerse` matches a complete `<l>…</l>` pair and nothing else — so it matches NEITHER half and one
    line of verse vanishes at each of the 69. Invisible to every count but the line total. The lift
    moves the mark past the closing `</l>` (keeping the line whole, at the price of a boundary drawn at
    the nearest line break — the Antigone's case) **and leaves a SPACE where it stood**, since 13 of the
    69 sit hard against the words either side and removing rather than replacing shipped "word:“What"
    for one run. Gated on `cards: "both"`, and measured on the siblings as well as reasoned about:
    Ovid's Latin has four milestones inside lines and every one is `unit="tale"`.
    **A SIXTH: A `<choice>` OFFERS TWO READINGS AND THE TAG SWEEP KEEPS BOTH** (same batch). Unwrapping
    it the way everything else inside a line is unwrapped prints them one after the other, and this
    found a live fault in a SHIPPED book — see `lucretius-nature-of-things.la.js`, which had been
    printing all 110 of its choices doubled ("aeraër" for *aër*) since the day it was added. One child
    is kept: `<corr>` over `<sic>` and `<orig>` over `<reg>`, the reading the edition means to stand.
  · **the wiki walk** (`wiki` + `pages` + `originalChapters`) — one page per book of the collection, the
    numbers printed in the text and read back out. Everything below is about this shape.
    **`layout: "caput"` → `extractCaput` is that shape with a page per FOLIO CHAPTER** (Aug 2026,
    adding The City of God), which `perChapter` above already does — what it adds is reading the
    section numbers out of the prose, which `originalChapter` does not do at all. Four things it
    settled, and every one was found by counting its marks against the English rather than by reading
    a page. **THE MARK WEARS FOUR COSTUMES** — `CAPUT PRIMUM` for the first of every book against
    Roman numerals after it, the double dash missing in a handful, one stray full stop after the word
    itself — and written against the strictest of the four the pass finds 650 of 661 and the eleven it
    misses fold their prose into the chapter above them, invisibly. **A FIFTH ARRIVED WITH THE
    CONFESSIONS** (Aug 2026) and is the same lesson one notch finer: that book's ninth prints
    `CAPUT V Ambrosium consulit quid legendum.` with **no stop after the numeral**, alone among 278,
    so the chapter folded into the fourth and the Latin came out one short **while every count read
    healthy** — the only symptom was the pairing warning naming a section the translation had and the
    original did not. The stop is optional now and the numeral carries a `\b` to pay for it, without
    which `CAPUT` followed by any capitalised word beginning C, I, V, X or L would read that letter as
    a chapter number and bold the sentence after it; proved inert on the City of God byte-for-byte,
    which is the check to run whenever this reader is touched, since it is now shared by two books.
    **A NUMBER MAY BE PRINTED TWICE,
    IN BRACKETS**, where the editor resumes a chapter after an inserted passage; the forward-only
    guard declines it for its number alone and the material folds where it belongs. **THE MARK IS IN
    NO ONE KIND OF ELEMENT** — 478 of the 661 in a definition-list item, 153 in a paragraph and 31 in
    no element at all, running on inside the paragraph before them — so the marking is done on the
    TEXT after the tags have gone and each mark SPLITS the block it was found in; anchoring to a `<p>`
    would find under a quarter of them. And **THE EDITION'S OWN PAGE NUMBERS ARE IN THE RUNNING TEXT**,
    821 bare figures like `41.0347|`, removed and COUNTED rather than removed in silence.
  Two things about the wiki shape are worth knowing before adding one.
  **The other wiki is laid out differently** — la.wikisource gives one page per BOOK of the collection with the
  letters as `<h2>` headings inside it, where en.wikisource gives one page per letter — so `originalChapters`
  reads the Roman numeral off each heading rather than walking a page per chapter, and the salutation is lifted
  out of the heading (or, where the heading is a bare numeral, off the first paragraph) into the same
  `.bk-salut` line the English prints.
  **And the section markers wear three different costumes on that one wiki**: `[1]`, `[<b>1</b>]` (Libri VI–VII)
  and `(1)` (Liber XX). Each was found only by comparing section COUNTS against the English — seventeen letters
  came through with no section numbers at all, which does not throw, does not shorten the text and does not
  look wrong; it just leaves those letters with nothing to pair against. **So the check after a fetch is
  `.claude/test-library.js`'s pairing assertions plus a count of markers per letter against the English, never
  a look at one rendered chapter.** A bracketed number is accepted only when it moves the sequence FORWARD by
  a step or a few, since the editions genuinely skip some (letter 23 has no [2], letter 30 jumps [1]→[5]) and
  an editor's bracketed supplement must never be mistaken for a section.
  Two pages of that wiki are deliberately not walked: `Liber XXI` carries no numbered letters, and
  `Liber XXII - Excerpta Gellii` is the fragments quoted from a book numbered past anything that survives —
  neither has an English counterpart, so neither has a column to sit beside. **The chapter titles and the volume divisions are re-derived on every run**, so
  re-titling costs no refetch; **`--force` is needed to re-run the EXTRACTOR**, since the cache holds the
  extracted prose rather than the fetched page. Not part of the site.
  **A VOID ELEMENT MUST NOT GO ON `stripTags`' STACK, and this one was latent from the beginning**
  (Aug 2026, adding Aesop's Fables — the first book here whose illustrations reach that pass).
  Everything outside `ALLOWED` is unwrapped by pushing a `kept:false` frame and waiting for its
  closer; an `<img>` or an `<hr>` never sends one, so its frame sits on top of the stack for the rest
  of the chapter and **every later closing tag is compared against IT, matches nothing, and is
  silently dropped**. Townsend's frontispiece is an `<img>` inside a `<p>` inside the centred block
  heading his first fable, so the `</p>` went, then the `</div>` closing that block — and the whole
  of fable 1 rendered inside a `<blockquote>` that never closed. The usual quiet shape: nothing
  throws, not one word is lost, the chapter is exactly the right length, and only the indent shows
  it. `br` was already special-cased, which is why fifteen books never met it. **`VOID_TAGS` plus a
  `/>` test now covers both spellings** — XHTML-style `<img … />` announces itself and MediaWiki's
  bare `<hr class="…">` does not. **Measured before it was fixed over every shipped chapter of all
  books and originals: `<p>`, `<blockquote>`, `<i>`, `<b>` and `<q>` balance exactly everywhere and
  that one chapter was the only imbalance on the shelf** — then confirmed byte-for-byte by re-running
  the five wiki books. **Counting a tag against its closer over the shipped data is the cheap sweep
  to run after any `stripTags` change.**
  **`dropHeads` GAINED A THIRD SHAPE at the same time**, for a centred head of SEVERAL paragraphs
  (Aesop's first page carries the half-title, the frontispiece and its caption in one block, where
  shape one wants exactly one `<p>` and shape two wants no tags at all). It is not a loosening: the
  test applied is the same one, so a block still goes only when its whole text matches a pattern the
  book itself declares, and it matches to the FIRST `</blockquote>` so a nested block yields a
  partial text that simply fails rather than swallowing prose.
  **AND `minChars` IS NOW PER BOOK** (default 200, Aesop 120): the short-chapter guard is what
  catches an extraction that has returned the wiki furniture instead of the text, and 200 is right
  while a chapter means a book of Herodotus — but a fable is one paragraph, and the shortest is 191
  characters and complete, checked against its own source page rather than assumed. Lowering the
  floor for everybody would blunt the guard on the books that need it.
  **FIVE extraction faults have been found and fixed in Aug 2026, and all five are the same mistake:**
  Wikisource's markup is not stable and none was assumed wrong until a reader saw it.
  **Two of them only ever appeared in letters 66–124** — the first 65 were clean, which is why they shipped
  unnoticed — so **the honest check runs over the WHOLE shipped book after a fetch, never over one rendered
  chapter**, and re-fetching a range that is already correct is cheap insurance rather than wasted work.
  · **A marker must carry the note it POINTS AT, not its position in the queue** (`data-fn`, written by
    `cleanBody` from the href MediaWiki put on it). A bare `<sup class="fn"></sup>` takes the next number in
    reading order, which is right only while every note is cited exactly once — and Wikisource REUSES a note
    wherever the translator repeats himself. Letter 114 cites one note four times and another three, so its
    21 notes carry 26 markers; numbered by reading order, every marker after the first repeat pointed one
    entry too far and the five past the end of the list were DELETED by `wireFootnotes`. Six letters do this
    (80, 82, 85, 94, 95, 114) and none of the first 65 does. **It is invisible to every count** — the notes
    are all present and correct, the prose is intact, nothing throws — so the check is to simulate
    `wireFootnotes` over the shipped data and assert that no marker is dropped and no note goes unreferenced.
    `stripTags` has to carry the attribute through, or it rewrites the marker back to the bare form.
  · **Read the contents page ROW BY ROW, not by the href on each link.** Both cells of a row link to the same
    letter, so keying off the href looks equivalent and is cheaper; it is not. On the `CIII.` row Wikisource's
    own markup hyperlinks the TITLE cell to Letter 104 while the numeral beside it correctly links to 103 — so
    103's title was filed under 104, overwritten there by 104's own title later in the document, and 103 fell
    back to the generic "Letter 103" while every other letter in the book was titled. The row is the structure
    the page actually means, and it needs only the numeral's href.
  · **Strip `<style>` BEFORE stripping tags.** MediaWiki ships each note's font templates as an inline
    `<style>` element (the Greek face for a quotation, the small caps for A.D./B.C.), and dropping tags
    first leaves the tags gone and the CSS TEXT behind — 24 of Seneca's 335 notes read "…on the Palatine,
    `.mw-parser-output .wst-asc{font-variant:all-small-caps}`…A.D. 41." for weeks. `cleanBody` had always
    done this for the prose; `notesOf` had not. It is **invisible to every check**: the note is a non-empty
    string of the right shape, the count is right, the markers all resolve, and only a reader opening that
    chapter's fold ever sees it. `stripWikiCSS` now does both halves, and `test-library.js` sweeps the
    SHIPPED data — every note of every book, not one rendered chapter, which would pass on luck.
  · **The `prp-pages-output` wrapper must not become a `<blockquote>`.** `cleanBody` turns every `<div>`
    into one, and the container holding the whole letter became a quotation OF the whole letter — every
    paragraph indented behind a rule and set in italic. 23 of the 65 chapters shipped that way. Its opening
    tag is now dropped before the generic pass, and `stripTags` discards the unmatched closer, which is
    exactly what its stack is for.
  · **The note list is cut off the prose by a class PREFIX, not by the whole attribute.** The split used to
    match `<div class="reflist"` with the closing quote — which is exactly what Seneca's pages carry, and
    Haines's carry `<div class="reflist wst-smallrefs">`, so it never fired and all twelve books of the
    Meditations came through with their entire footnote apparatus appended to the text as prose. It is the
    one fault of the five found on the FIRST run of a new book rather than by a reader, and only because
    the check was run over the shipped file: nothing throws, the note count is right, and the chapter is
    LONGER rather than shorter, so every count that would normally catch a truncation reads as healthy.
    The `<h2 id="Footnotes">` heading is taken as a second, independent boundary.
  · It also carries each book's **`about`** — the front matter prose, authored by hand here and emitted as
    `intro`. It lives in the generator rather than in app.js's eager `BOOKS` registry (a page of prose every
    visitor would pay for) or in the generated file (the next run would destroy it).

**`joinBrokenParas` — A PARAGRAPH NEVER BEGINS ON A LOWERCASE LETTER** (Sep 2026, batch E25). The
shelf's second shared repair after `teiInline`'s citation spacing, and it sits one level further out
still: in `writeEnglish`, at serialization, beside the `applyRoman` title pass. It has to, because
the fault reaches the shelf through **both** readers — Ovid and Herodotus are TEI books and the City
of God and the Summa are wiki books — so there is no reader it could live in.

  · **The fault is a printed PAGE-TURN become a paragraph break.** Wikisource serves the City of God
    one page at a time, and the break arrives in the markup mid-sentence, 43 times of 364 mid-WORD:
    the fetched HTML for Book I chapter 20 carries `no sensa` `</p><p>` `tion, nor of the irrational`
    literally. It is **Wikisource's own rendering rather than anything this script does**, which is
    the thing to establish before writing the pass — E17's rule — and the page has **no `pagenum`
    span and no anchor** at the break, so the lowercase letter is the only signal there is.
  · **It is rare and clean, which is what makes a signal that thin safe to use.** 387 boundaries in
    four books out of 48; 364 City of God, 9 Ovid, 9 Summa, 5 Herodotus. Every one outside the City
    of God was read by eye and is the same fault.
  · **THE JOIN IS EASY AND THE SEPARATOR IS THE WHOLE PROBLEM.** Nothing, `<br>` or a space.
  · **The mid-word test needs BOTH halves and the bigram must be counted WITHIN a paragraph.** The
    two fragments concatenated must be a word the book uses elsewhere, AND the pair must never be
    written as two words inside a paragraph anywhere in the book. Without the first, `murmur`+`ings`
    is welded on a guess; without the second, `in`+`the` becomes *inthe*, `may`+`be` *maybe* and
    `a`+`man` the name *Aman*, all three of which the shelf contains. And counted ACROSS a break the
    test returns nothing at all, because every one of the 387 boundaries then attests itself as two
    words. It is deliberately conservative where the two readings are both real — the City of God
    writes "can not" four times, so `can`+`not` takes a space. **A wrong space is a reading a reader
    can see through; a wrong weld invents a word.**
  · **THE VERSE TEST IS ASKED OF THE TWO PARAGRAPHS, NEVER OF THE CHAPTER.** The first cut tested the
    whole html and was wrong in two books at once: Herodotus quotes his oracles in verse and the
    Summa its marriage mnemonic, so a single `<br>` anywhere in the chapter put a line break into
    five and eight lines of ordinary prose — "Zeus contrived`<br>`to show himself". **The count could
    not see it** (the run reported the right number of joins throughout); only reading the joined
    text did.
  · **A `<p>` carrying ATTRIBUTES is never joined.** The join discards the opening tag, and a tag
    that says something about its paragraph must not be thrown away to close a gap. None of the 387
    has one, so the guard is free.
  · **It does NOT run in `writeOriginal`, and that is a limit rather than an omission.** The
    original-language columns carry 38 such boundaries, and **Seneca's three are not this fault at
    all** — they are Virgil quoted in verse, set as paragraphs of their own, where a lowercase
    opening is correct. So "a paragraph never begins on a lowercase letter" fails on a block
    quotation of verse, and the rule needs a guard for that before it can be pointed at the other
    column. The English column happens to contain no such quotation, which is why the census had to
    be read rather than trusted.

**`wrapLooseText` — TEXT BETWEEN TWO PARAGRAPHS AND INSIDE NEITHER** (Sep 2026, batch E26). The
third shared repair, beside `joinBrokenParas` and at the same point in `writeEnglish` — and, unlike
the other two, in `writeOriginal` as well, because the column it was written for is an original.

  · **The fault is that such text is INVISIBLE.** `bookSections` in app.js splits a chapter at its
    section markers by walking `box.children` — the ELEMENT children — so a bare text node between
    two blocks belongs to no section and never reaches the page. Measured when it was found: 67 such
    blocks in the books that have an original column, **63 of them in the Latin Seneca**, and every
    one a quotation of Virgil, Ovid or Ennius set off from the prose. About six thousand characters
    of poetry, in the data and not on the screen.
  · **IT ONLY SHOWS IN THE TWO-COLUMN VIEW**, which is why nobody met it: the single-column reader
    renders the chapter's html directly, so the same passage is visible with the original column off
    and gone with it on. Probed both ways in a browser before anything was written.
  · **The internal newlines become `<br>`.** Every other original column writes a verse line break
    that way — the Iliad 15,258 times, the Aeneid 9,452, the Ramayana 39,061 — and the Latin Seneca
    is the only one with none at all. Rescued without them, four hexameters arrive as one line.
  · **A wrapped paragraph is MARKED (`class="bk-loose"`) and `joinBrokenParas` will not join across
    it.** A block this pass lifted out of nowhere is by definition set off from the prose around it,
    so the seam below it is a real boundary; the seam above needs no rule, a `<p>` with attributes
    being one the join already refuses.
  · **It is repaired at the other end too, and that half is the more important one.** `bookSections`
    now carries a text node instead of discarding it — so the next one is rendered rather than lost
    in silence — and `test-library.js` asserts the TEXT: three lines of Virgil that are in
    `books/seneca-letters.la.js` must be on the screen.

**A TABLE HOLDING A POEM IS NOT FURNITURE** (Sep 2026, batch E26, in `originalChapters`). Latin
Wikisource sets a verse quotation as `{{block center|<poem>…</poem>}}`, which MediaWiki renders as a
one-cell **table** used for centring — and the rule that removes this wiki's prev/next navigation
bar, its export bar and its table-of-contents placeholder removed those too. **Seven quotations of
Virgil, in letters 56, 58, 59, 64 and 67, were not in the file at all**, and nothing said so: the
letters are long, the section numbers still pair, every count reads healthy, and the only symptom is
Seneca introducing a line the reader is never shown. The `div.poem` is lifted out before the table
round it is dropped — **and a table carrying prose is now REPORTED**, which is the half that would
have caught this when the rule was written. `dropTables`, added later for the Three Kingdoms, has
said so from its first line; this older rule did not, and that is the difference between a fault
found in an hour and one found in a year.

**And two things `joinBrokenParas` learned when it was pointed at the original columns** (E26):

  · **PROSE ON ONE SIDE AND VERSE ON THE OTHER IS A BLOCK QUOTATION, AND ITS BREAK IS REAL.** Seneca
    introduces a line with *Deinde cum subinde recitasset* and the verse follows as a block of its
    own, legitimately opening on a lowercase letter — so E25's "a paragraph never begins on a
    lowercase letter" is not universal, and this is the counter-example. Two verse paragraphs in a
    row are one poem split mid-line; two prose paragraphs are the page-turn; one of each is the
    boundary between them and is left alone.
  · **A BOOK MUST BE TOLD WHERE A BARE NEWLINE IS A LINE BREAK** (`verseNewlines`, declared on the
    Latin Seneca's `original` and nowhere else). Read as a general rule the same test fires on prose
    wrapped at the source's own line length: one ungated run put a `<br>` into **317 lines of the
    City of God**, whose paragraphs carry 134 internal newlines of exactly that kind. Gated, it can
    only ever refuse a join — a mismatch keeps the break — so the flag makes the pass cautious rather
    than confident.

**`versifyNewlines` — A VERSE LINE BREAK WRITTEN AS A BARE NEWLINE** (Sep 2026, batch E27). The
fourth shared repair, running before `wrapLooseText` and `joinBrokenParas`, and gated on the same
per-book `verseNewlines` flag E26 introduced.

  · **Only one column on the shelf needs it.** The Latin Seneca has no `<br>` in it at all — the
    Iliad has 15,258, the Aeneid 9,452, the Ramayana 39,061 — so the lines of the verse it quotes on
    nearly every other page are separated by newlines, which HTML collapses to spaces.
  · **WHICH PARAGRAPHS ARE VERSE IS A MEASUREMENT, NOT A JUDGEMENT, and E26 called it the wrong
    one.** Of the eighteen paragraphs in the book carrying an internal newline, the thirteen that are
    verse have a longest line of 25–51 characters and the five that are prose have one of
    1,428–2,179. **A threshold of 100 sits in the middle of a gap 1,377 characters wide.** Count the
    families before calling them a judgement: E26 had read all eighteen and classified them correctly
    by eye, and reading is what made them feel like eighteen separate decisions.
  · **The gate is doing real work.** Read as a general rule the same length test would lineate
    **10,198 paragraphs of the Summa, 2,013 of the City of God and 733 of the Confessions**, all of
    them ordinary prose wrapped at the source's own line length. The length test tells verse from
    prose WITHIN a book whose newlines mean something; it cannot tell whether they mean anything.
  · **It simplified the pass after it.** With the `<br>` written in before `joinBrokenParas` looks,
    that function went back to asking a single question — does this paragraph carry a `<br>`? — and
    E26's `VERSE_NL` parameter went with it. The joins came out unchanged, which is the proof that
    the two readings were the same reading. **A pass that normalises is worth more than a test that
    special-cases.**

**`restoreLostSpaces` — A TABLE ON THE ORIGINAL, WHICH THIS FILE HAD ALREADY SAID IT WANTED** (Sep
2026, batch E28). `correctRaw`'s own comment ends "An original that needs a slip corrected wants a
table of its own on `O`; none does today, and that is a gap rather than a decision." One does now.

  · **The fault it was written for is a space lost at a line end, in the SOURCE.** The last four
    books of the Latin Seneca — letters 101 to 124 — were typed into Wikisource with the space at
    each line end swallowed: `bonumesse`, `occupationibussum`, `claritasbonum`, `mortemhomo`. Every
    one of the 483 forms is glued in the wikitext `?action=raw` returns, so **no rule here could have
    produced it and none can undo it** — a lost space leaves nothing behind to key on. Hence a map.
  · **The first hundred letters are clean**, which is what makes it a finding rather than a guess:
    three isolated slips in letters 1–100 against about twenty a letter from 101 on.
  · **SORTING THE DAMAGE FROM THE REAL LATIN IS THE WHOLE DIFFICULTY.** The measure — a
    single-occurrence token that splits into two words the book uses several times — returns
    perfectly good words: `officiosum`, `adprobari`, `inmortales`, `satisfaciam`, `aberrat`,
    `curatam`, `quate`, `maledixit`, and every verb carrying the enclitic `-que` or a first-person
    `-mus`. So a **lexicon of 833,000 words of Latin from the other originals on this shelf** was
    built and TESTED before it was trusted (it knew 33 of 35 real words and none of the errors), and
    every survivor was then read in its own sentence, which is what caught the last two.
  · **Two sweeps, and the second is the larger.** Requiring the second half to be a FUNCTION word is
    what makes such a list readable, and it is blind to two content words run together: 318 repairs
    from the first family, 164 from the second.
  · **Every key is anchored on both sides, keys are letters only (so there is nothing to escape), and
    a key that fires nowhere is REPORTED.** A repair that has stopped applying and says so is a
    finding; one that stops in silence is a text quietly going back to being wrong.

**THE CORRECTION CHAIN RUNS ON THE EXTRACTED PROSE, NOT ON THE PAGE** (Sep 2026, batch E29). On the
per-chapter wiki branch — most of the shelf — it used to be `let h = correctRaw(await api(...))`, so
every `glyphs`, `fixes`, `reFixes` and `roman` row faced the page as Wikisource serves it, tags and
furniture and all, and the extractor was then run over the result. Two consequences and the second is
the larger.

  · **The cache was poisoned.** The prose cached from a corrected page is corrected, so on the next
    run every row meets a page it has already repaired and **reports itself DEAD** — E19's caveat, and
    the only thing standing between it and another `corning`.
  · **A ROW FACING MARKUP IS A WEAKER ROW THAN THE SAME ROW FACING PROSE.** Refetching chapters under
    both orders: seven books identical, and two where the old order LOSES and the new one matches the
    shipped text. The Book of Rites came back carrying `<p class="bk-head">THE LÎ <i>K</i>Yi</p>` — its
    own running head, mangled by a correction into something the head-remover no longer recognised and
    so left standing in the prose. The Book of Documents came back with **four `Tî` the romanisation
    had missed** — E19's own example book and its own word: that batch fixed the CACHED path and
    proved it over cached rebuilds, and the fetch path went on being the weaker of the two.
  · **THE TITLE IS THE ONE EXCEPTION AND IT HAD TO BE.** `applyRoman` is not idempotent — a row's
    output can be another row's input, Wade-Giles `Pi` being pinyin `Bi` — so a title corrected into
    the cache and corrected again on reading it gives Cao **Bi**, Xu **Zhu**, Ma **Zhao**, **Dao** and
    **Gan** Ze. It is corrected **where it is read** (`sanKuoHead`, `bothColumns`), so the cache holds
    a corrected title beside an uncorrected body: an asymmetry, and the only shape right for both. It
    is also what keeps `titlesCorrected` true for the Three Kingdoms.
  · **It takes the original column out of the English chain**, which `correctRaw`'s own comment says
    is where it belongs — a facing-page book extracts both columns from one page, so correcting the
    page corrected the Chinese too. Nothing changes today; the guard is against tomorrow.
  · **The benefit begins at each book's next REFETCH.** The caches still hold corrected prose, so
    until a book is refetched a dead-row report is still E19's caveat rather than a fact.

**A CACHE RECORD SAYS WHICH KIND OF PROSE IT HOLDS** (`raw: 1`, Sep 2026, batch E30). E29 moved the
correction chain to run on the extracted prose, so a record written from that point on holds the
extractor's own output and every row must fire against it; a record written before it holds prose an
earlier run had already corrected, and against that a row doing its job perfectly fires nowhere. The
run counts what it read and says which case it is in — E19's caveat prints only when a legacy record
was actually read, and where the cache is the source's own prose the run says the opposite outright:
*"a row reported DEAD below names damage that is not there."*

  · **It is what made restoring `corning` a decision rather than a guess** — see below.
  · **The twelve books on this branch that carry a correction table were refetched to make it true**
    (~1,700 pages). The other 36 either declare no table or are on a branch that has always corrected
    after reading its cache.

**AND THE REFRESH FOUND TWO REGRESSIONS OF THIS PROGRAMME'S OWN MAKING** (E30):

  · **THE THREE KINGDOMS HAD BEEN ROMANISED TWICE, in 111 of its 120 chapters and 974 names.** E19
    made the cached path re-apply `correctRaw` to prose an earlier run had corrected — right for
    `fixes`, `reFixes` and `glyphs`, which are idempotent, and **wrong for `roman`, which is not**:
    a row's output can be another row's input, so `Ch'ang` → `Chang` → `Zhang`. `Chang'an` became
    `Zhang'an` 66 times, `Ma Chao` became `Ma Zhao`, `Tao Qian` became `Dao Qian`, and `Zhang Chao`
    (張超) became `Zhang Zhao` — who is a different man. The unaspirated names pass through both
    applications unchanged (`Liu Bei`, 695 times), which is why it read as ordinary variation. **A
    refetch corrects once and the book is right again**, and stays right because the cache now holds
    the source's own prose.
  · **`corning` IS REAL AND E19 DELETED A LIVE ROW.** E15 repaired *"by the dove **corning** upon the
    Lord when He was baptized"* in the Summa; E19 found no standalone `corning` in the shipped file,
    concluded the row could never fire, and removed it. Refetching chapter 461 puts the fault straight
    back — one standalone occurrence against three `scorning`s. What E19 was reading was **E15's own
    repair**, carried in the cached prose. **A dead-row report is evidence about the TEXT IN HAND,
    never about the source: check the source before removing a row.**

**AND `fetchOriginal` NO LONGER CLOBBERS THE ENGLISH PASS'S RECORD** (Sep 2026, batch E30). A
facing-page book's two columns come off one page, so the original pass reads the record the English
pass just wrote — and under `--force` it was building a fresh one instead, throwing away the title
the extractor had read off the text and the `raw` marker that says whose prose the record holds.
Nothing rendered differently, both books on that path stating their titles in this file, but **the
marker went missing on exactly the books a `--force` run had just made trustworthy**, which is the
reverse of what it is for. The record on disk is now read even under `--force` and merged rather than
replaced.

**…AND FIVE ENGLISH BRANCHES WERE NEVER IN THE CHAIN AT ALL** (`correctGot`, Sep 2026, batch E31).
E29 said there is now one spelling of the correction chain and every branch that has raw English in
hand calls it. That was untrue for five: `play`, `fitts`, `terzine`, `eddapoem` and `laisses` each
read a cached page, handed it straight to a reader of their own, and pushed the result onto
`chapters` without ever calling `correctRaw`. A book on one of those branches simply never got its
own corrections.

  · **THE SYMPTOM IS A DEAD ROW BESIDE A WORD THAT IS PLAINLY IN THE TEXT.** Four rows written for
    the Poetic Edda and the Song of Roland reported `DID NOT FIRE` — `Balled` for `Ballad`, `Carlum`
    for `Carlun`, `Marsilium` for `Marsiliun`, `Sarrazens` for `Sarrazins` — with the misspellings
    sitting in the shipped files where anyone could grep them. Nothing threw and the books built
    perfectly; the rows were simply never consulted. **A `DID NOT FIRE` line is a claim about the
    chain as much as about the text** — E30 made that point one way round (the cache held prose the
    chain had already corrected) and this makes it the other (the chain was never run).
  · **IT CORRECTS THE EXTRACTED PROSE, NOT THE PAGE**, which is E29's rule and buys E29's property:
    the caches stay raw, so a row added later fires on the next ordinary run with no `--force`.
  · **AND IT TAKES THE TITLE WITH IT.** `extractPlay` reads a scene's head off the page, so a chapter
    title is English text like any other and goes through the chain. It is `c.t` that is corrected,
    never the `titles` table in this file, which is Folio's own declaration and not a transcription.
  · **ONE HELPER RATHER THAN FIVE COPIES OF THREE LINES.** `correctGot` takes both shapes an extractor
    returns — an ARRAY of parts (`play`, `laisses`) and a single object (the other three) — and
    touches `html`, `t` and `notes` where each is a string.
  · **PROVED BYTE-FOR-BYTE ON EVERY BOOK ON THOSE BRANCHES**, which is five and not fifty: Lysistrata
    (`play`), Beowulf (`fitts`) and the Divine Comedy (`terzine`) declare no correction tables and
    came back identical to the byte, the Song of Roland changed on three lines and the Poetic Edda on
    one, and those four lines are the four rows. `applyGlyphs` and `unwrapNameMarkup` both return
    their input untouched when the book declares no table, so the three were inert by construction as
    well as by measurement.

**A FORM THE EDITION USES TO THE EXCLUSION OF THE RIGHT ONE IS THE EDITION'S OWN SPELLING** (Sep
2026, batch E31, and the discriminator every sweep since B6 should have been stating out loud). The
single-occurrence sweep asks for a token one confusion-class substitution away from a form the book
uses ten times or more — so the arithmetic is already in the candidate list, and reading it is what
tells damage from vocabulary. Each of E31's twelve repairs stands alone against 5 to 230 of the
correct spelling: the edition plainly knows the word.

The Bhagavad-Gita's eighth discourse does not. It is *"THE YOGA OF THE INDESCTRUCTIBLE SUPREME
ETERNAL"* on the page, twice in the text, with the correct spelling **nowhere in the book** — the
misspelling is the 1922 Natesan printing's own, this file's entry had already recorded the decision
to keep it as printed, and a row for it was written, applied, and then withdrawn. Transcribing a
title means transcribing it. **The count was in front of me the whole time and said 0 correct** —
the check costs one grep, and it is the one that separates a slip from an edition's own error.

**WHICH SIDE OF EXTRACTION A BOOK'S CHAIN RUNS ON IS DECIDED BY WHAT ITS ROWS NAME** (Sep 2026, batch
E32). E29 moved one branch from correcting the page to correcting the extracted prose and gave the
reason: a row facing a page full of tags is weaker than one facing prose. E31's scan found eight more
branches still on the older shape. Pointed at all eight, the reason turns out to hold for **five of
them and to be exactly backwards for three**.

  · **MEASURED FIRST, and the weakness was not being suffered.** Six of the eight books carry a
    correction table. Applying each book's own rows to its raw cached page and asking whether any hit
    lands inside a tag: **zero, on all six**. So the move is a hardening against a row written LATER,
    not a repair — which is worth saying plainly, because it decides how much risk is worth taking
    for it.
  · **THE FIVE THAT READ MARKUP WERE MOVED** — `kanda` and `satyricon` (TEI), `sukta`, `tablets` and
    `ptahhotep` (HTML). Rebuilt: **all five byte-identical, every row still firing, no dead rows.**
  · **THE THREE THAT READ PLAIN TEXT WERE NOT, and the measurement is the argument.** Moved,
    the Canterbury Tales loses **180 of its 198 rows** and Journey to the West **13 of its 327** —
    193 repairs — while Don Quixote's single row is inert either way. The mechanism is not subtle
    once seen: those rows name **the scan's own damage**, and the extractor's job is to clean exactly
    that up before it builds a paragraph. `his_^pmiishment`, `fiie"clouds~and`, `Ping(preftctHre.)Chap.`,
    a page number sitting inside a word, five lines the scanner scrambled — none of those strings
    exists any more once `extractChaucer` or `extractJourney` has run, so the row matches nothing and
    the damage ships.
  · **So the rule is not a preference.** A row that names a form the SOURCE published — an OCR
    ligature, a run-together line, a stray mark — must run on the page, because that form is what the
    page has and what the extractor removes. A row that names a WORD can run on either, and runs on
    the prose, because that is where a tag can no longer come between its letters. **Read the book's
    own rows before deciding, and if they are full of punctuation the reader will never see, the
    answer is already given.**

**AND `correctGot` DID NOTHING AT ALL ON A SHAPE IT DID NOT RECOGNISE** (Sep 2026, batch E32, and it
is E31's own fault wearing the coat of the helper written to close it). Shipped in E31 it ended
`return one(got)`, so an object that was neither an array nor a part — a reader's `{ chapters: […],
counts }` — fell through and came back **untouched, with nothing reported**. Its own comment claimed
that a reader added later with a name not in the list would "fail loudly here"; it did not, and the
comment was the only thing saying otherwise.

It was found by pointing the helper at the three plain-text readers, whose parts hang off `chapters`:
**198 Canterbury Tales rows went dead in one run, and the only thing on screen that said so was the
dead-row report** — the build printed its counts, said `Wrote books/canterbury-tales.js`, and was
believed for a good ten minutes. It throws now, naming the keys it found. **A comment claiming a
helper fails loudly is not a helper that fails loudly**, and the difference is one line and a test.

**THE TRANSCRIPTION'S ITALIC, WHICH ONE READER WAS NEVER GIVEN** (Sep 2026, batch E33). Project
Gutenberg marks italic with a pair of underscores. `extractChaucer` has converted them since the day
it was written; `extractQuixote` did not — so **86 italic passages of Don Quixote shipped with their
marks showing**: *terra firma* reached the reader as `_terra firma_`, `_mine_` and `_thine_` in the
Golden Age speech carried four underscores between them, and the romance parody the novel opens on
had one at each end of 271 characters.

  · **MEASURED BEFORE IT WAS WRITTEN**, because a pairing rule that guesses is worse than the marks it
    replaces. Every chapter's underscore count is EVEN, all 86 spans pair, and **not one crosses a
    paragraph, a blockquote or even a `<br>`** — so the conversion runs per BLOCK, where `[^_]` cannot
    reach past the end of the block it is in, and it needs no lookahead and no state.
  · **WHAT IS LEFT OVER IS REPORTED RATHER THAN KEPT QUIETLY.** An odd underscore is either damage the
    reader should be told about or a pairing this rule cannot see; the run prints both figures, for the
    same reason the verse blocks and the all-capital blocks are counted beside them.
  · **AND AN UNDERSCORE IS NOT ALWAYS AN ITALIC MARKER.** The Canterbury Tales' source is a SCAN, not a
    Gutenberg text, so its 22 underscores are specks and rules the OCR read as characters — which is
    why `extractChaucer`'s own `_..._` rule has never once fired on it: all 106 of that book's italics
    are rubrics. **Ask what the source IS before reading its punctuation as markup.**

**TWO CONFUSION SHAPES THE SCANNER'S SET DID NOT CARRY** (Sep 2026, batch E33). `book-scan.js` holds
u/n, c/e, l/i, l/t, h/b, f/t, o/c, g/q, y/v, m/n, rn/m, in/m, cl/d, li/h and ii/n. Two more turned up
by accident, in a word noticed while reading round something else:

  · **`h` READ AS `n`** — the arch of the h breaking so the letter closes into an n. `somewnat` for
    *somewhat*, `cniefest` for *chiefest*, `bethougnt` for *bethought*, `Tney` for *They*.
  · **`na` READ AS `m`, AND `m` SET AS `na`** — the same accident as the `rn/m` and `in/m` already in
    the set, one letter pair further on. `Damans` for *Danaans*, `naortal` for *mortal*, `naagic` for
    *magic*.

**THE SHELF IS THE DICTIONARY, and that is what makes the h/n class usable at all.** Swept over the
whole corpus it returns 57 candidates, nearly all of them ordinary words — `snow`/`show`,
`heed`/`need`, `nigh`/`high` — because n and h swap into common English. Filtering to forms **no
other book on the shelf knows** cuts it to nine, of which four are damage and five are real archaic
words the filter cannot know (`nere` in Malory, `nighest` in the Summa, `snaring` in Plato, and the
Chinese place names `Jianghan` and `Nanzhong`, both correct as printed). The plan's own rule about
the confusion set — *a list nobody can read through is not evidence* — survives, and the shelf-wide
filter is how a noisy class is made readable rather than abandoned.

**AND A NAME MISREAD IS MISREAD WHEREVER IT IS SET THE SAME WAY.** `Damans` stands **three** times in
the Iliad, so the single-occurrence sweep is blind to it: the `na`/`m` sweep allows up to four
occurrences for exactly this reason, and the shelf filter carries the weight the count no longer can.

**A PLATE IS NOT NOTHING TO AN OCR, AND ITS CAPTION LANDS IN THE PROSE** (Sep 2026, batch E34, in
`extractJourney`). Journey to the West is a 1913 volume with thirty engravings, each captioned under
the plate. The scanner reads the picture as a run of blank lines, so the caption arrives as an
ordinary line of text in the middle of whatever paragraph the plate was bound into — and three of
them broke a sentence in half: *"But the women Bajie tempted at the Bathing Fool. would not let him
go."*

  · **THE TABLE OF WHAT TO REMOVE IS THE BOOK'S OWN LIST OF ILLUSTRATIONS**, read out of the front
    matter the reader is about to throw away. That is the whole reason it is safe. The alternative is
    a rule about the SHAPE of a caption — a short line inside a run of blank lines — and this scan has
    **523 runs of four blank lines**, most of them ordinary page breaks. Matching against the
    printing's own list asks a question the book has already answered, and it travels with the
    transcription instead of being a guess about it.
  · **IT IS A FUZZY MATCH BECAUSE BOTH SIDES ARE OCR** — the list prints "A Dragon transformed into a
    Horse" and the plate itself comes back "A Dragon tbanspormed into a r:cRSE." At a threshold of
    **0.40**, with the line required to sit behind **three or more blank lines**, twenty-two blocks
    match and every one is a plate caption; the nearest thing that is not is at 0.43. Both halves are
    needed: the ratio alone catches "chapter." against "The Master", and the blank run alone catches
    every page break in the book.
  · **THE THRESHOLD IS 0.40 RATHER THAN 0.35 BECAUSE THE CORRECTION CHAIN MOVES ONE SIDE AND NOT THE
    OTHER**, and that is the thing to know before tuning it again. The chain runs before this reader,
    so the LIST is romanised — *Kwanyin the Holy Spirit* becomes *Guanyin the Holy Spirit* — while the
    caption on the plate is too mangled for the same row to fire on it (`KWANYIM TIIE IFOLY SpiKIT`).
    The two drift apart by the width of the correction: that one caption sits at 0.30 against the raw
    list and 0.40 against the corrected one. **A row that fires on one side of a comparison and not on
    the other widens it.**
  · **A CAPTION MAY RUN TO MORE THAN ONE LINE**, so what is removed is the whole non-blank BLOCK the
    matching line belongs to — nineteen are one line, two are two, and one is four, the plate of the
    Incarnate One carrying the translator's note on the dove under its caption.
  · **AND THE ENGRAVING COMES OFF WITH IT.** The hatching is read as short blocks of punctuation
    (`-^A^^K^^^i^`, `\&r,4??:`) and the plate's corner marks as two- to six-character blocks that
    happen to be letters (`Vx-j`, `Mihi`), all sitting in the same white space. The removal walks OUT
    from the caption over any adjacent block that is short and mostly not letters, and stops at the
    first that is not — **eighteen blocks absorbed, every one engraving noise**. The six-character
    bound sounds reckless and is measured: the book has 24 such blocks, four of them real prose left
    stranded by a page break (`Truly.`, `done,`, `next.`, `Thus,`), and **not one of the four sits
    beside a plate**. The rule only ever walks out from a matched caption, which is what keeps it so.
    The chapter title `A DRAGON EXECUTED`, which sits directly after one of the plates, has eighteen
    letters and is untouched.
  · **THREE LINES ARE LEFT TO PER-INSTANCE ROWS** rather than to a wider rule, and each says why: the
    sub-caption under the Kwanyin plate (the list names a plate once, so there is nothing to match it
    with), and the last plate's hatching and the tail of its caption, which are too long for the noise
    rule and too letter-dense for its ratio. Widening either bound to reach them would mean taking any
    short capitalised sentence next to a caption, which is a rule that eats prose.

**A 107th RUNNING HEAD, AND WHY THE CAPS TEST IS LOAD-BEARING** (same batch). `HEAD_NUM`'s comment
recorded that the trailing page number "read cleanly in all 106 cases", so only the LEADING form took
the widened glyph class. The 107th is `BUDDHA PEOVIDES SCRIPTURES lOT` — 107 read as l-O-T — standing
between "He" and "agreed". The trailing class now takes `T` as well, and **the widening removes
exactly one more line in the whole book**: what makes that safe is the caps test the head rule already
applies (over three-quarters capitals, six letters or more), which no line of this translation's prose
or verse passes. Widen the glyph class if you must; never drop the caps test.

**AN ARTICLE THE TRANSCRIPTION LOST, AND THE ONLY THING THAT CAN TELL ITS ERROR FROM THE PRINTING'S**
(Sep 2026, batch E35). A new check — *does the book carry a paragraph twice in one chapter?* — found
the Summa serving duplicated text. Read out, the duplication is a whole ARTICLE: Wikisource's page for
I-II q.52 sets article 2 twice, the second time under article 3's number, and its page for II-II q.43
sets article 4 twice under article 5's. So Folio was not merely repeating a passage; it was making a
FALSE CLAIM — that article 3 asks what article 2 asks — and an article of Aquinas was missing.

  · **THE BOOK ITSELF NAMES WHAT IS MISSING.** Every question in the Summa opens by listing its own
    points of inquiry, so the witness is inside the text: q.52's list ends "(3) Whether each act
    increases the habit?" where the transcription sets "Whether habits increases by addition?" twice.
    **When a work states its own contents, check the contents against them** — it costs one pass and
    it is the strongest witness there is, being the same page.
  · **THE REPLACEMENT IS THE SAME TRANSLATION, AND THAT IS MEASURED, NOT ASSUMED.** Project Gutenberg
    carries the Fathers of the English Dominican Province (Benziger 1920) in three volumes. Run on an
    article BOTH transcriptions carry, the converter produces text **99.83% word-identical** to the one
    this book already ships — so the two are one edition transcribed twice, and what is spliced in is
    not a different Summa. **Validate a converter on the overlap before using it on the gap.**
  · **THE WORDS LIVE IN `.claude/summa-supplied.json`, NOT IN THIS FILE.** `fetch-book.js` holds rules;
    prose Folio asserts belongs in a book belongs where it can be read and reviewed. Three typographic
    normalisations are declared in that file's own header, each because this book's 614 questions are
    set that way — `Obj. N:` written out (the wiki spells it out 20,448 times and abbreviates it never),
    `Reply Obj. N:` likewise, and Gutenberg's underscore italics dropped (this book carries no `<i>`).
  · **IT REPAIRS ONLY WHAT IT FINDS BROKEN.** The splice happens only where the named article's body
    really is its predecessor's word for word, so an upstream fix makes the entry stop firing and SAY
    SO rather than overwrite a corrected article with our copy. Reported like a dead correction row.

**AND THE THIRD CASE, WHICH IS THE FINDING.** II-II q.47 sets article 10 under article 9's title, and
its own inquiry list disagrees with it. It looks exactly like the other two — and **the Gutenberg
transcription carries the same wrong heading.** Two independent transcriptions agreeing is the evidence
that the fault is the PRINTING's rather than the wiki's, so it is transcribed as printed and gets no
repair. That is E31's Bhagavad-Gita rule one batch on, and it names the instrument: **a second
transcription of the same edition is what tells a transcriber's error from the printer's, and nothing
else can.** Where only one transcription exists, the question cannot be settled and the text stands.

**AND A WHOLE QUESTION, WHICH THE SAME TRANSCRIPTION HAS NOT GOT AT ALL** (Sep 2026, batch E38,
`supplyQuestion` + `pageShift` + `.claude/summa-witness.js`). E35's duplication check finds a loss
that leaves a DUPLICATE behind. **A loss that leaves nothing behind is invisible to it, to every
spelling sweep and to `book-audit` alike** — and the Summa had one. Wikisource's Third Part serves
question 33's text under `Question 34` and question 34's under `Question 35`; `Question 36` is right
again, so **question 35 — Of Christ's Nativity, eight articles — is on no page of it**, and Folio
shipped chapters 455 and 456 byte-identical with 3,678 words of Aquinas absent.

  · **THE FAULT IS IN TWO HALVES AND SO IS THE REPAIR.** Chapter 456 wants question 34, which exists
    and is on the page named `Question 35`: that is a redirection, declared in this book's own
    `pageShift`. Question 35 exists nowhere in the source: that is a supply, from the same Gutenberg
    transcription E35 used. **Redirect what is merely misfiled; supply only what is genuinely gone.**
  · **BOTH HALVES NAME THE FAULT THEY EXPECT TO FIND.** `pageShift` carries the opening the SHIFTED
    page has while it is still wrong, and the supplied question carries the opening the BROKEN chapter
    has; if either phrase goes, the wiki has been corrected upstream and the run says so rather than
    quietly serving the wrong question under the right title. Reported like a dead correction row —
    which is E35's rule, and the two guards were negative-tested by breaking each phrase in turn.
  · **THE VALIDATION AT SCALE NEEDED A DIFFERENT MEASURE.** E35's sequential word walk reports
    **12.96%** for question 36 in the two transcriptions; a bag-of-words comparison of the same pair
    reports **99.41%**, and 99.1–99.7% article by article. The walk desynchronises past the first long
    insertion, so it is right for one article of 800 words and wrong for a question of 7,500.
    **Validate on the overlap, but check that the yardstick survives the length.**
  · **THE ARTICLE TITLES ARE SET BY HAND, checked word-for-word against the witness.** The wiki writes
    every article head in sentence case and Gutenberg in title case, and a rule that lower-cases after
    the first word also lower-cases Christ, the Blessed Virgin and Bethlehem.
  · **THE SUPPLEMENT HAS THE SAME FAULT AND NO WITNESS.** Its `Question 12` page carries question 11's
    text, chapters 523 and 524 are byte-identical, and *Of Satisfaction, As To Its Nature* is gone.
    Gutenberg's four volumes stop at Part III, so it is **measured and not repaired**; find the 1920
    Supplement volume before treating it as unreachable.

**AND TWENTY-SEVEN ARTICLE HEADS THAT NEVER BECAME HEADINGS** (Sep 2026, batch E39, the two
normalisation passes at the head of `markArticuli`). E38 measured fourteen questions carrying articles
Folio does not number, and in twelve the text was present and only the heading unread. It is ONE fault
in five spellings, and each was found only by reading the survivors of the last:

  · **`==== Art. 2 - … ====` sitting in the prose**, because the transcriber let the TITLE WRAP and a
    MediaWiki heading must be on one line, so the closing marks stood on a line of their own (5).
  · **The same with no closing run at all** — the opening marks typed and then nothing (3).
  · **The same inside a `<pre>`**, the line having begun with a SPACE, which is a preformatted block (2).
  · **A bare paragraph with no markup whatever** (10), and **a `<pre>` with no equals signs** (6).

  · **THE COUNT IS CHECKED AGAINST THE SOURCE, NEVER AGAINST THE OUTPUT.** In the finished book all
    ten escaped heads look identical, so after the first pattern the run reported 6 of 10 and the
    four survivors were indistinguishable from the six. **A repair rate measured on the thing you
    have just repaired says "finished" every time** — it said so three times here.
  · **THE UNMARKED HEAD IS FOUND BY THE WORK'S OWN SHAPE, AND THE ARGUMENT IS A MEASUREMENT.** Every
    article opens with its question and then "Objection 1:", so a short paragraph ending in a question
    mark whose next paragraph opens on that phrase is a head. Over the whole book it agrees with the
    existing numbering **3,071 times** and finds **16** that are not numbered, all in the six
    questions the book's own points of inquiry say are short. It only ever ADDS: 38 numbered heads do
    not open on an objection, and reading that as evidence would make a finder into a remover.
  · **WHERE NO HEADING STATES THE COUNT, THE PROSE DOES.** Three questions carry no question heading,
    so the `(FOUR ARTICLES)` parenthetical is not on the page — but the question opens by saying how
    many points of inquiry it has, in words. Same statement, same edition, read from the body. It also
    **corrects** II-II q.29, whose three headings are numbered 1, 2 and 3 where the third is the
    question's fourth article.
  · **ITS OWN FIRST FIX ATE AN ARTICLE.** The role test claims the first heading carrying no article
    number as the TREATISE line; on a page whose only headings this pass had just made, that was
    article 1, leaving five against a stated six and nothing numbered at all. Synthesised headings
    carry `folio-barehead` and the fallback skips them. **A normalisation feeding an existing pass
    must be read against every rule that pass already applies.**
  · **THE COUNT SENTENCE IS THE LAST ONE, NOT THE FIRST.** Several questions open with a two-level plan
    — the treatise's topics, then "Under the first head there are three points of inquiry" — so taking
    the first match reads the plan as the article list: 35 questions look short of an article against
    16 taken the other way. One survives even that (II-II q.48 says four points and has one article,
    the other three being questions 49–51), and it is recorded rather than "fixed".

**AND TWO MORE THAT WERE SIMPLY GONE** (Sep 2026, batch E40, `insertArticle`). E39 repaired heads that
were UNREAD; these had nothing behind them, and between them they needed the THIRD supply mode and a
second witness.

  · **SUPPLEMENT QUESTION 12 IS E38's FAULT AGAIN** — its page carries question 11's text, so chapters
    523 and 524 shipped byte-identical. **Gutenberg's four volumes stop at Part III**, which is what
    made E38 leave it; the witness is **CCEL**, validated at **99.02% and 99.12%** on Supplement
    questions 11 and 13 that Folio already carries, and it needs no reply-marker normalisation because
    it writes "Objection 1:" exactly as this book does. **It is cross-checked against New Advent's
    independently derived copy (97.4%)**, and that matters more here than anywhere: CCEL and Wikisource
    may share a transcription lineage, and **agreement between relatives proves nothing**.
  · **ASK WHO ELSE PUBLISHES THE TRANSLATION BEFORE CONCLUDING A WITNESS IS UNREACHABLE.** The
    archive.org search that E38 ran found printed volumes for Supplement questions 34–68, 69–86 and
    87–99 and **none for 1–33**; two web editions of the same translation carry all of it.
  · **CCEL's OWN TEXT IS ONE `<div class="book-content">`.** A slice from the top of the page drags 40%
    site chrome in and scores 0.83 — which reads as a different transcription and is a different
    SELECTION of the same one.
  · **II-II q.180's ARTICLE 5 IS A LOST ARTICLE AND NEEDED AN INSERT.** Its heading labelled `Art. 5`
    carries article SIX's title and text (**99.83% against 45%**, measured), so the question ran
    1,2,3,4,5,7,8 with the fifth gone. `insertArticle` puts it before the block standing in its place
    and renumbers the chapter 1..N — the count-agreement rule one layer later — with `beforeTitle` as
    the guard, naming the title that block carries WHILE THE FAULT STANDS.
  · **THE TWO REPLY NORMALISATIONS ARE ORDER-DEPENDENT AND WERE THE WRONG WAY ROUND.** `Obj. N:` →
    `Objection N:` applied first eats the `Obj.` inside `Reply Obj. N:`, so **28 replies shipped as
    "Reply Objection 3:"** — 3 in the article E35 supplied, 25 in the question E38 supplied — against
    7,590 correct ones written by the transcription itself. **Nothing in the pipeline could see it**:
    the words are right and the marker is a form the book never otherwise uses, so no non-word sweep
    and no citation check touches it. It surfaced only on running the converter again and reading its
    output. **Read what a converter PRODUCES, not only what it was given.**
  · **KNOWN AND UNREPAIRED: II-II q.153, a page fault of a fifth kind.** Its question heading carries
    **article 1's title** and its prologue is missing, so that heading is dropped as furniture and
    article 1 with it, leaving four headings for a stated five and the printing's articles 2–5
    numbered 1–4. The likely rule — *a question's own title is a noun phrase in capitals and never an
    interrogative, so a "Question…" heading ending in a question mark is an article head* — touches the
    weak role test that four other questions depend on, so it wants a whole-book remeasure.

**AND THE COUNT WAS ON EVERY PAGE ALL ALONG** (Sep 2026, batch E41). Each of the 614 carries a
`ws-title` header block — *"Summa Theologiae — Question 153 - OF LUST (FIVE ARTICLES)"* — put there by
the transcription's own header template, and **it is right even where the body's question heading is
missing, misnumbered, or carries an article's title instead**. `markArticuli` now reads the count from
there first, with the body heading and E39's prose sentence as backstops.

  · **IT IS READ FROM THE WHOLE PAGE, NOT FROM `b`.** That block is furniture to a reader, so the
    `ws-noexport` pass strips it well before this hook runs; `cleanBody` passes `h` down for it.
  · **CHANGING WHERE A COUNT COMES FROM TOUCHES EVERY QUESTION, SO ALL 614 WERE REFETCHED AND DIFFED
    — AND EXACTLY ONE CHAPTER MOVED.** That is the strongest statement available here: on 613 pages
    the header block and the body heading agree, and on the one where they do not the header is right.
    **608 of 614 questions are now numbered by their own stated count**, against 4 before E39.
  · **A QUESTION'S OWN TITLE IS A NOUN PHRASE AND NEVER AN INTERROGATIVE.** II-II q.153 heads itself
    *"Question. 153 - Whether the matter of lust is only venereal desires and pleasures?"* — article
    1's title — with no prologue at all, so the weak "Question…" role test claimed it, the pass
    dropped it as furniture, and article 1 went with it. That test now stands down on a heading ending
    in a question mark. Read as an article the head was then titled after the question it is in, so a
    `Question. N -` prefix is stripped, in ONE place, or the duplicate test and the emitted heading
    compare different strings.
  · **A COUNT READ FROM THE PAGE IS A COUNT READ FROM THE PAGE THE REDIRECTION FETCHED.** Chapters 456
    and 457 report "the heading says 8 articles and 4 were found", because E38's `pageShift` sends 456
    to the page named `Question 35`, whose header states question 35's count while its body carries
    question 34. The printed numbers are kept, which is right for 456, and 457 is replaced by the
    supplied question anyway — but the guard firing there is correct and should stay.

**📖 `.claude/check-cutoff.js` — RUN IT AFTER ADDING A BOOK.** A chapter that STOPS rather than ends
(Sep 2026, batch E43), and **the tell is terminal punctuation, the only one there is**: a truncated
chapter is not short — the Summa's Supplement q.95 lost 1,123 words and still ran to 20 KB — and it is
not ungrammatical, because every sentence but the last is whole. What it cannot be is properly ended.

  · **NEITHER OTHER STRUCTURAL SCANNER CAN SEE IT.** `check-twins.js` asks whether a chapter is the
    WRONG chapter; `summa-witness.js` whether an article is missing. A chapter that is the right
    chapter, correctly placed, and simply stops two thirds of the way through passes both — and
    passes every spelling sweep, the words it does have being correct.
  · **22 of 4,403 on its first run, five of them the Summa's, and all five the SOURCE's truncation**:
    each wiki page itself stops where Folio stopped, mid-sentence, with the MediaWiki parser report
    immediately after. Three were missing only a full stop, one six words, and Supplement q.95 the
    rest of its last article's answer and all nine paragraphs after it.
  · **THE OTHER SEVENTEEN ARE SETTLED BY ONE QUESTION: what does the NEXT chapter open with?** A
    lowercase word means the division simply falls mid-sentence and nothing is missing, which is the
    Satyricon's chapter 16 exactly. Eleven are VERSE (nine Rigveda hymns, two Ramayana cantos) where
    Griffith's last line often carries no stop; three are the Satyricon's sections; and Aesop's
    moral, Machiavelli's chapter 25 and a Canterbury colophon each want a page-image read to settle
    one mark. Read and recorded, not guessed at.
  · **AND E36's WITHIN-CHAPTER DUPLICATION CHECK, RUN OVER THE SHELF, COMES BACK CLEAN** — 13
    findings in 91,149 paragraphs and every one legitimate: the Poetic Edda's asterisk divider, the
    Summa's own short formulae sitting exactly in the band E36's length bar excludes, and the Prose
    Edda quoting one skaldic stanza twice under two kennings with a fresh attribution each time.
    Recorded here so nobody runs it again expecting a yield.

**A FOOTNOTE MARKER IN A COLUMN THAT HAS NO FOOTNOTES** (Sep 2026, batch E47). Folio's reader folds
notes under the TRANSLATION alone, so `writeOriginal` throws an original's editorial notes away — and
for months it kept the marks they left behind: **483 in the Old English Beowulf and 84 in the Greek
Herodotus, against zero notes on either side.**

  · **app.js DOES NOT IGNORE THEM.** `wireFootnotes` takes its list from the first `.src-note` on the
    page — the TRANSLATION's — then walks every `sup.fn` in document order, the original column's
    included; any whose number is at or under that count becomes a CONTROL pointing at that note. **369
    of the 567 were clickable**, offering a note about the English on a word of the Old English. Fitt 28
    of Beowulf drew twenty against the translation's ten, the first on `heal-reced`.
  · **THE RULE IS UNIVERSAL BECAUSE THE REASON IS**: measured over the shelf, no original-language file
    carries a single note, and none can while the reader has one fold and gives it to the translation.
    The strip runs in `writeOriginal`, beside E45's escaped-tag sweep and for the same reason.
  · **`book-audit.js` CHECKS IT ON THE ORIGINAL SIDE ONLY** — on the translation side a marker pointing
    at the book's own note is the apparatus working.
  · **It was found by asking five cheap questions of the whole shelf at once**, of which only two were
    then READ — see the entry below, which reads the other three. The probe's "nearly empty chapter"
    test counted WORDS and reported twenty-eight Chinese chapters of 5,765 characters as near-empty:
    **a length is not a word count in every script.**

**AND E28's LOST SPACES, FINISHED** (Sep 2026, batch E54). **153 more**, all in the Latin Seneca and all
in the source. E28's 483 rows are nearly all SHORT pairs, because the sweep that found them looked for a
short word swallowed into its neighbour; the ones it left are long, and a twenty-letter Latin token reads
as a plausible word until you try to translate it.

  · **THE FILTER IS THE REUSABLE PART.** A bare split test returns **525 candidates and is useless**,
    because Latin's own morphology splits perfectly: the `-que` enclitic makes `voluptatemque` look like
    two words, and the prefixes make `transmittuntur`, `interemptorem` and `supervenerunt` look like two
    each. Excluding a split whose LEFT half is a prefix or whose RIGHT half is a bound ending takes it to
    **145**, and at that size every one can be read. **Every survivor before letter 84 is a real Latin
    word**, which is the confirmation that the fault is the transcription's last quarter, not the language.
  · **THREE BLIND SPOTS, EACH DIFFERENT.** `modiceaegrotandum` is in letter 85, so **E28's stated 101–124
    range was not the boundary**. `inreparabilisuita` has a half (*inreparabilis*) that occurs NOWHERE
    else in the column, so a corpus-internal attestation test cannot see it. And two more have a CRUX
    between the words (`~Eo~mortem`), which `lostSpaces` cannot express at all — its keys are letters only
    and `restoreLostSpaces` throws on anything else — so they went to `O.reFixes`.
  · **637 rows fired and none was reported dead**, which is that mechanism's own check and the argument
    for a declared row over a sweep. The English column is byte-identical; only the Latin moved.

**A CRUX IS NOT OCR DAMAGE, AND A BOOK MUST SAY WHAT ITS MARKS MEAN** (Sep 2026, batch E53). The Latin
Seneca prints **19 passages between tildes** — how its transcription renders the daggers a critical
edition puts round text the manuscripts hand down corrupt (`~servitus~`, `~aitarens malitia et ea
agitata~`, where *aitarens* is not a Latin word) — and **76 square brackets**, the opposite judgement,
text the editors think was added later. **The front matter explained neither**, so a reader met both
with nothing to say what they were; it does now.

  · **`book-audit.js` HAD BEEN REPORTING ALL 19 AS SCAN DAMAGE SINCE E33** — 21 of the 37 hits its
    sentinel check produces shelf-wide, which is why the other 16 had never been read. **A scanner whose
    findings nobody reads has stopped working.** The mask is BY SHAPE, not by book: a crux wraps whole
    words between a tilde pair, where the damage the check exists for sits INSIDE a word (`jatave~as`),
    so it leaves every real finding standing.
  · **THE TWO REAL ONES WERE IN THE RIGVEDA, IN ONE SENTENCE**: `jatave~as` for *Jatavedas*, which the
    book spells correctly 112 times, and `Trce-fed` for *Tree-fed* in the next clause — E15's c/e family.
  · **AND E28's LOST SPACES ARE NOT FINISHED.** The four hits the mask leaves are all in letter 123 and
    all are a crux run hard against the next word (`~Eo~mortem`), with `uoluptatesrecepturae` beside
    them. Measured conservatively — a 15-letter token occurring once whose halves each occur three times
    or more — there are 13 across seven letters, **all inside 101–124, the range E28 covered**.
  · **`.claude/book-cache/canterbury-tales/en-text.txt` DOES NOT MATCH THE SHIPPED ENGLISH**, so the
    Canterbury Tales' eight sentinel hits could not be verified and were not repaired. Where the cache
    was found at all it reads differently from the book. **Check a cache is the book's own witness before
    correcting against it.**

**AND THE SAME FAULT ONE LEVEL UP: CLAUDE.md'S OWN FIGURES** (Sep 2026, batch E51). E49 checked a
book's account of itself; `CLAUDE.md` is the repository's, it is the only operational memory a cloud
session has, and **twenty of the forty-one figures in it that can be measured were wrong** — the
collection index table four times out of date in places, app.js's size and shape, the importer's own
layout count ("twenty-two" against twenty-six), the language decks' files and weight, and one suite's
assertion count pinned at two different numbers. `node .claude/check-claims.js` is the measure.
**`app-map.js` was carrying two stale figures in its own prose too** — "128 dashed banners" against
159, and "only 14 things are put on `window`" against 27, hardcoded in the output of a script whose
whole job is to measure app.js. Both are measured now. **Run check-claims after any batch that changes
a count CLAUDE.md states**, which for this file's work means the book and original totals and the
layout count.

**AND THE OTHER KIND OF CLAIM A FRONT MATTER MAKES: WHAT IS WRONG WITH THE BOOK** (Sep 2026, batch
E50). A count can be checked; a sentence saying a chapter stops, a column is untranslated or an edition
leaves lines out cannot, because no count disagrees with it. Swept by their vocabulary — *missing,
absent, omitted, empty, breaks off, unnumbered, no original, gap* — there are **106 such sentences in
48 books**, and every one was read. **105 are right**, several of them verifiable outright against
`check-pairing.js` (Medea's two empty cells, the Oedipus's three, the Confessions' Book I 19–20,
Thucydides 8.61, the Ramayana's three Sanskrit-less cantos, the Rigveda's three suppressed passages).

  · **THE ILIAD'S WAS WRONG, AND IN TWO WAYS.** It said the Greek loses "four lines of book 9
    altogether and four more in book 8", which is **ten lines across four books**: 8.548 and 550–552
    are in Perseus's file wrapped in `<del>` and dropped with the mark that disowns them, while
    9.458–461, **11.543 and 14.269** are absent from the numbering outright — the last two unmentioned.
    The two mechanisms are different and had been merged, which is why the count came out wrong: one
    leaves the `<l n>` sequence complete and the other puts gaps in it.
  · **AND NOTHING "STANDS EMPTY" IN EITHER HOMER**, which is what both front matters said. That is the
    wording the genuinely one-sided books use (the Confessions, Thucydides, Medea, the Oedipus); here
    the Iliad's columns carry 425 numbered places each and the Odyssey's 288 each, and both rebuilds
    report *0 English and 0 Greek left unpaired*. What a reader meets is a Greek block shorter than its
    own numbering spans, never an empty cell.
  · **THE MEASURE THAT FOUND IT IS NOT A SHELF-WIDE INSTRUMENT, and that is recorded rather than
    shipped.** *Does this column print every line its numbering claims?* is answerable only where the
    numbering counts that column's own lines — Homer alone here. Elsewhere the marks number a different
    text and the noise is total: Ovid's Latin reports 658 short and its English 4,315 over, the Poetic
    Edda 4,691, the Rigveda 9,458, and a lyric line set across two printed lines counts twice, which is
    most of Antigone's 98. A checker reporting thousands of legitimate rows to find two real ones is one
    nobody runs.

**A BOOK'S FRONT MATTER COUNTING WHAT THE BOOK NO LONGER HOLDS** (Sep 2026, batch E49). Every book
opens by counting things — "124 letters", "614 questions", "404 chapters on each side" — and nothing
had ever compared one of those hand-written figures to the file. Measured over 154 counted claims in
48 books, one book was wrong, three times over.

  · **A REPAIR DOES NOT TRAVEL TO THE PROSE THAT DESCRIBES IT.** E38, E39, E40 and E41 put 31 articles
    of the Summa back — 3,094 to 3,125 — and none of them touched the sentence in its front matter
    that counts them. **When a batch changes what a book HOLDS, grep that book's `about` for the
    figure**, exactly as a card correction is grepped through to its date line.
  · **AND THE WORSE HALF IS NOT A COUNT AT ALL.** The same front matter went on telling the reader that
    fourteen of its questions were missing an article heading and could not be cited from the page,
    which those same batches had made untrue — every one of the 614 now carries a clean run from 1 to
    its own stated number. A book apologising for a defect it no longer has is worse than a wrong
    total, and no check can see it, because no count disagrees with it.
  · **TWO TOTALS FOR ONE BOOK NEED RECONCILING IN THE PROSE**: the Summa's front matter says "614
    questions" and "the 611 questions" in the same file, and both are true — 611 in the five Parts,
    plus the Appendix's three.
  · **`.claude/check-counts.js` IS THE PROXY**, report-only. The signal is the NEAR MISS, since a
    figure far from any count is nearly always about something else; a count under 40 is not tested at
    all (measured: 22 rows without that floor, 4 with it), a hedged figure is passed over, and the
    legitimate near misses are declared with their reasons under `check-citations.js`'s
    `CROSSREF_WRONG` rule. **Its blind spots are in its own header**: it found one of the four things
    E49 repaired, and cannot see a sentence that counts with a pronoun ("forty-three of them", in
    Beowulf) or a claim about a book's condition rather than its divisions.

**AND ITS MIRROR: A NOTE IN THE FOLD THAT NO MARKER POINTS AT** (Sep 2026, batch E48). One on the whole
shelf, and it is not a footnote at all: Perseus tags the Loeb's one-line ARGUMENT of the *Lysis*
`type="Com"` — *"Socrates relates a conversation he had in a wrestling-school"* — and prints it ahead of
section 203's first paragraph, so the dialogue shipped with fourteen entries in its fold and thirteen
markers numbered 2 to 14.

  · **THE MECHANISM IS POSITION, NOT SHAPE.** `teiSectionProse` lifts every note out where it stands and
    then keeps **only what is inside a `<p>`**. A note standing outside one keeps its text and loses its
    marker. So the check that matters is not "is this note of an odd type" but "did this note's marker
    survive its own extraction", and `teiSections` asks exactly that, per chapter, every run.
  · **NOTHING LOOKED BROKEN, WHICH IS WHY IT LASTED.** app.js is deliberately graceful here —
    `wireFootnotes` gives an entry nothing cites a plain number rather than a jump to nowhere — so the
    page renders correctly and the loss is one of MEANING: a summary of a whole dialogue presented as a
    footnote on nothing.
  · **THE REPAIR SAYS WHAT THE MARKUP SAYS.** `type="Com"` joins `place="inline"` as a note that is not
    a footnote, set as **its own italic paragraph** rather than in the flow, because a headnote outside
    a paragraph cannot survive that sweep at all. **Deliberately not dropped**: dropping satisfies every
    check in one line and loses editorial text the reader has, so the browser test asserts the fold
    clean AND the argument present.
  · **`book-audit.js` ASKS IT OF THE WHOLE SHELF**, the mirror of the original-side check above. A
    chapter carrying a BARE marker is reported as such rather than counted — all 16,006 markers on the
    shelf are explicit, so reading order does not enter into it.
  · **PROVED INERT ON THE ONLY SIBLING.** `teiSectionProse` is shared by Plato and Suetonius alone; both
    the twelve lives' columns and the Greek Plato rebuilt byte-identical, and the English Plato changed
    by 11 bytes in one chapter of thirty-five. The guard was proved to FIRE by disabling the rule and
    rebuilding.

**MARKUP THE SOURCE ESCAPED, WHICH THE READER SEES AS CHARACTERS** (Sep 2026, batch E45,
`dropEscapedTags` / `dropEscapedTagsIn` / `reportEscapedTags`). Eight tags shipped for months —
`<poem>` opening two laisses of the Song of Roland, `<poem>` and a mangled `<§/poem>` round a quotation
of Horace in the City of God's Latin, a raw `<A HREF="errata.htm#0">…</A>` in two Rigveda hymns. The
escaping is MediaWiki's own in every case, so the fault is the transcription's and the repair is Folio's.

  · **THE DISCRIMINATION IS THE WHOLE RULE.** A critical text supplies words the manuscripts lack
    inside angle brackets — Godley's `<Pisidians>`, Ross's `<are not wicked>`, and the Latin Seneca's
    ninety-odd including **`<a>`, which is a preposition AND a tag name**. 166 such passages stand on
    the shelf and every one is the edition. So the rule has three tests, each safe alone: a CLOSING
    tag, a tag carrying an ATTRIBUTE, and a MediaWiki extension tag from a DECLARED list. Measured
    before anything was rebuilt: 166 survive, 8 go.
  · **IT RUNS AT THE WRITE, NOT IN `stripTags`, and that was the second attempt.** `stripTags` looks
    like the one place every branch passes through — 21 call sites — and the Rigveda's `suktaBody`
    flattens its page with a blunt regex of its own, so the first version did nothing at all for the
    book with half the occurrences and said nothing about it. **A "single choke point" is a claim to
    measure, not to assume.**
  · **THE COUNT IS PER OUTPUT FILE and took three tries.** Counted inside `stripTags`, the Song of
    Roland's two were counted twice and printed under its Old French, because that branch re-extracts
    the English page to compare line counts; counted once per run as a maximum, the Rigveda's anchor,
    which stands in two hymns, counted one.
  · **`book-audit.js` CARRIES THE SAME THREE TESTS**, so what REMAINS on the shelf is measured on every
    run where what was REMOVED is only reported by the run that removed it.

**`O.reFixes` — AN ORIGINAL-LANGUAGE COLUMN'S OWN CORRECTION TABLE** (Sep 2026, batch E45). `BOOK.reFixes`
is English and runs through `correctRaw`, which also applies `applyRoman` and `applyGlyphs`; neither
belongs anywhere near a Latin, Greek or Sanskrit column, which is why the original branches have always
been right not to call it — and what they had instead was **nothing**, so a defect in an original could
only be recorded. `O.reFixes` is a declared `[regex, replacement, why]` list and nothing else, applied in
`writeOriginal` where all three gathering branches meet, on the extractor's own output rather than on the
page, counted and reported with DID NOT FIRE like the English's. Its first use puts back **eight words of
Augustine** that the City of God's Latin transcription lost between Horace's ode and the sentence that
answers it — see `docs/book-text-plan.md` for the four witnesses and for the two things deliberately not
restored.

**📖 `.claude/check-pairing.js` — RUN IT AFTER ADDING AN ORIGINAL-LANGUAGE COLUMN.** The two columns
paired the way the reader's page pairs them (Sep 2026, batch E44), and it is the first thing on this
shelf to ask the question in **app.js's own terms** rather than in the importer's.

  · **THE FAULT IT WAS WRITTEN FOR IS INVISIBLE TO EVERY OTHER CHECK.** Thucydides shipped for
    three weeks pairing **7 of its 1,826 sections**: it is the only book here whose columns come from
    different extractors, and each wrote a locally correct sort key — the Wikisource rule a bare
    `<span class="bk-n">34</span>`, `teiBookChapters` a `data-n` on every marker of every book it
    reads. app.js pairs on `parseInt(data-n ?? text)`, so the English offered 1..146 against the
    Greek's 100..14600. Both columns complete, both correctly numbered, both printing the same figure
    in the same place, and the page rendering every English chapter beside an empty cell and then
    every Greek one.
  · **THE IMPORTER'S OWN RECONCILIATION SAID THEY PAIRED PERFECTLY, BECAUSE IT COMPARED THE LABEL.**
    That check exists so a pairing is verified against the files that shipped rather than asserted
    from the entry, and it read the figure the marker PRINTS. Both print "34". It compares the KEY now
    and reports the label — "121A", not 12101, being what a human reading the run needs. **A check
    that reads a different field from the one the reader's page reads is not a check**, which is the
    third time in seven batches an instrument has agreed with a fault.
  · **THE RULE IS SLICED OUT OF app.js BY TEXT and the script stops if it is not there**, as every
    other checker here slices what it tests. A scanner quietly measuring a rule the page has stopped
    using is precisely the fault it exists to catch, and its own first cut did it — reading the
    marker's visible text only, which found Thucydides for the wrong reason and would have found
    nothing had the missing key been on the Greek side.
  · **IT SEPARATES A GAP FROM A FAULT.** 107 sections across the shelf draw with one side empty, which
    is 0.4% of 25,379 rows and is two editors dividing a text differently; a book pairing fewer than
    half its sections is called out on its own line. All 107 were already recorded in their books'
    entries before this was written — Herodotus's athetised 6.122, Suetonius's 58/59/60 run together,
    the Confessions' two untranscribed chapters, the Aeneid's five cards, Boethius's deliberate
    `data-n="0"` summaries — so **an instrument that reproduces a known residue exactly is one worth
    believing about the one thing it adds.**
  · **CHAPTER-LEVEL PAIRING IS A DIFFERENT AND MUCH HEALTHIER QUESTION, counted apart and in both
    directions.** 31 of the 32 books pair every chapter; the Ramayana has three English chapters with
    no original and every section of the rest pairs, so folding the two counts together would make
    each sentence untrue of the other. The reader reads a level down.

**📖 `.claude/check-twins.js` — RUN IT AFTER ADDING A BOOK.** The Summa's duplicated-chapter check,
generalised to the whole shelf (Sep 2026, batch E42), and it is the one fault no other checker here
can see: **the wrong chapter is perfectly good prose**, and what gives it away is a fact about the
BOOK rather than about any sentence in it. It found Aesop's fable 122, *The Old Lion*, carrying fable
121's text — scan page 90 holds three fables and Wikisource's page for that one transcludes the first.
Over the shelf: 4,397 chapters compared pairwise, one pair.

  · **IT COMPARES RUNS OF EIGHT WORDS, NEVER VOCABULARY.** Two chapters of one work share their
    author's entire vocabulary, so a bag-of-words test scores every pair high and finds nothing.
    Aquinas closes 54 articles with one identical sentence and no pair comes near the bar.
  · **THE WITNESS FOR THE REPAIR IS THE SCAN PAGE THE BOOK IS TRANSCRIBED FROM**, which is why it
    validates EXACTLY where every other supplied text on this shelf validates at 99-point-something:
    run on the fable printed beside it, the extractor produces a byte-identical string. Gutenberg's
    Townsend (ebook 21) was refused as an American reprint — `clamor` for `clamour`, small capitals,
    a clause reordered in the very fable used to check it.
  · **THE SIBLING TITLE-CHECK DOES NOT TRANSFER, and it is recorded here so nobody builds it twice.**
    `summa-witness.js` also reads each chapter's title against its own opening; over the shelf that
    flags 123 of 1,979 chapters and essentially all are legitimate — Seneca's letter titles are the
    translator's, Sophocles is divided into "Episode, lines 883–943", the Ramayana transliterates a
    name one way in a title and another in the verse. **A title check only works where the title is a
    claim about the text**, which the Summa's are and most books' are not.

**📖 `.claude/summa-witness.js` — RUN IT AFTER ANY CHANGE TO THIS BOOK.** The fourth scanner, and the
only one that can see text that is simply gone. Three checks: articles against the witness, each
chapter's TITLE against its own PROLOGUE (two independent statements of one fact — this is what finds
a question standing in another's place), and any two chapters carrying byte-identical text. The last
two need no witness, which is why they reach the Supplement and the Appendix, where 102 of the 614
questions have none.

  · **READ THE HEADING'S ORDINAL WORD, NEVER ITS BRACKET.** Gutenberg heads an article
    `NINTH ARTICLE [I, Q. 19, Art. 8]`, and the two disagree **seventeen times** across the four
    volumes; the bracket also writes `I.` for `I,`, `A.` for `Art.` and sometimes omits the part
    letter. Keyed on the bracket the first run reported 33 questions where Folio has an article the
    witness has not, and every one of the 33 was the checker's own. **A comparison between two
    witnesses reports the weaker one's faults as the stronger one's** until it is hardened, which is
    E37's lesson in a new subject.
  · **EVERY DISAGREEMENT IS ADJUDICATED, AND THE REPORT IS BY KIND** (Sep 2026, batch E46). A count
    says two books disagree and not which is wrong. So each is settled by the one question that
    settles it — does the other book have this text at all? — giving three kinds: an article missing
    from Folio entirely, one present but unnumbered, or one where the OTHER book's heading or citation
    is at fault. Only the first two are Folio's, and today there are **none of either**: all sixteen
    standing disagreements are Gutenberg's, three of them citation typos (`[I, Q. 4]` for q.42,
    `[I, Q. 109]` for I-II q.109, `[II-II, Q. 5]` for III q.5 — each of the first two producing TWO
    findings, since the article is filed under a question it does not belong to and missing from the
    one it does) and twelve headings it does not print.
  · **THE PROBE IS FIVE RUNS OF SIXTY CHARACTERS, NOT ONE.** A lone mid-article probe reported III q.5
    art 4 missing from a witness that plainly has it: it had landed on a scripture reference, and **the
    two transcriptions differ most in their citation apparatus**. A match anywhere is the answer.
  · **`--selftest` ASKS WHETHER THE ADJUDICATOR IS BLIND OR DEAF**, because "every disagreement is the
    other book's fault" is exactly what a probe matching everything would say. Articles Folio has, in
    questions the two agree about, must be FOUND in the witness and must be reported MISSING once
    Folio's copy is removed. 33 of 33 and 33 of 33.
  · **IT EXITS 0 WHATEVER IT FINDS.** It is a measure, like `card-focus.js`, not a gate: what remains
    is the other book's, and a permanent red teaches everyone to ignore it.

**TWO MORE SHAPES OF DUPLICATION, AND THE FOUR CASES THAT LOOK IDENTICAL AND ARE NOT** (Sep 2026,
batch E36, `dedupeArticles`). E35 put back two articles the Summa's transcription had lost; fifteen
paragraphs still stood twice. Read out they are two faults, both a transcriber's paste gone astray:

  · **THE TAIL OF THE NEXT ARTICLE, PASTED AT THE END OF THIS ONE.** In I q.108 and I q.109 the last
    two paragraphs of one article are the last two of the NEXT one, the first of the pair truncated —
    so article 1 of q.109 ends by answering objections it never raised. **Four paragraphs in the whole
    book, in two questions, both read against the wikitext.** The truncated half is caught as a SUFFIX
    of a paragraph in the next article, which is what a half-pasted block is.
  · **A RUN OF PARAGRAPHS SET TWICE IN A ROW.** I-II q.20's page carries **seven article headings for
    a six-article question** — article 5 set twice, the second under article 6's number, the real
    sixth pushed to a seventh — so eleven paragraphs stand twice; and two questions have one paragraph
    typed twice. **Three runs in the whole book, all three checked in the wikitext.**

**THE LENGTH BAR IS THE WHOLE OF WHAT MAKES THE FIRST RULE SAFE, AND IT IS MEASURED.** Six article
boundaries in the Summa end with a paragraph that also stands in the next article, and **four of them
are not damage at all**: they are the work's own closing formula — *"This suffices for the Replies to
the Objections"*, which the book prints **55 times** — so two adjacent articles ending the same way is
Aquinas's convention rather than a paste. The four run **48 to 66 characters** and the two real faults
**213 and 416**, so the bar sits in 147 characters of open ground. **A rule that fires six times where
two are wrong is not a rule; the measurement is what turns it into one.**

**AND IT SPLICES RATHER THAN REASSEMBLES.** The first cut rebuilt each chapter from its paragraphs and
the book **grew by 45 KB** — the whitespace between every paragraph in 614 questions, changed for
nothing, and a diff saying nothing on every line. Dropping character ranges out of the original html
leaves the file byte-identical everywhere the rule did not fire: **four lines of `books/` changed, and
they are the four questions that were read.** A rule that touches a file it had no finding in cannot be
proved inert, whatever it did to the text.

> **THE AUDIT'S REPEATED-PARAGRAPH CHECK NOW HAS TWO KNOWN FALSE FAMILIES, and both are the same
> lesson.** The Summa's closing formula is one. The other is in the Latin Bede: book 1 quotes several
> of Gregory the Great's letters, and two of them carry the identical dating clause — *"Data die X.
> Kalendarum Iuliarum, imperante domino nostro Mauricio Tiberio…"* — because they were sent on the
> same day, one closing *reverentissime frater* to a bishop and one *domine fili* to a king. **A work
> that repeats itself by convention looks exactly like a transcription that repeats itself by
> accident, and only reading the two occurrences apart tells them apart.**

**THE CACHE MARKER WAS TELLING A HALF-TRUTH, AND THE DEAD-ROW REPORT LIED ABOUT FIVE LIVE ROWS**
(Sep 2026, batch E37). A sweep of the whole shelf — every one of the 32 books that carries a
correction table, rebuilt and its report read — returned **24 dead romanisation rows in the Three
Kingdoms** and nothing anywhere else. Every one of the 24 names is CORRECT in the shipped book: Guan
Yu 589 times, Zhao Yun 357, Lü Bu 403. So the rows were not broken, and the report was.

  · **THE CAUSE IS E29 HALF-APPLIED.** That batch moved the correction chain to run on the extracted
    prose so a row would fire on every run — and corrected the TITLE where `sanKuoHead` reads it,
    which is *before* the record is cached. So a cache record marked **`raw: 1`** — E30's marker,
    meaning *this holds the extractor's own output and not a corrected copy* — had a raw `html` and a
    corrected `t`. Five of this book's romanisation rows fire **only on chapter heads**, because the
    printing drops the umlaut there and nowhere else (`Lu Pu` for *Lü Pu*, `Kuan Yu` for *Kuan Yü*);
    on a cached run they met a head already converted and reported themselves dead.
  · **THE DANGER IS THE HOUSE RULE ITSELF.** *Every declared row must fire; a dead row is a defect.*
    A session following it would have deleted five live rows, and **eight chapter titles would have
    gone back to Wade-Giles at the next `--force`, with the build saying nothing**. E30 taught that a
    dead-row report is evidence about the text in hand rather than about the source; this is the same
    lesson one level down — **it is evidence about the CACHE, and a marker that overstates what the
    cache holds makes it evidence about nothing.**
  · **THE FIX IS A VERSIONED MARKER, and it had to be.** The title is now cached raw and corrected on
    the way out, beside the html and the notes. But a record written before that says `raw: 1` and its
    title is ALREADY corrected, so correcting it again applies `applyRoman` twice — which is not
    idempotent, and which E30 caught doing exactly this to 974 names in the body. Measured before the
    marker was bumped: **seven titles moved, `Tao` → `Dao`, `Pi` → `Bi`, `Chao` → `Zhao`**, every one
    of them a name that was already right. A `raw: 2` record gets its title corrected here; a `raw: 1`
    record does not, and a refetch is what makes it honest.
  · **PROVED BY REFRESHING THE FIVE BOOKS IT CAN REACH** — the wiki-walk books that carry a `roman`
    table, since `fixes` and `glyphs` are idempotent and cannot double-apply. All five rebuild
    **byte-identical**; the Three Kingdoms goes from 2,076 of 2,100 declared names firing to **2,100 of
    2,100**, and from 24 dead rows to none. The cache for chapter 3 now holds the head as the printing
    sets it — *"Tung Cho Silences Ting Yuan: Li Su Bribes Lu Pu."* — which is the plain-u form those
    five rows were written for, and the evidence that they were never redundant.

Recorded and not repaired: the Book of Documents and the Book of Rites both warn that **the
blackletter pre-pass matched nothing**. Every romanisation row in both books fires, so no name is
going unconverted today; what is unknown is whether Wikisource has dropped the `en-Latf` spans the
pre-pass looks for, or whether the flag has simply outlived them. It wants a page fetched and read.

---

## E55 — a mark used for two things, and a sweep keyed on the worst-read part of a head

**`<add>` in a Perseus TEI file is not always a supplement.** The vocabulary note above says it is the
editor's own words, kept because the constituted text needs them. Ihm's Suetonius uses the same element
for the **marginal reference** printed beside a quotation, and unwrapped it lands inside the sentence:
`de Officiis tertio libro 82 semper Caesarem` — book 82 of a work with three — and `omitto Calui Licini
FPR p.322 notissimos uersus`, which makes Suetonius cite a nineteenth-century collection of fragments.

`teiInline` now drops an `<add>` shaped like a reference. **The discriminator is a digit**, and it was
measured before it was written: **355 `<add>` elements across the eight books that carry any, both
columns**; nine contain a digit and every one is a reference, and **not one supplement anywhere contains
a digit**, a supplement being words. A second rule takes the two that spell their number in Roman,
anchored on an abbreviation stop before the numeral. Eleven match, all in Divus Julius.

**The rejected first attempt is the part to remember.** Treating an internal full stop as the mark of a
reference selects eleven of Plato's Greek supplements too — whole speeches of the *Alcibiades* that
Burnet supplies — so it would have deleted lines of Plato to tidy Suetonius's margin. `teiInline` is
shared by every TEI book on the shelf; **measure across all of them before touching it.** The change was
proved by rebuilding all 17, 34 generated files, of which one changed.

The reference takes the space **before** it and leaves the one after — the only arrangement that closes
the gap both mid-phrase and before a colon.

**`HEAD_NUM` in `extractJourney` is keyed on the page number, which is the part of a running head a
scanner reads worst**: small, isolated type at the outer edge of the leaf, so it takes both the dirt and
the bad guesses while the title beside it comes through readable. Three heads survived — `113` read as
`US`, and two numbers carrying a mark off the page edge. Two narrow widenings, each measured over the
whole book: `S` joins the trailing class, and a number may carry up to two characters of dirt **only
where it really contains a digit**. Without that proviso the rule reads `CHAPTER I.` as a head and
deletes the chapter markers the reader is built on — three of them.

**`runningHead` now takes a list**, for a head whose page number the scan set as a block of its own.

**What does NOT work, and it is the obvious idea**: identifying a running head by matching the line
against the book's own chapter titles, which is E34's plate rule one table over. Loosely matched it
proposes deleting 33 lines, most of them chapter headings, because this book's titles are short and share
their vocabulary; exactly matched it finds 15 occurrences of a title inside its own chapter of which
**one** is furniture. **A plate caption is a distinctive phrase; a chapter title is made of the words its
chapter is about.**

**And removing a head does not remove the page break it sat in.** The blank lines still split the
sentence, and the block-rejoining pass closes that only where the second half opens lowercase. The
general fix — join when the first half leaves a parenthesis unclosed — finds two breaks in the book and
one is real, the other being a list of hells where `(5.` is a 6: **in an OCR a parenthesis is as likely
to be dirt as punctuation.**

---

## E56 — search for another scan before deciding a book cannot be checked

**The Canterbury Tales was corrected by inference for ten batches because its entry assumed one
transcription existed. Archive.org holds eight scans of the same 1912 volume.** Reading ours against
two of them settled in an afternoon what inference had left standing, including two passages inference
could never reach — a lost place-name (`* ^en^s` is **At St. Denis**) and a lost word (`s^sput` is
**soul**). `node .claude/witness-check.js` is that comparison, with the reasoning in its header.

**BEFORE writing "only one copy of this book has ever been transcribed" in an entry, search.** The
Journey to the West really does have one (checked again in this batch, over archive.org's whole
1900–1935 range) and its front matter now says so; that is a measured fact rather than an assumption.

**WHERE IN THE CHAIN A ROW RUNS DECIDES HOW TO WRITE IT.** Thirty-five of E56's forty-four Chaucer
rows failed silently on the first build, drafted against the SHIPPED text. This book's corrections run
on the RAW, whose words carry double spaces and break across lines, so every multi-word row missed;
two more needed anchoring past a line-break hyphen, and one had to be written against the form an
EARLIER row in the same chain leaves behind — `correctRaw` is
`applyRoman(applyReFixes(applyFixes(applyGlyphs(…))))`, so a `fixes` row has already run by the time a
`reFixes` row sees the text. **Draft against the text the row will actually see; the dead-row report
is what tells you when you have not.**

**A WITNESS IS A QUESTION, NOT A VERDICT** — E46's lesson about the Summa's, and it held here. Two
independent OCRs of one printing agree on the same error often enough to matter (`heginneth` for
`beginneth`, `LaWy` for `Law`), so six of the thirty-eight reader-visible findings were not repairs.
And a majority is not a proof: `Prioress's` against two scans' `Prioresses` was left alone, because an
OCR dropping an apostrophe is as likely as one inventing it and the heading reads correctly either way.

**FILTER TO WHAT THE BOOK SHIPS.** A source volume usually holds more than Folio takes from it — that
one is Chaucer's complete poetical works — so 161 of the 199 findings were in matter no reader can
reach. Without that filter the list is not readable one row at a time.


---

# The E48–E56 batch findings, moved out of `CLAUDE.md` (2026-09-11)

**READ BEFORE ADDING A BOOK OR TOUCHING ANY EXTRACTOR.** The full account of the importer rules as it
stood in `CLAUDE.md` until it was moved here verbatim: what each fault looked like on the page, the
measurements that settled each discriminator, and the generalisations that were tried and do not work.
The RULES stay in `CLAUDE.md`, in their imperative form.

· **MARKUP THE SOURCE ESCAPED IS DROPPED AT THE WRITE, AND THE EDITOR'S ANGLE BRACKET IS NOT**
  (`dropEscapedTags`). Eight tags reached readers as characters — `<poem>`, a raw `<A HREF=…>` —
  while a critical text supplies words the manuscripts lack INSIDE angle brackets: Godley's
  `<Pisidians>`, Ross's `<are not wicked>`, the Latin Seneca's ninety-odd including **`<a>`, a
  preposition and a tag name at once**. 166 of those stand on the shelf, so the rule is three narrow
  tests — a CLOSING tag, an ATTRIBUTE, a DECLARED extension-tag name — and nothing else. It runs in
  `writeEnglish`/`writeOriginal` and NOT in `stripTags`, which 21 call sites make look like the one
  choke point and which the Rigveda's own flattener bypasses; `book-audit.js` carries the same three
  tests over the shipped shelf.
· **AN ORIGINAL-LANGUAGE COLUMN HAS ITS OWN CORRECTION TABLE, `O.reFixes`** — declared rows and
  nothing else, applied in `writeOriginal`. `BOOK.reFixes` is English and drags a romanisation pass
  and a glyph table with it through `correctRaw`, which is why the original branches never called it
  and why, until Sep 2026, a defect in an original could only be recorded.
· **AN ORIGINAL-LANGUAGE COLUMN CARRIES NO FOOTNOTE MARKER, BECAUSE IT CARRIES NO NOTES.** The
  reader has one fold and gives it to the translation, so `writeOriginal` drops an original's notes —
  and until Sep 2026 kept their markers: 483 in the Old English Beowulf, 84 in the Greek Herodotus.
  `wireFootnotes` reads its list from the page's FIRST `.src-note`, which is the translation's, so
  369 of them became clickable links offering a note about the English on a word of the Old English.
  Stripped in `writeOriginal`; `book-audit.js` checks it, on the original side only.
· **AND THE MIRROR OF THAT: A NOTE THE FOLD CARRIES THAT NO MARKER POINTS AT** (Sep 2026, batch
  E48). `teiSectionProse` lifts a note out where it stands and then keeps only what is inside a
  `<p>`, so a note standing OUTSIDE one keeps its text and loses its marker. It happened once on the
  whole shelf and it was not a footnote at all — Perseus tags the Loeb's one-line ARGUMENT of the
  *Lysis* `type="Com"` and prints it ahead of section 203, so the dialogue shipped with fourteen
  entries and thirteen markers numbered 2 to 14. **Nothing looked broken**: `wireFootnotes` gives an
  uncited entry a plain number rather than a jump to nowhere, so the loss is one of meaning. The
  rule now reads `type` as it already reads `place` — the argument is set as its own italic
  paragraph at the head of its section, which is where the printed page puts it and the only place
  that sweep can keep it — and it is deliberately NOT dropped, since dropping loses editorial text
  the reader has. `teiSections` warns on any note whose marker did not survive, and `book-audit.js`
  asks it of the whole shelf.
· **A BOOK'S FRONT MATTER COUNTS THINGS, AND A REPAIR DOES NOT TRAVEL TO IT** (Sep 2026, batch
  E49). Four batches put 31 articles of the Summa back — 3,094 to 3,125 — and none touched the
  sentence in its `about` that counts them; worse, the same front matter went on telling readers
  that fourteen of its questions were missing an article heading, which those batches had made
  untrue, and **no count anywhere disagrees with a sentence like that**. **When a batch changes what
  a book HOLDS, grep that book's `about` for the figure**, as a card correction is grepped through
  to its date line. `node .claude/check-counts.js` is the proxy — report-only, the NEAR MISS being
  the signal, a count under 40 untested and the legitimate misses declared with reasons — and its
  own header states the three things it cannot see.
· **A CORPUS-INTERNAL SPLIT TEST CANNOT FIND A RUN-TOGETHER WHOSE HALVES ARE RARE, AND LATIN'S OWN
  MORPHOLOGY DROWNS IT** (Sep 2026, batch E54, finishing E28). 153 more lost spaces in the Latin
  Seneca. A bare test — a token occurring once that splits into two words the column uses elsewhere —
  returns **525 candidates and is useless**: the `-que` enclitic makes `voluptatemque` look like two
  words and the prefixes make `transmittuntur` and `supervenerunt` look like two each. **Excluding a
  split whose LEFT half is a prefix or whose RIGHT half is a bound ending takes it to 145**, at which
  size every one can be read — and every survivor before letter 84 is a real Latin word, which is the
  confirmation that the fault is the transcription's last quarter rather than the language. Three
  escaped even that: one outside E28's stated range, one whose half occurs NOWHERE else, and two with
  a CRUX between the words, which `lostSpaces` cannot express (letters-only keys) and which went to
  `O.reFixes`. **637 rows fired and none was reported dead.**
· **A CRUX IS NOT OCR DAMAGE, AND A BOOK MUST SAY WHAT ITS MARKS MEAN** (Sep 2026, batch E53). The
  Latin Seneca prints 19 passages between TILDES — its transcription's daggers, round text the
  manuscripts hand down corrupt (`~aitarens malitia et ea agitata~`, where *aitarens* is not a Latin
  word) — and 76 SQUARE BRACKETS, the opposite judgement. **Its front matter explained neither**, and
  `book-audit.js` had been calling all 19 scan damage since E33: 21 of the 37 hits its sentinel check
  produces, which is why the other 16 had never been read. **A scanner whose findings nobody reads has
  stopped working.** The mask is BY SHAPE — a crux wraps whole words between a tilde pair, where real
  damage sits INSIDE a word (`jatave~as` for *Jatavedas*, which the Rigveda spells right 112 times).
· **…AND `book-audit.js` REPORTS ONLY WHAT NOBODY HAS JUDGED YET** (Sep 2026, batch E55, applying
  that lesson properly). Every standing finding on the shelf was read through and given a verdict;
  eleven turned out to be the printing doing its job — Richard's own cross-references, the Summa
  translators' citation of the *Phaedo*, Yule's `&c.` for *et cetera*, and Gregory's dating formula
  at the foot of two letters both written on 22 June 601. Those are DECLARED in `ADJUDICATED` with
  the reason beside each, and **a row matches only when the book, the check AND the matched text all
  agree** (`check-citations.js`'s `CROSSREF_WRONG` rule), so a new artefact in the same book still
  reports. The report went from 8 files to 3, and all three are unrepaired scan damage in books whose
  front matter says so. **THE DOUBLED-SPACE CHECK WAS RETIRED OUTRIGHT**, and not because its
  nineteen findings were benign but because IT CANNOT HAVE A REAL ONE: book prose is HTML, nothing
  on that path sets `white-space`, and HTML collapses a run of spaces, so the thing it names is
  invisible to every reader. **Before adding a check, ask whether its subject can reach a reader at
  all**; `&nbsp;` runs can and there are none on the shelf.
· **AND THE OTHER KIND OF CLAIM IT MAKES — WHAT IS WRONG WITH THE BOOK — HAS NO CHECK AT ALL**
  (Sep 2026, batch E50). A count can be compared to the file; a sentence saying an edition leaves
  lines out cannot. All **106 such sentences across the 48 books** were read and 105 hold; the
  Iliad's did not, saying its Greek loses eight lines where it loses **ten across four books**, two
  of them unnamed — because it had merged two different mechanisms, a line Perseus wraps in `<del>`
  (numbering intact) with one absent from the numbering outright. **And neither Homer has an empty
  cell**, though both front matters said "stand empty in the Greek column": the columns carry 425
  and 288 numbered places each and pair on every one. **Write what a reader would SEE**, and reserve
  that phrase for the books that really do draw one side blank.
· **ONE TEI MARK MAY BE DOING TWO JOBS, AND A RULE THAT KEEPS BOTH PRINTS THE APPARATUS AS THE
  AUTHOR'S WORDS** (Sep 2026, batch E55) — E53's finding in another vocabulary. `<add>` is the
  editor's supplement and is KEPT; Ihm's Suetonius also uses it for the MARGINAL REFERENCE beside a
  quotation, so ten of them stood inside the Latin, two of them saying something false — `de
  Officiis tertio libro 82` is book 82 of a work with three, and `ad Brutum 261 oratores enumerans`
  reads as a count of orators. **THE DISCRIMINATOR IS A DIGIT AND IT IS MEASURED**: all 355 `<add>`
  on the shelf were read, nine carry a digit and every one is a reference, and NO SUPPLEMENT
  ANYWHERE CARRIES ONE, a supplement being words. **The looser test written first would have
  deleted lines of Plato** — an internal full stop also selects whole speeches of the *Alcibiades*
  that Burnet supplies. They are DROPPED rather than set apart, unlike E48's argument, because a
  margin is not a place Folio's reader has: every in-flow position is a claim the edition does not
  make, and Thomson's English carries none of them.
· **A SWEEP KEYED ON A PAGE NUMBER IS KEYED ON THE WORST-READ PART OF THE PAGE** (Sep 2026, batch
  E55, the Journey). Three running heads survived `HEAD_NUM` — `113` read as `US`, and two numbers
  carrying a mark off the leaf edge — because the number is small isolated type at the outer margin
  while the title beside it comes through readable every time. Widened on the NUMBER's shape, twice,
  each measured over the whole book; the second widening needs its proviso that the number really
  contain a digit, **or `CHAPTER I.` is read as a head and the chapter markers are deleted**.
  **AND THE OBVIOUS GENERALISATION DOES NOT WORK**: matching the line against the book's own chapter
  titles — E34's plate rule one table over — proposes deleting 33 lines loosely matched, mostly
  chapter headings, and exactly matched finds 15 titles inside their own chapters of which ONE is
  furniture. **A plate caption is a distinctive phrase; a chapter title is made of the words its
  chapter is about.** Removing a head also leaves the PAGE BREAK it sat in, which still splits the
  sentence in two.
· **SEARCH FOR ANOTHER SCAN BEFORE DECIDING A BOOK CANNOT BE CHECKED** (Sep 2026, batch E56). The
  Canterbury Tales was corrected by INFERENCE for ten batches — the shelf as a dictionary, the
  rhyme, the Middle English facing it — because its entry assumed one transcription existed.
  **Archive.org holds EIGHT scans of the same 1912 volume**, and reading ours against two of them
  recovered what no inference could reach: `* ^en^s` is **At St. Denis** and `s^sput` is **soul**, a
  whole place-name and a whole word. `node .claude/witness-check.js` is that comparison — each token
  looked up by the three words either side, and only a position both witnesses resolve, agree on and
  differ from us at is reported. **A GLOBAL DIFF IS USELESS HERE**, three OCRs of one printing
  disagreeing in thousands of places; and **FILTER TO WHAT THE BOOK SHIPS**, since 161 of its 199
  findings were in the rest of Chaucer's complete works. **A WITNESS IS A QUESTION, NOT A VERDICT**
  (E46's lesson): two OCRs agree on `heginneth` for `beginneth`, and a 2-to-1 majority was still not
  enough to change `Prioress's`, a heading that reads correctly either way. The Journey really does
  have one transcription — re-checked in E56 — and its front matter now says so.
· **AND WHERE IN THE CHAIN A ROW RUNS DECIDES HOW TO WRITE IT** (same batch): 35 of E56's 44 rows
  failed silently, drafted against the SHIPPED text where that book's corrections run on the RAW,
  whose words carry double spaces and break across lines. `correctRaw` is
  `applyRoman(applyReFixes(applyFixes(applyGlyphs(…))))`, so a `fixes` row has already fired by the
  time a `reFixes` row sees the text. **Draft against the text the row will actually see**; the
  importer's dead-row report is what tells you when you have not.
· **A CHANGE TO A SHARED EXTRACTOR MUST BE PROVED INERT ON ITS SIBLINGS, BYTE-FOR-BYTE** — re-run
  every other book on that path and diff the generated files. That check has twice found a live
  fault in a book nobody was editing. **`teiInline` is the widest of those paths — 17 books, 34
  generated files** — and E55's `<add>` change was proved by rebuilding every one of them.

---

## The five book scanners, as they stood in CLAUDE.md's Testing section (2026-09-12)

**Read this before writing or changing a book scanner.** CLAUDE.md's Testing section keeps each one's
command, what it guards and its Re-run line; this is the account behind them, verbatim — what each check
compares, the approaches that find nothing, and the floors each measure was set at.

· `node .claude/summa-witness.js` — **the Summa against a second transcription of the same
translation**, the only scanner that can see text that is simply GONE. Three checks: articles against
the witness; each chapter's TITLE against its own PROLOGUE; and any two chapters with byte-identical
text — the last two needing no witness, which is why they reach the Supplement and the Appendix.
**Read the heading's ORDINAL WORD, never its bracket.** **EVERY DISAGREEMENT IS ADJUDICATED and the
report is by KIND**, a count saying two books disagree and not which is wrong. **The probe is five
runs of sixty characters, not one.** **`--selftest` asks whether the adjudicator is blind or deaf.**
It exits 0 whatever it finds. **Re-run after any change to that book.** Not part of the site.
· `node .claude/check-counts.js` — **a book's own account of itself, checked against itself**: every
book opens by counting things and nothing had ever compared one of those hand-written figures to the
file. **The signal is the NEAR MISS**, with two measured floors — a count under 40 is not tested, and
a figure the prose hedges is passed over — and the legitimate misses DECLARED with reasons, a row
excusing a claim only while the book, the claimed number AND the actual count all still agree. **Its
header states the three things it cannot see.** Report-only, exits 0. **Re-run after changing what a
book holds.** Not part of the site.
· `node .claude/check-cutoff.js` — **a chapter that STOPS rather than ends**, whose only tell is
terminal punctuation: a truncated chapter is not short and is not ungrammatical, every sentence but
the last being whole, so **neither other structural scanner can see it**. A finding is settled by
asking what the NEXT chapter opens with — a lowercase word means the division falls mid-sentence and
nothing is missing. Exits 0 whatever it finds. **Re-run after adding a book.** Not part of the site.
· `node .claude/check-twins.js` — **a chapter carrying another chapter's text, over the whole shelf**:
the wrong chapter is perfectly good prose, and what gives it away is a fact about the BOOK rather than
about any sentence in it. **It compares runs of eight words, never vocabulary** — two chapters of one
work share their author's whole vocabulary, so a bag-of-words test scores every pair high and finds
nothing. The bar is half the shorter chapter's runs, low enough that a partial paste shows. It exits 0
whatever it finds. **Re-run after adding a book.** Not part of the site.
· `node .claude/check-pairing.js` — **the two columns paired the way the READER's page pairs them**.
A book whose columns come from different extractors can have each side locally correct and share no
key at all, and **the importer's own reconciliation cannot see it, because it compares the LABEL** —
both columns printing the same figure. **A check that reads a different field from the one the
reader's page reads is not a check**, so this one **slices the rule out of app.js by text and stops if
it is not there**, names each chapter by the shipped record's own title, and calls out separately any
book pairing under half its sections. Exits 0 whatever it finds. **Re-run after adding an
original-language column.** Not part of the site.

## E57 — a missing character has no first witness, so it needs a second one

`check-cutoff.js` has reported the same seventeen chapters since E43 and its own header records them
as read: eleven verse, three Satyricon sections, and "Aesop's moral, Machiavelli's chapter 25 and a
Canterbury colophon [that] each want a page-image read to settle a single mark." E57 settled three of
them — and **not one needed a page image**, because for all three a SECOND TRANSCRIPTION of the same
translation is free at Project Gutenberg or on archive.org.

**THE FAULT SHAPE IS THE POINT.** Every other scanner on this shelf asks whether a word is wrong.
This one asks whether a CHARACTER IS ABSENT, and that is the one question no spelling sweep, no
run-together test and no sentinel run can answer: the text has nothing wrong with it. It reads
perfectly, every word is correctly spelt, and the only tell is that a chapter's last character is not
a full stop. **So the first witness cannot settle it** — the source is the thing under suspicion —
and the repair is impossible until a second one is found.

### The three settled

- **`machiavelli-prince` chapter 25.** The famous close on fortune ends on a COMMA in the Wikisource
  page, so the chapter reads as though it had been cut off mid-clause. Marriott's own text at
  Project Gutenberg #1232 prints "with more audacity command her." with the stop, and chapter 26
  opens a new argument, so nothing is missing but the mark. **A comma is not automatically a
  mid-sentence division**, which is the trap here: two of the Satyricon's sections end on a comma and
  are perfectly correct.
- **`aesop-fables` chapter 202**, *The Fox and the Monkey*. Its closing moral — the fable's last
  words — ends without a stop where all 312 others have one. Gutenberg #21 prints "A false tale often
  betrays itself." **The uniformity of the other 312 is a SUSPICION, not a verdict**; the second
  transcription is the verdict.
- **`rigveda` hymn 8.84.** The 1896 printing at `archive.org/details/hymnsrigveda00unkngoog` sets
  "With hero sons he prospers well." with the stop — so the tool's own header, which explains the
  eleven verse findings as "Griffith's last line often carries no stop", is **wrong about at least
  one of them**. That explanation was a reasonable reading of a translator's practice and it was
  covering a dropped character.

### The fourteen left, and why each is left rather than swept

**Eight more Rigveda hymns** (3.23, 4.51, 5.66, 5.81, 6.68, 6.75, 8.103, 10.19). The scan that
settles 8.84 holds only part of the translation and none of those eight tails is in it. **They are
not repaired on the strength of 8.84**: a full stop added because the neighbouring hymns have one is
a repair made from a pattern rather than from a page, which is the move this whole apparatus exists
to refuse. The other volumes are on archive.org under several identifiers and are the next session's
work.

**Two Ramayana cantos** (42, 427), the same question in the same translator's verse and the same
answer: find the volume, or leave them.

**Three Satyricon sections** (16, 68, 69). All three are correct as they stand, and only the first is
adjudicated by the tool's own test. 68 ends "…interrupted his story by saying," and 69 "…I had not
finished speaking when Trimalchio said," — each followed by a chapter that opens with the SPEECH
those words introduce. The next chapter opens with a CAPITAL, so the lowercase test cannot see it;
what settles it is that the capital is the first word of direct speech. **That is a judgement, so it
stays in the report rather than becoming a rule**, and widening the test to "ends on a comma" would
have excused Machiavelli's chapter 25, which is a real fault.

**One Canterbury colophon** (chapter 18). It ends "…and wring and waiL Here endeth the Clerk of
Oxford's Tale," — two marks at once, a capital L for a lowercase one and a comma for a stop. This
book is imported LEAF BY LEAF from one archive.org scan and its whole `fixes` table is verified
against leaf images, so it is the one of the seventeen that really does want the page, and it is left
for a session that can spend the leaf lookups on it.

## E58 — the witness a book already cites, and the page image for the rest

E57 closed with fourteen findings from `check-cutoff.js` "left for a reason rather than pending". All
eleven that were repairable are repaired, and the residue is three — the Satyricon's, which E57 read
and found correct. Two habits did it, and both are cheaper than the sessions they replace.

### Look for the witness the book already cites

E57 could not settle eight Rigveda hymns because the scan it used, `hymnsrigveda00unkngoog`, holds one
part of the translation. That was true. What nobody looked at was **one block up in the same entry of
`fetch-book.js`**: the Rigveda's own `fixes` table opens by naming the Internet Archive's scan of the
second edition this text is transcribed from, volume I as `in.ernet.dli.2015.104118` and volume II as
`in.ernet.dli.2015.104119`, because 52 of its rows were read against exactly those. Between them they
hold the whole book.

**A DLI item's OCR is named after its TITLE, not its identifier.** `…/download/<id>/<id>_djvu.txt` is a
302 to nothing and `<id>_djvu.txt` fetched through `-L` returns a 146-byte stub, which is how these
items get written off as having no text layer. Ask `archive.org/metadata/<id>` for the file list and
take the name it gives (`2015.104118.Hymns-Of-The-Rigveda-Voli_djvu.txt`).

What the two volumes settled, and none of it was guessable from the text in hand:

- **Seven lost terminal stops**, of which **five end on a COMMA** in the transcription where the
  printing sets a full stop — 4.51, 5.66, 5.81, 6.75 and 10.19. `check-cutoff.js`'s own header warns
  that a comma is not an answer either way, and these are the cases that warning is for.
- **One lost LINE.** 6.75.19 is a two-line stanza and the transcription carries only the first of
  them, so the hymn has been ending mid-verse; the printing sets "May all the Gods discomfit him. My
  nearest, closest Mail is prayer." after it. A scanner that looks at terminal punctuation is the only
  thing that could have found it, and what it reported was a missing full stop.
- **One leaked HEADING.** Book 8's last hymn ends "…and be thou joyful in the light." with its stop
  intact and then carries the single word VALAKHILYA, which is the heading of the appendix that
  follows. The transcription's own `<pre>` has it, so this needed no witness at all — only reading the
  source page rather than assuming the finding was what the scanner called it.
- **And one lost stop INSIDE a line**, after "spreading offspring" in 3.23.5, on the same page and in
  the same reading.

### Where there is no second transcription, read the page

E44's rule, and the recipe is two requests once you know the leaf:

1. Fetch any leaf — `https://archive.org/download/<id>/page/n<leaf>_w1600.jpg` — and read the printed
   page number off its running head.
2. Subtract to get the offset, and fetch the leaf you want.

**THE OFFSET IS NOT CONSTANT.** A plate bound between two leaves moves it: the Chaucer's was 43 at
printed page 187 and 47 at page 214, so a leaf computed from one calibration landed four pages early.
Re-read the running head of whatever comes back rather than trusting the arithmetic.

`inside.php` was no help on any of these five items — three answered "No hOCR or Abbyy file present"
and the Chaucer, which has both, returned no matches for a phrase that is plainly in its own
`_djvu.txt`. **Calibrate by eye; do not wait on the search endpoint.**

It answered all three remaining findings:

- **Ramayana 1.44 and 6.35.** Both end on a speech, so the shipped HTML ends `…raise</q></p>` with
  nothing inside the quotation. The book's own practice answers first — **177 of its 493 cantos end on
  a `<q>` and 175 carry terminal punctuation inside it**, these two being the only exceptions — and
  that is a strong measure and still a pattern rather than a page. Two archive.org OCRs did not settle
  it either: the better one reads a comma at both places and the worse one loses stops wholesale. The
  page images do. Volume I page 198 sets "And to the skies its hearers raise." with the stop and no
  quotation mark at all; volume V page 109 sets "And sue to Raghu's son for peace.'", stop then
  closing quote.
- **The Canterbury colophon**, and this one is the argument for looking at the PAGE rather than at the
  line. Page 218 sets "Here endeth the Clerk of Oxford's Tale." in italic with a full stop — and three
  lines above it sets "wail." where the OCR reads `waiL`, a capital L for the l and the sentence's
  stop lost with it. One request answered two faults.

### Two rules that came out of it

**A SCAN'S PUNCTUATION IS THE LEAST RELIABLE THING ON IT.** Five of these were read as a comma by an
OCR and set as a full stop by the printing. A comma in a scan is not evidence of a comma in the book,
which is the other half of `check-cutoff.js`'s warning.

**DRAFT A ROW AGAINST THE TEXT IT WILL ACTUALLY SEE.** The Chaucer's colophon row was first written
`/Oxford's Tale,(?=<\/p>)/`, which matches the shipped file exactly — and reported DID NOT FIRE,
because `correctRaw` runs before the scan's DOUBLE SPACES are collapsed. The `fixes` row six lines
above it says so in its own text (`Shipman's  Tale .`) and was not read. The importer's dead-row
report is the only thing that catches this, so **read it after every run**.

## The `yale` layout — a Shakespeare play in the Yale edition (Oct 2026, Macbeth)

`extractYale` / `yaleEndnotes` / `yaleCast`; one wiki page per act, the end notes and the list of
characters on pages of their own, all cached under `.claude/book-cache/macbeth/`. The book-level
findings are in `docs/library-books.md`; what is worth carrying to the next play from this series:

- **Count every line, show only the printed numbers.** Lewis prints a number on every fourth line and
  keys his glosses to all of them, so the extractor counts — a line opened by an indent gap
  (`wst-gap`) is the second half of a shared verse line and takes the number of the line it
  completes — and re-anchors on each printed number. A drift of one or two is Lewis counting a
  shared line the transcription does not mark; anything wider is warned.
- **Place a gloss on its word.** The transcription wraps each glossed word in a `wst-tooltip` span;
  the note goes after the tooltip on its line (±2) whose words are the lemma, then after the lemma's
  own words, then at the line's end — and the run prints how many landed each way.
- **Fold an end note into its gloss, and prove they all arrive.** A "cf. n." link names its end note
  by anchor (`Iii15` = I. ii. 15; a note on a whole scene is `IIIv`, with no line). The run reports
  how many of the Notes page's notes reached the page; one no gloss points at is hung on its line.
- **The `wst-pline` number floats right at the END of the line it numbers**; it is moved to the
  line's start as `bk-n`, where the other verse books set theirs.
- Fetching: the API rate-limited a fresh walk hard (Oct 2026). The cache was primed by a slow loop
  with long backoff; `action=render` answers when `api.php` will not, but returns Parsoid markup,
  which this extractor was not written against.
- **A Chorus's prologue is scene 0** (Nov 2026, Romeo and Juliet, the Yale volume of 1917): a centred
  `PROLOGUE` opens a scene with `k: 0` headed "Prologue"; its glosses sit under the anchor `A2Prol`, or —
  for the prologue on a page of its own, which the entry names as `prePage` and which is set after the
  cast at the head of Act I — under no anchor at all. The Chorus's speaker is set in roman or inside a
  tooltip, so it is read only inside a prologue. The cache was primed by hand with a slow curl loop
  (the API rate-limited from the first request), and three printed line numbers the transcription
  mistypes are put right by `fixes`, each witnessed by the scan's page image (Commons `thumb.php`).
- **A mistyped printed line number goes in `plineFixes`, not `fixes`** (Nov 2026, Julius Caesar, the Yale
  volume of 1919): `[act, printed, correct, witness]`, applied to the act's cached page BEFORE `extractYale`
  and required to match exactly once. A gloss finds its line by number during extraction, so a number put
  right only in the output (`fixes`) leaves every gloss keyed to it "lost" — six on this play's two misprints.
- **An EPILOGUE on a page of its own is `postPage`** (Nov 2026, The Tempest, the Yale volume of 1918): read as
  `prePage`'s prologue is (scene `k: 0`, headed "Epilogue", its glosses under no anchor) and set at the foot of
  the last act, its markers renumbered past the act's notes. Its verse is wholly italic with no speaker (a
  centred "Spoken by Prospero" says who), so `SPEAKER` is not asked there — it would take the first italic line
  for a name; the page's closing `FINIS.` is dropped. `yaleCast` takes a table's plain cells (no italic) as names
  too, for a group set in roman under a brace.

## The `chajing` layout — a digest read off a scan's OCR, beside a Chinese text read off wikitext (Oct 2026, the Classic of Tea)

`extractChajing` / `fetchWikitext` / `chajingZhPart`; the English is pages 15–22 of one 700-page OCR text file
(cached as `.claude/book-cache/classic-of-tea/en-text.txt`), the Chinese ten wiki pages cached as served
(`…/zh/part-N.json`, revision id and timestamp inside). The book-level findings are in
`docs/library-books.md`; what is worth carrying to the next book read this way:

- **Find a section of a volume by two sentinel lines and assert both**: the digest's heading must occur exactly
  once in the whole OCR and the next chapter's heading after it. A slice that began or ended somewhere else
  would still look like a book.
- **Normalise the whitespace before any pattern runs.** Google's OCR sets two spaces between words; a sentinel
  written for one space matches nothing and the run says "occurs 0 times". Then rebuild each block as one line
  and apply `correctRaw` to the joined text, so a `fixes` row is written against a line of prose; the one row
  that must span two blocks says so with `\n\n`.
- **Match page furniture on SHAPE** (running head, page number, the engine's credit line), declare picture
  captions and assert each pattern drops exactly one block, and take a footnote only where its number is the
  one the sequence expects. Footnote marks are written into the `fixes` as `⟦N⟧` and turned into the reader's
  empty `<sup class="fn">` per part.
- **A paragraph that crosses a column or page is rejoined when the first leaves a bracket open or the next
  opens on one**, as well as on the narrow no-punctuation / lower-case test. Compare the printed count of turns.
- **Fractions, italic words and footnote marks are where an OCR is wrong in this shelf's books**, and a
  dictionary sweep finds none of them. Word-diff against a second OCR run of the same scan, then read each
  disagreement against the page image (`archive.org/download/<id>/page/n<leaf>_w1600.jpg`; the leaf number is
  the printed page plus an offset read from `<id>_scandata.xml`). A scan of a page of Chinese characters
  printed inside English may be too small to read; leave the characters out and count them.
- **Read wikitext, not rendered HTML, when the source marks structure with templates**: `{{*|…}}` notes,
  `{{僻字|…}}` rare characters and `<br>` lines are one-token rules in the source and a nest of styled spans
  after rendering. Cut the body after the header template by balanced braces. A character the wiki shows as
  an image is reported and left out. The wiki rate-limits a ten-page walk for minutes: `fetchWikitext` waits
  8 s + 12 s per attempt, up to eight attempts, and the cache makes a re-run free.
- **Measure an unproofread transcription against a proofread one on the same wiki** and say what the number
  means: here 482 runs over 6,889 characters, most of them variant forms.
- Re-run after touching: `node .claude/fetch-book.js classic-of-tea` (English, then Chinese; both read the
  cache), `node .claude/test-library.js` (33 `[classic-of-tea]` checks) and `node .claude/check-pairing.js`.

## `teiBookChapters`' two opt-in options (Oct 2026, Livy)

- **`preface: "<label>"`** (BOOK and/or `original`) — a chapter division whose `n` is that label (Livy's `pr`, in
  both editions) is kept as key 0, printing the label, instead of being skipped as a word.
- **`fence: true`** — a book's slice ends at the next `book`, `part` or `index` division of ANY number, not only
  at the next numbered book. Weissenborn–Müller's Latin interleaves the periochae (`subtype="book" n="1s"`) and
  Teubner's sigla index between the books; unfenced, they are appended to each book's last chapter with nothing
  thrown. A fenced book with no chapters (Livy 46–142, summaries only) is reported in ONE warning, not one per book.
- Both default off, so no shipped book's output changes. `books/livy-history-of-rome*.js` are the first users;
  docs/library-books.md has the entry.

## Four TEI options from the Parallel Lives (Oct 2026, Plutarch)

Perseus's Perrin files are the Dialogues' encoding with a `chapter`/`section` grid, and four things in them needed
an option rather than a new layout (all declared per book, and per side where they apply to the original):

- **`inlineNotes: "foot"`** — every Perrin footnote is marked `place="inline"`, which `teiSectionProse` otherwise
  sets in italic in the flow (right for Suetonius's omission marks, wrong for real footnotes).
- **`joinParagraphs`** — each Loeb section is its own `<p>`, and sections open mid-sentence; the chapter (the unit
  the columns pair on) is joined into one paragraph, as the Loeb prints it.
- **`teiBook: (n) => name`** — a file holding two lives as named `book` divisions, each numbering its chapters from
  1 (`teiNamedBook` slices one out). Without it the second life's numbers collide with the first's.
- **`original.xmlFix: (xml, n) => xml`** — a targeted repair of the original's raw XML before extraction; used once,
  for four sections the Greek Comparison of Lysander and Sulla tags as chapters.

And one shared fix: `teiSectionProse` now removes XML comments and self-closed `<note/>` before lifting notes. The
note regex read `<note/>` as an opening tag and ran to the next `</note>`, lifting the prose between into the fold.
Re-run after touching: `node .claude/fetch-book.js plutarch-lives` (both columns, from cache), then
`node .claude/check-pairing.js` (it should list no row for the book).

## The `chronicle` layout — annals read off an OCR's word coordinates (Oct 2026, the Russian Primary Chronicle)

Cross's 1930 translation is pp. 136–320 of a Harvard volume whose Internet Archive scan is open; the importer
reads `_djvu.xml` (the OCR with a box for every word) rather than `_djvu.txt`, for paragraphing. What it settled:

- **Paragraphs come from the indent, not from blank lines.** In the plain text a page break and a paragraph break
  are the same blank line. `extractChronicle` takes a line as a paragraph's first when it stands > 25 px right of
  the local margin — the x a quarter of the way up the sorted left edges of the eight lines either side — because
  the pages are skewed and a few lines are boxed from a gutter speck. A centred line, or one in capitals across
  the measure, is a heading; a centred speck of ≤ 3 characters is dirt.
- **`<LINE>` can carry attributes and the file is not in reading order.** `x-struct="textfloat"` lines (90 here)
  sit in a column of their own; match `<LINE\b[^>]*>` and sort each page's lines by their top. Missing either
  loses lines of prose with nothing thrown — found only by diffing against a second OCR.
- **Drop gutter specks at the WORD level, before taking the line's box**: a word that is only a bar (`|`, `|)`,
  `_`), a leading punctuation-only word > 25 px from the next, a trailing dash / `»` / `}` / `\` ≥ 15 px from the
  last (never a `]`, `)` or `!` — a footnote mark is one). Left in, they move the line's left edge and fake an
  indent.
- **The foot of the page**: lines after a gap > 1.35 × the page's line pitch, set smaller than its body, opening on
  the mark (a digit, or `?`, `*`, `!` in the appendices). Notes are keyed `k@leaf` (k-th note on that leaf), and
  each mark is placed by a `fixes` row as `⟦k@leaf⟧`, read off the page image.
- **Quotation marks are a table plus a rule** (`chronicleQuotes`, `entry.quotes` keyed `leaf:OCR-word`, `#n` for
  the n-th occurrence on the leaf): a run of marks at a word's head is “, at its end ”, unless the page shows a
  nested pair. Every multi-mark word and every single-mark word was read from contact sheets of word crops.
- **Check what a number sequence promises.** The year heads (each AM − 5508 = its AD year, Cross's own
  conversion) and Karski's page markers were both walked for gaps and reversals; that found three printer's
  misprints, three OCR-misread heads and five mangled markers.
- **Page numbers**: leaf − 14 to leaf 311, leaf − 16 from leaf 317 (two unnumbered leaves of map between).
  Images: `archive.org/download/doncarlosthemeha0000fred/page/n<leaf − 1>.jpg`.
- `CHRONICLE_DUMP=<file>` writes every paragraph with its leaf, every dropped line and every note, for checking.
- Re-run after touching: `node .claude/fetch-book.js russian-primary-chronicle` (reads the cache) and
  `node .claude/test-library.js`.

## The `annals` layout — one transcluded page cut into parts by year (Oct 2026, the Anglo-Saxon Chronicle)

`layout: "annals"` → `extractAnnals` (with `ASC_SPANS`, `ascTitle`, `ascInline`). Giles's 1914 volume is ONE
Wikisource page, so the book is one request, cached whole as `en-page.html`, and the edition has no divisions:
739 year-entries in a single run. The parts are Folio's, cut at the year, and each tab is its span. Five
things it settled:

- **Fetch the legacy parser through index.php when the API refuses.** `action=render` now returns Parsoid
  markup — different page markers, transclusion JSON in attributes — unless `useparsoid=0` is passed, which
  returns exactly what `action=parse` returns. The API answered 429 to every request for an hour; index.php
  did not. `url` on the entry is that address, read by `fetchText`.
- **A cut keyed on the first year past a boundary is wrong once in this book.** The printing has "A. 1101."
  for 1011 (between 1010 and 1012), and the manuscripts' own misdatings put 698 before 694 and 855 before
  853. A part begins only where an annal AND the next annal both reach the boundary; every cut is printed.
- **Small type is the apparatus, in three shapes.** A `font-size:83%` span filling a paragraph (matched
  balanced — a variant can hold a small "A.D." of its own), a `wst-smaller` block of several, and once a
  variant run onto the body paragraph before it (no blank line in the wikitext), split off because its span
  opens on an annal mark. All ship as `class="bk-var"`. A short small span inside a sentence ("XII") is
  typography and is unwrapped; a long one is reported. **A small block set CENTRED is not a variant** —
  the two couplets the Peterborough writer quotes are small and centred in a `wst-block-center`, and none
  of the eleven variant blocks is; they stay plain verse.
- **Bare runs again** (the Art of War's finding): a run after a closing `</div>` arrives with no `<p>`. Text
  between blocks is kept as a paragraph, never dropped.
- **A poem whose tags straddle a page arrives ESCAPED** (`&lt;poem&gt;`), and the importer's
  `dropEscapedTags` would then delete the tags and leave the verse as one prose paragraph. It is read as the
  poem; a line over 120 characters is a run the transcription never broke and is set as its own paragraph
  inside the quotation. Page marks become a newline, not nothing, so a page break cannot join two verse lines.

## The `mckechnie` layout — a charter and its translation out of a commentary (Oct 2026, Magna Carta)

McKechnie's *Magna Carta* (Glasgow, 1905; Gutenberg 65363) prints the charter a chapter at a time inside a book
about it: a head (`<h3 class="c015">PREAMBLE.` then `<h3 class="c014" id="c_N">`), one or two Latin paragraphs
(`c016`, or `c008` with a `lang` span), a `<div class="translate">` holding the English, then the commentary.
`extractMcKechnie` cuts at the heads between PREAMBLE and the APPENDIX `h2`, takes the Latin that stands BEFORE
the translate block (chapter 39's commentary has a later `c016` that is a citation), and keeps only the
footnotes a translate block cites. What it settled:

- **Count the blocks before trusting the shape**: 64 heads, 64 translate blocks, one paragraph each, Latin
  before every one. The extractor throws if the heads are not 0–63 in order or a chapter has no Latin.
- **Gutenberg prints each correction twice** — an `htmlonly` copy and an `epubonly` copy side by side — so a
  naive strip reads "postponementpostponement". Drop the `epubonly` span.
- **`stripTags` keeps `<p>`**: a footnote's text must have its paragraph tags removed before the printed
  number ("323. ") is cut off, or every note ships wrapped in `<p>` with its number.
- **Chapter 0 is taken** by the reader's front matter, so a preamble cannot be its own tab without a collision;
  it is printed at the head of chapter 1 in both columns and pairs as a leading row.
- Re-run after touching: `node .claude/fetch-book.js magna-carta` (both columns, from one cached page), then
  `node .claude/check-pairing.js` (no row for the book) and `node .claude/check-cutoff.js`.

## An original for some books only, and three chaptered-reader fixes (Oct 2026, Polybius)

- **`original.only: [n, …]`** (chaptered originals) — the books that get the original column. Polybius's two
  editions number books 1–5 alike and the fragment books 6–39 differently (the editors arranged the excerpts
  differently), so a pairing on the number would put English beside Greek that is not its original. The other
  books ship without one, which app.js draws as plain prose. **Verify alignment by CONTENT, not by count**: book
  30 agrees chapter for chapter to 13 and then drifts, which no count shows; a proper-name overlap per chapter
  (English capitals against transliterated Greek, same number against a random chapter) is what separated the
  aligned books from the rest, and the doubtful ones were then read side by side.
- Shuckburgh's apparatus (marginal summaries, corrigenda, the pedigree) is removed by the English-side
  **`teiRaw`** hook that arrived with Pausanias, read by both the English branch and the original branch's re-read.
- **teiBookChapters ends a book at ANY `book` division**, numbered or not: Shuckburgh's file closes on a book
  numbered `fragments`, which otherwise ran on as book 39's chapters. It also reads a **lower-case** chapter
  letter (`4b`) as it reads `2.121A`. Both proved inert on every other chaptered file (Strabo's English `front`
  book stands before book 1; Livy's Latin is fenced).
- The chaptered English branch now honours `minChars` (Polybius's book 26 is one short passage).
Re-run after touching: `node .claude/fetch-book.js polybius-histories` and `node .claude/fetch-book.js herodotus-histories`
(both from cache), then `node .claude/check-pairing.js`.

## Section pairing for the chaptered reader (Oct 2026, Strabo)

`pairOn: "section"` sends a `chaptered` book through `teiBookSections`: one row per `section` division instead of
per `chapter`, for a work whose chapters are too long to face each other (Strabo's run to 70 sections). The marker
prints `chapter.section` and carries `data-n` = chapter × 1000 + section × 10 + letter; `sectionChapters` maps a
chapter numbered with a word to a key and a label (`{ fragments: { k: 8, label: "Fr. " } }`), and any other word
(Hamilton's `argument`) is skipped and reported. A note between a chapter's heading and its first section is carried
into that section's first paragraph. Two repairs live on this path only, so no shipped book is touched:
`teiParaFlatten` (a `<p>` inside a `<p>` becomes a line break; a bare run outside every `<p>` is wrapped in one —
`teiSectionProse` keeps only what is inside a paragraph and stops at the first `</p>`, so both lose words silently)
and the collapse of `<quote><q>…</q></quote>` into one `<q>`. **Measure a new book on this path by letter count,
source against output** (heads, `<del>` and skipped chapters removed from the source; the original's notes too).
Re-run after touching: `node .claude/fetch-book.js strabo-geography` (both columns, from cache), `node
.claude/test-library.js` (the `[strabo-geography]` checks) and `node .claude/check-pairing.js`.
## The `thayer` layout — a Loeb retyped on LacusCurtius, beside a Greek in three Perseus files (Oct 2026, Diodorus)

`layout: "thayer"` → `extractThayer` / `thayerPage` / `thayerParas` / `thayerSpans`; `original.urls` (a list)
on the `chaptered` reader. Bill Thayer's pages state the apparatus in markup — `<A CLASS="chapter" NAME="12">`,
`<A CLASS="sec" NAME="12.3">`, `<A CLASS="ref" HREF="…#note7">` — so nothing is read out of the prose; the work
is in what to leave behind and in his hand-typed slips. What is worth carrying:

- **Leave out what is Thayer's own.** His notes (`<DIV CLASS="mynote">` inside a Loeb note, and the whole list
  after `<A ID="endnotes_T">`) are his copyright, not public domain; they go, counted, and so does every marker
  in the text that cites one (`#note:slug` and the letter-keyed `#noteB`). His `º` tooltip links
  (`CLASS="correction"`, `"comment"`) go; his `<SPAN CLASS="emend">` repairs of the printed Loeb stay.
- **Strip the `onMouseOver`/`onMouseOut` attributes before any tag regex.** Their values carry markup
  (`'…<BR>omits…'`), which ends a `<[^>]*>` match in the middle of the attribute. No value holds a `"`.
- **Find a note by its back-link, not its id.** Thayer types each note's anchor by hand: note 11 of page 1D
  is `NAME="31"`, note 28 is `ID="A"`, 3E's rule above the list is `<HR CLASS="62">`. Each note links back to
  its marker (`#ref11`) and the marker names its note (`ID="ref11" …#note11`), so the list is cut at its
  fleurons (`<P CLASS="ivy">`) and joined that way. `NAME` is not always quoted either (`NAME=92`), and a
  reader requiring the quote loses that chapter into the one before it.
- **`<P>` is never closed** (HTML 4). Cut at each opening tag and give `stripTags` one paragraph at a time,
  having first removed every block and link tag — an unclosed `<DIV>` left on its stack swallows the next `</i>`.
- **A page counts as fetched only when `</HTML>` has arrived.** The host drops connections mid-page, and a cut
  page is well-formed up to where it stops.
- **The unit is Diodorus's chapter, on both sides** (`data-n` = chapter × 100, which is what
  `teiBookChapters` writes for the Greek); the sections are not carried, as Herodotus's are not. Each book's
  ancient table of contents is left out on both sides (Perseus numbers it `arg`; the reader now logs it).
- **A chapter carried over a page break is marked again, in brackets** (13B opens `(19)` on 19.4) and is the same
  chapter; read as a mark it gives Book 13 a second chapter 19.
- Measured at import: 1,414 chapters on each side over the fifteen books, every one paired; 3,707 Loeb notes.
- Re-run after touching: `node .claude/fetch-book.js diodorus-library` (both halves read the cache;
  `--force` re-extracts), `node .claude/test-library.js` and `node .claude/check-pairing.js`.

## The `lacus` layout — a Loeb transcribed on LacusCurtius (Oct 2026, Cassius Dio)

`extractLacus` / `lacusInline` / `lacusColumns` / `lacusDateTable`; one page per book under
`.claude/book-cache/cassius-dio-roman-history/en/<page>.html`, as served. What is worth carrying to the next
LacusCurtius book:

- **HTML 4 with unclosed `<P>`s**: the body (H1 to the first `<HR>` or the footer table) is cut into blocks at the
  block-level tags and each block reduced on its own; `stripTags` is never handed a whole page.
- **Strip every `on…=` attribute first.** Thayer's pop-ups hold markup, and a `>` inside one ends the tag early.
  The attribute can follow the previous quote with no space (`HREF="…"onMouseOver=`).
- **The anchor decides whose note it is, never the heading** (it reads "The Loeb Editor's Notes", "The Editor's
  Notes", "The Loeb Edition's Note" …): `#noteN` is the edition's; `#note:slug` and `#noteA` are Thayer's and go,
  with their markers. A note cited twice puts its id on the `<P>` and one backlink per marker; Thayer's comment on a
  Loeb note is a `<DIV CLASS="mynote">` after it, cut off.
- **Furniture to drop**: `pagenum` and `pagenum_left` spans (nested spans inside: drop balanced), `sec` anchors
  (and `sec_for_proofing`), glossary and conversion bullets, `comment`/`correction` `º` markers, any table holding an
  `<IMG>`. Chapter anchors become `bk-n` with their visible text (`15a`, `1b`).
- **Side-by-side epitomators** are a row of labels over rows of cells; read column by column, each column under
  its label the first time it holds text. `WIDTH="500"` tables are consul lists, one line per row.
- Re-run after touching: `node .claude/fetch-book.js cassius-dio-roman-history` (reads the cache), then compare
  words per page against the raw body and look for leaked furniture (`Thayer`, `º`, `•`, `Ebox`, `http`).
## The `treaty` block pass — a legal instrument (Oct 2026, the Treaty of Versailles)

`blocks: "treaty"` → `treatyBlocks` (in `cleanBody`, before the centred divs become blockquotes) and
`treatyFinish` (after `stripTags`). The first book whose page is built of headings and tables rather than prose
interrupted by them; each of its three shapes fails quietly on the ordinary path:

- **Every centred block is a heading** (752: 440 "Article N.", Parts, Sections, Chapters, Annexes, an annex's
  numbered paragraphs, Part V's ship names). Left to the generic pass they become a column of indented
  QUOTATIONS. Set as `<p class="bk-head">`, bold when structural, carried through the tag stripper behind the
  `@@TVH@@` sentinel (the Book of Rites' pattern). A centred block over 200 characters is kept as text and reported.
- **A table is usually a list** — lettered clauses ("(a) | will endeavour…"), the League's members in columns.
  With no `<th>` and no row of more than two filled cells it becomes one paragraph per row (label + clause) or
  per column (lines kept by `<br>`), innermost first, so a table in a cell is plain markup by the time its host
  is read. Otherwise `stripTags` runs it into one paragraph with the letters lost in it.
- **A table is sometimes a table** — Part V's army establishments (header cells, rowspan/colspan) and Part VIII's
  coal schedule. Rebuilt as clean `<table>` markup (cells, header cells, spans, nothing else), stashed, and put
  back by `treatyFinish` behind `@@TVT<k>@@`, because `stripTags` keeps no table tags. Dot-leader cells
  (`wst-dtpl`) give their entry text; a `{{ditto}}` gives the word its hidden half names.
- Lists (ul/ol/dl) become a paragraph per item; every other div is unwrapped, innermost first, a div holding no
  `<p>` becoming one (the Preamble's hanging-indent list of the Powers was a bare run). The page's licence
  banner is inside the slice on these pages and is cut; the volume's "[41]" mark is dropped and reported.
- **`treatyFinish` also guards the numbering**: an "Article N." typed as a plain paragraph or run on after a full
  stop is promoted only where N is the next article after the last heading (127 and 129); and a heading whose
  neighbours prove a misprint (before + 2 = after) is renumbered and REPORTED — the printing's own "Article 125"
  for 123. After a run, count the headings: all 440, once each, in order.

Re-run after touching: `node .claude/fetch-book.js treaty-of-versailles --force` (no raw cache on this path —
it refetches 17 pages), then `node .claude/book-audit.js` and `node .claude/check-cutoff.js`.

## `between` — one wiki page cut into parts at its anchors (Nov 2026, the Ninety-five Theses)

`between: (n) => [openingAnchor, nextAnchor]` → `betweenAnchors`, applied to the fetched page before anything else
reads it. The 1915 *Works of Luther* page transcludes an introduction and four documents, each a `prp-pages-output`
block behind its own `{{anchor}}`; the part is the stretch from its anchor to the next, cut back to the `<p>` that
holds the second anchor (cut at the span, the part ends on an unclosed `<p>`), with the page's reference list
appended because the markers are resolved against it by id. A missing or out-of-order anchor THROWS — a fall-back to
the whole page would ship the introduction as text. The page numbers its notes straight through, so after
`cleanBody` each part keeps only the notes its markers open, renumbered by `pruneNotes`.

`wrapBareRuns: true` runs `wrapBareRuns` over the single-column body just before `sections: "leading"`: a scan page
that opens on a new paragraph may arrive as bare text between two `<p>`s (Thesis 13), invisible to a `<p>`-anchored
number pass. Gated per book.

Re-run after touching: `node .claude/fetch-book.js luther-ninety-five-theses --force` (two fetches of one page), then
count the theses (95, in order) and `node .claude/book-audit.js`.

## The `usfm` layout — scripture in Bible-society markup, one zip (Nov 2026, the King James Bible)

`layout: "usfm"` → `unzipEntries` (a 30-line zip reader on Node's `zlib`, so the importer keeps zero deps),
`extractUsfm` / `usfmInline`, and the `KJV_BOOKS` table (code, tab name, the book's title, section, chapter
count — 80 books in the 1611 order, Apocrypha between the Testaments). Source: eBible.org's
`eng-kjv_usfm.zip`, CrossWire's transcription of the 1769 standard text; one request, cached as served
(`en-usfm.zip`), fetched with `fetchBuffer` because `fetchText` would decode a zip as UTF-8.

- **Measured against the two obvious sources first.** Gutenberg #10 has no Psalm titles, no italics, no
  marginal notes and 204 mid-verse paragraph breaks; Wikisource's `Bible (King James)` is half scan
  transclusion, half wikitext, with the scan ending before Lamentations. The USFM carries all of it.
- **A verse is a paragraph** (`<span class="bk-n">` = the verse number), as every King James printing sets it;
  the transcription's `\p` and `\q1` are a modern editor's paragraphing and are not followed. The ¶ marks stay
  in the text. `\add` → italic (inverted inside an italic line: a Psalm title `\d`, an Epistle's subscription
  `\s1`); Psalm 119's `\s1 \tl` letters and Baruch 6's `\ms1` → bold; `\p` WITH text (the two prologues to
  Ecclesiasticus, its chapter 51 heading) → a plain paragraph; `\is1` above Susanna's and Bel's first chapter →
  an italic line under the book's title, which heads every book's first chapter.
- **Markers can be NESTED** (`\+add`, `\+nd`, `\+w` inside `\wj`): 1,800-odd, all in the words of Jesus. Every
  marker regex takes the optional `+`, and anything left unread is reported per verse — which is how they were found.
- **`\nd` is obeyed, not its typing**: twelve times the divine name is typed "Lord" inside a supplied word
  (Numbers 23:15, "<i>the LORD</i>"); the marker means capitals, so its contents are capitalised.
- **The checks a run prints**: chapters and verses per section, and a warning unless the two Testaments come
  to 1,189 chapters and 31,102 verses; each book's chapter count against the table; a verse that does not
  follow the one before it (the Rest of Esther opening at 10:4 is the one expected exception).
- Tabs run 1–1,362 straight through and each title carries the reference (`kjvTitle`: "Genesis 1", "Psalm 23",
  a one-chapter book by its name alone) — the Summa's arrangement. `parts` are the 80 books; app.js's
  `parts` must list the same 80 (generate them from `KJV_BOOKS`, never by hand).

Re-run after touching: `node .claude/fetch-book.js king-james-bible` (reads the cache; `--force` refetches the
zip), then `node .claude/test-library.js`.

## The `pickthall` layout — a revised e-text put back to its printing by six OCRs (Nov 2026, the Quran)

`layout: "pickthall"` → `extractPickthall`, `QURAN_SURAS` (Pickthall's own names and places of revelation,
from the 1930 volume's *List of Sûrahs*, transcribed on Wikisource and checked against the OCR headings: all
114 places agree), `applyQuranReadings`, and the offline generator `.claude/quran-readings.js`, which writes
`.claude/quran-readings.json`. Source: Project Gutenberg #16955, three translations verse by verse (`Y:`
Yusuf Ali, `P:` Pickthall, `S:` Shakir); only `P:` is read. Cached as `en-pg.txt`.

- **The only complete transcription is not the book it names.** Measured against six OCR texts of scans of
  the 1930 printing on archive.org, Gutenberg's Pickthall carries a later, unattributed revision: "no Allah
  save Him" for "no God save Him", "prostrate" for "adore", "the Night of Predestination" for "the Night of
  Power", "guardian" for "friend", Makka for Mecca, glosses added (2:19 "His omniscience and His
  omnipotence"), and 43:81 turned round. A reviser's words are not Pickthall's, for the reader or for the
  licence.
- **Wikisource is not a second witness.** Its transcription of the 1930 scan covers about half the book
  (pages 172–486 unproofread), and where it exists it was seeded from the same e-text: it reads "guardian"
  at 2:107, where all six scans read "friend". It is not used. Look for this before trusting a "proofread"
  transcription of a book that also circulates as an e-text.
- **The vote** (`quran-readings.js` header has the detail): each witness is aligned to Gutenberg sûrah by
  sûrah with jsdiff (reached through `NODE_PATH`; nothing ships), page furniture is stripped first (running
  heads, sûrah headings, footnotes, markers, the invocation), and a region changes only where ≥ 4 of 6
  witnesses agree and ≤ 1 reads Gutenberg. Two scans read by the same engine share mistakes ("Asa raid"), so
  four votes always include the other engine. Held for a person: a word neither Gutenberg nor four witnesses
  (twice each) know, more than two words added or three deleted, a region crossing a verse. Never taken: a
  hyphen or space moved inside a compound (a line-end hyphen is ambiguous in OCR). Four engines CAN agree on
  a misreading that is a word ("camest" → "earnest", five times), so every change under six votes was read by
  hand, and the settled ones are `ACCEPT` / `REJECT` / `FIXES` in the generator. First run: 1,701 readings
  (1,653 by vote, 48 by hand); the printed book's own misprints (whosover, commiteth, measureeth) are left
  as Gutenberg corrected them.
- **Verse numbers stay the standard 6,236**; the 1930 printing numbers Sûrahs I (invocation unnumbered), IV,
  VI, XXXVI, XXXVIII and CVI one verse differently (the same in three witnesses). The book's page says so.
- **Gutenberg's own faults**: four verse headers misprinted ("0.033" for 017.033 and three like it), so verses
  are numbered by position and the header is only checked; the sûrah heads carry Yusuf Ali's wording of the
  invocation, replaced by Pickthall's (1:1). Spaced hyphens are Pickthall's dashes → "—".
- Accents on Arabic names are not reproduced (Gutenberg's ASCII forms stand; the witnesses are folded to
  ASCII for the vote).

Re-run after touching: `node .claude/fetch-book.js quran` (reads the cache), then
`NODE_PATH=… node .claude/quran-readings.js` only if the witnesses or the rules change (it re-reads the six
OCR texts from `book-cache/quran/`, `--fetch` to download them), then `node .claude/book-audit.js` and
`node .claude/test-library.js`.
## `prep: "leviathan"` — a printer's page read off its own markup (Nov 2026, Leviathan)

`leviathanPrep(h, warn)` runs on the RAW page (right after `between`, before `notesOf` and `cleanBody`) and
returns `{ h, t, side }`; `liftSidenotes(html, warn)` runs on what `cleanBody` returns. Four things the 1651
transcription does that the generic passes get silently wrong: **italic as a class** (`wst-italic-body`, styled by
a stylesheet the extractor discards — every italic word would ship roman, nothing throws); **marginal notes
inline** (`wst-sidenote`, at the printed LINE, mid-sentence — fenced with U+E000/U+E001, which survive
`cleanBody` as text, then lifted to `<p class="bk-head">` above the paragraph, which is never split; a fenced note
outside any paragraph becomes its own line and is warned; the run prints "N fenced, N lifted" and MISMATCH if
they differ); **drop capitals** as an image (`alt`) or span, followed by "Ature" or `wst-uppercase` + smallcaps —
rejoined in ordinary case; and **the chapter head** as a run of centred blocks, cut, with the title read off the
"CHAP." block (returned as `tFromText`, so a `titles[n]` would still win). An all-capitals first word of a
chapter's first prose paragraph is set in ordinary case after the lift, each one warned. Every rewrite uses
`blockEnd` for balanced spans. Gated on `prep === "leviathan"`, so inert on every other book.

Re-run after touching: `node .claude/fetch-book.js hobbes-leviathan --force` (49 pages; Wikisource throttles
hard — expect a page a minute), check "878 marginal note(s) fenced, 878 lifted" and the eight opening-word
warnings, then `node .claude/book-audit.js`.

## `cut` — one page per Book, cut at its printed chapter heads (Nov 2026, The Social Contract)

`cut: (n) => k` → `cutAtChapterHeads(h, k, warn)`, applied to the fetched page before anything else reads it, like
`between`. Cole's transcription gives each of Rousseau's four Books one wiki page and marks a chapter only by its
centred head ("CHAPTER II", "Chapter I.", "Book IV Chapter I. That …"), sometimes with the title in a second centred
block. The heads are counted and their numerals checked in order — a missing or misread head THROWS; part k runs
from head k (and a title-only block after it) to head k+1. A string `k` cuts a named piece instead (the Foreword:
from the head reading `FOREWORD` to the next centred block or transclusion). A Book's preamble before Chapter I is
kept at the head of the first chapter under a fenced "Chapter I" line, which `liftChapterFence` turns into a
`bk-head` after `cleanBody` (it also drops spacer paragraphs). A page is fetched once per run (`CUT_PAGES`), and only
the notes a part's own markers open are kept, as for `between`.

- **`api` falls back to index.php on the API's rate-limit notice**: api.php answered every request of the session
  with "You are making too many requests"; `action=render&useparsoid=0` returns the same legacy markup.
- **`original.prep: "contrat"`** (`contratPrep`): French Wikisource's `header=1` pages carry the header INSIDE the
  transclusion as `ws-noexport` divs (removed balanced), each Book's first chapter carries the volume's half-title
  and the Book's `<h2>`/`<h3>`, and a Book's last chapter a centred "Fin du Livre …"; the chapter's `<h3>` and italic
  title go. **`original.page(n)` may return null** for a chapter the original does not carry.
- **Check against a second witness.** Book IV's scan pages are unproofread; a token diff of the whole import
  against Gutenberg #46333 found every `reFixes` row. That printing differs (-ise, double quotes), so only
  non-readings are fixed.

Re-run after touching: `node .claude/fetch-book.js rousseau-social-contract --force` (five English and 48 French
fetches), then check 49 sections, 47 notes, the two preambles' "Chapter I" heads, and `node .claude/book-audit.js`.

## `prep: "kant"` — centred headings, table diagrams and notes on notes (Nov 2026, the Critique of Pure Reason)

`kantPrep(h, warn)` runs on EVERY raw page of a section (the first page and each extra one of a `page(n)` array), before
`notesOf` and `cleanBody`; `kantFinish` and `kantNestedNotes` run once on the assembled section. Three things Meiklejohn's
1855 transcription does that the generic passes get silently wrong: **every heading is a `wst-center` div** (189 over 24
pages, none over 240 characters), which the generic pass turns into a blockquote — each block is fenced with `@@KNH@@` and
becomes ONE `bk-head` paragraph, its lines kept as `<br>` (splitting per line would cut through spans that wrap two lines,
and the stripper drops the half it never saw open); a block over 300 characters or holding a table is kept as text and
warned. `wst-block-center` (the centred lists and verse) is left a blockquote. **Its tables are diagrams** — each non-empty
cell becomes one paragraph of a blockquote, row by row; unwrapped, the cell heads landed outside every paragraph between
`<br>`s. **A row of asterisks is a display:block span**, sometimes mid-paragraph — it becomes `<p>* * * * *</p>`, splitting
its paragraph. And **a note cited from inside a note** (Meiklejohn on Kant's note, twice) reaches the list uncited with a
bare `&#91;N&#93;` in its parent — spliced into the parent in square brackets, dropped from the list, markers renumbered;
any note still uncited is warned. The run prints "N heading block(s) fenced, N lifted, …" and MISMATCH if the two differ.
Gated on `prep === "kant"`, so inert on every other book.

Re-run after touching: `node .claude/fetch-book.js kant-critique-of-pure-reason --force` (24 pages), check "181 heading
block(s) fenced, 181 lifted, 7 table(s) read as blocks, 5 asterisk row(s), 2 note(s) inside a note spliced", then
`node .claude/book-audit.js`.

## The `monumentum` layout — three columns per chapter on LacusCurtius (Nov 2026, the Res Gestae)

`extractMonumentum` / `monumentumGroups` / `monumentumEnglish` / `monumentumLatin` / `monumentumPages`; the six pages
cached as `.claude/book-cache/augustus-res-gestae/en-<n>.html`, accepted only when `</HTML>` has arrived. What is worth
carrying to the next LacusCurtius book set as a table:

- **One row per chapter, a cell per language** (`<TD CLASS="Latin|Greek|English">`). The English cells are joined into a
  page of their own with the page's EXPLANATORY notes only (after `<A ID="endnotes_explanatory">`) and handed to
  `extractThayer`, so Thayer's notes, `º` marks and line numbers go by the Diodorus rules. The critical notes (`#cnoteN`)
  are on the Latin and go with their markers.
- **Strip `on…=` attributes with `on[A-Za-z]+=`** — `on[A-Z][a-z]+=` does not match `onMouseOver`, and the pop-up markup
  then leaks (`º` in the Latin was the symptom). Thayer's `conversion` / `glossary` bullets (`•`) go too.
- **Number a chapter by its visible figure, not its anchor**: the Latin of chapter 34 is anchored `NAME="34G"`.
- **The Loeb prints supplied words in italics**; Thayer's `<SPAN CLASS="emend">` becomes `<i>` on the Latin side only.
- **A note on a heading outside the table** (the Summary's 145) is moved after the first chapter number of its group.
- Re-run after touching: `node .claude/fetch-book.js augustus-res-gestae` (reads the cache), compare the two columns'
  `data-n` lists per Part, and grep the output for `Thayer`, `º`, `•`, `onMouse`.
## `original.prep: "cousin"` — a header inside the transclusion, and a note off the work page (Nov 2026, the Discourse on the Method)

`cousinPrep(h, warn)` runs in `originalChapter` on Victor Cousin's *Discours de la méthode* (1824) on French
Wikisource. As with the Contrat, each page carries the wiki header INSIDE `prp-pages-output` as `ws-noexport` divs
(removed balanced); each Part opens on an `<h2>` "PREMIÈRE PARTIE." (removed; a page without one is warned); Part VI
ends on Cousin's centred "FIN DU DISCOURS DE LA MÉTHODE." and a spacer (removed). Section 1 is Descartes's prefatory
note, which stands on the WORK page between Cousin's bibliographical note, the title and the contents list: only the
`alinea` div holding "Si ce discours semble trop long…" is kept, as one paragraph. Gated on `prep === "cousin"`.

On the English side, Veitch's Part VI head is typed "РАRТ VI." with Cyrillic Р, А, Т — a `dropHeads` pattern in
Latin letters alone leaves it as a blockquote at the top of the section, and nothing throws.

Re-run after touching: `node .claude/fetch-book.js descartes-discourse-on-method --force` (7 English and 7 French
fetches), check 7 notes, the three `reFixes` applied once each, no `<blockquote>` in either file, and
`node .claude/book-audit.js`.

## `head: "letter"` — a letter titled from its own printed heading (Nov 2026, Jerome's Letters)

Fremantle's edition (NPNF II/6) heads every letter with one plain paragraph — "Letter XIV. To Heliodorus, Monk." —
and Wikisource's contents page lists only "Letter 1" … "Letter 150", so the heading is the one place the
addressee is named. `letterHead` reads it off the RAW page before cleanBody (reference `<sup>`s stripped first,
numeric entities decoded so "Æmona" is stored as the character), **checks the numeral against the page asked for**
and warns on a mismatch, and returns the rest as the title; the paragraph itself is then peeled by the book's
`dropLeadParas` (capped at 100 characters after the numeral, so prose cannot match), with `dropHeadMarkers`
carrying any footnote marker down. A page with NO heading is not guessed at: only `headSupplied[n]` is used, each
with its source in a comment (Letter 148, from CCEL's copy of the same edition), and the run prints how many
titles were read and how many supplied. One trap met on the way: the rule under the volume's half-title arrives as
twelve `&#8212;` entities, and `dropLeadParas` flattens entities to spaces, so `/^[—–-]{3,}$/` cannot see it — the
entry declares `/^$/` for a block of nothing but entities.

Re-run after touching: `node .claude/fetch-book.js jerome-letters --force` (150 pages), check "149 letters titled
from their own printed heading, 1 from a heading the entry supplies" and "648 section numbers across 150 chapters
— 71 chapter(s) with NONE" (the summaries), then `node .claude/book-audit.js`.
## `prep: "euclid"` — two markups of a centred head, figures and marginal references (Nov 2026, the Elements)

`euclidPrep(h, warn)` runs on the raw page and hands its result to `kantPrep` (so the heads are fenced and lifted to
`bk-head` exactly as the Critique's are); `kantFinish`, then `euclidFinish`, run on the assembled book. Todhunter's 1872
transcription centres its heads in TWO markups — a `wst-center` div on some pages, a `<p style="text-align:center">` on
others — and the second is rewrapped as the first. **A centred line is not always a head**: a proof's conclusion is centred
too ("Wherefore the triangle ABC is equilateral,"), and every head is in capitals, so a centred block with a lower-case
letter is unwrapped as text. **Figures** (`<figure>`, often mid-sentence) are dropped and counted. **The marginal
references** ("[Postulate 3.", right-floated spans) are kept inline after a space. `euclidFinish` wraps any top-level run
outside every paragraph — a figure often leaves one, opening on a tag (`<i>Note</i>.`), which `wrapLooseText` (text-only)
cannot see — its newlines made spaces. The run prints "N figure(s) dropped, … loose run(s) wrapped". Gated on
`prep === "euclid"`; the Critique's path is unchanged.

Re-run after touching: `node .claude/fetch-book.js euclid-elements --force` (8 pages), check "277 figure(s) dropped", "216
heading block(s) fenced, 216 lifted", the six `fix applied 1x` lines and "refix applied 49x", then `node .claude/book-audit.js`
(one finding, IV. 13–14's shared construction, is genuine).

## `dropFigures` — an illustrated printing's pictures (Nov 2026, Candide)

`dropFigures: true` removes every `<figure>` in `cleanBody`, counted ("N figure(s) dropped"; a warning when none is
found). Klee's 26 drawings in the Pantheon Candide each carry a `<figcaption>` that is the FILE's name ("Candide Chapter
4.2"); with the tags stripped it stood as a loose line at the head or foot of a chapter, and nothing threw. Gated per
book. The same book's French reuses `original.prep: "contrat"`, which now also drops a centred "FIN DE CANDIDE." (text
the Contrat never prints).

Re-run after touching: `node .claude/fetch-book.js voltaire-candide --force` (30 English and 30 French fetches), check
"26 figure(s) dropped", the `Friai` fix applied once, no `<blockquote>` in either file, and `node .claude/book-audit.js`.

## `parseText` + `cutHeads` — one run of scan pages, cut at its printed heads (Nov 2026, the Book of the Dead)

`parseText: '<pages index="…" from=A to=B />\n<references/>'` renders that wikitext under the title `page(n)` returns
(`apiText`: `action=parse` with `text=`, POSTed, held in `CUT_PAGES` for the run — one request for the whole book).
`cutHeads: { skip, titles }` → `cutAtHeadings(h, n, BOOK, warn)` cuts it at every `wst-heading` div (`{{h|…}}`): the
heads are COUNTED against `skip + titles.length` and each must carry its title's words (ON/OF/THE excepted) — a missing
or extra head THROWS. Use it where a section's wiki subpages transclude named sections that do not match the scan pages
(Budge's anthology: four broken, four missing, two doubled). Three traps the cut handles, none of which throws:
- **A head sits inside the paragraph flow**: the chapter's last paragraph is left with an unclosed `<p>`, or with none
  at all where the wikitext had no blank line, and the generic wrapping pass wraps a bare run only to its first inline
  tag, splitting the sentence. The cut closes the paragraph and wraps the trailing run whole (32 chapters, measured by
  counting text outside every `<p>`).
- **A note marker on a head** is moved onto the part's first line (chapter 101's note on its title).
- **`smallcaps: "rubric"`**: `{{sc}}` (`span.smallcaps`) becomes italic; a run with no capital letter, every `{{asc}}`
  (`span.wst-asc`) and every `{{asc/s}}…{{asc/e}}` block (`div style="font-variant:all-small-caps"`, opened in one
  page's body and closed in the next) is set in capitals, the case the transcription did not record. Matched balanced
  (`blockEnd`), because a rubric can hold a note marker whose brackets are spans.

Re-run after touching: `node .claude/fetch-book.js book-of-the-dead --force` (one parse request), then check 114
chapters, 126 notes, nothing outside a `<p>` or blockquote, and `node .claude/book-audit.js`.

## The `erman` layout — an anthology read off FineReader XML, checked against four Tesseract scans (Nov 2026, Erman)

`layout: "erman"` → the `ERMAN` namespace in fetch-book.js (`extractErman` and the functions above it). The block
comment there is the full account; what is worth carrying to the next OCR book:

- **Prefer an ABBYY (`_abbyy.gz`) OCR when the typography carries meaning.** It marks italic, small capitals and
  superscript per run; Tesseract's `_djvu.txt`/`_djvu.xml` mark none of them. Look for it in the item's file list
  (`archive.org/metadata/<id>`) — older and DLI items have one.
- **Measure type size, do not read it.** FineReader's `fs` is unreliable; a paragraph's median line pitch (text
  47–50 px, commentary 43–45, notes 39–42 here) and its letters' x-height against the leaves around it separate
  the three sizes. A one-line paragraph has no pitch — classify it by x-height, and let a short line at the foot
  of a page belong to the notes around it.
- **A raised mark's digit is a vote, not a fact.** Match marks to a page's notes by a monotone alignment scored
  on the digits read (`alignMarks`): a note may be cited twice, a stray symbol in a raised run is dirt, and an
  uncited note costs most. Keep a note no mark reaches, unmarked, in its place — never guess its anchor.
- **Freeze an OCR vote.** The decisions depend on the shelf's vocabulary, which grows; writing them to a JSON
  file (`.claude/erman-readings.json`, `--revote` to recompute) keeps a re-run byte-identical. A change to the
  extraction that moves words shifts the indices: the run reports `stale` readings — revote then.
- **Tesseract reads a macron as an acute (ē, ō → é) or drops it (ū → i).** With FineReader keeping the base vowel,
  the two together locate every macron; restore by a reviewed table, never by letting the vote touch an accent.
- Re-run after touching: `node .claude/fetch-book.js erman-egyptian-literature` (cache only, ~2 s), then
  `node .claude/book-audit.js` and `node .claude/test-library.js`.
## The `egtales` layout — a plain-text Gutenberg file cut at its contents heads (Nov 2026, Petrie's Egyptian Tales)

Don Quixote's plain-text path with a closed vocabulary of capital lines: every all-capital line alone in a block must be
a tale head (`EGTALES_HEADS`), a REMARKS head (a `bk-head` in the tale it follows) or a plate caption
(`EGTALES_CAPTIONS`, dropped); anything else is warned about, never printed. The captions ("THE FAREWELL", "THE
FLIGHT", "GOING TO WAWAT", a dynasty line under some) read exactly like section heads — the 1899 List of Illustrations
is what says they are not. A block whose every line is indented two spaces is verse. The witness for the 25 `fixes` is
a word-level alignment of the transcription against the IA OCR of BOTH printings, keeping only the places where the two
OCRs agree with each other and not with the transcription (45 hits, most of them OCR noise shared by both), then
a one-witness pass over words the transcription prints once or twice; every row was read in the scan's text before it
was written.

Re-run after touching: `node .claude/fetch-book.js petrie-egyptian-tales` (cached; `--force` refetches one file), check
"6 tales, 147 paragraphs, 1 verse block(s), 4 Remarks heads", "dropped 7 plate caption(s) and 2 [Page N] mark(s)", and
every `fix applied 1x`.

## `cutHeads` and `prep: "paine"` — titled heads and a pamphlet's tables (Nov 2026, Common Sense)

`cutHeads: [rx, …]` makes `cut` find its heads by TEXT instead of by a "CHAPTER II" numeral: one pattern per head, in
order, tested on the centred block's text with its tags turned to spaces (so a long s splits a word — "pre s ent",
"COMMON SENS E." — and the patterns allow for it); a missing head or one out of order THROWS. `cut(n)` may now return
null, and that part is read whole (Common Sense's Introduction and Appendix are pages of their own).

`prep: "paine"` (`painePrep`, on the raw page after `cut`) removes every centred FINIS block (two inside the text, which
would otherwise be one-word quotations) and rebuilds each `<table>` as a `bk-table` through the treaty's stash, put
back right after `cleanBody`: the hidden alignment "0" goes, a ditto mark becomes the words it stands for, a first row
with no figure is the header, and `colspan` is kept. Gated per book.

Re-run after touching: `node .claude/fetch-book.js paine-common-sense --force` (three fetches), check "1 FINIS dropped"
on Part 5 and "1 FINIS dropped, 2 table(s) kept" on Part 6, and `node .claude/book-audit.js`.

## `layout: "pgchapters"` — a Gutenberg HTML edition in volumes, cut at its own chapter heads (Nov 2026, The Principles of Psychology)

The plain case of Polo's two-file shape, with none of Yule's apparatus: `urls` lists one Gutenberg `-h.htm` per printed
volume, each cached whole as `en-vol<N>.html`, and `extractPgChapters` reads them as one book. `chapterHead` is a regex
whose group 1 is the printed Roman numeral; `front: [{ n, vol, anchor }]` names a front-matter division by its anchor.
What it settled, each a quiet failure if missed:
- **A division runs from its head to the next `<hr class="chap">`**, and the numerals are checked as a run I..N over
  BOTH files together — a head the regex misses would otherwise fold its chapter into the one before.
- **Cut blocks with a BALANCED div walk** (`pgDivEnd` / `pgTakeDivs`): a `<div class="footnote">` can hold a centred
  table, and a lazy `</div>` stops inside it.
- **`stripTags` keeps only a numeric `data-fn`**, so the anchor `Footnote_12_12` is keyed by its first number; with the
  whole key every marker was silently dropped and the book shipped with 1,193 notes and no markers.
- **`stripTags` keeps a `<p>` but not its class**, so a head line passes through as `<p>@@PGH…` and gets
  `class="bk-head"` back afterwards; a table passes as a `@@PGT` placeholder and is put back whole (`bk-table`).
- **Unwrap every `<a>` before the heads are read**: the heads carry anchors (`<a name id>`) and the text carries
  links to printed pages; after the markers are taken none of them is wanted.
- A note on a chapter's numeral (`<h5>CHAPTER IV.[n]</h5>`) is carried down onto the title line; every other chapter
  head is dropped (the tab names it), as are the running title and "END OF VOL. I.". Figures go with their captions,
  counted; page marks never fall inside a word in these files (measured), so they are removed with nothing in their place.

## `prep: "mencius"` — chapter marks placed from a second witness (Nov 2026, Mencius)

The Wikisource Mencius is the Analects' interleaved shape (each Chinese paragraph in a `wst-lang`
element, then its English) with **no chapter numbers in either language**. `menciusPrep`, called from
`bothColumns` before `extractInterleaved`, writes the marks that extractor already reads — 【N章】 in the
Chinese, a small-caps "Chapter N." at the head of the English paragraph after it, and 【N節】 on every
further Chinese paragraph so the Chinese column keeps its paragraph breaks. Where the chapters start is
the table `MENCIUS_STARTS`, measured once by aligning the page's Chinese against Chinese Wikisource's
孟子, which heads all 260 chapters of the standard division: every chapter start fell exactly on a
paragraph boundary. Each row is `[paragraph index, first eight characters]`. The index places the mark
and the characters check it, so a paragraph added or split upstream throws instead of shifting every
later chapter by one. If it throws, re-measure the table by the same alignment; never edit an index
by hand to make it pass. The transcription's names were already in pinyin (not Legge's spelling); the
entry's `fixes` convert the five the conversion missed.

## `layout: "ocrvote"` — a book read off several OCRs of one printing, voted word by word (Nov 2026, the Xunzi and the Mozi; Dec 2026, Ibn Battuta)

For a book with **no transcription anywhere**. The engine is its own file, `.claude/ocr-vote.js` (zero deps; a
`kind: "pdf"` witness needs poppler's `pdftotext`), called from the one `ocrvote` branch; the entry's `ocr` block lists
the witnesses (`url`, `kind`, the first and last leaf of the text, per-witness `opt`), `starts` (the primary's leaf on
which each chapter opens — it must open on a head, or the run throws), `never` (tokens the dictionary knows that are
only ever misreadings in this book, "Ms" for "his") and the text options (`aspiration`, `curly`). The witnesses are cached
as `w<k>.djvu.xml` / `w<k>.pdf` + `w<k>.bbox.html`. The header of the file walks the five steps; what each settled:
- **Read the page by GEOMETRY, never by the text file.** A DLI `_djvu.txt` interleaves Dubs's side-glosses into the
  prose line by line ("examine your- cultivation,"). With boxes, the column's edges are the most populated cluster of
  row ends and starts; a word starting at or past the right edge is margin (the glosses stand 19 px off the text), and
  the column width in PIXELS, measured over the full pages, overrides a page whose left edge the glosses dragged.
- **A page that is mostly footnote has the notes' size as its commonest row height** (a chapter opening with a long
  note): the book's body height is the floor, the notes cannot begin above the last pair of full-size rows, and a
  small row in capitals is a section head, not the notes. Each of the three was a silent loss of a page's first lines.
- **The primary owns the layout; the others only vote on words.** Two weaker scans agreeing on a footnote they both
  misfiled as text inserted a whole note into the Xunzi; an insertion where the primary has nothing is now limited to
  five words, while a run of four or more the primary has and both others lack is dropped (that is how the primary's
  own leaks go). A replacement is placed at the position it replaces, never after the token before it — placed after,
  a chapter's first word went to the end of the chapter before.
- **Join detached punctuation to its word BEFORE aligning** (the PDF's text layer sets "says :" and "far - sighted"),
  or a separate ";" is voted away against a witness that attached it. Single-confusion repairs (`mkFixer`) try the
  rules in order of frequency and take the first that makes exactly one word.
- **A figure in brackets is an enumeration**, "(1) When …": the footnote-figure rule had eaten twelve of them.
- **Quotes**: a ‘‘ is an opening double quote, not a mark; a straight " (the PDF) is paired within its paragraph,
  respecting curly ones already there; 34 Mozi paragraphs end with a quote open, which is mostly a quotation running on.
- **A row of asterisks** (three to nine short tokens spread across the column, one of them a star) is the printer's
  omission mark and is kept as `* * * * *` — stripped with the footnote marks, it would hide where Dubs left text out.
- **The dictionary is PINNED** (`DICT_SHELF`, the 87 English books of Nov 2026 plus the other ocrvote book): read off
  the live shelf, a re-run after a merge that brought books with OCR noise of their own turned "Yu" into "Yh".
- **A printing whose TYPE misleads every scan** (Dec 2026, Gibb's Ibn Battuta, the third book): four entry options, each
  inert unless declared. `ocr.tokenFix(t, prev, isWord, lex)` reads each token before the single-confusion repair —
  Gibb's st/ct LIGATURES (each scan misreads them its own way: "Stay"/"Slay"/"Alay", "moét"/"moft"/"mo^"; a token that is
  not a word takes the ONE combination of its ligature glyphs that is, a capital St/Sl/Al is lowered only mid-sentence)
  and his ACCENTED long vowels (á read as a, A, 4 or d; `lex` counts every token in all the witnesses, so "Hijdz" takes
  "Hijaz" only where the scans print it). With a tokenFix, **a token printed identically in two witnesses or more, three
  times or more, is never "repaired"**: `mkFixer`'s two-step search had made Madina Medina, Hims Huns and dirham dirhem in
  every witness alike, where no vote could undo it. `opt.notSign` reads a line-end `¬` as the hyphen, `opt.caretLig` keeps
  a `^` touching a letter (the DLI's ligature) instead of dropping it as a footnote mark, and `ocr.subs` adds confusions to
  `internalFix`. A drop capital the primary alone misreads must be mapped in the tokenFix: left to the vote, the other
  scans' word is inserted after the token before it — the last word of the previous chapter.
- **Custine's *Empire of the Czar* (Dec 2026)** added options, every one opt-in and inert for the books above.
  `ocr.volumes` is a list of per-volume `ocr` blocks (witnesses, leaf ranges, `starts`), voted one after another into
  one chapter stream, each with its own cache folder `v<k>/`. In `opt`: `hyphenRun` makes a row after a line-end
  hyphen a continuation (not verse, not a new paragraph) and splits a token the OCR fused across the break.
  `argument` classes a chapter's printed argument (the caps or small-type rows after its head) as heads, and drops
  them at the cut, except a head matching `keepHead` ("NOTE."). Under `argument`, `colRows` takes the column's edges
  from full-height rows only, or a chapter-opening page loses its first words to the margin. `Hq` is the height
  quantile (default 0.75; 0.5 here, or body rows were filed as footnotes). `smallBody` (per witness, leaf ranges)
  marks pages whose small type is BODY (a ballad, a song, the author's notes, the appendices): there the notes start
  only at a row opening with * † ‡ §. `markNote` accepts a marked note of three rows or fewer at the foot.
  `signature` drops a gathering mark ("VOL. I. C", "D 4") in the foot row. An identity `tokenFix` (`(t) => t`)
  switches on the frequent-token protection alone, without which `mkFixer` made Neva "Nova" 45 times.
- **Giles's *Liezi* (Dec 2026)** added three options, inert for the books above. Giles prints his notes INLINE, in
  smaller type under the paragraph they gloss, not at the foot. `opt.inlineNotes` stops treating the foot as notes and
  marks note rows by LINE SPACING (`markNoteRows`): a page's rows split into runs at any gap over 1.18 × the median
  spacing; a run of two rows or more is a note when its own median gap is under 0.85 ×, a single row when it is short
  (`noteRatio` × the body height) or narrow-lettered (letter width under `noteCW`, default 0.86, of the page's). Height
  alone misread short body lines; a note right under a running head is no second head (only a row in capitals is). Each
  note becomes a footnote of the paragraph above it, the paragraph it interrupted is rejoined, and a note with nothing
  before it throws. `opt.starRow` takes a row of two to four short, spread, indented tokens with one star-like glyph
  (the scans read his asterisks as `♦ 米 水 % *`) as a section break — and a star row always ends a note run, or the note
  swallowed the body after it. The wiki's transcription (it rewords Giles in about 270 places) was used only to audit.
- **Legge's *Zhuangzi* (Dec 2026)** added two more, both inert unless declared: `verseShort` makes a verse row a SHORT row
  only (a full-width row measured deep was a column the OCR set off its edge — forty mid-sentence rows had become
  verse), and `preHead` (a RegExp) drops a block above a chapter's head on its opening leaf that is the work's own
  title. `ocr.post(got, BOOK)` is the entry's own pass over the voted chapters, before its `reFixes`: the Zhuangzi's
  `zhuangziPost` puts each Book's first words in place of its title rows, sets Legge's paragraph numbers at a
  paragraph's head, drops the footnote figures, reads his Ȝ as d and places the single quotation marks.
- **Three Russian books (Dec 2026: Magnus's *Igor*, Harrison and Mirrlees's *Avvakum*, Hogarth's Kliuchevsky)** added
  options, every one opt-in and inert for the books above. **One witness** is allowed (Avvakum: the one open scan of
  the 1924 printing): `ocrVoteBook` then takes the witness's tokens as they are, with nothing to vote — the engine's
  repairs and the entry's rows only. `ocrLines` uses the OCR's own LINE groups as the rows (a curved page regrouped by
  height threw a line's last words into the row below). `runHead` (a RegExp) is the running head read by its words: a
  matching row among the first four in the top fifth is the head, and the rows above it go (a speck row above the head
  had made the head body); `runHeadNot` lists the leaves it skips (the Preface's own head), and `runHeadOnly` turns the
  generic first-row head rule off (Igor's section heads at a page's top were eaten as running heads). `parity` keeps
  only the leaves of one parity (Igor's Russian text faces the English) and `skip` drops listed leaves. `pencil` drops
  a reader's pencil strokes read as | _ / \ { } at a row's either edge (left there, a stroke after a line-end hyphen
  took the join and the half-word before it was lost: "pre- | decessors" → "decessors"). `argHang` reads an argument
  set in the body's type with a hanging indent (Kliuchevsky): the row after the CHAPTER head opens it, indented rows
  continue it, the first row back at the margin is the body. `cutPost` (fetch-book.js, an entry's `ocr.post`) splits one
  voted chapter into parts at `ocr.cuts` ([n, the words opening a paragraph], each matching one paragraph exactly) and
  drops `ocr.cutDrop` ranges — Avvakum's Life is one unbroken text, its parts are Folio's.
- **Breasted's *Religion and Thought* and Maspero's *Popular Stories* (Dec 2026)** added `figNote` (a RegExp), inert unless
  declared: their footnotes are set nearly as tall as the text, so the size rule kept them as body; with it, the notes also
  begin at the first row set off by a gap of `figGap` line spaces (default 1.1) below the top fifth of the page whose
  first token the pattern accepts (a figure, or the OCR's reading of one: `l`, `x`, `'`, `*`). It only ever moves the
  notes' start UP from where the size rule put it. Keep `‘` and `“` out of the pattern: a speech that opens a row after a
  gap at a page's foot is body (Maspero's "‘Oh, our great lord…" was lost that way). A `reFixes` replacement may now be a
  function, called as `String.replace` calls one; a string is still put in literally, with no `$1` (Ibn Battuta's entry
  wrote `"$1$2-"` and its shipped text carries that literally, e.g. "al-Malik $1$2-Zahir" — not yet corrected).
- **Watson's *Behaviorism* and Binet and Simon's *Development of Intelligence* (Dec 2026)** added six options, every one
  inert unless declared. `figs` (a witness's opt: `{ leaf: [[x0, y0, x1, y1], …] }`, fractions of the page, read off
  the page images) drops every word inside a figure's box (its labels, number and caption) and stretches the rows the
  printer set beside it back across the column, or they read as verse. `tables` (`{ gap, bigGap, contInd, notLeader }`)
  takes a run of rows split by a gap wider than `gap` line heights as a TABLE, its cells read off the PRIMARY's geometry
  and not voted (the other witnesses drop the same rows by the same test); a "table" of non-words or holding "Fig." is a
  figure's labels and is dropped. It mistakes two-column question lists for tables (Binet and Simon), so declare it only
  where the tables are simple, or limit it with `tables.leaves` (a witness's own leaf ranges; `keep` stops a table of
  names and figures being dropped as a figure); a mangled table is typed from the page image as a `reFixes` row. `numHead` (a RegExp)
  is a centred row that is the chapter's numeral alone; `centredHead` a centred row in upper and lower case (both
  margins over a line height, within one of each other, no closing stop); `capsHead` a row of twelve letters or more in
  capitals even at full width. `smallNote` (a RegExp, with `smallBody`) is the first row of a note on those leaves when
  the printing opens its notes on a figure ("1 In my third lecture") — it must follow a gap. Checked by reading the
  diff (each is behind its option); `mozi`, `liezi` and `breasted-religion-and-thought` were re-fetched to confirm.
  Binet and Simon then added two more, also inert unless declared. `dashGap` (`[min, max, fromLeaf]`, in line heights)
  reads a wide blank between two words of a row as the printed surname dash ("Le ——, eleven years"), which no scan
  reads; it is set as U+2E3A for the entry's `reFixes` to place. `colAt` (`{ leaf: [l, r] }`, fractions of the page)
  fixes a page's column edges where its long rows are mostly an indented list in small type: there the edges were
  found on the list, and every full-width row lost its first or last word to the margin ("(there were 6)" read
  "(there 6)"). Read the edges off the neighbouring pages of the same parity, a hair outside. Binet and Simon's
  52 tables, its two-column questionnaire and its brace lists are typed from the page images (`BINET_TABLES` in
  fetch-book.js: a box the primary drops, an anchor, the rows); the type is the entry's, not the engine's. **A box
  is the primary's only**: where the two other scans read the boxed rows alike, the vote puts them back as prose
  (twice in Binet, each removed by a reFix that names it) — after boxing, search the output for the table's words.
  A token left at the box to stop the vote was tried and dropped: the row-builder and the repairs move it. The
  scans' single-word misreadings are `BINET_WORDS`, each checked against the third scan, which keeps the accents
  and the li the other two read as h.
- **Wundt's *Principles of Physiological Psychology* (Dec 2026)** used the same options and learned four things. **The
  vote needs two witnesses**: a box in the primary alone lets the other two put the labels back, and a box in BOTH others
  deletes the side column (one witness is left). So the primary keeps its boxes, the second scan has none, and the
  third has the primary's boxes mapped by a per-leaf linear fit and widened to the full width (`WUNDT_FIGS_C`). Even so
  about 20 side columns came out scrambled with labels, and each is typed from the page image as a `reFixes` row
  that names its page. Search the output for `<blockquote>`, for "Fig. N. Capital" and run `book-spell.js`: a
  scrambled column shows as words no dictionary has. **Small-type body passages** (Wundt's indented discussions)
  read as notes by size; `smallBody` (leaf ranges, per witness) with `smallNote` (a note opens on a numeral after a
  gap) keeps them. **`opt.headTop`** (default 0.12) is the top of the page in which a row can be dropped as a running
  head: a section head at the top of a page was lost until it was 0.067. **Heads typed, not found**: the 98 section
  heads are a typed list placed by a fuzzy match (`wundtHeads`: a marker, then the words with one slip each), checked
  in context. A `reFixes` string replacement does not expand `$1` (write a function), and a row that runs after the
  word list sees the words already corrected, while one before sees the scan's.
- **Waley's *Pillow-Book* and Itō's *Commentaries* (Dec 2026)** added two options, inert unless declared. `ocr.keepMin`
  lowers the frequent-token protection's threshold (default 3): with `keepMin: 1` (and a `tokenFix`) every token both
  scans print alike is kept, or `mkFixer` turned Waley's Japanese words into English ones (Ise → "Iao", koso → "hose",
  Iyo → "Ivo"). `opt.noMargin` (per witness) files every word of a row in the column: Nagoya's PDF text layer of
  Itō's Commentaries spaces a justified line so widely that its last word ("of", "for") was dropped as a margin note
  in 81 rows. Not for a page with a head set apart (the Preface lost its head to a speck when it was on). The Pillow-Book
  votes the Boston 1929 scan with the London 1928 one (the same typesetting, two leaves apart); the Commentaries is one
  witness, five PDFs as five `volumes`, each `kind: "pdf"`.
- **Köhler's *The Mentality of Apes* (Dec 2026)** added `degree`, inert unless declared: the book measures its angles
  ("about 45°", "deviating by 90°") and the token cleaner stripped every `°` as a mark. With it, a figure glued to `°`
  (an `o` read for the 0 made 0, an opening bracket or quote and closing stops kept) passes whole, and a lone `°` joins the
  figure before it. It also needed `Hq: 0.5`: its footnotes are set nearly as tall as the text, so `figNote` and
  `noteRatio: 0.88` find them, and at the default quartile the height of a page with a long note was the note's, so
  body rows fell into the notes.
- **The Xunzi no longer reproduces its sealed text on a fresh download** (found Dec 2026, with the engine as it was before
  the options above: six words, "born" → "hom" and the like, and seven emendations that no longer fire). Mozi does.

Re-run after touching: `node .claude/fetch-book.js xunzi`, `node .claude/fetch-book.js mozi` and
`node .claude/fetch-book.js ibn-battuta-travels` and `node .claude/fetch-book.js custine-empire-of-the-czar` `node .claude/fetch-book.js liezi` and `node .claude/fetch-book.js zhuangzi`, and `igor-tale`, `avvakum-life`, `kliuchevsky-history-of-russia`, `sei-shonagon-pillow-book`, `ito-commentaries-constitution` (cached; the output should be byte-identical to the committed files —
see the Xunzi note above), check that every `refix`
fired, "20 chapters; 4 head(s)" / "36 chapters" / "14 chapters" / "37 chapters" (14 + 12 + 11 over the three volumes), "7 chapters" with "117 note(s) lifted from the small type" and 50 star breaks, "33 chapters" (17 + 16), "18 row(s) of asterisks", and `node .claude/book-audit.js`.


## `prep: "ebbinghaus"` — a report of experiments: tables, formulas, numbered sections (Nov 2026, Ebbinghaus's Memory)

`ebbinghausPrep`, run on the raw page like `painePrep`, with `ebbinghausFinish` after cleanBody. Each of these is a quiet
failure of the generic passes on a scientific report, and each is counted on every run (`EBB`):
- **Tables are kept** as `bk-table`s through the treaty's stash; a cell with the printed double rule above it is a `th`;
  the `<caption>` (the printed legend, "I. 19 minutes. 12 tests. …") is set as the paragraph before the table; a
  footnote marker inside a cell is resolved here by the same note ids cleanBody uses, since cleanBody never sees it;
  alignment padding (`color: transparent` — a "½" so 2 lines up under 2½) is dropped, or ±2 P.E. reads ±2½.
- **A figure split at its decimal point** (89 | .5, set so the column aligns on the point) is joined by `ebbDecimals`,
  which works on a colspan/rowspan grid: a column whose body cells are all ".digits", "." or empty is folded into the
  one before, and a header spanning both loses one from its colspan.
- **MathML** is written out by `ebbMath`: a fraction as (num)/(den), a side bracketed unless one symbol; `msup` as
  `<sup>`; `msqrt` as √; a one-letter `mi` in italic. U+2061 (function application, often `&#x2061;`) is a SPACE, or
  "log t" prints "logt". An unknown element is warned about.
- **`sub` is not in ALLOWED**, so a subscript (P.E.<sub>m</sub>) is carried as a placeholder and put back.
- **A figure in a centred block mid-sentence** goes with its block, so the sentence closes over it; `dropFigures`
  would leave the empty block splitting the paragraph. **A paragraph opening a page after a `</p>`** with no `<p>`
  is wrapped whole here, since the generic loose-run pass stops at its first `<i>`.
- **A grouped note list** (`<ol class="references" data-mw-group="*">`, markers "[* 1]") is not read by `notesOf`;
  its items are moved into the main list so their markers resolve.

## `layout: "york"` — a transcription in Classics in the History of Psychology, its tables typed from pictures (Nov 2026, Conditioned Reflexes)

`BOOK.url(n)` names one page per lecture (the last the Bibliography), each cached as `en-<n>.html`. What it settled:
- **windows-1252, read as bytes** (`fetchBuffer` + `TextDecoder`): as UTF-8 every ½, ° and é became U+FFFD.
- **The Word 97 markup is not nested** (`<B><P>…</P></B>`, `<I><P>…</P></I>`, `<B> <I></B></I>`), so `stripTags`'
  stack drops closers and runs paragraphs together. `yorkFlat` reads the page flat: every `<p>`/`<center>`/`<div>`/`<h…>`/
  `<hr>` breaks a paragraph, and `<i>`/`<b>` are states closed at each break and on each change, always `<i>` outside
  `<b>`, so nothing comes out crossed (book-audit's TAGS check caught the first version).
- **Where a lecture begins**: after its "LECTURE IV" head; Lecture XIV has none, so after "Posted …"; the Bibliography
  after the editor's note. The first paragraph (Pavlov's summary) is set italic whole.
- **The site editor's insertions go**: "[p. 34]" (some across a line break), "[sic]", the brackets round a reference
  number; one marker is plain text ("(1898),[12]") and is taken only when no link reached that note. "--" becomes "—".
- **Tables are pictures**: each `<img>` is looked up in `BOOK.tablesFile` (`.claude/book-tables/`, typed from the
  GIFs) and set as `bk-table` (caption lines above as `bk-head`, notes below as paragraphs); `BOOK.figures` and `fig…`
  pictures are dropped and counted; a picture in neither THROWS, and a typed table no page shows is warned about.
- `fixes` run (through `correctRaw`) on the flattened paragraphs and on each note, before the tables go back in.

Re-run after touching: `node .claude/fetch-book.js pavlov-conditioned-reflexes` (cached; `--force` refetches 24 pages),
check "187 table(s) set", "16 figure(s) left out", "17 notes (17 markers, 1 of them plain text)", every `fix applied 1x`
but "Med. Sec." (21x), then `node .claude/book-audit.js`.

## `prep: "thorndike"` — a Gutenberg file reshaped into the `pgchapters` form (Nov 2026, Animal Intelligence)

Thorndike's book (Gutenberg ebook 69904) is the `pgchapters` case in one file, set by a different transcriber, so
`thorndikePrep` (called in the `pgchapters` branch before `extractPgChapters`) rewrites it into the form James's
files have and the reader is untouched. Each rewrite is counted and throws on a mismatch, so a change upstream
cannot quietly move a note into the wrong chapter:
- **The rule is `<hr class="chap x-ebookmaker-drop">`**, which the reader's `<hr class="chap"…` does not match.
- **All the notes stand in one FOOTNOTES division after the last chapter**, numbered 1–46 across the book, with bare
  anchors (`Footnote_12`). Each goes to the foot of the division holding its FIRST marker, in James's anchor form
  (`Footnote_12_12`, the `label` span); 48 markers for 46 notes, two notes being cited by two table cells each.
- **A chapter head is one `<h2>`** ("CHAPTER IV<br>" + the title + sometimes a note): it becomes an `<h5>` numeral
  (`chapterHead` finds it) and an `<h4>` title, which the reader drops, or keeps as a head line when it carries a note.
- **The inner heads are `<h3>`–`<h5>`**, which the reader drops or holds as James's numeral lines, so they move to
  `<h6>`; the running title `<h1>` over chapter I goes.
- **A figure's class carries its width** (`figcenter illowp48`), cut to the bare class the reader drops; **a table is
  bare**, wrapped in the `<div class="center">` the reader stashes; **a quotation is `<div class="blockquote">`**, made a
  `<blockquote>`; **a `<ul>`** (the kittens' ages, a schedule) becomes one paragraph, an item to a line — unwrapped by
  the tag strip its items ran together outside every paragraph.

## `prep: "manifesto"` — a base page holding a preface, an opening and advertisements (Nov 2026, the Communist Manifesto)

`manifestoPrep(h, page, warn)` runs on every raw page (the first and each extra of a `page(n)` array) before `notesOf`
and `cleanBody`; `manifestoFinish` runs on the assembled part. The base page `Manifesto of the Communist Party`
transcludes the cover, the title page, Engels's preface, its note list and djvu page 15 (the unnumbered opening), then
a collapsed box of advertisements; `cleanBody` alone would take all of it as one part. So the base page is cut by its
landmarks: the preface from the wrapper holding the `Preface` anchor to the wrapper of `data-page-index="15"`, the
opening from there to the `mw-collapsible` box — a missing or out-of-order landmark THROWS. Every `wst-center` (and
the one `wst-block-center`) is a head: the first on a page is the printed part head and is dropped, unless it carries
a note marker (Part I's), and every other is fenced and lifted to one `bk-head` with its lines as `<br>`; a block over
200 characters is kept as text and warned. Engels's `wst-right` signature is unwrapped to a paragraph.

Re-run after touching: `node .claude/fetch-book.js marx-communist-manifesto --force` (six fetches), check "5 printed
head(s) dropped, 6 heading block(s) fenced, 6 lifted" and 10 notes, then `node .claude/book-audit.js`.

## `layout: "pglinknote"` — a Gutenberg HTML edition with every note at the end (Nov 2026, The Expression of the Emotions)

The OLDER Gutenberg HTML shape (ebook 1227), which `pgchapters` cannot read: each printed division is a
`<div class="chapter">` under an `<h2>` carrying an anchor (`link2H_INTR`, `link2HCH0001` …), and every note of the
book stands in one closing division (`link2H_FOOT`) as `linknote-N`, cited by `<a href="#linknote-N">[N]</a>`.
`extractPgLinknote` reads one file (`url`, cached as `en-page.html`). The entry names the divisions by anchor in
reading order (`pgAnchors`, section n = index + 1), the half-title to skip (`pgSkip`) and the notes' anchor
(`pgNotes`); `pgArgument: true` sets the first paragraph of every chapter after the first section as a `bk-head`
line (Darwin's argument, as the Origin's). What it settled, each a quiet failure if missed:
- **The note numbers carry a hundreds offset per chapter** (1–22, 101–120, 201–203 …), so a chapter's notes are the
  ones its markers cite, renumbered from 1 — never a range of numbers. A note cited from two sections, a marker with
  no note and a note nothing cites are all reported.
- **A note opens on "N (return)" and wraps its text in square brackets**; both are taken off, and a note without them
  is reported rather than trimmed blindly. A note of several paragraphs (Galton's letter in I) is joined with `<br><br>`.
- **Every `<div class="chapter">` must be named** (an anchor, the skip list or the notes); an unknown one is reported,
  and a chapter's `<h2>` must read "CHAPTER <its numeral>.", checked as a run.
- **A caption is a paragraph "{illust. caption = …}"**, one of them carrying a scrap of the sentence above it and one
  never closing its brace, so the whole paragraph goes with its figure, counted.
- **The typographic entities** (`&mdash;`, `&lsquo;` … ) are written as characters before anything else, so `fixes`
  rows are written with the real characters; `&amp;` stays.

## The `breasted` layout — a scholar's corpus read off the scans' glyph boxes (Nov 2026, Ancient Records of Egypt)

`extractBreasted` and the `br*` functions above it. The first book with **no transcription anywhere**: English
Wikisource has Vol. I's scan unproofread (two pages) and nothing else, so the text is read from the Internet Archive's
character-level OCR (`_chocr.html.gz`, one per volume, cached gzipped as served). Everything structural is decided by
WHERE a glyph stands, not by what the machine read; the layout's own comment has the measurements. What to carry:

- **Choose the scan for completeness before quality, and prove it.** The best-read copy (a compiled PDF of all five
  volumes) is missing Vol. II §§ 178–233 with other pages duplicated in their place, and Vols. I and IV drift by 15 and
  34 pages; its 2026 re-OCR is the same scan. Found by checking the detected page numbers (`_page_numbers.json`) and the
  run of § numbers. The Getty copies (Vols. I–III) and the Archive's own 2026 scan of Vol. IV are complete.
- **Measure size against the printed measure, never in pixels**: x-height ÷ column width gives three clean clusters
  (notes ≈ 13, translations ≈ 16, introductions ≈ 19 thousandths) across scans at three resolutions.
- **A raised glyph is found by its bottom against the row's baseline** — the note letters, the line numbers and the
  half-brackets (raised r … raised 1 → ⌈ … ⌉). **Never by size alone**: this printing has old-style figures, so 0, 1 and
  2 are x-height, and a rule that dropped small figures deleted digits from real § numbers (604 read as 64).
- **The notes are lettered afresh on every page, and that anchors them**: a monotone alignment of the page's letters
  against its candidate marks (raised letters, symbols read for a letter, a letter glued after punctuation or before a
  capital). An unplaced note is attached at the end of its own page's text — never lost, never moved off its page. The
  run prints the placed share (92.8% at first import).
- **A raised quotation mark is a mark only at a word's end** ("day's" put a note inside a word until it was not).
- **The FineReader conversions glue the word after a hyphenated line break to the next** ("pre-sentedmay"): split words
  where glyphs stand more than 0.55 x-height apart.
- **The notes take the same repairs as the text**, braces included: the printing has none, the machine reads an italic
  parenthesis as one, and a `{ … : … }` in a note trips the Library suite's stylesheet-leak guard.
- **The figure-page filter runs on the Tesseract volume only** (`noiseFilter`): on the FineReader volumes the word
  confidence is low on every transliteration line, and the same filter dropped real text.
- **The chapters are the plan's reigns, cut at the § each opens on**; where the § was unreadable the cut falls at
  Breasted's heading (the plan's fourth column, or "REIGN OF …" from the title). A reign title ending in a Roman numeral
  ("REIGN OF SHESHONK I") was taken for a running head until a head's page number had to contain a figure.

Re-run after touching: `node .claude/fetch-book.js breasted-ancient-records` (cached; `--force` refetches ~43 MB) and
check "94 chapters", "5416 notes … 92.8% placed", "3065 sections", "6 chapter(s) cut at Breasted's heading" and no
warning; then `node .claude/test-library.js`.

## `prep: "cotus"`, `prep: "rights"` and `layout: "pgslice"` — the Constitution, the Bill of Rights and the Farewell Address (Nov 2026)

`prep: "cotus"` (`cotusPrep`) cuts the Constitution's one page into the Preamble and seven Articles at the template's
`<h2>` ids, which are checked as a run (`COTUS_IDS`) — a missing or reordered heading THROWS. The page is fetched once
for all eight parts (the `CUT_PAGES` memo). A Section's head is a `<dt>`, which the `treaty` block pass would read as a
plain paragraph, so it becomes a centred block (a bold `bk-head`). `cotusSigners` rebuilds the foot of the last sheet,
whose MathML braces and nested tables the treaty pass ran into one paragraph; it insists on 12 states and 39 names.

`prep: "rights"` (`rightsPrep`) sets the Bill of Rights' twelve article rows as a centred label over a paragraph. **The
API escapes underscores in class names** (`article&#95;title`, as the treaty's `&#95;&#95;ditto`), so a pattern on a
class must allow both spellings; the first run found 0 rows for that reason.

`layout: "pgslice"` (`extractPgSlice`) reads ONE Gutenberg HTML file (`url`, decoded with `charset`, cached as
`en-page.html`) and keeps the stretch from `start` (a regex on the piece's own heading, dropped, which must match once)
to the end of the paragraph `end` matches. Named entities are written as characters from `PG_ENTITIES` and an unknown
one is reported; `<p class="r">` lines become plain paragraphs. One part.

Re-run after touching: `node .claude/fetch-book.js us-constitution --force` (check "12 states, 39 signatures" and 25
section heads over Articles I–IV), `node .claude/fetch-book.js us-bill-of-rights --force` (13 headings),
`node .claude/fetch-book.js washington-farewell-address --force` (51 paragraphs, 2 set to the right), then
`node .claude/book-audit.js`.

## `prep: "federalist"` and a per-part `parseText` — Dawson's Federalist (Nov 2026)

The text is Henry B. Dawson's edition of 1863 (validated on Wikisource), in HIS order and under his numbers, which are
the newspapers': `FEDERALIST_DAWSON` (I–LXXVI, then M'Lean's LXXVIII–LXXXV; he has no LXXVII) and beside it
`FEDERALIST_MODERN`, the modern number each title gives where the two differ (his XXXI is modern 32 and 33 in one).
The table was checked essay by essay against the opening words of Gutenberg's modern-numbered ebook 1404, and every
part's length against it (the gaps are Gutenberg's inline footnotes and alternate readings, and one paragraph of No. 6
that Dawson's newspaper text does not have — read off the scan).
- `prep: "federalist"` (`federalistPrep`, raw page) cuts the `{{Federalist Papers}}` navbox at the foot of every page
  (it follows an empty `<table class="ws-noexport">`; missed, it is a loose line "1 | 2 | … | 85"), sets the
  right-aligned `PUBLIUS.` as a plain paragraph (expects one per part), and drops a Wikisource reader's annotation
  (`<ref group="s">`, a marker "[s 1]" with no note — No. XIX).
- **`parseText` may be a function of the part**: a string renders that wikitext in place of the part's page, `null`
  fetches the page. Dawson's No. XXXIV page stops at section `XXXIV` and leaves out `XXXIVa` (its last paragraph and
  signature), moved by the wiki's editors to suit the modern numbering; part 34 transcludes djvu pp. 366–374 whole.

Re-run after touching: `node .claude/fetch-book.js federalist-papers --force` (84 parts, no warnings but "a reader's
annotation [s N] dropped" on Part 19; Part 34 ends on PUBLIUS), then `node .claude/book-audit.js`.

## The `novgorod` layout — annals read off an ABBYY export's character boxes (Nov 2026, the Chronicle of Novgorod)

`layout: "novgorod"` → `extractNovgorod` (with `novgorodPages`, `novgorodLineText`, `novgorodQuotes`).
Michell and Forbes's 1914 volume has ~700 footnotes, numbered from 1 on each page, and the OCR reads their
raised figures as `^`, `*`, `"`, `'`, a digit or nothing — so the importer reads the ABBYY export
(`_abbyy.gz`, a box for every character and a baseline for every line) instead of `_djvu.xml`. What it settled:

- **A mark is a glyph raised a quarter of the capital height off the baseline.** Stops and hyphens are
  excluded (a hyphen floats by its shape — which is why a raised ² read as `-` is missed); a raised quotation
  mark or apostrophe is a candidate only straight after a letter and before a space or stop.
- **Every candidate is read off the page, never guessed.** Method (scratch scripts, not committed): crop each candidate with its word into a
  numbered contact sheet; the entry's `marks` table holds, per leaf and in reading order, a note number or the
  text the glyphs are (`"’"`, `"p"` for the broken italic "Posadnik-shi", `""` for a speck; `"\"⟦2⟧"` puts a
  note beside a quotation mark in the page's order). Every candidate must be in the table, every row used,
  every note cited — the run says which is not.
- **Count reconciliation per page does not work**: a note is often cited twice, and ~10 % of marks are missed
  by the box test. The missed ones were found from the notes never cited and written as fixes rows
  (`⟦k@leaf⟧`); a bare `⟦k⟧` resolves against the paragraph's own pages.
- **Notes**: the foot of the page in a smaller size, or (where the engine gives notes the body's size) the run
  set smaller by its capitals and closer by its pitch; two notes on one line split at a 40 px gap before a
  mark; a printer's signature ("D 2", "* M2") is dropped.
- **Lines**: pieces on one baseline join (a column of year heads beside the text, and a quotation mark hung in
  the margin); a line set 200 px in beside a year head continues it (the hanging layout).
- **Quotation marks**: the printer spaces them on both sides, so a mark between two spaces is decided by the
  paragraph's alternation after its neighbours have had their say (after a colon it opens).
- **What the second OCR is worth**: a PDF of another copy (Acrobat Capture, 2000) diffed well for the first
  seventy pages and then lost its order; the rest was checked by the odd-word list and the page.
- `NOVGOROD_DUMP=<file>` writes the paragraphs, the dropped lines, the notes, the raw pre-correction text
  (`.raw.txt`), the candidates (`.cands.json`) and every line with its box (`.lines.json`) for cropping.
- Re-run after touching: `node .claude/fetch-book.js novgorod-chronicle` (reads the cache) and
  `node .claude/test-library.js` (`novgorodChecks`). Any change to how body lines are read can renumber the
  candidates on a leaf and invalidate `marks` — the table-length check catches it.

## `prep: "franklin"` — an old Gutenberg file reshaped into the `pgchapters` form (Nov 2026, Franklin's Autobiography)

Pine's edition (Gutenberg ebook 20203, 1916) is a 2006 file: ASCII with named entities, attributes wrapped across
lines, self-closing anchors. `franklinPrep` rewrites it into James's form before `extractPgChapters` runs, every
rewrite counted and throwing on a mismatch (35 rules, 19 heads, 20 drop caps, 119 notes and markers, 13 verse
blocks, 23 epitaph lines, 13 virtues, one caption left). What it settled, each a quiet failure if missed:
- **The drop caps are pictures** (`<img alt="block-D">` then "EAR SON"): the letter is read off the alt text, or the
  book opens on "EAR SON" and every chapter loses its first letter.
- **A `center_caption` is not always a caption**: it is dropped only beside a figure (after it, or — the almanac —
  before it); the heading of Franklin's address "To the inhabitants of the Counties…" is one too, and kept.
- **A facsimile is a picture set in a TABLE** (the Courant, the Gazette, the almanac), made a figure first, or the
  reader would keep it as a table of empty cells.
- **The scheme of the day is six tables with brace pictures between the columns**, rebuilt as one three-column
  table; the chart of the virtues is kept as it is.
- **The camp-stores list carries two transcription slips**, checked against ebook 148 (the Harvard Classics):
  one item split over two rows, and ½ written "1-2"; both put back (eighteen items).
- Pine's Introduction, the appendix and the bibliography are not imported; chapter 0 is the authored `about`.

Re-run after touching: `node .claude/fetch-book.js franklin-autobiography` (reads the cache; check "19 divisions,
117 notes … 16 head(s) inside a chapter, 3 table(s) kept, 30 figure(s) left out"), then `node .claude/book-checks.js
franklin-autobiography`.

## `layout: "tocqueville"` — two Gutenberg etexts of 1997, notes as starred letters (Nov 2026, Democracy in America)

Ebooks 815 and 816 (cached as `en-vol1.html`, `en-vol2.html`) were typed as plain text in 1997 and marked up later by
two different hands, so neither `pgchapters` (no `<hr class="chap">`, no `Footnote_N_N` anchors) nor `pglinknote` reads
them. `extractTocqueville` cuts both files at their `<h2>` heads. What it settled, each a quiet failure if missed:
- **The etext splits long chapters into "Chapter VIII: … —Part III"**, each under its own `<h2>`; parts of one numeral
  are joined (24), and the numerals are checked as runs I..N in Volume I and in each Book of Volume II, which restart.
- **A note's marker is a star and a letter in the prose** (`*b`, once `**`) and the note is a `<p class="footnote">`
  (Vol. I) or `<p class="foot">` (Vol. II) opening "b <br /> [ …" — or, 14 times, set inline as "[Footnote b: …]". The
  letters restart inside a chapter, so a note goes to the EARLIEST open marker of its letter; one note printed BEFORE
  its marker's paragraph is matched at the end. **A note's bracket is the only reliable end of it**: 36 notes run on
  through following blocks of either class (a note whose own `<p>` closes mid-sentence), and 10 notes are followed,
  inside the same `<p class="footnote">`, by body text after the closing bracket — that text is put back as a
  paragraph. Brackets are balanced, because a translator's note is itself bracketed ("[[…—Translator's Note.]]").
- **Volume I's chapter summaries stand under an `<h2>` "Chapter Summary"** and its subheads are typed as plain
  paragraphs in Title Case: both become `bk-head` lines (a short paragraph with no closing stop, three quarters of
  its long words capitalised). Chapter IX's head runs over into a paragraph reading "States", which is dropped.
- The entities are five typographic ones, written as characters; an unknown one is reported. Mather's two lines of
  verse in the appendix are a `<pre>`, set as one paragraph with `<br>`. Everything after "Constitution Of The United
  States Of America" in Volume II is left out (counted, and a missing head is reported).

## The `bradford` layout — a history from its manuscript, in a Gutenberg file of 1898 (Nov 2026, Of Plymouth Plantation)

Wikisource has no transcription, so the text is Project Gutenberg 24950 (the Commonwealth of Massachusetts' 1898 printing
"from the original manuscript"), one ISO-8859-1 file (`url`, `charset`, cached as `en-page.html`; `url` names PGLAF's
mirror because gutenberg.org was down). `extractBradford` reads it; neither `pgchapters` nor `pglinknote` can. What it
settled, each a quiet failure if missed:
- **The file holds two books**: ninety pages of the 1897 proceedings (not carried; their one note, A, is reported as
  uncited and nothing else may be), then the history from the `Of_Plimoth_Plantation` anchor to `INDEX`.
- **The cuts are anchors, checked as a run**: Book I's ten `<h3>`s (`bookOne`), Book II's years (`years`, the year head a
  centred paragraph, dropped), the Appendix's `<h2>`. The empty head "Anno 1647. And Anno 1648." stays at the foot of 1646.
- **A page mark's tag breaks across lines** (`<span\n class="pagenum">`): matched with `\s+`, or 200-odd printed page
  numbers survive as bare "[293]" and read as the manuscript's. The manuscript's own "[54]" (246) go too, checked to run
  upwards ([16] stands twice — Bradford's numbering), and the space before a stop is closed.
- **Letter furniture is divs** (`closing`, `center`, `ltr_sig*`, `ltr_dt_lt`, `left`, `right`, and three bare `style`
  divs): each a paragraph; `blockquot` a blockquote; signature tables a paragraph per cell; the 1631 accounts a `bk-table`.
  The Appendix's marginal household figures (`sidenote`) are set in bold at the head of their paragraph.
- **A transcriber's placeholder is not the printing**: "[Greek: arsenokoitai]" is a `fixes` row to the Greek of page 470,
  read off Gutenberg's own page images (`24950-page-images/p0470.png`).

Re-run after touching: `node .claude/fetch-book.js bradford-plymouth-plantation` (cached), check "37 divisions, 158 notes
(157 markers; 1 …)", "54 marginal figure(s)", "542 printed page mark(s) and 246 manuscript page number(s)", no warnings and
`fix applied 1x`.

## The `lewisclark` layout — a plain-text Gutenberg file of dated journal entries (Nov 2026, the Journals of Lewis and Clark)

`layout: "lewisclark"` → `extractLewisClark` (with `LC_HEAD`). Gutenberg ebook 8419 (the 2012 file, `8419-8.txt`, Latin-1 —
`charset`; the 2005 `lcjnl10.txt` on the Internet Archive drops the `--` dashes and several stops) is ~1,620 entries, each
under the transcriber's bracketed head "[Clark, May 14, 1804]", with no chapters, contents or notes. **Provenance**: the file
names no printed edition and is not Thwaites's (its first entry is Clark's field note, which Thwaites's vol. 1 lacks — the
field notes were found in 1953); Gutenberg cleared it as public domain in the US, and the rights line says exactly that.
What it settled, each a quiet failure if missed:
- **Every bracketed line must be a head of `LC_HEAD`'s shape**; any other is warned about (a missed head runs two entries
  into one under the first one's date).
- **The tabs are months, cut at the heads listed in `lcCuts`** (found in order); `lcSpans` names each tab's months and an
  entry outside them is warned about. July–August 1806 is TWO tabs: the file gives Lewis's journal from 3 July to 12 August
  and then Clark's for the same weeks, so the dates run backwards once.
- **A line under 50 characters followed by another in its block is a hard break** (`<br>`: the date line over an entry,
  the lines of an order); an indented block is a list or table, a line to a line (its unindented lines are wraps).
- **A whole number run into a fraction** ("41/2", "13/4") gets a no-break space ("4 1/2"), right whether the page meant 4½
  or a bearing before a fraction ("N. 551/4 of a mile"); halves, thirds, quarters and eighths only (365 of them).
- **`keepParas: true`** skips the shared `joinBrokenParas`: every break is a blank line of the source, and journals that
  seldom close a sentence open most paragraphs on a lowercase word (the first run "joined 43 false breaks" that were real).
- **The FIRST of Gutenberg's end lines** ("End of the Project Gutenberg EBook" stands above "*** END"); matching only the
  second shipped the licence inside September 1806.
- The writers' spelling, doubled words ("on on") and blanks (`____`, or `_° _' _"` for an unfilled latitude) are the
  journals', not slips: `book-spell`'s 4,000 words are left. One emendation (an underscore keyed for a space).

Re-run after touching: `node .claude/fetch-book.js lewis-clark-journals` (cached), check "30 tabs, 1620 entries (Clark
1183, Lewis 431, …)", "42 list or table block(s)", "365 run-together fraction(s)" and no warnings, then `node .claude/book-audit.js`.

## The `ganguli` layout — four plain-text Gutenberg files, cut at their section heads (Dec 2026, the Mahabharata)

`layout: "ganguli"` → `extractGanguli` (with `MAHA_BOOKS`, `MAHA_SECTIONS`, `gangRepair`). Gutenberg ebooks 15474–15477 are
John Bruno Hare's sacred-texts transcription of Ganguli in four volumes (`urls`, each cached as `en-<ebook>.txt`); 18 books,
2,108 sections, plain prose. What it settled, each a quiet failure if missed:
- **Heads in three spellings** ("SECTION LXIV", one with a leading space, "Section CLXXVII") and as a bare figure between
  blank lines in books 8–11 and 16–18 (`numeric`). Every book's heads must equal `MAHA_BOOKS` (`last`, `skip`, Santi's one
  `combined` head "XXXIV-XXXV", which the printing also combines); the first difference is warned about.
- **The transcription's numbering is kept**, though it departs from the printing: every section's opening words were searched
  for in the IA OCR of two printings (`mahabharataofkri0Nroyp`, `mahabharataofkriNNroypuoft`) and the printed head above read —
  Sabha 27–80 run one behind, Drona 24–53 two and 89–178 one, Santi 355–363 one, each closed by a skipped number. Renumbering
  would part the text from every sacred-texts and Gutenberg link; the front matter says it instead.
- **Adi 175–177 had pages out of order** (the transcriber's "(???--JBH)"). `gangRepair` finds five anchors once each and
  puts the four pieces back in the 1884 printing's order, adding nothing.
- **Notes are per book, at its end** under FOOTNOTES; each goes to the section citing it, renumbered there. A paragraph not
  opening on the next number continues the note above (and a "8." inside a note is no note: only a block's first line counts).
  Two numbers cited twice (Santi 384, Anusasana 414) keep the first marker.
- **The transcriber's brackets** stay, set `bk-small` as "[Note in the transcription: …]" — not "[Transcriber", which
  `book-audit.js` reads as Gutenberg furniture; his Gita chapter heads in Bhishma 25–42, their explanation, "[End of the
  Bhagavad Gita]", a note on the scan's italics and "no section CCLXIV" are dropped, counted (19).

Re-run after touching: `node .claude/fetch-book.js mahabharata` (cached), check "2109 tabs (the preface and 2108 sections)",
"3820 notes (3820 cited; 2 second marker(s) dropped: 12.384, 13.414)", "282 sub-parva title(s)", "8 transcriber's note(s)
kept, 19 … dropped", no warnings, and that the digest still matches `book-emend.lock.json`.

## `wikiChapters` and `sections: "bekkerbracket"` — a Gutenberg text typed onto the wiki, one page per Book (Dec 2026, Aristotle's Politics)

Ellis's translation (`Politics (Ellis)/Book N`, `body: "plain"`) came from Project Gutenberg. Each Book is one page, its
chapters are `===CHAPTER IV===` wiki headings, and its Bekker pages stand in the prose in square brackets (`[1253a]`,
the first `[Bekker 1252a]`). Two gated passes in `cleanBody`, both running before `dropHeadings`:
- **`wikiChapters: true`** removes the parser's `<div id="toc">` (`action=parse` emits one on a page with four or more
  headings; index.php's render does not, so a test against a rendered page will not show it) and turns each `mw-heading3`
  "CHAPTER <roman>" into a bold figure at the head of the next paragraph, as the Ethics shows its chapters. The heading may
  carry an edit-link span after `</h3>`. The numeral is read and must move forward; a heading that is not a chapter head is
  reported and left for `dropHeadings`.
- **`sections: "bekkerbracket"`** turns each bracket into a `bk-n` with the Ethics' `data-n` key (page × 10, + 1 for b),
  forward-only (Book I marks 1259b twice; the second is dropped and reported).

Why Ellis and not Jowett: on 2026-12-03 Wikisource's scan-backed Jowett (`Index:Aristotle's Politics.djvu`) had only Book I
proofread and the other Jowett page was deleted; Gutenberg was down. A `reFixes` row returns its text LITERALLY (no `$1`); a
`book-emend.json` rule (`re`) does take `$1`, which is how Gutenberg's `_italic_` underscores became `<i>`.

Re-run after touching: `node .claude/fetch-book.js aristotle-politics --force` (eight fetches), check chapters 13, 12, 18,
16, 12, 8, 17, 7 and 161 section numbers, then `node .claude/book-emend.js --apply aristotle-politics`.

## The `lincoln` layout — Lapsley's seven volumes in one Gutenberg HTML file (Dec 2026, Lincoln's Speeches and Writings)

Wikisource has no complete Lincoln (its "Lincoln–Douglas debates of 1858" pages are stubs), so the text is Project
Gutenberg 3253, Widger's transcription of Lapsley's *Writings of Abraham Lincoln* (Putnam's, 1905), which it calls the
"Constitutional Edition" in seven volumes (`url` on PGLAF's mirror; gutenberg.org answered 503). `extractLincoln` reads
it, with `LINCOLN_TABS` (the tabs, in order) and `LINCOLN_VOLS` (the volume titles, checked as a run). What it settled:
- **The file holds more than Lincoln**: Roosevelt, an introductory note, Schurz and Choate before, McClure's *Yarns and
  Stories* after. The book runs from the `<h2>` "THE WRITINGS OF ABRAHAM LINCOLN, 1832-1843" to the paragraph holding the
  `yarns` anchor (cut before that `<p>` opens, or a bare `<p>` is left at the end of 1865); both must stand once.
- **Each later volume repeats a title page and contents**: cut from its `<h1>` "THE PAPERS AND WRITINGS…" to the next
  `<h1>`, six counted. The entities are written only after the slice, so the licence's `&bull;` is not reported.
- **Tabs**: the year heads of each volume (`<h2>1843</h2>`, every one must be listed), and in Volumes III–IV the heads of
  the speeches and debates (`head`, matched as the start of the `<h2>`; `drop`, a date `<h3>` the title carries).
  Volume III's first speech has a paragraph for a head, not an `<h2>`; it is dropped. A year printed in two volumes
  is a tab in each.
- **A piece is an `<h2>` and an `<h3>`**: the `<h2>` a `bk-head`; the `<h3>` is the transcriber's first line —
  date line, subtitle, salutation, once a sentence — so a plain paragraph. A few pieces (the Cooper Institute
  speech) have a paragraph for a head and keep it.
- **The headings are the transcription's, not the printing's where they name a subject** ("FIRST CHILD",
  "—ON MARRIAGE", "OPPOSITION TO MOB-RULE"): checked against the Internet Archive's scans of Putnam's Volumes One
  and Two (`writingsofabraha01linc_0`, `writingsofabraha01link`), which head them with the addressee or occasion
  alone. Kept, and the About page says so. Lapsley prints only Lincoln's side of the debates.
- **The transcriber's own notes**, twelve brackets signed "D.W." (1861–1864), are taken out and counted; two say he left
  out many telegrams and most of the suspended executions, and his note on Lapsley's preface that he moved the late-found
  papers of the last volume into date order. The About page says all three.
- `<pre>` blocks become paragraphs of lines; `keepParas: true` (every paragraph is the HTML's own).

Re-run after touching: `node .claude/fetch-book.js lincoln-speeches-writings` (cached), check "46 tabs, 1448 piece heads,
1361 first line(s) … 59 preformatted block(s) set as 90 paragraph(s) … 6 volume title page(s) left out, 12 transcriber's note(s) taken out" and no warnings;
the shipped words (514,501) should stay within a few hundred of the plain-text ebook's 514,812 (the heads dropped).

## `parseText` + `cut`, and `unwrapDivs` — a scan the wiki never transcluded (Dec 2026, Gandhi's Hind Swaraj)

Wikisource has no 1910 printing of Hind Swaraj; the scan-backed, validated one is Ganesh & Co.'s Madras reprint of 1919
(`Index:Hind Swaraj or Indian Home Rule.djvu`), whose foreword says it reprints the book "as it is". Its Index says
`Transclusion=no` and the work page has subpages for chapters I–VI only, so the book is read off the Page namespace:
- **`parseText` now takes precedence over `cut`** in the fetch, so one rendered run of scan pages (djvu 13–148) can be cut at
  its printed "CHAPTER <roman>" heads by `cutAtChapterHeads` (numerals checked in order; the `{{csc}}` title block under each
  head is a `wst-center` div and goes with it). The Appendices (djvu 149–156) are a second `parseText` under a different
  `page(n)` title, since `CUT_PAGES` is keyed by it. No other book declares both.
- **`unwrapDivs: /style regex/`** → `unwrapStyledDivs`: from chapter VI on, each scan page's prose sits in a bare
  `<div style="text-align:justify;">` or `text-indent:2em`, which the generic div pass set as a quotation and which a cut
  left open across two parts. Both tags go before the cut. It then runs **`joinPageTurns`**: where the text after a page
  number opens lower-case, the `</p>` before it and the `<p>` after it go (79 page turns); a bare run after a `</p>` (a
  speaker's small capitals at a page's foot) gets its own `<p>` (12). `<link>` (TemplateStyles, e.g. a `{{SIC}}` tooltip)
  is inline there, never a block.
- Its two notes say "Wikisource contributor note": `dropNotes`. The Appendices' centred names are unwrapped by `reFixes`,
  Mulhall's prison figures set as a table.

Re-run after touching: `node .claude/fetch-book.js gandhi-hind-swaraj --force` (two parse requests), check 21 chapters, no
paragraph opening lower-case except the Appendices' "(Within recent years.)", no paragraph holding two speakers, then
`node .claude/book-emend.js --apply gandhi-hind-swaraj`.

## `layout: "whiston"` — Whiston's Josephus, one Gutenberg HTML file per work (Dec 2026, the Jewish War and the Antiquities)

Wikisource has no transcription of Whiston's War, and its "The Antiquities of the Jews" is a set of empty book pages, so
both are Project Gutenberg's (2850 and 2848, from PGLAF's mirror: gutenberg.org was down for maintenance). One producer
made both files, so `extractWhiston` reads them both; the entry's `whiston` block holds the regexes that differ (`preface`,
`book`, `chapter`, `notes`, `end`) and the counts it checks (`tocs`, `unclosed`). What it settled:
- **A tab is a Book of Josephus**, the Preface heading tab 1 (in the Greek it is the opening of Book I); the Book heads are
  checked as a run I..N and the Book's own summary is the tab's first, italic paragraph.
- **A chapter head is the City of God's form**, `<p><span class="bk-n">N</span> <b>summary</b></p>`: the War's `<h2>` numeral
  plus a `<pre>` summary, the Antiquities' one `<h3>` (Book XVI ch. 3 split over two `<h3>`s); numerals checked 1..N per Book
  (the War prints "CHAPTER V." twice). The section numbers ("1. …") stay as printed text.
- **A note is keyed by its "return" link** (which names its marker's id), not its anchor — the War's Book VII note 1 has
  none — and renumbered per tab in citing order. A `foot` block with no number continues the note before it (War III.7);
  four Antiquities notes open a bracket the transcription never closes (`unclosed`, listed).
- **The Antiquities prints Book VIII's contents a second time inside the text**: an `<h3>` and sixteen `toc` lines, dropped
  (`tocs: 17`). Its file declares ISO-8859-1 and is UTF-8 ("Cæsar").

Re-run after touching: `node .claude/fetch-book.js josephus-jewish-war` and `josephus-antiquities` (cached as `en-page.html`);
check "7 Books, 110 chapter heads, 196 notes (196 markers, 1 note(s) run on …)" and "20 Books, 256 chapter heads, 592 notes
(592 markers, 0 …); 17 contents line(s)", no warnings.

## `dropFreedImg` and `unwrapDivClass` — an illustrated science book in small type (Dec 2026, The Descent of Man)

Wikisource's validated transcription of the second edition (`Index:Descent of Man 1875.djvu`, Appleton's 1875 reprint),
one wiki page per chapter as the Origin. Two things the shared extractor could not read, each a new per-book option:
- **`dropFreedImg: true`** — 78 woodcuts, set where the engraving interrupted the page, mid-sentence as often as not.
  Most are `{{FreedImg}}` (a `wst-freedimg` div or span holding picture AND printed caption); the rest a `<figure>`
  (`dropFigures`, declared beside it) with the caption in a centred block under it, or two captions in a
  `{{RunningHeader}}` row. The pass removes the wrapper, and any `wst-center` / `wst-block-center` / `wst-rh` block whose
  text opens on "Fig.", balanced; where the text after it opens in lower case it rejoins the sentence across the gap,
  closing or opening the paragraph so the HTML stays balanced whether each side was a `<p>` or a loose run. 69 of 78
  go this way; the other nine (an unexpanded `{{centerFig}}`, captions typed into the paragraph, lettered legends) and
  the paragraph ends they leave are `fixes` rows.
- **`unwrapDivClass: /class regex/`** — `unwrapDivs`' sibling keyed on the div's `class` (same function,
  `unwrapStyledDivs(h, rx, warn, "class")`): the edition's small-type supplements are `wst-smaller-block` divs, one per
  scan page, which the generic div pass set as quotations opening and closing at every page foot.
Also: each chapter's head (five shapes, some unclosed) is taken by one `^`-anchored `reFixes` row up to Darwin's
argument, which is set as `bk-head` like the Origin's; the inner section heads, Huxley's appended note's title, and the
two flattened tables (the Sandwich Islands censuses, the Lepidoptera reared) are rows too.

Re-run after touching: `node .claude/fetch-book.js darwin-descent-of-man --force` (22 requests), check every row fires,
69 figures dropped, no paragraph opening lower-case, then `node .claude/book-emend.js --apply darwin-descent-of-man`.

## The `hultzsch` layout — the translations of a corpus, read off four OCRs and voted (Dec 2026, the Inscriptions of Asoka)

Hultzsch's *Inscriptions of Asoka* (1925) prints each edict site by site: a head, the text in Devanagari or Kharoshthi,
a transliteration, then a **TRANSLATION** head, the English and its footnotes. No transcription exists. The layout is its
own file, `.claude/hultzsch.js` (its header walks every step); it reuses `ocr-vote.js`'s pieces (`align`, `vote`,
`mkFixer`, the pinned shelf dictionary, `tidy`) but reads the page itself, because `pageBody` took a TRANSLATION head at
the top of a page for a running head and let the footnotes through. The four witnesses (two readings each of two scans)
are cached as `w<k>.djvu.xml`; only the translations are kept, 81 of them, and the run throws if the primary finds
any other number. What each step settled:
- **Measure a row's height as a share of the page width**: the primary scan changes resolution at leaf 165, and a
  height in pixels lost Kalsi I–III to the footnote test.
- **A row that is not English ends the PAGE, not the translation** (`dead`): a translation runs on over the page turn,
  and a head below the leak still opens the next unit. A row opening on a line number is the inscription.
- **The footnotes** begin at the first small row after a wide gap where the rest is mostly small or closer set.
- **The names take their diacritics from a table read off the page images** (`ocr.names`, anchored, applied to each
  part of a compound and to a name broken over a line end), never a letter the OCR did not read.
- **Hultzsch's rows of dots** are read as dots, bullets, stars or commas; a run with two dots, or the single glyph after
  a clause letter, becomes one `…`, and the primary's lacuna is never voted away (dots are not a reading).
- **The clause letters** run (A)…(Z), (AA)…: a letter that breaks the run is set back when the letters either side
  agree ("(P)" for "(F)", 27 of them); a clause the vote ran into the one before is split off again.
- **Footnote marks** read as a figure, "™", "/" or a stray quotation mark are dropped or set right by rule; what no rule
  could reach (Girnar XIII, the Bairat list, the Barabar caves) is a `fixes` row, each read off the page image.

Re-run after touching: `node .claude/fetch-book.js ashoka-edicts` (cached; `--force` refetches the four XMLs), check
"81 translations" for witness 1 and the primary, every `fixes` row fired, then `node .claude/check-library.js ashoka-edicts`.

## The `columbus` layout — one document out of a Gutenberg anthology (Dec 2026, the Journal of Columbus)

Wikisource was rate-limiting (429) and has no scan-backed Journal; the text is Project Gutenberg 18571, *The Northmen,
Columbus and Cabot, 985–1503* (Scribner's, 1906), whose Journal is Markham's translation of Las Casas's abridgement
(Hakluyt Society, 1893) "with some slight revisions" by Bourne (`url` on PGLAF's mirror; gutenberg.org answered 503).
`extractColumbus` reads it. What it settled, each a quiet failure if missed:
- **The file is a whole volume**: the Journal is cut from its own `<h2>` (`JOURNAL_OF_THE_FIRST_VOYAGE`, not the section
  label or Bourne's introduction above it) to the next document's anchor, BEFORE the entities are written — the sagas
  and the later letters use a dozen entities the Journal does not, and decoding the whole file reported them all.
- **The tabs are months** cut at the date heads in `cuts` (each found once, in order); every head's month must be its
  tab's (`months`). Tab 1 is the prologue. The entry of 9 August runs on to 6 September, as printed.
- **All 325 notes stand in one division at the end**, `<p class="footnote">`, keyed by the anchor's serial; a paragraph
  with no anchor continues the note above. Each tab gets the notes its markers cite, renumbered from 1.
- **Three `<ins class="correction" title>`**: the title is the transcriber's corrected reading and is taken.
- **Fractions are two spans** after a hidden no-break space: written "2 1/2" with a no-break space, as Lewis and Clark.

Re-run after touching: `node .claude/fetch-book.js columbus-journal` (cached), check "9 tabs, 192 date heads, 325 notes
(325 markers), 3 transcriber's correction(s) taken, 34 fraction(s), 169 printed page mark(s) removed" and no warnings.

## `teiChapter` — one chapter division of one TEI file, per Folio chapter (Dec 2026, Diogenes Laertius)

- **`teiChapter: (n) => ({ b, c })`** (BOOK and/or `original`, with `perChapter`) — Folio chapter `n` is the
  `chapter` division `c` of the numbered `book` division `b` (`teiChapterOf`, which throws when it is missing). The
  whole file is fetched and cached ONCE per side (`en-tei.xml` / `tei.xml`, held in `teiWholeMemo`), and the English
  is put through `correctRaw` once before slicing, so a `reFixes` row reports its real hit count rather than one per
  chapter. Before it, `perChapter` cached one copy of the file per chapter.
- **`minChars`** (BOOK) — the floor under which an English chapter "came back short" (default 200); Diogenes's
  Cebes is two sentences. `teiSections` also takes `minBody` (passed as 100 by the `teiChapter` paths), the size
  under which a slice is taken to have no `<body>` (default 500).
- Defaults leave every shipped book's output unchanged. Re-run after touching: `node .claude/fetch-book.js
  diogenes-laertius-lives`, then `node .claude/check-pairing.js` (no row for the book).

## The `gibbon` layout — six volumes in one Gutenberg HTML file, notes told apart by their brackets (Dec 2026, the Decline and Fall)

Wikisource's Bury edition is complete for Volume I only (the rest at 1/4–2/4) and its Oxford edition for thirteen chapters,
so the text is Project Gutenberg 25717, Widger's one-file assembly of ebooks 731–736 (David Reed's transcription of Milman's
edition, revised 1845), `url` on PGLAF's mirror. `extractGibbon` and `gibbonLift` read it. What it settled:
- **The "Parts" are the transcriber's**: every chapter is cut into Part I, II… each its own `<div class="chapter">` under a
  repeated head. They are joined (a run I..N per chapter, chapters I..LXXI); the empty "Introduction" and "VOLUME …"
  divisions are dropped, checked empty. The four prefaces are found by their heads (`front`). Sections 1–4 are the prefaces,
  5–75 chapters I–LXXI.
- **Gibbon's printed argument** stands under the short head as a `p.letter`, a `<pre>` or (chapter I) an `<h3>` and a
  `p.letter`; it opens the chapter as a `bk-head`, and the tab is its first clause (`titleOf`, transcribed, small words
  lower-cased; "Chosroes on Nushirvan" → "or", the book's own form everywhere else).
- **A note ends where its brackets close, not where its markup does.** A note is a `p.foot` opening "<key> (return)" and
  "[" (its anchor paragraph is taken first; the anchor can sit inside the previous note's paragraph, and once the label is
  "611] (return)"). It runs on through further `p.foot`s, `<pre>` verses and — while the bracket is still open — plain
  paragraphs (32: Milman's numbered lists, a quoted verse). After the "]": nothing; a stray "?"; a duplicate labelled
  "[Footnote 16:" (dropped); text ending on an unmatched "]" (an editor's comment run on, or a stray "109]" — kept in
  the note); otherwise the next sentence of Gibbon's text, run into the note's paragraph (13), put back as a paragraph —
  checked against Reed's note-less transcription (ebook 890), which starts a paragraph at each. One note cites a note
  (Milman's 1981 on Gibbon's 198): spliced in, in brackets. Two `p.foot`s with no return line and no marker anywhere are
  kept with the note before them. Keys ("1a", "5911") are renumbered from 1 per chapter.
- **Editors' notes run into the text** (`gibbonLift`): a paragraph that is one bracketed note signed "—G." / "—M."
  (2), an inline "* Note: … —M." (1), and the three spans of `lift` (Guizot's essay on ancient intolerance in XV,
  Milman's Nibelungen note across Parts II–III of XXXIV, Milman's list of books at the head of XLIV), each lifted to a
  note whose marker stands at the cut, the markers the span carried moved in front of it, the chapter renumbered. Found
  by listing every text paragraph holding "Note:", "—M.", "—G." or "—W.", or opening on "[": what is left are
  Gibbon's marginal dates ("[A. D. 665-689.]", chapter LI). The transcriber's "[See The Pantheon: …]" picture lines go.
- Also: small capitals written as capitals, HTML comments dropped (one split "<!-- Not --> <!-- e -->" left a paragraph),
  five paragraphs broken at a page turn joined (a lower-case opening after a paragraph with no stop; two wrapped in a
  stray `<b>`).

Re-run after touching: `node .claude/fetch-book.js gibbon-decline-and-fall` (cached), check "75 sections from 296
transcriber's parts; 73 printed head(s); 8548 notes (8547 markers … 13 paragraph(s) of text put back out of a note, 3 + 2 + 1
editor's note(s) lifted out of the text" and no warnings; the book file reports 8553 notes.

## The Kojiki — a plain scan-backed transclusion, heads with notes kept (Dec 2026, Chamberlain 1882)

`Kojiki (Chamberlain, 1882)` on Wikisource is the validated, transcluded `Index:Kojiki by Chamberlain.djvu`, one subpage per
section, so the entry needs no layout: chapter 1 is `/Preface`, chapters 2–181 are `/Section 1`–`/Section 180`, titled from
the contents (`KOJIKI_SECTIONS`, the dittoes written out), in the work's three volumes (`parts`). Chamberlain's ~2,300 notes
go to the notes fold by the default path; his Latin passages are his translation and stay. Not taken: his Introduction and
the two appendices. Its `reFixes`:
- Every section opens on its centred head "[Sect. IV.—…]": dropped where it carries no note (174), and **kept as a
  `bk-head` where Chamberlain hung a note on it** (six sections, the three "Vol." heads and "PREFACE.") — the Freud rule,
  since a dropped head takes its marker with it and `wireFootnotes` then pairs every later marker with the wrong note.
  The drop row is not anchored at the chapter's start: in section CXIX the head stands under "Vol. III.".
- Section CXXXII opens on a bare run, and four songs (XXV ×2, CLIII, CLX) are bare text in their block: `<p>` rows.
  Checked by counting `<p>` against `</p>` and markers against notes in every chapter.

Re-run after touching: `node .claude/fetch-book.js kojiki --force` (181 fetches), check 181 chapters, 2,324 notes and the
balance above, then `node .claude/book-emend.js --apply kojiki`.

## `prep: "smith"` — a DP file with every note at the end, reshaped into the `pgchapters` form (Dec 2026, The Wealth of Nations)

Gutenberg ebook 38194 is Distributed Proofreaders' transcription of T. Nelson and Sons' one-volume printing (1852). It was
chosen over the better-known ebook 3300, which names no printing and carries none of the notes. Wikisource was not
checked because its API was rate-limiting the session. The file was fetched from `gutenberg.pglaf.org`, as
www.gutenberg.org was down for maintenance. `smithPrep` rewrites it for `extractPgChapters`, and every count throws on a
mismatch:
- **36 divisions**: the Introduction and Plan, 32 `CHAP.` heads (one printed "CHAP II." without the stop), the
  Introductions to Books II and IV, and the Appendix to Book IV. The transcription heads the Appendix "INDEX." under an
  anchor named APPENDIX, which is a slip. Each division gets a `<hr class="chap">` and a sequential `<h3 class="won">`
  numeral (`chapterHead`). The Appendix has no title `<h4>`, so it is given one; otherwise its first table caption
  would be taken as the title and dropped.
- **A Book's `<h2>` and descriptive `<h4>`** become one head line at the top of the Book's first division.
- **The 80 notes** sit in one FOOTNOTES division and run 1–80. The first five are cited from the Life and from
  Garnier's View, which are not imported, and are dropped (counted). The rest go to the foot of their marker's
  division. Note 26 is cited from four rows of the Windsor wheat table.
- A part printed as two `<h4>`s ("PART I." over an italic title) is joined (9 of them). Capitals become title case. A
  typed fraction becomes ⁵⁄₁₁. The `ft30` brace pictures go (2).
- Page marks fall INSIDE words in this file ("sil[Pg 121]ver"), so they are removed with nothing put in their place, as
  `pgchapters` already does.

Re-run after touching: `node .claude/fetch-book.js smith-wealth-of-nations` (reads the cache; check "36 divisions, 75
notes (78 markers …), 53 head(s) inside a chapter, 13 table(s) kept … 403 printed page mark(s)" and no warnings). The
shipped words (379,230) should stay close to ebook 3300's ~383,500, which includes Gutenberg's licence.

## Typed pages, one per piece, and a second transcription as witness (Dec 2026, Roosevelt's Fireside Chats and Speeches)

No printing to take: the scholarly witness (Rosenman's *Public Papers and Addresses*) is on Commons with no transcription,
and Project Gutenberg 5767 names no source and lacks five of the thirty chats. So the book is Wikisource's typed pages, one
per section (`FDR_PIECES`: the thirty chats as the author page lists them, then twelve speeches by date), with
`body: "plain"` (no `prp-pages-output` on a typed page — without it every page throws "no body"). What it settled:
- **On a typed page the wiki's furniture is inside the parser's container**: the "source document of this text is not
  known" box (30 pages), a licence box, a picture caption, a "Sources" line. Four `reFixes`, each counted; `dropTail`
  cannot reach a box at the HEAD of a page.
- **Gutenberg's independent transcription is a witness for slips, not for wording**: compared word by word over the 25
  chats both have, they differ in hundreds of places (Gutenberg's carries "My Friends", "of course" and the like, as if
  taken off the broadcast) — versions, left alone. What the comparison exposed that no printing can have meant
  (`uderstood`, "take card of", "the Nazis to sing a … warship", a hyphen typed for a dash 140 times) is in
  `book-emend.json`, not `fixes`, since no page was read.
- **A new emendation row goes at the END of the book's list**: the lock (`book-emend.lock.json`) seals the first N entries
  by position, so a row inserted before the last sealed one is reported "already in" and never applied.

Re-run after touching: `node .claude/fetch-book.js fdr-fireside-chats-speeches` (cached), check "refix applied 30x … 1x …
1x … 1x", "29 of 29 emendation(s) fired" and that the import lands on the lock's digest.

## Uncle Tom's Cabin — a plain scan-backed transclusion, six plates' captions (Dec 2026, Stowe, first edition 1852)

`Uncle Tom's Cabin (1852)` on Wikisource is the validated transclusion of the two scans of the Jewett first edition
(`… (1852 Volume 1 Original).djvu`, `… Volume 2 Original).djvu`), one subpage per chapter (`/Volume 1/Chapter 1` …
`/Volume 2/Chapter 45`), so the entry needs no layout. Titles are the two contents pages', except where the chapter's own
head differs (XXVIII "Reunion", XXXIX "The Stratagem"). The scan has no preface; another 1852 scan on Wikisource does, and
it is not taken. What it needed:
- **`dropHeads`** takes each centred head ("CHAPTER IV." over the title in capitals) and the half-title over chapter I. Over
  chapter XIX the half-title nests a second block, which no head shape reaches, so a `reFixes` row takes it whole.
- **The six plates' captions** survive as blocks between scan pages. Where a plate fell inside a paragraph (V, XVII, XXXIV)
  the row also joins the two halves. In XXXIV the first half is still a bare run when the rows apply, so that row gives
  it its `<p>`.
- Paragraphs opening on `<br>` (under epigraphs, the advertisement in XI, George's letter in XLIII) are trimmed.

**dropHeads only runs on a fetch**: a cached run re-applies `fixes`/`reFixes` but not `cleanBody`, so a new `dropHeads`
row needs `--force`. Re-run after touching: `node .claude/fetch-book.js stowe-uncle-toms-cabin --force` (45 fetches).
Then check for 45 chapters, 3 notes, every refix applied, no blockquote holding "CHAPTER" or "Page N", balanced
`<p>`/`<blockquote>`, and about 180,000 words.

## `headings` and `leapsOk` — one typed page cut at its own `==` headings (Dec 2026, the Code of Hammurabi)

`headings: (n) => [id, nextId | null]` → `betweenHeadings`, applied to the fetched page like `between`. King's
translation is typed straight onto one wiki page (`body: "plain"`, no scan) under three `==` headings, which the
parser renders as `<div class="mw-heading …"><h2 id="…">`. A part runs from the end of its heading's div to the
next heading's, or for the last part to the licence block, and is re-wrapped in `mw-parser-output` so cleanBody's
plain slice still finds it. A missing or out-of-order heading THROWS.

`leapsOk: { from: to }` lets `markLeadingSections` accept a leap the edition really makes: King's laws run
1–12, 14–65, 100–282, and the guard's six-step limit stopped the numbering at 65 (64 of 247 numbered, no warning).

Re-run after touching: `node .claude/fetch-book.js code-of-hammurabi --force`, then count the laws (247, 1–282
without 13 and 66–99).

## The `lascasas` layout — a plain-text Gutenberg file cut at its printed heads (Dec 2026, the Destruction of the Indies)

Wikisource's "A Short Account of the Destruction of the Indies" is the anonymous English translation of 1689 tagged
`{{no source}}`; Project Gutenberg 20321 is the same translation from the London printing (R. Hewson, 1689), so it is the
witness (`url` on PGLAF's mirror, the ISO-8859-1 file, `charset`; gutenberg.org answered 503). `extractLasCasas` reads it:
- **The cuts are the printed heads** (`heads`: the exact first line of each, alone in its block, found once, in order);
  chapter 1's head is a centred five-line block opening "THE CRUELTIES". The tab names the head (`titleOf`, the
  printing's spellings kept), and the head is dropped from the text. The title page and the 1689 translator's
  "Argument … by way of Preface" are not carried; the text stops at "FINIS.".
- **An indented block is a quotation** (Hatuey's speech, the Requirement, the letters, the Franciscan's testimony), set
  as verse where every line is ≤ 60 characters (the song of Nero at Tepeaca); the verse is formatted whole and split
  after, as its italics cross a line end. A compound broken at a line end keeps its hyphen; rule lines go.
- 35 keying slips ("decalre", "shoudl", "servent Zeal") are rows in `book-emend.json`; the period spellings stay.

Re-run after touching: `node .claude/fetch-book.js las-casas-destruction-indies` (cached as `en-text.txt`), check "21
chapters, 140 paragraphs, 12 quoted block(s) (2 in verse) … 2 compound(s) … 12 rule line(s) dropped", no warnings, and
that the emendations land on the lock's digest.

## `prep: "locke"` — one Gutenberg file of `<div class="chapter">`s and starred notes, reshaped into the `pgchapters` form (Dec 2026, the Second Treatise)

Gutenberg ebook 7370 is the Second Treatise in the text of the 1764 edition (its title page and editor's note head the
file), typed from Macpherson's Hackett reprint with nothing of his. Wikisource's "Two Treatises of Government
(1764)/Book II" is the same edition with `{{no scan}}`, on one page, so it is no better witnessed. www.gutenberg.org did
not answer; the file is read from `gutenberg.pglaf.org`. `lockePrep` rewrites it for `extractPgChapters`, and every
count throws on a mismatch:
- **20 divisions**: Locke's Preface to the Two Treatises and the 19 chapter `<h2>`s ("CHAPTER. I."), read as a run
  I..XIX; each gets a `<hr class="chap">` and a sequential `<h3 class="won">` numeral, and the chapter's `<h3>` title goes
  with its head (the tab names it, from `titleOf`). Chapter I's `<h3>` is the treatise's own title, which the edition
  prints over chapter I in place of a chapter title; `titleOf` uses it. The empty "Book II" division and "FINIS." go;
  a closing rule is put before Gutenberg's END line.
- **10 notes**, eight of them Hooker: a star after a word (two stars for a second note in one place) and the note as
  the next paragraph, `(*…)`. Each note goes to the earliest open marker with its own number of stars, in James's anchor
  form, and lands under its chapter.
- **6 quotations** are `<div class="blockquot">`, made `<blockquote>`; Juvenal's three lines (chapter XIX) are a
  borderless table, made one quotation, a row to a line. The 243 "Sect. N." paragraph numbers stay as
  printed (two misprints, "Sect, 10." and "Sec. 219.", are emendation rows).

Re-run after touching: `node .claude/fetch-book.js locke-second-treatise` (reads the cache; check "20 divisions, 10 notes
(10 markers …)" and no warnings), then `node .claude/book-emend.js --apply locke-second-treatise`.

## The `brehaut` layout — the Internet Medieval Sourcebook's one-page transcription (Dec 2026, Gregory of Tours)

Brehaut's *History of the Franks* (Columbia, 1916) is a book of selections: he translated chapters whole or in part
and summarised the rest in square brackets. The only full transcription is Paul Halsall's single HTML page on the
Internet Medieval Sourcebook (`gregory-hist.asp`, ISO-8859-1), so the entry reads that page with its own extractor,
`extractBrehaut`. What was settled:
- The page is read flat. A centred "BOOK N" starts a Folio chapter (they must run I–X); "HERE BEGIN THE CHAPTERS" opens
  Gregory's contents, whose lines go out as `bk-small`; the incipits and explicits ("HERE ENDS…", "IN CHRIST'S NAME…",
  "IN THE NAME OF OUR LORD…") become `bk-head` in sentence case, with `brehaut.names` restored to capitals.
- A chapter head `<b>N.</b>` takes its title from the contents (it throws when the number is not there), Bede's
  `bk-n` form. A bracketed summary `[<b>N.</b> …]` is kept as Brehaut printed it.
- Halsall's `[note: …]` are Brehaut's footnotes, lifted into the notes fold; a note set in italic with roman for emphasis
  is flipped. `brehaut.drop` removes Halsall's own additions (the Latin of VIII.20 with a modern article); `brehaut.raw`
  are four repairs of the transcription that must each match once (a bracketed Psalm reference made a note, "NAWIE").
- The transcription was corrected against five Internet Archive scans of the 1916 printing, by context, words and
  punctuation apart; a reading the scans split on was read off the page image. The 408 corrections are
  `.claude/book-fixes/gregory-history-franks.json` (`[from, to, why]`), each applied once. "Pappalus" (once, against
  four "Pappolus") is the printing's own and stays.
- Not taken: Brehaut's introduction and endnotes, and the selections from Gregory's *Miracles*.

Re-run after touching: `node .claude/fetch-book.js gregory-history-franks --force` — 10 Books, 443 contents lines,
177 chapter heads, 89 bracketed summaries, 44 notes, 4 raw repairs, 408 fixes each applied once — then
`node .claude/book-checks.js gregory-history-franks`.

## `prep: "megasthenes"` — one wiki page per fragment, each opening on a printed head (Dec 2026, Megasthenes' Indica)

McCrindle's *Ancient India as Described by Megasthenês and Arrian* (1877) is transcluded on Wikisource one subpage per
fragment, from a proofread scan. `MEG_PAGES` (above `BOOKS`) is the tab list — `[wiki subpage, title]` in the order and
wording of the printed contents, because the wiki's previous/next chain skips pages (it breaks at XXVII.B). Fragments I.B
and XIII.B have no page of their own: the printing sets them as notes to I and XIII, and they arrive there. The parts are
Schwanbeck's four Books, the Doubtful Fragments and Arrian (`megAt`). Three passes:
- **`megasthenesPrep`, on the raw page**: Fragment I's page carries two note lists — McCrindle's twelve as a named group
  (`<ol class="references" data-mw-group="ref">`) and I.B as a plain one. `notesOf` reads only an exact
  `<ol class="references">`, so it read I.B alone and twelve markers opened nothing (`book-audit`'s "a footnote marker
  carrying no target"). The lists are merged in marker order. The API writes the item ids as `cite&#95;note-N`; the
  hrefs are `#cite_note-N`.
- **`megasthenesFinish`, on the record (cached and fetched alike)**: every centred head arrives from `cleanBody` as a
  `<blockquote>`. A paragraph that stood in one becomes a `bk-head` line when it is 300 characters or shorter, and plain
  prose otherwise (three fragments are indented whole). The opening number line ("Fragm. XV.B.") goes unless a note is
  anchored on it, and so does an opening italic title identical to the tab's. A number line later in a tab stays: XLV's
  text is printed after L C. Heads set in capitals are given in title case.
- **`megasthenesNotes`**: Fragment XLIII's note 3 is cited inside note 2. It is spliced into note 2 in square brackets
  at its "[3]".

`check-twins` reports Fragment XXVI and Arrian's chapter X sharing 61%. That is right: the fragment *is* Arrian's chapter
X, printed twice in the book. Re-run after touching: `node .claude/fetch-book.js megasthenes-indica` (reads the cache;
check "1 page(s) with two note lists made one (13 notes)", 228 notes, no warning, and no "does not reproduce").

## `prep: "nietzsche"` — numbered sections set as centred lines of their own (Dec 2026, Beyond Good and Evil)

Zimmern's translation (Macmillan, New York, 1907) is transcluded on Wikisource one page per chapter from a proofread scan
(every page `data-page-quality="3"`): the Preface, Chapters I–IX and "Aftersong" (the printing's "EPODE. FROM LOFTY
MOUNTAINS."). Nietzsche's 296 aphorisms are numbered straight through the book, plus 65a and 73a, and each number is a
centred paragraph of its own above its text (`<div class="wst-center"><p>24.</p></div>`). No `sections` rule reads that —
`leading` wants the figure inside the paragraph and restarts its forward guard at 0 on every page, so chapter II's 24 is
refused as a leap. `nietzschePrep`, on the raw page:
- **lifts each number into a `bk-n` marker at the head of the paragraph under it** (`data-n` = 10 × the number, + 1 for an
  `a`). One sweep, in reading order, checked forward by one (or the `a` of the one before), each failure reported. The
  `a` arrives in a `wst-asc` span or a small-caps one; inner tags are stripped before the number is read. One number is
  printed "29," and read as 29.
- **Aphorism 1 shares a paragraph with the chapter head** ("FIRST CHAPTER.<br>PREJUDICES OF PHILOSOPHERS.<br>1."), inside
  the half-title's div with a rule between, so the div-anchored form cannot see it; a second alternative of the SAME
  regex reads a paragraph whose last line is the number (as two passes the forward check met 1 after 23). The head is
  left to `dropHeads` (one all-capitals pattern, as for The Prince).
- **Aphorism 237 is verse**: its marker gets a paragraph of its own above the `ws-poem` block.
- Drops the `__reconstruct_bracket` spans (the ⟨ ⟩ round two words Wikisource supplied for a damaged page — `ws-noexport`,
  but on a span, which cleanBody's div rule does not reach), the hidden `wst-dhr` spacers and the half-title's rule.
- **`aphorismSlips`** repairs a misread number from the scan: chapter III's 58 is transcribed 53 (PDF page 95). Counted;
  "DID NOT FIRE" is printed when a row stops matching (and the tally is skipped on a cached run, where the prep never runs).

Ten `fixes` were read off the scan after a word-by-word diff against Gutenberg 4363 — which is the Complete Works reprint,
a later revision of the translation with italics in capitals and -ize spellings, so most differences are the revision
and were left; the closing poem there is a different translator's. The lost words: "architecture. It" at the Preface's
page join, "modern ideas" cut to "modern is", "What a person is". Seventeen non-word slips are rows of `book-emend.json`.

Re-run after touching: `node .claude/fetch-book.js nietzsche-beyond-good-and-evil --force` (check "298 aphorism
number(s) read", "slip 53 → 58 (after 57): fired", ten fixes each applied once, no warning), then
`node .claude/book-checks.js nietzsche-beyond-good-and-evil`.

## `prep: "ricardo"` — a DP file with its notes at the end and notes cited from notes (Dec 2026, Ricardo's Principles)

Gutenberg ebook 33310 is Distributed Proofreaders' transcription of the FIRST edition (John Murray, 1817), the
printed errata already carried in. It is the only open, proofread edition found; the third (1821, with "On
Machinery") numbers its chapters differently, so the About page says so. Wikisource has the same 1817 edition; its
API was rate-limiting the session, so it was not compared. `ricardoPrep` rewrites the file for `extractPgChapters`,
and every count throws on a mismatch:
- **32 divisions**: the Preface and 29 chapters, each `<h4>CHAPTER N.</h4>` over an `<h5>` title. The printing
  repeats two numbers and stars the second ("V*.", "VIII.*"), so the printed numerals are checked as that run, then
  each division gets `<hr class="chap">` and a sequential `<h3 class="won">` numeral. The titles in `titleOf` keep
  the stars. The contents go, and so does everything after chapter XXIX (errata, index, advertisements).
- **The 65 notes** sit in one block at the end, with bare anchors (`Footnote_12`) and bare-figure markers. They are
  moved to every division one of their markers stands in, in James's anchor form. Notes 22 and 24 are each cited
  twice, the second time without an anchor. Marker 56 is typed "567", so a marker is read by its link, and the
  one figure that differs is counted. **Notes 29 and 34 are cited from inside notes 28 and 33**. As in the Kant
  prep, each is spliced into its parent in square brackets and dropped, leaving 63 notes and 65 markers.
- **Tables are bare `<table>`s**, five of them inside a bare `<div>`. Each is put in a `<div class="center">` with the
  paragraph inside its cells unwrapped (30 in the text, 5 in notes 8 and 12, set a row to a line). The two
  centred captions of the Spain account become paragraphs. Drop capitals are unwrapped, and the six numbered lists
  in `blockquot` divs become quotations. Page marks fall inside words, so they are removed with nothing in their
  place.

Re-run after touching: `node .claude/fetch-book.js ricardo-principles` (reads the cache; check "32 divisions, 63
notes (65 markers …), 0 head(s) inside a chapter, 30 table(s) kept … 586 printed page mark(s)" and no warnings),
then `node .claude/book-emend.js --apply ricardo-principles`.

## `prep: "capital"` — tables, printed heads and small-capital section heads (Dec 2026, Marx's Capital)

Wikisource's transcription of the Modern Library reprint of Kerr's 1906 *Capital* (Moore and Aveling, revised by
Untermann), one page per preface and chapter. `capitalPrep(h, warn)` runs on the raw page and rebuilds every `<table>`
as a `bk-table` through the treaty's stash (a ditto written as its words, a note marker in a cell resolved by the page's
own note ids, chapter I's stretchy MathML brace written "}"); `capitalFinish(html, warn)` runs on the cleaned chapter:
the opening centred block (two in chapter XXX) is the printed head and goes, except a section head inside it and the
one title that carries a note (XXXIII); every other centred block is read a line at a time — a section head (set in
small capitals, transcribed in lower case, given in the house title case), an italic sub-head, a county of chapter
XXV's survey, or a caption (in capitals, or one of `CAPITAL_CAPTIONS`) becomes a `bk-head`, the prefaces' signatures
become paragraphs, Part VII's head left at the foot of chapter XXII goes, and the rest stays a quotation. The cache
holds the finished chapter, so a change to either function needs `--force`.

Re-run after touching: `node .claude/fetch-book.js marx-capital --force` (38 fetches), check "capital: {tables:46,
heads:38, headLines:114, sigs:6, partHeads:1}" and 1105 notes, then `node .claude/book-emend.js --check`.

## The Jungle — a plain scan-backed transclusion, proofread, a second printing as witness (Dec 2026, Sinclair, first edition 1906)

`The Jungle (Sinclair, 1906)` on Wikisource is the transclusion of `The Jungle (1906).djvu` (Doubleday, Page & Co., New York),
one subpage per chapter (`/Chapter 1` … `/Chapter 31`), each a plain page range, so the entry needs no layout. The index is
PROOFREAD (progress C), not validated — the rights line says "proofread". The chapters have no titles (`titleOf` gives the
numeral, as the Meditations' does). Not in copyright in the United States; in life-plus-seventy countries until the end of
2038 (Sinclair died in 1968), and `rights` says so. What it needed:
- **`dropHeads`** takes each centred "CHAPTER II" and, over chapter I, "THE JUNGLE CHAPTER I"; two `reFixes` rows take the
  printed THE END under XXXI and a blank line opening the Lithuanian song's block in I.
- **Project Gutenberg 140 is a different printing** (American spelling where this scan has *centre*, *travelled*), so it is a
  witness for slips, never a source of readings: a word-by-word diff gave the eleven emendations in `book-emend.json`, each
  a reading the scan cannot mean (*a sill of his own*, *themtraps*, *fear least*), with Gutenberg's reading named. Its
  editorial variants (*afterward*, *Jurgis'*, figures for numbers) are not taken.
- Two footnotes, both Sinclair's. Eleven wrong glossary links are off (`book-gloss-off.json`), and Kansas in *Kansas City*.

Re-run after touching: `node .claude/fetch-book.js sinclair-jungle --force` (31 fetches). Then check for 31 chapters, 2
notes, about 148,000 words, no blockquote holding "CHAPTER" or "the end".

## `prep: "riis"` — pictures, verse and tables in a proofread Gutenberg file (Dec 2026, How the Other Half Lives)

Gutenberg ebook 45502 (Scribner's first edition, New York, 1890), read from the pglaf mirror while gutenberg.org was
down. `riisPrep` rewrites it for `extractPgChapters`, every count checked and throwing on a mismatch:
- **28 divisions**: the Preface (front, `id="PREFACE"`), then the Introduction, the 25 chapters and the Appendix, each
  given a sequential `<h5 id="RIIS_N">` numeral (`chapterHead`) after the printed I..XXV are checked, its subtitle the
  `<h4>` the reader drops. The footnote block's place becomes the rule that closes the Appendix.
- **Lowell's epigraph** stands on a page of its own as a division of its own; it is made the head of the Introduction
  (the last chapter quotes it back), and the running title over page 1 goes.
- **27 notes in one block at the end**, each moved to the foot of its marker's division in James's anchor form.
  **Notes 4 and 17 are cited from pictures' captions** and describe the pictures, so they go with them (checked: the
  extractor would otherwise report note 17 "printed but never cited"). Three markers in the Appendix's table cells stay.
- **Pictures in four wrappers** (`figcenter`, `figleft`, a two-half `figure-container`, and one plain `<div>` holding a
  picture twice for e-readers) all become the bare `figcenter` the reader drops with its caption.
- **Page marks are `<a class="pagenum">`**, 303 in the text (six roman ones in the front matter are not); 27 fall inside a
  word and go with nothing in their place, one (page 294, "as|justly") falls between words with no space and gets one.
- Tables are bare (wrapped for the reader), their centred captions become head lines, the key under the Bend's table
  a paragraph, verse a quotation a stanza to a paragraph; typographic entities are written as characters.

Re-run after touching: `node .claude/fetch-book.js riis-other-half` (reads the cache; check "28 divisions, 25 notes (25
markers …), 4 head(s) inside a chapter, 9 table(s) kept, 44 figure(s) left out, 259 printed page mark(s)" and no
warnings), then `node .claude/book-checks.js riis-other-half`.

## `prep: "turner"` — one essay cut out of a Gutenberg collection (Dec 2026, Turner's frontier essay)

Gutenberg 22994 is Turner's *The Frontier in American History* (Holt, 1920); the book is its chapter I, the 1893 paper in
Turner's own reprint (his first note: "The present text is that of the Report of the American Historical Association for
1893"). Wikisource's page redirects to a no-scan copy of the same ebook. `turnerPrep` reshapes the file for `pgchapters`:
the old file writes `***START OF` with no space (so the prep finds it by regex and writes the form the reader wants); the
essay runs from `<h2>I</h2>` to chapter II's head and gets the `<hr class="chap">` the file lacks; note keys are page and
index with the serial last (`Footnote_25:1_41`) and become the serial twice; `pagenum` spans are in single quotes; the
title `<h3>` carries note 1 and becomes the `<h4>` the reader carries a head note onto; four `blockquot` divs become
blockquotes; one transcriber's `<ins class="corr">` stop is unwrapped. 54 notes, 54 markers, 4 quotations and 1 correction
are asserted.

Re-run after touching: `node .claude/fetch-book.js turner-frontier --force` (check 1 division, 54 notes, 54 markers, 1 on a
chapter head, 38 page marks), then `node .claude/book-emend.js --apply turner-frontier`.

## `prep: "grant"` and `back` — both of Grant's volumes in one Widger file (Dec 2026, the Personal Memoirs)

Wikisource's "Personal Memoirs of U. S. Grant" is a plain text pasted from Gutenberg, not a scan-backed transcription, so the
source is Project Gutenberg 4367 itself (Widger's HTML of Webster's two volumes, 1885–86; PGLAF's mirror, gutenberg.org answered
503). `grantPrep` reshapes it into James's `pgchapters` form, every rewrite counted and throwing on a mismatch:
- **The file has no division rules**: a `<hr class="chap">` goes before each of its 77 `<h2>`s, so the contents, the list of maps,
  the "VOLUME II." title with its frontispiece and the transcriber's "ORGANIZATION CHARTS" (under an `<h2>` "FOOTNOTE", marked
  "[COMPILED.]", not in Grant's volumes) fall outside every division and are left out.
- **`back: [{ n, vol, anchor }]`** (new in `extractPgChapters`, `front`'s twin): a division after the numbered chapters — here the
  Conclusion (72) and the Appendix, Grant's report of 22 July 1865 (73). `front` numbers shift the chapters; `back` ones do not.
- The chapter titles (`<h3>`, the long dash-separated lists of the contents) become `<h4>`s and are dropped; the tabs carry them
  from `titleOf`, title-cased in the entry because the house form's would give "M'clernand" and "Mcpherson". `houseTitle` now
  keeps the stop of "Mo." (Missouri) as it keeps "&c." — no other shipped title ends so (`book-emend.js --check` stayed clean).
- 94 `div.fig` blocks (maps and pictures) are dropped; the two tables of losses are kept, first row as heads, two empty rows and
  eleven dot leaders taken off; seven runs of 5+ asterisks (an omission in a quoted order) are set as "* * * * *"; the printer's
  "THE END" goes. Grant's bracketed "[NOTE.—…]" blocks are the book's own and stay as quotations. The file has no footnotes.

Re-run after touching: `node .claude/fetch-book.js grant-personal-memoirs` (cached as `en-vol1.html`); check "77 heads ruled …
94 figures, 2 tables (2 empty row(s), 11 dot leader(s) taken off), 7 row(s) of asterisks" and "73 divisions … 2 table(s) kept",
no warnings, then `node .claude/book-checks.js grant-personal-memoirs`.

## Walden — a plain scan-backed transclusion, six accounts made tables (Dec 2026, Thoreau, first edition 1854)

`Walden (1854) Thoreau` on Wikisource is the validated transclusion (index `Walden, or, Life in the Woods.djvu`,
Progress=T) of the Ticknor and Fields first edition, one subpage per chapter named by its contents title, so the entry
needs no layout; `page(n)` keeps the wiki's spelling ("…What I Lived for"), `titleOf(n)` the title-cased one. What it needed:
- **`dropHeads`** takes each chapter's head (the title in capitals) and the short rule under it, matched whole so the
  heads of Carew's poem inside Economy stay. "THE END." closes the last chapter, out of dropHeads' reach: a `reFixes` row.
- **The six accounts in Economy** arrive as lines of text in a centred block, which the reader runs into one line. Each is
  a `reFixes` row built in the entry (the literal block → a `bk-table` of item, sum, remark); only the dot leaders, the
  rules over a total and the punctuation running the sum into the sentence go.
- The plate facing p. 307 is not taken; its lithographer's two lines are a `reFixes` row. Higher Laws' omission stars get
  their own line.

Re-run after touching: `node .claude/fetch-book.js thoreau-walden` (a dropHeads change needs `--force`, 18 fetches);
check 18 chapters, 0 notes, 9 refixes applied 1x each, 6 tables in chapter 1, no blockquote holding a chapter's title,
and about 106,500 words.

## `dropScores` — the bars of music in a scan-backed transclusion (Dec 2026, The Souls of Black Folk)

`The Souls of Black Folk (2nd ed)` on Wikisource is the validated transclusion of `Index:The Souls of Black Folk (2nd
ed).djvu` (McClurg, Chicago, June 1903), one subpage per section (`/The Forethought`, `/Chapter 1`–`/Chapter 14`,
`/The After-thought`), so the entry needs no layout; titles are the contents page's. The first edition is on Wikisource
only as an outside scan link. Public domain in the United States; Du Bois died in 1963, so the rights line states the
life-plus-seventy limit (2034), as the Art of War's does. What it needed:
- **`dropScores: true`** (new, in `cleanBody`, beside `dropFigures`): every chapter opens on a bar of a Sorrow Song set
  with `<score>`, which renders as a `mw-ext-score` div whose picture's `alt` is the LilyPond source. The tag strip cannot
  read an `alt` full of `<<` and `>>`: the notes came through as a garbage line and the player as "Audio playback is not
  supported". The div goes whole (balanced, counted: "18 bar(s) of music dropped"). A bar with a `\addlyrics` /
  `\lyricsto` block leaves its words as an italic verse block, syllables joined, unless the transcription types the same
  words straight after it (three of XIV's four inner bars keep words; "My soul wants something that's new" does not).
  Two joins are corrected by `reFixes` ("travel ler", "shallabe").
- **`dropHeads`** takes the centred heads (the numeral over the title in capitals; chapter I's under the half-title).
  `reFixes`: two epigraphs' rows of asterisks (they arrive as `&#42;`), the Forethought's signature and the After-thought's
  closing "THE END", each a block that is not a quotation.
- **Witnesses**: Project Gutenberg 408 is the text of Du Bois's 1953 revision ("Russian Jew" → "a foreigner"), so it is a
  witness for slips only, never wording; archive.org `soulsblackfolke01boisgoog` (the first edition's OCR) settled the
  real-word cases ("cajoling and lying", "Too bad", "this my book"). It also prints "half-maze", "Throughout history" and
  "wide-hailed" as OCR, so the first two stand; the third is emended. 18 rows in `book-emend.json`; 27 glossary
  switch-offs in `book-gloss-off.json` (Corinth and Cairo are the Mississippi and Illinois towns, Savannah the city,
  Salem the soldier Salem Poor, and so on).

`dropScores` counts only on a fetch: a cached run re-applies `fixes`/`reFixes`, not `cleanBody`. Re-run after touching:
`node .claude/fetch-book.js dubois-souls-of-black-folk --force` (16 fetches), check 16 sections, "18 bar(s) of music
dropped, the words of 3 kept", every refix applied, "18 of 18 emendation(s) fired" and the lock's digest.

## `prep: "jefferson"` — a scanned edition's tables, nested and side by side (Dec 2026, Notes on the State of Virginia)

`jeffersonPrep`, run on the raw page like `painePrep`, its tables put back through the treaty's stash after cleanBody.
Randolph's 1853 edition sets 48 tables over sixteen pages, and Wikisource lays many of them out as **tables inside
cells**. Kept nested they did not line up row for row (the climate table, first trial), so `grid` rebuilds each one:
- **A row made only of nested tables** is a set of column groups side by side (the climate's four, Buffon's Europe
  beside America): their rows are **zipped** into the outer table, each group padded to its own width, a group's
  blank spacer columns dropped, and a head cell over the groups widened to the columns its outer column became
  (walked with the rowspans).
- **A small nested table beside ordinary cells** (≤ 12 rows: a region label spanning its counties, a stack of names
  under one brace) becomes lines in its cell; a run of one-word lines with a lower-case word among them is a
  vertically set label and becomes a phrase. Query XI's long list stays a table in a cell.
- **A one-column table** (quoted verse, the list of birds, the scale of punishments) is a quotation block of lines.
- **An empty row** (a printed rule) goes, and a cell above that spanned it spans one row fewer.
- **MathML** here is only tall braces joining rows: dropped, after a check that it holds nothing else.
- A cell's en/em-space alignment padding is trimmed at its ends (a narrow column broke the line before the figure);
  a footnote marker in a cell is resolved by cleanBody's note ids.

Counted on every run (`JEFF`). Re-run after touching: `node .claude/fetch-book.js jefferson-notes-virginia --force
--skip-original` (29 fetches) and check `jefferson: {"tables":34,"zipped":2,"spacers":8,"flattened":45,"stacked":4,
"nested":1,"lines":10,"braces":56,"markers":9}`.

## `prep: "faxian"` — Legge's Faxian, notes in round brackets and characters the transcription lost (Dec 2026)

Wikisource's *Record of the Buddhistic Kingdoms* is Giles's translation (1877), not Legge's, so the text is Project
Gutenberg 2124 (the 1886 Clarendon edition; PGLAF's mirror, gutenberg.org answered 503). `faxianPrep` rewrites it for
`extractPgChapters`, every count throwing on a mismatch:
- **40 divisions**, the chapters only (Legge's Preface, Introduction and the half-title go). Each `<h2>` ("CHAPTER
  I.<br />FROM CH’ANG-GAN …") is read as the run I..XL and dropped; `titleOf` holds Legge's titles in title case.
- **Notes are typed, not linked**: "(N)" in a text paragraph, "(N) …" as a `<p class="footnote">` under a centred
  "NOTES". Legge prints one note's figure at two or three places when it covers them all (the scan has them so), so a
  figure may repeat but never skip or go back, and every note must be cited: 413 notes, 428 markers. The printing
  numbers notes by the page; the transcriber renumbered them by the chapter. **Chapter VI's "Tushita" marker is
  missing** from the transcription; placed off the scan (archive.org `recordofbuddhist00fahsuoft`, p. 25) and the two
  after it renumbered.
- **The Chinese characters of Legge's notes were never transcribed**: Gutenberg prints `{.}` for each, 191, all in the
  notes. Each run becomes one `[Chinese]` (counted) and the About page says so. The scan's characters are legible
  (pp. 25, 30 were looked at), so they could be restored by reading the page images — not done; a guess is not a reading.
  One Greek phrase typed in Latin letters in braces (chapter IX, note 1) is replaced by the printing's Greek.
- The CRLF file is normalised first; the entity pass stops at Gutenberg's END line (its licence uses `&bull;`).

Re-run after touching: `node .claude/fetch-book.js faxian-buddhistic-kingdoms` (reads the cache; check "40 divisions,
413 notes (428 markers …)" and no warnings), then `node .claude/book-emend.js --apply faxian-buddhistic-kingdoms`.

## `carryHeadNotes` — a footnote marker on a dropped chapter title (Dec 2026, the Classic of Filial Piety)

Legge's Hsiâo King hangs a note off the printed title of chapters 7 and 9. `dropHeads` removes a head
whole, so the marker went with it and the note sat in the fold with nothing opening it. `carryHeadNotes:
true` carries every marker of a dropped head onto the opening of the chapter's first paragraph — the
Summa's `takeMarkers` / `plant` rule, in the shared `dropHeads` loop. It is opt-in, so no book imported
before it changes on a re-import. The book's own entry also shows the cheap way to drop a title block:
its `dropHeads` are built from the same `HSIAO_TITLES` table `titleOf` reads, so only those exact lines
can go. A re-run after editing `dropHeads` needs `--force`: the chapter cache holds the cleaned text.

## `layout: "taote"` — Legge's Tao Te Ching in one plain-text Gutenberg file (Dec 2026)

`extractTaote`. **Wikisource was measured and refused**: its only Legge text (`Tâo Teh King`, a typed page) is not the
1891 English — chapter 1 reads "described" where the printing reads "trodden" — and has no paragraph numbers or Parts;
the scan's Index (`Sacred Books of the East - Volume 39.djvu`) is `Transclusion=no` with pages for djvu 71, 147, 148
only (the rest 404). Gutenberg #216 is read from the pglaf.org mirror (gutenberg.org was down for maintenance).
- **Chapters** are the chunks between two blank lines, each opening on its number (`Ch. 1. 1.`, then `2. 1.`), counted
  and checked in order — a chunk off the sequence THROWS. `PART II.` must stand before chapter 38.
- **Legge's paragraph numbers** (a block's leading `N.`, taken only as the chapter's next) become `bk-n` marks; a number
  alone on its line marks the verse block under it, inside the quotation (Zarathustra's form). Five chapters number none.
- **Indented lines are verse** (Legge rhymes where the Chinese rhymes): a `<blockquote>` with `<br>`; a block that turns
  from prose to indented lines is cut there. `--` is a dash. The circumflex (Tâo) is not in the e-text and not restored.
- **Checked word by word** against the Internet Archive OCR of two copies of the 1891 printing
  (`sacredbooksofchi01oxfo`, `sacredbookschin00legggoog`): no word missing; the one disagreement both OCRs share
  ("bests", ch. 68) reads "hests" on the page image, as Gutenberg has it. No `fixes`.
- Not carried: Legge's introduction and his notes after each chapter (which hold the chapters' English titles, so the
  tabs are numbers). No read-aloud lexicon: the text names almost no one.

Re-run after touching: `node .claude/fetch-book.js tao-te-ching --force` (one request), then check 81 chapters, 231
paragraph marks, 2 Parts, and `node .claude/book-checks.js tao-te-ching`.

## `layout: "joly"` and `original.dropZwsp` — two plain-text volumes, and a scan-backed Chinese column (Dec 2026, Dream of the Red Chamber)

Joly's translation (chapters 1–56, all he published) is two Gutenberg plain-text files, read as one book by
`extractJoly`: Book I (9603) exists only as 8-bit Latin-1, Book II (9604) as UTF-8, so `urls` gives each its own
`charset`; both come from Gutenberg's own archive host (gutenberg.pglaf.org — www.gutenberg.org was down on the day).
- **The cuts are the "CHAPTER N." lines**, numerals checked I..LVI across both files (XXVII has no stop). The text runs
  from the first head to "END OF BOOK"; the preface, errata lists (already applied by Distributed Proofreaders) and
  transcribers' notes are left behind.
- **The indented lines under a head are Joly's argument** (the chapter's printed couplet) and become the tab's title.
  Chapter XXV sets it flush left — declared in `flushArgs: [25]`, not guessed.
- **Every other indented block is verse**; a line indented 3+ deeper, or opening lower-case, continues the line above
  (Book II wraps some sixty long verse lines at the block's own indent).
- **Pinyin**: 648 `roman` rows, made by a scratch pass that converted every run of capitalised Wade-Giles syllables and
  kept a row only where the converted syllables stand in the Cheng Jia Chinese of a chapter the name is in (pinyin-pro,
  every reading of each character); rows that failed were dropped unless looked up by hand (those carry the characters
  as their note). `titlesCorrected: true` — the titles are read off the corrected raw.
- **The Chinese is the Cheng Jia printing of 1791** (`紅樓夢（程甲本）/一` …), whose chapter titles Joly's arguments
  translate (the Gengchen-based `紅樓夢` on the same wiki divides 17/18 differently). `sections: "whole"` puts one
  marker on each side. The scan-backed pages set a zero-width space at every page join (642 in 56 chapters), often
  followed by a newline that draws as a space in Chinese: `original.dropZwsp` removes both, and a paragraph's leading
  `<br>`. `originalChapter` already drops the 125 variant tooltips.

Re-run after touching: `node .claude/fetch-book.js dream-of-the-red-chamber` (cached), check "56 chapters from 2 files",
"373 wrapped line(s) joined", "648 of 648 declared names", no warning, and "2 of 2 emendation(s) fired".

## The `froissart` layout — four narratives out of a plain-text Gutenberg anthology (Dec 2026, Froissart's Chronicles)

Wikisource has no English Froissart, only links to the scans of Johnes's twelve volumes (1805). The text is Project
Gutenberg 13674, the Harvard Classics' *Chronicle and Romance* (New York, 1910), whose first part reprints four narratives
of Lord Berners's translation in G. C. Macaulay's Globe edition (1895), with his notes (`url` on PGLAF's mirror;
gutenberg.org answered 503). It is a SELECTION, 34 chapters, and the front matter says so. `extractFroissart` reads it:
- **The file is a whole volume**: cut from the first narrative label (`sections[0]`) to the head of Malory's Holy Grail
  (`stopAt`), each alone in its block once. Eliot's introductory note above it is the series editor's and is not carried.
- **A block wholly in capitals is a head.** The four `sections` labels open the parts and are no chapters; every other is a
  chapter head (up to five wrapped lines), joined and title-cased for the tab (`du Fay`, `Blanche-taque` as the body spells
  them). The chapter count and each part's range must match the entry.
- **An indented block is a note**, `[N]`, numbered from 1 per chapter and printed after the paragraph citing it; it throws on
  an indented block that opens on no `[N]`, and warns on a marker with no note or a note nothing cites.
- Macaulay's round brackets (words he supplies from the French) stay. Four slips are rows in `book-emend.json`.

Re-run after touching: `node .claude/fetch-book.js froissart-chronicles` (cached as `en-text.txt`), check "34 chapters, 136
paragraphs, 86 notes (86 markers), 1 italic passage(s), 4 dash(es)", no warnings, and the emendations on the lock's digest.
## `layout: "lockhart"` — two Gutenberg HTML volumes, every note at the end of its volume (Dec 2026, Bernal Díaz)

Bernal Díaz's *True History of the Conquest of New Spain* in John Ingram Lockhart's translation of 1844 (from Remón's
Madrid printing of 1632), Project Gutenberg 32474 and 32475, one ISO-8859-1 file per printed volume (`urls`, `charset`,
cached as `en-vol<N>.html`; read on gutenberg.pglaf.org — www.gutenberg.org answered 503). Maudslay's translation from
the Guatemala manuscript (1908–16) would be the better text but has no transcription anywhere (Wikisource red link;
only uncorrected scans on the Internet Archive and the DLI), so the Library shelves Lockhart under the work's title.
`pgchapters` cannot read the files (no `<hr class="chap">`, notes at the volume's end), so `extractLockhart` does:
- **Section 1 is the Author's Preface; sections 2–214 the chapters I–CCXIII**, cut at their `<h2>` "CHAPTER N." up to
  the next head or the volume's NOTES head, the numerals checked as ONE run over both files (Volume II opens on CXXXVII).
- **A chapter's summary is its title** ("I. The time of my departure…", Grant's form): the first block under the head,
  a `blockquot` div or once (XLI) a bare italic paragraph; it leaves the body, except where it carries a note marker
  (CIII, CCII), which keeps it as a `bk-head` line with the marker. A chapter without one is reported.
- **A note is keyed by the SECOND number of its anchor** (`Footnote_17_18`) — the printed label repeats — and each tab
  gets the notes it cites, renumbered from 1. The note's closing "(p. N.)" back-reference goes; once (Volume I note 14)
  it stands inside the note's last verse line with a stray ">", so the strip runs before the verse is flattened.
- Verse (`poem` / `stanza` / `i0` lines) becomes one quoted paragraph with `<br>`; page marks go with nothing in their
  place (several stand inside a word, "oc[Pg 110]currence"); `&amp;` in a summary is written as "&" in the title.

Re-run after touching: `node .claude/fetch-book.js diaz-conquest-new-spain` (cached), check "214 sections (the Author's
Preface and 213 chapters), 170 notes (170 markers, … 2 on a summary)", "2 verse quotation(s)", "798 printed page
mark(s)", no warning.

## The Interesting Narrative — a proofread scan-backed transclusion, three addresses and the Verses in place (Dec 2026, Equiano, ninth edition 1794)

Wikisource's `The Interesting Narrative of the Life of Olaudah Equiano, or Gustavus Vassa, the African` transcludes one PDF
of the ninth edition ("NINTH EDITION ENLARGED", London, printed for the author, 1794), one subpage per chapter, so the entry
needs no layout. It is PROOFREAD, not validated (Index Progress=V; most pages quality 3), and the rights line says so. The
fifteen tabs follow the printing: To the Reader (1792, with the two letters it prints), the dedication to Parliament (the
wiki's page name says "Lord", the head "Lords"), chapters I–X, the Miscellaneous Verses, chapters XI–XII. What it needed:
- **dropHeads** for the centred "CHAP. II." heads and the half-title over chapter I; the dedication's head is a plain first
  paragraph, so a `reFixes` row takes it. "THE END." goes by `dropTail`.
- **Right-aligned lines** in Equiano's own two addresses (place and date, closings, signatures) are unwrapped; the letters
  and petitions he copies into his chapters keep their blocks, being quotations of documents.
- **Two blocks the transclusion leaves unbalanced in XII**: the Navy order's signatures (a close with no opening) and the
  Treasury memorial's head (an opening never closed). book-audit's "unbalanced tags" gate found both.
- **The scan answers the slips in To the Reader**: three were transcription (`fixes`); four are letters the scanned copy
  itself lost at the page edge, which are in `book-emend.json` with the other 35 typing slips. The printing's own spellings
  (*cloathing*, *cruize*, *foretel*, *extacy*) are left.

Re-run after touching: `node .claude/fetch-book.js equiano-interesting-narrative --force` (15 fetches), check every refix
applied, "39 of 39 emendation(s) fired", 15 sections and 42 notes.

## The `inparen` layout — an In parentheses PDF, checked against a second transcription (Dec 2026, the Alexiad)

Dawes's *Alexiad* (London, 1928) has no open scan and no scan-backed Wikisource text (Wikisource's `The Alexiad` is a
copy of the Sourcebook's, slips and all). There are two transcriptions: the In parentheses Publications edition
(Cambridge, Ontario, 2000; a WordPerfect PDF with an exact text layer, mirrored as Internet Archive's `alexiad_dawes`)
and Halsall's OCR in the Internet Medieval Sourcebook. The PDF is the base, read by `extractInParen` from poppler's
`pdftohtml -xml -i -q` (cached `en.pdf` / `en.xml`; poppler is the same dependency `ocr-vote.js` has). What was settled:
- **The text layer is MacRoman read as WinAnsi** (Ò Ó for curled double quotes, Õ for ’, ¾ for æ, Ñ for a dash): each run
  goes back to its bytes through windows-1252 and is decoded as `macintosh`. A character with no WinAnsi byte is reported.
- A line is several `<text>` runs where the font changes; they are grouped by page and top (±3 px). Size 27 is a head,
  21 a page number, 18 the body; a row at the paragraph indent opens a paragraph. A line-end hyphen joins without a space,
  except before "or" (a suspended hyphen, "good- or ill-will").
- A chapter numeral opens its paragraph and becomes `bk-n` in arabic, checked to run on; eight are printed without the
  stop or with a comma and are taken only when they are the next figure. The Preface opens tab 1 under a "Preface" head,
  its four numerals left as printed; "Book I" follows as a `bk-head`.
- Dawes's footnotes are set in braces at the word; they are lifted to the notes fold (the Sourcebook has the same notes
  at the same places, in square brackets).
- The song of Book II is in the Ismini Greek font; `inparen.greek` maps its glyphs, read off the page; an unknown glyph
  throws.
- **The corrections** are `.claude/book-fixes/anna-komnene-alexiad.json` (184 rows, `[from, to, why]`, each applied once).
  The two texts were aligned word by word per Book (208,000 tokens, 1,477 differences; the Sourcebook's OCR is wrong in
  nearly all). Three kinds of base fault were taken from the Sourcebook: a hyphen the edition lost where the printing
  broke a compound at a line end (133 rows; the Sourcebook's own line-break hyphens and dashes struck out — a second
  part that is a function word, and a short list); a dash the edition set as a hyphen (23 rows, made an em dash); and 28
  hand rows (misreadings such as "on the cast", "in his own rain", an ï for è / ê in "cortïge" and "mïlée", run-together
  and split words, three quotation marks). Punctuation-only differences keep the base.
- Not taken: Dawes's Introduction, and the Sourcebook's summaries and added notes.

Re-run after touching: `node .claude/fetch-book.js anna-komnene-alexiad --force` — 15 tabs, 16 heads, 380 paragraphs,
165 chapter numerals (8 without their stop), 74 notes, 2 lines of Greek, 184 fixes each applied once — then
`node .claude/book-checks.js anna-komnene-alexiad`.

## Witness correction — a transcription put back to its printing word by word (Dec 2026, Dewing's Procopius)

`procopius-wars` is the `lacus` layout (Thayer's 51 one-asterisk pages of Dewing's Loeb, 1914–1928) plus one new
per-book option, `witnesses`, read by `.claude/witness-correct.js`. **The LacusCurtius pages as served in December
2026 have words replaced throughout** — "the keenest deluge" for "the keenest delight", "Puget Sound" for
"Persians", "railhead" for "reached", "the Roman ter; for the Persians horse made" for "the Roman territory; for
the Persians had made" — about one every few hundred words, notes included, words added and dropped as well as
changed, identical on every fetch and with a browser's user agent. Whatever the cause, the page cannot be shipped
as served, and **the same may be true of Cassius Dio's pages** (imported from the same site in Oct 2026, never
compared with a second witness) — not checked here.
- **The witnesses, per Loeb volume** (`witnesses.volumes`, cached under `book-cache/<id>/witnesses/`): Project
  Gutenberg's proofread transcription where it exists (16764, 16765, 20298 — Books I–VI.15; Books VI.16–VIII are
  not on Gutenberg), and two or three archive.org Tesseract OCRs of different copies of the printing (`_djvu.txt`).
  Each witness is cut to the volume's span first (the translator's introduction quotes the opening words), and loses
  its running heads and its footnote paragraphs (left in, two OCRs of one printing agree on a note's words as if the
  text had dropped them).
- **The rule** (`correctUnits`): each witness is aligned to the transcription's words with `ocr-vote.js`'s `align`;
  a gap between two aligned words is corrected only when two witnesses propose the same words, no witness reads the
  transcription's words there, a Gutenberg witness does not read otherwise, every proposed word is English (the
  shelf's dictionary, the book's own words, a Gutenberg witness's — NOT words two OCRs share, since two scans of one
  printing misread the same small capitals the same way: "XXI. Bur" for "XXI. But"), no roman numeral, at most six
  words a side, inside one chapter, only spaces between the words replaced. A word added or dropped, rather than
  changed, of more than two words needs Gutenberg or every witness. Notes are aligned one by one to a window found by
  their rarest three-word run, substitutions only. Diacritics are folded before comparing (the OCRs drop Dewing's
  "Aïgan").
- **The result** (Dec 2026): 814 words put back in the text and 28 in the notes; 388 disagreements left as
  transcribed, each in `book-cache/procopius-wars/witness-log.txt` with its reason — 211 where a witness reads
  Thayer's word, 120 where the proposal is an OCR's misreading (mostly a chapter's opening small capitals). What
  stays wrong is therefore a word where both or all three OCRs failed together, or a name no dictionary has (Book VII's
  "Ristulfus", where two of the three OCRs read "Risiulfus", is one; left, the page image not read).
- **What the printing itself got wrong** is the emendation table's (`them them`, `detatchments`, `nor ot`), and a
  Thayer slip no witness pass reaches is a `fixes` row (his placeholder "zzzz" for the note at VI.7.1, a lowercase
  "pappas").
- **The `lacus` extractor** now also reads Thayer's `ref_for_proofing` / `note_for_proofing` anchors (pages 2B and
  6E; without it their markers' figures were left in the prose and seven notes were lost), and a page entry may give
  its own `t` and the `chapters` it must hold, because Thayer's heads number the Books within each War and his
  contents table misstates Book IV's ranges (8–15 for a page holding 8–9). The Folio chapters are his pages; the eight
  Loeb Books are the parts.

Re-run after touching `witness-correct.js` or the `lacus` extractor: `node .claude/fetch-book.js procopius-wars`
(reads the caches; 51 pages and 15 witnesses), check "51 books, 243 chapter numbers, 655 notes, 0 uncited", the
witness line's counts, both `fixes` rows applied, then `node .claude/book-emend.js --apply procopius-wars`.

## `prep: "reed"` — an old etext checked against a proofread scan that stops short (Dec 2026, Ten Days That Shook the World)

Wikisource has a scan-backed transcription of the first edition (Boni and Liveright, 1919), proofread from the Preface to
the end of chapter XII, but its Appendix (printed pp. 315–371, about a quarter of the book) is unproofread OCR for eleven
pages and missing after them, and the work page transcludes only the front matter. Project Gutenberg 3076 has the whole
book but is an old etext with a steady rate of keying slips. So the text is the etext and the scan is the witness:
- **`reedPrep`** rebuilds the `pgchapters` form from bare markup: 26 divisions (Preface, Notes and Explanations, chapters
  I–XII, the twelve Appendices to Chapters I–XII) under sequential `won` numerals; the etext's 17 notes ("[N] text"
  paragraphs after the citing paragraph, numbered through the book; note 2 is cited twice) become footnote divs; its 17
  "[Graphic, page N: …]" markers go with the caption blocks under each (`REED_FIGS`, counted by eye — up to four, for a
  pass and its translation); a centred line is a head, an `<h5>` a line of a quoted document. Every count throws.
- **The witness**: one parse of djvu 7–385 (`<pages … from=7 to=385/>`), compared word by word with the shipped
  chapters 1–14 (case and punctuation folded). 182 differences: picture captions (20, several for photographs the
  etext never marked), the witness's own slips ("franch", "raiment", "toil-worm", "gen eral" — skipped), and 109 slips
  of the etext, which are `.claude/book-fixes/reed-ten-days.json` (lost hyphens, words split or run together, dropped
  words, misspellings, two `_underscore_` italics). Punctuation was taken only where the etext is plainly wrong; the
  witness itself is not consistent about dashes and hyphens. The house form's `--` pass makes some of the etext's
  hyphens into dashes ("ice—covered"), so rows are written against the shipped text, not the raw file.
- The printing's own misprints ("augumented", "civillian", "offically") are emendations, as is the etext's gloss
  "{of original volume}". The appendix references the printing sets as raised figures are written out by the etext as
  "(See App. I, Sect. 2)" and kept.

Re-run after touching `reedPrep`: `node .claude/fetch-book.js reed-ten-days` (reads the cache), check "26 divisions,
17 notes (18 markers…), 43 head(s) inside a chapter, 7 table(s) kept, 17 figure(s) left out", 109 fixes applied and
"7 of 7 emendation(s) fired".

## `prep: "herzen"` — six Gutenberg volumes by two producers, read as one book (Dec 2026, My Past and Thoughts)

Constance Garnett's translation (Knopf, 1924–28) is in Project Gutenberg as six ebooks, one per volume (76599, 78332,
78336, 78360, 78361, 78377), cached as `en-vol1..6.html`. Volume I was produced by one hand (classes `c0xx`,
`<span class="pageno">`, notes as "N. text" under `id="fN"`, verse in `lg-container` divs), Volumes II–VI by another
(Distributed Proofreaders style: `pagenum`, notes under a FOOTNOTES head as "[N] text", verse in `poetry-container`
divs, a U+2060 word joiner before every marker; one note marker in VI has no `id`). `herzenPrep` reads both:
- **The divisions** are cut at the heads `HERZEN_DIVS` lists per volume, matched IN ORDER against each `<h2>`/`<h3>`'s
  flattened text; a Part's or a Section's head starts the division of its first chapter, so Part V's preface and the
  Parts' epigraphs stay with it. The numerals run through the six volumes (77). What precedes a volume's first
  division is front matter and goes (title pages, contents, Garnett's notes, Volume VI's Introduction).
- **The heads**: "Chapter N" goes (the title carries it); the printed synopsis is a line of its own; a numeral and its
  title are joined by a stop, a capital line over a mixed one by a stop, two lines of one kind by a space; capitals go
  to title case (`titleCaseHead`, then "(1863 to 1864)" and "Venezia la Bella" by hand).
- **The notes** go into the division that cites them (a note cited only in left-out front matter goes with it).
- Counts throw: notes per volume (`HERZEN_NOTES`), divisions per volume. Titles are `titleOf` in the entry, the
  chapter's number and the first item of its synopsis.

Re-run after touching `herzenPrep`: `node .claude/fetch-book.js herzen-my-past-and-thoughts` (reads the cache), check
"77 divisions, 653 notes (654 markers…), 190 head(s) inside a chapter".

## `prep: "herberstein"` — a Wikisource scan parse read through `pgchapters` (Dec 2026, Notes upon Russia)

Major's translation (Hakluyt Society, 1851–52) is proofread on Wikisource but Volume II is not transcluded and its
heads are centred black-letter blocks that none of the wiki cutters reads. So each `urls` entry is an API parse URL of
one volume's run of scan pages (`<pages index=… from=… to=… />`): the cached `en-vol<N>.html` is the API's JSON, and
`herbersteinPrep` turns it into the `pgchapters` form:
- **Divisions** at the centred heads `HERB_DIVS` names in order (Volume II's first division starts with the parse: its
  text opens on no head); other black-letter blocks are `<h4>` lines, other centred blocks paragraphs.
- **Notes** from the parse's reference list, keyed by their serial (the wiki names a note that runs over a page, e.g.
  `p197`); each goes into the division that cites it.
- **Djvu 29** (Volume II's first page) is the one text page not proofread; its black-letter first line, garbled by the
  OCR, is set in the prep from the scan (Internet Archive `notesuponrussiab02herbuoft`, leaf 28 — leaf = djvu − 1 for
  Volume II). `fixes` holds that page's "worst" for "werst" and six letters the transcription misread on proofread
  pages, each read off the scan. Not taken: Major's Introduction and the appendix reprint of Eden's "Of the North-east
  Frostie Seas" (unproofread, another book).

Re-run after touching `herbersteinPrep`: `node .claude/fetch-book.js herberstein-notes-upon-russia`, check "19
divisions, 102 notes (102 markers…), 13 head(s) inside a chapter" and seven fixes applied.

## `prep: "kropotkin"` and `prep: "gogol"` — two Gutenberg files reshaped into the `pgchapters` form (Dec 2026, Kropotkin's Memoirs and Dead Souls)

Both are `riisPrep`'s pattern: rewrite the file into James's form, every count checked and throwing on a mismatch.
- **Kropotkin** (ebook 73882, Swan Sonnenschein 1906): current ebookmaker markup, so the rules are
  `<hr class="chap x-ebookmaker-drop">` and the page marks `<span class="pagenum" id="Page_1">(1)</span>` — neither
  is seen by the reader's `class="chap"` / bare-span rules, and both are rewritten. The sections are bare `<h3>`
  numerals that restart in each Part; they are checked I..k against the counts (10, 9, 8, 16, 5, 17, also in
  `KROP_PARTS`) and numbered straight through. An `<h4>` is put over the untitled note of 1899 so `front` can name it.
  The h2 count left over includes Gutenberg's own header and footer heads.
- **Gogol** (ebook 1081, Hogarth's Everyman of 1915, an old file): **HTML comments pass `stripTags` as text** (its
  tag regex needs a letter after `<`) and the four-`<br>` spacer divs would leave text outside every paragraph, so
  both go first. The 52 notes are one list at the end; 1–3 belong to Cournos's Introduction (not imported) and go
  with it, the rest move to the foot of the division that cites them. Gutenberg prints the translator as "D. J."
  Hogarth; he is C. J. (Charles James) Hogarth.

Re-run after touching: `node .claude/fetch-book.js kropotkin-memoirs` (reads the cache; check "68 divisions, 0 notes …
483 printed page mark(s)") and `node .claude/fetch-book.js gogol-dead-souls` ("16 divisions, 49 notes (49 markers …)").

## `prep: genjiPrep`, `book-fixes/chomei-hojoki.json` and `tsurePost` — three Japanese books (Dec 2026, Genji, Hōjōki, Tsurezuregusa)

- **The Tale of Genji** (Suematsu, 1882) is read from Gutenberg 19264, the 1900 Colonial Press anthology that reprints
  it: `genjiPrep` cuts the anthology down to the Genji, puts back the drop capitals from their pictures' `alt`, sets the
  verse as quotations and rewrites the note markers. Its header lists every case.
- **The Hōjōki** (Minakata and Dickins, JRAS 1905) has ONE scan (the DLI copy) and no transcription. It goes through
  `ocrvote` with one witness, and every slip read off the page images is a row of `.claude/book-fixes/chomei-hojoki.json`
  (`[from, to, why]`, loaded into `fixes`). A row that stops firing is reported as dead, so a re-import cannot drop a
  correction silently.
- **The Tsurezuregusa** (Porter, 1914) is one scan too, but only the slips found were corrected
  (`book-fixes/kenko-tsurezuregusa.json` and three quotation-mark `reFixes`), not every line. `tsurePost` cuts the stream
  at the "Section N." heads (the title is optional, because the OCR sometimes drops it as a running head), sets the 15
  two-column verses from `TSURE_VERSES` (read off the pages; a verse's words are checked against the span it replaces),
  and `tsureClean` drops the plate labels and the superscript note marks and restores the opening quotation marks read
  as c, 6, 4 or `\`. The scan's OCR has no macrons or italics. The plate captions are skipped with `opt.skip` (a `skip` on
  the witness is ignored).
- **`ocr.noRepair`** (`ocr-vote.js`) turns off the engine's one-confusion dictionary repair. With one witness and a book
  full of Japanese names, the repair turned correct readings into English words (Ise → Iao, Ninna → Ninus,
  mossy → messy). It defaults off, so no other book changes.

## `prep: "lebon"` — a 1996 etext with no markup, rebuilt into the `pgchapters` form (Dec 2026, Le Bon's The Crowd)

Gutenberg's ebook 445 is one run of bare `<p>`s and heads at any level: no rules, anchors or italics. `lebonPrep`
rebuilds it as James's form, every count asserted (14 chapters after the Preface, 29 notes):
- The divisions are the untitled Preface (`front`), the Introduction and the chapters of Books I–III, whose numerals
  restart in each Book; each gets a rule and a sequential `<h5 id="CHAPTER_N">`. The Book heads and the contents go.
- Each chapter's argument (the dashed list of its matters, small type in 1896) becomes a head line; the numbered section
  heads inside a chapter, typed at `<h3>`–`<h5>` alike, become head lines in title case.
- A note is a paragraph opening on `[n]`; **its later paragraphs are the ones the file sets without its `margin-top`** —
  read off the 1896 scans, where they are the note's small type (notes 6, 8, 9, 12, 18, 20, 23).
- **Italics were typed as capitals**: a run of capitals with a word of three letters or more is made italic in lower
  case; a Roman numeral, a lone capital ("M. X——") and the printer's capital on a chapter's first word are not.
The witness is two scans of the 1896 printing (`crowdastudypopu00bongoog`, `b21272244`); aligned word by word, they
disagree with the etext together in three places — the entry's three `fixes`.

Re-run after touching: `node .claude/fetch-book.js le-bon-crowd` ("15 chapters, 29 notes": the Preface and 14).

## The `galton` layout — a Word-exported HTML transcription read by its paragraph classes (Dec 2026, Hereditary Genius)

The source is galton.org's transcription of the 1869 first edition, a Word export; neither Wikisource nor Gutenberg
has the book. `extractGalton` reads it by Word's paragraph classes, every count asserted or reported:
- The divisions are the `<h1>`s from the Preface to the Appendix (`galtonFrom` / `galtonSkip` leave out the 1892
  Prefatory Chapter, the contents, the errata and the binder's directions); the index ends the book.
- `NormalCtd` / `NamesCtd` resume a paragraph cut by a page break and are joined to it.
- **The dictionaries of kinships**: an entry is a `Names` paragraph opening on a bold name and its `NameInher` lines,
  set as one paragraph, a kinsman to a line. The classes are not always right — a `Names` with no bold name continues
  the line before, a `NameInher` with one opens an entry; a `NameInher` with no letters of kinship is Galton's remark.
- **The pedigrees** (`FamilyTree`, and trees typed in `|` and `_`) cannot be reflowed and are left out, counted, with
  the eight pictures and the line "See pedigree opposite". Tables are kept, each cell flattened.
- The notes are Word's footnote list, cited by `mso-footnote-id`, renumbered per chapter. `galtonFlat` keeps `<sup>`
  except an ordinal ending (st, nd, rd, th, d), so the formula's square survives.
- `galtonPost(chapters, warn)`, an entry hook run before `correctGot`, does what the markup cannot: the second half of
  the Pangenesis note, typed as body, goes back into its note; the site's own "[Ed.]" note and marker go; the one table
  a reader needs is set as `|` lines.
The `fixes` (about 75) are each read off both 1869 scans (`hereditarygenius1869galt`, `b21908692`); keep a fix's text
long enough to be unique as a word — short ones matched inside words ("allogether", "Pontanelle").

Re-run after touching: `node .claude/fetch-book.js galton-hereditary-genius` ("24 chapters, 29 notes").

## Köhler's *The Mentality of Apes* — `ocrvote` over four scans of the 1927 setting (Dec 2026)

Asked for as Winter's translation of 1925; **no open scan of the 1925 first edition could be reached** (HathiTrust sits
behind a challenge page; every archive.org copy is the 1927 second edition, revised and reset, or a reprint from its
plates), so the book is the 1927 edition, public domain in the US only. It is read by `ocrvote` off four OCRs
(`mentalityofapes0000kohl`, the primary; `kohler-1927-the-mentality-of-apes`; DLI `2015.218383` and `2015.187610`),
with the options `Hq`, `degree`, `headExempt`, `preHead`, `figNote` and `noteRatio` (see the `ocrvote` section). The
footnotes, the plates and the figures are dropped; their captions and the figure labels the OCR read as text are taken
out by `reFixes` row by row. Chapter VIII's board-test survey, two columns per ape, is rebuilt by a `reFixes` row as five
`bk-table` tables from the primary's rows. Printer's slips that both the 1927 scan and a later reprint carry are
`book-emend.json` rows (11).

Re-run after touching: `node .claude/fetch-book.js kohler-mentality-of-apes` ("12 chapters, 0 notes"; no `reFixes`
row should report "matched nothing").

## `prep: "nihongi"` — a validated transclusion with years in the margin (Dec 2026, Aston's Nihongi, 1896)

`Nihongi` on Wikisource is the two validated, transcluded Indexes of Aston's two volumes, one subpage per Book (`page`,
`NIHONGI_BOOKS` from his contents). `nihongiPrep` reads the margin and the oddities before `cleanBody`, every kind counted
and an unknown one THROWING:
- **The margin** (`wst-marginnote`): Aston's references to the Japanese edition, `(XI. 5.)`, are dropped (908); the years,
  `A.D. 264.` / `B.C. 660.`, are fenced and `nihongiFinish` lifts each to a `bk-head` above the paragraph it stands
  beside (444), as `liftSidenotes` does; a margin note carrying a note marker takes its note with it.
- **Interlinear glosses** become "name (*gloss*)" (38, one note of Book I); the 24 small pictures go; a song set round a
  brace becomes a quotation with its alternatives joined by "/" (4); the three lists of ranks are tables (`TREATY_STASH`).
- **A gap in a song** — asterisks between `wst-gap` spans, or the API's `&#42;` — becomes "* * *" on its own line.
- **Loose text**: where a page turns after a quotation, the wiki leaves the rest of the paragraph bare after the block,
  and `wrapLooseText` wraps it only up to its first note marker; the prep makes every such run a paragraph whole. The API
  escapes `_` in attributes as `&#95;` and index.php (the fallback when the API answers 429) does not — normalised first.
- `nihongiFinish` turns each Book's opening centred head into one `bk-head` (the running title and the Book's number go,
  their notes carried) and the reign heads inside a Book (14) too. `reFixes` drop the Volume I imprint, "THE END." and the
  wiki's `Layout 2` switch; three "EMPREROR" heads are rows of `book-emend.json`.

Re-run after touching: `node .claude/fetch-book.js nihongi --force` (30 fetches); check "444 year(s) … 908 Shukai
reference(s) … 14 reign head(s)", 30 chapters and 2,993 notes, no warning; then `node .claude/book-emend.js --apply nihongi`.

## `prep: "bushido"` — Nitobe's Bushido reshaped into the `pgchapters` form (Dec 2026, the Tokyo edition of 1908)

Gutenberg 12096, an old-style file, rewritten by `bushidoPrep` into James's form with every count checked: the two
Prefaces (`front`, `BUSH_PREFACE1/2`) and seventeen chapters (`<h5 id="BUSH_N">`); the fourteen chapters whose opening
words run into a printed head keep that head as a `bk-head` (`titleCase`); 35 notes and their markers in the anchor form
(marker 24 has a line break inside its `<a>`); note 3, printed under chapter II's head, moved below the paragraph citing
it; the verse in centred `poetry` blocks becomes quotations (a centred block would be read as a table); the second
Preface's signature put into paragraphs. Not carried: the frontispiece, dedication, epigraphs, contents and colophon.

Re-run after touching: `node .claude/fetch-book.js nitobe-bushido --force`; check 19 chapters and 35 notes.

## `layout: "heike"` — a Word-made PDF read by `pdftotext -raw` (Dec 2026, Sadler's Heike Monogatari)

The only transcription of Sadler's translation (TASJ 1918 and 1921) is the University of Oregon's typed e-text, a PDF
made in Word (Internet Archive `TheHeikeMonogatari`). Its text layer is the typing, so `extractHeike` reads
`pdftotext -raw` (cached as `en-text.txt` beside `en.pdf`; poppler's default mode drops a hyphen at a line's end and
welds `Go-Reizei` into `GoReizei`, `-raw` keeps it). What it does, all counted in the log line:
- the two parts are cut at their title pages and Volume VI, split between them, is joined; the twelve Volume heads are
  checked I–XII and the entry's `parts` must equal the Volumes' chapter ranges (it throws otherwise); the Book of Swords
  after Volume XII is a tab of its own; heads are title-cased with Japanese particles kept small (`heikeTitle`);
- the printed page numbers have five typed forms (`[p. 54]`, `[p.2]`, `p. 111`, `p.111`, `page 323`) and the line
  before one always runs on;
- **paragraphs are not marked in the typing**: a line under 80 characters that ends a sentence ends one, a short line
  without a stop is a line of verse (`<br>`); the text is ragged-right, so a paragraph whose last line fills the measure
  runs into the next — the known imperfection, said in the book's front matter;
- **Volumes I–VI's `NOTES` lists are not carried**: their numbers no longer meet the markers (Volume I is numbered by
  page, Volume III's list stops at 31 of 58), so the markers are taken out. The later Volumes' asterisk notes, set
  at the foot of their page under a rule and naming their words, are placed by those words (on a marker they stand
  before, else after their one appearance in the chapter); the seven that cannot be placed are warned and left out;
- `„…‟` is the typist's single quotation; a space before a stop is closed up, and a double quotation mark only where
  its side is certain (quotations nest with the same mark).
Four title slips are rows of `book-emend.json`. Sadler died in 1970: public domain in the US only, said in `rights`.

Re-run after touching: `node .claude/fetch-book.js heike-monogatari --force`; check "12 Volumes, 190 tabs, 884
paragraphs … 23 asterisk note(s) placed", the seven warnings, then `node .claude/book-emend.js --apply heike-monogatari`.
