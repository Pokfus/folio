# Africa — the geography card plan

The collection is **Africa** (`geo-africa`), a continent in the Geography SECTION on the Collections page, beside **World**
(`geo-world`) and the five country collections. Its prefix is **`gaf-`**. It was planned on 2026-12-19, on request ("plan geography
collections for Europe, Asia, Africa, North America and South America, Oceania"), together with its five sibling continents,
on Japan's and India's pattern: **the structure and the running orders, with no cards written**.

It is **318 numbers in five decks**:

| deck | id | numbers | format |
|---|---|---|---|
| The countries and territories | `geo-africa-countries` | `gaf-001`–`gaf-056` | map card (a shaded shape), **the twin of a `gw-` card** |
| The capitals | `geo-africa-capitals` | `gaf-501`–`gaf-556` and `gaf-591`–`gaf-597` | map card with a dot, **the twin of a `gw-` card** |
| Other great cities | `geo-africa-cities` | `gaf-701`–`gaf-800` | map question on a locator |
| Rivers, lakes and seas | `geo-africa-water` | `gaf-801`–`gaf-850` | map question on a locator |
| Mountains, deserts and plains | `geo-africa-mountains` | `gaf-901`–`gaf-950` | map question on a locator |

The ranges `test-card-plans.js` checks: 1–56, 501–551, 553–556, 591–597, 701–850, 901–950.

📖 **`docs/world-geography-card-plan.md`** is the rulebook for the first two decks (what a background may say, `gw-audit.js`'s
four rules, the names, the capitals with more than one seat) and 📖 **`docs/geography-card-plan.md`** describes the map card;
📖 **`docs/japan-geography-card-plan.md`** "Other great cities" and "The physical decks" (and the files they point at) are the
rulebook for the three locator decks. **Read the sections each deck below points at before writing a card.** This file records
only the running orders and the decisions particular to Africa.

**Written so far: 0.** The next card is the lowest `gaf-NNN` not in `data.js`:

    node .claude/next-cards.js gaf- 5

---

## What is in: the UN's M49 regions

**The continent is the United Nations Statistics Division's M49 standard** (*Standard country or area codes for statistical
use*, the overview table at `unstats.un.org/unsd/methodology/m49/overview/`, read 2026-12-19) — a published, citable scheme
rather than a judgment per country. Africa is M49's region **Africa** (Northern Africa and Sub-Saharan Africa's four intermediate regions), with Saint Helena, Ascension and Tristan da Cunha (one World Geography card, `gw-228`) and Western Sahara.

**Egypt is Africa's only**, as M49 has it; its card names the Sinai, which lies in Asia, in one sentence. No other African country straddles a continental line. The French departments of Réunion and Mayotte and the Spanish cities of Ceuta and Melilla have no World Geography card and none here; a feature on Réunion (Piton des Neiges) is in the physical deck as ground, not as a territory.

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
- **Before the first `gaf-0NN` or `gaf-5NN` card ships, the twin check must exist**: extend `.claude/check-flag-twins.js` (or
  write a sibling) to compare every continental twin with its `gw-` card, and add it to CI. Until it exists, no twin card is
  written. A deferred `gw-` card is deferred here too (the list says so).

## How the running orders were chosen

**Countries: World Geography's order** — that collection's population order, read as it stands, with the other continents'
entries taken out. **THE ORDER IS FIXED AT PLANNING TIME AND IS NOT RE-SORTED**; a card id is a permanent address. A card's
own population figure is its twin's.

**Capitals: 500 above their own country**, so the two decks pair by arithmetic, as World Geography's do. A country with more than one seat keeps its first at the paired number and its others at `gaf-591` on: Tanzania (`Dar es Salaam`); South Africa (`Cape Town`); South Africa (`Bloemfontein`); Côte d'Ivoire (`Abidjan`); Benin (`Cotonou`); Burundi (`Bujumbura`); Eswatini (`Lobamba`). **No capital card for Western Sahara**: World Geography's numbers for them are unused for the reasons its plan gives (a city-state's capital is the whole territory; Western Sahara's two claimed capitals are each one side's answer), and the numbers are unused here.

