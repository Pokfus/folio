# North America — the geography card plan

The collection is **North America** (`geo-north-america`), a continent in the Geography SECTION on the Collections page, beside **World**
(`geo-world`) and the five country collections. Its prefix is **`gna-`**. It was planned on 2026-12-19, on request ("plan geography
collections for Europe, Asia, Africa, North America and South America, Oceania"), together with its five sibling continents,
on Japan's and India's pattern: **the structure and the running orders, with no cards written**.

It is **276 numbers in five decks**:

| deck | id | numbers | format |
|---|---|---|---|
| The countries and territories | `geo-north-america-countries` | `gna-001`–`gna-038` | map card (a shaded shape), **the twin of a `gw-` card** |
| The capitals | `geo-north-america-capitals` | `gna-501`–`gna-538` | map card with a dot, **the twin of a `gw-` card** |
| Other great cities | `geo-north-america-cities` | `gna-701`–`gna-800` | map question on a locator |
| Rivers, lakes and seas | `geo-north-america-water` | `gna-801`–`gna-850` | map question on a locator |
| Mountains, deserts and plains | `geo-north-america-mountains` | `gna-901`–`gna-950` | map question on a locator |

The ranges `test-card-plans.js` checks: 1–38, 501–538, 701–850, 901–950.

📖 **`docs/world-geography-card-plan.md`** is the rulebook for the first two decks (what a background may say, `gw-audit.js`'s
four rules, the names, the capitals with more than one seat) and 📖 **`docs/geography-card-plan.md`** describes the map card;
📖 **`docs/japan-geography-card-plan.md`** "Other great cities" and "The physical decks" (and the files they point at) are the
rulebook for the three locator decks. **Read the sections each deck below points at before writing a card.** This file records
only the running orders and the decisions particular to North America.

**Written so far: 0.** The next card is the lowest `gna-NNN` not in `data.js`:

    node .claude/next-cards.js gna- 5

---

## What is in: the UN's M49 regions

**The continent is the United Nations Statistics Division's M49 standard** (*Standard country or area codes for statistical
use*, the overview table at `unstats.un.org/unsd/methodology/m49/overview/`, read 2026-12-19) — a published, citable scheme
rather than a judgment per country. North America is M49's **Northern America** (Canada, the United States, Greenland, Bermuda, Saint Pierre and Miquelon) together with its **Central America** and **Caribbean** — the continent as it is taught in English, from Greenland to Panama.

**Panama** is here whole; its card says the Isthmus is the conventional line with South America. **Greenland** is here as M49 has it (Northern America), its card naming its tie to Denmark. **Hawaii's ground is Oceania's** (Kīlauea, Mauna Kea, Mauna Loa and Haleakalā are in Oceania's physical deck, Hawaii being Polynesian ground), but **Honolulu stays in this city deck**, because a city follows its country here and the United States is M49's Northern America. Say so in one sentence on both cards.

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
- **Before the first `gna-0NN` or `gna-5NN` card ships, the twin check must exist**: extend `.claude/check-flag-twins.js` (or
  write a sibling) to compare every continental twin with its `gw-` card, and add it to CI. Until it exists, no twin card is
  written. A deferred `gw-` card is deferred here too (the list says so).

## How the running orders were chosen

**Countries: World Geography's order** — that collection's population order, read as it stands, with the other continents'
entries taken out. **THE ORDER IS FIXED AT PLANNING TIME AND IS NOT RE-SORTED**; a card id is a permanent address. A card's
own population figure is its twin's.

**Capitals: 500 above their own country**, so the two decks pair by arithmetic, as World Geography's do. No country here has a second seat. 

**Cities: by population in 2025**, from the UN Population Division's ***World Urbanization Prospects: The 2025 Revision***,
File 21 (*Population Residing in Cities with 50,000 Inhabitants or More*, `population.un.org/wup/`, licence CC BY 3.0 IGO),
read 2026-12-19. That file uses the **Degree of Urbanisation**: a city is a contiguous area of at least 1,500 people a square
kilometre and at least 50,000 people, measured on a one-kilometre grid — **one definition for every country**, which no
national census list gives. The deck is the most populous WUP cities on the continent that are **not a capital** (WUP's
own capital flag, and every seat World Geography cards). The floor is Nuevo Laredo (331 thousand). WUP's city is a contiguous dense area, so a metropolis can be split into clusters each named for a city in it (Dallas and Fort Worth's cluster; San Francisco and Oakland; Miami, Fort Lauderdale and West Palm Beach). Clusters named for a principal city are kept; a cluster named for a suburb of a city already listed was dropped (below). **Washington, D.C., Mexico City, Ottawa and every Central American and Caribbean capital are in the capitals deck**, never here.

