# Modern scholars named in backgrounds — the cards to fix

**The rule** (`CLAUDE.md` golden rules, `docs/card-authoring.md` "Background"): a history or geography card's
background never names a modern scholar — one **born after 1800** — with two exceptions: whoever **coined,
devised or discovered the answer term** (Thomsen and Lubbock on the three-age system, Dubois on *Pithecanthropus*,
Wrangham on the cooking hypothesis), and writers of the period itself. A person named for what they DID rather
than what they argued — an explorer, a general, a witness, an official — is not a scholar for this rule. Science
and philosophy collections are exempt. Never mention Wikipedia in a background. Written 2026-12-05, on request,
after Egypt and India cards were found still naming them a day after the rule was written; refined the same day
(born after 1800, the discoverer exception).

**How the list is made.** `node .claude/scholar-names.js --list` reads every in-scope card, takes the personal
authors of its own sources, and reports a surname the background contains, unless:
- the card's entry in `.claude/scholar-allow.json` lets it through (`{cardId: {Surname: "VERDICT: why"}}`);
- it is in the answer, or is a historical figure with a glossary term;
- the author was born before 1800 (`.claude/scholar-births.json`, filled from Wikidata by
  `NODE_USE_ENV_PROXY=1 node .claude/scholar-births.js`; with no birth year, a work printed before 1830).

The allowlist was written from a reading of all 1,220 remaining name-in-sentence pairs (2026-12-05): 467 were
modern scholars (the list below); 53 coined or discovered the answer (ORIGINATOR), 417 were actors not scholars
(ACTOR), 155 were born before 1800 where the birth cache had the wrong person (PRE1800), and 128 sentences
named someone else of the same surname (NOMATCH). `add-card.js` refuses a NEW named scholar through the audit
gate's `B.modern-scholar` rule; a name the shipped card already had is printed as a lead.

**What it misses.** A scholar the background names but no source cites, and a modern book cited in translation.

**How to fix a card.** Restate the view without the name ("one radiocarbon model puts it…", "an older reading
held…") and leave the name in the footnote; `node .claude/add-card.js <patch.json> --replace` then accepts it.
A name the rule allows goes in `.claude/scholar-allow.json`. Re-run `node .claude/scholar-names.js --list --md`
and replace the list below when cards are fixed.

**The sweep of 2026-12-05.** The 362 cards listed that day were all read: 258 backgrounds were reworded through
`add-card.js --replace`, and 35 cards were cleared by allowlist entries alone. The 69 below were reworded too, but
`add-card.js` refused to rewrite them over faults the shipped cards already
had, each fixable only in the card's sources or by cutting content: a source no footnote points at (wh, rm, cnh,
eg), fewer sources than the card's difficulty needs (ru, gru), or a background off its shape (in-241 12 sentences;
us-013 and eg-343 split 6+5; eg-738 345 words). Fix that fault first, then reword the name.

## The list — flagged: 69 card(s) name a modern scholar (born after 1800) in the background

### cnh — 7 card(s)

- **cnh-419** Alliance Conducted at Sea — E. H. Parker (born 1849)
  - The Song in turn were to hand the Jurchen the yearly subsidy they had paid the Liao, which **Parker** reckons at 400,000 strings of cash.
- **cnh-438** watertight compartment — Henry Yule (born 1820)
  - That passage appears only in the edition printed by Ramusio, and the translator Henry **Yule** noted that Europe had adopted the system only in his own day.
- **cnh-564** Taiping Rebellion — Hosea Ballou Morse (born 1855)
  - Nobody counted the dead: a 19th-century estimate of 20 million, repeated by the historian Hosea Ballou **Morse**, long served, modern accounts give 20 to 50 million, and some estimates reach 100 million.
- **cnh-572** Boxer Rebellion — Thoralf Klein (born 1967)
  - Thoralf **Klein** counts about 250 foreigners killed, among them many missionaries, and Chinese dead estimated from several thousand to tens of thousands, besides an untold number killed by foreign troops.
- **cnh-735** Tiandihui — Qin Baoqi (birth year not found)
  - Working from Qing archives, the historian Qin **Baoqi** dates its founding to 1761 or 1762 in Fujian province, as a mutual-aid and self-protection association of poor people.
- **cnh-902** Chinese folk religion — J. J. M. de Groot (born 1854; may have coined — called)
  - In 1910 the Dutch scholar de **Groot** called animism the core of Chinese religion, describing a universe crowded with gods and spectres.
- **cnh-943** Six principles of Chinese painting — Friedrich Hirth (born 1845; may have coined — called)
  - In **Hirth**'s literal rendering they are spiritual expression and life-movement, structure and style, form according to the object, colour according to its nature, positions according to the space, and tracing and copying.

