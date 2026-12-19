# South America — the geography card plan

The collection is **South America** (`geo-south-america`), a continent in the Geography SECTION on the Collections page, beside **World**
(`geo-world`) and the five country collections. Its prefix is **`gsa-`**. It was planned on 2026-12-19, on request ("plan geography
collections for Europe, Asia, Africa, North America and South America, Oceania"), together with its five sibling continents,
on Japan's and India's pattern: **the structure and the running orders, with no cards written**.

It is **168 numbers in five decks**:

| deck | id | numbers | format |
|---|---|---|---|
| The countries and territories | `geo-south-america-countries` | `gsa-001`–`gsa-013` | map card (a shaded shape), **the twin of a `gw-` card** |
| The capitals | `geo-south-america-capitals` | `gsa-501`–`gsa-513` and `gsa-591`–`gsa-592` | map card with a dot, **the twin of a `gw-` card** |
| Other great cities | `geo-south-america-cities` | `gsa-701`–`gsa-760` | map question on a locator |
| Rivers, lakes and seas | `geo-south-america-water` | `gsa-801`–`gsa-840` | map question on a locator |
| Mountains, deserts and plains | `geo-south-america-mountains` | `gsa-901`–`gsa-940` | map question on a locator |

The ranges `test-card-plans.js` checks: 1–13, 501–513, 591–592, 701–760, 801–840, 901–940.

📖 **`docs/world-geography-card-plan.md`** is the rulebook for the first two decks (what a background may say, `gw-audit.js`'s
four rules, the names, the capitals with more than one seat) and 📖 **`docs/geography-card-plan.md`** describes the map card;
📖 **`docs/japan-geography-card-plan.md`** "Other great cities" and "The physical decks" (and the files they point at) are the
rulebook for the three locator decks. **Read the sections each deck below points at before writing a card.** This file records
only the running orders and the decisions particular to South America.

**Written so far: 0.** The next card is the lowest `gsa-NNN` not in `data.js`:

    node .claude/next-cards.js gsa- 5

---

## What is in: the UN's M49 regions

**The continent is the United Nations Statistics Division's M49 standard** (*Standard country or area codes for statistical
use*, the overview table at `unstats.un.org/unsd/methodology/m49/overview/`, read 2026-12-19) — a published, citable scheme
rather than a judgment per country. South America is M49's intermediate region **South America**, with the **Falkland Islands** (World Geography's `gw-229`); French Guiana is part of France and has no World Geography card, so none here.