**WUP's clusters carry the name of one place in them**, and a few are named for a suburb, a village or a region. Those were
read one by one: **dropped** (a suburb or village label inside a city already listed, or a dense-countryside cluster whose named place is a small town): Sterling Heights, North Richland Hills, Mission Viejo, West Valley City, Oak Ridge, Copperfield, Erin Woods, Metairie, Parma, Euclid, Arlington Heights, Poway, Hammond, Concord, Mesa, Surrey, Plano, Longueuil, Escondido. **Renamed** to the city's English name: Quebec → Quebec City.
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
`place`, then `geography`, `north-america`, `city`.

## The physical decks — water, and mountains, deserts and plains

**The US, China, Russia, India and Japan physical decks are the rulebook**: every card a map question (`locator.ask: true`) with
the short prompt ("The river traced on the map is ___.", else "The <sea / gulf / strait / lake / waterfall / mountain /
volcano / range / desert / plain / plateau / peninsula / glacier / cave> marked on the map is ___."); ten sentences in two
blocks of five; `undatable: true` unless a date is the feature's own; three `why` items; a glossary term per answer. The
facts grid is Russia's with **Countries** for *Federal subjects*. **A range with no honest spine of fetched summit
coordinates gets no locator** and is deferred, as Russia deferred seven. **An area is SHADED** where
`atlas/data/area-outlines.js` has it (CLAUDE.md "Areas in windows"), never a dot.

**Rivers: the `rivers.js` names, read 2026-12-19.** A river card traces its line only if `locator.rivers` names its EXACT
`rivers.js` entries. Of this deck's rivers, a same-named entry exists for `Mississippi`, `Colorado`, `Missouri`, `Rio Grande`, `St. Lawrence`, `Hudson`, `Yukon`, `Columbia`, `Ohio`, `Mackenzie`, `Fraser`, `Snake`, `Tennessee`, `Nelson` (marked "traced" in the list; confirm
the entry is the right river and add its tributary segments when the card is written). Every other river is a dot and says
"marked", never "traced".

