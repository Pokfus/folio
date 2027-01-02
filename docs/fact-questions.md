# Writing the fact questions

A card's data section states up to four things. `docs/date-questions.md` covers the dates. This page covers everything else: the
place, the person, the number, the outcome, the meaning. Every question is written by hand (2027-01-02, on request: "all questions
should be hand written"). One that nobody has written is not asked: `fact-clues/index.js` records which are written,
`fact-clues/<prefix>.js` holds the text, and `.claude/fact-questions.js` is the one way to write both.

The boxes of the geography and artwork cards (population, area, material) and the design of a flag repeat one label on hundreds of
cards, so each label has one wording, in `FIGURE_QUESTIONS` in `derivative-clues.js`. A new label needs its line there. A box that
holds no fact ("Unknown", "no agreed estimate") is not asked.

## The rules

They are the rules of the card questions (`docs/card-authoring.md` "Questions"), with the fact in the blank in place of the term.

- **One sentence of 20 to 34 words** (aim for about 25), the blank counting as one. Always a statement with a blank, never a question.
- **The card is named once**, as `@` (or `[another form]`: a plural, a small letter in mid-sentence, a word order that reads better).
  Put "the" before it where the term needs one.
- **The blank is in the middle**: at least three words before it and four after it.
- **The answer fits the blank word for word.** `check` prints the sentence with the answer in it. Read that: articles, prepositions,
  singular and plural, and the grammar of the whole sentence must be right with the answer exactly as the row gives it.
- **It asks for what this row states, and makes plain what kind of thing is wanted**: a city, a person, a number, a cause. Read the
  label with its whole row and the background. "Freed | 404 BCE, by Amyrtaeus of Sais" on the Late Period means that he freed Egypt.
- **One right answer.** The rest of the sentence gives the strongest clues that lead to it, and never the answer or a word that gives
  it away. The two to four questions of one card are plainly about different things.
- **No dates**: no year, century, decade, month, "BCE", "CE" or "years ago", unless the blank itself is a date. Period names, ages
  and durations are fine.
- **No modern scholar, researcher or excavator is named**, unless that name is the answer. Psychology and Philosophy cards may name them.
- **Say only what the card says.** Every claim comes from the worksheet. Add nothing from memory: no superlative, no motive, no
  description of a person and no "what came next" that the card does not state. Keep its doubt ("by tradition", "probably", "according to Livy").
- **Plain, complete, grammatical British English**, past tense for the past. Curly quotation marks ‘ ’ “ ” and apostrophes ’. No brackets,
  no dashes, numerals from 11 up, and `<i>…</i>` only for titles of works and foreign words that are not names.
- **No patterns.** Never the same frame card after card, never the card's own question with a clause wedged into it, never the label
  repeated as though it were a phrase ("the champions in the case of").

## Two more forms

- **A shorter answer.** Some rows are cut into fragments ("Jamestown, founded", "Khufu, r."). Give the answer that should be asked as
  a fourth field. Its words come from the row: `us-129|Main colony|The @ … at _____, where …|Jamestown`. Use it only for a fragment or an
  answer too long to recall. It is what the reader is shown, so it must still be true and complete.
- **Not asked.** `gr-554|Date|-|the row is a passing remark, not a fact to learn`. Only where the row repeats another row of the card, holds
  nothing a reader could be expected to know, or cannot be blanked sensibly. Expect about one row in 50.

## Good and bad

- `gr-001|First palaces|During the @, the first palaces rose on the island of _____, the home of the Minoans, long before rulers on the mainland built their own.`
- `eg-506|Freed|The @ began to slip from Persian hands when _____ led the revolt that gave Egypt back to rulers of its own for a time.`
- `cnh-835|Birth#2|The Confucian thinker @, who held that human nature is bad, was born in the _____, one of the rival kingdoms of his age.`
- Bad: "What was the climax in the case of the Han–Xiongnu wars?" (a label used as a noun, and no clue).
- Bad: "The @ is a famous battle whose location was _____, which is known to history." (words that help nobody).

## The steps

    node .claude/fact-questions.js dump                     once, and again after the data changes (needs Playwright)
    node .claude/fact-questions.js show gr 101 125          the worksheet: Q the card's question, D its data section, - the rows to write, B the background
    node .claude/fact-questions.js check batch.txt          the rules, each question printed with its answer filled in
    node .claude/fact-questions.js put batch.txt            stores it and rebuilds the index

One question a line: `gr-001|First palaces|sentence`. The key is the one the worksheet prints.

Run `node .claude/fact-questions.js audit` to check stored prompts against the current cards offline. It reads the same answers as the reader and needs no temporary dump.
