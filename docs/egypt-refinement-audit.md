# The Ancient Egypt refinement audit (Nov 2026)

The Ancient Egypt collection (`egypt`, `eg-001`–`eg-1000`, plan in `docs/egypt-card-plan.md`) is complete, and
was written quickly in bulk. This is the pass that audits and refines ALL of it, in batches of ten in plan
order, to one set of rules — so expect unsourced claims, wrong dates, shaky citations and, Egypt's own faults,
a construct chronology given as a record, the dynasties and the kings' reigns used as dates, Greek writers'
stories told as history, and the dig told in place of the past; and record each one found.

**The models are the China audit, `docs/china-refinement-audit.md`, and the Ancient Rome audit,
`docs/rome-refinement-audit.md`, and behind both the Ancient Greece audit, `docs/greece-refinement-audit.md`,
whose settled rules apply here unchanged** — read Greece's "The rules" section; they are summarised below,
not restated in full. What is mechanical is measured by `node .claude/eg-audit.js` (report-only;
`--range=eg-001:eg-010`, `--card=`, `--summary`, `--worst`), which is `greece-audit.js` run with an Egypt
config, plus Egypt's date-line checks; the house spellings by `node .claude/check-eg-spellings.js`. What only a
reader can judge is read by eye and recorded in the ledger at the foot of this file, batch by batch.

## The rules

### The Greece rules, as applied here

- **Questions**: 3 phrasings, one sentence each, 20–34 words, blank mid-sentence; **no year, century,
  millennium, decade or "years ago"**. Siblings are told apart by who, where and what. No modern scholar,
  excavator or decipherer named, except on a card whose subject IS that person (the plan spends one such
  slot, `eg-899`). None gives the answer away: not its own translation ("the Black Land" on Kemet, "the White
  Walls" on Inebu-hedj), not a name inside the term.
- **Background**: 10 sentences, 5 + 5, **270–285 words**; written for a 15-year-old new to the topic; complete
  against the term's own Wikipedia article as a checklist (never cited); at most 2 sentences on modern
  discovery and 3 on debate — the plan's "History, not archaeology" rule bites hardest here: the card is about
  Egypt, not about Petrie, Amélineau or Quibell.
- **Sources**: the tiered bar by difficulty (1 → 9, 2 → 8, 3 → 7, 4 → 6, 5 → 5); a modern author in at most
  2 sources; an ancient text (Herodotus, Manetho, Diodorus, Plutarch, a papyrus or king list in translation) in
  at most 2 (3 only on a card about that text); at least half modern scholarship (a museum record counts); at
  most one source per non-English language, each with its chip; every URL curled; every key quote read on the
  page fetched; every source pointed at by a marker.
- **Think it through**: **retired on 2026-12-04.** The first hundred wrote three FAQs a card; that day the owner
  removed Think it through from every card but the hand-curated `wh-001`–`wh-070` (`cb03dcc4`), so from the
  second hundred on a draft carries no `why`, `W.count` is a note (`precheck.js`), and every source must be
  pointed at from the background itself.
- **Date line**: ≤ 4 rows, labels ≤ 16 characters naming no man, place, text, dynasty or state, era on every
  year under 1000, `c.` in front of a range, only dates (no counts, sizes or populations), start and end as
  completely as the sources allow; agrees with `docs/egypt-chronology.md` and its pins. **Except on a
  PROTECTED card** (below), whose line is left as it stands.
- **Picture**: depicts the whole term; PD, CC0, CC BY or CC BY-SA; a credit naming author and licence; a
  description that names no source, licence or file; on no other card. **Paused while Wikimedia answers 429.**
- **Locator**: through `add-locators.js`, never typed; a site with somewhere to stand gets one — the site, not
  a modern city or the governorate, with the site as its label. A region (the Delta, the Western Desert), a
  concept or a mythic place gets none. **Paused while Wikipedia answers 429**; each batch notes whether a site
  card's point is the site.
- **Glossary**: each card's answer term has an entry, and the entry and the card agree (date, figures, claims,
  spelling). An entry is corrected in the same commit as its card; a slug is never renamed (a variant becomes
  an alias). Grep `glossary.js` before every `add-glossary.js` run: it overwrites in silence.

### What Egypt adds

Hunt these first.

1. **A construct chronology given as a record.** Egyptian dates before the Late Period are reconstructions
   from king lists, regnal years, a few astronomical records and radiocarbon. The collection follows ONE
   convention, the chronology of Shaw's *Oxford History of Ancient Egypt* (2000), says it is conventional,
   and gives ranges (`docs/egypt-chronology.md`, "Conventions"). **No single year before 664 BCE without
   `c.` or a range** (`D.eg-single`). A radiocarbon result is given with its range and whose model it is.
   **No regnal year is converted to BCE by the writer**: every absolute date comes from the convention or
   from a page that prints it, and the prose says whose chronology it is.
2. **A dynasty, a kingdom or a reign used as a date.** "Old Kingdom c. 2685 – 2100 BCE" on a quarry,
   "Djoser's serdab", "Sneferu's reign" on a pyramid, "1st Dynasty" as a label: the line dates the thing
   itself, by its own making or first attestation, and the dynasty goes in prose (`D.eg-dynasty`,
   `D.eg-name?`). A text, monument or object is never dated by a king's reign label or an excavation year;
   a `Found` row comes only after its own date (`D.eg-found-first`).
3. **Legend told as history.** Menes founding Memphis and turning the Nile, the gods and the Followers of Horus
   reigning before the kings, Imhotep the god of medicine, Cheops the tyrant, Sneferu and the rowing girls,
   Osiris buried at Abydos: these are what named texts report — Herodotus (c. 430 BCE), Manetho (c. 280 BCE,
   known only through later excerpts), Diodorus (1st century BCE), Plutarch (c. 100 CE), the Turin King List
   (13th century BCE), the Palermo Stone (Fifth Dynasty), the Westcar Papyrus (copied in the Second
   Intermediate Period). The card says so in their voice ("Herodotus tells…", "Manetho's excerpts say…") with
   the text's date, never in its own (the Myth register, below). What the archaeology shows (Narmer's
   serekhs, Aha's tomb, the Abydos labels) is stated separately and never used to "prove" the story.
4. **A modern label as ancient fact.** "Predynastic", "Dynasty 0", the culture names taken from type sites
   (Badarian, Naqada, Maadi–Buto, Faiyum A, Merimde, El Omari), Kaiser's and Hendrickx's Naqada phases, the
   Old/Middle/New Kingdom and "Intermediate Period" divisions, and the dynasties themselves (Manetho's
   scheme) are flagged as modern where the card uses them. So is a modern theory told as a finding: the
   "Dynastic Race", a "Seth rebellion" under Peribsen, the Narmer Palette as a record of one conquest.
5. **A date belonging to another event.** An excavation year as a site's age; one site's radiocarbon dates
   given to a whole culture; a king's reign given to an object found in his tomb; a 19th-century arrival in a
   European museum as an object's date.
6. **A figure no source gives.** Populations (pharaonic estimates vary by a factor of two — always a range and
   whose), workforces, enclosure areas, boat lengths, label counts, numbers of sacrificed retainers. Modern
   estimates are estimates, with a range and whose they are.