**Cities: by population in 2025**, from the UN Population Division's ***World Urbanization Prospects: The 2025 Revision***,
File 21 (*Population Residing in Cities with 50,000 Inhabitants or More*, `population.un.org/wup/`, licence CC BY 3.0 IGO),
read 2026-12-19. That file uses the **Degree of Urbanisation**: a city is a contiguous area of at least 1,500 people a square
kilometre and at least 50,000 people, measured on a one-kilometre grid — **one definition for every country**, which no
national census list gives. The deck is the most populous WUP cities on the continent that are **not a capital** (WUP's
own capital flag, and every seat World Geography cards). The floor is Benguela (589 thousand). **WUP's Degree of Urbanisation counts the dense countryside of the Nile valley and Delta and of south-eastern Nigeria as continuous cities**, so Luxor, Onitsha and Owerri stand higher than any municipal figure puts them; the order is WUP's and is kept, and a card's own figure is researched and cited when it is written. Clusters labelled with a village or a suburb were dropped (below).

**WUP's clusters carry the name of one place in them**, and a few are named for a suburb, a village or a region. Those were
read one by one: **dropped** (a suburb or village label inside a city already listed, or a dense-countryside cluster whose named place is a small town): Aboh, Otite, Ogale, Madalla, Klipgat, Masetjhaba View, Evaton, Kebkabiya, Buram, Nimule, Tembisa, Ikorodu. **Renamed** to the city's English name: Kasaï-Oriental → Mbuji-Mayi, El Mansura → Mansoura, Al Zaqaziq → Zagazig, Suhaj → Sohag, Al-Ubayyid → El Obeid, Al-Fashir → El Fasher, Al Ismailiya → Ismailia, Shibin Al-Kom → Shibin El Kom, Al Minya → Minya.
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
`place`, then `geography`, `africa`, `city`.

## The physical decks — water, and mountains, deserts and plains

**The US, China, Russia, India and Japan physical decks are the rulebook**: every card a map question (`locator.ask: true`) with
the short prompt ("The river traced on the map is ___.", else "The <sea / gulf / strait / lake / waterfall / mountain /
volcano / range / desert / plain / plateau / peninsula / glacier / cave> marked on the map is ___."); ten sentences in two
blocks of five; `undatable: true` unless a date is the feature's own; three `why` items; a glossary term per answer. The
facts grid is Russia's with **Countries** for *Federal subjects*. **A range with no honest spine of fetched summit
coordinates gets no locator** and is deferred, as Russia deferred seven. **An area is SHADED** where
`atlas/data/area-outlines.js` has it (CLAUDE.md "Areas in windows"), never a dot.

**Rivers: the `rivers.js` names, read 2026-12-19.** A river card traces its line only if `locator.rivers` names its EXACT
`rivers.js` entries. Of this deck's rivers, a same-named entry exists for `Nile`, `Congo`, `Niger`, `Zambezi`, `Orange`, `Limpopo`, `Gambia`, `Ubangi`, `Kasai`, `Vaal`, `Benue`, `Atbara`, `Cuanza`, `Ogooué`, `Volta` (marked "traced" in the list; confirm
the entry is the right river and add its tributary segments when the card is written). Every other river is a dot and says
"marked", never "traced".

**Out:** the Atlantic and Indian Oceans; islands that are countries (Madagascar, Mauritius, Cabo Verde, the Comoros, São Tomé and Príncipe, the Seychelles); the **Suez Canal** (a canal, not a water body — the Japan plan's rule on dams; its story belongs to Egypt's card). **In:** the Red Sea, the Gulf of Aden, the Bab-el-Mandeb (also in Asia's deck) and the Strait of Gibraltar (also in Europe's).

## Disputes