**Out:** the Atlantic, Pacific and Arctic Oceans; islands that are countries or territories (Cuba, Jamaica, Puerto Rico, Greenland as an island); the **Panama Canal** (a canal — Panama's card carries it); Hawaii's ground (Oceania's). **In:** the Bering Strait (also in Asia's deck), the Caribbean Sea, the Greenland ice sheet (ground, not the territory).

## Disputes

Nothing in the deck is about a dispute. **The Gulf of Mexico, Denali and Lake Ontario** are written so (the reader's English setting renders the American names, `SPELL_NAMES`); never author the other form. The rule is the India plan's: who administers and who claims, in one plain sentence with a cited source, never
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
- `COLLECTION_TARGET` in `app.js` is 276 (set with this plan).

---

# The list

## The countries and territories — `geo-north-america-countries`

38 cards, in World Geography's population order (its running order filtered to North America); each the twin of the `gw-` card named.

  gna-001  United States  (twin of gw-003)  [map key: United States of America]
  gna-002  Mexico  (twin of gw-011)
  gna-003  Canada  (twin of gw-037)
  gna-004  Guatemala  (twin of gw-070)
  gna-005  Haiti  (twin of gw-083)
  gna-006  Dominican Republic  (twin of gw-085)  [map key: Dominican Rep.]
  gna-007  Cuba  (twin of gw-087)
  gna-008  Honduras  (twin of gw-089)
  gna-009  Nicaragua  (twin of gw-109)
  gna-010  El Salvador  (twin of gw-112)
  gna-011  Costa Rica  (twin of gw-127)
  gna-012  Panama  (twin of gw-129)
  gna-013  Puerto Rico  (twin of gw-135)
  gna-014  Jamaica  (twin of gw-141)
  gna-015  Trinidad and Tobago  (twin of gw-157)
  gna-016  Belize  (twin of gw-176)
  gna-017  Bahamas  (twin of gw-177)
  gna-018  Barbados  (twin of gw-181)
  gna-019  Saint Lucia  (twin of gw-185)
  gna-020  Curaçao  (twin of gw-187)
  gna-021  Grenada  (twin of gw-190)
  gna-022  Aruba  (twin of gw-192)
  gna-023  United States Virgin Islands  (twin of gw-193)  [map key: U.S. Virgin Is.]
  gna-024  Saint Vincent and the Grenadines  (twin of gw-196)  [map key: St. Vin. and Gren.]
  gna-025  Antigua and Barbuda  (twin of gw-197)  [map key: Antigua and Barb.]
  gna-026  Cayman Islands  (twin of gw-200)  [map key: Cayman Is.]
  gna-027  Dominica  (twin of gw-202)
  gna-028  Bermuda  (twin of gw-203)
  gna-029  Greenland  (twin of gw-204)
  gna-030  Saint Kitts and Nevis  (twin of gw-206)  [map key: St. Kitts and Nevis]
  gna-031  Turks and Caicos Islands  (twin of gw-208)  [map key: Turks and Caicos Is.]
  gna-032  Sint Maarten  (twin of gw-210)
  gna-033  British Virgin Islands  (twin of gw-212)  [map key: British Virgin Is.]
  gna-034  Saint Martin  (twin of gw-218)  [map key: St-Martin]
  gna-035  Anguilla  (twin of gw-219)
  gna-036  Saint Barthélemy  (twin of gw-224)  [map key: St-Barthélemy]
  gna-037  Saint Pierre and Miquelon  (twin of gw-226)  [map key: St. Pierre and Miquelon]
  gna-038  Montserrat  (twin of gw-228)

## The capitals — `geo-north-america-capitals`

38 cards, each 500 above its country; every country has one.

  gna-501  Washington, D.C.  [United States]  (twin of gw-503)
  gna-502  Mexico City  [Mexico]  (twin of gw-511)
  gna-503  Ottawa  [Canada]  (twin of gw-537)
  gna-504  Guatemala City  [Guatemala]  (twin of gw-570)
  gna-505  Port-au-Prince  [Haiti]  (twin of gw-583)
  gna-506  Santo Domingo  [Dominican Republic]  (twin of gw-585)
  gna-507  Havana  [Cuba]  (twin of gw-587)
  gna-508  Tegucigalpa  [Honduras]  (twin of gw-589)
  gna-509  Managua  [Nicaragua]  (twin of gw-609)
  gna-510  San Salvador  [El Salvador]  (twin of gw-612)
  gna-511  San José  [Costa Rica]  (twin of gw-627)
  gna-512  Panama City  [Panama]  (twin of gw-629)
  gna-513  San Juan  [Puerto Rico]  (twin of gw-635)
  gna-514  Kingston  [Jamaica]  (twin of gw-641)
  gna-515  Port-of-Spain  [Trinidad and Tobago]  (twin of gw-657)
  gna-516  Belmopan  [Belize]  (twin of gw-676)
  gna-517  Nassau  [Bahamas]  (twin of gw-677)
  gna-518  Bridgetown  [Barbados]  (twin of gw-681)
  gna-519  Castries  [Saint Lucia]  (twin of gw-685)
  gna-520  Willemstad  [Curaçao]  (twin of gw-687)
  gna-521  Saint George's  [Grenada]  (twin of gw-690)
  gna-522  Oranjestad  [Aruba]  (twin of gw-692)
  gna-523  Charlotte Amalie  [United States Virgin Islands]  (twin of gw-693)
  gna-524  Kingstown  [Saint Vincent and the Grenadines]  (twin of gw-696)
  gna-525  Saint John's  [Antigua and Barbuda]  (twin of gw-697)
  gna-526  George Town  [Cayman Islands]  (twin of gw-700)
  gna-527  Roseau  [Dominica]  (twin of gw-702)
  gna-528  Hamilton  [Bermuda]  (twin of gw-703)
  gna-529  Nuuk  [Greenland]  (twin of gw-704)
  gna-530  Basseterre  [Saint Kitts and Nevis]  (twin of gw-706)
  gna-531  Cockburn Town  [Turks and Caicos Islands]  (twin of gw-708)
  gna-532  Philipsburg  [Sint Maarten]  (twin of gw-710)
  gna-533  Road Town  [British Virgin Islands]  (twin of gw-712)
  gna-534  Marigot  [Saint Martin]  (twin of gw-718)
  gna-535  The Valley  [Anguilla]  (twin of gw-719)
  gna-536  Gustavia  [Saint Barthélemy]  (twin of gw-724)
  gna-537  Saint-Pierre  [Saint Pierre and Miquelon]  (twin of gw-726)
  gna-538  Brades  [Montserrat]  (twin of gw-728)

## Other great cities — `geo-north-america-cities`

100 cards, by population in 2025 (UN *World Urbanization Prospects 2025*, File 21); not a capital; locator map questions.

  gna-701  New York City  [United States]
  gna-702  Los Angeles  [United States]
  gna-703  Toronto  [Canada]
  gna-704  Guadalajara  [Mexico]
  gna-705  Houston  [United States]
  gna-706  Monterrey  [Mexico]
  gna-707  Chicago  [United States]
  gna-708  San Francisco  [United States]
  gna-709  Miami  [United States]
  gna-710  Montreal  [Canada]
  gna-711  Denver  [United States]
  gna-712  Philadelphia  [United States]
  gna-713  Las Vegas  [United States]
  gna-714  Phoenix  [United States]
  gna-715  Puebla  [Mexico]
  gna-716  San Diego  [United States]
  gna-717  Vancouver  [Canada]
  gna-718  San Antonio  [United States]
  gna-719  Boston  [United States]
  gna-720  Tijuana  [Mexico]
  gna-721  Dallas  [United States]
  gna-722  Sacramento  [United States]
  gna-723  Austin  [United States]
  gna-724  Toluca  [Mexico]
  gna-725  Oakland  [United States]
  gna-726  Seattle  [United States]
  gna-727  Portland  [United States]
  gna-728  Fort Lauderdale  [United States]
  gna-729  León  [Mexico]
  gna-730  San Pedro Sula  [Honduras]
  gna-731  Torreón  [Mexico]
  gna-732  Ciudad Juárez  [Mexico]
  gna-733  Calgary  [Canada]
  gna-734  Baltimore  [United States]
  gna-735  Minneapolis  [United States]
  gna-736  San Luis Potosí  [Mexico]
  gna-737  Edmonton  [Canada]
  gna-738  Querétaro  [Mexico]
  gna-739  Saint Petersburg  [United States]
  gna-740  Aguascalientes  [Mexico]
  gna-741  Mérida  [Mexico]
  gna-742  Cuernavaca  [Mexico]
  gna-743  Detroit  [United States]
  gna-744  Chihuahua  [Mexico]
  gna-745  Hermosillo  [Mexico]
  gna-746  Mexicali  [Mexico]
  gna-747  Saltillo  [Mexico]
  gna-748  Columbus  [United States]
  gna-749  Milwaukee  [United States]
  gna-750  Culiacán  [Mexico]
  gna-751  Acapulco  [Mexico]
  gna-752  Fresno  [United States]
  gna-753  Santiago de los Caballeros  [Dominican Republic]
  gna-754  Winnipeg  [Canada]
  gna-755  Veracruz  [Mexico]
  gna-756  St. Louis  [United States]
  gna-757  Cancún  [Mexico]
  gna-758  Morelia  [Mexico]
  gna-759  West Palm Beach  [United States]
  gna-760  Reynosa  [Mexico]
  gna-761  El Paso  [United States]
  gna-762  Tampico  [Mexico]
  gna-763  Tuxtla Gutiérrez  [Mexico]
  gna-764  Norfolk  [United States]
  gna-765  Tampa  [United States]
  gna-766  Salt Lake City  [United States]
  gna-767  Xalapa  [Mexico]
  gna-768  Durango  [Mexico]
  gna-769  Honolulu  [United States]
  gna-770  Matamoros  [Mexico]
  gna-771  Bakersfield  [United States]
  gna-772  Oaxaca de Juárez  [Mexico]
  gna-773  Quebec City  [Canada]
  gna-774  Provo  [United States]
  gna-775  Villahermosa  [Mexico]
  gna-776  Orlando  [United States]
  gna-777  Atlanta  [United States]
  gna-778  Irapuato  [Mexico]
  gna-779  Hamilton  [Canada]
  gna-780  Providence  [United States]
  gna-781  Santiago de Cuba  [Cuba]
  gna-782  Tucson  [United States]
  gna-783  Albuquerque  [United States]
  gna-784  Mazatlán  [Mexico]
  gna-785  Tepic  [Mexico]
  gna-786  Stockton  [United States]
  gna-787  Colorado Springs  [United States]
  gna-788  Pittsburgh  [United States]
  gna-789  La Paz  [Mexico]
  gna-790  Celaya  [Mexico]
  gna-791  Riverside  [United States]
  gna-792  Gonaïves  [Haiti]
  gna-793  London  [Canada]
  gna-794  Memphis  [United States]
  gna-795  McAllen  [United States]
  gna-796  Kitchener  [Canada]
  gna-797  Portmore  [Jamaica]
  gna-798  Kansas City  [United States]
  gna-799  Cap-Haitien  [Haiti]
  gna-800  Nuevo Laredo  [Mexico]

## Rivers, lakes and seas — `geo-north-america-water`

50 cards: seas, gulfs, straits, rivers, lakes, waterfalls and wetlands, by how well the name is known.

  gna-801  Mississippi River  (traced: `Mississippi`)
  gna-802  Niagara Falls
  gna-803  Gulf of Mexico
  gna-804  Caribbean Sea
  gna-805  Lake Superior
  gna-806  Hudson Bay
  gna-807  Colorado River  (traced: `Colorado`)
  gna-808  Missouri River  (traced: `Missouri`)
  gna-809  Rio Grande  (traced: `Rio Grande`)
  gna-810  St. Lawrence River  (traced: `St. Lawrence`)
  gna-811  Lake Michigan
  gna-812  Lake Erie
  gna-813  Lake Ontario
  gna-814  Lake Huron
  gna-815  Great Salt Lake
  gna-816  Hudson River  (traced: `Hudson`)
  gna-817  Yukon River  (traced: `Yukon`)
  gna-818  Lake Tahoe
  gna-819  Chesapeake Bay
  gna-820  San Francisco Bay
  gna-821  Columbia River  (traced: `Columbia`)
  gna-822  Ohio River  (traced: `Ohio`)
  gna-823  Mackenzie River  (traced: `Mackenzie`)
  gna-824  Bay of Fundy
  gna-825  Gulf of California
  gna-826  Bering Strait
  gna-827  Crater Lake
  gna-828  Everglades
  gna-829  Great Bear Lake
  gna-830  Great Slave Lake
  gna-831  Lake Winnipeg
  gna-832  Gulf of St. Lawrence
  gna-833  Lake Nicaragua
  gna-834  Puget Sound
  gna-835  Gulf of Alaska
  gna-836  Baffin Bay
  gna-837  Labrador Sea
  gna-838  Beaufort Sea
  gna-839  Sargasso Sea
  gna-840  Lake Okeechobee
  gna-841  Lake Atitlán
  gna-842  Lake Chapala
  gna-843  Fraser River  (traced: `Fraser`)
  gna-844  Snake River  (traced: `Snake`)
  gna-845  Tennessee River  (traced: `Tennessee`)
  gna-846  Yellowstone Lake
  gna-847  Straits of Florida
  gna-848  Nelson River  (traced: `Nelson`)
  gna-849  Yosemite Falls
  gna-850  Northwest Passage

## Mountains, deserts and plains — `geo-north-america-mountains`

50 cards: ranges, peaks, volcanoes, deserts, plains, plateaus, peninsulas, glaciers and caves, by how well the name is known.

  gna-901  Rocky Mountains
  gna-902  Grand Canyon
  gna-903  Appalachian Mountains
  gna-904  Denali
  gna-905  Mount St. Helens
  gna-906  Sierra Nevada
  gna-907  Great Plains
  gna-908  Death Valley
  gna-909  Yellowstone Caldera
  gna-910  Mount Rainier
  gna-911  Mount Whitney
  gna-912  Popocatépetl
  gna-913  Mojave Desert
  gna-914  Sonoran Desert
  gna-915  Cascade Range
  gna-916  Pico de Orizaba
  gna-917  Yucatán Peninsula
  gna-918  Canadian Shield
  gna-919  Sierra Madre Occidental
  gna-920  Sierra Madre Oriental
  gna-921  Mount Logan
  gna-922  Baja California Peninsula
  gna-923  Chihuahuan Desert
  gna-924  Great Basin
  gna-925  Colorado Plateau
  gna-926  Monument Valley
  gna-927  Half Dome
  gna-928  Mammoth Cave
  gna-929  Carlsbad Caverns
  gna-930  Alaska Range
  gna-931  Brooks Range
  gna-932  Coast Mountains
  gna-933  Mount Hood
  gna-934  Mount Shasta
  gna-935  Teton Range
  gna-936  Parícutin
  gna-937  Mount Pelée
  gna-938  Adirondack Mountains
  gna-939  Black Hills
  gna-940  Mount Washington
  gna-941  Mount Mitchell
  gna-942  El Capitan
  gna-943  Labrador Peninsula
  gna-944  Isthmus of Panama
  gna-945  Volcán de Fuego
  gna-946  Soufrière Hills
  gna-947  Sierra Maestra
  gna-948  Greenland ice sheet
  gna-949  Ozarks
  gna-950  Laurentian Mountains
