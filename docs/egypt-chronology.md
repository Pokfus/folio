# Ancient Egypt — the chronology the collection commits to

The dates, conventions and name spellings the Ancient Egypt collection (`egypt`, `eg-001`–`eg-1000`) uses, in
ONE place, so that no two cards disagree about when something happened or how a name is spelled. Written in
Nov 2026 as Batch 0 of the refinement audit (`docs/egypt-refinement-audit.md`), on the model of
`docs/china-chronology.md` and `docs/rome-chronology.md`.

**Every date line and every date in a background must agree with this file.** Where a card needs a date this
file does not carry, add the row here in the same commit as the card, with the source it came from. Where a
card's own research shows a row here is wrong, correct the row and grep the collection for the old figure on
the day — a correction does not travel on its own. A row is only ever added from a source a batch actually
read; nothing here is carried over from the bulk-written cards unchecked.

`node .claude/eg-audit.js` reads the `chronology-pins` block at the foot of this file and reports any pinned
card whose date line does not carry its pinned figures. `node .claude/check-eg-spellings.js` reads the
Spellings table and reports any variant a card's own voice uses.

**Personal edits are open to correction.** Apply the current audit rules to every card. Older snapshots
below describe previous batches. Update the chronology, pins, timelines, glossary and affected cards in
every collection together when the evidence supports a change.

## Conventions

**Egyptian chronology is a construct, not a record** (`docs/egypt-card-plan.md`, "Dates, names and
spellings"). It is built from king lists, regnal-year notations, a handful of astronomical observations and
radiocarbon, and reputable scholars date the Old Kingdom decades apart. So the collection follows ONE
published conventional chronology, says that it is conventional, and gives ranges.

**The convention is the chronology of Ian Shaw, ed., *The Oxford History of Ancient Egypt* (Oxford University
Press, 2000)** — its period and dynasty table. It is chosen because the collection was written to its
figures (the Third Dynasty from 2686 BCE, the Fourth from 2613, the Late Period from 664) and because its
period names are the ones the plan's decks use. Its rivals are named where a card needs them: Erik Hornung,
Rolf Krauss and David Warburton, eds., *Ancient Egyptian Chronology* (Brill, 2006), and the radiocarbon
models (Bronk Ramsey and others 2010; Dee and others 2013 for the First Dynasty, open access in the
*Proceedings of the Royal Society A*). The Oxford History is in copyright and is not cited from a scan:
**a row below is taken from a page a batch read that prints the figure** — a museum or university page that
reproduces the Oxford History's table, an open article that quotes it — and the prose says it is "the
conventional chronology" or says that another chronology or model differs ("a radiocarbon model puts it…", "an older
table gives…"), and the footnote names whose it is. **The prose never names a modern scholar** (2026-12-05, on
request: "Richard Parker combined it…", "Rolf Krauss put it…", "Dee and others' model" are faults; `B.modern-scholar`,
`.claude/scholar-names.js`, docs/card-authoring.md "Background").

| case | write | not | why |
|---|---|---|---|
| a year before 664 BCE | a range or `c.`: `c. 2686 – 2613 BCE`, `c. 2589 BCE` | `2589 BCE` bare | before the Twenty-sixth Dynasty no Egyptian year is fixed; a bare year claims a precision no one has |
| a year from 664 BCE on | `664 BCE`, `525 BCE`, `332 BCE`, `30 BCE` | `c. 664 BCE` | 664 BCE, the accession of Psamtik I, is where Egyptian years are generally held to become secure; a batch confirms it from a page |
| the era | `BCE` and `CE` | `BC`, `AD` | site-wide (`check-style.js` refuses "AD"); a quotation or a title keeps its own form |
| an approximate range | `c. 3200 – 3000 BCE` | `c. 3200 – c. 3000 BCE` | a `c.` inside a range breaks the era's leftward carry |
| a period or dynasty's dates | the conventional range, e.g. the Old Kingdom `c. 2686 – 2160 BCE`, with "on the conventional chronology" in prose | a dynasty's dates as if recorded | a dynasty is Manetho's scheme (c. 280 BCE) laid on a reckoning |
| a dynasty or reign AS a date | the years themselves, with the dynasty in prose ("under Sneferu, c. 2613 – 2589 BCE on the conventional chronology") | `Sneferu's reign`, `Old Kingdom`, `Dynasty 2` as a label or a value | a label names no man, place, text, dynasty or state (`D.eg-dynasty`, `D.eg-name?`) |
| a regnal year | the year as the source gives it ("year 13 of Den") in prose; a BCE year only where a page prints it | a BCE year computed by the writer | a conversion is a figure no source gives |
| a radiocarbon result | the range as published, with its probability where given ("one radiocarbon model, 68%"): `c. 3111 – 3045 BCE` on the line, the model's authors in the footnote only | a modelled range as the conventional date; a mean as a year | radiocarbon is a measurement with an interval, not a year |
| calibrated and uncalibrated | `BP` as the source prints it, or BCE as the source prints it — never converted by the writer | cal BP turned into BCE by subtraction | the China run's `cnh-042`, `cnh-047` fault |
| deep time | the compact form: `c. 40,000 – 35,000 BP`, `c. 9000 – 7600 BCE`, `c. 15,000 – 5,500 BP` | "40,000 years ago" in a question | questions carry no dates at all |
| a text, monument or object | its own making or first attestation (`Made`, `Carved`, `Written`, `Copied`, `Attested`) | a king's reign as its date; an excavation year | the date of the thing, not of its owner or its finder |
| an excavation, purchase or arrival | a `Found` / `Acquired` row only AFTER the thing's own date | a discovery row first, or alone | a discovery year sorts the card into the modern period (`D.eg-found-first`) |
| a modern edition, translation, reprint or listing | nothing on the line | `Published 1906` (Breasted), `Translated 1940` (Waddell) | the line dates the past (`D.eg-modern-row?`) |
| a disputed date | two rows (`Dated` / `Also dated`), or in prose "one table puts it…; radiocarbon puts it…" (X and Y an ancient writer, a museum, a method — never a modern scholar) | `X or Y` in one value; `Or` as a label | one value a row (`D.eg-or`) |
| legend | `Attested` with the text's date (Herodotus c. 430 BCE, Manetho c. 280 BCE) | Menes's "founding" as a year | a story is dated by the text that tells it |
| no date a source gives | omit it | an estimate | never estimated |

Questions carry **no dates at all** — no year, century, millennium, decade or "years ago". Period names (the
Predynastic, the Old Kingdom, the First Dynasty) are fine in a question.

