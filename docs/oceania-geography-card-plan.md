# Oceania — the geography card plan

The collection is **Oceania** (`geo-oceania`), a continent in the Geography SECTION on the Collections page, beside **World**
(`geo-world`) and the five country collections. Its prefix is **`goc-`**. It was planned on 2026-12-19, on request ("plan geography
collections for Europe, Asia, Africa, North America and South America, Oceania"), together with its five sibling continents,
on Japan's and India's pattern: **the structure and the running orders, with no cards written**.

It is **156 numbers in five decks**:

| deck | id | numbers | format |
|---|---|---|---|
| The countries and territories | `geo-oceania-countries` | `goc-001`–`goc-024` | map card (a shaded shape), **the twin of a `gw-` card** |
| The capitals | `geo-oceania-capitals` | `goc-501`–`goc-524` | map card with a dot, **the twin of a `gw-` card** |
| Other great cities | `geo-oceania-cities` | `goc-701`–`goc-728` | map question on a locator |
| Rivers, lakes and seas | `geo-oceania-water` | `goc-801`–`goc-840` | map question on a locator |
| Mountains, deserts and plains | `geo-oceania-mountains` | `goc-901`–`goc-940` | map question on a locator |

The ranges `test-card-plans.js` checks: 1–24, 501–524, 701–728, 801–840, 901–940.

📖 **`docs/world-geography-card-plan.md`** is the rulebook for the first two decks (what a background may say, `gw-audit.js`'s
four rules, the names, the capitals with more than one seat) and 📖 **`docs/geography-card-plan.md`** describes the map card;
📖 **`docs/japan-geography-card-plan.md`** "Other great cities" and "The physical decks" (and the files they point at) are the
rulebook for the three locator decks. **Read the sections each deck below points at before writing a card.** This file records
only the running orders and the decisions particular to Oceania.

**Written so far: 0.** The next card is the lowest `goc-NNN` not in `data.js`:

    node .claude/next-cards.js goc- 5

---

## What is in: the UN's M49 regions

**The continent is the United Nations Statistics Division's M49 standard** (*Standard country or area codes for statistical
use*, the overview table at `unstats.un.org/unsd/methodology/m49/overview/`, read 2026-12-19) — a published, citable scheme
rather than a judgment per country. Oceania is M49's region **Oceania** (Australia and New Zealand, Melanesia, Micronesia, Polynesia), with Norfolk Island, Pitcairn and Wallis and Futuna.

**Indonesia's half of New Guinea** belongs to an Asian country (M49), but the island is Oceania's ground and is carded whole in the physical deck. **Hawaii and Easter Island** are carded here as ground (Polynesia), though the United States and Chile are other collections' countries; Honolulu stays in North America's city deck (a city follows its country).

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
- **Before the first `goc-0NN` or `goc-5NN` card ships, the twin check must exist**: extend `.claude/check-flag-twins.js` (or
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
own capital flag, and every seat World Geography cards). The floor is Lautoka (53 thousand). **The deck is every city in WUP's Oceania file of 50,000 or more** that is not a capital and not a suburb's label — 28, which is why it is not 100. WUP's density threshold (1,500 a square kilometre) leaves out much of Australia's and New Zealand's low suburbs, so Hobart, Geelong and Dunedin stand lower than their urban-area figures put them, and **Canberra, Wellington, Port Moresby, Suva and Nouméa are in the capitals deck**. Papua New Guinea's highland towns (Mendi, Mount Hagen, Goroka, Kundiawa, Tari, Wabag) enter because WUP counts their dense valleys whole; the order is WUP's and is kept.

**WUP's clusters carry the name of one place in them**, and a few are named for a suburb, a village or a region. Those were
read one by one: **dropped** (a suburb or village label inside a city already listed, or a dense-countryside cluster whose named place is a small town): Point Cook, Glenfield, Papakura, Dallas, North Lakes, Hackham West, Campbelltown, Butler, Cambridge Park, Langwarrin, Redcliffe, Rockingham, Wanneroo, Lindum, The Peninsula, Hides 4, Pakenham, Elizabeth North, Lower Hutt, Melton, Ganigle. **Renamed** to the city's English name: Thuringowa Central → Townsville, Otūmoetai → Tauranga.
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
`place`, then `geography`, `oceania`, `city`.

## The physical decks — water, and mountains, deserts and plains

**The US, China, Russia, India and Japan physical decks are the rulebook**: every card a map question (`locator.ask: true`) with
the short prompt ("The river traced on the map is ___.", else "The <sea / gulf / strait / lake / waterfall / mountain /
volcano / range / desert / plain / plateau / peninsula / glacier / cave> marked on the map is ___."); ten sentences in two
blocks of five; `undatable: true` unless a date is the feature's own; three `why` items; a glossary term per answer. The
facts grid is Russia's with **Countries** for *Federal subjects*. **A range with no honest spine of fetched summit
coordinates gets no locator** and is deferred, as Russia deferred seven. **An area is SHADED** where
`atlas/data/area-outlines.js` has it (CLAUDE.md "Areas in windows"), never a dot.

**Rivers: the `rivers.js` names, read 2026-12-19.** A river card traces its line only if `locator.rivers` names its EXACT
`rivers.js` entries. Of this deck's rivers, a same-named entry exists for `Murray`, `Darling`, `Sepik`, `Fly`, `Waikato`, `Clutha`, `Swan` (marked "traced" in the list; confirm
the entry is the right river and add its tributary segments when the card is written). Every other river is a dot and says
"marked", never "traced".

