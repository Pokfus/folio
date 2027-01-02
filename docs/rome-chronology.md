# Ancient Rome — the chronology the collection commits to

The dates, conventions and name spellings the Ancient Rome collection (`col-40`, `rm-001`–`rm-1000`) uses,
in ONE place, so that no two cards disagree about when something happened or how it is spelled. Written in
Oct 2026 as Batch 0 of the refinement audit (`docs/rome-refinement-audit.md`), on the model of
`docs/greece-chronology.md` and `docs/wh-chronology.md`.

**Every date line and every date in a background must agree with this file.** Where a card needs a date
this file does not carry, add the row here in the same commit as the card, with the source it came from.
Where a card's own research shows a row here is wrong, correct the row and grep the collection for the old
figure on the day — a correction does not travel on its own. A row is only ever added from a source a batch
actually read; nothing here is carried over from the bulk-written cards unchecked.

`node .claude/rm-audit.js` reads the `chronology-pins` block at the foot of this file and reports any pinned
card whose date line does not carry its pinned figures.

## Conventions

| case | write | not | why |
|---|---|---|---|
| a year under 1000 | `509 BCE`, `79 CE`, `476 CE` | `509`, `79 AD`, `AD 79` | `cardYears` reads a bare first-millennium number only through the era; the numeral leads |
| a year from 1000 on | `1453`, `1570` | `1453 CE` | no era needed; the house form |
| the era | `BCE` and `CE` | `BC`, `AD`, `B.C.`, `A.D.` | site-wide (`check-style.js` refuses "AD"); a Latin title or a quotation keeps its own form |
| a span across the era | `27 BCE – 14 CE` | `27 – 14 CE`, `27 BC – AD 14` | both halves carry their era, or the first is read as CE |
| an approximate range | `c. 625 – 575 BCE` | `c. 625 – c. 575 BCE` | a `c.` inside a range breaks the era's leftward carry |
| a century | `c. 700 – 600 BCE` | `7th century BCE` on the line | a century alone yields no sort year; in prose "the 7th century BCE" is fine |
| a year counted from the founding | the BCE/CE year on the line; in prose "the year 1000 from the founding, 248 CE" | `AUC 1000` on the line | AUC is the Roman count, not the card's; it is converted on Varro's epoch (`753 BCE` = year 1) and the prose says so where it matters |
| a consular year | the BCE year, with the consuls in prose if the card needs them | "the year of Caesar and Bibulus" as the only date | Rome named its years by the two consuls; the card's date line carries the number a reader can sort |
| a Varronian year in the early Republic | the conventional year, e.g. `509 BCE`, `390 BCE` | a "corrected" year chosen silently | the conventional (Varronian) years before the 3rd century BCE rest on an ancient reconstruction and differ from Livy's and the Greek historians' by a few years; where a source gives the other figure, the prose says whose each is |
| a legendary date | `Traditional` / `By tradition` as the label, e.g. `753 BCE` | `Founded 753 BCE`, `after 753 BCE` | the founding, the regal years and the first consuls are an ancient reckoning, not a record; the label says so, and the prose says whose reckoning (Varro, Livy, Dionysius) |
| an act of a legendary king | no date, or the king's traditional reign | `after 753 BCE` | "after 753 BCE" dates nothing; the sort year it yields puts every regal card at the founding |
| a reign | `Reigned 27 BCE – 14 CE` | `Ruled 41 years` | a count of years is not a date; give the first and last years the sources give |
| an emperor | Born, Reigned, Died (≤ 4 rows) | an accession and a death in prose only | the Greece rule for a historical person |
| a day | `15 March 44 BCE` | `the Ides of March, 44 BC` on the line | the Roman day may be named in prose; the line carries the modern form |
| a day before the Julian reform | the date as the sources give it, in the Roman calendar | a silent conversion to the season | the pre-Julian calendar ran out of step with the sun; the prose says so where the season matters |
| the end of the Republic / the West | the event the card is about (`27 BCE`, `476 CE`) with what it was | one date as if it were the whole process | the endings are conventions; a card says which convention it uses |
| a disputed date | two rows (`Dated` / `Also dated`), or in prose "X puts it…; Y puts it…" (X and Y an ancient writer, a museum, a method — never a modern scholar) | one figure chosen silently | the Greece rule |
| an excavation | a `Found` row only on a site or find card, after the dates of the thing itself | a discovery year as the card's only date | a discovery year sorts the card into the modern period |
| no date a source gives | omit it | an estimate | never estimated |

Questions carry **no dates at all** — no year, century, millennium or decade, and no AUC year
(`rm-audit.js` reports "AUC" in a question as `Q.date`). Period names (the regal period, the Principate,
the Dominate) are fine; a consul's name is not a date and is fine.

## Spellings

Measured over the shipped collection in Oct 2026; the house form is the one the collection already uses
most, which is the familiar English form for the famous and the Latin form for everyone else.

| use | not |
|---|---|
| Mark Antony (Antony after the first mention) | Marcus Antonius, except inside a citation or a Latin phrase |
| Pompey | Pompeius, except as the family name of his sons and kin where the source uses it |
| Octavian (before 27 BCE), Augustus (from 27 BCE) | Octavianus |
| Caligula (first mention), Gaius | — both are used; the first mention says who is meant |
| Livy, Virgil, Horace, Ovid | Titus Livius, Vergil, Horatius (the poet) |
| Tarquinius Superbus, Servius Tullius, Numa | Tarquin the Proud; Numa Pompilius after the first mention |
| Sulla, Mithridates, Boudica | Sylla, Mithradates, Boudicca, Boadicea |
| Carthaginian (the people and state), Punic (the wars and the language) | |
| Etruscan | Tyrrhenian, except inside a quotation of a Greek source |
| plebeians (the order), the plebs (the people) | |

## Italy before Rome

Filled batch by batch, from the source each row names.