7. **The dig in place of the past** (the plan's "History, not archaeology"). A background that tells Petrie's
   season, Amélineau's methods or a museum's purchase at the expense of what the thing was and did is
   rewritten; the two-sentence cap on modern discovery holds.
8. **Mystification and race.** No lost civilisations, impossible construction or alignments that carry
   messages; a card explains (`eg-114`, `eg-115`). Egypt's population and its place in Africa are stated from
   the archaeology, the linguistics and the ancient DNA, with where the evidence runs out — never a
   19th-century framing or its mirror (`docs/egypt-card-plan.md`).

- **Inscriptions, labels, seal impressions and excavated objects are contemporary evidence**: cite the
  holding museum's record or the corpus a reader can open, never a dealer.
- **For a subject a `wh-` (`wh-201`–`wh-230`, the Ancient Egypt survey), `gr-` or `rm-` card also covers**
  (`docs/egypt-card-plan.md`, "Living beside the other collections"), read that card and note any
  disagreement in the ledger; never edit it from this audit.

### Sources (Egypt's own rule)

Egypt is exceptionally well served by open scholarship (`docs/egypt-card-plan.md`, "Sourcing"), and the old
cards leaned on what is not open. The rule:

- **No Wikipedia, Wikisource or Wikimedia** as a source (Wikipedia is a checklist only). **No Digital Library
  of India, and no archive.org user upload or lending scan of a book in copyright** (Shaw's *Oxford History*,
  Wilkinson's *Early Dynastic Egypt*, Kemp's *Ancient Egypt*): a book in copyright is cited only where its
  publisher or author makes it open.
- **Out of copyright and fine**, on archive.org or a library's own scan: Breasted's *Ancient Records of Egypt*
  (1906–07), Petrie's excavation reports (*Royal Tombs*, *Abydos*, *Naqada and Ballas*, *Medum*), Lepsius's
  *Denkmäler*, the *Description de l'Égypte*, Budge, Maspero, Erman, Herodotus in an old translation
  (Rawlinson, Macaulay, Godley's Loeb of 1920–25), Diodorus in Oldfather's Loeb (1933). **Manetho in Waddell's
  Loeb (1940)**: its US copyright status must be checked before citing (a 1940 book is in copyright unless it
  was not renewed); until a batch records that check, Manetho is cited through Breasted, an open article, or a
  pre-1927 translation (Cory's *Ancient Fragments*). **They are cited for what they record** — a wall now lost,
  an object as found, what Herodotus says — **never for what they conclude** (Petrie's "New Race", Budge's
  readings).
- **Museum object records first, for objects**: the Metropolitan, the Petrie Museum and UCL Digital Egypt,
  Cleveland, the Art Institute of Chicago, the Brooklyn Museum, Boston MFA, the Museo Egizio (Turin), the
  Rijksmuseum van Oudheden (Leiden), Berlin's SMB, the Louvre. The British Museum answers 403 (test once a
  session).
- **Open scholarship**: the UCLA Encyclopedia of Egyptology (escholarship.org), BIFAO and other IFAO PDFs,
  Persée, OpenEdition, J-STAGE, PMC and PLOS for radiocarbon and ancient DNA, *Antiquity* and the other
  open-access journals, the Thesaurus Linguae Aegyptiae for words, Crossref for every DOI's authors and year.
- **One source per non-English language**, every language counted (French, German, Arabic, Italian, Polish,
  Dutch …), each chipped (`[in French]`, `[in German]`). The *Description de l'Égypte* counts as French and
  Lepsius as German.
- **Radiocarbon and ancient DNA** are cited from the paper that publishes the result, with its range and whose
  model it is.

### Protected date lines

**The date lines of the cards about ONE human being are refined in another thread and are left alone here.**
That thread covers `eg-`: `node .claude/person-cards.js --list` lists 136 Egyptian individuals, 45 of them
already carrying the person template (checked 2026-11-29). The list is the tool's `individual` and `legendary`
rows plus every card tagged `ruler` or `person` it does not catch, confirmed against main on 2026-11-29 for the
first hundred and on 2026-12-04 for the second (33 more, every one an `individual` row; no `ruler` or `person` tag it misses) and on 2026-12-22 for the third (30 more; `eg-211`, `226`, `251`, `280`–`284` were individuals until their answers were put back to the plain term) and again that day for the fourth (28 more; `eg-321` and `eg-343` became rulers when their answers were put back) and for the fifth (25 more: 8 `individual` rows and 17 rulers it misses; `eg-441` and `eg-448` were kings until their answers went back to the Third Intermediate Period and the royal tombs of Tanis) and for the sixth (33 more, among them six that became individuals when their answers were put back: `eg-532`, `535`, `540`, `562`, `565` and `583`, and `eg-587`, once Ptolemy IV, is now a battle and `eg-590`, once Ptolemy V, the Rosetta Stone) (the snapshot of each line is the run's `protected.json`). `eg-audit.js` reads the block below: on
these cards it sets the date line's own findings aside (one `P.protected` note counts them) but still checks
that the background carries every year on the line (`D.not-in-prose`) and the pins; `precheck.js` fails a
draft whose patch carries `answerDate`, `undatable` or `timeline` for one of them.

```protected-cards
eg-051 Narmer                 (ruler; person-cards misses it)
eg-052 Menes                  (ruler, tradition; the line is empty)
eg-058 Hor-Aha                (ruler; person-cards misses it)
eg-059 Djer                   (ruler; person-cards misses it)
eg-060 Den                    (ruler; person-cards misses it)
eg-061 Merneith               (ruler; person-cards misses it)
eg-062 Djet                   (ruler; person-cards misses it)
eg-068 Peribsen               (ruler; person-cards misses it)
eg-093 Djoser                 (individual)
eg-095 Imhotep                (individual)
eg-097 Sekhemkhet             (individual)
eg-099 Sneferu                (individual)
eg-103 Khufu                  (individual)
eg-107 Djedefre               (individual)
eg-108 Khafre                 (individual)
eg-111 Menkaure               (individual)
eg-116 Hetepheres I           (individual; the line is empty)
eg-117 Khentkaus I            (individual; the line is empty)
eg-119 Userkaf                (individual)
eg-122 Sahure                 (individual)
eg-125 Nyuserre Ini           (individual)
eg-126 Unas                   (individual)
eg-129 Teti                   (individual)
eg-130 Pepi I                 (individual)
eg-131 Pepi II                (individual)
eg-146 Intef the Elder        (individual; the line is empty)
eg-148 Intef II               (individual)
eg-149 Tefibi                 (individual; the line is empty)
eg-150 Ankhtifi               (individual)
eg-168 Mentuhotep II          (individual)
eg-172 Meketre                (individual)
eg-173 Kawit                  (individual)
eg-174 Mentuhotep IV          (individual)
eg-176 Amenemhat I            (individual)
eg-180 Senusret I             (individual)
eg-183 Amenemhat II           (individual)
eg-184 Senusret II            (individual)
eg-188 Senusret III           (individual)
eg-189 Khnumhotep III         (individual)
eg-190 Djehutihotep           (individual)
eg-196 Amenemhat III          (individual)
eg-199 Sobekneferu            (individual)
eg-207 Sithathoriunet         (individual)
eg-215 Ikhernofret            (individual)
eg-220 Amenemhat IV           (individual)
eg-222 Neferhotep I           (individual)
eg-229 Apepi                  (individual)
eg-230 Salitis                (individual)
eg-238 Seqenenre Tao          (individual)
eg-240 Kamose                 (individual)
eg-246 Ahmose I               (individual)
eg-248 Ahmose, son of Ebana   (individual)
eg-253 Ahmose-Nefertari       (individual)
eg-254 Amenhotep I            (individual)
eg-255 Thutmose I             (individual)
eg-257 Thutmose II            (individual)
eg-258 Hatshepsut             (ruler since December 2026; the line is that audit’s)
eg-262 Senenmut               (individual)
eg-265 Thutmose III           (ruler since December 2026; the line is that audit’s)
eg-269 Djehuty                (individual)
eg-272 Amenhotep II           (individual)
eg-273 Thutmose IV            (individual)
eg-275 Amenhotep III          (individual)
eg-278 Tiye                   (individual)
eg-279 Amenhotep, son of Hapu (individual)
eg-285 Burna-Buriash II       (individual)
eg-286 Yuya                   (individual)
eg-287 Amenemhab              (individual)
eg-289 Puimre                 (individual)
eg-290 Hapuseneb              (individual)
eg-292 Menhet, Menwi and Merti(individual)
eg-296 Akhenaten              (ruler since December 2026; the line is that audit’s)
eg-306 Nefertiti              (individual)
eg-308 Meritaten              (individual)
eg-312 Meryre                 (individual)
eg-314 Aziru                  (person; person-cards misses it)
eg-318 Kiya                   (individual)
eg-319 Smenkhkare             (ruler; person-cards misses it)
eg-320 Neferneferuaten        (ruler; person-cards misses it)
eg-321 Tutankhamun            (ruler since December 2026; the line is that audit’s)
eg-323 Maya                   (individual)
eg-329 Ay                     (ruler; person-cards misses it)
eg-330 Zannanza               (individual)
eg-331 Horemheb               (individual)
eg-335 Osarseph               (individual)
eg-337 Ramesses I             (individual)
eg-338 Seti I                 (individual)
eg-343 Ramesses II            (ruler since December 2026; the line is that audit’s)
eg-347 Maathorneferure        (individual)
eg-351 Nefertari              (individual)
eg-353 Khaemweset             (individual)
eg-357 Merneptah              (ruler; person-cards misses it)
eg-360 Siptah                 (ruler; person-cards misses it)
eg-361 Twosret                (ruler; person-cards misses it)
eg-363 Setnakhte              (ruler; person-cards misses it)
eg-364 Ramesses III           (ruler; person-cards misses it)
eg-370 Ramesses VI            (ruler; person-cards misses it)
eg-375 Ramessesnakht          (individual)
eg-376 Herihor                (individual)
eg-378 Piankh                 (individual)
eg-421 Sennedjem              (individual)
eg-424 Naunakhte              (individual)
eg-432 Pentawere              (individual)
eg-437 Mentuemhat             (individual)
eg-438 Nitocris I             (individual)
eg-444 Smendes                (ruler; person-cards misses it)
eg-446 Pinedjem I             (ruler; person-cards misses it)
eg-447 Psusennes I            (ruler; person-cards misses it)
eg-450 Osorkon the Elder      (ruler; person-cards misses it)
eg-453 Shoshenq I             (ruler; person-cards misses it)
eg-454 Rehoboam               (ruler; person-cards misses it)
eg-456 Osorkon II             (ruler; person-cards misses it)
eg-457 Takelot II             (ruler; person-cards misses it)
eg-459 Tefnakht               (ruler; person-cards misses it)
eg-460 Shepenupet I           (individual)
eg-467 Hoshea                 (ruler; person-cards misses it)
eg-475 Nimlot of Hermopolis   (ruler; person-cards misses it)
eg-482 Heqanefer              (individual)
eg-487 Kashta                 (ruler; person-cards misses it)
eg-488 Piye                   (ruler; person-cards misses it)
eg-490 Bakenranef             (ruler; person-cards misses it)
eg-492 Shabaka                (ruler; person-cards misses it)
eg-494 Taharqa                (ruler; person-cards misses it)
eg-496 Abar                   (individual)
eg-500 Esarhaddon             (ruler; person-cards misses it)
eg-502 Tantamani              (ruler; person-cards misses it)
eg-504 Amanirenas             (ruler; person-cards misses it)
eg-508 Psamtik I              (ruler; person-cards misses it)
eg-509 Necho I                (ruler; person-cards misses it)
eg-513 Rhodopis               (individual)
eg-514 Necho II               (ruler; person-cards misses it)
eg-519 Psamtik II             (ruler; person-cards misses it)
eg-521 Apries                 (ruler; person-cards misses it)
eg-522 Amasis II              (ruler; person-cards misses it)
eg-532 Cambyses II             (ruler since December 2026; the line is that audit’s)
eg-535 Darius I                (ruler since December 2026; the line is that audit’s)
eg-538 Udjahorresnet          (individual)
eg-539 Inaros II              (individual)
eg-540 Herodotus               (individual since December 2026; the line is that audit’s)
eg-541 Rhampsinit             (ruler, legend; person-cards misses it)
eg-543 Mibtahiah              (individual)
eg-545 Amyrtaeus              (ruler; person-cards misses it)
eg-547 Nectanebo I            (ruler; person-cards misses it)
eg-549 Nectanebo II           (ruler; person-cards misses it)
eg-552 Mentor of Rhodes       (individual)
eg-557 Khabash                (ruler; person-cards misses it)
eg-558 Petosiris              (individual)
eg-559 Sonchis of Sais        (individual)
eg-560 Mazaces                (individual)
eg-562 Alexander the Great     (ruler since December 2026; the line is that audit’s)
eg-565 Ptolemy I Soter         (ruler since December 2026; the line is that audit’s)
eg-574 Agathocles of Egypt    (individual)
eg-576 Menches                (individual)
eg-582 Ptolemy II Philadelphus(ruler; person-cards misses it)
eg-583 Arsinoe II              (ruler since December 2026; the line is that audit’s)
eg-585 Ptolemy III Euergetes  (ruler; person-cards misses it)
eg-589 Horwennefer            (ruler; person-cards misses it)
eg-598 Manetho                (individual)
eg-600 Ptolemy VIII Physcon   (ruler; person-cards misses it)
```

- The draft's patch omits `answerDate`, `undatable` and `timeline`; its `pins` and `chronology` are read from
  the line AS IT STANDS. The protected lines may carry labels that name men ("Aha succeeds", "Served Djoser")
  and notes ("perhaps 6 years at most"): they are never "fixed" under this audit's rules and never moved with
  `set-timeline.js`.
- Everything else on these cards — questions, background, sources, why, glossary — is audited as usual, but
  **the background carries every year on the protected line with the same digits and contradicts none of its
  rows**. A protected row that looks wrong is reported in the ledger for the owner and left.
- After every apply, and after every merge of main, each protected card's `answerDate`, `undatable` and
  `timeline` are diffed against the snapshot; a change made here is reverted before committing; a change that
  came from main is taken and re-snapshotted.
- **The data-section audit (2026-12-19, on request) overrides the protection for the four tidbits, the order and
  the question only.** The owner asked that the protected lines, too, list the four key facts with their dated rows
  in order and that their questions repeat nothing the line says (`docs/date-lines.md`, "The four tidbits"). On
  these cards that audit keeps every protected row's label and dates exactly as they stood, and may only reorder the
  rows, add a missing tidbit (a title, a tomb, a chief achievement) up to the row limit, drop a minor undated row,
  and rewrite the question. The snapshot for the next diff is the line as that audit left it; the pins below are
  unchanged, since no protected date moved.

### House spellings

`docs/egypt-chronology.md`, "Spellings", is the table: the Egyptian head word (Khufu, Djoser, Amenhotep,
Senusret, Ramesses), the Greek form where it IS the English (Thebes, Memphis, Osiris, Isis), the site names the
scholarship uses, and the variants as glossary aliases. A Greek form may be named as Greek ("Herodotus calls
him Cheops"); Breasted, Petrie and Budge are cited as printed; the card's own voice uses the house form.
`check-eg-spellings.js` is run on the hundred before and after each batch, and on the drafts before applying
(`--drafts=$S/out <ids>`); the ledger reports what it found.

**The `eg-` cards carry no Chinese name**: `hanzi`, `traditional` and `pinyin` stay empty (China's `Z.*`
checks are not carried).

## Myth register

One row per story the collection tells: the versions, the earliest text each is attested in (with its date as
scholarship gives it), the card that tells it as its own subject, and the cards that only mention it. **Every
card that touches a story agrees with its row**: the same version named the same way, the same earliest source
and date, the same names, the same hedging ("Herodotus tells…", never the card's own voice). Where two cards
tell different versions, each says it is one version and names its source. Where a card contradicts the
register, the card is fixed — or the register is, with a source — in the same batch.

**The attestations below were set in Batch 0 from the standard accounts and were PROVISIONAL**: each is
confirmed or corrected, with its source, by the batch that drafts the row's own card (or the first card that
tells it), and marked so. After the first hundred every Batch 0 row is confirmed, corrected or confirmed in part, and
five rows were added. **The second hundred's Batch 0 (2026-12-04)** widened the Cheops and Westcar rows and added twelve
rows for the stories `eg-101`–`eg-200` tell, each PROVISIONAL until the batch that drafts its card confirms it.

| story | versions and earliest attestation | own card | mentioned on | outside the hundred |
|---|---|---|---|---|
| Menes, the first king, and the founding of Memphis | Min/Menes damming the Nile above Memphis and founding the city (Herodotus 2.99, c. 430 BCE); Menes the first king of the First Dynasty, carried off by a hippopotamus (Manetho, c. 280 BCE, in the excerpts of Africanus and Eusebius); Diodorus's Menas as lawgiver (1st century BCE); Meni at the head of the New Kingdom king lists (the Turin King List, the Abydos list, 13th century BCE). Against them, the archaeology names Narmer and Aha, and whether *mn* on Aha's Naqada label is a name is argued — confirmed B6 (`eg-052`: Herodotus 2.99 in Godley's Loeb; Manetho in Cory's *Ancient Fragments*, 1876), and widened: Diodorus gives the founding of Memphis to a later king, Uchoreus, while still naming Menes the first king after the gods; on `eg-070` the White Wall is Herodotus's fortified quarter of Persian times. `eg-052` was rewritten to the unification of Egypt in Dec 2026 and keeps the legend's witnesses in its table; no card now answers Menes | `eg-052` | `eg-025`, `eg-038`, `eg-051`, `eg-053`, `eg-054`, `eg-057`, `eg-058`, `eg-070`, `eg-071`, `eg-074` | — |
| The Narmer Palette: unification or ritual | read since its finding as a record of the conquest of the north by a southern king; read now by many as a ceremonial object setting out kingship's order, whose scenes need not record one event; dedicated at Hierakonpolis (Naqada III) — confirmed B5 (`eg-050`: both readings, each attributed — O'Connor, Anđelković in *Before the Pyramids*) | `eg-050` | `eg-036`, `eg-037`, `eg-047`, `eg-048`, `eg-049`, `eg-051` | — |
| The unification of the Two Lands as one event | one conquest by a southern king (the 19th- and early 20th-century model, after Menes); a long process of cultural spread and political consolidation through Naqada II–III (the current view); the *sema-tawy* emblem and the Two Lands as the kings' own ideology, not a record — confirmed B1 and B3 (`eg-004` after Campagno; `eg-025`, `eg-026`), the one-conquest model given as the older reading | `eg-052` (since Dec 2026), `eg-004`, `eg-071` | `eg-025`, `eg-026`, `eg-028`, `eg-031`, `eg-051`, `eg-056`, `eg-072`, `eg-073`, `eg-074` | — |
| Manetho's dynasties | thirty dynasties of kings in Greek, the *Aegyptiaca* written for Ptolemy II (c. 280 BCE); the original lost, known from Josephus (1st century CE), Africanus (3rd century CE), Eusebius (4th century CE) and Syncellus (c. 800 CE), whose figures disagree; the scheme the field still files by — confirmed B6 (`eg-055`, `eg-057`) with its date corrected: the *Aegyptiaca* c. 282 – 246 BCE (the Museo Egizio) or c. 255 – 240 BCE (Moyer), not a single c. 280; read in Cory, Waddell's 1940 Loeb not being shown out of copyright | `eg-055` | `eg-052`, `eg-054`, `eg-056`, `eg-057`, `eg-058`, `eg-059`, `eg-060`, `eg-067`, `eg-070`, `eg-074`, `eg-076`, `eg-091`, `eg-092`, `eg-093`, `eg-095`, `eg-098`, `eg-099` | — |
| The gods, the spirits and the Followers of Horus before the kings | the Turin King List opens with gods, then spirits and "Followers of Horus", before Meni (13th century BCE); Manetho's gods, demigods and spirits of the dead before the first dynasty; the Palermo Stone's row of predynastic kings (Fifth Dynasty); distinct from the *šms Ḥr*, the royal progress the early annals record every second year — confirmed B8 (`eg-077`: the royal progress in Muhs's reading of the Palermo Stone; the Turin list's spirits and Followers of Horus, 13,420 years and more as Meyer 1904 reads it; Manetho's gods, demigods and spirits) and B6 (`eg-054`, `eg-055`) | `eg-077` | `eg-054`, `eg-055`, `eg-082` | — |
| Imhotep: architect and god | named with his titles on a statue base of Djoser from Saqqara (Third Dynasty, contemporary); **corrected B10**: Manetho's excerpts (Cory) name no Imhotep and give the medical fame (as Asclepius) and the hewn stone to the king Tosorthros himself, the "Imouthes" being a modern editor's insertion (Blomstedt 2014); the step pyramid's design given to him only by later tradition; deified as a healer by the Late Period, identified with the Greek Asclepius — corrected B10 (`eg-093`, `eg-095`: the titles read from Gunn 1926 on the statue base) | `eg-095` | `eg-093`, `eg-091`, `eg-092` | — |
| The Scorpion King(s) | a king "Scorpion" on the Scorpion Macehead from Hierakonpolis (Naqada III), called Scorpion II by some; a "Scorpion I" read by Dreyer from Tomb U-j's labels and pots, a reading others reject — confirmed B5 (`eg-046`, `eg-048`: Scorpion I the excavator's reading of Tomb U-j's tags, hedged) | `eg-048` | `eg-046`, `eg-050`, `eg-053` | — |
| Osiris buried at Abydos | Djer's tomb at Umm el-Qa'ab taken as the tomb of Osiris from the Middle Kingdom on, with offerings left there for two thousand years (the pottery the site's Arabic name recalls); the Osiris bed found in it is a later, Thirteenth-Dynasty work — confirmed B6 and B7 (`eg-059`: Zinn 2020 for the Middle Kingdom and the Thirteenth-Dynasty bed, against Petrie's "26th Dynasty"; `eg-063`: Budka 2026 for the offering pottery behind the site's name) | — | `eg-059`, `eg-063` | — |
| Herodotus on the Nile and the Delta | the Delta "the gift of the river", land the Nile laid down (Herodotus 2.5, c. 430 BCE); his account of the flood and its causes (2.19–27) — confirmed B1 (`eg-002`, `eg-005`: 2.5, "the river's gift", his own verdict on the priests' account; `eg-001` cites 2.12, `eg-003` 2.19) | — | `eg-001`, `eg-002`, `eg-003`, `eg-005` | — |
| Herodotus on Cheops and the pyramids | Cheops closing the temples and driving the people to build his pyramid, a hundred thousand men in three-month shifts for twenty years (Herodotus 2.124–126, c. 430 BCE), a story told some two thousand years after Khufu; against it, the workers' town and the Diary of Merer — confirmed in part B10 (`eg-098`: the temples shut for 106 years and the pyramids named after the shepherd Philitis, 2.124–128); the hundred thousand men is `eg-103`'s, outside the hundred. **Provisional for B11–B20**: Cheops setting his daughter to earn stones (2.126), Chephren ruling the same way for 56 years with a pyramid smaller than his brother's (2.127), the Egyptians hating to name either (2.128) | `eg-103` | `eg-091`, `eg-098`, `eg-105`, `eg-108`, `eg-109`, `eg-114`, `eg-115` | — |
| The Westcar Papyrus tales | Sneferu boated by twenty girls in fishnet, the lost pendant parted by the waters; Khufu and the magician Djedi; the birth of the Fifth Dynasty's first kings — told in a papyrus copied in the Second Intermediate Period (the Hyksos era), set in the Fourth Dynasty — in part B10 (`eg-099`: the tale "composed between the Middle Kingdom and the Second Intermediate Period", the Garstang Museum's page; the copy date on no page reached, the Berlin record unreachable; `eg-098`'s Khufu-and-the-magician phrasing withdrawn as `eg-103`'s clue). **Provisional for B11–B20**: the papyrus Berlin P 3033; Djedi rejoining a severed head and refusing to try it on a man; Ruddedet, a priest's wife, bearing Ra's triplets Userkaf, Sahure and Neferirkare — a story of the Fifth Dynasty's legitimacy, not a record of its origin; Ruddedet identified with Khentkaus I only by some modern scholars | `eg-121` | `eg-098`, `eg-099`, `eg-103`, `eg-117`, `eg-118`, `eg-119`, `eg-122` | — |
| Peribsen's Seth name | Peribsen's serekh topped by the Seth animal, not the falcon; explained as a "Seth rebellion" or a civil war (a modern hypothesis), as a religious or regional choice, or left open — confirmed B7 (`eg-068`, `eg-067`: the "Seth rebellion" one modern reading beside a Horus–Seth balance; `eg-073` tells Khasekhemwy's Horus-and-Seth seals instead) | `eg-068` | `eg-067`, `eg-073` | — |
| The epagomenal days and the births of the gods | five days added to the 360, on which Osiris, Horus, Seth, Isis and Nephthys were born; Plutarch tells how Thoth won them from the moon at draughts (*On Isis and Osiris*, c. 100 CE); the days named as the gods' birthdays already in Egyptian texts (the Pyramid Texts' "five epagomenal days") — confirmed B9 (`eg-084`: Plutarch's Hermes and the moon at draughts; Herodotus on the Egyptian year; the calendar papyri of the 14th–13th centuries BCE naming the days) | `eg-084` | — | — |
| Djoser and the Famine Stela | a seven-year famine under Djoser ended by Khnum of Elephantine: an inscription on Sehel island carved under the Ptolemies, some two thousand years later, set in Djoser's reign — confirmed B10 (`eg-093`, from Budge's 1912 translation: a Ptolemaic inscription set in Djoser's reign); `eg-085` does not tell it | — | `eg-085` | — |
| The "Dynastic Race" | a conquering elite from the east bringing kingship and writing (Petrie, Derry, early 20th century), read off the Gebel el-Arak knife's and the palettes' foreign motifs; abandoned — the motifs are borrowings within a Nile-valley development — confirmed B5 (`eg-043`: Petrie's reading of the knife, given as abandoned for trade and local imitation) | — | `eg-043` | — |
| Plutarch on Egypt's name | Egypt called "Chemia", like the black of the eye, for its black soil (Plutarch, *On Isis and Osiris* 33, c. 100 CE) — new B1 | — | `eg-001` | — |
| Herodotus's "city of Oasis" and the Islands of the Blest | a city seven days' march across the sand from Thebes, settled by Samians (Herodotus 3.26, c. 430 BCE); its identification with Kharga a modern one (Godley's note) — new B1 | — | `eg-009` | `eg-563` |
| Cambyses' lost army | the Persian army sent against the Ammonians swallowed by a sandstorm, the Ammonians' account as Herodotus reports it (3.26) — new B1, kept off `eg-009`'s questions | — | `eg-009` | `eg-563` |
| Isis and the papyrus boat | crocodiles sparing anyone in a papyrus boat because Isis searched the swamps in one for Osiris's body (Plutarch, *On Isis and Osiris* 18, c. 100 CE) — new B9 | — | `eg-086` | — |
| Sesoösis and the nomes | Diodorus's king Sesoösis dividing Egypt into 36 nomes, each under a nomarch (Diodorus 1.54.3, the *Library* completed c. 30 BCE); Strabo's 10 + 10 + 16 (17.1.3) — new B8, told on `eg-079` as Diodorus's, the king not identified | — | `eg-079` | — |
| Mycerinus the just king | Mycerinus reopening the temples, given six years by the oracle of Buto, burying his daughter in a gilded wooden cow at Saïs (Herodotus 2.129–133, c. 430 BCE); the Greek tale that the courtesan Rhodopis built the third pyramid, which Herodotus himself rejects (2.134) — **provisional, B11–B20** | — | `eg-111`, `eg-112` | — |
| Nitocris | a queen who avenged her brother by drowning his murderers at a feast in an underground hall, then threw herself into a room of ashes (Herodotus 2.100, c. 430 BCE); Manetho's Nitocris, the last ruler of the Sixth Dynasty, "the noblest and loveliest woman of her time", builder of the third pyramid (Africanus's excerpt); the Turin King List's Neitiqerty, read since Ryholt (2000) as a male king whose name was misread — **provisional, B11–B20** | — | `eg-128` | `eg-801` |
| Pepi II's long reign | Manetho's Phiops, who came to the throne at six and reigned to his hundredth year (Cory's excerpt; 94 years in another); the Turin King List's figure read as 90; his highest known cattle count is the year after the 31st (a Hatnub graffito), at least 30 years if counted yearly, perhaps 62 if every other year; an Elephantine inscription naming his second sed festival suggests at least 60 — confirmed, B13–B14 | — | `eg-131`, `eg-128` | — |
| Teti murdered by his guards | Manetho's Othoes, first king of the Sixth Dynasty, "killed by his guards" (Syncellus's excerpt, Cory 1876); the identification with Teti is modern, and the erased names of some of his officials and his hasty burial are read as signs of court trouble, firm evidence lacking — **provisional, B11–B20** | — | `eg-129` | — |
| Khufu the builder of Dendera | Ptolemaic temple texts at Dendera make Khufu the builder of a temple of Hathor there; older buildings on the site reach back to Pepi I — a Ptolemaic tradition (Breasted 1909) — **provisional, B11–B20** | — | `eg-154` | — |
| Famine in the First Intermediate Period | Ankhtifi's tomb at el-Moalla: all Upper Egypt dying of hunger and people eating their children, the nomarch alone feeding them (his autobiography, contemporary); read as a record of famine, and of the 4.2-kiloyear drought, or as a stock boast of the good official in hard times — **provisional, B11–B20** | — | `eg-150`, `eg-139`, `eg-153` | — |
| The Admonitions of Ipuwer as history | a sage's lament of a land upside down, "the river is blood", servants become masters; one copy, Papyrus Leiden I 344, of the Nineteenth Dynasty, composed in the Middle Kingdom or later; read by some as an eyewitness of the First Intermediate Period (Gardiner 1909) and by others as a description of the plagues of the Exodus — both readings of a literary text, now read by most as literature with a topos of chaos — confirmed B16, with a correction: Gardiner allowed a later date and judged only that some real history lay behind it | `eg-160` | `eg-153`, `eg-159` | — |
| The Teaching for King Merykara | a king of Heracleopolis, a Khety, instructing his son Merykara on kingship, the Asiatics and the sack of Thinis; copies of the Eighteenth Dynasty (papyri in St Petersburg, Moscow and Copenhagen); composed in the Heracleopolitan period or, in another view, in the Twelfth Dynasty as literature — **provisional, B11–B20** | `eg-162` | `eg-141`, `eg-144`, `eg-145`, `eg-165`, `eg-169` | — |
| The Eloquent Peasant | the peasant Khunanup robbed on the road and pleading nine times before the steward Rensi, set in the reign of the Heracleopolitan king Nebkaure; copies of the late Middle Kingdom — **provisional, B11–B20** | `eg-163` | `eg-141` | — |
| The Prophecy of Neferti | the sage Neferti foretelling at Sneferu's court a time of chaos and a saviour king, "Ameny", from the south; told as literature composed for Amenemhat I's rule, read by many as propaganda for him; the earliest copy of the Eighteenth Dynasty (Papyrus Hermitage 1116B) — **provisional, B11–B20** | `eg-171` | `eg-176`, `eg-175` | — |
| The Instruction of Amenemhat and the king's murder | the dead king speaking to his son Senusret of an attack in his bedchamber at night; composed early in the Twelfth Dynasty, copies mostly of the New Kingdom; whether Amenemhat I was murdered is read from it and from Sinuhe, and argued — **provisional, B11–B20** | `eg-178` | `eg-176`, `eg-180`, `eg-181` | — |
| The Story of Sinuhe | the courtier who flees on news of Amenemhat I's death, lives among the Retjenu, and returns to Senusret I's court to be buried in Egypt; a literary tale, its fullest copy, Berlin P 3022 (B), dated by the museum c. 1807 – 1798 BCE, and the Ramesseum papyrus P 10499 (R) c. 1976 – 1794 BCE (Gardiner 1916 held B the older); told as fiction set in real reigns — **confirmed, B19** | `eg-181` | `eg-176`, `eg-180`, `eg-178` | — |
| Herodotus's Sesostris | Sesostris conquering Asia and Europe, setting up stelae in the lands he took and leaving the Colchians as a colony (Herodotus 2.102–110, c. 430 BCE); Diodorus's Sesoösis; Manetho's Sesostris of the Twelfth Dynasty, who "conquered all Asia in nine years" (Africanus's excerpt); a composite figure, after Senusret I and III and later conquering kings, in the modern view — **provisional, B11–B20** | — | `eg-180`, `eg-188`, `eg-175` | `eg-540` (its own card) |
| Herodotus's Labyrinth and Lake Moeris | the Labyrinth near the lake, of 3,000 rooms, half underground, greater than the pyramids (Herodotus 2.148, c. 430 BCE; Strabo 17.1.37; Diodorus); the lake a work of men, dug by a king Moeris, with two pyramids standing in it (2.149); the Labyrinth identified with Amenemhat III's pyramid temple at Hawara, the "pyramids" with his colossi at Biahmu, the lake a natural one fed by the Bahr Yusuf (Strabo already judged it a work of nature) — **confirmed for the lake, B19, and for the Labyrinth, B20** (Herodotus 2.148: twelve roofed courts, 3,000 chambers, the lower ones not shown him; Strabo's courts of the nomes; Pliny's ravaged ruin; the geophysics disputed) | `eg-197`, `eg-185` | `eg-196` | — |
| The Hyksos sphinxes | the lion-maned granite sphinxes of Tanis taken for portraits of the Hyksos by Mariette, who found them in 1861, from an erased shoulder name read as Apepi's; de Rougé's objection, the cut-back chest of 1881, and Golenischeff's match with a statuette of Amenemhat III (1893) — a modern misreading, told as the history of scholarship — **confirmed, B20** | `eg-198` | `eg-196` | — |

## Working a card

Per card, in this order: questions → date line (non-protected) → background → sources → Think it through →
spellings → register → locator note → glossary. Write with `node .claude/add-card.js <patch.json> --replace
--no-image` (through `.claude/wh-refine/apply.js`); locators with `node .claude/add-locators.js` (paused).

After each batch: `eg-audit.js --range=`, `check-eg-spellings.js --range=`, `check-questions.js`,
`check-style.js`, `check-cards.js --prefix=eg-NNN` on each card, `check-docs.js`, `split-cards.js --check`,
`test-card-plans.js` and `apply-wiki-links.js --check`; the protected diff; then the ledger entry, chronology
rows and pins, pictures to redo and glossary candidates, all in one commit. The one changelog line ("N Ancient
Egypt cards are rewritten", count and collection only) and the one version bump go in once per PR.

## The tools (Batch 0)

| tool | what it does |
|---|---|
| `.claude/eg-audit.js` | report-only per-card check of every mechanical rule — `greece-audit.js` under an Egypt config, as `cnh-audit.js` and `rm-audit.js` are: deep time in a question (`Q.date`, as `wh-audit.js`), state locators (`L.missing`), the card–glossary pairing (`G.none`, `G.date`), Egypt's date-line checks (`D.eg-single`, `D.eg-dynasty`, `D.eg-name?`, `D.eg-or`, `D.eg-found-first`, `D.eg-modern-row?`) and the protected date lines (`P.protected`). China's Chinese-name checks are not carried |
| `.claude/check-eg-spellings.js` | report-only: the Spellings table's variants in a card's own voice and in the `egypt` glossary entries, skipping a variant named as Greek or as an ancient writer's form; `--drafts=<dir> <ids>` reads the drafts |
| `.claude/wh-refine/` | the harness, run with `REFINE_PREFIX=eg-` (`cfg.js` pads to three digits; `precheck.js` picks `eg-audit.js` and reads its protected list; `prep.js`, `batch.sh` and `apply.js` needed no change) |
| `.claude/wh-refine/ADDENDUM-eg.md` | what Egypt adds to `BRIEF.md`, for the drafting agents |
| `docs/egypt-chronology.md` | the conventions, the Spellings table and the dates the collection commits to, with the `chronology-pins` block `eg-audit.js` checks |

**The baseline, measured before any batch** (`node .claude/eg-audit.js --summary`, 2026-11-29):

```
eg-audit: 1000 card(s), 0 with no finding
  B.length          2 card(s)
  B.sentence-length 796 card(s)
  D.eg-dynasty      40 card(s)
  D.eg-found-first  1 card(s)
  D.eg-modern-row?  4 card(s)
  D.eg-name?        138 card(s)
  D.eg-or           7 card(s)
  D.eg-single       8 card(s)
  D.era             22 card(s)
  D.label           2 card(s)
  D.not-a-date      24 card(s)
  D.not-in-prose    553 card(s)
  D.sort            1 card(s)
  G.date            12 card(s)
  G.none            2 card(s)
  I.caption-source  1 card(s)
  I.duplicate       1 card(s)
  I.none            813 card(s)
  L.missing         54 card(s)
  Q.date            403 card(s)
  Q.sibling         171 card(s)
  S.bar             10 card(s)
  S.chip?           85 card(s)
  S.lang-cap        37 card(s)
  S.modern-cap      50 card(s)
  S.modern-half     46 card(s)
  S.unreferenced    23 card(s)
  W.count           1000 card(s)
```

The large real findings are `W.count` (no card has a Think it through), `Q.date` (dates in the questions),
`D.not-in-prose`, the leads `D.eg-name?` and `D.eg-dynasty` (labels and values that date by a king or a
dynasty), `S.lang-cap` and `Q.sibling`. As in the earlier audits, `B.sentence-length` and `S.bar` are the rules
arriving rather than faults found, and `I.none` is the pictures' own pass. The spellings checker's baseline is in
the Batch 0 ledger entry.

## The batches

Ten cards each, in plan order. "Sources" is the number of sources the ten cards carried before the batch;
"findings" the baseline count from `eg-audit.js --worst` (findings summed over the ten cards, the `P.protected`
notes not counted); batches are done in plan order unless the user says otherwise. The B11–B20 rows were recomputed
from main on 2026-12-04, with the second hundred's 33 protected cards in the block (their date-line findings set aside).

| batch | deck | cards | n | sources | findings | state |
|---|---|---|---|---|---|---|
| B1 | The Nile before the pharaohs (`eg-prehistory`) | `eg-001`–`eg-010` | 10 | 53 | 41 | **done 2026-11-29** |
| B2 | The Nile before the pharaohs (`eg-prehistory`) | `eg-011`–`eg-020` | 10 | 59 | 51 | **done 2026-11-29** |
| B3 | The Nile before the pharaohs (`eg-prehistory`) / Predynastic Egypt (`eg-predynastic`) | `eg-021`–`eg-030` | 10 | 69 | 63 | **done 2026-11-29** |
| B4 | Predynastic Egypt (`eg-predynastic`) | `eg-031`–`eg-040` | 10 | 68 | 45 | **done 2026-11-29** |
| B5 | Predynastic Egypt (`eg-predynastic`) | `eg-041`–`eg-050` | 10 | 64 | 37 | **done 2026-11-29** |
| B6 | Predynastic Egypt (`eg-predynastic`) / Early Dynastic Egypt (`eg-early-dynastic`) | `eg-051`–`eg-060` | 10 | 64 | 57 | **done 2026-11-29** |
| B7 | Early Dynastic Egypt (`eg-early-dynastic`) | `eg-061`–`eg-070` | 10 | 60 | 40 | **done 2026-11-29** |
| B8 | Early Dynastic Egypt (`eg-early-dynastic`) | `eg-071`–`eg-080` | 10 | 62 | 55 | **done 2026-11-29** |
| B9 | Early Dynastic Egypt (`eg-early-dynastic`) | `eg-081`–`eg-090` | 10 | 62 | 55 | **done 2026-11-29** |
| B10 | The Old Kingdom (`eg-old-kingdom`) | `eg-091`–`eg-100` | 10 | 72 | 49 | **done 2026-11-29** |
| B11 | The Old Kingdom (`eg-old-kingdom`) | `eg-101`–`eg-110` | 10 | 76 | 43 | **done 2026-12-04** |
| B12 | The Old Kingdom (`eg-old-kingdom`) | `eg-111`–`eg-120` | 10 | 68 | 49 | **done 2026-12-04** |
| B13 | The Old Kingdom (`eg-old-kingdom`) | `eg-121`–`eg-130` | 10 | 67 | 49 | **done 2026-12-04** |
| B14 | The Old Kingdom (`eg-old-kingdom`) | `eg-131`–`eg-140` | 10 | 60 | 40 | **done 2026-12-04** |
| B15 | The First Intermediate Period (`eg-first-intermediate`) | `eg-141`–`eg-150` | 10 | 64 | 36 | **done 2026-12-04** |
| B16 | The First Intermediate Period (`eg-first-intermediate`) | `eg-151`–`eg-160` | 10 | 61 | 42 | **done 2026-12-04** |
| B17 | The First Intermediate Period (`eg-first-intermediate`) | `eg-161`–`eg-170` | 10 | 60 | 27 | **done 2026-12-04** |
| B18 | The Middle Kingdom (`eg-middle-kingdom`) | `eg-171`–`eg-180` | 10 | 63 | 41 | **done 2026-12-04** |
| B19 | The Middle Kingdom (`eg-middle-kingdom`) | `eg-181`–`eg-190` | 10 | 63 | 32 | **done 2026-12-04** |
| B20 | The Middle Kingdom (`eg-middle-kingdom`) | `eg-191`–`eg-200` | 10 | 68 | 49 | **done 2026-12-04** |
| B21 | The Middle Kingdom (`eg-middle-kingdom`) | `eg-201`–`eg-210` | 10 | 56 | 50 | — |
| B22 | The Middle Kingdom (`eg-middle-kingdom`) | `eg-211`–`eg-220` | 10 | 56 | 49 | — |
| B23 | The Second Intermediate Period (`eg-second-intermediate`) | `eg-221`–`eg-230` | 10 | 58 | 48 | — |
| B24 | The Second Intermediate Period (`eg-second-intermediate`) | `eg-231`–`eg-240` | 10 | 60 | 49 | — |
| B25 | The Second Intermediate Period (`eg-second-intermediate`) | `eg-241`–`eg-250` | 10 | 62 | 59 | — |
| B26 | The early Eighteenth Dynasty (`eg-early-18th`) | `eg-251`–`eg-260` | 10 | 63 | 57 | — |
| B27 | The early Eighteenth Dynasty (`eg-early-18th`) | `eg-261`–`eg-270` | 10 | 61 | 55 | — |
| B28 | The early Eighteenth Dynasty (`eg-early-18th`) | `eg-271`–`eg-280` | 10 | 62 | 58 | — |
| B29 | The early Eighteenth Dynasty (`eg-early-18th`) | `eg-281`–`eg-290` | 10 | 58 | 47 | — |
| B30 | The early Eighteenth Dynasty (`eg-early-18th`) / Akhenaten and Amarna (`eg-amarna`) | `eg-291`–`eg-300` | 10 | 61 | 49 | — |
| B31 | Akhenaten and Amarna (`eg-amarna`) | `eg-301`–`eg-310` | 10 | 70 | 52 | — |
| B32 | Akhenaten and Amarna (`eg-amarna`) | `eg-311`–`eg-320` | 10 | 63 | 59 | — |
| B33 | Akhenaten and Amarna (`eg-amarna`) | `eg-321`–`eg-330` | 10 | 59 | 40 | — |
| B34 | Akhenaten and Amarna (`eg-amarna`) / The Ramesside age (`eg-ramesside`) | `eg-331`–`eg-340` | 10 | 65 | 45 | — |
| B35 | The Ramesside age (`eg-ramesside`) | `eg-341`–`eg-350` | 10 | 64 | 50 | — |
| B36 | The Ramesside age (`eg-ramesside`) | `eg-351`–`eg-360` | 10 | 65 | 48 | — |
| B37 | The Ramesside age (`eg-ramesside`) | `eg-361`–`eg-370` | 10 | 61 | 61 | — |
| B38 | The Ramesside age (`eg-ramesside`) | `eg-371`–`eg-380` | 10 | 60 | 51 | — |
| B39 | The Ramesside age (`eg-ramesside`) | `eg-381`–`eg-390` | 10 | 56 | 44 | — |
| B40 | Thebes, Karnak and the royal tombs (`eg-thebes`) | `eg-391`–`eg-400` | 10 | 67 | 75 | — |
| B41 | Thebes, Karnak and the royal tombs (`eg-thebes`) | `eg-401`–`eg-410` | 10 | 63 | 59 | — |
| B42 | Thebes, Karnak and the royal tombs (`eg-thebes`) | `eg-411`–`eg-420` | 10 | 63 | 60 | — |
| B43 | Thebes, Karnak and the royal tombs (`eg-thebes`) | `eg-421`–`eg-430` | 10 | 60 | 57 | — |
| B44 | Thebes, Karnak and the royal tombs (`eg-thebes`) | `eg-431`–`eg-440` | 10 | 57 | 56 | — |
| B45 | The Third Intermediate Period (`eg-third-intermediate`) | `eg-441`–`eg-450` | 10 | 59 | 64 | — |
| B46 | The Third Intermediate Period (`eg-third-intermediate`) | `eg-451`–`eg-460` | 10 | 60 | 42 | — |
| B47 | The Third Intermediate Period (`eg-third-intermediate`) | `eg-461`–`eg-470` | 10 | 60 | 56 | — |
| B48 | The Third Intermediate Period (`eg-third-intermediate`) / Kush and the Twenty-fifth Dynasty (`eg-kush`) | `eg-471`–`eg-480` | 10 | 60 | 48 | — |
| B49 | Kush and the Twenty-fifth Dynasty (`eg-kush`) | `eg-481`–`eg-490` | 10 | 59 | 50 | — |
| B50 | Kush and the Twenty-fifth Dynasty (`eg-kush`) | `eg-491`–`eg-500` | 10 | 64 | 50 | — |
| B51 | Kush and the Twenty-fifth Dynasty (`eg-kush`) / The Late Period (`eg-late-period`) | `eg-501`–`eg-510` | 10 | 64 | 56 | — |
| B52 | The Late Period (`eg-late-period`) | `eg-511`–`eg-520` | 10 | 61 | 79 | — |
| B53 | The Late Period (`eg-late-period`) | `eg-521`–`eg-530` | 10 | 61 | 51 | — |
| B54 | The Late Period (`eg-late-period`) | `eg-531`–`eg-540` | 10 | 65 | 49 | — |
| B55 | The Late Period (`eg-late-period`) | `eg-541`–`eg-550` | 10 | 62 | 46 | — |
| B56 | The Late Period (`eg-late-period`) | `eg-551`–`eg-560` | 10 | 61 | 64 | — |
| B57 | Ptolemaic Egypt (`eg-ptolemaic`) | `eg-561`–`eg-570` | 10 | 68 | 60 | — |
| B58 | Ptolemaic Egypt (`eg-ptolemaic`) | `eg-571`–`eg-580` | 10 | 59 | 60 | — |
| B59 | Ptolemaic Egypt (`eg-ptolemaic`) | `eg-581`–`eg-590` | 10 | 66 | 55 | — |
| B60 | Ptolemaic Egypt (`eg-ptolemaic`) | `eg-591`–`eg-600` | 10 | 65 | 47 | — |
| B61 | Ptolemaic Egypt (`eg-ptolemaic`) / Roman Egypt (`eg-roman`) | `eg-601`–`eg-610` | 10 | 61 | 58 | — |
| B62 | Roman Egypt (`eg-roman`) | `eg-611`–`eg-620` | 10 | 63 | 51 | — |
| B63 | Roman Egypt (`eg-roman`) | `eg-621`–`eg-630` | 10 | 68 | 64 | — |
| B64 | Roman Egypt (`eg-roman`) | `eg-631`–`eg-640` | 10 | 63 | 60 | — |
| B65 | Christian Egypt and the end (`eg-late-antique`) | `eg-641`–`eg-650` | 10 | 69 | 71 | — |
| B66 | Christian Egypt and the end (`eg-late-antique`) | `eg-651`–`eg-660` | 10 | 65 | 64 | — |
| B67 | Gods and religion (`eg-religion`) | `eg-661`–`eg-670` | 10 | 76 | 35 | — |
| B68 | Gods and religion (`eg-religion`) | `eg-671`–`eg-680` | 10 | 72 | 44 | — |
| B69 | Gods and religion (`eg-religion`) | `eg-681`–`eg-690` | 10 | 66 | 35 | — |
| B70 | Gods and religion (`eg-religion`) | `eg-691`–`eg-700` | 10 | 63 | 44 | — |
| B71 | Gods and religion (`eg-religion`) | `eg-701`–`eg-710` | 10 | 63 | 53 | — |
| B72 | Myth and cosmology (`eg-myth`) | `eg-711`–`eg-720` | 10 | 65 | 36 | — |
| B73 | Myth and cosmology (`eg-myth`) | `eg-721`–`eg-730` | 10 | 66 | 48 | — |
| B74 | Myth and cosmology (`eg-myth`) | `eg-731`–`eg-740` | 10 | 60 | 40 | — |
| B75 | Death, burial and the afterlife (`eg-death`) | `eg-741`–`eg-750` | 10 | 67 | 36 | — |
| B76 | Death, burial and the afterlife (`eg-death`) | `eg-751`–`eg-760` | 10 | 64 | 41 | — |
| B77 | Death, burial and the afterlife (`eg-death`) | `eg-761`–`eg-770` | 10 | 69 | 66 | — |
| B78 | Death, burial and the afterlife (`eg-death`) | `eg-771`–`eg-780` | 10 | 58 | 50 | — |
| B79 | Death, burial and the afterlife (`eg-death`) | `eg-781`–`eg-790` | 10 | 59 | 54 | — |
| B80 | Kingship and the state (`eg-kingship`) | `eg-791`–`eg-800` | 10 | 69 | 62 | — |
| B81 | Kingship and the state (`eg-kingship`) | `eg-801`–`eg-810` | 10 | 64 | 43 | — |
| B82 | Kingship and the state (`eg-kingship`) | `eg-811`–`eg-820` | 10 | 59 | 48 | — |
| B83 | Kingship and the state (`eg-kingship`) / Society and everyday life (`eg-society`) | `eg-821`–`eg-830` | 10 | 62 | 41 | — |
| B84 | Society and everyday life (`eg-society`) | `eg-831`–`eg-840` | 10 | 61 | 50 | — |
| B85 | Society and everyday life (`eg-society`) | `eg-841`–`eg-850` | 10 | 71 | 35 | — |
| B86 | Society and everyday life (`eg-society`) | `eg-851`–`eg-860` | 10 | 69 | 45 | — |
| B87 | Society and everyday life (`eg-society`) / Land, trade and the economy (`eg-economy`) | `eg-861`–`eg-870` | 10 | 63 | 55 | — |
| B88 | Land, trade and the economy (`eg-economy`) | `eg-871`–`eg-880` | 10 | 58 | 40 | — |
| B89 | Land, trade and the economy (`eg-economy`) | `eg-881`–`eg-890` | 10 | 64 | 55 | — |
| B90 | Writing and literature (`eg-writing`) | `eg-891`–`eg-900` | 10 | 67 | 60 | — |
| B91 | Writing and literature (`eg-writing`) | `eg-901`–`eg-910` | 10 | 68 | 37 | — |
| B92 | Writing and literature (`eg-writing`) | `eg-911`–`eg-920` | 10 | 59 | 70 | — |
| B93 | Writing and literature (`eg-writing`) | `eg-921`–`eg-930` | 10 | 60 | 38 | — |
| B94 | Art and architecture (`eg-art`) | `eg-931`–`eg-940` | 10 | 66 | 59 | — |
| B95 | Art and architecture (`eg-art`) | `eg-941`–`eg-950` | 10 | 62 | 45 | — |
| B96 | Art and architecture (`eg-art`) | `eg-951`–`eg-960` | 10 | 68 | 53 | — |
| B97 | Art and architecture (`eg-art`) | `eg-961`–`eg-970` | 10 | 61 | 55 | — |
| B98 | Science, medicine and technology (`eg-science`) | `eg-971`–`eg-980` | 10 | 71 | 68 | — |
| B99 | Science, medicine and technology (`eg-science`) | `eg-981`–`eg-990` | 10 | 70 | 67 | — |
| B100 | Science, medicine and technology (`eg-science`) | `eg-991`–`eg-1000` | 10 | 65 | 46 | — |
## Running a batch (the harness, `.claude/wh-refine/`)

The World History harness, run with `REFINE_PREFIX=eg-`. It keeps its working files in a scratch directory
**outside the repo** (`WH_S`).

1. `REFINE_PREFIX=eg- WH_S=/path/to/scratch node .claude/wh-refine/prep.js 1 100` writes `cur/<id>.json` (the
   card and its glossary entry as they stand), `index.tsv` (every `eg-` card's answer and question, for
   sibling checks) and empty `out/` and `pages/`. Snapshot the protected cards' `answerDate`, `undatable` and
   `timeline` to `$WH_S/protected.json` from main before any draft.
2. Copy `.claude/wh-refine/ADDENDUM-eg.md` to `$WH_S/ADDENDUM.md` and add to it as lessons arrive; write one
   `$WH_S/AGENT.md` (paths, reading order, the protected list, the spellings and the myth register, the hard
   rules, the hunt list, the hosts, and a running USED CLUES list) and one notes file, one line per pair.
3. One general-purpose agent per **two** cards, never more than ten at once (count the running ones before
   every launch). An agent saves every cited page to `pages/<id>-s<N>.txt`, writes `out/<id>.json` and runs
   `REFINE_PREFIX=eg- WH_S=… node .claude/wh-refine/precheck.js <id>` until it says OK.
4. **Read every draft yourself before applying** (`node .claude/wh-refine/show.js $WH_S/out/<id>.json`):
   questions, date line (none on a protected card; each year checked against the saved pages, not just the
   quotes), the house spellings, the story told as the register tells it, and the glossary draft's footnote
   numbers against its own source list (an overflow stops `apply.js` mid-batch).
5. `REFINE_PREFIX=eg- WH_S=… .claude/wh-refine/batch.sh 1 10` applies the ten drafts and runs the audit,
   `check-questions`, `check-cards` and `check-citations`. Never two `batch.sh` at once; confirm a stopped run
   is gone before restarting. Then verify the batch field by field against its drafts, the protected diff, the
   spellings checker, the ledger, chronology rows and pins, pictures to redo, `check-docs`, `split-cards
   --check`, `test-card-plans`, `check-style`; commit and push.

**Hosts on 2026-11-29** (one curl each): IFAO (BIFAO), Persée, archive.org, the Thesaurus Linguae Aegyptiae,
the Museo Egizio's collection, the Louvre's collections, the Cleveland Museum, the Art Institute's API, Europe
PMC and escholarship.org (202, a bot check to pass) answer. The British Museum, the Rijksmuseum van Oudheden's
site, the Royal Society's journal pages and ctext.org answered 403; the Metropolitan's collection pages and the
Brooklyn Museum answered 429; Wikimedia Commons answered 429 and 200 by turns and Wikipedia's API 429, so
pictures and locators were paused.

## Pictures to redo

Wikimedia answered 429 to the session's test calls, so no picture was re-checked; each batch adds a line per
card saying whether its current picture looks wrong from its title, description and credit, or that it has
none.
- B1: `eg-001` ok (MODIS view of the valley strip against the desert); `eg-002` ok (ISS night view of the Nile); `eg-003` **replace** (shows the Roda nilometer, `eg-085`'s subject, not the flood); `eg-004` **replace** (the Narmer Palette is `eg-050`'s subject; a *sema-tawy* relief or the double crown would show the term); `eg-005` ok; `eg-006` ok; `eg-007` ok; `eg-008` **replace** (one well in the Wadi Hammamat, `eg-088`'s subject); `eg-009` ok; `eg-010` ok (Gilf Kebir cattle paintings, acceptable).
- B2: `eg-011` ok (Apollo view of the Sahara); `eg-012` none; `eg-013` ok (the Nazlet Khater 2 skeleton; its description's age should read about 38,000 or go); `eg-014` ok (the Gilf Kebir into the Wadi Sura); `eg-015`–`eg-020` none (`eg-015`, `eg-016`, `eg-017`, `eg-018`, `eg-019`, `eg-020` have no picture).
- B3: `eg-021` ok; `eg-022` none; `eg-023` none; `eg-024` none; `eg-025` none; `eg-026` none (a representative object would serve); `eg-027`–`eg-030` none on the cards drafted (the agents found no picture to judge).
- B4: `eg-031` none; `eg-032` none; `eg-033` ok (a Museo Egizio jar); `eg-034` none; `eg-035` ok; `eg-036` none; `eg-037` ok; `eg-038` none; `eg-039` none; `eg-040` ok.
- B5: `eg-041` none; `eg-042` **replace** (shows a named archaeologist, not the site); `eg-043` ok; `eg-044` none; `eg-045` ok; `eg-046` none; `eg-047` none; `eg-048` none; `eg-049` none; `eg-050` ok.
- B6: `eg-051` ok; `eg-052` none; `eg-053` none; `eg-054` ok; `eg-055` ok; `eg-056` ok; `eg-057` ok; `eg-058` ok; `eg-059` ok; `eg-060` ok.
- B7: `eg-061` ok; `eg-062` ok; `eg-063` ok; `eg-064` none; `eg-065` ok; `eg-066` ok; `eg-067` ok; `eg-068` ok; `eg-069` ok; `eg-070` ok (as each agent judged from the title and description).
- B8: `eg-071` none; `eg-072` none; `eg-073` ok; `eg-074` none; `eg-075` none; `eg-076` **fix the description** (names a British Museum number); `eg-077` ok; `eg-078` none; `eg-079` ok; `eg-080` ok.
- B9: `eg-081` none; `eg-082` ok; `eg-083` none; `eg-084` none; `eg-085` ok; `eg-086` none; `eg-087` none; `eg-088` none; `eg-089` none; `eg-090` none (as each agent judged).
- B10: `eg-091` ok; `eg-092` none; `eg-093` ok; `eg-094` none; `eg-095` ok; `eg-096` none; `eg-097` **fix the description** (names its photographer); `eg-098` none; `eg-099` ok; `eg-100` none (as each agent judged).
- B11: `eg-101` ok; `eg-102` ok; `eg-103` ok; `eg-104` ok; `eg-105` none; `eg-106` ok; `eg-107` **replace** (a lantern slide with a handwritten label burned in; the glossary's Louvre sphinx head would serve); `eg-108` ok; `eg-109` ok; `eg-110` ok (as each agent judged).
- B12: `eg-111` ok; `eg-112` ok; `eg-113` none (a photo of the site or the Wall of the Crow would serve); `eg-114` none; `eg-115` none; `eg-116` none; `eg-117` none; `eg-118` none; `eg-119` ok (probably the Abusir greywacke head); `eg-120` none (as each agent judged).
- B13: `eg-121` none; `eg-122` ok (a Met statue group); `eg-123` none; `eg-124` none; `eg-125` ok; `eg-126` none; `eg-127` none; `eg-128` none; `eg-129` ok; `eg-130` none (as each agent judged).
- B14: `eg-131` none; `eg-132` none; `eg-133` none; `eg-134` **fix the description** (names a publisher); `eg-135` none; `eg-136` none; `eg-137` ok; `eg-138` **replace** (a labelled plan; a photograph of the mastaba streets would serve); `eg-139` none; `eg-140` ok (as each agent judged).
- B15: `eg-141` none; `eg-142` none; `eg-143` none; `eg-144` none; `eg-145` none; `eg-146` ok (its description overstates "founder of the Eleventh Dynasty"); `eg-147` none; `eg-148` ok; `eg-149` **check the licence** (a 19th-century drawing tagged CC BY-SA 4.0); `eg-150` ok (as each agent judged).
- B16: `eg-151` none; `eg-152` none; `eg-153` none; `eg-154` none; `eg-155` none; `eg-156` none; `eg-157` none; `eg-158` none; `eg-159` none; `eg-160` ok (as each agent judged).
- B17: `eg-161` none; `eg-162` none; `eg-163` none; `eg-164` none; `eg-165` ok (check its "about 1900 BCE" against a page); `eg-166` none; `eg-167` none; `eg-168` ok; `eg-169` none; `eg-170` ok (as each agent judged).
- B18: `eg-171` ok (a LACMA ostracon of the text); `eg-172` ok (a Met boat model from the tomb); `eg-173` ok (one scene of the sarcophagus; a photograph of the whole would be better); `eg-174` none; `eg-175` none; `eg-176` ok; `eg-177` none (a photograph of the Lisht North pyramid, captioned as the pyramid, not the city); `eg-178` **fix the description** (a facsimile photographed in an exhibition, described as the British Museum's papyrus); `eg-179` none; `eg-180` ok (as each agent judged).
- B19: `eg-181` none; `eg-182` ok; `eg-183` ok (the usurped seated colossus in Berlin); `eg-184` ok; `eg-185` ok (a NASA view of the Faiyum and Lake Qarun); `eg-186` none (a photograph of Senusret II's pyramid would serve); `eg-187` none; `eg-188` ok (a sphinx head with the lined face); `eg-189` none; `eg-190` none on the card (the glossary's Newberry drawing is faint) (as each agent judged).
- B20: `eg-191` none; `eg-192` **check** (a 1964 view near Wadi Halfa that may not show the fort); `eg-193` none; `eg-194` **replace** (a reconstruction drawing); `eg-195` ok (its caption's "c. 1780 BCE" has no source); `eg-196` ok; `eg-197` **replace** (Kircher's fantasy engraving of the Labyrinth); `eg-198` none; `eg-199` ok (the Louvre torso E 27135 would serve better); `eg-200` none (as each agent judged).

## Glossary candidates

Terms a batch found it needed and did not write, for the owner. None from the first hundred.

## Ledger

Newest last. Each entry says what changed, what was refused and why, and which of the rules no checker can see
were read by eye: confusability with siblings, legend told as legend, the dig against the past, the spellings,
the myth register, and the protected lines.

### Batch 0 — tooling (2026-11-29)

Shipped `eg-audit.js`, `check-eg-spellings.js`, `ADDENDUM-eg.md`, this file and `docs/egypt-chronology.md`.
`greece-audit.js`, `cnh-audit.js` and `rm-audit.js` are untouched. The harness runs with `REFINE_PREFIX=eg-`
unchanged (`cfg.js`, `prep.js`, `precheck.js`, `batch.sh` and `apply.js` take the prefix as they are; `prep.js 1
100` wrote 100 card files and an index of all 1000 cards). **The protected-lines decision**: the person-date
thread covers `eg-` (136 individuals listed, 45 templated), so the first hundred's twelve individuals and
rulers are protected as China's were. Nothing on any card changed.

**The spellings baseline** (`check-eg-spellings.js`, 2026-11-29): 76 variants of the house forms; 1000 card(s) read, 45 with a variant; 89 hit(s) in all. Over `eg-001`–`eg-100`, 7 cards and 13 hits: "Tosorthros" (Manetho's form of Djoser) in `eg-092`'s and `eg-095`'s backgrounds, with "Mencheres" and "Imouthes" on `eg-095`; "Suphis" and "Soris" (Manetho's forms) in `eg-098`'s second phrasing and background and in `eg-099`'s background; "Snefru" and "Fayum" in titles not set in italics in the source lists of `eg-018`, `eg-096`, `eg-099` and `eg-100`. Eighteen `egypt` glossary entries carry a variant: some are legitimate and are left (`Sesostris` is Herodotus's legendary king; `Fayum_mummy_portraits` is the English name of the portraits), the rest are corrected when their cards' batches reach them.

### B1 — `eg-001`–`eg-010`, The Nile before the pharaohs: Kemet to the African humid period (2026-11-29)

All ten re-researched from scratch by five agents, two cards each, under `.claude/wh-refine/BRIEF.md`, the Egypt
addendum and the run's `AGENT.md` (which reached the first agents only mid-run: the lead had written it outside the
scratch directory; each was sent it and brought its notes into line); every quoted passage was matched against its
saved page by `precheck.js`, every draft went through `add-card.js --dry-run`, the audit and the spellings checker,
and every draft was read by eye before `batch.sh` applied it. All 96 cited URLs (61 distinct) answered 2xx; every
field of every card and glossary entry was compared with its draft after the apply and matched. **Pictures and
locators were not touched** (Wikimedia and Wikipedia answered 429). Six glossary entries were rewritten (`Kemet`,
`Nile`, `Flooding_of_the_Nile` — which gained the alias "inundation", the card's answer —, `Upper_and_Lower_Egypt`,
`Faiyum_Oasis`, `Kharga_Oasis`). **The old cards leaned on Breasted's 1905 *History* for figures he never gave or
that time has replaced, and dated places by other events**: `eg-004` dated the Two Lands by "Unification c. 3100
BCE", `eg-006` the Faiyum by its first settlers, `eg-010` the humid period by a span no page prints and a row naming
Mareotis.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-001` Kemet | 7 | 5 → 8 | Rewritten around the word: Kemet and Deshret (Ikram, Darnell), the name stretching to the whole country, Herodotus 2.12 and Plutarch's Chemia; Breasted's 1905 figures (26,000 km², 10–12 m of silt) and a Strabo line about Egypt's shape dropped |
| `eg-002` Nile | 9 | 6 → 9 | Basin 2,870,000 km² in 11 countries (Abdelmohsen 2024) for Lyons 1906; the glossary's unhedged 'longest river in the world' dropped; Herodotus 2.5's 'the river's gift' given as his own verdict on the priests' account |
| `eg-003` inundation | 8 | 5 → 8 | Breasted's unsourced flood heights replaced by those carved on Senusret I's jubilee kiosk at Karnak (Uphill); the season Akhet, flood-based tax and famine added; the nilometer left to eg-085; the glossary given the alias "inundation" |
| `eg-004` Two Lands | 7 | 6 → 7 | The line "Unification c. 3100 BCE" emptied (a concept; `undatable`); Breasted's two predynastic kingdoms given as a superseded modern view (Campagno), the doubled crowns, treasuries and titles from Servajean, Kuhlmann and Katary |
| `eg-005` Nile Delta | 8 | 5 → 8 | Herodotus 2.5's "the river's gift" for 2.17; the delta told as a place — the dried Pelusiac branch at Avaris, the 42% of Egyptians living on it, subsidence and erosion since the Aswan dam — rather than mainly as sediment budgets |
| `eg-006` Faiyum | 7 | 5 → 7 | The line emptied (it dated the depression by its first settlers, with "from" values); three phrasings that clashed with `eg-020`, `eg-185` and `eg-579` replaced; the unsourced 238 km² lake area dropped; the Middle Kingdom reclamation hedged as one view |
| `eg-007` Western Desert | 7 | 6 → 8 | Material belonging to siblings cut (the rainfall dispute and the dust to `eg-010`, Herodotus's salt ridge to `eg-009`); "much the larger desert" and Breasted's Nile-fed oases dropped; the oases' fossil groundwater, Strabo's "auases", rock art, the Abu Ballas depots and today's dunes added; Breasted cited from the 1905 first edition, not a renewed 1909 reprint |
| `eg-008` Eastern Desert | 7 | 5 → 8 | The Turin map (`eg-389`), Breasted's Isesi and Punt and an "earliest mining anywhere" aside dropped; the hard stones, the Gold of Coptos, bekhen stone, the boat rock art (its nomad makers hedged), galena from Gebel el-Zeit and Strabo's Coptos road added |
| `eg-009` Kharga Oasis | 6 | 5 → 6 | The Romans' Oasis Magna was Kharga and Dakhla together (Grimal [in French]), not Kharga alone, on the card and in its glossary; Herodotus's 'city of Oasis' as Kharga hedged as a modern reading; Breasted dropped; the Persian-army angle left to eg-563 |
| `eg-010` African humid period | 6 | 5 → 8 | One row, c. 14,500 – 5,000 BP (Peeters 2026), for an unsourced 15,000 – 5,500 BP and a row naming Mareotis; agrees with wh-151 and the glossary; the Faiyum date given with its winter-rain caveat; an unsourced closing claim dropped |

Read by eye. **Confusability**: material moved to its own card — the humid period's rainfall dispute and dust to
`eg-010` (out of `eg-007`), Herodotus's salt ridge to `eg-009`, the Turin map to `eg-389` and Hammamat to `eg-088`
(out of `eg-008`), the nilometer to `eg-085` (out of `eg-003`), the Cambyses story to `eg-563` (out of `eg-009`);
`eg-006`'s three phrasings clashed with `eg-020`, `eg-185` and `eg-579` and were replaced. **The dig against the past**:
`eg-001` is now about the word, not Breasted's survey figures. **Chronology**: only `eg-010` carries a line (the
palaeoclimate range, not the conventional chronology); its timeline was moved to the new span with `set-timeline.js`
(`-12550` to `-3050`). **Spellings**: no hit in the ten cards before or after. **Myth register**: Herodotus on the
Nile and the Delta confirmed for 2.5 ("the river's gift", his own verdict endorsing the priests' account, Godley's
Loeb 1920: `eg-002`, `eg-005`); `eg-003` cites 2.19 (the hundred days from the solstice), `eg-001` 2.12 (the black,
crumbling earth). New rows proposed: Plutarch's "Chemia" (*On Isis and Osiris* 33, `eg-001`); Herodotus's "city of
Oasis" as Kharga (a modern identification, `eg-009`). **Overlap**: `wh-151` (c. 14,500 – 5,000 BP) agrees with
`eg-010`. **For the owner**: `eg-004` carries a region locator on a concept card (left; locators paused); Herodotus's
own date (c. 430 BCE) is printed on none of the pages saved, so the cards name him without a year.

### B2 — `eg-011`–`eg-020`, The Nile before the pharaohs: the Sahara to Kom K and Kom W (2026-11-29)

Run as B1: five agents, two cards each; every draft prechecked, read by eye and spell-checked before `batch.sh`
applied it; all cited URLs answered 2xx; every field compared with its draft after the apply (the only
differences are four `undatable: false` that the store keeps as absent). Two style slips caught after the apply
(a phrasing opening "Twenty-two" on `eg-016`, "per cent" on `eg-019`) were fixed in the drafts and the two cards
re-applied; `check-style.js` is back to main's count. Eight glossary entries rewritten (`Sahara`, `Wadi_Kubbaniya`,
`Nazlet_Khater`, `Gebel_Ramlah`, `Bir_Kiseiba`, `El_Omari_culture`, `Merimde_Beni_Salama`, `Kom_K_and_Kom_W`). **The prehistoric cards' date lines were the batch's main fault: nine of the ten carried a range printed on
no page an agent could open** (taken, it seems, from Persée first pages or a book review that do not carry it), and
the lines are now each the range a saved page prints for the site itself, with whose it is: calibrated BCE, or
uncalibrated radiocarbon BP where that is all the excavators publish, never converted. **Four cards carried two to
four French sources** (`eg-013` three, `eg-017` three, `eg-019` four, `eg-020` two); each now has at most one.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-011` Sahara | 9 | 9 → 9 | The line, which dated another event (the humid period), emptied (`undatable`); the abandonment waves of 5300, 4500 and 3500 BCE, the 100 mm limit and the 8,000-year dry spell, all from Persée first pages that do not carry them, dropped; years out of the questions; the glossary's unsourced sentence replaced |
| `eg-012` Wadi Kubbaniya | 6 | 7 → 8 | The line's c. 20,000 – 12,000 BP, printed nowhere, is now c. 21,000 – 17,000 BP (Gambier [in French]) and the latest radiocarbon results, 13,553 – 13,100 BP uncalibrated (Banks 2015); fish at 96–99%, spawning catfish, toxic tubers and a face-down burial dropped as unverified |
| `eg-013` Nazlet Khater | 5 | 5 → 6 | Three French sources cut to one; the line's 40,000 – 35,000 BP, taken from a French book review, is now the excavators' radiocarbon means, c. 33,370 – 31,980 BP uncalibrated (Vermeersch 1997); the axe in the grave dropped; the 1984 Nature report, the burial's tooth-enamel date and a 2026 inner-ear study added |
| `eg-014` Gilf Kebir | 6 | 6 → 6 | The line dated by Riemer's phases (occupation c. 8500 – 3500 BCE, the Wadi Sora style c. 6500 – 4400, the herd paintings c. 4400 – 3500); the second French source and two sources about other places dropped for three chapters of the publisher's open Wadi Sura volume; the site count corrected to 402 engraved and 456 painted |
| `eg-015` Gebel Ramlah | 5 | 5 → 5 | The line's c. 4940 – 4455 BCE (on no page opened) is now the excavators' c. 4500 – 4300 BCE; "a basin" is a lone mountain with a Holocene lake; "30 people in 13 pits" is nine grave clusters holding 30; Sudanese mica, Sinai turquoise and the family-graves reading dropped |
| `eg-016` Bir Kiseiba | 5 | 5 → 6 | Rows of 9000 – 7600 and 8500 – 7800 BCE (on no page opened) now one, c. 8600 – 7800 BCE (Brass 2013); a whole-desert abandonment date kept off the line; "3–4 month camps" and "drink every other day" dropped; the critics of the early-cattle claim added |
| `eg-017` El Omari | 5 | 5 → 6 | Three French sources cut to one (Dachy, for the grain pits); the crops corrected to hulled barley and a free-threshing wheat, not emmer; the unsourced "23 km from Cairo" dropped; Dachy's other span 4800 – 4500 BCE told in prose beside the line's c. 4600 – 4400 |
| `eg-018` Faiyum A culture | 6 | 6 → 7 | The second French source dropped; the unsourced "1,000-year gap" removed; a phrasing naming "Faiyum" (part of the answer) and a date range rewritten; the A and B labels given as an excavator's modern sorting; Shirai and Madella added |
| `eg-019` Merimde Beni Salama | 6 | 6 → 6 | Four French sources cut to one; Met records for the grain and a sickle insert and the open Fayum volume added; the 60 kg grain jars and "pigs suited the Delta pastures" dropped; the radiocarbon ranges and the excavators' phases given as modern |
| `eg-020` Kom K and Kom W | 5 | 5 → 5 | Two French sources cut to none; "more than 165 pits" is 67 + 109; two-row barley removed; the settled-village against seasonal-camp debate added |

Read by eye. **A date belonging to another event**: `eg-011`'s line dated the humid period, not the Sahara (now
empty, `undatable`); `eg-016`'s draft carried "Abandoned c. 3000 BCE" from a page about the whole Western Desert —
the lead struck the row before the apply (the prose keeps it as the desert's). **Converted dates**: none; the
agents kept uncalibrated BP as printed (`eg-012`, `eg-013`). **Modern labels**: the Faiyum A and B groups, the
Qarunian, the Kubbaniyan and the excavators' Merimde phases are each named as modern sortings. **Confusability**:
`eg-017` and `eg-018` both use the Nubian R12 grain date in a Think-it-through answer (left; the agents after them
were told not to reuse it); `eg-020` owns the basket-lined pits and `eg-018` keeps them out of its questions.
**Spellings**: no hit. **Myth register**: no story told. **For the owner**: the Nazlet Khater skeleton's picture
description says "about 35,000 years old" (the tooth-enamel date on the card is about 38,000); `eg-012`'s second
row is three uncalibrated results from one site (WK26), labelled "Last camps"; `eg-016`'s 8600 – 7800 BCE is Brass's
calibration of the excavators' phase.

### B3 — `eg-021`–`eg-030`, The Nile before the pharaohs and Predynastic Egypt: barley to Naqada II (2026-11-29)

Run as B1 and B2: five agents, two cards each; every draft prechecked, read by eye and spell-checked before
`batch.sh` applied it; all cited URLs answered 2xx; every field compared with its draft after the apply. Ten glossary
entries rewritten (`Barley`, `Donkey`, `Afroasiatic_languages`, `Levantine_corridor`, `State_formation`,
`Predynastic_Period_of_Egypt`, `Badarian_culture`, `Naqada_expansion`, `Naqada_I`, `Naqada_II`). Two fixes after the
apply, re-applied: an author's given name on `eg-022` (Crossref and the saved page say "Lindsay", the draft "Lee") and
"fifth millennium" written as a numeral on `eg-027`. **The batch's one source, Stevenson's 2016 survey in the
*Journal of Archaeological Research*, carried most of the old Predynastic cards and no longer opens from here**
(Springer refused, no open copy): every claim that rested on it alone was re-sourced or dropped. **The old date lines
mixed systems** — culture names as labels, a 68% bound beside a median, a king's name as a label — and now each says
whose figure it is: the conventional Naqada I and II ranges (printed, as the Oxford History's, by the Ministry of
Tourism and Antiquities' page, which does not name it), or Dee and colleagues' 2013 radiocarbon model.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-021` barley | 9 | 9 → 9 | A phrasing that was `eg-843`'s clue and one carrying a millennium replaced; the line's "c. 8000 BCE" (on no page) and its "In Egypt" label off — now one row, "Domesticated c. 10,000 BP" (Guo and others 2025); Herodotus 2.36 left to `eg-873`; the Desert Fayum volume and a Met record added |
| `eg-022` donkey | 9 | 9 → 9 | A year out of a question and the Harkhuf phrasing (`eg-133`'s clue) out; the Abydos donkeys from Wang and others 2020 without the counts no page gave; the line "Domesticated c. 7000 – 5000 BP" (Zhu and others 2025); an author's name corrected to Crossref's ("Lindsay E. Babcock") after the apply |
| `eg-023` Afroasiatic languages | 7 | 7 → 7 | Stevenson 2016 (would not open) and its archaeology sentence dropped, Hodgson 2014 added; the homeland told as two named views; the genomic "Middle East" result credited to its study, which sampled no Egyptian or Chadic speakers; the Egyptian–Chadic word link added |
| `eg-024` Levantine corridor | 6 | 7 → 8 | "Oldest sapiens outside Africa" softened to "among the earliest"; a range printed nowhere (c. 6000 – 5000 BCE) is now "c. 6000 BCE" (Linseele 2014); labels naming places and a culture removed; Shriner and Keita's reply and Morez 2025 added |
| `eg-025` state formation | 6 | 6 → 7 | Everything cited to Stevenson 2016 re-sourced or dropped; the line no longer names Aha or mixes a 68% bound with a median — "Began c. 3800 – 3667 BCE", "Completed c. 3111 – 3045 BCE" from Dee and colleagues' model, named in prose; phrasings off `eg-052`'s and `eg-058`'s clues |
| `eg-026` Predynastic period | 7 | 7 → 7 | Culture names off the labels; the line "Began c. 4407 – 4308", "Ended c. 3111 – 3045 BCE" (Dee and colleagues, 68%), the timeline moved to match; claims cited only to Stevenson 2016 dropped |
| `eg-027` Badarian culture | 6 | 6 → 7 | Brunton and Caton-Thompson 1928 dropped (a user upload of a book still in copyright) with the claims resting only on it; settled farming told as doubted (2 of 64 cereal specimens secure, Wengrow 2014) and Mahgar Dendera as a seasonal camp; each date range credited |
| `eg-028` Naqada expansion | 6 | 6 → 6 | All six sources new; the line from Stevenson 2015's table of Dee's model (3450 – 3325 BCE); "ten new cemeteries", "to the Second Cataract" and the Tell el-Farkha donkeys dropped; the migration against assimilation debate, Kom el-Khilgan and Lower Nubia added |
| `eg-029` Naqada I | 6 | 6 → 9 | Stevenson 2016's Hierakonpolis complex, sizes and Aswan villages dropped; the line one row, c. 4000 – 3500 BCE (the Ministry of Antiquities' page, the conventional figures), the radiocarbon start near 3800 BCE in prose, credited to Wengrow 2014 |
| `eg-030` Naqada II | 6 | 6 → 10 | Two citations that did not support their claims removed (Jones 2014 on resin and linen; a 2025 Old Kingdom genome paper) and the Stevenson 2016 claims; the "Naqada IIC–D" row off; the line c. 3500 – 3200 BCE, the 3450 – 3325 radiocarbon range in prose, credited |

Read by eye. **Confusability**: `eg-021` and `eg-022` gave up phrasings that were other cards' clues (`eg-843`
zythos, `eg-873` emmer, `eg-133` Yam); `eg-025` and `eg-026` keep off `eg-027`, `eg-028`, `eg-052` and `eg-058`.
**Modern labels**: "Predynastic", the Badarian (from el-Badari), the Amratian and Gerzean (older names of Naqada I and
II) and the Naqada phases are named as modern. **Myth register**: Menes confirmed in Herodotus 2.99 (Godley's Loeb):
the priests say Min was the first king and walled Memphis off from the river (`eg-025`, told in Herodotus's voice);
the unification as one conquest given as the older reading on `eg-025` and `eg-026`. **Chronology**: the provisional
Naqada I and II rows of `docs/egypt-chronology.md` are confirmed from the ministry's page; the Badarian's c. 4400 –
4000 BCE from Köhler 2011 (after Hendrickx); `eg-026`'s timeline moved to its new line (`-4407` to `-3045`); `eg-025`
is a concept and takes none. **Spellings**: no hit. **For the owner**: the ministry's page dates Naqada III c. 3500 –
3100 BCE, overlapping its own Naqada II — not used; `eg-024`'s rows date events in the corridor at other sites
(Skhul, the Early Ahmarian), as a corridor card must.

### B4 — `eg-031`–`eg-040`, Predynastic Egypt: Naqada III to Buto (2026-11-29)

Run as the first three batches: five agents, two cards each; every draft prechecked, read by eye and spell-checked
before `batch.sh` applied it; all cited URLs answered 2xx; every field compared with its draft after the apply. The
lead rewrote one phrasing before the apply (`eg-031`'s "the closing phase of the Naqada pottery sequence" gave part
of the answer away) and set one Radiocarbon paper's year to Crossref's after it (`eg-039`). Seven glossary entries
rewritten (`Naqada_III`, `Contracted_burial`, `Predynastic_figurines`, `Tomb_100`, `Naqada`, `Cemetery_U`, `Buto`). **The old Predynastic sites were dated by other things**: Naqada by the Badarian's start,
Tomb 100 by a range on no page, Buto by a culture, Naqada III by a tomb and a king's accession; four lines are now
empty for want of a page that dates the site or tomb itself, the prose carrying the radiocarbon model's phase
boundaries with whose they are.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-031` Naqada III | 6 | 7 → 7 | The line, which dated Tomb U-j and Aha's accession rather than the phase, is one row, c. 3200 – 3000 BCE (the conventional figure, printed by the Cleveland Museum); the newer start near 3350 BCE in prose (Campagno); the U-j, Tell es-Sakan and Tell el-Farkha material left to their cards; the phase given as a modern pottery scheme running into the Second Dynasty; a phrasing naming "Naqada" rewritten by the lead |
| `eg-032` contracted burial | 7 | 8 → 7 | The line (a "from" value, place labels and other sites' dates) emptied, `undatable`; Breasted replaced by what Petrie and Quibell's 1896 report records; the looser Delta graves and Old Kingdom contracted burials at Ballas added |
| `eg-033` black-topped pottery | 6 | 6 → 7 | The claim about Cemetery U dropped (no source supports it); Petrie cited only for what he records (the class letter B, the pot marks), not for his firing theory; the Hierakonpolis workshops and a Cleveland record added; the line's dates credited to the Oriental Institute catalogue, "Gone by" relabelled "Ended" |
| `eg-034` Predynastic figurines | 6 | 6 → 8 | "Human figures are rare but show both sexes" (not in its source) replaced by Friedman and colleagues' count of about 250 clay figures, 16 decorated; the gold statues placed in a village treasure, not the Tell el-Farkha shrine; the fertility-magic against dancers readings added |
| `eg-035` Gebelein predynastic mummies | 6 | 6 → 6 | The tattooed pair's "c. 3350 – 3020 BCE", printed nowhere, is now 3351 – 3017 cal BCE (95.4%, Friedman and others 2018); rows relabelled; the seventh body's doubtful provenance added; "Naqada I" and "Predynastic" flagged as modern; a phrasing carrying years rewritten |
| `eg-036` Hierakonpolis | 7 | 7 → 7 | The "Population c. 5,000 – 10,000" row (no page gives it) and a brewery output on which two pages disagree dropped; Breasted cited only for the judges' title he records; a phrasing giving the translation "falcon city" rewritten; the town's later move to Elkab added |
| `eg-037` Tomb 100 | 6 | 7 → 8 | The line "Built c. 3500 – 3300 BCE" (on no page) and the chamber-size row dropped; the line empty, Dee and colleagues' start of Naqada IIC (3498 – 3413 BCE, 68%) in prose; Friedman 2008 added for the tomb's size, place and royal reading |
| `eg-038` Naqada | 7 | 7 → 8 | The line "Founding c. 4400 BCE", really the Badarian's start, emptied, Dee's start of the Naqada period in prose; Set written Seth; the Neithhotep tomb sourced from de Morgan 1897 [in French] |
| `eg-039` Cemetery U | 6 | 6 → 6 | Three phrasings that repeated `eg-031`, `eg-046` and `eg-053` rewritten around the cemetery itself; the tombs "probably" royal; the U-j row off; the line c. 3700 – 3050 BCE credited to the German excavators; a Radiocarbon paper's year set to Crossref's (1997) after the apply |
| `eg-040` Buto | 7 | 8 → 7 | The line "Founding … Buto-Maadi culture" emptied (no page dates Buto's oldest level); the Uruk-style clay cones no longer proof of Mesopotamian contact (Hartung 2003: similar cones at Helwan and Abydos); the unsourced Nekhbet pairing dropped |

Read by eye. **Confusability**: `eg-039`'s three phrasings, which repeated `eg-031`, `eg-046` and `eg-053`, were
rewritten around Cemetery U itself; `eg-037` keeps the smiting figure (the Narmer Palette's forerunner) and `eg-050`
does not use it. **The dig against the past**: Petrie's firing theory (`eg-033`), the "foreign race" reading of the
contracted burials (`eg-032`, given as a 19th-century mistake) and the Uruk cones as proof of contact (`eg-040`) are
each told as what they were. **Modern labels**: the Semainean, Amratian and Gerzean, the Naqada phases and "Dynasty 0"
named as modern. **Myth register**: Buto against Hierakonpolis as the capitals of two predynastic kingdoms told as
later tradition and an old scholarly reading (`eg-040`). **Chronology**: the provisional Naqada III row confirmed from
the Cleveland Museum's record (`eg-031`, the timeline moved to `-3200` – `-3000`). **Spellings**: no hit. **For the
owner**: `eg-033`'s two rows are the Oriental Institute catalogue's own dating (its end of the ware at c. 3200 – 3100
BCE against the convention's end of Naqada II at c. 3200); `check-citations.js` reads a duplicated author in Crossref's
record of Ejsmond and others as a mismatch on `eg-035` (a false positive).

### B5 — `eg-041`–`eg-050`, Predynastic Egypt: Maadi to the Narmer Palette (2026-11-29)

Run as the earlier batches: five agents, two cards each; every draft prechecked, read by eye and spell-checked
before `batch.sh` applied it; all cited URLs answered 2xx; every field compared with its draft after the apply. The
lead rewrote one phrasing before the apply (`eg-049`'s "while ordinary palettes shrank back" gave the answer's word
away). Eight glossary entries rewritten (`Maadi`, `Tell_es-Sakan`, `Gebel_el-Arak_Knife`, `Faience`, `Tomb_U-j`,
`Year_label`, `Scorpion_Macehead`, `Cosmetic_palette`); the entries for the ripple-flaked knife and the Narmer Palette agreed and were left. **The
objects were dated by guesses**: `eg-047`, `eg-048` and `eg-049` carried ranges on no page; each line now carries the
holding museum's or a catalogue's own date with whose it is, or is empty where none dates the object (`eg-048`).
**Figures were wrong**: the Gebel el-Arak handle's length was the whole knife's, Tell es-Sakan had one serekh not two,
the year labels' count included another tomb's tags.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-041` Maadi | 6 | 6 → 7 | Stevenson 2016 dropped, Hartung 2013 and Campagno added; the line's 3900 – 3400 BCE given as a match against the Upper Egyptian phases, with Hartung's radiocarbon c. 3700 – 3500 BCE as a second row; the underground rooms given three readings (traders' homes, immigrants' homes or stores) |
| `eg-042` Tell es-Sakan | 5 | 5 → 6 | Stevenson and an OpenEdition source that refuses bots dropped for the 2001 excavation report [in French]; "Ka and Narmer serekhs" corrected to one apparent Narmer serekh; the area 5 – 9 ha and the last wall 3.8 m, not 3.5 |
| `eg-043` Gebel el-Arak Knife | 6 | 8 → 8 | The 25.5 cm "handle" is the Louvre's height for the whole knife — the handle is 9.5 × 4.2 cm (Czichon and Sievertsen 1993); Capart 1919, a second French source, dropped with its "Gilgamesh"; Petrie cited only for his "dynastic race" reading, told as abandoned; the line the Louvre's stylistic c. 3600 – 3200 BCE |
| `eg-044` ripple-flaked knife | 6 | 6 → 7 | The dates, given as the conventional chronology, credited to the Oriental Institute catalogue (c. 3400 – 3100 BCE), with the Met's 3650 – 3100 BCE for one knife in prose; "found in every region", Azor's "late 4th millennium" and the fishtail-knife sentence dropped |
| `eg-045` faience | 7 | 7 → 8 | Most of the old card came from Lucas, Petrie and Quibell: Petrie's doorway, the Main Deposit maces and Lucas's binder guess dropped; the name tjehenet, the three glazing methods and Djoser's moulded tiles added; "Predynastic" flagged as modern; the glossary's unmarked first sentence fixed |
| `eg-046` Tomb U-j | 6 | 6 → 6 | Dee 2013 replaced by Campagno; the line's combined "c. 3300 – 3150" split into the excavator's radiocarbon c. 3200 – 3150 BCE and Wengrow's c. 3300 BCE; "700 imported jars" now a disputed 450 – 700; "Scorpion" hedged as the excavator's reading |
| `eg-047` year label | 6 | 6 → 6 | The line's c. 3100 – 2870 BCE (no source) now c. 3085 – 2867 BCE (Piquette 2018); the old count of 427 labels, which wrongly took in the Tomb U-j tags, dropped; Den's accession given as Dee's model, 2928 – 2911 BCE (68%) |
| `eg-048` Scorpion Macehead | 6 | 6 → 7 | The line's c. 3200 – 3100 BCE (no source; no page opened dates the object) emptied; Quibell 1900 and Heagy 2020 lead; phrasings no longer say "scorpion" or "mace"; Scorpion I hedged |
| `eg-049` ceremonial palette | 7 | 7 → 8 | The line's 3300 (on no page) off: now "Made c. 3200 – 3100 BCE", the Met's date for one palette, given in prose as a museum's date for examples; Stevenson 2016 and Morris 2013 (would not open) dropped; a phrasing that said "palettes" rewritten by the lead; the glossary's third source replaced |
| `eg-050` Narmer Palette | 7 | 7 → 8 | The line two rows, "Dated c. 3150 BCE" (Anđelković) and "Also dated c. 3000 BCE" (O'Connor), both in *Before the Pyramids*; phrasings no longer name Narmer; the palette told both ways, attributed — a record of victory and unification, or a symbolic, repeated royal ceremony |

Read by eye. **Myth register**: the Narmer Palette row confirmed as told — the conquest reading and the ritual reading,
each attributed (`eg-050`, O'Connor and Anđelković); the Scorpion Kings hedged (Scorpion I as the excavator's reading of
Tomb U-j's tags, `eg-046`, `eg-048`); the "Dynastic Race" row confirmed on `eg-043` (Petrie's reading of the knife,
abandoned for trade and local imitation). **The dig against the past**: `eg-043`'s purchase from a dealer kept to one
clause. **Confusability**: `eg-049` and `eg-050` keep apart (the palettes' class against the one palette; the serpopards
and the headless enemies are `eg-050`'s). **Spellings**: no hit. **For the owner**: `eg-043`'s and `eg-049`'s lines are
museum dates for the objects, not the conventional chronology; `eg-045` stays undated (a material in use for three
millennia).

### B6 — `eg-051`–`eg-060`, Predynastic and Early Dynastic Egypt: Narmer to Den (2026-11-29)

Run as the earlier batches: five agents, two cards each; every draft prechecked, read by eye and spell-checked
before `batch.sh` applied it; all cited URLs answered 2xx; every field compared with its draft after the apply. Five
of the ten are protected (`eg-051`, `052`, `058`, `059`, `060`): none of their patches carried a date line, and their
`answerDate`, `undatable` and `timeline` were diffed against the snapshot after the apply (unchanged). The lead
rewrote one phrasing before the apply (`eg-057`'s Manetho phrasing repeated `eg-052`'s) and one word in `eg-054`'s.
Eight glossary entries rewritten (`Menes`, `Dynasty_0`, `Turin_King_List`, `Aegyptiaca`,
`Early_Dynastic_Period_of_Egypt`, `First_Dynasty_of_Egypt`, `Djer`, `Den_(pharaoh)`). **Waddell's 1940 Loeb Manetho
carried five of the old cards; no agent could show its copyright lapsed** (the renewal database answered with a
CAPTCHA), so every Manetho citation is now Cory's *Ancient Fragments* (1876). **Two Petrie scans came from the
Digital Library of India**; both replaced by other copies.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-051` Narmer | 7 | 7 → 8 | Protected line kept. The Gebel Tjauti and Wadi el-Gash claim (on no cited page), Ryholt (not open) and a ministry page dropped; the Oriental Institute's Narmer sealing, Anđelković (the two Abydos seal lists; "Dynasty 0" a modern label) and Dreyer added; the tomb no longer called brick-lined; Narmer as Menes told only as a museum's identification beside the Aha view |
| `eg-052` Menes | 7 | 7 → 8 | Protected (empty) line kept. Waddell's Manetho dropped, and with it the "foreign expedition"; Manetho and Diodorus read in Cory (1876), which adds Diodorus's Uchoreus as Memphis's founder; Herodotus, Manetho and Diodorus each in their own voice, the archaeology apart |
| `eg-053` Dynasty 0 | 6 | 6 → 7 | A Petrie scan from the Digital Library of India replaced by the Cornell copy on archive.org; "known chiefly through later tradition" corrected — no king list names these kings, known from their own tombs and serekhs; the label said to be modern; the line, which named men, now "Dated c. 3200 – 3050 BCE" (Campagno) and "Ended c. 3111 – 3045 BCE" (Dee's model); the glossary's Iry-Hor serekh removed |
| `eg-054` Turin King List | 6 | 6 → 6 | Waddell's Manetho replaced by the Museo Egizio's object record; the "Reached Turin" row and an unsourced c. 1300 – 1200 replaced by the museum's date for the papyrus, c. 1279 – 1213 BCE, the prose saying the list was copied then or later |
| `eg-055` Aegyptiaca | 6 | 6 → 7 | Both Waddell citations dropped (the Loeb's renewal could not be checked: the Stanford database showed only a CAPTCHA); Manetho read in Cory; an unsourced Africanus–Eusebius comparison dropped; the line "Written c. 282 – 246 BCE" (the Museo Egizio) and "Also dated c. 255 – 240 BCE" (Moyer) |
| `eg-056` Early Dynastic Period of Egypt | 7 | 7 → 8 | The line moved from c. 3100 – 2686 (a ministry page) to the conventional c. 3000 – 2686 BCE, as the Art Institute of Chicago prints Shaw's table; Waddell replaced by Cory; a phrasing carrying a year rewritten; the timeline moved to match |
| `eg-057` 1st Dynasty of Egypt | 7 | 7 → 7 | The line, which named men and carried a "Traditional c. 3100 – 2900" on no page, now the conventional c. 3000 – 2890 BCE and Dee's first and last accessions; Waddell replaced by Cory; the dynasty given as a modern count; "338 graves" corrected to "at least 318"; a phrasing that repeated `eg-052`'s Manetho clue rewritten by the lead |
| `eg-058` Hor-Aha | 6 | 6 → 6 | Protected line kept. A Petrie scan from the Digital Library of India and Waddell's Manetho removed; the Neithhotep claim (no open source) and the excavator's Aha-as-Menes equation dropped |
| `eg-059` Djer | 6 | 6 → 8 | Protected line kept. Djer's tomb as the tomb of Osiris told as later Egyptians' belief, from the Middle Kingdom (Zinn 2020), the Osiris bed a Thirteenth Dynasty work — not "New Kingdom" and "26th Dynasty" (Petrie's opinion); the killing of the retainers resting on Campbell 2026 (18 of 46 skulls injured near death); Cory for Waddell; a Digital Library of India scan replaced |
| `eg-060` Den | 6 | 6 → 8 | Protected line kept. "Red granite", "most costly" and the east stair (on no page) dropped; the first known nswt-bity title and double crown, the Palermo Stone's at least 16 years, the second Sed festival and a 2023 radiocarbon model beside Dee's added; the Sinai reliefs placed at Wadi el-Humur |

Read by eye. **Myth register**: Menes confirmed and widened — Herodotus 2.99 (Min, the dam, Memphis), Manetho in Cory
(Menes the Thinite, the hippopotamus) and a version the provisional row lacked, Diodorus's Uchoreus as the founder of
Memphis (`eg-052`); the gods and spirits before Menes in the Turin list (`eg-054`, `eg-055`); Osiris at Abydos confirmed
for the Middle Kingdom, the Osiris bed Thirteenth Dynasty (`eg-059`, Zinn 2020). **Manetho's date**: Moyer puts the
*Aegyptiaca* c. 255 – 240 BCE and the Museo Egizio c. 282 – 246 BCE; the register's "c. 280 BCE" is kept as the
common round figure and the card carries both rows. **Modern labels**: "Dynasty 0", the First Dynasty as Manetho's
count, "Thinite" and "Protodynastic" named as such. **Chronology**: the provisional Early Dynastic and First Dynasty
rows confirmed (`eg-056` from the Art Institute of Chicago, which prints Shaw's table; `eg-057` from a magazine timeline
that names Shaw — a weak page, noted); `eg-056`'s timeline moved to `-3000` – `-2686`. **Confusability**: `eg-051`,
`eg-058` and `eg-059` each own a different Abydos angle; the Sinai reliefs are split (`eg-059` Djer, `eg-060` Den).
**Spellings**: no hit. **Protected rows, for the owner**: `eg-051`'s "Aha succeeds" names a man and dates Narmer by his
successor's accession; `eg-060`'s Dee range is earlier in a 2023 model (Quiles and Tristant: 3011 – 2921 BCE at 1σ),
given in prose; `eg-058`'s, `eg-059`'s and `eg-060`'s "Accession" rows read Dee's 68% ranges as stated.

### B7 — `eg-061`–`eg-070`, Early Dynastic Egypt: Merneith to Inebu-hedj (2026-11-29)

Run as the earlier batches: five agents, two cards each; every draft prechecked, read by eye and spell-checked
before `batch.sh` applied it; all cited URLs answered 2xx; every field compared with its draft after the apply.
Three of the ten are protected (`eg-061`, `062`, `068`): no date line in their patches, their lines diffed against the
snapshot after the apply (unchanged). The lead struck one row before the apply (`eg-069`'s monastery of the 4th to 7th
centuries CE, a later use of the enclosure, not its date). Six glossary entries rewritten (`Merneith`,
`Umm_El_Qa'ab`, `Mastaba`, `Saqqara`, `Second_Dynasty_of_Egypt`, `Seth-Peribsen`); the rest agreed and were left. **The batch's fault was the dynasty's span reused as a thing's date**:
Saqqara, Inebu-hedj, retainer sacrifice and the Second Dynasty all carried a First or Second Dynasty table row as their
own; each line now dates the thing from a page that dates it, or is empty.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-061` Merneith | 6 | 6 → 7 | Protected line kept. The old card and glossary called c. 2950 BCE "the conventional chronology": it is the Oriental Institute catalogue's own date (its First Dynasty 3100 – 2890), and both now say so; the name's translation out of the questions; Den's seal listing her as king's mother, and Qaa's omitting her, added |
| `eg-062` Djet | 6 | 6 → 8 | Protected line kept. The radiocarbon years out of the questions; the stela's 2.5 m height attributed as Vanhulle's estimate; "his wife Merneith" (on no page) dropped; the Den seal list, the ivory of the Servants of the Royal Beard and the Giza sealings added |
| `eg-063` Umm el-Qa'ab | 6 | 6 → 7 | A phrasing that gave the translation "mother of pots" rewritten, with the other two; "90 km north of Luxor" (no source) dropped; the name explained by the offering pottery at Djer's tomb, honoured as Osiris's from at least the Middle Kingdom (Budka 2026); Djer's graves moved to `eg-064`; the line c. 3900 – 2700 BCE, the German project's figure |
| `eg-064` retainer sacrifice | 6 | 6 → 8 | The line "In Egypt c. 3100 – 2890 BCE" (a state as label, years on no page) replaced by Dee's accession ranges for the first and last kings who practised it; every count attributed to the source that gives it; the 129/37 stelae figure and "buried alive" dropped |
| `eg-065` mastaba | 7 | 7 → 8 | The empty line now "Earliest c. 3200 – 3100 BCE", Ciałowicz's date for the Tell el-Farkha tomb he calls the oldest known mastaba; Breasted gone; the Neithhotep claim and "the main source for daily life" dropped; small mastabas at Tarkhan, the royal mastabas of Shepseskaf and Raneferef and Middle Kingdom examples added |
| `eg-066` Saqqara | 7 | 7 → 8 | The line "Elite mastabas c. 3100 – 2890 BCE" — the First Dynasty's span reused — emptied (no page dates the first burial); the glossary's First and Second Dynasty kings buried at Saqqara corrected (officials only until the Second); aliases Sakkara and Saqqarah added |
| `eg-067` 2nd Dynasty of Egypt | 6 | 6 → 7 | The line, which used the Oriental Institute's end year 2685, now the conventional c. 2890 – 2686 BCE (Muhs 2016, who prints Shaw's table) and Wilkinson's c. 2800 – 2670 BCE; Waddell replaced by Cory; Manetho's stories told as his list's; the middle-dynasty civil war called speculative; two phrasings on Peribsen and Khasekhem replaced |
| `eg-068` Peribsen | 5 | 5 → 7 | Protected line kept. The "Seth rebellion" now one modern reading beside a Horus–Seth balance reading; the stelae's placing corrected; Sekhemib-Peribsen added; the glossary redrafted |
| `eg-069` Shunet el-Zebib | 5 | 5 → 6 | Engel 2008 replaces Petrie for the tomb (an unsourced 68 m length gone); Bestock 2008 and abydos.org added; the area, the height and a "from" value off the line, now "Built c. 2700 – 2680 BCE" and "Reused c. 1070 BCE" (ARCE) — the lead struck a third row, a monastery's centuries, a later use; "Second Dynasty" flagged as a later label |
| `eg-070` Inebu-hedj | 6 | 6 → 7 | Waddell replaced by Cory and five ancient sources cut to two (Herodotus, Manetho); a phrasing that gave "White Walls" away rewritten; "Founding c. 3100 – 2890", a First Dynasty table row, now "Capital c. 3100 – 2100 BCE" (Lopes 2016's round figures, named in prose); Tallet and Laisney (Iry-Hor), Lopes and Bunbury added |

Read by eye. **Myth register**: Menes founding Memphis told on `eg-070` in Herodotus's and Manetho's voices (via Cory),
with the White Wall as Herodotus's fortified quarter of Persian times; Osiris at Abydos confirmed on `eg-063` (Budka
2026: the pottery heaps behind the site's Arabic name); Peribsen's Seth name as one modern reading among others
(`eg-068`, `eg-067`). **Confusability**: `eg-061` and `eg-051` both use an Abydos seal list (different kings, different
clue); `eg-063` gave up Djer's graves to `eg-064`. **For the owner**: `eg-064`'s two rows are the first and last
practising kings' accessions (Dee's model), labelled "Accession, first" and "Accession, last" — the practice bracketed
by reigns, since no page dates it otherwise; `eg-068`'s protected "before c. 2700" rests on one project page's dates for
Khasekhemwy; `check-citations.js` reads Crossref's misspelling "Trinidade" as a mismatch for Maria Helena Trindade Lopes
on `eg-070` (the card keeps her name).

### B8 — `eg-071`–`eg-080`, Early Dynastic Egypt: Sema-tawy to stone vessels (2026-11-29)

Run as the earlier batches: five agents, two cards each; every draft prechecked, read by eye and spell-checked before
`batch.sh` applied it; all cited URLs answered 2xx; every field compared with its draft after the apply (re-checked
after the session restarted, before this commit). Ten glossary entries rewritten (`Sema-tawy`,
`Ancient_Egyptian_royal_titulary`, `Serekh`, `Horus_name`, `Pschent`, `Sed_festival`, `Following_of_Horus`,
`Jar_sealing`, `Nome_(Egypt)`, `Ancient_Egyptian_stone_vessels`). **The batch's fault, again, was the dynasty's span as
a thing's date**: "In the annals c. 3100 – 2685" (`eg-077`, `eg-079`), "Height of craft c. 3200 – 2685" (`eg-080`),
"Seth on top c. 2890 – 2685" (`eg-073`). **Two agents repeated it in their drafts** — `eg-075` and `eg-076` dated the
crown and the festival "Attested c. 3000 – 2890 BCE", the First Dynasty's conventional span, because Den's label falls in
it — and the lead emptied both lines rather than ship a dynasty as a date. The lead also rewrote one phrasing (`eg-074`'s
Mentuhotep II clue, which `eg-071` uses) and relabelled one row (`eg-072`).

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-071` Sema-tawy | 6 | 6 → 7 | Erman, Breasted's *History* and O'Connor out, four UCLA Encyclopedia entries in; "the earliest annals" now the Palermo Stone, compiled in the Fifth Dynasty; the two treasuries and granaries (Erman's view, and `eg-004`'s clue) dropped; "every king re-enacted the founding" hedged; the line empty (no page dates the motif's first appearance) |
| `eg-072` royal titulary | 6 | 6 → 7 | "Five titles from the Fifth Dynasty" corrected: the Son of Ra name goes back to Djedefre by tradition, the standard form came under Pepi I; the line one row, the museum catalogue's c. 2950 BCE for the Den label that first shows the second title (relabelled "Title added" by the lead); Breasted's recorded Isesi titulary added |
| `eg-073` serekh | 6 | 6 → 8 | The "Seth on top" row with a dynasty range gone; the line "First attested c. 3200 – 3050 BCE" (Campagno, citing the Oxford History) and "Late amulets 525 – 30 BCE" (a Met record); Breasted's conclusions dropped; the Narmer-in-the-Levant and Peribsen phrasings, which were `eg-051`'s and `eg-068`'s, replaced; Merneith's Neith-topped serekhs hedged |
| `eg-074` Horus name | 6 | 6 → 8 | Breasted's and Petrie and Griffith's king-list identifications (conclusions, not records) and the unsourced "always stood first" dropped; what the early names meant and how kings changed them added (Leprohon), Khasekhemwy's change as one modern reading; a phrasing that shared `eg-071`'s Mentuhotep II clue rewritten by the lead |
| `eg-075` Pschent | 7 | 7 → 9 | The line, "Worn by Den" and a "Rosetta decree 196 BCE" row, emptied: the agent's replacement was the First Dynasty's whole span, a dynasty used as a date, and the lead struck it; the Egyptian name sekhemty added; Budge's opinions dropped; no phrasing uses the two crowns worn together (`eg-004`'s clue) |
| `eg-076` Sed festival | 7 | 7 → 9 | The line emptied for the same reason (the First Dynasty's span reused); Breasted's conclusions (the 30-year count, Ramesses II's nine jubilees) and Petrie's calendar theory dropped; the "festival of the tail", the double pavilion and the jubilee robe added |
| `eg-077` Following of Horus | 5 | 5 → 7 | The line "In the annals c. 3100 – 2685", a dynasty range, emptied; Muhs's reading of the Palermo Stone replaces "every other year for 15 years"; the link to taxes framed as a debate; the legendary Followers of Horus given their own sentences in the Turin list's and Manetho's voices |
| `eg-078` jar sealing | 6 | 6 → 6 | The line now "Earliest c. 3320 BCE" (Tomb U-j's seal impressions) and "Legible from c. 3200 BCE" (Iry-Hor), both printed by MacArthur; the "wooden seal", a "royal wine jar" and Breasted's "revenue diverted to feed the dead king" dropped |
| `eg-079` nome | 7 | 7 → 9 | The line "In the annals c. 3100 – 2890", a dynasty range, emptied; Erman's and Breasted's conclusions gone; the count now 22 Upper and 20 Lower Egyptian nomes (Butzer); "nome" given as the Greek nomos, first a pasture |
| `eg-080` Egyptian stone vessels | 6 | 6 → 7 | "Height of craft" replaced by "Early example c. 4000 – 3800 BCE", printed for one Naqada I basalt jar; Petrie's 10,000 – 20,000 corrected to fragments of vases, not whole vessels; the translucent diorite bowls dropped; when the craft peaked given as a debate |

Read by eye. **Myth register**: the gods, spirits and Followers of Horus before the kings confirmed and split (`eg-077`):
the royal progress of the early annals in Muhs's reading, the predynastic spirits in the Turin list's (13,420 years and
more, as Meyer 1904 reads it) and Manetho's voices; Peribsen's Seth serekh kept to `eg-068`, `eg-073` telling
Khasekhemwy's Horus-and-Seth seals instead. **Modern labels**: "nome" as Greek, the Naqada phases and the dynasties named
as modern. **Confusability**: `eg-071`, `eg-072`, `eg-073` and `eg-074` share the royal names; each now has its own clues
(the throne emblem; the five-part titulary; the palace-front frame; the name inside it), and the audit's two 43% leads
(`eg-071` with `eg-077`, `eg-072` with `eg-071`) were read and kept. **Spellings**: no hit. **For the owner**: `eg-072`'s
one row is a museum's date for the Den label; `eg-073`'s second row dates late amulets, not the serekh's first use; the
Den-label picture on `eg-076` names a British Museum number in its description.

### B9 — `eg-081`–`eg-090`, Early Dynastic Egypt: Tell el-Farkha to Gisr el-Mudir (2026-11-29 to 2026-12-03)

Five agents, two cards each. **The account's weekly usage limit stopped three of them mid-draft on 2026-11-29**
(`eg-083`–`084`, `085`–`086`, `089`–`090`); each was resumed from its saved state when the limit reset on 2026-12-03 and
finished its own drafts, re-running precheck. Every draft was read by eye and spell-checked before `batch.sh` applied
it; all cited URLs answered 2xx. **The apply stopped on `eg-087`'s glossary** (a source no marker pointed at — the
footnote check the lead runs counted the markers but not the unused sources); the lead dropped the source, renumbered
the markers and applied `eg-087`–`090` alone; every field was then compared with its draft. Ten glossary entries
rewritten (`Tell_el-Farkha`, `Palermo_Stone`, `Cattle_count`, `Epagomenal_days`, `Nilometer`, `Reed_boat`,
`Abydos_boats`, `Wadi_Hammamat`, `Wadi_Maghareh`, `Gisr_el-Mudir`). **The lead emptied three lines whose drafts still
dated the thing by a dynasty or a kingdom** (`eg-083` the Second Dynasty's span, `eg-089` the Old and Middle Kingdoms',
`eg-090` the Old Kingdom's start), as on `eg-075` and `eg-076`. **One kept**: `eg-082`'s "Carved c. 2494 – 2345 BCE" is
the Fifth Dynasty's conventional span, because the scholarship dates the carving of the annals to that dynasty and no
closer — the stone's own making, where the struck lines had only an attestation that fell inside a dynasty.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-081` Tell el-Farkha | 5 | 5 → 6 | The old card leaned on one edited volume and Petrie cited for an opinion; now the excavator's 2010 and 2011 work, Hendrickx, Stevenson and Tristant and Midant-Reynes; the line "Occupied c. 3700 – 2600 BCE", "Height c. 3200 – 2950 BCE" (Ciałowicz); the glossary corrected (only one of the two deposits mostly hippopotamus tusk); a number word made a numeral by the lead |
| `eg-082` Palermo Stone | 7 | 7 → 9 | The "Early lines" reign row and the "Old Kingdom" carving label gone; the line "Carved c. 2494 – 2345 BCE", the Fifth Dynasty on the Art Institute's table of the convention, the scholarship dating the carving no closer; a Digital Library of India Petrie scan gone, a paywalled DOI replaced by the author's open copy |
| `eg-083` cattle count | 6 | 6 → 7 | The line emptied by the lead: the agent's "First attested c. 2890 – 2686 BCE" was the Second Dynasty's span; the Second Dynasty entries said to read only "count", the Sinai tablet "fourth" not "third"; "biennial, then annual" replaced by the South Saqqara annals, the Turin conflict and the Djedkare radiocarbon study; a 1955 user upload dropped |
| `eg-084` epagomenal days | 6 | 6 → 8 | Ancient texts cut from four to two (Strabo and Diodorus out), Herodotus and Plutarch each in their own voice with dates; the calendar papyri re-dated to the 14th–13th centuries BCE; Parker's c. 2937 – 2821 BCE kept, called one reconstruction |
| `eg-085` nilometer | 7 | 7 → 7 | Ancient texts cut from five to two (Strabo, Pliny), led now by Bonneau 1986 [in French]; "Annal cubits c. 3100 – 2685 BCE", a dynasty range, replaced by "Example built 237 – 57 BCE" (Edfu) and "Annual record 622 – 1902 CE" (Manning 2017); no phrasing names the Nile, part of the answer |
| `eg-086` reed boat | 7 | 7 → 7 | Breasted 1917 (a Digital Library of India scan) dropped with what rested on it, including "reeds were the only craft before cedar": Vinson's encyclopedia entries say early pictures show no material and wooden boats are certain by the First Dynasty; the line left empty, `undatable` |
| `eg-087` Abydos boats | 6 | 6 → 7 | "1st Dynasty c. 3100 – 2890 BCE" replaced by the excavators' "Built c. 2950 – 2775 BCE", with the later dating (Bestock; Vanhulle 2024) in prose; Breasted 1917 (a banned scan) and Herodotus on the baris (`eg-856`'s) dropped; lengths Vanhulle's 19 – 29 m; a glossary source no marker used dropped by the lead after the apply stopped on it |
| `eg-088` Wadi Hammamat | 7 | 7 → 7 | "c. 4000 BCE – 500 CE", printed by no source, and a "Ramesses IV" row now "Worked c. 3000 BCE – 400 CE" (Harrell); phrasings off `eg-174`, `eg-211` and `eg-389`'s angles; Bloxam's point that quarry remains show no workforce above about 200, against inscriptions listing thousands, added |
| `eg-089` Wadi Maghareh | 6 | 6 → 7 | The line ("Old Kingdom c. 2685 – 2100"; the agent's replacement, the Old and Middle Kingdom spans) emptied by the lead; the 1955 *Inscriptions of Sinai* (an in-copyright user upload) dropped; the earliest tablets Djoser's, Sekhemkhet's and Sanakht's, not Semerkhet's; the 150 m cliffs, Hathor's title and the Predynastic beads dropped |
| `eg-090` Gisr el-Mudir | 5 | 5 → 6 | The line ("Dynasty 2 ends" and a size row; the agent's replacement, the Old Kingdom's conventional start) emptied by the lead — the sources date the enclosure only to the late Second or early Third Dynasty; Reader 2017 (never read) and an unsupported Palermo Stone link dropped; the Khasekhemwy view added |

Read by eye. **Myth register**: the epagomenal births told in Plutarch's voice, the Pyramid Texts and the calendar papyri
(`eg-084`); the Famine Stela not told on `eg-085` (it is `eg-093`'s); Isis searching the swamps in a papyrus boat told as
Plutarch's (`eg-086`, a new row). **Banned sources**: two more Digital Library of India scans (Breasted 1917 on `eg-086` and
`eg-087`, Petrie 1916 on `eg-082`) and two in-copyright archive.org uploads (the 1955 *Inscriptions of Sinai* on `eg-083`
and `eg-089`) gone. **The dig against the past**: `eg-088`'s workforce figures set against what the quarries show. **Spellings**:
no hit. **For the owner**: `eg-084` keeps Parker's 1950 reconstruction (c. 2937 – 2821 BCE) as the only dated row; `eg-085`'s
first row is one nilometer's temple (Edfu), not the device's first use.

### B10 — `eg-091`–`eg-100`, the Old Kingdom: the Egyptian pyramids to the Meidum Pyramid (2026-11-29 to 2026-12-03)

Five agents, two cards each; four (`eg-093`–`094`, `095`–`096`, `097`–`098`, `099`–`100`) were stopped by the weekly usage
limit on 2026-11-29 and resumed from their saved state on 2026-12-03. Every draft read by eye, prechecked and spell-checked
before `batch.sh` applied it; all cited URLs answered 2xx; every field compared with its draft after the apply. Four of the
ten are protected (`eg-093`, `095`, `097`, `099`): no date line in their patches, the lines diffed against the snapshot after
the apply (unchanged). The lead struck one row (`eg-094`'s Sixth Dynasty span), set one spelling (`eg-097`) and rewrote two
phrasings (`eg-098`'s Westcar clue, `eg-103`'s; `eg-100`'s "pyramid"). Ten glossary entries rewritten (`Egyptian_pyramids`,
`Third_Dynasty_of_Egypt`, `Djoser`, `Serdab`, `Imhotep`, `Heb-sed_court`, `Sekhemkhet`, `Fourth_Dynasty_of_Egypt`, `Sneferu`,
`Meidum`). **Six of the ten cited I. E. S. Edwards's *The Pyramids of Egypt* through the Digital Library of India** (a book in
copyright) and five Waddell's Manetho; all gone, and with them the figures that rested only on them (Soris's 29 years, 9 million
tonnes, Sekhemkhet's 132 storerooms and six years, the casing blocks' years).

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-091` Egyptian pyramids | 9 | 10 → 9 | Edwards (a Digital Library of India scan), Waddell's Manetho, a Live Science page and a hydraulics paper out; the pyramid count "80–118" dropped; the line from the first pyramid (c. 2686 – 2667 BCE, the ministry's date for the Step Pyramid) to the last royal one, Ahmose's (c. 1550 – 1525 BCE); the shape's meaning told as an open debate |
| `eg-092` 3rd Dynasty of Egypt | 7 | 8 → 7 | The radiocarbon "X or Y" row gone: the line the conventional c. 2686 – 2613 BCE (the Art Institute, after Shaw) and Wilkinson's c. 2670 – 2600 BCE, the model in prose; Netjerikhet as first king and his mother Nimaathap from the remains, the Turin list's Nebka-first a copying slip in one view; Eusebius's "8 kings" dropped |
| `eg-093` Djoser | 7 | 8 → 8 | Protected line kept. Waddell, Breasted, Petrie and Gardiner–Peet out; Cory's Manetho read rightly — it names no Imhotep and gives the medicine and the hewn stone to the king himself; the Famine Stela told from Budge's 1912 translation, as a Ptolemaic text |
| `eg-094` serdab | 6 | 6 → 6 | Edwards (Digital Library of India) and Petrie's *Medum* dropped; the label no longer names a king — "First built c. 2686 – 2667 BCE"; the agent's second row (the Sixth Dynasty's span, "declining") struck by the lead; Barker 2023: the first private serdabs date to Djoser's reign, not the Fifth Dynasty |
| `eg-095` Imhotep | 7 | 7 → 8 | Protected line kept. A phrasing that had Manetho name Imhotep corrected: the excerpts (Cory) give the fame to Tosorthros, and "Imouthes" there is a modern editor's insertion (Blomstedt 2014); the titles read from Gunn 1926 on the statue base; Waddell and Edwards dropped; the deified healer told as Late Period and Greek sources tell him |
| `eg-096` Heb-sed court | 6 | 6 → 6 | Edwards dropped with his double coronation and province gods; the court described from Firth 1925, Lauer 1950 and Kuraszkiewicz 2022; the ritual run moved to the South Court, where Kuraszkiewicz puts it; the line the ministry's date for the Step Pyramid complex |
| `eg-097` Sekhemkhet | 6 | 6 → 6 | Protected line kept. Edwards (Digital Library of India) gone, all six sources modern and open (Lauer 1954 [in French]); seven steps, 70 m, 132 storerooms, the Djoserteti identification and its six years dropped as unsourced; "Wadi Maghara" set to the house "Wadi Maghareh" by the lead |
| `eg-098` 4th Dynasty of Egypt | 7 | 7 → 9 | Waddell, Edwards and Breasted replaced by Bárta, Moyer, Baud and Dobrev [in French], the 2022 Merer paper and the ministry; the "Khufu reigned" row dropped, the line the conventional c. 2613 – 2494 BCE; a Westcar phrasing that repeated `eg-103`'s clue rewritten by the lead |
| `eg-099` Sneferu | 7 | 8 → 7 | Protected line kept (c. 2613 – 2589, confirmed by the ministry's Meidum page). Edwards and Waddell dropped, and with them Soris's "29 years", "9 million tonnes" and a 51 m cubit conversion; the Palermo Stone's figures given as compiled long after (Bussmann); the building order Meidum, Dahshur, Meidum cased; the Westcar tale "composed between the Middle Kingdom and the Second Intermediate Period" |
| `eg-100` Meidum Pyramid | 6 | 6 → 7 | "Sneferu's reign" as a label replaced by "Built c. 2613 – 2589 BCE", the ministry's date for the pyramid; Edwards's casing-block years dropped for the Penn Museum's own report of "Year 16" and gang names in red paint, not converted; a phrasing that said "pyramid" rewritten by the lead |

Read by eye. **Myth register — a correction**: the Imhotep row said Manetho credits "Imouthes" with building in stone; the
excerpts as Cory prints them name no Imhotep and give the medical fame and the hewn stone to the king Tosorthros himself, the
"Imouthes" being a modern editor's insertion (Blomstedt 2014; `eg-093`, `eg-095`) — the row is corrected below. Herodotus on
Cheops and Chephren (the temples shut for 106 years, the shepherd Philitis) told in his voice (`eg-098`); the Westcar tales told as
a literary text "composed between the Middle Kingdom and the Second Intermediate Period" (`eg-099`, the Garstang Museum's page;
the copy date on no page reached, the Berlin record unreachable); the Famine Stela as a Ptolemaic inscription (`eg-093`, from
Budge's 1912 translation). **Mystification**: `eg-091` explains the pyramid's form and leaves construction to `eg-114` and the
Merer papyri to `eg-115`. **Chronology**: the provisional Third and Fourth Dynasty rows confirmed from the Art Institute's table
(`eg-092`, `eg-098`). **Spellings**: no hit; Manetho's Necherophes, Tosorthros and Herodotus's Cheops and Chephren are named as
theirs. **Protected rows, for the owner**: `eg-093`'s and `eg-095`'s "c. 2686 – 2667 BCE" is the ministry's date for the Step
Pyramid, while Shaw's table (the Art Institute) dates Djoser's reign c. 2667 – 2648 BCE — both backgrounds give both, attributed;
`eg-097`'s "c. 2667" is Djoser's accession on Shaw's table and its "perhaps 6 years" is on no saved page. `eg-093`'s Famine Stela
phrasing and `eg-678`'s (Khnum) share a clue from opposite ends (a 50% lead, kept).

### The first hundred, in sum

`eg-001`–`eg-100` (the Nile before the pharaohs, Predynastic Egypt, Early Dynastic Egypt and the first ten of the Old
Kingdom) are done: 633 sources became 729 and 83 glossary entries were rewritten. `eg-audit.js --range=eg-001:eg-100` reads
21 of 100 cards clean; what remains is 55 cards with no picture (pictures stayed paused), 43 with an advisory `W.not-why`
(a Think-it-through question opening "How", "What" or "Did"), 7 `L.missing` (below), 4 `Q.sibling` leads read and kept
(`eg-071` and `eg-077`, `eg-084` and `eg-673`, `eg-093` and `eg-678`: the same story told from opposite ends) and 1 picture
description naming its photographer (`eg-097`). `check-eg-spellings.js` reads no variant in the hundred's cards; its 18
glossary hits are entries outside the hundred (two legitimate: `Sesostris`, Herodotus's legendary king, and
`Fayum_mummy_portraits`). Every card now has three Think-it-through questions (none had any). Fifty agents worked two cards
each, never more than ten at once; their question angles went into a running USED CLUES list as each draft came back; seven
(fourteen cards) were stopped by the account's weekly usage limit on 2026-11-29 and resumed from their saved state on 2026-12-03. Each
batch was applied alone, verified field by field against its drafts, diffed for the protected lines and committed with its
docs; `origin/main` was merged in mid-run (one conflict, in the glossary's alias block, both sides kept).

What the hundred found, again and again:
- **A dynasty or a kingdom as a date.** "Old Kingdom c. 2685 – 2100", "Dynasty 2 c. 2890 – 2685", "1st Dynasty c. 3100 –
  2890", "In the annals c. 3100 – 2685", "Height of craft c. 3200 – 2685", "Elite mastabas c. 3100 – 2890": a dynasty's
  table row reused as a quarry's, a cemetery's, a crown's or a census's date. The drafts repeated it even after the rule
  was in the brief (`eg-075`, `eg-076`, `eg-083`, `eg-089`, `eg-090`, `eg-094`), and the lead emptied each such line; one
  was kept where the scholarship dates the thing's own making to a dynasty and no closer (`eg-082`, the Palermo Stone's
  carving).
- **Labels naming kings and texts.** "Aha succeeds", "Aha's accession", "Djoser's serdab", "Sneferu's reign", "Den's new
  title", "Worn by Den", "Rosetta decree", "Reached Turin", "In Egypt": dates only now (except on the protected lines).
- **Ranges printed on no page.** Nine of the ten prehistoric sites, the year labels, the ceremonial palettes, the Scorpion
  Macehead, Tomb 100 and the Turin list carried ranges no saved page prints; each line now carries the range a page prints
  for the thing itself, with whose figure it is — the conventional chronology (confirmed for every period and dynasty from
  Naqada I to the Fourth Dynasty, mostly from the Art Institute of Chicago's table, which follows Shaw), a museum's or
  catalogue's date, an excavator's, or Dee and colleagues' 2013 radiocarbon model — or is empty.
- **Banned sources.** I. E. S. Edwards, Petrie and Breasted through the Digital Library of India; Brunton and
  Caton-Thompson and the 1955 *Inscriptions of Sinai* through archive.org user uploads; Waddell's 1940 Loeb Manetho, whose
  copyright no agent could show had lapsed (it is now Cory's 1876 *Ancient Fragments* throughout); Stevenson's 2016 survey,
  which no longer opens. Each is gone, with every claim that rested on it alone.
- **The one-language cap.** Up to four French sources a card (`eg-019`); each card now has at most one per language.
- **Figures no source gives, or gives otherwise.** The Gebel el-Arak handle's length (the whole knife's), Tell es-Sakan's two
  serekhs (one), the year labels' count (another tomb's tags included), 338 graves (at least 318), a 25.5 cm handle, 60 kg
  grain jars, Sneferu's 9 million tonnes, Sekhemkhet's 132 storerooms, Hierakonpolis's population, Petrie's 10,000 – 20,000
  vessels (fragments).
- **Greek legend and old conclusions in the card's voice.** Menes, Imhotep, the Osiris tomb, Cheops, the Westcar tales and
  the epagomenal births are now each what a named text says, with its date; Petrie's "dynastic race", his firing theory and
  his "26th Dynasty" Osiris bed, Breasted's two predynastic kingdoms and Erman's treasuries are told as what they were.

**The myth register** was confirmed or corrected on every Batch 0 row: corrected — Imhotep (Manetho names no Imhotep; the
fame is Tosorthros's in the excerpts, "Imouthes" an editor's insertion) and Manetho's date (c. 282 – 246 or c. 255 – 240
BCE, not c. 280); confirmed — Menes (widened by Diodorus's Uchoreus), the Narmer Palette, the unification, the kings before
the kings, the Scorpion Kings, Osiris at Abydos, Herodotus on the Nile, Peribsen's Seth name, the epagomenal days, the Famine
Stela, the "Dynastic Race"; in part — Herodotus on Cheops, the Westcar tales. Five rows were added (Plutarch's "Chemia",
the city of Oasis, Cambyses' army, Isis's papyrus boat, Sesoösis and the nomes).

**The protected cards** (`eg-051`, `052`, `058`, `059`, `060`, `061`, `062`, `068`, `093`, `095`, `097`, `099`) kept their
`answerDate`, `undatable` and `timeline` byte for byte through every apply and the merge of main (diffed after each); every
background carries its line's years. Flagged for the owner, left as they stand: `eg-051`'s "Aha succeeds" (a man in the label,
Narmer dated by his successor's accession); `eg-060`'s Dee range against Quiles and Tristant's 2023 model (3011 – 2921 BCE at
1σ); `eg-068`'s "before c. 2700" on one project page's dates for Khasekhemwy; `eg-093`'s and `eg-095`'s c. 2686 – 2667 BCE (the
ministry's date for the Step Pyramid) against Shaw's c. 2667 – 2648 for Djoser's reign; `eg-097`'s "c. 2667" (Djoser's accession
on Shaw's table) and "perhaps 6 years" (on no saved page).

**Timelines** moved with their lines: `eg-010`, `eg-026`, `eg-031`, `eg-056` (`set-timeline.js`).

**For the owner, outside the hundred**: `eg-103`'s Westcar and Herodotus phrasings now stand beside `eg-098`'s rewritten ones;
`wh-205` dates the unification c. 3350 – 3050 BCE where `eg-025` gives Dee's model; the picture descriptions of `eg-013` (the
Nazlet Khater skeleton's age), `eg-076` (a British Museum number) and `eg-097` (a photographer) want rewriting at the picture
pass; `check-citations.js` reads three Crossref slips as mismatches (Kabaciński without its ń, a duplicated author in Ejsmond and
others, "Trinidade" for Trindade).

### Locators (2026-12-03, the first hundred)

**No locator was added or moved**: Wikipedia's API answered 429 at the session's start and `add-locators.js` fetches every
coordinate (none is ever typed). `L.missing` on seven cards: `eg-013` Nazlet Khater ("Nazlet Khater", about 12 km west of Tahta),
`eg-014` Gilf Kebir (a plateau; its centre if one is wanted) and `eg-020` Kom K and Kom W (two mounds 10 km apart; Kom W if one
point) want points; `eg-024` Levantine corridor (a region), `eg-065` mastaba (a tomb type), `eg-085` nilometer and `eg-091`
Egyptian pyramids (classes of monument) are deliberate. Points to review: `eg-038` Naqada is the modern town, not the cemeteries
and Nubt on the desert edge; `eg-041` Maadi the modern Cairo district, not the prehistoric site; `eg-090` Gisr el-Mudir sits on
Djoser's complex, some 600 – 800 m east of the enclosure; `eg-094` serdab is labelled with the term (it should be the Step
Pyramid, or none); `eg-004` carries a region locator on a concept card; `eg-037` Tomb 100 shares Hierakonpolis's point (the tomb
is at the site's south-eastern tip, HK31); `eg-046` Tomb U-j and `eg-039` Cemetery U share Umm el-Qa'ab's. Kept: `eg-012`, `015`,
`019`, `036`, `040`, `042`, `048`, `050`, `058`–`060`, `063`, `066`, `069`, `070`, `081`, `087`–`089`, `093`, `096`, `097`, `099`,
`100` (each judged the site, or the right place for the card).

### Batch 0 for the second hundred — `eg-101`–`eg-200` (2026-12-04)

`#858` (the first hundred) is merged; this run branches from `main`. **Protected lines**: `person-cards.js --list` re-run
against main lists 33 individuals in the hundred, every one an `individual` row (Khufu to Sobekneferu); no card tagged
`ruler` or `person` escapes it. All 33 are in the `protected-cards` block, their lines pinned as they stand (29 pins; the
lines of `eg-116`, `eg-117`, `eg-146` and `eg-149` are empty) and snapshotted with the first hundred's twelve (45 cards)
to the run's `protected.json` by a snapshot script that reads the block itself. **Seen at once, for the owner**: the
Old Kingdom lines follow Shaw's table as the Art Institute of Chicago prints it (Khufu c. 2589 – 2566, Teti c. 2345 –
2323, Pepi II c. 2278 – 2184), but the Middle Kingdom lines do not — `eg-180` Senusret I c. 1961 – 1917 against the
page's c. 1956 – 1911, `eg-183` Amenemhat II c. 1919 – 1885 against c. 1911 – 1877, `eg-184` Senusret II c. 1887 – 1878
against c. 1877 – 1870, `eg-188` Senusret III c. 1878 – 1840 against c. 1870 – 1831; the drafts give both, attributed.
The same page prints the Old Kingdom as c. 2686 – **2125** BCE, where this file's provisional row says c. 2686 – 2160.
**Myth register**: the Cheops and Westcar rows widened and twelve provisional rows added (Mycerinus, Nitocris, Pepi II's
reign, the First Intermediate famine, Ipuwer, Merykara, the Eloquent Peasant, Neferti, the Instruction of Amenemhat,
Sinuhe, Herodotus's Sesostris, the Labyrinth and Lake Moeris). **Spellings**: 26 rows added (Pepi, Teti, Userkaf,
Sahure, Nyuserre, Khentkaus, Khety, Intef, Heracleopolis, Itjtawy, Lisht, Lahun, Beni Hasan, Hatnub, Merykara, Neferti,
Ipuwer, Sobekneferu, Wepwawet, Medjay, Djehutihotep, Dendera, Qaw el-Kebir, Meketre, Kawit, Ankhtifi); existing slugs
are the house forms (Heracleopolis, Merykara; `Kahun_Papyri` keeps Kahun alias-only). The baseline over the hundred:
28 cards with a variant, 84 hits with the glossary entries (Herakleopolis on eleven cards, Niuserre on three, Merikare,
Cheops, Mycerinus, Phiops, Pepy). **The B11–B20 rows** recomputed from main. **Hosts**: Wikimedia Commons and
Wikipedia's API answered 429, so pictures and locators stay paused; the Art Institute, IFAO, archive.org, the Museo
Egizio, the Louvre, Europe PMC, OpenEdition, ISAC, LacusCurtius, Perseus, the ministry and AERA answered; the British
Museum and the RMO 403, the Met's pages and Brooklyn 429, Persée 503. **Think it through is retired**: earlier today the
owner removed it from every card but the hand-curated `wh-001`–`wh-070` (`cb03dcc4`, its changelog line "only the
hand-curated World History sets remain"), so this hundred's drafts carry no `why` and `precheck.js` reads `W.count` as a
note. **For the owner**: that removal left 29 of the first hundred's cards with a source only a Think-it-through answer
pointed at (`S.unreferenced` in `eg-audit.js --range=eg-001:eg-100`); this run leaves them. Nothing on any card changed.

### B11 — `eg-101`–`eg-110`, the Old Kingdom: the Bent Pyramid to Khafre Enthroned (2026-12-04)

Five agents, two cards each; every draft read by eye, prechecked, spell-checked and footnote-checked (`fncheck`) before
`batch.sh` applied it; all 100 cited URLs (50 distinct) answered 2xx, no citation mismatch; every field compared with its
draft after the apply. Four of the ten are protected (`eg-103`, `104`, `107`, `108`): no date line in their patches, and the
45 protected lines diffed against the snapshot after the apply (none differs). **All ten cited Edwards's *The Pyramids of
Egypt*** (in copyright, read through the Digital Library of India or an archive.org scan) and two Waddell's Manetho; all gone,
with the figures that rested only on them. Lead edits: `eg-106`'s Djedefre-graffiti phrasing replaced by the boat's
papyriform shape (`eg-107` owns the graffiti); `eg-111`'s and `eg-119`'s computed reign lengths cut (B12, read now); four
glossary dates that were a king's reign (`Bent_Pyramid`, `Red_Pyramid`, `Pyramid_of_Khafre`, `Khafre_Enthroned`) deleted
from `glossary.js` by hand, since `add-glossary.js` keeps an old date when the draft's is empty; `eg-101` and `eg-102`
allowlisted in `check-cards.js` (`SAME_LANGUAGE_OK`): Monnier and Puchkov 2016 is English, and "revue" is only in ENiM's URL.
Ten glossary entries rewritten.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-101` Bent Pyramid | 3 | 8 → 7 | Sneferu's reign as "Built" struck; the line empty (the one dated page, the DAI's "um 2650", is not the building's own date on Shaw's scheme); Dorner's 104.71 m through Monnier and Puchkov, Perring's figures attributed |
| `eg-102` Red Pyramid | 3 | 8 → 7 | Sneferu's reign struck, the line empty; the regnal "begun in his 13th year" left regnal, unconverted; the heights given by source (Perring, Dorner) |
| `eg-103` Khufu | 3 | 8 → 8 | Protected line kept (Shaw's 2589–2566, the Art Institute); Waddell and Edwards out; Herodotus on Cheops told in his voice from Godley, dated by Ziegler |
| `eg-104` Hemiunu | 4 | 8 → 6 | Protected line kept; the Great Pyramid attribution told as a modern inference from his title; Edwards out |
| `eg-105` Giza pyramid complex | 2 | 8 → 8 | The dynasty span and Khufu's reign struck; "Built c. 2551 – 2472 BCE", AERA's printed historical range for the Giza pyramids (not Shaw's; said so in prose) |
| `eg-106` Khufu ship | 3 | 7 → 7 | Khufu's reign struck; "Dated c. 2500 BCE" (the INA) and "Found 1954"; the western pit's boat kept apart; one Japanese source, quoted from its English abstract |
| `eg-107` Djedefre | 4 | 7 → 6 | Protected line kept; Shaw's table prints no Djedefre, so the background gives the line as Shaw's neighbouring figures, beside AERA's 2528–2520 and Valloggia's own reckoning, attributed |
| `eg-108` Khafre | 3 | 7 → 9 | Protected line kept, called the ministry's dates (Shaw's printing names no Khafre); Waddell and Edwards out; AERA's 2520–2494 given as another reckoning |
| `eg-109` Pyramid of Khafre | 3 | 8 → 8 | Khafre's reign as "Built" struck, the line empty; the casing from Tura (the ministry), Petrie's granite course attributed |
| `eg-110` Khafre Enthroned | 4 | 7 → 7 | Khafre's reign struck, the line empty; the Met's 1999 catalogue read from an Internet Archive staff upload (the `americana` collection, the Met's free title; not a lending scan); Leclant and Grimal's disagreement on Mariette's find given both ways |

Read by eye. **Myth register**: Herodotus on Cheops confirmed and widened (`eg-103`, `eg-105`); Mycerinus noted for B12. The
Westcar copy (Berlin P 3033) is dated 1645–1550 BCE on the Berlin museum's record (smb.museum-digital.de, object 279732) —
the row confirmed. **Chronology**: no new provisional period touched. **Spellings**: no variant in the ten. **For the owner**:
`eg-105`'s line is AERA's range, not Shaw's; `eg-107`'s and `eg-108`'s protected figures are printed for those kings on no
Shaw page reached (the neighbours' figures and the ministry's, respectively); `eg-104`'s "Active" is Khufu's reign lent to
his vizier.

### B12 — `eg-111`–`eg-120`, the Old Kingdom: Menkaure to Abu Gorab (2026-12-04)

Five agents, two cards each; every draft read by eye, prechecked, spell-checked and footnote-checked before `batch.sh`
applied it; of 98 cited URLs (54 distinct) one answered 403 (`eg-114`'s PNAS DOI, the publisher's bot wall; the article
is open), no citation mismatch; every field equal to its draft after the apply. Five of the ten are protected (`eg-111`,
`116`, `117`, `119`, and `eg-118`'s dynasty span is Shaw's): no date line in the protected patches, the 45 lines diffed after
the apply (none differs). Lead edits before the apply: `eg-111`'s "which would allow him about 18 years" (the agent's own
subtraction) replaced by the Met's dated statue as another reckoning; `eg-119`'s "That puts him about 2494 – 2487 BCE on the
conventional table" reworded as a count from the dynasty's start, since Shaw's printing names no Userkaf. Eight glossary
entries rewritten; `Fifth_Dynasty_of_Egypt`'s date corrected from 2498 to Shaw's 2494. Edwards (Digital Library of India)
and Waddell's Manetho gone from every card that cited them.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-111` Menkaure | 3 | 8 → 7 | Protected line kept; Manetho's Mencheres and 63 years and Edwards's 18-year estimate dropped with their sources; the dynasty span as a date gone; Herodotus's Mycerinus told in his voice |
| `eg-112` Pyramid of Menkaure | 4 | 7 → 8 | The dynasty span and the sizes struck from the line, now empty (no page dates the building); Edwards's base and heights dropped |
| `eg-113` Heit el-Ghurab | 5 | 6 → 6 | The dynasty span struck, the line empty; AERA's "c. 2600 BC" city kept in prose as the excavators' figure; a phrasing that gave away the answer's translation rewritten |
| `eg-114` construction of the Egyptian pyramids | 3 | 8 → 8 | The dynasty span and Khufu's reign struck, the line empty; figures resting on an OCR of Lehner dropped |
| `eg-115` Diary of Merer | 4 | 9 → 6 | Khufu's reign struck, the line empty; the papyri dated in prose by their own regnal year, unconverted; Hawass cited from IFAO's own PDF |
| `eg-116` Hetepheres I | 4 | 6 → 7 | Protected (empty) line kept; Der Manuelian's pages corrected from Crossref; wife of Sneferu and mother of Khufu told from the carrying chair's titles |
| `eg-117` Khentkaus I | 5 | 5 → 7 | Protected (empty) line kept; "the Fourth Pyramid" and the "sarcophagus-shaped superstructure" dropped (AERA describes a square mastaba); the Westcar link told as the early scholars' |
| `eg-118` 5th Dynasty of Egypt | 3 | 7 → 8 | Unas's reign struck as a second row; Shaw's c. 2494 – 2345 BCE kept; Waddell, Edwards, Petrie and Breasted out, Cory, Bárta and Nolan in |
| `eg-119` Userkaf | 4 | 7 → 8 | Protected line kept; Manetho's 28 years, the Heliopolitan priesthood and "the first of its kind" dropped as unsourced; Turin and Manetho's seven years from Verner |
| `eg-120` Abu Gorab | 5 | 5 → 5 | The dynasty span struck, the line empty; all five sources replaced; the court's size, the basins and the "blood channels" dropped as unsourced |

Read by eye. **Myth register**: Herodotus on Mycerinus confirmed (`eg-111`); the Westcar tale of the three sons of Ruddedet
told as literature in `eg-117`, `eg-118`, `eg-119`. **Spellings**: no variant. **For the owner**: `eg-111`'s line mixes
the ministry's 2532 with an 18-year length that no open page prints with it; `eg-119`'s figures are counted from the dynasty's
start, not printed by Shaw for Userkaf; `eg-116`'s and `eg-117`'s lines stay empty as protected.

### B13 — `eg-121`–`eg-130`, the Old Kingdom: the Westcar Papyrus to Pepi I (2026-12-04)

Five agents, two cards each; every draft read by eye, prechecked, spell-checked and footnote-checked before `batch.sh`
applied it; all 89 cited URLs (38 distinct) answered 2xx, no citation mismatch; every field equal to its draft after the
apply. Six are protected (`eg-122`, `125`, `126`, `129`, `130`, and `eg-128`'s dynasty span is Shaw's): no date line in the
protected patches, the 45 lines diffed after the apply (none differs). **A new chronology source**: the Bibliotheca
Alexandrina's *Ancient Egyptian Kings List*, after Shaw (2000), prints a reign for every king the Art Institute's table
leaves out (Userkaf, Sahure, Nyuserre, Unas, Pepi I and II, the Intefs, every Middle Kingdom king); it now stands beside the
Art Institute in the agents' brief. Lead edits: three sentences and two phrasings that opened on a number word reworded
(`eg-121`, `eg-126`, `eg-127`); `eg-125`'s Ptahshepses phrasing replaced by its L-shaped temple (`eg-123` keeps the
hairdresser-vizier); `eg-130` sent back to cite the Bibliotheca Alexandrina for its 2321–2287, which no page it had cited
printed; "third millennium" set to "3rd millennium" in `eg-122` and `Sahure` (`check-style`). Eight glossary entries
rewritten. Edwards and Waddell gone from every card that cited them.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-121` Westcar Papyrus | 4 | 7 → 6 | The copy dated by the Berlin museum's own record, c. 1645 – 1550 BCE; "Acquired 1886" dropped; the tales told as literature composed between the Middle Kingdom and the Second Intermediate Period, Djedi's severed heads its main clue |
| `eg-122` Sahure | 4 | 7 → 6 | Protected line kept, Shaw's (the Thesaurus Linguae Aegyptiae); Berlin's and the Met's other reckonings attributed; the Palermo Stone's Punt entry and the Syrian bears as new clues |
| `eg-123` Abusir | 4 | 7 → 6 | The dynasty span struck, the line empty; the cemetery from the Second Dynasty to a Saite shaft tomb of 529 or 528 BCE, in prose |
| `eg-124` Abusir Papyri | 5 | 6 → 6 | The dynasty span struck, the line empty (the archive is dated only by the kings it names, Isesi to Teti); the phyle rosters, inventories and supply accounts |
| `eg-125` Nyuserre Ini | 5 | 6 → 6 | Protected line kept, Shaw's (the Bibliotheca Alexandrina); Edwards out; the sun temple left to `eg-120`; the borrowed causeway and the family's monuments finished |
| `eg-126` Unas | 4 | 7 → 7 | Protected line kept, Shaw's; Manetho's Onnos from Cory; the famine reliefs hedged against Sahure's; Khufu's reused hippopotamus blocks and the Elephantine granite shipment |
| `eg-127` Pyramid Texts | 3 | 7 → 8 | Two reigns as "First carved" and "First phase ends" struck, the line empty, the reigns in prose; Edwards's "blue pigment" corrected from Maspero 1894 (green); Ibi's copy and Hays's older-than-the-carving view |
| `eg-128` 6th Dynasty of Egypt | 4 | 7 → 7 | Shaw's span kept; three phrasings that reused siblings' clues replaced; Nitocris told as Herodotus's, the Turin list's Neitiqerty as a disputed male king's name (Mahieu 2025) |
| `eg-129` Teti | 4 | 6 → 6 | Protected line kept, Shaw's; Waddell replaced by Cory (Othoes "killed by his guards", told in Manetho's voice); the South Saqqara Stone's 12 years beside it |
| `eg-130` Pepi I | 4 | 7 → 7 | Protected line kept, now cited to the Bibliotheca Alexandrina; Men-nefer's name passing to Memphis, Khui's daughters, the Hammamat jubilee as clues; Waddell, Edwards and Hays out |

Read by eye. **Myth register**: the Westcar row confirmed with the copy date (`eg-121`); Nitocris told in Herodotus's
voice (`eg-128`, `eg-801` keeps the card); Pepi II's long reign counted three ways (the Elephantine inscription's 60, Turin's
90, Manetho's hundredth year; `eg-128`) — the row is widened; a new provisional row for Manetho's murdered Othoes, the
identification with Teti modern (`eg-129`). **Spellings**: Onnos and Othoes are Manetho's, named as his. **For the owner**:
`eg-130`'s and `eg-125`'s lines now rest on the Bibliotheca Alexandrina's printing of Shaw; the Art Institute prints the Old
Kingdom to 2125 BCE while the collection's period row says 2160 (`eg-128`'s notes).

### B14 — `eg-131`–`eg-140`, the Old Kingdom: Pepi II to the Coptos Decrees (2026-12-04)

Five agents, two cards each; every draft read by eye, prechecked, spell-checked and footnote-checked before `batch.sh`
applied it; of 89 cited URLs (44 distinct) four answered 403, all PNAS DOIs (the publisher's bot wall; the articles are
open), no citation mismatch; every field equal to its draft after the apply. One is protected (`eg-131`): no date line in
its patch, the 45 lines diffed after the apply (none differs). Lead edits: `eg-133`'s phrasing on the ruler of Yam at war
with the Temehu replaced by the land's placement and goods (`eg-132` keeps the war); `eg-137`'s main question, Sahure's
physician's false door (`eg-122`'s clue), replaced by the whitewashed false doors at Saqqara (Kuraszkiewicz); four sentences
and a phrasing that opened on a number word reworded (`eg-135`, `eg-139`, `eg-140`); **`eg-139`'s line set to "Dated c.
2200 BCE"**, the figure Weiss 2022 prints, since the agent's "c. 4300 – 3800 BP" would have sorted the card some 1,950 years
early (`cardYears` reads a BP figure as years before the era), the BP interval kept in prose, and its timeline set with
`set-timeline.js` to `{at: -2200}` (it was `{from: -2350, to: -1850}`, on no page). Nine glossary entries rewritten.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-131` Pepi II | 3 | 7 → 8 | Protected line kept, Shaw's (the Art Institute); Manetho's six-to-a-hundred from Cory beside Turin's 90, the Hatnub census (at least 30 or perhaps 62 years) and the Elephantine sed festival; a radiocarbon accession model attributed; "Djau, nomarch of Thinis" dropped |
| `eg-132` Autobiography of Harkhuf | 4 | 6 → 6 | The journeys counted as each source counts them; Yam's clues (seven months, 300 donkeys), "king aged 8" and "the only complete royal letter" dropped; the letter's place on the façade as a clue |
| `eg-133` Yam | 4 | 6 → 6 | Two phrasings that took `eg-132`'s clues gone; the Jebel Uweinat scene with Tekhebet and the Buhen stela of Senusret I; "Mazoi" set to the house "Medjay"; no locator, the land being unlocated (`L.missing`, kept) |
| `eg-134` Autobiography of Weni | 4 | 6 → 6 | The harem-trial phrasing left to `eg-804`; the self-made man read against the vizier father his tomb revealed; unsourced slab sizes and "fullest account of warfare" cut |
| `eg-135` Overseer of Upper Egypt | 5 | 6 → 5 | "Created c. 2494 – 2345 BCE", the Fifth Dynasty's span, struck; introduced under Nyuserre (Martinet 2016), Kai perhaps the first holder, in prose |
| `eg-136` Nomarch | 4 | 6 → 6 | Davies (a Digital Library of India scan), Erman and Breasted 1909 out; the Greek word, the "great overlord" under Teti, Pepi I's policy on governors' sons; Senusret III's curbing told as a debated view |
| `eg-137` False door | 3 | 7 → 9 | Erman's stela descent and Maspero's walled-up door dropped; rebuilt on museum records, Jánosi, Arnold, Hayes and Kuraszkiewicz |
| `eg-138` Giza West Field | 5 | 5 → 6 | "c. 2550 – 2150", printed by no page for this cemetery, struck; "begun early under Khufu" corrected (Jánosi 2006: no independent date, perhaps the reign's last third) |
| `eg-139` 4.2-kiloyear event | 4 | 6 → 6 | "Ratified 14 June 2018" (the Meghalayan's date, not the event's) off the line; two paywalled papers and Hayes out, Weiss 2022, Erdil et al. 2025 and Peeters et al. 2026 in; the Egyptian link one view with its counter-view |
| `eg-140` Coptos Decrees | 5 | 5 → 5 | "c. 2246 – 2101", two of the Met's reign dates joined, struck; the Met's object dates in prose; no Pepi I decree claimed, none sourced |

Read by eye. **Myth register**: Pepi II's long reign — the row widened to the Hatnub census (the year after the 31st count:
at least 30 years, perhaps 62) and Manetho's 94 as a variant (`eg-131`; "some 64 years" is on no page and goes); famine in
the First Intermediate Period confirmed as a contested reading (`eg-139`). **Sixth Dynasty and First Intermediate Period
rows**: confirmed from the Art Institute (`eg-128`, earlier). **For the owner**: `eg-138`'s locator point, labelled "Giza",
lies between the pyramids of Khufu and Khafre, not on the West Field; `eg-140`'s locator label should read Coptos, not Qift.

### B15 — `eg-141`–`eg-150`, the First Intermediate Period: Heracleopolis Magna to Ankhtifi (2026-12-04)

Five agents, two cards each; every draft read by eye, prechecked, spell-checked and footnote-checked before `batch.sh`
applied it; of 93 cited URLs (25 distinct) one answered 403 (a PNAS DOI, the bot wall), no citation mismatch; every field
equal to its draft after the apply. Five are protected (`eg-144`, `146`, `148`, `149`, `150`): no date line in their patches,
the 45 lines diffed after the apply (none differs). Lead edits: `eg-141`'s phrasing on the Asyut governor's fleet replaced by
the burned tombs of the Spanish mission's cemetery (`eg-145` keeps the fleet); `eg-142`'s Eusebius phrasing reworded twice
(a spelled-out 75, then a figure the audit reads as a date); six sentences that opened on "One" reworded; `eg-145`'s label
"Ruled with 9th" set to "Ruled". The dynasty cards carry no `timeline`, as in the first hundred (`eg-092`, `eg-098`), so none
was set. Ten glossary entries rewritten.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-141` Heracleopolis Magna | 4 | 8 → 7 | "Peak c. 2181 – 2055 BCE", the period's span, struck; Waddell and the Manetho clue gone; two Persée items (503) replaced by Pérez Die's open summary; Herishef, the burned tombs and Harpeson's Libyan family as clues |
| `eg-142` 7th Dynasty of Egypt | 5 | 5 → 5 | "Dated c. 2181 – 2160 BCE", Shaw's span for the Seventh and Eighth together, said so in prose; Manetho's seventy kings from Cory, the Eusebius variants and the case that the dynasty never existed (Mahieu 2025) |
| `eg-143` 8th Dynasty of Egypt | 4 | 7 → 7 | The Coptos decrees' dates struck; Shaw's joint span, and Hornung, Krauss and Warburton's 2150 – 2120 for the Eighth alone (as Bárta prints it); Breasted's "no pyramids" replaced by Ibi's pyramid; a wrong Wadi Hammamat claim dropped |
| `eg-144` Meryibre Khety | 5 | 6 → 5 | Protected line kept (the Met's date for his ivory veneer, inside Shaw's 2160–2025); "founder" hedged — a 2025 study makes him the second king and gives Manetho's crocodile to an earlier Khety |
| `eg-145` 10th Dynasty of Egypt | 4 | 7 → 6 | "Ended by c. 2055" replaced by Shaw's joint Ninth-and-Tenth span; Merykara at the end of the Ninth in one study (Mahieu); Waddell, Hall and Lichtheim out |
| `eg-146` Intef the Elder | 5 | 6 → 5 | Protected (empty) line kept; Intef II's "2108 BCE" dropped from his card; his date hedged between a Heracleopolitan overlord and the last Memphite kings; Senusret I's Karnak statue and the Karnak ancestor list |
| `eg-147` 11th Dynasty of Egypt | 3 | 8 → 7 | "Ended c. 1981", Amenemhat I's accession on the Met's scheme, replaced by Shaw's two printed rows joined (2125 – 1985) and the split at 2055; Waddell replaced by Cory; Breasted's Turin "160 years" dropped |
| `eg-148` Intef II | 4 | 6 → 7 | Protected line kept, the Met's date for his stela; the Bibliotheca Alexandrina's 2112 – 2063 after Shaw beside it; the tomb at el-Tarif (Saff el-Kisasiya); the Abbott Papyrus's dog stela |
| `eg-149` Tefibi | 5 | 5 → 5 | Protected (empty) line kept; Lichtheim and Hall out; his son the Khety of tomb IV (Breasted, Mahieu), not unsettled; the war lines plastered over |
| `eg-150` Ankhtifi | 4 | 6 → 7 | Protected line kept, though no open page prints "c. 2100" for him; Vandier, Posener (Persée, 503) and Lichtheim out; the famine his own boast, read two ways (Weiss; Coulon) |

Read by eye. **Myth register**: famine in the First Intermediate Period confirmed, with Coulon's correction — a new rhetoric
of the nomarch as food-giver rather than a stock boast (`eg-150`); Manetho's Achthoes killed by a crocodile, and the seventy
kings of seventy days, told in his voice (`eg-144`, `eg-142`). **Chronology**: the First Intermediate Period's rows confirmed
from the Art Institute (Dynasties 7–8 2181–2160, the period 2160–2055, Dynasties 9–10 2160–2025, the Theban Eleventh 2125–2055).
**For the owner**: `eg-150`'s "c. 2100" is printed by no open scholarly page reached (only by Wikipedia and blogs);
`eg-148`'s line is the Met's, against the Bibliotheca Alexandrina's 2112 – 2063; `eg-151`'s line (B16) is the whole period's span.

### B16 — `eg-151`–`eg-160`, the First Intermediate Period: Khety I to the Admonitions of Ipuwer (2026-12-04)

Five agents, two cards each; every draft read by eye, prechecked, spell-checked and footnote-checked before `batch.sh`
applied it; of 88 cited URLs (51 distinct) one gave no answer (`eg-157`'s DOI 10.5115/acb.25.119: Crossref has it, the
publisher's server returns an empty reply), no citation mismatch; every field equal to its draft after the apply but the
benign `undatable: false` on `eg-155` and `eg-156`, which `add-card.js` drops. One is protected (`eg-151`): no date line in
its patch, the 45 lines diffed after the apply (none differs). Lead edits: six sentences that opened on a number word reworded
(the `eg-151` one twice, the first reword pushing its mean sentence length 0.1 over the limit, fixed after the apply);
`eg-158`'s "12th Dynasty" in a phrasing written out. **Dynasty spans kept, and why**: `eg-159`'s copies are dated by their
holders to the Second Intermediate Period (Hagen 2019, on palaeography) and the Eighteenth Dynasty (the British Museum's
board) and no closer, so the line gives those periods' conventional spans, labelled as copies; `eg-160`'s "Copied c. 1307 –
1196 BCE" is the Leiden museum's own figure for its Nineteenth Dynasty dating. Ten glossary entries rewritten.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-151` Khety I | 5 | 5 → 5 | Protected line kept (the whole period's span, for the owner); Breasted's numbering of the two Khetys untangled — the big flotilla and Merykara are Khety II's (tomb IV), this card keeps tomb V's canal, grain and swimming lessons |
| `eg-152` Gebelein | 4 | 6 → 6 | Iti's stela dropped as the lead clue (its town is Iu-mitru); the painted linen (3600 – 3350 BCE, Turin), the radiocarbon-dated tattooed bodies, the Fourth Dynasty papyri and the Nubian soldiers' stelae, in prose |
| `eg-153` Societal collapse | 3 | 8 → 7 | "Egypt's nadir", the Seventh and Eighth Dynasties' span, struck; Butzer (unreachable) out with its claims; Hoyer et al., Moeller and Morris in; the famine boasts read both ways |
| `eg-154` Dendera | 3 | 7 → 8 | A Digital Library of India scan and Pliny out; Pepi I as the ministry states it; the temple's foundation on 16 July 54 BCE (Aubourg, in French) in prose; Strabo's crocodile hunters |
| `eg-155` Ancient Egyptian funerary texts | 4 | 6 → 7 | The democratisation questions left to `eg-710`; the genre's first and last attestations (c. 2350 BCE, c. 200 – 300 CE) from the Oriental Institute's timeline after Shaw |
| `eg-156` Coffin Texts | 3 | 7 → 8 | "In use c. 2160 – 1640" (Shaw's start of the period and one Met coffin's end) replaced by "First attested c. 2170 BCE" (the same timeline); Breasted's "half from the Pyramid Texts" corrected to Dorman's "a third"; Winlock (Digital Library of India) out |
| `eg-157` Qaw el-Kebir | 5 | 5 → 6 | Montonati 2024 (free from Archaeopress) the main source; "modelled on Mentuhotep's temple" (Smith, a banned scan) dropped; Petrie's Tenth Dynasty date given and rejected for the Twelfth |
| `eg-158` MMA 507 | 5 | 5 → 5 | "Burial c. 1961 – 1917", the Met's span for Senusret I's reign, struck; Winlock 1942 (Digital Library of India) replaced by his open 1928 report; the reassessment told from the Met's records |
| `eg-159` Complaints of Khakheperraseneb | 5 | 5 → 6 | "Composed c. 1900", on no page, struck; the copies dated as above; Erman (Digital Library of India) out |
| `eg-160` Admonitions of Ipuwer | 4 | 7 → 6 | Shaw's Middle Kingdom span as "Composed" struck; the copy's date; both readings attributed |

Read by eye. **Myth register**: the Admonitions of Ipuwer as history — confirmed with a correction: Gardiner (1909) allowed
that the text was written later and judged only that some real history lay behind it, so he is not the eyewitness reading's
champion (`eg-160`, `eg-153`); famine in the First Intermediate Period confirmed (`eg-153`, `eg-151`); a new provisional row
for Khufu as builder of Dendera's Hathor temple, a Ptolemaic tradition (`eg-154`). **For the owner**: the locator points of
`eg-154` and `eg-157` sit on the modern villages, not the sites; `eg-151`'s line is the period's span, not a life.

### B17 — `eg-161`–`eg-170`, the First Intermediate Period: the Dispute between a Man and his Ba to Hatnub (2026-12-04)

Five agents, two cards each; every draft read by eye, prechecked, spell-checked and footnote-checked before `batch.sh`
applied it; of 96 cited URLs (53 distinct) one gave no answer from here (`eg-162`'s Demidchik article on steps.ranepa.ru,
kept from the old card, the agent's saved copy read), no citation mismatch; every field equal to its draft but the benign
`undatable: false` on `eg-163`. One is protected (`eg-168`, its line Shaw's, confirmed by the Bibliotheca Alexandrina and the
ministry): no date line in its patch, the 45 lines diffed after the apply (none differs). Lead edits: three sentences that
opened on a number word reworded (`eg-161`, `eg-165`, `eg-166`). The `S.chip?` notes on `eg-161` and `eg-168` are false
positives (English articles in a German-titled journal and the French-titled *Annales du Service*). `eg-169` has no locator,
as before: Thinis is unlocated. Ten glossary entries rewritten.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-161` Dispute between a Man and his Ba | 4 | 6 → 6 | The empty line now the Berlin museum's date for P 3024, "Copied c. 1853 – 1806 BCE"; Erman (Digital Library of India), Wilson and Gardiner 1909 out; the Mallorca fragments of the lost opening and the composition debate |
| `eg-162` Teaching for King Merykara | 4 | 6 → 6 | Line empty (no page prints a BCE date for any copy); the father's name lost in a gap, "perhaps a Khety"; the Thinis regret, the hymn to the creator and Khamwese's colophon as clues |
| `eg-163` Eloquent Peasant | 4 | 7 → 6 | "Copied c. 1976 – 1794 BCE", Berlin's date for P 3025; banned scans and the unsourced "430 lines" out; Khunanup and Nemtynakht not named, no saved page printing them |
| `eg-164` Wepwawet | 5 | 5 → 7 | Budge's south/north reading out; Hepzefi's and Khety I's clues dropped; Diodorus's wolves told in his voice |
| `eg-165` Aamu | 4 | 6 → 6 | The Beni Hasan inscription's 37 against the painting's 15, "arriving to trade" one reading among several; the Admonitions and Merykara passages dropped, unread |
| `eg-166` Medjay | 4 | 6 → 6 | The Hatnub graffiti, a Coptic "soldier" and a Beja ancestry dropped as unsourced; the Pan-Grave link told as a debate (Liszka) |
| `eg-167` C-Group culture | 4 | 6 → 8 | "In use c. 2250 – 1500", on no open page for the culture, struck; Adams 1977 (an upload of a book in copyright) out with its 1,484 graves; Griffith 1921 for Reisner's label |
| `eg-168` Mentuhotep II | 3 | 7 → 9 | Protected line kept (Shaw's); his Horus names from Darnell and Naville, the unsourced middle name dropped; the Bab el-Hosan box named only "a King Mentuhotep"; the Shatt er-Rigal relief and Sety I's list as clues |
| `eg-169` Thinis | 4 | 6 → 6 | Banned scans and Waddell out; unlocated, probably under Girga, its cemeteries at Naga ed-Deir; Manetho's Thinite kings doubted; three new phrasings (the old main question was `eg-148`'s) |
| `eg-170` Hatnub | 5 | 5 → 5 | The governors' graffiti no longer dated to the First Intermediate Period as fact (Enmarch and Gourdon 2023: contested); the ramp and Pepi II's census left to `eg-114` and `eg-131` |

Read by eye. **Myth register**: Merykara confirmed as literature with corrections (`eg-162`); the Eloquent Peasant confirmed as
literature (`eg-163`); Diodorus's Lykopolis wolves told as his (`eg-164`). **For the owner**: `eg-167`'s span, if one is wanted,
is printed only as a thesis title (Anderson, c. 2200 – 1500 BCE); `eg-165` and `eg-166` still carry the tag "first
intermediate period", which no longer fits their text.

### B18 — `eg-171`–`eg-180`, the Middle Kingdom: the Prophecy of Neferti to Senusret I (2026-12-04)

Five agents, two cards each; every draft read by eye, prechecked, spell-checked and footnote-checked before `batch.sh`
applied it; all 89 cited URLs (47 distinct) answered, no citation mismatch; every field equal to its draft but the benign
`undatable: false`. Five are protected (`eg-172`, `eg-173`, `eg-174`, `eg-176`, `eg-180`): no date line in their patches,
the 45 lines diffed after the apply (none differs). Lead edits: `eg-178`'s phrasing on the pupils' copies and `eg-180`'s main
question and third phrasing reworded (a clue another card owns, and a sentence opening on a number word). `eg-177` has no
locator, as before: Itjtawy has never been found. Ten glossary entries rewritten.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-171` Prophecy of Neferti | 4 | 6 → 6 | Line empty (no page prints a BCE date for P. Hermitage 1116 B: "the 18th Dynasty", a regnal year of Amenhotep II); Erman (Digital Library of India) out; Gardiner 1914, the Hermitage's own account and Stauder 2013 for the text, the copy and the dating debate |
| `eg-172` Meketre | 4 | 7 → 6 | Protected line kept; seven Met records cut to two, Winlock 1942 (Digital Library of India) out for his own 1920 Met *Bulletin* report; David 2021 for TT 280 and the date debate; the avenue's length dropped (the scan garbles it) |
| `eg-173` Kawit | 5 | 5 → 5 | Protected line kept; Naville 1907 read on the page; Winlock 1942 out; the claim that her title "can hardly have meant what it says" (no page makes it) replaced by Naville's own reading; the shaft depth dropped (printed in feet only) |
| `eg-174` Mentuhotep IV | 5 | 6 → 5 | Protected line kept; Ryholt on the Turin list's lacuna of seven years, Breasted's Hammamat translation for the quarry expedition; the mother-as-regent guess and the Konosso tablet dropped (Petrie 1897, not re-verified) |
| `eg-175` 12th Dynasty of Egypt | 3 | 7 → 8 | "Ruled c. 1981 – 1800 BCE" (the Met's start and an unsourced end) → Shaw's c. 1985 – 1773 BCE, the Art Institute's table, a dynasty card's own span; Manetho from Cory (seven kings), the Turin total re-sourced to Breasted, the Sothic date told as a debated anchor, co-regencies as debated |
| `eg-176` Amenemhat I | 3 | 7 → 7 | Protected line kept; "the conventional chronology used by the Met" corrected: 1981 – 1952 is the Met's own, Shaw's 1985 – 1956 given beside it; Manetho's king "murdered by his eunuchs" dropped (Cory prints it of the second Ammanemes); Neferti's Ameny and Sinuhe left to their cards |
| `eg-177` Itjtawy | 4 | 6 → 6 | "Founding c. 1981 – 1952, under Amenemhat I / Peak 12th – 13th Dynasties" (a reign and two dynasties as dates) struck, line empty; Erman–Blackman (Digital Library of India) and three uploaded Met records out; Arnold and Jánosi in the Met's open PDFs for Lisht |
| `eg-178` Instructions of Amenemhat | 4 | 6 → 6 | Empty line → "Copied c. 1543 – 1080 BCE", Vachala's range for the school copies of the 18th – 20th Dynasties (the prose says "most surviving copies": a Berlin copy is later); Erman–Blackman and Waddell out, Cory in; the murder in the bedchamber told as the text's, and argued |
| `eg-179` Satire of the Trades | 4 | 6 → 6 | Empty line → "Copied c. 1500 – 550 BCE", Vachala's span for the copies; the half of the old card on `eg-178`'s text dropped; "complete in two papyri" → only Sallier II complete; Stauder's linguistic dating beside the conventional one |
| `eg-180` Senusret I | 3 | 7 → 7 | Protected line kept; "about 1961 to 1917 on the conventional chronology" corrected: it is the Met's, Shaw's 1956 – 1911 given beside it; Waddell and five uploaded Met records out; Sinuhe, the leather roll, the Buhen stela and the co-regency left to their cards; Ameni's tomb and the ten Lisht statues as clues |

Read by eye. **Myth register**: Neferti confirmed as literature (`eg-171`); the Instruction of Amenemhat and the king's murder
confirmed as literature, the murder argued (`eg-178`); Herodotus's Sesostris told as Herodotus's (`eg-175`, `eg-180`). **For
the owner**: the protected lines of `eg-172` (tomb models, c. 1981 – 1975), `eg-173`, `eg-174`, `eg-176` and `eg-180` are the
Metropolitan Museum's reckonings, not Shaw's (Mentuhotep IV 1992 – 1985, Amenemhat I 1985 – 1956, Senusret I 1956 – 1911 in
Shaw); `eg-176`'s co-regency row (c. 1961 – 1952) is printed on no page the agent could open. `eg-180`'s main question (the
Heliopolis obelisk) shares its clue with `eg-214`'s first phrasing — the obelisk is the king's best-known monument, so
`eg-214` should steer when its batch comes. `eg-177`: Itjtawy unlocated; a point, if one is wanted, would be a guess at Lisht.

### B19 — `eg-181`–`eg-190`, the Middle Kingdom: the Story of Sinuhe to Djehutihotep (2026-12-04)

Five agents, two cards each; every draft read by eye, prechecked, spell-checked and footnote-checked before `batch.sh`
applied it; of 102 cited URLs (47 distinct) all answered, and one source (`eg-189`'s de Morgan) was read as having none
because "[in French]" stood before the full stop — moved behind it, as the house form has it; no citation mismatch; every
field equal to its draft but the benign `undatable: false`. Five are protected (`eg-183`, `eg-184`, `eg-188`, `eg-189`,
`eg-190`): no date line in their patches, the 45 lines diffed after the apply (none differs). Lead edits: two sentences that
opened on "One" reworded (`eg-185`, `eg-187`), "12th Dynasty" spelt out in `eg-188`'s main question, and one of `eg-185`'s
sentences shortened after the apply (mean sentence length 0.1 over). The `Q.sibling` note on `eg-188` (a hidden tomb at Abydos
beneath the Mountain-of-Anubis, 43% against `eg-440`'s El Qurn) is kept: another place, another king. Ten glossary entries
rewritten.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-181` Story of Sinuhe | 3 | 7 → 7 | Empty line → "Copied c. 1807 – 1798 BCE", the Berlin museum's date for P 3022 (B), the fullest copy; the old dynasty dating of the papyrus and "into the Ramesside age" out; Retenu → the house form Retjenu; Gardiner 1916 for the text, the reigns from Shaw in prose |
| `eg-182` White Chapel | 4 | 6 → 6 | "Built c. 1971 – 1926 BCE" (Senusret I's reign on Digital Karnak's scheme) and a size row struck, line empty; the rebuilding of 1937 – 1938 in prose; the nome list, the double throne and the change to a bark station as clues |
| `eg-183` Amenemhat II | 4 | 6 → 6 | Protected line kept: the Met's 1919 – 1885, Shaw's 1911 – 1877 beside it, attributed; Khentkhetwer's Punt voyage left to `eg-888`; the Memphis annals (Iwai and Iasy, the 1,554 captives) and the Tod treasure as clues; Marcus cited with Crossref's year |
| `eg-184` Senusret II | 4 | 6 → 7 | Protected line kept: the Met's 1887 – 1878, Shaw's 1877 – 1870 beside it; Breasted's "50 years of prosperity" out; Hapu's Aswan inscription, the Wadi Gasus stela and Ramesses II's stone-robbing at Lahun as clues |
| `eg-185` Lake Moeris | 4 | 6 → 6 | Line empty on purpose (the one dated level, the geologists' Moeris stage of 5.4 – 4.0 thousand years ago, is a lake older than Herodotus's; in prose, attributed); Diodorus's and Herodotus's details untangled; the Amenemhat III reservoir attributed to Brown (1892), who called it speculation |
| `eg-186` El Lahun | 4 | 6 → 7 | "Built c. 1887 – 1878 BCE" (the Met's reign span) struck, line empty, both reigns in prose; Petrie's distances out; the rock core, the shafts to the south and the town's plan as clues |
| `eg-187` Lahun Papyri | 4 | 6 → 6 | Line empty (no page dates the archive); the household lists corrected from Griffith (the old card garbled Hera's family); the Sothis letter as an anchor with a span, not a pin; the hymns left to `eg-915` |
| `eg-188` Senusret III | 3 | 7 → 8 | Protected line kept: the Met's 1878 – 1840, Shaw's 1870 – 1831 beside it; the old main question was `eg-194`'s Semna clue word for word, replaced (the mature face, the cataract canal of year 8, the Abydos tomb); the co-regency told as debated |
| `eg-189` Khnumhotep III | 5 | 6 → 8 | Protected line kept; the Beni Hasan son and the Dahshur vizier no longer the same man as fact (a register rates the link weak); the Aamu painting left to `eg-165`; de Morgan's Dahshur report for the mastaba |
| `eg-190` Djehutihotep | 5 | 7 → 8 | Protected line kept; Hatnub left to `eg-170`; the colossus's unsourced 7 m and 60 – 80 tonnes dropped for the text's 13 cubits; "born under Amenemhat II, died under Senusret III" attributed to Griffith and Newberry |

Read by eye. **Myth register**: the Story of Sinuhe confirmed as literature with the Berlin museum's dates (`eg-181`);
Herodotus's Lake Moeris confirmed and told in his voice (`eg-185`). **For the owner**: the protected lines of `eg-183`,
`eg-184`, `eg-188`, `eg-189` and `eg-190` are the Metropolitan Museum's reckonings, not Shaw's (Amenemhat II 1911 – 1877,
Senusret II 1877 – 1870, Senusret III 1870 – 1831); `eg-184`'s "Death c. 1878 BCE" only repeats the Met's end year, and
`eg-189`'s and `eg-190`'s lines are reign bounds standing in for an office and a life no source dates (`eg-189`'s tomb names
Amenemhat III's pyramid, so its 1840 may be too early). `eg-182`'s locator marks the whole of Karnak (the chapel stands in
the Open Air Museum).

### B20 — `eg-191`–`eg-200`, the Middle Kingdom: Wawat to the 13th Dynasty (2026-12-04)

Five agents, two cards each; every draft read by eye, prechecked, spell-checked and footnote-checked before `batch.sh`
applied it; all 91 cited URLs (44 distinct) answered, no citation mismatch; every field equal to its draft. Two are protected
(`eg-196`, `eg-199`): no date line in their patches, the 45 lines diffed after the apply (none differs). Lead edits: two
sentences that opened on "One" reworded (`eg-195`, `eg-198`), `eg-195`'s first phrasing freed of a number written as words,
and a broken sentence in `eg-193`'s background mended. `eg-191` has no locator: Wawat is a region. Ten glossary entries
rewritten.

| card | bar | sources | the main changes |
|---|---|---|---|
| `eg-191` Wawat | 5 | 8 → 5 | "Conquered c. 1981 – 1840 / Held until c. 1650" (two Met reigns and a period's start) struck, line empty; the Korosko inscription, Thutmose III's impost and the deputy at Aniba as clues; the fortress inspection left to `eg-184` |
| `eg-192` Mirgissa | 5 | 7 → 5 | "Built c. 1887 – 1878" (Senusret II's reign) and a size row struck, line empty; three Digital Library of India scans out; Iken, the slipway, the arsenal and the execration deposit with its human sacrifice (Ritner, hedged by Dumouchel) |
| `eg-193` Buhen | 4 | 8 → 7 | "Fortress built c. 1965 – 1920 BCE" struck (no page dates the building), line empty; Gardiner 1916 (Digital Library of India) out; the Old Kingdom town, the move to settlers and the temple taken to Khartoum as clues; the builder told two ways (EES; Ferreira) |
| `eg-194` Semna | 4 | 6 → 7 | Reign-span rows → "Stela set up c. 1860 BCE", the Berlin museum's date for the year-16 stela ÄM 1157; the flood records run on to Nerikare, 27 over some 70 years (Neale 2024); the clues of `eg-188`, `eg-192`, `eg-195` and `eg-961` kept out |
| `eg-195` Semna Despatches | 5 | 6 → 5 | "Written c. 1855 – 1808" (Amenemhat III's reign on the ministry's figures) struck, line empty (the British Museum's record could not be read); Gardiner 1916 out, Graves's open thesis in; the 2016 fragments and the Semna West office reading |
| `eg-196` Amenemhat III | 3 | 7 → 8 | Protected line kept: the ministry's 1855 – 1808 (not "conventional", as the old card had it), Shaw's 1831 – 1786 beside it; Waddell out, Cory's Lachares (not "Lamares") in; the Semna flood records and Lake Moeris left to their cards |
| `eg-197` Labyrinth of Egypt | 4 | 7 → 7 | Reign, size and a vague Ptolemaic row struck, line empty; Waddell, Breasted and the ministry page out; Blom-Böer's catalogue of 217 fragments; Herodotus, Strabo, Diodorus and Pliny each in his own voice; the geophysics as two disputed claims |
| `eg-198` Tanite sphinxes | 5 | 6 → 6 | "Carved c. 1855 – 1808" (the reign) struck, line empty; the erased name "read as" Apepi's; the history of the Hyksos attribution and its undoing (Mariette, de Rougé, Golenischeff) |
| `eg-199` Sobekneferu | 4 | 6 → 7 | Protected line kept: Hayes's table (1782 – 1778), Shaw's 1777 – 1773 beside it; Cory's Skemiophris; the glossary's "late 19th century BCE", which no reckoning supports, redrafted |
| `eg-200` 13th Dynasty of Egypt | 4 | 7 → 7 | "Ruled c. 1795 – 1650 BCE" → Shaw's c. 1773 – 1650 BCE, the Art Institute's table, a dynasty card's own span ("after 1650" in the prose); the Itjtawy clue out; Papyrus Boulaq 18 and Haankhef's sons as clues; the Hor ka statue left to `eg-950` |

Read by eye. **Myth register**: Herodotus's Labyrinth confirmed and told in the ancient writers' voices (`eg-197`); Manetho's
Labyrinth builder told as Manetho's (`eg-196`); the Hyksos sphinxes added and confirmed as a chapter of scholarship (`eg-198`).
**For the owner**: `eg-196`'s protected line is the ministry's, `eg-199`'s Hayes's (Shaw: 1831 – 1786, 1777 – 1773).
`eg-192`'s locator point looks like Semna's, not Mirgissa's, and `eg-193`'s and `eg-194`'s points mark drowned sites.
`eg-198`'s line could carry a museum's "Dated c. 1831 – 1786 BCE" (the Waldenburg photo record), but it is the reign on
Shaw's table, so it is left out.

### The second hundred, in sum

`eg-101`–`eg-200` (the rest of the Old Kingdom, the First Intermediate Period and the Middle Kingdom to the 13th Dynasty) are
done: 650 sources became 656 and 92 glossary entries were rewritten. `eg-audit.js --range=eg-101:eg-200` reads no card clean
only because every card carries `W.count` (Think it through is retired, a note) and 57 have no picture (pictures stayed
paused); beyond those it finds 4 `L.missing` (`eg-133` Yam, `eg-169` Thinis, `eg-177` Itjtawy, `eg-191` Wawat: an unlocated
land, an unlocated town, an unfound city and a region, none with a locator before), 2 `Q.sibling` leads read and kept
(`eg-180` and `eg-214`, the Heliopolis obelisk, for `eg-214` to steer; `eg-188` and `eg-440`, another place) and 3 `S.chip?`
false positives (English articles under a foreign-titled journal or report: `eg-119`, `eg-161`, `eg-168`).
`check-eg-spellings.js` reads two cards with a variant, both Manetho's own forms told as his (`eg-126`'s Onnos, `eg-129`'s
Othoes). Fifty agents worked two cards each, never more than ten at once, with a running USED CLUES list in their brief; one
was resumed to cite a figure it had left unsourced (`eg-130`). Each batch was applied alone, verified field by field against
its drafts, diffed for the protected lines (45, none changed in any apply) and checked against the style count (461 before,
461 after every batch), then committed with its ledger, chronology rows and pins.

What the hundred found, again and again:
- **A reign as a date.** The first hundred's fault was the dynasty; this hundred's was the king. A pyramid "Built c. 1887 –
  1878", a fortress "Built c. 1965 – 1920", a lake, a chapel, a papyrus, a city and a set of sphinxes each dated by the reign
  of the king who made or used them — usually on the Metropolitan Museum's figures, called "conventional". 28 lines were
  emptied; 6 empty lines gained a date a page prints for the thing itself (a museum's date for a papyrus or a stela, a
  scholar's range for the copies of a text).
- **The Met's chronology called Shaw's.** Most protected lines of the Old and Middle Kingdom rulers are the Metropolitan
  Museum's reckonings, a few the ministry's or Hayes's. They stand as the other thread wrote them, each background now
  names whose they are and gives Shaw's beside it, from the Art Institute's table or, king by king, the Bibliotheca
  Alexandrina's list after Shaw 2000 (the Art Institute prints only the kings in its catalogue).
- **Literature told as history.** Neferti, Merykara, the Eloquent Peasant, Sinuhe, the Instruction of Amenemhat, the Satire
  of the Trades, Khakheperraseneb and the Admonitions are now dated by their own copies (or left empty where no page prints a
  year) and told as literature; Amenemhat I's murder is the Instruction's, and argued.
- **Banned sources.** The Digital Library of India (Erman, Gardiner 1916, Winlock 1942, Edwards), archive.org uploads of
  Met records and of books in copyright, and Waddell's Manetho, replaced by Cory throughout (whose excerpts say Lachares, not
  "Lamares", and give the murder by eunuchs to the second Ammanemes, not Amenemhat I).
- **Sibling clues.** A card's main question was often another card's clue word for word (Senusret III's Semna stela was
  `eg-194`'s, Thinis's question was `eg-148`'s); each was replaced.

**The conventional periods**: the Sixth Dynasty, the First Intermediate Period, the Middle Kingdom and the Second
Intermediate Period are confirmed from the Art Institute's table. The Old Kingdom row stays provisional: the same table, which
follows Shaw elsewhere, prints it as c. 2686 – 2125 BCE, not c. 2686 – 2160 — for the owner (`docs/egypt-chronology.md`).

**The myth register**: confirmed — Pepi II's long reign, Merykara, the Eloquent Peasant, Neferti, the Instruction of
Amenemhat, Sinuhe (with the Berlin museum's dates), Herodotus's Lake Moeris and Labyrinth, the Admonitions (with the Gardiner
correction); added — Teti murdered by his guards and Khufu the builder of Dendera (both still provisional), the Hyksos
sphinxes (confirmed).

**Timelines** moved with their lines: `eg-139` (`set-timeline.js`, at -2200). The rulers' timelines follow their protected
lines, which did not change.

**For the owner**: the protected lines that are not Shaw's (each listed in its batch's "For the owner" paragraph:
`eg-172`–`eg-176`, `eg-180`, `eg-183`, `eg-184`, `eg-188`–`eg-190`, `eg-196`, `eg-199` and those of B11–B16); `eg-176`'s
co-regency row, printed on no page found; `eg-150`'s "about 2100", unsourced, kept in the prose because its protected line carries it.

**The merge of main (2026-12-04)**: main had rewritten the main question of 20 of this hundred's person cards to ask about
the whole career (its "885 cards about a person" change) and italicised foreign words. The career questions were adopted, the
refined phrasings and backgrounds kept, and each career question was checked against the refined background: claims the
batches had dropped were taken out again (`eg-174`'s Konosso tablet; `eg-183`'s and `eg-184`'s Sinai mines, Nubian gold and
Punt; `eg-180`'s ten-year co-regency; `eg-196`'s "most fertile area in Egypt"), `eg-199`'s daughter of Amenemhat III became
"perhaps", Abu Gurab became the house Abu Gorab, and reign lengths in years were reworded (`Q.date`). The italics were carried
onto the new text (`akh`, `heb-sed`, `deben`, `nemes`); main's new locators and places on `eg-122`–`eg-130` and `eg-182` were
taken as they are.

### Locators, the second hundred

Locators stayed paused with the pictures (Wikipedia's API answered 429). The agents judged each point from its coordinates
and label only. To fix when the locator pass comes: `eg-192` Mirgissa's point looks like Semna's; `eg-138`'s point, labelled
"Giza", lies between the pyramids of Khufu and Khafre, not on the West Field; `eg-140`'s label should read Coptos, not Qift;
`eg-154`'s and `eg-157`'s points sit on the modern villages, not the sites; `eg-182` the White Chapel's marks the whole of
Karnak. `eg-193` Buhen and `eg-194` Semna mark sites now under Lake Nasser, which is right. No locator for `eg-133`, `eg-169`,
`eg-177` and `eg-191`; Itjtawy's point, if one is wanted, would be a guess at Lisht.