**Out:** the Pacific and Indian Oceans; islands that are countries or territories (Fiji, Samoa, Guam …), which the country deck draws. **In:** islands that are not countries — New Guinea, North Island, South Island, Tasmania, K'gari, Bora Bora, Easter Island — because in Oceania the islands ARE the physical geography; the Great Barrier Reef, Ningaloo and the Mariana Trench sit in the water deck.

## Disputes

Nothing in the deck is about a dispute. **New Caledonia** is carded (as World Geography does); its card names the independence referendums in one sentence. The rule is the India plan's: who administers and who claims, in one plain sentence with a cited source, never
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
- `COLLECTION_TARGET` in `app.js` is 156 (set with this plan).

---

# The list

## The countries and territories — `geo-oceania-countries`

24 cards, in World Geography's population order (its running order filtered to Oceania); each the twin of the `gw-` card named.

  goc-001  Australia  (twin of gw-054)
  goc-002  Papua New Guinea  (twin of gw-092)
  goc-003  New Zealand  (twin of gw-123)
  goc-004  Fiji  (twin of gw-162)
  goc-005  Solomon Islands  (twin of gw-165)  [map key: Solomon Is.]
  goc-006  Vanuatu  (twin of gw-179)
  goc-007  New Caledonia  (twin of gw-180)
  goc-008  French Polynesia  (twin of gw-182)  [map key: Fr. Polynesia]
  goc-009  Samoa  (twin of gw-184)
  goc-010  Guam  (twin of gw-186)
  goc-011  Kiribati  (twin of gw-188)
  goc-012  Micronesia  (twin of gw-191)
  goc-013  Tonga  (twin of gw-194)
  goc-014  American Samoa  (twin of gw-207)
  goc-015  Northern Mariana Islands  (twin of gw-209)  [map key: N. Mariana Is.]
  goc-016  Marshall Islands  (twin of gw-215)  [map key: Marshall Is.]
  goc-017  Palau  (twin of gw-220)
  goc-018  Cook Islands  (twin of gw-221)  [map key: Cook Is.]
  goc-019  Nauru  (twin of gw-222)
  goc-020  Wallis and Futuna  (twin of gw-223)  [map key: Wallis and Futuna Is.]
  goc-021  Tuvalu  (twin of gw-225)
  goc-022  Norfolk Island  (twin of gw-230)
  goc-023  Niue  (twin of gw-231)
  goc-024  Pitcairn Islands  (twin of gw-233)  [map key: Pitcairn Is.]

## The capitals — `geo-oceania-capitals`

24 cards, each 500 above its country; every country has one.

  goc-501  Canberra  [Australia]  (twin of gw-554)
  goc-502  Port Moresby  [Papua New Guinea]  (twin of gw-592)
  goc-503  Wellington  [New Zealand]  (twin of gw-623)
  goc-504  Suva  [Fiji]  (twin of gw-662)
  goc-505  Honiara  [Solomon Islands]  (twin of gw-665)
  goc-506  Port Vila  [Vanuatu]  (twin of gw-679)
  goc-507  Nouméa  [New Caledonia]  (twin of gw-680)
  goc-508  Papeete  [French Polynesia]  (twin of gw-682)
  goc-509  Apia  [Samoa]  (twin of gw-684)
  goc-510  Hagåtña  [Guam]  (twin of gw-686)
  goc-511  Tarawa  [Kiribati]  (twin of gw-688)
  goc-512  Palikir  [Micronesia]  (twin of gw-691)
  goc-513  Nuku'alofa  [Tonga]  (twin of gw-694)
  goc-514  Pago Pago  [American Samoa]  (twin of gw-707)
  goc-515  Capitol Hill  [Northern Mariana Islands]  (twin of gw-709)
  goc-516  Majuro  [Marshall Islands]  (twin of gw-715)
  goc-517  Ngerulmud  [Palau]  (twin of gw-720)
  goc-518  Avarua  [Cook Islands]  (twin of gw-721)
  goc-519  Yaren  [Nauru]  (twin of gw-722)
  goc-520  Mata-Utu  [Wallis and Futuna]  (twin of gw-723)
  goc-521  Funafuti  [Tuvalu]  (twin of gw-725)
  goc-522  Kingston (Norfolk Island)  [Norfolk Island]  (twin of gw-730)
  goc-523  Alofi  [Niue]  (twin of gw-731)
  goc-524  Adamstown  [Pitcairn Islands]  (twin of gw-733)