### eg — 7 card(s)

- **eg-037** Tomb 100 — Michael Dee (born 1973)
  - On **Dee** and colleagues’ radiocarbon model, Naqada IIC began between about 3498 and 3413 BCE, when Upper Egyptian burial customs began appearing in the north.
- **eg-050** Narmer Palette — Michael Dee (born 1973)
  - Writers in one catalogue date it about 3150 BCE and about 3000 BCE, and **Dee** and colleagues’ radiocarbon model puts the next king’s accession at 3111–3045 BCE, with 68% probability.
- **eg-051** Narmer — Michael Dee (born 1973)
  - A radiocarbon model by **Dee** and colleagues puts the accession of his successor Aha between 3111 and 3045 BCE at 68% probability, and judges that Narmer most probably already ruled the whole state.
- **eg-060** Den — Michael Dee (born 1973)
  - Merneith may have reigned alone or as co-regent while he was a child, and **Dee** and colleagues’ radiocarbon model puts his accession between about 2928 and 2911 BCE.
- **eg-064** retainer sacrifice — Michael Dee (born 1973)
  - On **Dee** and colleagues' radiocarbon model, Aha, who began the custom, took the throne between 3111 and 3045 BCE, and Qa'a, the last to keep it, between 2906 and 2886 BCE, both ranges at 68% probability.
- **eg-343** Ozymandias — C. H. Oldfather (born 1887)
  - **Oldfather** dates to 60/59 – 57/56 BCE.
- **eg-738** Diodorus Siculus — C. H. Oldfather (born 1887)
  - **Oldfather** dates that Olympiad to 60/59–57/6 BCE, so the visit fell between 60 and 56 BCE.

### gru — 5 card(s)

- **gru-042** Kirov Oblast — Élisée Reclus (born 1830)
  - At the mouth of the Khlynovitsa they built Khlynov, which became Vyatka and the capital of all their colonies, though **Reclus** dated the town's founding 7 years later, to 1181.
- **gru-046** Tomsk Oblast — Élisée Reclus (born 1830; may have discovered — found)
  - Between Tomsk and the Irtysh confluence, more than 1,540 kilometres (960 miles) of river, **Reclus** found nothing but the two small towns of Narym, a name meaning swamp in Ostyak, and Surgut.
- **gru-047** Sakha (Yakutia) — Élisée Reclus (born 1830)
  - **Reclus** called Yakutsk, after Verkhoyansk, the coldest town in the world, with a mean temperature about that of the summit of Mont Blanc and ground frozen the year round.
- **gru-517** Kemerovo — Mark Meerovich (born 1956)
  - **Meerovich** reads that policy as having pushed local conditions into the background or given them up altogether, leaving the three towns with no qualities of their own.
- **gru-551** Chita — Élisée Reclus (born 1830)
  - Nothing of the sort registers in summer, the warm trace can be followed 7 to 10 kilometres (4 to 6 miles) downstream, and **Reclus** reported that no case of consumption had ever occurred in a town where the mercury stays frozen for weeks together.

### in — 1 card(s)

- **in-241** Elephanta Caves — James Burgess (born 1832)
  - Though long out of regular worship, it still held a fair at the Shiva festival of Shivaratri when **Burgess** described it in 1871.

### rm — 13 card(s)

- **rm-093** Fasti Consulares — Charles Brian Rose (born 1956)
  - Where it first stood is debated, for Simpson put it on the walls of the Regia, the chief priest's building, while **Rose** argues that it lined Augustus's Parthian arch nearby.
- **rm-214** Battle of the Trebia — Wilhelm Ihne (born 1821)
  - Neither ancient historian gives a total for the dead, and the field is uncertain: Mommsen put it on the left bank of the Trebia, which **Ihne** rejects.
- **rm-224** Scipio Africanus — B. L. Hallward (birth year not found); B. H. Liddell Hart (born 1895)
  - Scipio Africanus was the Roman general Publius Cornelius Scipio, who fought Carthage in Spain and then in Africa and, **Hallward** says, held command almost continuously from 210 BCE to 201 BCE.
  - Modern verdicts differ: Liddell **Hart** accepts Polybius's calculating Scipio, while Hallward sees a genuinely religious and mystic man whom Polybius's rationalism failed to understand.
- **rm-228** Battle of the Metaurus — B. L. Hallward (birth year not found)
  - The field is uncertain: **Hallward** finds no certain identification possible, and Henderson counted three contending sites, two on the left bank of the Metaurus and one on the right.
