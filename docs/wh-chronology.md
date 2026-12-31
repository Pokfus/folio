# World History — the chronology the collection commits to

The dates and conventions the World History collection (`col-8`, `wh-001`–`wh-1000`) uses, in ONE place, so
that no two cards disagree about when something happened. Written in Oct 2026 as Batch 0 of the refinement
audit (`docs/wh-refinement-audit.md`), on the model of `docs/greece-chronology.md`.

**Every date line and every date in a background must agree with this file.** Where a card needs a date
this file does not carry, add the row here in the same commit as the card, with the source it came from.
Where a card's own research shows a row here is wrong, correct the row and grep the collection for the old
figure on the day — a correction does not travel on its own. A row is only ever added from a source a batch
actually read; nothing here is carried over from the bulk-written cards unchecked.

`node .claude/wh-audit.js` reads the `chronology-pins` block at the foot of this file and reports any pinned
card whose date line does not carry its pinned figures.

## Conventions

| case | write | not | why |
|---|---|---|---|
| a year under 1000 | `301 CE`, `c. 668 – 631 BCE` | `301`, `668–631 BC` | `cardYears` reads a bare first-millennium number only through the era |
| an approximate range | `c. 1750 – 1470 BCE` | `c. 1750 – c. 1470 BCE` | a `c.` inside a range breaks the era's leftward carry |
| a century | `c. 700 – 600 BCE` | `7th century BCE` | a century alone yields no sort year |
| millions or billions of years | `c. 4.2 – 2 million years ago`, `c. 4.5 billion years ago` | `Mya`, `Bya`, `Gya` | the unit applies to both ends of a range |
| thousands of years | `c. 300.000 years ago` or `c. 45,000 BP` (calibrated) | `45 kya` | `BP` means before 1950 and is used only where the source gives it |
| a span across the BCE line | `c. 2.6 million years ago – 9700 BCE` | | each end carries its own unit |
| a radiocarbon date | the calibrated figure the source gives, as BP or BCE | an uncalibrated figure as if calendar years | say "radiocarbon years" in prose if a source gives only uncalibrated |
| a disputed date | two rows (`Dated` / `Also dated`), or in prose "X puts it…; Y puts it…" (X and Y an ancient writer, a museum, a method — never a modern scholar) | one figure chosen silently | the Greece rule |
| a discovery | a `Found` row only on a fossil, site or find card, after the dates of the thing itself | a discovery year as the card's only date | a discovery year sorts the card into the 20th century |
| no date a source gives | omit it | an estimate | never estimated |

Questions carry **no dates at all** — no year, century, millennium or decade, and no figure of years
("two million years ago"). Period names (Pleistocene, Upper Palaeolithic) are fine.

## Geological and archaeological periods

Filled batch by batch, from the source each row names.

