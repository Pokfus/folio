# Asia — the geography card plan

The collection is **Asia** (`geo-asia`), a continent in the Geography SECTION on the Collections page, beside **World**
(`geo-world`) and the five country collections. Its prefix is **`gas-`**. It was planned on 2026-12-19, on request ("plan geography
collections for Europe, Asia, Africa, North America and South America, Oceania"), together with its five sibling continents,
on Japan's and India's pattern: **the structure and the running orders, with no cards written**.

It is **303 numbers in five decks**:

| deck | id | numbers | format |
|---|---|---|---|
| The countries and territories | `geo-asia-countries` | `gas-001`–`gas-052` | map card (a shaded shape), **the twin of a `gw-` card** |
| The capitals | `geo-asia-capitals` | `gas-501`–`gas-552` and `gas-591`–`gas-592` | map card with a dot, **the twin of a `gw-` card** |
| Other great cities | `geo-asia-cities` | `gas-701`–`gas-800` | map question on a locator |
| Rivers, lakes and seas | `geo-asia-water` | `gas-801`–`gas-850` | map question on a locator |
| Mountains, deserts and plains | `geo-asia-mountains` | `gas-901`–`gas-950` | map question on a locator |

The ranges `test-card-plans.js` checks: 1–52, 501–533, 535–536, 538–549, 551–552, 591–592, 701–850, 901–950.

📖 **`docs/world-geography-card-plan.md`** is the rulebook for the first two decks (what a background may say, `gw-audit.js`'s
four rules, the names, the capitals with more than one seat) and 📖 **`docs/geography-card-plan.md`** describes the map card;
📖 **`docs/japan-geography-card-plan.md`** "Other great cities" and "The physical decks" (and the files they point at) are the
rulebook for the three locator decks. **Read the sections each deck below points at before writing a card.** This file records
only the running orders and the decisions particular to Asia.

**Written so far: 0.** The next card is the lowest `gas-NNN` not in `data.js`:

    node .claude/next-cards.js gas- 5

---

## What is in: the UN's M49 regions

**The continent is the United Nations Statistics Division's M49 standard** (*Standard country or area codes for statistical
use*, the overview table at `unstats.un.org/unsd/methodology/m49/overview/`, read 2026-12-19) — a published, citable scheme
rather than a judgment per country. Asia is M49's region **Asia** (Central, Eastern, South-eastern, Southern and Western Asia — so Cyprus, Armenia, Israel, Palestine and the Gulf states are here), plus **Taiwan**, which M49 does not list and which World Geography cards (`gw-060`).

**Five countries straddle the conventional Europe–Asia line** and are carded in BOTH this collection and Europe: **Russia, Turkey, Kazakhstan, Azerbaijan and Georgia**. Egypt is not here: M49 files it under Africa, and the Sinai is named in its Africa card in one sentence. Indonesia's Papua provinces lie on New Guinea, which Oceania's physical deck draws; the country is Asia's, as M49 has it.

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
- **Before the first `gas-0NN` or `gas-5NN` card ships, the twin check must exist**: extend `.claude/check-flag-twins.js` (or
  write a sibling) to compare every continental twin with its `gw-` card, and add it to CI. Until it exists, no twin card is
  written. A deferred `gw-` card is deferred here too (the list says so).

## How the running orders were chosen

**Countries: World Geography's order** — that collection's population order, read as it stands, with the other continents'
entries taken out. **THE ORDER IS FIXED AT PLANNING TIME AND IS NOT RE-SORTED**; a card id is a permanent address. A card's
own population figure is its twin's.

