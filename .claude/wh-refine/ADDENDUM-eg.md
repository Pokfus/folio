# ADDENDUM — the Ancient Egypt run (eg-). Read AFTER BRIEF.md; where they differ, THIS wins.

## The run
- Prefix `eg-`; the cards are Ancient Egypt (`egypt`), plan `docs/egypt-card-plan.md` (read the line for your
  card, its deck heading, and "History, not archaeology", "Dates, names and spellings", "Sourcing", "Living
  beside the other collections"). Rules: `docs/egypt-refinement-audit.md` "The rules" (read it — protected
  lines, Egypt's sources rule, spellings) and its "Myth register"; `docs/egypt-chronology.md` "Conventions"
  and "Spellings" (read both; grep the rest, never read it whole).
- EVERY harness call carries the prefix: `REFINE_PREFIX=eg- WH_S=$S node .claude/wh-refine/precheck.js eg-NNN`.
  Without `REFINE_PREFIX=eg-` precheck runs the World History audit and is wrong.
- `$S/index.tsv` lists all 1000 `eg-` cards (id, answer, question) for sibling checks.
- You draft only. Never write under /home/user/folio; never run add-card.js, add-glossary.js or any other repo
  writer (precheck runs add-card.js --dry-run for you); never git.
- The `eg-` cards carry NO Chinese name: leave `hanzi`, `traditional`, `pinyin` out of the patch (they stay "").

## Think it through — RETIRED (2026-12-04)
OMIT `why` from the patch: the owner removed Think it through from every card but the hand-curated wh-001–070.
Every source must therefore be pointed at by a marker in the BACKGROUND (two markers side by side are allowed).

## PROTECTED date lines (refined in another thread — leave them alone)
eg-051 Narmer, 052 Menes, 058 Hor-Aha, 059 Djer, 060 Den, 061 Merneith, 062 Djet, 068 Peribsen, 093 Djoser,
095 Imhotep, 097 Sekhemkhet, 099 Sneferu; and, from the second hundred, 103 Khufu, 104 Hemiunu, 107 Djedefre,
108 Khafre, 111 Menkaure, 116 Hetepheres I, 117 Khentkaus I, 119 Userkaf, 122 Sahure, 125 Nyuserre Ini, 126 Unas,
129 Teti, 130 Pepi I, 131 Pepi II, 144 Meryibre Khety, 146 Intef the Elder, 148 Intef II, 149 Tefibi, 150 Ankhtifi,
151 Khety I, 168 Mentuhotep II, 172 Meketre, 173 Kawit, 174 Mentuhotep IV, 176 Amenemhat I, 180 Senusret I,
183 Amenemhat II, 184 Senusret II, 188 Senusret III, 189 Khnumhotep III, 190 Djehutihotep, 196 Amenemhat III,
199 Sobekneferu. The full list is the `protected-cards` block of docs/egypt-refinement-audit.md.
- The patch must NOT contain `answerDate`, `undatable` or `timeline` (precheck fails it).
- Give `"pins"` and `"chronology"` from the line AS IT STANDS in cur/<id>.json.
- The lines may name men in labels ("Aha succeeds") or carry notes: never "fix" them. But the BACKGROUND must
  carry every year on the line with the same digits and must not contradict any row. If a row looks wrong, say
  so in `notes` ("protected row: … looks wrong because …") for the owner, and leave it.

## Chronology (the hard rules)
- ONE convention: the chronology of Shaw, ed., *The Oxford History of Ancient Egypt* (2000). The prose says
  "on the conventional chronology" (or names whose figure it is when it is another's: Hornung, Krauss and
  Warburton 2006; a radiocarbon model). Never present a single year before 664 BCE as fixed: a range or `c.`.
- **Never convert a regnal year to BCE yourself.** Every absolute date is taken from a page you saved that
  PRINTS it, and you check each year on your date line against the saved page (not just your quotes). The
  Oxford History itself is in copyright: take its figures from an open page that reproduces them, and say so.
- A radiocarbon result: the range as the paper prints it, its probability if given, whose model, in prose.
  Never turn cal BP into BCE by subtraction; print what the source prints.
- Date-line labels name NO man, place, text, dynasty or state ("Made", "Attested", "In use", "Dated", "Also
  dated" — never "Aha's accession", "Old Kingdom", "Dynasty 2", "Rosetta decree", "In Egypt", "Reached Turin").
  A text, monument or object is dated by its OWN making or first attestation, never by a king's reign label or
  an excavation year; a `Found` row only AFTER the thing's own date.
- One value per row, never "X or Y": two rows `Dated` / `Also dated`.
- No row for a modern edition, translation, reprint, museum arrival or listing.
- Only dates on the line: no counts, sizes, areas, heights or populations (those go in prose, attributed).
- Give `"pins"` only figures that are ON the date line, e.g. `"2686; 2613"`, and `"chronology"` rows naming the
  source number.

## House spellings
- The Egyptian head word (Khufu, Djoser, Sneferu, Amenhotep, Senusret, Ramesses), the Greek form where it IS
  the English (Thebes, Memphis, Heliopolis, Osiris, Isis, Horus, Menes, the Nile), the site names the
  scholarship uses (Giza, Saqqara, Hierakonpolis, Umm el-Qa'ab, Faiyum, Naqada, Meidum). The table is
  `docs/egypt-chronology.md` "Spellings". A Greek form may be NAMED as Greek ("Herodotus calls him Cheops",
  "Manetho's Tosorthros") — once, attributed — never used as the card's own word.
- Old works are cited as printed (Breasted's *Ancient Records*, Petrie's *Medum*); the card's voice uses the
  house form.
- Check your draft: `node .claude/check-eg-spellings.js --drafts=$S/out eg-NNN` (from the repo root).
- A glossary draft keeps its slug; a variant goes into `aliases`, never into the description.

## Myth register (docs/egypt-refinement-audit.md)
- Tell each story the way its register row does: the same version named the same way, the same earliest
  source and its date (Herodotus c. 430 BCE, Manetho c. 280 BCE known only through later excerpts, Diodorus
  1st century BCE, Plutarch c. 100 CE, the Turin King List 13th century BCE, the Palermo Stone Fifth Dynasty,
  the Westcar Papyrus a Second Intermediate Period copy), the same names, the same hedging ("Herodotus
  tells…", never the card's own voice). If you tell a different version, say it is one version and name its
  source.
- The rows are PROVISIONAL: if your research confirms or corrects a row's attestation, say so in `notes` as
  "register: <story>: <attestation and date> (source N)". A story your card tells that has NO row: say so as
  "register (new): <story>: <versions, earliest text and date> (source N)".

## What Egypt adds (hunt these first)
1. **A construct chronology given as a record** (above).
2. **A dynasty, kingdom or reign used as a date** — on the line or as the only date in prose.
3. **Legend told as history** — Menes, the gods and the Followers of Horus before the kings, Imhotep the god,
   Cheops the tyrant, Sneferu's rowing girls, Osiris at Abydos, the epagomenal births: what a NAMED text
   says, with its date, never the card's voice. Archaeology stated separately; it never "proves" a story.
4. **A modern label as ancient fact**: "Predynastic", "Dynasty 0", the culture names from type sites
   (Badarian, Naqada, Maadi–Buto, Faiyum A, Merimde, El Omari), Kaiser's/Hendrickx's Naqada phases, the
   Kingdom/Intermediate Period divisions, Manetho's dynasties; a modern theory as a finding ("Dynastic Race",
   a "Seth rebellion", the Narmer Palette as a record of one conquest). Flag each as modern in a clause.
5. **A date belonging to another event**: an excavation year as an age; one site's radiocarbon for a whole
   culture; a king's reign for an object found in his tomb; a museum arrival as a date.
6. **A figure no source gives**: populations (always a range and whose), workforces, areas, lengths, counts of
   labels or sacrificed retainers. Estimates with a range and whose.
7. **The dig in place of the past**: at most 2 background sentences on discovery; the card is about Egypt,
   not Petrie, Amélineau, Quibell or Dreyer. No excavator named in a question.
8. **Mystification and race**: explain, never debunk; population and Africa from archaeology, linguistics and
   ancient DNA, with where the evidence runs out.
- Inscriptions, labels, seal impressions, excavated objects are contemporary evidence: cite the holding
  museum's record or the corpus, never a dealer.

## Sources (on top of BRIEF)
- **NEVER**: Wikipedia, Wikisource, Wikimedia; Digital Library of India; archive.org USER uploads or LENDING
  scans of books in copyright (Shaw, Wilkinson, Kemp, Hornung… — a book in copyright only where its publisher
  or author makes it open). worldhistory.org is not scholarship — avoid.
- **Out of copyright and fine** (archive.org full text `https://archive.org/stream/<id>/<id>_djvu.txt` or a
  library scan): Breasted's *Ancient Records* (1906–07), Petrie's reports, Lepsius's *Denkmäler*, the
  *Description de l'Égypte*, Budge, Maspero, Erman, Herodotus in an old translation (Rawlinson, Macaulay,
  Godley's Loeb 1920–25), Diodorus (Oldfather 1933), Cory's *Ancient Fragments* for Manetho. **Waddell's
  Manetho (Loeb, 1940)**: do NOT cite unless you have found and saved evidence that its copyright was not
  renewed; say what you found in notes. Cite these for what they RECORD (a wall, an object as found, what
  Herodotus says), never for what they conclude.
- **Museum object records first, for objects**: Met (the collection API `collectionapi.metmuseum.org` if the
  pages answer 429), Petrie Museum / UCL Digital Egypt, Cleveland, Art Institute (API), Brooklyn, Boston MFA,
  Museo Egizio (Turin), Leiden (RMO), Berlin (SMB), Louvre. The British Museum answers 403 — one try, then go on.
- **Open scholarship**: UCLA Encyclopedia of Egyptology (escholarship.org), BIFAO / IFAO PDFs, Persée,
  OpenEdition, J-STAGE, PMC / Europe PMC and PLOS for radiocarbon and ancient DNA, *Antiquity* and other open
  journals, the Thesaurus Linguae Aegyptiae for words; Crossref for every DOI's authors and YEAR.
- An ancient text (Herodotus, Manetho, Diodorus, Plutarch, a king list or papyrus in translation) in at most 2
  sources (3 only on a card about that text); at least HALF modern scholarship (a museum page counts); a modern
  author in at most 2; a museum in at most 2 pages.
- **One source per non-English language, every language counted** (French, German, Arabic, Italian, Polish,
  Dutch …), chipped: ` [in French]`, ` [in German]`. The *Description* is French, Lepsius German.
- Never cite Wikipedia. Never invent a date, name, figure, DOI, URL, page number or author first name.

## Hosts (tested 2026-11-29)
- ANSWER: ifao.egnet.net (BIFAO), persee.fr (article pages), archive.org, thesaurus-linguae-aegyptiae.de,
  collezioni.museoegizio.it, collections.louvre.fr, clevelandart.org, api.artic.edu, Europe PMC,
  escholarship.org (202 bot check; try the PDF link), journals.openedition.org, doi.org / Crossref.
- REFUSED: britishmuseum.org (403), rmo.nl front page (403 — try its collection search once), the Royal
  Society's pages (403 — use Europe PMC's copy), ctext.org (403), metmuseum.org pages and brooklynmuseum.org
  (429 — one retry, then the Met API). One try per failing host, then pick another source.
- Wikimedia / Wikipedia: answered 429 — make NO calls.

## Images — PAUSED
Make no Wikimedia calls; OMIT `image` from the patch. In `notes`, one line: "image: <ok | wrong because … |
none>" judged from the current image in cur/<id>.json.

## Locator — PAUSED
`"locator": null` in every draft (it KEEPS the card's existing locator). If the card is a site (Wadi Kubbaniya,
Nazlet Khater, Gebel Ramlah, Merimde, Hierakonpolis, Naqada, Cemetery U, Buto, Maadi, Tell es-Sakan, Umm
el-Qa'ab, Saqqara, Shunet el-Zebib, Tell el-Farkha, Wadi Hammamat, Wadi Maghareh, Gisr el-Mudir, a pyramid…)
say in notes whether its current point is the site (not a modern city or the governorate) and its label the
site, and what English Wikipedia article would give it a point. A region or concept gets none.

## Overlapping collections
Read, never edit: `wh-201`–`wh-230` (the Ancient Egypt survey), `gr-`/`rm-` cards on shared subjects.
`node .claude/wh-refine/related.js "<regex>"` and `--card <id>`. Note disagreements in `notes` as
"overlap: wh-NNN says X; this card says Y because Z".

## Final reply
One short line per card: id, sources old→new, the main correction, the image note. Under 150 words.