- **rm-245** Roman-Seleucid War — Maurice Holleaux (born 1861)
  - Livy, following an ancient annalist, reports a talk with Scipio at Ephesus in which Hannibal put Alexander first, Pyrrhus second and himself third among generals, a story **Holleaux** calls a legend.
- **rm-246** Battle of Thermopylae, 191 BCE — Maurice Holleaux (born 1861)
  - Antiochus fled through Elatea and Chalcis to Ephesus, and **Holleaux** notes that Cato's march repeated the historic manoeuvre of Hydarnes, which the king had feared.
- **rm-253** settlement of Macedonia — P. V. M. Benecke (birth year not found)
  - **Benecke** records that the mines reopened in 158 BCE and that the four divisions were dropped once a pretender's rising had led Rome to make Macedonia a single province.
- **rm-283** Gracchan land commission — A. H. J. Greenidge (birth year not found)
  - Appian says the Italian allies chose Scipio Aemilianus, and the consul Tuditanus, given the cases, marched against the Illyrians, leaving the board idle, a stall **Greenidge** dates to 129 BCE.
- **rm-285** Gaius Gracchus — Hugh Last (born 1894)
  - He oversaw the colony of Junonia on the site of Carthage, where Plutarch reports wolves pulling up the boundary markers, an omen story that **Last** suspects his enemies spread.
- **rm-309** Sulla — T. Robert S. Broughton (born 1900)
  - Moderns disagree over when he was praetor, **Broughton** saying 93 BCE and Badian 97, before he went east to restore a king to Cappadocia.
- **rm-534** Monte Testaccio — Rodolfo Lanciani (born 1845)
  - Dated by consuls, the labels Heinrich Dressel published run from 140 to 251 CE in a 1929 topographical dictionary, but from 140 to 255 in Rodolfo **Lanciani**'s 1897 guide.
- **rm-655** Roman navy — Chester G. Starr (born 1914)
  - **Starr** notes that the great fleets of the Punic wars were followed by a gap of some 80 years in naval history, until Sulla's makeshift fleet of 84 BCE.
- **rm-841** Horologium Augusti — Samuel Ball Platner (born 1863); Thomas Ashby (born 1874)
  - **Platner** and Ashby date its arrival to 10 BCE, and a recent study puts the inauguration after 10/9 BCE, soon after Augustus became chief priest in 12 BCE.
  - Platner and **Ashby** date its arrival to 10 BCE, and a recent study puts the inauguration after 10/9 BCE, soon after Augustus became chief priest in 12 BCE.

### ru — 9 card(s)

- **ru-006** animal style — Timur Sadykov (born 1976)
  - **Sadykov** and colleagues put the whole period of its production in the 8th to 2nd centuries BCE.
- **ru-007** kurgan — Maja Krzewińska (born 1978)
  - The Scythians, whose royal mounds are the best known, dominated the steppe from the Altai to the Carpathians between 700 and 300 BCE on **Krzewińska** and colleagues’ dating.
- **ru-009** Olbia — M. Rostovtzeff (born 1870)
  - **Rostovtzeff** puts the founding of Olbia at about the same time as that village, so in the 7th or 6th century BCE.
- **ru-019** Magyars — J. B. Bury (born 1861)
  - **Bury** dates their first move west of the Dnieper probably to 860 – 861 CE, and Árpád’s election followed it.
- **ru-021** Proto-Slavic — Joscha Gretzinger (birth year not found)
  - **Gretzinger** and colleagues note that the first longer texts in Slavic were written in the late 9th century.
- **ru-080** Andrey Bogolyubsky — Martin Dimnik (birth year not found)
  - Martin **Dimnik**’s entry in the Encyclopedia of Russian History dates his birth to about 1112.
- **ru-082** Vsevolod the Big Nest — Martin Dimnik (birth year not found)
  - Martin **Dimnik**’s entry in the Encyclopedia of Russian History gives his birth year as 1154.
- **ru-092** Genghis Khan — Klaus Sagaster (birth year not found)
  - Klaus **Sagaster**’s entry in the Encyclopedia of Religion gives his dates as 1162 to 1227.
- **ru-094** Batu Khan — Donald Ostrowski (birth year not found)
  - Donald **Ostrowski**’s entry in the Encyclopedia of Russian History gives his dates as about 1206 to 1255.

### us — 1 card(s)

- **us-013** Poverty Point — Tristram R. Kidder (birth year not found)
  - That largest mound, Mound A, was raised within 90 days, on Ortmann and **Kidder**'s estimate.

### wh — 26 card(s)