**Capitals: 500 above their own country**, so the two decks pair by arithmetic, as World Geography's do. A country with more than one seat keeps its first at the paired number and its others at `gas-591` on: Malaysia (`Putrajaya`); Sri Lanka (`Colombo`). **No capital card for Hong Kong, Singapore, Macau**: World Geography's numbers for them are unused for the reasons its plan gives (a city-state's capital is the whole territory; Western Sahara's two claimed capitals are each one side's answer), and the numbers are unused here.

**Cities: by population in 2025**, from the UN Population Division's ***World Urbanization Prospects: The 2025 Revision***,
File 21 (*Population Residing in Cities with 50,000 Inhabitants or More*, `population.un.org/wup/`, licence CC BY 3.0 IGO),
read 2026-12-19. That file uses the **Degree of Urbanisation**: a city is a contiguous area of at least 1,500 people a square
kilometre and at least 50,000 people, measured on a one-kilometre grid — **one definition for every country**, which no
national census list gives. The deck is the most populous WUP cities on the continent that are **not a capital** (WUP's
own capital flag, and every seat World Geography cards). The floor is Ludhiana (2245 thousand). Russian cities east of 60° E are this collection's (Yekaterinburg, Chelyabinsk, Novosibirsk, Omsk, Krasnoyarsk …) and **none reaches the floor** of 100 Asian cities (Novosibirsk, the largest, is 1.3 million in WUP's 2025 figures against the floor's 2.2 million); a Siberian city wanted later is a request, not a fault. **Istanbul is in both collections' city decks.** China, India, Indonesia and Pakistan between them hold most of the hundred, which is the honest shape of Asia's cities.

**WUP's clusters carry the name of one place in them**, and a few are named for a suburb, a village or a region. Those were
read one by one: **dropped** (a suburb or village label inside a city already listed, or a dense-countryside cluster whose named place is a small town): Hajipur, Dighwara, Mehsi, Bibhutpur, Tamluk, Dhulian, Ponnani, Savar, Brahmanbaria, Tarogong, Slawi. **Renamed** to the city's English name: Xiamen City → Xiamen, Ahwaz → Ahvaz, Chattogram → Chittagong.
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
`place`, then `geography`, `asia`, `city`.

## The physical decks — water, and mountains, deserts and plains

**The US, China, Russia, India and Japan physical decks are the rulebook**: every card a map question (`locator.ask: true`) with
the short prompt ("The river traced on the map is ___.", else "The <sea / gulf / strait / lake / waterfall / mountain /
volcano / range / desert / plain / plateau / peninsula / glacier / cave> marked on the map is ___."); ten sentences in two
blocks of five; `undatable: true` unless a date is the feature's own; three `why` items; a glossary term per answer. The
facts grid is Russia's with **Countries** for *Federal subjects*. **A range with no honest spine of fetched summit
coordinates gets no locator** and is deferred, as Russia deferred seven. **An area is SHADED** where
`atlas/data/area-outlines.js` has it (CLAUDE.md "Areas in windows"), never a dot.

**Rivers: the `rivers.js` names, read 2026-12-19.** A river card traces its line only if `locator.rivers` names its EXACT
`rivers.js` entries. Of this deck's rivers, a same-named entry exists for `Yangtze`, `Ganges`, `Mekong`, `Indus`, `Euphrates`, `Tigris`, `Jordan`, `Brahmaputra`, `Ob`, `Lena`, `Amur`, `Pearl`, `Salween` (marked "traced" in the list; confirm
the entry is the right river and add its tributary segments when the card is written). Every other river is a dot and says
"marked", never "traced".

**Out:** the Indian, Pacific and Arctic Oceans; islands that are countries or territories (Sri Lanka, Taiwan, Cyprus, Singapore); **Mount Fuji, Lake Baikal and the Yangtze stay in although Japan, Russia and China carry them** — an answer is unique within its collection only (CLAUDE.md, 2026-11-26). **The Sea of Japan** is the IHO's and the UN's name; its card says in one sentence that South Korea calls it the East Sea. **In:** the Caspian Sea (whole, though it touches Europe), the Red Sea and the Gulf of Aden (also in Africa's deck), the Bering Strait (also in North America's).

## Disputes

**Israel's and Palestine's capitals are DEFERRED** with their World Geography twins (`gw-596`, `gw-624`): the answer is the dispute. **Taiwan** is carded (as World Geography does) and says in one sentence how its status is contested. **Kashmir** is not carded on its own; the India and Pakistan cards name the dispute in one sentence each. **Hong Kong, Macau and Singapore** have no capital card (World Geography's rule: the capital IS the territory). The rule is the India plan's: who administers and who claims, in one plain sentence with a cited source, never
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
- `COLLECTION_TARGET` in `app.js` is 303 (set with this plan).

---

# The list

## The countries and territories — `geo-asia-countries`

52 cards, in World Geography's population order (its running order filtered to Asia); each the twin of the `gw-` card named.

  gas-001  India  (twin of gw-001)
  gas-002  China  (twin of gw-002)
  gas-003  Indonesia  (twin of gw-004)
  gas-004  Pakistan  (twin of gw-005)
  gas-005  Bangladesh  (twin of gw-008)
  gas-006  Russia  (twin of gw-009)  (transcontinental: also in Europe)
  gas-007  Japan  (twin of gw-012)
  gas-008  Philippines  (twin of gw-014)
  gas-009  Vietnam  (twin of gw-016)
  gas-010  Iran  (twin of gw-017)
  gas-011  Turkey  (twin of gw-018)  (transcontinental: also in Europe)
  gas-012  Thailand  (twin of gw-020)
  gas-013  Myanmar  (twin of gw-027)
  gas-014  South Korea  (twin of gw-029)
  gas-015  Iraq  (twin of gw-034)
  gas-016  Afghanistan  (twin of gw-036)
  gas-017  Yemen  (twin of gw-038)
  gas-018  Uzbekistan  (twin of gw-043)
  gas-019  Malaysia  (twin of gw-044)
  gas-020  Saudi Arabia  (twin of gw-045)
  gas-021  Nepal  (twin of gw-051)
  gas-022  North Korea  (twin of gw-056)
  gas-023  Syria  (twin of gw-057)
  gas-024  Taiwan  (twin of gw-060)
  gas-025  Sri Lanka  (twin of gw-061)
  gas-026  Kazakhstan  (twin of gw-064)  (transcontinental: also in Europe)
  gas-027  Cambodia  (twin of gw-073)
  gas-028  Jordan  (twin of gw-084)
  gas-029  United Arab Emirates  (twin of gw-086)
  gas-030  Tajikistan  (twin of gw-091)
  gas-031  Azerbaijan  (twin of gw-095)  (transcontinental: also in Europe)
  gas-032  Israel  (twin of gw-096)
  gas-033  Laos  (twin of gw-103)
  gas-034  Hong Kong  (twin of gw-104)
  gas-035  Turkmenistan  (twin of gw-105)
  gas-036  Kyrgyzstan  (twin of gw-107)
  gas-037  Singapore  (twin of gw-114)
  gas-038  Lebanon  (twin of gw-116)
  gas-039  Palestine  (twin of gw-124)
  gas-040  Oman  (twin of gw-125)
  gas-041  Kuwait  (twin of gw-128)
  gas-042  Georgia  (twin of gw-131)  (transcontinental: also in Europe)
  gas-043  Mongolia  (twin of gw-133)
  gas-044  Armenia  (twin of gw-137)
  gas-045  Qatar  (twin of gw-140)
  gas-046  Bahrain  (twin of gw-154)
  gas-047  Timor-Leste  (twin of gw-155)
  gas-048  Cyprus  (twin of gw-158)
  gas-049  Bhutan  (twin of gw-166)
  gas-050  Macau  (twin of gw-167)  [map key: Macao]
  gas-051  Maldives  (twin of gw-173)
  gas-052  Brunei  (twin of gw-175)

## The capitals — `geo-asia-capitals`

51 cards, each 500 above its country; the 2 second and third seats at gas-591 on; no card for Hong Kong, Singapore, Macau (World Geography's reasons, below).

  gas-501  New Delhi  [India]  (twin of gw-501)
  gas-502  Beijing  [China]  (twin of gw-502)
  gas-503  Jakarta  [Indonesia]  (twin of gw-504)
  gas-504  Islamabad  [Pakistan]  (twin of gw-505)
  gas-505  Dhaka  [Bangladesh]  (twin of gw-508)
  gas-506  Moscow  [Russia]  (twin of gw-509)
  gas-507  Tokyo  [Japan]  (twin of gw-512)
  gas-508  Manila  [Philippines]  (twin of gw-514)
  gas-509  Hanoi  [Vietnam]  (twin of gw-516)
  gas-510  Tehran  [Iran]  (twin of gw-517)
  gas-511  Ankara  [Turkey]  (twin of gw-518)
  gas-512  Bangkok  [Thailand]  (twin of gw-520)
  gas-513  Naypyidaw  [Myanmar]  (twin of gw-527)
  gas-514  Seoul  [South Korea]  (twin of gw-529)
  gas-515  Baghdad  [Iraq]  (twin of gw-534)
  gas-516  Kabul  [Afghanistan]  (twin of gw-536)
  gas-517  Sana'a  [Yemen]  (twin of gw-538)
  gas-518  Tashkent  [Uzbekistan]  (twin of gw-543)
  gas-519  Kuala Lumpur  [Malaysia — the national capital]  (twin of gw-544)
  gas-520  Riyadh  [Saudi Arabia]  (twin of gw-545)
  gas-521  Kathmandu  [Nepal]  (twin of gw-551)
  gas-522  Pyongyang  [North Korea]  (twin of gw-556)
  gas-523  Damascus  [Syria]  (twin of gw-557)
  gas-524  Taipei  [Taiwan]  (twin of gw-560)
  gas-525  Sri Jayawardenepura Kotte  [Sri Lanka — the legislative capital]  (twin of gw-561)
  gas-526  Astana  [Kazakhstan]  (twin of gw-564)
  gas-527  Phnom Penh  [Cambodia]  (twin of gw-573)
  gas-528  Amman  [Jordan]  (twin of gw-584)
  gas-529  Abu Dhabi  [United Arab Emirates]  (twin of gw-586)
  gas-530  Dushanbe  [Tajikistan]  (twin of gw-591)
  gas-531  Baku  [Azerbaijan]  (twin of gw-595)
  gas-532  DEFERRED  [Israel — the capital is the dispute; deferred with its twin]  (twin of gw-596)
  gas-533  Vientiane  [Laos]  (twin of gw-603)
  gas-535  Ashgabat  [Turkmenistan]  (twin of gw-605)
  gas-536  Bishkek  [Kyrgyzstan]  (twin of gw-607)
  gas-538  Beirut  [Lebanon]  (twin of gw-616)
  gas-539  DEFERRED  [Palestine — the capital is the dispute; deferred with its twin]  (twin of gw-624)
  gas-540  Muscat  [Oman]  (twin of gw-625)
  gas-541  Kuwait City  [Kuwait]  (twin of gw-628)
  gas-542  Tbilisi  [Georgia]  (twin of gw-631)
  gas-543  Ulaanbaatar  [Mongolia]  (twin of gw-633)
  gas-544  Yerevan  [Armenia]  (twin of gw-637)
  gas-545  Doha  [Qatar]  (twin of gw-640)
  gas-546  Manama  [Bahrain]  (twin of gw-654)
  gas-547  Dili  [Timor-Leste]  (twin of gw-655)
  gas-548  Nicosia  [Cyprus]  (twin of gw-658)
  gas-549  Thimphu  [Bhutan]  (twin of gw-666)
  gas-551  Malé  [Maldives]  (twin of gw-673)
  gas-552  Bandar Seri Begawan  [Brunei]  (twin of gw-675)
  gas-591  Putrajaya  [Malaysia — the administrative capital]  (twin of gw-754)
  gas-592  Colombo  [Sri Lanka — the commercial capital and largest city]  (twin of gw-756)

## Other great cities — `geo-asia-cities`

100 cards, by population in 2025 (UN *World Urbanization Prospects 2025*, File 21); not a capital; locator map questions.

  gas-701  Shanghai  [China]
  gas-702  Guangzhou  [China]
  gas-703  Kolkata  [India]
  gas-704  Karachi  [Pakistan]
  gas-705  Mumbai  [India]
  gas-706  Lahore  [Pakistan]
  gas-707  Istanbul  [Turkey]
  gas-708  Ho Chi Minh City  [Vietnam]
  gas-709  Shenzhen  [China]
  gas-710  Bengaluru  [India]
  gas-711  Osaka  [Japan]
  gas-712  Chennai  [India]
  gas-713  Hyderabad  [India]
  gas-714  Bandung  [Indonesia]
  gas-715  Suzhou  [China]
  gas-716  Ahmedabad  [India]
  gas-717  Hangzhou  [China]
  gas-718  Wuhan  [China]
  gas-719  Tianjin  [China]
  gas-720  Nagoya  [Japan]
  gas-721  Chongqing  [China]
  gas-722  Surat  [India]
  gas-723  Surabaya  [Indonesia]
  gas-724  Pune  [India]
  gas-725  Nanjing  [China]
  gas-726  Chaozhou  [China]
  gas-727  Chengdu  [China]
  gas-728  Kozhikode  [India]
  gas-729  Shenyang  [China]
  gas-730  Yangon  [Myanmar]
  gas-731  Faisalabad  [Pakistan]
  gas-732  Mashhad  [Iran]
  gas-733  Dubai  [United Arab Emirates]
  gas-734  Xi'an  [China]
  gas-735  Kochi  [India]
  gas-736  Lucknow  [India]
  gas-737  Chittagong  [Bangladesh]
  gas-738  Zhengzhou  [China]
  gas-739  Hefei  [China]
  gas-740  Harbin  [China]
  gas-741  Kanpur  [India]
  gas-742  Jeddah  [Saudi Arabia]
  gas-743  Medan  [Indonesia]
  gas-744  Wenzhou  [China]
  gas-745  Jaipur  [India]
  gas-746  Taiyuan  [China]
  gas-747  Puning  [China]
  gas-748  Varanasi  [India]
  gas-749  Ürümqi  [China]
  gas-750  Qingdao  [China]
  gas-751  Karaj  [Iran]
  gas-752  Peshawar  [Pakistan]
  gas-753  Indore  [India]
  gas-754  Jinan  [China]
  gas-755  Changsha  [China]
  gas-756  Changchun  [China]
  gas-757  Patna  [India]
  gas-758  Nanchang  [China]
  gas-759  Nanning  [China]
  gas-760  Quanzhou  [China]
  gas-761  Busan  [South Korea]
  gas-762  Nagpur  [India]
  gas-763  Kunming  [China]
  gas-764  Kalyan-Dombivli  [India]
  gas-765  Gujranwala  [Pakistan]
  gas-766  Ningbo  [China]
  gas-767  Kollam  [India]
  gas-768  Cebu City  [Philippines]
  gas-769  Shijiazhuang  [China]
  gas-770  Multan  [Pakistan]
  gas-771  Thiruvananthapuram  [India]
  gas-772  Asansol  [India]
  gas-773  Aleppo  [Syria]
  gas-774  Fuzhou  [China]
  gas-775  Hyderabad  [Pakistan]
  gas-776  Tasikmalaya  [Indonesia]
  gas-777  Dalian  [China]
  gas-778  Yogyakarta  [Indonesia]
  gas-779  Agra  [India]
  gas-780  Guiyang  [China]
  gas-781  Semarang  [Indonesia]
  gas-782  Izmir  [Turkey]
  gas-783  Changzhou  [China]
  gas-784  Tel Aviv  [Israel]
  gas-785  Wuxi  [China]
  gas-786  Bhopal  [India]
  gas-787  Chandigarh  [India]
  gas-788  Coimbatore  [India]
  gas-789  Almaty  [Kazakhstan]
  gas-790  Denpasar  [Indonesia]
  gas-791  Prayagraj  [India]
  gas-792  Dammam  [Saudi Arabia]
  gas-793  Daegu  [South Korea]
  gas-794  Tangshan  [China]
  gas-795  Bursa  [Turkey]
  gas-796  Lanzhou  [China]
  gas-797  Vadodara  [India]
  gas-798  Taichung  [Taiwan]
  gas-799  Makassar  [Indonesia]
  gas-800  Ludhiana  [India]

## Rivers, lakes and seas — `geo-asia-water`

50 cards: seas, gulfs, straits, rivers, lakes, waterfalls and wetlands, by how well the name is known.

  gas-801  Yangtze  (traced: `Yangtze`)
  gas-802  Ganges  (traced: `Ganges`)
  gas-803  Caspian Sea
  gas-804  Dead Sea
  gas-805  Mekong  (traced: `Mekong`)
  gas-806  Yellow River
  gas-807  Lake Baikal
  gas-808  Indus  (traced: `Indus`)
  gas-809  Persian Gulf
  gas-810  Red Sea
  gas-811  Euphrates  (traced: `Euphrates`)
  gas-812  Tigris  (traced: `Tigris`)
  gas-813  South China Sea
  gas-814  Arabian Sea
  gas-815  Bay of Bengal
  gas-816  Sea of Galilee
  gas-817  Strait of Malacca
  gas-818  Aral Sea
  gas-819  Jordan River  (traced: `Jordan`)
  gas-820  Brahmaputra  (traced: `Brahmaputra`)
  gas-821  Sea of Japan
  gas-822  Yellow Sea
  gas-823  East China Sea
  gas-824  Strait of Hormuz
  gas-825  Ob  (traced: `Ob`)
  gas-826  Yenisei
  gas-827  Lena  (traced: `Lena`)
  gas-828  Amur  (traced: `Amur`)
  gas-829  Irrawaddy
  gas-830  Amu Darya
  gas-831  Syr Darya
  gas-832  Lake Balkhash
  gas-833  Gulf of Aden
  gas-834  Bab-el-Mandeb
  gas-835  Taiwan Strait
  gas-836  Sea of Okhotsk
  gas-837  Gulf of Thailand
  gas-838  Issyk-Kul
  gas-839  Pearl River  (traced: `Pearl`)
  gas-840  Tonlé Sap
  gas-841  Lake Van
  gas-842  Bering Strait
  gas-843  Java Sea
  gas-844  Ha Long Bay
  gas-845  Qinghai Lake
  gas-846  Salween  (traced: `Salween`)
  gas-847  Chao Phraya
  gas-848  Sunda Strait
  gas-849  Lake Toba
  gas-850  Gulf of Oman

## Mountains, deserts and plains — `geo-asia-mountains`

50 cards: ranges, peaks, volcanoes, deserts, plains, plateaus, peninsulas, glaciers and caves, by how well the name is known.

  gas-901  Himalayas
  gas-902  Mount Everest
  gas-903  K2
  gas-904  Mount Fuji
  gas-905  Gobi Desert
  gas-906  Tibetan Plateau
  gas-907  Hindu Kush
  gas-908  Karakoram
  gas-909  Mount Ararat
  gas-910  Deccan Plateau
  gas-911  Thar Desert
  gas-912  Taklamakan Desert
  gas-913  Kangchenjunga
  gas-914  Pamir Mountains
  gas-915  Tian Shan
  gas-916  Krakatoa
  gas-917  Mount Pinatubo
  gas-918  Mount Sinai
  gas-919  Zagros Mountains
  gas-920  Arabian Peninsula
  gas-921  Rub' al Khali
  gas-922  Kamchatka Peninsula
  gas-923  Klyuchevskaya Sopka
  gas-924  Altai Mountains
  gas-925  Western Ghats
  gas-926  Kunlun Mountains
  gas-927  Mount Kinabalu
  gas-928  Anatolia
  gas-929  West Siberian Plain
  gas-930  Annapurna
  gas-931  Nanga Parbat
  gas-932  Mayon
  gas-933  Mount Merapi
  gas-934  Mount Tambora
  gas-935  Malay Peninsula
  gas-936  Korean Peninsula
  gas-937  Taurus Mountains
  gas-938  Alborz
  gas-939  Mount Damavand
  gas-940  Cappadocia
  gas-941  Son Doong Cave
  gas-942  Eastern Ghats
  gas-943  Huangshan
  gas-944  Kyzylkum Desert
  gas-945  Karakum Desert
  gas-946  Indo-Gangetic Plain
  gas-947  Mount Tai
  gas-948  Verkhoyansk Range
  gas-949  Central Siberian Plateau
  gas-950  Lut Desert