## Other great cities — `geo-oceania-cities`

28 cards, by population in 2025 (UN *World Urbanization Prospects 2025*, File 21); not a capital; locator map questions.

  goc-701  Sydney  [Australia]
  goc-702  Melbourne  [Australia]
  goc-703  Auckland  [New Zealand]
  goc-704  Perth  [Australia]
  goc-705  Brisbane  [Australia]
  goc-706  Adelaide  [Australia]
  goc-707  Gold Coast  [Australia]
  goc-708  Christchurch  [New Zealand]
  goc-709  Newcastle  [Australia]
  goc-710  Hamilton  [New Zealand]
  goc-711  Mendi  [Papua New Guinea]
  goc-712  Lae  [Papua New Guinea]
  goc-713  Mount Hagen  [Papua New Guinea]
  goc-714  Wollongong  [Australia]
  goc-715  Goroka  [Papua New Guinea]
  goc-716  Madang  [Papua New Guinea]
  goc-717  Sunshine Coast  [Australia]
  goc-718  Toowoomba  [Australia]
  goc-719  Kundiawa  [Papua New Guinea]
  goc-720  Dunedin  [New Zealand]
  goc-721  Townsville  [Australia]
  goc-722  Geelong  [Australia]
  goc-723  Tari  [Papua New Guinea]
  goc-724  Tauranga  [New Zealand]
  goc-725  Palmerston North  [New Zealand]
  goc-726  Hobart  [Australia]
  goc-727  Wabag  [Papua New Guinea]
  goc-728  Lautoka  [Fiji]

## Rivers, lakes and seas — `geo-oceania-water`

40 cards: seas, gulfs, straits, rivers, lakes, waterfalls and wetlands, by how well the name is known.

  goc-801  Great Barrier Reef
  goc-802  Coral Sea
  goc-803  Tasman Sea
  goc-804  Murray River  (traced: `Murray`)
  goc-805  Sydney Harbour
  goc-806  Lake Eyre
  goc-807  Cook Strait
  goc-808  Bass Strait
  goc-809  Torres Strait
  goc-810  Darling River  (traced: `Darling`)
  goc-811  Lake Taupō
  goc-812  Milford Sound
  goc-813  Gulf of Carpentaria
  goc-814  Great Australian Bight
  goc-815  Arafura Sea
  goc-816  Bismarck Sea
  goc-817  Solomon Sea
  goc-818  Sepik River  (traced: `Sepik`)
  goc-819  Fly River  (traced: `Fly`)
  goc-820  Waikato River  (traced: `Waikato`)
  goc-821  Murrumbidgee River
  goc-822  Shark Bay
  goc-823  Moreton Bay
  goc-824  Port Phillip
  goc-825  Lake Wakatipu
  goc-826  Huka Falls
  goc-827  Lake Rotorua
  goc-828  Spencer Gulf
  goc-829  Ningaloo Reef
  goc-830  Lake Te Anau
  goc-831  Doubtful Sound
  goc-832  Clutha River  (traced: `Clutha`)
  goc-833  Swan River  (traced: `Swan`)
  goc-834  Lake Torrens
  goc-835  Timor Sea
  goc-836  Bay of Islands
  goc-837  Hauraki Gulf
  goc-838  Lake Pukaki
  goc-839  Mariana Trench
  goc-840  Jellyfish Lake

## Mountains, deserts and plains — `geo-oceania-mountains`

40 cards: ranges, peaks, volcanoes, deserts, plains, plateaus, peninsulas, glaciers and caves, by how well the name is known.

  goc-901  Uluru
  goc-902  Great Dividing Range
  goc-903  Aoraki / Mount Cook
  goc-904  Southern Alps
  goc-905  Mauna Kea
  goc-906  Kīlauea
  goc-907  Mauna Loa
  goc-908  Great Victoria Desert
  goc-909  Simpson Desert
  goc-910  Blue Mountains
  goc-911  Kata Tjuta
  goc-912  Mount Kosciuszko
  goc-913  Mount Ruapehu
  goc-914  Mount Taranaki
  goc-915  Mount Tongariro
  goc-916  Mount Wilhelm
  goc-917  New Guinea Highlands
  goc-918  Twelve Apostles
  goc-919  Kimberley
  goc-920  Nullarbor Plain
  goc-921  Great Sandy Desert
  goc-922  Gibson Desert
  goc-923  Tanami Desert
  goc-924  Cape York Peninsula
  goc-925  Arnhem Land
  goc-926  K'gari
  goc-927  Tasmania
  goc-928  New Guinea
  goc-929  North Island
  goc-930  South Island
  goc-931  Bungle Bungle Range
  goc-932  Flinders Ranges
  goc-933  MacDonnell Ranges
  goc-934  Franz Josef Glacier
  goc-935  Whakaari / White Island
  goc-936  Bora Bora
  goc-937  Easter Island
  goc-938  Mount Yasur
  goc-939  Waitomo Caves
  goc-940  Haleakalā
