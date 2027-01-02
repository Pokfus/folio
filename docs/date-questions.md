# Writing the date questions

A card's data section dates up to four things, and a learner who knows the card is asked for each date in turn. Every one of
these questions is written by hand (2027-01-02, on request). One that nobody has written is not asked: `date-clues/index.js`
records which are written, `date-clues/<prefix>.js` holds the text, and `.claude/date-questions.js` is the one way to write both.

## The rules

They are the rules of the card questions (`docs/card-authoring.md` "Questions"), with the date in the blank in place of the term.

- **One sentence of 20 to 34 words** (aim for about 26), the blank counting as one.
- **The card is named once**, as `@` (or `[another form]`: a plural, a small letter mid-sentence, a word order that reads
  better). Put "the" before it where the term needs one.
- **The blank is in the middle**: at least three words before it and four after it. Never open with "In _____,".
- **It asks for the event this row dates, and says which event that is.** Read the row's label with its whole text and the
  background. "Founded | The Academy, in the 380s BCE" on Plato's card means that Plato founded the Academy, not that he was
  founded. "Conquered | Dacia" on Trajan's means that he conquered it.
- **Give the strongest clues that place the event**: who, where, why, what came of it. A reader who knows the card in outline
  must be able to work the date out, and the two to four questions of one card must be plainly about different things.
- **No date except the blank**: no year, century, millennium, decade, month, "BCE", "CE" or "years ago". Period names ("the Bronze
  Age", "under the Tang") are fine, and so are ages and durations ("aged 29", "after a siege of two months").
- **No modern scholar, researcher or excavator is named.** Write "excavators", "a study", "its modern name was coined".
  Ancient and period writers may be named. Psychology and Philosophy cards may name researchers. So may a card whose answer is the scholar.
- **Say only what the card says.** Every claim comes from the worksheet (the question, the rows, the background). Keep its
  doubt: "by tradition", "probably", "or soon after", "according to Livy". Add nothing from memory.
- **Read it back with the date put in.** `check` prints it that way. The word before the blank must fit: "on 8 July 1851", "in 1908",
  "in the 380s BCE", "during c. 3100 – 2000 BCE", "from 1900 – 1931" is wrong ("during" is right). "c." is part of the date, so never
  write "about" before it. When the row says "before", "after", "by" or "until", the sentence says so too.
- **Plain, complete, grammatical British English**, past tense for the past. Curly quotation marks ‘ ’ “ ” and apostrophes ’. No brackets, no
  dashes, numerals from 11 up, and `<i>…</i>` only for titles of works and foreign words that are not names.
- **No patterns.** Never the same frame card after card, never the card's own question with a clause wedged into it, never
  "whose X dates to", "linked to", "associated with" or a label repeated as though it were a phrase.
- Two rows with rival dates for one thing say so: "on the usual dating", "a later estimate places".

## Good and bad

- `gr-010|Great fire|A great fire wrecked the palace around the @ in _____, yet excavators later found the ceremonial seat still standing there.`
- `gr-007|Birth|The archaeologist @ was born on _____ and grew up at Nash Mills in Hemel Hempstead, the son of a famous scholar of prehistory.`
- `gr-025|Made|Potters made @ during _____ for the first Cretan palaces, painting white, red, orange and yellow patterns on a shiny black ground.`
- Bad: "Nüwa, whose mends the sky dates to _____, peopled the world…" (a label used as a noun).
- Bad: "Charles XII beat Peter I at Narva, who died in Norway on _____, lost his army…" (a clause wedged into the card's question).

## The steps

    node .claude/date-questions.js dump                     once, and again after the data changes (needs Playwright)
    node .claude/date-questions.js show gr 101 125          the worksheet
    node .claude/date-questions.js check batch.txt          the rules, each question printed with its date filled in
    node .claude/date-questions.js put batch.txt            stores it, rebuilds the index, and names any question the app refuses

One question a line: `gr-010|Great fire|sentence`. The key is the one the worksheet prints.

Run `node .claude/date-questions.js audit` to check stored prompts against the current cards offline. It reads the same answers as the reader and needs no temporary dump.