- **wh-120** animal domestication — Melinda A. Zeder (born 1952; may have coined — set out)
  - Modern researchers sort the routes into domestication into three pathways, a framework set out by the archaeologist Melinda **Zeder**: commensal, prey and directed.
- **wh-163** origins of social inequality — David Wengrow (born 1972); David Graeber (born 1961)
  - The anthropologists David Graeber and David **Wengrow** argue that Ice Age foragers switched between equal and ranked ways of life with the seasons, and that lasting inequality came from politics, not farming.
  - The anthropologists David **Graeber** and David Wengrow argue that Ice Age foragers switched between equal and ranked ways of life with the seasons, and that lasting inequality came from politics, not farming.
- **wh-392** Greco-Buddhist art — Ananda K. Coomaraswamy (born 1877)
  - Ananda **Coomaraswamy** answered that the image was Indian in idea and style, pointing to early Buddhas from Mathura, whose type led on to the Buddhas of later India and Southeast Asia.
- **wh-502** feudalism — Susan Reynolds (born 1929)
  - In 1994 Susan **Reynolds** argued, following Elizabeth Brown, that documents fit the model only if read expecting it, and that before 1200 feudum and vassallus seldom meant what it needs.
- **wh-573** Kanem-Bornu — Anne Haour (born 1973)
  - After a civil war with the Bulala, kinsmen of the royal house, the court left Kanem for Bornu about 1400; tradition names Garumele in Niger as a later capital, which **Haour** has begun to excavate.
- **wh-575** Kingdom of Benin — H. Ling Roth (birth year not found)
  - Ling **Roth** putting it in 1486, when the king is said to have sent an ambassador to Portugal.
- **wh-581** Zagwe dynasty — Marie-Laure Derat (born 1971); Pierluigi Piovanelli (born 1961); Mikael Muehlbauer (birth year not found); Michael Gervers (born 1942)
  - Piovanelli gives about 1137 to 1270 CE for the line, **Derat** places its start in the 11th century, and Muehlbauer sees the kings emerging in the 12th century.
  - **Piovanelli** gives about 1137 to 1270 CE for the line, Derat places its start in the 11th century, and Muehlbauer sees the kings emerging in the 12th century.
  - Piovanelli gives about 1137 to 1270 CE for the line, Derat places its start in the 11th century, and **Muehlbauer** sees the kings emerging in the 12th century.
  - Yet the Zagwe kings were also revered as saints, five of them with written lives, and **Gervers** thinks Church and State worked to rehabilitate the dynasty in the mid-15th century.
- **wh-646** Thirty Years' War — Quentin Outram (birth year not found)
  - The human cost is contested: Franz suggested losses of about 40% of rural people, though **Outram** says this counts every cause, and dated building timbers fell by 43% in northern central Europe.
- **wh-676** Dutch East India Company — Markus Vink (birth year not found)
  - In 1621 it conquered the Banda Islands, whose people, Markus **Vink** writes, were deported, driven away, starved or massacred and replaced by planters using slave labour.
- **wh-689** janissary — Gilles Veinstein (born 1945); Abdulkasım Gül (birth year not found); Gábor Ágoston (birth year not found)
  - Its origins are debated: **Veinstein** dates its creation to the second half of the 14th century, between about 1350 and 1400 and probably under Murad I.
  - Recruitment slackened and costs rose from the late 16th century, and the Bektashi order became the corps' official order, not before 1591 by Veinstein's account and in the early 17th century by **Gül**'s.
  - Counts are hypothetical: about 2,000 men in 1389, 13,000 under Suleiman and 35,000 by 1597 on Veinstein's figures, against 15,000 to 19,000 salaried standing troops of the Porte before 1571 on **Ágoston**'s.
- **wh-690** Suleiman the Magnificent — Feridun Emecen (born 1958); Zahit Atçıl (birth year not found); Gábor Ágoston (birth year not found); Mevlüt Dede (birth year not found; may have discovered — found)
  - Suleiman the Magnificent reigned over the Ottoman Empire from 1520 to 1566, which Feridun **Emecen** counts as the longest reign in its history.
  - In October 1553 he had his eldest son Mustafa strangled in camp; Busbecq says Turks blamed Rüstem's slanders and Roxolana's spells, while **Atçıl** argues the army's love for the prince tested the sultan's authority.
  - He took Belgrade in 1521, won the surrender of Rhodes on 20 December 1522 and, at Mohács on 29 August 1526, fought the short battle in which the Hungarian king died. **Ágoston** estimates revenue at almost 11.5 million gold ducats in the reign's first decade and says he routinely mobilised 60,000 to 70,000 troops, against 160,000 to 220,000 for the Habsburg brothers in 1532.
  - Western writers of his day called him Magnificent, a title **Dede** links to Europe's view of his authority and wealth, while Kanuni, Lawgiver, is first found in an 18th-century history by Cantemir.