| event | the collection says | source |
|---|---|---|
| Ancient Italy, as a period | c. 1000 – 49 BCE (a handbook's convention: the Iron Age to the Lex Roscia) | Negrini, BMCR 2025, on the *Oxford Handbook of Pre-Roman Italy* (`rm-001`) |
| Bronze Age Italy | c. 2200 – 950 BCE (the usual Italian scheme: Early, Middle, Recent, Final) | Varalli et al. 2022 (`rm-006`); Pearce starts the Early Bronze Age at 2300 BCE |
| Terramare culture | c. 1650 – 1150 BCE; one account starts it c. 1550 BCE | Cavazzuti et al. 2019; Cremaschi et al. 2016 (Pearce puts the collapse at about 1200 BCE) (`rm-006`, `rm-007`) |
| Sardinian nuraghi | c. 1700 – 1100 BCE | `rm-006` |
| Latin culture (Roma–Colli Albani I) | c. 1050 – 950 BCE | Alessandri 2026 (`rm-010`) |
| Italic peoples take shape | c. 1000 BCE (the Bronze–Iron Age turn) | Negrini, BMCR 2025 (`rm-009`) |
| Villanovan culture | c. 900 – 700 BCE (end of the 10th to the 8th century); newer dating puts the start earlier | Esposito et al.; Potts and Smith 2022 (`rm-008`) |
| Social War | 91 – 88 BCE | Raggi, BMCR 2014; García González (`rm-001`, `rm-009`) |
| Lex Roscia (citizenship north of the Po) | 49 BCE | Negrini (`rm-001`) |
| Latin War | 340 – 338 BCE (Varro's reckoning) | Lendering, Livius.org (`rm-004`, `rm-010`) |
| Latin League: treaty with all the Latins / dissolved | 493 BCE (tradition: the *foedus Cassianum*) / 338 BCE | Livy 8.14 and a modern account (`rm-011`); the league stood apart from Rome, and no ancient text counts 30 member towns (a translator's addition to Livy 1.52) |
| Sabines: Eretum a town / conquered | c. 650 – 550 BCE / 290 BCE (Manius Curius Dentatus) | Emiliozzi et al.; Loeb note to Velleius 1.14 (`rm-012`); homeland EAST of the Tiber; the full vote (268 BCE by the consuls, 266 in the Loeb margin) and the draining of the Lacus Velinus are left undated |
| Samnite Wars | 343 – 290 BCE (the conventional years) | BMCR review (`rm-013`) |
| Caudine Forks | 321 BCE (conventional) | `rm-013`, `rm-154` |
| Pietrabbondante: Temple A / Temple B | c. 175 – 150 BCE / shortly before 91 BCE | Stek 2009 (`rm-013`) |
| Oscan written | after 600 BCE (6th century) – 79 CE (graffiti at Pompeii) | Mnamon (`rm-014`) |
| Umbrians: Early Iron Age / final surrender | c. 900 – 700 BCE / 268 – 265 BCE | Modi et al.; Zapelloni Pavia (`rm-015`) |
| Mevania / Narnia | 308 BCE / 299 BCE | Zapelloni Pavia 2023 (`rm-015`, `rm-159`) |
| Iguvine Tables inscribed / reported found / deeded to Gubbio | c. 300 – 1 BCE / 1444 / 1456 | Gubbio Civic Museum; MeTU (`rm-016`) |
| Satricum taken by the Volsci / Antium's ships taken | 488 BCE (tradition) / 338 BCE | Satricum Project; Platner (`rm-017`) |
| Ligurians take shape / Apuani deported to Samnium / Polcevera ruling | c. 1600 – 900 BCE / 180 – 179 BCE / 117 BCE | MUDIF; Lehnig and Babucic; Piegdoń (`rm-018`) |
| Ligurians: war with Rome begins / colony of Luna | 238 BCE / 177 BCE | Paltineri; Musei di Genova (`rm-018`) |
| Veneti: dated burials / inscriptions | c. 900 – 50 BCE / c. 550 BCE – 50 CE | Perego 2010 (`rm-019`) |
| Veneti side with Rome against the Gauls | 225 BCE | Polybius 2.23–24 (`rm-019`) |
| Messapic inscriptions / conquest, with triumphs over the Sallentini and Messapii | c. 550 – 100 BCE / 267 – 266 BCE | Mnamon; the Fasti Triumphales (`rm-020`) |
| Cisalpine Gauls arrive / citizenship north of the Po | c. 400 BCE / 49 BCE (Lex Roscia) | Mnamon (Lepontic); Negrini (`rm-021`) |
| Gauls sack Rome / Cisalpine Gauls subdued | 390 BCE (tradition; Greek writers point to about 387) / early 2nd century BCE | Pérez Rubio 2025 (`rm-021`; the Boii 191 BCE, `rm-162`) |
| Etruscan civilisation takes shape / defeat off Cumae / Veii falls | c. 1000 BCE / 474 BCE / 396 BCE (Varronian) | Potts and Smith 2022 (`rm-022`) |
| Etruscan cities: move to plateaus / full cities | c. 1020 – 900 BCE / c. 750 – 480 BCE | Stoddart et al. 2020 (`rm-024`); note that the plateau row starts before the Villanovan row above |
| Marzabotto first settled / rebuilt on its plan / abandoned | c. 550 BCE / late 6th century BCE / 4th century BCE | Govi 2017; University of Bologna (`rm-024`) |
| Fanum Voltumnae (Campo della Fiera) in use / Volsinii taken | c. 550 BCE – 400 CE / 264 BCE | Gillett; Stopponi via the Louvre; Stek (`rm-025`); the sources say the second half of the 6th century BCE and the end of the 4th century CE, so both dates are 'about' |
| Etruscan inscriptions / Liber Linteus linen (radiocarbon) / its text (letter forms) | c. 700 – 1 BCE (Forsythe; the alphabet itself reached Italy in the 8th century) / c. 390 BCE / c. 200 – 150 BCE | Mnamon; Uranić; Turfa's BMCR review of van der Meer (`rm-026`) |
| Pyrgi Tablets inscribed / sanctuary monumentalised / found | c. 500 BCE / c. 510 BCE / 8 July 1964 | Museo Nazionale Etrusco; Baglione et al. (`rm-027`) |
| Etruscan votive texts / temple of Thesan at Pyrgi | from the 7th century BCE (the oldest Etruscan text is of c. 700 BCE) / c. 470 – 460 BCE | `rm-028` |
| haruspicy first depicted / Piacenza liver / haruspices offered against Alaric | c. 430 – 400 BCE / c. 100 BCE / 408 CE (Zosimus 5.41, in Alaric's first siege; the BMCR review's 409 is a slip) | `rm-029`, `rm-030` |
| Cicero, *On Divination* | 45 – 44 BCE | `rm-030` |
| Claudius and the Senate on the college of haruspices | 47 CE | Tacitus, *Annals* 11.15 (`rm-030`) |
| Etruscan tomb painting | c. 675 – 200 BCE; one tomb at Veii perhaps c. 690 – 680 BCE; people from c. 530 and banquets from c. 520 BCE at Tarquinia | Steingräber, via a BMCR review; Naso 2010 (`rm-031`) |
| Tarquinia's painted tombs | 3 to 8% of the more than 6,000 known | UNESCO (about 200); Bagnasco Gianni, *OCD* 2021 (about 400) (`rm-031`) |
| Tarquinia occupied / Roman colony at Gravisca | from c. 1000 – 900 BCE / 181 BCE | Livy 40.29 (`rm-032`) |
| Tarquinia at war with Rome / a Roman *municipium* | 358 – 351 BCE (tradition, Varronian) / 90 BCE | Livy 7.19; Bagnasco Gianni, *OCD* 2021 (`rm-032`) |
| Caere's oldest graves / the sea battle off Alalia | c. 900 – 800 BCE / c. 540 – 535 BCE | `rm-033` (the battle's own card is `rm-042`) |
| Banditaccia in use / Sarcophagus of the Spouses / World Heritage | c. 900 – 200 BCE / c. 530 – 520 BCE / 2004 | `rm-034` |
| Veii settled / taken by Rome / revival | c. 900 BCE / 396 BCE (tradition, Varronian) / 350 – 250 BCE | Potts and Smith 2022 (`rm-035`) |
| Vulci forms / Roman triumph / municipium | c. 900 – 750 BCE / 280 BCE / from 90 BCE | `rm-036` |
| bossed bronze basins / beaked jugs | c. 750 – 500 BCE / c. 525 – 400 BCE | `rm-037` |
| Chimaera of Arezzo | c. 400 BCE | J. Paul Getty Museum (`rm-037`) |
| bucchero first made / thin-walled phase / made until | c. 700 – 675 BCE / 680 – 630 BCE / the 5th century BCE | Longoni 2023 (`rm-038`) |
| Apollo of Veii made / found | c. 510 – 500 BCE / 1916 | `rm-039` |
| Pontecagnano founded / Tabula Capuana / Capua taken by the Samnites | c. 900 BCE / c. 470 BCE / 423 BCE (the year of Livy 4.37's consuls) | `rm-040` |
| Pyrgi plundered by Dionysius I of Syracuse | early 4th century BCE | Diodorus 15.14 (`rm-041`) |
| Palatine huts | c. 800 – 700 BCE (Latial phase III, Cornell); similar huts elsewhere in Rome c. 900 – 600 BCE | Cornell; *World Archaeology* 46 (`rm-049`, `rm-051`) |
| Etruscans defeated near Cumae | 524 BCE (on land) / 474 BCE (at sea) | Potts and Smith 2022 (`rm-040`) |
| the fight off Alalia / also dated / Alalia founded / Velia's Athena temple | c. 540 – 535 BCE / c. 545 BCE (Colonna, via a BMCR review) / c. 565 BCE / c. 540 – 530 BCE | `rm-033`, `rm-041`, `rm-042` |
| Giens wreck lost / defeat off Cumae | c. 500 – 475 BCE / 474 BCE | the excavators' report; a modern account, since Diodorus gives an archon year (`rm-041`) |
| Greek colonies in southern Italy / Tarentum falls to Rome | c. 750 – 443 BCE (Pithekoussai to Thurii) / 272 BCE | `rm-043` |
| Cumae founded / Etruscans routed / taken by the Campanians / citizens without the vote | c. 750 – 720 BCE / 524 BCE / 421 – 420 BCE / 338 BCE | `rm-044`; `gr-215` gives 421 BCE, this card Livy's 420 as well (421: Evans's review; 420 and 338: the Loeb Livy, 4.44 and 8.14) |
| Tarquinius Priscus king (Dionysius) / Etruscans made citizens | 614 BCE (tradition) / 90 – 88 BCE (the citizenship laws; the Social War itself ran 91 – 88) | `rm-045` |

## The regal period and the early Republic

Filled batch by batch, from the source each row names. The legendary dates are given AS tradition.

| event | the collection says | source |
|---|---|---|
| the regal period | 753 – 509 BCE by tradition (Varro); 751 – 507 BCE in Dionysius | `rm-046` |
| the Forum valley filled in | c. 650 – 600 BCE | `rm-046` |
| the Forum Boarium's first temple / temples burnt / rebuilt | c. 600 – 550 BCE / 213 BCE / 212 BCE | `rm-047` |
| Palatine wall (Carandini; disputed) / later wall remains | c. 775 – 750 BCE / c. 600 – 500 BCE | Lefkowitz's review (`rm-049`) |
| Capitoline settled / temple of Jupiter dedicated / Gallic siege / temple burnt | c. 1500 – 600 BCE / 509 BCE (tradition) / 390 BCE (Varronian) / 83 BCE | `rm-050` |
| a hut of Romulus burnt / burnt again | 38 BCE / 12 BCE | Cassius Dio (`rm-051`) |
| the founding | 21 April 753 BCE by tradition (Varro); 751 BCE (Cato) | `rm-052`, `rm-053`, `rm-057`, `rm-058`, `rm-060` |
| a single state at Rome | c. 700 – 600 BCE | `rm-052` |
| wolf and twins first attested (the Ogulnii's group) | 296 BCE (no source says it was bronze) | Livy 10.23 (`rm-053`) |
| the Capitoline Wolf | c. 500 – 400 BCE (the museum; Colonna) against c. 700 – 1400 CE (thermoluminescence, Martini and Galli 2021), c. 1000 – 1200 CE by radiocarbon (Calcagnile et al. 2019, in Clemenza et al. 2025) | `rm-054` |
| Aeneas in Etruscan images / on Caesar's coin / in the *Aeneid* | from c. 600 – 500 BCE / 47 – 46 BCE / composed 29 – 19 BCE | `rm-055` |
| Alba Longa: its fall under Tullus (tradition) | c. 672 – 640 BCE; the town has never been found, and 1050 – 950 BCE is the regional Latin culture's date, not the city's | `rm-056` |
| the rape of the Sabine women (tradition) | the 4th month after the founding (Fabius), Romulus's 1st year, or his 4th (Gellius, preferred by Dionysius 2.31) | `rm-058` |
| Titus Tatius's head on a coin of L. Titurius Sabinus | c. 89 BCE | `rm-059` |
| Rome's 800th year (Claudius) / its 1000th | 47 CE / 248 CE | `rm-057` |
| Numa's reign / his books found | 715 – 672 BCE (tradition; Foster's Loeb Livy, Fulminante; Dionysius 713) / 181 BCE | `rm-061`, `rm-062` |
| the calendar first made public by Gnaeus Flavius (one view) / the calendar of Antium / the Julian calendar from | 304 BCE (Humm 2021) / 84 – 55 BCE / 1 January 45 BCE | `rm-062` |
| Tullus Hostilius's reign | 672 – 640 BCE (tradition; the Loeb Livy's margins) | `rm-063`, `rm-064`, `rm-056`, `rm-083` (B9 removed the unsourced 673 – 642 from `rm-083` and `rm-085`) |
| Ancus Marcius's reign / Ostia founded | 640 – 616 BCE (tradition; the Loeb Livy's margins; Forsythe 2005, 98), from 638 BCE in Dionysius / 620 BCE (tradition) | `rm-065` |
| Tarquinius Priscus's reign | 616 – 578 BCE (the tradition as Foster's Livy and Forsythe 2005, 98 print it); 614 BCE accession in Dionysius | `rm-066`, `rm-045` |
| Servius Tullius's reign | 578 – 534 BCE (tradition; Foster's Livy); 576 BCE accession in Dionysius | `rm-069`, `rm-070` |
| a reform of the centuriate order | perhaps 241 BCE | `rm-070` |
| Cloaca Maxima: oldest walls / vaulted / mouth arches / Agrippa's survey | late 6th century BCE (Hopkins 2007, 9) / after 200 BCE in Hopkins, but roofed from the start in Bianchi and Antognoli 2014 / c. 100 BCE / 33 BCE | `rm-067` |
| Circus Maximus: starting gates / enlarged / great fire / reopened | 329 BCE / 46 BCE / 64 CE / 103 CE | `rm-068` |
| comitia centuriata: first consuls elected / centuriate reform | 509 BCE (tradition) / between 241 and 218 BCE (Tan 2023; an Augustan dating of Dionysius's 'change' is another view, which Yakobson 1993 argues against) | `rm-071` |
| Servian Wall: earliest wall / rebuilt / repaired | c. 600 – 500 BCE / from 378 BCE (the Loeb margin at Livy 6.31; the old 377 was Platner's year for the tax) / 353 BCE | `rm-072` |
| censors take over the census / Augustus's first census / the last lustrum | 443 BCE / 28 BCE / 74 CE | `rm-073` |
| Tarquinius Superbus's reign / the monarchy's end | 532 – 507 BCE (Dionysius, as his translator converts it) / 509 BCE (the usual modern year) | `rm-074` |
| Capitoline temple built / dedicated / burnt | c. 550 – 500 BCE (pottery found in the foundations) / 509 BCE (tradition) / 83 BCE, 69 CE, 80 CE | `rm-075`, `rm-050`, `rm-907` |
| Sibylline keepers enlarged / books burnt / moved to the Palatine | 367 BCE / 83 BCE / 12 BCE (Suetonius; 28 BCE or c. 19 – 17 BCE also argued, Marton 2022) | `rm-076` |
| Lucretia; the expulsion of the kings; Brutus's consulship; the rex sacrorum created | 509 BCE (tradition); 507 BCE in Dionysius; 507/506 or 506/505 BCE from the Cumaean chronicle (Lendering) | `rm-077`–`rm-080` |
| Brutus on Marcus Brutus's denarius | 54 BCE (Armstrong and Richardson 2017) | `rm-079` |
| Romulus's reign | 753 – 717 BCE (tradition; the margins of Foster's Loeb Livy). `rm-060` prints only 753, since its agent found no page with an end year; the two agree | `rm-081`–`rm-084` |
| curiate assembly reduced to thirty lictors (Cicero) | 63 BCE | `rm-081` |
| senate refilled by Brutus | 509 BCE (tradition) | `rm-082` |
| consulship opened to plebeians / first secession / the Hortensian law | 367 BCE / 494 BCE / 287 BCE | `rm-083`, `rm-084` |
| Twelve Tables | 451 – 450 BCE (tradition) | `rm-085` |
| pomerium extended by Claudius / by Vespasian and Titus / re-marked by Hadrian | 49 CE / 75 CE / 121 CE (boundary stones; Platner–Ashby; Lyasse 2005; Augustus's extension is doubted) | `rm-087` |
| Forum basin filled / Basilica Aemilia begun / tribal assembly moves into the Forum / column of Phocas / earthquake / cleared from | c. 650 – 600 BCE / 179 BCE / 145 BCE / 608 CE / 847 CE / 1803 | `rm-088` |
| Lapis Niger inscription / also dated / found | c. 580 – 550 BCE (BMCR 2026.09.26) / c. 500 BCE / 1899 | `rm-089` |
| the annales maximi: oldest datable entry (a solar eclipse) / boards end under Publius Mucius Scaevola, chief pontiff | c. 400 BCE (Cicero, Rep. 1.25) / 130 – c. 115 BCE (Rodríguez Mayorgas 2007); the 80-book edition is undated (c. 130 – 120 BCE on the older view) | `rm-090` |
| the Republic | 509 BCE (tradition) – 27 BCE (a convention: the senate names Octavian Augustus) | `rm-091` |
| consuls take office on 1 January | from 153 BCE | `rm-092`. **"Named consuls from 305 BCE"** was AUC 305 (= 449 BCE) in Zonaras 7.19 misread as a BCE year; gone |
| Fasti Capitolini: last entry / found | 13 CE / 1546 – 1547 (Rose 2005: 1546; Ramsay: 1547) | `rm-093` |
| fasces: the Vetulonia parallel / French seal / Italian election symbol / decree / in force | mid-7th century BCE / 1792 / 25 October 1919 (Brennan) / 12 December 1926 / 15 December 1926 (Royal Decree-Law 2061, art. 1, Gazzetta Ufficiale 288) | `rm-095` |
| Horatius at the bridge; the war with Porsena | 508 BCE; 508 – 507 BCE (tradition; the Loeb Livy's margin and Livius) | `rm-097`, `rm-098` |
| Lake Regillus / the Castor temple dedicated | 499 BCE (Livy) or 496 BCE (Dionysius), tradition / 484 BCE | `rm-099` |
| Foedus Cassianum | 493 BCE (tradition), to the Latin War, 340 – 338 BCE (allowed to lapse for many years; peace renewed 358 BCE, Livy 7.12.7) | `rm-100`, `rm-011` |
| the Conflict of the Orders / the plebeian breakthrough | 494 – 287 BCE (tradition) / 367 BCE (the laws; the first plebeian consul is 366 BCE, `rm-106`, `rm-128`) | `rm-101` |
| the first secession | 494 BCE (tradition; Livy's Sacred Mount, Piso's Aventine) | `rm-102` |
| tribunes: first / raised to ten / Octavius deposed | 494 BCE (tradition) / 457 BCE (tradition, Livy 3.30) / 133 BCE | `rm-103` |
| sacrosanctity: the oath / the Valerio-Horatian law | 494 BCE / 449 BCE (tradition) | `rm-104` |
| concilium plebis: Volero's law / binding on all | 471 BCE (tradition, Livy) / 287 BCE | `rm-105` |
| aediles: plebeian / senate decrees lodged / curule pair | 494 BCE, 449 BCE (tradition) / 366 BCE (Abbott; Smith prints 365; 367 is the year of the Licinio-Sextian laws, not of the office) | `rm-106` |
| Coriolanus | 493 BCE (tradition) | `rm-107` |
| Cincinnatus: first / second dictatorship | 458 BCE / 439 BCE (tradition) | `rm-108` |
| the dictatorship: first / last named for a war / last of the old kind / Sulla | 501 BCE (Livy's tradition; Dionysius three years later) / 216 BCE / 202 BCE / 82 BCE | `rm-109` |
| the Twelve Tables: the two boards / ratified | 451 – 450 BCE / 449 BCE (tradition) | `rm-110`, `rm-111`, `rm-112`, `rm-085` |
| Verginia | 449 BCE (tradition; Varronian) | `rm-113` |
| the Valerio-Horatian laws / said repeated | 449 BCE (tradition) / 339 BCE and 287 BCE | `rm-114` |
| Lex Canuleia | 445 BCE (tradition) | `rm-115` |
| consular tribunes | 444 – 367 BCE (tradition; 51 boards by the usual count): three or four a year, six from 405 BCE; the first board out in its third month (Livy 4.7, *tertio mense*), after 73 days in Dionysius; Livy's plebeian of 400 BCE as the first is disputed | `rm-116` |
| the censorship: created / term limited / first plebeian / last private censors | 443 BCE (tradition; 435 BCE is a rival view) / 434 BCE (Greenidge, Ramsay; Smith's 433 is a loose count) / 351 BCE / 22 BCE (Claudius and Vespasian revived the title) | `rm-117`, `rm-073` |
| the quaestorship: elected / opened to the plebs / first plebeians / 20 under Sulla | 447 BCE (Tacitus's 63rd year after the kings, as modern books convert it; some give 446) / 421 BCE / 409 BCE / 81 BCE | `rm-118`, `rm-709` |
| the legion: change from phalanx to maniples / maniples described | c. 396 – 264 BCE (one modern summary; Livy does not date the change) / in the Latin War, 340 BCE | `rm-119` |
| the siege of Veii / winter quarters | 406 – 396 BCE (tradition; the city lay about 16 km from Rome in a straight line) / 403 BCE | `rm-120` |
| the Veii spoils; Camillus's exile; the sack | 396 BCE / 391 BCE / 390 BCE (tradition; Lendering puts Veii's fall nearer 393) | `rm-121` |
| the first pay for soldiers / the knights paid | 406 BCE (Bernard 2012, Soraci 2023; Smith's 1875 dictionary prints 405) / 403 BCE; Livy gives no BCE year, and Diodorus 14.16 joins the first pay to the same Anxur campaign | `rm-122` |
| the Allia; the Gallic sack | 390 BCE (Varro) / 387 – 386 BCE (Polybius's Greek year, the Peace of Antalcidas) | `rm-123`, `rm-124`, `rm-125`, `rm-126` |
| Aius Locutius: the voice / the altar ordered | 391 BCE / 390 BCE (tradition) | `rm-127` |
| the Licinio-Sextian laws / the first plebeian consul | 367 BCE / 366 BCE (tradition; `wh-343` says the law "opened the consulship in 367", the year of the law) | `rm-128`, `rm-101`, `rm-106`, `rm-132` |
| the measures called the Lex Genucia / the first pair of plebeian consuls | 342 BCE (Varro's reckoning) / 172 BCE | `rm-129` |
| the two plebiscites on repeating an office / the lex Villia annalis / Sulla's law | 342 BCE (Varro's reckoning) / 180 BCE (Livy 40.44, who gives no ages; 39 for a praetor, 42 for a consul in Brennan) / 81 BCE (30 for a quaestor) | `rm-131`, `rm-129` |
| the praetorship: created / first plebeian / second praetor / Sicily and Sardinia | first in office 366 BCE, after the laws of 367 BCE / 337 BCE / c. 242 BCE (Brennan: c. 247) / 227 BCE; two more for Spain in 197 BCE (Smith) | `rm-132` |
| the Lex Ovinia | no date in any source; older handbooks place it after 339 BCE and before 312 BCE, recent studies before the censors of 318 BCE (Diodorus 20.36) | `rm-133` |
| the Lex Poetelia | 326 BCE (Livy) / 313 BCE (inferred from Varro, who names Poetelius as dictator but no year); Cicero names none | `rm-134` |
| the Lex Hortensia | 287 BCE (the modern convention) | `rm-135`, `rm-101` |
| the Lex Ogulnia | 300 BCE (Livy 10.6-9) | `rm-136` |
| Appius Claudius Caecus: censor / consul / speech against peace with Pyrrhus | 312 BCE (Diodorus's count 311 BCE) / 307 BCE and 296 BCE / c. 280 BCE (Cicero: 17 years after his second consulship) | `rm-137` |
| the Via Appia: begun / stone laid by aediles / reached Brundisium | 312 BCE (Diodorus's count 311) / 296 BCE and 293 BCE (Livy), the first mile in 189 BCE / 264 BCE (Platner and Ashby, no source given) or c. 240 BCE (Amato 2026); the dictionary's 281 BCE for Tarentum is before Rome held the city, so it is not used | `rm-138` |
| the Aqua Appia: built / repaired / Augustan repairs | 312 BCE (the date modern books give for the censorship) / 144 – 140 BCE / 11 – 4 BCE | `rm-139` |
| aes grave: cast from / the prow series / the as halved / the as at 2 ounces, struck, with the denarius | c. 280 – 264 BCE (hoards: Termeer et al. 2025; Bernard 2018) / c. 225 BCE / c. 217 BCE / c. 211 BCE (Barbato 2018); Pliny's cut in the First Punic War is his version only | `rm-140`, `rm-852` |
| the conquest of Italy: Polybius's start / the Samnite Wars / the Pyrrhic War / Italy held | 387 – 386 BCE (Polybius's Greek year, the Peace of Antalcidas; Varro's is 390) / c. 343 – 290 BCE / 280 – 275 BCE / by about 264 BCE | `rm-141` |
| the Latin War | 340 – 338 BCE (tradition: the Varronian scheme; Lendering finds Varro's years before 300 BCE several years out, and Boak 1921 moves the war to 338 – 336) | `rm-142` |
| the Feriae Latinae: Tarquin's law / the list of dates begins / the leagues ended | 534 – 509 BCE (Tarquin's reign as the card's source prints it; `rm-074` prints Dionysius's 532 – 507 BCE) / 451 BCE / 338 BCE | `rm-143` |
| prefects sent to Capua / Capua stripped of its council / the Lex Julia | 318 BCE (Livy 9.20, by the usual list; rejected by some historians) / 211 BCE / 90 BCE | `rm-144` |
| Latin rights: the migration quarrel / Latin rights for the Gauls beyond the Po / Spain | 177 BCE (Livy 41.8) / 89 BCE / c. 74 CE (Pliny; Abbott) | `rm-145` |
| municipium: Tusculum / Livy's grants / the lex Julia, for loyal allies only / the Salpensa charter | 381 BCE (conventional) / 338 BCE / 90 BCE / 81 – 84 CE | `rm-146` |
| citizenship without the vote: Livy's grants / Velleius's year for the Campanians / the Sabines, then their full vote / Formiae, Fundi and Arpinum given the vote | 338 BCE / 334 BCE / 290 and 268 BCE / 188 BCE; Caere's grant is undated (353 BCE is one older reckoning: Livy has only a truce) and the status's end is not known | `rm-147` |
| citizen colonies: Antium / Terracina / the larger colonies / Narbo, outside Italy / Sulla's veterans at Pompeii | 338 BCE / 329 BCE / from 184 BCE / 118 BCE / 80 BCE | `rm-148` |
| Latin colonies: Cales / 12 refuse men / Aquileia, probably the last in Italy | 334 BCE (the usual list) / 209 BCE / 181 BCE | `rm-149` |
| ager publicus: Veii / the 500-iugera limit / the land taken in the Latin War / the Gracchan law / the land law | 396 BCE / 367 BCE (tradition) / 340 BCE (Livy 8.11) / 133 BCE / 111 BCE | `rm-150`, `rm-128` |
| the Samnite Wars: first / second / third | 343 – 341 BCE / 326 – 304 BCE / 298 – 290 BCE (tradition: the numbering is modern, Stek; Varro's years before 300 BCE may run several years out) | `rm-151`, `rm-152`, `rm-153`, `rm-156` |
| the earlier treaty with the Samnites | 354 BCE (tradition) | `rm-152` |
| the Second Samnite War / the Caudine Forks | 326 – 304 BCE / 321 BCE (conventional) | `rm-153`, `rm-154` |
| the battle of Lautulae | 315 BCE (conventional; a defeat in Diodorus 19.72, undecided in Livy 9.23) | `rm-153` |
| the maniple: in use / Livy's setting | c. 350 – 100 BCE (Taylor, 2020; others late 5th century to c. 311 BCE) / described in the Latin War of 340 BCE, but Livy 8.8 does not date the change | `rm-155`, `rm-119`, `wh-344` |
| the Battle of Sentinum / Aquilonia / the colony at Venusia | 295 BCE (conventional) / 293 BCE / 291 BCE | `rm-157`, `rm-156` |
| Jupiter's temples: the Capitol dedicated / Stator vowed and built / Feretrius receives Marcellus's spoils / Tonans vowed / Tonans dedicated | 509 BCE (tradition) / 294 BCE / 222 BCE / 26 BCE / 1 September 22 BCE | `rm-904` |
| Juno's temples at Rome: Moneta dedicated / Sospita dedicated | 344 BCE / 194 BCE | `rm-905` |
| Minerva: her Aventine temple given to the writers and actors / Domitian’s temple dedicated by Nerva | 207 BCE / 97 CE | `rm-906` |
| Mars: the Satricum stone (Lapis Satricanus), the earliest dated record of his cult, a dedication to Mamars by the companions of Poplios Valesios | late 6th century BCE (EDH: 530 – 503 BCE; Satricum Project: the last quarter of the 6th century) | `rm-908` |
| Mars: the temple of Mars Ultor vowed at Philippi / dedicated | 42 BCE / 1 August 2 BCE (Dio, Velleius; Ovid seems to give 12 May) | `rm-908`, `rm-402`, `rm-663` |
| Venus's temples: Obsequens begun (her earliest attested worship at Rome, and since 2026-12-17, on request, the only row of the data section); Erycina vowed / dedicated; the Colline Erycina vowed / dedicated; Verticordia; Victrix with Pompey's theatre; Genetrix dedicated at Caesar's triumph | 295 BCE (Platner and Ashby, “Venus Obsequens”; Livy's page prints no year); 217 / 215 BCE; 184 / 181 BCE; 114 BCE; 55 BCE; 46 BCE | `rm-909` |
| Vesta: her temple in the Forum, first sure trace / fires / closed; Augustus’s shrine on the Palatine | mid-6th century BCE (sherd) / 390 (tradition), 241 BCE, 64, 191 CE / 394 CE (Platner and Ashby, year unsourced) ; 28 April 12 BCE | `rm-910` |
| the doors of Janus shut: legend / after the First Punic War / Augustus’s first / second / third / Nero | Numa’s reign / 235 BCE / January 29 BCE / 25 BCE / year unknown / c. 66 CE | `rm-911` |
| Saturn's temple: dedicated / portico to the Capitol / rebuilt by Plancus / restored after a fire | 498 BCE (Dionysius, Hülsen) or 497 BCE (Livy; the card's date) / 174 BCE / 42 BCE / the 4th century CE | `rm-912` |
| the Lares: Augustus's crossroads reform / household worship forbidden (Codex Theodosianus 16.10.12) | 7 BCE / 8 November 392 CE | `rm-913`, `rm-914`, `rm-915` |
| household shrines at Pompeii end / lamps, incense and garlands for household gods banned (Codex Theodosianus 16.10.12) | 79 CE / 392 CE | `rm-915` |
| the Genius of the Roman people honoured (Livy) / the Genius forbidden wine (Codex Theodosianus 16.10.12) | 218 BCE / 392 CE | `rm-914` |
| the conquest of Etruria: Veii / the Ciminian forest / the 40-year truces / Lake Vadimon / Volsinii | 396 BCE (tradition) / 310 BCE / 294 BCE / 283 BCE / 264 BCE | `rm-158` |
| Umbria and Picenum: Mevania / the Picene treaty / the Picene war / Sarsina, the last triumphs / Firmum | 308 BCE (tradition) / 299 BCE / 268 BCE / 266 BCE (Fasti) / 264 BCE | `rm-159` |
| the Senones: Rome taken / Arretium / final defeat / the land shared | 390 BCE (Roman tradition) / 284 BCE (one reckoning; the battle perhaps early 283) / 283 BCE / 232 BCE; Sena Gallica about 290 – 288 BCE in the summary of Livy, after the victory in Polybius | `rm-160` |
| the Battle of Telamon / Aemilius's triumph | 225 BCE / 224 BCE (firm: Polybius names both consuls; the lists of consuls and triumphs agree) | `rm-161` |
| two Gauls and two Greeks buried alive in the Forum Boarium | 228 BCE (Pérez Rubio 2025; Plutarch gives no year) | `rm-161` |
| the conquest of Cisalpine Gaul: the war / the colonies Placentia and Cremona / Placentia sacked / the Boii beaten | 225 – 222 BCE / 218 BCE / 200 BCE (Livy 31.10) / 191 BCE; Marcellus's triumph 221 BCE (Smith) | `rm-162` |
| Tarentum: the founding / the war began / surrendered / taken by Hannibal / retaken | 706 BCE (Eusebius, via Dunbabin; Jerome has 708 BCE; one modern view c. 630) / 282 – 281 BCE / 272 BCE / 212 BCE (213 in some accounts) / 209 BCE | `rm-163`, `rm-169` |
| Pyrrhus: lived / in Italy | c. 319 – 272 BCE / 280 – 275 BCE | `rm-164` |
| the Battle of Heraclea / Asculum | 280 BCE / 279 BCE (modern histories; the sources conflict on who won at Asculum) | `rm-165`, `rm-166` |
| the "one more such victory" remark | 279 BCE after Asculum (Plutarch) / 280 BCE after Heraclea (Dio, Zonaras, Orosius); the excerpt of Diodorus 22.6 names no battle | `rm-167` |
| the Battle of Beneventum / the Latin colony | 275 BCE (Smith prints 274) / 268 BCE; Florus and Orosius place the Arusine plains in Lucania, Frontinus by Maleventum | `rm-168` |
| the socii: burdens felt / status ended | 173 BCE (Livy 42.1, as Schmitz and Long give it) / laws of 90 and 89 BCE, during the Social War (91 – 88 BCE) | `rm-171` |
| the formula togatorum: men called up after Cannae / twelve colonies refuse / the senate's penalty / named in the land law | 216 BCE (Livy 22.57) / 209 BCE / 204 BCE / 111 BCE (lines 21 and 50 of the law) | `rm-172` |
| the Via Flaminia / the Augustan work / Vespasian's tunnel at Furlo | 220 BCE (the modern date; a passage of Festus seems to give 223 BCE; the Periochae give no year) / 27 BCE (Dio 53.22; the arch at Ariminum) / 76 – 77 CE | `rm-173` |
| the Via Aemilia / the colonies on it / the branch to Aquileia | 187 BCE (modern accounts of Livy) / Placentia 218 BCE and Bononia 189 BCE (both before the road), Parma and Mutina 183 BCE, Regium Lepidi probably 175 BCE / 175 or 153 BCE | `rm-174` |
| Roman roads: the Appian Way begun / oldest milestone | 312 BCE (gravel; footpath 296 BCE, paving to Bovillae 293 BCE) / c. 250 BCE | `rm-175`, `rm-138` |
| the triumph: Romulus's (tradition, the Fasti Triumphales: 1 March of year 1) / Paullus's | 752 BCE / 167 BCE (27–29 November, Roman calendar; about September by the sun) | `rm-176` |
| evocatio: Juno vowed at Veii / her temple dedicated / Carthage / Isaura | 396 BCE / 392 BCE (both tradition; Platner and Ashby print both) / 146 BCE / 75 BCE | `rm-177` |
| the Romanisation of Italy: Livy's settlement / citizenship offered to loyal allies (lex Julia) / Haverfield's paper | 338 BCE / 90 BCE / 1905 | `rm-178` |
| Rhegium retaken | 271 BCE (the marginal date in Shuckburgh's Polybius) / 270 BCE (Smith) | `rm-180` |
| Roman Italy: conquest reckoned complete / citizenship north of the Po / Cisalpine Gaul joined to Italy | 264 BCE / 49 BCE / 42 BCE | `rm-180` |
| Praeneste brooch / Lapis Niger stone / first Latin play (Cicero: 514th year of the city) | about the 7th century BCE / second quarter of the 6th century BCE / 240 BCE | `rm-179` |
| Carthage: traditional founding / oldest excavated levels / destroyed | 814 – 813 BCE (Timaeus' count, as later authors report it; Velleius' "65 years before Rome") / c. 800 – 750 BCE, perhaps reaching into the 9th century (the 2020 Byrsa sequence; the radiocarbon dates on bones from mixed deposits are disputed) / 146 BCE | `rm-181`, `rm-763` |
| the Carthaginian empire: dominant / Sicily lost / Spain won, then lost / ended | c. 550 BCE / 241 BCE / from 237 BCE, by 201 BCE / 146 BCE (no "c. 585 BCE, after Tyre fell": Tyre stood a 13-year siege, Josephus, Against Apion 1.21) | `rm-182` |
| the Carthaginian constitution: Aristotle's Politics (Gsell) / Hannibal's reform | c. 335 BCE / 196 BCE (a modern summary of Livy) | `rm-183` |
| the Carthaginian navy: off Corsica (Alalia) / the First Punic War / the fleet limited | c. 535 BCE / 264 – 241 BCE / 201 BCE; the war harbour's date is disputed | `rm-184` |
| the Roman–Carthaginian treaties: the first / Diodorus's and Livy's / renewals | 509 BCE (Varro's reckoning of Polybius's "first consuls") / 348 BCE / 306 BCE and 279 BCE (Livy) | `rm-185` |
| the First Punic War | 264 – 241 BCE | `rm-186`, `wh-345` |
| the Mamertines: Agathocles died / Messana seized / Rhegium retaken / the Longanus / the consul crosses | 289 BCE / about 288 to 282 BCE, nowhere dated / 271 or 270 BCE (the marginal date in Shuckburgh; Smith) / 269 to 264 BCE (the Loeb note on Diodorus 22.13) / 264 BCE | `rm-187`, `rm-189` |
| Messana: the Samians / Anaxilas died / razed by Himilco / the consul crosses | c. 493 BCE (not before) / 476 BCE / 396 BCE (Diodorus 14.56–58) / 264 BCE (`gr-237` says about 490 BCE for the rename, inside this window) | `rm-188` |
| Hiero II: reigned / peace with Rome | c. 269 – 215 BCE (Polybius's 54 years counted back from 215; the kingship 270 – 264 by other scholars) / 263 BCE | `rm-189` |
| the siege of Agrigentum | begun about June 262 BCE; about 7 months, so the fall near the turn of 262 / 261 BCE | `rm-190`, `rm-186` |
| the first Roman fleet: decided / the squadron lost at Lipara | 261 BCE / 260 BCE (the usual chronology, Livius.org) | `rm-191` |
| the corvus: first reported / last named | 260 BCE (Mylae) / 256 BCE (Ecnomus), both in Polybius's narrative | `rm-192` |
| the Battle of Mylae / Cape Ecnomus | 260 BCE / 256 BCE | `rm-193`, `rm-194` |
| the African expedition: landed / the army defeated / the fleet wrecked | 256 BCE / 255 BCE / 255 BCE | `rm-195` |
| Regulus: consul / consul again / captured | 267 BCE / 256 BCE / 255 BCE | `rm-196` |
| the siege of Lilybaeum / Drepana | 250 – 241 BCE / 249 BCE | `rm-197` |
| Hamilcar Barca: at Hercte / at Eryx / landed in Iberia / died | c. 247 – 244 BCE (Scullard, Frank; Polybius gives only durations) / c. 244 – 241 BCE / 237 BCE (Schulten) / 229 – 228 BCE (disputed: Schulten 229/8; Frank 229) | `rm-198` |
| the Battle of the Aegates Islands | 10 March 241 BCE (the day from Eutropius, accepted by Walbank and Morgan; the Egadi survey prints it) | `rm-199` |
| the Treaty of Lutatius | 241 BCE (the first draft; the commissioners' revision the same year) | `rm-200` |
| the annexation of Sicily: the peace / the first resident praetor / Hiero's kingdom added / regular tithes recorded | 241 BCE / 227 BCE (Frank, Prag; no ancient source gives a year for the first province) / after Syracuse fell in 212 BCE / from the 190s BCE (Quinn) | `rm-201`, `rm-202` |
| the Mercenary War | 241 – 237 BCE (Mulligan and Hoyos's title; Polybius gives only 3 years 4 months, Diodorus 25.6 4 years 4 months) | `rm-203` |
| the seizure of Sardinia and Corsica / its own praetor | 237 BCE (Hoyos, via Drogula's review; Rosselló Calafell 2025) or 238 BCE (Enciclopedia Italiana; Bouchier) / 227 BCE (Frank, Bouchier; the Enciclopedia Italiana says 226) | `rm-204` |
| the Barcid conquest of Spain: landed / Hamilcar died / Hasdrubal in command | 237 BCE / 229 BCE (Lendering) / 228 – 221 BCE | `rm-205` |
| New Carthage: founded / Hasdrubal killed / taken by Rome | c. 229 – 227 BCE (the spread of modern dates) / 221 BCE / 209 BCE | `rm-206` |
| the Ebro treaty / the Roman embassy at Carthage | c. 226 BCE (Schulten; Hallward 226 or 225; Polybius gives no year) / 218 BCE | `rm-207` |
| Saguntum: besieged / retaken by Rome | 219 BCE (Polybius's eight months; Livy gives it only as "some writers") / 212 BCE (Hallward; Hoyos, in Burton's review), under 214 BCE in Livy 24.42 | `rm-208` |
| the Second Punic War | 218 – 201 BCE (the siege of Saguntum 219 BCE) | `rm-209` |
| Hannibal: born / to Spain / Alps / Cannae / Zama / exiled / died | c. 247 BCE / 237 BCE / 218 BCE / 216 BCE / 202 BCE / 195 BCE /  183 – 181 BCE (Atticus 183, Polybius 182, Sulpicius Blitho 181, in Nepos 13) | `rm-210` |
| Hannibal's crossing of the Alps | 218 BCE (Polybius prints no year; Berti and Vollrath, Hunt and Bainbridge and Cracolici do) | `rm-211` |
| war elephants: first met by Rome at Heraclea / Raphia / Zama / Thapsus | 280 BCE / 217 BCE / 202 BCE / 46 BCE | `rm-212` |
| the Battle of the Ticinus / the Trebia | 218 BCE (Dodge: mid-November) / 218 BCE (Dodge: December; Polybius gives the winter solstice) | `rm-213`, `rm-214` |
| the Battle of Lake Trasimene | 217 BCE; Ovid, Fasti 6.763–68, gives the tenth day from the end of June (21 or 22 June, Roman calendar; April by the Julian calendar in one modern account; Lendering prints 24 June) | `rm-215` |
| Quintus Fabius Maximus: born / first consul / dictator / retook Tarentum / died | c. 292 – 265 BCE (Feig Vishnia argues 292 or earlier, others 283 – 265) / 233 BCE / 217 BCE / 209 BCE / 203 BCE (Feig Vishnia) | `rm-216` |
| the Fabian strategy / the Fabian Society founded | 217 BCE (the dictatorship) / 1884 | `rm-217` |
| the Battle of Cannae / Rome's response | 216 BCE, 2 August by the Roman calendar (Claudius Quadrigarius in Gellius 5.17; Polybius prints no day, and the solar date is uncertain) | `rm-218`, `rm-220` |
| the defection of Capua / its recapture | 216 BCE / 211 BCE (Lendering) | `rm-221` |
| the siege of Syracuse / Hieronymus died | 213 – 212 BCE (Rorres, Hallward; Polybius's eight months are the blockade after the failed assault; the outer city was entered in 212 BCE, and Hallward puts the last betrayal in spring 211 BCE) / 214 BCE (`rm-271` printed 211 BCE for the capture; it now prints no year) | `rm-222` |
| the Spanish campaigns of the Scipios / the sea battle at the Ebro / the victory over Hasdrubal near the Ebro | 218 – 211 BCE (Livy tells the deaths under 212 BCE) / 217 BCE / 215 BCE (each year from a modern source) | `rm-223` |
| Scipio Africanus: elected aedile / in command / consul | 213 BCE (with M. Cornelius Cethegus in Livy 25.2; with his brother only in Polybius's story) / 210 – 201 BCE (Hallward) / 205 BCE | `rm-224` |
| the capture of New Carthage | 209 BCE (Richardson, Hallward, Hornblower; Polybius prints no year, Livy 27.7 sets it a year earlier, and Noguera and Madrid write the winter of 209 – 208 BCE) | `rm-225` |
| the Battle of Ilipa | 206 BCE (Scullard, Hornblower, Millán León) or 207 BCE (Hallward) | `rm-226` |
| Hasdrubal's march: Baecula / the Alps | 208 BCE / 207 BCE | `rm-227` |
| the Battle of the Metaurus | 207 BCE | `rm-228` |
| Scipio's African campaign: landed / the camps burnt / the Great Plains | 204 BCE / 203 BCE / 203 BCE | `rm-229` |
| Masinissa: born / joined Scipio / Syphax taken / died | c. 238 BCE (Gsell and Hallward, from Polybius's 90 years; Lendering prints c. 241) / 204 BCE / 203 BCE / 148 BCE | `rm-230` |
| the Battle of Zama | 202 BCE (Dodge, Hallward, Lendering; the season is disputed: spring, early autumn, or 19 October from a reported eclipse that Dodge rejects) | `rm-231` |
| the peace of 201 BCE | 201 BCE (Hallward dates the earlier draft of 5,000 talents to autumn 203 BCE) | `rm-232` |
| Italy after Hannibal: Capua taken / Toynbee's *Hannibal's Legacy* / Livy's two censuses | 211 BCE / 1965 / 137,108 (27.36) and 214,000 with the armies counted (29.37) | `rm-233` |
| the Third Punic War / Carthage breaks the treaty / Scipio Aemilianus in command | 149 – 146 BCE / 150 BCE / 147 BCE | `rm-234` |
| the destruction of Carthage / the Gracchan colony attempted | 146 BCE / 122 BCE (Lendering); a lasting colony followed under Octavian (planned by Caesar, 44 BCE) | `rm-235` |
| the Conference of Naupactus / the Social War | 217 BCE / 220 – 217 BCE | `rm-236` |
| the Illyrian Wars: first / Demetrius breaks the treaty / second | 229 – 228 BCE / 220 BCE / 219 BCE (Holleaux; Polybius prints none); a war of 168 BCE is sometimes counted as a third | `rm-237` |
| the First Macedonian War: fought / Hannibal's pact / the Aetolian pact / the Aetolians' peace / peace of Phoenice | 214 – 205 BCE / 215 BCE / 212 or 211 BCE / 206 BCE (Holleaux; Lendering prints 207) / 205 BCE | `rm-238` |
| Philip V: reigned / Hannibal pact / the Second Macedonian War | 221 – 179 BCE / 215 BCE / 200 – 197 BCE | `rm-239`, `rm-240` |
| the Aous battle | 198 BCE | `rm-240` |
| the Battle of Cynoscephalae | 197 BCE (modern reckoning; Polybius prints none) | `rm-241` |
| Flamininus: born / consul / beat Philip / freed the Greeks, gold stater / censor | c. 229 BCE (Livy 33.33: about 33 in 196; Plutarch: not yet 30 when elected) / 198 BCE / 197 BCE / 196 BCE / 189 BCE | `rm-242` |
| the freedom of the Greeks: proclaimed / the last garrisons out | 196 BCE / 194 BCE (Polybius, Eckstein and Holleaux have Roman troops in the Acrocorinth, Demetrias and Chalcis until then; Plutarch says otherwise) | `rm-243` |
| Antiochus III: reigned / Raphia / the eastern march / Panion / landed in Greece | 223 or 222 – 3 July 187 BCE (Heller, ISIMU 20–21; `gr-792`) / 217 BCE / 212 – 205 BCE / about 200 BCE / 192 BCE | `rm-244` |
| the Roman–Seleucid War: fought / driven out of Greece / peace | 192 – 188 BCE / 191 BCE / 188 BCE | `rm-245`, `rm-246`, `rm-248` |
| the Battle of Magnesia | 190 BCE (Shuckburgh) or 189 BCE (Holleaux: probably January) | `rm-247` |
| the Third Macedonian War | 171 – 168 BCE | `rm-249` |
| Perseus of Macedon: reigned | 179 – 168 BCE; died c. 165 BCE or later (as `gr-860`) | `rm-250` |
| the Battle of Pydna (about 35,000 Romans against at least 33,000, by a modern estimate) | 22 June 168 BCE (a modern conversion via the eclipse the night before; Livy gives the Roman date) | `rm-251` |
| Aemilius Paullus: Further Spain / consul / Ligurian triumph / triumph / censor / died | from 191 BCE / 182 BCE and 168 BCE / 181 BCE / 167 BCE / 164 BCE / 160 BCE (the last two from Smith's Dictionary) | `rm-252` |
| the settlement of Macedonia / the mines reopened | 167 BCE (the modern year; no ancient source prints one) / 158 BCE; the four districts survived in some form after 148 BCE (Kallet-Marx 14) | `rm-253` |
| the Day of Eleusis | 168 BCE (Benecke, Bevan; no ancient author prints it) | `rm-254` |
| the Achaean War / the sack of Corinth | 146 BCE (no year given for Caesar's colony: sources give 46 and 44 BCE) | `rm-255`, `rm-256` |
| the province of Macedonia: began / the Andriscus rising / Metellus left / tribute first paid | 148 BCE (the usual date and the start of the era; one study finds no act of foundation, and the four districts lived on) / 149 BCE / 146 BCE / 167 BCE | `rm-257` |
| the province of Asia: organised / the tax law / Phrygia added / the massacre | c. 129 – 126 BCE / 123 BCE (no complaint against the companies until about 100 BCE) / c. 116 BCE on the usual view, disputed / 88 BCE | `rm-258` |
| the bequest of Attalus III: died / reigned / five Roman envoys sent to Asia | 133 BCE / 138 – 133 BCE / 132 BCE | `rm-259` |
| the revolt of Aristonicus: began / Crassus killed / Aquillius / his triumph | 133 or 132 BCE / 130 BCE (not 131, the year he was consul) / 129 BCE / 126 BCE | `rm-260` |
| the Roman conquest of Spain: Gnaeus Scipio lands (Polybius 3.76; Publius came later) / the two provinces / Numantia falls / the Cantabrian wars | 218 BCE / 197 BCE (Schulten prints it for the boundary, not for the provinces' origin) / 133 BCE / 29 – 19 BCE | `rm-261` |
| the Celtiberian Wars: first / second / third (the Numantine War) / Nobilior beaten | 181 – 179 BCE / 153 – 151 BCE / 143 – 133 BCE (a modern numbering) / 23 August 153 BCE (Schulten) | `rm-262` |
| the Lusitanian War / Galba's massacre / treaty with Viriathus | c. 155 – 139 BCE (one older survey: 154 – 138) / 150 BCE / c. 141 BCE | `rm-263` |
| Viriathus: his leadership | c. 147 – 139 BCE (most modern accounts; Schulten 146 – 138; the ancient authors give eight, eleven and fourteen years) | `rm-264` |
| the Numantine War: fought / Mancinus yields / Scipio arrives | 143 – 133 BCE (the Celtiberians rose again in the 90s BCE) / 137 BCE / 134 BCE (Schulten) | `rm-265` |
| Scipio Aemilianus: consul / took Carthage / took Numantia / died | 147 BCE / 146 BCE / 133 BCE / 129 BCE | `rm-266` |
| the provincial system: the island praetors / the extortion court | 227 BCE / 149 BCE | `rm-267` |
| the publicani: the army contract / Asia's taxes auctioned | 215 BCE (Livy 23.48–49; Malmendier's 216 is a slip) / 123 or 122 BCE | `rm-268` |
| provincial taxation: Spain's ruling / Macedonia's tribute halved / Gaius Gracchus tribune | 171 BCE / 167 BCE / 123 – 122 BCE | `rm-269` |
| the wealth of empire: Carthage's peace / Antiochus's peace / the taxes repaid / the war tax ended | 201 BCE / 188 BCE / 187 BCE / 167 BCE | `rm-270` |
| Greek influence on Roman culture: the alphabet arrives / the first Latin play / the philosophers' envoys at Rome | c. 800 – 750 BCE (a 'first half of the 8th century' converted to the house range) / 240 BCE (Livius Andronicus) / 155 BCE (Forsythe's review; no ancient year is printed) | `rm-271` |
| Cato the Elder: lived / consul / censor | 234 – 149 BCE / 195 BCE / 184 BCE | `rm-273` |
| the Bacchanalian affair: the affair / the Senate's decree / the Tiriolo tablet found | 186 BCE / 7 October 186 BCE (read off the tablet's own date) / 1640 | `rm-274` |
| sumptuary laws: passed / the Oppian law / the Orchian law / the Fannian law | 215 – 18 BCE / 215 – 195 BCE / c. 182 BCE / 161 BCE | `rm-275` |
| the crisis of the Roman Republic: usual start / Sulla's march / Caesar's war / Caesar killed / usual end / a shorter span | 133 BCE / 88 BCE / 49 BCE / 44 BCE / 31 or 27 BCE / 133 – 49 BCE (a modern convention; each end is a convention, said so) | `rm-276` |
| the decline of the Italian smallholder: the census fall / the Gracchan reform / the census jump | 163 – 135 BCE (Livy, Periochae 46 and 56: 337,022 and 317,933) / 133 BCE / about 395,000 by 124 BCE (de Ligt 2007) | `rm-278` |
| the First Servile War: fought / Rupilius wins | c. 135 – 132 BCE (one review has roughly 141 – 131) / 132 BCE | `rm-280` |
| Tiberius Gracchus: born / tribune and killed | c. 163 BCE (Plutarch, Caius Gracchus 1: not yet 30) / 133 BCE | `rm-281` |
| the Lex Sempronia agraria: carried / the older limit | 133 BCE (Hölkeskamp) / By tradition 367 BCE (Pellam; modern doubt that the older law is historical) | `rm-282` |
| the Gracchan land commission: created / the cases moved from it | 133 BCE / 129 BCE (Greenidge) | `rm-283` |
| the death of Tiberius Gracchus / the special inquiry | 133 BCE / 132 BCE (Greenidge) | `rm-284` |
| Gaius Gracchus: tribune / died | 123 – 122 BCE / 121 BCE | `rm-285`, `rm-290` |
| the lex frumentaria: carried | 123 BCE (Rickman: early in the year) | `rm-286` |
| the equestrian order: senators out (the draft's own row) / the jury law / shared juries | 129 BCE / 123 BCE / 70 BCE (the sources conflict over the jury law's numbers: `rm-285`'s agent flagged "300 + 300") | `rm-287` |
| the extortion court: Calpurnian law / Acilian law / Sulla's law / mixed panels | 149 BCE / 123 – 122 BCE / 81 BCE / 70 BCE | `rm-288` |
| the *senatus consultum ultimum*: first used / later uses | 121 BCE (Bailey's review prints 122) / 100 BCE, 63 BCE and 49 BCE | `rm-289` |
| the Gracchan laws / Cicero's speech defining optimates and populares | 133 – 123 BCE / 56 BCE | `rm-291` |
| the Jugurthine War / Marius's triumph | 112 – 105 BCE / 104 BCE (Lendering's own bracket for the capture reads 106 against his article's 105) | `rm-292` |
| Jugurtha: at Numantia / Micipsa died / the siege of Cirta / led in triumph | 134 BCE / 118 BCE / 112 BCE / 104 BCE (the modern sources disagree on his visit to Rome and the handing-over, so no row) | `rm-293` |
| Gaius Marius: born / tribune / took command / beat the Teutones / the Cimbri / sixth consulship / died | c. 157 BCE / 119 BCE / 107 BCE / 102 BCE / 101 BCE / 100 BCE / 86 BCE | `rm-294` |
| Marius's levy of the poorest | 107 BCE (modern accounts; Sallust gives the consulship, not a BCE year; `rm-664` prints 104 BCE for the eagle standard, which Pliny does not give) | `rm-295` |
| the Cimbri and Teutones: set out / first clash / last battles | c. 120 BCE (the usual estimate; Martens 2025 argues for much earlier) / 113 BCE / 102 BCE (Teutones) and 101 BCE (Cimbri) | `rm-297` |
| the Battle of Arausio / Aquae Sextiae / Vercellae | 6 October 105 BCE (the day is Plutarch, Lucullus 27; the year is Last) / 102 BCE / 101 BCE, 30 July in the Roman calendar (Plutarch, Marius 26) | `rm-298`, `rm-299`, `rm-300` |
| the comitia tributa: quaestors first elected by the tribes (tradition) | 447 BCE | `rm-701` |
| ambitus: Livy's first law (tradition, and doubted) | 432 BCE | `rm-704` |
| the praetorship created (tradition) | 366 BCE | `rm-707` |
| the aediles: the plebeian pair (tradition) / the curule pair | 494 BCE / 366 BCE | `rm-708` |
| the quaestorship: elected by the people (tradition) / opened to the plebs | 447 BCE / 421 BCE | `rm-709` |
| the censorship: created (tradition) / the first plebeian censor | 443 BCE / 351 BCE | `rm-710` |
| prorogation: the first extended command | 326 BCE (a modern review; Livy's vote falls in the consular year Varro's count makes 327) | `rm-711` |
| provocatio: the first Valerian law (tradition) / the second (tradition) / the third | 509 BCE / 449 BCE / 300 BCE | `rm-717` |
| mancipatio: in the Twelve Tables (tradition) | 451 – 450 BCE | `rm-731` |
| the first proconsul | 326 BCE (as `rm-711`; the vote in Livy's consular year, 327 BCE) | `rm-711`, `rm-740` |
| the aerarium: the manumission tax (Livy; a modern reckoning) | 357 BCE | Livy 7.16 (no longer on `rm-745`) |
| the denarius: Pliny's year, as one modern history converts it | 269 BCE | `rm-748` |
| the Parthian Empire: the Arsacid era begins | 247 BCE | `rm-773` |
| tutela mulierum: in the Twelve Tables (tradition) | 451 – 450 BCE | `rm-795` |
| Ostia founded (tradition) / the castrum built | 620 BCE / c. 400 – 200 BCE | `rm-847` |
| the as: first cast (hoards) | c. 280 – 264 BCE | `rm-852` |
| argentarii: Livy's banks at Rome first attested | 310 BCE | `rm-853` |
| the ludi Romani: repeated after Latinius's dream (tradition) / Varro's year for it | 491 BCE / 280 BCE | `rm-867` |
| gladiators: the first show at Rome | 264 BCE | `rm-868` |
| the munus: the first show at Rome | 264 BCE | `rm-871` |
| elephants captured from Carthage shown in the Circus (Pliny's year 502 from the founding); not yet a true hunt | 252 BCE | `rm-873` |
| the Temple of Castor and Pollux: vowed / dedicated (tradition) | 499 BCE (Livy) or 496 BCE (Dionysius) / 15 July 484 BCE | `rm-894` |
| the keepers of the Sibylline Books: raised to ten (by tradition) / to fifteen, probably under Sulla | 367 BCE / 81 BCE | `rm-895` |
| the pontifex maximus: the first plebeian | c. 254 BCE | `rm-896` |
| the College of Pontiffs opened to plebeians / the augurs raised to nine (the Ogulnian law) | 300 BCE | `rm-897`, `rm-898` |
| the Saturnalia instituted with the temple (tradition, Livy) | 497 BCE | `rm-917` |
| the cult of Aesculapius arrives on the Tiber Island / also dated (Platner and Ashby give both) | 291 BCE / 292 BCE | `rm-921` |
| Tiber Island: plague at Rome / sacred snake of Aesculapius arrives (traditional; one entry of Platner and Ashby says 292) / temple dedicated, perhaps | 293 BCE / 291 BCE / 289 BCE | `rm-921` |
| the Capitoline Brutus: the museum's dating / also dated (a review) / donated / demanded by Napoleon's truce with the pope | c. 400 – 200 BCE / c. 125 – 75 BCE / 1564 / 1796 | `rm-972` |

## The middle and late Republic

| event | the collection says | source |
|---|---|---|
| the consulships of Marius: first / in succession / the seventh / he died | 107 BCE / 104 – 100 BCE / 86 BCE / 13 January 86 BCE (Livy's summary; the law against iteration of about 151 BCE is Greenidge's and Mommsen's dating, Evans speaks of a ten-year rule) | `rm-301` |
| Saturninus: tribune / again / killed | 103 BCE / 100 BCE / 10 December 100 BCE (the Cambridge Ancient History and Mommsen) | `rm-302` |
| the Second Servile War / Aquillius's ovation | 104 – 100 BCE (the Cambridge Ancient History puts the turn in 101) / 99 BCE | `rm-303` |
| Marcus Livius Drusus: born / tribune and killed | c. 124 – 122 BCE (Evans, after Sumner) / 91 BCE | `rm-304` |
| the Social War / Asculum taken | 91 – 88 BCE (the Samnites and Lucanians still in arms in 87) / 89 BCE | `rm-305` |
| the Italian demand: Flaccus's bill / Gracchus's bill / the law against false citizens (lex Licinia Mucia) / Drusus's promise | 125 BCE / 122 BCE / 95 BCE / 91 BCE (all Heitland's) | `rm-306` |
| the lex Julia | 90 BCE | `rm-307` |
| the enfranchisement of Italy: the laws / the vote by decree / the censuses | 90 – 89 BCE / 84 BCE / 86 BCE (463,000) and 70 BCE (900,000) | `rm-308` |
| Sulla: lived / quaestor / consul / dictator | c. 138 – 78 BCE / 107 BCE / 88 BCE / from late 82 BCE, laid down between mid-81 and summer 79 BCE, disputed (the praetorship 93 BCE in Broughton, 97 BCE in Badian; no row) | `rm-309` |
| the First Mithridatic War / Asia overrun / Athens taken / the peace of Dardanus | 89 – 85 BCE (some start it in 88) / 88 BCE / 86 BCE (1 March is the Cambridge Ancient History's conversion of Plutarch's Kalends of March) / 85 BCE | `rm-310` |
| Mithridates VI: born / reigned / died | c. 135 – 132 BCE (Reinach and Magowska differ) / c. 120 – 63 BCE / 63 BCE (the Cambridge Ancient History, not Lendering's bracket) | `rm-311` |
| the Asiatic Vespers | 88 BCE | `rm-312` |
| Sulla's march on Rome | 88 BCE | `rm-313` |
| Cinna: consul / killed | 87 – 84 BCE / 84 BCE | `rm-314` |
| the Marian terror: the killings / Marius died | 87 BCE / January 86 BCE | `rm-315` |
| the civil war of 83 BCE / Sacriportus | 83 – 82 BCE / 82 BCE (no ancient author gives the spring of 83 for the landing) | `rm-316` |
| the Battle of the Colline Gate | 1 November 82 BCE (Velleius's Kalends of November, pre-Julian) | `rm-317` |
| Sulla's proscriptions / the lists closed | 82 – 81 BCE / 1 June 81 BCE (Cicero, pleading for Roscius) | `rm-318` |
| Sulla's dictatorship / consul again / laid down by / died | 82 BCE / 80 BCE / 79 BCE (end of 81 in Badian; Vervaet has 79) / 78 BCE | `rm-319` |
| Sulla's laws / partly undone (the tribunes, the juries) | 81 – 80 BCE / 70 BCE | `rm-320` |
| the fall of the Roman Republic: usual start / civil war / usual end | 133 BCE / 49 BCE / 27 BCE (each a convention; 88 Appian's, 60 Pollio's, 44 the first Cambridge Ancient History's) | `rm-321` |
| the revolt of Lepidus: consul / revolt | 78 BCE / 78 – 77 BCE | `rm-322` |
| Sertorius: born / to Spain / killed | c. 126 – 123 BCE / 83 BCE / 72 BCE (also dated 73) | `rm-323` |
| the Sertorian War / Pompey appointed / Lauron / Sucro | c. 82 – 72 BCE (some start it in 80) / 77 BCE / 76 BCE / 75 BCE | `rm-324` |
| Pompey: born / consul / killed | 106 BCE / 70, 55 and 52 BCE / 48 BCE (the first triumph 81 BCE in Smith, 79 in the Cambridge Ancient History; no row) | `rm-325` |
| Crassus: consul / again / killed | 70 BCE / 55 BCE / 53 BCE | `rm-326` |
| Spartacus: led the rising / died | 73 – 71 BCE / 71 BCE | `rm-327` |
| the Third Servile War / both consuls beaten | 73 – 71 BCE / 72 BCE | `rm-328` |
| the consulship of Pompey and Crassus | 70 BCE | `rm-329` |
| the tribunate: partly restored / fully restored | 75 BCE / 70 BCE | `rm-330` |
| Cilician piracy: Antonius's campaign / the sea command of the younger Antonius / the seas cleared | 102 BCE / 74 BCE / 67 BCE | `rm-331` |
| the lex Gabinia | 67 BCE | `rm-332` |
| the Third Mithridatic War / the lex Manilia | 74 – 63 BCE (Kallet-Marx and Lendering: 73 – 63) / 66 BCE | `rm-333` |
| Lucullus: consul / eastern command / triumph | 74 BCE / 74 – 66 BCE / 63 BCE | `rm-334` |
| Pompey's settlement of the East / Syria annexed / Jerusalem taken / ratified | 66 – 62 BCE / 64 BCE / 63 BCE / 59 BCE | `rm-335` |
| Cicero: born / consul / died | 106 BCE / 63 BCE / 43 BCE | `rm-336` |
| the trial of Verres / his governorship | 70 BCE / 73 – 71 BCE | `rm-337` |
| Cicero's consulship / elected | 63 BCE / 64 BCE | `rm-338` |
| Catiline: praetor / consular bids / died | 68 BCE / 66 – 63 BCE / January 62 BCE | `rm-339` |
| the Catilinarian conspiracy: the Senate's decree / the First Catilinarian / the arrests | 21 October / 8 November / 3 December 63 BCE (pre-Julian Roman dates in modern dress) | `rm-340` |
| the debate on the conspirators | 5 December 63 BCE (the Nones of December) | `rm-341` |
| Cato the Younger: born / tribune / praetor / died | 95 BCE / 62 BCE / 54 BCE / 46 BCE (quaestor in the 60s BCE, the year disputed; no row) | `rm-342` |
| Julius Caesar: born / consul / in Gaul / died | 100 BCE (Cary; Mommsen and Holmes 102) / 59 BCE / 58 – 50 BCE / 15 March 44 BCE | `rm-343` |
| the First Triumvirate: formed / renewed / ended | 60 – 59 BCE / 56 BCE / 53 BCE | `rm-344` |
| Caesar's first consulship | 59 BCE | `rm-345` |
| Clodius: the Bona Dea affair / tribune / killed | 62 BCE / 58 BCE / 18 January 52 BCE (the Cambridge Ancient History; Purton's Asconius has the 20th) | `rm-346` |
| Cicero's exile: left Rome / the recall law / back in Rome | March 58 BCE / 4 August 57 BCE / 4 September 57 BCE (Cicero's own letter; the Cambridge Ancient History has the 9th) | `rm-347` |
| political violence: Appian's start / Clodius's gangs / the Curia burned | 133 BCE / 58 – 52 BCE / 52 BCE | `rm-348` |
| the conference at Luca / the laws that followed | 56 BCE / 55 BCE | `rm-349` |
| the Gallic Wars / last fighting | 58 – 50 BCE / 51 BCE | Westall 2009, Hirtius (`rm-350`, `wh-354`) |
| Caesar's Commentaries: the campaigns told / in circulation | 58 – 52 BCE / by 46 BCE (Holmes) | `rm-351` |
| Vercingetorix: the rising / executed | 52 BCE / 46 BCE | `rm-352` |
| the siege of Alesia / re-excavated (background only) | 52 BCE / 1991 – 1997 | `rm-353` |
| Caesar's crossings to Britain | 55 BCE and 54 BCE | `rm-354` |
| Crassus's Parthian campaign: Syria voted / first crossing / Crassus killed | 55 BCE / 54 BCE / 53 BCE | `rm-355` |
| the Battle of Carrhae / the standards returned | 53 BCE (the day disputed: 9 June is Ovid's, which Holmes accepts; the Cambridge Ancient History gives 6 May) / 20 BCE | `rm-356` |
| Milo: tribune / Clodius killed / condemned / died | 57 BCE / 18 January 52 BCE / 52 BCE / 48 BCE | `rm-357` |
| Pompey's sole consulship | 52 BCE (Metellus Scipio colleague for the last 5 months) | `rm-358` |
| the crossing of the Rubicon | January 49 BCE (7 January and the night of 10/11 January are modern reckonings; Holmes has 11 January) | `rm-359` |
| Caesar's civil war / Pharsalus / Thapsus / Munda | 49 – 45 BCE / 48 BCE / 46 BCE / 45 BCE | `rm-360` |
| the Battle of Dyrrhachium | 48 BCE | `rm-361` |
| the Battle of Pharsalus | 9 August 48 BCE (the inscribed calendars' Roman date, usually given as 6 June Julian) | `rm-362` |
| the death of Pompey | 28 September 48 BCE (a Roman date of the time) | `rm-363` |
| the Alexandrian War | late 48 – 27 March 47 BCE (a Roman date; the Fasti Maffeiani, in Holmes) | `rm-364` |
| the Battle of Thapsus | 6 April 46 BCE (pre-reform; modern historians put it in February) | `rm-365` |
| the Battle of Munda | 17 March 45 BCE (after the Julian reform of 1 January 45) | `rm-366` |
| Caesar's dictatorship: held / named again / for ten years / for life | 49 – 44 BCE / 48 BCE / 46 BCE / 44 BCE | `rm-367` |
| the Julian calendar: the reform year / in force / the Gregorian reform | 46 BCE / 1 January 45 BCE / 1582 | `rm-368` |
| the Ides of March / the amnesty / Caesar's funeral / Philippi | 15 March 44 BCE / 17 March 44 BCE / 20 March 44 BCE / October 42 BCE | `rm-369` (Lendering, Livius.org) |
| Brutus: born / urban praetor / died | 85 BCE, by the usual dating (Velleius's 37th year would make it c. 78) / 44 BCE / 42 BCE | `rm-370` |
| the cohort in use (Polybius at Ilipa) | 206 BCE | `rm-643` |
| the cohortal legion (a modern name): cohorts in use | 206 BCE | `rm-645` |
| the sacramentum: the tribunes' oath before Cannae (Livy) | 216 BCE | `rm-648` |
| the auxilia: a levy listed by Livy / the Batavian revolt / the Constitutio Antoniniana | 171 BCE / 69–70 CE / 212 CE | `rm-651` |
| the ala: the grant to the turma Salluitana at Asculum | 89 BCE | `rm-652` |
| the gladius: proposed adoption (possibly gradual) / cavalry use / Šmihel burial | 216 – 209 BCE or after the war / by 200 BCE / c. 175 BCE | `rm-657` |
| the pilum: proposed tactical changes / Castellruf finds / Marius's pin as reported by Plutarch | c. 390 – 360 BCE / c. 225 – 200 BCE / 101 BCE | `rm-658` |
| the marching camp: said by Frontinus to copy Pyrrhus’s camp | taken 275 BCE | `rm-666` |
| circumvallation: Agrigentum / Numantia / Alesia / Jerusalem / Masada | 262 BCE / 133 BCE / 52 BCE / 70 CE / 73 or 74 CE | `rm-671` |
| triplex acies: Caesar against the Helvetii / Pharsalus, a fourth line / Arrian’s phalanx | 58 BCE / 48 BCE / 135 CE (Parker: 136) | `rm-673` |
| Caesar's Rhine bridges: the first / the second | 55 BCE / 53 BCE | `rm-675` |
| decimation: Livy's first case (tradition) / Crassus revives it / Caesar's 12 of 120 at Placentia / Antony, Octavian | 471 BCE / 72 – 71 BCE / 49 BCE / 36 BCE, 34 BCE | `rm-677` |
| the Roman constitution (a modern name): the moment Polybius describes | 216 BCE | `rm-696` |
| senatus consulta: the Bacchanalian decree | 7 October 186 BCE | `rm-698` |
| the senatorial order: the ship law | 218 BCE | `rm-699` |
| the comitia: lawmaking moves from the Comitium to the Forum | 145 BCE | `rm-700` |
| the comitia tributa: the last two tribes created | 241 BCE (a modern handbook's year; the Periochae print none) | `rm-701` |
| the ballot laws: Gabinian / Cassian / Papirian / Coelian | 139 BCE / 137 BCE / 131 BCE (Keyes) or 130 BCE (Rafferty 2023) / 107 BCE | `rm-702` |
| the Commentariolum Petitionis: the campaign it belongs to, if genuine | 64 BCE | `rm-703` |
| ambitus: a standing court by / Sulla's law / the consular law / ten years' exile added / Pompey's law / Augustus's law | 116 BCE / c. 81 BCE / 67 BCE / 63 BCE / 52 BCE / 18 BCE | `rm-704` |
| the suffect consul: the one-day consulship | 31 December 45 BCE | `rm-706` |
| the praetors: the provincial pair / six a year | 227 BCE / 197 BCE | `rm-707` |
| the aediles of Ceres (Dio 43.51) / the office last mentioned | 44 BCE / mid-3rd century CE | `rm-708` |
| the suffect consulship: Caninius's one day / dropped by Augustus / regular again / a minor post | 31 December 45 BCE / 28 BCE / 5 BCE / between 313 and 324 CE (disputed) | `rm-706` |
| the praetorship: minimum age set (39) / Sulla's eight / Caesar's 16 | 180 BCE / 81 BCE / 44 BCE | `rm-707` |
| the quaestorship: doubled / first plebeians elected / 40 under Caesar / loses the treasury | 421 BCE / 409 BCE / 45 BCE / 56 CE | `rm-709` |
| the censorship: revived after a gap / Claudius / Vespasian and Titus | 70 BCE / 47 CE / 73 – 74 CE | `rm-710` |
| the comitia tributa: magistrates' elections pass to the Senate (Tacitus) | 14 CE | `rm-701` |
| prorogation routine (one modern view) | 146 BCE | `rm-711` |
| provocatio: the PROVOCO denarius of Porcius Laeca | 110 – 109 BCE | `rm-717` |
| the lex Plautia Papiria | 89 BCE | `rm-718` |
| the praetors' edicts made binding | 67 BCE | `rm-723` |
| the lex Cornelia de sicariis et veneficis | 81 BCE (one recent study; older handbooks print 82) | `rm-734` |
| the standing courts: the first / extended / the jury law | 149 BCE / 81 BCE / 70 BCE | `rm-735` |
| the poena cullei: the first recorded case | 101 BCE | `rm-736` |
| the proconsulship: the five-year law | 52 BCE | `rm-740` |
| the portorium abolished in Italy's harbours | 60 BCE | `rm-742` |
| tributum: citizens exempt / levied again | 167 BCE / 43 BCE | `rm-743` |
| the aerarium seized | 49 BCE | `rm-745` |
| the sestertius and denarius first struck in silver | 211 BCE (the coin catalogue; debated) | `rm-747`, `rm-748` |
| the lex Julia de repetundis | 59 BCE | `rm-750` |
| Gallia Narbonensis: conquered / the first colony | 121 BCE / 118 BCE | `rm-759` |
| Lugdunum founded | 43 BCE | `rm-760` |
| Hispania: two provinces | 197 BCE | `rm-761` |
| Africa: the province formed | 146 BCE | `rm-762` |
| Roman Carthage: the failed colony / Caesar's colony / lost to the Vandals / recovered / Arab conquest | 122 BCE / planned by Caesar, settled from 44 BCE (29 BCE in some accounts) / 19 October 439 CE / 533 CE / 698 CE | `rm-763`; the Punic city's dates are `rm-181`'s |
| the cura annonae: Pompey's grain command | 57 BCE | `rm-767` |
| Roman Syria annexed | 64 BCE | `rm-768` |
| Palmyra: the cavalry raid | 41 BCE | `rm-769` |
| Judaea taken by Rome | 63 BCE | `rm-770` |
| Herod: born / made king / reigned / the Temple begun | c. 73 BCE / 40 BCE / 37 – 4 BCE (a minority: died 1 BCE or later) / c. 20 BCE | `rm-771` |
| the Roman–Parthian Wars (a modern name): begun / Rome's first defeat | 54 BCE (Crassus crosses the Euphrates) / 53 BCE | `rm-772` |
| Bithynia: bequeathed / joined to Pontus | 74 BCE / 64 or 63 BCE | `rm-774` |
| Muziris: the port flourished | c. 100 BCE – 300 CE | `rm-784` |
| divortium: Carvilius's 'first' divorce (tradition; Gellius's translator converts the years; the Twelve Tables and a case of 307/6 BCE are earlier) | 231 BCE / also 235 BCE | `rm-793` |
| the grammaticus: Crates's first lectures (Suetonius: about the time Ennius died) | 168 BCE | `rm-800` |
| collegia: senate decree suppressing them / Clodius's law restoring them | 64 BCE / 58 BCE | `rm-813` |
| the frumentatio: cheap sales / made free / the roll cut | 123 BCE / 58 BCE / 46 BCE | `rm-815` |
| Archagathus, the first Greek physician at Rome (Pliny after Cassius Hemina; the year 535 from the founding on Varro's epoch) | 219 BCE | `rm-821` |
| the Tabula Heracleensis's Latin law (Crawford's range) | 80 – 43 BCE | `rm-834` |
| the Tabula Heracleensis: its rules for towns, also dated / its older Greek face | 86 or 85 BCE / c. 300 BCE | `rm-834` |
| the fish market at Rome burned / rebuilt, when Livy names a macellum | 210 BCE / 209 BCE | `rm-842` |
| the lex Claudia: dated (Livy's narrative) / also dated (one modern view) | 218 BCE / 219 BCE | `rm-845` |
| the as: struck at 2 ounces, ten to a denarius / 16 to a denarius | c. 211 BCE / c. 141 BCE | `rm-852` |
| De agri cultura written (one modern dating) | c. 160 BCE | `rm-860` |
| the lex Roscia theatralis carried | 67 BCE | `rm-866` |
| the lex Roscia hissed in the theatre, until Cicero calmed the people | 63 BCE | `rm-866` |
| the first plays with plots, by Livius Andronicus / the curule aediles created | 240 BCE / 367 or 366 BCE | `rm-867` |
| the shrine of Cloacina on a denarius of Mussidius Longus (Berlin; an older reckoning 43) | 42 BCE | `rm-837` |
| the forica: latrines with many seats at Rome / the building boom / its end | from at least the 2nd century BCE / c. 100 CE / late 4th century CE | `rm-838` |
| the castellum aquae: the Senate’s decree on drawing water / the tank at Nîmes | 11 BCE / first half of the 1st century CE | `rm-839` |
| the hora: the first sundial at Rome (Pliny’s two accounts) / a correct one / Nasica’s water clock | 293 or 263 BCE / 164 BCE / 159 BCE | `rm-840` |
| villa rustica: large farms most numerous in central Italy / Villa Regina at Boscoreale buried | 1st century BCE / 79 CE | `rm-861` |
| Falernian: the vintage of Opimius / attested on a jar | 121 BCE / 102 BCE (White, p. 1 and n. 3, and Gimadeev on the consular date). An earlier estimate of exports to c. 300 CE needs verification in the full Arthur paper. | `rm-862` |
| trapetum: early examples at Olynthus (older rotary olive mills are reported) | 4th century BCE | `rm-863` |
| tegula: tiled roofs in Greece / in Italy / in Rome | 7th century BCE / c. 650 – 625 BCE / 580s BCE | `rm-865` |
| the first venatio on record: lions and panthers hunted at Fulvius's games | 186 BCE | `rm-873` |
| Paullus has deserters trampled by elephants | 167 BCE | `rm-874` |
| damnatio ad bestias: deserters thrown to the beasts after Carthage fell | 146 BCE | `rm-874` |
| the naumachia: the first large show | 46 BCE | `rm-875` |
| the Theatre of Pompey: dedicated / the temple inscribed | 55 BCE / 52 BCE | `rm-880` |
| Decimus Laberius acts at Caesar’s games (47/46 in modern work, 45 in old handbooks) | 46 BCE, probably | `rm-882` |
| Decimus Laberius died, in the tenth month after Caesar’s murder (Jerome) | c. January 43 BCE | `rm-882` |
| the Temple of Castor and Pollux rebuilt by Metellus | 117 BCE | `rm-894` |
| the pontiffs and the augurs enlarged to fifteen by Sulla | 81 BCE | `rm-897`, `rm-898` |
| captives sold sub corona: Veii (tradition) / the Veneti | 396 BCE / 56 BCE | `rm-803` |
| declamation: the censors’ edict on Latin rhetoricians | 92 BCE | `rm-801` |
| the puticuli: in use (no find dates them) / the praetor Lucius Sentius’s edict, the pits already sealed / the district covered for the gardens of Maecenas | c. 300 – 100 BCE / c. 93 – 80 BCE / c. 40 – 35 BCE | `rm-816` |
| Caesar’s grant of citizenship to doctors at Rome (Suetonius gives no year) | c. 49 – 44 BCE | `rm-821` |
| the Campus Martius: temple of Apollo / of Bellona / Circus Flaminius | 431 BCE / 296 BCE / 221 BCE | `rm-826` |
| the domus: Octavius consul / Cicero buys his Palatine house | 165 BCE / 62 BCE | `rm-830` |
| the Roman villa: a farm just north of Rome replaced by a villa / villas by the sea begin | c. 500 BCE / late 2nd century BCE | `rm-832` |
| the horti Lucullani laid out, before the triumph of 63 BCE | from about 66 BCE | `rm-833` |
| columbaria: one of the first at Rome | c. 55 – 35 BCE | `rm-825` |
| Spurinna's warning to Caesar (probably mid-February; the Ides exchange first in Valerius Maximus) | 44 BCE | `rm-900` |
| Vestal Virgins: Opimia and Floronia condemned / Cornelia buried alive / Temple of Vesta closed | 216 BCE / c. 90 CE (89–91) / 394 CE | `rm-901` |
| flamen Dialis: Flaccus praetor / Merula's suicide / post refilled | 183 BCE / 87 BCE / 11 BCE (14 BCE proposed, not widely accepted) | `rm-902` |
| the Saturnalia’s public banquet and cry, the day to be kept for ever (Livy 22.1) | 217 BCE | `rm-917` |
| Polemius Silvius’s calendar marks 17 December as feriae servorum | 448 CE | `rm-917` |
| the Lupercalia at which Antony offered Caesar the diadem (15 February) | 44 BCE | `rm-918` |
| Magna Mater: sacred stone arrives, lodged with Victory; temple contracted (Livy 29.37) / Palatine temple dedicated 11 April | 204 BCE / 191 BCE | `rm-922` |
| Latin literature: the conventional Golden Age / a German handbook’s span | 70 BCE – 14 CE / 83 BCE – 17 CE | `rm-931` |
| Old Latin: one modern convention (Clackson and Horrocks) | c. 400 – 150 BCE | `rm-932` |
| Livius Andronicus: lived (modern estimate) / first play / the girls’ hymn | c. 284 – 204 BCE / 240 BCE / 207 BCE | `rm-933` |
| Ennius: born / brought to Rome by Cato (year inferred) / died | 239 BCE / c. 204 BCE / 169 BCE | `rm-934` |
| Fabula palliata: first staged by Roman tradition | c. 240 BCE | `rm-935` |
| Plautus: born (a later calculation) / Stichus staged / Pseudolus staged / died (Cicero) | c. 254 BCE / 200 BCE / 191 BCE / 184 BCE | `rm-936` |
| Terence: born (estimate) / plays staged / died (Suetonius) | c. 195 – 185 BCE / 166 – 160 BCE / 159 BCE | `rm-937` |
| Gaius Lucilius: born (usual reckoning / alternative / Jerome) / began the satires / died (Jerome / others) | c. 180 BCE / 168 BCE / 148 BCE / c. 130 BCE / 103 BCE / 102 or 101 BCE | `rm-939` |
| Fabius Pictor's embassy to Delphi after Cannae | 216 BCE | `rm-940` |
| Fabius Pictor's date for the founding of Rome (first year of the 8th Olympiad) | 748 – 747 BCE; the card prints 747 BCE, as the Loeb note does | `rm-940` |
| the Philippics: the first / the last surviving | 2 September 44 BCE / 21 April 43 BCE | `rm-941` |
| the letters to Atticus: the first / the last / found by Petrarch | 68 BCE / 44 BCE / 1345 | `rm-942` |
| De officiis written | 44 BCE | `rm-943` |
| the Rhetorica ad Herennium probably written | c. 86 – 82 BCE | `rm-944` |
| De rerum natura: first mentioned (Cicero to Quintus) / found by Poggio | 54 BCE / 1417 | `rm-945` |
| Catullus lived (the poems with Jerome’s ‘30th year’; Jerome himself: born 87, died 58/57 BCE) | c. 84 – 54 BCE | `rm-946` |
| Catullus in Bithynia with Memmius | 57 – 56 BCE | `rm-946` |
| Cicero’s joke about the ‘newer’ poets (Att. 7.2.1) | 26 November 50 BCE | `rm-947` |
| Sallust: born / tribune / expelled from the Senate / governor of the new African province / died | c. 86 / 52 / 50 / 46 / c. 35 BCE | `rm-948` |
| Virgil: born / died (the Life) | 15 October 70 BCE / 21 September 19 BCE | `rm-949` |
| Eclogues / Georgics / Aeneid composed | c. 42 – 39 / c. 36 – 29 / c. 29 – 19 BCE | `rm-949` |
| the Aeneid composed | c. 29 – 19 BCE | `rm-950` |
| the *Georgics* finished and read to Octavian (begun about 7 years earlier, c. 36; an 1898 handbook has 37 – 30) | 29 BCE | `rm-951` |
| Propertius born (a guess) | c. 50 BCE | `rm-957` |
| Propertius: first book published (estimate) | c. 26 – 25 BCE | `rm-957` |
| the Tomb of Eurysaces built (the Capitoline Museums 40 – 30 BCE; Turismo Roma 30 – 20 BCE) / enclosed by Honorius / uncovered | c. 40 – 20 BCE / early 5th century CE / 1838 | `rm-971` |
| the Pompeian styles: first / second / third / fourth / the scheme published | c. 200 – 80 BCE / c. 80 – 15 BCE / c. 15 BCE – 50 CE / c. 50 – 79 CE / 1882 | `rm-977` |
| the Basilica Aemilia: contracted / water clock / shields / rebuilt by Paullus / burned / restored again / fire under Carinus / roof burned | 179 BCE / 159 BCE / 78 BCE / 55 – 34 BCE / 14 BCE / 22 CE / 283 CE / early 5th century CE | `rm-984` |
| Roman aqueducts: the first at Rome (Aqua Appia) / Agrippa's water board / the last at Rome (Aqua Alexandrina) / cut by the Goths | 312 BCE / 11 BCE / 226 CE / 537 CE | `rm-988` |
| Rome's 11 aqueducts (the table of `rm-988`): Appia / Old Anio / Marcia / Tepula / Julia / Virgo / Alsietina / Claudia and Anio Novus / Traiana / Alexandrina | 312 BCE / 272 – 269 BCE / 144 – 140 BCE / 126 – 125 BCE / 33 BCE / 19 BCE / 2 BCE / 38 – 52 CE / 109 CE / 226 CE | `rm-988` |
| the Pons Fabricius: built / the consuls' repairs, probably after the floods of 23 and 22 BCE | 62 BCE / 21 BCE | `rm-993` |
| Vitruvius writes <i>De architectura</i> | after 31 BCE, probably early 20s BCE | `rm-996` |

## The Principate

| event | the collection says | source |
|---|---|---|
| Augustus: born / named Augustus / died | 23 September 63 BCE (Suetonius) / 16 January 27 BCE / 19 August 14 CE | `rm-371` |
| Caesar's will: made / opened | 13 September 45 BCE (Suetonius's Ides) / March 44 BCE | `rm-372` |
| the War of Mutina / Forum Gallorum / Mutina / Octavian consul | 44 – 43 BCE / 14 April 43 BCE / 21 April 43 BCE / 19 August 43 BCE (not 22 September) | `rm-373` |
| the Second Triumvirate: the lex Titia / renewed / Lepidus removed / ended | 27 November 43 BCE / 37 BCE / 36 BCE / 33 – 32 BCE (moderns differ) | `rm-374`, `rm-375` |
| the death of Cicero | 7 December 43 BCE (Tacitus, citing Tiro) | `rm-376` |
| the Battle of Philippi | October 42 BCE (the second battle on 23 October in the Cambridge Ancient History and later work, from an inscribed calendar; the first about three weeks earlier; Holmes's 23 October and 16 November are superseded) | `rm-377` |
| the Perusine War / the surrender | 41 – 40 BCE / about the end of February 40 BCE | `rm-378` |
| the Pact of Brundisium | autumn 40 BCE (end of September or beginning of October in Holmes, the first days of October in the Cambridge Ancient History) | `rm-379` |
| Sextus Pompey: born / fleet command / the Misenum pact / Naulochus / died | c. 76 – 67 BCE (disputed) / 43 BCE / 39 BCE / 36 BCE / 35 BCE (Miletus in Appian; captured at Midaeum in Dio) | `rm-380` |
| the Battle of Naulochus | 3 September 36 BCE (the Fasti Amiternini) | `rm-381` |
| Agrippa: born / aedile / married Julia / died | c. 64 – 63 BCE / 33 BCE / 21 BCE / 12 BCE | `rm-382` |
| Mark Antony: born / consul / triumvir / Actium / died | 83 BCE / 44 BCE / 43 BCE / 2 September 31 BCE / 1 August 30 BCE | `rm-383` |
| Cleopatra VII: born / reigned / met Antony at Tarsus / died | 69 BCE / 51 – 30 BCE / 41 BCE / 30 BCE (12 August in one modern chronology) | `rm-384` |
| the Donations of Alexandria / the despatch shelved | 34 BCE / 32 BCE | `rm-385` |
| Antony's will seized and read / war declared | 32 BCE | `rm-386` |
| the Battle of Actium | 2 September 31 BCE (Dio) | `rm-387` |
| Egypt: Alexandria taken / the Philae stele | 1 August 30 BCE / April 29 BCE | `rm-388` |
| the first settlement / named Augustus | 13 January 27 BCE / 16 January 27 BCE | `rm-389` |
| clipeus virtutis award / Arles copy / discovery / silver denarius | January 27 BCE / 26 BCE / 1951 / c. 19–18 BCE | `rm-390` · Jones, *Cambridge Ancient History* 10, 129–30 and Barron, [AE 1952, 165](https://www.judaism-and-rome.org/shield-augustus-ae-1952-165). The [Praeneste calendar](https://www.attalus.org/docs/cil/add_8.html) dates the crown vote to 13 January and the name to 16 January. The shield’s dedication is disputed. [Lawrence 65](https://www2.lawrence.edu/dept/art/BUERGER/CATALOGUE/065.HTML) dates the coin. |
| Augustus as princeps senatus | 28 BCE – 14 CE | `rm-391` |
| the second settlement / the consulship resigned | 23 BCE / 1 July 23 BCE (the moderns' day; Dio gives none) | `rm-392` |
| the tribunician power: sacrosanct / rights voted / counted from | 36 BCE / 30 BCE / 23 BCE | `rm-393` |
| the greater imperium / the Cyrene edicts | 23 BCE / 7 – 6 BCE | `rm-394` |
| the Principate: usual start / usual end / other end | 27 BCE / 284 CE / 235 CE (each a modern convention) | `rm-395` |
| the Res Gestae: completed / found at Ankara | 14 CE / 1555 | `rm-396` |
| the imperial provinces: division / first transfers | 27 BCE / 22 – 11 BCE | `rm-397` |
| the discharge terms fixed / rates set / the fund created | 13 BCE / 5 CE (one modern account: 6 CE) / 6 CE | `rm-398` |
| the Praetorian Guard: double pay / first prefects / abolished | 27 BCE / 2 BCE / 312 CE | `rm-399` |
| the aerarium militare founded | 6 CE | `rm-400` |
| the Temple of Apollo Palatinus: vowed / dedicated / burned | 36 BCE / 9 October 28 BCE (the stone calendars' day) / 363 CE (Ammianus: the night before 19 March) | `rm-401` |
| the Forum of Augustus: vowed / dedicated | 42 BCE (Suetonius's and Ovid's vow at Philippi; one modern view: invented later) / 2 BCE (the day disputed: 1 August from Dio, 12 May from Ovid and the only day in the inscribed calendars) | `rm-402` |
| the Ara Pacis: decreed / dedicated | 4 July 13 BCE / 30 January 9 BCE (the calendars' days) | `rm-403` |
| the Mausoleum of Augustus: begun / first burial / Augustus laid there | 28 BCE / 23 BCE / 14 CE | `rm-404` |
| the Augustus of Prima Porta: the bronze original / the marble / found | c. 20 BCE / 15 CE (one museum's date; the Vatican: early 1st century CE; one older view: under Claudius) / 1863 | `rm-405` |
| the ludi saeculares: Augustan / Claudian / last / the Acta found | 31 May – 3 June 17 BCE / 47 CE (also Domitian 88 CE, Severus 204 CE) / 248 CE / 20 September 1890 | `rm-406` |
| the marriage laws: lex Julia / lex Papia Poppaea | 18 BCE / 9 CE | `rm-407` |
| Julia the Elder: born / exiled / died | 39 BCE / 2 BCE / 14 CE | `rm-408` |
| the ward reform / the Vicus Sandaliarius altar / the fire duty ended | 7 BCE / 2 BCE / 6 CE | `rm-409` |
| principes iuventutis: Gaius named / Lucius named / Lucius died / Gaius died | 5 BCE / 2 BCE / 2 CE / 4 CE; Nero named in 51 CE | `rm-410` |
| Livia: born / married Octavian / died / deified | 58 BCE, or perhaps 59 BCE / 17 January 38 BCE / 29 CE / 42 CE (17 January; the older Cambridge Ancient History: 41) | `rm-411` |
| Agrippa Postumus: born / adopted / banished / killed | 12 BCE / 26 June 4 CE (the usual modern date; 27 June in Velleius), as Tiberius's own adoption / 7 CE / 14 CE | `rm-412` |
| Drusus the Elder: born / the Raetian War / campaigns / died | 38 BCE (14 January in one account, spring in another) / 15 BCE / 12 – 9 BCE / 9 BCE | `rm-413` |
| the Teutoburg Forest / the dead buried | 9 CE (September only probable; the site disputed, Kalkriese often proposed) / 15 CE | `rm-414` |
| Augustus consecrated | 17 September 14 CE (the Fasti Amiternini); his temple dedicated 30 August 37 CE | `rm-415` |
| the Julio-Claudians / also dated / Nero died | 27 BCE – 68 CE / 31 BCE – 68 CE / 9 June 68 CE (a modern day) | `rm-416` |
| Tiberius: born / reigned / died | 16 November 42 BCE / 14 – 37 CE / 16 March 37 CE (the Arval acts; Dio ten days later) | `rm-417` |
| dies imperii: Vespasian's / Hadrian's | 1 July 69 CE (Tacitus) / 11 August 117 CE; Tiberius's disputed (17 September or early September 14 CE) | `rm-418` |
| Germanicus: born / adopted / triumph / died | 24 May 15 BCE / 4 CE / 26 May 17 CE / 10 October 19 CE | `rm-419` |
| the Pannonian mutiny / the eclipse | 14 CE / 27 September 14 CE, before dawn: the night of 26–27 September (NASA's catalogue) | `rm-420` |
| Arminius: Varus defeated / Idistaviso / killed | 9 CE / 16 CE / 19 CE (the Cambridge Ancient History; Furneaux: 21 CE); born c. 18 BCE, counted back from Tacitus's 37 years | `rm-421` |
| Gnaeus Piso: consul / legate of Syria / the Senate's decree | 7 BCE / 17 CE / 10 December 20 CE | `rm-422` |
| Sejanus: prefect / consul / executed | 14 – 31 CE / 31 CE / 18 October 31 CE (the Cambridge Ancient History) | `rm-423` |
| Macro: prefect / died | 31 – 38 CE / 38 CE | `rm-424` |
| Capreae: taken by Augustus / Tiberius there | 29 BCE / 27 – 37 CE (he left Rome in 26, and died on the mainland) | `rm-425` |
| maiestas: the lex Appuleia / revived / revived by Gaius | 103 or 100 BCE / 15 CE / 39 CE (Dio's order of events) | `rm-426` |
| Caligula: born / reigned / killed | 31 August 12 CE / 18 March 37 – 41 CE / 24 January 41 CE | `rm-427` |
| Cassius Chaerea: the Rhine mutiny / executed | 14 CE (Tacitus's mention) / 41 CE | `rm-429` |
| Claudius: born / reigned / Britain / died | 1 August 10 BCE / 41 – 54 CE / 43 CE / 13 October 54 CE | `rm-430` |
| the donativum: the first for an accession / Nero's / refused by Galba / the empire auctioned | 41 CE / 54 CE / 68 – 69 CE / 193 CE | `rm-431` |
| Camulodunum: coins stamped CAM / taken / colony / destroyed | from the late 1st century BCE (Tasciovanus) / 43 CE / c. 49 CE (a modern inference; made out of the legionary fortress) / 60 or 61 CE | `rm-432` |
| Caratacus: resisted / handed over | 43 – 51 CE / 51 CE | `rm-433` |
| Pallas: honoured / dismissed / died | 52 CE / 55 CE / 62 CE | `rm-434` |
| the Lyon Tablet: the speech / found | 48 CE / 1528 | `rm-435` |
| the Aqua Claudia: begun / dedicated / restored | 38 CE / 1 August 52 CE (Frontinus's day and consuls; Tacitus, Annals 11.13, may mean 47) / 71 CE | `rm-436` |
| Messalina: born / married Claudius / killed | c. 25 CE, or before 20 CE / c. 39 CE / 48 CE | `rm-437` |
| Agrippina the Younger: born / married Claudius / Augusta / killed | 6 November 15 CE / 49 CE / 50 CE / March 59 CE | `rm-438` |
| Nero: born / reigned / Britannicus died / Great Fire / died | 15 December 37 CE / 13 October 54 – 9 June 68 CE / February 55 CE / 19 July 64 CE (Tacitus) / 9 June 68 CE | `rm-439` |
| Burrus: prefect / hailed Nero / died | 51 – 62 CE / 13 October 54 CE (Tacitus's day) / 62 CE | `rm-440` |
| Anicetus: Agrippina killed / exiled | March 59 CE / 62 CE | `rm-441` |
| the Boudican revolt | 60 or 61 CE (Tacitus's year 61; Henderson argues 60) | `rm-442`, `rm-443` |
| Corbulo: in Germany / sent east / Artaxata / died | 47 CE / 55 CE / 58 CE (one modern dating: 59) / 67 CE; the settlement with Parthia in 63 CE | `rm-444` |
| Rhandeia: Paetus's surrender / the diadem laid down / Tiridates crowned at Rome | 62 CE / 63 CE / 66 CE | `rm-445` |
| the Great Fire | 19 July 64 CE (the day Tacitus says some noted; Momigliano: the night of 18 July); burned 9 days in all by the Domitianic inscription (CIL VI 826) | `rm-446` |
| the Domus Aurea: begun / still unfinished at Nero's death / the fire | 64 CE / 68 CE / 104 CE (Trajan's filling came after it) | `rm-447` |
| the Neronian persecution | 64 CE | `rm-448` |
| the Pisonian conspiracy betrayed | April 65 CE | `rm-449` |
| Nero in Greece / Achaea freed | 66 – 68 CE / 28 November 67 CE (Henderson; Momigliano: 66) | `rm-450` |
| the First Jewish–Roman War: outbreak / Masada falls | 66 CE / 73 CE (Momigliano, Schürer; Mason and Magness: 74 CE) | `rm-451` |
| Vindex: revolt / Vesontio and his death | March 68 CE / April or May 68 CE (the moderns' months; Levick: end of April or early May) | `rm-452` |
| Nymphidius Sabinus: prefect / turned the guard | 65 – 68 CE / June 68 CE | `rm-453` |
| hostis: Marius (Sulla, the first use) / Catiline / Antony / Nero | 88 BCE / 63 BCE / 43 BCE / 68 CE (Nero died 9 June 68 CE, a modern day) | `rm-454` |
| Verginius Rufus: born / consul / Vesontio / consul again / died | c. 14 CE (Levick: 13 or 14) / 63 CE / 68 CE / 69 and 97 CE / 97 CE | `rm-455` |
| 69 CE: Galba killed / Otho died / Vitellius killed | 15 January / 16 April (Henderson) / 20 December 69 CE (the Cambridge Ancient History, Livius; Henderson: 21); Vespasian hailed 1 July, confirmed by the senate the day after Vitellius died | `rm-456`, `rm-457`, `rm-458`, `rm-460` |
| Galba: born / hailed / reigned | 24 December 3 BCE (Livius's form of Suetonius's day) / about 2 April 68 CE (Stevenson; Livius: c. 5 April) / June 68 – January 69 CE | `rm-457` |
| Otho: born / hailed | 28 April 32 CE / 15 January 69 CE | `rm-458` |
| the First Battle of Bedriacum / the camp surrendered | 14 April (Livius; Ramsay's note) or 15 April 69 CE (Henderson) / the day after | `rm-459` |
| Vitellius: born / proclaimed | 15 CE / 2 January 69 CE | `rm-460` |
| Titus: born / reigned / died | 30 December 39 CE (most scholars; Suetonius's year gives 41) / 24 June 79 – 13 September 81 CE / 13 September 81 CE | `rm-471` |
| Masada: seized / fell | 66 CE / 73 or 74 CE (Schürer and Momigliano: 73) | `rm-472` |
| the fiscus Iudaicus: imposed / Domitian's exaction / Nerva's coins | 70 CE / 81 – 96 CE / 96 CE | `rm-473` |
| the Arch of Titus: built / the triumph shown / rebuilt | after 81 CE / 71 CE / 1822 | `rm-474` |
| the Colosseum: begun / dedicated / last hunts | c. 70 CE / 80 CE / 523 CE | `rm-475`, `rm-476` |
| the Liber Spectaculorum: published | 80 CE (the usual view) or c. 83 – 85 CE, under Domitian (Buttrey) | `rm-476` |
| the eruption of Vesuvius | 24 August 79 CE (the best manuscripts) or autumn 79 CE (the wind, a charcoal note of 17 October; 24 October has no good manuscript behind it) | `rm-477` |
| Pompeii: colony / earthquake / buried / found | 80 BCE / 62 CE (Tacitus; Seneca's consuls give 63) / 79 CE / 1748 | `rm-478` |
| Herculaneum: buried / theatre found / dig began / papyri found | 79 CE / 1709 / 1738 / 1752 | `rm-479` |
| Pliny the Elder: born / the Natural History published / died | 23 or 24 CE / 77 CE / 79 CE | `rm-480` |
| the Second Battle of Bedriacum / the sack of Cremona ended | from 24 October (Livius) or 27 October 69 CE (Henderson) / 31 October 69 CE (Henderson only) | `rm-461` |
| Titus Flavius Sabinus killed | 19 December 69 CE (Henderson) | `rm-462` |
| the arcanum imperii: the years / the Histories written | 68 – 69 CE / c. 104 – 109 CE (the Loeb editor) | `rm-463` |
| the revolt of the Batavi | 69 – 70 CE | `rm-464` |
| Vespasian: born / reigned / died | 17 November 9 CE / 69 – 79 CE / 23 June (Suetonius) or 24 June 79 CE (the Cambridge Ancient History) | `rm-465` |
| the lex de imperio Vespasiani: the Senate's vote / shown by Cola di Rienzo / to the Capitol | 21 or 22 December 69 CE (the day after Vitellius died, Charlesworth puts the vote on 22 December), publication possibly early in January 70 CE (Hellems) / before Cola became tribune in May 1347 / 1576 | `rm-466` |
| the fiscus: a central chest / fiscal courts | 41 – 54 CE (one older view) / 53 CE | `rm-467` |
| adlectio: Claudius censor / the Flavian censors / Domitian censor for life | 47 – 48 CE / 73 – 74 CE / 85 CE (Trajan dropped the title) | `rm-468` |
| the siege of Jerusalem / the outer wall taken | April – September 70 CE / May 70 CE | `rm-469` |
| the Second Temple: built / Herod's rebuilding / destroyed | 520 – 516 BCE / 20 – 19 BCE / 70 CE | `rm-470` |
| Domitian: born / reigned / killed | 24 October 51 CE / 81 – 96 CE / 18 September 96 CE | `rm-481`, `rm-489`, `rm-490` |
| the informers: punished by Titus / used by Domitian / curbed by Nerva | 79 – 81 CE / from 89 CE / 96 CE | `rm-482` |
| Domitian's Dacian War / Tapae | 85 – 89 CE (Fuscus killed probably 86 CE) / 88 CE (Soria Molina) | `rm-483` |
| Agricola: born / governor of Britain / died | 13 June 40 CE / 77 – 84 CE or 78 – 85 CE (Mons Graupius 83 or 84 CE) / 23 August 93 CE | `rm-484` |
| the Battle of Mons Graupius | 83 CE (Breeze) or 84 CE (Burn, Woolliscroft) | `rm-485` |
| Inchtuthil: in use / demolished | c. 83 – 87 CE / 86 or 87 CE | `rm-486` |
| the Flavian Palace: begun / completed | c. 81 CE / c. 92 CE | `rm-487` |
| Domitian's memory condemned | 96 CE | `rm-488` |
| the Flavians ruled | 69 – 96 CE | `rm-490` |
| the Nerva–Antonines / Commodus died | 96 – 192 CE / 31 December 192 CE | `rm-491` |
| Nerva: born / reigned / adopted Trajan / died | 8 November, probably 30 CE (Longden; Livius: 30 November; Dio's age gives 32) / 96 – 98 CE / October 97 CE / January 98 CE | `rm-492` |
| Plotina: empress / the Epicurean letter / died | 98 – 117 CE / 121 CE / 122 CE (Henderson) or 123 CE or later (Livius) | `rm-493` |
| Trajan: born / reigned / Optimus in the official name / died | 18 September, probably 53 CE / 28 January 98 – August 117 CE / 114 CE / August 117 CE (8 or 9 August) | `rm-494` |
| Trajan's Dacian Wars: first / second / the province / abandoned | 101 – 102 CE / 105 – 106 CE / 106 CE / c. 271 CE (some date it as late as 275: `rm-777`) | `rm-495` |
| Decebalus: king by / died | c. 86 CE / 106 CE | `rm-496` |
| Trajan's Column: dedicated / Saint Peter set on it | 12 May 113 CE / 1588 | `rm-497` |
| the Forum of Trajan dedicated | January 112 CE | `rm-498`, `rm-499` |
| Trajan's Market: built / cleared | c. 100 – 112 CE / 1926 – 1934 | `rm-499` |
| the alimenta: Nerva's plan / Trajan's start / the Baebian tablet / the Veleia tablet | 97 CE / 99 CE / 101 CE / 103 – 114 CE | `rm-500` |
| Trajan's Parthian campaign: begun / Ctesiphon taken / the revolts | 114 CE / 116 CE / 116 – 117 CE | `rm-501` |
| Arabia Petraea annexed / the Via Nova Traiana | 106 CE / 111 – 114 CE | `rm-502` |
| Hadrian: born / reigned / died | 24 January 76 CE (the Historia Augusta's day, as its Loeb editor converts it) / 117 – 138 CE / 10 July 138 CE | `rm-503` |
| Parthamaspates crowned | 116 CE | `rm-504` |
| the Panhellenion founded | 131 – 132 CE | `rm-505` |
| Hadrian's Wall: begun / complete by / garrisons left | c. 122 CE (an inference; one study argues earlier) / 138 CE / c. 407 – 411 CE | `rm-506` |
| Lambaesis: the legion arrives / Hadrian's review / the legion disbanded and re-formed | c. 125 CE / 1 July 128 CE / 238 – 253 CE | `rm-507` |
| the Pantheon: Agrippa's temple / rebuilt / made a church | 27 – 25 BCE / c. 112 – 124 CE (brick stamps: begun under Trajan, finished under Hadrian; an older view 118 – 125 CE) / 609 CE | `rm-508` |
| Hadrian's Villa: begun / bought by Italy | c. 118 CE / 1871 | `rm-509` |
| Antinous drowned / Antinoöpolis founded | 130 CE / 30 October 130 CE (an emendation of the Chronicon Paschale) | `rm-510` |
| the Bar Kokhba revolt | 132 – 135 CE (also dated 132 – 136 CE) | `rm-511` |
| Aelia Capitolina founded | c. 130 CE (Eusebius puts it after the revolt) | `rm-512` |
| Antoninus Pius: born / reigned / the Antonine Wall begun / died | 19 September 86 CE / 10 July 138 – 7 March 161 CE / c. 142 CE / 7 March 161 CE | `rm-513` |
| the Antonine Wall: begun / given up / World Heritage | c. 142 CE / c. 158 – 164 CE (debated) / 2008 | `rm-514` |
| Marcus Aurelius: born / reigned from / died (the revolt of Avidius Cassius, 175 CE, left the data section on 2026-12-17, on request: it is a row of the life table) | 26 April 121 CE / 7 March 161 CE (age 39) / 17 March 180 CE (age 58) | `rm-515` |
| Lucius Verus: born / reigned / triumph / died | 15 December 130 CE / 161 – 169 CE / 12 October 166 CE / early 169 CE (age 38) | `rm-516` |
| the Parthian war of Lucius Verus: war / Artaxata / Ctesiphon / triumph | 161 – 166 CE / 163 CE / end of 165 CE (Livius: 164 CE) / 12 October 166 CE | `rm-517` |
| the Antonine Plague: outbreak / reached Rome | c. 165 – 180 CE / 166 CE | `rm-518` |
| the Marcomannic Wars: usual dating / Italy invaded / renewed | 166 or 167 – 180 CE / 170 CE (167 and 169 CE also argued) / 177 CE | `rm-519` |
| the Meditations: written on campaign (a modern inference; Book 3: 171 – 173 CE) / first printed | c. 171 – 175 CE / 1558 | `rm-520` |
| the Column of Marcus Aurelius: built between / Saint Paul set on it | c. 176 CE (a decision after the triumph, a minority view; more often voted after his death in 180 CE) and 193 CE (standing: the Adrastus letters) / 1589 | `rm-521` |
| Commodus: born / Augustus / reigned alone / died | 31 August 161 CE / 177 CE / 180 – 192 CE / 31 December 192 CE | `rm-522` |
| Marcia: the plot / executed | 31 December 192 CE / 193 CE | `rm-524` |
| the Pax Romana: a conventional span / Aelius Aristides' To Rome | 27 BCE – 180 CE / 143 or 144 CE | `rm-525` |
| Herodes Atticus: born / consul / the Odeon / the Sirmium hearing / died | 101 – 103 CE / 143 CE (Fronto: 142 CE) / c. 160 – 169 CE / c. 174 CE (an older view: 171 CE) / c. 179 CE | `rm-526` |
| Timgad: founded / the Byzantine fort / excavated from / World Heritage | 100 CE / 539 CE / 1881 / 1982 | `rm-527` |
| the imperial cult: precincts at Pergamum and Nicomedia / the Lugdunum altar / Smyrna chosen | 29 BCE / 12 BCE / 26 CE | `rm-528` |
| honestiores in the jurists / Valens lets most decurions be flogged with the leaded whip | c. 200 CE / 376 CE | `rm-529` |
| the consilium principis: Augustus enlarges it / the Banasa tablet | 13 CE / 6 July 177 CE | `rm-530` |
| procurators: set up / their judgements given force | under Augustus, 27 BCE – 14 CE (Dio 53.15 gives no year; 27 BCE is only the Loeb margin date) / 53 CE | `rm-531` |
| Dio Chrysostom: born / exiled / last attested | c. 40 CE (Cohoon's estimate) / c. 82 – 96 CE / c. 111 CE | `rm-533` |
| Monte Testaccio: dumping from / dated labels / cut off by the walls | the time of Augustus / 140 – 265 CE (140 – 255 CE as first published) / the 270s CE | `rm-534` |
| the Forma Urbis Romae: carved / first fragments found | 203 CE to before 4 February 211 CE / 1562 | Najbjerg on the Septizodium and the joint reign (`rm-535`) |
| the Year of the Five Emperors / the civil wars ended | 193 CE / 197 CE | `rm-536` |
| Pertinax: born / reigned / killed | 1 August 126 CE / 193 CE / 28 March 193 CE | `rm-537` |
| Didius Julianus: born / consul / reigned | 133 CE (Dio; the Historia Augusta implies 137 CE) / 175 CE / 28 March – 1 June 193 CE | `rm-538` |
| Septimius Severus: born / reigned / died | 11 April 145 or 146 CE / 193 – 211 CE / 4 February 211 CE | `rm-539` |
| the Battle of Lugdunum | 19 February 197 CE (the day from the Historia Augusta) | `rm-540` |
| Legio II Parthica: raised / revolted at Apamea / killed Maximinus | c. 197 CE / 218 CE / 238 CE | `rm-541` |
| Julia Domna: empress / mater castrorum / died | 193 – 211 CE / 195 CE / 217 CE | `rm-542` |
| Eboracum: fortress founded / rebuilt / the court / Severus dies / a colonia by | c. 71 CE / late 2nd century, perhaps 197 CE / 208 – 211 CE / 4 February 211 CE / 237 CE | `rm-543` |
| Caracalla: born / reigned / died | 4 April 188 CE (from Dio's figures; Livius: 186 CE) / 211 – 217 CE / 8 April 217 CE | `rm-544` |
| the Antonine Constitution | c. 212 CE (212 – 215 CE argued) | `rm-545` |
| the Baths of Caracalla: begun / dedicated / aqueducts cut | 211 – 212 CE / 216 CE / 537 CE (enclosure about 337 by 328 m, not Lanciani’s 353 by 335) | `rm-546` |
| Elagabalus: reigned / proclaimed / killed | 218 – 222 CE / 16 May 218 CE / 11 or 12 March 222 CE | `rm-547` |
| Severus Alexander: born / reigned / the Persian war / died | 208 CE / 222 – 235 CE / 231 – 233 CE / 235 CE | `rm-548` |
| Julia Mamaea: Augusta / mater castrorum / mater senatus / killed | 222 CE / c. 224 CE / c. 226 CE (both uncertain) / 235 CE | `rm-549` |
| the Crisis of the Third Century (a modern label): the usual span / the Plague of Cyprian / Aurelian reunites the empire | 235 – 284 CE / c. 251 – 270 CE (some give 249 or 266) / 274 CE | `rm-550` |
| Maximinus Thrax: reigned / killed | 235 – 238 CE / 238 CE | `rm-551` |
| Philip the Arab: reigned / the millennial games / died | 244 – 249 CE / 248 CE / 249 CE | `rm-552` |
| the Sasanian Empire: ruled | 224 – 651 CE | `rm-553` |
| Shapur I: co-ruler / reigned / took Valerian / died | c. 240 CE / c. 241 – 272 CE (Iranica: 239 – 270 CE; Sprengling: 241 – 271 CE) / 260 CE / c. 270 – 272 CE | `rm-554` |
| Valerian: reigned / captured | 253 – 260 CE / 260 CE (also dated 259 CE) | `rm-555` |
| the Battle of Abritus | 251 CE | `rm-556` |
| the antoninianus: introduced / revived | c. 214 – 215 CE / 238 CE | `rm-557` |
| Aurelian's coinage reform | 274 CE | `rm-558` |
| the Gallic Empire (a modern label): began / ended | 260 CE / 274 CE (older works: 273) | `rm-559` |
| Postumus: reigned / died | 260 – 269 CE / 269 CE | `rm-560` |
| the Palmyrene ascendancy (a modern label) / Egypt taken / the second revolt crushed | 260 – 272 CE / 270 CE (or 269 CE) / 273 CE | `rm-561` |
| Zenobia: ruled / took Egypt / captured | c. 267 – 272 CE / c. 270 CE / 272 CE | `rm-562` |
| Aurelian: born / reigned / killed | c. 214 CE (or 215 CE) / 270 – 275 CE / 275 CE | `rm-563` |
| the Aurelian Walls: begun / raised by Honorius | 271 CE / 401 – 403 CE | `rm-564` |
| Probus: born / reigned / killed | 232 CE / 276 – 282 CE / 282 CE | `rm-565` |
| the legionary: service fixed at 16 years / 12,000 sesterces after 20 years | 13 BCE / 5 CE (both Cassius Dio; 25 years or more in practice) | `rm-646` |
| the sacramentum: two Upper Rhine legions (the Fourth and Twenty-second) refuse it to Galba / go over to Vitellius | 1 January / 3 January 69 CE | `rm-648` |
| legionary pay: first paid (tradition) / the mutineers' rate / Domitian's fourth instalment / Severus's rise | 406 BCE / 14 CE / 84 CE (after the Chatti victory of 83) / 197 CE | `rm-649` |
| military diplomas, earliest known fleet grant / Malpas grant / ordinary grant to existing children ends for auxiliaries / later auxiliary example / latest known grant | 11 December 52 CE / 19 January 103 CE / late 140 CE / 206 CE / 306 CE (Greene, n. 47, supersedes the former 203 CE cutoff, and Eck 2025, nn. 10, 16, 71 and 75, dates the other grants) | `rm-650` |
| the vigiles: founded / at the arrest of Sejanus / doubled | 6 CE / 31 CE / 205 CE | `rm-654` |
| the Roman navy: first large fleet / Aegates Islands / Actium | 261 BCE / 241 BCE / 31 BCE | `rm-655` |
| the fleet at Misenum: founded (one estimate; no firm evidence) / defected / the rescue voyage | c. 27 – 15 BCE / 69 CE / 79 CE | `rm-656` |
| the lorica segmentata: the oldest fittings (Dangstetten) / the oldest near-complete suit (Kalkriese) / the Corbridge hoard | c. 15 – 9 BCE / 9 CE / c. 122 – 138 CE | `rm-660` |
| the standards returned by Parthia / the temple of Mars Ultor dedicated | 20 BCE / 2 BCE | `rm-663` |
| legionary fortresses: Vetera besieged / the ban on two legions in one camp / rebuilt in stone in Britain | 69 CE (surrendered early in 70 CE) / after the revolt of 89 CE / 99 – 108 CE | `rm-667` |
| Roman military engineering: Corbulo’s canal / Hadrian’s Wall begun / the Carthage–Theveste road paved | 47 CE / c. 122 CE / c. 123 CE (milestones, trib. pot. VII) | `rm-674` |
| the *corona civica*: over Augustus's door / Rufus Helvius receives it in Africa / the last known holder, C. Didius Saturninus | 27 BCE / 18 CE / c. 200 CE (Severan) | `rm-679` |
| the ovation of Aulus Plautius | 47 CE | `rm-680` |
| Augusta Emerita: founded (accepted date; 24 or 20 BCE also proposed) / theatre opened / amphitheatre | 25 BCE / 16 or 15 BCE / 8 BCE | `rm-682` |
| canabae: Vetera’s destroyed / Severus’s towns at Apulum and Potaissa / canabenses still at Mainz / Carnuntum’s largely deserted | 69 CE / probably 197 CE / 255 CE / c. 250 – 300 CE | `rm-683` |
| adlocutio: Nero’s to the guard / Caligula’s coin / Galba’s speech / Hadrian at Lambaesis / Valentinian I interrupted / Leo I, the last in the old setting | 54 CE / 37 – 38 CE / 10 January 69 CE / 128 CE / 364 CE / 457 CE | `rm-684` |
| valetudinarium: Haltern, the oldest known / the Vindolanda sick list | c. 1 – 9 CE / c. 92 – 97 CE | `rm-687` |
| horreum: the Birdoswald granary (RIB 1909) / South Shields rebuilt as a depot | c. 205 – 208 CE / c. 205 – 207 CE | `rm-688` |
| the Vindolanda tablets: written / the birthday letter / first found | c. 85 – 130 CE (most c. 92 – 103 CE) / c. 97 – 105 CE / March 1973 | `rm-689` |
| the Strategemata written (a modern argument) | 84 – 96 CE | `rm-693` |
| the Roman constitution: Augustus's claim to have handed back the state | 28 – 27 BCE | `rm-696` |
| the Senate raised to 900 members by Caesar | 45 BCE | `rm-697` |
| the Senate purged by Augustus: 600 members | 18 BCE | `rm-697` |
| senatus consulta: the decree on Piso | 10 December 20 CE | `rm-698` |
| the senatorial order reshaped | 18 BCE | `rm-699` |
| the comitia: elections moved to the Senate | 14 CE | `rm-700` |
| the censorship: the last Republican censors | 22 BCE | `rm-710` |
| the formulary procedure: the Julian law ending most old actions | 17 BCE | `rm-724` |
| the Institutes of Gaius: written / found again at Verona | c. 160 – 161 CE (begun under Antoninus Pius, finished after his death) / 1816 | `rm-726` |
| Ulpian: born (estimates) / grain prefect / praetorian prefect / killed | c. 165 – 170 CE / by 31 March 222 CE / by 1 December 222 CE / 223 CE (most scholars, from a papyrus; 224 CE in one study; 228 CE is superseded) | `rm-727` |
| Papinian: praetorian prefect / killed / his notes annulled / the Law of Citations | by 28 May 205 CE / soon after Geta's murder in December 211 CE / 321 or 324 CE / 426 CE | `rm-728` |
| Rome's private law: Quintus Mucius Scaevola consul / Augustus's law on lawsuits / the praetors' edict fixed (Jerome's year) / the formulas banned | 95 BCE / 17 BCE / c. 131 CE / 23 January 342 CE | `rm-721`, `rm-723`, `rm-724` |
| the stipulatio: Leo's law / Justinian's / res mancipi abolished | 472 CE / 531 CE / 531 CE | `rm-732`, `rm-731` |
| the Roman will: the lex Falcidia / the seven-witness will | 40 BCE / 439 CE | `rm-733` |
| Papinian killed | December 211 or January 212 CE, soon after Geta | `rm-728` |
| appellatio: the senate's grant to Octavian | 30 BCE | `rm-739` |
| the customs law of Asia copied | 9 July 62 CE | `rm-742` |
| the Census of Quirinius | 6 CE, finished in 6 or 7 CE (Josephus, the 37th year after Actium; Matthew's Herod died c. 4 BCE) | `rm-744` |
| the aerarium: two former praetors / two serving praetors / quaestors again / prefects under Nero | 28 BCE / 23 BCE / 44 CE / 56 CE; praetors again about 70 CE, prefects by Trajan | `rm-745` |
| the sestertius: the brass reform | 23 BCE (the Berlin museum: 18 BCE) | `rm-747` |
| vectigalia: Nero's proposed repeal | 58 CE | `rm-749` |
| the senatorial provinces divided | January 27 BCE | `rm-751` |
| the Lower Germanic Limes: the first legions / the Alphen timbers felled | c. 19 BCE / winter 40 – 41 CE | `rm-753` |
| Germania Superior: made a province / the legate's revolt | c. 85 CE / 89 CE | `rm-755` |
| the Agri Decumates: conquered / given up (a debated modern dating) | 73 – 74 CE / c. 260 CE | `rm-756` |
| Roman Britain: the invasion / the four provinces | 43 CE / 296 CE | `rm-757` |
| Londinium: the earliest dated tablet / burned | 8 January 57 CE / 60 CE or 61 CE | `rm-758` |
| Gallia Narbonensis handed to the people | 22 BCE (Cary's margin year for Dio's consuls) | `rm-759` |
| Lugdunum: the altar dedicated / the persecution | 12 BCE / 177 CE | `rm-760` |
| Hispania: the provinces shared / the conquest ended | 27 BCE / 19 BCE | `rm-761` |
| Africa: given to the senate / enlarged | 27 BCE / 25 BCE | `rm-762` |
| Leptis Magna made a colony | c. 109 – 110 CE | `rm-764` |
| Roman Egypt and Roman Alexandria: Roman rule begins | 30 BCE | `rm-765`, `rm-766` |
| Alexandria: founded / the riots / Claudius's letter to the Alexandrians | 331 BCE (as `gr-801`) / 38 CE / 41 CE | `rm-766` |
| the cura annonae: taken up / the prefect created | 22 BCE / 8 – 14 CE | `rm-767` |
| Roman Syria divided into Coele and Phoenice | c. 194 CE (Gracey: late 194 or early 195) | `rm-768` |
| Palmyra: the tax law / sacked | 137 CE / 273 CE | `rm-769` |
| Judaea: a province / again | 6 CE / 44 CE | `rm-770` |
| the Roman–Parthian Wars: the standards returned / the last peace / the Arsacids fall | 20 BCE / 218 CE / 224 CE | `rm-772` |
| the Parthian Empire ends | 224 CE | `rm-773` |
| Bithynia and Pontus: Pliny's special mission | c. 109 – 111 CE | `rm-774` |
| Achaea: created / under the emperor / freed by Nero / the Heruli | 27 BCE / 15 – 44 CE / 66 or 67 CE / 267 CE | `rm-775` |
| Pannonia: Tiberius's war / the revolt / divided by Trajan | 12 – 9 BCE / 6 – 9 CE / 102 or 106 CE | `rm-776` |
| Roman Dacia: made a province / three provinces / one governor again / given up | 106 CE / by 123 CE / 168 CE / c. 271 – 275 CE | `rm-777` |
| the provincial councils: Asia and Bithynia / the three Gauls / Tarraco | 29 BCE / 12 BCE / 15 CE | `rm-779` |
| Calleva: founded / the street grid / the stone wall | c. 20 – 10 BCE / c. 70 – 80 CE / c. 270 CE | `rm-781` |
| Tacfarinas's revolt | 17 – 24 CE | `rm-783` |
| the Seres: the Han envoy sent / the Da Qin envoys (Chinese records) | 97 CE / 166 CE | `rm-785` |
| the senatus consultum Silanianum passed (usually dated so) | 10 CE | `rm-809` |
| the prefect of Egypt: office created | 30 BCE | `rm-811` |
| plebs urbana: Augustus's cash gift to 320,000 (Res Gestae 15) | 5 BCE | `rm-812` |
| the frumentatio: the roll fixed at about 200,000 | 2 BCE | `rm-815` |
| Galen: born / first came to Rome / left / his books burnt / died (traditional) / also dated; the place of death is unknown | 129 CE / early 160s CE / 166 CE / 192 CE / c. 200 CE / after 210 CE | `rm-822` |
| the fourteen regions: created / out of use, after the Gothic wars | 7 BCE / mid-6th century CE | `rm-828` |
| Marcus Egnatius Rufus: aedile (where Dio tells it) / also dated (modern studies) / barred from the consulship and executed | 26 BCE / 21 or 20 BCE / 19 BCE | `rm-835` |
| curatores alvei Tiberis: the first standing board (Suetonius credits Augustus) / a single curator / the drains added | 15 CE / by 73 – 74 CE / 101 CE | `rm-836` |
| navicularii: the shippers of Arles protest / bound to the service with heirs and lands | c. 198 – 203 CE / 412 CE | `rm-846` |
| the Horologium Augusti: the obelisk dedicated (26 June 10 – 25 June 9 BCE) / the meridian found | 10 – 9 BCE / 1979 – 1980 | `rm-841` |
| Portus begun / Trajan's hexagon built | 42 CE / 100 – 112 CE | `rm-848` |
| terra sigillata first made at Arezzo | c. 40 – 30 BCE | `rm-850` |
| glassblowing: invented (waste in Jerusalem) / mould-blowing (the Getty) / certain from dated finds | c. 50 BCE / c. 25 BCE / c. 25 CE | `rm-851` |
| the Ludus Magnus built (Domitian's reign) / rediscovered | c. 81 – 96 CE / 1937 | `rm-869` |
| the naumachia: the lasting basin across the Tiber / the largest, on the Fucine Lake / the last on record | 2 BCE / 52 CE / 247 or 248 CE | `rm-875` |
| Diocles: first drove / his monument (the inscription's consulships) | 122 CE / 146 CE | `rm-879` |
| Diocles joins the Greens / first wins for the Reds | 128 CE / 131 CE | `rm-879` |
| the Theatre of Pompey: restored (Platner's year) | 32 BCE | `rm-880` |
| the Theatre of Pompey: burned / its last recorded repairs / a ruin | 21, 80 and 247 CE / 507 – 511 CE / by the early 12th century | `rm-880` |
| pantomime reaches Rome, by the ancient writers’ date (Jerome); simpler dances are older | 22 BCE | `rm-881` |
| the Fasti Praenestini set up (6 – 9 CE in one study, not much before 10 in another) / found | c. 6 – 10 CE / 1770 – 1771 | `rm-887` |
| the Stabian Baths at Pompeii built (Giglio and others, 2024); older books say 5th century BCE | after c. 130 – 120 BCE | `rm-886` |
| Seneca's Epistulae Morales written | c. 62 – 65 CE | `rm-890` |
| the Temple of Castor and Pollux rebuilt | 6 CE | `rm-894` |
| the pontifex maximus: Augustus elected | 6 March 12 BCE | `rm-896` |
| the elder Seneca’s collection of declamations | c. 39 CE | `rm-801` |
| slave-sale deeds: London / Vindolanda / Kartum in Dacia | c. 80 – 120 CE / c. 85 – 100 CE / 139 CE | `rm-804` |
| manumission: the lex Fufia Caninia / the lex Aelia Sentia | 2 BCE / 4 CE | `rm-807` |
| the senatus consultum Silanianum widened under Nero / Pedanius Secundus killed | 57 CE / 61 CE | `rm-809` |
| the 5% tax on inheritances | 6 CE | `rm-823` |
| Junia’s funeral (Tacitus) | 22 CE | `rm-824` |
| columbaria: the 36 partners’ tomb on the Via Latina (Lanciani’s year) / the tomb of Pomponius Hylas | 6 BCE / 14 – 51 CE | `rm-825` |
| height limits at Rome: Augustus 70 Roman feet (Strabo) / Trajan 60 (Epitome de Caesaribus 13.13) | by about 18 CE / 98 – 117 CE | `rm-829` |
| new houses hardly ever built with an atrium | by about 100 CE | `rm-831` |
| Valerius Asiaticus forced to kill himself for the gardens of Lucullus | 47 CE | `rm-833` |
| the Arval Brethren: restored by the future Augustus / their inscribed acts run | c. 28 BCE / 21 BCE – 241 CE, last trace 304 CE | `rm-903` |
| the Iseum Campense: temple standing by the Jewish triumph / burned in the fire under Titus, then rebuilt by Domitian | 71 CE / 80 CE | `rm-923` |
| Mithraism: first firm evidence / most shrines abandoned by | c. 90 CE / c. 400 CE | `rm-924` |
| the town Augustales first recorded (<i>sodales</i> Augustales at Rome: 14 CE, Tacitus) / freedmen barred from town councils, lex Visellia | from 12 BCE / 24 CE | `rm-925` |
| consecratio: Julius Caesar named a god / Augustus / the word on coins from / last ruler on consecration coins | 42 BCE / 14 CE (17 September, rm-415) / 2nd century CE / Constantine, died 337 CE | `rm-926` |
| the God-fearers' lists at Aphrodisias | c. 200 CE (first editors), or 4th century and probably 5th century CE | `rm-927` |
| the Dura-Europos church: house built / church made / buried / found | 232 – 233 CE by a plaster inscription, disputed, perhaps earlier / c. 240 CE / c. 256 CE (use ended 254 – 256) / 1932 | `rm-928` |
| the Decian persecution: the order / the dated certificates / faded by spring 251 (Cyprian home soon after Easter), ended soon after Decius’s death | late 249 or early 250 CE / 12 June – 14 July 250 CE / June 251 CE | `rm-929` |
| the law that <i>superstitio</i> cease | 341 CE (Codex Theodosianus 16.10.2) | `rm-930` (undatable, prose only) |
| Horace: born 8 December 65; Philippi 42; meets Maecenas c. 38; Odes 1–3 23; Secular Hymn 17; dies 27 November 8 | 65 – 8 BCE | `rm-952` |
| Octavian: takes the toga virilis (Feriale Cumanum; other accounts say 47 BCE) / his adoption confirmed by curiate law | 18 October 48 BCE, aged 15 / 43 BCE | `rm-797`, `rm-798` |
| Ovid: born 20 March 43 BCE; banished 8 CE; dies 17 CE (Jerome) or 18 CE | 43 BCE – 17 / 18 CE | `rm-953` |
| the *Metamorphoses* almost finished when Ovid is banished | 8 CE | `rm-954` |
| the *Tristia* written, five books (Harper's 1898 has 9 – 13) | c. 9 – 12 CE | `rm-955` |
| Livy: born / died (Jerome) | 59 BCE / 17 CE; perhaps 64 BCE / 12 CE | `rm-956` |
| Livy: books 1–5 published | 27 – 25 BCE | `rm-956` |
| Propertius still alive (the poem for Apollo's games, per Duff) | 16 BCE | `rm-957` |
| Propertius: family land confiscated | 41 BCE | `rm-957` |
| Cornelius Gallus: born (Jerome) / prefect of Egypt / the Philae stele / died (Jerome; Dio) | 70 BCE / 30 BCE / 16 April 29 BCE / 27 BCE; 26 BCE | `rm-958` |
| Seneca the Younger: born (estimate) / exiled / Nero’s adviser / died | c. 4 BCE / 41 – 49 CE / 54 – 62 CE / 65 CE | `rm-959` |
| Musonius Rufus: exiled by Nero / returned / second exile | 65 CE / 68 CE / under Vespasian, recalled by Titus (no year given) | `rm-960` |
| Lucan's Civil War: the war told / written under Nero, ended by the poet's death (born 3 Nov 39, died 30 April 65, aged 25) | 49 – 48 BCE / by 65 CE | `rm-961` |
| the Satyricon written: usual view / some scholars | c. 60 – 70 CE / 2nd century CE | `rm-962` |
| Trimalchio’s dinner found at Trogir | c. 1645 (Pace) or c. 1653 (Lučin) | `rm-962` |
| Martial: born / in Rome / dead by (Ker) | c. 38 – 41 CE / c. 63 – 98 or 100 CE / 104 CE | `rm-963` |
| Martial: On the Spectacles / Epigrams 7 / Epigrams 10, second edition / 12 | 80 CE (usual view) / December 92 CE / 98 CE / c. 101 – 103 CE | `rm-963` |
| Juvenal: Book 1 / Satire 15 | c. 100 – 110 CE / 127 CE or soon after | `rm-964` |
| the Institutio Oratoria published (Gwynn) | c. 93 – 95 CE | `rm-965` |
| Quintilian’s Institutio: complete text found at St Gall | 1416 CE | `rm-965` |
| Tacitus: born / consul / governor of Asia / last evidence; died | c. 55 CE / 97 CE / c. 112 – 113 CE / 116 CE | `rm-966` |
| the Lives of the Caesars dedicated to Septicius Clarus as prefect (119 – 122 CE) | c. 120 CE | `rm-967` |
| the Golden Ass written (estimates run from the 150s to the 180s) | c. 150 – 190 CE | `rm-968` |
| the Cancelleria Reliefs carved under Domitian / also dated (one specialist) / found | 81 – 96 CE / c. 90 CE / 1937 – 1939 | `rm-974` |
| the Farnese Hercules: proposed Greek model / Roman marble / baths dedicated / body recovered / original legs restored and statue taken to Naples | late 4th century BCE (Uffizi) / early 3rd century CE (Cambridge) / 216 CE (European History Online) / 1546 (Getty and Met, with the head found six years earlier according to Getty) / 1787 (Getty) | `rm-975` |
| the House of the Vettii: buried / earthquake repairs / excavated / fully reopened | 79 CE / after 62 or 63 CE / 1894 – 1896 (or 1895) / 10 January 2023 | `rm-976` |
| the Maison Carrée: built / one dating (Livius) / inscription read / Jefferson’s Capitol design / museum / World Heritage | c. 10 BCE – 5 CE / 20 BCE / 1758 / 1785 / 1824 / 2023 | `rm-979` |
| Roman concrete: in use at Rome (one study) / the Pompeii building site | c. 175 – 150 BCE / 79 CE | `rm-980` |
| the Composite capital: invented / first firmly dated, Colosseum / Serlio’s five orders / Palladio | probably under Augustus / 80 CE / 1537 / 1570 | `rm-983` |
| the Arch of Septimius Severus dedicated | 203 CE | `rm-986` |
| the Column of Antoninus Pius: shaft quarried / dedicated / base found | 106 CE / c. 161 CE / 1703 | `rm-987` |
| the Pont du Gard: built / World Heritage | c. 40 – 80 CE, most probably about 50 CE / 1985 | `rm-989` |
| Frontinus: born / governor of Britain / water commissioner / died | c. 35 CE / c. 74 – 78 CE / 97 CE / 103 CE or 104 CE | `rm-990` |
| the Milliarium Aureum set up (Dio) | 20 BCE | `rm-991` |
| Otho hailed at the Milliarium Aureum; Galba killed | 15 January 69 CE | `rm-991` |
| the Via Domitiana completed / extended by Trajan to Naples | 95 CE / 102 CE | `rm-992` |
| the fabri tignarii: Rome’s guild reorganised / Ostia’s guild founded / its hall built / the member list | 7 BCE / c. 60 CE / c. 120 CE / 198 CE | `rm-997` |
| the Barbegal mills built (the aqueduct diverted to them) | c. 120 – 130 CE | `rm-998` |
| Portus Julius built / turned over to trade | 37 BCE / by about 12 BCE | `rm-999` |
| the Four Books of Architecture: published / the first English edition | 1570 / 1715 – 1720 | `rm-1000` |

## Late Antiquity

| event | the collection says | source |
|---|---|---|
| Diocletian: proclaimed / sole ruler / abdicated / died | 20 November 284 CE / 285 CE / 1 May 305 CE / c. 311 – 313 CE | `rm-566` |
| the Tetrarchy (a modern label): formed / the abdication / broke down | 1 March 293 CE (Galerius perhaps 21 May) / 1 May 305 CE / 306 – 313 CE | `rm-567` |
| the Dominate (a modern label): dated from / the empire divided | 284 CE / 395 CE | `rm-568` |
| the Laterculus Veronensis: contents / the manuscript | c. 314 CE (other dates argued, 297 to 320 CE) / c. 600 – 700 CE | `rm-569` |
| the dioceses: the earliest list / most vicars abolished by Justinian | c. 314 CE / 535 – 536 CE | `rm-570` |
| capitatio-iugatio: the edict in Egypt / the indiction epoch | 16 March 297 CE / 312 CE | `rm-571` |
| the Edict on Maximum Prices | 301 CE (usual dating 20 November – 9 December 301 CE) | `rm-572` |
| the Great Persecution: began / Galerius's edict / ended | February 303 CE / 30 April 311 CE / 313 CE | `rm-573` |
| Galerius: Caesar / Augustus / the toleration edict / died | 293 CE (1 March or 21 May) / 1 May 305 CE / 30 April 311 CE / May 311 CE | `rm-574` |
| Diocletian's Palace: the emperor retired / World Heritage | 305 CE / 1979 | `rm-575` |
| the Conference of Carnuntum / Licinius raised | November 308 CE / 11 November 308 CE (usual date; one study argues December 308) | `rm-576` |
| Constantine: born / reigned / Council of Nicaea / Constantinople inaugurated / died | c. 272 CE / 306 – 337 CE / 325 CE / 11 May 330 CE / 22 May 337 CE | `rm-577` |
| the Battle of the Milvian Bridge | 28 October 312 CE | `rm-578` |
| the labarum: on a coin / described by Eusebius | 327 CE / 337 – 340 CE | `rm-579` |
| the "Edict of Milan": the meeting / the letter posted | early 313 CE / 13 June 313 CE | `rm-580` |
| Licinius: born / raised / surrendered / executed | c. 265 CE / 11 November 308 CE / 324 CE / 325 CE | `rm-581` |
| the Battle of Chrysopolis | 18 September 324 CE | `rm-582` |
| the First Council of Nicaea opened | 20 May 325 CE (Socrates; the creed perhaps 19 June) | `rm-583` |
| the Nicene Creed: issued / enlarged | 325 CE / 381 CE (by tradition, first attested at Chalcedon in 451) | `rm-584` |
| "Arianism" (its opponents' label): the dispute began / condemned at Nicaea / outlawed in the empire / given up by the Visigoths of Spain | c. 318 CE (condemned at Alexandria by 320 or 321) / 325 CE / 381 CE / 589 CE | `rm-585` |
| Constantinople: consecrated / dedicated / taken by the Ottomans | 8 November 324 CE / 11 May 330 CE / 29 May 1453 | `rm-586` |
| the solidus: first struck, at Trier / the weighing law / the city weighers / reformed under Alexius I | c. 310 CE / 19 July 325 CE / 23 April 363 CE / 1092 | `rm-587` |
| the magister militum: created (probably) / in the eastern Notitia | the 320s CE, under Constantine I / c. 395 CE (also dated to the 440s CE) | `rm-588` |
| comitatenses named in a law | 17 June 325 CE | `rm-589` |
| the magister officiorum: named in a law / in charge of the arsenals / Boethius appointed | 320 or 321 CE / by 390 CE / 522 CE | `rm-590` |
| the colonate (a modern name): the oldest law / ‘slaves of the land’, the law for Thrace / the Justinian Code | 332 CE / 393 CE / 534 CE | `rm-591` |
| the Lateran Basilica: begun / the synod at the Lateran / consecrated / the earthquake / remodelled | c. 313 CE / 2 October 313 CE / 318 or 324 CE / 896 CE / 1646 – 1649 | `rm-592` |
| Old Saint Peter's: built (founder and dates debated) / Charlemagne crowned / demolished in stages | c. 320 – 360 CE / 25 December 800 CE / from 1506 | `rm-593` |
| the Arch of Constantine: the victory / dedicated | 28 October 312 CE / 315 CE, or 316 CE | `rm-594` |
| Constantine II: born / Caesar / Augustus / killed | c. 316 CE / 1 March 317 CE / 9 September 337 CE / April 340 CE | `rm-595` |
| Constantius II: born / Augustus / sole ruler / died | 7 August 317 CE / 9 September 337 CE / 353 CE / 361 CE (3 November, as Socrates has it; 5 October in Ammianus’s text) | `rm-596` |
| Julian: born / Caesar / reigned / died | 331 CE / 6 November 355 CE / 360 – 363 CE / 26 June 363 CE | `rm-597` |
| the School Edict: the law / reversed | 17 June 362 CE / 364 CE | `rm-598` |
| Julian's Persian expedition: set out / Julian died / the peace | 5 March 363 CE / 26 June 363 CE / 363 CE | `rm-599` |
| Valentinian I: born / proclaimed / named Valens co-ruler / died | 321 CE / 25 February 364 CE / 28 March 364 CE / 17 November 375 CE | `rm-600` |
| Tervingi | peace with Constantine 332; peace with Valens 369; crossed the Danube 376; treaty 382 CE | `rm-601` |
| Battle of Adrianople | 9 August 378 CE | `rm-602` |
| Theodosius I | born c. 347; emperor 19 January 379; Frigidus 6 September 394; died 17 January 395 CE | `rm-603` |
| foederati | Gothic treaty 3 October 382; first in a law 406; Spain 411; Aquitaine 418 CE | `rm-604` |
| Edict of Thessalonica | 27 February 380 CE | `rm-605` |
| the Theodosian decrees against pagan worship | 24 February 391, 16 June 391 and 8 November 392 CE; confirmed 7 August 395 | `rm-606` |
| Ambrose: born / bishop of Milan / baptised Augustine / died | c. 340 CE / 7 December 374 CE / Easter 387 CE / 4 April 397 CE | `rm-608` |
| the Massacre of Thessalonica | 390 CE, probably in spring | `rm-609` |
| Arcadius: born / Augustus / ruled the East / died | c. 377 CE / January 383 CE (16 January in Socrates, 19 January in modern chronologies) / from 17 January 395 CE / 1 May 408 CE | `rm-610` |
| the Christianisation of the Roman Empire (a modern name): Constantine’s conversion / worship freed / Nicene law / sacrifice banned; Pliny’s report | 312 CE / 313 CE / 380 CE / 391 – 392 CE; c. 109 – 111 CE (Livius’s dates for the governorship) | `rm-611` |
| the metropolitan bishop: the Nicaea canons / the Antioch canons / the Chalcedon canons | 325 CE / 328, 338 or 341 CE (341 is the traditional date, now doubted) / 451 CE | `rm-612` |
| the Desert Fathers (a modern label): Anthony withdrew / died; Scetis founded, by tradition; the Lausiac History | c. 270 / c. 356 CE; c. 330 CE; 419 – 420 CE | `rm-613` |
| the Vulgate: Gospels revised / Old Testament from the Hebrew / first printed / declared authentic at Trent | c. 382 – 385 / c. 390 – 405 / c. 1455 / 8 April 1546 CE | `rm-614` |
| Augustine: born / baptised / bishop from / fell ill in the siege’s third month and died | 13 November 354 / Easter 387 / c. 395 – 396 / 28 August 430 CE (age 75; Possidius counts 76) | `rm-615` |
| the City of God: begun / completed | c. 412 – 413 CE / 426 CE | `rm-616` |
| Donatism (its opponents' name): began / condemned at Arles / lost the Carthage conference / banned (the synod at Rome, 2 October 313 CE, is in the prose) | c. 311 CE / 1 August 314 CE / June 411 CE / 30 January 412 CE | `rm-617` |
| the Council of Chalcedon: met / bishops / Leo approves its teaching on faith / the Ephesus synod it undid | 8 October – 1 November 451 CE / 350 or 360 in one modern count, 520 or 600 in the letters / 21 March 453 CE / 449 CE | `rm-618` |
| the papacy in late antiquity: the Serdica appeals canon (prose) / Damasus against Ursinus (prose) / the first complete decretal (Siricius) / Leo the Great / Gelasius's two powers | 343 CE / 366 CE / 385 CE / 440 – 461 CE / 494 CE | `rm-619` |
| Leo I, bishop of Rome: born / consecrated / met Attila / died | c. 400 CE / 29 September 440 CE / 452 CE / 10 November 461 CE | `rm-620` |
| the fall of the Western Empire: empire divided / Rome sacked / Carthage lost / usual end / Julius Nepos killed / the East fell | 395 CE / 410 CE / 439 CE / 476 CE / 480 CE / 1453 CE | `rm-621` |
| Stilicho: in power / Gildo beaten / Pollentia / Verona / Radagaisus beaten / executed | 395 – 408 CE / 398 CE / 6 April 402 CE / 403 CE / August 406 CE (405 CE in Prosper) / 22 August 408 CE | `rm-622` |
| Alaric I: led a Gothic army / ravaged Greece / Pollentia / Verona / besieged Rome / died | 395 – 410 CE / 395 – 397 CE / 402 CE / 403 CE / 408 – 410 CE (three sieges) / 410 CE | `rm-623` |
| the Gothic sack of Rome: the Goths entered / left | 24 August 410 CE (one manuscript of Prosper, supported by two later lists) / the 3rd day (Orosius) or the 6th (Marcellinus) | `rm-624` |
| the crossing of the Rhine / into Spain | 31 December 406 CE (405 CE argued by some) / autumn 409 CE | `rm-625` |
| Visigothic Kingdom | settled in Aquitaine 418; Alaric II killed at Vouillé 507; Third Council of Toledo May 589; Muslim conquest from 711 | `rm-626` |
| Vandal Kingdom | crossed to Africa May 429; treaty 435; Carthage 19 October 439; treaty 442; Rome sacked June 455; Gelimer surrendered March 534 | `rm-627` |
| Genseric (Gaiseric) | king 428; crossed to Africa May 429; Carthage 19 October 439; sacked Rome June 455; beat the eastern fleet 468; died 25 January 477 | `rm-628` |
| Flavius Aetius | brought Huns to Italy 425; beaten by Boniface 432; back in power 433, patrician 434; Catalaunian Plains 451; killed 21 September 454 | `rm-629` |
| Attila | joint rule with Bleda c. 434; sole king c. 445; peace of Anatolius 443; Gaul 451; Italy 452; died 453; sons beaten at the Nedao 454 | `rm-630` |
| the Battle of the Catalaunian Plains; Attila in Italy; Attila’s death | 451 CE (about 20 June by Bury’s guess, not on the card; near Troyes, exact site disputed) / 452 CE / 453 CE | `rm-631` |
| the Vandal sack of Rome: Valentinian III murdered / Maximus killed / the sack | 16 March 455 CE / 31 May 455 CE / June 455 CE (fourteen days, Prosper; from about 2 June by Bury’s ‘three days later’) | `rm-632` |
| Ricimer: master of soldiers / consul / Majorian killed / took Rome / died | 456 CE / 459 CE / August 461 CE (deposed 2 August, killed 7 August in the Fasti) / July 472 CE / 18 August 472 CE | `rm-633` |
| Romulus Augustulus: proclaimed / Orestes killed / deposed; Nepos murdered | 31 October 475 CE / 28 August 476 CE / early September 476 CE (4 September in several modern accounts; one chronicle’s margin implies 31 August) / May 480 CE | `rm-634` |
| Odoacer: made king / beaten on the Isonzo and at Verona / on the Adda / pact with Theoderic / killed | 23 August 476 CE / 28 August and late September 489 CE / 11 August 490 CE / late February 493 CE (25 – 27 February) / 15 March 493 CE | `rm-635` |
| the Ostrogothic Kingdom: entered Italy / began / recognised / Theoderic died / the last king fell / the last towns taken | 489 CE / 493 CE / 498 CE / 30 August 526 CE / 552 CE (Teia) / 561 or 562 CE | `rm-636` |
| the Eastern Roman Empire (a modern name): two courts / Arab siege of Constantinople / Basil II / Mantzikert / crusaders take Constantinople / recovered / Ottomans take it | 395 CE (330 CE in other reckonings) / 717–718 / 976–1025 / 1071 / 1204 / 1261 / 1453 | `rm-637` |
| the Gothic War: began / Rome entered / Ravenna taken / Totila king / Totila and Teia killed / the settlement law | 535 CE / 9 December 536 CE / 540 CE / 541 CE / 552 CE / 554 CE | `rm-638` |
| the comitia: the last known law of the people, under Nerva | 96–98 CE | `rm-700` |
| the senatorial order: separate seats at the games | 194 BCE | `rm-699` |
| virtus: the temple vowed at Clastidium / the temple of Virtus dedicated / Augustus's golden shield | 222 BCE / 205 BCE / 27 BCE | `rm-695` |
| land given to tribesmen for guarding the frontier (CTh 7.15.1), not a law on the limitanei | 29 April 409 CE | `rm-690` (table) |
| the limitanei: cash prices in Palestine (CTh 7.4.30) / Justinian's order for Africa (CJ 1.27.2) | 23 March 409 CE / 13 April 534 CE | `rm-690` |
| donative: Caesar’s triumph / the first accession gift, Claudius / Julian’s promise / Leo I’s | 46 BCE / 41 CE / 360 CE / 457 CE | `rm-685` |
| ovations: Postumius (tradition) / Marcellus / Crassus / Caesar, without a war / Antony and Octavian / Octavian after Naulochus | 503 BCE / 211 BCE / 71 BCE / 44 BCE / 40 BCE / 13 November 36 BCE | `rm-680` |
| *dona militaria*: described by Polybius / Marcus Caelius's monument / the system largely ends | 2nd century BCE / after 9 CE / early 3rd century CE (one thesis) | `rm-678` |
| *disciplina militaris*: Manlius Torquatus executes his son (tradition) / Discipline becomes a divine power under Hadrian (coins late in the reign; altar at Chesters, RIB 3298) | 340 BCE / 117 – 138 CE | `rm-676` |
| the testudo: Heracleum / Antony’s retreat / Cremona / Issus | 169 BCE / 36 BCE / 69 CE / 194 CE | `rm-672` |
| the Bridgeness slab showing the Second Legion’s vexillum | c. 142 – 143 CE (RIB) | `rm-665` |
| the aquila: three lost with Varus / the first recovered / the last recovered | 9 CE / 15 CE / 41 CE | `rm-664` |
| the aquila the legions’ sole standard (Pliny gives Marius’s second consulship; the year is Smith’s and Grout’s) | 104 BCE | `rm-664` |
| the urban cohorts: hold the Forum and Capitol / besieged on the Capitol / the 13th in Mauretania | 41 CE / 69 CE / before 85 CE | `rm-653` |
| the dilectus: forced levy after the Varus disaster (Cassius Dio) | 9 CE | `rm-647` |
| adoption of the scutum / the Dura-Europos shield | by c. 400 BCE in one reconstruction, during the 4th or early 3rd century BCE in another / mid-3rd century CE, c. 256 CE | Tomczak 2012 and Beattie 2026 on adoption. Yale 1933.715 and Sweeting 2025 on the surviving shield (`rm-659`). |
| the legions: 28 under Augustus, 25 after the loss of three with Varus | 9 CE | `rm-641`, `rm-642` |
| the Altar of Victory: statue set up / first removed / removed by Gratian / Symmachus’ plea | 29 BCE / 357 CE / 382 CE / 384 CE (Eugenius’ restoration, 393, is disputed) | `rm-607` |
| the annona militaris: made regular / three laws (CTh 7.4.1, 7.4.6, 7.4.30) | 284 – 305 CE (Diocletian) / 19 October 325 CE / 17 May 360 CE / 23 March 409 CE | `rm-686` |
| the laeti: first attested / the raid on Lyon / the land law / the levy law | 296 CE or 297 CE / 357 CE / 5 April 399 CE / 30 January 400 CE | `rm-691` |
| the clibanarii: beaten near Turin / Nazarius's panegyric / at Mursa / in Constantius II's procession at Rome and at Strasbourg | 312 CE / 1 March 321 CE / 351 CE / 357 CE | `rm-692` |
| Vegetius's Epitoma written (a modern bracket) | 383 – 450 CE | `rm-694` |
| the formulas banned | 342 CE | `rm-724` |
| Papinian: the notes annulled / the Law of Citations | 321 CE (possibly 324) / 426 CE | `rm-728` |
| the Digest: commissioned / promulgated / in force / its manuscript taken from Pisa | 15 December 530 CE / 16 December 533 CE / 30 December 533 CE / 1406 | `rm-729` |
| the Codex Justinianus: commissioned / first edition / second edition / in force | 13 February 528 CE / 7 April 529 CE / 16 November 534 CE / 29 December 534 CE | `rm-730` |
| mancipatio: the res mancipi abolished | 531 CE | `rm-731` |
| the poena cullei made the regular penalty | 318 CE or 319 CE | `rm-736` |
| Roman Britain: the traditional end | 410 CE (409 CE in one recent history) | `rm-757` |
| Carthage taken by the Vandals | 439 CE | `rm-763` |
| Leptis Magna taken by the Vandals | 455 CE | `rm-764` |
| Roman Egypt and Alexandria: the end of Roman rule | treaty of 8 November 641 CE; Alexandria evacuated September 642 CE | `rm-765`, `rm-766` |
| Calleva abandoned | between the 5th and 7th centuries CE; disputed (excavators: c. 550 – 650 CE) | `rm-781` |
| silkworm eggs brought to Justinian | c. 550 CE (Procopius gives no year) | `rm-785` |
| the law of divorce: Constantine's limits / Theodosius II / Justinian bans consent / allowed again | 331 CE / 439 and 449 CE / 542 CE / 566 CE | `rm-793` |
| the old dowry suit abolished by Justinian | 530 CE | `rm-792` |
| tutela mulierum: still in force / likely abolished (one argument; others from the late 3rd to the 5th century) | c. 318 CE / c. 320 – 325 CE | `rm-795` |
| the grammaticus: the salary law (CTh 13.3.11) | 376 CE | `rm-800` |
| the Regionary Catalogues compiled / one study's bracket | c. 300 – 400 CE / 334 – 357 CE | `rm-827` |
| the cursus publicus: the name first attested / first in a law | 310 CE / 315 CE | `rm-858` |
| gladiators: the last combats reported | 434 CE or 435 CE | `rm-868` |
| the munus: price limits / Constantine’s law / last recorded, by differing accounts | 177 CE / 325 CE / c. 430 – 435 CE | `rm-871` |
| venatio: the last known at Rome / still named in a law of Justinian | 523 CE / c. 537 CE | `rm-873` |
| the Circus of Maxentius built (Maxentius's reign) | c. 306 – 312 CE | `rm-877` |
| the Circus of Maxentius, by one modern study (Marsicano and others, 2017) | 310 – 311 CE | `rm-877` |
| the Baths of Diocletian: ordered / dedicated / given to the Carthusians for a church | 298 CE / 305 – 306 CE / 1561 | `rm-884` |
| the Baths of Agrippa: begun / the Aqua Virgo arrives / left to the people | 25 BCE / 19 BCE / 12 BCE | `rm-883` |
| the pontifex maximus: last known holder, Gratian (still so styled in 379 CE; the refusal is Zosimus 4.36 alone, undated) | died 383 CE | `rm-896` |
| the prefect of Egypt becomes praefectus Augustalis (old title in CTh 12.1.80, new in 8.5.37) | between 380 and 382 CE | `rm-811` |
| Greek *garos* in drama, meaning uncertain / Roman *garum* in a dressing for eel | 5th century BCE / Book II published in 30 or 29 BCE | Horace, *Satires* 2.8.42–50, Grant on publication and Grainger 2024 on the earlier Greek fragments (`rm-819`) |
| Adro Vello vat 1 bone, calibrated 95.4% interval | 84 – 394 CE | Themudo et al. 2025, results (`rm-819`) |
| the Regionary Catalogues: 46,602 insulae and 1,790 domus are the closing totals; the Notitia’s regions add up to 44,300 insulae | — | `rm-827`, `rm-829`, `rm-830` |
| Ostia: mostly deserted / Gregoriopolis founded nearby | by about the mid-6th century CE / 9th century CE | `rm-847` |
| Portus: Rome’s main seaport / abandoned | 4th – 6th century CE / around the 10th or 11th century CE | `rm-848` |
| amphorae: Dressel 20 no longer made / barrels begin to replace jars in northern Europe | after c. 260 CE / late 1st century BCE | `rm-849` |
| red tableware: La Graufesenque leads / Lezoux / African Red Slip | 1st century CE / 2nd century CE / by the 3rd century CE | `rm-850` |
| Roman cursive: a dated debt note from London / the newer form becomes the main hand / the law on ‘heavenly letters’ | 8 January 57 CE / c. 300 CE / 367 CE | `rm-854` |
| wax tablets: the archive of the Sulpicii / London’s WT44 | 26 – 61 CE, mostly 35 – 55 CE / 8 January 57 CE | `rm-856` |
| itineraria: the Antonine Itinerary in its final form / the Bordeaux journey / the Peutinger map copied | c. 300 CE / 333 CE / c. 1200 | `rm-857` |
| the cursus publicus: Nerva frees Italy from its cost / its end in the West | 97 CE / 475 CE | `rm-858` |
| Las Médulas worked | 1st century CE – late 2nd or early 3rd century CE | `rm-864` |
| election notices at Pompeii (more than 2,600 known) | 1st century BCE – 79 CE | `rm-855` |
| the villa system breaks down in the West | 3rd – 6th century CE | `rm-832` |
| the Lupercalia condemned and ended at Rome by Pope Gelasius I (pope 492–496; the exact year is not known) | by 496 CE | `rm-918` |
| Polemius Silvius’s calendar still marks 13 February as the start of rites at tombs | 448 CE | `rm-919` |
| prodigies of the winter after the Trebia, with nine days of rites for a rain of stones (Livy 21.62) | 218 BCE | `rm-920` |
| the child of Frusino thrown into the sea (Livy 27.37) | 207 BCE | `rm-920` |
| Ammianus Marcellinus: born / joins Ursicinus / escapes from Amida / last attested | c. 330 CE / 353 CE / 359 CE / 391 CE | `rm-969` |
| Poggio Bracciolini: born / Cicero's speeches found / Quintilian found / Lucretius found / died | 11 February 1380 / 1415 / 1416 / 1417 / 30 October 1459 | `rm-970` |
| the Villa Romana del Casale: built / one late dating / medieval village / excavated / World Heritage | c. 300 – 350 CE / c. 370 – 380 CE / 10th – 12th centuries / 1950 – 1954 | `rm-978` |
| the Saepinum inscription on the imperial drove road | 169 – 172 CE | `rm-002` |
| the earthquakes of Amatrice and Norcia (central Apennines) | 2016 | `rm-002` |
| the Tiber's floods: first and last recorded by ancient writers | 414 BCE / 398 CE | `rm-003` |
| the Claudian harbour named in an inscription, in use by 62 CE / Trajan's basin (Salomon et al.) | 46 CE / c. 112 – 114 CE | `rm-003` |
| the Tiber flood under Tiberius and the Senate's debate | 15 CE | `rm-003` |
| burial grounds moved out to the Esquiline and Quirinal | c. 950 – 800 BCE (Alessandri 2026: phases IIA, 950 – 880, and IIB, 880 – 800) | `rm-048` |
| Augustus's last census / Claudius's census | 14 CE / 48 CE | `rm-073` |
| Cincinnatus: born (a later reckoning) / suffect consul / a candidate for the decemvirate | c. 519 BCE / 460 BCE / 450 BCE (tradition) | `rm-108` |
| the dictatorship: first plebeian / Fabius Maximus after Trasimene | 356 BCE / 217 BCE | `rm-109` |
| Manlius's house razed / the temple of Juno Moneta vowed / dedicated / the mint perhaps set up in it | 384 BCE / 345 BCE / 1 June 344 BCE / perhaps 269 BCE | `rm-126` |
| Pyrrhus: at Ipsus / king of Epirus again / Heraclea / Asculum / in Sicily | 301 BCE / 297 BCE / 280 BCE / 279 BCE / 278 – 276 BCE | `rm-164` |
| Pyrrhus: king of Epirus / part of Macedonia / Macedonia again | 306 – 302 and 297 – 272 BCE / 288 – c. 285 BCE / 273 BCE | `rm-164` |
| Carthage in Sicily: Dorieus / Himera / treaty / Timoleon / Agathocles / Pyrrhus | c. 510 / 480 / 405 / 345–339 / 311–306 / 278 BCE (Livius) | `rm-182` |
| First Punic War: Hiero's peace / Acragas / Mylae / Ecnomus / Regulus taken / Drepana | 263 / 262 – 261 / 260 / 256 / 255 / 249 BCE (Livius) | `rm-186` |
| Second Punic War: Alps / Trasimene / Cannae / march on Rome / Metaurus / Spain won / Africa invaded / Zama | 218 / 217 / 216 / 211 / 207 / 206 / 204 / 202 BCE (Dickinson College Commentaries) | `rm-209` |
| war elephants at the Metaurus | 207 BCE (Hallward, "the crisis of 207") | `rm-212` |
| Scipio Africanus: born / New Carthage / Ilipa / Africa / Zama / died | c. 235 / 209 / 207 or 206 / 204 / 202 / c. 183 BCE (Liddell Hart, Hallward) | `rm-224` |
| Cato the Elder: brought Ennius to Rome / governor of Sardinia / landed at Emporium as consul | 204 BCE (Duff) / 198 BCE (Frank) / 195 BCE (Schulten) | `rm-273` |
| Tiberius Gracchus: born / at Carthage / quaestor at Numantia | c. 163 BCE / 146 BCE (Perrin's note to Plutarch) / 137 BCE (Mancinus's consulship, Perrin's note) | `rm-281` |
| Gaius Gracchus: born | c. 154 BCE (Plutarch's 9 years after Tiberius) | `rm-285` |
| Gaius Marius: second consulship / driven out, returned | 104 BCE (Greenidge's title) / 88 – 87 BCE | `rm-294` |
| Crassus: born / the Colline Gate / beat Spartacus | c. 115 BCE (Plutarch: over 60 in 54) / 82 BCE (Gardner, 1 November) / 71 BCE (given the command in 72, done in six months; praetor probably in 73, not 71) | `rm-326` |
| political violence: Saturninus killed / the forum battle / Clodius killed | 100 BCE / January 57 BCE (Cary) / January 52 BCE | `rm-348` |
| Vercingetorix: Avaricum, Gergovia and Alesia | 52 BCE (Caesar, Gallic War 7) | `rm-352` |

## Chronology pins

The figures each refined card's date line must carry. One line per card, `rm-NNN: figure; figure`. Only a
figure that is on the date line is pinned.

```chronology-pins
rm-001: 1000; 49; 91; 88
rm-006: 2200; 950; 1700; 1100; 1650; 1150
rm-007: 1650; 1150
rm-008: 900; 700
rm-009: 1000; 91
rm-010: 1050; 950; 340; 338
rm-011: 493; 338
rm-012: 650; 550; 290
rm-013: 343; 290
rm-014: 600; 79
rm-015: 900; 700; 268; 265
rm-016: 300; 1; 1444
rm-017: 488; 338
rm-018: 1600; 900; 180; 179
rm-019: 900; 50; 550
rm-020: 550; 100; 267; 266
rm-021: 400; 49
rm-022: 1000; 474; 396
rm-023: 900
rm-024: 1020; 900; 750; 480; 396
rm-025: 550; 400; 264
rm-026: 700; 1
rm-027: 500; 1964
rm-028: 470; 460
rm-029: 430; 400; 100; 408
rm-030: 100; 45; 44
rm-031: 675; 200; 520
rm-032: 1000; 900; 181
rm-033: 900; 800; 540; 535
rm-034: 900; 200; 530; 520; 2004
rm-035: 900; 396
rm-036: 900; 750; 340; 310; 280
rm-037: 750; 500; 525; 400
rm-038: 700; 675
rm-039: 510; 500; 1916
rm-040: 900; 470; 423
rm-041: 540; 535; 474
rm-042: 540; 535
rm-043: 750; 443; 272
rm-044: 750; 720; 524; 421; 420
rm-045: 614; 396; 90; 88
rm-046: 753; 509; 751; 507; 650; 600
rm-047: 600; 550; 213; 212
rm-048: 950; 800
rm-049: 800; 700; 775; 750
rm-050: 1500; 509; 390
rm-051: 38; 12
rm-052: 753; 751; 700; 600
rm-053: 753; 296
rm-054: 500; 400; 700; 1400
rm-055: 600; 500; 47; 46
rm-056: 672; 640
rm-057: 753; 47; 248
rm-058: 753
rm-060: 753
rm-061: 715; 672; 181
rm-062: 715; 672; 84; 55; 45
rm-063: 672; 640
rm-064: 672; 640
rm-065: 640; 616; 638; 620
rm-066: 616; 578; 614
rm-067: 200
rm-068: 329; 46; 103
rm-069: 578; 534; 576
rm-070: 578; 534; 241; 218
rm-071: 509; 241; 218
rm-072: 600; 500; 378
rm-073: 443; 28; 74
rm-074: 532; 507; 509
rm-075: 550; 500; 509; 83; 69; 80
rm-076: 367; 83; 12
rm-077: 509
rm-078: 509; 507
rm-079: 509; 507
rm-080: 509
rm-081: 753; 717; 63
rm-082: 753; 717; 509
rm-083: 753; 717; 367
rm-084: 753; 717; 494; 287
rm-085: 451; 450
rm-087: 753; 49; 75
rm-088: 650; 600; 608
rm-089: 580; 550; 1899
rm-090: 400; 130; 115
rm-091: 509; 27
rm-092: 509; 153
rm-093: 509; 13; 1547
rm-095: 1792; 12 December 1926; 15 December 1926
rm-096: 509
rm-097: 508
rm-098: 508; 507
rm-099: 499; 496
rm-100: 493; 340; 338
rm-101: 494; 287; 367
rm-102: 494
rm-103: 494; 457; 133
rm-104: 494; 449
rm-105: 471; 287; 35; 241
rm-106: 494; 366
rm-107: 493
rm-108: 458; 439
rm-109: 501; 202; 82
rm-110: 451; 450; 449
rm-111: 451; 450; 449
rm-112: 451; 450; 449
rm-113: 449
rm-114: 449; 339; 287
rm-115: 445
rm-116: 444; 367; 400; 405
rm-117: 443; 434; 351; 22
rm-118: 447; 421; 409; 81
rm-119: 396; 264
rm-120: 406; 396
rm-121: 396; 391; 365
rm-122: 406; 403
rm-123: 390; 387
rm-124: 390; 387; 386
rm-125: 390; 387; 386
rm-126: 390; 387; 386
rm-127: 391; 390
rm-128: 367; 366
rm-129: 342; 172
rm-131: 342; 180; 81
rm-132: 366; 367; 337; 242
rm-133: 339; 312
rm-134: 326; 313
rm-135: 287
rm-136: 300
rm-137: 312; 307; 296; 280
rm-138: 312; 296; 293; 264; 240
rm-139: 312; 144; 140
rm-140: 280; 264; 211
rm-141: 343; 290; 340; 338; 280; 275; 264
rm-142: 340; 338
rm-143: 534; 509; 451
rm-144: 318; 211; 90
rm-145: 338; 177; 74
rm-146: 381; 338; 90
rm-147: 338; 334; 290; 268; 188
rm-148: 338; 329; 80; 300
rm-149: 334; 181
rm-150: 367; 340; 133; 111; 500
rm-151: 343; 290; 321; 295
rm-152: 343; 341
rm-153: 326; 304; 315
rm-154: 321
rm-155: 350; 100
rm-156: 298; 290
rm-157: 295
rm-158: 396; 310; 283; 264
rm-159: 308; 299; 268; 264
rm-160: 284; 283; 232; 390
rm-161: 225
rm-162: 225; 223; 222; 218; 191
rm-163: 706; 282; 272; 209
rm-164: 319; 318; 280; 275; 272; 306; 302; 297
rm-165: 280
rm-166: 279
rm-167: 280; 279
rm-168: 275
rm-169: 272
rm-170: 338; 225; 90; 700
rm-173: 220; 27
rm-174: 187
rm-175: 312; 250
rm-176: 752; 167; 19
rm-177: 396; 392; 146; 75
rm-178: 338; 90; 1905
rm-179: 240; 1962
rm-180: 264; 42
rm-181: 814; 813; 146
rm-182: 550; 241; 237; 201; 146
rm-183: 335; 196
rm-184: 264; 241; 201; 500
rm-185: 509; 348; 306; 279
rm-186: 264; 241
rm-187: 289; 269; 264
rm-188: 476; 264
rm-189: 269; 215; 263
rm-190: 262
rm-191: 261; 260
rm-192: 260; 256
rm-193: 260
rm-194: 256
rm-195: 256; 255
rm-196: 267; 256; 255
rm-197: 250; 241
rm-198: 247; 241; 237; 229; 228
rm-199: 241
rm-200: 241
rm-201: 241
rm-202: 227
rm-203: 241; 237
rm-204: 238; 237; 236; 231; 227
rm-205: 237; 228; 221
rm-206: 229; 227; 209
rm-207: 226; 218
rm-208: 219; 212; 214
rm-209: 218; 201
rm-210: 247; 221; 218; 216; 202; 183; 182; 181
rm-211: 218
rm-212: 280; 217; 202; 46
rm-213: 218
rm-214: 218
rm-215: 217
rm-216: 292; 265; 233; 217; 209; 203
rm-217: 217; 1776; 1884
rm-218: 216
rm-220: 216
rm-221: 216; 211
rm-222: 213; 212
rm-223: 218; 215; 211
rm-224: 235; 213; 205; 210; 201; 202; 183
rm-225: 209
rm-226: 206; 207
rm-227: 208; 207
rm-228: 207
rm-229: 204; 203
rm-230: 241; 238; 204; 203; 202; 148
rm-231: 202
rm-232: 201
rm-233: 211
rm-234: 149; 146
rm-235: 146; 122
rm-236: 217
rm-237: 229; 219
rm-238: 214; 205
rm-239: 238; 221; 179; 215; 197
rm-240: 200; 197
rm-241: 197
rm-242: 229; 197; 196; 174
rm-243: 196; 194
rm-244: 223; 187; 192
rm-245: 192; 188
rm-246: 191
rm-247: 190; 189
rm-248: 188
rm-249: 171; 168
rm-250: 212; 179; 168; 165
rm-251: 168
rm-252: 230; 229; 182; 168; 167; 160
rm-253: 167
rm-254: 168
rm-255: 146
rm-256: 146
rm-257: 148
rm-258: 129; 126; 123; 116; 88
rm-259: 133; 132
rm-260: 133; 132; 130; 129
rm-261: 218; 197; 133; 29; 19
rm-262: 181; 179; 153; 151; 143; 133
rm-263: 155; 154; 150; 141; 139; 138
rm-264: 147; 139
rm-265: 143; 134; 133
rm-266: 185; 147; 134; 146; 133; 129
rm-267: 227; 149
rm-268: 215; 123; 122
rm-271: 800; 750; 240; 155
rm-273: 234; 195; 184; 149
rm-274: 186; 1640
rm-275: 215; 18; 195; 161
rm-276: 133; 88; 49; 31; 27
rm-278: 163; 135; 133; 124
rm-280: 135; 132
rm-281: 163; 137; 133
rm-282: 133
rm-283: 133; 129
rm-284: 133; 132
rm-285: 154; 123; 122; 121
rm-286: 123; 58
rm-287: 123
rm-288: 149; 123; 122; 81; 70
rm-289: 121; 100; 63; 49
rm-290: 121
rm-291: 133; 123; 56
rm-292: 112; 105
rm-293: 160; 134; 118; 105; 104
rm-294: 157; 119; 107; 86
rm-295: 107
rm-297: 120; 113; 101
rm-298: 105
rm-299: 102
rm-300: 101
rm-301: 104; 100; 86
rm-302: 103; 100
rm-303: 104; 101; 100; 99
rm-304: 91
rm-305: 91; 88
rm-306: 125; 122; 95; 91
rm-307: 90; 89
rm-308: 90; 89; 84; 70
rm-309: 138; 107; 88; 82; 79; 78
rm-310: 89; 88; 85
rm-311: 135; 132; 120; 63
rm-312: 88
rm-313: 88
rm-314: 87; 84
rm-315: 87; 86
rm-316: 83; 82
rm-317: 82
rm-318: 82; 81; 43
rm-319: 82; 80; 79
rm-320: 81; 80; 70
rm-321: 133; 49; 44; 27
rm-322: 78; 77
rm-323: 126; 123; 83; 72; 73
rm-324: 82; 80; 76; 72
rm-325: 106; 83; 70; 55; 52; 48
rm-326: 71; 70; 55; 53
rm-327: 73; 71
rm-328: 73; 71
rm-329: 70
rm-330: 75; 70
rm-331: 102; 101; 100; 74; 67
rm-332: 67
rm-333: 74; 73; 66; 63
rm-334: 74; 66; 63; 56
rm-335: 66; 62; 64; 63; 59
rm-336: 106; 70; 63; 58; 43
rm-337: 70
rm-338: 63
rm-339: 68; 64; 63; 62
rm-340: 63
rm-341: 63
rm-342: 95; 62; 54; 46
rm-343: 100; 59; 58; 50; 44
rm-344: 60; 59; 56; 53
rm-345: 59
rm-346: 59; 58; 52
rm-347: 58; 57
rm-348: 133; 100; 58; 52
rm-349: 56; 55
rm-350: 58; 52; 50; 51
rm-351: 58; 52; 46
rm-352: 52; 46
rm-353: 52
rm-354: 55; 54
rm-355: 55; 54; 53
rm-356: 53
rm-357: 57; 52; 48
rm-358: 52
rm-359: 10; 49
rm-360: 49; 48; 46; 45
rm-361: 48
rm-362: 48
rm-363: 48
rm-364: 48; 47
rm-365: 46
rm-366: 45
rm-367: 49; 44; 48; 46
rm-368: 46; 45; 1582
rm-369: 44
rm-370: 85; 44; 42
rm-371: 63; 31; 27; 23; 14
rm-372: 45; 44
rm-373: 44; 43
rm-374: 43; 37; 33; 32
rm-375: 43
rm-376: 43
rm-377: 42
rm-378: 41; 40
rm-379: 40
rm-380: 43; 39; 36; 35
rm-381: 36
rm-382: 64; 63; 37; 33; 12
rm-383: 83; 43; 31; 30
rm-384: 69; 51; 30; 41
rm-385: 34; 32
rm-386: 32
rm-387: 31
rm-388: 30; 29
rm-389: 27
rm-390: 27; 26; 1951
rm-391: 28; 14
rm-392: 23
rm-393: 36; 30; 23
rm-394: 23; 8; 7; 6
rm-395: 27; 235; 284
rm-396: 14; 1555
rm-397: 27; 22; 11
rm-398: 13; 5; 6
rm-399: 27; 2; 312
rm-400: 6
rm-401: 36; 28; 363
rm-402: 42; 2
rm-403: 13; 9
rm-404: 28; 23; 14
rm-405: 20; 15; 1863
rm-406: 17; 248
rm-407: 18; 9
rm-408: 39; 2; 14
rm-409: 7; 6
rm-410: 5; 2
rm-411: 58; 38; 14; 29; 42
rm-412: 12; 4; 7; 14
rm-413: 38; 9
rm-414: 9
rm-415: 14
rm-416: 27; 68
rm-417: 42; 4; 14; 37
rm-418: 43; 14; 69
rm-419: 15; 4; 17; 19
rm-420: 14
rm-421: 18; 9; 16; 19; 21
rm-422: 7; 17; 20
rm-423: 14; 31
rm-424: 31; 38
rm-425: 27; 37
rm-426: 100; 15; 39
rm-427: 12; 37; 41
rm-428: 37; 41
rm-429: 14; 41
rm-430: 10; 41; 54; 43
rm-431: 41; 54
rm-432: 43; 49
rm-433: 43; 51
rm-434: 52; 55; 62
rm-435: 48; 1528
rm-436: 38; 52; 71
rm-437: 25; 39; 48
rm-438: 15; 49; 50; 59
rm-439: 37; 54; 68
rm-440: 51; 62; 54
rm-441: 59; 62
rm-442: 60; 61
rm-443: 60; 61
rm-444: 7; 47; 58; 67
rm-445: 62; 63; 66
rm-446: 64
rm-447: 64; 68; 104
rm-448: 64
rm-449: 65
rm-450: 66; 68; 67
rm-451: 66; 70; 73; 74
rm-452: 68
rm-453: 65; 68
rm-454: 88; 43; 68
rm-455: 14; 63; 97
rm-456: 68; 69
rm-457: 3; 68; 69
rm-458: 32; 69
rm-459: 69
rm-460: 15; 69
rm-461: 69
rm-462: 69
rm-463: 68; 104; 109
rm-464: 69; 70
rm-465: 9; 69; 79
rm-466: 69; 70; 1347; 1576
rm-467: 41; 54; 53
rm-468: 47; 48; 73; 74; 85
rm-469: 70
rm-470: 520; 516; 20; 19; 70
rm-471: 39; 70; 79; 81
rm-472: 66; 73; 74
rm-473: 70; 81; 96
rm-474: 81; 1822
rm-475: 70; 80
rm-476: 80
rm-477: 79
rm-478: 80; 79; 1748
rm-479: 79; 1709; 1752
rm-480: 23; 24; 77; 79
rm-481: 51; 81; 96
rm-482: 89; 96
rm-483: 85; 88; 89
rm-484: 40; 77; 84; 78; 85; 83; 93
rm-485: 83; 84
rm-486: 83; 87; 86
rm-487: 81; 92
rm-488: 96
rm-489: 96
rm-490: 69; 96
rm-491: 96; 192
rm-492: 30; 71; 96; 98
rm-493: 98; 117; 121; 122
rm-494: 53; 98; 117
rm-495: 101; 102; 105; 106
rm-496: 86; 106; 89
rm-497: 113; 1588
rm-498: 112
rm-499: 112
rm-500: 97; 99; 103; 114; 108
rm-501: 114; 116; 117
rm-502: 106; 111; 114; 636
rm-503: 76; 112; 117; 138
rm-504: 116
rm-505: 131; 132
rm-506: 122; 138; 407; 411
rm-507: 125; 128; 238; 253
rm-508: 27; 25; 112; 124; 609
rm-509: 118; 1871; 1999
rm-510: 130
rm-511: 132; 135
rm-512: 130
rm-513: 86; 138; 142; 161
rm-514: 142; 158; 164
rm-515: 121; 161; 180
rm-516: 130; 161; 166; 169
rm-517: 161; 163; 166
rm-518: 165; 166; 180
rm-519: 166; 167; 170; 180
rm-520: 171; 173; 175; 1558
rm-521: 176; 193; 1589
rm-522: 161; 177; 180; 192
rm-524: 192; 193
rm-525: 27; 180
rm-526: 101; 103; 143; 160; 169; 174; 179
rm-527: 100; 539; 1982
rm-528: 29; 12; 26
rm-529: 200
rm-531: 27; 14
rm-533: 40; 82; 96; 120
rm-534: 140; 265
rm-535: 203; 211; 1562
rm-536: 193; 197
rm-537: 126; 175; 193
rm-538: 133; 175; 193
rm-539: 145; 190; 193; 211
rm-540: 197
rm-541: 197; 218; 238
rm-542: 160; 193; 211; 195; 217
rm-543: 71; 211; 237; 306
rm-544: 188; 211; 217
rm-545: 212
rm-546: 211; 212; 216; 537
rm-547: 204; 218; 222
rm-548: 208; 222; 235
rm-549: 180; 222; 224; 226; 235
rm-550: 235; 284; 251; 270; 274
rm-551: 172; 235; 238
rm-552: 204; 244; 248; 249
rm-553: 224; 651
rm-554: 240; 241; 260; 270; 272
rm-555: 200; 253; 260
rm-556: 251
rm-557: 214; 215; 238
rm-558: 274
rm-559: 260; 274
rm-560: 260; 269
rm-561: 260; 270; 272; 273
rm-562: 267; 270; 272
rm-563: 214; 270; 275
rm-564: 271; 401; 403
rm-565: 232; 276; 282
rm-566: 245; 284; 305; 311; 313
rm-567: 293; 305; 313
rm-568: 284; 395
rm-569: 314; 600; 700
rm-570: 314; 535; 536
rm-571: 297; 312
rm-572: 301
rm-573: 303; 311; 313
rm-574: 255; 293; 305; 311
rm-575: 305; 1979
rm-576: 308
rm-577: 272; 306; 325; 330; 337
rm-578: 312
rm-579: 312; 327; 337; 340
rm-580: 313
rm-581: 265; 308; 324; 325
rm-582: 324
rm-583: 325
rm-584: 325; 381
rm-585: 318; 325; 381; 589
rm-586: 324; 330; 1453
rm-587: 310; 1092
rm-589: 325
rm-590: 320; 321; 522
rm-591: 332; 393; 534
rm-592: 313; 318; 324; 1646; 1649
rm-593: 320; 360; 800; 1506
rm-594: 312; 315; 316
rm-595: 316; 317; 337; 340
rm-596: 317; 324; 337; 361
rm-597: 331; 355; 360; 363
rm-598: 362; 364
rm-599: 363
rm-600: 321; 364; 375
rm-601: 332; 369; 376
rm-602: 378
rm-603: 347; 379; 395
rm-604: 382
rm-605: 380
rm-606: 391; 392
rm-607: 29; 357; 382; 384; 393
rm-608: 340; 374; 397
rm-609: 390
rm-610: 377; 383; 395; 408
rm-611: 300; 312; 313; 337; 391; 392
rm-612: 325; 341; 451
rm-613: 270; 356; 330; 419; 420
rm-614: 382; 385; 390; 405; 1455; 1546
rm-615: 354; 387; 395; 430
rm-616: 412; 413; 426
rm-617: 311; 314; 411; 412
rm-618: 451
rm-619: 385; 440; 461; 494
rm-620: 440; 452; 461
rm-621: 395; 476; 410; 439
rm-622: 395; 408
rm-623: 395; 410; 408
rm-624: 410
rm-625: 406; 409
rm-626: 418; 507; 589; 711
rm-627: 429; 439; 455; 534
rm-628: 428; 439; 455; 477
rm-629: 434; 451; 454
rm-630: 434; 445; 451; 452; 453
rm-631: 451; 452
rm-632: 455
rm-633: 456; 459; 472
rm-634: 475; 476; 6,000
rm-635: 476; 489; 493
rm-636: 493; 526; 552; 562
rm-637: 395; 1453
rm-638: 535; 540; 552; 554
rm-641: 107; 9 CE
rm-642: 23
rm-643: 206
rm-645: 206
rm-646: 13; 5
rm-647: 9
rm-648: 216; 69
rm-649: 406; 84
rm-650: 11 December 52; 140; 206; 306
rm-651: 69–70; 212
rm-652: 89
rm-653: 41; 69; 85
rm-654: 6; 31; 205
rm-655: 261; 241; 31
rm-656: 27; 15; 69; 79
rm-657: 216; 209; 200; 175
rm-658: 390; 360; 225; 200; 101
rm-659: 400; 256
rm-660: 15; 9; 122; 138
rm-663: 20; 2
rm-664: 104; 9; 15; 41
rm-666: 275
rm-667: 89; 99
rm-671: 262; 133; 52; 73
rm-672: 169; 36; 69
rm-673: 58; 48
rm-674: 47; 122; 123
rm-675: 55; 53
rm-676: 340; 117; 138
rm-677: 471; 72; 71
rm-679: 27
rm-680: 503; 47
rm-682: 25; 16; 15
rm-683: 197; 250; 300
rm-684: 37; 38; 69; 128; 457
rm-685: 46; 41; 360
rm-686: 284; 305; 325; 360; 409
rm-687: 9; 92; 97
rm-688: 205; 208; 207
rm-689: 85; 130; 97; 105; 1973
rm-690: 409; 534
rm-691: 296; 297; 357; 399; 400
rm-692: 312; 357
rm-693: 84; 96
rm-694: 383; 450
rm-695: 222; 205; 27
rm-696: 216; 28; 27
rm-697: 45; 18
rm-698: 186; 20
rm-699: 218; 194; 18
rm-700: 145; 14; 96; 98
rm-701: 447; 241
rm-702: 139; 131; 107
rm-703: 64
rm-704: 432; 67; 63; 52
rm-706: 45
rm-707: 366; 227; 197
rm-708: 494; 366; 44
rm-709: 447; 421
rm-710: 443; 351; 22
rm-711: 326; 146
rm-717: 509; 449; 300; 110; 109
rm-718: 89
rm-724: 17; 342
rm-726: 161; 1816
rm-727: 222; 223
rm-728: 212
rm-729: 530; 533
rm-730: 528; 529; 534
rm-731: 451; 450; 531
rm-734: 81
rm-735: 149; 81; 70
rm-736: 101; 318; 319
rm-739: 30
rm-740: 326; 52
rm-744: 6
rm-747: 211; 23
rm-748: 211
rm-750: 59
rm-751: 27
rm-753: 19; 85; 2021
rm-755: 85; 89
rm-756: 73; 74; 260
rm-757: 43; 296; 410
rm-758: 40; 60; 61
rm-759: 121; 118; 27; 22
rm-760: 43; 12; 10
rm-761: 197; 27; 19
rm-762: 146; 27; 25; 430
rm-763: 122; 44; 439; 698
rm-764: 109; 110; 146; 203; 455
rm-765: 30; 641
rm-766: 331; 30; 641
rm-767: 57; 22; 8; 14
rm-768: 64; 194
rm-769: 41; 137; 212; 273
rm-770: 63; 6; 41; 44
rm-771: 73; 40; 20; 4
rm-772: 54; 20; 218
rm-773: 247; 224
rm-774: 74; 64; 109; 111
rm-775: 27; 15; 44
rm-776: 12; 9; 6
rm-777: 106; 271; 275
rm-778: 240; 210
rm-781: 20; 10; 70; 80; 270
rm-782: 1885
rm-783: 17; 24
rm-793: 235; 231; 331; 542
rm-795: 451; 450; 318; 320; 325
rm-800: 168; 301; 376
rm-807: 2; 4
rm-809: 10; 57; 61
rm-811: 30
rm-815: 123; 58; 46; 2
rm-821: 219; 49; 44
rm-822: 129; 157; 160; 200
rm-827: 300; 400; 334; 357
rm-828: 7
rm-834: 80; 43; 1732
rm-835: 26; 21; 19
rm-836: 15
rm-841: 10
rm-842: 209; 59
rm-845: 218; 219
rm-847: 620; 400; 200; 100; 175
rm-848: 42; 62; 100; 112
rm-850: 40; 30
rm-851: 50; 25
rm-852: 280; 264; 211; 141
rm-853: 310; 52; 62; 204
rm-858: 310; 315
rm-860: 160
rm-862: 102 BCE
rm-866: 67
rm-868: 264; 434; 435
rm-869: 81; 96; 1937
rm-871: 264; 430
rm-873: 252; 186; 537
rm-875: 46; 2
rm-877: 306; 312; 1825
rm-879: 104; 122; 146
rm-880: 55; 32; 507; 511
rm-881: 22
rm-882: 107; 46; 43
rm-884: 298; 305; 306
rm-887: 6; 10; 1770; 1771
rm-890: 62; 65
rm-894: 499; 496; 484; 117; 6
rm-896: 254; 12; 383
rm-897: 300; 81
rm-898: 300; 81
rm-899: 249
rm-900: 44
rm-903: 28; 21; 304
rm-907: 509
rm-908: 2
rm-909: 295
rm-917: 497; 217
rm-918: 44; 496
rm-921: 291
rm-922: 204; 191
rm-923: 80
rm-924: 90; 400
rm-925: 12
rm-926: 42; 14; 337
rm-928: 240; 256; 1932
rm-929: 250; 251
rm-931: 83; 17; 70; 14
rm-932: 400; 150
rm-933: 284; 240; 207; 204
rm-934: 239; 204; 169
rm-935: 240
rm-936: 254; 200; 191; 184
rm-937: 195; 185; 166; 160; 159
rm-939: 180; 168; 130; 103; 101
rm-940: 216
rm-941: 44; 43
rm-942: 68; 44; 1345
rm-943: 44
rm-944: 86; 82
rm-945: 54; 1417
rm-946: 84; 57; 56; 54
rm-947: 50
rm-948: 86; 52; 46; 35
rm-949: 70; 42; 39; 36; 29; 19
rm-950: 29; 19
rm-951: 29
rm-952: 65; 42; 17; 8
rm-953: 43; 8; 17; 18
rm-954: 8
rm-955: 9; 12
rm-956: 59; 64; 27; 25; 17; 12
rm-957: 50; 41; 26; 25; 16
rm-958: 70; 30; 29; 27; 26
rm-959: 4; 41; 49; 54; 62; 65
rm-960: 30; 65; 68
rm-961: 65
rm-962: 60; 70
rm-963: 38; 41; 63; 98; 100; 80; 104
rm-964: 100; 110; 127
rm-965: 93; 95; 1416
rm-966: 55; 97; 112; 113; 116; 120
rm-967: 120
rm-968: 150; 190
rm-969: 330; 353; 359; 391
rm-970: 1380; 1416; 1417; 1459
rm-971: 40; 20; 1838
rm-972: 400; 200; 1564
rm-974: 81; 96; 1937; 1939
rm-975: Early 3rd century CE; 216 CE; 1546; 1787
rm-976: 79; 2023
rm-977: 200; 80; 15; 50; 79
rm-978: 300; 350; 1950; 1954
rm-979: 10; 5
rm-980: 175; 150
rm-983: 80
rm-984: 179; 55; 34; 14
rm-986: 203
rm-987: 161; 1703
rm-988: 312; 226; 537
rm-989: 40; 80; 1985
rm-990: 35; 70; 74; 78; 97; 98; 103; 104
rm-991: 20
rm-992: 95
rm-993: 62; 21
rm-995: 1912
rm-996: 31
rm-997: 7; 60; 198
rm-998: 120; 130
rm-999: 37; 12
rm-1000: 1570; 1650; 1715; 1720
```