**Panama is North America's.** **Easter Island and its ground are Oceania's** (Polynesia), though Chile governs it; the Galápagos are here (Ecuador's, and South American ground). Trinidad and Tobago, on the continental shelf, is M49's Caribbean and so North America's.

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
- **Before the first `gsa-0NN` or `gsa-5NN` card ships, the twin check must exist**: extend `.claude/check-flag-twins.js` (or
  write a sibling) to compare every continental twin with its `gw-` card, and add it to CI. Until it exists, no twin card is
  written. A deferred `gw-` card is deferred here too (the list says so).

## How the running orders were chosen

**Countries: World Geography's order** — that collection's population order, read as it stands, with the other continents'
entries taken out. **THE ORDER IS FIXED AT PLANNING TIME AND IS NOT RE-SORTED**; a card id is a permanent address. A card's
own population figure is its twin's.

**Capitals: 500 above their own country**, so the two decks pair by arithmetic, as World Geography's do. A country with more than one seat keeps its first at the paired number and its others at `gsa-591` on: Chile (`Valparaíso`); Bolivia (`La Paz`). 

**Cities: by population in 2025**, from the UN Population Division's ***World Urbanization Prospects: The 2025 Revision***,
File 21 (*Population Residing in Cities with 50,000 Inhabitants or More*, `population.un.org/wup/`, licence CC BY 3.0 IGO),
read 2026-12-19. That file uses the **Degree of Urbanisation**: a city is a contiguous area of at least 1,500 people a square
kilometre and at least 50,000 people, measured on a one-kilometre grid — **one definition for every country**, which no
national census list gives. The deck is the most populous WUP cities on the continent that are **not a capital** (WUP's
own capital flag, and every seat World Geography cards). The floor is Juiz de Fora (518 thousand). Brazil holds most of the sixty, which is the honest shape of the continent's cities. **Bogotá, Lima, Santiago, Buenos Aires, Brasília, Caracas, Quito, Asunción, Montevideo, La Paz and Sucre are in the capitals deck**, never here.

**WUP's clusters carry the name of one place in them**, and a few are named for a suburb, a village or a region. Those were
read one by one: **dropped** (a suburb or village label inside a city already listed, or a dense-countryside cluster whose named place is a small town): Caleta Sanitaria, Colina de Laranjeiras, Valparaíso de Goiás. **Renamed** to the city's English name: Sao Goncalo → São Gonçalo, Cordoba → Córdoba, Ribeirao Preto → Ribeirão Preto, Sao Jose dos Campos → São José dos Campos, Maturin → Maturín, Cumana → Cumaná, San Cristobal → San Cristóbal.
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
`place`, then `geography`, `south-america`, `city`.

## The physical decks — water, and mountains, deserts and plains

**The US, China, Russia, India and Japan physical decks are the rulebook**: every card a map question (`locator.ask: true`) with
the short prompt ("The river traced on the map is ___.", else "The <sea / gulf / strait / lake / waterfall / mountain /
volcano / range / desert / plain / plateau / peninsula / glacier / cave> marked on the map is ___."); ten sentences in two
blocks of five; `undatable: true` unless a date is the feature's own; three `why` items; a glossary term per answer. The
facts grid is Russia's with **Countries** for *Federal subjects*. **A range with no honest spine of fetched summit
coordinates gets no locator** and is deferred, as Russia deferred seven. **An area is SHADED** where
`atlas/data/area-outlines.js` has it (CLAUDE.md "Areas in windows"), never a dot.

**Rivers: the `rivers.js` names, read 2026-12-19.** A river card traces its line only if `locator.rivers` names its EXACT
`rivers.js` entries. Of this deck's rivers, a same-named entry exists for `Orinoco`, `Paraná`, `Madeira`, `Uruguay`, `Magdalena`, `Tocantins`, `Xingu`, `Tapajós`, `Ucayali`, `Marañón`, `Essequibo`, `Pilcomayo`, `Caroní`, `Chubut` (marked "traced" in the list; confirm
the entry is the right river and add its tributary segments when the card is written). Every other river is a dot and says
"marked", never "traced".

**Out:** the Atlantic and Pacific Oceans; islands that are territories (the Falklands, which the country deck draws); Easter Island (Oceania's). **In:** the Galápagos Islands and Chiloé (ground, not a territory), Tierra del Fuego (shared by Chile and Argentina), the Drake Passage.

## Disputes

**The Falkland Islands** are carded (as World Geography does); the card names Argentina's claim and the 1982 war in one sentence each and is not about them. **Guyana's Essequibo region** (claimed by Venezuela) is not carded on its own; the Essequibo River's card names the claim in one sentence. The rule is the India plan's: who administers and who claims, in one plain sentence with a cited source, never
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
- `COLLECTION_TARGET` in `app.js` is 168 (set with this plan).

---

# The list

## The countries and territories — `geo-south-america-countries`

13 cards, in World Geography's population order (its running order filtered to South America); each the twin of the `gw-` card named.

  gsa-001  Brazil  (twin of gw-007)
  gsa-002  Colombia  (twin of gw-028)
  gsa-003  Argentina  (twin of gw-035)
  gsa-004  Peru  (twin of gw-048)
  gsa-005  Venezuela  (twin of gw-053)
  gsa-006  Chile  (twin of gw-066)
  gsa-007  Ecuador  (twin of gw-071)
  gsa-008  Bolivia  (twin of gw-079)
  gsa-009  Paraguay  (twin of gw-108)
  gsa-010  Uruguay  (twin of gw-134)
  gsa-011  Guyana  (twin of gw-164)
  gsa-012  Suriname  (twin of gw-169)
  gsa-013  Falkland Islands  (twin of gw-229)  [map key: Falkland Is.]

## The capitals — `geo-south-america-capitals`

15 cards, each 500 above its country; the 2 second and third seats at gsa-591 on; every country has one.

  gsa-501  Brasília  [Brazil]  (twin of gw-507)
  gsa-502  Bogotá  [Colombia]  (twin of gw-528)
  gsa-503  Buenos Aires  [Argentina]  (twin of gw-535)
  gsa-504  Lima  [Peru]  (twin of gw-548)
  gsa-505  Caracas  [Venezuela]  (twin of gw-553)
  gsa-506  Santiago  [Chile — the capital]  (twin of gw-566)
  gsa-507  Quito  [Ecuador]  (twin of gw-571)
  gsa-508  Sucre  [Bolivia — the constitutional capital]  (twin of gw-579)
  gsa-509  Asunción  [Paraguay]  (twin of gw-608)
  gsa-510  Montevideo  [Uruguay]  (twin of gw-634)
  gsa-511  Georgetown  [Guyana]  (twin of gw-664)
  gsa-512  Paramaribo  [Suriname]  (twin of gw-669)
  gsa-513  Stanley  [Falkland Islands]  (twin of gw-729)
  gsa-591  Valparaíso  [Chile — the city where the national congress sits]  (twin of gw-757)
  gsa-592  La Paz  [Bolivia — the seat of government]  (twin of gw-760)

## Other great cities — `geo-south-america-cities`

60 cards, by population in 2025 (UN *World Urbanization Prospects 2025*, File 21); not a capital; locator map questions.

  gsa-701  São Paulo  [Brazil]
  gsa-702  Rio de Janeiro  [Brazil]
  gsa-703  Belo Horizonte  [Brazil]
  gsa-704  Recife  [Brazil]
  gsa-705  Medellín  [Colombia]
  gsa-706  Fortaleza  [Brazil]
  gsa-707  Guayaquil  [Ecuador]
  gsa-708  Salvador  [Brazil]
  gsa-709  Cali  [Colombia]
  gsa-710  Curitiba  [Brazil]
  gsa-711  Goiânia  [Brazil]
  gsa-712  Manaus  [Brazil]
  gsa-713  Barranquilla  [Colombia]
  gsa-714  Belém  [Brazil]
  gsa-715  Maracaibo  [Venezuela]
  gsa-716  Santa Cruz de la Sierra  [Bolivia]
  gsa-717  Porto Alegre  [Brazil]
  gsa-718  São Gonçalo  [Brazil]
  gsa-719  Campinas  [Brazil]
  gsa-720  Córdoba  [Argentina]
  gsa-721  Valencia  [Venezuela]
  gsa-722  Cochabamba  [Bolivia]
  gsa-723  São Luís  [Brazil]
  gsa-724  Vitória  [Brazil]
  gsa-725  Rosario  [Argentina]
  gsa-726  Natal  [Brazil]
  gsa-727  João Pessoa  [Brazil]
  gsa-728  Mendoza  [Argentina]
  gsa-729  Santos  [Brazil]
  gsa-730  Maceió  [Brazil]
  gsa-731  Cartagena  [Colombia]
  gsa-732  Arequipa  [Peru]
  gsa-733  San Miguel de Tucumán  [Argentina]
  gsa-734  Trujillo  [Peru]
  gsa-735  Bucaramanga  [Colombia]
  gsa-736  Teresina  [Brazil]
  gsa-737  Aracaju  [Brazil]
  gsa-738  Cúcuta  [Colombia]
  gsa-739  Maracay  [Venezuela]
  gsa-740  Campo Grande  [Brazil]
  gsa-741  Barquisimeto  [Venezuela]
  gsa-742  Cuiabá  [Brazil]
  gsa-743  La Plata  [Argentina]
  gsa-744  Sorocaba  [Brazil]
  gsa-745  Florianópolis  [Brazil]
  gsa-746  Barcelona  [Venezuela]
  gsa-747  Chiclayo  [Peru]
  gsa-748  Ribeirão Preto  [Brazil]
  gsa-749  Mar del Plata  [Argentina]
  gsa-750  Salta  [Argentina]
  gsa-751  Uberlândia  [Brazil]
  gsa-752  Pereira  [Colombia]
  gsa-753  Londrina  [Brazil]
  gsa-754  Valledupar  [Colombia]
  gsa-755  São José dos Campos  [Brazil]
  gsa-756  Ciudad Guayana  [Venezuela]
  gsa-757  Joinville  [Brazil]
  gsa-758  Novo Hamburgo  [Brazil]
  gsa-759  Feira de Santana  [Brazil]
  gsa-760  Juiz de Fora  [Brazil]

## Rivers, lakes and seas — `geo-south-america-water`

40 cards: seas, gulfs, straits, rivers, lakes, waterfalls and wetlands, by how well the name is known.

  gsa-801  Amazon River
  gsa-802  Angel Falls
  gsa-803  Iguazu Falls
  gsa-804  Lake Titicaca
  gsa-805  Strait of Magellan
  gsa-806  Drake Passage
  gsa-807  Orinoco River  (traced: `Orinoco`)
  gsa-808  Paraná River  (traced: `Paraná`)
  gsa-809  Río de la Plata
  gsa-810  Lake Maracaibo
  gsa-811  Rio Negro
  gsa-812  São Francisco River
  gsa-813  Madeira River  (traced: `Madeira`)
  gsa-814  Paraguay River
  gsa-815  Uruguay River  (traced: `Uruguay`)
  gsa-816  Pantanal
  gsa-817  Beagle Channel
  gsa-818  Magdalena River  (traced: `Magdalena`)
  gsa-819  Kaieteur Falls
  gsa-820  Tocantins River  (traced: `Tocantins`)
  gsa-821  General Carrera Lake
  gsa-822  Nahuel Huapi Lake
  gsa-823  Xingu River  (traced: `Xingu`)
  gsa-824  Tapajós River  (traced: `Tapajós`)
  gsa-825  Purus River
  gsa-826  Ucayali River  (traced: `Ucayali`)
  gsa-827  Marañón River  (traced: `Marañón`)
  gsa-828  Essequibo River  (traced: `Essequibo`)
  gsa-829  Gulf of Venezuela
  gsa-830  Guanabara Bay
  gsa-831  Argentino Lake
  gsa-832  Iberá Wetlands
  gsa-833  Pilcomayo River  (traced: `Pilcomayo`)
  gsa-834  Gulf of San Jorge
  gsa-835  Llanquihue Lake
  gsa-836  Caroní River  (traced: `Caroní`)
  gsa-837  Meeting of Waters
  gsa-838  Patos Lagoon
  gsa-839  Chubut River  (traced: `Chubut`)
  gsa-840  Viedma Lake

## Mountains, deserts and plains — `geo-south-america-mountains`

40 cards: ranges, peaks, volcanoes, deserts, plains, plateaus, peninsulas, glaciers and caves, by how well the name is known.

  gsa-901  Andes
  gsa-902  Aconcagua
  gsa-903  Amazon rainforest
  gsa-904  Atacama Desert
  gsa-905  Patagonia
  gsa-906  Cotopaxi
  gsa-907  Chimborazo
  gsa-908  Salar de Uyuni
  gsa-909  Galápagos Islands
  gsa-910  Tierra del Fuego
  gsa-911  Cape Horn
  gsa-912  Altiplano
  gsa-913  Pampas
  gsa-914  Mount Roraima
  gsa-915  Guiana Highlands
  gsa-916  Brazilian Highlands
  gsa-917  Gran Chaco
  gsa-918  Llanos
  gsa-919  Torres del Paine
  gsa-920  Fitz Roy
  gsa-921  Ojos del Salado
  gsa-922  Huascarán
  gsa-923  Sugarloaf Mountain
  gsa-924  Corcovado
  gsa-925  Perito Moreno Glacier
  gsa-926  Colca Canyon
  gsa-927  Nevado del Ruiz
  gsa-928  Villarrica
  gsa-929  Osorno
  gsa-930  Sierra Nevada de Santa Marta
  gsa-931  Cerrado
  gsa-932  Mato Grosso Plateau
  gsa-933  Valdés Peninsula
  gsa-934  Chiloé Island
  gsa-935  Lençóis Maranhenses
  gsa-936  Southern Patagonian Ice Field
  gsa-937  Illimani
  gsa-938  El Misti
  gsa-939  Cordillera Blanca
  gsa-940  Serra do Mar