**Western Sahara** is carded (as World Geography does) with **no capital card**: its two claimed capitals are each one side's answer (World Geography's `gw-671` rule). **Somaliland** is not a separate card; **Hargeisa** is in the cities deck as a city of Somalia, and its card says in one sentence that Somaliland declared independence in 1991 and is not generally recognised. **South Africa** has three capital cards, and Côte d'Ivoire, Benin, Burundi, Eswatini and Tanzania two each — World Geography's seats, twinned. The rule is the India plan's: who administers and who claims, in one plain sentence with a cited source, never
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
- `COLLECTION_TARGET` in `app.js` is 318 (set with this plan).

---

# The list

## The countries and territories — `geo-africa-countries`

56 cards, in World Geography's population order (its running order filtered to Africa); each the twin of the `gw-` card named.

  gaf-001  Nigeria  (twin of gw-006)
  gaf-002  Ethiopia  (twin of gw-010)
  gaf-003  Egypt  (twin of gw-013)
  gaf-004  Democratic Republic of the Congo  (twin of gw-015)  [map key: Dem. Rep. Congo]
  gaf-005  Tanzania  (twin of gw-022)
  gaf-006  South Africa  (twin of gw-024)
  gaf-007  Kenya  (twin of gw-026)
  gaf-008  Sudan  (twin of gw-030)
  gaf-009  Uganda  (twin of gw-031)
  gaf-010  Algeria  (twin of gw-033)
  gaf-011  Morocco  (twin of gw-039)
  gaf-012  Angola  (twin of gw-040)
  gaf-013  Mozambique  (twin of gw-046)
  gaf-014  Ghana  (twin of gw-047)
  gaf-015  Madagascar  (twin of gw-049)
  gaf-016  Côte d'Ivoire  (twin of gw-050)
  gaf-017  Cameroon  (twin of gw-052)
  gaf-018  Niger  (twin of gw-055)
  gaf-019  Mali  (twin of gw-058)
  gaf-020  Burkina Faso  (twin of gw-059)
  gaf-021  Malawi  (twin of gw-062)
  gaf-022  Zambia  (twin of gw-063)
  gaf-023  Chad  (twin of gw-065)
  gaf-024  Somalia  (twin of gw-068)
  gaf-025  Senegal  (twin of gw-069)
  gaf-026  Zimbabwe  (twin of gw-074)
  gaf-027  Guinea  (twin of gw-075)
  gaf-028  Benin  (twin of gw-076)
  gaf-029  Rwanda  (twin of gw-077)
  gaf-030  Burundi  (twin of gw-078)
  gaf-031  Tunisia  (twin of gw-080)
  gaf-032  South Sudan  (twin of gw-081)  [map key: S. Sudan]
  gaf-033  Sierra Leone  (twin of gw-101)
  gaf-034  Togo  (twin of gw-102)
  gaf-035  Libya  (twin of gw-106)
  gaf-036  Republic of the Congo  (twin of gw-113)  [map key: Congo]
  gaf-037  Liberia  (twin of gw-118)
  gaf-038  Central African Republic  (twin of gw-122)  [map key: Central African Rep.]
  gaf-039  Mauritania  (twin of gw-126)
  gaf-040  Eritrea  (twin of gw-132)
  gaf-041  Namibia  (twin of gw-138)
  gaf-042  Gambia  (twin of gw-142)
  gaf-043  Gabon  (twin of gw-143)
  gaf-044  Botswana  (twin of gw-144)
  gaf-045  Lesotho  (twin of gw-147)
  gaf-046  Guinea-Bissau  (twin of gw-148)
  gaf-047  Equatorial Guinea  (twin of gw-150)  [map key: Eq. Guinea]
  gaf-048  Mauritius  (twin of gw-159)
  gaf-049  Eswatini  (twin of gw-160)  [map key: eSwatini]
  gaf-050  Djibouti  (twin of gw-161)
  gaf-051  Comoros  (twin of gw-163)
  gaf-052  Western Sahara  (twin of gw-171)  [map key: W. Sahara]
  gaf-053  Cabo Verde  (twin of gw-174)
  gaf-054  São Tomé and Principe  (twin of gw-183)
  gaf-055  Seychelles  (twin of gw-189)
  gaf-056  Saint Helena  (twin of gw-227)

