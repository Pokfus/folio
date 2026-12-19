# Europe — the geography card plan

The collection is **Europe** (`geo-europe`), a continent in the Geography SECTION on the Collections page, beside **World**
(`geo-world`) and the five country collections. Its prefix is **`geu-`**. It was planned on 2026-12-19, on request ("plan geography
collections for Europe, Asia, Africa, North America and South America, Oceania"), together with its five sibling continents,
on Japan's and India's pattern: **the structure and the running orders, with no cards written**.

It is **308 numbers in five decks**:

| deck | id | numbers | format |
|---|---|---|---|
| The countries and territories | `geo-europe-countries` | `geu-001`–`geu-055` | map card (a shaded shape), **the twin of a `gw-` card** |
| The capitals | `geo-europe-capitals` | `geu-501`–`geu-555` and `geu-591`–`geu-591` | map card with a dot, **the twin of a `gw-` card** |
| Other great cities | `geo-europe-cities` | `geu-701`–`geu-800` | map question on a locator |
| Rivers, lakes and seas | `geo-europe-water` | `geu-801`–`geu-850` | map question on a locator |
| Mountains, deserts and plains | `geo-europe-mountains` | `geu-901`–`geu-950` | map question on a locator |

The ranges `test-card-plans.js` checks: 1–55, 501–550, 553–554, 591, 701–850, 901–950.

📖 **`docs/world-geography-card-plan.md`** is the rulebook for the first two decks (what a background may say, `gw-audit.js`'s
four rules, the names, the capitals with more than one seat) and 📖 **`docs/geography-card-plan.md`** describes the map card;
📖 **`docs/japan-geography-card-plan.md`** "Other great cities" and "The physical decks" (and the files they point at) are the
rulebook for the three locator decks. **Read the sections each deck below points at before writing a card.** This file records
only the running orders and the decisions particular to Europe.

**Written so far: 0.** The next card is the lowest `geu-NNN` not in `data.js`:

    node .claude/next-cards.js geu- 5

---

## What is in: the UN's M49 regions

**The continent is the United Nations Statistics Division's M49 standard** (*Standard country or area codes for statistical
use*, the overview table at `unstats.un.org/unsd/methodology/m49/overview/`, read 2026-12-19) — a published, citable scheme
rather than a judgment per country. Europe is M49's region **Europe** (Eastern, Northern, Southern and Western Europe, with the Channel Islands, the Isle of Man, Åland, the Faroes and Gibraltar), plus **Kosovo**, which M49 does not list and which World Geography cards (`gw-153`).

**Five countries straddle the conventional Europe–Asia line** (the Urals, the Ural River, the Caspian, the watershed of the Greater Caucasus, the Turkish Straits) and are carded in BOTH this collection and Asia: **Russia, Turkey, Kazakhstan, Azerbaijan and Georgia** (M49 files Russia under Europe and the other four under Asia). **Cyprus and Armenia** lie wholly south of that line and are Asia's only, as M49 has them; each card's prose may say that Cyprus is a member of the European Union and Armenia of the Council of Europe — one sentence, never the subject.

**The country list is World Geography's** (`gw-001`–`gw-233`), filtered to the continent: nothing is carded here that the
world collection does not card, and every entity it cards falls in exactly one continent but for the five that straddle
Europe and Asia.

## The countries and capitals are TWINS of World Geography's cards

**Every country and capital card here repeats a `gw-` card's answer side verbatim** — the background, the date line, the
facts grid, the citations — and only its number, deck and question differ (the question is the same map, framed as in
World Geography). This is the arrangement the Flags deck already has (📖 `docs/flags-card-plan.md`): those 470 answers
are written, sourced and audited (`gw-audit.js` reports 0 on its four rules), and writing them a second time would make
two cards that say different things about one country. The list names each card's twin.

Two consequences, both binding:
- **A correction to a `gw-` country or capital card is carried to its continental twin(s) in the same commit** (and to its
  `fl-` twin, as now). Nothing on the page can see the drift.
