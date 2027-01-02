# India — the geography card plan

The collection is **India** (`geo-india`), the fifth country of the Geography SECTION on the Collections page,
beside **World** (`geo-world`), **United States** (`geo-us`), **China** (`geo-china`) and **Russia**
(`geo-russia`). It is **not** the India HISTORY collection (`col-43`, prefix `in-`), and its prefix is **`gin-`**
so the two can never share an id. It was planned on 2026-10-30, on request ("an entirely new geography
collection about India, for studying its states, state capitals, other largest cities, rivers, mountains, etc.
— similar to the other geography collections"), **with no cards written**: the owner chose "structure only".

It is **190 numbers in five decks**:

| deck | id | numbers | format | can be written today? |
|---|---|---|---|---|
| The states and union territories | `geo-india-states` | `gin-001`–`gin-036` | map card (a shaded shape) | **yes, since 2026-11-14** (the `india-states` layer; see below) |
| The capitals | `geo-india-capitals` | `gin-501`–`gin-536`, less 519 and 531 | map card with a dot | **yes, since 2026-11-14** |
| Other great cities | `geo-india-cities` | `gin-701`–`gin-740` | map question on a locator | yes |
| Rivers, lakes and seas | `geo-india-water` | `gin-801`–`gin-840` | map question on a locator | yes |
| Mountains, deserts and caves | `geo-india-mountains` | `gin-901`–`gin-940` | map question on a locator | yes |

📖 **`docs/geography-card-plan.md`** describes the map card and the physical decks' locator format, 📖
**`docs/world-geography-card-plan.md`** the rules every non-US geography deck shares (what a background may
say, `gw-audit.js`'s four rules, the date line), and 📖 **`docs/russia-geography-card-plan.md`** is the most
recent collection built on both and the closest model — **read the sections each deck below points at before
writing a card**. This file records only the running orders and the decisions particular to India.

**Complete on 2 January 2027 — 190 cards.** All five decks are complete. There are 36 cards for
states and union territories, 34 for capitals and 40 each for Other great cities, Rivers, lakes and seas,
and Mountains, deserts and caves.

---

## The Atlas layer for states and capitals

Both decks use the 36 units in the Atlas’s `india-states` layer. The Atlas loads them from
`atlas/data/admin1.bin` for the card windows and the Personal Atlas. See `docs/atlas-v2-admin1-layer.md`
for the design and build history.

Two routes were measured and set aside, and the design note records both: India's admin-1 inside `topology.bin` (a
whole-Atlas rebuild per country; the every-country trial grew the first download by about a megabyte and did not pack),
and an outline file the card window paints itself (it cannot reach the Personal Atlas). **What the outline-file
investigation measured still holds for the new layer's input:** Natural Earth admin-1 5.1.1, already pinned, has exactly
the 36 current units with their codes (Ladakh, the merged Dadra and Nagar Haveli and Daman and Diu, Telangana as `IN-TG`);
its `type_en` is wrong on some (Himachal Pradesh "Union Territory", Gujarat blank), so names and kinds are declared; and
none of its 32,884 vertices lies more than 1 km outside Natural Earth's admin-0 India, so the units tile the country the
engine draws, Jammu and Kashmir and Ladakh as the area India administers.

**Built 2026-11-14 (steps 1 and 2 of that plan; its §8 is the as-built note).** A state card is
`"map": { "layer": "india-states", "key": "<the unit's name as in the running order below>" }`, a capital card adds
`"dot": "<the seat>"` (the seats and their FETCHED coordinates are `.claude/atlas-build/admin1-capitals.json`; `add-card.js`
checks both). What a writer must know about the shapes:
- **The entity ids use the current ISO codes** (`adm1:ind:in-ts` for Telangana, `in-od`, `in-cg`, `in-uk`): ISO 3166-2:IN changed four
  codes in 2023, after Natural Earth 5.1.1.
- **Telangana is drawn with its line of before 2014** (Natural Earth's fault, recorded, not corrected): about 1,100 km² too large, and
  touching Odisha, which it does not. Never write that Telangana borders Odisha; take every area figure from a cited source, not the map.
- **Mahe is not drawn**: Natural Earth's ring for it lies 35–50 km north at 14 times its size, so it was dropped; Puducherry is shaded as its
  other three enclaves. A Puducherry card names Mahe in its prose.
- **Lakshadweep framed whole is a scatter of pixels**: its card sets its own `map.zoom` (at 150 the window opens on Minicoy, shaded).
- **Chandigarh** (the dot of `gin-516` and `gin-518`) is filed under the union territory; `add-card.js` accepts it for Punjab and Haryana with a
  warning, because the dot is outside the shape by fact.

The other three decks are locator questions (a point or a river line on the existing engine) and **can be
written now**.

## What is in the states deck, and what is not

**One checkable rule, the Russia deck's own: a unit is in the deck if it carries an ISO 3166-2:IN code of its
own.** That is **36: 28 states and 8 union territories** — the Government of India's own count since
26 January 2020, when Dadra and Nagar Haveli and Daman and Diu were merged into one union territory (Ladakh and
Jammu and Kashmir became union territories on 31 October 2019). Wikidata's query service, asked on 2026-10-30
for every item with an `IN-` ISO 3166-2 code, returned the 36 plus the superseded codes of the units before
those two reorganisations (Daman and Diu, Dadra and Nagar Haveli), which are not in the deck.

**The deck is called *The states and union territories***, and every question asks for **"the state or union
territory shaded on the map"** — true of all 36, and it does not give away which of the two a unit is. Each
card says its kind in its own prose, and the facts box carries it in a `Kind` row.

### ⚠ The disputed frontiers: what the shape draws and what the card says

Three of the 36 have borders another state disputes, and a deck of shapes makes a claim simply by drawing one.

- **Jammu and Kashmir and Ladakh.** India claims the whole of the former princely state of Jammu and Kashmir;
  part is administered by Pakistan (Azad Kashmir and Gilgit-Baltistan) and part by China (Aksai Chin, and the
  Shaksgam valley ceded by Pakistan in 1963). **The shape is the area India administers**, which is what
  Natural Earth's default admin-0 and admin-1 draw and what the engine's India already is. The card's facts box
  gives the administered area, and **the background names the claims plainly, once, with whose each is** —
  India's, Pakistan's and China's — and takes none as settled.
- **Arunachal Pradesh.** Administered by India; China claims most of it (as "Zangnan", part of its Tibet
  Autonomous Region). The same treatment: the shape India administers, the claim named once.

**No government's account is repeated as established fact**, in any direction — the standing rule. Features
whose subject IS the dispute are out of the physical decks (below).

## The names

The **English name Wikipedia's article uses**, with its current official form: *Odisha* (renamed from Orissa in
2011), *Puducherry*, *Uttarakhand*, *Telangana*. The old name is given once in the card's prose where there is
one. Natural Earth's own names are not trusted — its admin-1 `name` field is known to be stale elsewhere
(Russia's "Chita", "Yevrey"), so when the layer is built **the names are declared in the builder** and only the
geometry and label point come from the source (the Russia builder's arrangement).

## How the running order was chosen

**By population, largest first** — the rule all four sibling collections follow. **THE ORDER IS FIXED AT
PLANNING TIME AND IS NOT RE-SORTED**; a card id is a permanent address. The snapshot is **the 2011 Census of
India**, the last census taken (the next is scheduled for 2027), as tabulated by Wikipedia's *List of states
and union territories of India by population* (2011 column), **retrieved 2026-10-30**, on current boundaries
(Andhra Pradesh and Telangana separately, Jammu and Kashmir without Ladakh). Lakshadweep, absent from that
table's 2011 column, is the smallest by every figure and is last. A card's own population figure is researched
and cited when the card is written; the snapshot decides the ORDER and nothing else.

## The capitals: two numbers unused, two shared, and the seats that need care

A capital is numbered **500 above its own unit**, so the two decks pair by arithmetic.

- **`gin-519` Delhi and `gin-531` Chandigarh are never written.** Each is a union territory that is
  essentially its city, so the shaded shape would be the answer — the rule *The world* follows for its
  city-states and China and Russia for their municipalities and federal cities.
- **`gin-516` Punjab and `gin-518` Haryana both answer Chandigarh, and the dot is OUTSIDE the shaded shape —
  truly.** Chandigarh is a union territory of its own and the capital of both states. Unlike Russia's Abakan
  (a DATA fault, refused), this is the fact, and a card that says so teaches it: the card's question and
  background must state that the capital lies in the union territory beside the state. **If the owner would
  rather not ask it, the two numbers are deferred, never renumbered.**
- **Seats to settle at writing, from the state's own government and statute, never from a list:**
  Jammu and Kashmir (Srinagar in summer, Jammu in winter — the plan's answer is **Srinagar**, the card names
  both); Andhra Pradesh (Amaravati — capital status was disputed between 2019 and 2024; the card says so in
  one sentence, with dates); Assam (Dispur is a locality within Guwahati, so the dot and the city are the same
  point — Guwahati is therefore NOT in the cities deck); Maharashtra (Nagpur hosts the winter session and is in
  the cities deck as a city, not as a capital); Himachal Pradesh (Dharamshala named a second capital in 2017);
  Uttarakhand (Gairsain named the summer capital in 2020); Ladakh (Leh; Kargil hosts the other hill council);
  Andaman and Nicobar Islands (**Sri Vijaya Puram**, renamed from Port Blair in 2024 — the old name in the
  prose); Puducherry (the city, whose article is titled *Pondicherry*). **A second seat is told in the
  background, never as a second capital card.**

## Other great cities — `geo-india-cities` (a LOCATOR deck)

"Other largest cities" taken literally — the US deck's "largest city of each state where it is not the
capital" — gives about a dozen cards in India, because most capitals are their state's largest city. The deck
is therefore **India's 40 most populous cities that are not a state or union territory capital**, by the
**2011 Census city populations** of Wikipedia's *List of cities in India by population*, retrieved 2026-10-30,
with one rule against the satellite towns:

> **A city within 40 km of a larger city, or of a capital, is left out** — it would be a dot beside a dot.

That drops Thane, Navi Mumbai, Kalyan-Dombivli, Vasai-Virar, Mira-Bhayandar and Bhiwandi (Mumbai),
Pimpri-Chinchwad (Pune), Ghaziabad, Faridabad, Gurgaon, Noida and Loni (Delhi), Howrah and the other Kolkata
municipalities, Cuttack (Bhubaneswar), Bhilai (Raipur), Bokaro (Dhanbad), Firozabad (Agra), Rampur
(Moradabad), Guwahati (Dispur, above) and Ambattur and Avadi (Chennai).

**The format is the physical decks'**: a map question on a point locator, **"The city marked on the map is
___."**, the coordinate FETCHED by `add-card.js`, `undatable` unless the city's founding is the card's own
date line (it usually is not), two blocks of five sentences — the city as a place, then its history — and
the facts grid **Population | Area / State | Known for** (write `?` for a cell no opened source gives). Because
it is a point, **it does not wait on the Atlas** and the cards can be written now. Tag 1 `place`, then
`geography`, `india`, `city`.

Names are the current official ones with Wikipedia's titles: *Prayagraj* (Allahabad until 2018),
*Chhatrapati Sambhajinagar* (Aurangabad until 2023), *Mysore* (officially Mysuru), *Hubli–Dharwad*,
*Tiruchirappalli*. **Amravati (Maharashtra) is not Amaravati (Andhra Pradesh's capital)**: the card says so.

## The physical decks — water, and mountains, deserts and caves

**The US, China and Russia physical decks are the rulebook**: 📖 `docs/geography-card-plan.md` "The physical
decks", 📖 `docs/china-geography-card-plan.md` "The physical decks" and 📖
`docs/russia-geography-card-plan.md` "The physical decks". Every card is a **map question**
(`locator.ask: true`); the question is the short prompt only (**"The river traced on the map is ___."**, else
"The <lake / sea / gulf / strait / reservoir / waterfall / wetland / mountain / volcano / mountain range /
plateau / plain / desert / salt marsh / hills / cave / rock shelter / crater / valley> marked on the map is
___."), no extra `questions`; ten sentences in two blocks of five — what the feature is and how it was made,
then what people did with it; `undatable: true` unless a date is the feature's own; `difficulty` by how well
the NAME is known; the source bar by difficulty (`srcTargetFor`); a glossary term per
answer. Leave out `why` under the 29 November rule in `docs/card-authoring.md`. Tag 1 `place`, then `geography`, `india`, and the subject. The facts grid is Russia's with **States**
for *Federal subjects* (the 36 by this collection's names; a neighbouring country named where a feature is
shared). **A range with no honest spine of fetched summit coordinates gets no locator** and is deferred, as
Russia deferred seven.

### Rivers: the `rivers.js` names used on 2026-12-31

A river card traces its line only if `locator.rivers` names its EXACT `rivers.js` entries. Read out of the file:

    Ganges        Ganges
    Brahmaputra   Yarlung, Dihang, Brahmaputra
    Indus         Indus                  Yamuna       Yamuna          Godavari    Godävari (sic)
    Narmada       Narmada                Krishna      Krishna         Kaveri      Cauvery, Kolidam (its lower branch)
    Sutlej        Sutlej                 Mahanadi     Mahäna Nadï (sic)          Chambal     Chambal
    Tapti         Tapi                   Jhelum       Jhelum          Chenab      Chenab
    Beas          Beas                   Ravi         Ravi            Kosi        Sapt (the Sapt Koshi)
    Son           Son                    Ghaghara     Ghäghara (sic)  Gandak      Gandak
    Teesta        Tista                  Tungabhadra  Tungabhadra

**The Hooghly is not in `rivers.js`**, so `gin-818` is a dot and says "marked". The diacritics in three
entries are the source's, and the name must be copied exactly.

### What is in, what is out, and why

**In**: features in or on the 36 units, a shared one carded whole with its neighbours named plainly — the
Ganges and Brahmaputra (Bangladesh, and China for the Brahmaputra), the Indus and its Punjab tributaries
(Pakistan), the Sundarbans (Bangladesh), Kangchenjunga (Nepal), the Patkai and Saramati (Myanmar), the Palk
Strait and Gulf of Mannar (Sri Lanka). **The Ganges, Indus, Himalayas, Thar Desert and Deccan Plateau** are
already carded in *The world* (`gw-812`, `gw-838`, `gw-905`, `gw-929`, `gw-930`) and **the Himalayas** in China
(`gc-902`); they are in here too, on the Russia plan's rule ("a reader who only studies this collection should
get the most important places"), each told from India's side in its own words and sources, never copied, with
the glossary term SHARED (`Ganges`, `Indus_River`, `Himalayas`, `Thar_Desert`, `Deccan_Plateau` exist).

**Out, and why:**

- **Features whose subject is a territorial dispute**: the Karakoram and K2, the Siachen Glacier, Pangong Tso
  (the Line of Actual Control crosses it), Aksai Chin and Sir Creek. A card would be about the standing, not the
  ground (the China plan's Taiwan Strait reasoning, Russia's Sea of Azov). The Jammu and Kashmir and Ladakh
  cards name the disputes.
- **Mount Everest**: not in India.
- **The Indian Ocean** and the oceans generally (the sibling decks' rule); the Arabian Sea, Bay of Bengal and
  Andaman Sea are in.
- **Glaciers, springs, national parks as parks, dams as dams and rock-cut monuments** (Ajanta, Ellora and
  Elephanta are artworks and history, not geography). Gobind Sagar is in as a reservoir; Bhimbetka is in as
  natural rock shelters.
- **Islands as islands** (Majuli, the Andamans): their units' map cards draw them. Barren Island and Narcondam
  are in as volcanoes.

### How the running orders were chosen

**By how well the name is known**, the sibling decks' axis and `difficulty`'s: 1–10 household names, 11–22
familiar from school, 23–32 known to the interested, 33–40 the hard ones.

## Sourcing

**Not measured at planning.** Run `node .claude/check-reach.js` before the first batch and record what answers
here. Likely spines, to be checked rather than assumed: the Census of India (`censusindia.gov.in`), the
Survey of India, the state governments' own sites (`*.gov.in`, `*.nic.in`), UNESCO's World Heritage pages (the
Western Ghats, the Sundarbans, Nanda Devi and the Valley of Flowers, Bhimbetka, Kangchenjunga National Park),
the Central Water Commission and India-WRIS for river figures, and Wikidata for coordinates. **The citation
bar is the site's own**, and a Hindi or other Indian-language source qualifies where it carries detail no
English one does.

## The glossary

**Most answers are new keys** (measured 2026-10-30: `Ganges`, `Indus_River`, `Himalayas`, `Thar_Desert`,
`Deccan_Plateau`, `India` and `Punjab` exist; no state but Punjab, no capital and none of the other rivers do).
**`Punjab` is ambiguous** — the region, the Indian state and the Pakistani province — so read the existing term
before keying the state (`Punjab,_India` is Wikipedia's title for it). Grep before every `add-glossary.js`,
which overwrites in silence. *Bengal*, *Kashmir* and *Hyderabad* (the city against the princely state) want
the same care.

## As written

**2 January 2027 — `gin-901`–`gin-940`.** Mountains, deserts and caves has 15 range traces and
25 point questions. The Himalayas share the trace used in the world and China decks. The other
lines join named summits and passes on the ridges they represent. Where a range continues beyond
the part shown, the line identifies a section of the range. The card notes record the waypoints.

The range coordinates come from the [India and Myanmar gazetteers](https://download.geonames.org/export/dump/)
of [GeoNames](https://www.geonames.org/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)),
except for the shared Himalayas line and the Khasi Hills. The latter uses Symper Peak, Shillong Peak,
Rableng Hill and Mawryngkneng from the [Meghalaya extract](https://download.openstreetmap.fr/extracts/asia/india/)
of [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the Open Database Licence.
The point locations use Wikipedia and Wikidata, including [Krem Liat Prah](https://www.wikidata.org/wiki/Q6436676).
The survey figure on that card is for the passages connected by the 2008 expedition. A question mark
in a facts grid means the sources give no reliable single figure or designation for that feature.

**2 January 2027 — `gin-801`–`gin-840`.** Rivers, lakes and seas has 40 map questions. The
Brahmaputra trace follows the Yarlung and Dihang into the main channel. The Kaveri includes the
Kollidam branch, and the Kosi follows the line named `Sapt`. The Hooghly uses a point at its mouth.
The Sutlej appears both as a river and as the source of the reservoir at Gobind Sagar. The date
on the reservoir card marks completion of the Bhakra Dam.

Where the water level changes the extent of a lake, the facts give a seasonal range when the
sources provide one. A `?` marks a measurement the sources do not establish. The card notes
identify competing estimates of river length. The answers Krishna River and Son River use the
full names to distinguish their glossary entries from other uses of the same words.

**31 December 2026 — `gin-702`–`gin-740`.** These 39 cards join Ahmedabad to complete Other great
cities. Each question marks one city. The tables compare census populations in 1991, 2001 and 2011
on 2011 boundaries, using the Census of India series compiled by City Population. The captions
identify counts that include adjoining outgrowths. Dhanbad took in neighbouring settlements in 2006.
Its area of 355 km² comes from *Encyclopaedia Britannica* and covers the enlarged city.

The table captions for Chhatrapati Sambhajinagar and Prayagraj use the census names Aurangabad and
Allahabad. Amravati in Maharashtra has its own entry, distinct from Amaravati in Andhra Pradesh.
Kota and Salem link to the articles for the cities in Rajasthan and Tamil Nadu. The sources for
Amritsar give different founding years in the 1570s, so the card gives the decade.

**31 December 2026 — `gin-509`–`gin-510`, `gin-520`–`gin-530` and `gin-532`–`gin-536`.** These 18 cards
finish The capitals. Prakash M. Apte’s account and reporting by *The Indian Express* document the planning
of Gandhinagar. Andhra Pradesh’s order of 9 June 2015 defines the capital area of Amaravati. Its table
follows the dates of the capital project, which began after the 2011 census. The background covers the
2019–2024 dispute and the 2026 amendment that names Amaravati with effect from 2 June 2024.

Population tables identify counts that include outgrowths. Srinagar and Leh start in 2001 because
Jammu and Kashmir had no 1991 census. Itanagar gives the number of municipal wards and Kohima labels
its council area. Srinagar’s question specifies summer and the background names Jammu as the winter seat.
The city card for Puducherry links to *Pondicherry*. The union territory retains its own article.

**31 December 2026 — `gin-020`–`gin-036`.** These 17 cards finish the first deck. Each table compares 1991,
2001 and 2011 on present boundaries using the census series published by City Population. The 1991 figures
for Jammu and Kashmir and Ladakh are estimates. Their areas cover the land India administers. For
Lakshadweep the cards use the census area of 30 km², also given by the Forest Survey of India.

Sikkim’s date line gives the effective date of the constitutional amendment, 26 April 1975. The background
explains the observance on 16 May. The district administration dates the merger of Dadra and Nagar
Haveli with Daman and Diu to 26 January 2020. The Uttarakhand and Himachal Pradesh backgrounds cover the roles of
Gairsain and Dharamshala. Chandigarh shares the glossary entry used by the two capital cards.

### November 2026

**Sourcing, measured 2026-11-15** (`check-reach.js` plus probes). Most `*.gov.in` / `*.nic.in` hosts time out from the
sandbox (knowindia, up.gov.in, ap.gov.in, surveyofindia, data.gov.in); **these answer and carry the decks**:
- **The Census Digital Library** (`censusindia.gov.in/nada`): A-01 (population, area, rural/urban by state, catalog
  42526), A-02 (1901–2011 by state on present boundaries, 43333), A-04 Class I (towns and UAs with their 1901–2011 series
  and areas, 42876), C-16 (mother tongue by state, the corpus's existing citation). Each is an `.xlsx`/`.pdf` opened and
  read; the catalog page is the cited URL.
- **The Constitution of India as on 1 May 2024** (the Legislative Department's diglot PDF): the First Schedule, pp. 253–62,
  with the w.e.f. date of every act that created, renamed or redrew a state — the date lines of the states deck.
- **The Imperial Gazetteer of India (1907–09)** at the Digital South Asia Library: its search returns volume, page and
  object number, and the archive.org full text of each volume gives the passage. **Every page cited was confirmed by an
  exact-phrase DSAL search** (one card shipped with a wrong page and was corrected before commit; read the object number
  off the search, never by offset).
- **The 1911 Britannica on Wikisource** (its rendered page carries the printed page numbers; the API is rate-limited,
  `index.php?action=render` is not), **the WMO World Weather Information Service** (IMD normals for 80 Indian stations),
  **DOAJ and Europe PMC** for open articles (every DOI resolved; several publishers answer curl with 403 behind a
  resolving DOI), **Ramsar RSIS** (site name, area, date only), and **the Government of Telangana's state profile**.

**Decisions taken while writing:**
- **The facts grid** of a state is `Kind | Capital | Population | Area`, of a capital `State | Population | Area | Rank in
  state`, figures to three digits on Russia's rule. A capital's population and area are its census city line (the
  municipal corporation, or for Hyderabad the census entry ‘(a) Hyderabad’), never the urban agglomeration, which the
  prose may give as a separate figure.
- **Andhra Pradesh's figures are derived** (undivided AP in A-01 less Telangana's own published figures) and the card's
  `notes` says so; **Telangana's are the state government's** (35,003,674; 112,077 km²), never the map's.
- **Map cards carry no `why`** (`checkWhy` exempts them). The first batch’s glossary entries use the cards’ own sources.

- **The two Chandigarh capitals** (`gin-516` Punjab, `gin-518` Haryana) ask *"The dot marks ___, capital of the shaded
  state though it lies in a union territory beside it."* and say so again in the background; the two backgrounds are
  written separately from the same open sources (Mihkelson et al. 2024 on the master plan, the Constitution on the 1966
  act), and the glossary term `Chandigarh` is shared with the union territory's own card, `gin-031`.
- **Dispur** (`gin-515`) is a ward of Guwahati, not a census town: its grid gives Guwahati's figures under labelled rows
  and the ward's own size from the ward table of Basumatary and Anand (2018).
- **The sentences that failed review, and why** (recorded so a later batch does not repeat them): a claim inferred rather
  than read (a "Telugu-speaking" region, "hill districts", "snows" feeding a river, a "pesticide factory") was cut every
  time it appeared; a date already on the date line was taken out of the prose; and every IGI page was re-searched
  before commit.

Gandhinagar and Amaravati were deferred in November for lack of sources. Both were completed in December.

---

# The list

## The states and union territories — `geo-india-states`

All 36 cards are complete. Card numbers follow the 2011 census population ranking.

  gin-001  Uttar Pradesh
  gin-002  Maharashtra
  gin-003  Bihar
  gin-004  West Bengal
  gin-005  Madhya Pradesh
  gin-006  Tamil Nadu
  gin-007  Rajasthan
  gin-008  Karnataka
  gin-009  Gujarat
  gin-010  Andhra Pradesh
  gin-011  Odisha
  gin-012  Telangana
  gin-013  Kerala
  gin-014  Jharkhand
  gin-015  Assam
  gin-016  Punjab
  gin-017  Chhattisgarh
  gin-018  Haryana
  gin-019  Delhi
  gin-020  Jammu and Kashmir
  gin-021  Uttarakhand
  gin-022  Himachal Pradesh
  gin-023  Tripura
  gin-024  Meghalaya
  gin-025  Manipur
  gin-026  Nagaland
  gin-027  Goa
  gin-028  Arunachal Pradesh
  gin-029  Puducherry
  gin-030  Mizoram
  gin-031  Chandigarh
  gin-032  Sikkim
  gin-033  Dadra and Nagar Haveli and Daman and Diu
  gin-034  Andaman and Nicobar Islands
  gin-035  Ladakh
  gin-036  Lakshadweep

## The capitals — `geo-india-capitals`

All 34 cards are complete. Each is numbered 500 above its unit. The plan leaves `gin-519` (Delhi) and
`gin-531` (Chandigarh) unused.

  gin-501  Lucknow  [Uttar Pradesh]
  gin-502  Mumbai  [Maharashtra]
  gin-503  Patna  [Bihar]
  gin-504  Kolkata  [West Bengal]
  gin-505  Bhopal  [Madhya Pradesh]
  gin-506  Chennai  [Tamil Nadu]
  gin-507  Jaipur  [Rajasthan]
  gin-508  Bengaluru  [Karnataka]
  gin-509  Gandhinagar  [Gujarat]
  gin-510  Amaravati  [Andhra Pradesh]
  gin-511  Bhubaneswar  [Odisha]
  gin-512  Hyderabad  [Telangana]
  gin-513  Thiruvananthapuram  [Kerala]
  gin-514  Ranchi  [Jharkhand]
  gin-515  Dispur  [Assam]
  gin-516  Chandigarh  [Punjab]
  gin-517  Raipur  [Chhattisgarh]
  gin-518  Chandigarh  [Haryana]
  gin-520  Srinagar  [Jammu and Kashmir]
  gin-521  Dehradun  [Uttarakhand]
  gin-522  Shimla  [Himachal Pradesh]
  gin-523  Agartala  [Tripura]
  gin-524  Shillong  [Meghalaya]
  gin-525  Imphal  [Manipur]
  gin-526  Kohima  [Nagaland]
  gin-527  Panaji  [Goa]
  gin-528  Itanagar  [Arunachal Pradesh]
  gin-529  Puducherry  [Puducherry]
  gin-530  Aizawl  [Mizoram]
  gin-532  Gangtok  [Sikkim]
  gin-533  Daman  [Dadra and Nagar Haveli and Daman and Diu]
  gin-534  Sri Vijaya Puram  [Andaman and Nicobar Islands]
  gin-535  Leh  [Ladakh]
  gin-536  Kavaratti  [Lakshadweep]

## Other great cities — `geo-india-cities`

All 40 locator map questions are complete, in the order of the 2011 census list used for the plan.

  gin-701  Ahmedabad  [Gujarat]
  gin-702  Surat  [Gujarat]
  gin-703  Pune  [Maharashtra]
  gin-704  Kanpur  [Uttar Pradesh]
  gin-705  Nagpur  [Maharashtra]
  gin-706  Indore  [Madhya Pradesh]
  gin-707  Visakhapatnam  [Andhra Pradesh]
  gin-708  Vadodara  [Gujarat]
  gin-709  Ludhiana  [Punjab]
  gin-710  Agra  [Uttar Pradesh]
  gin-711  Nashik  [Maharashtra]
  gin-712  Meerut  [Uttar Pradesh]
  gin-713  Rajkot  [Gujarat]
  gin-714  Varanasi  [Uttar Pradesh]
  gin-715  Chhatrapati Sambhajinagar  [Maharashtra]
  gin-716  Dhanbad  [Jharkhand]
  gin-717  Amritsar  [Punjab]
  gin-718  Prayagraj  [Uttar Pradesh]
  gin-719  Jabalpur  [Madhya Pradesh]
  gin-720  Gwalior  [Madhya Pradesh]
  gin-721  Coimbatore  [Tamil Nadu]
  gin-722  Vijayawada  [Andhra Pradesh]
  gin-723  Jodhpur  [Rajasthan]
  gin-724  Madurai  [Tamil Nadu]
  gin-725  Kota  [Rajasthan]
  gin-726  Solapur  [Maharashtra]
  gin-727  Hubli–Dharwad  [Karnataka]
  gin-728  Bareilly  [Uttar Pradesh]
  gin-729  Mysore  [Karnataka]
  gin-730  Moradabad  [Uttar Pradesh]
  gin-731  Aligarh  [Uttar Pradesh]
  gin-732  Jalandhar  [Punjab]
  gin-733  Tiruchirappalli  [Tamil Nadu]
  gin-734  Salem  [Tamil Nadu]
  gin-735  Saharanpur  [Uttar Pradesh]
  gin-736  Gorakhpur  [Uttar Pradesh]
  gin-737  Guntur  [Andhra Pradesh]
  gin-738  Amravati  [Maharashtra]
  gin-739  Bikaner  [Rajasthan]
  gin-740  Jamshedpur  [Jharkhand]

## Rivers, lakes and seas — `geo-india-water`

All 40 map questions are complete, with 22 river traces and 18 points.

  gin-801  Ganges
  gin-802  Brahmaputra
  gin-803  Indus
  gin-804  Yamuna
  gin-805  Bay of Bengal
  gin-806  Arabian Sea
  gin-807  Godavari
  gin-808  Narmada
  gin-809  Krishna River
  gin-810  Kaveri
  gin-811  Sundarbans
  gin-812  Sutlej
  gin-813  Mahanadi
  gin-814  Chambal
  gin-815  Tapti
  gin-816  Dal Lake
  gin-817  Chilika Lake
  gin-818  Hooghly River
  gin-819  Palk Strait
  gin-820  Gulf of Mannar
  gin-821  Jhelum
  gin-822  Chenab
  gin-823  Beas
  gin-824  Ravi
  gin-825  Kosi
  gin-826  Son River
  gin-827  Ghaghara
  gin-828  Gandak
  gin-829  Teesta
  gin-830  Tungabhadra
  gin-831  Loktak Lake
  gin-832  Vembanad
  gin-833  Gulf of Khambhat
  gin-834  Gulf of Kutch
  gin-835  Andaman Sea
  gin-836  Wular Lake
  gin-837  Pulicat Lake
  gin-838  Sambhar Salt Lake
  gin-839  Gobind Sagar
  gin-840  Jog Falls

## Mountains, deserts and caves — `geo-india-mountains`

Forty cards: ranges, peaks, plateaus, a plain, a desert, a salt marsh, volcanoes, caves, a crater and valleys.

  gin-901  Himalayas
  gin-902  Thar Desert
  gin-903  Western Ghats
  gin-904  Deccan Plateau
  gin-905  Kangchenjunga
  gin-906  Eastern Ghats
  gin-907  Indo-Gangetic Plain
  gin-908  Nilgiri Mountains
  gin-909  Aravalli Range
  gin-910  Nanda Devi
  gin-911  Vindhya Range
  gin-912  Satpura Range
  gin-913  Rann of Kutch
  gin-914  Chota Nagpur Plateau
  gin-915  Shillong Plateau
  gin-916  Anamudi
  gin-917  Sivalik Hills
  gin-918  Pir Panjal Range
  gin-919  Zanskar Range
  gin-920  Malwa Plateau
  gin-921  Valley of Flowers
  gin-922  Barren Island
  gin-923  Kamet
  gin-924  Ladakh Range
  gin-925  Dhauladhar
  gin-926  Cardamom Hills
  gin-927  Doddabetta
  gin-928  Guru Shikhar
  gin-929  Lonar crater
  gin-930  Belum Caves
  gin-931  Borra Caves
  gin-932  Bhimbetka rock shelters
  gin-933  Krem Liat Prah
  gin-934  Patkai
  gin-935  Saramati
  gin-936  Kudremukh
  gin-937  Saddle Peak
  gin-938  Narcondam
  gin-939  Spiti Valley
  gin-940  Khasi Hills