## The capitals — `geo-africa-capitals`

62 cards, each 500 above its country; the 7 second and third seats at gaf-591 on; no card for Western Sahara (World Geography's reasons, below).

  gaf-501  Abuja  [Nigeria]  (twin of gw-506)
  gaf-502  Addis Ababa  [Ethiopia]  (twin of gw-510)
  gaf-503  Cairo  [Egypt]  (twin of gw-513)
  gaf-504  Kinshasa  [Democratic Republic of the Congo]  (twin of gw-515)
  gaf-505  Dodoma  [Tanzania — the capital]  (twin of gw-522)
  gaf-506  Pretoria  [South Africa — the executive capital]  (twin of gw-524)
  gaf-507  Nairobi  [Kenya]  (twin of gw-526)
  gaf-508  Khartoum  [Sudan]  (twin of gw-530)
  gaf-509  Kampala  [Uganda]  (twin of gw-531)
  gaf-510  Algiers  [Algeria]  (twin of gw-533)
  gaf-511  Rabat  [Morocco]  (twin of gw-539)
  gaf-512  Luanda  [Angola]  (twin of gw-540)
  gaf-513  Maputo  [Mozambique]  (twin of gw-546)
  gaf-514  Accra  [Ghana]  (twin of gw-547)
  gaf-515  Antananarivo  [Madagascar]  (twin of gw-549)
  gaf-516  Yamoussoukro  [Côte d'Ivoire — the official capital]  (twin of gw-550)
  gaf-517  Yaoundé  [Cameroon]  (twin of gw-552)
  gaf-518  Niamey  [Niger]  (twin of gw-555)
  gaf-519  Bamako  [Mali]  (twin of gw-558)
  gaf-520  Ouagadougou  [Burkina Faso]  (twin of gw-559)
  gaf-521  Lilongwe  [Malawi]  (twin of gw-562)
  gaf-522  Lusaka  [Zambia]  (twin of gw-563)
  gaf-523  N'Djamena  [Chad]  (twin of gw-565)
  gaf-524  Mogadishu  [Somalia]  (twin of gw-568)
  gaf-525  Dakar  [Senegal]  (twin of gw-569)
  gaf-526  Harare  [Zimbabwe]  (twin of gw-574)
  gaf-527  Conakry  [Guinea]  (twin of gw-575)
  gaf-528  Porto-Novo  [Benin — the official capital]  (twin of gw-576)
  gaf-529  Kigali  [Rwanda]  (twin of gw-577)
  gaf-530  Gitega  [Burundi — the political capital]  (twin of gw-578)
  gaf-531  Tunis  [Tunisia]  (twin of gw-580)
  gaf-532  Juba  [South Sudan]  (twin of gw-581)
  gaf-533  Freetown  [Sierra Leone]  (twin of gw-601)
  gaf-534  Lomé  [Togo]  (twin of gw-602)
  gaf-535  Tripoli  [Libya]  (twin of gw-606)
  gaf-536  Brazzaville  [Republic of the Congo]  (twin of gw-613)
  gaf-537  Monrovia  [Liberia]  (twin of gw-618)
  gaf-538  Bangui  [Central African Republic]  (twin of gw-622)
  gaf-539  Nouakchott  [Mauritania]  (twin of gw-626)
  gaf-540  Asmara  [Eritrea]  (twin of gw-632)
  gaf-541  Windhoek  [Namibia]  (twin of gw-638)
  gaf-542  Banjul  [Gambia]  (twin of gw-642)
  gaf-543  Libreville  [Gabon]  (twin of gw-643)
  gaf-544  Gaborone  [Botswana]  (twin of gw-644)
  gaf-545  Maseru  [Lesotho]  (twin of gw-647)
  gaf-546  Bissau  [Guinea-Bissau]  (twin of gw-648)
  gaf-547  Malabo  [Equatorial Guinea]  (twin of gw-650)
  gaf-548  Port Louis  [Mauritius]  (twin of gw-659)
  gaf-549  Mbabane  [Eswatini — the administrative capital]  (twin of gw-660)
  gaf-550  Djibouti  [Djibouti]  (twin of gw-661)
  gaf-551  Moroni  [Comoros]  (twin of gw-663)
  gaf-553  Praia  [Cabo Verde]  (twin of gw-674)
  gaf-554  São Tomé  [São Tomé and Principe]  (twin of gw-683)
  gaf-555  Victoria  [Seychelles]  (twin of gw-689)
  gaf-556  Jamestown  [Saint Helena]  (twin of gw-727)
  gaf-591  Dar es Salaam  [Tanzania — the former capital and largest city]  (twin of gw-751)
  gaf-592  Cape Town  [South Africa — the legislative capital]  (twin of gw-752)
  gaf-593  Bloemfontein  [South Africa — the judicial capital]  (twin of gw-753)
  gaf-594  Abidjan  [Côte d'Ivoire — the seat of government and largest city]  (twin of gw-755)
  gaf-595  Cotonou  [Benin — the seat of government and largest city]  (twin of gw-759)
  gaf-596  Bujumbura  [Burundi — the economic capital and largest city]  (twin of gw-762)
  gaf-597  Lobamba  [Eswatini — the legislative and royal capital]  (twin of gw-761)

## Other great cities — `geo-africa-cities`

100 cards, by population in 2025 (UN *World Urbanization Prospects 2025*, File 21); not a capital; locator map questions.

  gaf-701  Lagos  [Nigeria]
  gaf-702  Alexandria  [Egypt]
  gaf-703  Johannesburg  [South Africa]
  gaf-704  Onitsha  [Nigeria]
  gaf-705  Kano  [Nigeria]
  gaf-706  Casablanca  [Morocco]
  gaf-707  Kumasi  [Ghana]
  gaf-708  Luxor  [Egypt]
  gaf-709  Douala  [Cameroon]
  gaf-710  Owerri  [Nigeria]
  gaf-711  Ibadan  [Nigeria]
  gaf-712  Mbuji-Mayi  [Democratic Republic of the Congo]
  gaf-713  Durban  [South Africa]
  gaf-714  Lubumbashi  [Democratic Republic of the Congo]
  gaf-715  Port Harcourt  [Nigeria]
  gaf-716  Banha  [Egypt]
  gaf-717  Beni  [Democratic Republic of the Congo]
  gaf-718  Kaduna  [Nigeria]
  gaf-719  Benin City  [Nigeria]
  gaf-720  Mansoura  [Egypt]
  gaf-721  Pointe-Noire  [Republic of the Congo]
  gaf-722  Warri  [Nigeria]
  gaf-723  Hargeisa  [Somalia]
  gaf-724  Uyo  [Nigeria]
  gaf-725  Kananga  [Democratic Republic of the Congo]
  gaf-726  Mombasa  [Kenya]
  gaf-727  Aba  [Nigeria]
  gaf-728  Zagazig  [Egypt]
  gaf-729  Asyut  [Egypt]
  gaf-730  Fez  [Morocco]
  gaf-731  Ilorin  [Nigeria]
  gaf-732  Lubango  [Angola]
  gaf-733  Maiduguri  [Nigeria]
  gaf-734  Tangier  [Morocco]
  gaf-735  Oran  [Algeria]
  gaf-736  Cabinda  [Angola]
  gaf-737  Serrekunda  [Gambia]
  gaf-738  El Mahalla El Kubra  [Egypt]
  gaf-739  Touba  [Senegal]
  gaf-740  Sekondi-Takoradi  [Ghana]
  gaf-741  Bobo-Dioulasso  [Burkina Faso]
  gaf-742  Sohag  [Egypt]
  gaf-743  Enugu  [Nigeria]
  gaf-744  Tshikapa  [Democratic Republic of the Congo]
  gaf-745  Marrakesh  [Morocco]
  gaf-746  Tanta  [Egypt]
  gaf-747  Malanje  [Angola]
  gaf-748  Zanzibar City  [Tanzania]
  gaf-749  Mwanza  [Tanzania]
  gaf-750  Nyala  [Sudan]
  gaf-751  Bukavu  [Democratic Republic of the Congo]
  gaf-752  Jos  [Nigeria]
  gaf-753  Blantyre  [Malawi]
  gaf-754  Sokoto  [Nigeria]
  gaf-755  Kisangani  [Democratic Republic of the Congo]
  gaf-756  Nampula  [Mozambique]
  gaf-757  Agadir  [Morocco]
  gaf-758  Bata  [Equatorial Guinea]
  gaf-759  Port Said  [Egypt]
  gaf-760  Faiyum  [Egypt]
  gaf-761  Umuahia  [Nigeria]
  gaf-762  Nsukka  [Nigeria]
  gaf-763  Mit Ghamr  [Egypt]
  gaf-764  Goma  [Democratic Republic of the Congo]
  gaf-765  Abeokuta  [Nigeria]
  gaf-766  Arusha  [Tanzania]
  gaf-767  Oyo  [Nigeria]
  gaf-768  Kalemie  [Democratic Republic of the Congo]
  gaf-769  Yola  [Nigeria]
  gaf-770  Damietta  [Egypt]
  gaf-771  Zinder  [Niger]
  gaf-772  Kamina  [Democratic Republic of the Congo]
  gaf-773  Bouaké  [Côte d'Ivoire]
  gaf-774  Meknes  [Morocco]
  gaf-775  Luena  [Angola]
  gaf-776  Zaria  [Nigeria]
  gaf-777  Akure  [Nigeria]
  gaf-778  Cuito  [Angola]
  gaf-779  Beni Suef  [Egypt]
  gaf-780  Garoua  [Cameroon]
  gaf-781  Kitwe  [Zambia]
  gaf-782  Calabar  [Nigeria]
  gaf-783  Likasi  [Democratic Republic of the Congo]
  gaf-784  Maradi  [Niger]
  gaf-785  Blida  [Algeria]
  gaf-786  Gqeberha  [South Africa]
  gaf-787  El Obeid  [Sudan]
  gaf-788  Tamale  [Ghana]
  gaf-789  Bauchi  [Nigeria]
  gaf-790  Huambo  [Angola]
  gaf-791  El Fasher  [Sudan]
  gaf-792  Benghazi  [Libya]
  gaf-793  Lokoja  [Nigeria]
  gaf-794  Ismailia  [Egypt]
  gaf-795  Sfax  [Tunisia]
  gaf-796  Beira  [Mozambique]
  gaf-797  Shibin El Kom  [Egypt]
  gaf-798  Ado Ekiti  [Nigeria]
  gaf-799  Katsina  [Nigeria]
  gaf-800  Benguela  [Angola]

## Rivers, lakes and seas — `geo-africa-water`

50 cards: seas, gulfs, straits, rivers, lakes, waterfalls and wetlands, by how well the name is known.

  gaf-801  Nile  (traced: `Nile`)
  gaf-802  Lake Victoria
  gaf-803  Congo River  (traced: `Congo`)
  gaf-804  Victoria Falls
  gaf-805  Niger River  (traced: `Niger`)
  gaf-806  Lake Tanganyika
  gaf-807  Zambezi  (traced: `Zambezi`)
  gaf-808  Red Sea
  gaf-809  Lake Malawi
  gaf-810  Gulf of Guinea
  gaf-811  Lake Chad
  gaf-812  Blue Nile
  gaf-813  White Nile
  gaf-814  Orange River  (traced: `Orange`)
  gaf-815  Limpopo  (traced: `Limpopo`)
  gaf-816  Mozambique Channel
  gaf-817  Lake Volta
  gaf-818  Strait of Gibraltar
  gaf-819  Lake Turkana
  gaf-820  Okavango Delta
  gaf-821  Lake Nasser
  gaf-822  Lake Kariba
  gaf-823  Senegal River
  gaf-824  Gulf of Aden
  gaf-825  Lake Albert
  gaf-826  Lake Kivu
  gaf-827  Gambia River  (traced: `Gambia`)
  gaf-828  Ubangi River  (traced: `Ubangi`)
  gaf-829  Kasai River  (traced: `Kasai`)
  gaf-830  Lake Tana
  gaf-831  Bab-el-Mandeb
  gaf-832  Gulf of Sidra
  gaf-833  Lake Edward
  gaf-834  Lake Assal
  gaf-835  Vaal River  (traced: `Vaal`)
  gaf-836  Benue River  (traced: `Benue`)
  gaf-837  Atbara River  (traced: `Atbara`)
  gaf-838  Lake Natron
  gaf-839  Lake Nakuru
  gaf-840  Murchison Falls
  gaf-841  Tugela Falls
  gaf-842  Lake Kyoga
  gaf-843  Lake Mweru
  gaf-844  Juba River
  gaf-845  Shebelle River
  gaf-846  Cuanza River  (traced: `Cuanza`)
  gaf-847  Ogooué River  (traced: `Ogooué`)
  gaf-848  Lake Bangweulu
  gaf-849  Volta River  (traced: `Volta`)
  gaf-850  Sudd

## Mountains, deserts and plains — `geo-africa-mountains`

50 cards: ranges, peaks, volcanoes, deserts, plains, plateaus, peninsulas, glaciers and caves, by how well the name is known.

  gaf-901  Sahara
  gaf-902  Mount Kilimanjaro
  gaf-903  Great Rift Valley
  gaf-904  Atlas Mountains
  gaf-905  Kalahari Desert
  gaf-906  Namib Desert
  gaf-907  Mount Kenya
  gaf-908  Table Mountain
  gaf-909  Ethiopian Highlands
  gaf-910  Drakensberg
  gaf-911  Rwenzori Mountains
  gaf-912  Ngorongoro Crater
  gaf-913  Serengeti
  gaf-914  Horn of Africa
  gaf-915  Sahel
  gaf-916  Mount Cameroon
  gaf-917  Cape of Good Hope
  gaf-918  Mount Nyiragongo
  gaf-919  Danakil Depression
  gaf-920  Tibesti Mountains
  gaf-921  Ahaggar Mountains
  gaf-922  Ras Dashen
  gaf-923  Mount Stanley
  gaf-924  Virunga Mountains
  gaf-925  Mount Elgon
  gaf-926  Erta Ale
  gaf-927  Qattara Depression
  gaf-928  Libyan Desert
  gaf-929  Sossusvlei
  gaf-930  Fish River Canyon
  gaf-931  Mount Toubkal
  gaf-932  Simien Mountains
  gaf-933  Aïr Mountains
  gaf-934  Cape Agulhas
  gaf-935  Great Karoo
  gaf-936  Highveld
  gaf-937  Bié Plateau
  gaf-938  Jos Plateau
  gaf-939  Adamawa Plateau
  gaf-940  Mount Meru
  gaf-941  Mount Mulanje
  gaf-942  Piton des Neiges
  gaf-943  Ennedi Plateau
  gaf-944  Emi Koussi
  gaf-945  Tsingy de Bemaraha
  gaf-946  Congo Basin
  gaf-947  Grand Erg Oriental
  gaf-948  Mount Karthala
  gaf-949  Nubian Desert
  gaf-950  Ol Doinyo Lengai