A date line's label is ≤ 16 characters and names **no man, place, text, dynasty or state**: `Attested`, not `In Herodotus`; `Made`, not `Den's new title`; `In use`, not `Old Kingdom`. Use the four key facts in `docs/date-lines.md`, including non-numeric facts.

**Modern labels are flagged as modern** wherever a card uses them: "Predynastic", "Dynasty 0" (a modern
scholars' term for the kings before the First Dynasty), the culture names taken from type sites (Badarian from el-Badari,
Naqada from Naqada, Maadi–Buto from two sites, Faiyum A, Merimde, El Omari), "Naqada I–III" (Werner Kaiser's
phases, refined by Stan Hendrickx), and the dynasties themselves (Manetho's scheme, c. 280 BCE). "Early Dynastic",
"Old Kingdom", "Intermediate Period" are 19th- and 20th-century labels too; a card says so where the label is
the subject.

### The conventional periods (provisional)

The Oxford History's table as the collection uses it. **Each row is PROVISIONAL until a batch confirms it
from a page that prints it**, and is marked so with the batch and the source.

| period | conventional dates | state |
|---|---|---|
| Badarian | c. 4400 – 4000 BCE | confirmed B3 (Köhler 2011, after Hendrickx; `eg-027`) |
| Naqada I | c. 4000 – 3500 BCE | confirmed B3 (the Ministry of Tourism and Antiquities' page; `eg-029`) |
| Naqada II | c. 3500 – 3200 BCE | confirmed B3 (the same page; `eg-030`) |
| Naqada III / "Dynasty 0" | c. 3200 – 3000 BCE | confirmed B4 (the Cleveland Museum of Art's record; `eg-031`) |
| Early Dynastic Period (First and Second Dynasties) | c. 3000 – 2686 BCE | confirmed B6 (the Art Institute of Chicago, after Shaw; `eg-056`) |
| First Dynasty | c. 3000 – 2890 BCE | confirmed B6 (a timeline that names Shaw; `eg-057`) |
| Second Dynasty | c. 2890 – 2686 BCE | confirmed B7 (Muhs 2016, after Shaw; `eg-067`) |
| Old Kingdom (Third to Eighth Dynasties) | c. 2686 – 2160 BCE | provisional — the Art Institute of Chicago's table, which follows Shaw for every other row, prints the Old Kingdom as c. 2686 – 2125 BCE; for the owner (B11–B20) |
| Third Dynasty | c. 2686 – 2613 BCE | confirmed B10 (the Art Institute of Chicago, after Shaw; `eg-092`) |
| Fourth Dynasty | c. 2613 – 2494 BCE | confirmed B10 (the same page; `eg-098`) |
| Fifth Dynasty | c. 2494 – 2345 BCE | confirmed B9 (the Art Institute of Chicago, after Shaw; `eg-082`) |
| Sixth Dynasty | c. 2345 – 2181 BCE | confirmed B13 (the Art Institute of Chicago, after Shaw; `eg-128`) |
| First Intermediate Period | c. 2160 – 2055 BCE | confirmed B15 (the Art Institute of Chicago, after Shaw; `eg-150`, `eg-153`) |
| Middle Kingdom | c. 2055 – 1650 BCE | confirmed B20 (the Art Institute of Chicago, after Shaw; `eg-147`, `eg-175`, `eg-200`) |
| Second Intermediate Period | c. 1650 – 1550 BCE | confirmed B16 (the Art Institute of Chicago, after Shaw; `eg-159`) |
| New Kingdom | c. 1550 – 1069 BCE | confirmed Dec 2026 (the Bibliotheca Alexandrina's kings list, which names Shaw 2000 as its source: its 18th, 19th and 20th Dynasties, 1550 – 1069) |
| Figured ostraca in Theban collections | New Kingdom c. 1550 – 1069 BCE, Ramesside c. 1295 – 1069 BCE. Turin dates Cat. 7052 to 1292 – 1077 BCE and the Met dates 26.7.1453 to c. 1200 – 1080 BCE. | Haring 2020 on the uncertainty of the dates, Bibliotheca Alexandrina for the periods, Museo Egizio and the Met for their own chronologies (`eg-943`) |
| Third Intermediate Period | c. 1069 – 664 BCE | confirmed Dec 2026 (the same list) |
| Late Period | 664 – 332 BCE | confirmed Dec 2026 (the same list) |
| Ptolemaic Period | 332 – 30 BCE | confirmed Dec 2026 (a second kings list that names Shaw as its source; see "The 26th Dynasty to the Ptolemies") |
| Roman Egypt | 30 BCE – 395 CE | confirmed Dec 2026 (the same list) |

## Spellings

Decided in Batch 0 (Nov 2026) from the plan's rule (`docs/egypt-card-plan.md`, "Dates, names and
spellings"): **the Egyptian form is the head word and the Greek or Latin form a reported variant or an
alias** — Khufu not Cheops, Djoser not Zoser, Amenhotep not Amenophis — **except where the Greek form IS the
English** (Thebes, Memphis, Heliopolis, Osiris, Isis, Horus, the Nile). **Ramesses** is the house form, with
Rameses and Ramses as aliases. **Sites take the name the scholarship uses** (Giza, Saqqara, Hierakonpolis,
Umm el-Qa'ab, Amarna), and the card says which is which in a clause where it matters (Hierakonpolis is the
Greek name of Nekhen; Inebu-hedj the Egyptian name behind Memphis). A Greek form may be NAMED as such in a
sentence ("the Greek Cheops", "Herodotus calls him Cheops"): the checker does not report it there.

**How it is checked.** `node .claude/check-eg-spellings.js [--range=eg-001:eg-100]` reads the table below and
reports a **reported variant** wherever it stands in a card's question, background, Think it through or date
line, or in the source list OUTSIDE a quoted or italic title (Breasted's *Ancient Records* and Petrie's reports
are cited as printed), and in the description of every glossary entry tagged `egypt` — unless the 48
characters before it name it as Greek, Latin or an ancient writer's form. Variants in the "aliases only" column
are legitimate in some sentences (an Egyptian place name beside its Greek one; a Horus name beside the
king's) and are not reported.

**Where a glossary slug already exists, its form is the house form** (a slug is never renamed); a variant
becomes an alias.

| house form | reported variants | aliases only (not reported) | note |
|---|---|---|---|
| Khufu | Cheops, Kheops, Suphis | Khnum-Khufu | |
| Khafre | Chephren, Khephren, Khafra | Ra-khaef | |
| Menkaure | Mycerinus, Mykerinos, Menkaura, Mencheres | | |
| Djoser | Zoser, Zozer, Djeser, Tosorthros | Netjerikhet | Netjerikhet is his Horus name, the one his monuments use; a card may give it |
| Sneferu | Snefru, Snofru, Seneferu, Soris | | |
| Djedefre | Radjedef, Dedefre, Radedef | | |
| Sekhemkhet | | Djoserteti | |
| Imhotep | Imouthes, Imuthes | | Imouthes is the Greek form of the deified Imhotep; named as Greek where used |
| Hor-Aha | Horus Aha | Aha | Aha is the short form the scholarship uses |
| Narmer | | | |
| Menes | Menas | Meni, Min | Menes is the Greek form and IS the English one; Meni the king lists' |
| Djer | Zer | Iti | |
| Djet | Uadji, Zet | Wadj | |
| Den | Udimu | Dewen | the slug is `Den_(pharaoh)` |
| Merneith | | Meritneith, Meretneith | the slug's form |
| Peribsen | | Seth-Peribsen | |
| Khasekhemwy | Khasekhemui | Khasekhem | |
| Unas | Wenis, Onnos, Onnus | Unis | |
| Amenhotep | Amenophis | | each king numbered: Amenhotep III |
| Thutmose | Tuthmosis, Thothmes, Thutmosis | | |
| Senusret | Sesostris, Usertesen | Senwosret | |
| Amenemhat | Amenemhet, Ammenemes | | |
| Mentuhotep | Montuhotep, Mentuhotpe | Nebhepetre | |
| Akhenaten | Akhenaton, Ikhnaton, Echnaton | Amenhotep IV | |
| Tutankhamun | Tutankhamen, Tutankhamon | | |
| Ramesses | Rameses, Ramses | | the plan's rule: Rameses and Ramses are aliases only, never the card's voice |
| Amun | Amon | Ammon, Amun-Ra, Amun-Re | Ammon is the Greek god's name and may be named as Greek |
| Aten | Aton | | |
| Ra | | Re | Re is the scholarship's other form; "Re" is too common a word to report |
| Thoth | Tehuti | Djehuty, Theuth | |
| Maat | | Ma'at | the slug's form |
| Osiris | | Wsir | Greek form, and the English one |
| Isis | | Aset | Greek form, and the English one |
| Seth | | Set | the slug is `Set_(deity)`; the card's voice says Seth, the scholarship's form; "Set" is too common to report |
| Thebes | | Waset, Luxor | Luxor is the modern town |
| Memphis | | Men-nefer, Inebu-hedj | |
| Heliopolis | | Iunu, On | |
| Hierakonpolis | Hieraconpolis | Nekhen | |
| Buto | Butus | Pe, Dep, Tell el-Fara'in | |
| Naqada | Nagada, Negadeh, Naqadah | Nubt | |
| Saqqara | Sakkara, Sakkarah, Saqqarah | | |
| Giza | Gizeh, Ghizeh | | |
| Faiyum | Fayum, Fayoum, Fayyum | | the live answer's form |
| Meidum | Maidum, Medum, Meydum | | |
| Dahshur | Dashur, Dahshour | | |
| Umm el-Qa'ab | Umm el-Qaab | | |
| Amarna | | Tell el-Amarna, Akhetaten | |
| Abydos | | Abdju | |
| Manetho | Manethon | | |
| Aegyptiaca | Aigyptiaka, Aegyptiaka | | |
| Turin King List | | Turin Canon, Turin Royal Canon, Royal Canon of Turin | the scholarship says "Turin Canon" as often; both are fine in prose |
| Palermo Stone | | Royal Annals | |
| Pschent | | Double Crown, sekhemty | |
| Sed festival | | heb-sed, Heb Sed | |
| Kush | Cush | | |
| Pepi | Pepy, Phiops, Piopi | Meryre, Neferkare | the slugs `Pepi_I_Meryre`, `Pepi_II_Neferkare`; Phiops is Manetho's form, named as his (B11–B20) |
| Teti | Othoes | | Othoes is Manetho's form, named as his |
| Userkaf | Usercheres, Weserkaf | | |
| Sahure | Sahura, Sephres | | |
| Nyuserre | Niuserre, Neuserre, Niuserra, Nuserre, Rathures | Ini, Izi | the slug is `Nyuserre_Ini` |
| Khentkaus | Khentkawes, Khentkaues | | |
| Khety | Akhtoy, Achthoes, Akhthoes, Kheti | | |
| Intef | Inyotef, Antef | | |
| Heracleopolis | Herakleopolis | Ihnasya el-Medina, Nen-nesut | the slug's form (`Heracleopolis_Magna`) |
| Itjtawy | Itj-tawy, Ithtowe, Itjtawi | | |
| Lisht | | el-Lisht | |
| Lahun | Illahun | El Lahun, Kahun | the slug is `El_Lahun`; Kahun is the town's name since Petrie and the papyri slug's (`Kahun_Papyri`) |
| Beni Hasan | Beni Hassan, Benihasan, Bani Hasan | | |
| Hatnub | | | |
| Merykara | Merikare, Merykare | | the slug's form (`Teaching_for_King_Merykara`) |
| Neferti | Neferty, Neferrohu | | |
| Ipuwer | Ipuur | | |
| Sobekneferu | Sebekneferu, Sobeknefrure, Scemiophris | Neferusobek | |
| Wepwawet | Upuaut, Wepawet, Ophois | | |
| Medjay | Medjai, Mazoi | | |
| Djehutihotep | Thuthotep, Djehutyhotep, Tehutihetep | | |
| Dendera | Denderah, Dendereh | Tentyra, Tentyris | |
| Qaw el-Kebir | Qau el-Kebir | Antaeopolis | |
| Meketre | Meketra | Meket-Re | |
| Kawit | Kauit | | |
| Ankhtifi | Ankhtyfy, Ankhtify | | |

## The first hundred (`eg-001`–`eg-100`)

Filled batch by batch, from the source each row names: the Nile and its land, the prehistoric sites, the
Predynastic cultures, the Early Dynastic kings and institutions, the first pyramids.

| event | the collection says | source |
|---|---|---|
| the African humid period (palaeoclimate, not the conventional chronology) | c. 14,500 – 5,000 BP | Peeters and others 2026 (`eg-010`); agrees with `wh-151` |
| the Palaeolithic in Egypt: first stone tools / the Taramsa child / the end | c. 500,000 years ago / c. 55,000 years ago / c. 10,000 years ago | Köhler 2011; Vermeersch and others 1998; Olszewski and others 2001 (`eg-012`) |
| Nazlet Khater: the mining (uncalibrated) / the grave, by tooth enamel | c. 33,000 BP / c. 38,000 years ago, ± 6,000 | Vermeersch and others 1984; López-Rey and others 2025 (`eg-013`) |
| Saharan rock art at the Gilf Kebir: the hunters' (Wadi Sura) style / the herd paintings (Riemer's Gilf B–C, calibrated) | c. 6500 – 4400 BCE / c. 4400 – 3500 BCE | Riemer 2013 (`eg-014`) |
| Nabta Playa: the occupation / the cattle mounds | c. 9300 – 3600 BCE / probably c. 5500 – 4650 BCE | Schild, Czekaj-Zastawny and Królik 2025, table 3.3 and chapter 4 (`eg-015`, `wh-154`) |
| African cattle pastoralism: the disputed bones of Nabta Playa and Bir Kiseiba (the El Adam phase, calibrated) / clearly tame cattle | c. 8600 – 7800 BCE / c. 6100 – 5400 BCE | Brass 2013; Linseele and others 2014 (`eg-016`) |
| the Neolithic in Egypt: the Faiyum's first herders / Merimde / the end | c. 5400 BCE / c. 5000 BCE / c. 4000 BCE | Köhler 2011 (`eg-017`) |
| El Omari | c. 4600 – 4400 BCE | Köhler 2011 (`eg-017`, in prose); Dachy 2014's 4800 – 4500 BCE in prose |
| the Faiyum A culture | c. 5400 – 4400 BCE | Köhler 2011, after Hendrickx (`eg-018`) |
| Merimde Beni Salama | c. 5000 – 4100 BCE | Tristant 2017 (`eg-019`) |
| Kom K and Kom W | c. 4850 – 4250 BCE | Linseele and others 2014 (`eg-020`) |
| barley first domesticated (south-west Asia) | c. 10,000 BP | Guo and others 2025 (`eg-021`) |
| the donkey domesticated (a single domestication in Africa, by 207 modern and 31 ancient genomes) / the donkey burials at Abydos | c. 5000 BCE / c. 3000 BCE | Todd and others 2022; Rossel and others 2008 (`eg-022`) |
| the Levantine corridor: Misliya Cave / Skhul and Qafzeh / livestock reach north-east Africa | c. 194,000 – 177,000 years ago / c. 120,000 – 90,000 years ago / c. 6000 BCE | Hershkovitz and others 2018; Linseele 2014 (`eg-024`) |
| state formation: the Badarian's end / Aha's accession (Dee and colleagues' model, 68%) | c. 3800 – 3667 BCE / c. 3111 – 3045 BCE | Dee and others 2013 (`eg-025`) |
| the Predynastic: the Badarian's start / the end (the model's 68% ranges, 4407 – 4308 and 3111 – 3045 BCE, rounded) | c. 4400 BCE / c. 3100 – 3000 BCE | Stevenson 2016; Köhler 2011; Dee and others 2013 (`eg-026`) |
| the Badarian (Wengrow and colleagues' model) / Hendrickx's calibrated range | c. 4400 – 3800 BCE / c. 4400 – 4000 BCE | Wengrow 2014; Köhler 2011 (`eg-027`) |
| the Naqada culture (the usual dates; newer radiocarbon work starts it near 3800 BCE) / its expansion (Naqada IIC–D) | c. 4000 – 3100 BCE / c. 3450 – 3325 BCE | the Ministry of Antiquities; Stevenson 2016 (`eg-028`) |
| Naqada I / Naqada II (conventional) | c. 4000 – 3500 BCE / c. 3500 – 3200 BCE | Ministry of Tourism and Antiquities (`eg-029`, `eg-030`) |
| Naqada III (conventional) | c. 3200 – 3000 BCE | the Cleveland Museum of Art's record 1920.1983 (`eg-031`) |
| black-topped pottery common / rare by (the Oriental Institute catalogue's dating) | c. 4400 – 3300 BCE / c. 3200 – 3100 BCE | Teeter in *Before the Pyramids* (`eg-033`) |
| six Gebelein bodies, collective range (68.2%) / tattooed woman and man separately (95.4%) / six acquired | c. 3932 – 3030 BCE / c. 3351 – 3092 BCE and c. 3341 – 3017 BCE / 1899 | Friedman and others 2018, sections 1 and 3.1 (`eg-035`) |
| Hierakonpolis inhabited / at its height | c. 4500 BCE / c. 3800 – 3500 BCE | Friedman 2011 (`eg-036`) |
| Cemetery U in use (the German excavators' figure) | c. 3700 – 3050 BCE | Dreyer in *Before the Pyramids* (`eg-039`) |
| Maadi: matched with Naqada I–II / radiocarbon | c. 3900 – 3400 BCE / c. 3700 – 3500 BCE | Tristant and Midant-Reynes 2011; Hartung 2013 (`eg-041`) |
| Tell es-Sakan occupied | c. 3300 – 3000 BCE | de Miroschedji and others 2001 (`eg-042`) |
| the Gebel el-Arak Knife made (the Louvre's stylistic date) | c. 3600 – 3200 BCE | the Louvre's record (`eg-043`) |
| ripple-flaked knives made (the Oriental Institute catalogue) | c. 3400 – 3100 BCE | Hikade in *Before the Pyramids* (`eg-044`) |
| Egyptian hieroglyphs: the earliest, in Tomb U-j (the excavator's radiocarbon c. 3200 – 3150 BCE, Wengrow's c. 3300 BCE) / the last dated / the decipherment | c. 3320 BCE / 24 August 394 CE / 1822 CE | Stauder 2010; Dreyer 2011; Kockelmann 2012; Uljas 2025 (`eg-046`) |
| year labels in use (Naqada IIIC to early IIID) | c. 3085 – 2867 BCE | Piquette 2018 (`eg-047`) |
| a carved ceremonial palette (the Met's date for 28.9.8) | c. 3200 – 3100 BCE | the Met's record (`eg-049`) |
| the Narmer Palette: Anđelković's date / O'Connor's | c. 3150 BCE / c. 3000 BCE | *Before the Pyramids* (`eg-050`) |
| the unification of Egypt, a process complete about the time of Narmer | c. 3100 BCE | Köhler 2011; Campagno 2013 (`eg-052`) |
| "Dynasty 0" (Naqada IIIa–b) / its end at Aha's accession (Dee's model) | c. 3200 – 3050 BCE / c. 3111 – 3045 BCE | Campagno; Dee and others 2013 (`eg-053`) |
| the Turin King List papyrus (the Museo Egizio's date) | c. 1279 – 1213 BCE | the Museo Egizio's record Cat. 1874 (`eg-054`) |
| the *Aegyptiaca* written: the Museo Egizio / Moyer | c. 282 – 246 BCE / c. 255 – 240 BCE | `eg-055` |
| the Early Dynastic Period (conventional) | c. 3000 – 2686 BCE | the Art Institute of Chicago, after Shaw (`eg-056`) |
| the First Dynasty (conventional) / Aha's accession / Qa'a's accession (Dee's model, 68%) | c. 3000 – 2890 BCE / c. 3111 – 3045 BCE / c. 2906 – 2886 BCE | Hodgman 2022, after Shaw; Dee and others 2013 (`eg-057`) |
| Umm el-Qa'ab in use (the German project's figure) | c. 3900 – 2700 BCE | the DAI project page (`eg-063`) |
| retainer sacrifice: the first and last practising kings' accessions (Dee's model, 68%) | c. 3111 – 3045 BCE / c. 2906 – 2886 BCE | Dee and others 2013 (`eg-064`) |
| the oldest known mastaba (Tell el-Farkha, Ciałowicz) | c. 3200 – 3100 BCE | `eg-065` |
| the Second Dynasty (conventional) / Wilkinson's dates | c. 2890 – 2686 BCE / c. 2800 – 2670 BCE | Muhs 2016, after Shaw (`eg-067`) |
| the Shunet el-Zebib built / reused for animal burials (the excavators) | c. 2700 – 2680 BCE / c. 1070 BCE | Adams and Doyon, ARCE (`eg-069`) |
| Memphis, first called Inebu-hedj, as capital (one survey's round figures) | c. 3100 – 2100 BCE | Lopes 2016 (`eg-070`) |
| a second royal title first shown, and the double crown pictured (labels of King Den, the catalogue's date) | c. 2950 BCE | the Oriental Institute catalogue (`eg-072`, `eg-075`) |
| the serekh first attested (Naqada IIIa–b) / late serekh amulets | c. 3200 – 3050 BCE / 525 – 30 BCE | Campagno, after Bard; the Met (`eg-073`) |
| the Horus name first attested (Naqada IIIa–b) | c. 3200 – 3050 BCE | Campagno (`eg-074`) |
| the cylinder seal reaches Egypt / the first impressions there (Tomb U-j) / legible signs (Iry-Hor) | c. 3500 – 3300 BCE / c. 3320 BCE / c. 3200 BCE | MacArthur (`eg-078`) |
| an early stone vessel (a Naqada I basalt jar) | c. 4000 – 3800 BCE | a catalogue entry in *Before the Pyramids* (`eg-080`) |
| Tell el-Farkha occupied / its oldest brewery / flourishing from | c. 3700 – 2600 BCE / c. 3600 – 3500 BCE / c. 3350 BCE | Ciałowicz 2022; Heiss et al. 2020 (`eg-081`) |
| the Palermo Stone carved (the Fifth Dynasty, conventional) | c. 2494 – 2345 BCE | the Art Institute of Chicago, after Shaw (`eg-082`) |
| the civil calendar in use by (first half of the 3rd millennium; Parker's c. 2937 – 2821 is one reconstruction) | c. 2500 BCE | Gautschy 2024 (`eg-084`) |
| the oldest known nilometer, Elephantine / Roda's rebuilt / the Islamic annual record, with gaps | c. 664 – 332 BCE / 861 CE / 622 – 1902 CE | Klinger 2024; Manning 2017 (`eg-085`) |
| the Abydos boats built (the excavators) | c. 2950 – 2775 BCE | O'Connor and Adams 2001 (`eg-087`) |
| the Wadi Hammamat quarry worked | c. 3000 BCE – 400 CE | Harrell (`eg-088`) |
| the first pyramid (the Step Pyramid, the ministry's date) / the last royal one (Ahmose's) | c. 2686 – 2667 BCE / c. 1550 – 1525 BCE | the Ministry of Tourism and Antiquities (`eg-094`, `eg-096`) |
| the Old Kingdom, 3rd to 8th Dynasties / ended with the 6th | c. 2686 – 2160 BCE / c. 2686 – 2181 BCE | the Art Institute of Chicago, after Shaw; Müller-Wollermann 2014 (`eg-091`) |
| the Third Dynasty (conventional) / Wilkinson's dates | c. 2686 – 2613 BCE / c. 2670 – 2600 BCE | the Art Institute of Chicago, after Shaw (`eg-092`) |
| Djoser's reign on Shaw's table (beside the earlier card’s c. 2686 – 2667) | c. 2667 – 2648 BCE | the Art Institute of Chicago (`eg-093`, `eg-095`, in prose) |
| Sekhemkhet's accession, at the end of Djoser's reign | c. 2648 BCE | the Art Institute of Chicago, after Shaw (`eg-097`) |
| the Fourth Dynasty (conventional) | c. 2613 – 2494 BCE | the Art Institute of Chicago, after Shaw (`eg-098`) |
| the Meidum Pyramid built (the ministry's date) | c. 2613 – 2589 BCE | the Ministry of Tourism and Antiquities (`eg-100`) |
| the three Giza pyramids built (conventional; AERA prints the same span) | c. 2589 – 2504 BCE | AERA (`eg-105`) |
| Khufu's first boat buried, probably at the king's funeral / found | c. 2566 BCE / 1954 | the house date of Khufu's death, with the pit graffiti (`eg-106`) |
| the Fifth Dynasty (conventional) | c. 2494 – 2345 BCE | the Art Institute of Chicago, after Shaw (`eg-118`) |
| the Westcar Papyrus copied (the Berlin museum's date) | c. 1645 – 1550 BCE | the Staatliche Museen zu Berlin (`eg-121`) |
| the Sixth Dynasty (conventional) | c. 2345 – 2181 BCE | the Art Institute of Chicago, after Shaw (`eg-128`) |
| the 4.2-kiloyear event (one study's BCE date) / the interval in BP | c. 2200 BCE / c. 4300 – 3800 BP | Weiss 2022; Bini et al. (`eg-139`) |
| the Seventh and Eighth Dynasties together (conventional) / the Eighth alone (Hornung, Krauss and Warburton) | c. 2181 – 2160 BCE / c. 2150 – 2120 BCE | the Art Institute of Chicago, after Shaw; Bárta (`eg-142`, `eg-143`) |
| the Ninth and Tenth Dynasties together (conventional) | c. 2160 – 2025 BCE | the Art Institute of Chicago, after Shaw (`eg-145`) |
| Royal pairs of stelae at Abydos and the stela of Mentuwoser | c. 3000 – 2890 BCE and c. 1944 BCE respectively | O’Connor 1987 and Shaw for the royal pairs, Met 12.184 for the steward’s stela in year 17 of Senusret I (`eg-771`) |
| Plain cones at Asasif, beginnings of stamping at Thebes and the cone of Abekh | c. 2125 – 1985 BCE, late in the period c. 1580 – 1550 BCE and c. 1550 – 1300 BCE respectively | Barrios Mufrege, Hayes pp. 34–35, Shaw and Met 13.180.42 (`eg-767`) |
| the Eleventh Dynasty (conventional, two printed rows) / reunification | c. 2125 – 1985 BCE / c. 2055 BCE | the Art Institute of Chicago, after Shaw (`eg-147`) |
| funerary texts first and last attested | c. 2350 BCE, c. 200 – 300 CE | the Oriental Institute's timeline, after Shaw (`eg-155`) |
| the Coffin Texts, main age (the Middle Kingdom); when they began is debated | c. 2055 – 1650 BCE | the span after Shaw; Dorman; Smith (`eg-156`) |
| Ramesseum papyri, copying / burial / excavation | about a century, possibly as long as c. 1860 – 1650 BCE / c. 1700 BCE / 1895–1896 | Parkinson §3.6.2.3 dates the burial approximately. Miniaci discusses the longer span as a possibility and documents the excavation season (`eg-930`). |
| Khakheperraseneb's earliest copies (the Second Intermediate Period) / the London board (the Eighteenth Dynasty) | c. 1650 – 1550 BCE / c. 1550 – 1295 BCE | Hagen 2019; the British Museum; spans after Shaw (`eg-159`) |
| the Admonitions copied (the Leiden museum's Nineteenth Dynasty) | c. 1307 – 1196 BCE | the Rijksmuseum van Oudheden (`eg-160`) |
| the Dispute's copy, P 3024 / the Eloquent Peasant's, P 3025 (the Berlin museum's dates) | c. 1853 – 1806 BCE / c. 1976 – 1794 BCE | the Staatliche Museen zu Berlin (`eg-161`, `eg-163`) |
| the Twelfth Dynasty (conventional) | c. 1985 – 1773 BCE | the Art Institute of Chicago, after Shaw (`eg-175`) |
| the Instruction of Amenemhat copied (the 18th – 20th Dynasties) / the Satire of the Trades copied | c. 1543 – 1080 BCE / c. 1500 – 550 BCE | Vachala 2013 (`eg-178`, `eg-179`) |
| Sinuhe's copy, P 3022 (the Berlin museum's date) | c. 1807 – 1798 BCE | the Staatliche Museen zu Berlin (`eg-181`) |
| the Semna stela of Senusret III's year 16, ÄM 1157 (the Berlin museum's date) | c. 1860 BCE | the Staatliche Museen zu Berlin (`eg-194`) |
| the Thirteenth Dynasty (conventional; "after 1650" in the prose) | c. 1773 – 1650 BCE | the Art Institute of Chicago, after Shaw (`eg-200`) |
| Shaw's reigns king by king (where the Art Institute prints none) | — | the Bibliotheca Alexandrina's kings list, after Shaw 2000 (`eg-125`, `eg-126`, `eg-130`) |

## The 21st to 25th Dynasties, king by king

Added in Dec 2026 for `eg-401`–`eg-500`, from the Bibliotheca Alexandrina's *Ancient Egyptian Kings List*, whose only named source
is Shaw's *Oxford History* (2000): https://antiquities.bibalex.org/Attachments/images/Ancient%20Egyptian%20Kings%20List%20-%20English(2).pdf.
Every year before 664 BCE takes `c.`. The list spells the names its own way; the house forms stand here.

| dynasty | c. BCE | kings |
|---|---|---|
| 21st | 1069 – 945 | Smendes 1069 – 1043; Amenemnisu 1043 – 1039; Psusennes I 1039 – 991; Amenemope 993 – 984; Osorkon the Elder 984 – 978; Siamun 978 – 959 (the list prints 987, a slip: it would overlap his two predecessors); Psusennes II 959 – 945 |
| 22nd | 945 – 715 | Shoshenq I 945 – 924; Osorkon I 924 – 889; Shoshenq II c. 890; Takelot I 889 – 874; Osorkon II 874 – 850; Takelot II 850 – 825; Shoshenq III 825 – 773; Pimay 773 – 767; Shoshenq V 767 – 730; Osorkon IV 730 – 715 |
| 23rd | 818 – 715 | kings in several cities at once, beside the later 22nd, the 24th and the early 25th: Pedubast I 818 – 793; Shoshenq IV c. 780; Osorkon III 777 – 749 |
| 24th | 727 – 715 | Bakenranef 720 – 715 (Tefnakht before him: the list prints no years for him) |
| 25th | 747 – 656 | Piye 747 – 716; Shabaka 716 – 702; Shebitku 702 – 690; Taharqa 690 – 664; Tantamani 664 – 656 |
| 26th | 664 – 525 | Necho I, local ruler, 672 – 664; Psamtik I 664 – 610 |

**Disputed, and said so in the prose.** (1) Many scholars now put Shebitku before Shabaka; the house keeps Shaw's order and years, and a card
that turns on them says that the order is disputed. (2) Many now make Takelot II a king of the Theban line beside the 22nd Dynasty, not one of its kings.
(3) The rulers and seat of the 23rd Dynasty are disputed. (4) Piye's campaign in Egypt is c. 727 BCE on the house's figures (`eg-488`, `eg-489`).
(5) The Assyrian sack of Thebes is c. 663 BCE; 664 and 661 are also printed.

The Banishment Stela (`eg-470`) opens on day 29 of the third month of summer in Year 25, possibly of Smendes. The year of the oracle is lost. For the proposed attribution to Amenemnisu, UCL gives 1044/43 to 1040/39 BCE. The house dates use c. 1043 – 1039 BCE and the Metropolitan Museum gives c. 1044 – 1040 BCE. The Louvre leaves the reign open and dates the discovery to February 1860. See Ritner no. 28 and Louvre E 7822.

## The 26th Dynasty to the Ptolemies, king by king

Added in Dec 2026 for `eg-501`–`eg-600`, before any card was written. Two lists that each name Shaw's *Oxford History* (2000) as their source
were read against each other: the Bibliotheca Alexandrina's (above), which stops at Darius III, and the Ancient Egypt and Archaeology
Web Site's, https://ancient-egypt.co.uk/people/pages/king%20list.htm, which runs on to the Ptolemies. They agree on every reign both print, but for
one slip: the second repeats Apries's years for Amasis. From 664 BCE the second list's own note calls the dates "precise", so no "c.".

| dynasty | BCE | kings |
|---|---|---|
| 26th | 664 – 525 | Necho I, local ruler, 672 – 664; Psamtik I 664 – 610; Necho II 610 – 595; Psamtik II 595 – 589; Apries 589 – 570; Amasis II 570 – 526; Psamtik III 526 – 525 |
| 27th (First Persian Period) | 525 – 404 | Cambyses II 525 – 522; Darius I 522 – 486; Xerxes I 486 – 465; Artaxerxes I 465 – 424; Darius II 424 – 405; Artaxerxes II from 405 (in Persia to 359) |
| 28th | 404 – 399 | Amyrtaeus 404 – 399 |
| 29th | 399 – 380 | Nepherites I 399 – 393; Hakor (Achoris) 393 – 380; Nepherites II c. 380 |
| 30th | 380 – 343 | Nectanebo I 380 – 362; Teos 362 – 360; Nectanebo II 360 – 343 |
| 31st (Second Persian Period) | 343 – 332 | Artaxerxes III Ochus 343 – 338; Arses 338 – 336; Darius III 336 – 332 |
| Macedonian kings | 332 – 305 | Alexander the Great 332 – 323; Philip Arrhidaeus 323 – 317; Alexander IV 317 – 310 |
| Ptolemies | 305 – 30 | Ptolemy I Soter 305 – 283 or 282 (satrap from 323, shared rule from 285); II Philadelphus 285 – 246; III Euergetes 246 – 221; IV Philopator 221 – 205; V Epiphanes 205 – 180; VI Philometor 180 – 145; VII Neos Philopator 145; VIII Euergetes II (Physcon) 170 – 116; IX Soter II 116 – 107 and again 88 – 80; X Alexander I 107 – 88; XI Alexander II 80; XII Auletes 80 – 51; Cleopatra VII 51 – 30; XIII 51 – 47; XIV 47 – 44; XV Caesarion 44 – 30 |

**Said so in the prose.** (1) Ptolemy VIII's 170 counts his joint rule with Ptolemy VI and Cleopatra II; he reigned in Egypt 170 – 163 and 145 – 116.
(2) Cleopatra II and III have no line in the list; they ruled beside the kings. (3) Alexander IV was killed c. 310 (311 and 309 are also printed), and
Egypt went on dating by him to 305. (4) Whether the accession of Ptolemy IV is put in 222 or 221, and of Ptolemy V in 205 or 204, depends on
the reckoning; the house keeps 221 and 205. (5) Khabash, a rebel king of the 330s, and Horwennefer and Ankhwennefer, 205 – 186, stand in no king list.
(6) The kings of Kush after the 25th Dynasty (`eg-503`–`eg-505`) have estimated dates only: always `c.`, and said to be estimates.

## The last Ptolemies, Roman and Christian Egypt, and the Arab conquest

Added in Dec 2026 for `eg-601`–`eg-700`, before any card was written. The kings and emperors are those of the second list above (its
Roman section runs from 30 BCE to 395 CE); the joint rules are from Livius's pages on Ptolemy XI, XII and XIV; the conquest from A. J. Butler,
*The Arab Conquest of Egypt* (1902), whose chronological table was read (https://archive.org/details/arabconquestofeg00butl). A row marked
*card* rests on the sources of the card named.

| subject | date | note |
|---|---|---|
| Ptolemy XI Alexander II | 80 BCE | king for 18 or 19 days beside Berenice III; killed by the Alexandrians |
| Ptolemy XII Auletes | 80 – 58 and 55 – 51 BCE | in exile while his daughter Berenice IV ruled, 58 – 55; restored by Gabinius |
| Cleopatra VII | 51 – 30 BCE | with Ptolemy XIII (51 – 47, drowned January 47), Ptolemy XIV (47 – 44) and Caesarion (44 – 30) |
| Arsinoe IV | rival queen, 48 – 47 BCE | |
| fall of Alexandria | 1 August 30 BCE | Cleopatra died some days later, 10 or 12 August; Roman rule from 30 BCE |
| first prefects | Cornelius Gallus from 30 BCE; Aelius Gallus and Petronius in the 20s | the order and years of Aelius Gallus and Petronius are disputed: give a range (*card* `eg-609`) |
| riots at Alexandria | 38 CE; Claudius's letter 41 CE | |
| Tiberius Julius Alexander | swore the legions to Vespasian 1 July 69 CE | prefect from 66 |
| Diaspora Revolt | 115 – 117 CE | the ‘Kitos War’ proper is the fighting in Judaea under Lusius Quietus |
| Antonine Plague | from c. 165 CE | in Egypt the papyri show its marks from the later 160s; how many died is disputed |
| Palmyrene rule in Egypt | c. 270 – 272 CE | |
| Domitius Domitianus | 297 – 298 CE | Diocletian took Alexandria after a siege in 298; he was in Egypt again in 302 |
| persecutions | Decius 249 – 251; Valerian 257 – 260; Great Persecution 303 – 313 CE | |
| bishops of Alexandria | Demetrius 189 – c. 231; Dionysius c. 247 – 264; Peter I 300 – 311; Alexander 313 – 328; Athanasius 328 – 373; Theophilus 385 – 412; Cyril 412 – 444; Dioscorus 444 – 451 | years before Demetrius are Eusebius's scheme, not record |
| monks | Antony c. 251 – 356; Pachomius c. 292 – 346; Shenoute d. c. 465 CE | the Lives are partisan; the first community at Tabennisi c. 320 – 325 |
| Serapeum of Alexandria | worship ended 391 – 392 CE | as `eg-570` |
| last dated hieroglyphs | 24 August 394 CE | as `eg-595` |
| Philae closed | 535 – 537 CE | probably a symbolic closing, as `eg-595` |
| Roman Egypt | 30 BCE – 395 CE | Byzantine Egypt follows, to the Arab conquest; some scholars begin it with Diocletian in 284 |
| Arab conquest | 639 – 642 CE | Amr at el-Arish 12 December 639; Babylon surrendered 9 April 641; **Alexandria surrendered by treaty 8 November 641**; the **last Roman troops left 17 September 642** (Butler's dates; other studies differ by weeks) |

**Settled: 641 and 642 are both right, for different events.** Alexandria capitulated by the treaty of November 641 (`eg-571`, `rm-765`, `rm-766`);
the Roman army left, and the Arabs took possession, in September 642 (`gr-802`, `wh-335`, `wh-463`). A card says which it means. The burning of the
Library by the Arabs is a tale of the 13th century, not believed today.

### Benben and the Pyramid Texts

The range c. 2375 – 2181 BCE on `eg-713` spans the reign of Unas through the end of the 6th Dynasty. The years c. 2345 – 2184 BCE on `eg-127` describe uninterrupted use from the end of Unas’s reign through Pepi II. Spell 600 is attested for Merenre and Pepi II. The glossary identifies the latter witness using Hays’s chronology, c. 2278 – 2184 BCE. The Metropolitan Museum gives c. 2246 – 2152 BCE for the same reign. Neither dates the origin of the cult. Iufaa’s pyramidion belongs to the much later 26th Dynasty.

See Hays, *The Organization of the Pyramid Texts*, chronology and PT 600, and the Metropolitan Museum’s *List of Rulers of Ancient Egypt and Nubia* and object 21.2.66, linked on `eg-713`.

### Kaaper and private statue chambers

For `eg-940` Porter and Moss place C 8 in the late Fourth or early Fifth Dynasty. Bárta allows the second half of the Fourth on architectural grounds. Around 2500 BCE expresses this uncertainty in the conventional chronology. No evidence ties the tomb to particular regnal boundaries. The Egyptian Museum places the statue in the Fifth Dynasty in its own chronology.

For `eg-950` the conventional Fourth Dynasty range dates evidence for dedicated private statue chambers in Bárta. Earlier statue placements remain possible. The royal figure of Hor belongs to the early Thirteenth Dynasty. Neale’s table 1.4 shows why the surviving king list cannot supply his regnal years. The old endpoints of 1773 and 1650 BCE describe a wider period. Aufrère dates entry into the tomb to 10 April 1894.

### The Lateran Obelisk

The Karnak heading on `eg-395` uses the reign of Thutmose IV on `eg-273`, about 1400–1390 BCE. The south inscription in Breasted §833 gives 35 years in the workshop and no regnal year for the erection. The [City of Rome](https://www.turismoroma.it/en/places/lateran-obelisk) and [the Roman inventory of obelisks](https://www.romeartlover.it/Obelisks.html) support 357 CE for the Circus Maximus. Digital Karnak gives 356. The latter source's 33.1 metres for the Karnak monument and the city's 32.18 metres for the shaft in Rome belong to different settings. The pieces were found in 1587. The city dates the inauguration of the restored monument to 3 August 1588.

### Burial figures and papyrus rolls

For `eg-776`, [UCL](https://www.ucl.ac.uk/museums-static/digitalegypt/burialcustoms/shabtis.html) dates the characteristic overseer with a whip to the early Third Intermediate Period, about 1069–850 BCE. Earlier clothing alone is inconclusive. The [Met](https://www.metmuseum.org/art/collection/search/591818) dates Henettawy’s example to about 990–970 BCE.

For `eg-926`, [Kamrin](https://www.metmuseum.org/essays/papyrus-in-ancient-egypt) places the tomb with Hemaka’s blank roll around 2900 BCE and the written records from Wadi el-Jarf around 2500 BCE. Brooklyn’s rounded 3000 BCE dates the format generally. Neither find supplies the date of invention.

## Chronology pins

The figures each refined card's date line must carry. One line per card, `eg-NNN: figure; figure`. Only a
figure that is on the date line is pinned. Keep each pin aligned with the verified card, including a card edited by an administrator.

```chronology-pins
eg-006: 5400
eg-010: 14,500; 5,000; 3550
eg-012: 55,000
eg-013: 38,000; 33,000
eg-014: 6500; 4400; 3500
eg-015: 9300; 3600; 5500; 4650
eg-016: 8600; 7800; 6100; 5400; 3000
eg-017: 5400; 5000; 4000
eg-018: 5400; 4400
eg-019: 5000; 4100
eg-020: 4850; 4250
eg-021: 10,000; 5000; 4000
eg-022: 5000; 3000
eg-024: 194,000; 177,000; 6000
eg-025: 3800; 3667; 3111; 3045
eg-026: 4400; 3100; 3000
eg-027: 4400; 3800
eg-028: 4000; 3100
eg-029: 4000; 3500
eg-030: 3500; 3200
eg-031: 3200; 3000
eg-033: 4400; 3300; 3200; 3100
eg-035: 3932; 3030; 3351; 3092; 3341; 3017; 1899
eg-036: 4500; 3800; 3500
eg-037: 3498; 3413
eg-039: 3700; 3050
eg-041: 3900; 3400; 3700; 3500
eg-042: 3300; 3000
eg-043: 3600; 3200; 1914
eg-044: 3400; 3100
eg-046: 3320; 394; 1822
eg-047: 3085; 2867
eg-049: 3200; 3100
eg-050: 3150; 3000
eg-051: 3111; 3045
eg-052: 3100
eg-053: 3200; 3050; 3111; 3045
eg-054: 1279; 1213
eg-055: 282; 246; 255; 240
eg-056: 3000; 2686
eg-057: 3111; 3045; 3000; 2890; 2906; 2886
eg-058: 3111; 3045
eg-059: 3073; 3036
eg-060: 2928; 2911
eg-061: 2950; 2946; 2916
eg-062: 2989; 2941
eg-063: 3900; 2700
eg-064: 3111; 3045; 2906; 2886
eg-065: 3200; 3100
eg-067: 2890; 2686; 2800; 2670
eg-068: 2700
eg-069: 2700; 2680; 1070
eg-070: 3100; 2100
eg-072: 2950
eg-073: 3200; 3050
eg-074: 3200; 3050
eg-075: 2950
eg-076: 3000; 2890
eg-078: 3500; 3300
eg-080: 4000; 3800
eg-081: 3700; 2600; 3600; 3500
eg-082: 2494; 2345
eg-084: 2500
eg-085: 664; 332; 622; 1902; 861
eg-087: 2950; 2775
eg-088: 3000; 400
eg-091: 2686; 2160
eg-092: 2686; 2613; 2670; 2600
eg-093: 2686; 2667
eg-094: 2686; 2667
eg-095: 2686; 2667
eg-096: 2686; 2667
eg-097: 2648
eg-098: 2613; 2494
eg-099: 2613; 2589
eg-100: 2613; 2589
eg-103: 2589; 2566
eg-104: 2589; 2566
eg-105: 2589; 2504
eg-106: 2566; 1954
eg-107: 2566; 2558
eg-108: 2558; 2532
eg-109: 2558; 2532
eg-110: 2613; 2494
eg-111: 2532
eg-113: 2558; 2503
eg-118: 2494; 2345
eg-119: 2494; 2487
eg-120: 2494; 2345
eg-121: 1645; 1550
eg-122: 2487; 2475
eg-125: 2445; 2421
eg-126: 2375; 2345
eg-127: 2345; 2184
eg-128: 2345; 2181
eg-129: 2345; 2323
eg-130: 2321; 2287
eg-131: 2278; 2184
eg-139: 2200
eg-141: 2160; 2055
eg-142: 2181; 2160
eg-143: 2181; 2160; 2150; 2120
eg-144: 2160; 2025
eg-145: 2160; 2025
eg-147: 2125; 1985; 2055
eg-148: 2108; 2059
eg-150: 2100
eg-155: 2350; 200; 300
eg-156: 2055; 1650
eg-158: 1961; 1917
eg-159: 1650; 1550; 1295
eg-160: 1307; 1196
eg-161: 1853; 1806
eg-163: 1976; 1794
eg-168: 2055; 2004
eg-171: 2055; 1650
eg-172: 2000; 1981; 1975
eg-173: 2051; 2030
eg-174: 1988; 1981
eg-175: 1985; 1773
eg-176: 1985; 1956
eg-178: 1543; 1080
eg-179: 1500; 550
eg-180: 1956; 1911
eg-181: 1807; 1798
eg-182: 1956; 1911
eg-183: 1911; 1877
eg-184: 1877; 1870
eg-188: 1870; 1831
eg-189: 1877; 1831
eg-190: 1911; 1831
eg-194: 1860
eg-196: 1831; 1786
eg-199: 1777; 1773
eg-200: 1773; 1650
eg-201: 1831; 1786
eg-202: 2000; 1900
eg-203: 2100; 1450
eg-204: 2055; 1870
eg-208: 1870
eg-210: 1831; 1777
eg-211: 2500; 1170; 1465
eg-212: 1956; 1911; 1143; 1136
eg-213: 3000; 2890; 1294; 1279
eg-217: 1956
eg-218: 1985
eg-219: 1773
eg-220: 1786; 1777
eg-221: 1650; 1550
eg-222: 1741; 1730
eg-223: 1773; 1650
eg-226: 1650; 1550
eg-228: 1650; 1550
eg-229: 1581; 1541
eg-231: 1750; 1550
eg-232: 1550
eg-234: 1550
eg-235: 1650; 1580
eg-236: 1580; 1550
eg-237: 1213; 1203
eg-238: 1550
eg-240: 1550
eg-242: 2450; 1480
eg-243: 1500; 1450; 656
eg-244: 2050; 1750; 1480
eg-246: 1550; 1525
eg-248: 1550; 1492
eg-250: 1550; 1525
eg-251: 1550; 1069
eg-252: 1550; 1295
eg-253: 1550; 1504; 1492
eg-254: 1525; 1504
eg-255: 1504; 1492
eg-256: 1479
eg-257: 1492; 1479
eg-258: 1473; 1458
eg-259: 1473; 1458; 1425
eg-260: 1473; 1458
eg-262: 1479; 1458
eg-263: 2278; 2184; 1473; 1458
eg-264: 1473; 1458
eg-265: 1479; 1425
eg-266: 1457
eg-267: 1438; 1425
eg-270: 1504; 1492; 1479; 1425
eg-271: 1525; 1504
eg-272: 1427; 1400
eg-273: 1400; 1390
eg-274: 1400
eg-275: 1390; 1352
eg-276: 1390; 1352
eg-277: 1390; 1352; 200
eg-278: 1390; 1352
eg-279: 1390; 1352
eg-280: 1792; 1750; 539
eg-281: 1360; 1336
eg-282: 1550; 1350
eg-283: 1650; 1200; 1274; 1259
eg-284: 1473; 1458
eg-286: 1390; 1352
eg-287: 1479; 1425
eg-288: 1479; 1390
eg-289: 1473; 1458
eg-290: 1473; 1458
eg-291: 1550; 1525
eg-292: 1479; 1425
eg-294: 1352
eg-295: 1390; 1352
eg-296: 1352; 1336
eg-297: 1352
eg-298: 1352; 1336
eg-299: 1352; 1336
eg-300: 1352; 1336
eg-301: 1347; 1332
eg-302: 1347; 1332
eg-303: 1352; 1336
eg-306: 1352; 1336
eg-307: 1352; 1336; 1912
eg-308: 1338; 1336
eg-309: 1352; 1336
eg-310: 1352; 1336
eg-312: 1352; 1336
eg-314: 1352; 1336
eg-316: 1347; 1332
eg-317: 1352; 1336
eg-319: 1338; 1336
eg-321: 1336; 1327
eg-322: 1336; 1327
eg-324: 1327
eg-325: 1327; 1922
eg-326: 1327
eg-327: 1327
eg-328: 1327
eg-329: 1327; 1323
eg-331: 1323; 1295
eg-332: 1323; 1295
eg-333: 1352; 1336
eg-334: 1279; 1213
eg-336: 1295; 1186
eg-337: 1295; 1294
eg-338: 1294; 1279
eg-339: 1294; 1279
eg-340: 1294; 1279
eg-341: 1294; 1279
eg-343: 1279; 1213
eg-344: 1274
eg-346: 1279; 1213
eg-348: 1294; 1279; 1213
eg-349: 1264; 1968
eg-350: 1279; 1213
eg-351: 1279
eg-352: 1279; 1213
eg-353: 1279; 1213
eg-354: 1279; 1213
eg-355: 1279; 1213
eg-356: 1213; 1203
eg-357: 1213; 1203
eg-358: 1208
eg-359: 1208
eg-360: 1194; 1188
eg-361: 1188; 1186
eg-362: 1186; 1069
eg-363: 1186; 1184
eg-364: 1184; 1153
eg-365: 1184; 1153
eg-369: 1153
eg-370: 1143; 1136
eg-371: 1177
eg-373: 1126; 1108
eg-374: 1099; 1069
eg-376: 1099; 1069
eg-377: 1099; 1069
eg-379: 1279; 1213; 1200; 1194
eg-380: 1200
eg-381: 1295; 1069
eg-382: 1099; 1069
eg-383: 1240
eg-384: 1279; 1213
eg-385: 1235
eg-386: 1290
eg-387: 1153
eg-388: 1279; 1213
eg-389: 1150
eg-390: 1279; 1213
eg-391: 1550; 1069
eg-392: 2112; 2063; 1294; 1279
eg-393: 2112; 2063
eg-394: 1294; 1213
eg-395: 1400; 1390; 357; 1587; 1588
eg-396: 1479; 1425
eg-397: 1479; 1425
eg-398: 1390; 1352; 1279; 1213
eg-399: 1473; 1458
eg-400: 1473; 1458; 380; 362
eg-401: 1479; 1425
eg-403: 1504; 1069
eg-404: 1504; 1069
eg-405: 1153; 1147
eg-406: 1323; 1295
eg-407: 1479; 1425; 1069; 945
eg-408: 1323; 1295
eg-409: 1213; 1203; 1143; 1136
eg-410: 1473; 1458
eg-411: 1550; 1069; 1295
eg-412: 1550; 1069
eg-413: 1390; 1352
eg-414: 2055; 2004; 1473; 1458
eg-415: 1550; 1295
eg-416: 1479; 1425
eg-417: 1410; 1370
eg-418: 1479; 1473
eg-419: 1504; 1492; 1069
eg-420: 1300; 1069
eg-421: 1279; 1213; 1886
eg-422: 1550; 1069
eg-423: 1427; 1352
eg-424: 1147; 1143
eg-425: 1194; 1188
eg-426: 2613; 2494
eg-427: 1550; 1069
eg-428: 1473; 1458
eg-430: 959; 945; 1881
eg-431: 1427; 1400; 1069; 945
eg-434: 2055; 2004
eg-435: 1184; 1153
eg-441: 1069; 664
eg-442: 1069; 945
eg-443: 1069
eg-444: 1069; 1043
eg-445: 1069; 945
eg-447: 1039; 991
eg-448: 1039; 991
eg-449: 1039; 991
eg-450: 984; 978
eg-451: 1294; 1279; 945; 715
eg-452: 945; 715
eg-453: 945; 924
eg-454: 926; 918
eg-455: 925
eg-456: 874; 850; 853
eg-457: 850; 825
eg-458: 818; 715
eg-461: 1069; 945
eg-463: 1069; 945
eg-464: 945; 715
eg-465: 1069; 945
eg-466: 874; 825; 1830
eg-467: 722
eg-468: 924; 889
eg-469: 853
eg-470: 1069; 1043; 1039
eg-471: 945
eg-480: 2500; 1450
eg-481: 1294; 1279
eg-482: 1390; 1327
eg-483: 900
eg-484: 1450; 1080
eg-485: 1450; 1080
eg-486: 1370; 1330; 684; 680
eg-487: 770; 747
eg-488: 747; 716; 727
eg-489: 727
eg-490: 720; 715
eg-491: 747; 656
eg-492: 716; 702
eg-493: 716; 702
eg-494: 690; 664
eg-495: 684
eg-496: 690; 664
eg-497: 350
eg-498: 690; 664
eg-499: 701
eg-500: 680; 669; 671
eg-501: 663
eg-502: 664; 656
eg-506: 664; 332; 525; 343
eg-507: 664; 525
eg-508: 664; 610
eg-509: 672; 664
eg-510: 664; 525
eg-511: 664; 610
eg-512: 570; 526
eg-513: 570; 526
eg-514: 610; 595; 605
eg-515: 610; 595; 522; 486
eg-517: 612; 609
eg-518: 605
eg-519: 595; 589
eg-521: 589; 570
eg-522: 570; 526
eg-524: 664; 610
eg-525: 945; 525
eg-526: 513
eg-527: 644; 544; 452
eg-528: 360; 343; 340
eg-529: 664; 610
eg-531: 525
eg-532: 530; 525; 522
eg-533: 525; 404
eg-534: 525; 404
eg-535: 522; 486
eg-537: 522; 486
eg-539: 460
eg-542: 495; 399; 410
eg-543: 459; 441; 410
eg-544: 399; 380
eg-545: 404; 399
eg-546: 380; 343
eg-547: 380; 362; 373
eg-548: 360; 343; 285; 221
eg-549: 360; 343
eg-550: 100; 400
eg-551: 343; 332
eg-554: 380; 332
eg-556: 360; 343
eg-562: 356; 332; 331; 323
eg-565: 367; 323; 305; 285; 283; 282
eg-570: 297; 302; 391; 392
eg-574: 203; 202
eg-575: 217; 118
eg-576: 120; 111; 112
eg-577: 259
eg-579: 257
eg-580: 263; 229
eg-581: 217
eg-582: 285; 246; 259; 258
eg-583: 316; 300; 270; 268
eg-584: 274; 168; 217; 200
eg-585: 246; 222; 237
eg-586: 238
eg-587: 217
eg-588: 205; 186
eg-589: 205; 200
eg-590: 196; 1799; 1802; 1822
eg-591: 217
eg-593: 237; 142
eg-595: 535; 537
eg-596: 180; 145; 80; 51
eg-597: 519
eg-599: 152
eg-600: 170; 163; 145; 116; 118
eg-601: 80
eg-602: 80; 58; 55; 51
eg-603: 62; 61; 51; 47
eg-604: 70; 69; 51; 30
eg-605: 30
eg-606: 30; 395
eg-607: 30
eg-608: 46; 48; 66; 69
eg-609: 30; 380
eg-610: 30; 330
eg-611: 25; 248
eg-612: 28; 33; 257
eg-613: 149
eg-614: 130
eg-615: 41
eg-616: 38; 40
eg-617: 115; 117
eg-618: 40; 70
eg-619: 20; 550
eg-620: 18
eg-621: 222; 235
eg-622: 30
eg-623: 41; 54; 249; 251
eg-624: 10
eg-625: 24
eg-626: 25; 250
eg-627: 50; 100
eg-629: 1907
eg-630: 100; 300
eg-631: 500
eg-632: 200; 400
eg-634: 300
eg-635: 105; 1766
eg-636: 354
eg-637: 165; 168; 180
eg-638: 235; 284; 260; 270; 272; 274
eg-639: 267; 272; 270
eg-640: 245; 305; 298; 313
eg-641: 125
eg-642: 325; 451
eg-643: 303; 311; 313
eg-644: 641
eg-645: 385; 465
eg-646: 348; 1945
eg-647: 180; 1945
eg-648: 292; 346; 324
eg-649: 251; 305; 356
eg-650: 292; 318; 329; 346
eg-651: 330
eg-652: 296; 298; 328; 373
eg-653: 412; 431; 444
eg-654: 451; 575
eg-655: 385; 391; 392; 403; 412
eg-656: 394
eg-657: 280; 452; 453
eg-658: 395; 451; 619; 629; 641; 642
eg-659: 639; 641; 642
eg-660: 1505
eg-662: 3300
eg-663: 2494; 2345
eg-664: 2112; 2063
eg-665: 1473; 1458
eg-667: 2494; 2345
eg-668: 2494; 2345; 535; 537
eg-669: 237; 57
eg-670: 3100; 3000
eg-675: 1390; 1352
eg-676: 2800
eg-682: 1985; 1773; 1550; 1295
eg-683: 700
eg-684: 237; 57
eg-686: 1550; 1500
eg-687: 456; 457
eg-690: 450; 238
eg-691: 1525; 1504; 323; 316
eg-692: 1473; 1458
eg-694: 2890; 2686; 1400; 1350
eg-695: 664; 450; 250
eg-696: 3000; 2890; 1390; 1352
eg-697: 2686; 2613; 1390; 1352
eg-698: 2686; 2160; 2055; 1650
eg-699: 2150; 1650
eg-700: 2487; 2475
eg-701: 1550; 1295
eg-702: 1279; 1213
eg-704: 1800
eg-709: 1427; 1400
eg-711: 2375; 2181
eg-713: 2375; 2181; 2278; 2184; 2246; 2152
eg-714: 2375; 2181
eg-716: 716; 702
eg-719: 2375; 2345
eg-720: 2321; 2287
eg-721: 1427; 1352
eg-722: 1147; 1143
eg-725: 1336; 1327
eg-726: 1336; 1327; 1294; 1279
eg-730: 1294; 1279
eg-732: 1985; 1773; 117; 138
eg-733: 1870; 1831; 1473; 1458; 1390; 1352
eg-734: 2566; 2558; 81; 96
eg-735: 1186; 1069
eg-736: 1279; 1213
eg-737: 237; 57; 110
eg-738: 59
eg-739: 45; 120
eg-740: 2375; 2345; 1550
eg-747: 2375; 2345
eg-748: 1300; 1224
eg-749: 1550; 1295
eg-751: 1550; 1295; 63
eg-753: 4500; 3350; 2500; 641
eg-754: 100
eg-756: 1450; 664; 525
eg-757: 2613; 2494; 1069
eg-758: 2613; 1550; 1295
eg-759: 2686; 2160; 1550; 1295
eg-760: 2686; 2160; 2055; 1650; 1069; 945
eg-761: 1985; 1650; 1550
eg-762: 2686; 2613; 1294; 1279
eg-763: 2494; 2181; 2160; 2055
eg-764: 1773; 1650
eg-765: 1773; 1650
eg-766: 1479; 1425
eg-767: 2125; 1985; 1580; 1550; 1300
eg-768: 2613; 2494; 2487; 2475
eg-769: 2558; 2532; 2300; 1504; 1069
eg-770: 2381; 2323
eg-771: 3000; 2890; 1944; 1069; 664
eg-772: 1956; 1911
eg-774: 2686; 2160; 1069
eg-775: 1550; 1295; 1336; 1327
eg-776: 1069; 850; 990; 970
eg-777: 2350; 1850
eg-778: 3660; 3640
eg-779: 1950; 1750
eg-780: 3000
eg-781: 2345; 2181; 1126; 1108
eg-782: 1069; 945; 332; 30
eg-783: 1186; 1069
eg-784: 3500; 2650; 1069; 945
eg-785: 2686; 2160
eg-786: 2345; 2181
eg-787: 1985; 1773; 1550; 1069
eg-788: 1550; 1069
eg-790: 332; 30
eg-791: 3000; 30; 1479; 1425
eg-792: 1352; 1336; 1323; 1295; 1184; 1153
eg-793: 2890
eg-794: 2613; 2589
eg-795: 3320
eg-796: 3150; 3000
eg-797: 3000; 2890
eg-798: 1479; 1425; 1295; 1069
eg-799: 3150; 3000; 98; 117
eg-800: 1773; 1650
eg-801: 1777; 1773; 1473; 1458; 51; 30
eg-802: 1295; 1153
eg-803: 1473; 1458; 30
eg-804: 1480; 1150; 1153
eg-805: 2686; 2613; 1479; 1425
eg-806: 2613
eg-807: 2566
eg-808: 1981; 1975
eg-809: 263; 217
eg-810: 1290
eg-811: 300; 250
eg-812: 2160; 2055
eg-813: 2475; 2455; 1323; 1295; 1294; 1279
eg-814: 2613; 2589
eg-815: 1479; 1425
eg-816: 1870; 1831; 1213; 1203
eg-817: 3000; 2890; 1956; 1831
eg-818: 2321; 2287; 1274
eg-819: 1336; 1327
eg-820: 1177
eg-821: 1360; 1336; 1259
eg-822: 1479; 1425; 1336; 1327
eg-823: 1279; 1213
eg-824: 1274
eg-825: 2558; 2532; 1184; 1153
eg-826: 2055; 1650
eg-827: 1550; 1525; 1352; 1336
eg-828: 2532; 2503
eg-829: 1400; 1390
eg-830: 2278; 2184; 589; 570
eg-831: 1300; 1099; 1069
eg-832: 1147; 1143
eg-833: 668; 341
eg-834: 542; 488
eg-835: 2494; 2345
eg-836: 1279; 1213; 10
eg-837: 664; 525
eg-838: 1347; 1332
eg-839: 1850
eg-840: 2667; 2648; 1327
eg-841: 1350
eg-842: 2686; 2160; 1850; 1650
eg-843: 3764; 3537; 3000
eg-844: 3482; 3102; 1400
eg-845: 3400; 1800; 1700
eg-847: 3200
eg-848: 2345; 2323
eg-849: 2330; 1460
eg-850: 2064; 1952; 1786; 1777
eg-851: 3100; 2900; 664; 525
eg-852: 4400; 3800
eg-853: 3660; 3640; 1816
eg-854: 3700; 2055; 1650; 380; 40
eg-855: 2000
eg-856: 3500; 3200
eg-857: 2287; 2278
eg-858: 2494; 2345; 1956; 1911
eg-859: 1550; 30; 1347; 1332
eg-860: 1190; 1077
eg-861: 1956; 1911
eg-862: 1525; 1504; 1194; 1188
eg-863: 1147; 1143; 664
eg-864: 3000; 1250; 150
eg-865: 12; 259
eg-866: 2613; 2589; 332; 30
eg-867: 5000; 200
eg-868: 3100; 1960
eg-869: 2500; 238
eg-870: 1352; 1336
eg-871: 1147; 1143
eg-872: 1153; 311
eg-873: 9700; 5000; 200
eg-874: 2589; 2566; 1156
eg-875: 3000
eg-876: 2494; 2487; 1479; 1425
eg-877: 1600; 1550; 1352; 1336
eg-878: 2494; 2345
eg-879: 1352; 1336; 1279; 1213
eg-880: 3600
eg-881: 3000; 1087
eg-882: 4400; 3300; 2250
eg-883: 3100; 640
eg-884: 2055; 1650; 1992
eg-885: 3500
eg-886: 2589; 2566; 1140
eg-887: 3320; 2613; 2589
eg-888: 1985; 1650
eg-889: 3000; 2890
eg-890: 1500; 1450; 1320
eg-891: 3320; 641
eg-892: 332
eg-893: 2650
eg-894: 3000; 2686
eg-895: 3200; 650
eg-898: 1450; 600
eg-899: 1799; 1822; 1824
eg-900: 1907; 1550
eg-901: 1800
eg-906: 1800; 1550; 1069
eg-907: 30
eg-908: 2414; 2375; 1800
eg-909: 1550; 1069; 715
eg-910: 1295; 1069; 650
eg-911: 1479; 1425
eg-912: 1550; 1069
eg-913: 1473; 1458
eg-914: 1800
eg-916: 2055; 1650; 1550
eg-917: 1295; 1069
eg-918: 332; 30
eg-919: 2494; 2181
eg-920: 1550; 1069
eg-921: 1099; 1069; 70
eg-922: 1550; 1069; 1225
eg-923: 1800; 1750; 1100
eg-924: 2686; 2613
eg-925: 1985; 1773
eg-926: 2900; 2500
eg-927: 200 CE
eg-930: 1700; 1895; 1896
eg-931: 3000; 2686
eg-934: 2445; 2421
eg-936: 2613; 2589
eg-937: 3100
eg-938: 2613; 2589
eg-940: 2500
eg-941: 2055; 1650
eg-943: 1550; 1069; 1295; 1292; 1077; 1200; 1080
eg-944: 1900; 1800
eg-945: 3200
eg-946: 1479; 1425
eg-947: 1961; 1878; 1910
eg-948: 3000; 2890; 1390; 1352
eg-950: 2613; 2494; 1894
eg-951: 2667; 2648
eg-954: 2667; 2648
eg-955: 2000
eg-956: 2375; 2181
eg-957: 2345; 2323; 1956; 1911
eg-958: 1336; 1327; 380; 362
eg-959: 1831; 1786; 1264
eg-960: 1390; 1352; 589; 570
eg-961: 1870; 1831
eg-962: 2667; 2648; 1473; 1458
eg-963: 2487; 2475
eg-964: 1336; 1327; 664; 525
eg-965: 2613; 2589
eg-966: 4000; 3000
eg-967: 1352; 1336
eg-968: 98; 117; 1977; 1979
eg-969: 18; 12
eg-970: 1798; 1808; 1922
eg-971: 1850; 1550
eg-972: 3320
eg-973: 1650; 1550
eg-974: 1650; 1550
eg-975: 1850
eg-976: 1650; 1550
eg-979: 2100; 1473; 1458
eg-980: 2500; 238
eg-981: 238 BCE; 139 CE
eg-982: 2100; 332; 30
eg-983: 1390; 1352; 100
eg-984: 1479; 1425; 1390; 1352
eg-985: 2445; 2421; 1550; 1500
eg-987: 1600
eg-988: 1550; 1500
eg-991: 2667; 2648; 332; 30
eg-992: 1550; 1295; 1300; 1000
eg-993: 2494; 2345; 1425; 1353
eg-994: 3000; 2890; 1425; 1353
eg-995: 3000; 2890; 2589; 2566
eg-996: 2950; 2775; 2566
eg-997: 1479; 1425; 1352; 1336
eg-998: 1900; 1840; 1473; 1458
eg-999: 54; 68
eg-1000: 332; 30
```