| period | the collection says | source |
|---|---|---|
| hominin line splits from the chimpanzee line | c. 8 – 6 Mya | Williams et al. 2026 (`wh-005`); Smithsonian, "Introduction to Human Evolution" (`wh-004`) |
| oldest proposed hominins (Sahelanthropus) | c. 7.2 – 6.8 Mya (cosmogenic beryllium) | Lebatard et al. 2008 (`wh-006`) |
| Ardipithecus | c. 5.8 – 4.4 Mya | Smithsonian *A. kadabba* and *A. ramidus* pages (`wh-008`) |
| Australopithecus | c. 4.2 – 2 Mya | Tattersall; Australian Museum (`wh-009`) |
| Laetoli footprints | c. 3.6 Mya on the date line of `wh-007`; c. 3.66 Mya on `wh-011` | Raichlen et al. 2010; Masao et al. 2016 |
| Lucy | c. 3.2 Mya | Smithsonian, Institute of Human Origins (`wh-010`) |
| oldest knapped stone (Lomekwi) | c. 3.3 Mya | Harmand et al. 2015 abstract; Plummer et al. 2025 |
| Oldowan, and the usual start of prehistory and the Stone Age | c. 2.6 Mya (Namorotukunan c. 2.75, Nyayanga perhaps c. 2.9; Lomekwi c. 3.3 is told as “perhaps”) | Smithsonian "at least 2.6 million years ago"; Braun et al. |
| *Homo sapiens* | c. 300,000 years ago | Smithsonian (`wh-004`) |
| first writing, Mesopotamia | c. 3200 BCE (conventional) | Woods, *Visible Language* (`wh-001`) |
| three-age system printed / in English | 1836 / 1848 | Nationalmuseet; Rowley-Conwy (`wh-002`) |
| Taung Child | disputed: c. 3 Mya (uranium–lead, 2026), 2.8 Mya (Smithsonian) or 2.3 Mya (Australian Museum) | Macho et al. 2026 (`wh-012`) |
| Paranthropus | c. 2.7 – 1 Mya, perhaps from 2.9 (an Afar jaw, 2.9 – 2.5 Mya) | Smithsonian; Australian Museum; Quinn and Lepre 2021; Alemseged et al. 2026 (`wh-013`) |
| Oldowan in use | c. 2.6 – 1.7 Mya, possibly from c. 2.9 Mya (Nyayanga) | Plummer et al. 2025; Braun et al. (`wh-016`) |
| Homo habilis | c. 2.4 – 1.4 Mya (Smithsonian); 2.3 – 1.5 Mya (Australian Museum) | `wh-018` gives both |
| Olduvai's oldest tools | c. 2.03 Mya | `wh-017` |
| Homo erectus | c. 2 Mya – 110,000 BP | Hammond et al. 2021 (Drimolen); Smithsonian; Rizal et al. 2020 (`wh-019`) |
| Homo ergaster fossils | c. 1.9 – 1.5 Mya | Australian Museum (`wh-020`) |
| Oldowan first described | 1934 (Leakey; 1936 also seen) | de la Torre 2011 (`wh-016`) |
| Out of Africa I: earliest trace beyond Africa / Dmanisi / Java | c. 1.95 Mya / tools c. 1.85 – 1.78, bones c. 1.77 Mya / c. 1.5 Mya; ʿUbeidiya now put at 1.9 Mya or more (2026), Yunxian at 1.77 Mya, disputed — so Dmanisi is the oldest FOSSIL evidence, not flatly the oldest | `wh-022`, Ferring et al. 2011 (`wh-023`) |
| Turkana Boy | died c. 1.6 – 1.5 Mya (sources split) | Smithsonian; Australian Museum (`wh-021`) |
| Acheulean | c. 1.76 Mya – 125,000 years ago; the end varies by region | `wh-027` |
| control of fire: earliest traces / hearths (Gesher Benot Yaʿaqov) / common | c. 1.5 Mya, debated / c. 780,000 / from c. 400,000 years ago | `wh-029` |
| Wonderwerk Cave: oldest tools / fire | c. 1.8 Mya / c. 1 Mya, perhaps earlier (1.79 – 1.07 Mya, 2026) | `wh-030` |
| Java Man deposits | c. 830,000 – 380,000 BP | Pop et al. 2023 (`wh-024`) |
| Zhoukoudian Locality 1 / Upper Cave | c. 780,000 – 400,000 / at least 35,100 – 33,500 years ago | Smithsonian; Li et al. 2018 (`wh-025`, `wh-026`) |
| Homo antecessor (TD6 tooth, direct) | c. 949,000 – 772,000 years ago | `wh-032` |
| Homo heidelbergensis | c. 700,000 – 200,000 years ago | Smithsonian (`wh-034`) |
| Neanderthals | c. 400,000 – 40,000 years ago | `wh-035` |
| Levallois spread / Mousterian | c. 400,000 – 200,000 / c. 300,000 – 40,000 years ago | `wh-036`, `wh-037` |
| Mousterian's end at Le Moustier and across Europe | 41,030 – 39,260 cal BP | Higham et al. 2014 (`wh-037`) |
| Denisovans diverged / oldest remains | more than 390,000 / c. 200,000 years ago | `wh-038` |
| Denisovan / Neanderthal DNA in the living | 2 – 6% in Melanesians (Reich 2010: 4 – 6%; Vernot 2016: 1.9 – 3.4%) / about 1 – 2% outside Africa (Iasi et al. 2024; the 1 – 4% of 2010 is superseded) | `wh-038`, `wh-035` |
| Schöningen spears | c. 200,000 years ago, Neanderthal times — not *H. heidelbergensis* | Hutson et al. 2025 (`wh-034`) |
| Homo floresiensis skeletons / tools | c. 100,000 – 60,000 / c. 190,000 – 50,000 years ago | Sutikna et al. 2016 (`wh-040`) |
| Homo naledi (Dinaledi fossils) | 335,000 – 241,000 years ago (236,000 until the flowstones were redated in 2021) | `wh-041` |
| Homo sapiens, oldest fossils (Jebel Irhoud) | c. 315,000 years ago; the species "c. 300,000 years ago" | Hublin et al. 2017 (`wh-042`, `wh-043`) |
| Omo I | minimum c. 233,000 years ago (overlying ash) | Vidal et al. 2022 (`wh-044`) |
| Mitochondrial Eve | c. 200,000 – 100,000 years ago (studies range 99,000 – 197,000) | `wh-045` |
| Palaeolithic | c. 2.6 Mya – 11,500 BP (end of Europe's final Palaeolithic phase) | `wh-046` |
| Lower Palaeolithic ends | c. 400,000 – 200,000 years ago, by region | `wh-047` |
| Middle Palaeolithic | c. 300,000 – 40,000 years ago (nearer 50,000 in places) | Ruan et al. (`wh-048`) |
| Upper Palaeolithic begins (Eurasia) / ends | c. 45,000 / c. 11,500 years ago | Hublin 2020; Riede et al. 2024 (`wh-049`) |
| Middle Stone Age begins | c. 300,000 years ago by convention, but patchy: typical tools c. 500,000 – 400,000 inland, c. 230,000 on South Africa's southern coast | Blackwood et al. 2026 (`wh-055`) |
| Ice over the land at the Last Glacial Maximum / now | about 32% / 10% **of the land**, never of Earth's surface | NSIDC (`wh-051`, `wh-052`) |
| ice ages argued | Esmark 1824, before Agassiz 1837; oldest glacial beds c. 2.9 billion years | Hestmark 2018; Hofmann and Bindeman 2023 (`wh-051`) |
| Pleistocene | c. 2.58 Mya – 11,700 BP (base redefined 2009) | ICS (`wh-050`) |
| ice age: Antarctic ice / northern ice / Cryogenian | from c. 34 Mya / from c. 2.7 Mya / c. 720 – 635 Mya | Hansen; Batchelor; Hoffman (`wh-051`) |
| Last Glacial Period | c. 115,000 – 11,700 BP | NEEM 2013; Walker et al. 2009 (`wh-052`) |
| Last Glacial Maximum | c. 26,500 – 19,000 BP | Clark et al. 2009 (`wh-052`, `wh-053`) |
| Middle Stone Age | c. 300,000 – 30,000 years ago (c. 40,000 in southern Africa) | Scerri et al. 2021 (`wh-055`) |
| Later Stone Age | from c. 40,000 years ago in southern Africa; 60,000 – 30,000 elsewhere in Africa | Villa et al. 2012 (`wh-056`) |
| ochre, earliest use | c. 500,000 years ago at a handful of African sites, habitual from c. 160,000 (Olorgesailie c. 300,000 was the older figure) | Dapschauskas et al. 2022 (`wh-057`) |
| Blombos Cave MSA layers | c. 101,000 – 73,000 years ago | `wh-058` |
| Howiesons Poort | c. 64,800 – 59,500 BP | `wh-059` |
| Aterian | c. 145,000 – 30,000 BP (the end is disputed: 60,000, 40,000 or 30,000); oldest shell beads, Bizmoune, at least 142,000 | `wh-060` |
| behavioural modernity: gradual (Africa) / sudden (Europe) views | c. 300,000 / c. 50,000 – 40,000 years ago | `wh-061` |
| oldest shell beads (Bizmoune) | c. 142,000 years ago | `wh-062` |
| burials: Qafzeh / Panga ya Saidi / Sunghir | c. 100,000 / c. 78,300 / c. 34,000 years ago | `wh-063` |
| Toba eruption | c. 74,000 years ago | `wh-064` |
| Neanderthals disappear (Europe) | c. 41,000 – 39,000 BP; overlap 2,600 – 5,400 years, perhaps longer (modern humans in north-western Europe from c. 47,000) | Higham et al. 2014; Bossoms Mesa et al. 2026 (`wh-065`; also `wh-037`, `wh-048`) |
| Châtelperronian / Aurignacian / Gravettian | c. 44,000 – 40,000 BP / c. 42,000 – 33,000 BP / c. 34,000 – 24,000 years ago | `wh-066`, `wh-067`, `wh-070` |
| Cro-Magnon burials | c. 32,000 – 31,000 years ago (early Gravettian) | `wh-068` |
| Lion-man carved | c. 40,000 – 35,000 years ago | Museum Ulm (`wh-069`) |
| Venus figurines | c. 38,000 – 14,000 BP; Hohle Fels at least 35,000, perhaps 40,000 | Johnson et al. (`wh-071`) |
| Venus of Willendorf | c. 30,000 years ago | `wh-072` |
| Solutrean / Magdalenian | c. 25,000 – 19,000 BP / c. 19,000 – 14,000 BP (20,500 dates one ancestry, not the culture) | Posth et al. 2023 (`wh-073`, `wh-074`) |
| oldest dated cave painting (Muna, Sulawesi) | before 67,800 BP (a minimum) | Nature, January 2026 (`wh-075`) |
| Chauvet Cave visits | c. 37,000 – 33,500 BP and c. 31,000 – 28,000 BP | `wh-076` |
| Lascaux occupation | c. 21,500 – 21,000 BP (the paintings' age still argued) | `wh-077` |
| Altamira painting | from at least 35,550 (uranium-series minimum, one red sign) to c. 15,200 BP (radiocarbon on charcoal, Magdalenian) | `wh-078` |
| Swabian flutes / Marsoulas shell horn | c. 43,000 – 35,000 / c. 18,000 years ago | `wh-080` |
| spear-thrower: earliest trace / oldest hooks | c. 31,000 / c. 20,000 years ago | `wh-081` |
| bow and arrow: earliest claim / oldest arrows (Stellmoor) | c. 80,000 (Obi-Rakhmat, 2025, one team's claim) – 64,000 years ago (Sibudu) / 12,200 – 11,400 BP | `wh-082` |
| woolly mammoth: arose / gone on the mainland / last on Wrangel | c. 800,000 – 600,000 / c. 10,000 / c. 4,000 years ago; Saint Paul Island c. 5,600 | `wh-084` |
| Quaternary extinctions, main losses | c. 50,000 – 10,000 years ago | Koch and Barnosky (`wh-085`) |
| main dispersal out of Africa | c. 60,000 – 50,000 years ago | Harvati 2022; Hallett et al. 2025 (`wh-086`) |
| Skhul and Qafzeh | c. 130,000 – 90,000 years ago | Groucutt 2019 (`wh-087`) |
| main Neanderthal mixing | c. 49,000 – 45,000 years ago | Sümer et al. 2025 (`wh-089`) |
| Y-chromosomal Adam | c. 300,000 – 200,000 years ago (estimates 208,300 – 338,000) | `wh-091` |
| Sahul first settled / broke apart | by c. 50,000, perhaps 65,000 (long chronology 65,000 – 60,000, short 51,000 – 47,000) / c. 9,000 years ago | `wh-092` |
| Madjedbebe first occupied | c. 65,000 years ago (disputed) | `wh-093` |
| Lake Mungo burials | c. 40,000 years ago | `wh-094` |
| Europe: first arrivals / farmers / steppe migration | more than 45,000 / c. 8,500 (Germany, Hungary, Spain by 8,000 – 7,000) / c. 4,500 years ago | `wh-095` |
| Mal'ta camp, peak of its dates | c. 26,000 – 25,000 years ago (boy buried c. 24,000) | Shichi et al. 2023 (`wh-096`) |
| last Bering land bridge | c. 35,700 – 11,000 BP | Hoffecker (`wh-097`) |
| Americas: split from Asia / White Sands footprints / Clovis | c. 36,000 – 24,000 BP / c. 23,000 – 21,000 BP / 13,050 – 12,750 BP | `wh-098`, `wh-100` |
| Monte Verde main layer | c. 14,500 BP (challenged 2026) | `wh-099` |
| Paleo-Indian period ends | c. 9000 – 8000 BCE | New Georgia Encyclopedia (`wh-100`) |
| Clovis culture and points | 13,050 – 12,750 BP | Waters et al. 2020 (`wh-101`, `wh-102`; agrees with `wh-100`) |
| Folsom tradition | began 12,845 – 12,770 BP, ended 12,400 – 12,255 BP (modelled); a 2022 model starts it 12,900 – 12,740 BP, overlapping Clovis (end 12,720 – 12,490 BP) by about 200 years; type site dug 1926 | Buchanan et al. 2021, 2022; Cordell (`wh-103`) |
| Younger Dryas | c. 12,870 – 11,700 BP; named 1912 | Cheng et al. 2020; Mangerud 2021 (`wh-104`) |
| Holocene | 11,700 BP – present (11,700 b2k at the NGRIP2 GSSP); Northgrippian c. 8,200 and Meghalayan c. 4,200 years ago, ratified 2018 | Walker et al. 2009, 2018 (`wh-105`) |
| Mesolithic, Britain / farming at the Danube's Iron Gates | c. 9600 – 4000 BCE; named 1866 / from c. 6500 BCE | Ashmolean; Westropp; Roksandic 2006 (`wh-106`) |
| Epipalaeolithic, southern Levant | c. 23,000 – 11,600 BP | Maher et al. 2011 (`wh-107`) |
| Doggerland | islands by c. 9000 BP; Storegga tsunami c. 8150 BP; last islands gone c. 7000 BP | Walker et al. 2020 (`wh-108`) |
| Star Carr | c. 9300 – 8500 BCE | Bates et al. 2024 (`wh-109`) |
| Bhimbetka: used / first paintings / last paintings | c. 100,000 – 2000 years ago / estimates c. 30,000 – 8000 years ago (disputed; oldest radiocarbon-dated paint c. 5200 BP) / c. 1000 CE or later (the 6th – 7th century CE is the conch-shell script) | Misra; Dubey-Pathak; Bednarik et al. 2005 (`wh-110`) |
| Neolithic: Southwest Asia / Britain; named | c. 12,000 – 8000 years ago / c. 4000 – 2300 BCE; 1865 | Watkins; English Heritage; Lubbock (`wh-111`) |
| Neolithic: Mehrgarh / New Guinea highlands | c. 8000 BCE (excavators) or c. 5200 – 4900 BCE (redated 2025, still new) / c. 5000 – 4000 BP | Mutin et al. 2025; Shaw et al. 2020 (`wh-111`) |
| domestication for food begins | c. 12,000 – 11,000 years ago | Larson et al. 2014 (`wh-111`, `wh-112`, `wh-117`) |
| farming begins in the Near East (`wh-003`, `wh-115`) | 10,000 – 9000 BCE | Lazaridis et al. (`wh-115`) |
| "Neolithic Revolution" in Childe's *Man Makes Himself* | 1936 | Childe (`wh-112`) |
| Holocene climatic optimum; warmest 200 years | c. 10,000 – 5,000 BP; c. 6,500 BP | Cartapanis et al. 2022; Kaufman et al. 2020 (`wh-113`) |
| 8.2-kiloyear event | c. 8,200 BP; cause meltwater, mostly from the Hudson Bay ice saddle | Parker and Harrison 2022; Rush et al. 2023 (`wh-114`) |
| Natufian culture; Shubayqa 1 bread | c. 15,000 – 11,700 BP (one study c. 14,600 start); c. 14,400 – 14,200 BP | Groman-Yaroslavski et al. 2026; Arranz-Otaegui et al. 2018 (`wh-116`) |
| founder crops: domestic-type cereals / reach Cyprus / Greece | c. 10,700 – 8300 BP, by region / in several waves from c. 10,800 BP / c. 9,000 – 8,000 BP | Arranz-Otaegui et al. 2016; Zeder 2008; Arranz-Otaegui and Roe 2023 (`wh-118`) |
| cereals: wild cultivation / first tough ears | perhaps c. 13,000, firmer from c. 11,700 BP / c. 10,700 – 10,000 BP | Levy and Feldman; Arranz-Otaegui et al. 2016 (`wh-119`) |
| livestock in Southwest Asia / pigs in China | c. 11,000 – 10,000 BP / by c. 8,000 BP | Zeder 2008; Wang et al. (`wh-120`) |
| later animals: donkey (Africa) / alpaca / modern horse (Volga–Don) / chicken (Thailand) | c. 5000 BCE / c. 7,000 – 6,000 BP / c. 2200 BCE / c. 1650 – 1250 BCE | Todd et al. 2022; Kadwell et al. 2001; Librado et al. 2021; Peters et al. 2022 (`wh-120`) |
| dogs: probable dog bones (Europe) / oldest nuclear dog DNA (Pınarbaşı) / Bonn-Oberkassel | c. 17,000 – 14,000 / c. 15,800 / c. 14,300 years ago | Bergström 2026; Marsh 2026 (`wh-117`, `wh-121`) |
| Pre-Pottery Neolithic: PPNA / PPNB / PPNC | c. 11,700 – 10,500 / c. 10,500 – 8,250 years ago / c. 7100 – 6400 BCE | Shipton 2026; Bocquentin 2020 (`wh-122`) |
| Göbekli Tepe: in use / round buildings begun / fullest settlement | c. 9600 – 8000 / c. 9600 – 8700 / c. 8700 – 8200 BCE (the round buildings stayed in use for centuries) | Dietrich and Wagner; Clare 2026 (`wh-123`) |
| Jericho: first use / stone tower / first city walls / Bronze Age city destroyed / walled again | from c. 10,500 BCE / c. 11,000 – 10,300 years ago (sources disagree) / c. 3000 BCE / c. 1550 BCE / by the 9th century BCE | Sapienza expedition; Liran and Barkai 2011; Wang 2023; Nigro 2023 (`wh-124`) |
| Çatalhöyük East Mound: whole / Early / Middle / Late / Final | c. 7100 – 5950 / 7100 – 6700 / 6700 – 6500 / 6500 – 6300 / 6300 – 5950 BCE; peak population 3,500 – 8,000 or only 600 – 800 (disputed) | Schotsmans 2022; Yaka 2021; Yüncü et al. 2025; Kuijt and Marciniak 2024 (`wh-125`) |
| 'Ain Ghazal: MPPNB / PPNC decline | c. 10,200 – 9,500 / c. 8,900 – 8,600 BP | Zielhofer et al. 2012 (`wh-126`) |
| sedentism: Kharaneh IV / the Natufians / house mice in the Levant / north-east China | c. 20,000 / from c. 15,000 / c. 14,500 / c. 7,900 BP | `wh-127` |
| pottery: oldest (South China, contested) / Sahara / European foragers / potter's wheel, Levant / Mesopotamia | c. 20,000 – 17,000 years ago / c. 11,000 – 10,000 years ago / from c. 5900 BCE / mid-5th / 4th millennium BCE | `wh-128`; wheel: Baldi 2021, Baldi and Roux 2016 |
| rice domestication, Lower Yangtze | c. 10,000 – 4400 BP (minority view: cultivated c. 13,000, domesticated c. 11,000 BP) | Wang et al. 2022; Zhang et al. 2024 (`wh-129`) |
| millet domestication, northern China | c. 8300 – 4300 BCE (Cishan pits disputed) | Stevens et al. 2024 (`wh-130`) |
| Neolithic Europe: era / farming spreads / south-east Italy / southern France / decline | c. 6500 – 2000 / c. 6900 – 6600 (Knossos), western Anatolia by c. 6500, Britain c. 4000 / c. 6000 / c. 5800 – 5600 / c. 3000 BCE | `wh-141`; Furholt 2021; Manen et al. 2019 |
| Skara Brae houses | c. 2900 – 2500 BCE | Historic Environment Scotland (`wh-142`) |
| Newgrange built / pig feasts | c. 3200 BCE / c. 2600 – 2450 BCE | `wh-143` |
| Varna necropolis in use / region abandoned | c. 4590 – 4340 BCE / c. 4250 – 4200 BCE | `wh-144` |
| Chalcolithic: Balkans / southern Levant, late phase (Ghassulian) / southern Iberia | c. 5000 – 3700 / c. 4500 – 3800 / c. 3100 – 2200 BCE | Radivojević and Roberts 2021; Garfinkel et al. 2014; Eguíluz et al. 2023 (`wh-145`) |
| metallurgy: native copper worked / earliest secure smelting / first gold and lost-wax castings (Varna) | c. 9000 – 8000 / c. 5000 (Belovode) / mid-5th millennium BCE | Radivojević and Roberts 2021 (`wh-146`) |
| Yangshao / Longshan | c. 5000 – 3000 BCE / c. 3000 – 2000 BCE (main phase c. 2500 – 1800) | `wh-147`, `wh-148` |
| Jōmon period / rice in Kyushu | c. 16,500 – 2,400 years ago / c. 1251 – 872 BCE (the `jp-` cards differ) | `wh-149` |
| Mehrgarh: excavators' date / redated | c. 8000 BCE / c. 5200 – 4900 BCE | `wh-150` |
| African humid period / peak rains | c. 14,500 – 5,000 BP / c. 11,000 – 6,000 BP | Tierney et al. 2017 (`wh-151`) |
| Saharan rock art: earliest / Round Heads / Pastoral / Camel | perhaps 12,000 (the long estimate; sand-grain dates say only younger than 9,000 – 10,000) / 9,500 – 7,000 / 7,200 – 3,000 / from 2,000 BP (disputed) | `wh-152` |
| African cattle: first livestock / Lake Turkana / first zebu / southern Africa | c. 8,000 / c. 5,000 / c. 2,200 / c. 2,000 BP (separate African taming c. 10,000 BP claimed at Letti, Sudan, disputed) | `wh-153`; Bitew et al. 2026; Osypińska et al. 2025 |
| Nabta Playa occupied / cattle mounds / standing stones | c. 9300 – 3600 / c. 5500 – 4650 / c. 4600 – 3600 BCE | Schild, Czekaj-Zastawny and Królik 2025, the final report (`wh-154`) |
| Kuk: first phase / mounds / ditches | c. 10,000 BP / c. 6950 – 6440 BP / c. 4350 – 3980 BP | `wh-155` |
| Austronesian: into Taiwan / out of Taiwan / Remote Oceania / East Polynesia | c. 5,500 – 5,000 / 4,200 – 4,000 / 3,500 – 2,800 BP / from c. 900 (lake cores) or c. 1025 (radiocarbon study) to c. 1290 CE | `wh-156`; Sear et al. 2020 |
| Lapita: Bismarcks / Remote Oceania / Tonga | c. 3,350 – 3,150 / 3,000 – 2,800 / 2,850 – 2,700 BP | `wh-157` |
| Eastern Agricultural Complex: first crop / complex / maize important | c. 5,025 / by 3,800 / after 1,100 BP (maize present earlier) | `wh-158`; Mueller 2025 |
| Poverty Point built | c. 3,700 – 3,100 BP | `wh-159` |
| Andes: farming begins / full system / alpaca / guinea pig / potato | c. 10,000 BP / by c. 8,600 BP / 7,000 – 6,000 or 5,500 – 3,500 BP (accounts differ) / 6000 – 2000 BCE / 3400 – 1600 BCE | `wh-160`; Dillehay et al. 2007; Yacobaccio 2021 |
| Chinchorro mummification | c. 7,000 – 3,500 BP | `wh-161` |
| prehistoric violence: Sima skull / Jebel Sahaba / Potočani / Tollense battle | c. 430,000 / at least 13,400 years ago / c. 4200 BCE / c. 1300 – 1250 BCE | `wh-162` |
| oldest cord (Abri du Maras) / Shizitan fibres / oldest woven cloth (Çatalhöyük) | c. 52,000 – 41,000 / c. 28,000 – 18,000 BP / c. 6700 – 6500 BCE | `wh-164`; Bender Jørgensen et al. 2023 |
| Ubaid period / spread to the north | c. 6000 – 4000 BCE / from c. 5300 BCE | Carter and Philip 2010 (`wh-169`) |
| urban revolution: Uruk period / named / ten criteria | c. 4000 – 3200 BCE / 1936 / 1950 | Childe (`wh-170`) |
| first writing, Mesopotamia / China | c. 3300 – 3200 BCE (c. 3200 conventional) / c. 1200 BCE | `wh-175`; agrees with `wh-001` |
| cylinder seals in use | c. 3500 – 330 BCE | `wh-176` |
| Mesopotamian absolute dates before c. 1500 BCE | the middle chronology (Hammurabi 1792 – 1750 BCE) | Manning et al. 2016 (`wh-171`, `wh-173`) |
| ard marks: oldest in Europe (Sion) / Arbon yoke | c. 5100 – 4700 BCE / 3384 – 3370 BCE | van Willigen et al. 2024; Pigière and Smyth 2023 (`wh-165`) |
| first wheeled vehicles / wagon-mug culture (Boleráz) formed / Ljubljana wheel / spoked wheels | 3500 – 3300 BCE / by 3600 BCE / 3350 – 3100 BCE / c. 2000 BCE | Bondár 2018 (`wh-166`) |
| Mesopotamian civilisation, first cities to Alexander | c. 3200 – 331 BCE | Getty (`wh-171`) |
| Third Dynasty of Ur | 2112 – 2004 BCE | `wh-172` |
| Uruk period / Uruk writing | c. 4000 – 3200 BCE / from c. 3300 BCE | `wh-173`; agrees with `wh-170` |
| cuneiform in use / proto-cuneiform | c. 3300 BCE – 80 CE (latest datable tablet 79/80 CE) / c. 3300 – 2900 BCE | Hunger & de Jong 2014; Ottaviano et al. 2026; Gutherz et al. 2023 (`wh-174`) |
| Ur ziggurat begun / Chogha Zanbil / Ur ziggurat rebuilt | c. 2100 BCE / c. 1250 BCE / 6th century BCE | `wh-177` |
| Eridu first settled | c. 6000 – 5000 BCE (the 6th millennium) | Quenet et al. 2025 (`wh-178`) |
| Early Dynastic period | c. 2900 – 2334 BCE | `wh-179` |
| Ur: first village / late dated tablet | c. 5500 BCE / 317 BCE (UET 4, 43; Woolley saw them end c. 450 BCE) | `wh-180` |
| Royal Cemetery at Ur, royal tombs | c. 2600 – 2450 BCE (c. 2600 – 2500 by layers; Puabi c. 2450 in one account; one ox tooth, radiocarbon, c. 2580 – 2450) | Wencel 2018 (`wh-181`) |
| Gilgamesh: possible reign (his existence is uncertain) / deified by | c. 2600 BCE / c. 2500 BCE | Kramer 1963; Steinkeller 2026 (`wh-182`) |
| Epic of Gilgamesh: oldest copies / Standard version current | c. 1800 – 1500 BCE / c. 800 – 100 BCE | Robson (`wh-183`) |
| Sargon of Akkad / Akkadian period | c. 2334 – 2279 BCE / c. 2350 – 2150 BCE | conventional, the length of the reign doubted (Westenholz 1999); Louvre; Williams et al. 2026 (`wh-184`, `wh-185`) |
| Shulgi | c. 2094 – 2047 BCE | `wh-186` |
| Old Babylonian period / Hammurabi | c. 2000 – 1600 BCE / 1792 – 1750 BCE | `wh-188`, `wh-189` |
| Hammurabi stele taken to Susa / found | 12th century BCE / 1901 – 1902 | `wh-190` |
| Babylon: sacked by the Hittites / razed by Sennacherib / Nebuchadnezzar II / taken by Cyrus | 1595 / 689 / 605 – 562 / 539 BCE | `wh-191` |
| Enuma Elish composed by / last dated copy | 1082 BCE / 495 BCE | `wh-193` |
| Babylonian place value / mathematics, Old Babylonian | c. 2100 BCE / c. 2000 – 1600 BCE | `wh-194` |
| astronomy observed / diaries extant / Halley's Comet / moon and planets calculated / 12 equal zodiac signs | c. 750 BCE – 80 CE / 652 – 61 BCE / 164 BCE / from c. 500 BCE / late 5th century BCE | Steele 2018; de Jong 2019 (`wh-195`) |
| Nippur largely abandoned | c. 1720 BCE, for good c. 1630 (`wh-188`) | `wh-196` |
| Gulf trade / Kanesh tablets | c. 2900 – 1700 BCE / 1930 – 1775 BCE | `wh-197` |
| Kassites: first attested / Nippur archive / dynasty ends | 1770 / c. 1360 – 1220 / c. 1155 – 1150 BCE | `wh-198` |
| Elam: Proto-Elamite / first surely named / Middle Elamite / Susa sacked | c. 3200 or 3050 – 2900 / c. 2600 – 2500 / c. 1500 – 1100 / 646 BCE | `wh-199` |
| Mitanni empire | c. 1550 – 1350 BCE | `wh-200` |
| maize: domesticated / in South America / Guilá Naquitz cobs / crossed with highland teosinte / a main food in Belize | c. 9,000 / by c. 7,000 / c. 6,250 years ago / some 4,000 years after domestication began / after c. 4,000 years ago | Matsuoka 2002; Kistler 2020; Piperno and Flannery; Yang et al. 2023; Kennett et al. 2020 (`wh-131`) |
| Neolithic demographic transition, south-eastern Europe | from c. 8,500 years ago | Shennan et al. 2013 (`wh-133`) |
| zoonotic pathogens in Eurasian remains / Baikal plague / flea-borne plague | from c. 6,500 / c. 5,500 / by c. 3,800 years ago | Sikora et al. 2025; Macleod et al. 2026 (`wh-134`) |
| tuberculosis family: age | disputed: c. 70,000 years (modern genomes) or under 6,000 years (dated by ancient genomes); not descended from the cattle form | Comas 2013; Bos 2014; Sabin 2020 (`wh-134`) |
| lactase persistence: modelled start / earliest carrier / rise in Europe | c. 7,500 years ago / c. 6,700 – 6,600 years ago (4700 – 4600 BCE) / mostly in the past 3,000 years | Itan 2009; Evershed et al. 2022; Ségurel 2020 (`wh-135`) |
| secondary products revolution proposed | 1981 | Sherratt (`wh-136`) |
| Linear Pottery culture / fades | c. 5500 – 5000 BCE / c. 5000 – 4900 BCE | Gelabert et al. (`wh-137`) |
| Stonehenge: ditch / sarsens / last pits | c. 3000 / c. 2500 / c. 1800 – 1500 BCE | English Heritage (`wh-139`) |
| Ötzi died | c. 3350 – 3120 BCE; found 1991 | Wang et al. 2023 (`wh-140`) |
| Egypt: dynastic era / Old Kingdom / New Kingdom | c. 3000 – 30 BCE / c. 2686 – 2160 BCE (some end it 2181 or 2125) / c. 1550 – 1069 BCE | Bibliotheca Alexandrina after Shaw, Australian Museum, Egyptian Ministry of Tourism and Antiquities (`wh-201`, `wh-210`) |
| Near Eastern crops in Egypt | from c. 5000 BCE (5th millennium; none in the 6th) | Linseele et al. (`wh-202`) |
| Naqada culture / Naqada I / Naqada II | c. 4000 – 3100 / c. 4000 – 3500 / c. 3500 – 3200 BCE (eg- cards give a radiocarbon c. 3800 – 3085) | Egyptian Ministry (`wh-203`) |
| Narmer Palette dedicated / found | c. 3150 – 3000 BCE (two scholars' figures) / 1898 | Anđelković; O'Connor (`wh-204`) |
| unification of Egypt: the process / the usual date | c. 3350 – 3050 BCE / c. 3100 BCE | Campagno; Egyptian Ministry (`wh-205`) |
| hieroglyphs: Tomb U-j / last inscription / deciphered | c. 3320 BCE (itself the calibrated radiocarbon date; other scholars prefer c. 3200) / 394 CE / 1822 | Visible Language; Dreyer 2011 (`wh-206`) |
| Rosetta Stone: decree / found | 27 March 196 BCE / July 1799 | Bevan 1927; Leclant 1999 (`wh-207`) |
| papyrus: Hemaka roll / Merer's logbook | c. 2900 BCE, reign of Den, or up to two centuries earlier (corrected Dec 2026 from c. 3200, a passing remark in a pigment study) / c. 2600 BCE, probably the year after Khufu’s 13th census | Kamrin 2015 on the blank roll, Fournet 2021 and Bausch et al. 2022 for the earlier estimate. Panegyres 2026 gives the approximate year for the logs and Tallet 2017 the relative date (`wh-208`). |
| Step Pyramid of Djoser built | c. 2686 – 2667 BCE (Djoser's reign) | Egyptian Ministry (`wh-211`) |
| Great Pyramid built | c. 2589 – 2566 BCE (Khufu's reign; other starts 2554 and later) | Egyptian Ministry (`wh-212`) |
| Great Sphinx carved / Dream Stela | c. 2613 – 2494 BCE (Fourth Dynasty; usually given to Khafre, c. 2558 – 2532) / c. 1400 – 1390 BCE | Egyptian Ministry (`wh-213`) |
| earliest embalming balms (Mostagedda) | c. 4500 – 3350 BCE | Jones et al. (`wh-214`) |
| Book of the Dead: first spells / main use | c. 1773 – 1650 BCE (13th Dynasty) / c. 1580 – 30 BCE | Scalf (`wh-215`) |
| First Intermediate Period | c. 2160 – 2055 BCE (the ministry starts it c. 2181) | Bibliotheca Alexandrina after Shaw, Egyptian Ministry (`wh-217`) |
| Middle Kingdom / 12th Dynasty | c. 2055 – 1650 / c. 1985 – 1773 BCE (as `eg-175`), radiocarbon start c. 2070 – 2037 | Bibliotheca Alexandrina after Shaw, Erdil et al. 2025 (`wh-218`) |
| Hyksos rule (15th Dynasty) | c. 1650 – 1550 BCE (also dated c. 1638 – 1530 BCE) | Bibliotheca Alexandrina after Shaw, Stantis et al. (`wh-219`) |
| New Kingdom / 18th / 19th / 20th Dynasty | c. 1550 – 1069 / 1550 – 1295 / 1295 – 1186 / 1186 – 1069 BCE; Ahmose's accession estimated 1580 – 1524 | Egyptian Ministry; Bruins and van der Plicht (`wh-220`) |
| Hatshepsut: regency and reign / as crowned king | c. 1479 – 1458 / c. 1473 – 1458 BCE | Saleem and Hawass; Egyptian Ministry (`wh-221`) |
| Thutmose III: reign / alone | c. 1479 – 1425 BCE (others 1504 – or 1468 – 1415) / from c. 1458 BCE | Saleem and Hawass; Manning; Bruins and van der Plicht (`wh-222`) |
| Akhenaten's reign | c. 1352 – 1336 BCE (another dating c. 1340 – 1323); Akhetaten chosen in year 5 | Digital Karnak; Amarna Project (`wh-223`) |
| Tutankhamun's reign / tomb found | c. 1336 – 1327 BCE (others c. 1328 – 1319) / 1922 | Egyptian Ministry; Getty Conservation Institute (`wh-224`) |
| Ramesses II's reign | c. 1279 – 1213 BCE; accession 1290 BCE on one recent view | Manning 2023 (`wh-225`) |
| Battle of Kadesh | 1274 BCE (c. 1286 on a higher chronology) | Witham 2020; Servajean (`wh-226`) |
| Valley of the Kings in use | c. 1504 – 1069 BCE (Thutmose I to the end of the 20th Dynasty; some hold that Hatshepsut's KV 20 is the oldest tomb and Thutmose I was moved there) | Egyptian Ministry (`wh-227`) |
| Karnak: first firm temple / Hypostyle Hall | c. 2112 – 2063 BCE (Intef II) / c. 1294 – 1213 BCE (Sety I, Ramesses II) | Egyptian Ministry (`wh-228`) |
| Third Intermediate Period | c. 1069 – 664 BCE; the Ministry ends it c. 747 BCE | Australian Museum; Egyptian Ministry (`wh-230`) |
| Indus civilisation, urban (Mature Harappan) phase | c. 2600 – 1900 BCE | Green 2022; Parikh and Petrie (`wh-231`, `wh-233`–`wh-235`) |
| Harappa occupied / Kot Diji phase | c. 3700 – 1300 / c. 2800 – 2600 BCE | James et al. 2025 (`wh-232`) |
| Mohenjo-daro excavated | 1922 – 1931 | Marshall 1931 (`wh-233`) |
| Indus script, first seal found | 1872 – 1873 | Farmer, Sproat and Witzel (`wh-234`) |
| Dholavira occupied / excavated | c. 3000 – 1500 BCE (one account ends it c. 1700) / 1989 – 2005 | Prasad and Prabhakar (`wh-236`) |
| Lothal excavated | 1955 – 1962. The survey was in 1954. Rao records the first trench in February 1955. | Rao, [Lothal I](https://asi.nic.in/admin/publications/ePublicationReportsDetails/download/38), title page and pp. 21–22 (`wh-237`) |
| Lothal founded / main town ends / late settlement | c. 2450 (excavator's estimate) / c. 1900 / c. 1900 – 1700 BCE, by pottery matched to radiocarbon-dated neighbours; Rao's own scheme of c. 2500 – 1000 BCE is superseded | Kanungo et al. 2025 (`wh-237`) |
| Late Harappan phase | c. 1900 – 1300 BCE | Robbins Schug et al. (`wh-238`) |
| steppe ancestry: in Central Asia / in South Asia | c. 2100 – 1700 / c. 2000 – 1500 BCE | Narasimhan et al. 2019 (`wh-239`) |
| Iron in the Ganges valley: first named in texts / smelted at Raipura | c. 1200 / perhaps from c. 1700 BCE (a few radiocarbon samples, one site) | Witzel; Tripathi 2014 (`wh-240`) |
| Vedic period | c. 1500 – 500 BCE (every date an estimate from the texts); oldest Upanishads c. 700 – 500 BCE | Macdonell; Black (`wh-240`) |
| Rigveda composed | c. 1500 – 1000 BCE; one view allows c. 1900 – 1200 BCE (Macdonell in 1900 put the hymns at 1300 – 1000 BCE) | Aufderheide 2020; Witzel 1997 (`wh-241`) |
| Old Indo-Aryan / Panini's grammar | c. 1750 – 250 BCE / c. 400 BCE | Kolipakam et al.; Deshpande (`wh-242`) |
| Erlitou culture / the site at its height / found | c. 1800 – 1530 BCE (main occupation c. 1750 – 1530, as in `cnh-062`) / c. 1750 – 1530 BCE / 1959 | Xie et al. 2020 (`wh-243`) |
| Xia dynasty, three reckonings | 2205 – 1767 BCE (later imperial annals) / from 1989 BCE (Bamboo Annals) / c. 2070 – 1600 BCE (chronology project) | Chavannes; Chen (`wh-244`) |
| Shang dynasty / at Anyang | c. 1600 – 1046 BCE (chronology project) / c. 1250 – 1046 BCE | Tang et al.; Zhang et al. (`wh-245`) |
| oracle bone script / found | c. 1250 – 1046 BCE / 1899; eclipses and radiocarbon date Wu Ding c. 1250 – 1192 / c. 1254 – 1197 BCE (the eclipse years are disputed) | Liu et al. 2021 (`wh-246`) |
| Yinxu occupied | c. 1250 – 1046 BCE (one study writes 1045) | Liu et al. (`wh-247`) |
| Chinese ritual bronzes | c. 1600 – 221 BCE (Shang and Zhou) | Liu et al. (`wh-248`) |
| Wu Ding's reign (Fu Hao) | c. 1250 – 1192 BCE | Major and Cook 2017; Liu et al. 2021 (`wh-249`) |
| Sanxingdui centre / pits / found | c. 1700 – 1000 BCE / c. 1200 – 1000 BCE (Pit 4 1260 – 924 in the excavators' paper; 1199 – 1017 was an early press figure) / 1929 | Yan et al. (`wh-250`) |
| Western Zhou / firm year-by-year dates | c. 1046 – 771 BCE (the project weighed 1046, 1044 and 1027 and chose 1046; many scholars prefer 1045; one 2023 study puts the campaign in 1046 and the victory in 1044) / from 841 BCE, the first year of the Gonghe regency | Zhang 2023 (`wh-251`) |
| Mandate of Heaven, earliest texts | c. 1046 – 771 BCE (Western Zhou bronzes and Documents chapters; the claim is rare on bronzes until late in the period) | Kosec; Leung 2019; Khayutina 2021 (`wh-252`) |
| Chinese characters: first attested / Qin standard / simplified | c. 1250 BCE / 221 BCE / 1956 (a first list of 1935 was withdrawn) | Ottaviano et al.; Han et al.; Wang et al.; Pae 2020 (`wh-253`) |
| silk: earliest trace (Jiahu) / first cloth / cocoons in Uzbekistan | c. 6500 BCE / c. 3500 – 3100 BCE (Qingtai) / 1940 – 1765 BCE | Gong et al. (8,500 years ago); Zhang and Yang 2024; Zhou et al. (`wh-254`) |
| jade in China: first worked (Xiaonanshan) / Xinglongwa / late Hongshan / Liangzhu | c. 7200 – 6600 / c. 6200 – 5400 / c. 3500 – 3000 / c. 3300 – 2300 BCE (as `cnh-049`) | Wang and Shi 2022; Barnes 2018; Zhang et al. 2021 (`wh-255`) |
| Bronze Age by region: Anatolia / Low Countries / Indus cities / China's first bronze vessels | c. 3300 – 1200 / c. 2200 – 800 / c. 2600 – 1900 / from c. 1600 BCE (Erlitou; c. 1700 in Wood and Liu 2025 is a passing figure) | Aşınmaz et al.; Merkel et al.; Green 2022; Zhang et al. 2019 (`wh-256`, `wh-243`, `wh-248`) |
| bronze: earliest known (Pločnik) / regular use in western Asia / widespread / Andean tin bronze | c. 4650 BCE / from c. 3000 BCE / by 1500 BCE / c. 600 – 1150 CE | Radivojević et al.; Williams et al. 2025; Powell et al.; Guédron et al. 2021 (`wh-257`) |
| Yamnaya culture / widest extent | c. 3300 – 2500 BCE / by 3000 BCE | Wilkin et al.; Lazaridis et al. 2025 (`wh-258`) |
| Indo-European: proposed origins / first written (Anatolian) / steppe spread | c. 9500 – 6000 years ago (the theories differ) / c. 2000 BCE / c. 3300 – 1500 BCE | Tassi et al.; Lazaridis et al. 2025 (`wh-259`) |
| horses: Botai / modern domestic line | c. 3500 – 3100 BCE / c. 2200 BCE | Anthony et al.; Librado et al. (`wh-260`) |
| chariot: earliest (Sintashta) / in China | c. 2000 – 1800 BCE / from c. 1200 BCE (late Shang) | Librado et al.; Anthony et al. (`wh-261`) |
| Minoan civilisation / first palaces / palaces fall | c. 3100 – 1050 BCE / c. 1900 BCE / c. 1490 – 1450 BCE (Rutter 1490 – 1470; Driessen 2021 and Manning 2022 mid-15th century) | Rutter; Driessen 2021 (`wh-262`) |
| Mycenaean shaft graves / collapse | c. 1650 – 1500 BCE / c. 1250 – 1050 BCE (`gr-056` ends c. 1100) | Rutter (`wh-263`) |
| Minoan eruption | c. 1610 – 1540 BCE (radiocarbon now, as on `gr-042` to `gr-045`; the first result was 1627 – 1600) against c. 1540 – 1500 BCE (archaeology) | Karátson et al.; Pearson et al. (`wh-264`) |
| Linear B in use / deciphered | c. 1400 – 1200 BCE (as `gr-074`) / 1952 | Palaima 2004; Mycenaean Epigraphy Group (`wh-265`) |
| Hittite kingdom / Hattush destroyed by Anitta / tablets found / language deciphered | c. 1650 – 1200 BCE / c. 1728 BCE; the city was emptied c. 1190 BCE / 1906 / 1915 | Manning et al.; Kloekhorst 2021; Diffey et al. 2026; Muhly (`wh-266`, `wh-267`) |
| Ugarit at its height / destroyed / found | c. 1600 – 1200 BCE / c. 1200 – 1175 BCE (as `gr-107`; 1192 – 1190 is one contested radiocarbon study of Tell Tweini) / 1928 | Knapp and Manning 2016; Buck 2018 (`wh-268`) |
| Proto-Sinaitic: Sinai texts / Wadi el-Hol / minority date | c. 1900 – 1800 / c. 1850 – 1700 / c. 1400 – 1300 BCE | Höflmayer et al.; Lam (`wh-269`) |
| Amarna letters written / found | c. 1365 – 1330 BCE / 1887 | Aissaoui; Scoville (`wh-270`) |
| Uluburun ship sank / found / excavated | c. 1320 BCE (± 15; others c. 1310 or 1300) / 1982 / 1984 – 1994 | Institute of Nautical Archaeology (`wh-271`) |
| tin: Assur caravans to Anatolia | c. 1950 – 1750 BCE (`wh-272` is `undatable`; prose only) | (`wh-272`) |
| Bell Beaker: spread / fades | c. 2750 – 2500 BCE / 2200 – 1800 BCE; Britain from c. 2450 | Olalde et al. 2018 and 2026 (replacement in Britain now 90 – 100%, source the Lower Rhine and Meuse) (`wh-273`) |
| Únětice culture (central Germany) | c. 2200 – 1550 BCE; Leubingen oak 1942 ± 10 BCE | Penske et al. (`wh-274`) |
| Nebra sky disc made / buried / found | c. 1800 – 1700 / c. 1600 BCE / 1999 (an Iron Age date proposed in 2020, rebutted) | Dieck et al. (`wh-275`) |
| Nordic Bronze Age / Period I | c. 1700 – 500 / c. 1700 – 1500 BCE; Trundholm sun chariot c. 1400 BCE | Díaz-Guardamino et al.; Frei et al. (`wh-276`) |
| Oxus civilisation: Gonur North / final phase | c. 2200 – 1950 / c. 1800 – 1500 BCE | Berger et al.; Guarino-Vignon et al. (`wh-277`) |
| Sea Peoples under Merneptah / battles claimed by Ramesses III | c. 1208 BCE (his 5th year on the usual count; reign c. 1213 – 1203) / 1177 BCE or 1188 BCE on a revised chronology | Knapp and Manning 2016, p. 117, Kaniewski et al. (`wh-278`) |
| Late Bronze Age collapse / Hittite drought | c. 1250 – 1150 BCE / c. 1198 – 1196 BCE | Knapp and Manning; Manning et al. (`wh-279`) |
| iron: oldest tested, meteoritic beads from Gerzeh, Egypt / smelted in Anatolia / main metal in the southern Levant | c. 3400 – 3100 BCE / a little after 2000 BCE (iron in use by 2100) / c. 1000 – 800 BCE | Erb-Satullo 2019; Mokrišová and Verčík; Yahalom-Mack and Eliyahu-Behar (`wh-280`) |
| Iron Age by region: southern Levant / early Aegean / England and Wales / southern Africa (Early Iron Age) | c. 1200 – 586 BCE (Jerusalem burnt 587 or 586) / c. 1050 – 700 BCE / c. 800 BCE – 50 CE / c. 200 – 900 CE; Denmark from the 7th century BCE (Rose and Meadows 2024) | Regev et al.; Mokrišová and Verčík; Cassidy et al.; Mathoho et al. (`wh-281`) |
| Neo-Assyrian Empire / Nineveh falls / Harran lost / last bid | c. 912 – 609 BCE / 612 / 610 / 609 BCE; eponym eclipse 15 June 763 BCE | Sinha et al.; Gadd 1923 (`wh-282`) |
| Nineveh capital | c. 705 – 612 BCE (first attack 614); holy city by c. 1800 BCE, but a ‘man of Nineveh’ is already named c. 2035 BCE | Luckenbill; Ur (`wh-283`) |
| Ashurbanipal's reign | 668 – 631 BCE (older works 626); civil war 652 – 648; no source for a birth year | Bach (RINAP 5); Zaia (`wh-284`) |
| Assyrian mass deportation / Judah | c. 883 – 612 BCE (13 cases under Ashurnasirpal II, 883 – 859; largest from Tiglath-pileser III, 745 – 727) / 701 BCE | Sazonov; Tsakanyan; Vaknin et al. (`wh-285`) |
| Neo-Babylonian Empire | 626 – 539 BCE | Novotny and Weiershäuser (`wh-286`) |
| Nebuchadnezzar II / Carchemish / Jerusalem burned | 605 – 562 BCE (604 counting the first full year) / 605 / 587 or 586 BCE; birth year unknown (c. 642, 634 and 630 are guesses) | Novotny and Weiershäuser 2024 (mid 587); Regev et al. (586); ABC 5 (`wh-287`) |
| Babylonian captivity: deportations / conventional end / Al-Yahudu tablets | 597 – 582 / 539 BCE / 572 – 477 BCE | Makuwa; Alstola (`wh-289`) |
| Israel and Judah / Samaria falls / Jerusalem falls | c. 950 – 586 BCE / 722 or 720 BCE / 587 or 586 BCE; Qarqar 853 BCE | Vishne et al.; Nissinen; Vaknin et al. (`wh-290`) |
| Hebrew Bible: composition / Ketef Hinnom amulets / in Greek | c. 800 – 160 BCE (scholars' reconstructions) / c. 600 BCE (most; one later) / by 132 BCE | Faigenbaum-Golovin et al.; Popović et al.; Waaler; Swete (`wh-291`) |
| Judaism: Elephantine temple destroyed / Second Temple destroyed | 410 BCE (Cowley's 411 is an old equation) / 70 CE (`wh-292` is `undatable`) | Barnea 2023; Cowley (`wh-292`) |
| Phoenicia takes shape / Tyre falls to Alexander | c. 1200 – 1150 BCE / 332 BCE | Clark; Marriner et al. 2007 (`wh-293`) |
| Phoenician alphabet fixed / Ahiram epitaph | c. 1000 BCE | Lam (`wh-294`) |
| Carthage founded | 814/813 BCE (Timaeus) against radiocarbon c. 895 – 795 BCE (disputed); oldest undisturbed layers first half of the 8th century BCE, perhaps late 9th; destroyed 146 BCE | van der Plicht et al.; Fantalkin et al. (`wh-295`) |
| Urartu / Sargon's eighth campaign | c. 840 – 640 BCE, end debated (some let it fade into the 6th century) / 714 BCE | Tarhan (Sarduri c. 840 – 830); Fishman, after Kroll et al. 2012 (violent end c. 640); 800 – 550 in Matthews et al. is Iranian Iron Age III, not Urartu (`wh-296`) |
| Lydia: Mermnad kings / Sardis taken | c. 680 – 547 BCE / 547 BCE (Nabonidus Chronicle, if read as Lydia) or 546 (Eusebius); c. 544 – 540 if the chronicle names Urartu | Greenewalt; Cahill (`wh-297`) |
| first coins (Lydia and Ionia) / China (Guanzhuang) / India (punch-marked) | c. 660 – 630 BCE (Artemision deposit before c. 640 – 620) / c. 640 – 550 / c. 600 – 400 BCE | Meadows; Zhao et al.; Upadhyay (`wh-298`) |
| Medes in Assyrian records / Nineveh falls / Astyages falls | c. 835 – 656 BCE (first met in Shalmaneser III's campaign of 835; some say 834 or 836) / 612 / 550 BCE | Farrokh et al. 2022; Radner; Gadd; Nabonidus Chronicle (`wh-299`) |
| Cyrus the Great: reign / Ecbatana / Babylon | c. 559 – 530 BCE (559 is counted back from Herodotus's 29 years) / 550 / 539 BCE | Waerzeggers; Nabonidus Chronicle (`wh-300`) |
| Achaemenid Empire | c. 550 – 330 BCE | Matthews and Fazeli Nashli (`wh-301`) |
| Persepolis founded / fortification tablets / treasury tablets / burned | c. 520 – 515 BCE / 509 – 493 / 492 – 457 / 330 BCE | Shahbazi; Matthews et al.; Dandamayev (`wh-302`) |
| Darius I's reign / Marathon | 522 – 486 BCE (dies between 17 November and 1 December 486) / 490 BCE | Lendering; Altaweel and Squitieri (`wh-303`) |
| Royal Road: travel-ration tablets | 509 – 493 BCE (Hallock gives 509 – 494) | Matthews and Fazeli Nashli; Hallock (`wh-304`) |
| Satraps' Revolt (Diodorus) / Parthia and Bactria break away | 362 – 361 BCE / around 250 BCE (`wh-305` is `undatable`; prose only) | Diodorus; Canali De Rossi (`wh-305`) |
| Zoroaster's date / Sasanian state religion / Parsis reach Gujarat | c. 1200 BCE (most) to the 7th – 6th century BCE, disputed / 224 – 651 CE / 785 – 936 CE (estimates from a legend) (`wh-306` is `undatable`) | López et al.; Hall (`wh-306`) |
| Behistun Inscription carved / copied | c. 520 – 518 BCE (`gr-386`: 521 – 519) / 1835 – 1847 | Schmitt (`wh-307`) |
| Xerxes I's reign / invasion of Greece | 486 – 465 BCE / 480 – 479 BCE | Iliakis (`wh-308`) |
| Aramaic: first inscriptions / Egyptian papyri / Neo-Aramaic | c. 900 – 800 BCE / c. 500 – 400 BCE / from c. 1200 CE | Aioanei et al.; Cowley; Endangered Language Alliance (`wh-309`) |
| fall of the Achaemenid Empire / Gaugamela / Darius III killed | 334 – 330 BCE / 1 October 331 BCE / 330 BCE | Lendering (`wh-310`) |
| Ancient Greece: Archaic / Classical / Hellenistic | c. 800 – 479 / 479 – 323 / 323 – 30 BCE (`docs/greece-chronology.md`: Classical from 480, Hellenistic to 31) | Rönnberg; Vlassopoulos on Hall; Gaukroger on Hornblower; Worthington on Shipley (`wh-311`) |
| polis, rise (one view) | c. 800 – 700 BCE | Vlassopoulos on Hall (`wh-312`) |
| Greek colonisation, main phase / Syracuse founded | c. 800 – 500 BCE / c. 733 BCE (both on Thucydides' count) | Delp; Evans (`wh-313`) |
| Homeric poems composed / West's Iliad / pre-eminent | c. 700 BCE / c. 680 – 640 BCE (one view) / by c. 500 BCE | Pisano; Ford; Holmberg (`wh-314`) |
| Greek alphabet adopted / oldest finds | c. 800 BCE (one case for the 11th century) / c. 750 – 700 BCE | Lang; Waal (`wh-315`) |
| Spartan state formed / dominant | c. 800 – 700 BCE / 404 – 371 BCE | Larson on Kõiv; Kulesza (`wh-316`) |
| Classical Athens: sacked / falls / period ends | 480 / 404 / 323 BCE | Lendering; National Archaeological Museum (`wh-317`) |
| Athenian democracy: Cleisthenes / Areopagus curbed / restored / abolished | 508/507 / 462/461 / 403 / 322 BCE | Rhodes; Attic Inscriptions Online (`wh-318`) |
| Greco-Persian Wars / invasions / Peace of Callias | 499 – 479 BCE / 490; 480 – 479 BCE / probably 449 BCE | Branscome; Jung (`wh-319`) |
| Battle of Marathon | 490 BCE (the day, mid-August or mid-September, a modern reckoning) | Rhodes (`wh-320`) |
| Battles of Thermopylae and Salamis | 480 BCE (the days modern reckonings: Thermopylae 12 – 14 August or mid-September; Salamis late September) | Lendering; Kulesza; Tuplin (`wh-321`, `wh-322`) |
| Delian League: founded / treasury to Athens / broke up | 478/477 BCE / 454 BCE (from the tribute lists) / 404 BCE | Lendering; Attic Inscriptions Online (`wh-323`) |
| Pericles: born / funeral speech / died | c. 495 BCE (another estimate 494) / 431 / 429 BCE | Lendering; Cromey (`wh-324`) |
| Parthenon: built / blown up | 447 – 432 BCE / 1687 CE | Acropolis Restoration Service; St Clair (`wh-325`) |
| Thespis (Parian Marble) / stone theatres | 540 – 520 BCE, year lost (534 an estimate, as on `gr-590`) / c. 350 – 300 BCE | the Suda; Poli Palladini; Xanthaki-Karamanou (`wh-326`) |
| Socrates: born / tried and died | c. 469 BCE (`gr-627`: c. 470) / 399 BCE | Nails and Monoson; Ambury (`wh-327`) |
| Plato: born / Academy / died | c. 428 BCE (424/423 on one biography) / after 387 BCE / 348/347 BCE | Brickhouse and Smith; Kraut (`wh-328`) |
| Aristotle: born / Lyceum / died | 384 / 335 / 322 BCE | Shields (`wh-329`) |
| Peloponnesian War / Sicily / Aegospotami | 431 – 404 BCE / 415 – 413 BCE / 405 BCE | Lendering; Hughes (`wh-330`) |
| Herodotus: born / still writing / died | c. 484 BCE (Gellius) / 430 BCE or later / before 413 BCE | Godley; Lendering (`wh-331`) |
| Philip II: born / reigned / Chaeronea / killed | c. 382 BCE / 359 – 336 BCE / 338 / 336 BCE | Lendering; Bury (`wh-332`) |
| Alexander the Great: born / king / died | 356 BCE / 336 – 323 BCE / June 323 BCE | Lendering (`wh-333`) |
| Hellenistic period / also dated | 323 – 30 BCE / 334 – 31 BCE (Green) | Kosmetatou; Bauschatz (`wh-334`) |
| Library of Alexandria: founded / Caesar's fire / palace quarter wrecked / Serapeum razed | c. 304 – 282 BCE (disputed) / 48 BCE / early 270s CE (272 or 273) / 391 CE | Berti and Costa (`wh-335`) |
| Ancient Rome: founded / emperors / west ends / east ends | 753 BCE (Varro's reckoning) / from 27 BCE / 476 CE (a convention) / 1453 CE | Lendering; Keegan; O'Donnell; Neville (`wh-336`) |
| Etruscan civilisation: emerges / Veii falls / last war with Rome | c. 1000 BCE (as `rm-022`) / 396 BCE (the ancient date) / last war with Rome ended 264 BCE; made Roman citizens in the early 1st century BCE | Posth et al.; Potts and Smith (`wh-337`) |
| founding of Rome: traditional / other ancient dates / one state / Palatine wall | 753 BCE (Varro) / 813 – 728 BCE (Timaeus to Cincius) / c. 700 – 600 BCE / c. 730 – 720 BCE (first dating), c. 775 – 750 BCE (the excavator's later dating) | Velleius; Dionysius; Forsythe; Walt (`wh-338`) |
| Roman Kingdom (traditional) / Dionysius's own count | 753 – 509 BCE / 751 – 507 BCE | Diodato et al.; Bailey on Flower; Dionysius (`wh-339`) |
| Roman Republic (traditional) / Caesar dictator | 509 – 27 BCE / first in 49 BCE, for life in 44 | Ravasini et al.; Bailey on Flower (`wh-340`) |
| Twelve Tables: drafted / ratified | 451 – 450 BCE / 449 BCE (by tradition) | Johnson, Coleman-Norton and Bourne (`wh-342`) |
| Conflict of the Orders (the tradition) / Licinian–Sextian law / last secession | 494 – 287 BCE / 367 BCE / 287 BCE | Koptev; Livy, *Periochae* (`wh-343`) |
| Punic Wars: all / first / second / third | 264 – 146 / 264 – 241 / 218 – 201 / 149 – 146 BCE | Ringbauer et al.; Drogula (`wh-345`) |
| Hannibal: born / invades Italy / exiled / died | c. 247 BCE / 218 / 195 / 183, 182 or 181 BCE (Nepos's sources disagree) | Mulligan; Berti and Vollrath; Burton (`wh-346`) |
| Battle of Cannae | 216 BCE (2 August by the Roman calendar, from Quintus Claudius) | Mulligan; Strauss (`wh-347`) |
| destruction of Carthage | spring 146 BCE (Third Punic War from 149) | Appian; Jacobs (`wh-348`) |
| Roman conquest of Greece / Isthmian proclamation / Corinth sacked / province of Achaea | 229 – 146 BCE / 196 BCE / 146 BCE / 27 BCE | Burton; Bloy; Palamidis (`wh-349`) |
| Gracchi: Tiberius tribune and killed / Gaius tribune / Gaius dies | 133 BCE / 123 BCE (re-elected for 122) / 121 BCE | Probst; Livy, *Periochae* (`wh-350`) |
| Marius's consulships / Sulla's march on Rome / Sulla dies | 107 – 86 BCE / 88 BCE / 78 BCE | Plutarch, *Marius* and *Sulla* (`wh-351`) |
| Third Servile War | 73 – 71 BCE | Plutarch, *Crassus* (`wh-352`) |
| Julius Caesar: born / consul / killed | c. 100 BCE (Mommsen 102) / 59 BCE / 15 March 44 BCE | Suetonius; Wickham; Lendering (`wh-353`, `wh-356`) |
| Gallic Wars / Alesia | 58 – 50 BCE / 52 BCE | Westall; Lendering (`wh-354`) |
| Caesar's civil war / Pharsalus / Thapsus | 49 – 45 BCE (the Rubicon 10/11 January 49 on one reckoning) / 48 BCE / 46 BCE | Lendering (`wh-355`) |
| Augustus: born / sole ruler / named Augustus / died | 23 September 63 BCE / 31 BCE / 16 January 27 BCE / 19 August 14 CE | Fagan; Lendering (`wh-357`) |
| Roman Empire: emperors / west ends / east ends | from 27 BCE / 476 CE (by convention) / 1453 CE | Lendering; Mathisen; Neville (`wh-358`) |
| Pax Romana (a convention) | 27 BCE – 180 CE (another reading c. 150 BCE – 235 CE) | Drake (`wh-359`) |
| Roman roads: the Appian Way begun | 312 BCE | Livy (`wh-360`) |
| aqueducts at Rome: first / last | 312 BCE (Aqua Appia) / 226 CE (Aqua Alexandrina) | Deming (`wh-361`) |
| Colosseum: begun / opened / last hunts | c. 70 CE / 80 CE / 523 CE | Podestà et al.; Platner and Ashby (`wh-362`) |
| Pompeii: first walls / Roman colony / buried | c. 600 – 500 BCE / 80 BCE / 79 CE (24 August in Pliny; an autumn date argued from a 2018 find; the park’s 2024 tests left August possible) | Anguissola; Lendering (`wh-365`) |
| Nero: born / emperor / died | 15 December 37 CE / 54 – 68 CE / 9 June 68 CE | Lendering (`wh-366`) |
| Trajan: born / emperor / died | 18 September 53 CE / 98 – 117 CE / August 117 CE (7 or 9 August) | Benario (`wh-367`) |
| Hadrian's Wall: begun / latest coins | c. 122 CE / 403 – 406 CE | Breeze (`wh-368`) |
| Marcus Aurelius: born / reigned / died | 26 April 121 CE / 161 – 180 CE / 17 March 180 CE | Benario (`wh-369`) |
| Crisis of the Third Century (a convention) / crisis proper / Plague of Cyprian / Valerian taken | 235 – 284 CE / 249 – 268 CE (de Blois) / c. 251 – 270 CE (as `rm-550`) / 260 CE (as `rm-555`) | Marussi et al.; Sancinito on de Blois; Zonneveld et al. (`wh-370`) |
| Diocletian: born / reigned / died | c. 243 – 245 CE / 284 – 305 CE / c. 311 – 313 CE | Bowman, CAH 12; Lendering (`wh-371`) |
| Constantine: born / reigned / died | c. 271 – 273 CE / 306 – 337 CE / 22 May 337 CE | Pohlsander (`wh-372`) |
| Christianity in the empire: Pilate's prefecture / Great Persecution / Nicene law / pagan cults banned | 26 – 36 CE / 303 – 313 / 380 / 391 – 392 CE | Lendering; DeVore (`wh-373`) |
| First Council of Nicaea opens | 20 May 325 CE | Pohlsander (`wh-374`) |
| fall of the Western Roman Empire | 476 CE (a convention; Nepos lived to 480) | Mathisen and Nathan; O'Donnell (`wh-375`) |
| mahajanapadas (one estimate) | c. 550 – 322 BCE (the source's 2500 – 2272 BP) | Kathayat et al. (`wh-376`) |
| Upanishads: older group / later group | c. 700 – 500 BCE / c. 300 – 100 BCE (Olivelle; Macdonell 1900: earliest by c. 600) | Black; Macdonell (`wh-377`) |
| Gautama Buddha: older dating / newer death | c. 563 – 483 BCE / c. 400 BCE (Gombrich c. 404; `in-097` also c. 400) | Rapson; Siderits (`wh-380`) |
| Buddhism emerges / Mahayana doctrines | c. 600 – 400 BCE / roughly the 1st century BCE | Velez; Siderits; Ronkin (`wh-381`) |
| Mahavira: traditional dates / scholars' death | 599 – 527 BCE / c. 468 BCE (`wh-382` is `undatable`) | Gorisse; Charpentier (`wh-382`) |
| Maurya Empire | c. 321 – 184 BCE (both ends reconstructed) | Hopkins; Rapson (`wh-383`) |
| Chandragupta Maurya: reign / meets Seleucus | c. 321 – 297 BCE / c. 305 – 303 BCE | Thomas; Jansari (`wh-384`) |
| Arthashastra: composed / expanded / rediscovered | c. 50 BCE – 125 CE / c. 175 – 300 CE (Olivelle) / 1905 | Davis on Olivelle; Fleet (`wh-385`) |
| Ashoka: born / reigned / Kalinga / died | c. 304 BCE / c. 268 – 232 BCE / c. 260 BCE / c. 232 BCE | Dhammika; Singh; Trautmann (`wh-386`) |
| Edicts of Ashoka: issued / deciphered / Maski find | c. 257 – 242 BCE (Dhammika; 259 in the older reckoning of Thomas) / 1837 / 1915 | Thomas; Prinsep (`wh-387`) |
| Buddhism reaches Sri Lanka / China / Korea / Japan | c. 246 BCE / by c. 65 CE / 372 CE / 538 or 552 CE | Barnett; Hill; Muller (`wh-388`) |
| Indo-Greek kingdoms / Menander | c. 200 BCE – c. 10 CE / c. 165 – 130 BCE (`gr-785`: c. 155 – 130) | Rapson; Bopearachchi (`wh-390`) |
| Kushan Empire: Kujula Kadphises / Kanishka's year one / Bactria lost to the Sasanians | 1st century CE (dated texts c. 76 – 90 in Cribb) / 127 CE (most; 78 CE also held) / from c. 230 CE, the Kushan line in the south into the 4th century | Cribb 2018; Rienjang and Stewart (`wh-391`) |
| Gandharan (Greco-Buddhist) art | c. 50 – 500 CE | Rienjang and Stewart (`wh-392`) |
| Gupta Empire / Gupta era begins | c. 320 – 550 CE / 319 – 320 CE | Smith; Fleet (`wh-393`) |
| Hindu–Arabic numerals: full system / Gwalior zero / Liber Abaci | c. 550 CE / 876 CE / 1202 | Plofker et al.; Casselman; Smith and Karpinski (`wh-394`) |
| Classical Sanskrit court poetry (older histories) / Kalidasa / named in an inscription / *Shakuntala* in English | c. 200 BCE – 1100 CE / probably early 5th century CE / 634 CE / 1789 | Macdonell; Ollett 2017; Ryder (`wh-395`) |
| Eastern Zhou / its halves divided / remnant annexed | 770 – 256 BCE / 481, 475, 453 or 403 BCE / 249 BCE | Wu et al.; Chavannes; Miller et al.; Pines; Hirth (`wh-396`) |
| Spring and Autumn period / the Annals | c. 770 – 476 BCE (also dated to 475, as discussed on `wh-397`) / 722 – 481 BCE | Asia for Educators; Chavannes (`wh-397`) |
| Warring States period / other starts | c. 475 – 221 BCE / 453 or 403 BCE (`cnh-163`: 480, 403 or 376) | Asia for Educators; Pines (`wh-398`) |
| Confucius: born / died | 551 (Sima Qian) or 552 BCE (the commentaries) / 479 BCE | Kononchuk; Sima Qian (`wh-399`) |
| Taoism: Guodian slips / *daojia* coined (Sima Tan died) / Celestial Masters (traditional) | c. 300 BCE / 110 BCE / 142 CE (`wh-401` is `undatable`) | Chan; Littlejohn; Pregadio (`wh-401`) |
| Legalism: Shang Yang in office / Han Fei died / Sima Tan died | 359 – 338 BCE (`cnh-169`: from 356) / 233 BCE / 110 BCE (`wh-402` is `undatable`) | Pines; Duyvendak (`wh-402`) |
| The Art of War: made / Yinqueshan tombs / slips found / first French version | c. 475 – 221 BCE / c. 140 – 118 BCE / 1972 / 1772 | Mair; Theobald (`wh-403`) |
| Qin Shi Huang: born / King of Qin / First Emperor / died | 259 / 247 / 221 / 210 BCE | Sima Qian (Chavannes) (`wh-404`) |
| Qin dynasty / lordship (tradition) / revolts began | 221 – 206 BCE (surrender late in 207 by the Western calendar, as `cnh-191`) / 770 BCE / 209 BCE | Pines; Chavannes; Bevan et al. (`wh-405`) |
| Terracotta Army / mausoleum begun / found | c. 221 – 206 BCE (the emperor died in 210) / 247 or 246 BCE / 1974 | Sun 2009; Quinn et al.; Ma et al.; Yang 2025 (`wh-406`) |
| Great Wall: early walls (a Qi stretch of before 771 BCE was announced in 2025, not yet fully published) / Qin river wall / Ming building / 2012 survey | c. 475 – 221 BCE / 214 BCE / 1465 – 1620 CE / 21,196 km | Li et al.; Chavannes; Yang et al.; Xinhua (`wh-407`) |
| Han dynasty: Western / Xin / Eastern / Emperor Wu | 206 BCE – 9 CE / 9 – 23 CE / 25 – 220 CE / 141 – 87 BCE (140 or 86 also given) | Asia for Educators; van Ess; Alfani et al. (`wh-408`) |
| Silk Road: name in German print / defined more closely / Zhang Qian returned / regular caravans / Xuanquanzhi relay station (`wh-409` is `undatable`) | by 1838 / 1877 / 126 BCE / from c. 115 BCE / 111 BCE – 109 CE | Mertens; Waugh; Hirth; Major and Cook; Yeh et al. (`wh-409`) |
| Scholar-officials: Classics academicians / examinations began under the Sui / opened to most literate men / ended | 136 BCE / 581 – 618 CE / 622 or c. 650 CE / 1905 | Major and Cook; Theobald; Wen et al. 2024; Wang and Yang 2025 (`wh-410`) |
| Sima Qian: born / castrated / letter to Ren An / died | 145 or 135 BCE / c. 98 BCE / 91 BCE, authorship debated / unknown, often given as c. 86 BCE | Major and Cook; Fuehrer; Yang; Utah (`wh-411`) |
| Papermaking: earliest finds / Cai Lun's report | c. 200 – 100 BCE, in early Western Han tombs (whether true paper is disputed) / 105 CE | Ma et al. 2025; Major and Cook; Hamburg CSMC; *Hou Han shu* via Carter (`wh-412`) |
| Fall of the Han: Yellow Turbans / Dong Zhuo takes the capital / abdication | 184 / 189 / 220 CE | de Crespigny; Theobald (`wh-413`) |
| Three Kingdoms: span / Wu's emperor / Shu fell / Wei ended | 220 – 280 CE / 229 / 263 / 266 CE (Theobald ends Wei in 265) | de Crespigny; Theobald (`wh-414`) |
| Buddhism in China: first evidence / An Shigao / Yungang / persecution | by 65 CE / c. 148 – 170 CE / 460 – 524 CE / 845 CE | Theobald; Zacchetti (`wh-415`) |
| Kush: Napatan / Meroitic / 25th Dynasty | from c. 900 – 700 to c. 300 BCE (one study counts from c. 1070) / c. 300 BCE – 350 CE / c. 747 – 656 BCE | Kuckertz 2021; Pope 2020; Peeters et al.; Kendall (`wh-416`) |
| Meroë: settled / capital / Roman war | c. 800 – 600 BCE / by c. 300 BCE, perhaps from c. 590 BCE, to the end of the kingdom c. 350 CE / c. 25 BCE | Humphris and Scheibner; Carey et al.; Kendall (`wh-417`) |
| Aksum: Aksumite phases / coinage / Ezana converts | c. 80 BCE – 825 CE (radiocarbon sequence) / c. 270 CE / c. 340 CE | Harrower et al. 2019; Phillipson (`wh-418`) |
| Nok culture: span / figures made / iron smelting / first found | c. 1500 – 1 BCE / c. 900 – 400 BCE / from c. 750 – 550 BCE / 1928 | Champion et al. 2023; Breunig (`wh-419`) |
| Bantu expansion: began / forest crossing (one model) / forest widely settled | c. 6,000 – 4,000 / c. 4,400 / c. 2,700 years ago | Fortes-Lima et al.; Koile et al.; Seidensticker et al. (`wh-420`) |
| Garamantes: phase frame / Balbus's campaign / Maternus | c. 1000 BCE – 700 CE (Fezzan Project) / c. 20 BCE / c. 88 – 92 CE | Mattingly et al. (`wh-421`) |
| Trade with Punt (first mention in Sahure's annal to Ramesses III) | c. 2500 – 1170 BCE | Dominy et al.; Breasted (`wh-422`; `wh-423` is `undatable`) |
| Olmec era / San Lorenzo peak / La Venta | c. 1500 – 400 BCE (one source 1500 – 600) / c. 1400 – 1000 BCE (lidar surveys end it by c. 1150) / c. 900 – 400 BCE (or from c. 800) | Stark and Stoner; Blomster and Salazar; Šprajc et al. (`wh-424`; `wh-425` is `undatable`) |
| Ballgame: earliest court (Paso de la Amada) / rubber balls (El Manatí) / highland court (Etlatongo) | c. 1650 / c. 1600 / 1443 – 1305 BCE | Urbanus; Pérez et al.; Blomster and Salazar (`wh-426`) |
| Monte Albán: founded / height / power breaks up / largely abandoned | c. 500 BCE / 450 – 600 CE / after 700 / c. 800 CE | Nicholas and Feinman; Rojas and Beccan Dávila; Joyce 2025 (`wh-427`) |
| Maya: Aguada Fénix platform / first cities / Classic / Terminal Classic / southern decline / Postclassic / last kingdom falls | c. 1050 – 700 BCE / c. 700 BCE – 250 CE / c. 250 – 900 CE (some models run it to 1000) / 800 – 1000 CE / c. 750 – 1000 CE / 1000 – 1500 CE / 1697 | Inomata et al.; McCool et al.; Martin; Sánchez-Morales et al. (`wh-428`) |
| Maya script: first attested (San Bartolo) / Classic texts | c. 300 – 200 BCE / c. 250 – 900 CE | Stuart et al.; Jobbová et al. (`wh-429`) |
| Long Count: earliest dates (Chiapa de Corzo, partly restored; Tres Zapotes, complete) / first zero sign in one (Uaxactun) / day zero (GMT, 584,283 or 584,285) | 36 BCE; 32 BCE / 357 CE / 11 – 13 August 3114 BCE | Kennett et al.; Kettunen and Helmke; Stuart et al. (`wh-430`) |
| Teotihuacan: rapid growth / apogee / collapse | c. 100 CE / c. 250 – 550 CE / c. 550 CE (c. 400 – 500 CE by magnetic dates of 2025) | Froese et al.; Sugiyama et al.; Manzanilla; Arreola Romero et al. (`wh-431`) |
| Chavín culture: period / temple in ruins / Gallery 3 / wide spread of the style | c. 1200 – 400 BCE (Burger: settlement from c. 950) / c. 500 BCE / c. 800 – 350 BCE / c. 900 – 400 BCE | Rick et al. 2025; Kembel; Burger; Contreras 2024 (`wh-432`) |
| Nasca period / two Palpa sites / Paracas lines | c. 100 BCE – 650 CE / c. 400 – 650 CE / from c. 500 BCE | Sakai et al.; Rink and Bartoll; Reindel et al. (`wh-433`) |
| Moche: used here / earlier radiocarbon / older books / excavators at Pañamarca | c. 400 – 850 CE (start late 4th to early 6th century) / c. 200 – 900 CE / c. 100 – 800 CE / c. 350 – 850 CE | Koons et al. 2024; Koons and Alex; Dumbarton Oaks; Lobell (`wh-434`) |
| Norte Chico (Late Archaic) / earliest Caral | c. 3000 – 1800 BCE / 2627 BCE | Haas, Creamer and Ruiz; Field Museum (`wh-435`) |
| Byzantine Empire: often dated / capital lost | 11 May 330 – 29 May 1453 CE (395 and the 280s also given) / 12 April 1204 – 25 July 1261 CE (the days as on `wh-437` and `wh-451`; the recapture by Alexios Strategopoulos's force, 2026-11-15 on request) | Kaldellis via Neville; Pohlsander; Woods (`wh-436`) |
| Constantinople: inaugurated / land walls / Latin rule / Ottoman assault | 11 May 330 CE / by 413 CE / 1204 – 1261 CE / 29 May 1453 CE | Berger; Van Millingen (`wh-437`) |
| Byzantion founded (traditional) | later 7th century BCE — Eusebius 660/59, Jerome 659/58 or 657/56, John Lydus 628/25 BCE; written as a CENTURY on purpose, so the row does not become `wh-437`'s sort year (the card sorts by 330, the city's founding) | Lozanova-Stantcheva (`wh-437`) |
| Justinian I: born / reigned / Vandal War / Gothic War | c. 482 CE / 527 – 565 CE / 533 – 534 CE / 535 – 552 CE | Main; Ristov et al.; the war years from Evans, whose page no longer opens (Dec 2026) (`wh-438`) |
| Corpus Juris Civilis: compiled / Code (revised) / Digest and Institutes / printed whole under one title | 528 – 534 CE / 529 CE (534) / 533 CE / 1583 | Atzeri; Weber; Hanstein (`wh-439`) |
| Hagia Sophia: built / dome fell / reconsecrated / mosque | 532 – 537 CE / 7 May 558 CE / 24 December 562 CE / 1453 CE | Mango (Agathias, Theophanes); ASCE; Tarhan et al. (`wh-440`) |
| Theodora: born / married (521 – 522, 523 and 525 are all given) / empress / died | c. 495 CE, one estimate / c. 521 – 525 CE / 527 – 548 CE / 548 CE | Holum; Harvey; Urbaniec (`wh-441`) |
| Plague of Justinian: first outbreak / Constantinople / First Pandemic / DNA confirmed | 541 – 544 CE / 542 CE / 541 – 750 CE / 2013 | Keller et al.; Harbeck et al. (`wh-442`; some papers end the first wave in 543) |
| Greek fire: first use (Theophanes's Kallinikos entry; long siege doubted) / second siege / gone by | c. 672 – 678 CE / 717 – 718 CE / 1204 CE | Theophanes; Haldon; Theotokis (`wh-443`) |
| Byzantine Iconoclasm: first phase / Hieria / second phase / images restored | c. 730 – 787 CE (726 doubted) / 754 CE / 815 – 843 CE / 843 CE | Barber; McMichael (`wh-444`) |
| East–West Schism: Photian rift / legates' bull / failed unions / bans lifted | 858 – 880 CE / 16 July 1054 CE / 1274 and 1439 CE / 7 December 1965 | Carcione; Whalen; Holy See (`wh-445`; `wh-446` is `undatable`) |
| Cyril and Methodius: mission begins / Cyril died / Methodius died | 863 CE / 14 February 869 CE / 6 April 885 CE | Dostal; Slavorum apostoli (`wh-447`) |
| Kievan Rus': Kyiv the seat / baptism / Yaroslav ruled / Mongol sack | c. 880 CE / 988 or 989 CE / 1036 – 1054 CE / 1240 CE | Zhdan; Obolensky; Hillerdal (`wh-448`) |
| First Bulgarian Empire: founded / Boris baptised / Symeon reigned / ends | 681 CE / 864 – 865 CE / 893 – 927 CE / 1018 CE | Antonov; Bury; Marinow (`wh-449`) |
| Battle of Manzikert | 26 August 1071 CE | Shliakhtin; Theotokis (`wh-450`) |
| Sack of Constantinople: first entered / stormed / Latin Empire | July 1203 / 12 – 13 April 1204 / 1204 – 1261 CE | Villehardouin; Harris; Barabanov (`wh-451`) |
| Fall of Constantinople: siege began / city taken | early April (4 or 5) 1453 / 29 May 1453 CE | Sphrantzes; Barbaro (`wh-452`) |
| Christianisation of Armenia: conversion (tradition 301; Toumanoff and most 314; Hakobyan 2026 has the king in 311) / alphabet | c. 301 – 314 CE / c. 405 CE | Thomson; Toumanoff; Garsoïan; Hakobyan (`wh-453`) |
| Kingdom of Georgia: united / at its height / divided / eastern kingdom annexed | 1008 / 1089 – 1213 / 1490 / 1801 CE | Toumanoff; Rayfield; Morkva (`wh-454`) |
| Ethiopian Orthodox Church: king converts / own patriarch | c. 340 CE / 1959 | Phillipson; Butts; Erlich (`wh-455`) |
| Pre-Islamic Arabia: Saba attested / Nabataea annexed / Himyar leads / Islam begins | c. 800 BCE – 275 CE / 106 CE / c. 350 – 570 CE / c. 610 CE (Abraha's campaign of 552 in the background only) | Schiettecatte; Lendering; Robin; Conrad (`wh-456`) |
| Muhammad: lived (birth by later reckoning) / revelation begins / Hijra | c. 570 – 632 CE / from c. 610 CE / 622 CE | Watt; Lindstedt; Donner (`wh-457`) |
| Hijra: journey / era begins / calendar introduced (usually AH 16; also 17 or 18) | June or September 622 CE / 16 July 622 CE / c. 637 CE | Watt; Utrecht University calendar page; Donner (`wh-458`) |
| Quran: revealed (tradition) / standard text (Uthman) | c. 610 – 632 CE / c. 650 CE | Wheeler; van Putten; Albayrak (`wh-459`) |
| Islam: revelations / early conquests / followers counted | c. 610 – 632 CE / 632 – 751 CE / 2020 (the Sunni and Shia shares are a 2009 estimate) | Watt; Demichelis; Hackett et al. (Pew, 2025) (`wh-460`) |
| Rashidun Caliphate: span / Uthman | 632 – 661 CE / 644 – 656 CE | Dale; Hawting (`wh-462`) |
| Early Muslim conquests: counted / Yarmuk / Egypt / last Sasanian king killed | 632 – 711 CE / 636 CE / 639 – 642 CE / 651 CE | Cory; Rouighi; Bruning; Rezakhani (`wh-463`) |
| Sunni–Shia split: succession / Ali caliph / Karbala | 632 CE / 656 – 661 CE / 680 CE | Amir-Moezzi; Cory; Ayoub (`wh-464`) |
| Umayyad Caliphate / Abd al-Malik / coin reform | 661 – 750 CE (one book counts from 644) / 685 – 705 CE / 696 – 697 CE | Marsham 2022; Omar; Zając 2025 (`wh-465`) |
| Damascus: first named / Roman / Umayyad capital / Great Mosque | c. 1500 – 1400 BCE / 64 BCE / 661 – 750 CE (the last caliph, from 744, lived at Harran) / 706 – 715 CE (705 is al-Walid's accession) | Lendering; Hitti; Le Strange; Fiorentino et al. 2021 (`wh-466`) |
| Battle of Tours | October 732 CE (25 October best supported, 10 October also given; one source 733) | Watson; Brill; Palmer (`wh-467`) |
| al-Andalus: conquest / emirate / caliphate / Granada falls | 711 / 756 / 929 – 1031 CE / 2 January 1492 | Al-Tamimi (Chronicle of 754); Calvo Capilla; Oteo-Garcia et al. 2025; Drayson (`wh-468`) |
| Abbasid Caliphate / Samarra the seat / Cairo line | 750 – 1258 CE / 836 – 892 CE / 1261 – 1517 (Seljuk hold over the caliphs ended in 1157) | Marín-Guzmán; Brown; Berriah (`wh-469`) |
| Baghdad: founded / Mongol sack / Ottoman capture | 762 CE / 1258 CE / 1534 CE | Le Strange; Petersen; Neggaz (`wh-470`; `wh-461` and `wh-466` are `undatable`) |
| Islamic Golden Age: usual span | c. 750 – 1258 CE (a modern label; some use it for the 8th to 11th centuries only) | Qidwai; Brentjes 2022 (`wh-472`; `wh-471` is `undatable`) |
| al-Khwarizmi lived / at Baghdad under al-Maʾmūn | c. 780 – 850 CE (both estimates) / 813 – 833 CE | Toomer; MacTutor (`wh-473`) |
| Avicenna: born / died | c. 970 – 980 / 1037 CE (the year the Canon was finished is not recorded: before he left Hamadan, about 1024) | Gutas; Savage-Smith (`wh-474`) |
| Islamic medicine: began / first hospital in Cairo / Mansuri finished | from c. 750 / 872 / 1284 CE | Savage-Smith; Browne (`wh-475`; `wh-476` is `undatable`) |
| Great Mosque of Córdoba: begun / mihrab wing / became a church / cathedral built | 785 or 786 CE / 961 – 971 CE / 1236 / 1523 – 1607 CE | González-Gutiérrez; Utrero Agudo; Arnold; Gámiz-Gordo et al. 2021 (`wh-477`) |
| Fatimid Caliphate: founded / Egypt conquered / moved to Cairo / ended | 909 (proclaimed 910) / 969 / 973 / 1171 CE | Ashmolean; Ashtor (`wh-478`) |
| al-Azhar: built / school / revived / reformed | 970 – 972 CE (972 on the Ashmolean's reckoning) / 988 CE / 1266 CE / 1961 | Qantara; Eccel and Reid (`wh-479`; `wh-480` is `undatable`) |
| Ibn Battuta: born / travelled / Rihla finished / died | 25 February 1304 / 1325 – 1354 / December 1355 / 1368 or 1369 CE | Gibb; Dunn; Tresso (`wh-481`) |
| Ibn Khaldun: born / Muqaddima draft / met Timur / died | 1332 / 1377 / 1401 / 1406 CE | Irwin; Alatas; Mahdi (`wh-482`) |
| Seljuk Empire: Dandanqan / Baghdad / Malik-Shah / end in the east / end in the west | 1040 / December 1055 / 1072 – 1092 / 1157 / 1194 CE | Brett; Humphreys; Bosworth; Mecit 2009 (`wh-483`) |
| Saladin: lived / vizier / Hattin / Jerusalem | 1137 or 1138 – 1193 / 1169 / 4 July 1187 / 2 October 1187 CE | Humphreys; Brett; Ibn Shaddad (`wh-484`) |
| Mamluk Sultanate / Bahri / Burji | 1250 – 1517 / 1250 – 1382 / 1382 – 1517 CE | Lane-Poole; Troadec; Pradines (`wh-485`) |
| Middle Ages: convention / Charlemagne crowned / Black Death / a usual end | c. 500 – 1500 CE / 800 / 1347 – 1352 / 1453 CE (the name in Cellarius, 1688) | Library of Congress; Max Planck Society 2022; Shank and Lindberg (`wh-486`) |
| Migration Period: usual span / Danube crossed / Vandals landed in Africa / Lombards enter Italy | c. 375 – 568 / 376 / 429 / 568 CE | López Quiroga; Teeter; Kasperski (`wh-487`) |
| Ostrogoths and Visigoths: Danube / Rome sacked / Ostrogothic Italy / Visigothic Spain | 376 / 24 August 410 / 493 – 552 (entered 489, Theoderic died 526) / 507 – 711 CE | Ammianus; Heydemann 2016; Cecconi (`wh-488`) |
| Clovis I: lived / reigned / Syagrius beaten / Vouillé | c. 466 – 511 / 481 – 511 / 486 / 507 CE (baptism disputed: 496 by tradition, 508 a strong rival, proposals from 495 to 509) | Gregory; Mathisen and Shanzer 2012; Hen (`wh-489`) |
| Anglo-Saxon England: traditional span / mission to Kent / Bede's last year / York taken | c. 449 – 1066 / 597 / 731 / 927 CE | Naismith; Bede; Max Planck Society 2022; University of Cambridge 2025 (`wh-490`) |
| Sutton Hoo: latest coins / Rædwald died / excavated | c. 610 – 635 CE (richest graves c. 590 – 650) / 624 or 625 CE / 1939 | Grierson; Sutton Hoo Society; Carver (`wh-491`) |
| Christian monasticism: Antony in the desert / Pachomius / Cluny / Cistercians | c. 285 – 356 / c. 292 – 346 / 910 / from 1098 CE | Robertson; Gould; Cluny charter; Newman 2021 (`wh-492`) |
| Rule of Saint Benedict: written / set as the standard by the councils of Aachen (not fully carried out) | c. 530 CE or later that century / 816 – 819 CE | Feiss 2019; Dunn 2026; Kramer 2019 (`wh-493`) |
| Papacy: Papal States / at Avignon / Western Schism / Leo XIV elected | 756 – 1870 / 1309 – 1377 / 1378 – 1417 / 2025 CE | Noble 2025; Beattie 2025; Vatican pages (`wh-494`, still `undatable`) |
| Charlemagne: reigned / Saxon wars / took Lombardy / crowned emperor | 768 – 814 / 772 – 804 / 774 / 800 CE (born 742 or 748) | Einhard; Royal Frankish Annals (`wh-495`) |
| Carolingian Renaissance: flourished / schools decree / Alcuin at Tours | c. 780 – 900 / 789 / 796 – 804 CE | Ganz; Carlson; Admonitio generalis (`wh-496`) |
| Holy Roman Empire: Charles crowned / Otto crowned / Golden Bull / Westphalia / dissolved | 800 / 2 February 962 / 1356 / 1648 / 6 August 1806 CE | Koslofsky; Sulovsky; Lück (`wh-497`) |
| Vikings: Viking Age / also dated / Iceland / L'Anse aux Meadows | 793 – 1066 CE / c. 750 – 1050 CE / from the 870s / 1021 CE | Jackson et al. 2018; Speidel et al. 2025; Schmid et al.; Kuitems et al. 2022 (`wh-498`) |
| Lindisfarne: founded / raid / monks left | 635 / 793 (Chronicle's 8 January is a miscount; Simeon's History of the Church of Durham has 7 June, modern accounts 8 June) / 875 CE | Anglo-Saxon Chronicle; Simeon; Story, English Heritage (`wh-499`) |
| Alfred the Great: born (Chronicle / Asser) / reigned / Edington / died | 848 / 849 / 871 – 899 / 878 / 26 October 899 CE | Anglo-Saxon Chronicle; Asser (`wh-500`) |
| Vinland: sagas date it / wood felled / first recorded / bishop's voyage | c. 1000 / 1021 / c. 1075 / 1121 CE | Wallace; Kuitems et al.; Olson (`wh-501`; `wh-502` and `wh-503` are `undatable`) |
| Norman Conquest: Hastings / crowned / risings crushed | 14 October 1066 / 25 December 1066 / 1067 – 1071 CE (landed 28 or 29 September 1066) | *Anglo-Saxon Chronicle*; Coad; Bayeux Museum (`wh-504`) |
| Domesday Book: ordered / surveyed | Christmas 1085 / 1086 CE | The National Archives (`wh-505`) |
| Crusades: usual span / Jerusalem taken / lost / Acre | 1095 – 1291 CE / 15 July 1099 / 2 October 1187 / 1291 CE | Encyclopedia of Religion; Barber (`wh-506`) |
| First Crusade: council of Clermont / call / Antioch / Jerusalem | 18 – 28 November 1095 / 27 November 1095 / 3 June 1098 / 15 July 1099 CE | Krey; Throop; Smith (`wh-507`) |
| Knights Templar: founded / Rule / arrests / suppressed | c. 1118 – 1120 / January 1129 / 13 October 1307 / 22 March 1312 CE | William of Tyre (1118), Barber (1119), Burgtorf (1120) (`wh-508`) |
| Castle: origins / into England / stone keeps / concentric | c. 800 – 1000 / 1066 / c. 1100 – 1200 / c. 1200 – 1300 CE | MacLean; English Heritage (`wh-509`) |
| Gothic architecture: Saint-Denis choir / Canterbury fire / Beauvais collapse | 11 June 1144 / 1174 / 1284 CE | Basilica of St Denis; Gervase; Rodríguez Elizalde (`wh-510`) |
| medieval university: Bologna by custom / Paris statutes / Gregory IX | 1088 / 1215 / 13 April 1231 CE | University of Bologna; Courçon; Gregory IX (`wh-511`) |
| Thomas Aquinas: born / Summa / died / canonised | c. 1224 – 1225 / c. 1265 – 1273 / 7 March 1274 / 18 July 1323 CE | Torrell (Marquette); Pasnau (`wh-512`) |
| Magna Carta: sealed / annulled / confirmed | 15 June 1215 / 24 August 1215 / 1297 CE | Phillips; British Library (`wh-513`; `wh-514` is `undatable`) |
| Hanseatic League: general diets from / Stralsund / last diet | 1356, 1358 or 1379 (disputed) / 1370 / 1669 CE | Jahnke 2013; Union of Cities THE HANSA; Ewert and Selzer (`wh-515`) |
| Black Death: pandemic / Chüy tombstones / toll | 1346 – 1353 / 1338 – 1339 CE / c. 30 – 60% of people, disputed | Spyrou et al.; Klunk et al.; Izdebski et al. (`wh-516`) |
| peasant revolt: Jacquerie / English rising / Catalan war / German war | 28 May 1358 / June 1381 / 1462 – 1486 / 1525 CE | Firnhaber-Baker; People of 1381; Freedman; Roper (`wh-517`) |
| Hundred Years' War: usual dating / Brétigny / Troyes | 1337 – 1453 / 1360 / 1420 CE | Runyan; IHR (`wh-518`) |
| Joan of Arc: lived / Orléans / captured / annulled | c. 1412 – 30 May 1431 / 8 May 1429 / 23 May 1430 / 7 July 1456 CE (the 14 July 1430 summons was not the handover) | Murray; Barrett (`wh-519`) |
| Reconquista: conquest / Covadonga (traditional) / Toledo / Las Navas / Granada / Moriscos expelled | 711 / 718 or 722 / 1085 / 16 July 1212 / 2 January 1492 / 1609–1614 CE | García Sanjuán; Chalmeta; Bernabé-Pons (`wh-520`) |
| Sui dynasty: ruled / reunified / Daxing / Goguryeo wars | 581 – 618 / 589 / 582 – 583 / 612 – 614 CE | Theobald; Xiong (`wh-521`) |
| Grand Canal: Sui works / oldest section / Yuan works / World Heritage | 587 – 610 CE / 486 BCE / 1276 – 1293 CE / 2014 | Theobald; Huang; Tang; Dong (`wh-522`) |
| Tang dynasty: ruled / Zhou interregnum / revolt / dated print | 618 – 907 / 690 – 705 / 755 / 868 CE | Theobald; Linda Hall Library (`wh-523`) |
| Chang'an: Daxing / capital / rebels / Tibetan sack / Huang Chao / wards | 582 / 583 – 904 / 756 / 763 / 881 – 883 CE / about 110 wards | Xiong; Hsueh; Theobald; Kempf et al. (`wh-524`) |
| imperial examination: took shape / often dated / self-nomination / Ming form / abolished | 581 – 618 CE / 605 / 622 / 1384 / 2 September 1905 | Wang and Yang; Bai and Jia; Theobald (`wh-525`) |
| woodblock printing: Japanese prayers / dated book / classics cut | 764 – 770 / 868 / 932 – 953 CE | Kornicki; Wolfson-Ford (`wh-526`) |
| An Lushan Rebellion: fought / began / Chang'an lost / retaken | 755 – 763 / December 755 / 756 / 757 CE | Larson; Theobald; Deng (`wh-527`) |
| Song dynasty: ruled / Northern Song / Kaifeng fell / Southern Song / Hangzhou taken | 960 – 1279 / 960 – 1127 / winter of 1126 – 1127 / 1127 – 1279 / 1276 CE | Lorge; Theobald (`wh-528`) |
| paper money: private notes / state office / huizi / Yuan notes issued / sole legal money / Stockholm | 990s / 1023 – 1024 / 1161 / 1260 / 1271 / 1661 CE | von Glahn 2026 (1024); Theobald; Guan, Palma and Wu; Riksbank (`wh-529`) |
| gunpowder: earliest warning / recipes / fire lance / iron bombs / oldest dated gun | c. 800 – 900 / 1044 / 1132 / 1231 / 1298 CE | Lorge; Andrade (`wh-530`) |
| Compass: needle in a grave-siting manual (Yang Weide) / iron fish (Wujing zongyao) / Shen Kuo’s needle / at sea (Zhu Yu) / Neckam | 1041 / 1044 / c. 1088 / 1119 / c. 1187 CE | IEEE; Schmidl 1996–97; Price 1959 (`wh-531`) |
| movable type: Bi Sheng / Zhou Bida / Wang Zhen / Gutenberg Bible | 1041 – 1048 / 1193 / c. 1297 / c. 1455 | Cheng 2023; Asia for Educators; BnF (`wh-532`) |
| Neo-Confucianism: masters lived / ban / Zhu Xi in the temple / exam text | 1017 – 1200 / 1196 – 1202 / 1241 / 1313 – 1905 | Berthrong; De Weerdt et al.; Tillman (`wh-533`) |
| Porcelain: proto-porcelain / Eastern Han celadon / blue-and-white / Arita / Dresden and Meissen | by c. 1600 BCE / 25 – 220 CE / from about 1300 / 1610s / 1708 – 1710 CE | Li et al. 2015; Chen and Yang 2026; Warwick; Japan Tourism Agency; Heimann 2025; SFO Museum (`wh-534`) |
| Yuan dynasty: north China conquered / proclaimed / all China / count / fell | 1211 – 1234 / 1271 / 1279 / 1290 / 1368 | Frank 2025; Theobald; Yuan shi 58 (`wh-535`) |
| Marco Polo: born / in Asia / book dictated / will | c. 1254 / c. 1271 – 1295 / 1298 / 9 January 1324 (dead by June 1325) | Yule; Andreose; Barker (`wh-536`) |
| Mongol invasions of Japan: letter reached Japan / fleets / claimed troops | 1268 / 1274 and 1281 / 23,000 to 33,000 and 140,000 (chronicle totals) | National Archives of Japan; Conlan; Delgado; Goryeosa 28 (`wh-537`) |
| Muromachi period: period / courts reunited / Ōnin War | 1336 or 1338 – 1573 / 1392 / 1467 – 1477 | Hall; Segal (`wh-538`) |
| Zen: took shape in China / Eisai returned / Dogen in China | c. 500 – 1000 CE / 1191 / 1223 – 1227 | Hershock (SEP); Rinnou.net; Heine (`wh-539`) |
| Goryeo: kingdom / peninsula united / Mongol invasions | 918 – 1392 / 936 CE / 1231 – 1259 | Heo; Song; Robinson; Encyclopedia of Korean Culture (`wh-540`) |
| metal movable type: earliest record / oldest accepted survivor / first Joseon type / Gutenberg Bible | 1234 – 1241 / 1377 / 1403 / c. 1455 | Encyclopedia of Korean Culture; Ok; Shin et al.; University of Utah (`wh-541`) |
| Heian period: capital moved / Fujiwara regency / retired emperors / end | 794 / 858 / 1086 / 1185 CE | Cambridge History of Japan 2; Princeton University Art Museum; Hurst (`wh-542`) |
| the Tale of Genji: partly written by / read (‘fifty-odd’ chapters) / first partial English version | 1008 / early 1020s CE / 1882 | Tyler; McCormick; World History Commons; Henitiuk (`wh-543`) |
| samurai: levies ended / first warrior government / Korean invasions / Tokugawa period / swords banned / Satsuma | 792 / 1180s / 1592 – 1598 / 1600 – 1868 / 1876 / 1877 CE | Friday; Matsui; Yamada (`wh-544`) |
| Kamakura shogunate: founded (by whose count) / Jōkyū / Jōei Code / Mongol invasions / ended | 1180, 1185 or 1192 (the older schoolbook date) / 1221 / 1232 / 1274, 1281 / 1333 CE | McCarty; Mochida; Jinno; Friday (`wh-545`) |
| Harsha: reigned / defeated by Pulakeshin II / Kanauj assembly | 606 – 647 / before 635 / 643 CE | Lee; Aihole inscription (`wh-546`) |
| Chola dynasty: revival / Rajaraja I / Srivijaya raid / last record | c. 850 – 900 / 985 / 1025 / 1279 CE | Krishna Sastri; Venkayya; Kulke; Balasubrahmanyam (`wh-547`) |
| Delhi Sultanate: sultanate / Alauddin Khalji / Timur sacks Delhi | 1206 – 1526 / 1296 – 1316 / 1398 CE | Hambly; Library of Congress (`wh-548`) |
| Vijayanagara Empire: founded (traditional) / Talikota | c. 1336 / 1565 CE | Sewell; Piotter (`wh-549`; `wh-550` is `undatable`) |
| Islam in India: Sind / second Tarain / slave commanders rule / Muinuddin Chishti dies | 711 – 713 / 1192 / 1206 / 1236 CE | Lapidus; Haig; Jackson; Nath (`wh-551`) |
| Indo-Islamic architecture: Delhi mosque begun / Alai Darwaza completed / Taj Mahal begun | 1190s / 1311 (15 Shawwal 710 AH) / 1632 CE | Agarwal; Bain; Dirlam (`wh-552`; `wh-553` is `undatable`) |
| Srivijaya: Yijing / earliest stones / Chola raid | 671 / 680s (682 or 683 – 686) / 1025 CE; capital to Jambi late 11th century | Takakusu; Manguin; Kulke (`wh-554`) |
| Majapahit: founded / Hayam Wuruk / falls to Demak | 1293 / 1350 / between about 1519 and 1527 CE (1478 is the fall of one king) | Hall; Gomperts; Tjahjono; Sunarso (`wh-555`) |
| Khmer Empire: reported start / Jayavarman VII / conventional end (Angkor taken by Ayutthaya) | 802 / c. 1181 – 1218 / 1431 CE | Baker and Pasuk; Nietupski (`wh-556`) |
| Angkor Wat: built / Japanese pilgrims’ texts | c. 1113 – 1150 / 1612 – 1632 CE | Univ. of Chicago DSAL; Ishizawa (`wh-557`) |
| Pagan Kingdom: chronicle date of walls / usual dates / Thaton (tradition) / king flees (annals) | 849 / 1044 – 1287 / 1057 / 1284 CE | Mezzino; Aung-Thwin; Stadtner (`wh-558`) |
| Đại Việt: independence / Đại Cồ Việt / named (annals) / Ming rule / Vijaya taken / name replaced | 938 – 939 / 968 / 1054 / 1407 – 1427 / 1471 / 1804 CE (last Ming troops leave January 1428; Lê dynasty 1428) | Ku; Trần Thị Xuân; Sun (`wh-559`; `wh-560` is `undatable`) |
| Borobudur: built / cleared / van Erp / UNESCO project | c. 780 – 850 / 1814 / 1907 – 1911 / 1973 – 1983 CE | Iwamoto; Krom (`wh-561`) |
| Anuradhapura: village / capital / Chola conquest | c. 900 – 800 BCE / c. 400 – 300 BCE / 993 – 1017 CE | FU Berlin; Bebermeier et al.; Lucero et al.; Strickland; Sastri; Geiger (`wh-562`; `wh-563` and `wh-564` are `undatable`) |
| Malacca Sultanate: founded / ruler made king / Portuguese took | c. 1400 / 1405 / August 1511 CE | OpenStax; Wade (Ming Shilu); Pires; Commentaries of Dalboquerque (`wh-565`) |
| Ghana Empire: Awdaghust sacked / al-Bakri wrote / Soso overtake it | 1054 or 1055 / c. 1068 / c. 1200 CE | de Medeiros; OpenStax; Niane (`wh-566`; the conquest of 1076 is not a date: Conrad and Fisher) |
| Sijilmasa: founded (tradition) / Marinid siege / Ibn Battuta leaves / revolt / Leo sees ruins | 757 or 758 / 1274 / February 1352 / c. 1393 / c. 1510 CE | Villar Iglesias; Gibb and Beckingham; Godener (`wh-567`) |
| Mali Empire: Kirina (one reckoning) / height under Musa and Sulayman / Ibn Battuta at Mali / Timbuktu lost / Gambia held / broke up | c. 1235 / c. 1312 – 1360 / 1352 – 1353 / c. 1433 / 1594 / after c. 1600 CE | Niane; Gibb and Beckingham; Ly-Tall; Jansen (`wh-568`) |
| Sundiata Keita: Kirina / reigned / died (estimates) | c. 1235 / c. 1235 – 1255 / c. 1255 CE | Niane; Gibb and Beckingham (`wh-569`; Delafosse’s reckoning has 1230 – 1255; Fauvelle 2025 rejects the whole sequence) |
| Mansa Musa: reigned / pilgrimage | c. 1312 – 1337 (or 1307 – 1332) / 1324 – 1325 CE | British Library; Collet; Niane (`wh-570`) |
| Timbuktu: said founded (al-Sa'di) / Musa takes it / Songhai takes / Moroccans take | c. 1100 / c. 1325 / 1468 / 1591 CE | al-Sa‘di; Cissoko; Abitbol (`wh-571`) |
| Songhai Empire: Sonni Ali / Askia Muhammad / Tondibi | 1464 – 1492 / 1493 – 1529 (older books 1528) / March 1591 CE (12 March in Abitbol, 12 April in the *Tarikh es-Soudan*) | Cissoko; Blum and Fisher; Abitbol (`wh-572`) |
| Kanem–Bornu: Sayfawa dynasty / court to Bornu / Idris Alooma | c. 1075 – 1846 / c. 1382 – 1387 / c. 1564 – 1596 CE | Lange; Barkindo; Magnavita (`wh-573`) |
| Hausa Kingdoms: Rumfa of Kano / jihad of Uthman dan Fodio | c. 1463 – 1499 / 1804 – 1808 CE | Adamu; Last (`wh-574`) |
| Kingdom of Benin: royal line begins (estimates) / Portuguese reach / British take the city | c. 1200 – 1300 / 1486 / February 1897 CE | Ryder; Bondarenko and Roese; Igbafe (`wh-575`) |
| Benin Bronzes: plaques made / looted / returns | c. 1500 – 1700 / 1897 / 2022, 2025 and 2026 CE | Cleveland Museum of Art; Pitt Rivers Museum; Staatliche Museen zu Berlin; Euronews; University of Cambridge (`wh-576`) |
| Swahili coast: culture begins / Islam spreads / Oman takes over | c. 600 – 700 / c. 780 – 1100 / 1698 CE | Brielle et al.; Wynne-Jones and Fleisher; Vernet (`wh-577`) |
| Kilwa Kisiwani: first settled / first coral building and coins / Ibn Battuta / Portuguese sack | c. 800 – 900 / c. 980 – 1000 / 1331 / 1505 CE | Horton et al.; Mayr (`wh-578`) |
| Great Zimbabwe: occupied / walls begun / height | c. 1000 – 1800 / c. 1200 / c. 1300 – 1500 CE | Chirikure et al. (`wh-579`) |
| Kingdom of Kongo: founding / Portuguese come / king becomes Catholic / Afonso I / Mbwila | c. 1350 – 1400 / 1483 / 1491 / 1506 – 1543 / 1665 CE | Thornton; Royal Museum for Central Africa (`wh-580`) |
| Zagwe dynasty: began / Lalibela attested / overthrown | c. 1000 – 1137 (unknown) / c. 1204, 1225 / 1270 CE | Derat 2010; Piovanelli (`wh-581`) |
| Lalibela: people at the site / king attested / main work | by the 10th or 11th century / c. 1204, 1225 / c. 1200 – 1300 CE | Derat 2010; CNRS News; Muehlbauer 2020 (`wh-582`) |
| Griot: Ibn Battuta’s account / word first printed (undatable craft) | 1350s / 1637 CE | Hale 1997; Gibb and Beckingham (`wh-583`) |
| Ajami: Swahili manuscript / Borno Qur’an with notes / Sokoto poems (undatable practice) | 1652 / 1669 / c. 1800 CE | Samsom 2014; CSMC Hamburg 2025; Bobboyi 2008 (`wh-584`) |
| Makuria: attack on Dongola / vassal of Egypt / throne hall a mosque / court leaves Dongola | 651 or 652 / 1276 / 29 May 1317 / c. 1365 CE | Jakobielski; Kropáček (*General History of Africa* III, IV) (`wh-585`) |
| Eurasian Steppe: Yamnaya herders spread / modern horses spread / Virgin Lands | c. 3000 – 2500 / from c. 2200 BCE / 1954 – 1963 CE | Anthony; Librado 2024; Rolinski (`wh-586`, `undatable`) |
| pastoral nomadism: early milk in Sudan / milking and riding in Mongolia | c. 4000 BCE / c. 3000 and c. 1200 BCE | Bleasdale; Wilkin (`wh-587`, `undatable`) |
| the Xiongnu: empire founded / Baideng / a chanyu submits / split / the northern Xiongnu defeated | 209 BCE / 200 BCE / 51 BCE / winter of 48 – 49 CE / 89 – 92 CE | <i>Shiji</i>; Major and Cook; de Crespigny (`wh-588`) |
| Huns: reached Europe / Goths on the Danube / Nedao / Dengizich killed | c. 370 / 376 / 454 / 469 CE | Hakenbeck and Büntgen; Maenchen-Helfen; Marcellinus (`wh-589`) |
| Attila: born / joint rule began / Bleda killed / Gaul / Italy / died | unknown, perhaps c. 400 (another view: the 410s) / c. 434 / 445 / 451 / 452 / 453 CE | Maenchen-Helfen; Kulikowski; Marcellinus (`wh-590`) |
| Göktürks: founded / divided / eastern half falls / western half defeated / second khaganate / Orkhon stones / overthrown | 552 / 583 / 630 / 659 / 680s – 745 / 732 and 735 / 745 CE | Erkoç; Di Cosmo et al.; Mackerras; Ross (`wh-591`) |
| Khazars: khaganate / Arab victory / Sarkel / defeat by the Rus’ | c. 660 – 965 / 737 / c. 833 / 965 CE | Howard-Johnston; Bury; Dunlop (`wh-592`) |
| Genghis Khan: born (tradition) / proclaimed khan / took Zhongdu / died | 1162 / 1206 / 1215 / August 1227 CE | Asia for Educators; Cleaves; Theobald; Fidarov (`wh-593`) |
| Mongol Empire: founded / civil war | 1206 / 1260 – 1264 CE | Rashid al-Din; Cambridge History of the Mongol Empire; Theobald (`wh-594`) |
| Mongol conquests: frame / Western Xia submits / Jin war / Kalka / Rus’ / Baghdad / Ain Jalut / Song war ends | 1206 – 1279 / 1209 / 1211 – 1234 / 1223 / 1237 – 1240 / 1258 / 3 September 1260 / 1279 CE | Büntgen and Di Cosmo; Wright; Theobald; Maiorov; Di Cosmo et al. (`wh-595`) |
| Pax Mongolica: Rubruck / war cuts off the elder Polos / Pegolotti | 1253 – 1255 / 1260s / c. 1330 – 1340 CE | Rockhill; Yule; Yule and Cordier (`wh-596`, `undatable`) |
| Siege of Baghdad: fighting began / caliph surrendered / caliph killed | 29 January / 10 February / 20 February 1258 CE | Rashid al-Din; De Re Militari; Yule (`wh-597`) |
| Golden Horde: state / Özbeg Khan / civil war begins / Terek defeat / last remnant beaten | 1260s – 1502 / 1313 – 1341 / 1359 / 1395 / 1502 CE (`ru-100` counts Mongol rule over Rus’ from 1242) | Favereau and Pochekaev; Hautala; Schamiloglu; Landa; Bityukov (`wh-598`) |
| Timur: born / ruled / Isfahan / Delhi / Baghdad / Ankara / died | 1336 / 1370 – 1405 / 1387 / December 1398 / 1401 / 1402 / February 1405 CE | Clavijo (ed. Markham); Browne; Ibn Arabshah; Allworth (`wh-599`) |
| Chinggisids: title / Mongol great khans end / Crimean Khanate / Kazakh Middle Horde | 1206 / 1634 / 1441 – 1783 / 1822 CE | Munkh-Erdene; Başer; Beisembayeva (`wh-600`) |
| Tikal: Classic era (one team's) / recorded arrival / defeat by Caracol and the Snake kings / victory over Calakmul / Jasaw's death / last monument | 250 – 900 / 378 / 562 / 5 August 695 / c. 734 / 869 CE | Lentz et al. 2021; Houston et al.; Estrada-Belli and Tokovinine; Roberts; O’Neil; Lentz et al. 2014 (`wh-601`) |
| Classic Maya collapse: decline begins / fastest decline / Terminal Classic / last Long Count date (Toniná) / 13-year drought / dated monuments end | c. 750 / 750 – 850 / 800 – 1000 / 909 / 929 – 942 / by 998 CE | McCool et al.; James et al.; Archaeology 2012; Cartier (`wh-602`) |
| Chichen Itza: height of power / Caracol tower / Osario date / end (estimate) | c. 800 – 1000 / 890 / 998 / c. 1025 – 1050 CE | Max Planck Society 2024; Bíró and Pérez de Heredia 2016; James et al. 2025 (`wh-603`) |
| Toltecs (Tula): settled / first monuments / Tollan phase | c. 400 / c. 600 – 650 / c. 900 – 1150 CE | Healan, Cobean and Bowsher 2021 (`wh-604`) |
| Aztec Empire: alliance formed / reign of Ahuitzotl / Tenochtitlan taken | 1428 / 1486 – 1502 / 13 August 1521 CE | De Rojas; Garlinghouse; Rodríguez-Alegría et al.; Cortés (`wh-605`) |
| Tenochtitlan: founded (tradition) / captured | c. 1325 / 13 August 1521 CE | De Rojas; Paul et al.; Cortés, Third Letter (`wh-606`; `wh-607`, `wh-608` are `undatable`) |
| Chinampas: earliest found in the Basin of Mexico, at Xaltocan | c. 900 – 1200 CE | INAH, Boletín 8, 2024 (`wh-609`) |
| Wari: Middle Horizon / state sites by radiocarbon | c. 600 – 1000 / c. 670 – 1050 CE | Conlee et al. 2021; Williams et al. 2024 (`wh-610`) |
| Tiwanaku: modelled start / peak influence / residents left | c. 180 / c. 500 – 1000 / c. 1010 CE | Marsh et al. 2023; Popović et al. 2021 (`wh-611`) |
| Inca Empire: traditional span / Cajamarca / Túpac Amaru executed (radiocarbon now points to expansion from c. 1400: Upper Loa, Chile, 1401 – 1437) | 1438 – 1533 / 16 November 1532 / 24 September 1572 CE | Rowe 1945 via Ziółkowski et al. and Murphy et al. 2024; Covey; Kolata (`wh-612`; `wh-613`, `wh-615`, `wh-616` are `undatable`) |
| Cusco: Spaniards arrive / Manco Inca’s siege (the card stays `undatable`) | 1533 / 1536 CE | Covey et al. 2025; Kolata (`wh-613`) |
| Machu Picchu: in use / Bingham guided there | c. 1420 – 1532 (reanalysis: start 1400 – 1435, end 1470 – 1520) / 24 July 1911 CE | Burger et al. 2021; Salazar et al. 2023; Bingham (`wh-614`) |
| Quipu: oldest accepted (Wari) examples / Caral strings (claim only) / Church order against idolatrous quipus / last ritual use at San Pedro de Casta | c. 850 – 1000 CE / c. 3000 BCE / 1583 / until the 1950s | Urton 2014 and Hyland et al. 2021; Reuters 2005; Dumbarton Oaks; Hyland et al. 2021 (`wh-615`) |
| Mississippian culture: flourished / Cahokia grows / Midwestern towns emptied | c. 1000 – 1600 / from c. 1050 / c. 1350 – 1450 CE | Payne; Sullivan et al.; Pompeani et al. (`wh-617`) |
| Cahokia: becomes a city / decline begins / abandoned | c. 1050 / before 1200 / c. 1350 – 1400 CE | Kessler et al.; Pompeani et al. (`wh-618`) |
| Ancestral Puebloans: farming life / Chaco era / cliff dwellings / northern area left | from c. 300 BCE / c. 850 – 1150 / from c. 1180 / by c. 1280 – 1300 CE | Hurst and Till; Pinotti et al.; National Park Service; Kohler et al. (`wh-619`) |
| Chaco Canyon: great houses built / regional centre / largely empty | c. 850 – 1150 / by c. 1050 / c. 1150 CE | Pinotti et al.; National Park Service; Lentz et al. (`wh-620`) |
| Renaissance (by a common dating; both limits disputed) | c. 1300 – c. 1600 CE | Duke; Cox (`wh-621`) |
| Italian city-states: communes form / Peace of Lodi / French invasion | from c. 1100 / 9 April 1454 / 1494 CE | Wickham; Zenobi; Shaw (`wh-622`; `wh-621`, `wh-625` are `undatable`) |
| Florence: commune / first known consuls / florin / guild priors / Ciompi / republic ended | after Matilda’s death in 1115 / 1138 / 1252 / from June 1282 / summer 1378 / 1530 (siege), April 1532 (duchy) CE | Epstein, Treccani, Einaudi, Litchfield and Molho, Fochesato and Bettarini, Byatt (`wh-623`) |
| House of Medici: bank / dominance and rule / Pazzi plot / dukes / Siena / grand duchy | 1397 – 1494 / 29 September 1434 – 1737 (broken 1494 – 1512, 1527 – 1530) / 26 April 1478 / from April 1532 / 17 April 1555 / from 1569 CE | Cassandro; Litchfield and Molho; Byatt; Giannini and Baratta; van Veen (`wh-624`) |
| Renaissance humanism (usual dating) / Chrysoloras in Florence / school at Mantua | c. 1300 – c. 1600 / 1397 – 1400 / 1423 CE | Duke; Gazzini; Vittorino da Feltre entry (`wh-625`) |
| Petrarch: lived / left the law / crowned / Ventoux letter | 20 July 1304 – 18 or 19 July 1374 / 1326 / 8 April 1341 / dated 26 April, read as 1336, written up in the 1350s CE | Università di Bologna; Robinson; Marcozzi; Mann; Silvano (`wh-626`) |
| Leonardo: lived / Last Supper / Mona Lisa begun / to France | 15 April 1452 – 2 May 1519 / 1494 – 1498 / by October 1503 / 1516 CE | Carroll; Cenacolo Vinciano; Louvre (`wh-627`) |
| Michelangelo: lived (1474 in his father's notebook) / David / ceiling / Last Judgement | 6 March 1475 – 18 February 1564 / 16 August 1501 – 8 September 1504 / 1508 – 1512 / 1536 – 1541 CE | Symonds; Holroyd; Accademia; National Gallery; Vatican (`wh-628`) |
| Linear perspective: reported start / Alberti's treatise / Uccello's battle / Piero's treatise | perhaps c. 1413 / 1435 – 1436 / c. 1438 – 1440 / c. 1474 – 1475 CE | Hertzmann; Sinisgalli; National Gallery; Museo Galileo (`wh-629`) |
| Printing press: workshop at Mainz / 42-line Bible / Subiaco book | by 1450 / c. 1454 – 1455 / 1465 CE | Library of Congress; Princeton; Mainz city site (`wh-630`) |
| Gutenberg: born / at Strasbourg / 42-line Bible / pension / dead by | c. 1397 – 1406 / 1434 – 1444 / c. 1455 / January 1465 / 26 February 1468 CE | City of Mainz; Gutenberg Society; Smyth (`wh-631`; `wh-632` is `undatable`) |
| Northern Renaissance: one span / Ghent altarpiece / Greek New Testament | late 1300s – c. 1580 / 6 May 1432 / 1516 CE | Hart and Verweij; KIK-IRPA; Rummel and MacPhail (`wh-632`) |
| Erasmus: born / ordained / Greek New Testament / left Basel / died | 28 October 1466, 1467 or 1469 / 1492 / 1516 / 1529 / 11 or 12 July 1536 CE | Rummel and MacPhail; Bietenholz; Waterbolk (`wh-633`) |
| Machiavelli: born / chancery / <i>The Prince</i> drafted / died / printed | 3 May 1469 / 19 June 1498 – 7 November 1512 / late 1513 / 21 June 1527 / 1532 CE | Nederman; Black; Inglese (`wh-634`) |
| Reformation: usual start / Zwingli at Zurich / Peasants’ War / Augsburg peace / usual end | 1517 / 1519 / 1524 – 1525 / 25 September 1555 / 1648 CE | Schaff; Historisches Lexikon der Schweiz; Marshall; German History in Documents (`wh-635`) |
| Luther: born / entered the Erfurt friary / theses sent / refused at Worms / Peasants’ War tract and marriage / died | 10 November 1483 (year uncertain to his mother) / 1505 / 31 October 1517 / 18 April 1521 (edict dated 8 May, signed 26 May) / 1525 (married 13 June) / 18 February 1546 CE | Stern and Leppin; Melanchthon; Dieter; Bowers (`wh-636`) |
| Ninety-five Theses: letter to Albrecht dated / printed / door story reported | 31 October 1517 / by the end of 1517 at Nuremberg, Leipzig and Basel / Rörer’s note, 1540 at earliest, and Melanchthon’s preface, 1546 CE | Jacobs; Dingel and Jürgens; Luebke; Gotthard; Marshall (`wh-637`) |
| Protestantism: protest at Speyer / written protest handed over / appeal / Marburg talks / Augsburg Confession | 19 – 25 April 1529 / 20 April / 25 April / October 1529 (ended by 4 October) / 1530 CE | Gotthard; Tait; German History in Documents (`wh-638`) |
| Calvin: born / <i>Institutes</i> / reached Geneva / banished / returned / Servetus burned / died | 10 July 1509 / March 1536 / July 1536 / Easter 1538 / 13 September 1541 (“apparently”) / 27 October 1553 (sentenced 26 October) / 27 May 1564 CE | Higman; Walker; Meeter Center (`wh-639`) |
| English Reformation: Appeals Act / Supremacy Act / monasteries closed / northern risings / Prayer Books / Western Rising / Mary’s restoration / settlement | 1533 / 1534 / from 1536 / 1536 – 1537 (at least 216 executed) / 1549 and 1552 / 1549 (some 4,000 dead, Stoyle) / 1553 – 1558 / 1559 CE | Gee and Hardy; Peyton; Dodds and Dodds; University of Southampton; Duffy; Scully (`wh-640`) |
| Henry VIII: born / reigned / Defender of the Faith / supreme head / died | 28 June 1491 / April 1509 – 28 January 1547 / 11 October 1521 / 1534 / 28 January 1547 CE (Julian) | royal.uk; Westminster Abbey; British Library (`wh-641`) |
| Counter-Reformation: Cisneros’s reforms / Roman Inquisition / Council of Trent / first Roman Index | from 1495 / July 1542 / 13 December 1545 – 4 December 1563 / 1559 CE | Cesareo; Tedeschi; Minnich; De Bujanda (`wh-642`, `undatable`) |
| Jesuits: Montmartre vow / papal approval / suppressed / restored | 15 August 1534 / 27 September 1540 / 21 July 1773 / 7 August 1814 CE | New Catholic Encyclopedia; Boston College; Formula of the Institute (`wh-643`; `wh-642` is `undatable`) |
| Wars of religion: Germany / France / Netherlands / Thirty Years’ War (conventions) | 1546 – 1555 / 1562 – 1598 / 1568 – 1648 / 1618 – 1648 CE | Ridenhour; Holt; Harreld; Asch (`wh-644`) |
| St Bartholomew’s Day massacre: royal wedding / Coligny shot / massacre begins | 18 / 22 / 24 August 1572 CE | Diefendorf; Holt; Fernandez (`wh-645`) |
| Thirty Years’ War: began / White Mountain / Edict of Restitution / Sweden lands / Magdeburg / Lützen / treaties signed | 23 May 1618 / 8 November 1620 / 6 March 1629 / July 1630 / May 1631 / 16 November 1632 / 24 October 1648 CE | Wilson; German History in Documents; Gale Encyclopedia (`wh-646`) |
| Peace of Westphalia: talks set for / Spanish–Dutch peace sworn / benchmark date for religion / signed | 1 (O.S.) or 11 (N.S.) July 1643 / 15 May 1648 / 1 January 1624 / 14 (O.S.) or 24 (N.S.) October 1648 CE | German History in Documents; Rijksmuseum (`wh-647`) |
| Witch trials: usual limits / first hunts in Valais / peak / Spee’s book / Anna Göldi beheaded | c. 1450 – 1750 / about 1430 / 1560 – 1630 / 1631 / 1782 CE | Winkler; Historisches Lexikon der Schweiz; Leeson and Russ; Dillinger; Swissinfo (`wh-648`) |
| Scientific Revolution: usual start / Kepler’s first two laws / Starry Messenger / Great Instauration / Royal Society first met / usual end | 1543 / 1609 / March 1610 / October 1620 / 28 November 1660 / 1687 CE | Harvard Library; Stanford Encyclopedia; Royal Society (`wh-649`) |
| Copernicus: born / at Frombork / Commentariolus known / Rheticus’s first account / main book printed / died | 19 February 1473 / from 1510 / by 1514 / 1540 / 1543 / 24 May 1543 CE | Stanford Encyclopedia; MacTutor; Oxford Museum of the History of Science (`wh-650`; 1835 rests on that article alone) |
| Copernicus’s book: suspended / corrections issued | 5 March 1616 / 15 May 1620 CE | Vatican Observatory; Gingerich (`wh-650`) |
| Galileo: lived / Padua chair / *Sidereus Nuncius* / admonished / condemned | 15 February 1564 – 8 January 1642 / 1592 – 1610 / March 1610 / 26 February 1616 / 22 June 1633 CE | Stanford Encyclopedia; Museo Galileo (`wh-651`) |
| Kepler: lived / imperial mathematician / *Astronomia nova* / *Harmonice mundi* / Rudolphine Tables | 27 December 1571 – 15 November 1630 / October 1601 / 1609 / 1619 / 1627 CE | Stanford Encyclopedia; Kepler Commission (`wh-652`) |
| Newton: born / Lucasian chair / *Principia* / president of the Royal Society / died (Old Style / New Style) | 25 December 1642 / 4 January 1643; October 1669 – 1701; July 1687; 1703 – 1727; 20 March / 31 March 1727 CE | Smith (Stanford Encyclopedia); the Newton Project; Westminster Abbey (`wh-653`; `wh-654`, `wh-656`, `wh-658` are `undatable`) |
| Royal Society: first meeting / first charter / second charter / *Philosophical Transactions* | 28 November 1660 / 15 July 1662 / 23 April 1663 / March 1665 CE | Royal Society; MacTutor; Dixon and Eaton (`wh-655`) |
| Age of Discovery: conventional span / Ceuta taken / Goa / Malacca | c. 1415 – 1600 / 21 August 1415 / 1510 / 1511 CE | Parker; Bethencourt and Curto; Ferreira (`wh-656`) |
| Henry the Navigator: lived / Ceuta / Bojador passed / Tangier / Lagos captives | 4 March 1394 – 13 November 1460 / 21 August 1415 / 1434 / 1437 / 8 August 1444 CE | Zurara; Costa; Polónia (`wh-657`) |
| Caravel: word first recorded / on the African voyages / larger ships advised for India | 1255 / by the late 1430s / after December 1488 CE | Domingues; Castro; Axelson (`wh-658`) |
| Cape Route: Dias at Mossel Bay / Gama sails / at the Cape / off Calicut / Dutch station | 3 February 1488 / 8 July 1497 / 22 November 1497 (Castanheda and Barros: the 20th) / 20 May 1498 / 1652 CE | Journal; Axelson; Ames (`wh-659`) |
| Vasco da Gama: born / sailed / off Calicut / second voyage / died | c. 1460 or c. 1469 / 8 July 1497 / 20 May 1498 / 1502 – 1503 / 24 December 1524 CE | Journal; Ames; Direção Cultural da Marinha (`wh-660`) |
| Columbus: born / contract / sailed / first landfall / arrested / died | 1451 / 17 April 1492 / 3 August 1492 / 12 October 1492 / 1500 / 19 May (Mahn-Lot) or 20 May (Keegan) 1506 CE | Mahn-Lot (Dizionario biografico degli Italiani); Keegan; Szászdi (`wh-661`) |
| Treaty of Tordesillas: signed / ratified by Castile (Arévalo) / ratified by Portugal (Setúbal) / confirmed by Julius II / Zaragoza | 7 June 1494 / 2 July 1494 / 5 September 1494 / 24 January 1506 / 22 April 1529 CE | Davenport (treaty texts); Spate; Princeton University Library (`wh-662`) |
| Magellan expedition: left Seville / left Sanlúcar / entered the Pacific / Magellan killed / back at Sanlúcar | 10 August 1519 / 20 September 1519 / 28 November 1520 / 27 April 1521 / 6 September 1522 CE | Pigafetta; Fundación Elkano; Spate (`wh-663`; `wh-664` is `undatable`) |
| Cortés: born / to the Indies / city taken (Julian) / marquis / died | c. 1485 / 1504 / 13 August 1521 / 6 July 1529 / 2 December 1547 CE | Brown; Kellogg; Cortés’s third letter; Cárdenas Benítez (`wh-665`) |
| Fall of Tenochtitlan | Spaniards driven out on the night of 30 June 1520; siege 30 May – 13 August 1521 (Julian), 75 days by Cortés’s count | McCaa; Cortés, third letter; Restall; Luis (`wh-666`) |
| Francisco Pizarro | born 1470s, year unrecorded (guesses from c. 1471 to c. 1478); to the Caribbean 1502; licence 26 July 1529; Lima 18 January 1535 (site and name chosen on 6 January); killed 26 June 1541 | Prescott; Cook; Xeres, ed. Markham; <i>Archaeology</i>, 1999 (`wh-667`) |
| Atahualpa | seized 16 November 1532; executed 1533, on 26 July (Kolata) or 29 August (Prescott) | Spate; Kolata; Prescott (`wh-667`, `wh-668`) |
| Spanish conquest of the Inca Empire | 1532 – 1572: Cajamarca 16 November 1532; Manco’s rising 1536; Vilcabamba taken 24 June 1572; Túpac Amaru beheaded 24 September 1572 | Bauer, Halac-Higashimori and Cantarutti; Kolata; Spate (`wh-668`) |
| Manco Inca | killed at Vitcos in 1544 or early 1545 | Bauer, Halac-Higashimori and Cantarutti (`wh-668`) |
| Columbian exchange | from 1492; horses on Hispaniola 28 November 1493; named in Crosby’s book of 1972 | Nunn and Qian; Delsol and others; Crosby (`wh-669`, `us-041`) |
| <i>Cocoliztli</i> epidemics | 1545 – 1548 (to 1550 in some studies) and 1576 – 1578 (to 1580 in one) | Acuña-Soto and others; Callaway; Marr and Kiracofe (`wh-670`) |
| Potosí: Spanish strike / mercury refining / *mita* / most people | 1545 (Cieza: first worked 1546); about 1571; 1573 – 1812, about 14,000 men a year from 1578 to the 1680s; over 100,000 by 1600 (an estimate for 1611: 160,000) | Bakewell; Brown; Gil Montero and Zagalsky 2016; Barragán 2016; Demos (`wh-671`; `wh-672` is `undatable`) |
| Piece of eight: hand-struck cobs / machine-made / king’s head / US legal tender | 1536 – 1732; from 1732; from 1772; 9 February 1793 – 21 February 1857; about 27.5 grams throughout | Irigoin and Millmore 2021; García Guerra 2006; Acts of 1793 and 1857 (`wh-672`) |
| Encomienda: first allotments on Hispaniola / royal decree / Laws of Burgos / New Laws / inheritance rule withdrawn / abolished in Paraguay | 1499 (Roldán’s revolt began in 1497); 20 December 1503; 27 December 1512; 1542; 20 October 1545; 1770s | Sherman; Woodward 2022; Burkholder; New Laws; Helps, day confirmed by Someda 1981; Saeger 1981 (`wh-673`; `us-108` agrees on 1499, 1512 and 1542) |
| Spanish Empire: Americas from / Council of the Indies / viceroys / Manila / mainland lost / treaty with the United States / last African colonies | 1492; 1524; from 1535; 24 June 1571; by 1824; 10 December 1898; 1968 (Equatorial Guinea) and 1976 (Western Sahara) | *Encyclopedia of Western Colonialism*; Beninato; Kueh 2021; Treaty of Paris; Campos 2003; Molina and del Amo (`wh-674`; agrees with `hs-602`) |
| Portuguese Empire: Ceuta / Brazil reached / viceroy in Asia / Goa / Malacca lost / Brazil independent / Goa lost / coup in Lisbon / Mozambique and Angola independent / Macau returned | 21 August 1415; 22 April 1500; 1505; 25 November 1510; 1641; 7 September 1822; 1961; 25 April 1974; 25 June and 11 November 1975; 20 December 1999 | Ferreira 2009; Disney 2009; Biedermann 2020; Whiteway; OpenStax; Office of the Historian; Edmonds and Yee 1999 (`wh-675`; Goa as in `in-396`, Macau as in `fl-167`) |
| Dutch East India Company: chartered / Batavia founded / Banda conquered / directors out / charter revoked | 20 March 1602 / 1619 / 1621 / 1 March 1796 / 1 January 1800 CE | Dutch National Archives; Gaastra; Vink; Dhont (`wh-676`) |
| East India Company: chartered (Old Style) / first voyage / Plassey / Bengal’s taxes / famine / Crown took over / dissolved | 31 December 1600 / 1601 / 23 June 1757 / 1765 / 1770 / 1858 / 1874 CE | Foster, Cambridge History of India; National Army Museum; Oxford case study (`wh-677`) |
| Manila galleon: return route / Manila a Spanish city / enslaved Asians free / Cortes decree / last from Acapulco | 1565 / 1571 / after 1672 / 14 September 1813 / 1815 CE | Spate, The Spanish Lake; Kueh; Seijas; Blair and Robertson vol. 51; Naholowa’a (`wh-678`) |
| Jamestown: chartered / landed (Old Style) / Starving Time / first assembly / first Africans / burned / capital moved | 10 April 1606 / 13 – 14 May 1607 / 1609 – 1610 / 30 July 1619 / August 1619 / 1676 / 1699 CE | Percy; Jamestown Rediscovery Foundation; National Park Service (`wh-679`) |
| New England: named / Plymouth / Massachusetts Bay charter / Great Migration / Pequot War / King Philip’s War | 1616 / 1620 / 1629 / 1630 – 1640 / 1636 – 1638 / 1675 – 1678 CE | John Smith; Plimoth Patuxet Museums; Avalon Project; The American Yawp; Mashantucket Pequot Museum; Bilodeau (`wh-680`) |
| New France: Cartier’s cross / Quebec begun / crown took over / Montreal fell / ceded | 24 July 1534 / 3 July 1608 / 1663 / 8 September 1760 / 10 February 1763 CE (Acadia 1713) | Trudel; Litalien; Vachon; Eccles; Treaty of Paris (`wh-681`) |
| Russian conquest of Siberia: Kuchum beaten / Tobolsk / Pacific reached / Nerchinsk | October 1582 / 1587 / 1639 / 7 September 1689 CE (27 August Old Style; Yermak’s march 1581 or 1582, his death 1585 or 1584) | Perrie; Richards; <i>Encyclopedia of Russian History</i>; Chia Ning (`wh-682`) |
| James Cook: lived / <i>Endeavour</i> sails / transit observed / Antarctic Circle crossed | 27 October 1728 – 14 February 1779 / 26 August 1768 / 3 June 1769 / 17 January 1773 CE | Captain Cook Society; Royal Museums Greenwich; Cook’s journals (`wh-683`; `wh-684` is `undatable`) |
| Mercantilism: Navigation Act / Mun’s book printed / ‘système mercantile’ in print / Smith’s attack | 9 October 1651 / 1664 / 1763 / 1776 CE (`undatable`) | <i>Acts and Ordinances of the Interregnum</i>; Mun; Menudo; Smith (`wh-684`) |
| Mercator projection: map published / Wright’s tables / UN General Assembly vote for equal-area maps | August 1569 / 1599 / 4 September 2026 CE (African Union backs the campaign August 2025, adopts Equal Earth February 2026) | Pöhling; Rickey and Tuchinsky; UN News; Archie (`wh-685`; `wh-686` is `undatable`) |
| Bombards: Griette at Bourges / Orban’s gun / Mons Meg given to James II | 1412 / 1453 / 1457 CE | French; Kakaliagos and Ninis; Edinburgh Castle (`wh-686`, `undatable`) |
| Ottoman Empire: reckoned from (tradition) / Constantinople / Mamluks beaten / Carlowitz / sultanate ended | 1299 / 29 May 1453 / 1517 / 1699 / 1 November 1922 CE | Howard; <i>Europe, 1450 to 1789</i>; İnalcık (`wh-687`) |
| Mehmed II: lived / reigns / took the city / patriarch installed | 30 March 1432 – 3 May 1481 / 1444 – 1446 and February 1451 – 1481 / 29 May 1453 / January 1454 CE | Peksevgen; Uzunçarşılı; Fleet; Nicol (`wh-688`) |
| Janissaries: founded / last revolt crushed / abolished | c. 1350 – 1400 / 15 June 1826 / 17 June 1826 CE (one study dates the shelling to 18 June) | Veinstein; Sunar; Gül (`wh-689`) |
| Suleiman: born / accession / Rhodes / Mohács / Mustafa killed / died | 6 November 1494 (day not in the chronicles) / 30 September 1520 / December 1522 / 29 August 1526 / 6 October 1553 / 7 September 1566 CE | Peksevgen; Yelçe; Merriman; Atçıl; Pap and Kitanics (`wh-690`) |
| Siege of Vienna (1529): besieged / also dated / second campaign turned back at Kőszeg | 27 September – 14 October / 27 September – 15 October 1529 / 1532 CE | Ágoston; Opll and Scheutz; Schimmer; Tracy (`wh-691`) |
| Battle of Lepanto: Famagusta fell / League formed (signed 20 May) / fought / Venice’s peace; rowers freed | 1 August 1571 / 25 May 1571 / 7 October 1571 / 18 March 1573 CE; 12,000 to 15,000 | Ágoston; Korpás; Tucker; Bostan (`wh-692`; `wh-693` is `undatable`) |
| Millet system: Gennadius made patriarch / first chief rabbi / Armenian constitution / Jewish regulations | 6 January 1454 / 1835 / 1863 / 1865 CE; the system itself is `undatable` | Philippides; Arslantaş; Derderian (`wh-693`) |
| Battle of Vienna (1683): siege / relief battle / Kara Mustafa executed / Holy League / Karlowitz | 14 July – 12 September / 12 September / 25 December 1683 / 5 March 1684 / 1699 CE | Scheutz; Ágoston; Gruber; Bejrowski (`wh-694`) |
| Safavid Empire: shah at Tabriz / Chaldiran / Isfahan taken / line ended | 1501 / 23 August 1514 / October 1722 / 1736 CE | Roemer; Azad; Matthee; OpenStax (`wh-695`) |
| Abbas the Great: lived / reigned (1587 in other sources) / Tabriz retaken / Armenians moved / Hormuz taken / Isfahan the capital | 27 January 1571 – 19 January 1629 / 1588 – 1629 / October 1603 / 1604 – 1605 / 1622 / 1598 CE | Matthee; Aydoğmuşoğlu; Trentacoste; Saint Louis Art Museum; OpenStax (`wh-696`; `wh-697` and `wh-698` are `undatable`) |
| Isfahan: capital (1590 in one history) / Allah Verdi Khan bridge / Shah Mosque / taken by the Afghans | 1598 / about 1600 / 1611 – 1630s / October 1722 CE | OpenStax; MIT course pages; Gürkan Anar; Matthee (`wh-697`, `undatable`) |
| Twelver Shia Islam: eleventh Imam dies / longer absence begins / state religion of Iran | 874 / 941 / 1501 CE | Hayes; Ghobadzadeh; OpenStax (`wh-698`, `undatable`) |
| Mughal Empire: founded / Akbar reigned / Chittor taken / poll tax revived / largest extent / Delhi sacked / last emperor exiled | 1526 / 1556 – 1605 / 1568 / 1679 / about 1700 / 1739 / 1858 CE | Richards; Library of Congress study; OSU Origins; Asia Society (`wh-699`) |
| Babur: born / ruler of Ferghana / Kabul taken / Panipat (20 April in Beveridge) / Khanwa / died | 14 February 1483 / June 1494 / 1504 / 21 April 1526 / 16 March 1527 / 26 December 1530 CE | Beveridge; Dale; Cambridge History of India (`wh-700`) |
| Akbar: born (official) / enthroned / Chittor taken / jizya ended / died | 15 October 1542 / 14 February 1556 / February 1568 / 1564 (Abu’l-Fazl) or 1579 (Badauni; Richards) / 25 – 27 October 1605 CE (accounts differ) | Richards; Smith; Embree (`wh-701`) |
| Shah Jahan: born / proclaimed / entered Delhi / deposed / died, all but Delhi in old style | 5 January 1592 (6 January in Beveridge) / 4 February 1628 (6 February in Dowson) / April 1648 / 8 June 1658 (18 June new style) / 22 January 1666 (1 February new style) CE | Encyclopedia of World Biography; Richards; Sarkar; EBSCO (`wh-702`) |
| Taj Mahal: begun / tomb finished / complex done | 1632 / 1643 or 1648 / by 1653 CE | Sarkar from the chronicles; Myers; Uttar Pradesh tourism department (`wh-703`) |
| Aurangzeb: born / crowned / second crowning / Tegh Bahadur executed / jizya / Golconda / died, new style | 3 November 1618 (24 October old style) / 31 July 1658 (21 July) / 15 June 1659 (5 June) / 1675 / 1679 / 1687 / 3 March 1707 (20 February) CE | Encyclopedia of World Biography; Sarkar; Richards (`wh-704`) |
| Mansabdars: grades fixed / two numbers in use / number in 1595 / number in 1690 (`undatable`) | 1573 – 1574 / by the 1590s / 1,823 / about 11,500 | Ikram; Smith; Richards; Sarkar (`wh-705`) |
| Sikhism: Nanak lived / scripture installed / Khalsa founded / last human Guru died | 1469 – 1539 / 1604 / 1699 / 1708 CE | Mann; P. Singh (`wh-706`) |
| Maratha Empire: Shivaji crowned (Old Style; 16 June New Style) / Mughal grant / Panipat / Peshwa surrendered | 6 June 1674 / March 1719 / 14 January 1761 / 3 June 1818 CE | Sarkar; O’Hanlon; Casi Raja; Duff (`wh-707`) |
| Military revolution (theory; the card is `undatable`): later span / original span / Hume’s remark / lecture, printed | 1500 – 1800 / 1560 – 1660 / 1759 / 1955, 1956 CE | Taylor; Noordam; Hume (`wh-708`) |
| Musket (the card is `undatable`): Spanish example / copied in Japan / drill manual / ball at Edgehill | c. 1530 / 1543 / 1607 CE / 18.5 mm | National Firearms Museum; Teppōki through the Japan Tourism Agency; RMG; May et al. (`wh-709`) |
| Crimean Khanate: founded / Ottoman protection / Moscow burned / annexed | 1441 / from 1475 / 24 May 1571 (Julian) / 8 April 1783 Old Style, 19 April New Style | Acar; Fisher; Zherebkin (`wh-710`, `ru-353`) |
| Ming dynasty: founder enthroned / capital moved / Beijing lost | 23 January 1368 / 1421 / 25 April 1644 CE | China Heritage; Campbell; Tu in Hummel (`wh-711`) |
| Zheng He: born / first order / Palembang / last voyage / died | about 1371 / 11 July 1405 / 1407 / 1431 – 1433 / 1433 or 1435 CE | the Ming Veritable Records via Wade; Siu; Theobald (`wh-712`) |
| Forbidden City: ordered / main work / Puyi expelled / museum opened | 1406 / 1416 – 1420 / 5 November 1924 / 10 October 1925 CE | Campbell; Durham; Xu (`wh-713`) |
| Haijin: first known order (by the Chinese calendar, early 1372 by the Western one) / partly lifted / coast cleared / ended | 1371 / 1567 / 1661 / 1684 CE | Siu; von Glahn; Lin; Holroyd (`wh-714`) |
| Fall of the Ming: Beijing taken (emperor’s death the same day) / Li defeated / Qing entered / last claimant strangled | 25 April / late May / 6 June 1644 / June 1662 CE | Tu; Fang; Yang in Hummel (`wh-715`) |
| Qing dynasty: named Qing (sources differ) / Beijing taken / Taiwan taken / abdicated | 14 May 1636 (Hummel) or 15 May 1636 (day *yiyou* of the 4th month, Draft History) / 6 June 1644 / 1683 / 12 February 1912 CE | Fang in Hummel; Qingshi gao 3; Moll-Murata; FRUS (`wh-716`) |
| Kangxi Emperor: born / acceded (his father’s death) / enthroned / Oboi arrested / Taiwan / Nerchinsk / died | 4 May 1654 / 5 February 1661 / 7 February 1661 / June 1669 / 1683 / 1689 / 20 December 1722 CE (era name from 1662; Shunzhi died on the 7th and Xuanye was enthroned on the 9th of the first month, Palace Museum; Hummel’s 17 February is not followed; the Draft History enters the death a day early, under *bingchen*) | Palace Museum; Fang in Hummel; Crabtree (`wh-717`) |
| Qianlong Emperor: born / enthroned / Xinjiang / library ordered / abdicated / died | 25 September 1711 / 18 October 1735 / 1755 – 1759 / 1772 / 9 February 1796 / 7 February 1799 CE (the era name from 1736) | Fang in Hummel; Dai (`wh-718`) |
| Canton System: Ningbo closed / five rules / Cohong / shared debts / end | December 1757 / 28 March 1760 / 1760 – 1771 (a first guild 1720 – 1721) / 1780 / August 1842 CE | Grant; Liu; treaty text (`wh-719`) |
| Macartney Embassy: sailed / landed at Taku / audience / first reply / left Beijing / home | 26 September 1792 / 5 August / 14 September / 3 October / 7 October 1793 / September 1794 CE | Macartney’s journal; Fang in Hummel; Platt; Anderson (`wh-720`) |
| Sengoku period: usual start / other start / Portuguese guns / usual ends / realm unified | 1467 / 1493 / 1542 or 1543 / 1568, 1573 or 1600 / 1590 CE | Segal; JAANUS; Conlan; Murai; Anderson; Wang et al. (`wh-721`) |
| Unification of Japan: Kyoto entered / Honnō-ji / sword hunt / Odawara, all provinces held | 1568 / 21 June 1582 / 1588 / 1590 CE | Kawai; Wang et al. (`wh-722`) |
| Tokugawa shogunate: Sekigahara / Ieyasu shogun / power returned / office abolished | 21 October 1600 / 1603 / 9 November 1867 / 3 January 1868 CE, all Gregorian | Kawai; Kyoto City, lunar date converted; Imperial Proclamation (`wh-723`) |
| Sakoku: going abroad banned / Portuguese out / Dutch to Dejima / term coined / US treaty | 1635 / 1639 / 1641 / 1801 / 31 March 1854 CE | National Diet Library; Edict of 1635; Hiraishi; Office of the Historian (`wh-724`) |
| Hangul: announced / treatise dated / made official / original treatise found / name in use | December 1443, lunar / September 1446, lunar / 1894 / 1940 / 1910s CE | National Institute of Korean Language; Encyclopedia of Korean Culture (`wh-725`) |
| Atlantic slave trade: span of the Slave Voyages estimates / first known direct voyages / British ban in force / last recorded voyage | 1501 – 1866 / 1519 – 1521 / 1 May 1807 / 1867 CE | SlaveVoyages; Wheat; the Act; Eltis (`wh-726`) |
| Middle Passage: people aboard / dead at sea (Slave Voyages) / average crossing / known revolts | 12.5 million / 1.8 million / just over 2 months / 392, c. 1650 – 1860 CE | SlaveVoyages; Eltis; Richardson (`wh-727`, `undatable`) |
| Triangular trade: a pattern, not an event; share of known slaving voyages that began in the Americas | about 38% | Kelley 2019 (`wh-728`, `undatable`) |
| Plantation economy: São Tomé mills / share of the trade of the leading Atlantic states / Indian indenture begins | 1517 / about 40% in the 1770s / 1834 CE | Cruz, Thomas and Ceita; Burnard; Lal (`wh-729`, `undatable`) |
| Sugar plantations in the Caribbean: Barbados sugar newly begun / Saint-Domingue’s estates / British abolition in force / freedom on Martinique and Guadeloupe (Paris decree 27 April) | 1647 / nearly 800 in August 1791 / 1 August 1834 / 23 and 27 May 1848 CE | Ligon; Ferrer; Beckles et al.; Jennings (`wh-730`, `undatable`) |
| Chattel slavery: Virginia rule / Brazil ends it / Slavery Convention / Mauritania bans it, makes it a crime | 1662 / 1888 / 25 September 1926 / 1981, 2007 CE | Morgan; Schmidt-Nowara; Hargrove; UN report of 2023 (`wh-731`) |
| Slave codes: Barbados / Jamaica / Code Noir / South Carolina / Virginia / ended | 27 September 1661 / 1664 and 1684 / March 1685 / 1691 / 1705 / 1848 (French colonies), 1865 (South Carolina) CE | Handler; Rugemer; Niort; Jennings (`wh-732`) |
| Slave rebellions: Spartacus / Zanj / Saint-Domingue to Haitian independence | 73 – 71 BCE / 869 – 883 CE / 1791 – 1804 CE | OpenStax; Medievalists.net; Geggus; Schmidt-Nowara (`wh-733`) |
| Maroons: Palmares destroyed / Jamaican treaties (Leeward dated 1 March 1738 Old Style, 1739 New Style; Windward 23 June, 1739 as printed, 1740 by its order) / Ndyuka and Saramaka treaties | 1694 / 1739 – 1740 / 1760 and 1762 CE | Orlandi; treaty text; Dallas; Craig; Bilby and N’Diaye (`wh-734`) |
| Asiento: first licences / first contract / Portuguese era / British contract signed at Madrid / given up | 1518 / 1528 / 1595 – 1640 / 26 March 1713 / 1748 – 1750 CE | Martineau; Saupin; Scelle; Wheat; García de León; Paul (`wh-735`) |
| Royal African Company: chartered / trade opened / captives / replaced | 27 September 1672 (Old Style) / 24 June 1698 / about 150,000 to 1722, about 165,000 to 1731 / 1752 CE | National Archives; Act of 1697; Horrigan; Pettigrew; Law (`wh-736`) |
| Kingdom of Dahomey: founded / Allada, Whydah won / tributary of Oyo / free of Oyo / Abomey falls / king yields | c. 1600 – 1650 / 1724, 1727 / 1730 or 1747 / 1823 / 17 November 1892 / January 1894 CE | Law; Lépine; Solly; Lucas (`wh-737`) |
| Ashanti Empire: Feyiase / MacCarthy killed / Kumasi burned / annexed / Prempeh returns / Asantehene restored | 1701 / January 1824 / February 1874 / 26 September 1901 (order) / 1924 / 1935 CE | McCaskie; Claridge; V&A; <i>London Gazette</i> (`wh-738`) |
| Indian Ocean slave trade: estimates start / sea export banned / abolition decree on Zanzibar | 800 CE (true beginning unknown) / 5 June 1873 / 1897 CE | Boston University tables; treaty text; Liebst (`wh-739`; `undatable`) |
| Trans-Saharan slave trade: estimates start / Ottoman ban / last traffic to Libya | 650 CE (true beginning unknown) / 1857 / late 1920s CE | Boston University tables; Montalbano (`wh-740`; `undatable`) |
| Abolitionism: Germantown protest / London committee / British trade ban / British colonies Act, in force / Martinique, Guadeloupe (Paris decree 27 April) / United States / Cuba / Brazil | 1688 / 22 May 1787 / 25 March 1807 / 28 August 1833, 1 August 1834 / 23 and 27 May 1848 / 6 December 1865 / 1886 / 13 May 1888 CE | NPS; Clarkson; the Acts; Bank of England; Jennings; National Archives; Schmidt-Nowara; FAPESP (`wh-741`) |
| Olaudah Equiano: born (his account) / freed / Narrative / died | 1745 / 10 July 1766 / 1789 / 31 March 1797 CE (baptised 9 February 1759 as from Carolina) | the *Narrative*; Carey; Shillington; Westminster Abbey (`wh-742`) |
| Slave Trade Act 1807: Commons vote / royal assent / in force / last lawful landing / felony | 23 February 1807 / 25 March 1807 / 1 May 1807 / 1 March 1808 / 14 May 1811 CE | the Act; Hansard; Haslam (`wh-743`) |
| Creolisation: the word creole / the term itself | in use by the late 1500s / by 1850 CE | Kabir 2023; Stewart 2007 (`wh-744`) |
| African diaspora: the phrase / African-born people outside Africa / largest community / Atlantic captives embarked / landed | in wide use from the 1950s and 1960s / about 21 million in 2024 (UN) / Brazil, about 105 million in 2015 (World Bank projection, mixed descent counted; only Nigeria has more) / about 12.5 million, 1501–1866 / about 10.7 million | Zeleza 2005; Muenz and Yaryyeva 2025; Freire et al. 2018; SlaveVoyages; Eltis 2007 (`wh-745`) |
| Enlightenment (convention): usual start / *Encyclopédie* / Kant’s essay / usual end | 1715 / 1751 – 1772 / 1784 / 1789 CE (others 1685 – 1815 or about 1750 – 1790) | Boqueho and Larané; Bristow; HISTORY.com; Jones (`wh-746`) |
| John Locke: born / exile / *Essay* and *Two Treatises* / died | 29 August 1632 / 1683 – 1689 / 1689 (title pages 1690) / 28 October 1704 CE (Old Style) | Uzgalis (SEP); Laslett; Klocker; Colie (`wh-747`) |
| Montesquieu: born / *Persian Letters* / office given up / *Spirit of the Laws* / died | 18 January 1689 / 1721 / 7 July 1726 / 1748 / 10 February 1755 CE | Cadilhon; Kingston; Bok (`wh-748`) |
| Voltaire: born / *Candide* / *Treatise on Toleration* / died | 21 November 1694 / 1759 / 1763 / 30 May 1778 CE | Shank; Cronk; Tallentyre (`wh-749`) |
| Jean-Jacques Rousseau: born / left Geneva / Dijon prize / *Discourse on Inequality* / *Social Contract* / died | 28 June 1712 / March 1728 / 1750 / 1755 / 1762 / 2 July 1778 CE | Delaney; Bertram; Riley; Morley (`wh-750`) |
| Encyclopédie: text volumes / plates | June 1751 – December 1765 / 1762 – 1772 CE | ARTFL after Kafker; Leca-Tsiomis (`wh-751`) |
| Enlightened absolutism: main rulers / French phrase / scholarly term | 1740 – 1796 / c. 1760 / 1847 CE | Encyclopedia of the Early Modern World; Hartung (`wh-752`) |
| American Revolution: Stamp Act passed / Tea Party / Declaration / Treaty of Paris | 22 March 1765 / 16 December 1773 / 4 July 1776 / 3 September 1783 CE | Avalon Project; Countryman; National Archives (`wh-753`) |
| Declaration of Independence: Lee motion / vote carried / adopted / mostly signed | 7 June / 2 July / 4 July / 2 August 1776 CE | National Archives; National Park Service (`wh-754`) |
| American Revolutionary War: began / French alliance signed / Yorktown fell / treaty signed | 19 April 1775 / 6 February 1778 / 19 October 1781 / 3 September 1783 CE (Yorktown siege from 28 September) | Anderson; State Department historian; American Battlefield Trust; Avalon Project (`wh-755`) |
| US Constitution: signed / ninth state / legal start / Bill of Rights | 17 September 1787 / 21 June 1788 / 4 March 1789 / 15 December 1791 CE (quorums 6 April 1789) | National Archives (`wh-756`) |
| French Revolution: Estates opened / Bastille / monarchy ended / Brumaire coup | 5 May 1789 / 14 July 1789 / 21 September 1792 / 9 November 1799 CE | Versailles; Anderson; Lentz (`wh-757`) |
| Storming of the Bastille: stormed / anniversary fête / holiday law | 14 July 1789 / 14 July 1790 / 6 July 1880 CE | Musée Carnavalet; Library of Congress (`wh-758`) |
| Declaration of the Rights of Man: voted / royal assent / in constitution | 20 – 26 August 1789 / 5 October 1789 / 3 September 1791 CE | Élysée; Library of Congress; Anderson (`wh-759`) |
| Reign of Terror: Tribunal / Committee / Law of Suspects / Prairial law / 9 Thermidor / Robespierre executed | 10 March 1793 / 6 April 1793 / 17 September 1793 / 10 June 1794 / 27 July 1794 / 28 July 1794 CE | Parcours Révolution; the Convention’s decrees; EBSCO (`wh-760`) |
| Maximilien Robespierre: born / joined the Committee / Terror speech / Supreme Being festival / Prairial law / died | 6 May 1758 / 27 July 1793 / 5 February 1794 / 8 June 1794 / 10 June 1794 / 28 July 1794 CE | Jones and Macdonald; Archontology; Parcours Révolution (`wh-761`) |
| Napoleon: born / Brumaire / empire proclaimed / abdications / died | 15 August 1769 / 9 – 10 November 1799 / 18 May 1804 / 6 April 1814 and 22 June 1815 / 5 May 1821 CE | Encyclopedia of World Biography; Château de Fontainebleau; Lugli et al. (`wh-762`) |
| Napoleonic Wars: Britain declares war / Austerlitz / Leipzig / Waterloo / Second Treaty of Paris | 18 May 1803 / 2 December 1805 / 16 – 19 October 1813 / 18 June 1815 / 20 November 1815 CE | International Encyclopedia of the Social Sciences; National Army Museum; Esdaile; Encyclopedia.com, Treaties of Paris (`wh-763`) |
| Napoleonic Code: drafted / promulgated / rule on employers’ word dropped / slavery beside it ends / marital power ends | August 1800 – January 1801 / 21 March 1804 / 1868 / 1848 / 1938 CE (2,281 articles) | Department of Justice Canada; Halpérin; Scalise (`wh-764`) |
| Battle of Waterloo: Ligny / battle / Napoleon abdicates | 16 June / 18 June / 22 June 1815 CE (first attack about 11:30 AM, Prussians about 4:30 PM) | National Army Museum; Siborne; Encyclopedia of World Biography (`wh-765`) |
| Congress of Vienna: met / secret treaty / slave trade declaration / Final Act | September 1814 – June 1815 / 3 January 1815 / 8 February 1815 / 9 June 1815 CE | Sluga; Webster; Lesaffer (`wh-766`) |
| Haitian Revolution: rising / emancipation (Sonthonax) / abolition (Convention) / Vertières / independence | 22 August 1791 / 29 August 1793 / 4 February 1794 / 18 November 1803 / 1 January 1804 CE | Eddins; Assemblée nationale; Fick (`wh-767`) |
| Toussaint Louverture: born / joined France / constitution / seized / died | c. 1743 (sources 1737 – 1756) / May or June 1794 / July 1801 / June 1802 / 7 April 1803 CE | Girard; Hazareesingh; Fick (`wh-768`) |
| Spanish American wars of independence: Bayonne / Caracas junta / Hidalgo’s rising / war to the death / Ayacucho / Callao fell | May 1808 / 19 April 1810 / September 1810 / 15 June 1813 / 9 December 1824 / January 1826 CE | OpenStax; Robertson; Fisher (`wh-769`) |
| Simón Bolívar: born / Boyacá / president of Colombia / dictatorship decree / left office / died | 24 July 1783 / 7 August 1819 / 17 December 1819 / 27 August 1828 / 4 May 1830 / 17 December 1830 CE | Encyclopedia of World Biography; Robertson; Acevedo and Villamizar (`wh-770`) |
| José de San Martín: born / Chacabuco / Peru proclaimed / Protector / met Bolívar / died | 25 February 1778 / 12 February 1817 / 28 July 1821 / 3 August 1821 – 20 September 1822 / 26–27 July 1822 / 17 August 1850 CE | Criscenti; Robertson; Hall (`wh-771`) |
| Mexican War of Independence: Grito / Plan of Iguala / Córdoba treaty / capital entered | 16 September 1810 / 24 February 1821 / 24 August 1821 / 27 September 1821 CE (Hidalgo shot 30 July 1811; 31 July in two sources) | Tenenbaum; Robertson; Priestley (`wh-772`) |
| Revolutions of 1848: Palermo / French republic / slavery abolished in the French colonies / Hungarian army surrenders | 12 January 1848 / 24 February 1848 / 27 April 1848 / 13 August 1849 CE (Prussian king refuses the crown April 1849; Venice surrenders 22 – 27 August 1849; freedom in Martinique 23 May, Guadeloupe 27 May, Guiana 10 August, Réunion 20 December 1848) | Cook; Sperber; Jennings (`wh-773`) |
| Liberalism (concept, undatable): Locke’s <i>Two Treatises</i> printed / ‘liberal’ as a political name in Spain / Mill’s <i>On Liberty</i> | 1689 / about 1810 / 1859 CE | Uzgalis; García Godoy; Mill (`wh-774`) |
| Nationalism (concept, undatable): takes shape in Europe / Italy united / Germany united / Wilson’s Fourteen Points | by the 1790s / 1861 / 1871 / 8 January 1918 CE | Ford; Baycroft; Wilson (`wh-775`) |
| Industrial Revolution: usual span (a convention) / Ashton's title / Toynbee's lectures | 1760 – 1840 / 1760 – 1830 / October 1881 – May 1882 CE | Toynbee; Schrumpf (`wh-776`) |
| British Agricultural Revolution: an early dating / a middle dating / a later dating | 1560 – 1767 / c. 1660 – 1760 / c. 1750 – 1850 CE | Kerridge in Overton; Munro; Overton (`wh-777`) |
| Enclosure (England and Wales): first recorded / main wave by act / General Act | late 12th century / 1750 – 1830 / 1801 CE | Reed; Heldring, Robinson and Vollmer; Slater (`wh-778`) |
| Steam engine: Hero’s device / Savery’s patent / Newcomen’s engine / Watt’s patent | 1st century / 25 July 1698 / 1712 / 5 January 1769 CE | British Library; Smiles; Ashworth; Russell (`wh-779`) |
| James Watt: born / condenser patent / partnership with Boulton / died | 19 January 1736 (Old Style) / 5 January 1769 / 1 June 1775 / 25 August 1819 CE | Tann; Russell; Smiles (`wh-780`) |
| Spinning jenny: invented (Baines) / (Styles) / (Arkwright) / patented | c. 1764 / c. 1766 / 1767 / July 1770 CE | Baines; Allen; Styles; Monaghan (`wh-781`) |
| Factory system: Derby silk mill built / Cromford mill begun / Factory Act with inspectors | c. 1717 – 1721 / August 1771 / 1833 CE | Derbyshire HER; Derwent Valley Mills; Burns (`wh-782`, `undatable`) |
| Coal mining: regular fuel in Xinjiang / Mines Act / British peak / world output over 9 billion tonnes | about 3,600 years ago / 1842 / 1913 / 2024 CE | Qiu et al.; National Coal Mining Museum; Ritchie; Dawn (`wh-783`, `undatable`) |
| Bessemer process: patented / announced (13 August in Bishop, 11 August in Holappa and Carlberg) / steady success in Sweden / basic lining (ready for industry 1879) | 17 October 1855 / 11 or 13 August 1856 / July 1858 / 1878 CE | Bishop; Holappa; Carlberg; Torén et al. (`wh-784`) |
| Railway: guided mine trucks described / Trevithick’s run at Penydarren / Middleton / Stockton and Darlington opened / Liverpool and Manchester opened | 1556 / 21 February 1804 / 1812 / 27 September 1825 / 15 September 1830 CE | Agricola; Lewis; Grace’s Guide; Stockton Heritage; Science and Industry Museum (`wh-785`, `undatable`) |
| Stephenson's Rocket: built / trials / Huskisson killed / to museum | 1829 / 6 – 14 October 1829 / 15 September 1830 / 1862 CE | NRM; Lee; Fyfe; Hopkins (`wh-786`) |
| Bridgewater Canal: first Act / first coal boat / reached Runcorn | 23 March 1759 / 17 July 1761 / spring 1776 CE | the Company; Smiles (`wh-787`) |
| Urbanisation: Britain mostly urban / world city share | by 1851 / 20% in 1950, 45% in 2025 | Davenport; UN 2025 (`wh-788`) |
| Child labour: first mill act / mill age limit / Mines Act / estimate | 1802 / 1833 / 1842 / 138 million in 2024 CE | statutes; NCM; UNICEF and ILO (`wh-789`) |
| Factory Acts: first act / inspectors / women’s hours / Ten Hours Act | 22 June 1802 / 29 August 1833 / 6 June 1844 / 8 June 1847 CE; the ten-hour limit from 1 May 1848 | the statutes (`wh-790`) |
| Luddite: outbreak at Arnold / Frame-Breaking Act / Rawfolds attack / York hangings / Loughborough raid | 11 March 1811 / 20 March 1812 / 11 April 1812 / 8 and 16 January 1813 / 28 June 1816 CE | Randall; the Hammonds; the Act (`wh-791`) |
| Trade union: British ban / ban lifted / Trade Union Act / legal in France / ILO treaty (`undatable`) | 1799 and 1800 / 1824 / 29 June 1871 / 1884 / 9 July 1948 CE | Docherty; the Acts; ILO (`wh-792`) |
| Karl Marx: born / <i>Manifesto</i> / <i>Capital</i> vol. 1 / died | 5 May 1818 / February 1848 / September 1867 / 14 March 1883 CE | Encyclopedia.com; English Heritage; Engels (`wh-793`) |
| The Communist Manifesto: congress / published / in English | 29 November – 8 December 1847 / late February 1848 / 1850 CE | <i>St. James Encyclopedia</i>; Hobsbawm; Flett (`wh-794`) |
| Socialism: ‘socialist’ first known in English (an unrelated Italian use in 1803) | 1827 CE | Hodgson; <i>New Dictionary of the History of Ideas</i> (`wh-795`) |
| Second Industrial Revolution: usual span / early use of the phrase | 1870 – 1914 (other accounts start in the 1850s or 1865 and run to the 1930s) / 1915 CE, standard from the 1960s | Mokyr; Christensen; Hull; Geddes (`wh-796`) |
| Electrification: Godalming supply / Holborn Viaduct / Brighton / Pearl Street began service | September 1881 (given up three years later) / 12 January 1882 / February 1882 / 4 September 1882 CE (customers charged only from early 1883; the card is `undatable`) | IET; Lamb; Edison Papers (`wh-797`) |
| Electrical telegraph: Gauss and Weber / Cooke and Wheatstone’s patent / Morse’s line / lasting Atlantic cable | May 1833 / June 1837 (10 or 12 June, sources differ) / 24 May 1844 / 27 July 1866 CE (Schilling: a model by 1830, the date 1832 is doubtful) | Göttingen University; Roberts; Fahie; US Senate; Fessenden (`wh-798`) |
| Steamship: Charlotte Dundas / Fulton’s voyage / Sirius and Great Western at New York / Great Britain launched | 1802 / 17 August 1807 / 22 and 23 April 1838 / 1843 CE (the card is `undatable`) | RMG; Wiggins; Smil; Hatton (`wh-799`) |
| Suez Canal: digging began / blessed at Port Said / opened / Egypt’s shares sold to Britain / company nationalised / closed by war | 25 April 1859 / 16 November 1869 / 17 November 1869 / 25 November 1875 / 26 July 1956 / 1967 – 1975 CE | Piquet, BnF; Nicole; Hefler; Foreign Office Historians; Goldschmidt (`wh-800`, `wh-977`) |
| Nation state (concept, undatable): Italy united / Germany united / Greek–Turkish exchange signed / Westphalia, disputed origin | 1861 / 1871 / 30 January 1923 / 1648 CE | Kinder; Office of the Historian; Schwartz; Osiander (`wh-801`) |
| Unification of Italy: war began / proclaimed / Venetia ceded / Rome taken | 26 April 1859 / 17 March 1861 / 3 October 1866 / 20 September 1870 CE | King; Osborne; Hertslet; Davis (`wh-802`) |
| Giuseppe Garibaldi: born / Marsala landing / Teano meeting / died | 4 July 1807 / 11 May 1860 / 26 October 1860 / 2 June 1882 CE | Monsagrati (Treccani); Davis (`wh-803`) |
| Unification of Germany: span / Königgrätz / northern union / proclaimed / constitution | 1866 – 1871 / 3 July 1866 / 1867 / 18 January 1871 / 16 April 1871 CE | German History in Documents and Images; Rogasch and Scriba; Hertslet (`wh-804`) |
| Otto von Bismarck: born / Prussian premier / chancellor / died | 1 April 1815 / from 23 September 1862 / 21 March 1871 – 20 March 1890 / 30 July 1898 CE (resignation offered 18 March 1890) | Blume, Deutsches Historisches Museum (`wh-805`) |
| Franco-Prussian War: declared / Sedan battle and capitulation / siege of Paris / Frankfurt treaty | 19 July 1870 / 1 – 2 September 1870 / 19 September 1870 – 28 January 1871 / 10 May 1871 CE | Moltke; German History in Documents and Images; Hertslet (`wh-806`) |
| Austria-Hungary: Compromise / coronation in Hungary / Bosnia occupied, annexed / Karl gives up state affairs | 1867 / 8 June 1867 / 1878, 1908 / 11 November 1918 CE | Gruber (World of the Habsburgs); Georg; World of the Habsburgs (`wh-807`) |
| Tanzimat: Gülhane decree / reform edict / constitution as the usual end | 3 November 1839 / 18 February 1856 / 23 December 1876 CE (some histories carry it into Abdülhamid II’s reign) | Hertslet; Aytekin; Elfenbein (`wh-808`) |
| Crimean War: Russians enter the Principalities / Ottoman declaration of war / British and French declaration / siege of Sevastopol / Treaty of Paris | 3 July 1853 / 4 October 1853 / 28 March 1854 / 17 October 1854 – 9 September 1855 / 30 March 1856 CE (New Style; Old Style is 12 days earlier) | Köremezli; Sorokina; National Army Museum; Hertslet (`wh-809`) |
| Serfdom: Russian law code / landowners’ serfs among country people / end in Prussia / end in Russia | 1649 / about 55% in 1783 / 1807 / 3 March 1861, 19 February Old Style | Markevich and Zhuravskaya; Kornilov; Zakharov and others; Wallace (`wh-810`) |
| Emancipation reform of 1861: signed / read out / payments end | 19 February (Old Style) = 3 March 1861 / 5 March (Old Style) = 17 March 1861 / January 1907 CE | Wallace; Kropotkin; Kornilov (`wh-811`) |
| American Civil War: began / Lee surrenders / Smith signs / Watie surrenders / declared over / slavery abolished | 12 April 1861 / 9 April 1865 / 2 June 1865 / 23 June 1865 / 20 August 1866 / 6 December 1865 CE | Freedmen and Southern Society Project; Plante; Texas State Library; National Archives (`wh-812`) |
| Abraham Lincoln: lived / in office / Emancipation Proclamation | 12 February 1809 – 15 April 1865 / 4 March 1861 – 15 April 1865 / 1 January 1863 CE | National Park Service; the Freedmen and Southern Society Project (`wh-813`) |
| Emancipation Proclamation: shown to cabinet / preliminary / final | 22 July 1862 / 22 September 1862 / 1 January 1863 CE | National Park Service; the Freedmen and Southern Society Project; National Archives (`wh-814`) |
| Reconstruction era: usual dating / its presidential stage / 14th Amendment / 15th Amendment | 1865 – 1877 / 1865 – 1867 / 9 July 1868 / 3 February 1870 CE | Foner; National Archives; House Office of the Historian (`wh-815`) |
| Manifest destiny: phrase in print / made famous over Oregon / Mexican cession | July – August 1845 / 27 December 1845 / 2 February 1848 CE | the Democratic Review; Scholnick; National Archives (`wh-816`) |
| Trail of Tears: Removal Act / Choctaw removal / Cherokee removal | 28 May 1830 / 1831 – 1833 / May 1838 – March 1839 CE | Library of Congress; Encyclopedia of Arkansas; National Park Service (`wh-817`) |
| Women’s suffrage: Seneca Falls / New Zealand / Britain in part / United States | 1848 / 19 September 1893 / 6 February 1918 / 18 August 1920 CE (no beginning or end agreed: undatable) | National WWI Museum; Ministry for Women; Crawford; National Archives (`wh-818`) |
| Mary Wollstonecraft: lived / <i>Rights of Men</i> / <i>Rights of Woman</i> | 27 April 1759 – 10 September 1797 / November 1790 / 1792 CE | Stanford Encyclopedia; Godwin (`wh-819`) |
| Sanitary movement: Chadwick’s report / first Public Health Act / Great Stink / later Acts | July 1842 / 1848 / summer 1858 / 1872 and 1875 CE (no beginning or end agreed: undatable) | Chadwick; Bastos; Hansard; Nosrati and others; Nagashima (`wh-820`) |
| Germ theory of disease | none: `undatable`; Semmelweis 1847, Snow 1854, Lister 1867, Koch 1876 and 24 March 1882 stand in the text by their owners | Cavaillon and Legout; Lister; Nobel biography; Sravanthi (`wh-821`) |
| Charles Darwin: born / *Beagle* voyage / joint papers / *Origin* published / died | 12 February 1809 / 27 December 1831 – 2 October 1836 / 1 July 1858 / 24 November 1859 / 19 April 1882 CE | Westminster Abbey; the *Autobiography*; the Darwin Correspondence Project; Freeman (`wh-822`) |
| On the Origin of Species: published / “survival of the fittest” added / sixth edition | 24 November 1859 (offered to the trade 22 November) / 1869, fifth edition / February 1872 CE | Freeman; the Darwin Correspondence Project (`wh-823`) |
| Compulsory education | none: `undatable`; Weimar 1619, Prussia 12 August 1763, Massachusetts 1642 and 1852, Japan 4 September 1872, England 26 August 1880, France 28 March 1882 are in the prose | the decree; Cubberley; Katz; the statutes; the Japanese education ministry (`wh-824`) |
| Penny press: first issue of the *Sun* | 3 September 1833 CE | O'Brien (`wh-825`) |
| Moon hoax in the *Sun* | 25 – 31 August 1835 CE | Salas Abad; O'Brien (`wh-825`) |
| Penny press: end of the British newspaper stamp | passed mid-June 1855, in force at the end of June | Fox Bourne; Liverpool Newspaper Heritage (`wh-825`) |
| New Imperialism: usual dates / Africa held by colonial powers | c. 1870 – 1914 CE, a convention (1871 – 1914 Wadsworth, 1875 – 1914 Encyclopedia of Western Colonialism) / 10.8% in 1876, 90.4% in 1900 | Wadsworth; Encyclopedia of Western Colonialism; Lenin, from Supan (`wh-826`) |
| Scramble for Africa: usual dates / Africa held / Berlin Conference / Adwa | c. 1880 – 1914 CE, a convention / 10.8% in 1876, 90.4% in 1900 / 15 November 1884 – 26 February 1885 / 1 March 1896 CE | Reid; Uzoigwe; Lenin, from Supan; Long and Schulz; Jonas (`wh-827`) |
| Berlin Conference: opened / Act signed | 15 November 1884 / 26 February 1885 CE | Long and Schulz; Hertslet (`wh-828`) |
| Congo Free State: existed | 1 July 1885 – 15 November 1908 CE | Keith (`wh-829`) |
| Cecil Rhodes: born / Cape premier / died | 5 July 1853 / 17 July 1890 – January 1896 / 26 March 1902 CE | Williams; Stead (`wh-830`) |
| Anglo-Zulu War: ultimatum / invasion to Ulundi / king captured | 11 December 1878 / 11 January – 4 July 1879 / 28 August 1879 CE | Colenso; National Army Museum; South African History Online (`wh-831`) |
| Second Boer War: fought / Pretoria taken | 11 October 1899 – 31 May 1902 / 5 June 1900 CE | Pretorius; the peace treaty (`wh-832`) |
| Battle of Adwa: treaty of Wuchale / battle / peace | 2 May 1889 / 1 March 1896 / 26 October 1896 CE | Hertslet; Davis (`wh-833`) |
| Herero and Nama genocide: years / rising / Waterberg / order / Nama rise / order withdrawn / war declared over / German statement | 1904–1908 / 12 January 1904 / 11 August 1904 / 2 October 1904 / 3 October 1904 / 9 December 1904 / 31 March 1907 / 28 May 2021 CE | Gewald; Graf; Bundestag WD; South African History Online (`wh-834`) |
| Maji Maji Rebellion: outbreak / Kinjikitile hanged / Mahenge / end | late July 1905 / 4 August 1905 / 30 August 1905 / August 1907 CE | Wright; Götzen (`wh-835`) |
| Battle of Plassey: fought / Siraj ud-Daulah killed | 23 June 1757 / 2 July 1757 CE | National Army Museum; Clive’s letter of 26 July 1757 (`wh-836`) |
| British Raj: proclamation / Empress of India / dominions | 1 November 1858 / 1 January 1877 / 15 August 1947 CE | Keith; Library of Congress; Indian Independence Act 1947 (`wh-837`) |
| Indian Rebellion of 1857: began / Delhi stormed / Gwalior retaken / peace proclaimed | 10 May 1857 / 14 September 1857 / 19 June 1858 (fort 20 June) / 8 July 1859 CE | National Army Museum; Holmes; Imperial Gazetteer (`wh-838`) |
| Indian National Congress: founded / swaraj asked for / Surat split | 28 December 1885 / December 1906 / 27 December 1907 CE | Besant; Ranjan; Nevinson (`wh-839`) |
| Opium Wars: first / Nanjing treaty / second / Summer Palace burned / Convention of Peking | 3 November 1839 – 29 August 1842 / 29 August 1842 / 8 October 1856 – 24 October 1860 / 18 October 1860 / 24 October 1860 CE | Morse; Perdue; Perdue and Sebring; Mayers (`wh-840`) |
| Unequal treaties in China: first treaty / slogan / given up by Britain and the USA | 29 August 1842 / 1923 / 11 January 1943; Japan’s foreign courts ended 1899 | Perdue; Tse; Ma; NDL (`wh-841`) |
| Taiping Rebellion: kingdom proclaimed at Jintian / Nanjing taken / Nanjing retaken | 11 January 1851 / 19 March 1853 / 19 July 1864 | Theobald; Kikuchi; Têng dates the outbreak July 1850 (`wh-842`) |
| Boxer Rebellion: rising spreads / legations siege / Protocol signed | 1899 (first attacks 1898 by Perdue and Sebring) / 20 June – 14 August 1900 / 7 September 1901 | Klein; Perdue and Sebring; the Protocol (`wh-843`) |
| Meiji Restoration: palace coup / Boshin War ended / domains ended | 3 January 1868 / 27 June 1869 / 29 August 1871 | Wachutka; Seizelet; Nippon.com (`wh-844`) |
| Zaibatsu: Mitsubishi’s first firm / Mitsui’s holding company / break-up plan approved | 1870 / 1909 / 6 November 1945 | Mitsubishi Electric; Okazaki; SCAPIN-244 (`wh-845`) |
| First Sino-Japanese War: naval clash / war declared / Port Arthur taken / treaty signed / powers’ note | 25 July 1894 / 1 August 1894 / 21 November 1894 / 17 April 1895 / 23 April 1895 CE | JACAR; Morse; the treaty text; Zachmann (`wh-846`) |
| Russo-Japanese War: fighting began / war declared / Port Arthur surrendered / Tsushima / treaty signed | 8 February 1904 (26 January Old Style) / 10 February 1904 / 2 January 1905 / 27 – 28 May 1905 / 5 September 1905 CE | Dower; Raichurkar; Kowner; the treaty text (`wh-847`) |
| Cash crops: Virginia tobacco / Java’s forced system / Gold Coast leads in cocoa / cocoa hold-up | 1612 / 1830s – 1870s / 1911 / November 1937 – April 1938 CE | NPS; de Zwart and others; Amoah-Boampong (`wh-848`) |
| Indian indenture system: first colony / banned / reopened / abolished / Fiji cancelled | 1834 (Mauritius) / 1838 / 1842 / 12 March 1917 / 2 January 1920 CE | Lal; National Archives; Hansard (`wh-849`) |
| Uganda Railway: construction / Nairobi depot / reached the lake / Maasai moved / Koitalel killed | 1896 – 1901 / 1899 / 20 December 1901 / 1904 – 1905 / October 1905 CE | Jedwab; the Memoranda of 1902; Hughes; Ashly (`wh-850`) |
| Christian mission: Church of the East in China / London Missionary Society / Crowther consecrated | 635 / 1795 / 29 June 1864 CE | Sun; Karmawan; Page (`wh-851`) |
| Settler colonialism: Algiers taken / Natives Land Act / Wolfe’s book | 5 July 1830 / 19 June 1913 / 1999 CE | Bennoune; SAHO; Kohn and Reddy (`wh-852`) |
| First Fleet: sailed / arrived / flag raised / smallpox | 13 May 1787 / 18 – 20 January 1788 (Botany Bay) / 26 January 1788 (Sydney Cove) / April 1789 CE | Phillip’s Voyage; HRNSW (`wh-853`) |
| Treaty of Waitangi: signed / proclaimed | 6 February 1840 / 21 May 1840 CE | the Waitangi Tribunal; Buick (`wh-854`) |
| Scientific racism: Blumenbach / eugenics named / Nazi sterilisation law / UNESCO statement | 1775 / 1883 / 14 July 1933 / July 1950 CE | SEP; Mohsen; USHMM; UNESCO (`wh-855`) |
| European emigration: estimate / recorded departures / Irish famine flight / US literacy test, quotas | 1860 – 1914 / 1846 – 1924 / 1845 – 1855 / 1917, 1921, 1924 CE | Strikwerda; Ferenczi; Ó Murchadha; Office of the Historian (`wh-856`) |
| Overseas Chinese: Batavia massacre / Convention of Peking / US Exclusion Act / Qing ban ends | October 1740 / 24 October 1860 / 6 May 1882 / 1893 CE | Blussé (Leiden); treaty text; National Archives; Han (`wh-857`) |
| Immigration to Argentina: Age of Mass Migration (convention of economic historians) / constitution / about 6 million Europeans | 1850 – 1913 / 1 May 1853 / roughly 1870 – 1930 CE | Pérez; Wallace; Maier (`wh-858`) |
| War of the Pacific: Antofagasta seized / war declared / Lima entered / Treaty of Ancón / Bolivian truce / peace with Bolivia | 14 February 1879 / 5 April 1879 / 17 January 1881 / 20 October 1883 / 4 April 1884 / 1904 CE | Marini; Markham; Tacna-Arica award; FRUS (`wh-859`) |
| Caudillo: Rosas first governor / fell; Páez leaves Gran Colombia; Carrera rules Guatemala; Santa Anna overthrown; Franco’s title ends with his death | 1829 / 1852; 1830; 1839 – 1865; 1855; 1975 CE | Wallace; Roithmann; García Calderón; Carter; Lincoln Papers; SNL (`wh-860`) |
| Mexican Revolution: rising called / Constitution / end by convention (Obregón sworn in at midnight, term from 1 December) | 20 November 1910 / 5 February 1917 / 30 November 1920 CE | Haggerty, *Mexico: A Country Study*; Archontology (`wh-861`) |
| Lei Áurea: Free Womb Law / signed | 28 September 1871 / 13 May 1888 CE | Jarvis to Bayard, FRUS 1888; Fischer and Grinberg (`wh-862`) |
| Qajar Iran: Zand ruler beaten / founder crowned / constitution signed / dynasty abolished | 1794 / 1796 / 30 December 1906 / 31 October 1925 CE | Bakhash; Sykes; FRUS 1925 (`wh-863`) |
| Chulalongkorn: born / king / crowned in his own right / Laos ceded / died | 20 September 1853 / 1 October 1868 / 16 November 1873 / 3 October 1893 / 23 October 1910 CE (24 October in Wood) | *Encyclopedia of World Biography*; Nguyen and Bui; FRUS 1893 (`wh-864`) |
| Young Turk Revolution: Niyazi’s revolt / ultimatum / constitution restored / parliament / mutiny / sultan deposed / coup | 3 July (4 July in consular reports) / 23 July / 24 July / 17 December 1908 / 13 April / 27 April 1909 / 23 January 1913 CE | Shidara; Psilos; Buxton; Akşin; Ahmetoğlu; FRUS 1908–1909 (`wh-865`) |
| Zionism: <i>Der Judenstaat</i> / First Zionist Congress / Israel declared | 14 February 1896 / 29 – 31 August 1897 / 14 May 1948 CE | Herzl; Deutsch; the Declaration (`wh-866`) |
| Gold standard: Britain resumes / Germany adopts / Britain leaves / United States leaves | 1821 / 1871 – 1873 / 21 September 1931 / 20 April 1933 CE | Hetzel; Keynes; Morrison; Richardson et al. (`wh-867`) |
| Transatlantic telegraph cable: first completed / royal message / lasting link | 5 August 1858 / 16 August 1858 / 27 July 1866 CE | Bright; World Heritage Ireland; Fessenden (`wh-868`) |
| World's fair: Great Exhibition / convention on exhibitions | 1 May – 11 October 1851 / 22 November 1928 CE | V&A; Geppert (`wh-869`) |
| Great power: term new at the Congress of Vienna / France joins the four / UN permanent five | 1814–1815 / 1818 / 24 October 1945 CE | LaRoche; Hertslet; United Nations (`wh-870`) |
| First World War: first declared / United States joins / armistice / treaty signed | 28 July 1914 / 6 April 1917 / 11 November 1918 / 28 June 1919 CE | Library of Congress; Powell (`wh-871`) |
| Triple Entente: France–Russia / Britain–France / Britain–Russia / alliance signed in London | 4 January 1894 / 8 April 1904 / 31 August 1907 / 5 September 1914 CE | Keleher and King; Avalon Project; Foreign Office historians; Hansard 1915 (`wh-872`) |
| Assassination of Archduke Franz Ferdinand / Austria-Hungary declares war on Serbia | 28 June 1914 / 28 July 1914 CE | Fay; Myers; Library of Congress (`wh-873`) |
| July Crisis: murder / blank cheque / ultimatum / Russian general mobilisation / Britain at war | 28 June / 5–6 July / 23 July / 30 July / 4 August 1914 CE | Fay; Collected Diplomatic Documents (`wh-874`) |
| Schlieffen Plan: memorandum dated / finished (O’Neil) / German troops enter Belgium / defeat at the Marne, retreat ordered | December 1905 / February 1906 / 4 August 1914 / 5–12 September 1914, 9 September 1914 CE | the memorandum (GHDI); O’Neil; Collected Diplomatic Documents; National Army Museum; Tyng (`wh-875`) |
| Western Front: trench line formed / Allied attacks, largest from 8 August / armistice | September – November 1914 / 18 July 1918, 8 August 1918 / 11 November 1918 CE | Gaudet; Sinnema; Powell; Veterans Affairs Canada (`wh-876`) |
| Western Front: length | over 600 kilometres / about 700 kilometres | National Army Museum; Saint-Fuscien (`wh-876`) |
| Trench warfare: Petersburg / Russo-Japanese War / Western Front | 1864 – 1865 / 1904 – 1905 / from autumn 1914 CE | American Battlefield Trust; Dykstra; National Army Museum (`wh-877`) |
| Trench warfare: Canadian spell in the front line | 4 to 6 days, then equal spells behind | Canadian War Museum (`wh-877`) |
| First Battle of the Marne: first clashes to the Aisne / general attack / French army’s own dating | 5 – 12 September 1914 / 6 September 1914 / 6 – 11 September 1914 CE | National Army Museum; Saint-Fuscien; Musée de l’Armée (`wh-878`) |
| Battle of Verdun: fought / Fort Douaumont lost, retaken | 21 February – 18 December 1916 / 25 February, 24 October 1916 CE | the Mémorial de Verdun (`wh-879`) |
| Battle of the Somme: fought / first tanks | 1 July – 18 November 1916 / 15 September 1916 CE | the centenary programme; National Army Museum (`wh-880`) |
| Gallipoli campaign: main naval attack opens / attempt on the strait / landings / evacuation | 19 February 1915 / 18 March 1915 / 25 April 1915 / 19 December 1915 – 9 January 1916 CE | the Gallipoli Association; the National Army Museum; Winter (`wh-881`) |
| Eastern Front: Russian army crosses into East Prussia / Gorlice-Tarnów / Brusilov offensive / Treaty of Brest-Litovsk signed | 17 August 1914 / May 1915 / 4 June 1916 / 3 March 1918 CE | Walsh; LeMO; Jones; the treaty text (`wh-882`) |
| Unrestricted submarine warfare: war zone proclaimed / <i>Sussex</i> pledge / resumption | 4 February 1915 (effective 18 February) / 4 May 1916 / 1 February 1917 (announced 31 January) CE | FRUS; the Office of the Historian (`wh-883`) |
| Chemical warfare: Hague Declaration / first large gas attack / Geneva Protocol | 29 July 1899 / 22 April 1915 / 17 June 1925 CE | Avalon Project; the OPCW; the Canadian War Museum (`wh-884`) |
| Home front: Defence of the Realm Act becomes law / turnip winter / British national rationing | 8 August 1914 (Bill introduced 7 August) / 1916–1917 / 14 July 1918 CE | <i>Hansard</i>; More et al.; Gazeley and Newell (`wh-885`; `undatable`) |
| Munitionettes: Treasury Agreement / Silvertown / Chilwell | 19 March 1915 / 19 January 1917 / 1 July 1918 CE | War Cabinet Committee 1919; Historic England (`wh-886`; `undatable`) |
| Armenian genocide: arrests / deportation law announced / main killings | 24 April 1915 / 27 May 1915 / spring 1915 – autumn 1916 CE | the US Holocaust Memorial Museum; Kévorkian (`wh-887`) |
| Arab Revolt: began at Medina / at Mecca / Aqaba / Damascus | 5 June 1916 / 10 June 1916 / 6 July 1917 / 1 October 1918 CE | Hamm; the Library of Congress; Erickson; the Australian War Memorial (`wh-888`) |
| Sykes–Picot Agreement: letters / made public in Britain / San Remo | 9 and 16 May 1916 / 26 November 1917 / April 1920 CE | Grey to Cambon; Donaldson; Loevy; the Library of Congress (`wh-889`) |
| Balfour Declaration: approved / issued / in the mandate | 31 October 1917 / 2 November 1917 / 24 July 1922 CE | the letter; the Palestine Mandate; the Palestine Royal Commission (`wh-890`) |
| American entry into the First World War: war message / war declared / draft law | 2 April 1917 / 6 April 1917 / 18 May 1917 CE | Office of the Historian; Army Center of Military History (`wh-891`) |
| Armistice of 11 November 1918: talks began / signed (text) / signed (Foreign Office Historians) / ceasefire | 8 November 1918 / 11 November 1918, 5:00 AM / 11 November 1918, 5:10 AM / 11 November 1918, 11:00 AM CE | FRUS; Finn (`wh-892`) |
| Treaty of Versailles: signed / in force / reparations set | 28 June 1919 / 10 January 1920 / 27 April 1921 CE | the German Historical Museum; Luebke (`wh-893`) |
| League of Nations: came into being / first Assembly / dissolution voted / dissolved | 10 January 1920 / 15 November 1920 / 18 April 1946 / 19 April 1946 CE | the UN Office at Geneva; FRUS, annotated Covenant (`wh-894`) |
| Spanish flu: first wave / deadliest wave / third wave | from March 1918 / September–November 1918 / early 1919 CE | Taubenberger and Morens 2006 (`wh-895`) |
| Spanish flu: deaths | about 17.4 million; at least 50, perhaps 100 million | Spreeuwenberg et al. 2018; Johnson and Mueller 2002, both through Roser (`wh-895`) |
| Russian Revolution: began / tsar abdicated / Bolsheviks took power / Assembly closed | 23 February (Old Style) = 8 March / 2 March (Old Style) = 15 March / 25 October (Old Style) = 7 November 1917 / 6 January (Old Style) = 19 January 1918 CE | Wade; Rabinowitch; Nicholas II’s manifesto; Lenin’s decree (`wh-896`) |
| Vladimir Lenin: born / head of government / Red Terror / died | 10 April (Old Style) = 22 April 1870 / 26 October (Old Style) = 8 November 1917 / 5 September 1918 / 21 January 1924 CE | Read; Reed; Frame; von Geldern (`wh-897`) |
| Bolsheviks: split / Prague conference / took power / renamed | July – August 1903 / January 1912 / 25 October (Old Style) = 7 November 1917 / 8 March 1918 CE | Koenker; Coombs; Rabinowitch; the Seventh Congress (`wh-898`) |
| Russian Civil War: main war / Whites stopped at Orel / Kronstadt crushed / dead | May 1918 – November 1920 (wider count October 1917 – 1922) / October 1919 / 18 March 1921 CE / 7–10 million in 1917–21, an estimate | Raleigh; Frame; Kopisto; von Geldern (`wh-899`) |
| Soviet Union: founded / constitution / war dead / Sputnik 1 / Gorbachev resigned / dissolved | 30 December 1922 / 31 January 1924 / 26–27 million in 1941–45 / 4 October 1957 / 25 December 1991 / 26 December 1991 CE | Siegelbaum; Brainerd; NASA; Encyclopedia of Ukraine; Office of the Historian (`wh-900`) |
| Joseph Stalin: born / general secretary / died | 18 December 1878 (6 December Old Style; official birthday 21 December 1879) / 3 April 1922 / 5 March 1953 CE | Pisch, from the seminary records; Coombs; the *Encyclopedia of Ukraine* (`wh-901`) |
| Five-year plans: first plan / declared fulfilled / second plan | 1928 – 1932 / 7 January 1933 / 1933 – 1937 CE | Gregory; Stalin’s report; Cadioli (`wh-902`) |
| Holodomor: famine / exit from Ukraine and the Kuban banned | 1932 – 1933 / 22 January 1933 CE; 3.9 million extra deaths in Ukraine, estimates 2.6 to 5 million | Klid and Makuch; Werth; Levchuk et al. (`wh-903`) |
| Great Purge: show trials / Order 00447 / mass operations halted | August 1936 – March 1938 / 30 July 1937 / 17 November 1938 CE; 681,692 shot in police records of 1937–38 | Werth; Martin; Whitewood (`wh-904`) |
| Weimar Republic: proclaimed / constitution signed, in force / ended | 9 November 1918 / 11 August 1919, 14 August 1919 / 30 January 1933 CE | Jensen; the Weimar constitution (`wh-905`) |
| German hyperinflation: span (over 50% a month) / Ruhr occupied / Rentenmark issued | July 1922 – November 1923 / January 1923 / 15 November 1923 CE | Brunnermeier and others 2024; Kunzel, LeMO (`wh-906`) |
| Wall Street Crash: Dow peak / Black Thursday / Black Tuesday / Dow low | 3 September 1929 / 24 October 1929 / 29 October 1929 / 8 July 1932 CE | the Federal Reserve history; Smith 2026 (`wh-907`) |
| Great Depression: began / low point (United States) / ended (American dating) | August 1929 / March 1933 / 1941 CE; western European low 1932 | Richardson, Federal Reserve History; Klein and Otsu 2022 (`wh-908`) |
| New Deal: name / bank holiday / Recovery Act / Social Security Act / minimum wage law | 2 July 1932 / 6 March 1933 / 16 June 1933 / 14 August 1935 / 25 June 1938 CE | Roosevelt’s speech; Jabaily; National Archives; CRS R42713 (`wh-909`) |
| Fascism: first movement / power in Italy / invasion of Ethiopia | 1919 / October 1922 / 3 October 1935 CE | Forlenza 2026; Holocaust Encyclopedia; Buelli 2023 (`wh-910`) |
| Benito Mussolini: born / Fascism founded / in power / died | 29 July 1883 / 23 March 1919 / 31 October 1922 – 25 July 1943 / 28 April 1945 CE | Gentile, *Dizionario Biografico*; the Holocaust Museum (`wh-911`) |
| Adolf Hitler: born / chancellor / Führer / died | 20 April 1889 / 30 January 1933 / 2 August 1934 / 30 April 1945 CE | the Holocaust Museum; Kurlander 2021; Goeschel 2023 (`wh-912`) |
| Nazi seizure of power: Hitler appointed / Enabling Act / one legal party / completed | 30 January 1933 / 23 March 1933 / 14 July 1933 / 2 August 1934 CE | German Bundestag; the Nuremberg judgment; Goeschel 2023 (`wh-913`) |
| Nuremberg Laws: announced / Jew defined | 15 September 1935 / 14 November 1935 CE | GHDI; Lenaerts 2012; the Holocaust Museum (`wh-914`) |
| Appeasement: naval agreement / Rhineland / Munich / Prague occupied | June 1935 / 7 March 1936 / 29–30 September 1938 / 15 March 1939 CE | the Holocaust Museum; Trubowitz and Harris 2015 (`wh-915`) |
| Second World War: began, Asia / began, Europe / ended, Europe / ended, Asia | 7 July 1937 / 1 September 1939 / 8 May 1945 / 2 September 1945 CE | the State Department; the Holocaust Museum; Avalon (`wh-916`) |
| Molotov-Ribbentrop Pact: dated / ended / condemned | 23 August 1939 (protocol settled in the night of 23–24 August) / 22 June 1941 / 24 December 1989 CE | Avalon; the Holocaust Museum; Cienciala 2003 (`wh-917`) |
| Invasion of Poland: German attack / Soviet attack / last surrender | 1 September 1939 / 17 September 1939 / 6 October 1939 CE | the Holocaust Museum; Kennedy 1956 (`wh-918`) |
| Blitzkrieg: early printed use / chief success / failure outside Moscow | October 1938 / 1940 / December 1941 CE | Citino 2011; the Holocaust Museum (`wh-919`) |
| Battle of France: attack began / Meuse crossed / Paris fell / armistice signed / in force | 10 May 1940 / 13 May 1940 / 14 June 1940 / 22 June 1940 / 25 June 1940 CE | House; the Holocaust Museum; the German report of July 1940 (`wh-920`) |
| Dunkirk evacuation: Operation Dynamo | 26 May – 4 June 1940 CE | Ellis; English Heritage (`wh-921`) |
| Battle of Britain: British dating / Eagle Day | 10 July – 31 October 1940 / 13 August 1940 CE | Collier; Boog (`wh-922`); Dowding and German historians date it differently |
| The Blitz: began / Coventry raid / last great raid on London | 7 September 1940 / 14 – 15 November 1940 / 10 – 11 May 1941 CE | Collier; Titmuss for the dead (`wh-923`); a last raid on Birmingham followed on 16 May |
| Operation Barbarossa: directive / invasion / Soviet counter-attack | 18 December 1940 / 22 June 1941 / 5 December 1941 CE | Directive No. 21; USHMM; Murray (`wh-924`); others date the counter-offensive from 6 December |
| Siege of Leningrad: besieged / corridor opened | 8 September 1941 – 27 January 1944 / January 1943 CE | Bidlack; Ziemke (`wh-925`) |
| Battle of Stalingrad: start (Soviet) / city bombed / encircled / surrendered | 17 July 1942 / 23 August 1942 / 19 – 23 November 1942 / 31 January – 2 February 1943 CE | Ziemke; Bondarenko; Deutsches Historisches Museum (`wh-926`) |
| Second Sino-Japanese War: began / Tribunal’s start / ended | 7 July 1937 / 18 September 1931 / 2 September 1945 CE | the Tokyo judgment; Reed; Matson (`wh-927`) |
| Nanjing Massacre: city fell / tribunal’s span | 13 December 1937 / 13 December 1937 – early February 1938 CE | the Tokyo judgment; Askew (`wh-928`) |
| Attack on Pearl Harbor: fleet sailed / attacked | 26 November 1941 / 7 December 1941 CE (8 December in Japan) | the congressional inquiry; Morton (`wh-929`) |
| Pacific War: began / Potsdam terms accepted / surrender signed | 7 December 1941 (8 December in Asia) / 14 August 1945 / 2 September 1945 CE | Morton; Frank; Avalon (`wh-930`) |
| Battle of Midway: battle / carriers hit / Yorktown sunk | 4 – 7 June 1942 / 4 June 1942 / 7 June 1942 CE (the first contact, with the invasion transports, was on 3 June) | Nimitz’s report; Cox, H-Gram 006; Judge 2011 (`wh-931`) |
| North African campaign: Italy declares war / invades Egypt / Alamein won / last surrender | 10 June 1940 / 13 September 1940 / 4 November 1942 / 13 May 1943 CE (dated from the invasion of Egypt, as in `ww2-569`) | Playfair 1954; Hammond 2013; Alexander’s despatch; Howe 1957 (`wh-932`) |
| Second Battle of El Alamein | 23 October – 4 November 1942 CE (some works count the pursuit, to 11 November) | Playfair 1966; Alexander’s despatch; O’Connor 2020 (`wh-933`) |
| The Holocaust (persecution and murder; mass murder from June 1941) | 1933 – 1945 CE | the Holocaust Museum; Burzlaff 2026 on the narrower and wider spans (`wh-934`) |
| Auschwitz: first prisoners / mass gassing at Birkenau / liberated | 14 June 1940 / March 1942 / 27 January 1945 CE | the Holocaust Museum; Dąbrowski 2020 (`wh-935`) |
| Resistance movements: span / Kragujevac shootings / Warsaw ghetto rising | 1937–1945 / 19–21 October 1941 / April–May 1943 CE | Kochanski 2022; Esherick 2017; Tomanić 2020; USHMM (`wh-936`) |
| Normandy landings: landings / campaign | 6 June 1944 / 6 June – 21 August 1944 CE | the National Army Museum; the Canadian War Museum (`wh-937`) |
| Battle of the Bulge: began / Bastogne relieved / German line restored | 16 December 1944 / 26 December 1944 / 28 January 1945 CE | Cole 1965; MacDonald 1973; the US National Archives (`wh-938`) |
| Battle of Berlin: began / city surrounded / Hitler’s suicide / city surrendered | 16 April / 25 April / 30 April / 2 May 1945 CE | Ziemke 1968; Sokolov 2023 for the official count of 81,116 killed or missing (`wh-939`) |
| Atomic bombings: Hiroshima / Nagasaki / surrender broadcast | 6 August 1945 / 9 August 1945 / 15 August 1945 CE | US Department of Energy; Hasegawa 2007 (`wh-940`) |
| Surrender of Japan: demanded / first offer / terms accepted / broadcast / instrument signed | 26 July 1945 / 10 August 1945 / 14 August 1945 / 15 August 1945 / 2 September 1945 CE | Potsdam Declaration; National Security Archive; Bix; Avalon (`wh-941`) |
| Nuremberg trials: tribunal made / main trial / executions / later trials | 8 August 1945 / 20 November 1945 – 1 October 1946 / 16 October 1946 / 1946 – 1949 CE | the Charter; the Holocaust Museum (which gives April 1948 for the end of the later trials); Caldwell (`wh-942`) |
| Displaced persons: estimate / returned / International Refugee Organization / emigrated | May 1945 / September 1945 / July 1947 / end of 1951 CE | the Arolsen Archives (`wh-943`) |
| United Nations: Charter signed / in force / 193rd member | 26 June 1945 / 24 October 1945 / 2011 CE | the UN San Francisco and membership pages (`wh-944`) |
| Universal Declaration of Human Rights: adopted / two covenants adopted / in force | 10 December 1948 / 1966 / 1976 CE | the General Assembly record A/PV.183; Harvard working paper RWP09-024 (`wh-945`) |
| Cold War: phrase in Orwell / customary start / customary end / Bush’s declaration | 19 October 1945 / 1947 / 1991 / 25 December 1991 CE | Orwell Foundation; Menand 2023; American Presidency Project (`wh-946`); other spans start in 1917 or 1945 or end in 1989 |
| Iron Curtain: Snowden’s use / Churchill’s telegram / Fulton speech / Hungary opens its border | 1920 / 12 May 1945 / 5 March 1946 / 11 September 1989 CE | Haerpfer; <i>FRUS</i>; Churchill Society; National Security Archive (`wh-947`) |
| Truman Doctrine: announced / law signed / Stalin tells the Yugoslavs to end the Greek rising | 12 March 1947 / 22 May 1947 / February 1948 CE | Truman’s address; Public Law 75; Horncastle 2016 (`wh-948`) |
| Marshall Plan: proposed / Act signed / agency closed / last funds | 5 June 1947 / 3 April 1948 / end of 1951 / 30 June 1952 CE | Marshall’s speech; Public Law 472; CRS R45079 (`wh-949`) |
| Berlin Blockade: blockade / airlift / Western currency | 24 June 1948 – 12 May 1949 / 26 June 1948 – 30 September 1949 / 20 June 1948 CE | Miller 1998; the four-power communiqué, FRUS (`wh-950`) |
| NATO: treaty signed / Article 5 invoked / 32nd member | 4 April 1949 / 12 September 2001 / 7 March 2024 CE | the North Atlantic Treaty; Szenes 2024; NATO member page (`wh-951`) |
| Warsaw Pact: signed / invasion of Czechoslovakia / Albania leaves / protocol ending the treaty signed | 14 May 1955 / 20–21 August 1968 / 12 September 1968 / 1 July 1991 CE | the treaty; Smaçi 2023; the protocol, in force from 18 February 1993 (`wh-952`) |
| Chinese Communist Revolution: party founded / Nanchang rising / all-out civil war / People’s Republic proclaimed | 1921 / 1 August 1927 / summer 1946 / 1 October 1949 CE | the 1981 resolution; Hsu 2012; Bjorge 2003; the proclamation (`wh-953`) |
| Mao Zedong: born / leadership dated from (party’s account) / People’s Republic proclaimed / died | 26 December 1893 / January 1935 / 1 October 1949 / 9 September 1976 CE | Wylie; the 1981 resolution (`wh-954`) |
| Korean War: began / China enters / armistice | 25 June 1950 / 19 October 1950 / 27 July 1953 CE | Matray 2012; Li in Blaxland and others 2020; the Armistice Agreement (`wh-955`); 24 June in Washington |
| Nuclear arms race: Soviet A-bomb / US hydrogen bomb test / world peak / START I signed | 29 August 1949 / 1 November 1952 (local time; 31 October in Washington) / 1986 / 31 July 1991 CE | Grosche et al.; Carr, Los Alamos; FAS; FRUS 1989–92 (`wh-956`) |
| Mutual assured destruction: “assured destruction” in McNamara’s memorandum / ABM Treaty | December 1963 / 26 May 1972 CE | Kunsman and Lawson, Sandia; Office of the Historian (`wh-957`) |
| Hungarian Revolution: began / neutrality declared / Soviet attack / general fighting ended | 23 October 1956 / 1 November 1956 / 4 November 1956 / 11 November 1956 CE | the UN Special Committee; the cabinet minutes; Kramer (`wh-958`) |
| Berlin Wall: stood | 13 August 1961 – 9 November 1989 CE | Haubold-Stolle and Klausmeier; Hertle (`wh-959`) |
| Cuban Revolution: Moncada / landing / Batista fled | 26 July 1953 / 2 December 1956 / 1 January 1959 CE | FIU chronology; Guevara; FRUS (`wh-960`) |
| Cuban Missile Crisis: sites photographed / the 13 days / quarantine announced – ended / US missiles out of Turkey / Soviet warheads in Cuba | 14 October 1962 CE / 16 – 28 October 1962 CE / 22 October – 20 November 1962 CE / April 1963 CE / 4 October – 1 December 1962 CE | Glaeser 2025; US Office of the Historian; National Security Archive BB 809; Washington dates (`wh-961`) |
| Space Race: usual start / Gagarin / Moon landing (one end) / Apollo–Soyuz docking (the other end) | 4 October 1957 CE / 12 April 1961 CE / 20 July 1969 CE / 17 July 1975 CE | US Office of the Historian; Launius; Portree; Geppert 2025 (`wh-962`) |
| Apollo 11: launched / landed / first step / splashdown | 16 July 1969, 13:32 UTC / 20 July 1969, 20:17 UTC / 21 July 1969, 02:56 UTC / 24 July 1969, 16:50 UTC | the Mission Report; Lunar Surface Journal; Launius (`wh-963`); 20 July by American time for the first step |
| Vietnam War: American legal start / peace agreement / fall of Saigon | 1 November 1955 / 27 January 1973 / 30 April 1975 CE | 38 CFR § 3.2; Office of the Historian; Brown 2023 (`wh-964`); no single start date exists, the North’s turn to armed revolt is January 1959 |
| Prague Spring: Dubček chosen / Action Programme / invasion / Husák replaces Dubček | 5 January 1968 / 5 April 1968 / 20 – 21 August 1968 / April 1969 CE | Poláčková and van Duin 2019; the Programme; Office of the Historian (`wh-965`) |
| Détente (State Department span) / SALT I with the ABM Treaty / Helsinki Final Act | 1969 – 1979 / 26 May 1972 / 1 August 1975 CE | Office of the Historian; Peterson 2009; the Final Act (`wh-966`); other historians use late 1960s – early or late 1970s |
| Great Leap Forward: campaign / famine | 1958 – 1960 / 1959 – 1961 (some count 1958 – 1962) CE | the 1981 resolution; Zhou 2016; Bianco 2016, 2021 (`wh-967`); announced January 1958, general line May 1958, reversed from winter 1960 |
| Cultural Revolution: circular / deadliest phase / end | 16 May 1966 / 1968 – 1971 / October 1976 CE | the circular; the 1981 resolution; Walder 2014 (`wh-968`) |
| Soviet–Afghan War: first landings / border crossed / Amin killed / Accords signed / troops out | 24 December 1979 / 25 December 1979 / 27 December 1979 / 14 April 1988 / 15 February 1989 CE | Halliday; Greentree; Swartz; the UN history (which gives 27 December for the entry); National Security Archive (`wh-969`) |
| Berlin Wall: begun / border opened / Germany united | 13 August 1961 / 9 November 1989 / 3 October 1990 CE | Haubold-Stolle and Klausmeier; Hertle; the Unification Treaty (`wh-970`) |
| Decolonisation: Ghana independent / UN declaration (resolution 1514) / Angola and Mozambique independent / last trust territory | 6 March 1957 / 14 December 1960 / 1975 / 1994 CE; no agreed start or end | Office of the Historian; Leake & Manela 2026; Newitt 2024; UN (`wh-971`) |
| Indian independence movement: Congress first meets / Salt March sets out / Quit India / dominions set up | 28 December 1885 / 12 March 1930 / 8 August 1942 / 15 August 1947 CE; no agreed start (the National Army Museum begins with 1857) | Sitaramayya 1935; Huacuja Alonso 2023; the Indian Independence Act (`wh-972`) |
| Mahatma Gandhi: lived / Salt March / assassinated | 2 October 1869 – 30 January 1948 / 12 March – 5 April 1930 CE | South African History Online; Sitaramayya 1935; Khan 2011 (`wh-973`) |
| Partition of India: plan announced / Act passed / dominions set up / border published | 3 June 1947 / 18 July 1947 / 15 August 1947 / 17 August 1947 CE | Hansard; the Act; Chatterji 1999 (`wh-974`); the Award is dated 12 August |
| Indonesian National Revolution: proclaimed / recognised | 17 August 1945 / 27 December 1949 CE | Frederick & Worden 2011 (`wh-975`) |
| Arab–Israeli conflict: partition vote / Israel declared / 1948 refugees / Six-Day War / Oslo accord / Hamas attack / Gaza ceasefire | 29 November 1947 / 14 May 1948 / 726,000 (UN, 1949; not the 774,000 maximum, which includes 48,000 inside Israel) / 5–10 June 1967 / 13 September 1993 / 7 October 2023 / 10 October 2025 CE | US Office of the Historian; UN Survey Mission 1949; Mall-Dibiasi 2012; CRS 2026; OCHA 17 December 2026 (`wh-976`) |
| Suez Crisis: canal company nationalised / Sèvres deal / Israel attacked / Port Said landings / ceasefire / British and French out / last Israeli troops out / canal reopened | 26 July 1956 / 24 October 1956 / 29 October 1956 / 5 November 1956 / midnight GMT, 6 November 1956 / 22 December 1956 / 8 March 1957 / April 1957 CE | FRUS vol. 16; UN Peacekeeping; Cormier 2017; IWM (`wh-977`) |
| Algerian War: began / Philippeville attacks / de Gaulle’s offer / generals’ revolt / Évian Accords / ceasefire / referendum / independence day | 1 November 1954 / 20 August 1955 / 16 September 1959 / April 1961 / 18 March 1962 / 19 March 1962 / 1 July 1962 / 5 July 1962 CE | Evans 2017; Leake 2025; Love 2026; Éduscol; Office of the Historian (`wh-978`) |
| Year of Africa: first independence, Cameroon / Macmillan in Cape Town / Congo / Somalia / Nigeria / last, Mauritania / UN declaration | 1 January 1960 / 3 February 1960 / 30 June 1960 / 1 July 1960 / 1 October 1960 / 28 November 1960 / 14 December 1960 CE | Royal Museum for Central Africa 2020; Office of the Historian; Barabanov 2026 (`wh-979`) |
| Kwame Nkrumah: born / prime minister / independence / president / overthrown / died | 21 September 1909 (the usual date) / 21 March 1952 / 6 March 1957 / 1 July 1960 / 24 February 1966 / 27 April 1972 CE | Häussler 2017; Harvey 1966; Frimpong and Agyeman-Budu 2018; Cole 1952 (`wh-980`) |
| Non-Aligned Movement: first summit (Belgrade) / organised at Lusaka | 1–6 September 1961 / September 1970 CE | Vukman 2012; Bogetić 2021; Stubbs 2022 (`wh-981`) |
| Apartheid: National Party elected / Sharpeville / Soweto rising begins / first election open to all | 26 May 1948 / 21 March 1960 / 16 June 1976 / 27 April 1994 CE | Waddy 2010; Molina Campano and Moloi 2025; Truth and Reconciliation Commission; Marschall 2010 (`wh-982`) |
| Nelson Mandela: born / life sentence / released / president / died | 18 July 1918 / 12 June 1964 / 11 February 1990 / 10 May 1994 – 16 June 1999 / 5 December 2013 CE | the Nelson Mandela Foundation; his farewell speech of 16 June 1999 (`wh-983`); the Rivonia conviction was on 11 June; Parliament chose his successor on 14 June, who was sworn in on 16 June |
| Iranian Revolution: unrest begins / Shah left / monarchy fell / republic declared | 9 January 1978 / 16 January 1979 / 11 February 1979 / 1 April 1979 CE | a doctoral thesis on British diplomacy for the Qom shootings, an American document chronology for the rest (`wh-984`); that chronology dates Qom to 8 January; the timeline runs from Qom to the fall of the last royal government; some writers begin in 1977 with open letters; the referendum was on 30 – 31 March 1979 |
| Ujamaa: pamphlet / Arusha Declaration / compulsory villages / Nyerere stepped aside | 1962 / 5 February 1967 / 1973 – 1976 / 1985 CE | Nyerere’s pamphlet; the Declaration (`wh-985`); the party ruled in September 1973 that living in villages was national policy, and the order was to be complete by the end of 1976 |
| Tiananmen Square protests: began / martial law / crackdown | 15 April 1989 / 20 May 1989, 10 AM / 3 – 4 June 1989 CE | Brown, chronology; Su; the State Department (`wh-986`); Calhoun and Walder and Gong put the announcement of martial law at midnight on 19 May |
| Dissolution of the Soviet Union: Lithuania declares independence / referendum / coup attempt / Ukraine votes / Minsk agreement / Gorbachev resigned / declared ended | 11 March 1990 / 17 March 1991 / 19 – 21 August 1991 / 1 December 1991 / 8 December 1991 / 25 December 1991 / 26 December 1991 CE | CIA chronology; Siegelbaum; Yekelchyk; the Minsk agreement; Encyclopedia of Ukraine (`wh-987`) |
| German reunification: election / currency union / unity treaty / Two Plus Four signed / unified / Two Plus Four in force | 18 March 1990 / 1 July 1990 / 31 August 1990 / 12 September 1990 / 3 October 1990 / 15 March 1991 CE | Jaggi; Jarausch and Welsh; Frowein; the Two Plus Four Treaty (`wh-988`) |
| European Union: Maastricht signed / created / United Kingdom left / Bulgaria adopts the euro | 7 February 1992 / 1 November 1993 / 31 January 2020 / 2026 CE | Fiszer; Craig; the European Central Bank (`wh-989`) |
| Reform and opening up: plenum / zones approved / WTO joined | 18 – 22 December 1978 / 26 August 1980 / 11 December 2001 CE | Cai, Garnaut and Song; the regulations; the WTO (`wh-990`) |
| Yugoslav Wars: Slovenia and Croatia independent / Srebrenica / Dayton signed / NATO air war / Ohrid agreement | 25 June 1991 / July 1995 / 14 December 1995 / 24 March – 10 June 1999 / 13 August 2001 CE | the tribunal; Crnić-Grotić; the Dayton agreement; Mammadli; Ragaru (`wh-991`) |
| Rwandan genocide: plane shot down / killing begins / UN force cut / killing ends / tribunal set up | 6 April 1994 / 7 April 1994 / 21 April 1994 / mid July 1994 (4, 17, 18 or 19 July by different sources) / 8 November 1994 CE | Lemarchand; the Akayesu judgment; the UN outreach page; McDoom (`wh-992`) |
| Globalisation: first wave / second wave / World Trade Organization set up / newest trade share | 19th century – 1914 / from 1945 / 1 January 1995 / 2024 CE | WTO; Our World in Data; World Bank (`wh-993`) |
| Internet: first message / TCP/IP switch / Web made free / newest user figure | 29 October 1969 / 1 January 1983 / 30 April 1993 / 2026 CE | Kleinrock; DARPA; RFC 801; Berners-Lee 1993; ITU 2026 (`wh-994`) |
| September 11 attacks / strikes on Afghanistan begin | 11 September 2001 / 7 October 2001 CE | the 9/11 Commission; Bush 2001 (`wh-995`) |
| War on terror: Bush’s address to Congress / attack on Afghanistan / invasion of Iraq / last American forces leave Kabul | 20 September 2001 / 7 October 2001 / 20 March 2003 / 30 August 2021 CE | the address; 9/11 Commission; Jenkins 2026; AJIL 2021 (`wh-996`) |
| Arab Spring: Bouazizi sets himself on fire / Ben Ali falls / Mubarak resigns / Morsi removed / Rabaa killings / Assad overthrown | 17 December 2010 / 14 January 2011 / 11 February 2011 / 3 July 2013 / 14 August 2013 / 8 December 2024 CE | Lotan et al. 2011; Human Rights Watch 2014; SWP 2025 (`wh-997`) |
| Climate change: Foote / Tyndall / Arrhenius / Keeling / Paris Agreement adopted / second withdrawal of the United States in effect | 1856 / 1859 / 1896 / 1960 / 12 December 2015 / 27 January 2026 CE | Weart 2026; Paris Agreement 2015; Harvard EELP 2026 (`wh-998`) |
| COVID-19 pandemic: reported to WHO / emergency declared / called pandemic / emergency ended | 31 December 2019 / 30 January 2020 / 11 March 2020 / 5 May 2023 CE | Independent Panel 2021; WHO 2023 (`wh-999`) |
| Anthropocene: start proposed / term launched / rejected as an epoch / rejection ratified | 1952 / 2000 / 4 March 2024 / 20 March 2024 CE | the working group; Crutzen and Stoermer; Colombo 2026 (`wh-1000`) |

## Chronology pins

The figures each refined card's date line must carry. One line per card, `wh-NNN: figure; figure`.

```chronology-pins
wh-001: 2.6; 3.3; 3200
wh-002: 1836
wh-003: 2.6; 3.3; 10,000; 3300
wh-004: 8; 6; 4; 300,000
wh-005: 8; 6; 7
wh-006: 7.2; 6.8; 2001
wh-007: 7; 6; 3.6; 1.9
wh-008: 5.8; 4.4; 2009
wh-009: 4.2; 2
wh-010: 3.2; 1974; 1.05
wh-011: 3.66; 1978
wh-012: 3; 2.8; 2.3; 1924; 1925
wh-013: 2.7; 1; 2.9
wh-014: 3.3; 2011
wh-015: 3.3
wh-016: 2.6; 1.7; 1934
wh-017: 2.03; 1959
wh-018: 2.4; 1.4; 1964; 610
wh-019: 2; 110,000
wh-020: 1.9; 1.5; 1975
wh-021: 1.6; 1.5; 1984
wh-022: 1.8; 1
wh-023: 1.85; 1.78; 1.77; 1991
wh-024: 830,000; 380,000; 1891; 1894
wh-025: 780,000; 400,000; 1941
wh-026: 780,000; 400,000; 35,100; 33,500
wh-027: 1.76; 125,000; 1872
wh-028: 1.76; 1859
wh-029: 1.5; 780,000; 400,000
wh-030: 1.8; 1
wh-031: 1.9; 1.7; 1; 1999
wh-032: 949,000; 772,000; 1997
wh-033: 1.4; 1.1; 430,000; 2000
wh-034: 700,000; 200,000; 1907
wh-035: 400,000; 40,000; 1856
wh-036: 400,000; 200,000; 295,000
wh-037: 300,000; 40,000; 1873
wh-038: 390,000; 200,000; 2010
wh-039: 300,000; 45,000; 2008
wh-040: 700,000; 100,000; 60,000; 2003
wh-041: 335,000; 241,000; 2015
wh-042: 300,000; 55,000; 1758
wh-043: 315,000; 1961
wh-044: 233,000; 1967
wh-045: 200,000; 100,000; 1987
wh-046: 2.6; 11,500; 1865
wh-047: 2.6; 400,000; 200,000
wh-048: 300,000; 40,000; 41,000; 39,000
wh-049: 45,000; 11,500; 19,000; 14,000
wh-050: 2.58; 11,700; 2009
wh-051: 2.4; 34; 1824; 1837
wh-052: 115,000; 11,700; 26,500; 19,000
wh-053: 26,500; 19,000; 21,000
wh-054: 12,000
wh-055: 300,000; 30,000; 1928
wh-056: 40,000; 1929
wh-057: 500,000; 200,000
wh-058: 100,000; 77,000; 75,000; 73,000
wh-059: 64,800; 59,500
wh-060: 145,000; 30,000
wh-061: 300,000; 50,000; 40,000
wh-062: 142,000; 120,000; 92,000; 74,000
wh-063: 100,000; 78,300; 34,000
wh-064: 74,000; 1998
wh-065: 40,000
wh-066: 44,000; 40,000; 1909
wh-067: 42,000; 33,000; 1906
wh-068: 32,000; 31,000; 1868
wh-069: 40,000; 35,000; 1939
wh-070: 34,000; 24,000
wh-071: 38,000; 14,000; 35,000; 1864
wh-072: 30,000; 1908
wh-073: 25,000; 19,000; 1869; 1872
wh-074: 19,000; 14,000; 1863
wh-075: 67,800; 37,000; 33,500; 21,500; 21,000
wh-076: 37,000; 33,500; 1994
wh-077: 21,500; 21,000; 1940
wh-078: 35,550; 15,200; 1879
wh-080: 43,000; 35,000; 18,000; 2008
wh-081: 31,000; 20,000
wh-082: 80,000; 64,000; 54,000; 12,200; 11,400
wh-083: 71,000
wh-084: 800,000; 600,000; 10,000; 4,000
wh-085: 50,000; 10,000
wh-086: 300,000; 60,000; 50,000; 1987
wh-087: 130,000; 90,000; 1931; 1933
wh-088: 75,000; 50,000
wh-089: 49,000; 45,000; 2010
wh-090: 1984; 2010
wh-091: 300,000; 200,000
wh-092: 50,000; 65,000; 9,000
wh-093: 65,000; 1973; 1989; 2012; 2015
wh-094: 40,000; 1968; 1974
wh-095: 45,000; 40,000; 8,500; 4,500
wh-096: 26,000; 25,000; 24,000
wh-097: 35,700; 11,000; 33,000; 1937
wh-098: 36,000; 24,000; 23,000; 21,000; 13,050; 12,750
wh-099: 14,500; 1997
wh-100: 14,000; 23,000; 13,050; 12,750; 9000; 8000
wh-101: 13,050; 12,750
wh-102: 13,050; 12,750
wh-103: 12,845; 12,255
wh-104: 12,870; 11,700
wh-105: 11,700; 1885
wh-106: 9600; 4000
wh-107: 23,000; 11,600
wh-108: 11,700; 9000; 8150
wh-109: 9300; 8500
wh-110: 8,000
wh-111: 12,000; 8000; 4000; 2300; 1865
wh-112: 12,000; 11,000; 1936
wh-113: 10,000; 5,000; 6,500
wh-114: 8,200
wh-115: 10,000; 9000; 1914
wh-116: 15,000; 11,700
wh-117: 15,800; 12,000; 11,000
wh-118: 10,700; 8300; 9,000; 8,000
wh-119: 13,000; 11,700; 10,700; 10,000
wh-120: 11,000; 10,000; 8,000
wh-121: 17,000; 14,000; 15,800
wh-122: 11,700; 10,500; 8,250
wh-123: 9600; 8000
wh-124: 10,500; 11,000; 3000
wh-125: 7100; 5950
wh-126: 10,200; 9,500
wh-127: 20,000
wh-128: 20,000; 17,000; 7000; 6800
wh-129: 10,000; 4400
wh-130: 8300; 4300; 2500
wh-131: 9,000; 7,000
wh-132: 12,000; 11,000
wh-133: 8,500; 1100; 1300
wh-134: 6,500; 5,500; 5,000
wh-135: 7,500; 6,700; 3,000
wh-136: 1981
wh-137: 5500; 5000
wh-139: 3000; 1500; 2500
wh-140: 3350; 3120; 1991
wh-141: 6900; 6600; 4000; 3000
wh-142: 2900; 2500; 1850
wh-143: 3200; 1699
wh-144: 4590; 4340; 1972
wh-145: 5000; 3700; 4500; 3800
wh-146: 9000; 8000; 5000
wh-147: 5000; 3000; 1921
wh-148: 3000; 2000
wh-149: 16,500; 2,400; 1251; 872
wh-150: 8000; 5200; 4900
wh-151: 14,500; 5,000; 11,000
wh-152: 12,000; 7,200; 3,000
wh-153: 8,000; 5,000; 2,000
wh-154: 9300; 3600; 5500; 4650
wh-155: 10,000; 6950; 6440
wh-156: 5,500; 5,000; 4,200; 4,000; 900; 1025; 1290
wh-157: 3,350; 3,150; 3,000; 2,800
wh-158: 5,025; 3,800
wh-159: 3,700; 3,100
wh-160: 10,000; 8,600; 7,000; 6,000
wh-161: 7,000; 3,500; 4,500
wh-162: 13,400; 10,000; 4200
wh-163: 34,000; 11,000; 5,000
wh-164: 52,000; 41,000; 6700; 6500
wh-167: 6th millennium; 3100; 4,500
wh-168: 5000; 3rd millennium
wh-169: 6000; 4000; 5300
wh-170: 4000; 3200; 1936; 1950
wh-173: 4000; 3200; 3300
wh-175: 3200; 3300; 1200
wh-176: 3500; 330
wh-165: 5100; 4700; 3384; 3370
wh-166: 3500; 3300; 3350; 3100; 2000
wh-171: 3200; 331
wh-172: 3200; 2112; 2004
wh-174: 3300; 80; 2900
wh-177: 2100
wh-178: 6000; 5000
wh-179: 2900; 2334
wh-180: 5500; 2100; 317
wh-181: 2600; 2500; 1926
wh-182: 2600; 2500
wh-183: 1800; 1500; 800; 100
wh-184: 2334; 2279
wh-185: 2350; 2150
wh-186: 2112; 2004; 2094; 2047
wh-187: 2112; 1952
wh-188: 2000; 1600; 1792; 1750
wh-189: 1792; 1750
wh-190: 1792; 1750; 1901; 1902
wh-191: 1792; 1750; 605; 562; 539
wh-193: 1082; 495
wh-194: 2100; 2000; 1600
wh-195: 750; 80; 652; 61
wh-196: 2000; 1600
wh-197: 2900; 1700
wh-198: 1770; 1155; 1150
wh-199: 2600; 2500; 1500; 1100; 539
wh-200: 1550; 1350
wh-201: 3000; 30; 2686; 2160; 1550; 1069
wh-202: 5000
wh-203: 4000; 3100
wh-204: 3150; 3000; 1898
wh-205: 3350; 3200; 3100
wh-206: 3320; 394; 1822
wh-207: 196; 1799; 1802
wh-208: 2900; 2600
wh-209: 3000; 30
wh-210: 2686; 2160
wh-211: 2686; 2667
wh-212: 2589; 2566
wh-213: 2613; 2494; 2558; 2532
wh-214: 4500; 3350; 2500; 641
wh-215: 1773; 1650; 1580; 30
wh-217: 2160; 2055
wh-218: 2055; 1650; 1985; 1773
wh-219: 1650; 1550
wh-220: 1550; 1069
wh-221: 1479; 1473; 1458
wh-222: 1479; 1425; 1458
wh-223: 1352; 1336
wh-224: 1336; 1327; 1922
wh-225: 1279; 1213; 1264
wh-226: 1274
wh-227: 1504; 1069; 1922
wh-228: 2112; 2063; 1294; 1213
wh-230: 1069; 664
wh-231: 2600; 1900
wh-232: 3700; 1300; 2600; 1900
wh-233: 2600; 1900; 1922; 1931
wh-234: 2600; 1900
wh-235: 2600; 1900
wh-236: 3000; 1500; 1989; 2005
wh-237: 2450; 1700; 1955; 1962
wh-238: 1900; 1300
wh-239: 2100; 1700; 2000; 1500
wh-240: 1500; 500; 1200
wh-241: 1500; 1000
wh-242: 1750; 250; 400
wh-243: 1750; 1530; 1959
wh-244: 2205; 1767; 2070; 1600
wh-245: 1600; 1046; 1250
wh-246: 1250; 1046; 1899
wh-247: 1250; 1046; 1928
wh-248: 1600; 221
wh-249: 1250; 1192; 1200
wh-250: 1700; 1000; 1200
wh-251: 1046; 771; 841
wh-252: 1046; 771
wh-253: 1250; 221; 1956
wh-254: 6500; 3500; 3100
wh-255: 7200; 3500; 3000; 3300; 2300
wh-256: 3300; 1200; 2600; 1900; 1600
wh-257: 4650; 1500
wh-258: 3300; 2500; 3000
wh-259: 3300; 1500; 2000
wh-260: 3500; 3100; 2200; 1850
wh-261: 2000; 1800; 1200
wh-262: 3100; 1050; 1900; 1490; 1450
wh-263: 1650; 1500; 1250; 1050
wh-264: 1610; 1540; 1500
wh-265: 1400; 1200; 1952
wh-266: 1650; 1200; 1915
wh-267: 1650; 1200; 1906
wh-268: 1600; 1200; 1175
wh-269: 1900; 1800; 1850; 1700
wh-270: 1365; 1330; 1887
wh-271: 1320; 1982
wh-272: 1950; 1750
wh-273: 2750; 2500; 2450; 2200; 1800
wh-274: 2200; 1550; 1942
wh-275: 1800; 1700; 1600; 1999
wh-276: 1700; 500; 1100
wh-277: 2200; 1950; 1800; 1500
wh-278: 1208; 1177; 1188
wh-279: 1250; 1150; 1198; 1196
wh-280: 3400; 3100; 1000; 800
wh-281: 1200; 586; 1050; 700; 800; 50
wh-282: 912; 609; 612
wh-283: 1800; 705; 612
wh-284: 668; 631
wh-285: 883; 612; 701
wh-286: 626; 539; 612; 587; 586
wh-287: 605; 562; 597; 587; 586
wh-288: 605; 562
wh-289: 597; 582; 587; 586; 539
wh-290: 950; 587; 586; 722; 720
wh-291: 800; 160; 132; 1947
wh-292: 70; 2020
wh-293: 1200; 1150; 332
wh-294: 1000
wh-295: 895; 795; 814; 813
wh-296: 840; 640; 714
wh-297: 680; 547; 546
wh-298: 660; 630; 640; 550; 600; 400
wh-299: 835; 656; 612; 550
wh-300: 600; 559; 530; 539
wh-301: 550; 330; 539
wh-302: 520; 515; 330
wh-303: 550; 522; 486; 520; 515; 490
wh-304: 509; 493
wh-305: 550; 330; 362; 361
wh-306: 1200; 700; 500; 224; 651
wh-307: 520; 518; 1835; 1847
wh-308: 518; 486; 465; 480
wh-309: 900; 800; 500; 400; 1200
wh-310: 334; 331; 330
wh-311: 800; 479; 323; 30
wh-312: 800; 700
wh-313: 800; 500; 733
wh-314: 700; 680; 640; 500
wh-315: 800; 750; 700; 500
wh-316: 800; 700; 404; 371
wh-317: 480; 323; 478; 404
wh-318: 507; 461; 403; 322
wh-319: 499; 490; 479
wh-320: 490
wh-321: 480
wh-322: 480
wh-323: 477; 454; 404
wh-324: 495; 431; 429
wh-325: 447; 432; 1687
wh-326: 540; 520; 350; 300
wh-327: 469; 399
wh-328: 428; 387; 347
wh-329: 384; 343; 335; 322
wh-330: 431; 413; 404
wh-331: 484; 430; 425
wh-332: 382; 359; 336; 338
wh-333: 356; 336; 323; 334
wh-334: 334; 31; 323; 30; 276
wh-335: 304; 282; 48; 391
wh-336: 753; 509; 27; 476
wh-337: 1000; 396; 264
wh-338: 813; 728; 753; 700; 600
wh-339: 753; 509
wh-340: 509; 27; 49
wh-341: 318; 29; 600; 700
wh-342: 451; 450; 449
wh-343: 494; 287; 367
wh-344: 350; 107
wh-345: 264; 218; 201; 146
wh-346: 247; 218; 216; 202; 183; 181
wh-347: 216
wh-348: 149; 146
wh-349: 229; 146; 196; 27
wh-350: 133; 123; 121
wh-351: 107; 86; 88; 78
wh-352: 73; 71
wh-353: 100; 59; 58; 50; 44
wh-354: 58; 52; 50
wh-355: 49; 48; 45
wh-356: 44
wh-357: 63; 31; 27; 14
wh-358: 27; 235; 284; 476; 1453
wh-359: 27; 180; 15; 165
wh-360: 312
wh-361: 312; 226
wh-362: 70; 80; 523
wh-363: 451; 450; 27; 235; 130
wh-364: 212
wh-365: 600; 500; 80; 79
wh-366: 37; 54; 68; 59; 64
wh-367: 53; 98; 117; 106
wh-368: 122; 403; 406
wh-369: 121; 161; 180
wh-370: 235; 284; 249; 268; 260
wh-371: 243; 245; 284; 305; 293; 303; 311; 313
wh-372: 271; 273; 306; 337; 312; 330
wh-373: 26; 36; 303; 313; 380; 391; 392
wh-374: 325
wh-375: 410; 455; 476
wh-376: 550; 322
wh-377: 700; 500; 300; 100
wh-380: 563; 480; 483; 400
wh-381: 600; 400
wh-382: 599; 527; 2011
wh-383: 321; 184
wh-384: 321; 297; 305; 303
wh-385: 50; 125; 175; 300; 1905
wh-386: 304; 268; 232; 260
wh-387: 257; 242; 1837
wh-388: 246; 65; 372; 538; 552
wh-389: 100
wh-390: 200; 10; 165; 130
wh-391: 127; 78; 230
wh-392: 50; 500
wh-393: 319; 320; 550; 380; 415
wh-394: 550; 876; 1202
wh-395: 200; 1100; 1789
wh-396: 770; 256; 249
wh-397: 770; 476; 722; 481
wh-398: 475; 221; 260
wh-399: 552; 551; 479
wh-400: 551; 479; 136
wh-401: 300; 142
wh-402: 359; 338; 233
wh-403: 475; 221; 140; 118
wh-404: 259; 247; 221; 210
wh-405: 221; 206; 207; 210; 209
wh-406: 221; 206; 1974
wh-407: 475; 221; 214; 1465; 1620
wh-408: 206; 9; 23; 25; 220
wh-409: 126; 115; 1838; 1877
wh-410: 136; 581; 618; 622; 650; 1905
wh-411: 145; 135; 98; 86
wh-412: 200; 100; 105
wh-413: 184; 189; 220
wh-414: 220; 280; 263; 266
wh-415: 65; 402; 460; 524; 845
wh-416: 900; 700; 300; 747; 656; 350
wh-417: 800; 600; 300; 590; 350
wh-418: 80; 825; 270; 340
wh-419: 1500; 1; 900; 400; 750; 550
wh-420: 6,000; 4,000; 2,700
wh-421: 1000; 700; 500; 400; 20
wh-422: 2500; 1170
wh-423: 500; 400; 700; 900; 1500
wh-424: 1500; 400; 1400; 1000; 900
wh-425: 2500; 1100; 750; 1519; 1521
wh-426: 1650; 1600; 1,500
wh-427: 500; 450; 600; 800
wh-428: 700; 250; 900; 750
wh-429: 300; 200; 250; 900; 1562
wh-430: 3114; 36; 37
wh-431: 100; 250; 550
wh-432: 1200; 400; 500
wh-433: 500; 100; 650
wh-434: 400; 850; 500; 600
wh-435: 3000; 1800; 2627
wh-436: 330; 1453; 527; 565; 1071; 1204; 1261
wh-437: 700; 600; 330; 1204; 1453
wh-438: 482; 527; 565; 532
wh-439: 528; 529; 534; 533
wh-440: 532; 537; 558; 1453
wh-441: 495; 521; 525; 527; 548
wh-442: 541; 544; 542; 750; 2013
wh-443: 672; 678; 717; 718; 1204
wh-444: 730; 787; 754; 815; 843
wh-445: 858; 880; 1054; 1274; 1439; 1965
wh-447: 863; 869; 885
wh-448: 880; 988; 989; 1036; 1054; 1240
wh-449: 681; 864; 865; 893; 927; 1018
wh-450: 1071
wh-451: 1204; 1261
wh-452: 1453
wh-453: 301; 314; 405
wh-454: 1008; 1121; 1184; 1213; 1490
wh-455: 340; 1959
wh-456: 800; 275; 106; 350; 570; 610
wh-457: 570; 610; 622; 632
wh-458: 622; 637
wh-459: 610; 632; 650
wh-460: 610; 632; 751; 2020
wh-462: 632; 661; 644; 656
wh-463: 632; 711; 636; 639; 642; 651
wh-464: 632; 656; 661; 680; 2009
wh-465: 661; 750; 680; 692; 685; 705
wh-466: 1500; 1400; 64; 661; 750; 706; 715
wh-467: 732
wh-468: 711; 756; 929; 1031; 1492
wh-469: 750; 1258; 762; 836; 892; 1261; 1517
wh-470: 762; 766; 1258
wh-472: 750; 1258
wh-473: 780; 813; 833; 850
wh-474: 970; 980; 1037
wh-475: 750; 872; 1284
wh-476: 650
wh-477: 785; 786; 961; 971; 1236; 1523
wh-478: 909; 969; 973; 1171
wh-479: 970; 972; 988; 1266; 1961
wh-480: 801; 922; 1273
wh-481: 1304; 1325; 1354; 1355; 1368; 1369
wh-482: 1332; 1377; 1382; 1406
wh-483: 1040; 1055; 1072; 1092; 1157; 1194
wh-484: 1137; 1138; 1169; 1187; 1193
wh-485: 1250; 1517; 1260; 1291; 1382
wh-486: 500; 1500; 800; 1347; 1352; 1453
wh-487: 375; 568; 376; 429
wh-488: 376; 410; 493; 552; 507; 711
wh-489: 466; 481; 486; 507; 511
wh-490: 449; 1066; 597; 664; 927
wh-491: 610; 635; 1939
wh-492: 285; 292; 346; 356; 910; 1098
wh-493: 530; 816; 819
wh-494: 756; 1870; 1309; 1377; 1378; 1417; 2025
wh-495: 742; 748; 768; 774; 800; 814
wh-496: 780; 789; 796; 804; 900
wh-497: 800; 962; 1356; 1648; 1806
wh-498: 793; 870; 1021; 1066
wh-499: 635; 793; 875
wh-500: 848; 849; 871; 878; 899
wh-501: 1000; 1021; 1075
wh-502: 1000; 1300
wh-504: 1066; 1067; 1071
wh-505: 1085; 1086
wh-506: 1095; 1099; 1187; 1270; 1291
wh-507: 1095; 60,000; 100,000; 1098; 1099
wh-508: 1118; 1120; 1129; 1307; 1312
wh-509: 800; 1000; 1066; 1100; 1200; 1300
wh-510: 1144; 1174; 1284
wh-511: 1088; 1215; 1231
wh-512: 1224; 1225; 1256; 1265; 1267; 1274; 1323
wh-513: 1215; 1297
wh-514: 1000; 1500
wh-515: 1356; 1358; 1379; 1370; 1669
wh-516: 1346; 1353; 60%
wh-517: 1358; 1381; 1462; 1486; 1525
wh-518: 1337; 1415; 1453
wh-519: 1412; 1429; 1430; 1431; 1920
wh-520: 711; 1085; 1212; 1492
wh-521: 581; 589; 605; 610; 618
wh-522: 486; 587; 610; 1276; 1293; 1,794
wh-523: 618; 690; 705; 755; 907
wh-524: 582; 904; 110
wh-525: 581; 618; 1384; 1905
wh-526: 600; 700; 764; 770; 868
wh-527: 755; 756; 757; 763
wh-528: 960; 1100; 1126; 1127; 1279
wh-529: 990; 1023; 1024; 1271; 1661
wh-530: 800; 900; 1044; 1298
wh-531: 1041; 1044; 1088; 1119; 1187
wh-532: 1041; 1048; 1230; 1297; 1455
wh-533: 1130; 1200; 1196; 1202; 1313; 1905
wh-534: 25; 220; 1300; 1708; 1710
wh-535: 1271; 1279; 58.8; 1290; 1368
wh-536: 1254; 1271; 1295; 1298; 1324
wh-537: 1274; 1281; 23,000; 33,000; 140,000
wh-538: 1336; 1338; 1392; 1467; 1477; 1573
wh-539: 500; 1000; 1191; 1223; 1227
wh-540: 918; 936; 1231; 1259; 1392
wh-541: 1234; 1241; 1377; 1403; 1455
wh-542: 794; 858; 1086; 1185
wh-543: 1008; 1020; 54; 795
wh-544: 1600; 1868; 1876
wh-545: 1180; 1185; 1192; 1221; 1232; 1333
wh-546: 590; 606; 647; 635; 643
wh-547: 850; 900; 985; 1025; 1279
wh-548: 1206; 1296; 1316; 1398; 1526
wh-549: 1336; 1509; 1529; 1565
wh-550: 200; 600; 900; 1469; 1539
wh-551: 711; 713; 1192; 1206; 1236
wh-552: 1190; 1311; 1632; 72.5
wh-553: 826; 1400
wh-554: 671; 680; 1025
wh-555: 1293; 1350; 1519; 1527
wh-556: 802; 1181; 1218; 1431
wh-557: 1113; 1150
wh-558: 849; 1044; 1287; 3,000
wh-559: 938; 939; 1054; 1407; 1427; 1471; 1804
wh-560: 400; 300; 500; 1944
wh-561: 780; 850; 1814; 1973; 1983; 123; 72
wh-562: 900; 800; 400; 300; 993; 1017; 122
wh-563: 1498; 1621
wh-564: 825; 850; 1700s
wh-565: 1400; 1405; 1511
wh-566: 1054; 1055; 1068; 1200
wh-567: 757; 758; 1274; 1393; 1510
wh-568: 1235; 1312; 1360; 1433; 1600
wh-569: 1235; 1255
wh-570: 1312; 1324; 1325; 1337
wh-571: 1100; 1325; 1468; 1591
wh-572: 1464; 1492; 1493; 1529; 1591
wh-573: 1075; 1846; 1382; 1387; 1564; 1596
wh-574: 1463; 1499; 1804; 1808
wh-575: 1200; 1300; 1486; 1897
wh-576: 1500; 1700; 1897; 2022; 512
wh-577: 600; 700; 780; 1100; 1698
wh-578: 800; 900; 980; 1000; 1331; 1505
wh-579: 1000; 1200; 1300; 1500; 252
wh-580: 1350; 1400; 1483; 1506; 1543; 1665
wh-583: 1350; 1637
wh-584: 1652; 1800
wh-581: 1000; 1137; 1204; 1225; 1270
wh-585: 651; 652; 1276; 1317; 1365
wh-582: 1204; 1225
wh-586: 3000; 2500; 2200; 1954; 1963; 8,000
wh-587: 4000; 3000; 1200
wh-589: 370; 434; 453; 454; 469
wh-590: 400; 434; 445; 451; 452; 453
wh-588: 209; 200; 48; 49; 89; 92
wh-591: 552; 583; 732; 735; 745
wh-592: 660; 833; 965
wh-593: 1162; 1206; 1215; 1227
wh-594: 1206; 1260; 1264
wh-595: 1206; 1258; 1260; 1279
wh-596: 1253; 1255; 1330; 1340
wh-597: 1258; 800,000
wh-598: 1313; 1341; 1380; 1502
wh-599: 1336; 1370; 1387; 70,000; 1398; 1402; 1405
wh-600: 1206; 1441; 1783; 1822
wh-601: 250; 900; 378; 869; 40,000; 80,000
wh-602: 750; 850; 909
wh-603: 800; 1000; 890; 1025; 1050
wh-604: 400; 600; 650; 900; 1150
wh-605: 1428; 1486; 1502; 13 August 1521
wh-606: 1325; 1521; 200,000
wh-607: 1375; 365; 260
wh-609: 900; 1200; 1987; 2017; 120
wh-610: 600; 1000; 670; 1050; 40,000; 15
wh-611: 180; 500; 1000; 1010; 3,850
wh-612: 1438; 1532; 1572
wh-613: 1533; 1536
wh-614: 1420; 1532; 1911
wh-615: 850; 1000; 1,700
wh-616: 1438; 1533; 30,000; 40,000
wh-617: 1000; 1600; 1050; 1350; 1450
wh-618: 1050; 1200; 1350; 1400; 10,000; 20,000
wh-619: 300; 850; 1150; 1180; 1280; 1300
wh-620: 850; 1050; 1150; 650; 800
wh-621: 1300; 1455; 1600
wh-622: 1100; 1200; 1454; 1494
wh-623: 1115; 1138; 1252; 1282; 1532
wh-624: 1397; 1434; 1478; 1737
wh-625: 1300; 1397; 1400; 1423; 1600
wh-626: 1304; 1326; 1341; 1374
wh-627: 1452; 1494; 1498; 1503; 1516; 1519
wh-628: 1475; 1501; 1504; 1508; 1512; 1536; 1541; 1564
wh-629: 1413; 1435; 1436; 1474; 1475
wh-630: 1450; 1454; 1455; 1465
wh-631: 1397; 1406; 1434; 1444; 1455; 1465; 1468
wh-632: 1300; 1432; 1516; 1580
wh-633: 1466; 1467; 1469; 1492; 1516; 1529; 1536
wh-634: 1469; 1498; 1512; 1513; 1527; 1532
wh-635: 1517; 1524; 1525; 1555; 1648
wh-637: 1517; 1540; 1546
wh-640: 1533; 1534; 1549; 1553; 1558; 1559
wh-641: 1491; 1509; 1521; 1534; 1547
wh-642: 1495; 1542; 1545; 1563; 1559
wh-643: 1534; 1540; 1773; 1814
wh-644: 1546; 1555; 1562; 1598; 1568; 1648; 1618
wh-645: 1572; 5,000; 10,000
wh-646: 1618; 1630; 1648
wh-647: 1643; 1648
wh-648: 1450; 1560; 1630; 1750; 40,000; 60,000
wh-649: 1543; 1609; 1610; 1660; 1687
wh-650: 1473; 1510; 1514; 1543
wh-651: 1564; 1592; 1610; 1633; 1642
wh-652: 1571; 1601; 1609; 1619; 1630
wh-653: 1643; 1642; 1669; 1701; 1687; 1703; 1727
wh-654: 1620; 1637; 1910
wh-655: 1660; 1662; 1663; 1665
wh-656: 1415; 1492; 1497; 1499; 1519; 1522
wh-657: 1394; 1415; 1434; 1444; 1460
wh-658: 1255; 1500
wh-659: 1488; 1497; 1498
wh-660: 1460; 1469; 1497; 1498; 1502; 1503; 1524
wh-661: 1451; 1492; 1506
wh-662: 1494; 1506; 370
wh-663: 1519; 1521; 1522
wh-664: 1500; 1513; 1542; 1570
wh-665: 1485; 1504; 1521; 1529; 1547
wh-666: 30 June 1520; 1521
wh-667: 1532; 18 January 1535; 1541
wh-668: 1532; 1536; 1572
wh-669: 1492
wh-670: 1545; 1548; 1576; 1578
wh-671: 1545; 1571; 1573; 1812; 100,000; 1600
wh-672: 27.5; 1793; 1857
wh-673: 1499; 1503; 1512; 1542
wh-674: 1492; 1524; 1824; 1898
wh-675: 1415; 1500; 1510; 1999
wh-676: 1602; 1619; 1621; 1800
wh-677: 1600; 1757; 1858; 1874
wh-678: 1565; 1813; 1815
wh-679: 1607; 1609; 1610; 1619
wh-680: 1616; 1620; 1630; 1640; 1675; 1678
wh-681: 1534; 1608; 1663; 1763
wh-682: 1582; 1587; 1639; 1689
wh-683: 1728; 1768; 1771; 1773; 1779
wh-684: 1651; 1664; 1776
wh-685: 1569; 1599; 2026
wh-686: 1412; 1453; 600; 1457
wh-687: 1299; 1453; 1517; 1922
wh-688: 1432; 1444; 1451; 1453; 1454; 1481
wh-689: 1350; 1400; 37,600; 1826
wh-690: 1494; 1520; 1522; 1526; 1566
wh-691: 1529
wh-692: 1571; 12,000; 15,000
wh-693: 1835; 1863; 1865
wh-694: 1683
wh-695: 1501; 1514; 1722; 1736
wh-696: 1571; 1588; 1587; 1603; 1622; 1629
wh-697: 1598; 1600; 1611; 1722
wh-698: 874; 941; 1501
wh-699: 1526; 1700; 1739; 1858
wh-700: 1483; 1494; 1504; 1526; 1530
wh-701: 1542; 1556; 1568; 1564; 1579; 1605
wh-702: 1592; 1628; 1648; 1658; 1666
wh-703: 1632; 1643; 1648; 1653
wh-704: 1618; 1658; 1679; 1687; 1707
wh-705: 1573; 1574; 1595; 1690; 1,823; 11,500; 10,000
wh-706: 1469; 1539; 1604; 1699; 1708
wh-707: 1674; 1719; 1761; 1818
wh-708: 1500; 1800; 1560; 1660; 1759; 1955; 1956
wh-709: 1530; 1543; 1607; 18.5
wh-710: 1441; 1475; 1571; 1783
wh-711: 1368; 1421; 1644
wh-712: 1371; 1405; 1407; 1431; 1433; 1435
wh-713: 1406; 1416; 1420; 1925; 961; 753
wh-714: 1371; 1567; 1661; 1684
wh-715: 1644; 1662
wh-716: 1636; 1644; 1683; 1912
wh-717: 1654; 1661; 1669; 1683; 1689; 1722
wh-718: 1711; 1735; 1755; 1759; 1772; 1796; 1799
wh-719: 1757; 1760; 1771; 1842
wh-720: 1792; 1793; 1794
wh-721: 1467; 1573; 1590
wh-722: 1568; 21 June 1582; 1588; 1590
wh-723: 21 October 1600; 1603; 9 November 1867; 3 January 1868
wh-724: 1635; 1639; 1641; 31 March 1854
wh-725: 1443; 1446; 1894; 1940
wh-726: 1501; 1866; 1807; 12.5; 10.7
wh-727: 12.5; 1.8; 392; 1650; 1860
wh-728: 38
wh-729: 1517; 1770; 40; 1834
wh-730: 1647; 1791; 800; 1834; 1848
wh-731: 1662; 1888; 1926; 1981; 2007
wh-732: 1661; 1685; 1705; 1848; 1865
wh-733: 869; 883; 1791; 1804; 100
wh-734: 1694; 1739; 1760; 1762
wh-735: 1595; 1640; 1713; 1750; 144,000
wh-736: 1672; 1698; 150,000; 165,000; 1752
wh-737: 1600; 1650; 1724; 1727; 1892
wh-738: 1701; 1824; 1874; 1901
wh-739: 800; 1873; 1897
wh-740: 650; 1857; 1920
wh-741: 1787; 1807; 1833; 1888
wh-742: 1745; 1766; 1789; 1797
wh-743: 1807; 100; 283
wh-744: 1500; 1850
wh-745: 12.5; 1501; 1866; 1950; 1960; 105; 2015; 21; 2024
wh-746: 1715; 1751; 1772; 1784; 1789
wh-747: 1632; 1683; 1689; 1690; 1704
wh-748: 1689; 1721; 1748; 1755
wh-749: 1694; 1759; 1763; 1778
wh-750: 1712; 1750; 1762; 1778
wh-751: 1751; 1765; 1762; 1772; 17; 11
wh-752: 1740; 1796; 1760; 1847
wh-753: 22; 1765; 4; 1776; 3; 1783; 13
wh-754: 4; 1776; 2
wh-755: 19; 1775; 6; 1778; 1781; 3; 1783
wh-756: 17; 1787; 21; 1788; 4; 1789; 15; 1791
wh-757: 5; 1789; 14; 21; 1792; 9; 1799
wh-758: 14; 1789; 98
wh-759: 20; 26; 1789; 5; 3; 1791; 17
wh-760: 17; 1793; 27; 1794; 9; 40,000
wh-761: 1758; 27; 1793; 5; 1794; 28
wh-762: 15; 1769; 9; 10; 1799; 18; 1804; 22; 1815; 5; 1821
wh-763: 1803; 2; 1805; 16; 19; 1813; 18; 20; 1815; 800,000; 1 million
wh-764: 1800; 1801; 21; 1804; 2,281
wh-765: 18; 1815; 4; 30; 22,000; 24,000; 34,000; 40,000
wh-766: 1814; 1815
wh-767: 1791; 1793; 1803; 1804
wh-768: 1743; 1794; 1801; 1803
wh-769: 1808; 1810; 1824; 1826
wh-770: 1783; 1819; 1830
wh-771: 25; 1778; 12; 1817; 28; 1821; 17; 1850
wh-772: 16; 1810; 24; 27; 1821
wh-773: 12; 1848; 24; 27; 13; 1849
wh-774: 1689; 1810; 1859
wh-775: 1790s; 1861; 1871; 1918
wh-776: 1760; 1840; 46; 12; 1780
wh-777: 1560; 1767; 1750; 1850; 5.7; 16.6; 22
wh-778: 12; 1750; 1830; 1801; 3.6
wh-779: 1; 25; 1698; 1712; 5; 1769
wh-780: 19; 1736; 5; 1769; 1; 1775; 25; 1819
wh-781: 1764; 1770; 8; 120
wh-782: 1717; 1721; 1771; 1833
wh-783: 1842; 292; 1913; 2024
wh-784: 17; 1855; 11; 13; 1856; 1858; 1878
wh-785: 1556; 21; 1804; 27; 1825; 15; 1830
wh-786: 1829; 14; 1862
wh-787: 23; 1759; 17; 1761; 1776
wh-788: 1851; 1950; 45; 2025; 5,000
wh-789: 1802; 1833; 1842; 138; 2024
wh-790: 22 June 1802; 29 August 1833; 6 June 1844; 8 June 1847
wh-791: 1811; 1812; 1813; 17; 1816
wh-792: 1799; 1800; 1824; 1871; 1884; 1948
wh-793: 1818; 1848; 1867; 1883
wh-794: 29; 8; 1847; 1848; 1850; 23
wh-795: 1827
wh-796: 1870; 1914; 1915
wh-797: 1881; 4; 1882; 1910; 1930
wh-798: 1833; 1837; 24; 1844; 27; 1866
wh-799: 17; 1807; 1838; 1843
wh-800: 25; 1859; 17; 1869; 1875; 26; 1956
wh-801: 1648; 1861; 1871; 30 January 1923
wh-802: 26; 1859; 17; 1861; 20; 1870
wh-803: 4; 1807; 11; 1860; 26; 2; 1882
wh-804: 1867; 18; 1871; 16
wh-805: 1; 1815; 1862; 1871; 1890; 30; 1898
wh-806: 19 July 1870; 104,000; 2 September 1870; 28 January 1871; 10 May 1871
wh-807: 1867; 1908; 11 November 1918
wh-808: 3; 1839; 18; 1856; 1876
wh-809: 1853; 1854; 1855; 30; 1856
wh-810: 1649; 1783; 55; 1807; 3; 1861; 19
wh-811: 3; 1861; 19; 17; 5; 49; 1907; 20
wh-812: 12; 1861; 9; 1865; 6; 618,222; 750,000
wh-813: 12; 1809; 4; 1861; 15; 1865; 1; 1863
wh-814: 22; 1862; 1; 1863
wh-815: 1865; 1877; 9; 1868; 3; 1870
wh-816: 1845; 27; 2; 1848; 55%
wh-817: 28; 1830; 1831; 1833; 1838; 1839; 4,000 – 5,000
wh-818: 1848; 19; 1893; 6; 1918; 30; 1928; 18; 1920
wh-819: 27; 1759; 1790; 1792; 10; 1797
wh-820: 1842; 1848; 1858; 1872; 1875
wh-821: 1857; 1867; 1876; 24 March 1882
wh-822: 12; 1809; 27; 1831; 2; 1836; 1 July 1858; 24; 1859; 19; 1882
wh-823: 24; 1859; 1869; 1872; 1,250
wh-824: 12; 1763; 1852; 4 September 1872; 28; 1882; 6; 13
wh-825: 3; 1833; 1835
wh-826: 1870; 1914; 10.8; 1876; 90.4; 1884; 1900
wh-827: 10.8; 1876; 90.4; 1900; 1880; 1914; 15; 1884; 26; 1885; 1; 1896
wh-828: 15; 1884; 26; 1885
wh-829: 1; 1885; 15; 1908
wh-830: 5; 1853; 1888; 17; 1890; 1896; 26; 1902
wh-831: 11; 1878; 22; 1879; 1,300; 4
wh-832: 11; 1899; 31; 1902; 22,000; 28,000; 20,000
wh-833: 2; 1889; 1; 1896; 26; 4,000 – 6,000; 5,600
wh-834: 1904; 1908; 2; 28; 2021; 80; 50
wh-835: 1905; 1907; 75,000; 300,000
wh-836: 23 June 1757; 2 July 1757; 3,000; 50,000
wh-837: 1 November 1858; 1 January 1877; 15 August 1947; 700
wh-838: 10 May 1857; 14 September 1857; 19 June 1858; 8 July 1859
wh-839: 28 December 1885; 1906; 27 December 1907
wh-840: 3 November 1839; 29 August 1842; 1856; 24 October 1860
wh-841: 29 August 1842; 1899; 1923; 11 January 1943
wh-842: 11 January 1851; 19 March 1853; 19 July 1864; 20 to 30 million
wh-843: 1898; 1899; 20 June – 14 August 1900; 7 September 1901; 450 million
wh-844: 3 January 1868; 27 June 1869; 29 August 1871; 261
wh-845: 1870; 6 November 1945
wh-846: 25 July 1894; 16 September 1894; 17 April 1895
wh-847: 8 February 1904; 27 – 28 May 1905; 5 September 1905
wh-848: 1612; 1911; 1937; 1938
wh-849: 1834; 12; 1917; 2; 1920; 1
wh-850: 1896; 1901; 20; 940; 32,000
wh-851: 635; 1795; 1799; 29; 1864; 9; 1910; 63; 2010
wh-852: 5; 1830; 19; 1913; 1999
wh-853: 13; 1787; 18; 20; 1788; 26; 11; 732
wh-854: 6; 1840; 21; 500; 39; 1975
wh-855: 1775; 1883; 14; 1933; 1950
wh-856: 1845; 1855; 50; 1846; 1924; 52; 1860; 1914; 1917; 1921
wh-857: 1860; 6; 1882; 1893; 45
wh-858: 1850; 1913; 1853; 25; 6; 1870; 1930
wh-859: 14; 1879; 17; 1881; 20; 1883; 4; 1884
wh-860: 1829; 1852; 1975
wh-861: 20; 1910; 5; 1917; 30; 1920; 1.9; 3.5
wh-862: 28; 1871; 13; 1888; 600,000
wh-863: 1794; 1796; 1813; 1828; 30; 1906; 31; 1925
wh-864: 20; 1853; 1; 1868; 1874; 1905; 3; 1893; 23; 1910
wh-865: 3; 24; 1908; 17; 27; 1909
wh-866: 1882; 14; 1896; 29; 31; 1897; 1948; 726,000
wh-867: 1717; 1821; 1871; 1873; 21; 1931; 20 April 1933
wh-868: 5; 1858; 16; 27; 1866
wh-869: 1851; 48,240,765; 1900; 1928; 6
wh-870: 1818
wh-871: 28; 1914; 6; 1917; 11; 1918; 65; 10
wh-872: 4; 1894; 8; 1904; 31; 1907; 5; 1914
wh-873: 28; 1914; 19
wh-874: 28; 1914; 5; 6; 23; 48; 4
wh-875: 1905; 4; 1914; 5; 12; 9
wh-876: 1914; 18; 8; 1918; 11; 600
wh-877: 1864; 1865; 1914; 4; 6
wh-878: 5; 12; 1914
wh-879: 21; 18; 1916; 700,000
wh-880: 1; 18; 1916; 57,470; 12
wh-881: 19; 18; 1915; 25; 9; 1916; 58,000; 78,000; 87,000
wh-882: 17; 1914; 1915; 4; 1916; 3; 1918
wh-883: 4; 1915; 7; 1,198; 1916; 1; 1917
wh-884: 29; 1899; 22; 1915; 17; 1925; 1; 1.3
wh-885: 8; 1914; 1916; 1917; 14; 1918
wh-886: 19; March 1915; January 1917; 73; 1; July 1918; 134; 700,000
wh-887: 24; April 1915; 27; May 1915; 1916; 664,000; 1.5
wh-888: 5; June 1916; 10; 6; July 1917; 1; October 1918
wh-889: 9; 16; May 1916; 26; November 1917; April 1920
wh-890: 31; October 1917; 2; November 1917; 24; July 1922
wh-891: 2; 1917; 4; 82; 6; 18; 116,516
wh-892: 8; 1918; 11; 5; 10; 00; 11,000
wh-893: 28; 1919; 10; 1920; 132; 1921; 100,000
wh-894: 10; 1920; 15; 19; 1946; 63; 60
wh-895: 1918; 1919; 500; 17; 100; 50
wh-896: 8 March 1917; 23 February; 15 March 1917; 2 March; 7 November 1917; 25 October; 19 January 1918; 6 January
wh-897: 22 April 1870; 10 April; 8 November 1917; 5 September 1918; March 1921; 21 January 1924
wh-898: 1903; January 1912; 7 November 1917; 25 October; 8 March 1918
wh-899: May 1918; October 1919; November 1920; 18 March 1921; 7 to 10 million
wh-900: 30 December 1922; 31 January 1924; 26 December 1991; 15
wh-901: 18 December 1878; 3 April 1922; 1937 – 1938; June 1941; 5 March 1953
wh-902: 1928 – 1932; 7 January 1933; 1933 – 1937
wh-903: 1932; 1933; 22; 3.9; 2.6; 5
wh-904: 1936; 1938; 30; 1937; 17; 681,692; 800,000
wh-905: 9; 1918; 11; 1919; 14; 30; 1933
wh-906: July 1922; November 1923; January 1923; 15 November 1923; 4.2 trillion
wh-907: 3 September 1929; 381.17; 24 October 1929; 29 October 1929; 8 July 1932; 41.22
wh-908: August 1929; March 1933; 1932; 1941
wh-909: 2 July 1932; 6 March 1933; 16 June 1933; 14 August 1935; 25 June 1938
wh-910: 1919; October 1922; 3 October 1935
wh-911: 29 July 1883; 23 March 1919; 31 October 1922; 25 July 1943; 28 April 1945
wh-912: 20 April 1889; 30 January 1933; 2 August 1934; 30 April 1945
wh-913: 30 January 1933; 23 March 1933; 14 July 1933; 2 August 1934
wh-914: 15 September 1935; 14 November 1935
wh-915: June 1935; 7 March 1936; 29 – 30 September 1938; 15 March 1939
wh-916: 1 September 1939; 2 September 1945; 55; 75
wh-917: 23 August 1939; 22 June 1941; 24 December 1989
wh-918: 1 September; 6 October 1939; 17 September 1939; 10,600; 70,000
wh-919: October 1938; 1940; December 1941
wh-920: 10 May; 25 June 1940; 22 June 1940; 27,000; 50,000; 92,000; 100,000
wh-921: 26 May; 4 June 1940; 338,226
wh-922: 10 July; 31 October 1940; 449; 1,733; 915
wh-923: 7 September 1940; 14; 10; 11 May 1941; 43,685
wh-924: 22 June 1941; 5 December
wh-925: 8 September 1941; 27 January 1944; 872; 632,253; 1 million
wh-926: 17; 1942; 2; 1943; 400,000; 91,000
wh-927: 7 July 1937; 2 September 1945; 14; 20; 95.4
wh-928: 13; 1937; 1938; 200,000; 300,000; 20,000
wh-929: 7; 1941; 2,403; 1,177
wh-930: 7 December 1941; June 1942; 2 September 1945; 3; 21
wh-931: 7 June 1942
wh-932: 13 September 1940; 13 May 1943
wh-933: 23 October; 4 November 1942; 13,500
wh-934: 1933; 1941; 1945; 6
wh-935: 14; 1940; 1942; 27; 1945; 1.1
wh-936: 1937–1945
wh-937: 6 June 1944; 4,436
wh-938: 16 December 1944; 28 January 1945; 19,276
wh-939: 16 April; 2 May 1945; 30 April 1945; 81,116
wh-940: 6 August 1945; 9 August 1945; 110,000; 210,000
wh-941: 26 July 1945; 14 August 1945; 15 August 1945; 2 September 1945
wh-942: 8 August 1945; 20 November 1945 – 1 October 1946; 1946 – 1949
wh-943: May 1945; September 1945; July 1947; 1951
wh-944: 26 June 1945; 24 October 1945; 2011
wh-945: 10 December 1948; 1966; 1976
wh-946: 19 October 1945; 1947; 1991
wh-947: 5 March 1946; 11 September 1989
wh-948: 12 March 1947; 22 May 1947
wh-949: 5 June 1947; 3 April 1948; 1952
wh-950: 24 June 1948; 12 May 1949; 26 June 1948; 30 September 1949
wh-951: 4 April 1949; 12 September 2001; 7 March 2024; 32
wh-952: 14 May 1955; 20 – 21 August 1968; 1 July 1991; 8
wh-953: 1 August 1927; 1946; 1 October 1949; 1.2 million
wh-954: 26 December 1893; January 1935; 1 October 1949; 9 September 1976
wh-955: 25 June 1950; 19 October 1950; 27 July 1953; 3 million
wh-956: 29 August 1949; 1 November 1952; 1986; 31 July 1991
wh-957: December 1963; 26 May 1972
wh-958: 23 October 1956; 1 November 1956; 4 November 1956; 11 November 1956
wh-959: 13 August 1961; 9 November 1989
wh-960: 26 July 1953; 2 December 1956; 1 January 1959
wh-961: 14 October 1962; 16; 28; 22 October; 20 November 1962; April 1963
wh-962: 4 October 1957; 12 April 1961; 20 July 1969; 17 July 1975
wh-963: 16 July 1969; 20 July; 21 July 1969; 24 July 1969
wh-964: 1 November 1955; 27 January 1973; 30 April 1975
wh-965: 5 January 1968; 5 April 1968; 137
wh-966: 1969; 1979; 26 May 1972; 1 August 1975
wh-967: 1958; 1960; 1959; 1961; 15; 55
wh-968: 16 May 1966; October 1976; 1968; 1971; 500,000; 8
wh-969: 24; 1979; 14; 15; 1989; 14,500; 877,000
wh-970: 9; 1989; 3; 1990; 11; 30; 13; 1961; 140
wh-971: 1945; 6 March 1957; 1960; 14 December 1960
wh-972: 28 December 1885; 12 March 1930; 8 August 1942; 15 August 1947
wh-973: 2 October 1869; 1893; 1914; 12 March 1930; 30 January 1948
wh-974: 3 June 1947; 15 August 1947
wh-975: 17 August 1945; 27 December 1949
wh-976: 14 May 1948; 7 October 2023; 10 October 2025
wh-977: 26 July 1956; 29 October 1956; 8 March 1957
wh-978: 1 November 1954; 19 March 1962; 5 July 1962
wh-979: 1 January 1960; 30 June 1960; 28 November 1960
wh-980: 21 September 1909; 21 March 1952; 6 March 1957; 1 July 1960; 24 February 1966; 27 April 1972
wh-981: 1 – 6 September 1961; 25
wh-982: 26 May 1948; 21 March 1960; 16 June 1976; 27 April 1994
wh-983: 18 July 1918; 12 June 1964; 11 February 1990; 10 May 1994 – 16 June 1999; 5 December 2013
wh-984: 9 January 1978; 16 January 1979; 11 February 1979; 1 April 1979
wh-985: 1962; 5 February 1967; 1985
wh-986: 15 April 1989; 20 May 1989; 4 June 1989
wh-987: 21 August 1991; 8 December 1991; 25 December 1991; 26 December 1991
wh-988: 18 March 1990; 1 July 1990; 12 September 1990; 3 October 1990; 15 March 1991
wh-989: 7 February 1992; 1 November 1993; 31 January 2020; 27; 451
wh-990: 18 – 22 December 1978; 26 August 1980; 11 December 2001; 800
wh-991: 25 June 1991; July 1995; 13 August 2001
wh-992: 21 April 1994; 8 November 1994
wh-993: 1914; 1945; 1 January 1995
wh-994: 29 October 1969; 1 January 1983; 30 April 1993
wh-995: 11 September 2001; 2,977; 90; 19; 7 October 2001
wh-996: 20 September 2001; 7 October 2001; 20 March 2003; 30 August 2021; 940,000
wh-997: 17 December 2010; 14 January 2011; 11 February 2011; 8 December 2024
wh-998: 12 December 2015
wh-999: 30 January 2020; 11 March 2020; 5 May 2023; 22.1 million; 7 million
wh-1000: 1952; 2000; 4 March 2024; 12 votes to 4
```
