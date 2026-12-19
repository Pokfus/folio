# Japan — the geography card plan

The collection is **Japan** (`geo-japan`), the sixth country of the Geography SECTION on the Collections page,
beside **World** (`geo-world`), **United States** (`geo-us`), **China** (`geo-china`), **Russia** (`geo-russia`)
and **India** (`geo-india`). It is **not** the Japan HISTORY collection (`japan`, prefix `jp-`), and its prefix is
**`gjp-`** so the two can never share an id. It was planned on 2026-12-10, on request ("add a new geography
collection for Japan"), on India's pattern: **the structure, the running orders and the Atlas layer, with no cards
written**. The first card, `gjp-501` Tokyo, was written the same day on request.

It is **274 numbers in five decks** (100 cities and Tokyo's capital card added on request, 2026-12-10):

| deck | id | numbers | format | can be written today? |
|---|---|---|---|---|
| The prefectures | `geo-japan-prefectures` | `gjp-001`–`gjp-047` | map card (a shaded shape) | **yes** — the `japan-prefectures` layer, built with this plan |
| The capitals | `geo-japan-capitals` | `gjp-501`–`gjp-547` | map card with a dot | **yes** |
| Other great cities | `geo-japan-cities` | `gjp-701`–`gjp-800` | map question on a locator | yes |
| Rivers, lakes and seas | `geo-japan-water` | `gjp-801`–`gjp-840` | map question on a locator | yes |
| Mountains, volcanoes and plains | `geo-japan-mountains` | `gjp-901`–`gjp-940` | map question on a locator | yes |

📖 **`docs/geography-card-plan.md`** describes the map card and the physical decks' locator format, 📖
**`docs/world-geography-card-plan.md`** the rules every non-US geography deck shares (what a background may say,
`gw-audit.js`'s four rules, the date line), 📖 **`docs/russia-geography-card-plan.md`** the two-paragraph format
and the facts grid, and 📖 **`docs/india-geography-card-plan.md`** is the closest model (a country on the lazy
admin-1 layer) — **read the sections each deck below points at before writing a card**. This file records only
the running orders and the decisions particular to Japan.

**Written so far: 274 — the collection is complete** — all 47 prefectures `gjp-001`–`gjp-047` (batches 1–6, below), all 47
capitals `gjp-501`–`gjp-547` (Tokyo, then batches 7–9), all 100 other great cities `gjp-701`–`gjp-800` (batch 10), all 40
waters `gjp-801`–`gjp-840` (batch 11) and all 40 mountains, volcanoes and plains `gjp-901`–`gjp-940` (batch 12).

---

## The prefectures on the Atlas: the lazy admin-1 layer, second country

The core (`topology.bin`) carries admin-1 units for the US, China, Russia and the UK only. **Japan's 47 prefectures
were added on 2026-12-10 as the second country of the lazy layer** `atlas/data/admin1.bin` (📖
`docs/atlas-v2-admin1-layer.md`, step 4 "the next country is a spec row and a rebuild of this file alone"):
`.claude/atlas-build/admin1-spec.json` (the row `JPN`, its 47 units), `admin1-capitals.json` (the seats, coordinates
fetched from Wikidata), `build-admin1.js --extract && --install`, `atlas.js` `ADMIN1_FILE_BOXES.JPN`, and
`build-card-faces.js` `ADMIN1_LAYERS` (the layer **`japan-prefectures`**). `topology.bin`, the tiles, water, relief and
the history are untouched. `check-admin1.js` passes for both countries (its per-country area and inside checks were
written for one country and now filter by parent).

A prefecture card is `"map": { "layer": "japan-prefectures", "key": "<the name in the running order below>" }`; a
capital card adds `"dot": "<the seat>"` (`add-card.js` checks both against the generated `card-faces.js`). The
question shape is **"the prefecture shaded on the map"** for all 47 — the Metropolis (Tokyo-to), the Circuit
(Hokkaido-dō) and the two urban prefectures (Kyoto-fu, Osaka-fu) are "prefectures" in English and in the Government of
Japan's own usage; the card's prose names the class where it differs.

What a writer must know about the shapes:
- **Natural Earth files the Amami Islands under Okinawa**; they are Kagoshima's (its Ōshima Subprefecture). Corrected in
  the spec (`moveRings`, a new correction kind in `build-admin1.js`, with a stale-check): built uncorrected, Okinawa was
  3,512 km² and Kagoshima 7,659 km²; corrected, 2,265 and 8,907 against the official 2,282 and 9,186.
- **Okinoshima** (Munakata, Fukuoka) has no Natural Earth ring and fell to Nagasaki by distance; it is assigned to Fukuoka
  (`assignIslands`, the second new correction kind). The other islands labelled by distance were read and are right.
- **Hokkaido is drawn without the southern Kuril Islands** (Etorofu, Kunashiri, Shikotan, the Habomai islets): the core's
  admin-0 draws them as Russia administers them, so Hokkaido is about 78,300 km² on the map against an official figure
  (about 83,400) that counts them. **Take every area figure from a cited source, never from the map**, and the Hokkaido
  card says in one sentence that Japan claims the islands as part of the prefecture and Russia has held them since 1945.
- The drawn areas otherwise agree with the official ones within about 7 % (Wakayama is drawn smallest against its
  figure, Nara and Tottori largest: Natural Earth's interior lines are coarse). Neighbours are EXACT — two prefectures
  sharing an inner line of the file (`card-neighbours.js`); Hokkaido and Okinawa have none.
- **Tokyo's shape includes the Izu and Ogasawara islands**, which the Metropolis administers; framed whole, the window
  may want its own `map.zoom` (India's Lakshadweep precedent). Decide when `gjp-001` is written.

## What is in the prefectures deck

**All 47 prefectures** (to-dō-fu-ken), each with an ISO 3166-2:JP code (JP-01 to JP-47). There is nothing to rule in or
out: Japan's first-level division has been 47 units since Okinawa's return in 1972.

### ⚠ The disputed islands: what the card says

**Three groups of islands are disputed, and none is carded on its own** (the India plan's rule: a card would be about the
standing, not the ground): the **southern Kurils** (above), **Takeshima** (Dokdo; Japan files it under Shimane, South Korea
administers it) and the **Senkaku Islands** (Diaoyu; Japan administers them under Okinawa, China and Taiwan claim them).
The Hokkaido, Shimane and Okinawa cards name the dispute in one plain sentence each, saying who administers and who
claims, with a cited source — never which side is right.

## The names

**Wikipedia's article name without "Prefecture"**, as the other countries' units drop "Province" or "State": *Hyōgo*,
*Kōchi*, *Ōita* keep their macrons (Wikipedia's titles do); *Tokyo*, *Kyoto*, *Osaka*, *Hokkaido* have settled English
forms without them (the Japan history plan's rule: macrons on Japanese words, not on established English place names).
The answer may be written in full where the bare name is also a city ("Kyoto Prefecture"), and the card's prose names
the city and the prefecture apart. Natural Earth's own names are never used — the names are declared in the spec.

## How the running order was chosen

**By population, largest first** — the rule all five sibling collections follow. **THE ORDER IS FIXED AT PLANNING TIME
AND IS NOT RE-SORTED**; a card id is a permanent address. The snapshot is **the 2020 Census of Japan** (1 October 2020),
the last census with final figures, as tabulated by Wikipedia's *List of Japanese prefectures by population* (the
"Census Population Oct 1, 2020" column), **retrieved 2026-12-10**. (The 2025 census's preliminary counts reorder
only neighbours: Fukuoka above Hokkaido, Kagawa above Akita, Nara above Yamaguchi and Ehime.) A card's own population figure is researched and cited when the card is written, from the
Statistics Bureau (`stat.go.jp`, `e-stat.go.jp`); the snapshot decides the ORDER and nothing else.

## The capitals: Tokyo, and 29 that share their prefecture's name

A capital is numbered **500 above its own prefecture**, so the two decks pair by arithmetic. The seats and their
coordinates are `admin1-capitals.json` (Wikidata P36 and P625, fetched 2026-12-10).

- **`gjp-501` Tokyo is written, on the owner's request (2026-12-10).** The Metropolis has no capital city in law: its
  government sits in **Shinjuku**, one of the 23 special wards, and Wikidata gives Shinjuku, Chiyoda and "Tokyo" as P36
  all at once. The card's answer is **Tokyo**: the seats table names the dot "Tokyo" and keeps the point of the
  Metropolitan Government's offices in Shinjuku, and the background says plainly that the dot is that seat, in a ward.
  (It was first planned as never written, the rule China and Russia follow for their municipalities and federal cities,
  India for Delhi; the owner asked for it.)
- **29 of the other 46 capitals share their prefecture's name** (marked "same name" below). They are written all the
  same: the question is the dot inside a shape the reader must first recognise, and their backgrounds are the cities'
  own — Kyoto, Osaka, Hiroshima, Nagasaki, Fukuoka, Nara and Kagoshima would otherwise be missing from the collection.
  The background says plainly that the city gave the prefecture its name.
- **The 17 that differ are the deck's real work**: Yokohama, Nagoya, Kobe, Sapporo, Mito, Sendai, Maebashi, Utsunomiya,
  Tsu, Naha, Ōtsu, Matsuyama, Morioka, Kanazawa, Takamatsu, Kōfu, Matsue.
- **Saitama** the city was formed in 2001 by merging Urawa, Ōmiya and Yono (Iwatsuki joined in 2005); the card says so.

## Other great cities — `geo-japan-cities` (a LOCATOR deck)

Most of Japan's greatest cities are prefectural capitals and are in the capitals deck. This deck is **Japan's 100 most
populous cities that are not a prefectural capital**, in order of population, `gjp-701`–`gjp-800`.

**No distance rule** (2026-12-10, on the owner's request). The deck was first planned as 30 cities with a city within
20 km of a larger city or of a capital left out, as a dot beside a dot; the owner asked that those cities be added. So
the satellite cities of Tokyo, Osaka and Nagoya are in (Kawasaki, Sakai, Funabashi, Kawaguchi, Hachiōji, Matsudo …),
beside the provincial cities the 20 km list held. The floor of 100 reaches Imabari (98th), the smallest of the first
list, so nothing that list held is lost. A locator card's window zooms to its own point, so two neighbouring dots are
two separate questions, never one map.

The populations are **Wikidata's latest P1082 for every city of Japan over 100,000**, queried 2026-12-10 (dates 2020–2023,
mostly March 2021). The order is fixed; a card's own figure is
researched and cited when it is written.

**The format is the physical decks'**: a map question on a point locator, **"The city marked on the map is ___."**, the
coordinate FETCHED by `add-card.js`, `undatable` unless the city's founding is the card's own date line, two blocks of
five sentences — the city as a place, then its history — and the facts grid **Population | Area / Prefecture | Known
for** (write `?` for a cell no opened source gives). Tag 1 `place`, then `geography`, `japan`, `city`.

## The physical decks — water, and mountains, volcanoes and plains

**The US, China, Russia and India physical decks are the rulebook** (📖 `docs/india-geography-card-plan.md` "The
physical decks" and the files it points at). Every card is a **map question** (`locator.ask: true`); the question is the
short prompt only ("The river traced on the map is ___.", else "The <lake / sea / bay / strait / waterfall / mountain /
volcano / mountain range / plateau / plain / dunes / cave> marked on the map is ___."); ten sentences in two blocks of
five; `undatable: true` unless a date is the feature's own (an eruption may be the date line of a volcano card);
`difficulty` by how well the NAME is known; three `why` items; a glossary term per answer. Tag 1 `place`, then
`geography`, `japan`, and the subject. The facts grid is Russia's with **Prefectures** for *Federal subjects*. **A range
with no honest spine of fetched summit coordinates gets no locator** and is deferred, as Russia deferred seven.

### Rivers: the `rivers.js` names, read on 2026-12-10

A river card traces its line only if `locator.rivers` names its EXACT `rivers.js` entries. **Only three Japanese
rivers are in the file: `Ishikari`, `Tone` and `Mogami`.** Every other river card (the Shinano, Kiso, Tenryū,
Shimanto, Sumida, Kamo …) is a dot and says "marked", never "traced".

### What is in, what is out, and why

**In**: features of the 47 prefectures and the seas around them, a shared sea carded whole with its neighbours named
plainly. **Mount Fuji** is already carded in *The world* (`gw-907`); it is in here too, on the Russia plan's rule ("a
reader who only studies this collection should get the most important places"), told from its own sources in its own
words; an answer is unique within its collection only (CLAUDE.md, 2026-11-26).

**Out, and why:**
- **The disputed islands** (above) and any feature whose subject is the dispute.
- **The Pacific Ocean** (the sibling decks' rule on oceans); the Philippine Sea, the Sea of Okhotsk, the East China Sea and
  the Sea of Japan are in. **The Sea of Japan** is the name the International Hydrographic Organization's 1953 edition
  and the United Nations use; South Korea calls it the East Sea. Its card says so in one sentence and is not about it.
- **Islands as islands** (Honshu, Kyushu, Shikoku, Yakushima, Sado): the prefecture cards draw them, and the four main
  islands are glossary terms already. Sakurajima is in as a volcano.
- **Dams as dams, gardens, shrines and national parks as parks**; a crater lake is in as a lake.

### How the running orders were chosen

**By how well the name is known**, the sibling decks' axis and `difficulty`'s: 1–10 household names, 11–22 familiar
from school, 23–32 known to the interested, 33–40 the hard ones. A plan line is a subject to research, not a fact:
retitle a line in the same commit when research says so.

## Sourcing

**Measured 2026-12-10 (batch 1).** `stat.go.jp` answers and carries the facts grid: the 2020 census *Major Results*
PDF (every prefecture and municipality) and the *Japan Statistical Yearbook 2027*, chapter 1 PDF (table 1-1, areas as of
1 April 2026 from the GSI; table 1-10, the 1991–2020 normals of every prefectural capital's station — daily MEANS, not
highs). `gsi.go.jp` and UNESCO's site do not answer. The prefectures' and Tokyo's English pages, J-STAGE and DOIs,
Wikisource's 1911 Britannica, the IUCN World Heritage Outlook and `env.go.jp` answer. Was planned:
Likely spines, to be checked rather than assumed: the Statistics Bureau of Japan (`stat.go.jp`, `e-stat.go.jp`) for
population; the Geospatial Information Authority of Japan (`gsi.go.jp`) for areas, summit heights, lake areas and river
lengths; the Japan Meteorological Agency (`jma.go.jp`) for the active volcanoes; the prefectures' own sites
(`pref.<name>.lg.jp`, `metro.tokyo.lg.jp`); UNESCO's World Heritage pages (Fujisan, Shirakami-Sanchi, Yakushima,
Shiretoko, Okinoshima); the Ministry of Land, Infrastructure, Transport and Tourism for rivers; Wikidata for
coordinates. A Japanese-language source qualifies where it carries detail no English one does. **The citation bar is
the site's own.**

## The glossary

Measured 2026-12-10: `Japan`, `Tokyo`, `Kyoto`, `Hokkaido`, `Fukuoka`, `Kamakura`, `Mount_Fuji`, `Sea_of_Japan`,
`Kyushu`, `Honshu` and `Shikoku` exist; `Osaka`, `Okinawa`, `Lake_Biwa`, `Hiroshima`, `Nagasaki`, `Kobe`, `Nara`, `Sapporo`,
`Yokohama`, `Nagoya`, `Sendai` and `Seto_Inland_Sea` do not. **Kyoto, Tokyo, Fukuoka and Hokkaido are ambiguous** between
the city (or island) and the prefecture: read the existing term before keying a prefecture, and key the prefecture
`Kyoto_Prefecture` etc. where the bare key is the city. Grep before every `add-glossary.js`, which overwrites in
silence; the glossary carries both spellings as aliases where a macron differs (the history plan's rule).

## As written: the batch log

**Batch 1 (2026-12-10), `gjp-001`–`gjp-005`**: Tokyo, Kanagawa, Osaka, Aichi, Saitama.
- **The facts grid** is `Kind | Capital | Population | Area` (Tokyo: `Seat | Shinjuku`), figures to three digits; Kind is
  Metropolis, Urban prefecture (Osaka, Kyoto) or Prefecture. Population is S1 (2020 census), area the Yearbook's table 1-1.
- **Answers**: `gjp-001` is *Tokyo* (added with `--allow-twin`: `gjp-501` answers Tokyo too — one is the shape, the other the
  seat's dot); *Osaka Prefecture* and *Saitama Prefecture* where the bare name is the capital city; *Kanagawa*, *Aichi* bare.
- **`gjp-001` does not repeat `gjp-501`**: no 1943 merger, Edo, 1923 or 1945 — its history is Musashi, the islands joining,
  Tama's transfer in 1893 and Ogasawara; three of block 2's five sentences are Ogasawara's, for want of an opened source
  on Tama's growth. **`map.zoom: 30`** (set after batch 1): fitted whole, Ogasawara 1,000 km south left the mainland a sliver
  at the window's top edge; at 30 it opens on the mainland and the Izu chain, Ogasawara off the frame (Lakshadweep's rule).
- **Glossary**: `Osaka_Prefecture` and `Aichi_Prefecture` new; `Kanagawa_Prefecture`, `Saitama_Prefecture`, `Tokyo` existed.
- **Dropped for want of an opened source**: the three unifiers (Aichi), the Chichibu Incident (Saitama), Expo 1970/2025 and
  medieval Sakai (Osaka), Yokosuka's US base and the Tanzawa (Kanagawa), Ōta Dōkan and the 1964 Olympics (Tokyo).

**Batch 2 (2026-12-10), `gjp-006`–`gjp-010`**: Chiba Prefecture, Hyōgo, Hokkaido, Fukuoka Prefecture, Shizuoka Prefecture.
- **Hokkaido** is Kind `Circuit (dō)`; its area row is the official figure, which counts the disputed islands, and the card
  says so in one sentence — "four islands off its north-east", never "the southern Kurils" (Japan's sources reject the name).
  Its answer links the existing `Hokkaido` term (the island); no prefecture term was written.
- **Glossary**: `Chiba_Prefecture`, `Hyōgo_Prefecture`, `Fukuoka_Prefecture`, `Shizuoka_Prefecture` new.
- **Dropped for want of an opened source**: Kasori and the Chiba clan (Chiba), Ōwada no tomari and the Rokkō range (Hyōgo),
  Daisetsuzan and the battle of Hakodate (Hokkaido), Okinoshima and the 1876 merger (Fukuoka), tea and the Tōkai
  earthquake risk (Shizuoka; tea because Kagoshima passed Shizuoka in 2024–25).

**Batch 3 (2026-12-10), `gjp-011`–`gjp-015`**: Ibaraki, Hiroshima Prefecture, Kyoto Prefecture, Miyagi, Niigata Prefecture.
- **The Yearbook citation names table 1-3 where a card gives an island's area** (`gjp-012`; `gjp-001` corrected after the
  fact): "tables 1-1, 1-3 and 1-10".
- **The city's own story is kept to a sentence** on Hiroshima (the bombing) and Kyoto (Heian-kyō, 1,100 years): both belong
  to the capital cards `gjp-512` / `gjp-513`.
- **Glossary**: `Ibaraki_`, `Hiroshima_`, `Kyoto_`, `Miyagi_` and `Niigata_Prefecture` new (`Kyoto` is the city).
- **Dropped for want of an opened source**: Kashima Shrine and the Tengu rising (Ibaraki), Mōri Motonari by name and Mazda
  (Hiroshima), the Ōnin War (Kyoto), Taga Castle's Emishi frontier and the 1876 borders (Miyagi), the 1858 treaty and 1869
  opening of Niigata's port (Niigata).

**Batch 4 (2026-12-10), `gjp-016`–`gjp-020`**: Nagano Prefecture, Gifu Prefecture, Gunma, Tochigi, Okayama Prefecture.
- **The Yearbook's other tables** carry the physical figures: 1-4 (lakes: Chūzenji), 1-5 (mountains: Okuhotaka, Nagano's 14 of
  Japan's 21 peaks over 3,000 m) and 1-6 (river systems); each card's S2 citation names the tables it uses. Nagano's 965 mm
  is the lowest annual rainfall of the 47 stations of table 1-10 (checked).
- **Glossary**: `Nagano_`, `Gifu_`, `Gunma_`, `Tochigi_` and `Okayama_Prefecture` new.
- **Dropped for want of an opened source**: Kawanakajima and Zenkōji (Nagano), Nobunaga's naming of Gifu (a capital-card
  fact anyway) and Shirakawa-gō's inscription year (Gifu), Nakajima Aircraft and the capital's move to Maebashi (Gunma),
  Kegon Falls and the Ashikaga clan (Tochigi), Bizen ware and Mizushima by name (Okayama).

**Batch 5 (2026-12-10), `gjp-021`–`gjp-025`**: Fukushima Prefecture, Mie, Kumamoto Prefecture, Kagoshima Prefecture,
Okinawa Prefecture.
- **Okinawa answers "Okinawa Prefecture"**, the plan's full-name form: the alias "Okinawa" belongs to the glossary's
  `Okinawa_Island`. The Senkaku Islands get one neutral sentence (included in the reversion of the Ryukyus in 1972).
- **Glossary**: `Fukushima_`, `Mie_`, `Kagoshima_` and `Okinawa_Prefecture` new; Kumamoto reuses `Kumamoto_Prefecture`.
- **Dropped for want of an opened source**: the Shirakawa barrier and the Jōban coalfield (Fukushima), the G7 summit and
  Mikimoto's year (Mie), the decorated tombs and the Hosokawa dates (Kumamoto), the Hayato and Chiran (Kagoshima), the
  1429 unification's wording and the 2019 Shuri fire (Okinawa).

**Batch 6 (2026-12-10), `gjp-026`–`gjp-047`**: Shiga, Yamaguchi Prefecture, Ehime, Nara Prefecture, Nagasaki Prefecture,
Aomori Prefecture, Iwate, Ishikawa, Ōita Prefecture, Miyazaki Prefecture, Yamagata Prefecture, Toyama Prefecture, Akita
Prefecture, Kagawa, Wakayama Prefecture, Saga Prefecture, Yamanashi, Fukui Prefecture, Tokushima Prefecture, Kōchi Prefecture,
Shimane, Tottori Prefecture — the last 22 (asked as 25; only 22 were left), which completes the deck.
- **Checked against the tables**: Kagawa is the smallest prefecture by area (table 1-1: 1,876.83 km² against Osaka's 1,905.26),
  Tottori the least populous (census: 553,407 against Shimane's 671,126), Kōchi's station the wettest of table 1-10's 47
  (2,666 mm against Miyazaki's 2,626), and Nagasaki has the most islands (table 1-2: 1,479 against Hokkaido's 1,473). Shiga's
  climate is Hikone's: table 1-10 has no Ōtsu station, and the card names Hikone.
- **Founding years where the sources differ** follow the prefecture's own page: Iwate 1876 (nippon.com: 1871), Miyazaki 1873
  and 1883, Toyama 1871 and 1883. Nara says only "took its present form in 1887" (its chronology PDFs refuse a plain request);
  Shimane's row is 1881 (no page opened gives 1871); **Saga has no Prefecture row** — no readable source for its re-founding in
  1883 opened, so its line ends at the domain's abolition in 1871.
- **Shimane's Takeshima sentence** says only what each side holds and says, each cited to its own side's English page
  (Shimane Prefecture; the Northeast Asian History Foundation). Nara cites the inscription of the Ancient Capitals of Asuka and
  Fujiwara (July 2026) to one nippon.com article, as UNESCO's site does not answer.
- **Glossary**: 18 new `_Prefecture` terms (Shiga, Yamaguchi, Ehime, Nara, Nagasaki, Iwate, Ishikawa, Ōita, Miyazaki, Yamagata,
  Toyama, Kagawa, Wakayama, Yamanashi, Fukui, Tokushima, Kōchi, Tottori); Aomori, Akita, Saga and Shimane existed.
- **Dropped for want of an opened source** (or for the two-per-organisation cap): Azuchi Castle and the Ōmi merchants (Shiga),
  Dan-no-ura and the Treaty of Shimonoseki (Yamaguchi), the Shikoku pilgrimage (Ehime, Kagawa), Kasuga Taisha and the 1876–87
  mergers (Nara), Hashima and Dejima's year (Nagasaki), the 1902 Hakkōda march and Shirakami-Sanchi (Aomori), the Fujiwara's
  fall in 1189 (Iwate), Wajima lacquer (Ishikawa), the Usuki Buddhas and the Kunisaki temples (Ōita), Saitobaru's dates
  (Miyazaki), Bashō's year at Yamadera and the Uesugi (Yamagata), the 1918 rice riots (Toyama), the Hachirōgata reclamation
  and Akita Castle (Akita), Taiji's whaling and the Kishū Tokugawa's founder (Wakayama), the 1876 merger and the Mietsu dock
  (Saga), the maglev line (Yamanashi), Tōjinbō (Fukui), the Naruto bridges (Tokushima), the Yamauchi lords and Ryōma's death
  (Kōchi), Matsue Castle and Oki's geopark (Shimane), Hideyoshi's siege of Tottori in 1581 (Tottori).

**Batch 7 (2026-12-11), `gjp-502`–`gjp-506`**: Yokohama, Osaka, Nagoya, Saitama, Chiba — the first capitals after Tokyo.
- **The facts grid** of a capital is India's: `Prefecture | Population | Area | Rank in prefecture` (all five are their
  prefecture's largest municipality in the 2020 census, checked). Population is the census city line; area the city's own
  page (Yokohama 438.23, Osaka 225.34, Nagoya 326.4, Saitama 217.43, Chiba 271.8 km²). The question is `gjp-501`'s.
- **A capital card writes `map.key`** (the prefecture) beside `dot`: `add-card.js` refuses a map card without it, then drops
  it into `places`.
- **The audit's caps bite on capitals**: at most two sources by one organisation (the City of Yokohama's four pages failed),
  and **at most ONE source tagged `[in Japanese]`** — so a card leans on English pages and on J-STAGE articles with English
  titles, cited for their English abstracts only; the city's Japanese history page or timeline is the one Japanese source.
- **Glossary**: `Osaka`, `Nagoya`, `Saitama_(city)` (alias *Saitama*) and `Chiba_(city)` (alias *Chiba*) new; `Yokohama`
  existed. **`Saitama_Prefecture`'s alias was changed from *Saitama* to *Saitama Prefecture*** so the bare name links to the
  city, as the plan's rule on ambiguous names says. `gjp-505`'s Wikipedia link resolved to the prefecture and is set by hand
  (`manual`) to *Saitama (city)*.
- **Dropped for want of an opened source** (or for the caps): Yokohama's Chinatown and the 41% burnt in 1945 (the city's
  own pamphlet, over the cap), Kasori's size and the 1945 casualties (Chiba, Japanese pages over the cap), the Hikawa Shrine
  that gave Ōmiya its name, Urawa as prefectural seat and the hiragana city name (Saitama), the Naniwa palace's later history
  and Expo 2025 (Osaka), the castle fire's exact day and the 2005 Expo, held outside the city (Nagoya).

**Batch 8 (2026-12-11), `gjp-507`–`gjp-521`**: Kobe, Sapporo, Fukuoka, Shizuoka, Mito, Hiroshima, Kyoto, Sendai, Niigata,
Nagano, Gifu, Maebashi, Utsunomiya, Okayama, Fukushima — batch 7's rules throughout.
- **Ranks**: Shizuoka (after Hamamatsu) and Maebashi (after Takasaki) are their prefecture's second city, Fukushima its third
  (after Iwaki and Kōriyama); the rest are the largest. Hiroshima and Kyoto, the cities' own cards, carry the 1945 bombing and
  Heian-kyō; Fukushima mentions the 2011 accident only as the sources tie it to the city (65 km from the plant, not evacuated).
- **Hedged on the card**: Zenkōji's founding in 642 CE ("said to have been"), Maebashi's renaming under the Sakai ("said to
  have been"), Utsunomiya's founder and name (tradition); Kobe's 1891 and 1903 populations are the 1911 Britannica's joint
  figure for Kobe and Hyōgo, and the card says so. Fukuoka's date line has three rows (no opened source dated its castle).
- **Wikipedia links set by hand** (`manual`): `gjp-510` Shizuoka (city), `gjp-511` Mito, Ibaraki, `gjp-515` Niigata (city),
  `gjp-516` Nagano (city), `gjp-521` Fukushima (city) — the resolver chose the prefecture or a disambiguation page.
- **Glossary**: 13 new — `Kobe`, `Sapporo`, `Shizuoka_(city)`, `Mito,_Ibaraki`, `Hiroshima`, `Sendai`, `Niigata_(city)`,
  `Nagano_(city)`, `Gifu`, `Maebashi`, `Utsunomiya`, `Okayama`, `Fukushima_(city)` (a city whose bare name is a disambiguation
  page takes the bare name as an alias); `Kyoto` and `Fukuoka` existed.
- **The glossary popup's map**: `build-glossary-places.js` joins a term to the place on the card it answers, and a capital
  card's place is the PREFECTURE, so a city term would shade the whole prefecture. Each city term with a gazetteer row is pinned
  to it in `glossary-places-input.json` `reviewed` (the 13 above with Fukuoka; Osaka, Nagoya, Yokohama, Kyoto and Hiroshima
  already resolved to their city). **`Saitama_(city)` and `Chiba_(city)` still shade their prefecture**: the registry has no row
  for either city, and `add-place.js` refuses their Wikidata items (classed as a polity) — open.
- **Dropped** (no opened source, or over the caps): the Boshin War at Utsunomiya and its 1945 toll, Okayama's 1945 raid date and
  burnt share, Niigata's gas-extraction subsidence, Kawanakajima (Nagano), Hagiwara Sakutarō (Maebashi), Fukuoka Castle's 1601
  and the Kōrokan's dates, Hiroshima's World Heritage year, Shizuoka's 1940 fire named as such.

**Batch 9 (2026-12-17), `gjp-522`–`gjp-547`**: Tsu, Kumamoto, Kagoshima, Naha, Ōtsu, Yamaguchi, Matsuyama, Nara, Nagasaki,
Aomori, Morioka, Kanazawa, Ōita, Miyazaki, Yamagata, Toyama, Akita, Takamatsu, Wakayama, Saga, Kōfu, Fukui, Tokushima, Kōchi,
Matsue, Tottori — the last 26, which completes the deck. Batch 7's rules throughout.
- **Ranks** (2020 census, every municipality checked): Tsu is Mie's second city (after Yokkaichi) and Yamaguchi its prefecture's
  second (after Shimonoseki); the other 24 are the largest. Areas are the cities' own figures (Nara's from its statistics
  yearbook, 276.94 km²; Yamagata's own page gives 381.58).
- **The same-name sentence** says "gave the prefecture its name" only where an opened source says so (Kumamoto: Shirakawa
  Prefecture took the city's name in 1876); elsewhere it says the prefecture "shares its name" — no opened page said which named which.
- **Hedged on the card**: Tsu's flooding in 1498 (the sources differ on which of that year's earthquakes did it). Saga's number
  section has no City row (no opened source dated it); Matsue's has none either.
- **Wikipedia links set by hand** (`manual`): `gjp-522` Tsu, Mie, `gjp-527` Yamaguchi (city), `gjp-534` Ōita (city), `gjp-535`
  Miyazaki (city), `gjp-536` Yamagata, Yamagata, `gjp-537` Toyama (city), `gjp-538` Akita (city), `gjp-540` Wakayama (city),
  `gjp-541` Saga (city) (the resolver took the bare *Saga*, the literary form), `gjp-543` Fukui (city), `gjp-544` Tokushima
  (city), `gjp-545` Kōchi, Kōchi, `gjp-547` Tottori (city).
- **Glossary**: 24 new city terms; `Nara_(city)` and `Nagasaki` existed. `Kumamoto_Prefecture`'s alias changed from *Kumamoto* to
  *Kumamoto Prefecture* (Saitama's rule). `Tsu,_Mie` and `Saga_(city)` are case-sensitive (*Saga* the literary term).
- **The glossary popup's map**: the 20 terms with a gazetteer row are pinned in `reviewed`. **`Yamaguchi_(city)`, `Akita_(city)`,
  `Saga_(city)`, `Tottori_(city)` shade their prefecture, and `Nara_(city)` now does too** (it had a point from `jp-090`'s
  locator until `gjp-529` gave it a card whose place is the prefecture): the gazetteer has no row for these five, and `add-place.js`
  refuses their Wikidata items as polities — open, with Saitama and Chiba.
- **Dropped for want of an opened source** (or for the caps): Tsu Castle's founding and the 1945 raid (Tsu), the castle's 2021
  tower (Kumamoto), Tsurumaru Castle's year and Shiroyama (Kagoshima), the 1954 Shuri merger (Naha), the canal's dates and the
  1600 siege (Ōtsu), Ōuchi Hiroyo's move (Yamaguchi), the Russian POW camp (Matsuyama), Kasuga Taisha's founding (Nara), Glover
  and the Meiji sites (Nagasaki), the port's founding year and the 1945 raid (Aomori), Nanbu ironware (Morioka), the 21st Century
  Museum (Kanazawa), Xavier's visit (Ōita), the Heiwadai tower (Miyazaki), Zaō's rime trees (Yamagata), Toyama Castle's keep,
  the Kantō festival (Akita), the *Shiun Maru* (Takamatsu), Kimiidera (Wakayama), the Saga Rebellion and the Balloon Fiesta (Saga),
  Kōfu Castle's builder, Ichijōdani (Fukui), the Bizan ropeway (Tokushima), Ryōma's birthplace (Kōchi), the Hōran En'ya
  (Matsue), the year of Hideyoshi's siege (Tottori).

**Batch 10 (2026-12-17), `gjp-701`–`gjp-800`**: the whole cities deck, Kawasaki to Sayama, written in ten parallel groups of
ten and added serially.
- **The format is the plan's**: the locator question, `locator` `{name, at, zoom: 6, ask: true}`, facts `Population | Area |
  Prefecture | Known for`. **Coordinates** are each city's Wikipedia primary coordinate, fetched (Yokosuka's article carries
  none: its Wikidata P625, Q200578). **Populations** are the 2020 census *Major Results* municipal lines (Sakai, Fuchū, Izumi
  and Sakura picked by municipality code from their namesakes). **Areas** are the cities' own figures, every one checked
  against the Statistics Bureau's *Statistical Observations of Municipalities 2026* (e-Stat, total land area 2024): all agree
  within 3% except Urayasu (18.8 against 17.25 km²; the card takes e-Stat's), and Himeji, Akashi and Hiratsuka, which no
  opened city page gave, take e-Stat's figure (noted on each card).
- **The data section**: 41 cards carry a sourced one (castle, city status, merger, disaster); 59 are `undatable`.
  Difficulty 3 on 11 cards, 4 on 58, 5 on 31; 744 sources in all, every URL opened; 71 cards use their one `[in Japanese]`.
  `gjp-798` Imabari cites nippon.com's castle article in its Spanish edition (`[in Spanish]`, no English edition found).
- **Wikipedia links** were written from the titles the coordinates came from (no resolver run; Wikipedia was rate-limiting):
  31 are `manual` because the article title carries the prefecture — Kawasaki, Kawaguchi, Fukuyama, Machida, Toyota, Okazaki,
  Ichinomiya, Iwaki, Akashi, Fuchū, Fuji, Matsumoto, Yachiyo, Kodaira, Suzuka, Mitaka, Hino, Jōetsu, Izumi, Hitachi, Izumo,
  Sakura, Oyama, Takaoka, Ube, `Tochigi (city)`, Ueda, Noda, Kawanishi, Kuki, Musashino.
- **Glossary**: 99 new city terms, keyed by those titles; `Kamakura` existed. **No bare alias where the word usually means
  something else**: Toyota (*Toyota City*), Fuji (*Fuji City*), Hitachi, Izumo, Sakura, Izumi, Hino and `Tochigi_(city)` (the
  prefecture holds *Tochigi*); `Fuchū,_Tokyo` takes *Fuchū*; `Uji` is case-sensitive beside `Uji_(clan)`.
- **The Atlas registry**: only six cards resolved to a gazetteer city (`migrate-places.js`: Kawasaki, Kitakyushu, Shimonoseki,
  Odawara, Kamakura, Tomakomai), so only those six terms pin the glossary popup's map; the locator itself draws on every card.
  The other 94 cities need a registry row (`atlas-build/add-place.js`) — open, with Saitama and Chiba.
- **Dropped for want of an opened source** (or for the caps), recorded in each card's `notes`: among them the 1995 earthquake
  (Akashi), Huis Ten Bosch (Sasebo), Naval Air Facility Atsugi, Dazai Osamu and the Ghibli Museum's year (Mitaka), the
  Neputa festival (Hirosaki), Honda's Sayama plant, the National Museum of Japanese History (Sakura), Bashō and the wooden masu (Ōgaki).

**Batch 11 (2026-12-17), `gjp-801`–`gjp-840`**: the whole water deck, the Sea of Japan to the Ariake Sea, written in four
parallel groups of ten and added serially.
- **The format is the plan's**: the map question, `locator` `{name, at, zoom, ask: true}` (seas at zoom 4, the Ariake Sea at
  5), `undatable` on all 40, no `why` (no geography card carries one), the Russia facts grid with **Prefectures**. **Traced**:
  only the Tone, Ishikari and Mogami (`kind: "river"`, their `rivers.js` names); every other river is a dot and "marked".
  **Coordinates** are each feature's Wikipedia primary coordinate, fetched (the Kiso's article carries none: Wikidata P625,
  Q779607); every card's `notes` names its title.
- **Facts left `?`** where no opened source gave the cell: the area of Tokyo Bay, Ise Bay, Suruga Bay and Lake Ashi; the
  maximum depth of Tokyo Bay, the Tsugaru Strait, the Philippine Sea, Osaka Bay, the Kanmon Straits, La Pérouse Strait, Lake
  Kussharo (118 against 125 m) and the Ariake Sea. **Map-read, not sourced** (said in `notes`): the prefecture cells of the Sea
  of Japan, the Korea Strait, the East China Sea and the Philippine Sea (Okinawa), and the Ariake Sea's "Opens to".
- **Figures that differ** are named in `notes`: the Sea of Japan's maximum depth (4,049 m, a 1934 sounding quoted from the Korean
  fisheries handbook, against about 3,500 m; the often-quoted 3,742 m was not found in an opened source — check), the Tone's
  basin, the Sumida's length and basin, the Kamo's length (23 against 27 km), Lake Shikotsu's age.
- **Hedged on the card**: Okuni's kabuki on the Kamo's bed ("tradition holds"), the Kamo platforms ("said to date from the
  1600s"), the first salmon stocking at Towada ("early 1900s"), Saroma's channel ("late 1920s"), Kussharo's earthquake ("late
  1930s"). **Left out**: the disputed islands (the Senkaku and gas-field disputes, Okinotorishima, the Kurils), and the naming
  dispute beyond the Sea of Japan's one sentence.
- **Dropped for want of an opened source** (each card's `notes`): the Ainu name of Lake Mashū, Miho no Matsubara, the "Nihon
  Rhine", the Komae flood, Shimanto as the "last clear stream", the Shikoku Saburō nickname, the Kusshi, the 1903 suicide at
  Kegon, the Sumida fireworks and prints, the Okozu channel's year.
- **Wikipedia links** all resolved to the answer's own article. **Glossary**: 35 new terms; `Sea_of_Japan`, `Tokyo_Bay`,
  `Sea_of_Okhotsk`, `East_China_Sea` and `Korea_Strait` existed. `rsis.ramsar.org` and (mid-batch) J-STAGE refused; `gsi.go.jp`
  still does not answer.
- **The Atlas registry**: `migrate-places.js --dry` resolves none of the 40 toponyms (all "not fetched"), so no card carries
  `places` yet and the glossary popups have no pin; the locator itself draws on every card — open, with the 94 cities.

**Batch 12 (2026-12-19), `gjp-901`–`gjp-940`**: the whole mountains deck, Mount Fuji to Mount Ishizuchi, written in four
parallel groups of ten and added serially; the collection is complete.
- **Coordinates**: the Wikipedia API was rate-limited all session, so every point is the item's **Wikidata P625, fetched by
  SPARQL** (each card's first `notes` line names the Q-id). Mount Haku's P625 is whole tenths; its point is the JMA catalogue's
  summit (Gozengamine). **Ranges are `kind: "range"` on a spine of fetched summits** (Hida, Kiso, Akaishi, Ōu, Kirishima,
  Daisetsuzan, Shirakami-Sanchi — the peaks named in `notes`); **the Japanese Alps are `kind: "region"`**, the hull of seven
  fetched summits of the three ranges, as three parallel ranges have no one spine. Plains are a dot at zoom 6–7.
- **The facts grid** is Russia's with **Prefectures**: peaks `Elevation | Prominence | Prefectures | Range`, ranges `Highest point
  | Length | Prefectures | Protected as`, plains `Area | Highest point | Prefectures | Protected as`, the cave `Surveyed length |
  Depth | Prefecture | Protected as`. Prominence is `?` on most peaks (no opened source); Fuji's and Miyanoura's equal their
  height (the country's and an island's highest point, said in `notes`). The Ōu Mountains have no sourced length or highest point.
- **Asked as**: Tate, Tsukuba and the Alps peaks as "mountain" (JMA lists Tate's volcano as Midagahara); Daisen as "volcano".
- **Hedged on the card**: Ontake's 2014 toll ("more than 60 dead or missing": 64 in the opened sources against the usual 58 + 5),
  Weston's 1893 climb ("the summit of the Hotaka massif", not Okuhotaka), Asama's 1783 toll (1,151, "may have passed 1,400"),
  Bandai's 1888 toll (461, "or 477 by another count"), Akiyoshidai's area (100–130 km²), Shirakami's highest point (the World
  Heritage area's 1,243 m, its peak unnamed). **Weston** is named only where his book is not cited (`B.modern-scholar`); elsewhere
  "an English climber of the 1890s". The Nōbi Plain names no city (no opened source puts Nagoya on it).
- **Dropped for want of an opened source** (each card's `notes`): Gowland coining "Japanese Alps" on the card (the glossary cites
  it), Kaigane as Kitadake, Shōdō Shōnin's 782 ascent of Nantai, Kūkai on Ishizuchi, the Tottori dunes' usual 16 × 2 km and 47 m,
  the 2009 Tomuraushi deaths, the Matagi, Ryōma at Kirishima.
- **Wikipedia links** were written into `wiki-links.json` by hand (`manual`) from each item's Wikidata en sitelink, every title
  checked live by SPARQL; `gjp-910` links *Mount Hotaka* (the massif; Okuhotaka has no article); `gjp-927` Akiyoshidai and
  `gjp-928` Akiyoshidō Cave have no article and show no tile. **Glossary**: 38 new terms; `Mount_Fuji` and `Kantō_Plain` existed.
  Aliases that would mislink were left off (`Usu`, `Daisen`, `Oyama`, `Shirane-san`, `Northern Alps`, `Central Alps`).

# The list

## The prefectures — `geo-japan-prefectures`

Forty-seven cards, by 2020 census population.

  gjp-001  Tokyo
  gjp-002  Kanagawa
  gjp-003  Osaka
  gjp-004  Aichi
  gjp-005  Saitama
  gjp-006  Chiba
  gjp-007  Hyōgo
  gjp-008  Hokkaido
  gjp-009  Fukuoka
  gjp-010  Shizuoka
  gjp-011  Ibaraki
  gjp-012  Hiroshima
  gjp-013  Kyoto
  gjp-014  Miyagi
  gjp-015  Niigata
  gjp-016  Nagano
  gjp-017  Gifu
  gjp-018  Gunma
  gjp-019  Tochigi
  gjp-020  Okayama
  gjp-021  Fukushima
  gjp-022  Mie
  gjp-023  Kumamoto
  gjp-024  Kagoshima
  gjp-025  Okinawa
  gjp-026  Shiga
  gjp-027  Yamaguchi
  gjp-028  Ehime
  gjp-029  Nara
  gjp-030  Nagasaki
  gjp-031  Aomori
  gjp-032  Iwate
  gjp-033  Ishikawa
  gjp-034  Ōita
  gjp-035  Miyazaki
  gjp-036  Yamagata
  gjp-037  Toyama
  gjp-038  Akita
  gjp-039  Kagawa
  gjp-040  Wakayama
  gjp-041  Saga
  gjp-042  Yamanashi
  gjp-043  Fukui
  gjp-044  Tokushima
  gjp-045  Kōchi
  gjp-046  Shimane
  gjp-047  Tottori

## The capitals — `geo-japan-capitals`

Forty-seven cards, each 500 above its prefecture.

  gjp-501  Tokyo  [Tokyo]  (seat in Shinjuku)
  gjp-502  Yokohama  [Kanagawa]
  gjp-503  Osaka  [Osaka]  (same name)
  gjp-504  Nagoya  [Aichi]
  gjp-505  Saitama  [Saitama]  (same name)
  gjp-506  Chiba  [Chiba]  (same name)
  gjp-507  Kobe  [Hyōgo]
  gjp-508  Sapporo  [Hokkaido]
  gjp-509  Fukuoka  [Fukuoka]  (same name)
  gjp-510  Shizuoka  [Shizuoka]  (same name)
  gjp-511  Mito  [Ibaraki]
  gjp-512  Hiroshima  [Hiroshima]  (same name)
  gjp-513  Kyoto  [Kyoto]  (same name)
  gjp-514  Sendai  [Miyagi]
  gjp-515  Niigata  [Niigata]  (same name)
  gjp-516  Nagano  [Nagano]  (same name)
  gjp-517  Gifu  [Gifu]  (same name)
  gjp-518  Maebashi  [Gunma]
  gjp-519  Utsunomiya  [Tochigi]
  gjp-520  Okayama  [Okayama]  (same name)
  gjp-521  Fukushima  [Fukushima]  (same name)
  gjp-522  Tsu  [Mie]
  gjp-523  Kumamoto  [Kumamoto]  (same name)
  gjp-524  Kagoshima  [Kagoshima]  (same name)
  gjp-525  Naha  [Okinawa]
  gjp-526  Ōtsu  [Shiga]
  gjp-527  Yamaguchi  [Yamaguchi]  (same name)
  gjp-528  Matsuyama  [Ehime]
  gjp-529  Nara  [Nara]  (same name)
  gjp-530  Nagasaki  [Nagasaki]  (same name)
  gjp-531  Aomori  [Aomori]  (same name)
  gjp-532  Morioka  [Iwate]
  gjp-533  Kanazawa  [Ishikawa]
  gjp-534  Ōita  [Ōita]  (same name)
  gjp-535  Miyazaki  [Miyazaki]  (same name)
  gjp-536  Yamagata  [Yamagata]  (same name)
  gjp-537  Toyama  [Toyama]  (same name)
  gjp-538  Akita  [Akita]  (same name)
  gjp-539  Takamatsu  [Kagawa]
  gjp-540  Wakayama  [Wakayama]  (same name)
  gjp-541  Saga  [Saga]  (same name)
  gjp-542  Kōfu  [Yamanashi]
  gjp-543  Fukui  [Fukui]  (same name)
  gjp-544  Tokushima  [Tokushima]  (same name)
  gjp-545  Kōchi  [Kōchi]  (same name)
  gjp-546  Matsue  [Shimane]
  gjp-547  Tottori  [Tottori]  (same name)

## Other great cities — `geo-japan-cities`

One hundred cards, by Wikidata population (2020–2023), no distance rule; locator map questions.

  gjp-701  Kawasaki  [Kanagawa]
  gjp-702  Kitakyushu  [Fukuoka]
  gjp-703  Sakai  [Osaka]
  gjp-704  Hamamatsu  [Shizuoka]
  gjp-705  Sagamihara  [Kanagawa]
  gjp-706  Funabashi  [Chiba]
  gjp-707  Kawaguchi  [Saitama]
  gjp-708  Hachiōji  [Tokyo]
  gjp-709  Himeji  [Hyōgo]
  gjp-710  Matsudo  [Chiba]
  gjp-711  Ichikawa  [Chiba]
  gjp-712  Higashiōsaka  [Osaka]
  gjp-713  Nishinomiya  [Hyōgo]
  gjp-714  Kurashiki  [Okayama]
  gjp-715  Fukuyama  [Hiroshima]
  gjp-716  Amagasaki  [Hyōgo]
  gjp-717  Fujisawa  [Kanagawa]
  gjp-718  Machida  [Tokyo]
  gjp-719  Kashiwa  [Chiba]
  gjp-720  Toyota  [Aichi]
  gjp-721  Toyonaka  [Osaka]
  gjp-722  Hirakata  [Osaka]
  gjp-723  Yokosuka  [Kanagawa]
  gjp-724  Okazaki  [Aichi]
  gjp-725  Suita  [Osaka]
  gjp-726  Ichinomiya  [Aichi]
  gjp-727  Takasaki  [Gunma]
  gjp-728  Toyohashi  [Aichi]
  gjp-729  Kawagoe  [Saitama]
  gjp-730  Takatsuki  [Osaka]
  gjp-731  Koshigaya  [Saitama]
  gjp-732  Iwaki  [Fukushima]
  gjp-733  Asahikawa  [Hokkaido]
  gjp-734  Kōriyama  [Fukushima]
  gjp-735  Yokkaichi  [Mie]
  gjp-736  Kurume  [Fukuoka]
  gjp-737  Akashi  [Hyōgo]
  gjp-738  Ichihara  [Chiba]
  gjp-739  Fuchū  [Tokyo]
  gjp-740  Hiratsuka  [Kanagawa]
  gjp-741  Shimonoseki  [Yamaguchi]
  gjp-742  Hakodate  [Hokkaido]
  gjp-743  Fuji  [Shizuoka]
  gjp-744  Sasebo  [Nagasaki]
  gjp-745  Chigasaki  [Kanagawa]
  gjp-746  Chōfu  [Tokyo]
  gjp-747  Matsumoto  [Nagano]
  gjp-748  Neyagawa  [Osaka]
  gjp-749  Ageo  [Saitama]
  gjp-750  Atsugi  [Kanagawa]
  gjp-751  Hachinohe  [Aomori]
  gjp-752  Kure  [Hiroshima]
  gjp-753  Nishitokyo  [Tokyo]
  gjp-754  Yachiyo  [Chiba]
  gjp-755  Nagareyama  [Chiba]
  gjp-756  Itami  [Hyōgo]
  gjp-757  Higashihiroshima  [Hiroshima]
  gjp-758  Kodaira  [Tokyo]
  gjp-759  Suzuka  [Mie]
  gjp-760  Mitaka  [Tokyo]
  gjp-761  Hino  [Tokyo]
  gjp-762  Odawara  [Kanagawa]
  gjp-763  Anjō  [Aichi]
  gjp-764  Numazu  [Shizuoka]
  gjp-765  Jōetsu  [Niigata]
  gjp-766  Izumi  [Osaka]
  gjp-767  Toyokawa  [Aichi]
  gjp-768  Tachikawa  [Tokyo]
  gjp-769  Uji  [Kyoto]
  gjp-770  Narashino  [Chiba]
  gjp-771  Kamakura  [Kanagawa]
  gjp-772  Hitachi  [Ibaraki]
  gjp-773  Izumo  [Shimane]
  gjp-774  Tomakomai  [Hokkaido]
  gjp-775  Urayasu  [Chiba]
  gjp-776  Sakura  [Chiba]
  gjp-777  Nishio  [Aichi]
  gjp-778  Oyama  [Tochigi]
  gjp-779  Hirosaki  [Aomori]
  gjp-780  Niiza  [Saitama]
  gjp-781  Takaoka  [Toyama]
  gjp-782  Kushiro  [Hokkaido]
  gjp-783  Iwata  [Shizuoka]
  gjp-784  Obihiro  [Hokkaido]
  gjp-785  Hadano  [Kanagawa]
  gjp-786  Ube  [Yamaguchi]
  gjp-787  Miyakonojō  [Miyazaki]
  gjp-788  Matsusaka  [Mie]
  gjp-789  Ōgaki  [Gifu]
  gjp-790  Hitachinaka  [Ibaraki]
  gjp-791  Tochigi  [Tochigi]
  gjp-792  Kariya  [Aichi]
  gjp-793  Ueda  [Nagano]
  gjp-794  Noda  [Chiba]
  gjp-795  Kawanishi  [Hyōgo]
  gjp-796  Higashimurayama  [Tokyo]
  gjp-797  Kuki  [Saitama]
  gjp-798  Imabari  [Ehime]
  gjp-799  Musashino  [Tokyo]
  gjp-800  Sayama  [Saitama]

## Rivers, lakes and seas — `geo-japan-water`

Forty cards: seas, bays, straits, rivers, lakes and waterfalls.

  gjp-801  Sea of Japan
  gjp-802  Seto Inland Sea
  gjp-803  Lake Biwa
  gjp-804  Tokyo Bay
  gjp-805  Shinano River
  gjp-806  Tone River
  gjp-807  Sumida River
  gjp-808  Tsugaru Strait
  gjp-809  Korea Strait
  gjp-810  Sea of Okhotsk
  gjp-811  East China Sea
  gjp-812  Philippine Sea
  gjp-813  Osaka Bay
  gjp-814  Kegon Falls
  gjp-815  Nachi Falls
  gjp-816  Lake Ashi
  gjp-817  Ishikari River
  gjp-818  Kamo River
  gjp-819  Kanmon Straits
  gjp-820  Lake Towada
  gjp-821  Lake Mashū
  gjp-822  Kiso River
  gjp-823  Tama River
  gjp-824  Ise Bay
  gjp-825  Suruga Bay
  gjp-826  Lake Kasumigaura
  gjp-827  Mogami River
  gjp-828  Tenryū River
  gjp-829  Shimanto River
  gjp-830  Lake Shikotsu
  gjp-831  Lake Tōya
  gjp-832  Lake Inawashiro
  gjp-833  Kitakami River
  gjp-834  Lake Shinji
  gjp-835  Lake Hamana
  gjp-836  La Pérouse Strait
  gjp-837  Yoshino River
  gjp-838  Lake Saroma
  gjp-839  Lake Kussharo
  gjp-840  Ariake Sea

## Mountains, volcanoes and plains — `geo-japan-mountains`

Forty cards: peaks, volcanoes, ranges, plains, a plateau, a cave, dunes and a forest range.

  gjp-901  Mount Fuji
  gjp-902  Japanese Alps
  gjp-903  Mount Aso
  gjp-904  Sakurajima
  gjp-905  Mount Ontake
  gjp-906  Hida Mountains
  gjp-907  Kiso Mountains
  gjp-908  Akaishi Mountains
  gjp-909  Mount Kita
  gjp-910  Mount Okuhotaka
  gjp-911  Mount Yari
  gjp-912  Mount Tate
  gjp-913  Mount Unzen
  gjp-914  Mount Asama
  gjp-915  Kantō Plain
  gjp-916  Ōu Mountains
  gjp-917  Mount Bandai
  gjp-918  Mount Haku
  gjp-919  Mount Daisen
  gjp-920  Mount Tsukuba
  gjp-921  Mount Usu
  gjp-922  Kirishima Mountains
  gjp-923  Daisetsuzan
  gjp-924  Mount Norikura
  gjp-925  Mount Hakone
  gjp-926  Mount Zaō
  gjp-927  Akiyoshidai
  gjp-928  Akiyoshidō Cave
  gjp-929  Tottori Sand Dunes
  gjp-930  Shirakami-Sanchi
  gjp-931  Mount Iwaki
  gjp-932  Mount Chōkai
  gjp-933  Mount Kaimon
  gjp-934  Kusatsu-Shirane
  gjp-935  Mount Nantai
  gjp-936  Mount Tanigawa
  gjp-937  Nōbi Plain
  gjp-938  Ishikari Plain
  gjp-939  Mount Miyanoura
  gjp-940  Mount Ishizuchi