- **wh-699** Mughal Empire — John F. Richards (born 1938)
  - **Richards** judges its centralised system beyond repair by 1720, but Smith dates the dynasty’s end to 1858, when the last emperor was exiled to Rangoon after the rising of 1857.
- **wh-703** Taj Mahal — Jadunath Sarkar (birth year not found)
  - Dates differ by source: a university text gives 1632 – 1653 for the complex, chronicles quoted by **Sarkar** give January 1643 for completion, and a state tourism department says 1648 for the tomb and 1653 for the rest.
- **wh-714** haijin — Hosea Ballou Morse (born 1855)
  - After the Zheng defeat in 1683, the Kangxi emperor lifted the ban in 1684 and began a customs system, and **Morse** dated a decree opening every port to foreign trade to 1685.
- **wh-750** Jean-Jacques Rousseau — G. D. H. Cole (born 1889)
  - By the late 1780s, one historian writes, he had become a major point of reference, and **Cole** wrote that the revolutionaries studied him closely but often seemed to misunderstand him.
- **wh-786** Stephenson's Rocket — Samuel Smiles (born 1812)
  - Exhaust steam was turned up the chimney, and **Smiles** reports that narrowing the pipes sharpened the draught, so the fire burned hard enough to raise steam quickly.
- **wh-787** Bridgewater Canal — Samuel Smiles (born 1812)
  - Samuel **Smiles** wrote that an unnamed engineer, consulted on the plan, said he had often heard of castles in the air but never seen where one was to be erected.
- **wh-789** child labour — B. L. Hutchins (birth year not found; may have coined — called)
  - In Britain the first mill laws grew from the poor law, since parishes bound pauper children to mill owners, and **Hutchins** and Harrison called the 1802 act an extension of it.
- **wh-795** Socialism — Makoto Itoh (born 1936)
  - One account, which the economist Makoto **Itoh** draws from Beer, places the word's first appearance in November 1827 in the Co-operative Magazine, under the influence of Robert Owen.
- **wh-799** Steamship — Vaclav Smil (born 1943)
  - Vaclav **Smil** notes that the Quebec-built Royal William made the first eastward crossing in 1833, but only after stopping in Nova Scotia for coal.
- **wh-842** Taiping Rebellion — Hosea Ballou Morse (born 1855)
  - **Morse** reports that Hong came to claim a place in the Trinity as Jesus’s younger brother, and Meadows relayed his tale of an elder brother who helped him slay evil spirits.
- **wh-856** European emigration — Timothy J. Hatton (born 1949; may have coined — called); Jeffrey G. Williamson (born 1935; may have coined — called); Robert F. Foerster (birth year not found)
  - European emigration was the movement of millions out of Europe from the 1840s, called the Age of Mass Migration after a 1998 book title by **Hatton** and Williamson.
  - European emigration was the movement of millions out of Europe from the 1840s, called the Age of Mass Migration after a 1998 book title by Hatton and **Williamson**.
  - Many returned: **Foerster** judged in 1919 that two-thirds of Italian emigration, moves within Europe included, was temporary, and shipping records of 1899 – 1910 showed 37 eastbound steerage passengers per 100 westbound.
- **wh-887** Armenian genocide — Raymond Kévorkian (birth year not found)
  - On 24 April 1915 police began arresting Armenian leaders in Constantinople, 240 by the museum’s count and several hundred by the historian Raymond **Kévorkian**’s, and Armenians mark it as the genocide’s start.
- **wh-948** Truman Doctrine — Lewis Siegelbaum (birth year not found)
  - Zhdanov told the Cominform that Turkey and Greece backed an American-led “imperialist camp”, while **Siegelbaum** notes scholars disagree over who started the Cold War.
- **wh-973** Mahatma Gandhi — E. S. Reddy (birth year not found)
  - **Reddy** says he shared the prejudices around him in Natal and later shed them, while Ghanaian campaigners cited them against his statue.
- **wh-987** Dissolution of the Soviet Union — Lewis Siegelbaum (birth year not found); Serhy Yekelchyk (born 1966)
  - By the account of the historian Lewis **Siegelbaum**, 76.4% of voters in the all-Union referendum of 17 March 1991 backed a renewed federation, though six republics stayed out.
  - Serhy **Yekelchyk** reports that 90.3% of Ukrainian voters approved independence on 1 December, against 70.2% there for the renewed federation in March.