- **Before the first `geu-0NN` or `geu-5NN` card ships, the twin check must exist**: extend `.claude/check-flag-twins.js` (or
  write a sibling) to compare every continental twin with its `gw-` card, and add it to CI. Until it exists, no twin card is
  written. A deferred `gw-` card is deferred here too (the list says so).

## How the running orders were chosen

**Countries: World Geography's order** — that collection's population order, read as it stands, with the other continents'
entries taken out. **THE ORDER IS FIXED AT PLANNING TIME AND IS NOT RE-SORTED**; a card id is a permanent address. A card's
own population figure is its twin's.

**Capitals: 500 above their own country**, so the two decks pair by arithmetic, as World Geography's do. A country with more than one seat keeps its first at the paired number and its others at `geu-591` on: Netherlands (`The Hague`). **No capital card for Gibraltar, Monaco, Vatican City**: World Geography's numbers for them are unused for the reasons its plan gives (a city-state's capital is the whole territory; Western Sahara's two claimed capitals are each one side's answer), and the numbers are unused here.

**Cities: by population in 2025**, from the UN Population Division's ***World Urbanization Prospects: The 2025 Revision***,
File 21 (*Population Residing in Cities with 50,000 Inhabitants or More*, `population.un.org/wup/`, licence CC BY 3.0 IGO),
read 2026-12-19. That file uses the **Degree of Urbanisation**: a city is a contiguous area of at least 1,500 people a square
kilometre and at least 50,000 people, measured on a one-kilometre grid — **one definition for every country**, which no
national census list gives. The deck is the most populous WUP cities on the continent that are **not a capital** (WUP's
own capital flag, and every seat World Geography cards). The floor is Bergamo (398 thousand). Russian cities are split at the Urals: a WUP city west of 60° E is Europe's, east of it Asia's (Perm, Ufa and Orenburg are here; Yekaterinburg, Chelyabinsk and Novosibirsk are Asia's). Kazakh cities west of the Ural River (52° E) would be here, and none reaches the floor. **Istanbul is in both collections' city decks**: the city spans the Bosporus and its historic core is on the European shore. Other Turkish cities are Asia's.

**WUP's clusters carry the name of one place in them**, and a few are named for a suburb, a village or a region. Those were
read one by one: **dropped** (a suburb or village label inside a city already listed, or a dense-countryside cluster whose named place is a small town): Тимофеевка, Çerkezköy. **Renamed** to the city's English name: Dusseldorf → Düsseldorf, Krakow → Kraków, Lodz → Łódź, Poznan → Poznań, Gdansk → Gdańsk, Zurich → Zürich, Malmo → Malmö, Homel → Gomel, Mahilioŭ → Mogilev.
**A plan line is a subject to research, not a fact**: retitle a line in the same commit when research says so. A card's own
population is researched and cited when it is written (a national statistics office first); the WUP figure decides the ORDER
and nothing else.

**Physical decks: by how well the name is known**, the sibling decks' axis and `difficulty`'s: the first fifth household names,
the last fifth the hard ones.

## The cities deck (a LOCATOR deck)

The Japan cities deck's format, unchanged: a map question on a point locator, **"The city marked on the map is ___."**, the
coordinate FETCHED by `add-card.js` (never WUP's population-weighted centre, which is not the city's centre), `undatable`
unless the city's founding is the card's own date line, two blocks of five sentences — the city as a place, then its
history — and the facts grid **Population | Area / Country | Known for** (`?` for a cell no opened source gives). Tag 1
`place`, then `geography`, `europe`, `city`.

## The physical decks — water, and mountains, deserts and plains

**The US, China, Russia, India and Japan physical decks are the rulebook**: every card a map question (`locator.ask: true`) with
the short prompt ("The river traced on the map is ___.", else "The <sea / gulf / strait / lake / waterfall / mountain /
volcano / range / desert / plain / plateau / peninsula / glacier / cave> marked on the map is ___."); ten sentences in two
blocks of five; `undatable: true` unless a date is the feature's own; three `why` items; a glossary term per answer. The
facts grid is Russia's with **Countries** for *Federal subjects*. **A range with no honest spine of fetched summit
coordinates gets no locator** and is deferred, as Russia deferred seven. **An area is SHADED** where
`atlas/data/area-outlines.js` has it (CLAUDE.md "Areas in windows"), never a dot.

**Rivers: the `rivers.js` names, read 2026-12-19.** A river card traces its line only if `locator.rivers` names its EXACT
`rivers.js` entries. Of this deck's rivers, a same-named entry exists for `Danube`, `Rhine`, `Thames`, `Volga`, `Seine`, `Elbe`, `Loire`, `Rhône`, `Po`, `Vistula`, `Oder`, `Ebro`, `Garonne`, `Shannon`, `Don` (marked "traced" in the list; confirm
the entry is the right river and add its tributary segments when the card is written). Every other river is a dot and says
"marked", never "traced".

**Out:** the Atlantic and Arctic Oceans (the sibling decks' rule on oceans); **the Caspian Sea** (Asia's water deck carries it; it is a lake shared by both continents and one collection is enough — reverse this only on request); islands that are countries or territories (Iceland, Malta, Cyprus, the Faroes), which the country deck draws; Crimean features (above). **In:** a sea or river shared with Asia or Africa where most of it is European (the Black Sea, the Mediterranean, the Volga, the Ural Mountains, the Caucasus as a range).

## Disputes

**Kosovo** is carded (as World Geography does) and its card says in one sentence who recognises it and who does not. **Crimea** is not carded on its own and no feature's card is about the annexation; a Crimean feature is out of the physical decks for the same reason (the India plan's rule: a card would be about the standing, not the ground). **Gibraltar** is carded with no capital card (World Geography's rule: the capital IS the territory), and its card names Spain's claim in one sentence. The rule is the India plan's: who administers and who claims, in one plain sentence with a cited source, never
which side is right.

## Sourcing

The twins carry their own sources. For the three locator decks, likely spines, **to be checked rather than assumed**
(`node .claude/check-reach.js` says which hosts answer): the national statistics offices for city populations; UNEP, the
national mapping agencies and the national geological surveys for heights, areas and lengths; the Smithsonian's Global
Volcanism Program for volcanoes; UNESCO's World Heritage pages for listed sites; Wikidata for coordinates. **The citation bar
is the site's own.**

## The glossary

Grep `glossary.js` for every answer's slug before `add-glossary.js`, which overwrites in silence; many cities, rivers and
ranges here are terms already (World Geography's and the country collections' decks wrote them). A city name shared with
another (Saint Petersburg, Valencia, Hyderabad, Barcelona, San José, Córdoba) keys the second as `Name_(Country)` after
reading the existing term.

## Still to do before the first card

- the twin check (above) — it gates the country and capital decks only; the three locator decks can start at once;
- `COLLECTION_TARGET` in `app.js` is 308 (set with this plan).

---

# The list

## The countries and territories — `geo-europe-countries`

55 cards, in World Geography's population order (its running order filtered to Europe); each the twin of the `gw-` card named.

  geu-001  Russia  (twin of gw-009)  (transcontinental: also in Asia)
  geu-002  Turkey  (twin of gw-018)  (transcontinental: also in Asia)
  geu-003  Germany  (twin of gw-019)
  geu-004  United Kingdom  (twin of gw-021)
  geu-005  France  (twin of gw-023)
  geu-006  Italy  (twin of gw-025)
  geu-007  Spain  (twin of gw-032)
  geu-008  Ukraine  (twin of gw-041)
  geu-009  Poland  (twin of gw-042)
  geu-010  Kazakhstan  (twin of gw-064)  (transcontinental: also in Asia)
  geu-011  Romania  (twin of gw-067)
  geu-012  Netherlands  (twin of gw-072)
  geu-013  Belgium  (twin of gw-082)
  geu-014  Czechia  (twin of gw-088)
  geu-015  Portugal  (twin of gw-090)
  geu-016  Sweden  (twin of gw-093)
  geu-017  Greece  (twin of gw-094)
  geu-018  Azerbaijan  (twin of gw-095)  (transcontinental: also in Asia)
  geu-019  Hungary  (twin of gw-097)
  geu-020  Austria  (twin of gw-098)
  geu-021  Belarus  (twin of gw-099)
  geu-022  Switzerland  (twin of gw-100)
  geu-023  Serbia  (twin of gw-110)
  geu-024  Bulgaria  (twin of gw-111)
  geu-025  Denmark  (twin of gw-115)
  geu-026  Finland  (twin of gw-117)
  geu-027  Norway  (twin of gw-119)
  geu-028  Slovakia  (twin of gw-120)
  geu-029  Ireland  (twin of gw-121)
  geu-030  Croatia  (twin of gw-130)
  geu-031  Georgia  (twin of gw-131)  (transcontinental: also in Asia)
  geu-032  Bosnia and Herzegovina  (twin of gw-136)  [map key: Bosnia and Herz.]
  geu-033  Lithuania  (twin of gw-139)
  geu-034  Moldova  (twin of gw-145)
  geu-035  Albania  (twin of gw-146)
  geu-036  Slovenia  (twin of gw-149)
  geu-037  Latvia  (twin of gw-151)
  geu-038  North Macedonia  (twin of gw-152)
  geu-039  Kosovo  (twin of gw-153)
  geu-040  Estonia  (twin of gw-156)
  geu-041  Luxembourg  (twin of gw-168)
  geu-042  Montenegro  (twin of gw-170)
  geu-043  Malta  (twin of gw-172)
  geu-044  Iceland  (twin of gw-178)
  geu-045  Jersey  (twin of gw-195)
  geu-046  Isle of Man  (twin of gw-198)
  geu-047  Andorra  (twin of gw-199)
  geu-048  Guernsey  (twin of gw-201)
  geu-049  Faroe Islands  (twin of gw-205)  [map key: Faeroe Is.]
  geu-050  Liechtenstein  (twin of gw-211)
  geu-051  Gibraltar  (twin of gw-213)
  geu-052  Monaco  (twin of gw-214)
  geu-053  San Marino  (twin of gw-216)
  geu-054  Åland  (twin of gw-217)
  geu-055  Vatican City  (twin of gw-232)  [map key: Vatican]

## The capitals — `geo-europe-capitals`

53 cards, each 500 above its country; the 1 second and third seats at geu-591 on; no card for Gibraltar, Monaco, Vatican City (World Geography's reasons, below).

  geu-501  Moscow  [Russia]  (twin of gw-509)
  geu-502  Ankara  [Turkey]  (twin of gw-518)
  geu-503  Berlin  [Germany]  (twin of gw-519)
  geu-504  London  [United Kingdom]  (twin of gw-521)
  geu-505  Paris  [France]  (twin of gw-523)
  geu-506  Rome  [Italy]  (twin of gw-525)
  geu-507  Madrid  [Spain]  (twin of gw-532)
  geu-508  Kyiv  [Ukraine]  (twin of gw-541)
  geu-509  Warsaw  [Poland]  (twin of gw-542)
  geu-510  Astana  [Kazakhstan]  (twin of gw-564)
  geu-511  Bucharest  [Romania]  (twin of gw-567)
  geu-512  Amsterdam  [Netherlands — the constitutional capital]  (twin of gw-572)
  geu-513  Brussels  [Belgium]  (twin of gw-582)
  geu-514  Prague  [Czechia]  (twin of gw-588)
  geu-515  Lisbon  [Portugal]  (twin of gw-590)
  geu-516  Stockholm  [Sweden]  (twin of gw-593)
  geu-517  Athens  [Greece]  (twin of gw-594)
  geu-518  Baku  [Azerbaijan]  (twin of gw-595)
  geu-519  Budapest  [Hungary]  (twin of gw-597)
  geu-520  Vienna  [Austria]  (twin of gw-598)
  geu-521  Minsk  [Belarus]  (twin of gw-599)
  geu-522  Bern  [Switzerland]  (twin of gw-600)
  geu-523  Belgrade  [Serbia]  (twin of gw-610)
  geu-524  Sofia  [Bulgaria]  (twin of gw-611)
  geu-525  Copenhagen  [Denmark]  (twin of gw-615)
  geu-526  Helsinki  [Finland]  (twin of gw-617)
  geu-527  Oslo  [Norway]  (twin of gw-619)
  geu-528  Bratislava  [Slovakia]  (twin of gw-620)
  geu-529  Dublin  [Ireland]  (twin of gw-621)
  geu-530  Zagreb  [Croatia]  (twin of gw-630)
  geu-531  Tbilisi  [Georgia]  (twin of gw-631)
  geu-532  Sarajevo  [Bosnia and Herzegovina]  (twin of gw-636)
  geu-533  Vilnius  [Lithuania]  (twin of gw-639)
  geu-534  Chișinău  [Moldova]  (twin of gw-645)
  geu-535  Tirana  [Albania]  (twin of gw-646)
  geu-536  Ljubljana  [Slovenia]  (twin of gw-649)
  geu-537  Riga  [Latvia]  (twin of gw-651)
  geu-538  Skopje  [North Macedonia]  (twin of gw-652)
  geu-539  Pristina  [Kosovo]  (twin of gw-653)
  geu-540  Tallinn  [Estonia]  (twin of gw-656)
  geu-541  Luxembourg  [Luxembourg]  (twin of gw-668)
  geu-542  Podgorica  [Montenegro]  (twin of gw-670)
  geu-543  Valletta  [Malta]  (twin of gw-672)
  geu-544  Reykjavík  [Iceland]  (twin of gw-678)
  geu-545  Saint Helier  [Jersey]  (twin of gw-695; deferred with its twin)
  geu-546  Douglas  [Isle of Man]  (twin of gw-698)
  geu-547  Andorra la Vella  [Andorra]  (twin of gw-699)
  geu-548  Saint Peter Port  [Guernsey]  (twin of gw-701)
  geu-549  Tórshavn  [Faroe Islands]  (twin of gw-705)
  geu-550  Vaduz  [Liechtenstein]  (twin of gw-711)
  geu-553  San Marino  [San Marino]  (twin of gw-716)
  geu-554  Mariehamn  [Åland]  (twin of gw-717)
  geu-591  The Hague  [Netherlands — the seat of government]  (twin of gw-758)

## Other great cities — `geo-europe-cities`

100 cards, by population in 2025 (UN *World Urbanization Prospects 2025*, File 21); not a capital; locator map questions.

  geu-701  Istanbul  [Turkey]
  geu-702  Saint Petersburg  [Russia]
  geu-703  Barcelona  [Spain]
  geu-704  Naples  [Italy]
  geu-705  Essen  [Germany]
  geu-706  Birmingham  [United Kingdom]
  geu-707  Milan  [Italy]
  geu-708  Manchester  [United Kingdom]
  geu-709  Munich  [Germany]
  geu-710  Hamburg  [Germany]
  geu-711  Valencia  [Spain]
  geu-712  Kharkiv  [Ukraine]
  geu-713  Liverpool  [United Kingdom]
  geu-714  Lyon  [France]
  geu-715  Nizhny Novgorod  [Russia]
  geu-716  Turin  [Italy]
  geu-717  Kazan  [Russia]
  geu-718  Cologne  [Germany]
  geu-719  Rostov-on-Don  [Russia]
  geu-720  Leeds  [United Kingdom]
  geu-721  Rotterdam  [Netherlands]
  geu-722  Porto  [Portugal]
  geu-723  Glasgow  [United Kingdom]
  geu-724  Samara  [Russia]
  geu-725  Düsseldorf  [Germany]
  geu-726  Frankfurt  [Germany]
  geu-727  Odesa  [Ukraine]
  geu-728  Stuttgart  [Germany]
  geu-729  Lille  [France]
  geu-730  Marseille  [France]
  geu-731  Ufa  [Russia]
  geu-732  Voronezh  [Russia]
  geu-733  Katowice  [Poland]
  geu-734  Dnipro  [Ukraine]
  geu-735  Krasnodar  [Russia]
  geu-736  Saratov  [Russia]
  geu-737  Newcastle upon Tyne  [United Kingdom]
  geu-738  Bonn  [Germany]
  geu-739  Thessaloniki  [Greece]
  geu-740  Dortmund  [Germany]
  geu-741  Bilbao  [Spain]
  geu-742  Makhachkala  [Russia]
  geu-743  Donetsk  [Ukraine]
  geu-744  Seville  [Spain]
  geu-745  Kraków  [Poland]
  geu-746  Zürich  [Switzerland]
  geu-747  Palermo  [Italy]
  geu-748  Wuppertal  [Germany]
  geu-749  Volgograd  [Russia]
  geu-750  Antwerp  [Belgium]
  geu-751  Nottingham  [United Kingdom]
  geu-752  Nuremberg  [Germany]
  geu-753  Toulouse  [France]
  geu-754  Bordeaux  [France]
  geu-755  Lviv  [Ukraine]
  geu-756  Bristol  [United Kingdom]
  geu-757  Hanover  [Germany]
  geu-758  Izhevsk  [Russia]
  geu-759  Zaragoza  [Spain]
  geu-760  Łódź  [Poland]
  geu-761  Zaporizhzhia  [Ukraine]
  geu-762  Gothenburg  [Sweden]
  geu-763  Dresden  [Germany]
  geu-764  Yaroslavl  [Russia]
  geu-765  Sheffield  [United Kingdom]
  geu-766  Leipzig  [Germany]
  geu-767  Genoa  [Italy]
  geu-768  Leicester  [United Kingdom]
  geu-769  Gomel  [Belarus]
  geu-770  Astrakhan  [Russia]
  geu-771  Málaga  [Spain]
  geu-772  Edinburgh  [United Kingdom]
  geu-773  Utrecht  [Netherlands]
  geu-774  Wrocław  [Poland]
  geu-775  Naberezhnye Chelny  [Russia]
  geu-776  Poznań  [Poland]
  geu-777  Portsmouth  [United Kingdom]
  geu-778  Kryvyi Rih  [Ukraine]
  geu-779  Palma de Mallorca  [Spain]
  geu-780  Brighton  [United Kingdom]
  geu-781  Ryazan  [Russia]
  geu-782  Cheboksary  [Russia]
  geu-783  Nantes  [France]
  geu-784  Catania  [Italy]
  geu-785  Penza  [Russia]
  geu-786  Mannheim  [Germany]
  geu-787  Bologna  [Italy]
  geu-788  Belfast  [United Kingdom]
  geu-789  Geneva  [Switzerland]
  geu-790  Kaliningrad  [Russia]
  geu-791  Florence  [Italy]
  geu-792  Coventry  [United Kingdom]
  geu-793  Wiesbaden  [Germany]
  geu-794  Orenburg  [Russia]
  geu-795  Bremen  [Germany]
  geu-796  Mykolaiv  [Ukraine]
  geu-797  Nice  [France]
  geu-798  Podolsk  [Russia]
  geu-799  Strasbourg  [France]
  geu-800  Bergamo  [Italy]

## Rivers, lakes and seas — `geo-europe-water`

50 cards: seas, gulfs, straits, rivers, lakes, waterfalls and wetlands, by how well the name is known.

  geu-801  Mediterranean Sea
  geu-802  Danube  (traced: `Danube`)
  geu-803  Rhine  (traced: `Rhine`)
  geu-804  Thames  (traced: `Thames`)
  geu-805  Volga  (traced: `Volga`)
  geu-806  Baltic Sea
  geu-807  North Sea
  geu-808  Seine  (traced: `Seine`)
  geu-809  English Channel
  geu-810  Black Sea
  geu-811  Strait of Gibraltar
  geu-812  Adriatic Sea
  geu-813  Loch Ness
  geu-814  Lake Geneva
  geu-815  Bosporus
  geu-816  Elbe  (traced: `Elbe`)
  geu-817  Loire  (traced: `Loire`)
  geu-818  Tiber
  geu-819  Bay of Biscay
  geu-820  Aegean Sea
  geu-821  Lake Como
  geu-822  Rhône  (traced: `Rhône`)
  geu-823  Po  (traced: `Po`)
  geu-824  Dnieper
  geu-825  Irish Sea
  geu-826  Lake Constance
  geu-827  Ionian Sea
  geu-828  Tyrrhenian Sea
  geu-829  Vistula  (traced: `Vistula`)
  geu-830  Oder  (traced: `Oder`)
  geu-831  Ebro  (traced: `Ebro`)
  geu-832  Tagus
  geu-833  Douro
  geu-834  Garonne  (traced: `Garonne`)
  geu-835  Shannon  (traced: `Shannon`)
  geu-836  Lake Ladoga
  geu-837  Lake Onega
  geu-838  Sea of Azov
  geu-839  Dardanelles
  geu-840  Gulf of Bothnia
  geu-841  Gulf of Finland
  geu-842  Barents Sea
  geu-843  Lake Balaton
  geu-844  Lake Garda
  geu-845  Rhine Falls
  geu-846  Lake Vänern
  geu-847  Don  (traced: `Don`)
  geu-848  Sognefjord
  geu-849  Lake Ohrid
  geu-850  Strait of Messina

## Mountains, deserts and plains — `geo-europe-mountains`

50 cards: ranges, peaks, volcanoes, deserts, plains, plateaus, peninsulas, glaciers and caves, by how well the name is known.

  geu-901  Alps
  geu-902  Mont Blanc
  geu-903  Matterhorn
  geu-904  Pyrenees
  geu-905  Mount Vesuvius
  geu-906  Mount Etna
  geu-907  Ural Mountains
  geu-908  Carpathian Mountains
  geu-909  Mount Elbrus
  geu-910  Caucasus Mountains
  geu-911  Apennines
  geu-912  Scandinavian Mountains
  geu-913  Ben Nevis
  geu-914  Dolomites
  geu-915  Mount Olympus
  geu-916  Iberian Peninsula
  geu-917  Balkan Peninsula
  geu-918  Scandinavian Peninsula
  geu-919  Rock of Gibraltar
  geu-920  White Cliffs of Dover
  geu-921  Black Forest
  geu-922  Eiger
  geu-923  Zugspitze
  geu-924  Mount Teide
  geu-925  Vatnajökull
  geu-926  Hekla
  geu-927  Stromboli
  geu-928  Giant's Causeway
  geu-929  Great Hungarian Plain
  geu-930  North European Plain
  geu-931  Massif Central
  geu-932  Jutland
  geu-933  Balkan Mountains
  geu-934  Dinaric Alps
  geu-935  Tatra Mountains
  geu-936  Sierra Nevada
  geu-937  Aletsch Glacier
  geu-938  Jungfrau
  geu-939  Snowdon
  geu-940  Pennines
  geu-941  Ardennes
  geu-942  Jura Mountains
  geu-943  Vosges
  geu-944  Cantabrian Mountains
  geu-945  Grossglockner
  geu-946  Triglav
  geu-947  Meseta Central
  geu-948  Peloponnese
  geu-949  Postojna Cave
  geu-950  Rila
