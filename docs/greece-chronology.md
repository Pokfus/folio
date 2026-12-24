# Ancient Greece — the chronology the collection commits to

The dates and name spellings the Ancient Greece collection (`col-13`, `gr-001`–`gr-1000`) uses, in ONE
place, so that no two cards disagree about when something happened or how it is spelled. Written in Sep
2026 as Batch 0 of the refinement audit (`docs/greece-refinement-audit.md`).

**Every date line and every date in a background must agree with this file.** Where a card needs a date
this file does not carry, add the row here in the same commit as the card, with the source it came from.
Where a card's own research shows a row here is wrong, correct the row and grep the collection for the
old figure on the day — a correction does not travel on its own.

`node .claude/greece-audit.js` reads the `chronology-pins` block at the foot of this file and reports any
pinned card whose date line does not carry its pinned years.

**Re-synced 2026-12-19** (the full audit, `docs/greece-full-audit.md`): every card's pins are now exactly the years
its data section prints (the first year of a split year such as 493/492), so a pin can no longer name a year the
section dropped; the cards of the difficulty-2 rework still in progress keep their old pins. A short split year is
written in full on the line and in the prose (307/306, never 307/06), because the sort parser reads "307/06" as 6 BCE.

## Conventions

- **Eras are BCE and CE.** Every year under 1000 carries its era, on the date line and in prose
  (`cardYears` reads a bare first-millennium number only through the era rule).
- **`c.` goes in front of a range, never inside it**: `c. 1750 – 1470 BCE`, not `c. 1750 – c. 1470 BCE`
  — a `c.` inside a range breaks the era's leftward carry and the card sorts by its second year.
- **A disputed date is a RANGE, and says whose it is**: in a date line as two rows (`Erupted` / `Also
  dated`), in prose as "radiocarbon dates put it … ; the archaeological sequence puts it …".
- **A date no source gives is omitted, never estimated.** A mythical or Homeric figure takes no life dates;
  the card's line dates the text or cult that attests them.
- **Questions carry no dates at all** (no year, century, millennium or decade). Period names are fine.

## Spellings

Measured over the shipped collection in Sep 2026; the house form is the one the collection already uses
most, which is the Latinised form for people and most places and the transliterated form where that is
now the standard name of an excavated site.

| use | not |
|---|---|
| Knossos | Cnossus |
| Malia | Mallia (Rutter's older form; keep only inside a cited title) |
| Phaistos | Phaestos, Phaestus |
| Zakros | Kato Zakros (except for the site's lower town, named as such) |
| Ayia Triada | Hagia Triada, Agia Triada |
| Kythera | Cythera |
| Akrotiri, Thera | Santorini only for the modern island group |
| Peisistratus | Pisistratus, Peisistratos |
| Cleisthenes, Cleomenes, Pericles, Themistocles, Alcibiades | the K- forms |
| Croesus, Lycurgus, Miletus, Artemisium | Kroisos, Lykourgos, Miletos, Artemision |
| Harmodius, Polycrates, Periander, Cypselus, Archilochus, Alcaeus | the -os forms |
| Achaemenid | Achaemenian |
| Mycenaean | Mycenean |
| Orientalising | Orientalizing (the site's spelling switch converts for an American reader) |
| Triparadisus | Triparadeisus, Triparadeisos (the forms of Diodorus' translators and of Anson's title; keep only inside a cited title) |
| Cronus, Uranus, Rhea, Gaia | Kronos, Ouranos, Rheia, Ge (Uranus and Ouranos both link; the prose uses Uranus) |
| Thessalonica | Thessalonike, Thessaloniki (the modern city's name; an alias only) |
| Pergamon | Pergamum (keep only inside a cited title or a quotation) |
| oikoumene | oecumene, ecumene (the glossary key is `Ecumene`) |

## The Aegean Bronze Age

The relative sequence is the standard one (Early, Middle and Late Minoan on Crete; Cycladic on the
islands; Helladic on the mainland). The ABSOLUTE dates follow the palatial framework as tabulated on
J. B. Rutter's *Aegean Prehistoric Archaeology* chronology page (Dartmouth), which the collection
already cites, taking the earlier of each of its paired figures where it gives two:

| period | the collection says | Rutter gives |
|---|---|---|
| Aegean Bronze Age (whole) | c. 3100 – 1050 BCE | EM I begins 3100/3000; LM IIIC ends 1075/1050 |
| Prepalatial Crete (EM I – MM IA) | c. 3100 – 1900 BCE | 3100/3000 – 1925/1900 |
| Protopalatial / Old Palace (MM IB – MM IIB) | c. 1900 – 1750 BCE | 1925/1900 – 1750/1720 |
| Neopalatial / New Palace (MM IIIA – LM IB) | c. 1750 – 1470 BCE | 1750/1720 – 1490/1470 |
| Postpalatial (LM IIIA – C) | c. 1470 – 1050 BCE | 1490/1470 – 1075/1050 |
| Early Minoan I / II / III | c. 3100 – 2650 / 2650 – 2200 / 2200 – 2050 BCE | Manning's phases as tabulated by Graziadio 2025, Table 2.1, pp. 57–58 |
| Early Cycladic I (Grotta-Pelos) | c. 3100 – 2650 BCE | |
| Early Cycladic II (Keros-Syros) | c. 2650 – 2400 BCE | |
| Keros and Dhaskalio in use | c. 2750 – 2250 BCE | the British School gives 2750 – 2240; Carter et al. 2025 end Phase C at 2250 |
| Knossos first settled | c. 6900 – 6600 BCE | Douka et al. 2017, modelled radiocarbon |
| Mycenaean palaces | c. 1400 – 1200 BCE | Rutter, Lesson 20: Mycenae, Tiryns and Thebes no earlier than LH IIIA2 (ca. 1400 – 1340), Pylos and Gla LH IIIB; all destroyed at the end of LH IIIB, and no LH IIIC palace is known (`gr-056`) |
| Malia: Old / New palace; reoccupied | c. 1900 – 1700 / 1700 – 1450; c. 1375 – 1200 BCE | the École française d'Athènes' own periodisation, which puts Malia's break at 1700 rather than 1750 |
| Phaistos: Old / New palace | c. 1900 – 1750 / 1750 – 1470 BCE | Rutter's pair; the central court is about 51 × 22 m (Vander Beken 2013; Driessen 2021), not the 63 m older pages give; the Hellenistic town was razed by Gortyn c. 170 – 150 BCE (Strabo 10.4.14; Whitley, BSA 118, 2023) |
| Zakros palace | c. 1750 BCE or later – 1470 BCE | no remains of an older palace; the main building phase is mature LM IA into LM IB by its pottery (Vander Beken 2013; Sbonias, AJA 115.3, 2011). The ministry's older building of c. 1900 BCE is not supported and was dropped (audit of Dec 2026) |
| Gournia town | settled from the Final Neolithic; laid out c. 1750 BCE; destroyed in LM IB, c. 1470 BCE | Hesperia 84 (2015), 457–59: palace and street plan of MM IIIA, destructions early and late in LM IB |
| Cretan hieroglyphic in use | c. 1900 – 1700 BCE | MM IB – MM III (Meissner and Salgarella 2024); MM III ends 1700/1675 (Graziadio 2025) |
| Linear A in use | c. 1800 – 1450 BCE | SigLA |
| LM IB destructions | mid-15th century BCE | Manning 2022; the collection's figure stays `c. 1470 BCE`, and a card may say "the mid-15th century" |
| Kamares ware | c. 1900 – 1750 BCE | MM IB – MM IIB on Rutter's chronology page; his Lesson 10 still dates MM IB 2000/1950 – 1900/1850, the older scheme, and the collection follows the chronology page |
| Phaistos Disc made | c. 1700 BCE | MM IIIA as the likeliest date (Meissner and Salgarella 2024); the Heraklion museum says the 17th century; the find context gives only a latest date |
| Temple Repositories filled | c. 1700 BCE | MM III (Rutter); the museum dates the smaller snake goddess to about 1600 BCE, and `gr-024` gives both |
| Bull-leaping (Taureador) fresco | c. 1450 – 1400 BCE | the Heraklion museum's present page; its older ministry page said soon after 1550 BCE, which `gr-023` no longer follows |
| Temple Repositories, with the Snake Goddess figurines | c. 1700 – 1600 BCE | MM III pottery against the museum's c. 1600 for the destruction (`gr-024`) |
| Kamares ware | c. 1900 – 1750 BCE | the age of the first palaces (`gr-025`) |
| Cycladic figurines | c. 3100 – 2000 BCE; the folded-arm heyday c. 2700 – 2400 BCE | Museum of Cycladic Art; Rutter, Lesson 4 (`gr-003`) |
| Royal Road, Knossos | c. 1900 – 1400 BCE | Middle Minoan I to at least Late Minoan II/IIIA, the ministry's site panel (`gr-036`) |
| Clay larnakes | from EM III, c. 2200 – 2050 BCE; the painted chests c. 1400 – 1200 BCE | Houseman 2013, after Manning; Watrous 1991 (`gr-034`) |
| Marine Style | c. 1500 – 1470 BCE | LM IB (`gr-026`) |
| Peak sanctuaries | worship from c. 1900 BCE; buildings c. 1750 BCE; decline after c. 1470 BCE | Rutter, Lesson 15 |
| Cult caves | worship from c. 1900 BCE; still visited to c. 1075 BCE | Rutter, Lesson 15, with the chronology page for the end of LM IIIC |
| Mesara tholos tombs | built from c. 3000 BCE; fewer in use after c. 1900 BCE | Déderix, Schmitt and Caloi 2025 give EM I as 3000 – 2650 after Warren, the other half of the collection's 3100/3000; Rutter has one tomb (Lebena A) in use in the Final Neolithic and a few, such as Kamilari, into LM I or later |
| Ayia Triada sarcophagus | c. 1370 – 1320 BCE | LM IIIA2 early: the re-excavation dated the tomb by its pottery (La Rosa, in Martino 2005, 1, 39–40; Watrous 1991). The older c. 1400 BCE (LM IIIA1) is superseded |
| Palaikastro LM IB destruction | c. 1450 BCE | the British School's own figure, which `gr-040` gives; Poursat's review puts the kouros's context at about 1475 |
| Mochlos | settled c. 3100 – 1200 BCE; town burnt c. 1470 BCE | INSTAP Study Center; the LM III cemetery at Limenaria runs c. 1400 – 1250 BCE (Galanakis's review), which `gr-034` uses |
| Pseira | early town destroyed c. 1750 BCE; rebuilt town destroyed c. 1470 BCE | INSTAP Study Center: destroyed in MM IIB, rebuilt in LM IA, burnt at the end of LM IB |
| Shaft graves at Mycenae | c. 1650 – 1500 BCE | Rutter, Lesson 16: Grave Circle B ca. 1650 – 1550, Grave Circle A ca. 1600 – 1500 (Dickinson shortens both to 1600 – 1500) |
| Mycenaean civilisation | c. 1650 – 1100 BCE | the Dickinson College Mycenae Excavations page dates LH I from ca. 1650; the Athens museum gives 1600 – 1100 and puts the end in the 11th century BCE (`gr-056`) |
| Grave Circle B | c. 1650 – 1550 BCE | Rutter, Lesson 16; the ministry's c. 1700 BCE for the first rulers is no longer followed (`gr-058`, `gr-061`) |
| Grave Circle A | burials c. 1600 – 1500 BCE; refurbished c. 1250 BCE | Rutter, Lesson 16; Odysseus: taken inside the new wall of LH IIIB1 with the Lion Gate and "refurbished and used for ancestral cults" (`gr-060`) |
| Mycenae | first rulers c. 1650 BCE; palace and walls c. 1350 – 1200 BCE; Lion Gate c. 1250 BCE; taken and partly dismantled by Argos 468 BCE | Rutter, Lesson 16, for Circle B; the University of Athens and Mycenae Excavations for the walls; Diodorus 11.65 for the sack, and Kvapil (BMCR 2014.06.40) for a wall only partly pulled down (`gr-058`, `gr-059`) |
| Tholos tombs | first built c. 1700 – 1600 BCE in Messenia; at Mycenae c. 1525 – 1275 BCE; the last great ones by c. 1250 BCE | Zavadil 2021 for Koryphasion (MH III); Rutter, Lesson 19 ("ca. 1525 to 1300/1275"); Galanakis 2021, p. 599 (`gr-064`) |
| Treasury of Atreus | c. 1350 – 1250 BCE (disputed) | the ministry (Psychogiou) says ca. 1250 BC; the Athens museum dates a façade epistyle ca. 1350 BC; Rutter puts the group in LH IIIB. `gr-065` gives the range and says whose each end is |
| Heinrich Schliemann | born 6 January 1822; Hisarlik from April 1870; Mycenae 1876; died 26 December 1890 | Calder 1972 and *Ilios* for the birth; *Ilios* p. 20 for Hisarlik; Schuchhardt p. 16 n. for the death at Naples (`gr-057`) |
| Cyclopean walls of the Argolid | c. 1350 – 1200 BCE; last great circuits c. 1250 BCE | Odysseus (Mycenae, history tab): first Cyclopean wall c. 1350 BC; Rutter, Lesson 21: earliest systems later LH IIIA, the final ones "ca. 1250 B.C."; Odysseus (Tiryns): begun in the 14th century, finished at the end of the 13th (`gr-066`, `gr-067`) |
| Fall of the mainland palaces | c. 1200 BCE; Pylos c. 1200 – 1180 BCE | Tiryns and Midea "around 1200 BC" (Odysseus; Swedish Institute); Thebes "not long after 1225 BC" (Aravantinos et al., via Dickey's BMCR review) or c. 1200 (Thebes museum); Pylos c. 1200 – 1180 BCE, early LH IIIC (Judson 2023) and LH IIIC Early (Middleton 2024) (`gr-067` – `gr-070`) |
| Gla | in use c. 1300 – 1190 BCE | the excavators (Lane and Kountouri, MYNEKO 2016): LH IIIB fortress ca. 1300 – 1190 BCE, burnt once, rebuilt, burnt again ca. 1190; the Thebes museum "close to 1200 BC". Rutter's early-LH IIIB destruction is superseded (`gr-071`) |
| Tiryns: walls and fall | first wall 14th century BCE, last extension c. 1250 BCE, palace burnt c. 1200 BCE | Rutter, Lesson 21; an earthquake is not supported when tested (Maran 2022, p. 232; Hinojosa-Prieto 2020), so never state it as the cause (`gr-067`) |
| Midea: wall and fall | wall c. 1250 BCE, burnt c. 1200 BCE, cause open | Demakopoulou 2007 (pottery in the foundation trenches); Hinojosa-Prieto 2020 against an earthquake (`gr-070`) |
| Thebes: Mycenaean palace | c. 1400 – 1200 BCE; the House of Cadmus burnt early in the 13th century BCE | Rutter, Lesson 20; the Thebes museum; Dakouri-Hild 2001 (`gr-069`) |
| Kopais dyke | c. 1300 – 1250 BCE; modern drainage 1882 – 1931 | Kountouri et al. 2013: Gla and the works early 13th century (as `gr-071`); pottery from the dyke is LH IIIB, "the middle of the 13th century BC"; AROURA for the French (1882) and British (1887 – 1931) companies. The old card's "reflooded c. 1100 BCE" traces to Mamassis's misreading of Strabo and is dropped; the card gives "perhaps between 1200 and 1100 BCE" after Lauffer (via AROURA) in prose only (`gr-099`) |
| Linear B tablets on the mainland | c. 1400 – 1200 BCE | the convention of the B8 cards on Linear B and Mycenaean institutions (`gr-074` – `gr-087`, `gr-095`, `gr-096`); Palaima 1999 gives "end of LM II (ca. 1400 B.C.) to the end of LH IIIB (ca. 1200 B.C.)" |
| Fire of the Palace of Nestor; the Pylos tablets | c. 1200 – 1180 BCE | the beginning of LH IIIC (Judson 2022); older accounts say the end of LH IIIB, c. 1200 (`gr-068`, `gr-077`) |
| Decipherment of Linear B | announced 1 July 1952; first paper 1953; *Documents* 1956 | the Cambridge Mycenaean Epigraphy Group and the British Academy memoir of Chadwick (`gr-075`) |
| Dendra cuirass tomb (chamber tomb 12) | c. 1400 BCE; found 1960 | the Swedish Institute at Athens: "end of the 15th century BC"; the old "c. 1500 BCE" is dropped (`gr-088`) |
| Boar's tusk helmet | oldest known c. 1850 – 1700 BCE, Kolonna on Aegina; most c. 1700 – 1200 BCE | Zarka 2026 (Middle Helladic II); the old Shaft Grave start is dropped (`gr-089`) |
| Vapheio tholos | 15th century BCE (c. 1500 – 1400 BCE); found 1889 | the Athens museum's date for the Vapheio amethyst seal; Tsountas and Manatt, p. 7, and AJA 5 (1889), p. 380, for the 1889 dig (some modern works say 1888). No open source dates the cups themselves (`gr-092`) |
| Stirrup jar | made on Crete by the 17th century BCE; widespread by the late 14th century; inscribed jars c. 1300 – 1200 BCE | Kardamaki et al. 2016, p. 148; Pratt 2014; Judson 2018 (`gr-091`) |
| Baltic amber in Greece | from Grave Circle B, c. 1650 – 1550 BCE | Rutter's c. 1725 – 1675 is on the high chronology and is not used (`gr-093`) |
| Ahhiyawa in Hittite texts | c. 1400 – 1200 BCE; the Tawagalawa letter c. 1250 BCE | Waal 2019; Kelder 2004 – 2005 (`gr-095`) |
| Uluburun ship | sank c. 1320 BCE (c. 1335 – 1300 debated); excavated 1984 – 1994 | INA: ca. 1320 ± 15 BC; Smith 2023: ca. 1335 – 1305; Rutter ca. 1310; Bachhuber 2006: the 1305 dendro date was too early, the Nefertiti scarab sets the earliest limit (`gr-094`) |
| Cape Gelidonya ship | c. 1200 BCE | INA ("late 13th c."; "about 1200 B.C."); Rutter "around 1200 B.C. or a little later" (`gr-093`) |
| Mycenaean Miletus | Minoan c. 1700 – 1450 BCE; Mycenaean from c. 1400 BCE; destroyed by Mursili II c. 1315 BCE; fell again c. 1200 BCE | the Hamburg excavation, history and Temple of Athena pages; Kelder 2004 – 2005, pp. 71–74, and 2010; Barletta 2006 puts the last ruin as late as c. 1100 (`gr-098`) |
| Mycenaean expansion in the Aegean | c. 1450 – 1200 BCE | first wave in the second half of the 15th century BCE (Kelder 2004 – 2005, pp. 71–73); chamber tombs on Rhodes and Kos from LH IIB/IIIA1 (Georgiadis 2020); Rutter, Lesson 18 (`gr-097`) |
| Mycenaean road network | c. 1350 – 1200 BCE | the great roads, LH IIIA2/IIIB1 into IIIB (Brysbaert et al. 2020, p. 68); the Kazarma bridge has no close date, so "c. 1300 BCE" is dropped (`gr-100`) |
| Petras | settled before 3000 BCE; palace c. 1850 – 1470 BCE, first destroyed c. 1750 BCE | built at the beginning of MM IIA on Kephala's lower hill, destroyed at the end of MM IIB, burnt in LM IB and reoccupied (Tsipopoulou 2012, MoDIA 16) |
| Akrotiri, Thera | settled c. 4500 BCE; buried c. 1610 – 1540 BCE | Ephorate of Antiquities of the Cyclades for the start; the Thera section below for the end (`gr-042`) |
| Kastri, Kythera | Cretan in culture c. 2000 – 1470 BCE | Kiriatzi and Broodbank 2021 for the start (Cretan ways first appear late in the 3rd millennium); the end is the collection's LM IB figure (`gr-049`) |
| Cretan pottery in Egypt; Minoan paintings at Tell el-Dab'a | c. 1900 – 1800 BCE; 15th century BCE | Rutter and Merrillees; Bietak et al. 2012, Hatshepsut/Thutmose III to Amenhotep II (`gr-046`) |
| Kaptara at Mari | 1765 BCE | Foster 2018: Zimri-Lim at Ugarit (`gr-047`) |
| Idaean Cave | worship perhaps before 2000 BCE; richest gifts c. 900 – 600 BCE; last known rite in the mid-4th century CE | Stampolidis and Kotsonas 2013; Diener 2016 for the shields; the cult of Zeus himself is attested from the Classical period (`gr-055`) |
| Keftiu in Theban tombs | c. 1479 – 1425 BCE | the Metropolitan Museum's date for the Rekhmire copy, Thutmose III to early Amenhotep II |
| Mari records of the Caphtorians | c. 1780 – 1760 BCE | the palace of Zimri-Lim, as Palaima and Wilson-Wright's review gives it |
| Cretan pottery at Kahun and Harageh | c. 1900 – 1850 BCE | Rutter's "early 19th century", MM IB – IIA; Petrie puts the Kahun heaps under Senusret II |
| Final Palatial (Mycenaean) Knossos | c. 1470 – 1375 BCE | LM II – IIIA2 early; Rutter's pair is 1490/1470 – 1385/1375, and the collection takes the later of the first and the conventional fire date for the second (`gr-051`) |
| Knossos Linear B tablets | Chariot Tablets c. 1390 – 1370 BCE; the bulk c. 1375 BCE or c. 1250 BCE | the Room of the Chariot Tablets is LM IIIA1 (Driessen, as Lane's BMCR review gives it; Firth and Skelton 2016); the bulk is early LM IIIA2 on the conventional view and c. 1250 BCE, LM IIIB1/2, on Hallager's (Firth and Skelton, n. 38); `gr-052` gives both |
| Hilltop refuge settlements | from c. 1200 BCE; Karphi c. 1200 – 1000 BCE | the Kavousi Kastro founded at the start of LM IIIC and Vronda's settlement LM IIIC, c. 1200 – 1100 (INSTAP Study Center); Karphi after Wallace, as Antoniadis's BMCR review gives it; `gr-053` |
| Eteocretan inscriptions | c. 650 BCE to the 3rd century BCE | the Dreros text mid-7th century, the five from Praisos 6th – 3rd century (Zitelli 2024, after Duhoux 1982); Mnamon gives 7th – 3rd century |
| Praisos destroyed by Hierapytna | 145 – 140 BCE | Whitley 2023, between the death of Ptolemy Philometor and the consulship of C. Laelius (Strabo 10.4.12 for the event) |
| Isthmian wall | c. 1200 BCE, the excavator's date, but disputed | Broneer 1966 (pottery of the LH IIIB/IIIC transition), 1968; Loader 1995, 166–68, doubts that the stretches are one structure or all of Bronze Age date; the old c. 1250 – 1200 BCE is dropped (`gr-101`) |
| Troy VI; Troy VIIa | Troy VI from c. 1750 BCE, wrecked c. 1300 BCE; Troy VIIa destroyed c. 1230 – 1180 BCE (the general figure c. 1200 BCE) | Easton and Weninger and Rutter, Lesson 23, for the start; Hope Simpson for the earthquake c. 1300 and the sack c. 1200; Rutter, Lesson 27, for 1230 – 1180, adding that Blegen came to put it a generation earlier (`gr-102`, `gr-103`); most scholars blame an earthquake for the end of Troy VI, others the settling of the ground (Nur and Cline 2000, 56) |
| Troy made a city | 334 BCE | Strabo 13.1.26: Alexander's visit (`gr-102`) |
| Troy III – V; Troy VIIb; Ilion | Troy III c. 2270 – 2170 BCE; a gap ("Proto-IV"?) of about 110 years; Troy IV from c. 2060 BCE, Troy V ends c. 1750 BCE; Troy VIIb c. 1200 – 1050 BCE or later; Aeolic Greeks resettle the late 8th century BCE; Fimbria takes Ilion in the Mithridatic war | Easton and Weninger 2023 (Troy III begins 2267±10, ends 2170±10 cal BC; a 110±20-year gap; Troy IV begins 2060±10 cal BC); Rutter, Lesson 27 (VIIb1 c. 1230/1180 – 1150, VIIb2 c. 1150 – 1050 or later; the late 8th-century resettlement); Strabo 13.1.27 (Fimbria, Sulla, Caesar) (`gr-102`, its table); **corrected Dec 2026**: after VIIb the excavators find small but probably continuous settlement and cult, not an empty site resettled by Aeolic Greeks in the late 8th century BCE; Greeks took the ruins for Homer's city by c. 700 BCE (Rose, The Archaeology of Greek and Roman Troy, 2013, 44–71) |
| Lower city of Troy: the ditches | inner ditch c. 1500 – 1400 BCE; outer ditch c. 1250 – 1175 BCE (Troy VIIa) | Jablonka and Rose 2004 (`gr-104`); 25 – 35 ha and 5,000 – 6,000 people for the excavators, about 11 ha and at most 2,000 for Kolb 2004; ditch followed for almost 1 km with two gates; no Bronze Age wall proved |
| Beşik Bay graves | c. 1360 – 1320 BCE | Rutter, Lesson 23, and Kolb 2004 (`gr-105`) |
| Dardanelles (Hellespont) | bridged by Xerxes 480 BCE; crossed by Alexander 334 BCE; about 61 km long, 1.2 – 7 km wide, mean depth 55 m | Saçu et al. 2024; Jarosz et al. 2012 for the currents; the Beşik Bay graves are no longer on the card (`gr-105`) |
| Wilusa in Hittite texts | c. 1400 – 1209 BCE; the Alaksandu treaty c. 1280 BCE | Hope Simpson: from Tudhaliya I/II, c. 1400, to the end of Tudhaliya IV, c. 1209; Rose and Kolb for Muwatalli II's treaty (`gr-106`) |
| Late Bronze Age collapse | c. 1250 – 1150 BCE; Ugarit burned c. 1200 – 1175 BCE | Knapp and Manning 2016 (`gr-107`); three dry years in central Anatolia c. 1198 – 1196 BCE (Manning et al. 2023); 94 of 153 claimed destructions do not stand and only 23 of the other 59 were large (reviews of Millek: Middleton 2024; Guidi, BMCR 2026.11.20) |
| Ramesses III's war with the Sea Peoples | his 8th year, 1177 BCE, or 1188 BCE on a revised chronology | Breasted's *Ancient Records* for the year; Knapp and Manning for the two chronologies. A date line gives the range c. 1188 – 1177 BCE (`gr-108`); Merneptah's fifth year, the Libyan attack, is 1219 BCE or 1208 BCE on the same two chronologies (Kopanias 2017, 115), and the line now writes each pair with ‘or’ |
| Destruction of the Palace of Nestor | c. 1200 – 1180 BCE | early LH IIIC: Van Damme's review of Jung and Kardamaki, and Judson 2023 (`gr-109`; agrees with the "Fall of the mainland palaces" row); the excavators' 2024 paper (Davis et al.) keeps LH IIIC Early 1 and rejects a proposal of c. 1250 BCE |
| Postpalatial Greece (LH IIIC) | c. 1200 – 1050 BCE; Mycenae burnt again c. 1150 – 1125 BCE | Rutter, Lesson 29; Mikrakis's review of Middleton for the regional patchwork (`gr-110`) |
| Depopulation of southern Greece | steepest c. 1200 – 1100 BCE | Rutter, Lesson 28 (`gr-115`); one estimate has 500,000 – 700,000 people falling to 250,000 – 350,000 by c. 1000 BCE (Murray 2017, 237–38), which Dickinson 2021 thinks beyond the evidence |

**Three standing notes.** (1) "Neopalatial" and "Postpalatial" do not describe KNOSSOS, which went on
functioning as an administrative centre after the other palaces fell (Rutter says so in terms); a Knossos
card says "the other palaces" rather than "the palaces". (2) The Minoan palaces were first built at the
start of MM IB and all but Knossos were destroyed in LM IB — `c. 1470 BCE` is the collection's figure for
that destruction horizon (`gr-050` may keep its `c. 1490 – 1470 BCE` span, which is Rutter's pair).
(3) **The final destruction of the Knossos palace is disputed**: the conventional date is early LM IIIA2,
`c. 1375 BCE`, and Rutter records a further destruction in LM IIIB; a card gives `c. 1375 BCE` and, where
the question matters, says that some scholars put the end later.

### The Thera eruption

**Disputed, and given as a range with whose it is.** Radiocarbon — above all the olive branch buried
alive on Thera — long put it at `c. 1627 – 1600 BCE`; the archaeological synchronisms with Egypt put it in
the 16th century. **The newer radiocarbon calibration has moved the science towards the second**:
Graziadio (2025, p. 56) reports that IntCal20 and the Pearson et al. tree-ring work make 1611 BCE
"unlikely" and 1561 BCE "a reasonable hypothesis", while calling the date still unsettled, and Manning
(2022) argues for the Second Intermediate Period. So a card now writes **"recent studies favour the
16th century BCE, and others allow about 1610 BCE"** (that is `gr-001`'s wording), and a date line gives
the range `c. 1610 – 1540 BCE` rather than either figure alone. It fell late in LM IA. A card never gives
one of the two as settled. **B5 brought `gr-042`–`gr-045` into line**: each date line reads `c. 1610 – 1540 BCE`,
and each card's prose gives both ends, with the 1540 BCE end resting on Rutter's `ca. 1550/1540`.

## The Early Iron Age and the Archaic period (to be confirmed as each deck's batch reaches it)

| | |
|---|---|
| Submycenaean | c. 1070 – 1000 BCE (corrected in B11–B14; see the next section) |
| Protogeometric | c. 1050 – 900 BCE; start c. 1020 – 1000 BCE by radiocarbon |
| Geometric | c. 900 – 700 BCE |
| Orientalising | the end of the 8th century BCE through the 7th (corrected by B35, `gr-322`: no reachable source gives the old c. 720 – 620 BCE, so the card's line is empty and its prose says the centuries) |
| Archaic period | c. 800 – 479 BCE by convention; other starts 776 BCE (called a ‘fragile peg’) and 700 BCE | Shapiro 2007; Davies 2009; Kühr 2008 (`gr-321`) |
| First Olympic Games (traditional) | 776 BCE |
| Classical period | 480 – 323 BCE (confirmed by B62, `gr-586`: some histories start at 479 BCE, and one ends it at Philip's murder in 336 BCE, both in prose only) |
| Hellenistic period | 323 – 31 BCE (Actium); the sources of `gr-845` and `gr-801` print 323 – 30 BCE, the death of Cleopatra and the end of Ptolemaic rule |

## The Early Iron Age (confirmed by B11–B18, `gr-111` – `gr-170`)

**The periods are pottery phases, and their absolute dates are moving.** The conventional figures are kept
as each card's first row; the radiocarbon figures, where a card gives them, are a second row saying so.

| period or event | the collection says | source |
|---|---|---|
| Greek Dark Ages (the old name) | c. 1050 – 700 BCE | Rutter, Lesson 29; the Protogeometric stage after Papadopoulos's review of Lemos and Scotton's of Dickinson (`gr-111`); others now start it c. 1200 BCE and end it anywhere from 900 to 700 BCE, and specialists prefer ‘Early Iron Age’ (Kotsonas 2016, 240–41, 260–64); the Lefkandi centaur was made c. 900 BCE (the excavation's Toumba page) |
| Submycenaean | c. 1070 – 1000 BCE | **corrected in B11–B14** from the provisional "c. 1075 – 1050". Toffolo et al. 2013 end it c. 1020 – 1000 BCE by radiocarbon from Lefkandi, Kalapodi and Corinth; the start, c. 1070 BCE, is another team's figure, which they take as likely (`gr-112`). The ministry's Kerameikos page (now dead) started it c. 1100 BCE; the start is ‘1070/40 BCE’ in that paper; most scholars accept a stage in time, a minority see tomb pottery of the last Mycenaean phase (Rönnberg, BMCR 2018.09.09; Papadopoulos, BMCR 2008.06.16); iron weapons and cremation at Athens begin only in the transition to the Protogeometric (Ruppenstein 2009, 329) |
| Protogeometric | c. 1050 – 900 BCE; start c. 1020 – 1000 BCE by radiocarbon | **corrected in B11–B14**: the conventional 1050 is kept, and Toffolo et al. 2013 put the start at c. 1020 – 1000 BCE, "probably too high" being their verdict on 1050 (`gr-111`, `gr-113`); one study starts the style in central Macedonia in the 12th century BCE (Van Damme and Lis 2024); the Athenian origin is still the majority view |
| Geometric | c. 900 – 700 BCE; Late Geometric from c. 760 BCE | Kotsonas 2016 and Gimatzidis and Weninger 2020; radiocarbon from Zagora and Sindos would start Late Geometric more than a century earlier (Alagich et al. 2024), which `gr-114` gives as a debate; conventional stages Early 900 – 850, Middle 850 – 760, Late 760 – 700 BCE (Smithson 1968); first western colonies 760 – 735 BCE by the traditional dating (Gimatzidis and Weninger 2020) |
| Lefkandi | occupied c. 2100 – 700 BCE; cemeteries c. 1050 – 825 BCE | the Oxford excavation pages; the sack once reported at c. 700 BCE rests on limited evidence and the town may simply have declined (Lloyd 2014, 138–39; `gr-116`) |
| Toumba building at Lefkandi | built c. 950 BCE (Middle Protogeometric); about 50 by 14 m | the Lefkandi Excavation Project; Knodell 2021, 162–65. Found in 1980 (Knodell) or 1981 (the project), so the card gives no year (`gr-117`) |
| Nichoria | Mycenaean town c. 1600 – 1200 BCE; Dark Age village c. 1075 – 750 BCE | the Messenian ephorate for the first; the excavators' Dark Age I – III, as Kotsonas gives them, for the second (`gr-118`); the village was at its largest c. 975 – 850 BCE and mostly burnt c. 750 BCE; the Mycenaean town shows no burning (Dibble 2017, 39–44) |
| Zagora on Andros | first settled c. 1015 – 925 BCE by radiocarbon (c. 900 BCE by the pottery); abandoned c. 700 BCE; sanctuary used to c. 425 – 400 BCE | Alagich et al. 2024; the Zagora Archaeological Project; Coucouzeli 2018, 31 (`gr-119`, `gr-114`) |
| Iron metallurgy in Greece | in graves after c. 1200 BCE; commonplace c. 900 BCE | Nerantzis et al. 2022; Mokrišová and Verčík 2022, who find smelting hardly attested before c. 750 BCE; slag on Thasos c. 1050 – 800 BCE (`gr-120`) |
| Cremation burial | a few cases c. 1200 – 1100 BCE; Athens turns to it suddenly c. 1050 – 1000 BCE; burial of the body the main rite again in Attica c. 760 – 700 BCE | Ruppenstein 2013, 185–94, who rejects the older Anatolian origin; Davies 2024 for the Late Geometric (`gr-121`) |
| Cist grave | common c. 2000 – 1700 BCE (Middle Helladic); popular again from c. 1070 BCE (Submycenaean) | Rutter, Lesson 9; Ruppenstein 2013, who accepts only the Argos mound between the two, where Rutter, Lesson 29, sees a return in the later 12th century BCE (`gr-122`) |
| Kerameikos | burials from prehistoric times, about 120 graves of the 11th century BCE; public war cemetery from c. 500 BCE; city wall after 480 BCE; Pericles's speech winter 431 – 430 BCE; dug from 1870, by the German Institute from 1913 | Banou and Bournias 2014; Arrington 2010; Thucydides 2.34 (`gr-123`). The ministry's Odysseus page is dead |
| Dipylon Amphora | c. 760 – 750 BCE (Late Geometric Ia); about 1.6 m tall | Banou and Bournias 2014; Alexandridou 2022; found not at the Dipylon but in a cemetery about 300 m away (Coulié 2012–13; `gr-124`) |
| Geometric pottery | c. 900 – 700 BCE: Early to c. 850, Middle to c. 760, Late to c. 700 BCE; crowded figure scenes from c. 770 – 760 BCE | as the Geometric row; Banou and Bournias 2014 (`gr-125`) |
| Hero cult at Bronze Age tombs | begun by the 10th century BCE at the latest; peak c. 800 – 600 BCE; at Menidi into c. 500 – 400 BCE; second peak c. 400 – 100 BCE | Souyoudzoglou-Haywood 2020, 223–24; Whitley 2002, 124; the West Attica ephorate for Menidi. Now usually called ‘tomb cult’ (`gr-126`) |
| Lyre players in early art | Pylos fresco c. 1300 – 1200 BCE; Late Geometric jug from Athens c. 700 BCE | Sherratt 2017, 44–47 (`gr-127`) |
| The Homeric poems composed | disputed, c. 760 – 640 BCE; "about 700 BCE" stands as a rough mean | Altschuler et al. 2013 for 760 – 710; M. L. West, in Ford's review, for 680 – 640 (`gr-128`, `gr-130`); for the Odyssey the range runs to c. 630, West's date for it (Powell, BMCR 2018.06.39; `gr-131`); others keep the text fluid into the 6th century BCE (Nagy 2001). Cards that say "about 700 BCE" or "not much before 700 BCE" (`gr-127`, the myth cards) need no change. Pre-eminent over the rest of epic by c. 500 BCE (Holmberg, `gr-128`) |
| Iliad manuscripts | earliest papyri c. 400 – 200 BCE; Venetus A c. 900 – 1000 CE | Bird 2010; Blackwell and Dué 2009 (`gr-130`) |
| The *Iliad*'s poet at work, one modern view | c. 680 – 640 BCE, revising a written text | Ford's review of West, *The Making of the Iliad* (2011); given as one reconstruction, not the convention (`gr-128`, `gr-130`) |
| Nestor's Cup buried | c. 750 – 700 BCE | Gigante et al. 2021 (`gr-132`) |
| Homeric Question, modern | Wolf's *Prolegomena* 1795; Parry's fieldwork 1933 – 1935; *The Singer of Tales* 1960; Parry's thesis 1928 | the reviews on `gr-129`; the Milman Parry Collection's own page (`gr-129`, `gr-133`); the oral explanation of the formulas dates from Parry's papers of the 1930s, not the thesis (Finkelberg 2004) |
| Rhapsodes at Athens and Syracuse | the Homer-only law c. 560 – 510 BCE; the relay rule undated, credited to Hipparchus or to Solon; Cynaethus at Syracuse 504 – 501 BCE | the note on Lycurgus, *Against Leocrates* 102; Collins 2004 for the two authors of the rule, Collins 2001 for Cynaethus (`gr-134`) |
| Homeric society | one reading c. 1000 – 800 BCE; others the 8th or the early 7th century BCE; others a mixture of ages | Snodgrass 1974 for the 10th and 9th centuries; Elmer 2017; van Wees in Lloyd 2014 (`gr-135`) |
| basileus | *qa-si-re-u* in Linear B c. 1400 – 1200 BCE; the local chiefs the highest rulers after c. 1200 BCE; a royal title for Alexander's successors from 306 BCE | Palaima; Judson 2022; Plutarch, *Demetrius* 18 (`gr-080`, `gr-139`) |
| Hesiod; *Theogony*; *Works and Days* | the poet c. 700 BCE; the *Theogony* c. 700 – 650 BCE (c. 730 was an estimate of 1966, since given up); the *Works and Days* c. 700 – 650 BCE | Clay and Vergados 2026, 2; Gainsford 2015, 5 and 9 (West 1966, Janko, West 2012, Kõiv 2011); `gr-140` – `gr-142`. "c. 700 BCE" stands as the conventional date on the myth cards |
| Ascra | very small c. 700 BCE; 11 hectares and about 1,300 people in Classical times; destroyed by Thespiae in the 7th or the 4th century BCE, if at all | Bintliff 1996, 196–99; Clay and Vergados 2026, 4 (`gr-143`) |
| Greek alphabet | adopted c. 800 BCE or in the century before (the usual view; proposals run from the 14th to the 8th century BCE); early finds c. 800 – 750 BCE from Lefkandi and Eretria, disputed, and secure only after c. 750 BCE | Elvira Astoreca 2021, 7–9; Steele 2026, 59–61; Waal 2019 (`gr-144`) |
| The earliest alphabetic writing | a vase from Gabii c. 825 – 775 BCE; Phrygian at Gordion c. 800 BCE; Methone and the Dipylon inscription 8th century BCE; Nestor's Cup c. 730 BCE; the Marsiliana tablet early 7th century BCE; left to right the rule from c. 500 BCE | Steele 2026; Waal 2019 (`gr-144`, its table) |
| Phoenician alphabet | signs from Egypt and Sinai early in the 2nd millennium BCE; the Lachish sherd 15th century BCE; the fixed 22 letters c. 1000 BCE | Lam 2010; Höflmayer et al. 2021 (`gr-145`) |
| Dipylon inscription | the jug c. 740 BCE; found 1871 in the cemetery by the Eriai Gate, not at the Dipylon | Cullhed 2021; Alexandridou 2022; Galanakis for the 1871 dig (`gr-146`) |
| Nestor's Cup | made c. 730 BCE; buried c. 720 BCE | Gigante et al. 2021 (`gr-147`); `gr-132`'s "c. 750 – 700 BCE" is the same tomb's broader bracket; the burnt bones are of at least three people, none evidently a child (Gigante et al. 2021) |
| Pithekoussai | Greek goods in Campania by c. 780 BCE; Euboeans at Cumae for a season c. 775 – 750 BCE; founded c. 760 – 750 BCE | D'Acunto et al. 2021; Turfa's review of Ridgway for 780 (`gr-148`, `gr-150`) |
| Al Mina | first Aegean links c. 825 – 800 BCE; founded c. 800 BCE, certainly before 750; Unqi made an Assyrian province 738 BCE; Ionian pottery takes over by c. 670 BCE | Radner and Vacek 2020, 145 (`gr-149`) |
| Phoenicians at Kommos | from c. 900 BCE; over before c. 600 BCE | Haggis's review of *Kommos IV*; Lamaze's review of Muñoz Sogas (`gr-151`) |
| Ionian migration | Eratosthenes: 140 years after Troy (1184/3 BCE), so 1044/3 BCE; pots like Athens' at Miletus c. 1050 BCE; the story first attested in the 6th century BCE; no single large migration in the finds | Möller 2005, 246–50; Smith's review of Gorman; Mac Sweeney 2017 (`gr-152`) |
| Phoenicians in the Aegean | jars at Kommos from the late 10th century BCE; an inscribed bowl at Knossos 920 – 875 BCE; the pillar shrine c. 800 BCE; visits end before c. 600 BCE | Bourogiannis 2018; Haggis; Lamaze (`gr-151`) |
| Aeolian migration | no BCE date: Strabo dates it only as four generations before the Ionian migration | Strabo 13.1.3; no trace of newcomers in the early 1st millennium BCE, Rose 2008 (`gr-153`) |
| Dorian invasion (abandoned theory) | the palaces fall c. 1200 BCE; the ancient date 1104/3 BCE is Eratosthenes' Troy less 80 years | Möller 2005, 246–50; Hall 2003, 143–44 (`gr-154`) |
| Return of the Heracleidae | the story attested in the 7th century BCE (Tyrtaeus); the sharing out of the Peloponnese first in 462 BCE (Pindar); the ancient date 80 years after Troy | Luraghi 2014, 141–43; Möller 2005 (`gr-155`) |
| Koine spreads | c. 400 – 300 BCE | Buck 1910 (`gr-156`) |
| Opheltas spit | c. 1050 – 950 BCE; Megalopolis decree in Arcadian c. 200 BCE | Petrakis's review of Steele; Buck (`gr-157`) |
| Greek dialects | Mycenaean c. 1400 – 1200 BCE; the koine spreads c. 400 – 300 BCE | van Beek 2022; Buck (`gr-156`) |
| Cypriot city-kingdoms | first recorded c. 707 BCE, seven kings (Sargon II); ten kings 673/2 BCE (Esarhaddon); nine c. 350 BCE; Kition's last king killed 312 BCE; all gone c. 310 BCE | Cannavò; Markou; Christodoulou (`gr-158`) |
| Cypriot syllabary | c. 800 – 300 BCE; gone by the 1st century BCE | Willi's and Körner's reviews (`gr-159`); deciphered 1871 – 1876 with the help of a bilingual found in 1869 (Perna) |
| Synoecisms | Elis c. 471 BCE, though already a town; Rhodes 408/7 BCE; Megalopolis after Leuctra, 371 BCE (`gr-674`: 371 or 368) | the sources of `gr-160`, whose data section dates only its examples |
| Rise of the polis | c. 800 – 700 BCE on the usual view, slow growth before and firm institutions from shortly after 700 BCE on another; the Copenhagen inventory of 1,035 covers c. 650 – 323 BCE | Vlassopoulos's review of Hall; Ma 2016; the reviews of Hansen and Nielsen (`gr-161`) |
| Aetolian defeat of Athens | 426 BCE; about 120 Athenian heavy infantry killed, not 300 | Thucydides 3.98 (`gr-162`) |
| Olympia | cult from the late 11th century BCE; first games 776 BCE by tradition (Hippias of Elis, c. 400 BCE); wells from the early 7th century BCE; Elis in charge from at least 550 BCE; temple of Zeus c. 470 – 456 BCE; Phidias's Zeus c. 430 BCE; the games end in the early 5th century CE, not in 393 | Childs's, Giaccone's, Brunet's and the Kennells' reviews (`gr-163`) |
| Delphi | earliest offerings late 9th century BCE; Pythian Games from 586 or 582 BCE; temple burnt 548/547 BCE and ruined by a landslide c. 373 BCE; the First Sacred War (c. 590 BCE) doubted | Childs's and Kennell's reviews; Vanden Broeck-Parant 2021; Bowden 2020 (`gr-164`) |
| Heraion of Samos | cult from c. 1700 BCE; first temple c. 680 BCE, no longer the 8th century BCE; Rhoikos temple c. 570 BCE; Polycrates' temple from c. 530 BCE, never finished | Papalexandrou's and Sapirstein's reviews; Scott 2015 (`gr-165`) |
| Perachora | first temple c. 800 BCE; new harbour temple c. 525 – 500 BCE; almost dies out after 146 BCE; one sanctuary, of Hera Akraia; Megara's early ownership is only a theory | the official site page; Salmon 1972; Økland 2023 (`gr-166`) |
| Wealth moves from graves to sanctuaries | c. 750 BCE (the Corinthia) | Owen's review (`gr-167`, `gr-170`) |
| Mantiklos "Apollo" | c. 700 – 675 BCE | Preiswerk 2024, 178 (`gr-167`) |
| Tripod dedications | grow from c. 900 BCE, fast after 800; human figures from c. 750 BCE; fade at Olympia c. 700 – 600 BCE | Jones's and Hamilton's reviews; Turbeville 2019; Rönnberg 2019/20 (`gr-168`) |
| Warrior burials | a new sequence from the 11th century BCE at Athens; the Agora grave c. 900 BCE; bent swords c. 950 – 850 BCE; the Argos panoply c. 750 – 700 BCE; the custom ends at Argos c. 700 BCE; the Eretria plot c. 710 – 680 BCE | Lloyd 2014; Blegen 1952; Courbin 1957 (`gr-169`) |
| Eighth-century revival | c. 800 – 700 BCE, quickening c. 750 BCE; the city-state mostly 7th century BCE; growth of Attica at most 0.3 – 0.4% a year | Knodell 2021, 193 and 235; Hatzimavroudi 2004 for Scheidel's figure (`gr-170`) |

## The polis, colonisation and Sparta (confirmed by B19–B29, `gr-171` – `gr-275`)

**Where a source gives only a century, the card says the century**, on the date line and in prose, and never
turns it into a year range (`gr-190`, `gr-195`, `gr-197`, `gr-203`, `gr-214`, `gr-219`, `gr-231`, `gr-235`,
`gr-239`, `gr-250`). A line holding only centuries yields no sort year, so such a card's line is left empty and
the century stays in prose (`gr-220`, `gr-251`, `gr-259`).

| period or event | the collection says | source |
|---|---|---|
| Dreros | temple of Apollo early 8th century BCE; its hammered bronzes c. 700 BCE; the law on the kosmos c. 650 – 600 BCE; destroyed by Lyttos c. 200 BCE; its agora is Hellenistic | Youni; Diener 2016; Kotsonas 2022; Morgan 2024 (`gr-171`) |
| Chora, land divided by plan | Metapontum c. 450 BCE; Chersonesos c. 350 – 300 BCE | Attema 2025; Stolba and Andresen 2015 (`gr-172`) |
| Agoras | Megara Hyblaia, public ground from the 8th century BCE; the famous square at Athens c. 600 – 500 BCE, by some after 500 (disputed) | Papadopoulos 1996; the sources of `gr-174` |
| Citizen numbers | Athens c. 60,000 in 431 BCE and c. 30,000 in the later 4th century BCE, both estimates; Spartan homoioi about 8,000 in 480 BCE | van Wees 2018 and Lape 2000, for Hansen; Doran 2011 (`gr-175`) |
| Hoplite panoply | bell cuirass from c. 725 BCE (Argos); the kit widespread by c. 650 BCE; the load perhaps 18 – 22 kg, not 32 kg or more; Lechaeum 390 BCE | Howe's review of Snodgrass; Krentz through Webb 2018; Sears 2010 (`gr-180`) |
| Phylai, phratries and gene at Athens | ten tribes from 508/507 BCE, 12 from 307/306, 13 from c. 224 BCE; Draco's law 621/620 BCE; the Dekeleia decrees 396/395 BCE; the Salaminioi 363/362 BCE | Lambert; Attic Inscriptions Online, RO 5 and RO 37 (`gr-176` – `gr-178`) |
| Massed phalanx | disputed: by 700 BCE at the latest on one view, closed ranks only c. 500 BCE on another; Mantinea 418 BCE; Leuctra 371 BCE, Thebans 50 deep against 12 | Lanphier 2025; Daly's review of van Wees; Xenophon, *Hellenica* 6.4.12 (`gr-181`) |
| Double-grip shield | emerged c. 720 – 700 BCE | Daly's review of van Wees (`gr-182`); first known picture of its inside c. 690 – 670 BCE (D'Acunto 2013, 90) |
| Corinthian helmet | invented c. 700 BCE; in most vase pictures c. 580 – 500 BCE; fading c. 500 – 475 BCE | Prag et al. 2008; Lanphier 2025 (`gr-183`) |
| Hoplite reform (a modern theory, doubted) | supposed change c. 700 – 650 BCE; the shield c. 720 – 700 BCE; closed ranks c. 500 BCE on the gradual view; the classic article 1947 | Sears's and Daly's reviews; Taylor 2017 (`gr-184`) |
| Chigi vase | painted c. 650 – 640 BCE; found January 1882 (Hurwit says 1881) | D'Acunto 2013; Rasmussen 2013 (`gr-185`) |
| Orthagorids of Sicyon; Cypselids of Corinth | Aristotle's 100 years for Sicyon, from c. 670 BCE by a translator's reckoning; Cypselus c. 657 – 627 BCE, conventional (counted from the mythical Return of the Heraclids; as late as c. 630 BCE possible); his chest at Olympia c. 580 – 570 BCE | Rackham's notes to Aristotle, *Politics* 1315b; the sources of `gr-187` (`gr-186`, `gr-187`) |
| Periander | c. 627 – 587 BCE, conventional; 40 years in Diogenes Laertius, 44 in Aristotle; a low chronology ends the dynasty c. 550 – 540 BCE | the sources of `gr-188`; Mosshammer's review of Lapini |
| Corinth | earliest finds c. 6500 – 5750 BCE, lasting settlement from c. 1000 BCE; Syracuse founded 733 BCE by tradition; standing temple of Apollo c. 560 – 540 BCE; sacked 146 BCE; refounded 44 BCE | American School excavation pages; Strabo 8.6.23 (`gr-189`) |
| Diolkos | c. 600 BCE from pottery and letters, some stretches perhaps much later; fleets hauled 412, 220, 217, c. 207 and 102 BCE; cut 66 – 68 CE | Slane's review of Pettegrew and the other sources of `gr-190` |
| Cleisthenes of Sicyon | ruled c. 600 – 569 BCE; Agariste married c. 575 BCE; the dynasty ended c. 520 – 505 BCE | Parker, *Tyche* 1992 (`gr-191`) |
| Polycrates | tyrant of Samos c. 540 – 522 BCE (533 BCE in Eusebius; the early 540s on one recent view); killed at Magnesia at the end of 523 or the beginning of 522 BCE | Carty 2015; Iancu 2024 (`gr-192`) |
| Tunnel of Eupalinos | c. 550 – 530 BCE, perhaps under Polycrates; 1,036 m; the channel found 1853, the tunnel cleared 1882 | Yoshitake 2012; Raepsaet; Apostol (`gr-193`) |
| Pheidon of Argos | date unknown: 748 BCE in Pausanias (8th Olympiad), c. 600 BCE by Herodotus's story; modern views from the middle of the 8th to the first half of the 6th century BCE; the change to 668 BCE is rejected by Kõiv (`gr-244` gives Fragkaki's c. 670 BCE in an answer) | Kõiv 2000; Pausanias 6.22.2 (`gr-194`) |
| Cleisthenes of Sicyon | c. 600 – 569 BCE, approximate; Pythian chariot victory 582 BCE; Agariste's wedding c. 575 – 570 BCE | Parker 1992 and the other sources of `gr-191` |
| Archaic Argos | Asine destroyed c. 700 BCE; Hysiae 669 BCE, doubted by some; Thyrea lost c. 546 BCE; Sepeia c. 494 BCE; a fourth tribe from c. 460 BCE | Yioutsos 2017; Kõiv 2000; Jackson 2000; Kierstead's review of Grote (`gr-195`) |
| Aegina | first coins c. 580 – 550 BCE; Aphaia sculptures c. 500 – 480 BCE, or after the Persian Wars on a newer view; Salamis 480 BCE; walls and fleet taken c. 456 BCE; people expelled 431 BCE | Haarer 2000; British Museum; Lloyd 2020; Loomis's review of Figueira (`gr-196`) |
| Chalcis and Eretria | Chalcis founded in the 11th century BCE, Eretria in the 9th; Chalcis beaten by Athens 507 – 506 BCE; Eretria sacked 490 BCE | Domínguez's review of Parker; Munn's review (`gr-197`) |
| Lelantine War | proposed dates c. 750 – 550 BCE; one reconstruction c. 710 – 650 BCE; outcome unknown, and doubted altogether by some; only one building at Lefkandi is known to have burned; West Gate graves at Eretria c. 710 – 680 BCE; Chalcis beaten by Athens 506 BCE; Eretria sacked 490 BCE | Domínguez's review of Parker; Lloyd 2014; Knodell 2021; Bershadsky (`gr-197`, `gr-198`) |
| Archaic Miletus | Ionians settle c. 1050 BCE (as `gr-152`); leading city of Ionia by 700 BCE; revolt 499 BCE, sacked 494 BCE | Smith's review of Gorman; Badian, *Encyclopaedia Iranica* (`gr-199`) |
| Ionia | settled c. 1000 BCE; Cyrus defeats Lydia probably 547 BCE; revolt 499 – 493 BCE; the league's date is open | Badian and Dandamayev, *Encyclopaedia Iranica*; Mac Sweeney 2017 (`gr-200`) |
| Panionion | founding of the Ionian League unknown: late 8th or early 7th century BCE (Vujčić), c. 600 BCE only if Çatallar Tepe is the site (rejected by Ateşlier and Erön 2022); meetings c. 550 – 494 BCE; council before Lade 494 BCE; festival at least to the mid-3rd century CE | Nudell 2023, 211–18; Vujčić 2009; Demetriou's review (`gr-201`) |
| Artemision at Ephesus | first ringed temple 7th century BCE (second quarter; once dated to the 8th century BCE); marble (‘Croesus’) temple begun c. 580 – 570 BCE, before Croesus’s reign (c. 560 – 547 BCE), and perhaps 120 years in building; burned 356 BCE; Goths 262 CE; found on the last day of 1869 CE | Kerschner 2022; Leloux 2018; Ohnesorg 2007; Nudell 2023; Wendt’s and Naerebout’s reviews (`gr-202`) |
| Greek colonisation | mostly 8th – 6th century BCE; Pithekoussai first in the west, 8th century BCE; Corcyra 733 BCE; most Black Sea cities 7th – 6th century BCE | Knight 2019; Momrak 2007; Petropoulos’s and Baebler’s reviews; Scheidel 2003 for population (`gr-203`, `gr-218`) |
| Apoikia | word first attested late 6th century BCE; Brea decree c. 440 – 432 BCE (uncertain); Kamarina founded 598 BCE, destroyed by Syracuse 553/552 BCE | Knight 2019; Attic Inscriptions Online, IG I³ 46; Morakis 2024 (`gr-204`) |
| Oikist | Archias, Syracuse c. 733 BCE; Battus, Cyrene c. 630 BCE (as `gr-206` – `gr-208`) | Mele 2007; Momrak 2007 (`gr-205`) |
| Battus | founded Cyrene c. 630 BCE; reigned 40 years by Herodotus 4.159 (conventionally c. 631 – 599 BCE) | the sources of `gr-207` |
| Cyrene | founded c. 630 BCE (sources vary 632 – 630; Austin: last third of the 7th century BCE); king murdered and Demonax c. 550 BCE; monarchy ends c. 440 BCE; left to Rome 96 BCE; Jewish revolt 115 – 117 CE | the sources of `gr-206` |
| Syracuse | founded c. 733 BCE by tradition (680 – 675 BCE on one criticised low dating); Gelon tyrant 485 BCE; democracy 466 – 406/405 BCE; sieges 414 – 413, 396, 310 – 307 BCE; taken by Rome 212 BCE | the sources of `gr-208` |
| Megara Hyblaea | founded c. 728 BCE (729/8 in Morakis 2024); planned by c. 700 BCE; taken by Gelon 483 or 482 BCE; by Marcellus 213 BCE; pottery gap only c. 480 – 460 BCE | the sources of `gr-209` |
| Gela and Acragas | Gela 688 BCE; Acragas c. 580 BCE (582 – 580); Acragas sacked 406 BCE; Gela destroyed 405 BCE | the sources of `gr-210` |
| Selinus | founded 651/650 BCE by Diodorus’s figures, 628/627 BCE by Thucydides’s; great temples from the late 7th century to 460 BCE; destroyed by Carthage 409 BCE; abandoned c. 250 BCE | Harms et al. 2025; Smith’s and Barletta’s reviews (`gr-211`) |
| Croton | founded late in the 8th century BCE (c. 709 or 703 BCE only in a translators’ note to Strabo); Olympic century 588 – 488 BCE; Sybaris destroyed c. 510 BCE; Pythagoreans attacked c. 510 and c. 450 BCE; sacked by Dionysius I 379 BCE | Institute of Classical Archaeology; Nielsen’s review; Huffman, SEP (`gr-213`) |
| Sybaris | founded c. 720 BCE; destroyed c. 510 BCE; Thurii 444 – 443 BCE; Copia 194 BCE | Colburn 1976; Evans’s review; Diodorus 12.9 (`gr-212`) |
| Taras | founded 706 BCE by tradition (Eusebius), doubted by one scholar; Iapygian defeat and democracy 473 BCE; at its height 380 – 350 BCE; accepted Roman rule 272 BCE; retaken by Rome 209 BCE | Fornis and Jara 2021; Huffman, SEP “Archytas”; Lendering, Livius (`gr-214`) |
| Cumae | founded c. 750 – 740 BCE on recent finds (older estimate no later than 730 – 720 BCE); Etruscans beaten 524 and 474 BCE; Campanians 421 BCE | D’Acunto 2020 and 2024; Evans’s review; Dionysius 7.3–8; Diodorus 11.51 (`gr-215`) |
| Massalia | founded c. 600 BCE from Phocaea; own wine jars from c. 525 BCE; its wine led in southern Gaul until the 2nd century BCE; sided with Pompey and fell to Caesar 49 BCE | Davidson's review; McGovern et al. 2013; Rice 2023; Caesar, <i>Civil War</i> 2.22 (`gr-216`) |
| Emporion | settled c. 575 – 550 BCE by Phocaeans, probably from Massalia; lead letter late 6th or early 5th century BCE; Pegasus drachmas 3rd century BCE; Roman landing 218 BCE | Miró and Santos 2014; Montes-Landa et al. 2020; Principal and Padrós Gómez 2022 (`gr-217`) |
| Berezan | 647 BCE in Eusebius; c. 625 – 600 BCE by its finds. Black Sea colonisation mostly 7th – 6th centuries BCE; Black Sea grain at Athens in quantity only from the end of the 5th century BCE | Baebler's reviews; Braund 2007 (`gr-218`) |
| Byzantium | founded c. 660 BCE, mainly from Megara; left Athens 411 BCE; war with Rhodes 220 BCE; Constantine's new bounds 11 May 330 CE | Gabrielsen 2007, 287; Polybius 4.47; Feeney's review (`gr-219`) |
| Olbia | founded c. 620 – 580 BCE (older view: second quarter of the 6th century BCE); rampart end of the 6th or beginning of the 5th century BCE; sole centre of its area by the mid-5th century BCE; sacked by the Getae mid-1st century BCE | Fornasier, Buiskykh and Kuzmishchev 2022, 88; Rusjaeva 2003; Baebler; Krapivina 2005 (`gr-220`) |
| Naucratis | earliest pottery c. 615 – 610 BCE (usual dating); Amasis 570 – 526 BCE, who reorganised rather than founded it | Chaniotis 1997; Pfeiffer 2013 (`gr-221`) |
| Greek mercenaries in Egypt | Psammetichus I 664 – 610 BCE; Nubian campaign 593 – 592 BCE; Amasis overthrows Apries 570 BCE; Persian conquest 526 BCE (525 on the older dating) | Pfeiffer 2013; Struffolino 2018; Luraghi 2026 (`gr-222`) |
| Magna Graecia | Pithekoussai mid-8th century BCE; Thurii 444 – 443 BCE; Tarentum defeated by Rome 272 BCE; Greek still used at Naples, Velia and Rhegium in the 2nd century CE | Evans 2005; Fronda 2003; Owens 1995 (`gr-223`) |
| Lydian electrum coinage | first struck c. 660 – 630 BCE; lion heads under the Ephesus shrine of c. 640 – 620 BCE; replaced by Croesus mid-6th century BCE | Meadows 2021; Rutter 2021; Kroll 2010 (`gr-225`) |
| Coinage | begins c. 660 – 630 BCE; Croesus’s gold and silver mid-6th century BCE; Athens’s first silver coins c. 540 – 500 BCE | Meadows 2021; Kroll 2010; Davis et al. 2025 (`gr-224`) |
| Olympic truce | origin legendary (Iphitus and Lycurgus); Sparta barred 420 BCE; battle at Olympia 364 BCE; modern revival 1993 – 1994 CE | Nielsen 2014, 137; Thucydides 5.49–50; Xenophon, Hellenica 7.4.28–29; Chernykh 2025 (`gr-230`) |
| Olympic Games | first games 776 BCE, by tradition; victor list compiled c. 400 BCE; last recorded 385 CE; end placed by Remijsen under Theodosius II, 408 – 450 CE, not in 393 CE | Papakonstantinou, BMCR 2000.06.24; Brunet, BMCR 2009.04.67; Kennell, BMCR 2016.04.11 (`gr-229`) |
| Panhellenic games | Olympia 776 BCE, Isthmia 582 BCE, Nemea 573 BCE, all by tradition; Delphi 586 or 582 BCE | Haberstroh 2022, 45 and 60; Childs, BMCR 2004.02.26 (`gr-228`) |
| Sparta | settled c. 950 BCE after a gap in occupation; little certain before the 7th century BCE; Thermopylae 480 BCE; earthquake and helot revolt 464 BCE; empire 404 – 371 BCE; Laconia invaded and Messenia freed 370 – 369 BCE; independence lost 192 BCE; taken by Alaric 396 CE | Beck 2026; Madsen; Smith; Pagkalos (`gr-231`) |
| Laconia | thinly peopled in the 8th century BCE; 87 survey sites in the 6th century BCE; coastal towns lost 195 BCE; the name late Roman or medieval | Madsen; Hodkinson 2003; Kennell 2003; Cartledge 1975 (`gr-232`) |
| Messenia | conquered in the 8th – 7th centuries BCE; freed 370 – 369 BCE | Lafond's and Roy's reviews of Luraghi (`gr-233`, `gr-235`, `gr-239`, `gr-240`) |
| Helots | Messenia conquered probably from the early 7th century BCE; great revolt 464 BCE; Messenia freed 370 – 369 BCE; Laconian helots until about Roman rule | van Wees 2003, 34–36; Cartledge 2003; Kennell 2003 (`gr-239`) |
| Messenian Wars | conquest in the 8th – 7th centuries BCE; Pausanias ends the wars in 724 and 668 BCE; modern: first conquest early 7th century BCE, end c. 600 BCE; revolt of the 460s BCE; freed 370 – 369 BCE | Lafond; van Wees 2003; Pausanias 4.13, 4.23; Roy (`gr-235`) |
| Lacedaemon | a ‘Lacedaemonian’ on Bronze Age Linear B tablets from Thebes; Sphacteria 425 BCE; Messenia lost 370 – 369 BCE | Beck 2026; Hawkins 2011; Roy (`gr-233`) |
| Herakleidai of Sparta | sung of by Tyrtaeus in the 7th century BCE; the claim used for Messenia in the 360s BCE and before the Roman Senate in 25 CE; pin to delete: “c. 700 BCE”, an earliest limit | Luraghi 2003, 2014; Hall 2003 (`gr-234`) |
| Second Messenian War | 685 – 668 BCE by tradition (Pausanias); second half of the 7th century BCE from Tyrtaeus’s date; ended c. 600 BCE on one ancient view | Pausanias 4.15, 4.23; Cartledge 1975, 242–43; van Wees 2003, 35 (`gr-237`) |
| First Messenian War | 743 – 724 BCE by tradition (Pausanias); probably early 7th century BCE on a modern view | Pausanias 4.5, 4.13; van Wees 2003, 34 (`gr-236`) |
| Tyrtaeus | probably mid-7th century BCE or soon afterwards; 640 – 637 BCE is the Suda’s date | Luraghi 2003, 110; Cooley 2023, 29–30 (`gr-238`) |
| Perioikoi | 5,000 hoplites at Plataea 479 BCE; some towns defected 370 – 369 BCE; most coastal towns lost 195 BCE | Herodotus 9.11; Figueira 2003, 195; Hawkins 2011; Cartledge 1975; Shipley 2000 (`gr-240`) |
| Spartiates | about 8,000 in 480 BCE; some 700 at Leuctra, 371 BCE; fewer than 1,000 in Aristotle's day; great earthquake in the 460s BCE (usually 464); Cinadon's plot c. 399 BCE | Doran 2011; Aristotle, Politics 2.1270a (`gr-241`) |
| Krypteia | first described in the 4th century BCE (Plato, Laws 633); possible reform after Messenia was lost, 369 BCE; an army unit at Sellasia, 222 BCE | Psoma 2024; Nafissi 2025 (`gr-242`) |
| Lycurgus | no historical date; first named early 5th century BCE (Simonides); Aristotle c. 776 BCE, Ephorus about a century earlier; invoked by Agis IV, Cleomenes III and Nabis, c. 244 – 192 BCE | Kõiv 2000, 5–6; Pedersen (`gr-243`) |
| Great Rhetra | 7th century BCE; c. 650 BCE on one reading | Fragkaki 2015 (`gr-244`, `gr-245`, `gr-247`, `gr-249`) |
| Great Rhetra | usually first half or middle of the 7th century BCE; c. 650 BCE on one reading | Kõiv 2000, 4; Fragkaki 2015, 35 and 49 (`gr-244`, `gr-247`, `gr-249`) |
| Gerousia | already in the Great Rhetra, c. 650 BCE on one dating; its power broken after the coup of 227 BCE, by Pausanias's account | Fragkaki 2015; Kulesza 2022 (`gr-247`) |
| Spartan kingship | abolished under Nabis, 207 – 192 BCE; Agis IV c. 244 – 241 BCE; Cleomenes III 235 – 222 BCE | Pedersen's review of Michalopoulos (`gr-245`, `gr-246`, `gr-252`) |
| Kleros | Agis IV's bill of 4,500 lots c. 243 BCE (ephor year 243/242); Cleomenes III's redistribution 227 BCE; the equal lots themselves undated and disputed | Kulesza 2022 (`gr-252`) |
| Spartan kingship | law of one king per army after Eleusis, 506 BCE; no kings after Sellasia, 222 BCE; briefly two again from 219 BCE; Nabis sole ruler, 207 – 192 BCE | Domínguez; Kennell 2003, 88–89; Lendering 2019 (`gr-245`) |
| Agiads and Eurypontids | reigns datable from the mid-6th century BCE; Leonidas 490 – 480 BCE; Agesilaus II c. 400 – 360 BCE; Agis IV executed 241 BCE; both thrones held by Agiads 227 – 222 BCE; kingship abolished under Nabis, 207 – 192 BCE | Lendering, Livius; Kulesza 2022; Pedersen (`gr-246`) |
| Ephorate | origin disputed, 8th – 6th century BCE; abolished by Cleomenes III 227 BCE; restored five years later (222 BCE) | Kulesza 2022; Figueira's review of Richer; Esu 2017; Lendering, Livius (`gr-248`) |
| Apella | in the Great Rhetra, c. 650 BCE on one dating; war vote 432 BCE | Fragkaki 2015; Thucydides 1.87; Kulesza 2022 (`gr-249`) |
| Agoge | began at an unknown date, by the 6th century BCE (7th or 8th on another view); the word from the 3rd century BCE; relaunched after 227 BCE; stopped 188 BCE; Roman form later, its return dated c. 183 – 178 or 146 BCE | Kulesza 2022; Larson's review; Keen's review (`gr-250`) |
| Syssitia | classical form dated from the 7th to the end of the 5th century BCE; gone by the mid-3rd century BCE; revival planned by Agis IV, killed 241 BCE, and carried out by Cleomenes III after 227 BCE | Kulesza 2022 (`gr-251`) |
| Spartan women | Cynisca's victories possibly 396 and 392 BCE; the Theban invasion 369 BCE (370/369 in full) | Kulesza 2022; Fornis 2014; Rackham's note to Aristotle (`gr-253`) |
| Spartan austerity | painted cups still in use early 6th century BCE; story of the two dinners 479 BCE; the idealised image from the end of the 5th century BCE to Plutarch | Pavlides's and Millender's reviews; Herodotus 9.82 (`gr-254`) |
| Plataea; Leuctra | 479 BCE; 371 BCE | Kulesza 2022 (`gr-255`, `gr-241`, `gr-256`, `gr-265`) |
| Spartan army | Plataea 479 BCE; Sphacteria 425 BCE; Mantinea 418 BCE; Nemea 394 BCE; Leuctra 371 BCE, some 700 full citizens of about 2,500 in four morai | Herodotus 9.28; Hawkins 2011; Kulesza 2022 (`gr-255`) |
| Mantinea; Lechaeum | 418 BCE; 390 BCE (Hawkins gives 391; the collection keeps 390 with Xenophon's Perseus edition and `gr-180`) | Thucydides 5.68–72; Xenophon, *Hellenica* 4.5 (`gr-181`, `gr-256`, `gr-257`) |
| Hippeis of Sparta | Mantinea 418 BCE; arrest of Cinadon c. 399 BCE (Kulesza lists 401/400 to 397) | Thucydides 5.72; Kulesza 2022, 256 (`gr-257`) |
| Spartan iron money | private coins banned 404 BCE, after Plutarch; first silver coins early 3rd century BCE, under Areus I | Kulesza 2022, 35, 254, 289; Cartledge 1975, 272 (`gr-258`) |
| Hyacinthia | delayed the Spartan army 479 BCE; named in the treaty with Athens 421 BCE; Hyacinthus not traceable at Amyclae before the 6th century BCE | Kulesza 2022, 194, 234–35; Pavlides 2011, 55, 59 (`gr-259`) |
| delete the pins 1025 and 725: they date feasting at the sanctuary, not the festival | the sources of `gr-259` (`gr-259`) |  |
| Mora | first recorded 403 BCE, perhaps created 418 – 403 BCE; Lechaeum 390 BCE; Leuctra 371 BCE; 12 lochoi in the 360s BCE | Kulesza 2022, 162–64; Christesen 2025, 201–2; Hawkins 2011 (`gr-256`) |
| Menelaion | mansion c. 1450 – 1400 BCE; final ruin c. 1200 BCE; worship from c. 700 BCE; first stone shrine c. 630 BCE; present shrine mid-6th century BCE; offerings to the 3rd century BCE | Rutter, Lesson 20; Pavlides 2011, 36–42; Kulesza 2022, 12 (`gr-260`) |
| Artemis Orthia | in use from the 10th century BCE; first temple c. 700 BCE at the earliest (c. 725 BCE on another dating); rebuilt 6th century BCE; theatre 3rd century CE | Kulesza 2022, 12; Braun and Engstrom 2022; Rosenberg 2015, n. 1 (`gr-261`) |
| Laconian black-figure | c. 580 – 530 BCE; peak of the fine ware c. 575 – 550 BCE; Arkesilas cup c. 560 BCE | Pavlides 2011 (review); Bergeron; BnF (`gr-262`) |
| Alcman | 7th century BCE; born 672 – 669 BCE in the Suda, disputed; a king he seems to name points to the last decades of the century | Suda On Line; Miller 2009, 6–15 (`gr-263`) |
| Spartan mirage | the term from 1933; Sparta idealised 6th – 4th century BCE | David 2012, Doran 2015 (reviews); Kulesza 2022, 301 (`gr-264`) |
| Peloponnesian League | took shape in the 6th century BCE; against Samos c. 525 BCE; first recorded congress c. 504 BCE; vote for war 432 BCE; fell apart in the 360s BCE | Kulesza 2022, 175–77, 181, 223, 284 (`gr-265`) |
| Chilon | ephor c. 556/555 BCE (55th or 56th Olympiad); Hicks's c. 560 BCE is a floruit | Pavlides 2011, 102; Kulesza 2022, 463, ephor list after Richer (`gr-266`) |
| Cleomenes I | reigned c. 520 – 489 BCE (Kulesza c. 521 – 490; Livius c. 520 – 488); Hippias expelled 510 BCE; Eleusis 506 BCE; Aristagoras refused 499 BCE; Sepeia c. 494 BCE; Demaratus deposed 491 BCE | Papalas; Kulesza 2022, 178–85; Lendering, Livius (`gr-267`) |
| Demaratus | reigned c. 515 – 491 BCE; Eleusis 506 BCE; with Xerxes 480 BCE; descendants ruling Teuthrania and Halisarna 399 BCE | Kulesza 2022, 178–83; Schmitt 1994; Xenophon, Hellenica 3.1.6 (`gr-268`) |
| Croesus's gift to Sparta (Thornax) | undated; before the fall of Sardis, 547 or 546 BCE | Thonemann 2016, 152 n. 1; Herodotus 1.69 (`gr-269`) |
| Socles' speech | c. 504 BCE, the first recorded meeting of the Peloponnesian League | Kulesza 2022, 181; Buxton 2012, 560–61 (`gr-270`) |
| Battle of the Fetters | within c. 575 – 560 BCE (the reigns of Leon and Agasicles, in which Herodotus sets the losing war, not the battle by itself); treaty with Tegea mid-6th century BCE; Pausanias puts a campaign under Charillus | Kulesza 2022, 173; Fragkaki 2016, 286–87; Pausanias 3.7 (`gr-271`) |
| Battle of the Champions | c. 546 BCE (Herodotus's tie to Croesus's appeal, called flimsy by one study); Argos asks to fight again 420 BCE, in a draft treaty that was not carried out | Bershadsky 2012, 49–51, 53, 58; Fornis and Domínguez 2014, 83–85; Thucydides 5.41 (`gr-272`) |
| Battle of Sepeia | c. 494 BCE, from the oracle shared with Miletus; Pausanias at the start of Cleomenes's reign (c. 520 BCE) | Kulesza 2022, 181; Petracca 2016, 13–15; Pausanias 3.4; Lendering (`gr-273`) |
| Spartan burial custom | plain “in war” stones mid-5th to 1st century BCE; a cemetery outside the settlement from the Archaic to the Hellenistic period | Pavlides 2011, 91; Christesen 2018 (`gr-274`) |
| Spartan divination | Plataea 479 BCE; Leuctra and Caryae turned back 419 BCE | Flower 2008; Kulesza 2022, 81; Thucydides 5.54–55 (`gr-275`) |

## Athens to the fall of the tyrants (confirmed by B30–B32, `gr-276` – `gr-300`)

**An Athenian archon year straddles two of ours**, so the cards write Solon's year as 594/593 BCE, as their
sources do ("probably 594/3", de Ste. Croix via Whitehead's review). A source writing a bare "594" or "621"
means the same year, and the cards that cite such a source keep its form (`gr-283`'s 621 BCE beside
`gr-284`'s 621/620 BCE).

| period or event | the collection says | source |
|---|---|---|
| Attica | evacuated 480 BCE and again 479 BCE; about 2,600 km²; 139 demes from the end of the 6th century BCE | Rous’s review of Garland; Rhodes 2015 (`gr-276`, as `gr-172`) |
| Synoecism of Attica | no agreed date: first told by Thucydides, late 5th century BCE; suggested dates 13th century BCE (Padgug), 8th century BCE (Osborne), completed 508/507 BCE (Anderson); Eleusis perhaps 7th century BCE or later | Papadimitriou 2017; Knodell 2021; the reviews of Osborne and Anderson (`gr-277`) |
| Athenian autochthony | the claim for the whole people grows in the first half of the 5th century BCE; citizenship law 451/450 BCE | LaForse’s review of Lape; Leão 2012 (`gr-278`) |
| Archons | list carved c. 425 BCE, beginning with Creon, 683/682 or 682/681 BCE; chosen by lot from 487 BCE; open to the zeugitai from 457 BCE (FHW prints 457/6) | Bradeen 1963; Carawan 1985; FHW, “Nine Archons” (`gr-279`, `gr-290`) |
| Areopagus | powers cut by Ephialtes 462/461 BCE, a reform first described in the late 4th century BCE and doubted by Zaccarini 2018; Gallienus c. 265 CE; last inscription early 390s CE | *Constitution of the Athenians* 25; Zaccarini 2018; Rohmann 2023 (`gr-280`, as `gr-465`) |
| Draco's laws | 621 BCE (621/620 BCE as an archon year) | Joyce's review of Schmitz (`gr-283`); Attic Inscriptions Online, IG I³ 104 (`gr-284`) |
| Draco’s homicide law | enacted 621/620 BCE; republished on stone 409/408 BCE | Attic Inscriptions Online, IG I³ 104; Westbrook 2008 (`gr-284`) |
| Solon's archonship and laws | 594/593 BCE; a minority dates the reforms to the 570s BCE | Whitehead's review of de Ste. Croix; Joyce's review of Schmitz; Domínguez's review of Almeida (`gr-281` – `gr-296`) |
| Zeugitai | archonship 457 BCE (Mnesitheides); settlers for Brea 445 BCE (Valdés Guía) or 440–432 BCE? (Attic Inscriptions Online); in the fleet 428 BCE | Constitution of the Athenians 26; Valdés Guía 2022, 49–50; IG I³ 46; Thucydides 3.16 (`gr-290`) |
| Thetes | rated by Solon, probably 594/593 BCE; 700 serve as marines in the Sicilian fleet, 415 BCE | Whitehead 2004 (review); Thucydides 6.43; Valdés Guía 2023 (`gr-291`) |
| Pentakosiomedimnoi | excused from the fleet with the hippeis 428 BCE; shared the archonship with the hippeis alone until 457 BCE | Thucydides 3.16; Okada 2017; Valdés Guía 2022, 49 (`gr-289`) |
| Council of Four Hundred | said to begin with Solon’s reforms, probably 594/593 BCE; replaced by the Five Hundred 508/507 BCE; existence disputed | Whitehead 2004 (review); Bartzoka 2012 (`gr-292`) |
| Oligarchs’ council of 400 | 411 BCE | Bartzoka 2012 (`gr-292`) |
| Croesus | came to the throne c. 560 BCE | Bremer's review (`gr-295`), confirming the Croesus row below. Branscome gives Amasis c. 569 – 525 BCE against the 570 – 526 BCE of `gr-221`; `gr-295` prints no year for him |
| Solon’s travels | after his archonship, probably 594/593 BCE; ten years in the ancient accounts | Leão 2022 (`gr-295`) |
| Croesus’ accession | 560 BCE by the usual dating; already ruling in the 580s BCE in one view | Wallace 2016 (`gr-295`; gr-226 has c. 560 BCE) |
| Peisistratus | first seized power 561/560 BCE; final return after Pallene 546/545 BCE, or c. 534/533 BCE on one reconstruction; died 528/527 BCE | Anderson's and Loomis's reviews of Lavelle; Ruebel 1973 (`gr-296` – `gr-299`) |
| Peisistratid Athens | c. 560 – 510 BCE, secure from 546/545 BCE; altar of the Twelve Gods probably 522/521 BCE | Loomis 1994 (review); Anderson 2006 (review); Arnush 1995 (`gr-299`) |
| Hippias | tyrant 528/527 – 510 BCE; archon 526/525 BCE; Spartan plan to restore him within a few years (c. 504 BCE on gr-270, c. 506 BCE in Arnush); at Marathon 490 BCE | Ruebel 1973; Forrest 1969; Arnush 1995; Evans 2006 (review) (`gr-300`) |

## Athens from the tyrant-slayers to Aegina (confirmed by B32–B34, `gr-301` – `gr-320`)

| period or event | the collection says | source |
|---|---|---|
| Harmodius and Aristogeiton | killed Hipparchus 514 BCE; the tyranny lasted 4 years more, to 510 BCE; public dining for their nearest descendants, decree of 429 – 424 BCE? | Lateiner’s review of Azoulay; Herodotus 5.55; AIO 1137 (`gr-302`) |
| The Hipparchan herm from Koropi | c. 525 – 514 BCE | AIO, IG I³ 1023 (`gr-301`) |
| Tyrannicides (statues) | Antenor’s pair a few years after 511/510 BCE, or after Marathon; taken 480 BCE; Kritios and Nesiotes 477/476 BCE; Conon’s statue, the next in the Agora, 394 BCE | AIO, IG I³ 502; Keesling 2015 (review); Teegarden 2023 (`gr-303`) |
| Alcmaeonids | curse from Cylon’s coup, 7th century BCE (632 – 624 BCE in Fornara and Samons); Alcmaeon in the Sacred War c. 591 BCE; Cleisthenes archon 525/524 BCE; exile probably from 514 BCE; Hippias expelled 510 BCE | Fornara and Samons 1991, 4–22; Lavelle 2014; Forrest 1969 (`gr-304`) |
| Cylon's coup | the 7th century BCE in prose; about 632 BCE, or perhaps 636 BCE, on the card itself | `gr-282`; `gr-173` and `gr-304` agree |
| Cylon | Olympic victor 640 BCE; coup about 632 BCE, or perhaps 636 BCE | Rhodes’s review of Sève; Harris-Cline 1999; Sagstetter 2013; Thür 2018 (`gr-282`). Replaces the bare “636 BCE” |
| The Athenian Acropolis | Neolithic traces; the ancient sanctuary ends in the late 5th century CE; Morosini's assault 1687; an archaeological site from 1834 | Rotroff's review of Hurwit (`gr-173`, its table) |
| Fall of the Peisistratids | 510 BCE; first Spartan attack possibly 511 BCE; Munychia fortified in about the fourth year after Hipparchus’ murder (ἔτει δὲ τετάρτῳ μάλιστα); the family’s rule 36 years (Herodotus) or 49 (Constitution of the Athenians) | Constitution of the Athenians 19; Herodotus 5.65; Kulesza 2022, 180 (`gr-305`) |
| Cleomenes and Isagoras besieged on the Acropolis | 508/507 BCE | Kulesza 2022 (`gr-306`, `gr-307`) |
| Peloponnesian army at Eleusis | spring 506 BCE | Kulesza 2022 (`gr-306`, `gr-307`) |
| Cleisthenes of Athens | archon 525/524 BCE (restored fragment of the archon list); reforms 508/507 BCE, traditional date | Fornara and Samons 1991, 17, 38 (`gr-308`) |
| Council of Five Hundred | 508/507 BCE by the usual dating; oath 501/500 BCE; old council house probably early 5th century BCE | Demont 2010; AIO, IG I³ 105; Thompson and Wycherley 1972 (`gr-312`) |
| Councillors' oath first imposed | 501/500 BCE (now on `gr-312`'s line as well as in `gr-292`'s prose) | AIO, IG I³ 105; *Constitution of the Athenians* 22 (`gr-312`) |
| Heliaia | traced to Solon’s laws, usually 594/593 BCE; powers gained through Ephialtes 462/461 BCE | Joyce 2024 (review); Boegehold 1995 (`gr-293`) |
| Solon’s poems | early 6th century BCE; the texts perhaps altered before the 4th century BCE | Papakonstantinou 2007 (review); Lavelle 2007 (review) (`gr-294`) |
| Ostracism | law 508/507 BCE or soon after; first used 488/487 BCE (Hipparchus son of Charmus); Xanthippus 484 BCE; the Kerameikos vote against Megacles spring 471 BCE; last used c. 416 BCE (Hyperbolus) | Hooper's review of Węcowski; Hunt's review of Forsdyke; Sickinger's review of Brenne (`gr-314`, `gr-315`) |
| naukrary | 48 before Cleisthenes; replaced by demes 508/507 BCE (Constitution) or raised to 50 (Cleidemus); purpose disputed | Figueira 2011; Piekosz 2026; Eckert 2025 (review) (`gr-315`) |
| Olympieion | begun under the Peisistratids, c. 530 – 515 BCE (515 BCE is one scholar’s earliest possible start, not the date); abandoned 510 BCE; resumed under Antiochus IV (175 – 164 BCE); dedicated by Hadrian 131/132 CE | Wycherley 1964 (`gr-316`) |
| Southeast Fountain House, Agora | long called Peisistratid; early democracy on Paga’s study | Paga 2015 (`gr-316`) |
| Old Temple of Athena | sculpture c. 525 – 500 BCE; builder disputed (Peisistratids or the democracy after 510 BCE); burnt 480 BCE; the fire of 406 BCE may be this temple or the Erechtheion | Stewart 2008; Linders 2007; D’Ooge 1908 (`gr-317`) |
| Laurion | mined from the 4th (indirect evidence) or 3rd (direct) millennium BCE; Maroneia strike 483/482 BCE; the third contact reached between the late 6th century and 483 BCE; modern mining 1864 – 1977 CE | Voudouris et al. 2021; Andrikou 2020; Kenyon’s Athenian Constitution 22 (`gr-318`) |
| Athenian owls | first struck late 6th century BCE, whether under Hippias or the democracy cannot be proved; mass issue 483 – 480 BCE; c. 520 – 515 BCE is one scholar’s date for the rich Laurion mines, not for the coins | Davis et al. 2025; Stewart 2008 (`gr-319`) |
| Athens and Aegina | first war c. 700 – 590 BCE, disputed (early 7th century usual; c. 595 – 590 BCE on one study; late 7th on another); “truceless” war c. 506 – 481 BCE; walls and fleet surrendered c. 456 BCE; islanders expelled 431 BCE | Loomis 1995; Valdés Guía 2013; Figueira 1988, 2020 (`gr-320`) |

## Archaic art, verse and thought (confirmed by B35–B40, `gr-321` – `gr-380`)

| period or work | the collection says | source |
|---|---|---|
| Archaic period | c. 800 – 479 BCE; the traditional start 700 BCE | Rönnberg's review of Osborne; King's review of Osborne (`gr-321`) |
| Orientalising period | end of the 8th century BCE through the 7th (700 – 600 BCE); first orientalising ornament on Cretan pottery late 9th century BCE; one account mid-8th to mid-7th; also called Protoarchaic | López-Ruiz 2012; Diener 2016; Univ. of Colorado 2018 (`gr-322`) |
| Corinthian pottery | c. 720 – 550 BCE, Protocorinthian to soon after 650; calendar dates conventional, tied partly to Thucydides’ colony dates | Belfiore et al. 2022; Green; Shanks 1996; Cook 1969 (`gr-323`) |
| Black-figure technique | Corinth, early 7th century BCE; full form at Athens late 7th; overtaken c. 500 BCE; Panathenaic prize amphorae still black-figure in the 2nd century BCE | Beazley 1986, chs. 1, 8 (`gr-324`) |
| Exekias | name on 14 vases, three as potter and painter (Berlin 1720, Vatican 344, Taranto); Vatican amphora c. 540 – 530 BCE; Munich cup c. 530 BCE; calyx-krater attribution disputed | Beazley 1986; Moore 2001, 2010; Mangieri 2024; Perseus (`gr-325`) |
| François Vase | c. 570 BCE (Perseus gives c. 570 – 560 BCE); found 1844 – 1845 (one archive study puts the first fragments in 1843); smashed 9 September 1900; restored by 1902 and in 1973 | Beazley 1986, ch. 3; Moore, BMCR 2014.04.32; Bianco 2018 (`gr-326`) |
| Kleitias | active c. 575 – 550 BCE (was c. 570 – 560 BCE); Sophilos signs about 580 BCE; Gordion cup c. 565 – 560 BCE unchanged | Kerameikos.org; Moore 2001, 19; Perseus, Berlin V.I. 4604 (`gr-327`) |
| Amasis Painter | active c. 560 – 515 BCE; potter = painter unproven; around 140 vases (92 in Beazley 1956, 78 in Karouzou 1956, at most 145 in Sapirstein) | Clark 1981, 35; Kerameikos.org; Whitley 2018, 179 (`gr-328`) |
| Attic pottery trade | begins late 7th century BCE; Attic dominant by c. 550 BCE; Vulci over 3,000 painted vases reckoned for 1829; Pointe Lequin 1A wreck, late 6th century BCE, at least 800 Attic and about 1,600 Ionian cups | Stissi 2002, 300–304, 328–31; Moore, BMCR 2007.04.23; Walters 1905 (`gr-329`) |
| Red-figure | invented at Athens c. 530 – 520 BCE (was c. 530 BCE), inventor uncertain; leads by c. 500 BCE; ends at Athens by c. 300 BCE (one history closes c. 330 BCE) | Kerameikos.org; Beazley 1986, chs. 1, 7 (`gr-330`) |
| Andokides Painter | active c. 530 – 515 BCE; often named as the inventor of red-figure, which is a hypothesis (Psiax is the rival); one or two hands with the Lysippides Painter still debated; signed jars are 4 amphorae, incl. Louvre F 203, whose figures are painted white | Moore 2001; Breckenridge 1997; Beazley 1986 (`gr-331`) |
| Kouros | type created c. 650 BCE (Naxos); series on Delos from c. 650 – 625 BCE, not c. 610 – 600; late example Aristodikos c. 500 – 490 BCE; Kleobis and Biton c. 580 BCE; Egyptian proportions not demonstrated | Kokkorou-Alevras 2024; Carter and Steinberg 2010 (`gr-332`) |
| Kore | Nikandre's statue dated from just before 650 to c. 640 – 630 BCE (write c. 650 – 630); Phrasikleia c. 540 BCE; Euthydikos Kore c. 490 – 480 BCE; mortal or goddess disputed | Kokkorou-Alevras 2024; Perseus; Estrin 2016 (`gr-333`) |
| Archaic smile | seen at least c. 550 – 500 BCE (early example c. 560); last traces 470s BCE (Tyrannicides 477/476; Akragas giants, late 470s or later); intention and meaning disputed; no ancient reference | Kindi et al. 2008 (Ridgway, Halliwell); Stewart 2008 (`gr-334`) |
| Peplos Kore | c. 530 – 525 BCE (others c. 530); found February 1886 CE; dress (peplos or ependytes), colours and identity (Artemis, Athena, mortal) disputed | Perseus; Cambridge Museum of Classical Archaeology; Ridgway 2004 (`gr-335`) |
| Anavysos Kouros | c. 530 – 520 BCE; the link with the Kroisos base is an attribution, not proven; back in Greece 1937 CE | Perseus; Robinson, Stevens and Vanderpool 1949, 361–64 (`gr-336`) |
| Moschophoros | c. 570 – 560 BCE; statue found 1864 CE, base 1887 CE (Perseus’s “three years later” is wrong) | Dickins 1912, 156; Perseus (`gr-337`) |
| Archaic temple | Dreros early 8th century BCE, its bronzes c. 700 BCE; Samos c. 680 BCE; Corinth c. 680 BCE or the second quarter of the 7th century; Isthmia c. 690 – 650 BCE (not “c. 700”); Ephesus c. 660 – 640 BCE; Thermos, the temple of Apollo c. 630 BCE, the older hall (Megaron B) 11th century to c. 800 BCE and probably no temple | Morgan 2024; Papalexandrou; Sapirstein 2009; Gebhard and Hemans 1992; Voyatzis (`gr-338`) |
| Doric order | first features late 7th century BCE (others: second half of the 7th century); fully formed c. 580 – 570 BCE; the wooden origin is Vitruvius’s theory, much doubted | Townsend’s review of Barletta; Wilson Jones 2002 (`gr-339`) |
| Doric and Ionic orders | first Doric features late in the 7th century BCE; both orders settled c. 580 – 570 BCE (the Ionic temple at Yria on Naxos) | Townsend's review of Barletta; Barletta's review of Gruben (`gr-339`, `gr-340`) |
| Ionic order | first confirmed in a temple at Yria on Naxos, c. 580 – 570 BCE; free-standing votive columns from the early 6th century BCE; three-banded architrave at Didyma c. 540 BCE; an Athenian version by 450 BCE | Townsend’s review of Barletta; Barletta’s review of Gruben; McGowan 1997 (`gr-340`) |
| first ringed temple at Ephesus | second quarter of the 7th century BCE (c. 675 – 650) in one study, c. 660 – 640 in another: write c. 675 – 640; once dated to the 8th | Weißl 2002, 313–46; Morgan 2024, 159–61 (`gr-338`, `gr-341`) |
| Temple of Zeus at Olympia, Parthenon | 470 – 456 BCE; 447 – 432 BCE (prose on `gr-341`; the Classical cards own them) | Perseus building records (`gr-341`) |
| Archaic temple of Poseidon at Isthmia | 690 – 650 BCE, 7 × 18 columns as restored | Gebhard and Hemans 1992 (`gr-341`) |
| Heraion of Olympia | built c. 600 BCE; columns very probably stone from the start; the wooden phase is a 19th-century theory | Sapirstein 2016, 565–601 (`gr-342`) |
| Heraion of Olympia, first owner | possibly Zeus, Hera later; disputed | Childs, BMCR 2004.02.26 (`gr-342`) |
| Temple of Artemis at Corfu | c. 580 BCE; pseudodipteral, 8 × 17 | Perseus building record after Dinsmoor (`gr-343`) |
| roof of the temple at Mon Repos, Corfu | c. 610 BCE, with gorgoneia | Sapirstein 2012, 31–91 (`gr-343`) |
| Siphnian Treasury | c. 530 – 525 BCE, from Herodotus 3.57–58; a 470s BCE date was argued in 1983 and rejected | Boardman 1984 (`gr-344`) |
| first marble building at Delphi | the Cnidian treasury, c. 550 BCE, as far as known | Barringer 2025, 171–72 (`gr-344`) |
| Theban Treasury at Delphi | after 371 BCE (Leuctra) | Pausanias 10.11 (`gr-345`) |
| Corinthian treasury at Delphi | 7th century BCE; the first half of it in one table, the late 7th in another | Barringer 2025, Table 1; Yıldırımtürk and Kortanoğlu 2022 (`gr-345`) |
| Athenian Treasury | c. 490 BCE or soon after (majority), late 6th century BCE (minority) | van Wijk 2024, 283n6 (`gr-345`) |
| Hekatompedon gable, Acropolis | c. 570 BCE | Acropolis Museum (`gr-346`) |
| Aegina, Aphaia pediments | date disputed, c. 500 – 470 BCE (traditional c. 510 – 480; one study puts all in the 470s) | Stewart, AJA 112 (2008), 593–97; Peixoto 2022, 13 (`gr-346`) |
| Parthenon pediments | carved c. 438 – 432 BCE (quarrying from 439/8, finished by 433/2) | Palagia 2005, 230 (`gr-346`) |
| Selinus metopes | c. 550 – 510 BCE (small metopes c. 550 – 540) | Barletta's review of Marconi (`gr-347`) |
| Thermos, temple of Apollo | c. 630 – 610 BCE; painted clay panels, no triglyphs found | Perseus Digital Library; Wilson Jones 2002 (`gr-347`) |
| Parthenon metopes | 447 – 438 BCE, 92 panels | Perseus Digital Library; Reed College (`gr-347`) |
| Aeolic capitals | from c. 610 – 600 BCE (Old Smyrna), most c. 550 – 500 BCE | Miles 2006; des Courtils 2011; Türker 2023 (`gr-348`) |
| Klopedi, temple B | end of the 6th century BCE, 8 by 17 columns | Türker 2023 (`gr-348`) |
| Piraeus Apollo | date disputed, c. 530 – 480 BCE | Perseus Digital Library; Mattusch 2022, on Dafas (`gr-349`) |
| Rhoecus and Theodorus | “first casters” only in legend; never say they invented lost-wax or hollow casting | Pausanias 8.14.8; Getty Guidelines 2025 (`gr-349`) |
| Lyric, the word | lyrikos first attested 2nd century BCE, melikos 1st century BCE; the poets said melos | Budelmann 2009, 2–3 (`gr-350`) |
| The nine lyric poets | c. 650 – 450 BCE, none Athenian | Nagy 2021 (`gr-350`) |
| Lyric poetry | Terpander's Carneia victory 676 BCE; the Bacchylides papyrus reaches London 1896 CE | Smyth 1900; Kowerski's review (`gr-350`, `gr-356`) |
| Elegy | first known poets early 7th century BCE; Echembrotus 586 BCE | Hardie 1920; Pausanias 10.7 (`gr-351`) |
| Iambus | first masters 7th century BCE; abuse its main sense from the mid-6th; Hipponax 540 – 537 BCE per Pliny | Lomiento’s review; Pliny 36.4 (`gr-352`) |
| Archilochus | 7th century BCE; the eclipse is usually 648 BCE but 660 and 647 are also proposed, and the lines were spoken by a character, so it does not date his life | Edmonds 1931, 135; Aristotle, Rhetoric 3.17; Lavigne (`gr-353`) |
| Sappho | exile in Sicily c. 602 – 592 BCE: the Parian Marble’s year is lost, so “598 BCE” should go | Sir 2020, 162 n. 564 (`gr-354`) |
| Sappho | the Suda’s 612 – 609 BCE may be a birth or a prime; no birth or death year is attested | Suda sigma 107; Sir 2020, 163 (`gr-354`) |
| Pittacus | about 10 years’ rule: 597/6–588/7 BCE from Diogenes’ figures, 589–579 or 587–579 BCE in modern reckonings; “587 – 579” should not stand as a fact | Sir 2020, 113 n. 368, 163; Rackham’s note on Politics 1285a (`gr-355`) |
| Lesbos | five cities in Herodotus 1.151 (Arisba the sixth, enslaved); revolt of Mytilene 428 – 427 BCE, as gr-536/537 | Herodotus; Hansen 2010, 500; Sir 2020, 158 (`gr-356`) |
| Mimnermus | 7th c. BCE; Suda's floruit 632 – 629 BCE; majority view now births him c. 670 – 660 BCE; Smyrna preferred to Colophon | Emiliani 2020, 4–10 (`gr-357`) |
| Theognis | Suda's date 544 – 541 BCE, a probable ancient guess; later 7th to 6th century BCE, disputed; mainland Megara the likelier | Figueira 1985; Suda On Line theta 136; Spelman 2021, 136 (`gr-358`) |
| Anacreon | second half of the 6th century BCE; no birth or death date; Teos taken c. 540 BCE (gr-384), not 545; Athens until 514 BCE | Cingano 2022; Baumbach and Dümmler 2014, 2 (`gr-359`) |
| Anacreon | left Teos with its people for Abdera when Harpagus took it; no year, since Smyth's 545 BCE disagrees with the c. 540 BCE that `gr-384` gives the conquest | Smyth 1900; Dandamayev, "Harpagos" (`gr-359`, `gr-384`) |
| Ibycus | 6th century BCE, disputed; Suda 564 – 561 BCE; Eusebius Ol. 60, 540/539 BCE (Cingano 2022; Ornaghi 2008), not 536 – 533 as Suda On Line's note has it; song for Polycrates c. 540 – 530 BCE | Cingano 2022 (`gr-360`) |
| Stesichorus | active in some part of c. 610 – 540 BCE; the Suda’s 632 – 629 and 556 – 553 BCE are synchronisms without independent authority | Davies and Finglass 2014, 1–2 (`gr-361`) |
| Simonides | c. 556 – 468 BCE by tradition only, fitted to the deaths of Stesichorus and Hieron I; one view places all his work in the 5th century BCE | Agócs and Prauscello 2020; Epstein, BMCR 2021.12.19 (`gr-362`) |
| symposium | no founding date; Nestor’s cup, c. 750 – 700 BCE, is claimed as early evidence, and one view puts the origin by about 800 BCE | Gigante et al. 2021; Rabinowitz, BMCR 2015.10.42 (`gr-363`) |
| skolion | the Harmodius songs were made after 514 BCE, probably c. 500 BCE as gr-313 has it; the date of the Attic collection, once put shortly before 450 BCE, is one 19th century view and not a pin | Collins 2004, chap. 9; Teegarden 2023, n. 21 (`gr-364`) |
| Aesop | prime 572 – 569 BCE and death 564 BCE by ancient tradition only; existence unproven; Life of Aesop 1st century BCE – 2nd century CE; lost collection of Demetrius of Phalerum c. 300 BCE | Konstantakos 2013; Carlson, BMCR 2001.05.01 (`gr-365`) |
| Presocratic philosophy | c. 600 – 400 BCE (6th and 5th centuries BCE); the label coined 1788 CE, standard after Diels’ collection of 1903 | Graham, NDPR 2018; Curd, SEP; Long 1999 (`gr-366`) |
| Thales | c. 625 – 547 BCE only by Apollodorus’ reckoning (40 at the eclipse, death placed at 547/6); the eclipse of 28 May 585 BCE is secure as an event, the prediction is doubted; “named a Sage 582/581 BCE” is a story attached to Damasias’ archonship | Burnet 1908, § 4; Querejeta 2011; Curd, SEP (`gr-367`) |
| Anaximander | c. 610 – c. 546 BCE only by Apollodorus (64 in 547/546 BCE); one recent study puts him half a century later | Diogenes Laertius 2.2; Moore, BMCR 2020.08.08 (`gr-368`) |
| Anaximenes | fall of Sardis (546/5 BCE) and death 528 – 525 BCE are Apollodorus’ guesswork; one recent study puts him half a century later; otherwise only “before 494 BCE” | Burnet 1908, § 23; Moore, BMCR 2020.08.08 (`gr-369`) |
| Anaximenes | died in the 63rd Olympiad, 528 – 525 BCE (Apollodorus); one study puts him half a century later | Diogenes Laertius 2.3; Moore's review (`gr-369`, `gr-370`) |
| Milesian school | the 6th century BCE, about 600 – 500 BCE; the eclipse of 585 BCE and Anaximenes’ death in 528 – 525 BCE are not limits of the group; Miletus destroyed 494 BCE | Curd, SEP; Burnet 1908, §§ 1, 23 (`gr-370`) |
| Pythagoras | no change of dates: born c. 570, to Croton c. 530, to Metapontum c. 510, died c. 490 BCE; the prime in the 60th or 62nd Olympiad is no longer printed on the card | Huffman, SEP (`gr-371`) |
| Pythagoras | born c. 570 BCE; to Croton c. 530 BCE; to Metapontum c. 510 BCE; died there c. 490 BCE (Huffman, SEP; the card's old "c. 495" had no source, Dec 2026); prime in the 60th Olympiad (Diogenes), 540 – 536 BCE in Hicks's note; 532 – 528 BCE (Clement) | Diogenes Laertius 8.45, with Hicks's notes (`gr-371`). Hicks converts the same Olympiad as 540 – 537 BCE for Xenophanes (`gr-373`); each card prints its own source's figure |
| Pythagoreanism | no change: attack c. 450 BCE; communities died out in the mid-4th century BCE | Huffman, SEP (`gr-372`) |
| Xenophanes | born c. 570 – 560 BCE, died after c. 478 BCE (reckoned from his own verses); the prime of 540 – 537 BCE is Diogenes’ Olympiad only and is no longer the card’s date line | Patzia, IEP; Lesher, SEP (`gr-373`) |
| Heraclitus | active c. 500 BCE; the prime of 504 – 500 BCE is Diogenes’ Olympiad and is no longer printed on the card; no birth or death date is known | Graham, SEP; Diogenes Laertius 9.1 (`gr-374`) |
| Parmenides | born c. 540 (from Diogenes’ Olympiad) or c. 515 BCE (from Plato), disputed; active early to mid-5th century BCE; the prime of 504 – 500 BCE is no longer printed on the card | Palmer, SEP; DeLong, IEP; Folit-Weinberg 2022 (`gr-375`) |
| Heraclitus, Parmenides | prime 504 – 500 BCE (Diogenes, 69th Olympiad); Parmenides active in the early 5th century BCE on the modern view | Diogenes Laertius 9.1, 9.23; Palmer, SEP (`gr-374`, `gr-375`, `gr-377`) |
| Zeno born | c. 490 BCE | Palmer, SEP “Zeno of Elea” (`gr-376`) |
| Zeno prime | 464–460 BCE (79th Ol.) | Diogenes 9.29; Burnet (`gr-376`) |
| Eleatic school | c. 500–440 BCE | Palmer SEP; Curd SEP (Melissus fl. c. 440) (`gr-377`) |
| Melissus defeats the Athenians | 441 BCE | Harriman 2018 (`gr-377`) |
| Melissus, Empedocles | the 84th Olympiad: 444 – 440 BCE in Hicks's note for Melissus, 444 – 441 BCE in his note for Empedocles; each card prints its own note's figure | Diogenes Laertius 9.24, 8.74 (`gr-377`, `gr-378`) |
| Empedocles born | c. 492 BCE | Campbell, IEP (`gr-378`) |
| Grandfather’s Olympic victory | 496 BCE | Campbell, IEP; DL 8.51 (`gr-378`) |
| Hecataeus born | probably before 545 BCE | Wiesehöfer 2003 (`gr-379`) |
| Advice against the revolt | 499 BCE | Hdt. 5.36; Wiesehöfer (`gr-379`) |
| Alcmaeon’s book | c. 500–450 BCE, disputed | Huffman, SEP “Alcmaeon” (`gr-380`) |
| Achaemenid Empire | c. 550 – 330 BCE, unchanged; Darius I took the throne in 522 BCE | Jacobs, Iranica; Schmitt, Iranica (`gr-381`) |

## The Persian Wars (confirmed by B41–B42, `gr-381` – `gr-400`)

| event or person | the collection says | source |
|---|---|---|
| Achaemenid Empire | c. 550 – 330 BCE; Astyages defeated 550 BCE | Draycott's review of Waters; Dandamayev, Iranica (`gr-381`, `gr-382`) |
| Cyrus the Great | born c. 600, reigned c. 559 – 530 BCE, Babylon October 539 BCE; the manner of his death disputed | Dandamayev, Iranica (`gr-382`) |
| Fall of Sardis | 547 or 546 BCE, disputed (chronicle reading broken; one study argues c. 542 BCE) | Cahill; Kokkinos, SCI 28 (`gr-383`) |
| Persian conquest of Ionia | c. 546 – 540 BCE (the pin says c. 540 BCE) | Özyiğit; Dandamayev, Iranica; Nudell (`gr-384`) |
| Persian conquest of Egypt | 526 or 525 BCE (525 is the traditional date) | Quack’s redating, followed by Wijnsma 2023, 16; Klotz 2015; Bresciani 1998 (`gr-385`) |
| Darius I | king 522 – 486 BCE; Behistun carved 521 – 519 BCE; Persepolis begun 520 – 515 BCE | Lendering, Livius; Altaweel and Squitieri 2018; Matthews and Fazeli 2022 (`gr-386` – `gr-388`) |
| Royal Road | Persepolis Fortification tablets 509 – 493 BCE (Hallock 1969 gave 494) | Matthews et al. 2025 (`gr-388`, `gr-725`) |
| Persian army, Immortals | no year: the cards describe institutions (Herodotus's 1,700,000 only as his claim) | (`gr-389`, `gr-390`) |
| Scythian campaign | most likely 513 BCE; dates from 520 to 507 BCE proposed | Ivantchik and Shahbazi, Iranica; Lendering (`gr-391`, `gr-393`) |
| Ionian Revolt | broke out 499 BCE; Sardis burned 498 BCE (499 BCE in the Sardis Expedition essays); Aristagoras killed 497 BCE (497/496 BCE in Badian); Histiaeus sent west 497 BCE; Lade 494 BCE (495 BCE in Badian); Miletus taken 494 BCE; last resistance crushed and the settlement of Artaphernes 493 BCE | Badian, Iranica; Tozzi; Cahill and Greenewalt (`gr-392` – `gr-397`) |
| Phrynichus | first victory 511 – 508 BCE (Suda); last known victory 476 BCE; life c. 540 – 470 BCE is an estimate | Suda On Line phi 762 (`gr-398`) |
| Mardonius’ campaign | 492 BCE | Schmitt, Mardonius; Badian 2004 (`gr-399`) |
| Athenian embassy to Sardis | c. 507 BCE (Beckman c. 506 BCE) | Schmitt, Greece i; Beckman 2017 (`gr-400`) |

## The Persian Wars, Marathon to Salamis (confirmed by B43–B45, `gr-401` – `gr-430`)

| event or person | the collection says | source |
|---|---|---|
| Datis and Artaphernes | the expedition 490 BCE; Artaphernes and two sons of Datis serve under Xerxes 480 BCE; Datis' mission of 494 BCE rests on one tablet read by Lewis; 600 triremes is a stock figure | Herodotus; Lewis 1997; Rhodes 2013 (`gr-401`) |
| Sack of Eretria | 490 BCE, betrayed on the seventh day; the captives settled at Ardericca; Eretrians fight Xerxes 480 – 479 BCE, so the city was not wiped out | Herodotus; Saggini (`gr-402`) |
| Marathon | 490 BCE, in August or September: the day is disputed, so no line gives one | Rhodes 2013; Krentz 2013 (`gr-403`, `gr-405` – `gr-408`) |
| Miltiades | archon 524/523 BCE, as is generally assumed; tried for tyranny 493/492 BCE and acquitted; fined over Paros 489 BCE | Herodotus; Olson; Carawan 1987; Rhodes 2013 (`gr-404`) |
| Callimachus | polemarch and killed at Marathon, 490 BCE | Herodotus; Harrison 1971; Lanzillo 2019 (`gr-405`) |
| The Soros | raised 490 BCE after the battle; dug 1890 – 1891 CE; that it is the Athenians' mound is the usual view, not proved | Frazer 1898; Whitley 1994; Rhodes 2013 (`gr-407`) |
| Themistocles | born c. 525 BCE, an estimate; archon 493/492 BCE; ostracised about 470 BCE (as `gr-314`), no year certain; died c. 459 BCE at Magnesia | Thucydides 1.135–138; Forrest 1960; Barbato (`gr-409`) |
| Laurion strike and naval bill | the vote 483/482 BCE by the usual dating; the strike then or shortly before; 200 ships in Herodotus, 100 in other writers | *Constitution of the Athenians* 22; Flament 2013; Davis et al. (`gr-410`, `gr-411`) |
| Aristides | ostracised about 483/482 BCE; recalled 480 BCE; at Plataea 479 BCE; fixed the payments 478/477 BCE; died c. 467 BCE by Nepos' reckoning | *Constitution of the Athenians* 22–23; Nepos, *Aristides* 3; Figueira 1987 (`gr-412`, `gr-413`) |
| Xerxes I | king 486 BCE; Babylonia revolts 484 BCE; invades Greece 480 BCE; murdered August 465 BCE, the killer disputed | Waerzeggers 2018; Ossendrijver 2018; Wijnsma 2019 (`gr-414`) |
| Preparations for 480 | the Athos canal from c. 483 BCE, about 3 years beforehand; the crossing 480 BCE; the war in Greece 480 – 479 BCE | Herodotus 7.22, 7.37, 7.56; Jones et al.; Kulesza 2022 (`gr-415` – `gr-417`) |
| Hellenic League | formed 481 BCE, in the autumn; Athens left 463 – 461 BCE, after Ithome | Kulesza 2022; Thucydides 1.102; Loomis (`gr-418`) |
| Congress at the Isthmus | autumn 481 BCE; meeting again in spring 480 BCE | Kulesza 2022; Smith (`gr-419`) |
| Wooden wall oracle | 481 BCE or spring 480 BCE; disputed, and one row says so | Giangiulio's review of Evans (`gr-420`) |
| Tempe expedition | 480 BCE, perhaps in May | Kulesza 2022; Herodotus; Robertson 1976 (`gr-421`) |
| Thermopylae and Artemisium | 480 BCE, in August or September, on 3 days running; the days are disputed, so no line gives one | Kulesza 2022; Forisek 2023; Grundy 1901 (`gr-422`, `gr-424` – `gr-426`) |
| Leonidas I | king c. 490 – 480 BCE; birth unknown; killed 480 BCE | Suda On Line; Herodotus (`gr-423`) |
| Thespians | 700 at the pass 480 BCE, who stayed and died; about 1,800 at Plataea 479 BCE | Herodotus (`gr-425`) |
| Evacuation of Athens; sack of the Acropolis | 480 BCE: the move after Artemisium by Herodotus, begun earlier on another view; the Acropolis taken probably in September; Mardonius destroys the rest 479 BCE | Herodotus; Shear 1993; Rous's review of Garland (`gr-427`, `gr-429`) |
| Troezen decree | claims to be of 480 BCE, before Artemisium; the stone c. 300 – 250 BCE by its lettering; published 1960 CE; most scholars now judge it a forgery | Jameson 1960, 1962; Johansson 2001 (`gr-428`) |
| Salamis | 480 BCE, in late September | Shear 1993 (`gr-430`) |

## The Persian Wars, Salamis to the aftermath (confirmed by B46–B47, `gr-431` – `gr-450`)

| event or person | the collection says | source |
|---|---|---|
| Eurybiades | commander 480 BCE; replaced by Leotychidas by spring 479 BCE; birth and death unknown | Herodotus; Kulesza 2022 (`gr-431`) |
| Artemisia I | at Salamis 480 BCE; birth and death unknown | Herodotus (`gr-432`) |
| Persian retreat | 480 BCE, a few days after Salamis; 45 days from Thessaly to the Hellespont | Herodotus 8.113–115; How and Wells 1912 (`gr-433`) |
| Mardonius in Greece | wintered in Thessaly 480/479 BCE; Athens retaken summer 479 BCE, 10 months after Xerxes took it; killed at Plataea 479 BCE | Herodotus 9.3; Kulesza 2022 (`gr-434`) |
| Plataea | August or September 479 BCE, the day disputed; the date of the Eleutheria is disputed too (5th, 4th or 3rd century BCE) | How and Wells 1912; Maher's review of Cartledge; Sakeshima 2024 (`gr-435`) |
| Pausanias the regent | regent from c. 480 BCE; takes Byzantium 478 BCE; died c. 471 BCE, or somewhere in 474 – 466 BCE | Thucydides 1.94–134; Kulesza 2022 (`gr-436`) |
| Mycale | 479 BCE; the same day as Plataea by Herodotus only | Herodotus; Evans; Vanotti's review (`gr-437`) |
| Serpent Column | set up 479 or 478 BCE; its gold taken 356 BCE or later; moved to Constantinople in the 4th century CE; heads lost 1700 CE | Herodotus 9.81; Bassett's review of Stephenson (`gr-438`) |
| Herodotus | born c. 484 BCE, an ancient estimate; to Thurii 444 – 443 BCE, or later; still writing 430/429 BCE; death year unknown, usually put before 413 BCE; the *Histories* published in the 420s BCE by most accounts | Gellius; Flower and Marincola 2002 (`gr-439`, `gr-440`) |
| Aeschylus' *Persians* | staged 472 BCE, with Pericles as choregos | Prickard 1879; Hall 2007; Starkey's review (`gr-441`) |
| Medism | Aegina accused 491 BCE; Thebes besieged 479 BCE | Herodotus; Rung 2005 (`gr-442`) |
| Epigram | about 900 on stone 800 – 300 BCE; a genre, so undated | Mackail 1890; Baumbach et al. 2010 (`gr-443`) |
| Themistoclean Wall | built 479/478 BCE; about 6.4 km round; the 10 m height belongs to the later all-stone wall | Thucydides 1.89–93; Theocharaki 2011 (`gr-444`) |
| Piraeus wall | begun usually 493/492 BCE, though 483 BCE is argued; resumed about 479 – 477 BCE; pulled down 404 BCE, being rebuilt by 394 BCE, before Conon came home; destroyed by Sulla after the siege of 87 – 86 BCE | Thucydides 1.93; Lovén; Nielsen; Frazer 1898 (`gr-445`) |
| Himera; the Carthaginian invasion | 480 BCE, the day unknown: neither Salamis' nor Thermopylae's day is accepted; Himera destroyed 409 BCE | Griffin 2005; Reinberger et al. 2021 (`gr-446`, `gr-448`) |
| Gelon | tyrant of Gela c. 491 BCE; Olympic victory 488 BCE; took Syracuse 485 BCE; Himera 480 BCE; died 478 BCE | Griffin 2005; Lewis 2019 (`gr-447`) |
| Marathon trophy | the battle 490 BCE; the marble column about 30 years later, by its capital; the word *tropaion* first in 467 BCE | Vanderpool 1966; Marciniak 2024 (`gr-449`) |
| Barbarian | no line: an idea | (`gr-450`) |

## The Athenian Empire (confirmed by B48–B54, `gr-451` – `gr-520`)

| event or person | the collection says | source |
|---|---|---|
| Delian League | founded 478/477 BCE; treasury moved by 454/453 BCE; ended with Athens' fall in 404 BCE; 460 talents is Thucydides' disputed figure | Attic Inscriptions Online, IG I³ 259; Figueira 2023; Nudell 2023; Kulesza 2022 (`gr-451`) |
| Hellenotamiai | created 478/477 BCE, as Thucydides implies; at Athens by 454/453 BCE; a board of 20 by 410/409 BCE; probably abolished 404 BCE | Thucydides 1.96; AIO, IG I³ 375 and 259; Blamire 2001 (`gr-452`) |
| Phoros | first fixed 478/477 BCE; on stone from 454/453 BCE; raised 425/424 BCE (960+ or 1,460+ talents); replaced by a harbour tax 413 BCE | AIO, IG I³ 259 and 71; Nudell 2023; Thucydides 7.28 (`gr-453`) |
| Assessment of Aristides | 478/477 BCE, the archonship of Timosthenes; its rates named again in the Peace of Nicias, 421 BCE | *Constitution of the Athenians* 23; Thucydides 5.18; Figueira 2023 (`gr-454`) |
| Cimon | born c. 510 BCE by tradition; general from 478 BCE; ostracised 461 BCE; died c. 450 BCE besieging Citium | Zaccarini, *Studi su Cimone*; Girella's review of Di Cesare (`gr-455`) |
| Eion and Scyros | Eion 476/475 BCE, or 477/476 BCE; Scyros usually 476/475 BCE, which is Plutarch's year for an oracle, or 470/469 BCE by Diodorus | Zaccarini 2015; Podlecki 1971; Girella's review (`gr-456`, `gr-457`) |
| Eurymedon | c. 469 – 466 BCE, disputed: 470/469 BCE in one study, 467 or 466 BCE in Diodorus' editor | Girella's review of Di Cesare; Oldfather on Diodorus 11.60 (`gr-458`) |
| Revolt of Naxos | c. 470 – 467 BCE, disputed; Thucydides names no year, and one study puts it after the Eurymedon | Thucydides 1.98, 1.137; Unz 1986 (`gr-459`) |
| Revolt of Thasos | c. 465 – 463 BCE, surrendering in the third year; 464 BCE in Diodorus; one study starts it in 469 BCE | Pébarthe 1999; Diodorus 11.70; Lang 1967 (`gr-460`) |
| Spartan earthquake; Third Messenian War | earthquake c. 464 BCE (469/468 BCE in Diodorus); the revolt from c. 464 BCE; surrender c. 460 – 455 BCE, disputed | Thucydides 1.101–103; Diodorus 11.63–64; Kulesza 2022 (`gr-461`, `gr-462`) |
| Dismissal from Ithome; ostracism of Cimon | dismissed c. 462 BCE; Cimon ostracised 461 BCE; recalled after Tanagra, says Plutarch | Thucydides 1.102; Plutarch, *Cimon* 17 (`gr-463`, `gr-464`) |
| Ephialtes and the Areopagus | the reform 462/461 BCE, the archonship of Conon, though a study of 2018 thinks much of the story invented; the *Eumenides* 458 BCE | *Constitution of the Athenians* 25; Zaccarini 2018 (`gr-465`, `gr-466`) |
| Pericles | born c. 495 BCE (an estimate); choregos 472 BCE; general every year for at least 15 years, says Plutarch; fined 430 BCE; died 429 BCE; his son by Aspasia executed after Arginusae, 406 BCE | Plutarch, *Pericles*; Martin 2016; Thucydides 2.65; Cromey 1982 (`gr-467`) |
| Radical democracy | taking shape from 462/461 BCE by the usual account, or the name for all of 508 – 322 BCE; restored 403 BCE | Blackwell; Rhodes's review; Correa 2022 (`gr-468`) |
| Pnyx; Tholos | the Pnyx auditorium c. 500 BCE, or c. 460 BCE on a later dating; the Tholos c. 470 BCE; the late prytany decree c. 120 – 130 CE | Hansen 1982; Stanton and Bicknell 1987; Thompson 1940; Attic Inscriptions Online (`gr-469`, `gr-470`) |
| Courts and pay | jury pay probably soon after 462/461 BCE (no ancient date); 3 obols from 425 BCE; assembly pay from the 390s BCE | Boegehold 1995; Lanni 2026; Hansen 2014 (`gr-471`, `gr-472`) |
| Board of generals | 501/500 BCE by tradition; one from each tribe no longer the rule by the mid-4th century BCE | *Constitution of the Athenians* 22, 61; Zaccarini (`gr-473`) |
| Citizenship law | 451/450 BCE; the grain check 445/444 BCE, 14,040 men approved (not a census); Pericles' son enrolled c. 429 BCE | *Constitution of the Athenians* 26; Plutarch, *Pericles* 37; Blok 2025 (`gr-474`) |
| First Peloponnesian War | c. 460 – 446/445 BCE; Coronea 446 BCE | Thucydides 1.103–115; Holladay 1977 (`gr-475`, `gr-477`) |
| Tanagra; Oenophyta | 457 BCE, or 458 BCE; Oenophyta 62 days after Tanagra | Thucydides 1.107–108; Kulesza 2022; Attic Inscriptions Online (`gr-476`, `gr-477`) |
| Egyptian expedition | c. 460 – 454 BCE, or ending 457 BCE in one study | Thucydides 1.104, 109–110; Kahn 2008 (`gr-478`) |
| Treasury moved to Athens | probably 454 BCE; the first quota list 454/453 BCE | Attic Inscriptions Online, IG I³ 259; Nudell 2023 (`gr-479`) |
| Peace of Callias | 449 BCE in Diodorus, the 460s BCE in Plutarch; doubted since the 4th century BCE | Diodorus 12.4; Plutarch, *Cimon* 13 (`gr-480`) |
| Thirty Years' Peace | sworn 446/445 BCE, in winter; voted broken at Sparta 432 BCE; ended 431 BCE | Thucydides 1.115, 2.2; Pausanias 5.23; Kulesza 2022 (`gr-481`) |
| Cleruchies | the first known at Chalcis, 506 BCE, unless Salamis (c. 508 – 500 BCE) was earlier; renounced 378/377 BCE in the lands of allies; Samos settled c. 365 BCE | Herodotus 5.77; Attic Inscriptions Online; Nudell 2023 (`gr-482`) |
| Tribute lists | first list 454/453 BCE; grouped by region from 443/442 BCE; the last datable 418/417 BCE; the end dates of the two great slabs differ by a year between editors | Attic Inscriptions Online, IG I³ 259 and 270; Paarmann 2007 (`gr-483`) |
| Coinage Decree | the 440s BCE, the 420s BCE or c. 414 BCE, disputed | Attic Inscriptions Online, IG I³ 1453; Willocx 2024; Nudell 2023 (`gr-484`) |
| Revolt of Samos | 440 – 439 BCE, or from 441 BCE; surrender in the ninth month | Thucydides 1.115–117; Nudell 2023 (`gr-485`) |
| Athenian empire | the turning point often put at 454 – 449 BCE, by others in the 460s BCE; the Chalcis decree 446/445 BCE (or 424/423 BCE); ended 404 BCE | Nudell 2023; Attic Inscriptions Online (`gr-486`) |
| Piraeus | port begun usually 493/492 BCE; 372 ship-sheds listed 330/329 BCE; sacked by Sulla 86 BCE | Pausanias 1.1; Lovén 2011; Frazer 1898 (`gr-487`) |
| Long Walls | begun about 460 BCE (462/461 – 458/457 BCE on one study); pulled down 404 BCE; rebuilt 394/393 – 392/391 BCE | Thucydides 1.107–108; Hülden's review of Conwell; Matijašić 2026 (`gr-488`) |
| Hippodamus | born perhaps about 500 – 480 BCE; active in the middle of the 5th century BCE; his part at Thurii (444/443 BCE) and Rhodes (408 BCE) doubtful | Aristotle, *Politics* 2.8; Sørensen 2018; Kirkpatrick 2015 (`gr-489`) |
| Trireme | the first great fleets for the war on Egypt, 526 or 525 BCE, on one historian's view | Potter's review of Wallinga; Luraghi 2019 (`gr-490`) |
| Trierarchy | law on handing over gear 410 – 404 BCE; two men to a ship from c. 407 BCE; Periander's law 358/357 or 357 BCE; Demosthenes' law 340 BCE | Attic Inscriptions Online, IG I³ 236a; Gabrielsen 2026; Cecchet 2023 (`gr-491`) |
| Liturgies | the Anagyrous choregic base after c. 440 BCE; Lysias' speaker's choruses 411/410 BCE; 97 or 118 festival liturgies a year in the 350s BCE | Attic Inscriptions Online, IG I³ 969; Lysias 21; Pritchard 2016 (`gr-492`) |
| Navy and the thetes | no line: an idea | (`gr-493`) |
| Periclean building programme; Parthenon | accounts from c. 450 BCE; the Parthenon 447 – 438 BCE, its sculpture finished 432 BCE; the Propylaea 437 – 432 BCE; a church probably in the 5th century CE, a mosque most likely in 1458 CE; blown up 1687 CE; Elgin's removals from 1801 CE; restored 1896 – 1902 and 1923 – 1933 CE | Attic Inscriptions Online, IG I³ 449; YSMA; Fowden 2019; St Clair 2022 (`gr-494`, `gr-495`) |
| Phidias | active probably from the 460s BCE; the Parthenos set up 438/437 BCE; the Zeus probably after 438 BCE; no birth or death year is recorded, and his end is told in two ways | Philochorus, fragment 121; Plutarch, *Pericles* 31; Vasić 1968; Holloway (`gr-496`) |
| Athena Parthenos | set up 438/437 BCE | Philochorus, fragment 121; Attic Inscriptions Online, IG I³ 458 and 460 (`gr-497`) |
| Parthenon frieze | set in place c. 443 – 438 BCE; Elgin's removal 1802; 14 blocks of the west end taken indoors 1993 | YSMA (`gr-498`) |
| Parthenon metopes | carved between 447 and 438 BCE, the only limits the evidence gives; some destroyed 1687 CE | Perseus; YSMA; Anderson 2017 (`gr-499`, `gr-347`) |
| Ictinus and Callicrates | the Parthenon built 447 – 438 BCE, its sculptures finished 432 BCE; the Nike decree c. 450 or c. 438 BCE | Plutarch, *Pericles* 13; YSMA; Attic Inscriptions Online (`gr-500`) |
| Propylaea | built 437 – 432 BCE, left partly unfinished; an older gateway before the Persian Wars; blown up 1645 CE (YSMA) or about 1656 CE (D’Ooge); restored 1909 – 1917 CE | YSMA; Perseus building record; D’Ooge 1908 (`gr-501`) |
| Erechtheion | usually c. 421 – 406 BCE, but the start is unknown (proposals from c. 435 to 412 BCE; 425/424 BCE on Shear’s dating); work resumed 409/408 BCE; restored 1902 – 1909 CE | YSMA; Attic Inscriptions Online, IG I³ 474; Vickers 2014; Closterman’s review (`gr-502`) |
| Caryatids | a pair on the Siphnian Treasury c. 530 – 525 BCE; the Erechtheion’s six in place by 409/408 BCE (the survey’s “maidens”); one taken by Elgin’s agents in the early 19th century CE; the rest indoors 1979 CE | Delphi site page; Attic Inscriptions Online, IG I³ 474; Vickers 2014; YSMA (`gr-503`) |
| Temple of Athena Nike | cult by the 6th century BCE; the decree on the priestess and temple c. 450 or c. 438 BCE, which may mean the earlier shrine; built 427 – 424 BCE by the usual dating; parapet perhaps c. 410 BCE; pulled down 1686 or 1687 CE; rebuilt 1835 – 1845, 1935 – 1940 and 2000 – 2010 CE | YSMA; Attic Inscriptions Online, AIO 314; Perseus; D’Ooge 1908 (`gr-504`) |
| Hephaisteion | date disputed: begun c. 449 BCE and finished after 421 BCE (the usual view), or foundations c. 480 BCE and superstructure c. 465 – 460 BCE (Miles and Lynch 2024); cult statues 421 – 415 BCE; a church probably from the early 7th century CE; a museum from 1834 CE | Agora XIV; *Hesperia* 93 (2024); Attic Inscriptions Online, IG I³ 82 (`gr-505`) |
| Odeon of Pericles | 446 – 442 BCE or c. 440 – 430 BCE, two modern estimates; burned 86 BCE in Sulla’s siege (by Aristion, says Appian; by Sulla, says Pausanias), then rebuilt by Ariobarzanes | King’s Visualisation Lab; Palinkas 2008, 124; Appian, Mithridatic Wars 38; Pausanias 1.20.4; Vitruvius 5.9.1 (`gr-506`) |
| Telesterion | halls of the early and later 6th century BCE, the last taken down shortly before 480 BCE on one study (sacked by the Persians on the older view); the classical hall begun c. 449 BCE on one estimate; burned 170 CE; ruin usually put in 395 CE with Alaric | Ephorate of West Attica; Palinkas 2008, 99–100, 123–27; Wright’s Eunapius (`gr-507`) |
| Pericles’ funeral oration | winter of 431/430 BCE (the timeline keeps 431); the custom of the public burial with a speech: Persian Wars (Diodorus) or 465/464 BCE (Jacoby), disputed | Thucydides 2.34; Bosworth 2000; Jacoby 1944 (`gr-508`) |
| Aspasia | no life dates; with Pericles from the 440s BCE (c. 447 on one reckoning, before 441 on another); mocked in the *Acharnians*, 425 BCE; with Lysicles after Pericles’ death in 429 BCE (Aeschines the Socratic, through Plutarch) | Cromey 1982; Fornara and Samons 1991; Wallace’s review (`gr-509`) |
| Metics | Citizenship law 451/450 BCE closes the way to citizenship except by decree; at least 3,000 in the Megarid, 431 BCE (Thucydides); 10,000 counted in the late 4th century BCE (Ctesicles); status gone in the 3rd century BCE (262/1 or 229/8 proposed) | Akrigg 2019; Kears 2013; Thuc. 2.31 (`gr-510`) |
| Slavery at Athens | Debt slavery ended early in the 6th century BCE (Solon); Kephisodoros’ 16 slaves sold 414 BCE; over 20,000 fled after 413 BCE (Thucydides); total unknown, modern estimates 20,000–115,000 | Vlassopoulos 2023; IG I³ 421; Thuc. 7.27; Akrigg 2019 (`gr-511`) |
| Poletai | Said to exist under Solon (early 6th century BCE); Attic Stelai 414 BCE; earliest surviving mine leases 367/366 BCE, latest about 300 BCE; board still attested early 2nd century BCE | Ath. Pol. 7, 47; Langdon 1991; Agora XIX P5; IG I³ 421 (`gr-512`) |
| Grain trade | Black Sea grain in quantity only from about the end of the Peloponnesian War; Antalcidas blocks it 387 BCE; grain-tax law 374/373 BCE; Demosthenes’ 400,000 medimnoi 355/354 BCE, not said to be yearly | Braund 2007; Xen. Hell. 5.1.28; RO 26; Dem. 20.31–32 (`gr-513`) |
| Athenian Agora | when it became the public square is disputed: early 6th century BCE, after 508/507 BCE, or after 480 BCE; Persian sack 480/479 BCE; Sulla 86 BCE; Heruli 267 CE; excavated from 1931 CE | Thompson 1993; van Wijk’s review of Paga; Papadopoulos 1996; Shear 1971; ASCSA (`gr-514`) |
| Stoa Poikile | built c. 470 – 460 BCE by the pottery under its floor; shields from Sphacteria hung there after 425 BCE; paintings removed by c. 400 CE; demolished in the 6th century CE | Shear 1984, 5–19; Pausanias 1.15.1–4 (`gr-515`) |
| Polygnotus | birth and death unknown; active from the 470s to the mid-5th century BCE; the date of the Delphi paintings disputed: within the lifetime of Simonides if his couplet is genuine, or 458 – 447 BCE on another view | Shear 1984, 18; Frazer 1898, 359–60; Ephorate of Phocis (`gr-516`) |
| Thucydides son of Melesias | leader of the opposition to Pericles in the 440s BCE; ostracised 444, 443 or 442 BCE, no ancient writer gives the year; the return is undated here (433 BCE is one historian’s view) | Fornara and Samons 1991 (444); Vanderpool 1974 (443); Perrin’s note on *Pericles* 14 (442) (`gr-517`) |
| Old Oligarch, *Constitution of the Athenians* | disputed: often placed 431–413 BCE; proposals run from the 440s BCE to the 4th century BCE; author unknown; the nickname first found in print 1897 | Osborne 2023; Rhodes, BMCR 2012.06.44; Leão, BMCR 2009.04.05; Sutton 2026 (`gr-518`) |
| Treasury of the Other Gods | Decrees usually 434/433 BCE (422/421 and 418/417 also argued); 821 talents lent 433/432–423/422 BCE; merged with Athena’s board by 405/404 BCE | IG I³ 52, 369; Bradeen 1971; Mattingly 1975; Thompson 1970 (`gr-519`) |
| Kleinias decree | 425/424 BCE or soon after, disputed; formerly dated to the 440s or 430s BCE | Lambert and Rhodes, AIO, IG I³ 34 (“cannot be dated with certainty”); Lambert, AIUK 4.2 (2020) (`gr-520`) |

## The Peloponnesian War (confirmed by B55–B61, `gr-521` – `gr-585`)

| event or person | the collection says | source |
|---|---|---|
| Peloponnesian War | 431–404 BCE, 27 years; years only, as the day of the attack on Plataea is disputed (new moon of 8 March or 7 April 431); Peace of Nicias 421; Decelea and the loss in Sicily 413; surrender in spring 404 | Thucydides 2.2, 5.20, 5.26; Xenophon, Hellenica 2.2; Munro 1937; Kulesza 2022 (`gr-521`) |
| Thucydides | born c. 460 BCE (modern estimate, no ancient source); general 424 BCE; exiled for 20 years; history breaks off 411; alive in 404; year of death unknown | Thucydides 2.48, 4.104–107, 5.26, 8.109; Mynott 2013; Low 2023 (`gr-522`) |
| Prophasis | no line: a word, not an event; its sense in Thucydides 1.23 is debated | LSJ s.v. πρόφασις; Noonan 1992; Heath 1986 (`gr-523`) |
| Epidamnus | founded 627 BCE in Jerome’s version of Eusebius (“late 7th century BCE” is the safe form; 626/625 in others); besieged and taken by Corcyra 435 BCE (Diodorus files the affair under 439/438 – 438/437 BCE) | Davis et al. 2003; Castiglioni 2018; Oldfather’s note to Diodorus 12.30 (`gr-524`) |
| Battle of Sybota | 433 BCE, perhaps in August; Diodorus files it under 436/435 BCE | IG I³ 364 (payments of 433/432 BCE); Parmeggiani 2016 (`gr-525`) |
| Potidaea | founded under Periander (no year given; “c. 600 BCE” only in a source that can no longer be opened); Persian siege winter 480/479 BCE; revolt 432 BCE; surrender winter 430/429 BCE; taken by Philip II 356 BCE | Coupar 2000; Herodotus 8.129; Thucydides 1.56–66, 2.70; Blamire 2001; note to Plutarch, Alexander 3 (`gr-526`) |
| Megarian Decree | in force by summer 432 BCE, date of the vote unknown (views: 439, c. 434/433, shortly before 432 BCE); repeal refused 432/431 BCE; Megara’s defection 446 BCE | Thuc. 1.67, 1.114, 1.139–144; Stadter 1984; McDonald 1994 (`gr-527`) |
| Spartan ultimatum | embassies between the allies’ vote for war (autumn 432 BCE) and the invasion of Attica (431 BCE); three demands, in Thucydides’ order | Thuc. 1.125–128, 1.139–145; Kulesza 2022, 223–225; Parmeggiani 2018 (`gr-528`) |
| Archidamian War | 431–421 BCE; years only; five invasions of Attica 431–425 (none in 429 or 426); plague from 430; truce for one year 423; Peace of Nicias, spring 421 | Thucydides 2.2, 4.117, 5.20; Thorne 2001; Kulesza 2022 (`gr-529`) |
| Archidamus II | reigned 469 – 427 BCE by the usual reckoning (Diodorus files the accession under 476 BCE with a reign of 42 years; death 426 BCE in Oldfather’s note); spoke against immediate war 432 BCE; invasions 431, 430 and 428 BCE; Plataea 429 BCE | Kulesza 2022; Bruzzone 2021; Diodorus 11.48, 12.35 with notes; Thucydides (`gr-530`) |
| Periclean strategy | no line of its own; first tested by the invasion of 431 BCE; the figures 600 talents a year, 6,000 in reserve and 300 triremes are Thucydides’ | Thucydides 1.143–144, 2.13; Blamire 2001; Platias 1998 (`gr-531`) |
| Acharnae | the first invasion camped there in summer 431 BCE; the Thirty’s army camped near it 404/403 BCE; theatre built in the 4th century BCE | Thucydides 2.19–23; Diodorus 14.32–33; Ephorate of Antiquities of East Attica (`gr-532`) |
| Plague of Athens | broke out 430 BCE, lasted two years; returned in the winter of 427/426 BCE for at least a year; disease unknown | Thucydides 2.47, 3.87; Littman 2009; Papagrigorakis 2006 against Shapiro 2006 (`gr-533`) |
| Pericles’ last year | fined 430 BCE and soon elected general again; died in the autumn of 429 BCE, 2 years and 6 months into the war | Thucydides 2.65; Perrin’s notes on *Pericles* 34, 37–38 (`gr-534`) |
| Cleon | birth unknown; the Mytilene decree 427 BCE; Sphacteria 425 BCE; Aristophanes’ *Knights* 424 BCE; killed outside Amphipolis 422 BCE | Thucydides 3.36, 4.38, 5.10; Hall 2018 (`gr-535`) |
| Revolt of Mytilene | revolt 428 BCE; surrender 427 BCE; just over 1,000 executed by Thucydides, a number one editor would change to 30 | Thucydides 3.2–50; Diodorus 12.55; Loeb Thucydides, vol. 2, 87n (`gr-536`) |
| Mytilenean Debate | 427 BCE, the day after the first decree | Thucydides 3.36–50; Ostwald 1979 (`gr-537`) |
| Siege of Plataea | 429 – 427 BCE; the breakout in the winter of 428/427 BCE; Plataea restored after the peace of 386 BCE | Thucydides 2.71–78, 3.20–24, 3.52–68; Konecny, Aravantinos and Marchese 2013 (`gr-538`) |
| Battle of Pylos | 425 BCE; Pylos held by Athens until the winter of 409/408 BCE | Thucydides 4.2–23; Kulesza 2022, 243 (`gr-539`) |
| capture of the Spartans on Sphacteria | 425 BCE; prisoners held until the peace of 421 BCE | Thucydides 4.8, 4.26–41, 5.18; Kulesza 2022, 234 (`gr-540`) |
| career of Brasidas | birth unknown; saved Methone 431 BCE; marched north and took Amphipolis 424 BCE; killed 422 BCE | Thucydides 2.25, 4.78–108, 5.10; Kulesza 2022, 168, 225 (`gr-541`) |
| Amphipolis | Drabescus 465/464 BCE; founded 437/436 BCE; lost to Brasidas late 424 BCE; taken by Philip II 357/356 BCE | Thucydides 1.100, 4.102–108; Unz 1986; Lang 1967; Psoma 2014 (`gr-542`) |
| Battle of Amphipolis | 422 BCE, at the end of summer | Thucydides 5.6–12; Kulesza 2022, 233 (`gr-543`) |
| Eion taken by Cimon | 476/475 BCE, usual dating (a low date of 470/469 has few followers) | Scholion to Aeschines 2.31; Mari 2014, 78 n. 75; Zaccarini 2015, 175 n. 2 (`gr-544`) |
| Peace of Nicias | sworn in the spring of 421 BCE, for 50 years; Attica invaded again in the spring of 413 BCE | Thucydides 5.18–20, 7.19; Kulesza 2022, 233–237 (`gr-545`) |
| Nicias | born before 469 BCE, year unknown (older than Socrates in Plato, Laches 186c); general by 427 BCE; put to death at Syracuse in 413 BCE | Huxley 1969, 235; Thucydides 3.51, 7.86 (`gr-546`) |
| Alcibiades | born about 450 BCE (a modern estimate; 451/450 on the Suda On Line, 454 in a review of Stuttard); the Argive alliance 420 BCE; Olympia 416 BCE; recalled 415 BCE; general of the fleet at Samos 411 BCE; home 407 BCE (408 BCE on another view); Notium 406 BCE; killed 404 or 403 BCE | Thucydides; Plutarch; Coppola 2023; Suda On Line alpha 1280; Morison’s review of Rhodes (`gr-547`) |
| Battle of Mantinea (first) | 418 BCE, in late summer; no exact day | Thucydides 5.75–76 (the Carneia fell then; summer ended after it); Woodhouse 1918, 51 (`gr-548`) |
| Argive alliance (Athens, Argos, Mantinea, Elis) | sworn in 420 BCE for 100 years; broken up in the winter of 418/417 BCE | Thucydides 5.47, 5.76–81; IG I³ 83 (`gr-549`) |
| Melian Dialogue | set in 416 BCE; written by Thucydides, in exile from 424 BCE for 20 years; its date of composition unknown | Thucydides 5.26, 5.84–113; James 2024 (`gr-550`) |
| Melos | raided by Nicias 426 BCE; assessed for tribute 425/424 BCE; the dialogue and the siege 416 BCE; surrender in the winter of 416/415 BCE; the Melians restored 405 BCE | Thucydides 3.91, 5.84–116; Attic Inscriptions Online, IG I³ 71 and OR 170; Xenophon (`gr-551`) |
| Sicilian Expedition | sailed 415 BCE with 134 triremes (Thucydides; 140 in Diodorus); siege of Syracuse 414 – 413 BCE; destroyed September 413 BCE | Thucydides 6–7; Diodorus 13.2–19; Pelling 2022; D’Earmo 2013 (`gr-552`) |
| Segesta (Egesta) | the treaty with Athens 418/417 BCE (now favoured; 458/457 BCE on the older reading); the appeal 415 BCE; Carthage destroys Selinus 409 BCE; ravaged by Agathocles 307 BCE; the unfinished temple late 5th century BCE | Thatcher 2024; Attic Inscriptions Online, IG I³ 11; Diodorus 13.43–59, 20.71 (`gr-553`) |
| Herms | mutilated in a single night in the spring or early summer of 415 BCE, the exact night disputed (full moon in Andocides 1.38, no moon in Plutarch, Alcibiades 20); Andocides’ defence about 400/399 BCE | Thucydides 6.27–61; Andocides 1; Swan’s review of Hamel (`gr-554`) |
| Salaminia | with the Paralus off Ionia and at Corcyra 427 BCE; sent to Sicily 415 BCE; later replaced by the ship of Ammon (named in the Constitution of the Athenians 61.7); Antigonis and Demetrias added at the end of the 4th century BCE | Thucydides 3.33, 3.77, 6.53–61; Suda On Line sigma 47 and pi 390 (`gr-555`) |
| Siege of Syracuse by Athens | begun in summer 414 BCE; Gylippus arrives the same summer; Plemmyrium lost in spring 413 BCE; night attack on Epipolae in summer 413 BCE; ended September 413 BCE | Thucydides 6.96–7.87; Diodorus 13.7–19; Pelling 2022; D’Earmo 2013 (`gr-556`) |
| Gylippus | birth and death unknown; sent to Sicily 414 BCE; Nicias surrenders to him 413 BCE; the theft after Aegospotami, 405 or 404 BCE (300 of 1,500 talents in Diodorus, 30 of 1,000 in Plutarch, Nicias 28); his end told in three ways | Thucydides 6.93–7.86; Diodorus 13.106; Plutarch, Nicias 28, Lysander 16–17; Athenaeus 6.234a (`gr-557`) |
| Battle of the Great Harbour | September 413 BCE, exact day not recorded (after the lunar eclipse of 27–28 August); about 110 ships against 76 in Thucydides, 115 against 74 in Diodorus | Thucydides 7.50–75; Diodorus 13.13–17; NASA eclipse catalogue; D’Earmo 2013 (`gr-558`) |
| Demosthenes the general | birth unknown; first named in command 426 BCE (Aetolia, then Olpae and Idomene that winter); Pylos and Sphacteria 425 BCE; to Sicily and put to death 413 BCE (Timaeus: suicide) | Thucydides 3.91–114, 4.3–40, 7.42–86; Plutarch, *Nicias* 28; Brun 1994 (`gr-559`) |
| Slaughter at the Assinarus | 413 BCE, late summer; Plutarch’s day, the fourth from the end of Carneius (the 26th in Perrin’s translation, the 27th in another copy of it), is not turned into a modern date | Thucydides 7.84–85; Plutarch, *Nicias* 28 (`gr-560`) |
| Decelean War | 413–404 BCE; Decelea fortified in spring 413; revolts of Chios and Miletus 412; the Four Hundred 411; Cyzicus 410; Arginusae 406; Aegospotami 405; surrender in spring 404 (no exact day); dates of 410–406 disputed | Thucydides 7.19, 8; Xenophon, Hellenica 1–2; Kulesza 2022; Behrwald 1999 (`gr-561`) |
| Epiteichismos | no date of its own; Atalante 431 BCE; Pylos 425; Decelea spring 413; the speeches set in 432 may reflect later events | Thucydides 1.122, 1.142, 4.3–41, 7.19; Westlake 1983; de Wet 1969 (`gr-562`) |
| Amorges | in revolt by winter 413/412 BCE; taken at Iasus in late summer 412 BCE; date of the seizure of Iasus and date of death both unknown | Thucydides 8.5, 8.28 (`gr-563`) |
| Tissaphernes | satrap at Sardis c. 413 BCE; three treaties with Sparta 412–411 BCE; Cyrus takes over the west 408/407 BCE (sources differ); Cunaxa 401 BCE; beheaded at Colossae 395 BCE | Thucydides 8.5–58; Xenophon, *Hellenica* 3.4.25; Diodorus 14.26, 14.80; Nudell 2023 (`gr-564`) |
| Pharnabazus | satrap at Dascylium by winter 413/412 BCE, to about 388 BCE (dates of the office approximate); Cnidus 394 BCE; raid on Laconia and Cythera 393 BCE; failed invasion of Egypt 373 BCE; birth and death unknown | Thucydides 8.6; Xenophon, *Hellenica* 1.1, 4.1; Rop 2019; Matijašić 2026 (`gr-565`) |
| Lichas; the treaties with Persia | born unknown; Olympic chariot victory and flogging 420 BCE; peace terms to Argos winter 418/417 BCE; adviser to Astyochus, winter 412/411 BCE; the three treaties 412–411 BCE; rebuke of Miletus 411 BCE; year of death unknown (a Thasian archon of the 390s BCE is perhaps the same man, disputed) | Thucydides 5.50, 5.76, 8.18, 8.37, 8.39, 8.43, 8.58, 8.84; Pouilloux and Salviat 1983; Cartledge 2022 (`gr-566`) |
| Colonus | the assembly met there in spring 411 BCE (no day given by Thucydides; before the old Council was dissolved on 14 Thargelion or between that day and the 22nd, reconstructions differ) | Thucydides 8.67; *Constitution of the Athenians* 32; Valdés Guía 2023 (`gr-567`) |
| The Four Hundred | took over in early summer 411 BCE (old Council dissolved 14 Thargelion), about 4 months; fell in September 411 BCE after Eretria; assassins of Phrynichus honoured 410/409 BCE | Thucydides 8.63–98; *Constitution of the Athenians* 29–33; Sebastiani 2018; Valdés Guía 2023; IG I³ 102 (`gr-568`) |
| The Five Thousand | September 411 BCE to June or July 410 BCE (8 months in Cartledge 2026, 8 or 9 months to spring 410 in Ellis 1985) | Thucydides 8.97; *Constitution of the Athenians* 33–34; Valdés Guía 2023 (`gr-569`) |
| Athenian fleet at Samos | Samian rising 412 BCE; the fleet defies the Four Hundred, summer 411 BCE; Alcibiades elected general there 411 BCE; Cynossema 411 BCE; Cyzicus spring 410 BCE | Thucydides 8.21, 8.73–86, 8.104–106; Xenophon, *Hellenica* 1.1; Valdés Guía 2023 (`gr-570`) |
| Cynossema | 411 BCE, late in the summer campaign, after the fall of the Four Hundred; no exact day; 76 ships against 86 (Thucydides), 88 on the Spartan side in Diodorus | Thucydides 8.97–107; Diodorus 13.39–40; Kulesza 2022, 242 (`gr-571`) |
| Cyzicus | 410 BCE, in the spring (April or May in Kulesza and Türk; early spring in Perrin’s note to Plutarch): year only on the card; Spartan peace offer after it, known from Diodorus, not in Xenophon | Xenophon, *Hellenica* 1.1.11–23; Diodorus 13.49–53; Kulesza 2022, 242; Türk 2025 (`gr-572`) |
| Decree of Demophantus | 410/409 BCE on the usual dating (the first sitting of the new Council, Cleigenes secretary); after the overthrow of the Thirty in 403 BCE on Harris’s; read out in court 400 BCE | Andocides 1.95–99; IG I³ 375 (AIO); Hansen 2015, 898–900; Harris 2014 (`gr-573`) |
| Arginusae | 406 BCE (year only; Xenophon 120 Spartan ships, Diodorus 140; Athenian loss 25 ships, Spartan side over 69 or 77); Spartan peace offer after it accepted by Kulesza, on *Constitution of the Athenians* 34 | Xenophon, *Hellenica* 1.6; Diodorus 13.97–100; Kulesza 2022, 243–244 (`gr-574`) |
| Trial of the generals | 406 BCE, a few weeks to months after Arginusae, around the festival of the Apaturia (no exact day); eight condemned, six executed; Plato and *Constitution of the Athenians* 34 say ten | Xenophon, *Hellenica* 1.7; Diodorus 13.101–103; Plato, *Apology* 32b; Carawan 2007 (`gr-575`) |
| Lysander | birth unknown (“c. 454 BCE” dropped, no source); Notium 406 BCE; Aegospotami 405 BCE; Athens 404 BCE; killed at Haliartus 395 BCE | Xenophon, *Hellenica* 1.5, 2.1–2.3, 3.5; Kulesza 2022, 247 (`gr-576`) |
| Battle of Aegospotami | 405 BCE (no day or month in the sources); 180 Athenian ships; nine (Xenophon) or ten (Diodorus) escaped; 3,000 prisoners killed by Plutarch, 4,000 by Pausanias, no number in Xenophon | Xenophon, *Hellenica* 2.1.18–32; Diodorus 13.105–106; Plutarch, *Lysander* 9–13 (`gr-577`) |
| Siege of Athens | late 405 BCE (Piraeus closed in November 405 on Kulesza’s dating) to spring 404 BCE; no month given flatly for the surrender (April on the usual modern view; 16 Munychion in Plutarch alone) | Xenophon, *Hellenica* 2.2; Kulesza 2022, 244–246 (`gr-578`) |
| Surrender of Athens | spring 404 BCE; “April 404” is the usual modern month; Plutarch alone gives a day for Lysander’s takeover, 16 Munychion | Xenophon, *Hellenica* 2.2.19–23; Plutarch, *Lysander* 15; Kulesza 2022, 246 (`gr-579`) |
| Demolition of the Long Walls | begun spring 404 BCE, not finished by the agreed date (Plutarch, Diodorus); Piraeus walls under repair June/July 394 BCE; Long Walls rebuilt between 394/393 and 392/391 BCE; Conon at Athens from spring 393 BCE | Xenophon, *Hellenica* 2.2.23; Matijašić 2026; IG II² 1656 (`gr-580`) |
| Thirty Tyrants | ruled 404 – 403 BCE, about eight months; order of events disputed (Xenophon: garrison, list of 3,000, disarming, death of Theramenes, Phyle; *Constitution of the Athenians*: Phyle, death of Theramenes, disarming, garrison); deposed the day after Munychia, 403 BCE | Xenophon, *Hellenica* 2.3–4; *Constitution of the Athenians* 34–38 (`gr-581`) |
| Critias | birth unknown (about 460 BCE is an estimate); accused over the Herms 415 BCE; one of the Thirty 404 – 403 BCE; killed at Munychia 403 BCE | Andocides 1.47; Xenophon, *Hellenica* 2.3–4; Morison, IEP; Pownall 2012 (`gr-582`) |
| Thrasybulus | birth unknown; Samos and Cynossema 411 BCE; Cyzicus 410 BCE; seized Phyle in the winter of 404/403 BCE; Munychia 403 BCE; Theban (Boeotian) alliance 395 BCE; killed at Aspendus, usually 389 BCE (Lamb’s note 389–388) | Thucydides 8.73–105; Xenophon, *Hellenica* 2.4, 4.8.25–31; van Wijk 2021; Nudell 2023; Hamel 1998 (`gr-583`) |
| Munychia | 403 BCE, probably in May (Morison, Kulesza; no ancient writer gives the month; Brownson’s margin still has 404); about 1,000 exiles (Xenophon), 1,200 before the march (Diodorus); the Thirty deposed the next day | Xenophon, *Hellenica* 2.4.10–24; Diodorus 14.33; Morison, IEP (`gr-584`) |
| Amnesty | sworn 403 BCE (archonship of Eucleides, 403/402), usually held to have been reaffirmed when Eleusis was reunited in 401/400 BCE (archonship of Xenaenetus); Xenophon mentions the oaths only then | *Constitution of the Athenians* 38–40; Xenophon, *Hellenica* 2.4.38–43; Andocides 1.90; Pelloso 2026 (`gr-585`) |

## Classical arts (confirmed by B62–B63, `gr-586` – `gr-600`)

| event or person | the collection says | source |
| Classical period | 480 – 323 BCE by convention; 479 BCE in other histories; the Peloponnesian War 431 – 404 BCE and Chaeronea 338 BCE in the data section | Hansen's review of Robinson; Waterfield 2018; Martin, *Overview* (`gr-586`) |
| Greek tragedy | a genre; its data section the three dates of the prose: *Frogs* 405 BCE; old tragedies restaged from 386 BCE; Lycurgus' official texts after 338 BCE, now with its three poets as a fourth row; beginnings unknown | Lambert's review of Hanink; Scullion 2002 (`gr-587`) |
| City Dionysia | beginning disputed: third quarter of the 6th century BCE, or after 507/506 BCE; the traditional 534 BCE rests on a restored word; the Fasti's first preserved year 473/472 BCE | Delattre's review; Paleothodoros 2012; Lambert's review of Millis and Olson (`gr-588`) |
| Tragic chorus | no line: an institution; Cleisthenes of Sicyon's transfer of the choruses and the chorus of the 4th century BCE in prose only | Herodotus 5.67; Hanink's review of Jackson (`gr-589`) |
| Thespis | 6th century BCE; no year secure: 536 – 532 BCE (the 61st Olympiad) in the Suda; first performance between about 540 and 520 BCE on the Parian Marble, its number broken; the familiar 534 BCE is a modern reckoning | Suda On Line; Rotstein 2016; Poli Palladini's review; Paleothodoros 2012 (`gr-590`) |
| Aeschylus | born 525/524 BCE, reckoned back from the Parian Marble’s ages (35 at Marathon, 69 at death); first play about 499 BCE; Marathon 490 BCE; first victory 484 BCE; Artemisium and Salamis 480 BCE (Pausanias), Plataea 479 BCE (the ancient Life only); Persians 472 BCE; Women of Aetna about 470 BCE, an estimate; Oresteia 458 BCE; died at Gela 456/455 BCE; 13 or 28 victories, 70 to 90 plays | Rotstein 2016; Hammond 1972; Suda alphaiota 357; Life of Aeschylus (`gr-591`) |
| *Oresteia* | produced 458 BCE, first prize; satyr play *Proteus* lost; reform of the Areopagus 462/461 BCE | Norwood 1920; Föllinger 2026; Shilo 2022; Macleod 1982 (`gr-592`) |
| *Prometheus Bound* | date of production unknown; modern estimates 460 – 450 BCE (if Aeschylus wrote it) or 440 – 430 BCE (a computer study that denies him the play); authorship disputed | Sutton 1983; Barrios-Lech’s review of Manousakis; Mtvarelidze 2014 (`gr-593`) |
| *Seven Against Thebes* | produced 467 BCE, first prize, last tragedy of its set, after the lost *Laius* and *Oedipus* and before the satyr play *The Sphinx*; the closing scene is suspected of being a later addition | Stama’s review (in Italian); Cameron 1968; Miola 2018 (`gr-594`) |
| Sophocles | born c. 497 BCE (from the Parian Marble’s age of 28 in 469/8; the ancient Life gives 495/494), first victory 468, treasurer 443/442, general 441/440, one of ten commissioners 413 (probably him), died 406 or 405 BCE | Rotstein, Parian Marble 56, 64; Tyrrell 2006; Finglass 2019 (`gr-595`) |
| *Oedipus Tyrannus* | no year recorded: c. 440 – 420 BCE; the 430s BCE on one edition, the 420s BCE on another | Wallace’s and Mahoney’s reviews (`gr-596`, `gr-938`) |
| Oedipus Tyrannus | first staged c. 440 – 420 BCE (editors divide between the 430s and the 420s), no recorded year; second prize behind Philocles, which does not help to date it | Finglass 2011 and 2019; Mahoney on March 2021; Wallace on Finglass 2020 (`gr-596`) |
| Antigone | traditionally 442 or 441 BCE, resting only on the story that it won Sophocles the generalship of 441/440; 443 and 438 also argued | Hypothesis; Calder 1968; Lewis 1988; Finglass 2019 (`gr-597`) |
| *Ajax* | date unknown; among the earliest surviving plays of Sophocles, perhaps 460 – 440 BCE (style and politics, not a record) | Norwood 1920; Scodel 2003 (`gr-598`) |
| Philoctetes | staged 409 BCE, first prize; Euripides’ lost play of the same name 431 BCE | Hypothesis, via Tyrrell 2006; Finglass 2019; Olson 1991 (`gr-599`) |
| Euripides | born c. 485 (Parian Marble) or 480 BCE (synchronised with Salamis), first competed 455, first victory 441, died 406 BCE; the Bacchae posthumous | Rotstein, Parian Marble 50, 60, 63; Norwood 1920; Burges Watson 2016 (`gr-600`) |

## Classical arts and thought, tragedy to Prodicus (confirmed by B63–B65, `gr-601` – `gr-630`)

| event or person | the collection says | source |
|---|---|---|
| Medea: Staged | 431 BCE (archon Pythodorus; third behind Euphorion and Sophocles) | Meccariello 2026, n. 6 (hypothesis); Norwood 1920 (`gr-601`) |
| Bacchae: Staged | c. 405 BCE (probably 405, City Dionysia; Euripides died 406 BCE; first prize) | Perris and Mac Góráin 2020; Norwood 1920 (`gr-602`) |
| Trojan Women: Staged | 415 BCE (City Dionysia; second prize behind Xenocles; Melos fell in winter 416/415 BCE) | Norwood 1920; Funke 2020 (`gr-603`) |
| Hippolytus: Staged | 428 BCE (first prize; the second version) | Norwood 1920; Bierl 2020 (`gr-604`) |
| Satyr play: Pratinas competes, in the Suda | 500 – 496 BCE (70th Olympiad; not a proven date for the first satyr play) | Suda pi 2230; Coo and Uhlig 2019 (`gr-605`) |
| Old Comedy | first contest for comic poets 486 BCE; oldest surviving play Acharnians, Lenaea 425 BCE; last surviving play of Aristophanes Wealth, 388 BCE | Scott; Heath 1990; Zagari 2018 (`gr-606`) |
| Aristophanes | born c. 450 – 444 BCE and died c. 386 BCE, both estimates; first play Banqueters 427 BCE; Acharnians 425, Knights 424, Clouds 423, Wasps 422, Peace 421, Birds 414, Lysistrata and Thesmophoriazusae 411, Frogs 405, Ecclesiazusae 390s, Wealth 388 BCE | Hall 2018; Nails and Monoson 2022; Heath 1990; Hunt 2024; Walin 2012 (`gr-607`) |
| Clouds (play) | first staged at the City Dionysia of 423 BCE; revised a few years later, year uncertain, and not staged again as far as is known | Hunt 2024; Heath 1990; Nails and Monoson 2022 (`gr-608`) |
| Lysistrata (play) | staged 411 BCE, probably at the Lenaea in late winter; a minority prefer the City Dionysia | Thonemann 2020; Hunt 2024 (`gr-609`) |
| Frogs (play) | staged at the Lenaea early in 405 BCE, first prize; staged again at an uncertain date | Agócs 2009; Lewis 2023; Schmitz 2023 (`gr-610`) |
| Birds (Aristophanes) | 414 BCE, City Dionysia, second prize | Rogers 1906; Dunbar 1996 (`gr-611`) |
| Theatre of Dionysus | wooden benches early 5th c. BCE or before; stone c. 350–320 BCE | Pöhlmann 2020; Papastamati-von Moock 2020 (`gr-612`) |
| Collapse of the benches | 70th Olympiad, 500–496 BCE | Suda pi 2230 (`gr-612`) |
| Theatre of Epidaurus | probably early 3rd century BCE; upper tier c. 170 BCE | Frederiksen 2000 (`gr-613`) |
| Skene | certain by 458 BCE (Oresteia); stone from c. 350 BCE | McNamara 2017; Paga 2026 (`gr-614`) |
| Thespis’ linen masks | 61st Olympiad, 536/5–533/2 BCE, by tradition | Suda theta 282 (`gr-615`) |
| Choregos: tripod prize | c. 508 BCE | Csapo 2016, 252 (`gr-616`) |
| Choregos: speaker's tragic chorus | 411/410 BCE, 3,000 drachmas | Lysias 21.1 (`gr-616`) |
| Monument of Lysicrates | 335/334 BCE | IG II³ 4, 460, Attic Inscriptions Online (`gr-616`) |
| Choregos: abolished | c. 316 BCE (one study); agonothesia first attested 307/306 BCE | Ackermann and Sarrazanas 2020 (`gr-616`) |
| Historiē | undated; 5th century BCE in Herodotus, 4th century BCE in Aristotle | Herodotus 1.1; Aristotle, Poetics 1451b (`gr-617`) |
| Ktēma es aei | undated; late 5th century BCE at the earliest, the year of writing unknown | Thucydides 1.22 (`gr-618`) |
| Xenophon: born | c. 430 – 425 BCE, a modern estimate (no age given) | Sanders 2025, 978 n. 14; Lee 2005 has c. 427 (`gr-619`) |
| Xenophon: march with Cyrus’ Greeks | 401 – 399 BCE | Lee 2005 (`gr-619`) |
| Xenophon: exile | in the 390s BCE, 399 or 394 on the usual views | Stanke, BMCR 2006.05.46; Lee 2005 (`gr-619`) |
| Xenophon: died | c. 355 BCE or later, year unknown; Diogenes Laertius 2.56 implies 360/359 BCE, too early for his work on revenues | Lee 2005; Flower 2017 (`gr-619`) |
| Hellenica: covers | 411 – 362 BCE | Xenophon, Hellenica 1.1.1, 7.5.27; Diodorus 13.42, 15.89 (`gr-620`) |
| Hellenica: 6.4.37 written | after 358 BCE (Tisiphonus ruling at Pherae) | Xenophon, Hellenica 6.4.37 with Brownson’s note (`gr-620`) |
| Anabasis (the march) | 401 – 399 BCE; Cunaxa autumn 401 (September in Lee, 19 November in Paradeisopoulos); Trapezus 400 BCE (February in Lee, 25 May in Paradeisopoulos): no month given flatly | Lee 2005; Paradeisopoulos 2014 (`gr-621`) |
| Anabasis (the book) | perhaps early 360s BCE, disputed | Lee 2005, 44–45 (`gr-621`) |
| Ten Thousand, numbers | 11,000 hoplites and about 2,000 peltasts at the first review; 8,600 at Cerasus | Xenophon, Anabasis 1.2.9, 5.3.3 (`gr-621`) |
| Sophists | active in Athens from about 450 BCE into the 4th century BCE | Notomi 2022; Taylor and Lee 2025 (`gr-622`) |
| Protagoras | c. 490 BCE – c. 420 BCE, estimates from Plato, Meno 91e and Protagoras 317c; no age given beyond Plato’s “about 70” | Bonazzi 2024 (`gr-623`) |
| Thurii, its laws | colony 444/443 BCE; Protagoras as lawgiver only in Heraclides (Diogenes Laertius 9.50), Charondas in Diodorus 12.11 | Taylor and Lee 2025; Stadter 1991 (`gr-623`) |
| Gorgias | born c. 485 – 483 BCE, died c. 380 – 375 BCE (estimates; 485–380 in Taylor and Lee, 483–375 in Higgins); 105 years in Pausanias 6.17.9, 108 and 109 in later writers | as named (`gr-624`) |
| Embassy of Leontini | 427 BCE | Diodorus 12.53; Bonazzi 2023 (`gr-624`) |
| Prodicus | born and died unknown; near contemporary of Socrates; named as teaching in Plato’s Apology, set in 399 BCE | Taylor and Lee 2025 (`gr-625`) |
| Antiphon born | c. 480 BCE, a rough guess from ‘the time of the Persian Wars’ | [Plutarch], Lives of the Ten Orators 832 (`gr-626`) |
| Antiphon planned the coup of the Four Hundred, tried and executed | 411 BCE | Thucydides 8.68; Phillips (`gr-626`) |
| Socrates born | 470 or 469 BCE, from the age of 70 at the trial | Plato, Apology 17d; Diogenes Laertius 2.44 (`gr-627`) |
| Socrates at Potidaea, Delium, Amphipolis | 432–429, 424, 422 BCE | SEP (`gr-627`) |
| Socrates executed | 399 BCE | SEP; Filonik (`gr-627`) |
| Elenchus | undatable; seen in Plato’s early dialogues | Woodruff, SEP (`gr-628`) |
| Trial and execution of Socrates | 399 BCE; the month is disputed | SEP; Hansen (`gr-629`) |
| Plato, Apology | set in 399 BCE; written after it, year unknown | SEP; de Laguna (`gr-630`) |

## Classical arts and thought, Hippocrates to the Charioteer (confirmed by B66–B68, `gr-631` – `gr-645`)

| event or person | the collection says | source |
|---|---|---|
| Memorabilia, written | after 399 BCE; parts perhaps after 371 BCE (3.5 fits the years after Leuctra) | Marchant, Loeb introduction (`gr-631`) |
| Hippocrates | 5th century BCE; birth 460 BCE only in a late life attributed to Soranus; death date unknown, ages 85–109 are traditions | King 2020; Adams 1886; Leith 2025 (`gr-632`) |
| Hippocratic Corpus | mostly second half of the 5th to first half of the 4th century BCE; gathered at Alexandria by the mid-3rd century BCE on the usual view | Jouanna 2012; Hanson (`gr-633`) |
| Hippocratic Oath | date unknown; first used by Scribonius Largus, 40s CE; papyrus P.Oxy. 2547, late 3rd or early 4th century CE | Tolsa 2019 (`gr-634`) |
| Humoral theory | first in On the Nature of Man, c. 450–400 BCE (usually later 5th century, mid-century on one recent view); made standard by Galen, 2nd century CE; faded in the 19th century CE | Jouanna 2012; Leith 2025; Bender (`gr-635`) |
| Incommensurability: discovered | date disputed, estimates c. 500 to c. 410 BCE | Panchenko 2017, 213 (`gr-636`) |
| Alleged foundations crisis | c. 450 to 350 BCE, a modern idea | Knorr 2001, 127 (`gr-636`) |
| Hippocrates of Chios: active | c. 450 – 400 BCE (second half of the 5th century) | Bulmer-Thomas, DSB; Høyrup 2020, 158 (`gr-637`) |
| Anaxagoras: Born | c. 500 BCE (Apollodorus: 70th Olympiad) | Diogenes Laertius 2.7 (`gr-638`) |
| Anaxagoras: Died | c. 428 BCE (Apollodorus: 88.1), Lampsacus | Diogenes Laertius 2.7 (`gr-638`) |
| Stone at Aegospotami | 460s BCE (466 in Sisko and Curd) | SEP, “Anaxagoras” (`gr-638`) |
| Trial of Anaxagoras | date disputed, c. 450 to 430 BCE; historicity doubted | SEP; Filonik 2013 (`gr-638`) |
| Democritus: Born | 460 – 457 BCE (Apollodorus) or 470/469 BCE (Thrasyllus) | Heath 1921, 176 (`gr-639`) |
| Democritus: Died | unknown; ancient ages of 90 to 109 years | Heath 1921, 176 (`gr-639`) |
| Leucippus: active | 5th century BCE, exact dates unknown | SEP, “Leucippus” (`gr-640`) |
| Atomism: first taught | 5th century BCE | SEP, “Ancient Atomism” (`gr-641`) |
| Atomism: revised by Epicurus at Athens | from 307/306 BCE | SEP, “Epicurus” (`gr-641`) |
| Classical Greek sculpture: period | c. 480 – 323 BCE, a modern convention | Greenland 2004 (review); Stewart 2008 (`gr-642`) |
| Temple of Zeus at Olympia: built | c. 470 – 456 BCE (Stewart: 457) | Perseus building record; Stewart 2008, part 2 (`gr-642`) |
| Severe style: usual dates | 480 – 450 BCE | Adornato 2019, 557 (`gr-643`) |
| Severe style: Tyrannicides | 477/476 BCE | Stewart 2008, part 3 (`gr-643`) |
| Temple of Zeus at Olympia: built | c. 470 – 456 BCE (Stewart: 457) | Perseus building record; Stewart 2008, part 2 (`gr-643`) |
| Kritios Boy: made | c. 485 – 470 BCE, disputed (Perseus c. 480; Cambridge 485 – 480; Stewart 475 – 470) | Perseus catalogue; Stewart 2008, part 1 (`gr-644`) |
| Kritios Boy: found | body 1865 – 1866, head 1888 | Stewart 2008, part 1, 408 (`gr-644`) |
| Charioteer of Delphi: made | 478 – 450 BCE, disputed (478/474 the museum; 470 – 466 Mille 2023; 460s Stewart 2008; 470 – 450 Adornato 2008) | as named (`gr-645`) |
| Charioteer of Delphi: found | 1896 | Museum of Classical Archaeology, Cambridge (`gr-645`) |

## Classical arts and the Corinthian War to Mantinea (confirmed by B68–B70, `gr-646` – `gr-675`)

| event or person | the collection says | source |
|---|---|---|
| Riace bronzes | made c. 470 – 430 BCE by style (A 470 – 450, B 440 – 430); radiocarbon 512–398 and 511–400 BCE; found 1972 | Quarta et al. 2012; Jones et al. 2016 (`gr-646`) |
| Myron | active mid-5th century BCE; statue of Timanthes, victor 456 BCE; son’s signed base 450–430 BCE? | Hyde 1921; AIO 1422 (`gr-647`) |
| Discobolus | made c. 460 – 450 BCE, estimate; Lancellotti copy found 1781, sold 1938, returned 1948; Townley and Vatican copies 1791 | Tamburro 2022; Hyde 1921; ARCAblog (`gr-648`) |
| Polykleitos | statues for Olympic victors of 452 BCE; listed by Pliny under Olympiad 90 (c. 420 BCE) | Hyde 1921; Pliny 34.19 (`gr-649`) |
| Doryphoros | made c. 450 – 440 BCE, estimate; Pompeii copy recognised 1863 | Edinburgh cast collection; Papini 2018 (`gr-650`) |
| Canon of Polykleitos, treatise | mid-5th century BCE, probably | Papini 2018 (`gr-651`) |
| Kritios Boy | c. 475 – 470 BCE, by one estimate | Stewart 2008, part 1 (`gr-652`) |
| Euthymides, active | c. 515 – 500 BCE | Kerameikos.org (`gr-653`) |
| Munich amphora 2307 | c. 510 BCE | Perseus (`gr-653`) |
| Red-figure invented | c. 530 – 520 BCE | Neils, Perseus (`gr-653`) |
| Euphronios as painter | c. 520 – 500 BCE | Rizzo 2013; Kerameikos.org (c. 520 – 505) (`gr-654`) |
| Euphronios as potter | c. 500 – 470 BCE | Rizzo 2013 (`gr-654`) |
| Sarpedon krater | c. 515 BCE | Trafficking Culture (`gr-654`) |
| Acropolis base of Euphronios | c. 475 BCE? | IG I³ 824 (`gr-654`) |
| White-ground lekythoi, many-coloured | from c. 470 BCE to the end of the 5th century BCE | Miller 2006 (review of Oakley) (`gr-655`) |
| Spartan hegemony | 404–371 BCE | Kulesza 2022; Diodorus 14.10 (`gr-656`) |
| Seizure of the Cadmea | 382 BCE; recovered winter 379/378 BCE | Kulesza 2022 (`gr-656`) |
| Mantinea surrendered to Sparta | 384 BCE | Kulesza 2022 (`gr-656`) |
| Corinthian War | 395–387 BCE | Attic Inscriptions Online; Kulesza 2022 (`gr-657`) |
| Battle of Haliartus, death of Lysander | 395 BCE | Xenophon, Hellenica 3.5 (`gr-657`) |
| Destruction of the Spartan regiment near Lechaeum | 390 BCE | Kulesza 2022 (`gr-657`) |
| King’s Peace | autumn 387 BCE; Thebes yields spring 386 BCE | Kulesza 2022 (`gr-657`) |
| Battle of Nemea | summer 394 BCE (June to late July in modern proposals) | Kulesza 2022; Fornis 2003 (`gr-658`) |
| Battle of Coronea | August 394 BCE, after the eclipse of 14 August | Xenophon, Hellenica 4.3.10; Fornis 2003 (`gr-659`) |
| Battle of Cnidus | August 394 BCE (often 14 August; the eclipse dates the news) | Matijašić 2026; Xenophon, Hellenica 4.3.10 (`gr-660`) |
| Conon returns to Athens | spring 393 BCE | Matijašić 2026 (`gr-660`) |
| Conon | escaped Aegospotami 405 BCE; given a Persian command c. 397 BCE; Cnidus 394 BCE; Athens, spring 393 BCE; arrested 392 BCE; death undated, probably on Cyprus | Xenophon, Hellenica 4.8; Matijašić 2026, 258–262; Rop 2019, 90 (`gr-661`) |
| King’s Peace | read out autumn 387 BCE; Thebes yields spring 386 BCE; “387/6” or “386” in modern books | Xenophon, Hellenica 5.1.30–35; Kulesza 2022, 270; Wilker 2012, 113 (`gr-662`) |
| Agesilaus II | king c. 400 BCE – winter 360/359 BCE; age 84 at death is Plutarch’s figure | Plutarch, Agesilaus 40; Unz 1986; Kulesza 2022, 285 (`gr-663`) |
| Agesilaus in Asia | 396 – 394 BCE; Sardis 395; Coronea 394 | Kulesza 2022, 262–266 (`gr-663`) |
| Battle of Sardis | spring 395 BCE; Persian dead about 600 (Hellenica Oxyrhynchia) or over 6,000 (Diodorus) | Xenophon, Hellenica 3.4.16–25; Diodorus 14.80; P.Oxy. 842; Rung 2013 (`gr-664`) |
| Seizure of the Cadmea | summer 382 BCE; garrison leaves winter 379/378 BCE; the fine of 100,000 drachmas is in Plutarch only | Xenophon, Hellenica 5.2.29, 5.4.1–14; Pechatnova 2023, 12, 16; Kulesza 2022, 273 (`gr-665`) |
| Liberation of Thebes | winter 379/378 BCE (December 379 in van Wijk and Riley); the citadel had been held since 382 BCE | Xenophon, Hellenica 5.4.1–14; Pechatnova 2021, 49; van Wijk 2024, 43–44 (`gr-666`) |
| Second Athenian League | 378/377–338 BCE; decree of Aristoteles in the seventh prytany of 378/377, about spring 377; Naxos 376; Social War about 357–355 | RO 22 (Attic Inscriptions Online); Cawkwell 1981; Sebők 2023, 69 (`gr-667`) |
| Epaminondas | birth year unknown; Leuctra 371; first invasion of the Peloponnese winter 370/369; first named by Xenophon under 366; died at Mantinea 362 BCE, no day given | Westlake 1975, 23–29; Bellshaw 2018; Diodorus 15.55, 15.66, 15.87–88 (`gr-668`) |
| Pelopidas | birth year unknown; returned winter 379/378; Tegyra 375; Leuctra 371; died at Cynoscephalae 364 BCE, after the eclipse of 13 July 364 | Furman 2017, 46–50, 246; Diodorus 15.80–81; Plutarch, Pelopidas 8–34 (`gr-669`) |
| Sacred Band of Thebes | formed about 379 (founding date inferred from the freeing of Thebes); Tegyra 375; Leuctra 371; destroyed 338 BCE | Plutarch, Pelopidas 17–19; Bellshaw 2018, 56–57; Papazarkadas 2022, 298, 312 (`gr-670`) |
| Battle of Leuctra | summer 371 BCE, no exact day | Kulesza 2022, 276–277; Plutarch, Agesilaus 28 gives only 5 Hecatombaeon (`gr-671`) |
| Theban hegemony | 371 – 362 BCE, a modern label | Cross 2017; Furman 2017 (`gr-672`) |
| Pelopidas at the Persian court | 367 BCE | Kulesza 2022, 283–284 (`gr-672`) |
| Liberation of Messenia | invasion winter 370/369 BCE; city begun early spring 369 BCE | Luraghi 2009; Kulesza 2022, 282 (`gr-673`) |
| Messene | first called Ithome; renamed c. 280 BCE | Müth 2014, 105 (`gr-673`) |
| Megalopolis | founded between 371 and 367 BCE: 371/370 Pausanias, 368/367 Diodorus | Pausanias 8.27.8; Diodorus 15.72; Hornblower 1990 (`gr-674`) |
| Second battle of Mantinea | early summer 362 BCE, end of the Athenian year 363/2, no exact day | AIO 811; Xenophon, Hellenica 7.5.14 (`gr-675`) |
| Arcadian league | split in 363 BCE | Boškov 2026; Nielsen 2015 (`gr-675`) |

## Fourth-century thinkers, orators and Macedon (confirmed by B71–B73, `gr-676` – `gr-700`)

| event or person | the collection says | source |
|---|---|---|
| Social War | 357 – 355 BCE (usual dates; Diodorus says 3 years once, 4 years elsewhere); Embata 356 BCE | Sebők 2023; Rutishauser 1998; Diodorus 16.7, 16.21–22 (`gr-676`) |
| Plato | born 428/427 (Eratosthenes’ reckoning) or 424/423 BCE (Nails); died 348/347 BCE; no age given | IEP; SEP “Socrates” (`gr-677`) |
| Plato in Sicily | first visit at about 40; second from c. 367; rescued by Archytas 361; back in Greece 360 BCE | Letter 7; SEP “Archytas” (`gr-677`) |
| Academy | founded in the 380s BCE (387 or 383, both estimates); last known head leaves 89/88 BCE; Sulla 86 BCE; Justinian’s ban of 529 CE is on a later school | IEP; SEP “Philo of Larissa”; Caruso 2012 (`gr-678`) |
| Plato, Republic | written c. 380 – 370 BCE (McAleer ‘around 380’, Sansone ‘the 370s’); set decades earlier, 429, 421 or 411 BCE all argued | Sansone; McAleer 2020; Verlinsky 2014 (`gr-679`) |
| Theory of Forms | no year given; the order of the dialogues is a modern estimate | Kraut; Silverman (`gr-680`) |
| Ladder of love | undatable; the party is set in 416 BCE | Finkelberg 2021 (`gr-681`) |
| Aristotle | born 384 BCE; with Alexander from about 343 BCE; school c. 335 BCE; left Athens 323 BCE; died 322 BCE | Shields, SEP; Diogenes Laertius 5.9–10 (Mesquita and Mota 2026) (`gr-682`) |
| Lyceum | school from c. 335 BCE; Aristotle leaves 323 BCE; Theophrastus dies c. 287 BCE; Sulla takes Athens 86 BCE; site found 1996 | Morison, IEP; Ierodiakonou, SEP; Plutarch, Sulla 12 (`gr-683`) |
| Politics | worked on c. 335 – 323 BCE; mentions the murder of Philip II, 336 BCE | Miller, SEP; Politics 5.1311b (`gr-684`) |
| Nicomachean Ethics | undatable; 4th century BCE | Kraut, SEP (`gr-685`) |
| History of Animals | 4th century BCE; tenth book disputed | Lennox and Leunissen, SEP; Leitao, BMCR 2024.06.13 (`gr-686`) |
| Diogenes of Sinope | born late 5th century BCE; died c. 323 BCE by tradition | Nagao 2026; Diogenes Laertius 6.79; Dudley 1937 (after 320 BCE) (`gr-687`) |
| Cynicism | 4th century BCE – 6th century CE; little heard after c. 200 BCE; Julian’s speech 362 CE | Piering, IEP; Dudley 1937; van den Berg 2019 (`gr-688`) |
| Isocrates | 436 – 338 BCE; school 390s BCE; Panegyricus 380 BCE; To Philip 346 BCE | Jebb 1876; [Plutarch] 836e–839d; Viidebaum 2021 (`gr-689`) |
| Attic orators | 5th – 4th century BCE; Antiphon died 411 BCE, Demosthenes died 322 BCE; list in general use 2nd century CE | de Jonge 2022 (`gr-690`) |
| Lysias | born 459/458 BCE by tradition, perhaps after 445 BCE; back in Athens 412/411; escape 404/403; citizenship vote 403 | Ps.-Plutarch; Verlinsky 2014 (`gr-691`) |
| Demosthenes (orator) | probably 384 – October 322 BCE (16 Pyanepsion); Crown trial 330; fined 324 or winter 324/323 | Pickard-Cambridge 1914; Plutarch, Demosthenes 28–30; Westwood 2016 (`gr-692`) |
| Alexander the Great: reign table | superseded Dec 2026: the dated rows of `gr-701` to `gr-747` in the section on the batch give each event with its source; born July 356, king from about October 336, Gaugamela 1 October 331, died 10 or 11 June 323 BCE | see those rows (`gr-701`) |
| Philippics | First 351, Second 344, Third 341 BCE | Pickard-Cambridge 1914; Watson 2016; Westwood 2024 (`gr-693`) |
| Aeschines | born c. 390 BCE; envoy 346; embassy trial 343; crown trial 330 BCE | Against Timarchus 49; Pickard-Cambridge 1914; Carawan 2019 (`gr-694`) |
| Philip II of Macedon | born 383 or 382; accession 359; Chaeronea 338; murdered c. October 336 BCE | Pickard-Cambridge 1914; Hammond 1992; Diodorus 16 (`gr-695`) |
| Macedonian phalanx | from 359 BCE, by Philip II (Diodorus 16.3); one view after 338 BCE | Diodorus; Markle 1978 (`gr-696`) |
| Battle of Pydna | 22 June 168 BCE | Johstono and Taylor 2022 (`gr-696`) |
| Sarissa | usually from Philip II’s reign (359–336 BCE); one view after 338 BCE | Hammond; Bellshaw; Markle 1978 (`gr-697`) |
| Third Sacred War | 356 – 346 BCE | Efstathiou 2017; Harris 1995 (`gr-698`) |
| Third Sacred War: battle of Neon | 354 BCE | Furman 2017 (`gr-698`) |
| Third Sacred War: Crocus Field | 352 BCE (353 BCE in Bowden 2003) | Harris 1995 (`gr-698`) |
| Battle of Chaeronea | August 338 BCE (perhaps 4 August, from Plutarch’s Metageitnion date) | Papazarkadas 2022; note to Diodorus 16.86 (`gr-699`) |
| League of Corinth | 337 BCE (oaths in spring); restored 336 BCE; ended 323 BCE | Worthington 2024; Wallace 2011 (`gr-700`) |

## Alexander the Great, accession to the last years (confirmed by B74–B78, `gr-701` – `gr-750`)

| event or person | the collection says | source |
|---|---|---|
| Alexander the Great: Birth | July 356 BCE | N. G. L. Hammond, “The Regnal Years of Philip and Alexander,” Greek, Roman, and… (`gr-701`) |
| Alexander the Great: Accession | c. October 336 BCE (age 20) | N. G. L. Hammond, “The Regnal Years of Philip and Alexander,” Greek, Roman, and… (`gr-701`) |
| Alexander the Great: Won Gaugamela | 1 October 331 BCE (age 25) | Arrian, The Anabasis of Alexander preface, 1.1, 1.11, 2.11, 2.24, 3.1–4, 3.16–21,… (`gr-701`) |
| Alexander the Great: Death | 10 or 11 June 323 BCE (age 32) | A. B. Bosworth, “Alexander the Great and the Creation of the Hellenistic Age,” in… (`gr-701`) |
| Olympias: Married Philip | 357 BCE | Elizabeth Carney, “Argead Women and Religion,” Karanos 5 (2022): 31–49,… (`gr-702`) |
| Olympias: Seized Macedon | 317 BCE, for her young grandson | Diodorus Siculus, Library of History 18.49, 19.11, 19.35–36 and 19.51, trans.… (`gr-702`) |
| Olympias: Death | 316 BCE, or 315 on another dating | Diodorus Siculus, Library of History 18.49, 19.11, 19.35–36 and 19.51, trans.… (`gr-702`) |
| assassination of Philip II: Date | c. October 336 BCE | N. G. L. Hammond, “The Regnal Years of Philip and Alexander,” Greek, Roman, and… (`gr-703`) |
| accession of Alexander: Date | c. October 336 BCE | Arrian, The Anabasis of Alexander 1.1 and 1.25, trans. E. J. Chinnock (London:… (`gr-704`) |
| accession of Alexander: Greek command | Given at Corinth, before the end of 336 BCE | Arrian, The Anabasis of Alexander 1.1 and 1.25, trans. E. J. Chinnock (London:… (`gr-704`) |
| destruction of Thebes: Date | c. September 335 BCE | Diodorus Siculus, Library of History 17.8–14 and 19.54, trans. C. Bradford Welles… (`gr-705`) |
| destruction of Thebes: Afterwards | Razed; rebuilding began about 315 BCE | Evan Pitt, “An Ill-defined Rule: Cassander’s Consolidation of Power,” Karanos 2… (`gr-705`) |
| Alexander's army: In Asia | 334 – 323 BCE | Diodorus Siculus, Library of History 17.17, trans. C. Bradford Welles, Loeb… (`gr-706`) |
| Companion cavalry: Crossed to Asia | 334 BCE, 1,800 horsemen by Diodorus | Robert Lock, “The Army of Alexander the Great” (PhD diss., University of Leeds,… (`gr-707`) |
| Companion cavalry: At Gaugamela | 331 BCE, on the right wing with the king | Arrian, The Anabasis of Alexander 1.12, 1.14, 3.11, 3.14, 3.16, 3.27 and 7.6,… (`gr-707`) |
| Companion cavalry: Command split | 330 BCE, between Hephaestion and Cleitus | Arrian, The Anabasis of Alexander 1.12, 1.14, 3.11, 3.14, 3.16, 3.27 and 7.6,… (`gr-707`) |
| pezhetairoi: Crossed to Asia | 334 BCE, probably in six regiments | Jacek Rzepka, “The Units of Alexander’s Army and the District Divisions of Late… (`gr-708`) |
| pezhetairoi: Enlarged | 331 BCE, probably to seven regiments | Jacek Rzepka, “The Units of Alexander’s Army and the District Divisions of Late… (`gr-708`) |
| Parmenion: Birth | c. 400 BCE, judging from his age in Curtius | Quintus Curtius, History of Alexander 7.2, trans. John C. Rolfe, Loeb Classical… (`gr-709`) |
| Parmenion: Sent to Asia | 336 BCE, by Philip II, with Attalus | Diodorus Siculus, Library of History 16.91, 17.5, 17.16, 17.19 and 17.54, trans. C.… (`gr-709`) |
| Parmenion: Took Damascus | 333 BCE, with the Persian king’s treasure | Arrian, The Anabasis of Alexander 1.13–14, 1.18, 2.8–11, 2.25, 3.9–11, 3.18–19 and… (`gr-709`) |
| Parmenion: Death | Autumn 330 BCE, killed on Alexander’s orders | Arrian, The Anabasis of Alexander 1.13–14, 1.18, 2.8–11, 2.25, 3.9–11, 3.18–19 and… (`gr-709`) |
| crossing of the Hellespont: Date | Spring 334 BCE | Arrian, The Anabasis of Alexander 1.11–12, trans. E. J. Chinnock (London: Hodder… (`gr-710`) |
| battle of the Granicus: Date | c. May 334 BCE | Arrian, The Anabasis of Alexander 1.11–17, trans. E. J. Chinnock (London: Hodder… (`gr-711`) |
| siege of Miletus: Date | Summer 334 BCE | Arrian, The Anabasis of Alexander 1.18–20, trans. E. J. Chinnock (London: Hodder… (`gr-712`) |
| siege of Miletus: Afterwards | Lost to the Persians again, until 332 BCE | Arrian, The Anabasis of Alexander 1.18–20, trans. E. J. Chinnock (London: Hodder… (`gr-712`) |
| siege of Halicarnassus: Date | Autumn 334 BCE | Arrian, The Anabasis of Alexander 1.20–23 and 2.5, trans. E. J. Chinnock (London:… (`gr-713`) |
| Gordian Knot: Undone | Spring 333 BCE, by Alexander | Brendan Burke, “Anatolian Origins of the Gordian Knot Legend,” Greek, Roman, and… (`gr-714`) |
| battle of Issus: Date | Autumn 333 BCE, about November | Arrian, The Anabasis of Alexander 2.6–14, trans. E. J. Chinnock (London: Hodder and… (`gr-715`) |
| Darius III: Birth | c. 380 BCE | Diodorus Siculus, Library of History 17.5, trans. C. Bradford Welles, Loeb… (`gr-716`) |
| Darius III: Became king | c. autumn 336 BCE, after the killing of Arses | Arrian, The Anabasis of Alexander 2.11, 2.14, 2.25, 3.21–22, trans. E. J. Chinnock… (`gr-716`) |
| Darius III: Lost Issus | November 333 BCE, his family captured | Arrian, The Anabasis of Alexander 2.11, 2.14, 2.25, 3.21–22, trans. E. J. Chinnock… (`gr-716`) |
| Darius III: Lost Gaugamela | 1 October 331 BCE | Arrian, The Anabasis of Alexander 2.11, 2.14, 2.25, 3.21–22, trans. E. J. Chinnock… (`gr-716`) |
| Darius III: Death | July 330 BCE (age about 50) | Arrian, The Anabasis of Alexander 2.11, 2.14, 2.25, 3.21–22, trans. E. J. Chinnock… (`gr-716`) |
| siege of Tyre: Date | c. January – July or August 332 BCE | Arrian, The Anabasis of Alexander 2.15–24, trans. E. J. Chinnock (London: Hodder… (`gr-717`) |
| siege of Tyre: Turning point | Spring 332 BCE, as Persia’s Phoenician ships change sides | Arrian, The Anabasis of Alexander 2.15–24, trans. E. J. Chinnock (London: Hodder… (`gr-717`) |
| siege of Gaza: Date | c. September – October or November 332 BCE | Diodorus Siculus, Library of History 17.48, trans. C. Bradford Welles, Loeb… (`gr-718`) |
| Memphis: Founded | c. 3100 BCE, by tradition, under King Menes | Herodotus, Histories 2.99, trans. A. D. Godley, Loeb Classical Library (Cambridge,… (`gr-719`) |
| Memphis: Persian rule | 526/525 – 404 BCE, and again from 343 BCE | Damien Agut-Labordère, “The Satrapies of the Persian Empire in Egypt,” in The… (`gr-719`) |
| Memphis: Alexander | Late 332 BCE, and again in early 331 BCE | Damien Agut-Labordère, “The Satrapies of the Persian Empire in Egypt,” in The… (`gr-719`) |
| founding of Alexandria: Planned | Winter 332/331 BCE, by Arrian’s order of events | Arrian, The Anabasis of Alexander 3.1–2, trans. E. J. Chinnock (London: Hodder and… (`gr-720`) |
| founding of Alexandria: Founded | 7 April 331 BCE, or 20/21 January, disputed | Arrian, The Anabasis of Alexander 3.1–2, trans. E. J. Chinnock (London: Hodder and… (`gr-720`) |
| oracle of Ammon: Temple built | 570 – 526 BCE, under King Amasis | Klaus Peter Kuhlmann, “The ‘Oasis Bypath’ or the Issue of Desert Trade in Pharaonic… (`gr-721`) |
| oracle of Ammon: Famous visit | early 331 BCE, by Alexander the Great | Diodorus Siculus, Library of History 17.49–51, trans. C. Bradford Welles, Loeb… (`gr-721`) |
| Battle of Gaugamela: Date | 1 October 331 BCE | Ernst Badian, “Gaugamela,” in Encyclopaedia Iranica, vol. 10, fasc. 3 (2000),… (`gr-722`) |
| surrender of Babylon: Agreed | 18 October 331 BCE, a promise read at Sippar | Ernst Badian, “Gaugamela,” in Encyclopaedia Iranica, vol. 10, fasc. 3 (2000),… (`gr-723`) |
| surrender of Babylon: City entered | late October 331 BCE, after the 21st | Ernst Badian, “Gaugamela,” in Encyclopaedia Iranica, vol. 10, fasc. 3 (2000),… (`gr-723`) |
| Susa: First settled | c. 4700 – 4350 BCE | Roger Matthews and Hassan Fazeli Nashli, The Archaeology of Iran from the… (`gr-724`) |
| Susa: Sacked | 646 BCE, by Ashurbanipal of Assyria | François Vallat, “Elam i. The History of Elam,” in Encyclopaedia Iranica, vol. 8,… (`gr-724`) |
| Susa: Surrendered | late 331 BCE, to Alexander | Roger Matthews and Hassan Fazeli Nashli, The Archaeology of Iran from the… (`gr-724`) |
| Persepolis: Founded | c. 520 – 515 BCE, by Darius I | Alireza Shapur Shahbazi, “Persepolis,” in Encyclopaedia Iranica, online edition… (`gr-725`) |
| Persepolis: Taken | about January 330 BCE, by Alexander | Christian San José Campos, “Alexander the Great in Persepolis,” Karanos 4 (2021):… (`gr-725`) |
| Persepolis: Palaces burnt | c. May 330 BCE, before Alexander moved on | Christian San José Campos, “Alexander the Great in Persepolis,” Karanos 4 (2021):… (`gr-725`) |
| burning of Persepolis: City taken | about January 330 BCE | Christian San José Campos, “Alexander the Great in Persepolis,” Karanos 4 (2021):… (`gr-726`) |
| burning of Persepolis: Burnt | c. May 330 BCE, a modern reckoning | Christian San José Campos, “Alexander the Great in Persepolis,” Karanos 4 (2021):… (`gr-726`) |
| death of Darius III: Killed | July 330 BCE | Arrian, The Anabasis of Alexander 3.21–22, trans. E. J. Chinnock (London: Hodder… (`gr-727`) |
| Bessus: Reigned | 330 – 329 BCE, as Artaxerxes V | Arrian, The Anabasis of Alexander 3.8, 3.21–30 and 4.7, trans. E. J. Chinnock… (`gr-728`) |
| Bessus: Captured | 329 BCE, given up by his own allies | Arrian, The Anabasis of Alexander 3.8, 3.21–30 and 4.7, trans. E. J. Chinnock… (`gr-728`) |
| Bessus: Death | 329 or 328 BCE, executed | Arrian, The Anabasis of Alexander 3.8, 3.21–30 and 4.7, trans. E. J. Chinnock… (`gr-728`) |
| Persian dress: Alexander | Wore parts of it from 330 BCE | Herodotus, Histories 7.61, trans. A. D. Godley, Loeb Classical Library (Cambridge,… (`gr-729`) |
| proskynesis: Alexander’s try | 327 BCE, now doubted by some | Herodotus, Histories 1.134 and 7.136, trans. A. D. Godley, Loeb Classical Library… (`gr-730`) |
| Philotas: Death | Autumn 330 BCE, by javelins or by stoning | Joan Hill, “Ancient and Modern Treatment of Alexander the Great” (Master’s thesis,… (`gr-731`) |
| murder of Parmenion: Date | Autumn 330 BCE | Arrian, The Anabasis of Alexander 3.26 and 6.27, trans. E. J. Chinnock (London:… (`gr-732`) |
| murder of Parmenion: Killers’ fate | 325 BCE, Cleander and Sitalces executed for misrule | Arrian, The Anabasis of Alexander 3.26 and 6.27, trans. E. J. Chinnock (London:… (`gr-732`) |
| Cleitus the Black: Promoted | 330 BCE, to share command of the Companion cavalry | Arrian, The Anabasis of Alexander 1.15, 3.27 and 4.8–9, trans. E. J. Chinnock… (`gr-733`) |
| Cleitus the Black: Death | Autumn 328 BCE, killed by Alexander | Quintus Curtius, History of Alexander 8.1–2, trans. John C. Rolfe, Loeb Classical… (`gr-733`) |
| Pages' Conspiracy: Date | 327 BCE, probably in spring | Lara O’Sullivan, “Court Intrigue and the Death of Callisthenes,” Greek, Roman, and… (`gr-734`) |
| Callisthenes: Birth | Date unknown, perhaps about 370 BCE | Marie Louise Chaumont, “Callisthenes,” Encyclopaedia Iranica IV, no. 7 (1990):… (`gr-735`) |
| Callisthenes: Went east | 334 BCE, to write the history of the campaign | Marie Louise Chaumont, “Callisthenes,” Encyclopaedia Iranica IV, no. 7 (1990):… (`gr-735`) |
| Callisthenes: Arrest | 327 BCE, after the Pages’ Conspiracy | Lara O’Sullivan, “Court Intrigue and the Death of Callisthenes,” Greek, Roman, and… (`gr-735`) |
| Callisthenes: Death | 327 BCE or soon after; how he died is disputed | Lara O’Sullivan, “Court Intrigue and the Death of Callisthenes,” Greek, Roman, and… (`gr-735`) |
| Sogdiana: Revolt | 329 – 327 BCE, against Alexander, led by Spitamenes | Arrian, The Anabasis of Alexander 3.25, 3.29–30, 4.1–6 and 4.16–21, trans. E. J.… (`gr-736`) |
| Roxana: Marriage | Spring 327 BCE, to Alexander the Great | Arrian, The Anabasis of Alexander 4.18–20, trans. E. J. Chinnock (London: Hodder… (`gr-737`) |
| Roxana: Son | Alexander IV, born in 323 BCE after his father’s death | Quintus Curtius, History of Alexander 8.4.21–30, trans. John C. Rolfe, Loeb… (`gr-737`) |
| Roxana: Prisoner | From c. 316 BCE, held by Cassander | Diodorus Siculus, Library of History 19.52 and 19.105, trans. Russel M. Geer,… (`gr-737`) |
| Roxana: Death | c. 311 – 309 BCE, disputed; often 310 BCE | Diodorus Siculus, Library of History 19.52 and 19.105, trans. Russel M. Geer,… (`gr-737`) |
| Indian campaign: Start | Late spring 327 BCE, when the army left Bactria | Arrian, The Anabasis of Alexander 4.22–30, 5.3–29 and 6.1–21, trans. E. J. Chinnock… (`gr-738`) |
| Indian campaign: Chief battle | The Hydaspes, against Porus, about May 326 BCE | Arrian, The Anabasis of Alexander 4.22–30, 5.3–29 and 6.1–21, trans. E. J. Chinnock… (`gr-738`) |
| Indian campaign: Turned back | Late summer 326 BCE, at the Hyphasis (Beas) | Arrian, The Anabasis of Alexander 4.22–30, 5.3–29 and 6.1–21, trans. E. J. Chinnock… (`gr-738`) |
| Indian campaign: End | 325 BCE, when Alexander left the Indus delta | Arrian, The Anabasis of Alexander 4.22–30, 5.3–29 and 6.1–21, trans. E. J. Chinnock… (`gr-738`) |
| Battle of the Hydaspes: Date | About May 326 BCE; the exact month is disputed | Waldemar Heckel, “Alexander the Great at the Hyphasis,” Karanos Supplement 2… (`gr-739`) |
| Porus: Battle | Hydaspes, about May 326 BCE; beaten by Alexander | Arrian, The Anabasis of Alexander 5.18–29, trans. E. J. Chinnock (London: Hodder… (`gr-740`) |
| Porus: Death | c. 318 – 317 BCE, murdered by Eudemus | Diodorus Siculus, Library of History 17.88, 18.39 and 19.14, trans. C. Bradford… (`gr-740`) |
| Hyphasis: Reached | Late summer 326 BCE | Waldemar Heckel, “Alexander the Great at the Hyphasis,” Karanos Supplement 2… (`gr-741`) |
| Gedrosia: Crossed | Autumn 325 BCE, in 60 days | Bruno Genito, “Eastern Iran in the Achaemenid Period,” in The Oxford Handbook of… (`gr-742`) |
| Nearchus: Led the fleet | Autumn 325 – early 324 BCE | Arrian, Indica 18–42, in Arrian, vol. 2, trans. E. Iliff Robson, Loeb Classical… (`gr-743`) |
| Nearchus: Honour | Crowned by Alexander at Susa, 324 BCE | Arrian, Indica 18–42, in Arrian, vol. 2, trans. E. Iliff Robson, Loeb Classical… (`gr-743`) |
| Susa weddings: Date | Spring 324 BCE | Arrian, The Anabasis of Alexander 7.4–6, trans. E. J. Chinnock (London: Hodder and… (`gr-744`) |
| mutiny at Opis: Date | Summer 324 BCE | Arrian, The Anabasis of Alexander 7.8–12, trans. E. J. Chinnock (London: Hodder and… (`gr-745`) |
| Hephaestion: Cavalry command | 330 BCE, shared with Cleitus | Arrian, The Anabasis of Alexander 1.12, 3.15, 3.27, 4.22, 6.28, 7.4–5, 7.14–15 and… (`gr-746`) |
| Hephaestion: Wedding at Susa | 324 BCE, to Drypetis, daughter of Darius III | Arrian, The Anabasis of Alexander 1.12, 3.15, 3.27, 4.22, 6.28, 7.4–5, 7.14–15 and… (`gr-746`) |
| Hephaestion: Death | Autumn 324 BCE, probably October | Arrian, The Anabasis of Alexander 1.12, 3.15, 3.27, 4.22, 6.28, 7.4–5, 7.14–15 and… (`gr-746`) |
| death of Alexander: Date | 10 or 11 June 323 BCE (age 32) | Wayne Horowitz, “The Juniper Garden of Babylon and the Funeral of Alexander the… (`gr-747`) |
| Alexandria Eschate: Founding | Summer or early autumn 329 BCE | Francesca Fariello, “Mesogeios Thalassa in the Reflection of Dizhonghai: Routes and… (`gr-748`) |
| Alexander historians: Lost books | c. 329 – 300 BCE, by the eyewitnesses | Joan Hill, “Ancient and Modern Treatment of Alexander the Great” (Master’s thesis,… (`gr-749`) |
| Hellenisation: Modern idea | J. G. Droysen’s, from 1833 | A. B. Bosworth, “Alexander the Great and the Creation of the Hellenistic Age,” in… (`gr-750`) |

## The Successors, the Partition of Babylon to the Spartan revolution (confirmed by B79 – B83, `gr-751` – `gr-800`)

| event or person | the collection says | source |
|---|---|---|
| Diadochi: Wars begin | After Alexander’s death, June 323 BCE | Diodorus Siculus, Library of History 18.1–4, 18.36 and 18.48, trans. Russel M.… (`gr-751`) |
| Diadochi: Regent murdered | Perdiccas, 321 or 320 BCE | Diodorus Siculus, Library of History 18.1–4, 18.36 and 18.48, trans. Russel M.… (`gr-751`) |
| Diadochi: First new king | Antigonus, 306 BCE | Erich S. Gruen, “The Coronation of the Diadochi,” Karanos 1 (2018): 109–119,… (`gr-751`) |
| Diadochi: Last battle | Corupedium, February 281 BCE | Justin, Epitome of the Philippic History of Pompeius Trogus 17.1–2, trans. J. S.… (`gr-751`) |
| Partition of Babylon: Date | Summer 323 BCE, after Alexander’s death in June | Diodorus Siculus, Library of History 18.2–4 and 18.16, trans. Russel M. Geer,… (`gr-752`) |
| Perdiccas: Made regent | Summer 323 BCE | Diodorus Siculus, Library of History 17.117, 18.2–4, 18.16 and 18.22–36, trans. C.… (`gr-753`) |
| Perdiccas: Death | Summer 321 or 320 BCE | Diodorus Siculus, Library of History 17.117, 18.2–4, 18.16 and 18.22–36, trans. C.… (`gr-753`) |
| Antipater: Birth | Perhaps 399 BCE; not securely known | “Antipater,” Suda On Line, alpha 2703,… (`gr-754`) |
| Antipater: Put in charge | 334 BCE, of Macedonia and Greece | Arrian, The Anabasis of Alexander 1.11, 7.12 and 7.27, trans. E. J. Chinnock… (`gr-754`) |
| Antipater: Beat Sparta | 331 or 330 BCE | Arrian, The Anabasis of Alexander 1.11, 7.12 and 7.27, trans. E. J. Chinnock… (`gr-754`) |
| Antipater: Royal guardian | 321 or 320 BCE | Diodorus Siculus, Library of History 17.62–63, 18.12–18, 18.39 and 18.48, trans. C.… (`gr-754`) |
| Antipater: Death | 319 BCE, of illness | Diodorus Siculus, Library of History 17.62–63, 18.12–18, 18.39 and 18.48, trans. C.… (`gr-754`) |
| Lamian War: War begins | 323 BCE, for about 1 year | Diodorus Siculus, Library of History 17.108 and 18.8–18, trans. C. Bradford Welles… (`gr-755`) |
| Lamian War: Last battle | c. 6 August 322 BCE | Diodorus Siculus, Library of History 17.108 and 18.8–18, trans. C. Bradford Welles… (`gr-755`) |
| battle of Crannon: Date | c. 6 August 322 BCE, or 7 Metageitnion | Steven Hughes, “After the Democracy: Athens under Phocion (322/1–319/8 B.C.)” (PhD… (`gr-756`) |
| Calauria: Site in use | c. 750 BCE – 100 CE, mainly as a sanctuary | Petra Pakkanen, “From Polis to Borders: Demarcation of Social and Ritual Space in… (`gr-757`) |
| Calauria: Demosthenes | Died here in October 322 BCE, by poison | Plutarch, Life of Demosthenes 29, trans. Bernadotte Perrin, Loeb Classical Library… (`gr-757`) |
| Eumenes of Cardia: Birth | c. 361 BCE, by Nepos’ count of his age | Cornelius Nepos, Lives of Eminent Commanders 18.1–13, trans. John Selby Watson… (`gr-758`) |
| Eumenes of Cardia: Satrapy | 323 BCE, Cappadocia and Paphlagonia | Plutarch, Life of Eumenes 1–3, trans. Bernadotte Perrin, Loeb Classical Library… (`gr-758`) |
| Eumenes of Cardia: Death | Early 316 BCE, or early 315 BCE | Diodorus Siculus, Library of History 18.29–62 and 19.12–44, trans. Russel M. Geer,… (`gr-758`) |
| Triparadisus: Date | 321 or 320 BCE, by rival chronologies | Edward M. Anson, “The Dating of Perdiccas’ Death and the Assembly at… (`gr-759`) |
| Cassander: Won Macedonia | c. 316 BCE, after starving out Olympias | Diodorus Siculus, Library of History 18.48–19.105 and 20.53–112, trans. Russel M.… (`gr-760`) |
| Cassander: Killed Roxana | c. 311 – 309 BCE, disputed; with Alexander IV | Diodorus Siculus, Library of History 18.48–19.105 and 20.53–112, trans. Russel M.… (`gr-760`) |
| Cassander: Became king | c. 305 BCE, after Antigonus did in 306 BCE | Ben Raynor, “Kassandros and Epeiros,” Karanos Supplement 1 (2024): 43–57,… (`gr-760`) |
| Cassander: Death | May 297 BCE, or 298 BCE by some | Pausanias, Description of Greece 9.7, trans. W. H. S. Jones and H. A. Ormerod, Loeb… (`gr-760`) |
| Antigonus Monophthalmus: Birth | c. 382 BCE, reckoned from his age at death | Thomas Caldwell Rose, “A Historical Commentary on Plutarch’s Life of Demetrius”… (`gr-761`) |
| Antigonus Monophthalmus: Satrap | Phrygia, from 333 BCE | Thomas Caldwell Rose, “A Historical Commentary on Plutarch’s Life of Demetrius”… (`gr-761`) |
| Antigonus Monophthalmus: Asia command | 321 or 320 BCE, by rival chronologies | Thomas Caldwell Rose, “A Historical Commentary on Plutarch’s Life of Demetrius”… (`gr-761`) |
| Antigonus Monophthalmus: King | 306 BCE, with his son Demetrius | Erich S. Gruen, “The Coronation of the Diadochi,” Karanos 1 (2018): 109–119,… (`gr-761`) |
| Antigonus Monophthalmus: Death | 301 BCE (age about 80) | Thomas Caldwell Rose, “A Historical Commentary on Plutarch’s Life of Demetrius”… (`gr-761`) |
| Demetrius Poliorcetes: Birth | 337 or 336 BCE | Thomas Caldwell Rose, “A Historical Commentary on Plutarch’s Life of Demetrius”… (`gr-762`) |
| Demetrius Poliorcetes: Freed Athens | June 307 BCE | Thomas Caldwell Rose, “A Historical Commentary on Plutarch’s Life of Demetrius”… (`gr-762`) |
| Demetrius Poliorcetes: Royal title | 306 BCE, with his father Antigonus | Diodorus Siculus, Library of History 20.45–53 and 20.91–99, trans. Russel M. Geer,… (`gr-762`) |
| Demetrius Poliorcetes: King of Macedon | Autumn 294 – 288 BCE | Thomas Caldwell Rose, “A Historical Commentary on Plutarch’s Life of Demetrius”… (`gr-762`) |
| Demetrius Poliorcetes: Death | 283 or 282 BCE, a captive in Syria | Thomas Caldwell Rose, “A Historical Commentary on Plutarch’s Life of Demetrius”… (`gr-762`) |
| siege of Rhodes: Date | Summer 305 – summer 304 BCE | Pat Wheatley and Charlotte Dunn, “The Great Siege of Rhodes,” in Demetrius the… (`gr-763`) |
| Colossus of Rhodes: Built | c. 292 – 280 BCE | Pliny the Elder, Natural History 34.18, trans. John Bostock and H. T. Riley… (`gr-764`) |
| Colossus of Rhodes: Fell | About 227 or 226 BCE, in an earthquake | Nathan Badoud, “The Kolossós of Rhodes,” in The Colossus of Rhodes: Archaeology of… (`gr-764`) |
| battle of Ipsus: Date | 301 BCE, probably in late summer | Thomas Caldwell Rose, “A Historical Commentary on Plutarch’s Life of Demetrius”… (`gr-765`) |
| Ptolemy I Soter: Birth | c. 367 BCE | Stefano G. Caneva, “Ptolemy I: Politics, Religion and the Transition to Hellenistic… (`gr-766`) |
| Ptolemy I Soter: Took Egypt | 323 BCE, as satrap after Alexander’s death | Stefano G. Caneva, “Ptolemy I: Politics, Religion and the Transition to Hellenistic… (`gr-766`) |
| Ptolemy I Soter: King | 305 or 304 BCE; 306 BCE in Greek writers | Diodorus Siculus, Library of History 18.14, 18.28, 18.33–36 and 20.53, trans.… (`gr-766`) |
| Ptolemy I Soter: Death | 283 or 282 BCE | Brian Muhs, “The Ptolemaic Period (332–30 BCE),” in The Ancient Egyptian Economy:… (`gr-766`) |
| Ptolemaic Egypt: Ptolemaic rule | 323 – 30 BCE | Brian Muhs, “The Ptolemaic Period (332–30 BCE),” in The Ancient Egyptian Economy:… (`gr-767`) |
| Ptolemaic Egypt: Raphia | 217 BCE, won with 20,000 Egyptian troops | Polybius, The Histories 5.34, 5.65, 5.107 and 29.27, trans. Evelyn S. Shuckburgh… (`gr-767`) |
| Ptolemaic Egypt: Last ruler | Cleopatra VII, died 30 BCE | Brian Muhs, “The Ptolemaic Period (332–30 BCE),” in The Ancient Egyptian Economy:… (`gr-767`) |
| Seleucus I Nicator: Birth | c. 358 – 354 BCE | Appian, The Syrian Wars 53–64, in The Foreign Wars, trans. Horace White (New York:… (`gr-768`) |
| Seleucus I Nicator: Retook Babylon | 312 or spring 311 BCE; in control by May 311 | Boris Chrubasik and Kathryn Stevens, “The Seleucid Era and Early Hellenistic… (`gr-768`) |
| Seleucus I Nicator: King | c. 305 BCE | Boris Chrubasik and Kathryn Stevens, “The Seleucid Era and Early Hellenistic… (`gr-768`) |
| Seleucus I Nicator: Ipsus | 301 BCE, won northern Syria | Bram Fauconnier, “Ex Occidente Imperium: Alexander the Great and the Rise of the… (`gr-768`) |
| Seleucus I Nicator: Death | c. September 281 BCE | Appian, The Syrian Wars 53–64, in The Foreign Wars, trans. Horace White (New York:… (`gr-768`) |
| Seleucid Empire: Founded | 312 or 311 BCE, by its own calendar | Boris Chrubasik and Kathryn Stevens, “The Seleucid Era and Early Hellenistic… (`gr-769`) |
| Seleucid Empire: Chief cities | Seleucia, and Antioch from about 300 BCE | Rolf Strootman, “Seleucid Empire,” Encyclopaedia Iranica, published 16 April 2015,… (`gr-769`) |
| Seleucid Empire: Great losses | Asia Minor after 190, Babylonia in 141 BCE | Rolf Strootman, “Seleucid Empire,” Encyclopaedia Iranica, published 16 April 2015,… (`gr-769`) |
| Seleucid Empire: End | 64 or 63 BCE, by Pompey of Rome | Appian, The Syrian Wars 48–70, in The Foreign Wars, trans. Horace White (New York:… (`gr-769`) |
| Antigonid dynasty: Royal title | 306 BCE, for Antigonus and Demetrius | Erich S. Gruen, “The Coronation of the Diadochi,” Karanos 1 (2018): 109–119,… (`gr-770`) |
| Antigonid dynasty: Won Macedonia | 294 BCE, lost in 288 BCE | Benjamin Raynor, “King, Cities, and Elites in Macedonia c. 360–168 BC” (DPhil… (`gr-770`) |
| Antigonid dynasty: Long rule | From 277 or 276 BCE, under Gonatas | D. Graham J. Shipley, “Warfare and Control (II),” in The Early Hellenistic… (`gr-770`) |
| Antigonid dynasty: End | 168 BCE, defeat of Perseus at Pydna | Plutarch, Life of Aemilius Paulus 8, trans. Bernadotte Perrin, Loeb Classical… (`gr-770`) |
| Lysimachus: Birth | c. 361 – 351 BCE, year disputed | Helen S. Lund, “Bridging the Hellespont: The Successor Lysimachus – a Study in… (`gr-771`) |
| Lysimachus: Thrace | 323 BCE, as governor | Branko F. van Oppen de Ruiter, “The Agathocles Affair or, The Fall of the House of… (`gr-771`) |
| Lysimachus: King | c. 305 BCE | Branko F. van Oppen de Ruiter, “The Agathocles Affair or, The Fall of the House of… (`gr-771`) |
| Lysimachus: Macedonia | shared 288 or 287 BCE; all in 285 BCE | Branko F. van Oppen de Ruiter, “The Agathocles Affair or, The Fall of the House of… (`gr-771`) |
| Lysimachus: Death | February 281 BCE (age 74 by Justin) | Justin, Epitome of the Philippic History of Pompeius Trogus 17.1–2, trans. J. S.… (`gr-771`) |
| battle of Corupedium: Date | February 281 BCE, probably | Nemanja Vujčić, “The Army of Lysimachus after Corupedium,” Živa Antika 69 (2019):… (`gr-772`) |
| Hellenistic kingship: Began | 306 BCE | Erich S. Gruen, “The Coronation of the Diadochi,” Karanos 1 (2018): 109–119,… (`gr-773`) |
| Hellenistic kingship: Ended | 30 BCE | Erich S. Gruen, “The Coronation of the Diadochi,” Karanos 1 (2018): 109–119,… (`gr-773`) |
| ruler cult: Forerunner | 404 BCE | Stefano G. Caneva, “Ptolemy I: Politics, Religion and the Transition to Hellenistic… (`gr-774`) |
| ruler cult: At Athens | 307/306 BCE | Franca Landucci, “The Antigonids and the Ruler Cult: Global and Local… (`gr-774`) |
| ruler cult: In Egypt | 272/271 BCE | Stefano G. Caneva, “Ptolemy I: Politics, Religion and the Transition to Hellenistic… (`gr-774`) |
| basilissa: First known | c. 306 BCE | Branko F. van Oppen de Ruiter, “Amastris: The First Hellenistic Queen,” Historia… (`gr-775`) |
| basilissa: First coins | c. 295 – 285 BCE | Branko F. van Oppen de Ruiter, “Amastris: The First Hellenistic Queen,” Historia… (`gr-775`) |
| Arsinoe II: Birth | c. 316 BCE, a modern estimate | Jens Bartels, review of Arsinoë of Egypt and Macedon: A Royal Life, by Elizabeth… (`gr-776`) |
| Arsinoe II: First marriage | c. 300/299 BCE, to Lysimachus of Thrace | Branko F. van Oppen de Ruiter, “The Agathocles Affair, or The Fall of the House of… (`gr-776`) |
| Arsinoe II: Second marriage | c. 281/280 BCE, to Ptolemy Ceraunus | Branko F. van Oppen de Ruiter, “The Agathocles Affair, or The Fall of the House of… (`gr-776`) |
| Arsinoe II: Third marriage | by about 275 BCE, to her brother Ptolemy II | Branko F. van Oppen de Ruiter, “The Agathocles Affair, or The Fall of the House of… (`gr-776`) |
| Arsinoe II: Death | July 270 BCE or 268 BCE, disputed | Adalberto Magnelli and Giulia Senesi, “On a Spring Full Moon, Observations on the… (`gr-776`) |
| Berenice II: Birth | c. 267/266 BCE, daughter of Magas of Cyrene | Iiro Laukola, “Macedonian Kings, Egyptian Pharaohs: The Ptolemaic Family in the… (`gr-777`) |
| Berenice II: Became queen | 246 BCE, as the wife of Ptolemy III of Egypt | Iiro Laukola, “Macedonian Kings, Egyptian Pharaohs: The Ptolemaic Family in the… (`gr-777`) |
| Berenice II: Lock of hair | offered probably in autumn 245 BCE | Iiro Laukola, “Macedonian Kings, Egyptian Pharaohs: The Ptolemaic Family in the… (`gr-777`) |
| Berenice II: Death | 221 BCE, murdered in the reign of her son | Polybius, Histories 15.25, trans. Evelyn S. Shuckburgh (London: Macmillan, 1889),… (`gr-777`) |
| dioiketes: Best known | Apollonius, in office c. 261 – 246 BCE | Christelle Fischer-Bovet, “Ptolemaic Imperialism in Southern Anatolia: Caria,… (`gr-778`) |
| Seleucid colonisation: Great wave | after his victory at Ipsus in 301 BCE | Rolf Strootman, “Seleucid Empire,” Encyclopaedia Iranica, published 16 April 2015,… (`gr-779`) |
| Antioch: Founding | 300 BCE | Thomas Caldwell Rose, “A Historical Commentary on Plutarch’s Life of Demetrius”… (`gr-780`) |
| Antioch: Capital | of the Seleucid empire by c. 150 BCE | Boris Chrubasik, “Power, Agents and Traders in the Late Seleucid Empire (ca. 125–64… (`gr-780`) |
| Antioch: Roman rule | from 64 BCE, as capital of Syria | Marie Louise Chaumont, “Antioch (1),” Encyclopaedia Iranica 2, no. 2 (1986):… (`gr-780`) |
| Seleucia on the Tigris: Founding | c. 311 – 300 BCE, exact year unknown | Raphaël Weyland, “La cité de Séleucie-sur-le-Tigre aux époques séleucide et… (`gr-781`) |
| Seleucia on the Tigris: Parthian rule | from summer 141 BCE | Jennifer Rose Hicks, “Hollow Archives: Bullae as a Source for Understanding… (`gr-781`) |
| Seleucia on the Tigris: Roman sack | 165 CE, by troops of Avidius Cassius | Raphaël Weyland, “La cité de Séleucie-sur-le-Tigre aux époques séleucide et… (`gr-781`) |
| Ai Khanoum: Founding | 281 – 261 BCE, probably, under Antiochus I | Laurianne Martinez-Sève, “Ai Khanoum and Greek Domination in Central Asia,”… (`gr-782`) |
| Ai Khanoum: Rebuilt | c. 170 – 145 BCE, under Eucratides | Laurianne Martinez-Sève, “Ai Khanoum and Greek Domination in Central Asia,”… (`gr-782`) |
| Ai Khanoum: Greek rule ends | c. 145 BCE, after an attack | Laurianne Martinez-Sève, “Ai Khanoum and Greek Domination in Central Asia,”… (`gr-782`) |
| Greco-Bactrian Kingdom: Broke away | c. 250 – 235 BCE, the exact year is disputed | Laurianne Martinez-Sève, “Ai Khanoum and Greek Domination in Central Asia,”… (`gr-783`) |
| Greco-Bactrian Kingdom: Siege of Bactra | c. 208 – 206 BCE, ended by a treaty | Polybius, Histories 11.34, trans. Evelyn S. Shuckburgh (London: Macmillan, 1889),… (`gr-783`) |
| Greco-Bactrian Kingdom: Fell to nomads | c. 145 – 130 BCE | Strabo, Geography 11.8.2, trans. H. C. Hamilton and W. Falconer (London: George… (`gr-783`) |
| Indo-Greek Kingdom: First conquests | c. 190 – 180 BCE, under Demetrius I | Laurianne Martinez-Sève, “Ai Khanoum and Greek Domination in Central Asia,”… (`gr-784`) |
| Indo-Greek Kingdom: Greatest king | Menander, c. 165 – 130 BCE | Osmund Bopearachchi, “Indo-Greek Dynasty,” Encyclopaedia Iranica, vol. 13, fasc. 1… (`gr-784`) |
| Indo-Greek Kingdom: Last Greek king | until c. 10 CE, on one reckoning | Osmund Bopearachchi, “Indo-Greek Dynasty,” Encyclopaedia Iranica, vol. 13, fasc. 1… (`gr-784`) |
| Menander I: Reign | 165 – 130 BCE, or 140 – 115 BCE | Osmund Bopearachchi, “Indo-Greek Dynasty,” Encyclopaedia Iranica, vol. 13, fasc. 1… (`gr-785`) |
| Menander I: Regained lands | after c. 145 BCE, when Eucratides died | Omar Coloru et al., “The Indo-Greek Fortified City of Barikot (Swat): The Beginning… (`gr-785`) |
| Menander I: Death | c. 130 BCE by the usual dating, in camp | Osmund Bopearachchi, “Indo-Greek Dynasty,” Encyclopaedia Iranica, vol. 13, fasc. 1… (`gr-785`) |
| Milindapanha: Oldest part | c. 100 BCE – 200 CE, by one estimate | T. W. Rhys Davids, trans., The Questions of King Milinda, Part I, Sacred Books of… (`gr-786`) |
| Milindapanha: In Chinese | 317 – 420 CE, or perhaps earlier | Bryan De Notariis, “The Buddhist Text Known in Pāli as Milindapañha and in Chinese… (`gr-786`) |
| Milindapanha: Quoted | c. 430 CE, by the scholar Buddhaghosa | T. W. Rhys Davids, trans., The Questions of King Milinda, Part I, Sacred Books of… (`gr-786`) |
| Gallic invasion of Greece: Invasion | 280 – 279 BCE | Rolf Strootman, “Kings against Celts: Deliverance from Barbarians as a Theme in… (`gr-787`) |
| Gallic invasion of Greece: First victim | King Ptolemy Ceraunus, probably early 279 BCE | Rolf Strootman, “Kings against Celts: Deliverance from Barbarians as a Theme in… (`gr-787`) |
| Gallic invasion of Greece: Turning point | Delphi, winter 279/278 BCE; Brennus beaten | Rolf Strootman, “Kings against Celts: Deliverance from Barbarians as a Theme in… (`gr-787`) |
| Gallic invasion of Greece: Aftermath | other bands crossed to Asia, 278 BCE | Pausanias, Description of Greece 10.19–23, trans. W. H. S. Jones and H. A. Ormerod,… (`gr-787`) |
| Galatians: Crossed to Asia | 278 BCE, with help from Nicomedes of Bithynia | Livy, History of Rome 38.16 and 38.27, trans. Evan T. Sage, Loeb Classical Library… (`gr-788`) |
| Galatians: Beaten by Rome | autumn 189 BCE, by Manlius Vulso | Livy, History of Rome 38.16 and 38.27, trans. Evan T. Sage, Loeb Classical Library… (`gr-788`) |
| Galatians: Roman province | 25 BCE, after King Amyntas died | Strabo, Geography 12.5.1, trans. H. C. Hamilton and W. Falconer (London: George… (`gr-788`) |
| Attalid dynasty: Founded | 282 BCE, by Philetaerus at Pergamon | Strabo, Geography 13.4.1–2, trans. H. C. Hamilton and W. Falconer (London: George… (`gr-789`) |
| Attalid dynasty: First king | Attalus I, who ruled 241 – 197 BCE | Strabo, Geography 13.4.1–2, trans. H. C. Hamilton and W. Falconer (London: George… (`gr-789`) |
| Attalid dynasty: Peace of Apamea | 188 BCE, Rome enlarges the kingdom | Livy, History of Rome 38.16 and 38.39, trans. Evan T. Sage, Loeb Classical Library… (`gr-789`) |
| Attalid dynasty: Left to Rome | 133 BCE, by the will of Attalus III | Strabo, Geography 13.4.1–2, trans. H. C. Hamilton and W. Falconer (London: George… (`gr-789`) |
| Pergamon Altar: Built | c. 175 – 150 BCE, exact years disputed | Andreas Scholl, “The Pergamon Altar: Architecture, Sculpture, and Meaning,” in… (`gr-790`) |
| Pergamon Altar: Excavated | 1878 – 1886, led on site by Carl Humann | Andreas Scholl, “The Pergamon Altar: Architecture, Sculpture, and Meaning,” in… (`gr-790`) |
| Library of Pergamon: Founder | Eumenes II, by Strabo; king from 197 BCE | Strabo, Geography 13.1.54 and 13.4.2, trans. H. C. Hamilton and W. Falconer… (`gr-791`) |
| Antiochus III: Birth | c. 242 BCE, by the age Polybius gives him | Polybius, The Histories 5.40–54, 5.79–87, 11.34, 20.8 and 21.17, trans. Evelyn S.… (`gr-792`) |
| Antiochus III: Accession | 223 or 222 BCE, after his brother’s murder | Polybius, The Histories 5.40–54, 5.79–87, 11.34, 20.8 and 21.17, trans. Evelyn S.… (`gr-792`) |
| Antiochus III: Lost at Raphia | 217 BCE, to Ptolemy IV of Egypt | Polybius, The Histories 5.40–54, 5.79–87, 11.34, 20.8 and 21.17, trans. Evelyn S.… (`gr-792`) |
| Antiochus III: Eastern march | 212 – 205 BCE, to Bactria and India | André Heller, “„Es war ein König Antiochos der Große“ – Überlegungen zur Korrektur… (`gr-792`) |
| Antiochus III: Beaten by Rome | 190 or 189 BCE | André Heller, “„Es war ein König Antiochos der Große“ – Überlegungen zur Korrektur… (`gr-792`) |
| Antiochus III: Death | 3 July 187 BCE | André Heller, “„Es war ein König Antiochos der Große“ – Überlegungen zur Korrektur… (`gr-792`) |
| Syrian Wars: Fought | 274 – 168 BCE, six wars by the usual count | Athanasia Sofou, “Syrian Wars,” trans. Georgios Velentzas, Encyclopaedia of the… (`gr-793`) |
| Syrian Wars: Fifth War | 202 – 198 BCE, Egypt lost Coele-Syria | Athanasia Sofou, “Syrian Wars,” trans. Georgios Velentzas, Encyclopaedia of the… (`gr-793`) |
| Syrian Wars: Sixth War | 170 – 168 BCE, ended by order of Rome | Athanasia Sofou, “Syrian Wars,” trans. Georgios Velentzas, Encyclopaedia of the… (`gr-793`) |
| battle of Raphia: Date | 22 June 217 BCE | Polybius, The Histories 5.65, 5.79–87 and 5.107, trans. Evelyn S. Shuckburgh… (`gr-794`) |
| Aetolian League: Saved Delphi | winter 279/278 BCE, against the Gauls | Craige Champion, review of The Politics of Plunder: Aitolians and Their Koinon in… (`gr-795`) |
| Aetolian League: Social War | 220 – 217 BCE, against Philip V | Craige Champion, review of The Politics of Plunder: Aitolians and Their Koinon in… (`gr-795`) |
| Aetolian League: Allied to Rome | 212/211 BCE, against Philip V | Álvaro M. Moreno Leoni, “The Failure of the Aetolian Deditio as a Didactic Cultural… (`gr-795`) |
| Aetolian League: Peace with Rome | 189 BCE, end of a free foreign policy | Álvaro M. Moreno Leoni, “The Failure of the Aetolian Deditio as a Didactic Cultural… (`gr-795`) |
| Achaean League: Re-formed | 281/280 BCE, by a few small towns | Polybius, Histories 2.41–43, trans. Evelyn S. Shuckburgh (London: Macmillan, 1889),… (`gr-796`) |
| Achaean League: Sicyon joined | 251 BCE, first member not from Achaea | Elke Close, “Megalopolis and the Achaian Koinon: Local Identity and the Federal… (`gr-796`) |
| Achaean League: Corinth freed | 243 BCE, a Macedonian garrison expelled | Tomasz Grabowski, “The Ptolemies versus the Achaean and Aetolian Leagues in the… (`gr-796`) |
| Achaean League: Defeat | 146 BCE, by Rome | Elke Close, “Megalopolis and the Achaian Koinon: Local Identity and the Federal… (`gr-796`) |
| Aratus of Sicyon: Birth | c. 271 BCE | D. Graham J. Shipley, “Warfare and Control,” in The Early Hellenistic Peloponnese:… (`gr-797`) |
| Aratus of Sicyon: Freed Sicyon | 251 BCE, from the tyrant Nicocles | Plutarch, Life of Aratus 2–14, trans. Bernadotte Perrin, Loeb Classical Library… (`gr-797`) |
| Aratus of Sicyon: General | from 245 BCE, every second year, 17 times | D. Graham J. Shipley, “Warfare and Control,” in The Early Hellenistic Peloponnese:… (`gr-797`) |
| Aratus of Sicyon: Corinth taken | 243 BCE, by a night attack | D. Graham J. Shipley, “Warfare and Control,” in The Early Hellenistic Peloponnese:… (`gr-797`) |
| Aratus of Sicyon: Death | 213 BCE (age c. 58) | Polybius, Histories 8.14, trans. Evelyn S. Shuckburgh (London: Macmillan, 1889),… (`gr-797`) |
| Cleomenes III: Reigned | 235 – 222 BCE | D. Graham J. Shipley, “Warfare and Control,” in The Early Hellenistic Peloponnese:… (`gr-798`) |
| Cleomenes III: Seized power | 227 BCE, four of five ephors killed | Plutarch, Life of Cleomenes 1–23, trans. Bernadotte Perrin, Loeb Classical Library… (`gr-798`) |
| Cleomenes III: Sellasia | summer 222 BCE, lost to Macedon | D. Graham J. Shipley, “Warfare and Control,” in The Early Hellenistic Peloponnese:… (`gr-798`) |
| Cleomenes III: Death | 219 BCE, by his own hand | Plutarch, Life of Cleomenes 28–38, trans. Bernadotte Perrin, Loeb Classical Library… (`gr-798`) |
| Agis IV: Reigned | c. 244 – 241 BCE | Plutarch, Life of Agis 3–15, trans. Bernadotte Perrin, Loeb Classical Library… (`gr-799`) |
| Agis IV: First bill | 243/242 BCE, rejected by the council | Plutarch, Life of Agis 3–15, trans. Bernadotte Perrin, Loeb Classical Library… (`gr-799`) |
| Agis IV: Death | 241 BCE, executed by the ephors | Plutarch, Life of Agis 16–21, trans. Bernadotte Perrin, Loeb Classical Library… (`gr-799`) |
| torsion catapult: Invented | c. 350 BCE, by whom is unknown | Thierry Lucas, “Early Greek Catapults and ‘First-Generation Artillery Towers’,”… (`gr-800`) |
| torsion catapult: First record | 330/329 BCE, in a list of naval stores | Thierry Lucas, “Early Greek Catapults and ‘First-Generation Artillery Towers’,”… (`gr-800`) |

## Alexandria and Hellenistic science (confirmed by B84 – B88, `gr-801` – `gr-845`)

| event or person | the collection says | source |
|---|---|---|
| Pyrrhonism: Named after | Pyrrho of Elis, c. 365 – 275 BCE | Richard Stoneman, “Early Buddhism and the Greeks,” Karanos 7 (2024): 25–31 (`gr-844`) |
| Pyrrhonism: Taken up by | Aenesidemus, 1st century BCE | Richard Bett, “Pyrrho,” in The Stanford Encyclopedia of Philosophy, first published 5… (`gr-844`) |
| Pyrrhonism: Fullest account | Sextus Empiricus, 2nd or 3rd century CE | Benjamin Morison, “Sextus Empiricus,” in The Stanford Encyclopedia of Philosophy, first… (`gr-844`) |
| Pytheas: Voyage | probably c. 325 BCE | Cameron McPhail, “Reconstructing Eratosthenes’ Map of the World: A Study in Source… (`gr-837`) |
| Pytheas: Lost book | On the Ocean, written before 300 BCE | Cameron McPhail, “Reconstructing Eratosthenes’ Map of the World: A Study in Source… (`gr-837`) |
| oikoumene: Strabo’s size | 70,000 by under 30,000 stadia | Strabo, Geography 1.4.2–7, 2.5.6–14, trans. H. C. Hamilton and W. Falconer (London:… (`gr-836`) |
| human dissection: Practised | c. 300 – 250 BCE, Alexandria | Heinrich von Staden, “The Discovery of the Body: Human Dissection and Its Cultural… (`gr-834`) |
| human dissection: Revived | 1315 CE, Bologna | Sanjib Kumar Ghosh, “Human Cadaveric Dissection: A Historical Account from Ancient… (`gr-834`) |
| Erasistratus: Lived | c. 305 – 250 BCE | Ryan C. Fowler, “On the Heart of the Hippocratic Corpus: Its Meaning, Context and… (`gr-833`) |
| Herophilus: Lived | c. 330 – 260 BCE | Ryan C. Fowler, “On the Heart of the Hippocratic Corpus: Its Meaning, Context and… (`gr-832`) |
| Philo of Byzantium: Active | c. 250 – 200 BCE, probably | Elena Santagati, “Governing the Emergency: Political Organisation and Social Cohesion in… (`gr-831`) |
| Ctesibius: Active | c. 270 BCE, under Ptolemy II | Francesco Grillo, “Hero of Alexandria’s Automata: A Critical Edition and Translation,… (`gr-830`) |
| heliocentrism: Proposed | Before 232 BCE, by Aristarchus of Samos | Joshua David McDermott, “Disturbing the Hearth: Aristarchus’ Heliocentric Universe as… (`gr-827`) |
| heliocentrism: Upheld | c. 150 BCE, by Seleucus of Seleucia | William H. Stahl, “Aristarchus of Samos,” Complete Dictionary of Scientific Biography… (`gr-827`) |
| heliocentrism: Revived | 1543 CE, by Copernicus | Sheila Rabin, “Nicolaus Copernicus,” Stanford Encyclopedia of Philosophy, accessed 24… (`gr-827`) |
| Earth's circumference: Measured by | Eratosthenes, c. 276 – 195 BCE | D. R. Dicks, “Eratosthenes,” in Complete Dictionary of Scientific Biography (Detroit:… (`gr-825`) |
| Earth's circumference: His result | Eratosthenes made it 250,000 or 252,000 stades | D. R. Dicks, “Eratosthenes,” in Complete Dictionary of Scientific Biography (Detroit:… (`gr-825`) |
| Earth's circumference: True figure | About 40,000 km, just under 25,000 miles | D. R. Dicks, “Eratosthenes,” in Complete Dictionary of Scientific Biography (Detroit:… (`gr-825`) |
| Eratosthenes: Birth | c. 276 – 273 BCE, though some put it earlier, Cyrene, in what is now Libya | “Eratosthenes,” Suda epsilon 2898, in Suda On Line: Byzantine Lexicography (`gr-824`) |
| Eratosthenes: Death | c. 195 – 194 BCE (aged 80 in the Suda), Alexandria, Egypt | “Eratosthenes,” Suda epsilon 2898, in Suda On Line: Byzantine Lexicography (`gr-824`) |
| Apollonius of Perga: Birth | said to be 246 – 221 BCE, Perga, southern Asia Minor | G. J. Toomer, “Apollonius of Perga,” in Complete Dictionary of Scientific Biography… (`gr-822`) |
| Apollonius of Perga: Active | late 3rd – early 2nd century BCE | G. J. Toomer, “Apollonius of Perga,” in Complete Dictionary of Scientific Biography… (`gr-822`) |
| Archimedes' principle: Worked out | before 212 BCE, by Archimedes of Syracuse | Marshall Clagett, “Archimedes,” in Complete Dictionary of Scientific Biography (Charles… (`gr-820`) |
| Archimedes' principle: Greek text found | 1906 CE, under the writing of a prayer book | William Noel, “Archimedes and Company,” British Academy Review 10 (2007): 46–48 (`gr-820`) |
| Archimedes' principle: Written in | On Floating Bodies, Book 1 | Marshall Clagett, “Archimedes,” in Complete Dictionary of Scientific Biography (Charles… (`gr-820`) |
| Euclid's Elements: Compiled | c. 300 BCE, probably at Alexandria | Ivor Bulmer-Thomas, “Euclid: Life and Works,” in Complete Dictionary of Scientific… (`gr-818`) |
| Euclid's Elements: First printed | 1482 CE, at Venice, in Latin | Thomas L. Heath, trans., The Thirteen Books of Euclid’s Elements, vol. 1, 2nd ed.… (`gr-818`) |
| Euclid's Elements: Contents | 13 books on plane figures, numbers and solids | J. J. O’Connor and E. F. Robertson, “Euclid of Alexandria,” MacTutor History of… (`gr-818`) |
| Euclid's Elements: Starts from | definitions, 5 postulates, 5 common notions | Euclid, Elements 1, definitions, postulates and common notions, in Euclid’s Elements,… (`gr-818`) |
| Euclid: Floruit | c. 300 BCE, birth and death dates unknown | Ivor Bulmer-Thomas, “Euclid: Life and Works,” in Complete Dictionary of Scientific… (`gr-817`) |
| Euclid: Chief work | the Elements, a textbook in 13 books | J. J. O’Connor and E. F. Robertson, “Euclid of Alexandria,” MacTutor History of… (`gr-817`) |
| Septuagint: Begun | c. 280 – 250 BCE, most likely at Alexandria | Aleksander Gomola, “The Septuagint – An Ancient Translation with an Impact Spanning over… (`gr-816`) |
| Septuagint: Finished | by the 2nd century CE, after about four centuries | Johann Cook, “The Septuagint as a Holy Text – The First ‘Bible’ of the Early Church,”… (`gr-816`) |
| Septuagint: Named after | the 72 translators of a legend | Alison G. Salvesen and Timothy Michael Law, “Preface,” in The Oxford Handbook of the… (`gr-816`) |
| Argonautica: Written | 3rd century BCE, perhaps 238 BCE | Peter Hulse, “A Commentary on the Argonautica of Apollonius Rhodius, Book 4, 1–481” (PhD… (`gr-810`) |
| Argonautica: Form | 4 books of hexameter verse | Manos Tsakiris, “From Troy to Colchis: The ‘Argonautic Cycle’ of Apollonius Rhodius,”… (`gr-810`) |
| Apollonius of Rhodes: Lived under | Ptolemy III, king from 246 BCE | “Lives of the Hellenistic Poets,” with the list of scholars in Oxyrhynchus Papyri… (`gr-809`) |
| Apollonius of Rhodes: Great work | Argonautica, an epic in 4 books | Apollonius Rhodius, The Argonautica, trans. with an introduction by R. C. Seaton, Loeb… (`gr-809`) |
| Callimachus: Birth | c. 305 BCE, year disputed, Cyrene | Susan Stephens, introduction to Callimachus, Aetia, Dickinson College Commentaries (`gr-807`) |
| Callimachus: Death | c. 240 BCE, year uncertain | Iiro Laukola, “Macedonian Kings, Egyptian Pharaohs: The Ptolemaic Family in the… (`gr-807`) |
| Callimachus: Great poem | Aetia, in 4 books | Susan Stephens, introduction to Callimachus, Aetia, Dickinson College Commentaries (`gr-807`) |
| Callimachus: Catalogue | Pinakes, in 120 books | Suda kappa 227, trans. Malcolm Heath, Suda On Line (`gr-807`) |
| Zenodotus: Appointed | 284 BCE, by one estimate | Joanna Charytoniuk, “Demetriusz z Faleronu a organizacja Musejonu w Aleksandrii,” Studia… (`gr-806`) |
| Aristarchus of Samothrace: Birth | c. 216 BCE, Samothrace, northern Aegean | Francesca Schironi, “Textual Scholarship in Alexandria – and Beyond,” in The Forerunners… (`gr-815`) |
| Aristarchus of Samothrace: Head of Library | From c. 153 BCE | Kathleen McNamee, “Aristarchus and ‘Everyman’s’ Homer,” Greek, Roman, and Byzantine… (`gr-815`) |
| Aristarchus of Samothrace: Homer’s text | c. 150 BCE, copies grow uniform | Francesca Schironi, “Textual Scholarship in Alexandria – and Beyond,” in The Forerunners… (`gr-815`) |
| Aristarchus of Samothrace: Left Alexandria | After 145 BCE, probably exiled | Ivan Matijašić, “Anatomia del cambiamento: Tolemeo VIII Evergete II, Aristarco di… (`gr-815`) |
| Aristarchus of Samothrace: Death | c. 144 BCE (age 72), Cyprus | Francesca Schironi, “Textual Scholarship in Alexandria – and Beyond,” in The Forerunners… (`gr-815`) |
| Pinakes: Length | 120 books, by the Suda | Suda kappa 227, trans. Malcolm Heath, Suda On Line (`gr-814`) |
| Pinakes: Survives | About 25 fragments, few of them quotations | Monica Berti and Virgilio Costa, “The Ancient Library of Alexandria: A Model for… (`gr-814`) |
| Hellenistic epigram: Period | 3rd – 1st century BCE | Alan Cameron, “The Garlands of Meleager and Philip,” Greek, Roman, and Byzantine Studies… (`gr-813`) |
| Hellenistic epigram: The Garland | c. 100 BCE, Meleager’s collection of many poets | Alan Cameron, “The Garlands of Meleager and Philip,” Greek, Roman, and Byzantine Studies… (`gr-813`) |
| Theocritus: Active | 3rd century BCE | Joan B. Burton, Theocritus’s Urban Mimes: Mobility, Gender, and Patronage (Berkeley:… (`gr-811`) |
| Theocritus: Praise poem | c. 273 BCE, to Ptolemy II of Egypt | Theocritus, Idylls 15, 16 and 17, trans. J. M. Edmonds, Loeb Classical Library (London:… (`gr-811`) |
| Mouseion: Founded under | Ptolemy I (304 – 282 BCE), probably | Monica Berti and Virgilio Costa, “The Ancient Library of Alexandria: A Model for… (`gr-803`) |
| Mouseion: Expulsion | many scholars driven out, 145 BCE | Ivan Matijašić, “Anatomia del cambiamento: Tolemeo VIII Evergete II, Aristarco di… (`gr-803`) |
| Alexandria: Founding | 331 BCE, on 7 April or in January, disputed | Amelia Carolina Sparavigna, “Alexandria of Egypt and the Archaeoastronomy,” SSRN… (`gr-801`) |
| Alexandria: Ptolemaic rule | 323 – 30 BCE | Brian Muhs, “The Ptolemaic Period (332–30 BCE),” in The Ancient Egyptian Economy,… (`gr-801`) |
| Alexandria: Roman conquest | 30 BCE | Brian Muhs, “The Ptolemaic Period (332–30 BCE),” in The Ancient Egyptian Economy,… (`gr-801`) |
| Library of Alexandria: Founded under | Ptolemy I (304 – 282 BCE), probably | Monica Berti and Virgilio Costa, “The Ancient Library of Alexandria: A Model for… (`gr-802`) |
| Library of Alexandria: Caesar's fire | 48 BCE | Julia Haig Gaisser, review of The Vanished Library, by Luciano Canfora, Bryn Mawr… (`gr-802`) |
| Library of Alexandria: Aurelian | Bruchion quarter besieged, 273 CE | MER–RIC Programme, “History,” RIC V/1 Online, accessed 24 December 2026 (`gr-802`) |
| Library of Alexandria: Serapeum | destroyed in 391 or 392 CE | Jitse H. F. Dijkstra, “Religious Violence in Late Antique Egypt Reconsidered: The Cases… (`gr-802`) |
| Archimedes: Birth | c. 287 BCE, from a Byzantine report of his age, Syracuse, Sicily | Thomas L. Heath, The Works of Archimedes (Cambridge: Cambridge University Press, 1897),… (`gr-819`) |
| Archimedes: Death | 212 BCE, killed when Rome took the city, Syracuse, Sicily | Marshall Clagett, “Archimedes,” in Complete Dictionary of Scientific Biography (Charles… (`gr-819`) |
| Stoicism: Founded | c. 300 BCE, by Zeno of Citium | Marion Durand, Simon Shogry and Dirk Baltzly, “Stoicism,” in The Stanford Encyclopedia… (`gr-838`) |
| Epicureanism: School at Athens | 307/306 BCE, founded by Epicurus | David Konstan, “Epicurus,” in The Stanford Encyclopedia of Philosophy, first published… (`gr-841`) |
| Epicurus: Birth | February 341 BCE, Brought up on Samos | Diogenes Laertius, Lives of Eminent Philosophers 10.1–16, trans. R. D. Hicks, Loeb… (`gr-842`) |
| Epicurus: To Athens | 323 BCE (age 18) | David Konstan, “Epicurus,” in The Stanford Encyclopedia of Philosophy, first published… (`gr-842`) |
| Epicurus: Garden opened | 307/306 BCE (age 34 or 35) | David Konstan, “Epicurus,” in The Stanford Encyclopedia of Philosophy, first published… (`gr-842`) |
| Epicurus: Death | 270 or 271 BCE (age 70 or 71), Athens | Tim O’Keefe, “Epicurus,” Internet Encyclopedia of Philosophy, accessed 24 December 2026 (`gr-842`) |
| Battle of Actium: Date | 2 September 31 BCE | Attalus, “Fasti from the Reigns of Augustus and Tiberius,” accessed 24 December 2026 (`gr-874`) |
| Cleopatra VII: her life | born December 70 or January 69 BCE; came to the throne 51 BCE; beaten near Pelusium 48 BCE; sole ruler and Caesarion born 47 BCE, probably in summer (the stone behind 23 June has been re-read, `gr-875`); in Rome 46 BCE; back in Egypt 44 BCE; met Antony at Tarsus 41 BCE; the twins born 40 BCE; "new Isis" 34 BCE; Actium 31 BCE; death reported 12 August 30 BCE | Lendering, Livius “Cleopatra VII Philopator” (`gr-876`) |
| Zeus: Linear B tablets | c. 1400 – 1200 BCE | Thomas G. Palaima, “Appendix One: Linear B Sources,” in Anthology of Classical Myth:… (`gr-890`) |
| Zeus: Theogony | c. 700 – 650 BCE, Hesiod’s poem | Jenny Strauss Clay and Athanassios Vergados, eds., Hesiod: Theogony, Cambridge Greek and… (`gr-890`) |
| Hera: Linear B tablets | c. 1400 – 1200 BCE | Thomas G. Palaima, “Appendix One: Linear B Sources,” in Anthology of Classical Myth:… (`gr-891`) |
| Hera: Theogony | c. 700 – 650 BCE, Hesiod’s poem | Jenny Strauss Clay and Athanassios Vergados, eds., Hesiod: Theogony, Cambridge Greek and… (`gr-891`) |
| Demeter: Theogony | c. 700 – 650 BCE, Hesiod’s poem | Jenny Strauss Clay and Athanassios Vergados, eds., Hesiod: Theogony, Cambridge Greek and… (`gr-893`) |
| Hades: Theogony | c. 700 – 650 BCE, Hesiod’s poem | Jenny Strauss Clay and Athanassios Vergados, eds., Hesiod: Theogony, Cambridge Greek and… (`gr-895`) |
| Athena: Panathenaia | Enlarged in 566 BCE, the usual date | Michael Walbank, review of Goddess and Polis: The Panathenaic Festival in Ancient… (`gr-896`) |
| Athena: Parthenon | 447 – 432 BCE, her temple in Athens | “The Parthenon,” The Parthenon Frieze, Acropolis Restoration Service (YSMA), Hellenic… (`gr-896`) |
| Artemis: Ephesus temple | Burnt 356 BCE, then rebuilt more splendidly | Claudia Santi, review of Artemis and Her Cult, by Ruth M. Léger, Bryn Mawr Classical… (`gr-898`) |
| Pharos of Alexandria: Built | c. 300 – 280 BCE | Isabelle Hairy, “The Qaitbay Underwater Site at Alexandria, Egypt: The Evolution of… (`gr-804`) |
| Pharos of Alexandria: Final collapse | 1375 CE, by one Arab chronicler | Altan Çetin and Alyagout Yousif Hassan Ahmed, “Memlûkler Döneminde Yıkılışına Kadar Orta… (`gr-804`) |
| Pharos of Alexandria: Ruins last seen | 1420 CE | Honor Frost Foundation, “Qaitbay,” Centre d’Études Alexandrines small grant, accessed 24… (`gr-804`) |
| Pharos of Alexandria: Dive survey | from 1994 CE | Centre d’Études Alexandrines, “Harbours: Antiquity,” The Harbours of Alexandria,… (`gr-804`) |
| Demetrius of Phalerum: Governed Athens | 317 – 307 BCE | Michele Faraguna, “Demetrius of Phalerum and Late Fourth-Century Athenian Society:… (`gr-805`) |
| Demetrius of Phalerum: Went to Egypt | after 297 BCE | Delfim F. Leão, “Plutarch on Demetrius of Phalerum: The Intellectual, the Legislator and… (`gr-805`) |
| Demetrius of Phalerum: Statues | 360 in bronze, by one ancient account | Diogenes Laertius, Lives of Eminent Philosophers 5.75–79, trans. R. D. Hicks, Loeb… (`gr-805`) |
| Aetia: Books 1–2 | c. 270 BCE, by the usual dating | Susan Stephens, introduction to Callimachus, Aetia, Dickinson College Commentaries (`gr-808`) |
| Aetia: Books 3–4 | from 245 BCE at the earliest | Susan Stephens, introduction to Callimachus, Aetia, Dickinson College Commentaries (`gr-808`) |
| Aetia: Length | 4 books, about 4,000 to 6,000 lines | Susan Stephens, introduction to Callimachus, Aetia, Dickinson College Commentaries (`gr-808`) |
| siege of Syracuse (213–212 BCE): Date | 213 – 212 BCE | Pavel Nývlt, “Livy’s Use of Thucydides in His Account of the Siege of Syracuse,”… (`gr-821`) |
| conic section: First used | c. 360 – 350 BCE, credited to Menaechmus | Thomas Heath, A History of Greek Mathematics, vol. 2 (Oxford: Clarendon Press, 1921),… (`gr-823`) |
| conic section: Kepler’s law | 1609 CE, planets move in ellipses | Daniel A. Di Liscia, “Johannes Kepler,” in The Stanford Encyclopedia of Philosophy, ed.… (`gr-823`) |
| Aristarchus of Samos: Lived | c. 310 – 230 BCE, estimated dates | William H. Stahl, “Aristarchus of Samos,” Complete Dictionary of Scientific Biography… (`gr-826`) |
| Aristarchus of Samos: Solstice seen | Summer 280 BCE, by him or his school | Ptolemy, Almagest 3.1, trans. Karl Manitius, Des Claudius Ptolemäus Handbuch der… (`gr-826`) |
| Hipparchus of Nicaea: Observed | 147 – 127 BCE, the dates that are certain | G. J. Toomer, “Hipparchus,” Complete Dictionary of Scientific Biography (Charles… (`gr-828`) |
| precession of the equinoxes: Older records | 294 and 283 BCE, by Timocharis at Alexandria | G. J. Toomer, “Hipparchus,” Complete Dictionary of Scientific Biography (Charles… (`gr-829`) |
| precession of the equinoxes: Discovery | c. 129 – 128 BCE, by Hipparchus | C. Philipp E. Nothaft, “Criticism of Trepidation Models and Advocacy of Uniform… (`gr-829`) |
| precession of the equinoxes: Rate | About 1 degree in 72 years | NASA Science Editorial Team, “Milankovitch (Orbital) Cycles and Their Role in Earth’s… (`gr-829`) |
| precession of the equinoxes: Full circle | About 26,000 years | Andrew Fraknoi, David Morrison and Sidney C. Wolff, Astronomy 2e, §2.2, “Ancient… (`gr-829`) |
| Antikythera mechanism: Made | disputed: c. 225 – 60 BCE at the widest | Alexander Jones, “The Epoch Dates of the Antikythera Mechanism (With an Appendix on Its… (`gr-835`) |
| Antikythera mechanism: Wrecked | c. 70 – 50 BCE | Alexander Jones, “The Epoch Dates of the Antikythera Mechanism (With an Appendix on Its… (`gr-835`) |
| Antikythera mechanism: Raised | 1901 CE, off the island of Antikythera | Alexander Jones, “The Epoch Dates of the Antikythera Mechanism (With an Appendix on Its… (`gr-835`) |
| Zeno of Citium: Birth | c. 334 BCE, Citium, Cyprus | Christian Vassallo, Emanuele Zimbardi and Fabian Ruge, eds., Fragments of the Early… (`gr-839`) |
| Zeno of Citium: Founded school | c. 300 BCE, Athens | Marion Durand, Simon Shogry and Dirk Baltzly, “Stoicism,” in The Stanford Encyclopedia… (`gr-839`) |
| Zeno of Citium: Death | 262 or 261 BCE (age 72 or 98) | Christian Vassallo, Emanuele Zimbardi and Fabian Ruge, eds., Fragments of the Early… (`gr-839`) |
| Chrysippus: Birth | c. 280 BCE, Soli or Tarsus, Cilicia | Susanne Bobzien, “Ancient Logic,” in The Stanford Encyclopedia of Philosophy, ed. Edward… (`gr-840`) |
| Chrysippus: Headed the Stoa | from c. 230 BCE | Marion Durand, Simon Shogry and Dirk Baltzly, “Stoicism,” in The Stanford Encyclopedia… (`gr-840`) |
| Chrysippus: Death | 207 or 206 BCE (age 73) | Jeremy Kirby, “Chrysippus,” Internet Encyclopedia of Philosophy, accessed 24 December 2026 (`gr-840`) |
| Chrysippus: Books | more than 705, says Diogenes Laertius | Diogenes Laertius, Lives of Eminent Philosophers 7.179–86, trans. R. D. Hicks, Loeb… (`gr-840`) |
| Garden of Epicurus: Bought | 307/306 BCE, by Epicurus | William Morison, “The Garden of Epicurus,” Internet Encyclopedia of Philosophy, accessed… (`gr-843`) |
| Garden of Epicurus: Left in his will | 270 BCE, to his followers | Llewelyn Morgan and Barnaby Taylor, “Memmius the Epicurean,” Classical Quarterly 67, no.… (`gr-843`) |
| Hellenistic sculpture: Period | 323 – 30 BCE | Kiki Karoglou, “Trends in Hellenistic Sculpture,” in Pergamon and the Hellenistic… (`gr-845`) |


## Greece under Rome (confirmed by B89 – B92, `gr-846` – `gr-880`)

| event or person | the collection says | source |
|---|---|---|
| Second Sophistic: Period | late 1st to early 3rd century CE | Martin Korenjak, review of The Oxford Handbook of the Second Sophistic, ed. Daniel S.… (`gr-879`) |
| Second Sophistic: Named | 230 – 238 CE, by Philostratus | Philostratus, Lives of the Sophists, trans. Wilmer Cave Wright, Loeb Classical Library… (`gr-879`) |
| mixed constitution: Key text | Polybius’s Histories, Book 6 | Frank W. Walbank, “A Greek Looks at Rome: Polybius VI Revisited,” Scripta Classica… (`gr-866`) |
| Pyrrhus of Epirus: Birth | 319 or 318 BCE | Matthew D. Turner, Michael J. Lawson and Kevin D. Smith, “‘The Terrors of Kingly Power’:… (`gr-846`) |
| Pyrrhus of Epirus: King of Epirus | c. 306 – 302 BCE, again from c. 297 BCE | W. W. Tarn, “The New Hellenistic Kingdoms” and “Macedonia and Greece,” in The Cambridge… (`gr-846`) |
| Pyrrhus of Epirus: Held Macedonia | 288 BCE and 274 BCE, each time briefly | Yuri N. Kuzmin, “After Pyrrhos: The Antigonids and the Last Aiakids (272–230s BC),”… (`gr-846`) |
| Pyrrhus of Epirus: War in the west | 280 – 275 BCE | Gary Forsythe, A Critical History of Early Rome: From Prehistory to the First Punic War… (`gr-846`) |
| Pyrrhus of Epirus: Death | 272 BCE, Argos, Peloponnese | Matthew D. Turner, Michael J. Lawson and Kevin D. Smith, “‘The Terrors of Kingly Power’:… (`gr-846`) |
| Pyrrhic War: Start | 280 BCE, Battle of Heraclea | Gary Forsythe, A Critical History of Early Rome: From Prehistory to the First Punic War… (`gr-847`) |
| Pyrrhic War: Costly victory | 279 BCE, Battle of Asculum | Gary Forsythe, A Critical History of Early Rome: From Prehistory to the First Punic War… (`gr-847`) |
| Pyrrhic War: End | 275 BCE, Battle of Beneventum | Gary Forsythe, A Critical History of Early Rome: From Prehistory to the First Punic War… (`gr-847`) |
| Pyrrhic War: Tarentum falls | 272 BCE | Gary Forsythe, A Critical History of Early Rome: From Prehistory to the First Punic War… (`gr-847`) |
| symploke: First seen | 217 BCE, Peace talks at Naupactus | Polybius, Histories 5.101–105, trans. Evelyn S. Shuckburgh (London: Macmillan, 1889),… (`gr-848`) |
| symploke: Completed | 168 BCE, Defeat of King Perseus of Macedon | Colin Bailey, review of Philip V of Macedon in Polybius’ Histories: Politics, History,… (`gr-848`) |
| Illyrian Wars: Start | 229 BCE, Roman fleet reaches Corcyra | Polybius, Histories 2.2–12, trans. Evelyn S. Shuckburgh (London: Macmillan, 1889),… (`gr-849`) |
| Illyrian Wars: First treaty | 228 BCE, Teuta’s ships limited south of Lissus | Polybius, Histories 2.2–12, trans. Evelyn S. Shuckburgh (London: Macmillan, 1889),… (`gr-849`) |
| Illyrian Wars: End | 219 BCE, Fall of Pharos | Polybius, Histories 3.16–19, trans. Evelyn S. Shuckburgh (London: Macmillan, 1889),… (`gr-849`) |
| First Macedonian War: Start | 214 BCE, Philip V attacks Apollonia | Livy, History of Rome 24.40 and 29.12, trans. Frank Gardner Moore, Loeb Classical… (`gr-850`) |
| First Macedonian War: Aetolian pact | 212 or 211 BCE, Rome gains a Greek ally | Manfredi Zanin, “Trattato romano-etolico,” Axon 1, no. 2 (2017) (`gr-850`) |
| First Macedonian War: End | 205 BCE, Peace of Phoenice | Maurice Holleaux, “Rome and Macedon: Philip against the Romans,” in The Cambridge… (`gr-850`) |
| Philip V: Birth | c. 238 BCE, the year is disputed | P. V. M. Benecke, “The Fall of the Macedonian Monarchy,” in The Cambridge Ancient… (`gr-851`) |
| Philip V: Accession | 221 BCE (age 17) | Polybius, Histories 4.5, 4.25 and 4.77, trans. Evelyn S. Shuckburgh (London: Macmillan,… (`gr-851`) |
| Philip V: Sacked Thermum | 218 BCE | Polybius, Histories 5.9, 5.104 and 7.11–12, trans. Evelyn S. Shuckburgh (London:… (`gr-851`) |
| Philip V: Beaten by Rome | 197 BCE, Cynoscephalae | Maurice Holleaux, “Rome and Macedon: The Romans against Philip,” in The Cambridge… (`gr-851`) |
| Philip V: Death | 179 BCE, Amphipolis | P. V. M. Benecke, “The Fall of the Macedonian Monarchy,” in The Cambridge Ancient… (`gr-851`) |
| Second Macedonian War: Start | 200 BCE, Athens and Rome declare war | Maurice Holleaux, “Rome and Macedon: The Romans against Philip,” in The Cambridge… (`gr-852`) |
| Second Macedonian War: Aous pass | 198 BCE, Flamininus forces Philip back | Maurice Holleaux, “Rome and Macedon: The Romans against Philip,” in The Cambridge… (`gr-852`) |
| Second Macedonian War: End | 197 BCE, Philip loses at Cynoscephalae | Maurice Holleaux, “Rome and Macedon: The Romans against Philip,” in The Cambridge… (`gr-852`) |
| Second Macedonian War: Peace terms | 1,000 talents, all but five warships | Livy, History of Rome 33.30, trans. Canon Roberts (New York: E. P. Dutton, 1912),… (`gr-852`) |
| Battle of Cynoscephalae: Date | 197 BCE, probably June | Maurice Holleaux, “Rome and Macedon: The Romans against Philip,” in The Cambridge… (`gr-853`) |
| Titus Quinctius Flamininus: Birth | c. 229 BCE | Plutarch, Titus Flamininus 2 and 5, trans. Bernadotte Perrin, Loeb Classical Library,… (`gr-854`) |
| Titus Quinctius Flamininus: Consul | 198 BCE, before he was 30 | Plutarch, Titus Flamininus 2 and 5, trans. Bernadotte Perrin, Loeb Classical Library,… (`gr-854`) |
| Titus Quinctius Flamininus: Beat Philip V | 197 BCE, Cynoscephalae | Peter Thonemann, “From Flamininus to Augustus,” in The Hellenistic World: Using Coins as… (`gr-854`) |
| Titus Quinctius Flamininus: Freed Greeks | 196 BCE, proclaimed at the Isthmian Games | Peter Thonemann, “From Flamininus to Augustus,” in The Hellenistic World: Using Coins as… (`gr-854`) |
| Titus Quinctius Flamininus: War on Nabis | 195 BCE | A. M. Eckstein, “Nabis and Flamininus on the Argive Revolutions of 198 and 197 B.C.,”… (`gr-854`) |
| Titus Quinctius Flamininus: Death | by 174 BCE | Livy, History of Rome 41.28, trans. Evan T. Sage and Alfred C. Schlesinger, Loeb… (`gr-854`) |
| freedom of the Greeks: Tyre decree | 315 BCE, Antigonus I | Shane Wallace, “The Freedom of the Greeks in the Early Hellenistic Period (337–262 BC):… (`gr-855`) |
| freedom of the Greeks: Ptolemy’s tour | 308 BCE, Corinth and Sicyon | Shane Wallace, “The Freedom of the Greeks in the Early Hellenistic Period (337–262 BC):… (`gr-855`) |
| freedom of the Greeks: Rome’s promise | 196 BCE, at the Isthmian Games | Polybius, Histories 4.25 and 18.44–46, trans. Evelyn S. Shuckburgh (London: Macmillan,… (`gr-855`) |
| Roman–Seleucid War: Start | 192 BCE, Antiochus lands in Greece | Maurice Holleaux, “Rome and Antiochus,” in The Cambridge Ancient History, vol. 8, Rome… (`gr-856`) |
| Roman–Seleucid War: Thermopylae | 191 BCE, Rome drives him from Greece | Maurice Holleaux, “Rome and Antiochus,” in The Cambridge Ancient History, vol. 8, Rome… (`gr-856`) |
| Roman–Seleucid War: Magnesia | Winter of 190/189 BCE | Maurice Holleaux, “Rome and Antiochus,” in The Cambridge Ancient History, vol. 8, Rome… (`gr-856`) |
| Roman–Seleucid War: End | 188 BCE, Treaty of Apamea | Rolf Strootman, review of The Roman War of Antiochos the Great, by John D. Grainger,… (`gr-856`) |
| Battle of Magnesia: Date | Winter of 190/189 BCE | Maurice Holleaux, “Rome and Antiochus,” in The Cambridge Ancient History, vol. 8, Rome… (`gr-857`) |
| Treaty of Apamea: Sworn | 188 BCE, Apamea in Phrygia | Maurice Holleaux, “Rome and Antiochus,” in The Cambridge Ancient History, vol. 8, Rome… (`gr-858`) |
| Treaty of Apamea: Silver owed | 15,000 Euboic talents | Maurice Holleaux, “Rome and Antiochus,” in The Cambridge Ancient History, vol. 8, Rome… (`gr-858`) |
| Third Macedonian War: Start | 171 BCE | P. V. M. Benecke, “The Fall of the Macedonian Monarchy,” in The Cambridge Ancient… (`gr-859`) |
| Third Macedonian War: End | 168 BCE, Battle of Pydna | P. V. M. Benecke, “The Fall of the Macedonian Monarchy,” in The Cambridge Ancient… (`gr-859`) |
| Third Macedonian War: Epirus sacked | 167 BCE | P. V. M. Benecke, “The Fall of the Macedonian Monarchy,” in The Cambridge Ancient… (`gr-859`) |
| Perseus of Macedon: Birth | c. 212 BCE | David Golan, “Two Letters of Perseus to the Greeks,” Scripta Classica Israelica 5… (`gr-860`) |
| Perseus of Macedon: Accession | 179 BCE (age about 32) | David Golan, “Two Letters of Perseus to the Greeks,” Scripta Classica Israelica 5… (`gr-860`) |
| Perseus of Macedon: Beaten by Rome | 168 BCE, Pydna | P. V. M. Benecke, “The Fall of the Macedonian Monarchy,” in The Cambridge Ancient… (`gr-860`) |
| Perseus of Macedon: Death | c. 165 BCE or later, in custody at Alba Fucens, Italy | P. V. M. Benecke, “The Fall of the Macedonian Monarchy,” in The Cambridge Ancient… (`gr-860`) |
| Battle of Pydna: Date | 22 June 168 BCE | Paul Johstono and Michael J. Taylor, “Reconstructing the Battle of Pydna,” Greek, Roman,… (`gr-861`) |
| province of Macedonia: Four districts | 167 BCE, self-governing but taxed | Livy, History of Rome 45.29–30 and summary of book 50, trans. William A. McDevitte… (`gr-862`) |
| province of Macedonia: Revolt | 149 – 148 BCE, led by Andriscus | Slavica Babamova, “South-Eastern Europe in the Period of the Roman Principate (I–III c.… (`gr-862`) |
| province of Macedonia: Province from | 148 BCE, by the usual date | Slavica Babamova, “South-Eastern Europe in the Period of the Roman Principate (I–III c.… (`gr-862`) |
| Achaean War: Start | 146 BCE, after a vote at Corinth | P. V. M. Benecke, “Rome and the Hellenistic States (188–146),” in The Cambridge Ancient… (`gr-863`) |
| Achaean War: End | 146 BCE, with the sack of Corinth | Robert Morstein Kallet-Marx, Hegemony to Empire: The Development of the Roman Imperium… (`gr-863`) |
| sack of Corinth: Date | 146 BCE | Robert Morstein Kallet-Marx, Hegemony to Empire: The Development of the Roman Imperium… (`gr-864`) |
| sack of Corinth: Refounded | 44 BCE, as a Roman colony | Sarah James, “Bridging the Gap: Local Pottery Production in Corinth 146–44 BC,” in… (`gr-864`) |
| Polybius: Birth | c. 200 BCE, Megalopolis | Álvaro M. Moreno Leoni, “Local Knowledge and Authority in Polybius’ Histories,” Letras… (`gr-865`) |
| Polybius: Held in Italy | 167 – 150 BCE | Elke Close, “Megalopolis and the Achaian Koinon: Local Identity and the Federal State”… (`gr-865`) |
| Polybius: At Carthage | 146 BCE, beside Scipio Aemilianus | Polybius, Histories 1.1, 12.27, 32.9–10 and 39.5–16, trans. Evelyn S. Shuckburgh… (`gr-865`) |
| Polybius: Death | c. 118 BCE (age 82) | Robert Morstein Kallet-Marx, Hegemony to Empire: The Development of the Roman Imperium… (`gr-865`) |
| Polybius: Main work | Histories, 40 books on the rise of Rome | F. W. Walbank, “A Greek Looks at Rome: Polybius VI Revisited,” Scripta Classica… (`gr-865`) |
| Delos: Free port | 167 or 166 BCE, under Athens | Eliza Gettel, “Recognizing the Delians Displaced after 167/6 BCE,” Humanities 7, no. 4… (`gr-867`) |
| Delos: First sack | 88 BCE, by troops of Mithridates VI | École française d’Athènes, “8. Delos – a chronology,” accessed 24 December 2026 (`gr-867`) |
| Delos: Second sack | 69 BCE, by pirates | UNESCO World Heritage Centre, “Delos,” accessed 24 December 2026 (`gr-867`) |
| bequest of Attalus III: Willed to Rome | 133 BCE, at the king’s death | Robert Morstein Kallet-Marx, Hegemony to Empire: The Development of the Roman Imperium… (`gr-868`) |
| bequest of Attalus III: Revolt | 133 or 132 – 129 BCE, under Aristonicus | Robert Morstein Kallet-Marx, Hegemony to Empire: The Development of the Roman Imperium… (`gr-868`) |
| bequest of Attalus III: Settled | 129 – 126 BCE, by Manius Aquillius | Robert Morstein Kallet-Marx, Hegemony to Empire: The Development of the Roman Imperium… (`gr-868`) |
| Mithridatic Wars: Start | 89 BCE, Asia Minor | Brian C. McGing, “Mithridates VI,” Encyclopaedia Iranica, published 15 July 2009 (`gr-869`) |
| Mithridatic Wars: Massacre | 88 BCE, Romans and Italians in Asia | Brian C. McGing, “Mithridates VI,” Encyclopaedia Iranica, published 15 July 2009 (`gr-869`) |
| Mithridatic Wars: First peace | 85 BCE, Dardanus | Brian C. McGing, “Mithridates VI,” Encyclopaedia Iranica, published 15 July 2009 (`gr-869`) |
| Mithridatic Wars: End | 63 BCE, death of Mithridates VI | Brian C. McGing, “Mithridates VI,” Encyclopaedia Iranica, published 15 July 2009 (`gr-869`) |
| siege of Athens (87–86 BCE): Date | 87 – 86 BCE | Inger N. I. Kuin, “Sulla and the Invention of Roman Athens,” Mnemosyne 71, no. 4 (2018):… (`gr-870`) |
| siege of Athens (87–86 BCE): City taken | 1 March 86 BCE, around midnight | Robert Morstein Kallet-Marx, Hegemony to Empire: The Development of the Roman Imperium… (`gr-870`) |
| Thessalonica: Founding | c. 316 – 315 BCE, by Cassander | Theodosia Stefanidou-Tiveriou, “Thessaloniki from Cassander to Galerius,” Aristotle… (`gr-871`) |
| Thessalonica: Roman capital | from 148 BCE, of Macedonia | Theodosia Stefanidou-Tiveriou, “Thessaloniki from Cassander to Galerius,” Aristotle… (`gr-871`) |
| Thessalonica: Free city | 42 BCE, after the Battle of Philippi | Theodosia Stefanidou-Tiveriou, “Thessaloniki from Cassander to Galerius,” Aristotle… (`gr-871`) |
| Battle of Pharsalus: Date | 9 August 48 BCE, about 6 June by the corrected calendar | T. Rice Holmes, The Roman Republic and the Founder of the Empire, vol. 3 (Oxford:… (`gr-872`) |
| Battle of Philippi: Date | October 42 BCE, the 2nd or 3rd, then the 23rd | M. P. Charlesworth, “The Avenging of Caesar,” in The Cambridge Ancient History, vol. 10,… (`gr-873`) |
| Caesarion: Birth | 47 BCE, probably in summer | Chris Bennett, “Ptolemy XV,” Egyptian Royal Genealogy, 2001–2007, archived by Tyndale… (`gr-875`) |
| Caesarion: Co-ruler | probably from 2 September 44 BCE | Chris Bennett, “Ptolemy XV,” Egyptian Royal Genealogy, 2001–2007, archived by Tyndale… (`gr-875`) |
| Caesarion: King of Kings | 34 BCE (age 13) | Chris Bennett, “Ptolemy XV,” Egyptian Royal Genealogy, 2001–2007, archived by Tyndale… (`gr-875`) |
| Caesarion: Death | probably late August 30 BCE (age 17) | Chris Bennett, “Ptolemy XV,” Egyptian Royal Genealogy, 2001–2007, archived by Tyndale… (`gr-875`) |
| Cleopatra VII: Birth | probably December 70 or January 69 BCE | Chris Bennett, “Cleopatra VII,” Egyptian Royal Genealogy, 2001–2007, archived by Tyndale… (`gr-876`) |
| Cleopatra VII: Accession | 51 BCE (age 18) | Chris Bennett, “Cleopatra VII,” Egyptian Royal Genealogy, 2001–2007, archived by Tyndale… (`gr-876`) |
| Cleopatra VII: Actium | 2 September 31 BCE (age 38) | Cassius Dio, Roman History 51.1–17, trans. Earnest Cary, Loeb Classical Library, vol. 6… (`gr-876`) |
| Cleopatra VII: Death | probably 12 August 30 BCE (age 39), Alexandria | Chris Bennett, “Cleopatra VII,” Egyptian Royal Genealogy, 2001–2007, archived by Tyndale… (`gr-876`) |
| province of Achaea: Created | 27 BCE | Aleksandar Simić, “Cities of Province Achaea in Roman Period,” Rostra 11, no. 11 (2021):… (`gr-877`) |
| province of Achaea: Emperor’s rule | 15 – 44 CE | Henry Furneaux, ed., The Annals of Tacitus, vol. 1, 2nd ed. (Oxford: Clarendon Press,… (`gr-877`) |
| province of Achaea: Freed by Nero | 67 CE (some say 66) | “Edict of Nero on Greek Freedom,” in Allan Chester Johnson, Paul Robinson Coleman-Norton… (`gr-877`) |
| Carneades: Birth | 214 BCE, Cyrene | James Allen, “Carneades,” in The Stanford Encyclopedia of Philosophy, first published 11… (`gr-878`) |
| Carneades: Embassy to Rome | 155 BCE (about age 59) | Aulus Gellius, Attic Nights 6.14, trans. J. C. Rolfe, Loeb Classical Library (Cambridge,… (`gr-878`) |
| Carneades: Death | 129/128 BCE (age 85) | James Allen, “Carneades,” in The Stanford Encyclopedia of Philosophy, first published 11… (`gr-878`) |
| Manuel Chrysoloras: Birth | about 1350, Constantinople | Aslıhan Akışık Karakullukçu, “Manuēl Khrysolōras’ın Roma ve Konstantinopolis… (`gr-880`) |
| Manuel Chrysoloras: Taught Greek | 1397 – 1400, Florence | Ian Thomson, “Manuel Chrysoloras and the Early Italian Renaissance,” Greek, Roman, and… (`gr-880`) |
| Manuel Chrysoloras: Embassies | 1407 – 1410, Paris and London | Ian Thomson, “Manuel Chrysoloras and the Early Italian Renaissance,” Greek, Roman, and… (`gr-880`) |
| Manuel Chrysoloras: Death | 15 April 1415 (about age 65), at or near Constance | Ian Thomson, “Manuel Chrysoloras and the Early Italian Renaissance,” Greek, Roman, and… (`gr-880`) |
| Manuel Chrysoloras: Grammar | Erotemata, printed at Venice in 1484 | Ian Thomson, “Manuel Chrysoloras and the Early Italian Renaissance,” Greek, Roman, and… (`gr-880`) |


## The Olympians and cosmogony (confirmed by B93 – B94, `gr-881` – `gr-900`)

| event or person | the collection says | source |
|---|---|---|
| Aphrodite: Paphos temple | c. 1200 – 1100 BCE, on Cyprus | Jacqueline Karageorghis, “Aphrodite, Goddess of Cyprus,” Kyprios Character: History,… (`gr-900`) |
| Ares: Acharnae altars | c. 335 – 325 BCE, to Ares and Athena | “Decree of Acharnai on Constructing Altars for Ares and Athena Areia,” SEG 21.519,… (`gr-899`) |
| Titans: Theogony | c. 700 – 650 BCE, Hesiod’s poem | Jenny Strauss Clay and Athanassios Vergados, eds., Hesiod: Theogony, Cambridge Greek and… (`gr-886`) |
| Titans: Number | 12 in Hesiod, with Cronus the youngest | Hesiod, Theogony 132–210, 371–410, 507–511, 617–735 and 901–917, trans. Hugh G.… (`gr-886`) |
| Cronus: Theogony | c. 700 – 650 BCE, Hesiod’s poem | Jenny Strauss Clay and Athanassios Vergados, eds., Hesiod: Theogony, Cambridge Greek and… (`gr-887`) |
| Titanomachy: Theogony | c. 700 – 650 BCE, Hesiod’s poem | Jenny Strauss Clay and Athanassios Vergados, eds., Hesiod: Theogony, Cambridge Greek and… (`gr-888`) |
| Titanomachy: Length | 10 years, in Hesiod | Hesiod, Theogony 383–403, 501–506, 617–735 and 881–885, trans. Hugh G. Evelyn-White,… (`gr-888`) |
| Titanomachy: Turning point | Zeus frees three brothers with 100 arms each | Hesiod, Theogony 383–403, 501–506, 617–735 and 881–885, trans. Hugh G. Evelyn-White,… (`gr-888`) |
| Rhea: Theogony | c. 700 – 650 BCE, Hesiod’s poem | Jenny Strauss Clay and Athanassios Vergados, eds., Hesiod: Theogony, Cambridge Greek and… (`gr-889`) |
| Poseidon: Linear B tablets | c. 1400 – 1200 BCE | Thomas G. Palaima, “Appendix One: Linear B Sources,” in Anthology of Classical Myth:… (`gr-892`) |
| Poseidon: Theogony | c. 700 – 650 BCE, Hesiod’s poem | Jenny Strauss Clay and Athanassios Vergados, eds., Hesiod: Theogony, Cambridge Greek and… (`gr-892`) |
| Hestia: Theogony | c. 700 – 650 BCE, Hesiod’s poem | Jenny Strauss Clay and Athanassios Vergados, eds., Hesiod: Theogony, Cambridge Greek and… (`gr-894`) |
| Hestia: Aphrodite hymn | c. 675 BCE, by one estimate | Ingrid Holmberg, review of The Homeric Hymns, by Susan C. Shelmerdine, Bryn Mawr… (`gr-894`) |
| Apollo: Mantiklos bronze | c. 700 – 675 BCE, an early gift to him | Museum of Fine Arts, Boston, “Mantiklos ‘Apollo’,” Google Arts &amp; Culture, accessed… (`gr-897`) |
| Apollo: Delphi temple | c. 600 BCE, destroyed in 548 BCE | Stefanie A. H. Kennell, review of Das antike Delphi, by Michael Maass, Bryn Mawr… (`gr-897`) |
| Apollo: Temple in Rome | 431 BCE | Livy, History of Rome 4.29, trans. B. O. Foster, Loeb Classical Library (Cambridge, MA:… (`gr-897`) |


## The Olympians and cosmogony, Hephaestus to the underworld (confirmed by B95 – B96, `gr-901` – `gr-920`)

| event or person | the collection says | source |
|---|---|---|
| Hephaestus: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-901`) |
| Hermes: Linear B | c. 1400 – 1200 BCE | Thomas G. Palaima, “Appendix One: Linear B Sources,” in Anthology of Classical Myth: Pri… (`gr-902`) |
| Hermes: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-902`) |
| Hermes: the herms mutilated; the Hymn to Hermes | 415 BCE; the hymn before 500 BCE (Richardson) or about 450 BCE (Thomas) | Thucydides 6.27; James on Richardson, BMCR 2011.04.02; Epstein on Thomas, BMCR 2023.10.42 (`gr-902`) |
| Dionysus: Linear B | c. 1400 – 1200 BCE | Thomas G. Palaima, “Appendix One: Linear B Sources,” in Anthology of Classical Myth: Pri… (`gr-903`) |
| Dionysus: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-903`) |
| Mount Olympus: national park | 1938 CE | Tzortzaki, Vokou and Halley, “Campanula lingulata Populations on Mt. Olympus,” 2017 (`gr-905`) |
| Twelve Olympians: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-904`) |
| Persephone: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-906`) |
| Persephone: YA novels; Locri plaques; her shrines | since 1980 CE more than 100 YA novels; the Locri plaques first half of the 5th century BCE | Neal on Salcedo González, BMCR 2025.12.25; Barringer on Sourvinou-Inwood, BMCR 1992.04.14; Pausanias 3.13.2, 8.9.2, 8.31.1 (`gr-906`) |
| Prometheus: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-908`) |
| narthex: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-909`) |
| Pandora: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-910`) |
| Ages of Man: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-911`) |
| Deucalion: Olympian 9 | 466 BCE | Pindar, Olympian 9.41–53, trans. Diane Arnson Svarlien (1990), Perseus Digital Library (`gr-912`) |
| Gigantomachy: Giants in Hesiod | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-913`) |
| Typhon: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-914`) |
| Typhon: Pythian 1 | 470 BCE | Pindar, Pythian 1.15–28, trans. Diane Arnson Svarlien (1990), Perseus Digital Library (`gr-914`) |
| Muses: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-915`) |
| Moirai: In Hesiod | c. 700 BCE | Liana Miate, “Fates,” World History Encyclopedia, published 16 December 2022 (`gr-916`) |
| Erinyes: In Hesiod | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-917`) |
| Erinyes: Eumenides | 458 BCE | Z. Ambrose, review of Die “Eumeniden” des Aischylos und der Areopag , by Maximilian Brau… (`gr-917`) |
| nymph: In the Odyssey | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-918`) |
| centaur: In Homer | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-919`) |
| Greek underworld: In Homer | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-920`) |

## Heroes and the epic cycle (confirmed by B97 – B101, `gr-921` – `gr-965`)

| event or person | the collection says | source |
|---|---|---|
| hero: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-921`) |
| Heracles: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-922`) |
| Labours of Heracles: Temple built | 470 – 456 BCE | Museum of Classical Archaeology, University of Cambridge, “Temple of Zeus at Olympia, me… (`gr-923`) |
| Nemean lion: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-924`) |
| Lernaean Hydra: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-925`) |
| Perseus: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-926`) |
| Perseus: Pindar’s ode | 490 BCE | Chris Eckerman, review of Pindar’s Pythian Twelve: A Linguistic Commentary and a Compara… (`gr-926`) |
| Medusa: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-927`) |
| Medusa: Corinthian bowl | c. 625 BCE | Kathryn Topper, review of Medusa: In the Mirror of Time , by David Leeming, Bryn Mawr Cl… (`gr-927`) |
| Medusa: Corfu pediment | c. 580 BCE | Museum of Classical Archaeology, Cambridge, “Corcyra, Temple of Artemis, West Pediment,” cast no. 12 (`gr-927`) |
| Medusa: Pindar’s ode | 490 BCE | Chris Eckerman, review of Pindar’s Pythian Twelve: A Linguistic Commentary and a Compara… (`gr-927`) |
| Theseus: Delphi’s order | 476 – 475 BCE | Plutarch, Life of Theseus 36, trans. Bernadotte Perrin, Loeb Classical Library (Cambridg… (`gr-928`) |
| Ariadne: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-930`) |
| Jason: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-932`) |
| Jason: Pythian 4 race | 462 BCE | Pindar, Pythian 4, trans. Diane Arnson Svarlien (1990), Perseus Digital Library (`gr-932`) |
| Argonauts: Odyssey composed | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-933`) |
| Argonauts: Pythian 4 race | 462 BCE | Pindar, Pythian 4, trans. Diane Arnson Svarlien (1990), Perseus Digital Library (`gr-933`) |
| Golden Fleece: Pythian 4 race | 462 BCE | Pindar, Pythian 4, trans. Diane Arnson Svarlien (1990), Perseus Digital Library (`gr-934`) |
| Medea: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-935`) |
| Medea: Pythian 4 race | 462 BCE | Pindar, Pythian 4, trans. Diane Arnson Svarlien (1990), Perseus Digital Library (`gr-935`) |
| Medea: Euripides’ play | 431 BCE | Markus Dubischar, review of Euripides: Medea , by William Allan, Bryn Mawr Classical Rev… (`gr-935`) |
| Bellerophon: Iliad composed | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-936`) |
| Pegasus: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-937`) |
| Pegasus: Early stater | c. 540 BCE | Paul and Alexandra Canellopoulos Museum, “Corinthian Silver Stater,” (`gr-937`) |
| Oedipus: Odyssey composed | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-938`) |
| Sphinx: Hesiod writing | c. 700 BCE | Timothy Howe, review of Hesiod’s Ascra , by Anthony T. Edwards, Bryn Mawr Classical Revi… (`gr-939`) |
| Amphiaraus: Cult introduced | 424 – 414 BCE | Maria Elena Gorrini, review of Amphiaraos: guerrier, devin et guérisseur , by Pierre Sin… (`gr-940`) |
| Epigoni: In Homer | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-941`) |
| Judgement of Paris: In Homer | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-942`) |
| Judgement of Paris: Chigi Vase | c. 650 BCE | Barry B. Powell, review of Image and Myth: A History of Pictorial Narration in Greek Art… (`gr-942`) |
| Helen: In Homer | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-943`) |
| Trojan War: In Homer | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-944`) |
| Agamemnon: In Homer | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-945`) |
| Achilles: Iliad composed | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-946`) |
| mēnis: Iliad composed | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-947`) |
| Patroclus: Iliad composed | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-948`) |
| Hector: Iliad composed | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-949`) |
| Ajax the Great: Iliad composed | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-950`) |
| Odysseus: Odyssey composed | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-951`) |
| Trojan Horse: Odyssey composed | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-952`) |
| Trojan Horse: Mykonos pithos | c. 670 BCE | Barry B. Powell, review of Image and Myth: A History of Pictorial Narration in Greek Art… (`gr-952`) |
| Clytemnestra: Odyssey composed | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-955`) |
| Clytemnestra: Oresteia staged | 458 BCE | Michael Halleran, review of Aeschylus, the Oresteia , by Simon Goldhill, Bryn Mawr Class… (`gr-955`) |
| Orestes: In Homer | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-956`) |
| Apologoi: In Homer | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-957`) |
| Polyphemus: In Homer | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-958`) |
| Circe: In Homer | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-959`) |
| Siren: In Homer | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-960`) |
| Scylla: Odyssey composed | 750 – 700 BCE | Mary Lefkowitz, review of The Distaff Side: Representing the Female in Homer’s Odyssey ,… (`gr-961`) |
| Calypso: Odyssey composed | 750 – 700 BCE | Mary Lefkowitz, review of The Distaff Side: Representing the Female in Homer’s Odyssey ,… (`gr-962`) |
| Penelope: Odyssey composed | 750 – 700 BCE | Mary Lefkowitz, review of The Distaff Side: Representing the Female in Homer’s Odyssey ,… (`gr-963`) |
| Telemachus: Odyssey composed | 750 – 700 BCE | Mary Lefkowitz, review of The Distaff Side: Representing the Female in Homer’s Odyssey ,… (`gr-964`) |
| Aeneas: Iliad composed | c. 700 BCE | Carmine Pisano, review of Homer , by Barbara Graziosi, Bryn Mawr Classical Review 2017.1… (`gr-965`) |
| Aeneas: Aphrodite hymn | c. 675 BCE | Ingrid Holmberg, review of The Homeric Hymns , by Susan C. Shelmerdine, Bryn Mawr Classi… (`gr-965`) |

## Cult, oracles and festivals (confirmed by B102 – B105, `gr-966` – `gr-1000`)

| event or person | the collection says | source |
|---|---|---|
| Greek temple: Orders begin | c. 600 BCE | Barbara A. Barletta, review of Sanctuaries and the Sacred in the Ancient Greek World , b… (`gr-968`) |
| Delphic amphictyony: Speech given | 330 BCE | Johannes Engels, review of Demosthenes of Athens and the Fall of Classical Greece , by I… (`gr-983`) |
| crown games: Pythian founded | 586 or 582 BCE | William Childs, review of Olympia 1875–2000: 125 Jahre deutsche Ausgrabungen , ed. Helmu… (`gr-985`) |
| Panathenaia: Greater festival | 566 BCE | Marion Meyer, review of Serving Athena: The Festival of the Panathenaia and the Construc… (`gr-986`) |
| Panathenaia: Hipparchus slain | 514 BCE | Donald Lateiner, review of The Tyrant-Slayers of Ancient Athens: A Tale of Two Statues ,… (`gr-986`) |
| Asclepius: Reached Athens | 420 BCE | Heidi Marx-Wolf, review of Asklepios, Medicine, and the Politics of Healing in Fifth-Cen… (`gr-995`) |
| Epidaurus: Cult to Athens | 420 BCE | Heidi Marx-Wolf, review of Asklepios, Medicine, and the Politics of Healing in Fifth-cen… (`gr-996`) |
| Epidaurus: Tholos begun | c. 365 BCE | Margaret M. Miles, review of The Thymele at Epidauros: Healing, Space, and Musical Perfo… (`gr-996`) |
| incubation: Wealth staged | 388 BCE | Carl Anderson, review of Aristophanes Wealth , by Alan H. Sommerstein, Bryn Mawr Classic… (`gr-997`) |
| Greek funerary practice: Solon’s laws | 594/593 BCE | David Whitehead, review of Athenian Democratic Origins and Other Essays , by G. E. M. de… (`gr-999`) |
| Greek funerary practice: Public funeral | 431 BCE | Balbina Baebler, review of The Birth of the European Identity: The Europe-Asia Contrast … (`gr-999`) |
| curse tablet: Early spread | c. 500 – 250 BCE | Martin Dreher, review of In Blood and Ashes: Curse Tablets and Binding Spells in Ancient… (`gr-1000`) |

## Events and reigns (to be confirmed as each deck's batch reaches it)

The standard dates, as the collection already carries them; each will be checked against the card's own
sources when its batch comes round, and a disputed one given as a range.

| event or person | date |
|---|---|
| Draco's laws | 621 BCE (621/620 BCE as an archon year; confirmed by B30–B32, `gr-283`, `gr-284`) |
| Draco’s laws | 621 BCE (621/620 BCE as an archon year); replaced by Solon 594/593 BCE except on killing | Joyce 2024 (review); Rackham’s note to Politics 1274b; Attic Inscriptions Online (`gr-283`, `gr-284`) |
| Hektemoroi | freed by Solon, probably 594/593 BCE | Whitehead 2004 (review); Sagstetter 2013 (`gr-285`) |
| Solon’s archonship | 594/593 BCE, “probably”; a minority puts the reforms in the 580s or 570s BCE | Blok and Krul 2017, 607 n. 1; Sagstetter 2013, 23–24 (`gr-286`) |
| Peisistratus’ first tyranny | 561/560 BCE, archonship of Comeas | Sagstetter 2013, 24; Constitution of the Athenians 14 (`gr-286`) |
| Seisachtheia | probably 594/593 BCE, Solon’s archonship | Blok and Krul 2017, 607 n. 1; Constitution of the Athenians 6 (`gr-287`) |
| Solon’s property classes | “presumably” 594/593 BCE; archonship opened to the zeugitai 457 BCE | Okada 2017, 17; Valdés Guía 2022, 49 (`gr-288`) |
| Solon's archonship | 594/593 BCE (confirmed by B30–B32, `gr-281` – `gr-296`) |
| Athenian party strife after Solon | no archon 590/589 and 586/585 BCE; Damasias archon from 582/581 BCE; ten archons about 580 BCE (579/578 BCE in Figueira); Peisistratus’ first tyranny 561/560 BCE | Figueira 1984; Goušchin 2016 (`gr-296`) |
| Eupatridae | Solon’s reform 594/593 BCE; the ten archons after Damasias about 580 BCE (Figueira: 579/578 BCE) | Whitehead 2004 (review); Figueira 1984 (`gr-281`) |
| Peisistratus | first seized power 561/560 BCE; final return usually 546/545 BCE; died 528/527 BCE | Anderson 2006 (review); Ruebel 1973 (`gr-297`) |
| Peisistratus’ three bids for power | 561/560 BCE; second 556/555 BCE (Lavelle) or 550/549 BCE (Ruebel); Pallene 546/545 BCE, or c. 534/533 BCE (Ruebel) | Ruebel 1973; Anderson 2006 (review) (`gr-298`) |
| Hipparchus | killed 514 BCE; the surviving Koropi herm c. 525 – 514 BCE; year of birth unknown; Hippias, not he, the ruling tyrant | AIO, IG I³ 1023; Thucydides 6.54–55 (`gr-301`) |
| Spartan intervention at Athens | siege 508/507 BCE (one history puts Cleomenes' arrival shortly before midsummer 507 BCE); Eleusis spring 506 BCE | Kulesza 2022, 180–81 (`gr-306`) |
| Isagoras | archon 508/507 BCE; Eleusis 506 BCE | Develin 1989, 49–60; Kulesza 2022, 180–81 (`gr-307`) |
| Cleisthenic tribes | created 508/507 BCE; two Macedonian tribes added 307/306 BCE and abolished 200 BCE | Shear 1970, 145–222 (`gr-309`) |
| Deme | made a unit of the state 508/507 BCE; 139 demes is the usual modern count for classical times, disputed; Strabo gives 170 or 174 | Cecchet 2017, 52 n. 9 (`gr-310`) |
| trittys | 30 groups, 508/507 BCE; equal or unequal size disputed; system usually held to last unchanged to 307/306 BCE | Traill 1978; AIO, IG II³ 4, 26; Hansen 1983 (`gr-311`) |
| isonomia | earliest trace the Harmodius song, c. 500 BCE; Alcmaeon c. 500 – 450 BCE, attribution of the word disputed | Smyth 1900; Huffman, SEP (`gr-313`) |
| Hippias expelled | 510 BCE (confirmed by `gr-300` and `gr-305`; Ruebel gives the archon year of Harpactides as 511/510 BCE) |
| Cleisthenes' reforms | 508/507 BCE (confirmed by B32–B34, `gr-306` – `gr-314`) |
| ostracism | law 508/507 BCE or soon after, or 488/487 BCE on Androtion’s account; first used 488/487 BCE; last used c. 416 BCE | Barbato 2021; Hooper 2023 (review) (`gr-314`) |
| Croesus | reigned c. 560 – 547 BCE by the usual dating; a recent view (Wallace 2016, accepted by Thonemann) puts his accession in the mid-580s BCE; Sardis taken 547 BCE, or 546 BCE | Thonemann 2016, 152 n. 1; Cahill 2010; Shahbazi 1993 (`gr-226`) |
| Weight standards | mainland Greek coinage begins in the second half of the 6th century BCE; Euboea on the Aeginetan standard after 371 BCE, on a reduced Attic one from 357 BCE | Psoma 2015, 95 and 104 (`gr-227`) |
| Cyrus II | c. 559 – 530 BCE (confirmed by B41, `gr-382`) |
| Darius I | king from 29 September 522, died October 486 BCE | Schmitt, Bisotun iii; Shahbazi, Darius iii (`gr-386`) |
| Behistun | carving begun early 520 BCE, last additions c. 519 BCE or later (not 521 – 519) | Schmitt, Bisotun iii (`gr-386`) |
| Persepolis | site chosen c. 518 BCE (not 520 – 515) | Shahbazi, Persepolis 2009 (`gr-386`) |
| Satrapies | reform of Darius I c. 519 BCE; governors already under Cyrus | Dandamayev, Achaemenid Taxation; Herodotus 3.120 (`gr-387`) |
| Persian army | Xerxes’ army of 480 BCE: 1,700,000 foot in Herodotus 7.60; 50,000–100,000 in recent estimates | Forisek 2023 (`gr-389`) |
| Immortals | attested by name in Herodotus 7.83, 7.211, 8.113, Curtius 3.3.13 and Heracleides of Cyme | Schmitt 2004 (`gr-390`) |
| Scythian campaign | c. 513 BCE; proposals run from 519 to 512 BCE, and general opinion centres on 513 BCE | Kaya and Yazgı 2021 (the pin’s range 520 – 507 rested on a page that no longer opens) (`gr-391`) |
| Aristagoras | Naxian exiles 500 BCE; Naxos and revolt 499 BCE; death c. 497 BCE (497/496 in Badian) | Tozzi, Iranica; Badian, Iranica (`gr-392`) |
| Histiaeus | Danube bridge c. 513 BCE; sent west c. 497 BCE; executed c. 493 BCE | Badian, Iranica; Nudell 2023, 16 (`gr-393`) |
| Ionian Revolt | 499 – 493 BCE; Sardis 498; Cyprus regained 497; Lade and Miletus 494 (Badian puts Lade in 495); settlement 493; Mardonius in Ionia 492 BCE | Nudell 2023, 13–17; Badian, Iranica (`gr-394`) |
| Burning of Sardis | 498 BCE (Badian; Nudell; Schmitt); 499 BCE in the Sardis Expedition essays | Badian, Iranica; Nudell 2023 (`gr-395`) |
| Battle of Lade | 494 BCE usual (Schmitt: autumn 494 BCE); 495 BCE in Badian; the exact day on Livius (20 October 494) is given without evidence and is not used | Schmitt; Badian; Lendering (`gr-396`) |
| Fleets at Lade | 353 Greek and 600 Persian, by Herodotus; 600 is his standard figure for a Persian fleet | Herodotus 6.8–9; Rhodes 2013, 8 (`gr-396`) |
| sack of Miletus | 494 BCE, in the sixth year of the revolt | Herodotus 6.18; Badian (`gr-397`) |
| burning of Didyma | 494 BCE by Herodotus, under Xerxes by Strabo; open, and one historian denies any burning | Masturzo 2025; Nawotka 2023 (`gr-397`) |
| The Capture of Miletus | after 494 BCE: usually c. 493/492 BCE, after 480 BCE (478/477 BCE) in Badian and Ryan; no ancient date | Badian 1996, 57–60; Ryan 2006 (`gr-398`) |
| Mardonius | marriage to a daughter of Darius attested in March 495 BCE, so “lately married” in 492 BCE is doubtful | Lendering, on Persepolis Fortification tablet 684 (`gr-399`) |
| Darius’ heralds in Greece | 491 BCE usual; 493/492 BCE in Rhodes and Forrest; their historicity is disputed | Schmitt; Rhodes 2013, 8; Zahrnt 1992, 276–79 (`gr-400`) |
| Xerxes I | 486 – 465 BCE (confirmed by B44, `gr-414`) |
| Ionian Revolt | 499 – 494 BCE (Lade 494 BCE); the last resistance crushed 493 BCE (confirmed by B42, `gr-394`, `gr-396`; Badian dates Lade 495 BCE) |
| Marathon | 490 BCE (confirmed by B43, `gr-403`) |
| Thermopylae, Artemisium, Salamis | 480 BCE (confirmed by B45, `gr-422`, `gr-426`, `gr-430`) |
| Plataea, Mycale | 479 BCE (confirmed by B46, `gr-435`, `gr-437`) |
| Delian League founded | 478 – 477 BCE, written 478/477 BCE as an archon year (confirmed by B48, `gr-451`) |
| Eurymedon | c. 466 BCE (470/469 – 466 BCE; confirmed by B49, `gr-458`, which gives 466 and 470/469 BCE as two rows) |
| Peloponnesian War | 431 – 404 BCE (confirmed by B55 – B61, `gr-521` – `gr-585`) |
| Peace of Nicias | 421 BCE (confirmed by B56, `gr-545`) |
| Sicilian Expedition | 415 – 413 BCE (confirmed by B57, `gr-552`) |
| Aegospotami | 405 BCE (confirmed by B60, `gr-577`) |
| Socrates executed | 399 BCE (confirmed by B65–B66, `gr-627`, `gr-629`, `gr-630`) |
| Leuctra | 371 BCE (confirmed by B70, `gr-671`; `gr-668` – `gr-672` agree) |
| Philip II | 359 – 336 BCE (confirmed by B72–B73, `gr-695` – `gr-700`) |
| Chaeronea | 338 BCE (confirmed by B73, `gr-699`; `gr-670`, `gr-692` – `gr-695` agree) |
| Alexander III | born 356 BCE; reigned 336 – 323 BCE (confirmed by B74 – B76, `gr-701`, `gr-704`, `gr-706`) |
| Granicus, Issus, Gaugamela | 334, 333 and 1 October 331 BCE (confirmed by B75, `gr-711`, `gr-715`, `gr-722`) |
| Tyre and Gaza | 332 BCE (confirmed by B75, `gr-717`, `gr-718`) |
| Death of Alexander | June 323 BCE (10 or 11 June: the cards print both days as disputed, Dec 2026; `gr-701`, `gr-747`) |
| Lamian War and Crannon | 323 – 322 BCE; Crannon 322 BCE (confirmed by B79, `gr-755`, `gr-756`) |
| Perdiccas killed, Triparadisus | 320 BCE by the low chronology, 321 BCE by the high one (disputed; since Dec 2026 every card prints both, `gr-751`, `gr-753`, `gr-754`, `gr-759`, and `eg-565`) |
| Raphia | 22 June 217 BCE, from 10 Pachon of year 5 in the priests’ decree (`gr-794`); the year on `gr-767` and `gr-792` |
| Sellasia | summer 222 BCE (June or July; Plutarch's Loeb note has June 221; `gr-798`) |
| Ipsus | 301 BCE (confirmed by B80, `gr-761`, `gr-762`, `gr-765`, `gr-768`) |
| Sack of Corinth | 146 BCE (confirmed by B90, `gr-864`; `gr-859`, `gr-863`, `gr-865`, `gr-877` agree) |
| Actium | 31 BCE (confirmed by B91, `gr-874`; `gr-875`, `gr-876`) |
| Death of Cleopatra VII, end of Ptolemaic rule | 30 BCE (confirmed by B91 – B92, `gr-875`, `gr-876`; `gr-801`) |
| Epicurus' school at Athens | 307/306 BCE; Epicurus died 270 BCE, or 271 or 270 by a second reckoning (confirmed by B87, `gr-841` – `gr-843`) |
| Pyrrhic War | 280 – 275 BCE; Sicily 278 – 276; Tarentum falls 272 (confirmed by B89, `gr-847`; `gr-846` dates Pyrrhus' death at Argos 272) |
| Cynoscephalae | 197 BCE (confirmed by B89, `gr-853`; `gr-851`, `gr-855` agree) |
| Treaty of Apamea | 188 BCE (confirmed by B90, `gr-857`, `gr-858`; Magnesia: winter of 190/189 BCE, probably January 189, `gr-856`, `gr-857`, as `rm-247`) |
| Pydna | 168 BCE (confirmed by B90, `gr-848`, `gr-860`, `gr-861`) |
| Sulla takes Athens | 1 March 86 BCE, after the siege of 87 – 86 (confirmed by B91, `gr-869`, `gr-870`) |

```chronology-pins
gr-001: 3100; 1050; 1900; 1200
gr-002: 3100; 2000; 2650; 2400
gr-003: 3100; 2000; 2700; 2400
gr-004: 2750; 2250
gr-005: 3100; 2050
gr-006: 3100; 1050; 1900; 1750; 1470
gr-007: 1851; 1884; 1908; 1900; 1931; 1941
gr-008: 6900; 6600; 1900; 1375
gr-009: 1900; 1750; 1470; 1375
gr-010: 1470; 1375
gr-011: 1900; 1750; 1470; 170; 150; 1908
gr-012: 1900; 1700; 1450; 1375; 1200
gr-013: 1750; 1470
gr-014: 1750; 1490
gr-015: 1900; 1750; 1925; 1700
gr-016: 1750; 1470; 1720; 1490
gr-017: 1900; 1470
gr-018: 1900; 1470
gr-019: 1900; 1700
gr-020: 1800; 1450
gr-021: 1700; 1908
gr-022: 1750; 1470
gr-023: 1450; 1400
gr-024: 1700; 1600
gr-025: 1900; 1750
gr-026: 1500; 1470
gr-027: 1900; 1750
gr-028: 1900; 1750; 1470
gr-029: 1900; 1075
gr-031: 2200
gr-032: 1900; 1075
gr-033: 1370; 1320; 1903
gr-034: 2200; 2050; 1400; 1200
gr-035: 3000; 1900
gr-036: 1900; 1400
gr-037: 2000
gr-038: 3100; 1200; 1470
gr-039: 1750; 1470
gr-040: 1450
gr-041: 3000; 1850; 1470
gr-042: 4500; 1610; 1540
gr-043: 1610; 1540
gr-044: 1610; 1540
gr-045: 1610; 1540
gr-046: 1900; 1800
gr-047: 1765; 1479; 1425
gr-048: 1750; 1375
gr-049: 2000; 1470
gr-050: 1490; 1470
gr-051: 1470; 1375
gr-052: 1390; 1370; 1375; 1250
gr-053: 1375; 1200; 1075
gr-054: 650; 145; 140
gr-055: 2000; 900; 600
gr-056: 1650; 1100; 1400; 1200
gr-057: 1822; 1873; 1876; 1890
gr-058: 1650; 1500; 1350; 1200; 468
gr-059: 1250
gr-060: 1600; 1500; 1876; 1877
gr-061: 1650; 1550
gr-062: 1600; 1500; 1876
gr-063: 1650; 1500
gr-064: 1700; 1600; 1525; 1275; 1250
gr-065: 1350; 1250
gr-066: 1350; 1200
gr-067: 1200
gr-068: 1300; 1200; 1180
gr-069: 1400; 1200
gr-070: 1250; 1200
gr-071: 1300; 1250; 1200
gr-072: 1400; 1200
gr-073: 1400; 1200; 1250
gr-074: 1400; 1200; 1952
gr-075: 1952; 1953
gr-076: 1400; 1200
gr-077: 1200; 1180; 1939
gr-078: 1400; 1200
gr-079: 1400; 1200
gr-080: 1400; 1200
gr-081: 1400; 1200
gr-082: 1400; 1200
gr-083: 1400; 1200
gr-084: 1400; 1200
gr-085: 1400; 1200
gr-086: 1400; 1200
gr-087: 1650; 1500; 1400; 1200
gr-088: 1400; 1960
gr-089: 1850; 1700; 1200
gr-090: 1600; 1500; 1450; 1400
gr-091: 1300; 1200
gr-092: 1500; 1400; 1889
gr-093: 1600; 1200
gr-094: 1320; 1984; 1994
gr-095: 1400; 1200
gr-096: 1400; 1200
gr-097: 1450; 1200
gr-098: 1400; 1315; 1200
gr-099: 1300; 1250; 1200; 1100; 1931
gr-100: 1350; 1200
gr-101: 1200
gr-102: 3000; 1750; 1200; 334
gr-103: 1300; 1230; 1180
gr-104: 1500; 1400; 1250; 1175
gr-105: 480; 334
gr-106: 1400; 1209; 1280
gr-107: 1250; 1150; 1200; 1175; 1198; 1196
gr-108: 1219; 1208; 1188; 1177
gr-109: 1200; 1180
gr-110: 1200; 1050; 1150; 1125
gr-111: 1050; 700; 900; 1000
gr-112: 1070; 1000
gr-113: 1050; 900; 1020; 1000; 950
gr-114: 900; 700; 760
gr-115: 1200; 1100; 1000
gr-116: 2100; 1050; 825; 700
gr-117: 950
gr-118: 1600; 1200; 1075; 750
gr-119: 1015; 925; 700
gr-120: 1200; 900
gr-121: 1200; 1100; 1050; 1000; 760; 700
gr-122: 2000; 1700; 1070
gr-123: 500; 431; 430; 1870
gr-124: 760; 750
gr-125: 900; 760; 700
gr-126: 800; 600; 500; 400; 100
gr-127: 1300; 1200; 700
gr-128: 760; 640
gr-129: 1795; 1933; 1935; 1960
gr-130: 760; 640; 400; 200; 900; 1000
gr-131: 760; 630
gr-132: 750; 700
gr-133: 1928; 1933; 1935; 1960
gr-134: 560; 510; 504; 501
gr-135: 1000; 800
gr-139: 1400; 1200; 306
gr-140: 700
gr-141: 700; 650
gr-142: 700; 650
gr-143: 700
gr-144: 800; 750; 500
gr-145: 1000
gr-146: 740; 1871
gr-147: 730; 720
gr-148: 780; 760; 750
gr-149: 800; 738; 539; 301
gr-150: 950; 780
gr-151: 920; 875; 800; 600
gr-152: 1050
gr-154: 1200; 1104
gr-155: 462
gr-156: 1400; 1200; 400; 300
gr-157: 1050; 950; 200
gr-158: 707; 673; 312; 310
gr-159: 800; 300; 1871; 1876
gr-160: 408; 371
gr-161: 800; 700; 650; 323
gr-162: 426
gr-163: 776; 470; 456; 430
gr-164: 586; 582; 548; 373
gr-165: 1700; 680; 570; 530
gr-166: 800; 525; 500; 146
gr-167: 800; 700; 675
gr-168: 900; 700; 600
gr-169: 950; 850; 750; 700; 710; 680
gr-170: 800; 700; 750
gr-171: 650; 600; 200
gr-172: 350; 300
gr-173: 447; 438
gr-174: 600; 500
gr-175: 451; 431
gr-176: 508; 307; 224
gr-177: 621; 396
gr-178: 363
gr-179: 594
gr-180: 725; 650
gr-181: 700; 500; 418; 371
gr-182: 720; 700
gr-183: 700; 580; 500; 475
gr-184: 720; 700; 500; 1947
gr-185: 650; 640; 1882
gr-186: 650
gr-187: 657; 627
gr-188: 627; 587
gr-189: 733; 560; 540; 146; 44
gr-190: 600; 207; 102; 66; 68
gr-191: 600; 569; 582
gr-192: 540; 522
gr-193: 550; 530
gr-194: 748
gr-195: 700; 546; 494
gr-196: 580; 550; 480; 456; 431
gr-197: 710; 680; 506; 490
gr-198: 710; 650
gr-199: 1050; 499; 494
gr-200: 1000; 499; 493
gr-201: 494
gr-202: 580; 570; 356; 1869
gr-203: 733
gr-205: 733; 630
gr-206: 630; 440; 96
gr-207: 630
gr-208: 733; 413; 212
gr-209: 728; 700; 483; 482; 213
gr-210: 688; 580; 406; 405
gr-211: 651; 628; 460; 409
gr-212: 720; 510; 444; 443
gr-213: 588; 488; 510
gr-214: 706; 380; 350; 272; 209
gr-215: 750; 740; 524; 474; 421
gr-216: 600; 49
gr-217: 575; 550; 218
gr-218: 647; 625; 600
gr-219: 660; 411; 220; 330
gr-220: 620; 580; 70; 500
gr-221: 615; 610; 570; 526
gr-222: 664; 610; 593; 592; 525
gr-223: 444; 443; 272
gr-224: 660; 630; 540; 500
gr-225: 660; 630
gr-226: 560; 547; 546
gr-228: 776; 586; 582; 573
gr-229: 776; 385
gr-230: 420; 364; 1993; 1994
gr-231: 950; 404; 371; 192
gr-233: 370; 369
gr-235: 724; 668; 370; 369
gr-236: 743; 724
gr-237: 685; 668
gr-238: 640; 637
gr-239: 464; 370; 369
gr-240: 479; 195
gr-241: 480; 371
gr-242: 222
gr-243: 776
gr-244: 650
gr-245: 506; 222
gr-246: 490; 480; 400; 360; 207; 192
gr-247: 650
gr-248: 227
gr-249: 650; 432
gr-250: 227
gr-251: 241
gr-252: 243; 227
gr-253: 396; 392; 369
gr-254: 479
gr-255: 479; 371
gr-256: 403; 390
gr-257: 418; 399
gr-258: 404
gr-259: 479; 421
gr-260: 1450; 1400; 700
gr-261: 700
gr-262: 580; 530; 575; 550
gr-265: 432; 360
gr-266: 556
gr-267: 520; 489; 510; 494
gr-268: 515; 491; 506; 480
gr-269: 547; 546
gr-270: 504
gr-271: 575; 560
gr-272: 546; 420
gr-273: 494
gr-275: 479; 419
gr-276: 480; 479
gr-277: 508
gr-278: 451
gr-279: 594; 487; 457
gr-280: 462; 390
gr-281: 594; 580
gr-282: 640; 632; 636
gr-283: 621; 594
gr-284: 621; 409
gr-285: 594
gr-286: 594; 561
gr-287: 594
gr-288: 594; 457
gr-289: 428
gr-290: 457; 428
gr-291: 594; 700; 415
gr-292: 594; 508; 411
gr-293: 594; 462
gr-294: 594
gr-295: 594; 560
gr-296: 590; 586; 582; 580; 561
gr-297: 561; 546; 528
gr-298: 561; 556; 550; 546; 534
gr-299: 560; 510; 546; 522
gr-300: 528; 510; 526; 490
gr-301: 525; 514
gr-302: 514
gr-303: 480; 477
gr-304: 525; 510
gr-305: 511; 510
gr-306: 508; 506
gr-307: 508; 506
gr-308: 525; 508
gr-309: 508; 307
gr-310: 508
gr-311: 508
gr-312: 508; 501
gr-313: 500; 450
gr-314: 508; 488; 416
gr-315: 508
gr-316: 530; 515; 510; 522
gr-317: 525; 500; 480; 406
gr-318: 483; 1864; 1977
gr-319: 483; 480
gr-320: 700; 590; 506; 481; 431
gr-321: 800; 479; 776; 700
gr-322: 700; 600
gr-323: 700; 550
gr-324: 500
gr-325: 540; 530
gr-326: 570; 1844; 1845; 1900
gr-327: 575; 550; 565; 560
gr-328: 560; 515; 525
gr-329: 550; 1829
gr-330: 530; 520; 500; 300
gr-331: 530; 515
gr-332: 650; 625; 500; 490
gr-333: 650; 630; 540; 490; 480
gr-334: 560; 550; 500
gr-335: 530; 525; 1886
gr-336: 530; 520; 1937
gr-337: 570; 560; 1864; 1887
gr-338: 690; 650; 680; 675; 640
gr-339: 580; 570
gr-340: 580; 570
gr-341: 675; 640; 600; 447; 432
gr-342: 600
gr-343: 580
gr-344: 530; 525
gr-345: 700; 600; 490; 371
gr-346: 580; 500; 470; 438; 432
gr-347: 630; 610; 550; 510; 447; 438
gr-348: 610; 600; 550; 500
gr-349: 4000; 550; 530; 480
gr-350: 650; 450; 200; 100
gr-351: 700; 650; 586
gr-352: 700; 600; 540; 537
gr-353: 700; 600; 648; 647; 300; 200; 1974
gr-354: 612; 609; 602; 592
gr-355: 612; 609; 597; 579
gr-356: 428; 427
gr-357: 632; 629
gr-358: 544; 541
gr-359: 550; 500; 1554
gr-360: 564; 561
gr-361: 610; 540
gr-362: 556; 468
gr-363: 750; 700
gr-364: 514
gr-365: 572; 569; 564; 300
gr-366: 600; 400; 1788
gr-367: 625; 585; 547
gr-368: 610; 546
gr-369: 546; 528; 525
gr-370: 600; 500
gr-371: 570; 530; 490
gr-372: 450
gr-373: 570; 560; 478
gr-374: 500
gr-375: 515
gr-376: 490; 464; 460
gr-377: 500; 440
gr-378: 492
gr-379: 545; 499
gr-380: 500; 450
gr-381: 550; 330
gr-382: 600; 559; 530; 539
gr-383: 547; 546
gr-384: 546; 540
gr-385: 530; 522; 526; 525
gr-386: 522; 490; 486
gr-387: 519
gr-388: 509; 494
gr-389: 480
gr-390: 480
gr-391: 513
gr-392: 499; 497
gr-393: 513; 497; 493
gr-394: 499; 498; 494; 493
gr-395: 498; 499
gr-396: 494; 495
gr-397: 494
gr-398: 511; 508; 476
gr-399: 492
gr-400: 507; 491; 493
gr-401: 490; 480
gr-402: 490; 480; 479
gr-403: 490
gr-404: 524; 523; 493; 492; 490; 489
gr-405: 490
gr-406: 490
gr-407: 490; 1890; 1891
gr-408: 490
gr-409: 525; 493; 492; 480; 459
gr-410: 483; 482
gr-411: 483; 482
gr-412: 483; 482; 480; 479; 478; 477; 467
gr-413: 483; 482; 480
gr-414: 486; 484; 480; 465
gr-415: 480
gr-416: 483; 480
gr-417: 483; 480; 479
gr-418: 481; 480; 479; 463; 461
gr-419: 481; 480
gr-420: 481; 480
gr-421: 480
gr-422: 480
gr-423: 490; 480
gr-424: 480
gr-425: 480; 479
gr-426: 480
gr-427: 480; 479
gr-428: 480; 300; 250; 1960
gr-429: 480; 479
gr-430: 480
gr-431: 480; 479
gr-432: 480
gr-433: 480
gr-434: 480; 479
gr-435: 479
gr-436: 480; 479; 478; 471; 474; 466
gr-437: 479
gr-438: 479; 478; 356; 1700
gr-439: 479
gr-440: 484; 444; 443; 430; 429; 413
gr-441: 480; 472
gr-442: 491; 479
gr-443: 800; 300
gr-444: 479; 478
gr-445: 493; 492; 479; 477; 404; 394
gr-446: 480
gr-447: 491; 485; 480; 478
gr-448: 480
gr-449: 490
gr-451: 478; 477; 454; 453; 404
gr-452: 478; 477; 454; 453; 413
gr-453: 478; 477; 454; 453; 425; 424; 413
gr-454: 478; 477; 421
gr-455: 510; 478; 461; 450
gr-456: 476; 475; 477
gr-457: 476; 475; 470; 469; 374; 373
gr-458: 469; 466
gr-459: 470; 467
gr-460: 465; 463
gr-461: 464; 469; 468; 460; 455
gr-462: 464; 469; 468
gr-463: 462; 461
gr-464: 461; 457
gr-465: 462; 461
gr-466: 462; 461; 458
gr-467: 495; 429
gr-468: 462; 461; 403
gr-469: 500; 460
gr-470: 470; 406
gr-471: 462; 461
gr-472: 462; 461; 425
gr-473: 501; 500
gr-474: 451; 450; 445; 444; 429
gr-475: 460; 446; 445
gr-476: 457; 458
gr-477: 457; 458; 446
gr-478: 460; 454; 457
gr-479: 454; 453
gr-480: 449
gr-481: 446; 445; 431
gr-482: 506; 378; 377; 365
gr-483: 454; 453; 418; 417
gr-484: 414
gr-485: 440; 439; 441
gr-486: 478; 477; 454; 449; 404
gr-487: 493; 492; 330; 329
gr-488: 460; 404; 394; 393; 392; 391
gr-489: 500; 480
gr-490: 526; 525
gr-491: 407; 358; 357; 340
gr-492: 411; 410
gr-494: 450; 447; 432; 437
gr-495: 447; 432
gr-496: 438; 437
gr-497: 438; 437
gr-498: 443; 438; 1802
gr-499: 447; 438; 1687
gr-500: 450; 438; 447; 432
gr-501: 437; 1645
gr-502: 421; 409
gr-503: 530; 409; 1979
gr-504: 427; 1686; 1835
gr-505: 480; 449; 421; 415
gr-506: 446; 440; 86
gr-507: 449; 395
gr-508: 431
gr-509: 425
gr-510: 451; 431
gr-511: 6; 413
gr-512: 6; 414; 367
gr-513: 387; 374; 355
gr-514: 480; 1931
gr-515: 470; 425
gr-516: 475; 450
gr-517: 444
gr-518: 431; 413; 1897
gr-519: 434; 433; 405
gr-520: 425
gr-521: 431; 421; 413
gr-522: 460; 424; 411; 404
gr-524: 627; 435
gr-525: 433
gr-526: 480; 432; 430; 356
gr-527: 446; 432; 431
gr-528: 432; 431
gr-529: 431; 430; 423
gr-530: 469; 431; 427
gr-531: 431
gr-532: 431; 404
gr-533: 430; 427
gr-534: 430; 429
gr-535: 427; 425; 422
gr-536: 428; 427
gr-537: 427
gr-538: 429; 428; 427
gr-539: 425
gr-540: 425
gr-541: 431; 424; 422
gr-542: 437; 424; 357
gr-543: 422
gr-544: 476; 424; 422
gr-545: 421; 413
gr-546: 469; 421; 415; 413
gr-547: 450; 415; 407; 404
gr-548: 418
gr-549: 420; 418
gr-550: 416
gr-551: 416
gr-552: 415; 413
gr-553: 418; 415; 307
gr-554: 415
gr-555: 427; 415
gr-556: 414; 413
gr-557: 414; 413
gr-558: 413
gr-559: 426; 425; 413
gr-560: 413
gr-561: 413; 412; 405
gr-562: 425; 413
gr-563: 413; 412
gr-564: 413; 412; 401; 395
gr-565: 413; 394; 373
gr-566: 420; 412
gr-567: 411
gr-568: 411; 411
gr-569: 411; 410
gr-570: 412; 411
gr-571: 411
gr-572: 410
gr-573: 410; 400
gr-574: 406
gr-575: 406
gr-576: 406; 405; 404; 395
gr-577: 405
gr-578: 405; 404
gr-579: 404
gr-580: 404; 394
gr-581: 404; 403
gr-582: 460; 415; 404; 403
gr-583: 411; 404; 395; 389
gr-584: 403
gr-585: 403; 401
gr-586: 480; 431; 338
gr-587: 405; 386; 338
gr-588: 473
gr-590: 540; 536
gr-591: 525; 484; 458; 456
gr-592: 458
gr-593: 460; 440
gr-594: 467
gr-595: 497; 468; 441; 406
gr-596: 440; 420
gr-597: 442
gr-598: 460
gr-599: 409
gr-600: 485; 455; 441; 406
gr-601: 431
gr-602: 405
gr-603: 415
gr-604: 428
gr-605: 500
gr-606: 486; 425
gr-607: 427
gr-608: 423
gr-609: 411
gr-610: 405
gr-611: 414
gr-612: 500; 350
gr-614: 458; 350
gr-616: 508; 411; 316; 307
gr-619: 430; 401; 355
gr-620: 411; 358
gr-621: 401; 400; 360
gr-622: 450
gr-623: 490; 444; 420
gr-624: 485; 427; 380
gr-625: 399
gr-631: 399; 371
gr-632: 460
gr-636: 500
gr-637: 450
gr-638: 500; 428
gr-639: 460
gr-641: 307
gr-642: 480
gr-643: 480; 477
gr-644: 485; 1865; 1888
gr-645: 478; 1896
gr-646: 470
gr-647: 456
gr-648: 460; 1781
gr-649: 452
gr-650: 450
gr-651: 450
gr-652: 475
gr-653: 515; 510
gr-654: 520; 515; 500
gr-655: 470
gr-656: 404; 371; 394
gr-657: 395; 387; 394
gr-658: 394
gr-659: 394
gr-660: 394
gr-661: 405; 394; 393; 392
gr-662: 387; 386
gr-663: 400; 396; 360
gr-664: 395
gr-665: 382; 379
gr-666: 379
gr-667: 378; 373; 338
gr-668: 371; 369; 362
gr-669: 379; 375; 364
gr-670: 379; 375; 338
gr-671: 371
gr-672: 371; 369; 367; 364
gr-673: 370; 369
gr-674: 371; 367
gr-675: 362
gr-676: 357; 355
gr-677: 428; 427; 424; 423; 380; 348; 347
gr-678: 380; 86
gr-679: 380; 370
gr-682: 384; 335; 322
gr-683: 335; 86
gr-684: 335
gr-686: 322
gr-687: 323
gr-688: 330
gr-689: 436; 346; 338
gr-690: 411; 322
gr-691: 459; 404; 403
gr-692: 384; 330; 322
gr-693: 351; 341
gr-694: 390; 346; 330
gr-695: 383; 359; 338; 336
gr-696: 359; 168
gr-697: 359
gr-698: 356; 352; 346
gr-699: 338
gr-700: 337; 336; 323
gr-701: 356; 336; 331; 323
gr-702: 357; 317; 316; 315
gr-703: 336
gr-704: 336
gr-705: 335; 315
gr-706: 334; 323
gr-707: 334; 331; 330
gr-708: 334; 331
gr-709: 400; 336; 333; 330
gr-710: 334
gr-711: 334
gr-712: 334; 332
gr-713: 334
gr-714: 333
gr-715: 333
gr-716: 380; 336; 333; 331; 330
gr-717: 332
gr-718: 332
gr-719: 3100; 526; 525; 404; 343; 332; 331
gr-720: 332; 331
gr-721: 570; 526; 331
gr-722: 331
gr-723: 331
gr-724: 4700; 4350; 646; 331
gr-725: 520; 515; 330
gr-726: 330
gr-727: 330
gr-728: 330; 329; 328
gr-729: 330
gr-730: 327
gr-731: 330
gr-732: 330; 325
gr-733: 330; 328
gr-734: 327
gr-735: 370; 334; 327
gr-736: 329; 327
gr-737: 327; 323; 316; 311; 309; 310
gr-738: 327; 326; 325
gr-739: 326
gr-740: 326; 318; 317
gr-741: 326
gr-742: 325
gr-743: 325; 324
gr-744: 324
gr-745: 324
gr-746: 330; 324
gr-747: 323
gr-748: 329
gr-749: 329; 300
gr-750: 1833
gr-751: 323; 321; 320; 306; 281
gr-752: 323
gr-753: 323; 321; 320
gr-754: 399; 334; 331; 330; 321; 320; 319
gr-755: 323; 322
gr-756: 322
gr-757: 750; 100; 322
gr-758: 361; 323; 316; 315
gr-759: 321; 320
gr-760: 316; 311; 309; 305; 306; 297; 298
gr-761: 382; 333; 321; 320; 306; 301
gr-762: 337; 336; 307; 306; 294; 288; 283; 282
gr-763: 305; 304
gr-764: 292; 280; 227; 226
gr-765: 301
gr-766: 367; 323; 305; 304; 306; 283; 282
gr-767: 323; 30; 217
gr-768: 358; 354; 312; 311; 305; 301; 281
gr-769: 312; 311; 300; 190; 141; 64; 63
gr-770: 306; 294; 288; 277; 276; 168
gr-771: 361; 351; 323; 305; 288; 287; 285; 281
gr-772: 281
gr-773: 306; 30
gr-774: 404; 307; 306; 272; 271
gr-775: 306; 295; 285
gr-776: 316; 300; 299; 281; 280; 275; 270; 268
gr-777: 267; 266; 246; 245; 221
gr-778: 261; 246
gr-779: 301
gr-780: 300; 150; 64
gr-781: 311; 300; 141; 165
gr-782: 281; 261; 170; 145
gr-783: 250; 235; 208; 206; 145; 130
gr-784: 190; 180; 165; 130; 10
gr-785: 165; 130; 140; 115; 145
gr-786: 100; 200; 317; 420; 430
gr-787: 280; 279; 278
gr-788: 278; 189; 25
gr-789: 282; 241; 197; 188; 133
gr-790: 175; 150; 1878; 1886
gr-791: 197
gr-792: 242; 223; 222; 217; 212; 205; 190; 189; 187
gr-793: 274; 168; 202; 198; 170
gr-794: 217
gr-795: 279; 278; 220; 217; 212; 211; 189
gr-796: 281; 280; 251; 243; 146
gr-797: 271; 251; 245; 243; 213
gr-798: 235; 222; 227; 219
gr-799: 244; 241; 243; 242
gr-800: 350; 330; 329
gr-801: 331; 323; 30
gr-802: 304; 48; 273; 391
gr-803: 304; 145
gr-804: 300; 280; 1375; 1420
gr-805: 317; 307; 297
gr-806: 284
gr-807: 305; 240
gr-808: 270; 245
gr-809: 246
gr-810: 238
gr-811: 273
gr-813: 100
gr-815: 216; 150; 145; 144
gr-816: 280; 250
gr-817: 300
gr-818: 300; 1482
gr-819: 287; 212
gr-820: 212; 1906
gr-821: 213; 212
gr-822: 246; 221
gr-823: 360; 350; 1609
gr-824: 276; 195
gr-826: 280
gr-827: 232; 150; 1543
gr-828: 147; 127
gr-829: 294; 283; 129; 128
gr-830: 270
gr-832: 330; 260
gr-833: 305; 250
gr-834: 300; 250
gr-835: 225; 60; 70; 50
gr-837: 325; 300
gr-838: 300
gr-839: 334; 300; 262
gr-840: 280; 230; 207; 206
gr-841: 307
gr-842: 341; 323; 307; 270
gr-843: 307; 270
gr-844: 275
gr-845: 323
gr-846: 302; 288; 274; 272
gr-847: 280; 279; 275; 272
gr-848: 217; 168
gr-849: 229; 228; 219
gr-850: 214; 205
gr-851: 221; 218; 197; 179
gr-852: 200; 198; 197
gr-853: 197
gr-854: 198; 197; 196; 195
gr-855: 315; 308; 196
gr-856: 192; 188
gr-857: 190; 189
gr-858: 188
gr-859: 171; 168
gr-860: 179; 168
gr-861: 168
gr-862: 167; 149; 148
gr-863: 146
gr-864: 146; 44
gr-865: 167; 150; 146
gr-867: 167; 166; 88; 69
gr-868: 133; 129; 126
gr-869: 89; 88; 85; 63
gr-870: 87; 86
gr-871: 316; 148; 42
gr-872: 48
gr-873: 42
gr-874: 31
gr-875: 47; 44; 34; 30
gr-876: 51; 31; 30
gr-877: 27; 15; 44; 67
gr-878: 155; 214
gr-879: 230; 238
gr-880: 1397; 1400; 1415; 1484
gr-886: 700
gr-887: 700
gr-888: 700
gr-889: 700
gr-890: 1400; 1200; 700
gr-891: 1400; 1200; 700
gr-892: 1400; 1200; 700
gr-893: 700
gr-894: 700; 675
gr-895: 700
gr-896: 566; 447; 432
gr-897: 700; 675; 600; 548; 431
gr-898: 356
gr-899: 335; 325
gr-901: 700
gr-902: 1400; 1200; 700; 415
gr-903: 1400; 1200; 700
gr-904: 700
gr-905: 1938
gr-906: 700; 1980
gr-908: 700
gr-909: 700
gr-910: 700
gr-911: 700
gr-912: 466
gr-913: 700
gr-914: 700; 470
gr-915: 700
gr-916: 700
gr-917: 700; 458
gr-918: 700
gr-919: 700
gr-920: 700
gr-921: 700
gr-922: 700
gr-923: 470; 456
gr-924: 700
gr-925: 700
gr-926: 700; 490
gr-927: 700; 625; 580; 490
gr-928: 700; 476; 475
gr-930: 700
gr-932: 700; 462
gr-933: 700; 462
gr-934: 462
gr-935: 700; 462; 431
gr-936: 700
gr-937: 700; 540
gr-938: 700
gr-939: 700
gr-940: 424; 414
gr-941: 700
gr-942: 700; 650
gr-943: 700
gr-944: 700
gr-945: 700
gr-946: 700
gr-947: 700
gr-948: 700
gr-949: 700
gr-950: 700
gr-951: 700
gr-952: 700; 670
gr-955: 700; 458
gr-956: 700
gr-957: 700
gr-958: 700
gr-959: 700
gr-960: 700
gr-961: 750; 700
gr-962: 750; 700
gr-963: 750; 700
gr-964: 750; 700
gr-965: 700; 675
gr-968: 600
gr-983: 330
gr-985: 586; 582
gr-986: 566; 514
gr-995: 420
gr-996: 420; 365
gr-997: 388
gr-999: 594; 431
gr-1000: 500; 250
```
