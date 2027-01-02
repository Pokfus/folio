# Atlas v2 border audit — is every polity's seat inside its faces? (2026-10-16; the Roman Kingdom corrected 2026-10-18, §7; two Roman borders from AWMC and the island rule, 2026-12-06, §8–§9; Samosata, 2026-12-10, §8.1; the audit of 200 CE, §8.2)

Owner feedback: *the earliest borders of the Roman Kingdom do not include Rome.* This page answers it (§1), audits every
card-linked polity the same way (§2), says what the build itself got wrong and what was fixed in the pipeline (§3), lists the
faults that are the SOURCE's and need the owner's decision (§4), and describes the rule that now holds the line (§5).

Tools: `.claude/atlas-build/lib/seats.js` (the seats and the test), `audit-seats.js` (the audit and its cause classes; needs
Cliopatria), `seats-known.json` (the list `check-history.js` reads). Re-run the audit after any rebuild of `history.bin`:

    node .claude/atlas-build/audit-seats.js --write-known --write-doc

## 1. The Roman Kingdom: Cliopatria's own geometry first, then the build made it worse

**The source.** Cliopatria v0.2.0 has one polygon for the Roman Kingdom, `Name = "Roman Kingdom"`, Wikidata Q201038, rows 750–701,
700–501 and 500–481 BCE, all the **same five-vertex polygon, 859 km²**: (12.131, 41.911) (12.448, 41.782) (12.452, 42.106)
(11.973, 42.106) (12.131, 41.976). Its east edge runs along 12.45° E; Wikidata's Rome (12.4828, 41.8931, the point `state-capitals`
carries for card `rm-046`) lies **2.77 km east of that edge — outside the source polygon**. The raw Etruscans polygon of 750 BCE
(a 34-vertex ring that shares the Kingdom's corner at 12.452, 42.106) **contains Rome** (inside, 6.3 km from its own edge). So in
the source the city is not the Kingdom's and, for the first century, is the Etruscans'.

**The build.** The committed `history.bin` made it worse, by two rules of `build-history.js`:

| | Rome's distance from the Roman Kingdom's face | |
|---|---|---|
| Cliopatria's raw polygon (any year 750–481 BCE) | **2.77 km outside** | the source fault |
| committed `history.bin`, 750–551 BCE (face 52) | **6.86 km** | D1 coast snap |
| committed `history.bin`, 550–481 BCE (faces 92, 105) | **6.48 km** | D1 coast snap |
| rebuilt, 750–551 BCE | 6.86 km | overlap with the Etruscans (below) |
| rebuilt, 550–481 BCE | **2.76 km** | = the source |

*D1 (vertex → OSM coast, up to 15 km) took two corners of a polygon 29 km across by 12.4 km (the south-east corner, 12.448/41.782 →
12.350/41.698) and 8.8 km (the north-west one) onto the coast.* The east edge, which stood at 12.45° E, became a diagonal from (12.452,
42.106) to (12.350, 41.698); at Rome's latitude it is 4.1 km farther west. The 750–551 BCE step keeps 6.86 km after the fix because a
second thing happens to it: the Kingdom's east wedge lies inside Cliopatria's Etruscan polygon too, the overlap is under the 120 km²
`SLIVER_KM2`, and the sliver rule gives an overlap that small to the neighbour with the longest shared edge — the Etruscans. That is
by design (an overlap is drawn once) and Cliopatria's overlap is the cause; nothing in the pipeline is wrong there.

**Verdict.** The root cause is **Cliopatria's geometry** (class *source*): even drawn exactly as Cliopatria draws it, Rome is 2.77 km
outside, beyond the 2 km the rule allows. The build added 4.1 km of its own (class *snap*, fixed in §3 for 550–481 BCE). The
**remedy that needs the owner's decision** is in §4 — **decided 2026-10-18: a narrow, documented correction of the row in the build, §7.**
The table above is the state before it; the Kingdom's row in §2's generated table is gone since.

## 2. The audit

**A seat** is where a state sat, by two named sources and nothing else (a seat is never moved to fit a border):

* its **capital in the registry** — the Wikidata P36 statements of `frozen/state-capitals.json`, carried in `history.bin`'s header as
  `cities`, true for their dated range (117 statements over 77 polities); else
* **the card's own place** — the `at` of a map card whose polity-spec link names exactly one series, at each year the card dates
  itself, and only for a polity the registry holds no capital for (142 card-year facts over 37 polities). A locator's `at` is the
  place the card is *about*, so these are advisory evidence of a poorer kind than a capital; they are audited and listed like the
  rest, and the cause column says which source the seat came from.

**The test**, at every step of a polity (the face is constant across a step): the seat lies inside the step's face — or inside a
contested or nested face the polity is a partner of in those years — or within **2 km** of its edge (finest level). Peoples,
cultures, authored extents and fronts are presences, not territories, and have no seat; only `polity` entities that have a card are
audited. **Coverage, stated plainly: 114 of the 157 card-linked polities have a seat and are audited; 43 have none** — they are polities
that appear on the cards only as war sides, with no Wikidata capital statement and no single-polity map card to take a place from
(israel, judah, peloponnesian_league, han_state, wei, zhao, athenian_league, athenian_coalition, aetolian_league, pontus, achaean_league,
illyria, xiongnu, numidia, venice, papal_states, normandy, england, france, genoa, pisa, florence, savoy, milan, usa, italy, italian_africa,
ethiopia, roc, finland, austria_1918, czechoslovakia, estonia_1918, hungary_1918, lithuania_1918, poland_1918, latvia_1918, ussr,
mongolia_pr, ccp, british_raj, south_africa, yugoslavia). I did not invent seats for them; giving them capital statements (Wikidata P36,
CC0, through `state-capitals-spec.json`) is the way to bring them under the rule.


**The causes**, decided against the raw Cliopatria row of the series (its polygon before any conflation):

| class | meaning |
|---|---|
| **source** | the raw row itself leaves the seat more than 2 km outside (Cliopatria's geometry or dating). Not drawn by hand, not bent here: listed in §4. |
| **clip** | the raw row holds the seat but the seat is on the sea side of the present OSM coast, so a land-only face cannot. |
| **snap** | the raw row holds the seat, the seat is on land, and the built face does not: a D1/D2/D3 snap carried the edge across it, or collapsed the ring. |
| **other** | none of those: here, a seat *statement* read outside its own dates (one argued override in `audit-seats.js`). |

`build adds` in the table is how many km farther the built edge is than the raw one: a source fault that the build also aggravated.

<!-- generated:begin (audit-seats.js --write-doc; do not edit by hand) -->

**725 seats** (129 capital statements, 596 card-place years) over the card-linked polities; **135 (polity, seat, step) rows fail**, which is **54 entries over 46 polities** once steps are merged into year intervals.

| cause | entries | rows |
|---|---|---|
| source | 53 | 131 |
| clip | 0 | 0 |
| snap | 0 | 0 |
| other | 1 | 4 |

| polity | seat (source, card) | years | built km from the face | raw km from the row | cause | note |
|---|---|---|---|---|---|---|
| abbasid | Baghdad (capital, wh-469) | 947 CE–969 CE | 186.1 | 186.1 | source | the raw row leaves it 186.1 km outside |
| ahmadnagar | Aurangabad (card, in-378) | 1600 CE | 3.8 | 3.9 | source | the raw row leaves it 3.9 km outside; the point lies in mughal |
| aztec | Tenochtitlan (capital, wh-605) | 1429 CE–1439 CE | 6.4 | 6.4 | source | the raw row leaves it 6.4 km outside |
| baekje | Wiryeseong (capital, jp-054) | 476 CE–660 CE | 63.4 | 63.5 | source | the raw row leaves it 63.5 km outside; the point lies in goguryeo_kingdom, silla_kingdom |
| byzantium | Constantinople (capital, wh-436) | 674 CE–681 CE, 1206 CE–1226 CE | 2.6–435.7 | 6.2 | source | the raw row leaves it 6.2 km outside; the point lies in latin_empire; **the build adds 7.1 km** |
| champa | Nanjing (card, cnh-506) | 1380 CE, 1390 CE, 1393 CE | 2040.8 | 2033.3 | source | the raw row leaves it 2033.3 km outside; the point lies in ming; **the build adds 7.5 km** |
| chola | Puhar (capital, wh-547) | 850 CE–897 CE, 1241 CE–1259 CE | 15.2–291.7 | 2.8 | source | the raw row leaves it 79.7 km outside; **the build adds 12.4 km** |
| fatimid | Cairo (capital, wh-478) | 1169 CE–1171 CE | 856.5 | 857.6 | source | the raw row leaves it 857.6 km outside; the point lies in zengid_dynasty |
| georgia | Kutaisi (capital, wh-454) | 1085 CE–1098 CE | 27.2 | 27.1 | source | the raw row leaves it 27.1 km outside; the point lies in seljuk |
| georgia | Tbilisi (capital, wh-454) | 1122 CE–1125 CE, 1236 CE–1240 CE, 1395 CE–1414 CE | 4.0–58.4 | 4.0 | source | the raw row leaves it 4.0 km outside; the point lies in seljuk, mongol, timurid_empire |
| golden_horde | Golden Horde (card, wh-598) | 1341 CE | 5.1 | 5.1 | source | the raw row leaves it 5.1 km outside; the point lies in genoa |
| han | Chang'an (capital, cnh-213) | 6 CE–9 CE | 763.8 | 763.8 | source | the raw row leaves it 763.8 km outside; the point lies in xin |
| inca | Cusco (capital, wh-612) | 1440 CE–1449 CE, 1540 CE–1571 CE | 7.2–121.8 | 7.2 | source | the raw row leaves it 7.2 km outside; the point lies in spanish_empire |
| indo_greeks | Alexandria on the Caucasus (capital, gr-784) | 111 BCE–79 BCE, 51 BCE–13 CE | 166.0–443.4 | 166.0 | source | the raw row leaves it 166.0 km outside |
| japan_transition | Battle of Sekigahara (card, jp-406) | 1600 CE | 40.3 | 40.3 | source | the raw row leaves it 40.3 km outside; the point lies in japan_west |
| joseon | Beijing (card, cnh-797) | 1645 CE | 675.4 | 671.9 | source | the raw row leaves it 671.9 km outside; the point lies in qing; **the build adds 3.5 km** |
| kanem_bornu | Kanem-Bornu (card, wh-573) | 1075 CE, 1382 CE, 1846 CE | 3.1–312.5 | 3.1 | source | the raw row leaves it 312.5 km outside; the point lies in sokoto |
| liao_dynasty | Kaesong (card, ko-339) | 1097 CE, 1101 CE | 158.5 | 158.3 | source | the raw row leaves it 158.3 km outside; the point lies in goryeo |
| makuria | Old Dongola (capital, wh-585) | 347 CE–1278 CE, 1294 CE–1414 CE | 38.0 | 38.0 | source | the raw row leaves it 38.0 km outside |
| malacca | Malacca (capital, wh-565) | 1459 CE–1511 CE | 108.0 | 102.2 | source | the raw row leaves it 102.2 km outside; **the build adds 5.8 km** |
| mamluk_egypt | Cairo (capital, wh-485) | 1241 CE–1249 CE | 345.9 | 348.7 | source | the raw row leaves it 348.7 km outside |
| moghulistan | Saray-Jük (card, ru-124) | 1399 CE | 1476.1 | 1476.1 | source | the raw row leaves it 1476.1 km outside; the point lies in golden_horde |
| mughal | Agra (capital, wh-699) | 1540 CE | 440.8 | 440.8 | source | the raw row leaves it 440.8 km outside; the point lies in sur_empire |
| mughal | Old Delhi (capital, wh-699) | 1741 CE–1743 CE | 30.0 | 29.9 | source | the raw row leaves it 29.9 km outside; the point lies in afsharid_iran |
| nepal_1800 | Beijing (card, wh-718) | 1796 CE, 1799 CE | 2757.6 | 2757.6 | source | the raw row leaves it 2757.6 km outside; the point lies in qing |
| northern_wei | Pingcheng (capital, cnh-330) | 402 CE–533 CE | 48.7 | 48.7 | source | the raw row leaves it 48.7 km outside |
| ottoman | Constantinople (capital, wh-687) | 1919 CE–1922 CE | 26.6–40.8 | 27.4 | source | the raw row leaves it 27.4 km outside; the point lies in united_kingdom, uk_1920, uk_modern |
| ottoman | Didymoteicho (capital, wh-687) | 1361 CE–1363 CE | 67.6–107.4 | 67.6 | source | the raw row leaves it 111.5 km outside; the point lies in byzantium |
| ottoman | Edirne (capital, wh-687) | 1365 CE–1374 CE | 98.8 | 98.8 | source | the raw row leaves it 98.8 km outside; the point lies in byzantium |
| oyo_empire | Abomey (card, wh-737) | 1724 CE, 1727 CE | 91.0 | 90.9 | source | the raw row leaves it 90.9 km outside |
| pagan | Bagan (capital, wh-558) | 850 CE–859 CE | 6.1 | 6.1 | source | the raw row leaves it 6.1 km outside; the point lies in pyu_city_states |
| portuguese_empire | Lisbon (capital, wh-675) | 1582 CE–1599 CE, 1609 CE–1639 CE | 5529.0–7410.8 | 5526.5 | source | the raw row leaves it 7403.8 km outside; the point lies in spanish_empire; **the build adds 2.5 km** |
| ptolemaic | Alexandria (capital, gr-767) | 171 BCE–166 BCE | 6.3 | 14.0 | source | the raw row leaves it 14.0 km outside; the point lies in seleucid |
| qin | Xianyang (capital, cnh-191) | 751 BCE–352 BCE | 11.8–51.5 | 11.4 | other | the Xianyang row of the Qin-dynasty card (cnh-191) has no start or end qualifier and is read across the whole series (750 BCE on), while the dated Wikidata statement for the Qin state (cnh-155) reads 350–221 BCE: before 350 BCE the registry itself does not say Xianyang was Qin's seat |
| qin | Xianyang (capital, cnh-191) | 351 BCE–317 BCE | 51.5 | 51.5 | source | the raw row leaves it 51.5 km outside |
| qing | Beijing (capital, wh-716) | 1644 CE | 99.5 | 99.5 | source | the raw row leaves it 99.5 km outside; the point lies in ming |
| qing | Mukden (capital, wh-716) | 1625 CE, 1900 CE–1904 CE | 39.0–155.5 | 39.1 | source | the raw row leaves it 39.1 km outside; the point lies in ming, russia_1900 |
| rome | Milan (capital, wh-358) | 402 CE | 18.1 | 17.9 | source | the raw row leaves it 17.9 km outside |
| rome | Rome (capital, rm-091) | 481 BCE–339 BCE, 407 CE–413 CE, 455 CE–457 CE | 2.8–23.6 | 2.8 | source | the raw row leaves it 2.8 km outside; the point lies in vandal_kingdom |
| rus | Kyiv (capital, ru-036) | 1236 CE–1240 CE | 711.8 | 711.1 | source | the raw row leaves it 711.1 km outside |
| safavid | Safavid Empire (card, wh-695) | 1736 CE | 758.4 | 758.4 | source | the raw row leaves it 758.4 km outside; the point lies in afsharid_iran |
| sasanian | Sasanian Empire (card, rm-553) | 224 CE | 347.8 | 347.7 | source | the raw row leaves it 347.7 km outside; the point lies in parthia |
| seleucid | Antioch (capital, gr-769) | 240 BCE–220 BCE | 25.2 | 25.2 | source | the raw row leaves it 25.2 km outside; the point lies in ptolemaic |
| sena_dynasty | Odantapuri (card, in-811) | 1200 CE | 148.4 | 148.4 | source | the raw row leaves it 148.4 km outside |
| song_state | Song (card, cnh-157) | 639 BCE, 547 BCE, 287 BCE | 4.0 | 4.0 | source | the raw row leaves it 4.0 km outside; the point lies in chu |
| spanish_empire | Madrid (capital, wh-674) | 1809 CE–1811 CE | 78.6–83.2 | 78.6 | source | the raw row leaves it 83.2 km outside; the point lies in first_french_empire |
| sui | Chang'an (capital, wh-521) | 623 CE–627 CE | 176.6–392.2 | 176.6 | source | the raw row leaves it 176.6 km outside; the point lies in tang |
| sumer | Sumer (card, wh-172) | 2005 BCE | 109.9 | 110.0 | source | the raw row leaves it 110.0 km outside |
| visigoths | Visigothic Kingdom (card, rm-626) | 589 CE, 711 CE | 63.5–63.8 | 63.5 | source | the raw row leaves it 63.5 km outside; the point lies in franks |
| vladimir_suzdal | Vladimir-Suzdal (card, ru-079) | 1200 CE | 10.3 | 10.3 | source | the raw row leaves it 10.3 km outside; the point lies in rus |
| western_jin | Jin dynasty (card, cnh-293) | 311 CE, 316 CE–317 CE | 125.5 | 125.9 | source | the raw row leaves it 125.9 km outside; the point lies in han_zhao |
| yan | Yan (card, ko-056) | 301 BCE | 46.4 | 46.4 | source | the raw row leaves it 46.4 km outside |
| zhou | Western Zhou (card, wh-251) | 842 BCE, 772 BCE | 45.5 | 45.0 | source | the raw row leaves it 45.0 km outside |
| zhou | Zhou dynasty (card, cnh-111) | 772 BCE–771 BCE | 45.5 | 45.0 | source | the raw row leaves it 45.0 km outside |

<!-- generated:end -->

## 3. What the pipeline got wrong, and the fix

The audit found **one** conflation fault where the raw row holds the seat and the build loses it — and one family behind it:

* **Carthage, 650–631 BCE.** Cliopatria's Carthage row has a second ring, a 7 km square (10.228–10.306 E, 36.868–36.933 N) 1.4 km from
  the seat (Wikidata's Carthage, 10.3129, 36.847). **All four corners were within D1 of the coast (2.9, 8.0, 2.2 and 1.2 km) and
  snapped onto it, so the ring collapsed to a line and the city vanished from the Kingdom of its own name**; the seat sat 4.5 km from
  what was left. (Found by `DEBUG_POINT` on the square's centre: the row's second line is `4v/4coast`.)
* **The family:** D1 reaches 15 km, D2 8 km, which fits a polygon hundreds of km across and ruins one 30 km across. The Roman Kingdom
  lost 4.1 km to it (§1); Chola's Puhar (1241–59 CE) 12.4 km, Byzantium's Constantinople 7.1 km, Malacca 5.8 km, Lisbon 4.2 km — all
  of those were already outside the source, so the audit still files them as *source*, but the build made each worse.

**The fix, in `build-history.js` (`RING_SNAP_FRAC = 0.2`, `SMALL_RING_M = 40000`).** A vertex of a **small ring** — scale (√area) under
40 km, a polygon of under 1,600 km² — may travel to the coast (D1), a present-day border (D3) or a neighbour's line (D2) no farther than
**one fifth of that scale**; a hole takes its parent's scale. A vertex over the cap stays where the source put it; the land clip and the
sea-chord rule treat it as they treat any vertex farther than D1 from the coast. Rings of 40 km and over, the presence layer (peoples,
cultures) and the Second World War fronts are untouched. (Two wider versions were built and measured: a cap on every ring refused
51,000 snaps and a 60 km cutoff changed the same overlaps; neither improved the audit, and the wider one recoloured nothing less.)

| | before | after |
|---|---|---|
| D1 snaps (vertex → coast) | 1,008,668 | 970,274 (**45,388** vertex visits refused by the cap) |
| D2 / D3 snaps | 3,961 / 21,678 | 3,879 / 21,691 (3,005 / 46 refused) |
| `history.bin` | 9,096,400 bytes | 9,125,408 bytes (§3.1) |
| seat failures: entries (rows) | 50 (118) | 50 (121) |
| Carthage 650–631 BCE | 4.5 km, ring gone | holds (1.3 km from the edge) |
| Roman Kingdom 550–481 BCE | 6.48 km | 2.76 km (= the source) |
| Rome, Roman Republic 480–338 BCE | 5.8 km | 2.8 km (= the source) |

**What the cap costs, said plainly.** Two coastal seats were inside 2 km only because the old 15 km snap pulled a coarse polygon onto the
coast: Byzantium's Constantinople in 674–681 CE (now 2.6 km; the raw row is 6.2 km out) and the Golden Horde's card place in 1332/34/41 CE
(now 5.1 km = the raw row). They are *source* faults the old snap had been hiding; they are now listed as such. I judged an honest raw edge
better than a seat rescued by a 12 km move of a corner, but it is a trade, and the cap is one constant if the owner weighs it differently.

**What else it changed, and why a test moved.** The cap also restores Cliopatria's other small city squares the snap had dropped — three
4-vertex squares 7 km across in the Mongol Empire of 1245 (two side by side at 53.0–53.2° E 45.9–46.0° N, one at 29.6° E 45.4° N).
`test-atlas-review.js` counts "pixels in runs beyond the fill's tone" at that view; each square is a pixel or two of border ink at 6 km/px
(15 pixels in all), so its ceiling went from 8 to 24 with the reason written beside it. A fold is hundreds of pixels long.

### 3.1 Size, entities, colours and files

`history.bin` is **9,096,400 → 9,125,408 bytes** (+29,008, +0.32 %). The entity table gains three contested overlap entities
(233 → 236: Pergamon with Rome 164–127 BCE, Byzantium with the Ottomans and Venice 1463–67, Italy with Japan and the Republic of China
1930–31) and the steps go 3,159 → 3,181: a small polygon that keeps its corners overlaps its neighbours, and three overlaps now clear the
120 km² sliver bar. **Consequence a reader can see: the Atlas gives each polity a colour slot from its index in the entity table
(`assignSlots`, `atlas.js`), and the contested entities are interleaved in that table, so 182 of 233 indices shifted and most polities
changed hue** (the Mongol Empire of 1245 went from teal to olive, the USSR of 1942 from a hue that left Moscow green under the front tint to one
that left it grey). The map is as correct as before — a polity's colour has no meaning — but `test-atlas-render.js` pinned that Moscow
pixel's hue and now judges the front tint against the same ground with the front off. Any rebuild that adds or removes a contested entity does this;
making the slot independent of the table order would stop it for good and is not done here.
Everything derived was regenerated with the repo's scripts (`build-war-slice.js`, `build-wars.js` (unchanged), `build-polity-index.js`
(unchanged), the `file://` twins); the land, water and relief files are byte-identical.

## 4. Source faults that need the owner's decision

I drew nothing by hand. Every *source* row above is Cliopatria's: its row leaves a Wikidata capital (or a card's own place) more than 2 km
outside, or gives the seat to another polity's overlapping row. Two kinds, with the smallest sourced remedy for each:

1. **The Roman Kingdom (the owner's report; 270 years).** Cliopatria v0.2.0 has no other polygon for it. Options, smallest first:
   * **(a) upstream correction.** Report the five-vertex polygon and Rome's coordinates to Cliopatria
     (github.com/Seshat-Global-History-Databank/cliopatria; CC BY 4.0, which also allows adapting the row with attribution). I could
     not check whether an issue already exists: that repository is outside this session's scope.
   * **(b) a dated override from a licence-checked source.** OpenHistoricalMap has a relation for it — **`relation/2849407`, "Regnum
     Romanum", Wikidata Q201038, 630–509 BCE, CC0** (OHM's data licence; the repo already pins another OHM relation as `ohm-lacedaemon`).
     Its outline (bbox 12.18–12.54 E, 41.69–41.91 N) **contains Rome, 1.9 km inside its edge**. But OHM's own relation carries
     `fixme:s = needs source for boundary lines`, so it would replace one unsourced outline with another; it starts in 630 BCE, not
     Cliopatria's 750; and the Etruscan row would still overlap it. I would not adopt it without a citation for the outline.
   * **(c) change nothing and state the limit** on the page (the two Roman Kingdom cards `rm-046` and `wh-339` would then have a map whose
     city lies 2.8 km outside the kingdom's outline).

   Recommendation: **(a) now, (c) meanwhile**; take (b) only if the owner accepts an unsourced-outline relation with its `fixme` shown.
   **Decision (2026-10-18): (a), in a narrow form — the row is corrected in the build by a dated, verified geometry fix labelled as Folio's
   adaptation of CC BY data, and the upstream issue is written (§7.1). §7 has the fix, its evidence and its numbers.** The other 48 entries
   below are untouched by it.
2. **The other 48 source entries** (table above). They fall into two groups: a seat that lies in *another polity's* row where Cliopatria
   overlaps or hands over territory (Tbilisi under the Seljuks, Didymoteicho and Edirne under Byzantium, Lisbon during the Iberian Union,
   Beijing in 1644 under the Ming …: 20 entries), and a seat that no polity's row holds (29 entries; 2.6 km (Byzantium, 674–81) to 856 km
   (Cairo, Fatimids, 1169–71)). In some of them the disagreement may be the capital statement's dates against Cliopatria's span for the polity rather than a border drawn
   wrongly (the Qin dynasty's Xianyang before 350 BCE is the one I could argue from the registry's own data, and is classed *other*); I
   have not judged the rest one by one, and say so. Smallest remedy: an upstream issue per polity with the row, the year and the seat; where a polity's Wikidata statement is the doubtful
   half, correct `state-capitals-spec.json`'s `drop`/`label` or the card, not the border. None of these is mine to settle without the
   owner, and moving a seat to fit a border is exactly what the brief forbids.

## 5. The rule that holds the line

`check-history.js` now has a **seats** rule: every card-linked polity's seat is inside its faces or within 2 km of their edge at every step,
except the (polity, seat, years) listed in `seats-known.json` with their cause. It fails on a seat/year that is not listed (a regression)
and on a listed entry that no longer fails (stale — remove it with `audit-seats.js --write-known`). It needs no raw source in CI; the
cause is decided when the list is written, by `audit-seats.js`, which does.

The older capital check (`KNOWN_CAPITAL_FAULTS`) reads a capital's first, middle and last year; this one reads every step and every
polity, and adds the card's own place.

## 6. Limits

* A seat is a point; a capital that moved within a year is read at the statement's own dates.
* The card's own place is the card's subject, not always a seat (a locator `at` for a polity with no capital); the table says which.
* The audit tests the polity's face, not its border to the sea: a seat in a lagoon or on a one-vertex island is judged by the face the
  build draws, which is land only.
* Cliopatria's span of a series and a capital statement's dates are independent; where they disagree the failure is the *source* class by
  the audit's definition, not necessarily Cliopatria's fault (§4).

## 7. The correction of 2026-10-18: the Roman Kingdom's polygon, adapted

> **Superseded 2027-01-01 by §7.2**: the notched ring below is no longer drawn. The mechanism (`from`, `check`, `over`) stands.

**The decision.** The owner took option (a) of §4 in a narrow form: Cliopatria's row is corrected in the build, for the Roman Kingdom
ONLY, by a dated, documented geometry fix that the build verifies on every run — and the upstream issue is written (below) rather than
the row left as it was. Nothing else of §4 is touched: the other 48 *source* entries stand in `seats-known.json` as before, and no seat
was moved to fit a border.

**The override.** `.claude/atlas-build/geometry-fixes.json` (read by `build-history.js` in `prepareRow`, where the row is read, exactly
where `polity-qids.json`'s QID fixes are applied) replaces the polygon of every Cliopatria row named `Roman Kingdom` (750–701, 700–501 and
500–481 BCE, the same five-vertex ring) with the same ring **opened east around Rome by a notch 5.8 km wide and 6.0 km tall**: the east
edge, which ran along 12.45° E, now runs (12.4482, 41.7816) → (12.4491, 41.866) → (12.519, 41.866) → (12.519, 41.92) → (12.4497, 41.92) →
(12.4517, 42.1063). Every source vertex is kept; four are added; the three new sides are each 3.0 km from Rome's point. It is the
smallest edit that meets the brief (the seat at least 2 km inside at every step, the area within 15 % of the source's): moving the whole
east edge past the city adds 24 % of area, moving the south-east corner alone 15–19 % for 2–3 km inside.

| | the source's ring | the corrected ring |
|---|---|---|
| vertices | 5 | 9 |
| area (planar, at the ring's mean latitude) | 857.7 km² | 892.6 km² (**+4.1 %**) |
| Rome (12.4828, 41.8931) | 2.77 km **outside** | 2.99 km **inside** (east, north and south sides 3.0 km) |

**Where the build enforces it.** The fix carries the source's ring as `from`: if a later Cliopatria version changes the row, the
ring no longer matches and the build stops (a stale fix is a silent fault, as a stale QID fix is). Before the corrected ring is used the
build checks it — the point `check.point` at least `minInsideM` (2 km) inside and the area within `maxAreaChange` (15 %) of the source's —
and fails otherwise; a fix that matches no row fails the build too. `out/history-report.json` `geometryFixes` records the rows it
touched, the areas, the inside distance and how often it prevailed (next paragraph).

**The 750–551 BCE step, handled explicitly.** Cliopatria's Etruscans ring of those years contains Rome (§1), so the corrected polygon
overlaps it around the city. Before the fix the overlap — the Kingdom's east wedge, 91.6 km² on the raw rings — was under `SLIVER_KM2`
(120 km²) and the sliver rule gave it to the claimant with the longest shared edge, the Etruscans (and the D2 snap had laid the
Kingdom's east edge on the Etruscan line, so nothing of the wedge was left to argue about). With the notch the raw overlap is 126.2 km²,
over the sliver bar, which would have made Rome's surroundings a *contested* face of the two. The fix's `over: ["etruscans"]` settles
it in the labelling, before the sliver and the contested rules: **a piece claimed by the Kingdom's corrected row and by the Etruscan row
is the Kingdom's** (as built, one piece of 140 km² in each epoch: the whole overlap, between the Etruscan line and the Kingdom's east boundary). And a corrected ring's own vertices are exempt from the D2 neighbour snap (D1 and D3 apply as to any
ring): the first build of the fix let D2 carry the notch's south-west corner 4.1 km west onto the Etruscan line, which tilted the notch's
south side (Rome 2.75 km inside instead of 2.99) and left a spike of the wedge below it; the correction is the authority where the two
rows meet, and `over` decides the overlap. The land that changes hands is land Cliopatria itself draws as the
Kingdom's, plus the notch; the Etruscan row is the one whose overlap the correction exists to undo. The rule is the fix's own, not a
general one: no other pair of rows is affected (7 pieces over the whole build, one in each of the seven epochs of 750–551 BCE, every one the Kingdom's against the Etruscans, 978 km² in all; and 118 D2 snaps of the corrected ring's own vertices refused, none elsewhere — `out/history-report.json` `geometryFixes`).

**Built, measured** (`history.bin` after `build-history.js --no-cache --install`; the face at the finest level, `lib/seats.js`'s test;
the faces' areas are larger than the ring's because the coast run and the D2 snaps are the face's, not the source's):

| step | before: Rome from the face | before: face km² | after: Rome from the face | after: face km² | Rome held by |
|---|---|---|---|---|---|
| 750–551 BCE (face 52) | 6.86 km **outside** | 886.9 | **2.99 km inside** | 1026.7 | the Roman Kingdom alone (was the Etruscans) |
| 550–501 BCE (face 92) | 2.76 km outside | 991.9 | **2.99 km inside** | 1026.6 | the Roman Kingdom alone (was nobody: unmapped land) |
| 500–481 BCE (face 105) | 2.76 km outside | 991.8 | **2.99 km inside** | 1026.5 | the Roman Kingdom alone (was nobody) |

The face is now the same shape at every step (the three areas differ by a coast vertex or two), and Rome's 2.99 km is the ring's own:
no snap moves the notch.

`check-history.js`'s **seats** rule passes for the Roman Kingdom with no listed exception: its entry is gone from `seats-known.json`
(`audit-seats.js --write-known`: 49 entries over 38 polities, 48 *source* and 1 *other*, against 50 over 39 before; nothing else in the list moved), and the three `Rome … in pol:roman_kingdom` lines of `KNOWN_CAPITAL_FAULTS` are
removed. The Roman Republic's Rome of 480–338 BCE (`pol:rome`, 2.8 km, the source's own row) is a different series and is NOT corrected
here: it stays listed as *source*, for the owner.

**The licence, said where it counts.** Cliopatria is CC BY 4.0, which permits adaptation with attribution. The adaptation is named in three
places that cannot drift apart: the fix file itself (`what`, `why`, `evidence`, `licence`); `history.bin`'s header, whose Cliopatria
source entry carries `adaptations: [{ series, date, what, doc }]` (and the war slice, its twin, `polity-index.js` copy the same header);
and the **Sources and credits** page, which `build-credits.js` generates from the files' headers alone — it merges the adaptations per
source variant and the page prints them under the attribution as "Adapted by Folio (the licence allows it, with this attribution): …".

**What this is not.** It is not a claim about where the Kingdom's border ran in 600 BCE: a rectangle 3 km from a modern coordinate is a
correction to a drawing, made so that the city a kingdom is named after is inside it. The honest fix is upstream, and §7.1 is the issue
for it. It is also not applied to the Etruscan row (whose ring still contains Rome; only the overlap with the Kingdom is decided), nor to
any of the 48 other *source* entries of §2, which wait for the owner as §4 says.

### 7.1 The upstream issue (written, not posted)

> **Title:** Roman Kingdom (Q201038), 750–481 BCE: the polygon leaves Rome 2.8 km outside it, inside the Etruscans polygon
>
> **Version:** cliopatria v0.2.0 (`cliopatria.geojson.zip`, sha256 d01ae3a2…), rows `Name = "Roman Kingdom"`, Wikidata Q201038, FromYear/ToYear
> −750/−701, −700/−501 and −500/−481.
>
> **What I see.** All three rows carry the same five-vertex polygon, about 859 km²: (12.1305, 41.9114) (12.4482, 41.7816) (12.4517, 42.1063)
> (11.9725, 42.1063) (12.1311, 41.9764). Its east edge runs along 12.45° E. Rome — Wikidata Q220, P625 12.4828 E 41.8931 N; the capital the
> item Q201038 itself names (P36) — lies 2.77 km east of that edge, outside the polygon. The `Etruscans` rows of −750/−651, −650/−601 and
> −600/−551 contain Rome's coordinate (6.3 km inside their own edge); the Etruscans ring shares the Kingdom's north-east corner (12.4517, 42.1063).
> So, as drawn, the city is not in the kingdom named after it and, for 750–551 BCE, is Etruscan.
>
> **How I checked.** Point-in-polygon and point-to-edge distance on the raw rings in the GeoJSON (planar at the ring's latitude), independently
> of any rendering; the figures above are from the raw rows.
>
> **What I would suggest.** Move the east edge (or add vertices) so that the polygon contains Rome's site with some margin — the city on the
> left bank of the Tiber, the hills, and the river's mouth at Ostia if the row means to include it — and, if the Etruscan rows are meant to
> stop at the Tiber in these years, trim their south-west tip to the river so the two do not overlap at the city. I have no source of my own
> for where the Kingdom's border ran, and do not propose one; I am reporting that the polygon excludes its own capital.
>
> **What I did meanwhile.** Folio (folio.study), which draws Cliopatria's borders, opens the east edge around Rome by a 5.8 × 6.0 km notch
> (+4 % of area) and treats that overlap as the Kingdom's, labelled as Folio's adaptation of your CC BY 4.0 data on its credits page. I will
> drop the adaptation when a corrected row ships.

### 7.2 The outline redrawn (2027-01-01): two sourced stages in place of the notched block

**Why.** The owner, on card `hs-016`: the Kingdom's borders "look very unnatural and can't possibly be accurate". They were right. §7 kept
Cliopatria's pentagon and cut a rectangle round Rome; the block is mostly Veii's land north of the Tiber. The §7 fix is **replaced** by two
ring fixes carrying `years` (a ring fix may now do so; the build refuses a step that straddles them). `polity-spec.json` splits the
700–501 BCE row at 600 with `exceptYears` + `rowsAt`.

| fix | years | what it draws | ring | published figure |
|---|---|---|---|---|
| `roman-kingdom-early` | 750–601 BCE | the *ager Romanus antiquus*: the belt five to six Roman miles out, after Colonna 1991, read off Fulminante's fig. 1 | 187.8 km² | 188.2 km² (Fulminante p. 9) |
| `roman-kingdom-late` | 600–481 BCE | sea to Alban Hills: Rio Galeria, Aniene to Collatia, west of Gabii and Tusculum, round the Alban lake, the Solfarata stream, the coast | 864.6 km² | 822 km² in 510 BCE (Beloch, in Oakley 1993 p. 12) |

**Built** (`history.bin`, the faces): 188 km² in 750–601 BCE and 872 km² in 600–481 BCE, so `hs-016` asks for 600 BCE.

Fig. 1 is not isotropic: 22.2 px/km across and 18.3 px/km down at 330 dpi, fixed on Gabii, Lavinium and Ardea. Streams are
OpenStreetMap's (Overpass, 2027-01-01), simplified to 120 m (the Aniene to 300 m in the later ring).

**What is sourced and what is not.** The early line is a published reconstruction, but its date is disputed: Alföldi and Scheid put the belt
in the 5th century BCE. The later line is an **estimate**: its area is Beloch's within about 5 %, and the places inside or on it are Livy's conquests
(1.29, 1.33, 1.38), but the course between them is Folio's inference along streams and high ground. The step at 600 BCE stands for
conquests tradition spreads over several reigns. The Republic's rows of 480–338 BCE (`rome`) are still Cliopatria's block and are NOT
corrected here.

## 8. The corrections of 2026-12-06: two areas added to Rome from a second open source

**The decision.** The year audit of 100 CE (`docs/atlas-year-audits/100.md`) left four Roman borders unverified or wrong, and the owner
answered: fetch the second source, and "override Cliopatria's own border faults to fix them for our website". Only where an open source
gives the line: nothing here is drawn by hand.

**The source.** The Ancient World Mapping Center's geodata (`AWMC/geodata` at commit 7ecf8bc; ODbL 1.0 — `LICENSE.txt` and the README's
"License" section were read at that commit and are quoted in `sources.json` under `licenceRead`). Two files are pinned,
`awmc-roman-extent-117` and `awmc-roman-extent-200`: the EXTENT of the Empire in 117 and in 200 CE, 112 unnamed polygons each. **They
hold no province**: the catalogue's "Roman provinces 117/200 CE" was wrong, the 200 CE "provinces" file is unnamed linework, and there
is no province file for 117. So AWMC can say "this land was Roman in 117 and in 200"; it cannot say where Arabia or Commagene ended.

**The mechanism: an `add` fix.** `geometry-fixes.json` could only replace one row's ring (§7). An `add` fix appends a ring to every
Cliopatria row of a series whose years lie inside the fix's `years`. Three rules keep it honest:

- *The ring is derived.* `derive-awmc-fixes.js` intersects the two AWMC extents with one another and with the fix's `derive.box` and
  keeps the largest piece, so every vertex is AWMC's or a point where an AWMC edge meets the box, and the land is land BOTH files call
  Roman. The box's straight sides are chosen to fall inside Cliopatria's own Roman polygon, so the only new border is AWMC's.
- *A stale fix stops the build.* The fix carries `pins` (the sha256 of each AWMC file; the build compares them with `sources.json`) and
  `rows` (the sha256 of each Cliopatria row's geometry it was derived against). `derive-awmc-fixes.js --check` recomputes the ring.
- *The row is not redrawn.* The ring is appended as one more part, not unioned: the Empire's own parts overlap one another (by
  19,600 km² in the row of 91–105) and a boolean union would redraw the whole row by the even-odd rule. The build holds a point by the
  non-zero rule and counts a ring against only when its first vertex lies inside another ring of the row, so the ring is rotated to
  start at its vertex farthest outside the source's parts; the arcs it shares with them have the Empire on both sides and are dropped.
  Unlike a ring fix, the row keeps the D2 snap everywhere.

The years are 91–206: the Cliopatria rows that hold the years 100 to 200 (ten rows, 91/105 to 197/206). The two AWMC files bracket
117–200; the row of 91/105 is included because it holds the audit's year and nothing is recorded as moving either frontier between 100
and 117. Rows before 91 and after 206 are as the source draws them — the correction pops in and out at those years, which is the cost
of claiming no more than the evidence.

| fix | what is added | ring | grows the row by | check | over |
|---|---|---|---|---|---|
| `rome-rhine-mouth` (A1d) | the coast from Katwijk north to about 52.55° N and the land south of AWMC's line from there to the Waal | 50 vertices, 5,914 km² | 3,362 km² (3,191 in 114–126) | Utrecht 24.8 km inside | — |
| `rome-dodekaschoinos` (A1b) | the Nile valley south of Syene to Hiera Sykaminos (about 23.0° N), AWMC's generalised wedge | 12 vertices, 18,086 km² | 12,085 km² | Talmis 55.6 km inside | `kush` |

**Built, measured** (the faces of the committed `history.bin`, point in face at the finest level):

| place | 89 CE | 100 CE | 120 CE | 210 CE |
|---|---|---|---|---|
| Katwijk (4.40, 52.20), Leiden, Velsen | nobody | **Rome** | **Rome** | nobody |
| Utrecht, Nijmegen | Rome | Rome | Rome | Rome |
| Talmis (32.82, 23.56), Pselchis, Hiera Sykaminos | Kush | **Rome** | **Rome** | Kush |
| Primis (32.0, 22.65) | Kush | Kush | Kush | Kush |

Rome prevails over Kush on one piece of about 12,070 km² in each of the ten epochs (`out/history-report.json`; the `prevails` counts
there are the build's total, the Roman Kingdom's seven included). `check-history.js` passes unchanged and `seats-known.json` did not move.

**Where it is said.** `history.bin`'s header names both fixes under Cliopatria's `adaptations` and lists the two AWMC files as its
sources 12 and 13; the war and Second World War slices copy the header; the `#credits` page prints them. `build-credits.js` merged
adaptations by series and date, which would have dropped the second fix of one day: it now compares the text too.

**What AWMC did not settle, and was left.**

- **Bostra and northern Nabataea (A1a).** There is no polygon of the province of Arabia. The 200 CE linework has unnamed lines round
  it, but that is the province of about 200, which also holds Gerasa and Philadelphia — cities Cliopatria's own rows make Roman from
  6 CE and 27 BCE — so "the province is what the Nabataeans held before 106" would hand two cities of the Decapolis to the kingdom.
  Cliopatria gives Bostra to Rome from 63 BCE; its own earlier Nabataean rows (to 64 BCE) hold Bostra but also Gerasa, Philadelphia and
  at one point Damascus. No open line separates the kingdom from the Decapolis: left, with the upstream issue. **Searched again 2026-12-10** (the year audit of 99 CE, on the owner's
  request to fix it): AWMC's whole `political_shading` folder at the pinned commit (Alexander, the Hasmoneans, Herod, Persia, Rome in
  60 BCE, 117 and 200 CE, the provinces of 200 CE and after Diocletian) has no Nabataean polygon and no extent between 60 BCE and 117 CE;
  OpenHistoricalMap (CC0) has no Nabataean relation, and its `Imperium Romanum` of 80–106 CE (relation 2849323, tagged
  `fixme:s = needs source for boundary lines`) leaves Bostra 70 km outside but also Gerasa (30 km), Philadelphia (36 km) and Madaba
  — the same Decapolis fault the other way. Still left.
- **Commagene and Samosata (A1c).** The 117 extent holds all of Osroene (Trajan's conquest), so it gives no line for 72–113. The
  200 CE linework has a line along the Euphrates, generalised to 20–30 km chords, that passes 0.33 km from Samosata's point. **Fixed on
  2026-12-10 without AWMC** (§8.1): Osroene's lobe west of the Euphrates, cut by Natural Earth's centreline.
- **The Bosporan Kingdom over all Crimea (A1e).** AWMC's extents do not hold Chersonesus or Panticapaeum and there is no Bosporan
  polygon. Left. 2026-12-10: OpenHistoricalMap has no boundary alive in 99–100 CE in Crimea (a box of 32–37.5 E, 44–46 N, 206
  relations, none of them ancient), and Cliopatria's own rows give Chersonesus to Rome only in 68–77 CE. Still left.
- **Yongchang (A1f).** No open polygon. Left, with the upstream issue. 2026-12-10: no Cliopatria row of 150 BCE – 400 CE holds Baoshan
  or even Dali (Han, Xin, Shu Han, Cao Wei and Western Jin all stop east of them), so the source's own later rows give no line either;
  OpenHistoricalMap has no boundary alive in 99–100 CE in Yunnan (96–103 E, 22–28 N). Still left.
- **Kush's capital (A5).** Wikidata's Q241790 has two P36 statements, Q743282 and Q5780, neither dated, and the capitals table
  (`frozen/state-capitals.json`) is keyed by state cards, of which Kush has none. Left.

### 8.1 Samosata (2026-12-10): Osroene's lobe west of the Euphrates

**The fault.** Cliopatria's `Kingdom of Osroene` row of 78–113 crosses the Euphrates and holds Samosata and about 1,150 km² north-west of
it, while every other city of Commagene (Perrhe, Arsameia, Nemrut Dağı, Doliche, Zeugma) is in the Roman rows; the Commagene rows end in 77.
Commagene was annexed in Vespasian's fourth year (72 CE): Josephus, *Jewish War* 7.7.1–2 (Whiston, public domain;
https://www.gutenberg.org/cache/epub/2850/pg2850.txt, read 2026-12-10) has Paetus take "Samoseta, the capital of Commagene, [which] lies upon
Euphrates", and the king's sons flee "over Euphrates" to Parthia. The river was the line; Wikidata Q332137 dates the kingdom's end to 72.

**The fix** `rome-samosata` (an `add` fix, `over: ["osroene"]`, years 78–113 — every Roman row of the Osroene row's years: 78–83, 84–90,
91–105, 106–113). `derive-awmc-fixes.js` learnt two inputs for it: `derive.row`, a Cliopatria row itself as one of the areas intersected
(its geometry's sha256 kept in `derive.rowSha`, recomputed by `--check`), and `derive.side`, the side of a pinned line — here Natural
Earth's 10m river and lake centrelines (`ne-10m-rivers`, public domain; the parts named `Euphrates` and `Firat`), chained, crossing the box
once, closed along the box through the corner `keep`. The ring is the Osroene row ∩ the box [38.0, 37.38, 39.1, 37.85] ∩ the river's west
side: 51 vertices, 1,154.6 km², and no vertex on a side of the box, so every vertex is Cliopatria's or the river's. Natural Earth enters
history.bin's header as its 15th source.

**Measured** on the built file (point in face, the finest level):

| place | 77 CE | 78 CE | 99 CE | 100 CE | 113 CE | 114 CE |
|---|---|---|---|---|---|---|
| Samosata (38.52, 37.52) | Osroene | **Rome** | **Rome** | **Rome** | **Rome** | Rome |
| Edessa (38.79, 37.15) | Osroene | Osroene | Osroene | Osroene | Osroene | Rome |
| Perrhe, Zeugma, Birecik | Rome | Rome | Rome | Rome | Rome | Rome |

**What the margin is.** Samosata lies 0.38 km west of the centreline, so the check asks 300 m, not the 2 km of the other fixes. The
city's mound is under the Atatürk reservoir and the centreline runs down the reservoir; a generalised line cannot give the city a wider
margin, and none is claimed: the fix moves the lobe that Cliopatria draws across the river, and Samosata goes with it. `history.bin`
10,742,504 → 10,744,092 bytes; the land files are byte-identical; `check-history.js` and `seats-known.json` unchanged.

### 8.2 The year audit of 200 CE (2026-12-10): five more `add` fixes

The owner's answers to the audit of 200 CE (`docs/atlas-year-audits/200.md`), each derived by `derive-awmc-fixes.js`, never drawn:

| fix | years | derived from | what it changes at 200 |
|---|---|---|---|
| `han-cao-cao-197`, `-207`, `-215` | 197–206, 207–214, 215–223 | Cliopatria's own rows `Cao Cao` (one fix per row, box wide enough that no box side is used) | the Central Plain — Xu (Xuchang), Luoyang, Guandu, Ye — is Han's: Cliopatria drew the land Cao Cao governed in the emperor's name as a polity of its own, which Folio does not draw, so it was empty and Han's capital lay outside Han (`seats-known.json` lost its `pol:han|Xuchang` entry) |
| `rome-samosata-184` | 184–206 | as `rome-samosata` (§8.1), on the Osroene row of 184–206 | Samosata is Roman again (the same lobe, 1,154.6 km²) |
| `rome-mesopotamia` | 197–206 | AWMC 117 ∩ 200 ∩ box, **minus** Cliopatria's Osroene (184–206), Armenia (165–259) and Gordyene (165–214) rows — `derive.minus`, new | Severus's province: Nisibis (1.4 km inside: Cliopatria's Osroene edge) and Singara (37 km) are Roman, over the 'Adiabene' and Parthian rows; the client kingdoms keep their land. Cassius Dio 75.3.2 |
| `rome-africa-limes` | 117–206 | AWMC 117 ∩ 200 ∩ box (the two box vertices lie inside every Roman row of the years) | the frontier zone south of the Tell and Tripolitania — Gemellae, Castellum Dimmidi, Bu Njem — is Roman (+417,000 km² in the row of 117–126); AWMC's line is generalised and reaches the desert edge: it claims the frontier zone, not a settled province |

**`derive.minus`**: Cliopatria rows subtracted after every intersection, their geometries' sha256 kept in `derive.minusSha` and recomputed by `--check`.
**The build's sign rule**: `build-history.js` counted a row's ring against the row when its first vertex lay inside another of the row's rings (holes). A
derived ring that shares nearly all of its edge with the row it is added to (Cao Cao's land, enclosed by Han's on every side but the coast) has no vertex
clearly outside the row, and was read as a hole: the land stayed empty. An `add` ring now always counts FOR its row (`ring.add` in `rowRings`); a union
with a ring added is never smaller than the row. The earlier fixes probe as before (Katwijk, Talmis and Samosata Roman at 99 and 100). `history.bin` 10,744,092 →
10,898,876 bytes, with the four unlinked states the same audit added.

**Left** (no line derivable): Ctesiphon and the Euphrates below Dura, which Cliopatria's Roman row of 197–206 holds after Severus withdrew in 198
(Cassius Dio 76.9.4) — the only line that would cut it off is a box side or Cliopatria's 184–196 row, which also takes Dura (Roman from 165); the land
Cliopatria calls Roman and AWMC does not (Muntenia, the Banat, Mauretania south of Sala, Hegra, Colchis): there is no subtracting fix, and AWMC's extent
is generalised there.

### 8.3 The year audit of 600 CE (2026-12-11): Yemen, from a later Cliopatria row

| fix | years | derived from | what it changes at 600 |
|---|---|---|---|
| `sasanian-yemen-577` | 577–601 | Cliopatria's own Sasanian row of 602–611 inside the box 42–53 E, 12–18.2 N (`derive.row`), `over` Aksum and Himyar | Yemen (Sanaa, Marib, Aden) is Sasanian, not contested between Cliopatria's Kingdom of Axum (534–601) and Himyarite (577–601) rows: the Persians held it from c. 570 (Gibbon ch. 46, public domain). 296,136 km², 58 vertices; the Sasanian face 3.03 → 3.32 million km²; slivers of 56 km² (contested) and 167 km² (Himyar) remain at the Hadramawt edge |

The same audit added 56 series (19 linked, 37 unlinked) and ended the Huns with 468 (`polity-spec.json` `years`). `history.bin` 10,898,876 → 11,296,500
bytes; `check-history.js`'s coarse-crossings base 1,148 → 2,433 (`docs/atlas-year-audits/600.md` N11).

### 8.4 The year audit of 1900 CE (2026-12-19): Luxembourg over the Netherlands

| fix | years | derived from | what it changes at 1900 |
|---|---|---|---|
| `luxembourg` (ring fix) | 1890–1914 | Cliopatria's own Luxembourg ring of 1890–1914, unchanged (`from` = `ring`), `over` the Netherlands | Cliopatria's Netherlands row of 1871–1916 holds Luxembourg (2,390 km², 99 % of the Luxembourg row), so the build would nest Luxembourg in the Netherlands. The personal union ended on 23 November 1890 (Wikidata, CC0: William III, Q125649, King of the Netherlands and Grand Duke of Luxembourg to 1890-11-23; Adolphe, Q57302, Monarch of Luxembourg from that day). No vertex moves; the check puts Luxembourg (city) 15.39 km inside, 2,392.1 km², area change 0.0 % (the owner chose that Luxembourg prevails) |

The same audit added 72 series (3 linked: the Congo Free State, the British Raj, Qajar Iran; 69 unlinked) and raised `build-history.js`'s stop rule
from 12 to 24 MB (`HIST_STOP_BYTES`, the owner). `history.bin` 11,296,500 → 11,623,512 bytes (`docs/atlas-year-audits/1900.md`).

### 8.5 Ireland before the Union (1799–1800)

In the [1800 audit](atlas-year-audits/1800.md) the owner chose the existing Irish polygon. Cliopatria v0.2.0 (CC BY 4.0)
includes it in both Kingdom of Great Britain rows, 1799 and 1800–19. `ireland-before-union` selects the **one whole component**
containing Dublin (6.26° W, 53.35° N) for `ireland_1800`. The two original coordinate arrays have separate SHA-256 pins.
The build rejects a changed source, a point in a hole, a second match or an edge within 1 km. The only new line on the map is
the existing coastline. The ordinary island rule still applies offshore.

### 8.6 Great Britain before the Union (1799–1800)

`britain-before-union` uses the complement of §8.5 on exactly the same two rows, with the same hashes and Dublin check.
Malta stays with the 1800 row. From 1801 `uk_1801` uses the full source through 1819. Wikidata (CC0, SPARQL checked
2026-12-24) dates the ends of Q161885 and Q215530 and the start of Q174193 to 1 January 1801. The Atlas shows 31 December.
The row dates alone would miss this change entirely.

### 8.7 Dutch East Indies (1800–02)

`dutch-indies-1800` keeps all the Dutch East Indies components. The checked point is Batavia (106.82° E, 6.18° S).
Where the Batavian Republic also holds a piece, the colonial row prevails. The Netherlands remains separately selectable.
At 1800 the build resolves 164 pieces covering 188,920.38 km² after snapping to the coast. This precedence does not extend to
the Sultanate of Bima. As in §8.5, the check pins the source array and requires a unique containing polygon and a 1 km margin.

### 8.8 French India (1800–02)

`french-india-1800` uses the same whole-row check on Réunion (55.53° E, 21.12° S), one of the islands Cliopatria
puts in French India. That row prevails over the French Consulate on three pieces (4,379.84 km² at 1800).
The two rules in §§8.7–8.8 assign duplicate land once, leaving the other neighbours' claims untouched. Both retain the
source's grouping of possessions under a single name. Neither resolves the history of occupation within that group.

### 8.9 Kartli-Kakheti (1801–02)

`russia-kartli-1801` uses `derive.row` on Cliopatria's Kingdom of Georgia of 1800–02. The box 42–48° E, 40–44° N selects
one complete ring, 36 vertices and 54,638.2 km². No box edge becomes a border. Tbilisi is 89.2 km inside. The Russian
Empire's source row spans 1799–1802, so the build pins that entire row and checks applicability against each of its two
steps. Only the second gains the ring (+54,616.2 km² before snapping). The Georgian series ends with 1800.
Wikidata Q282475 (CC0) supplies the dated name from 1762 through 1800. The annexation year is 1801
([Kingdom of Kartli-Kakheti](https://en.wikipedia.org/wiki/Kingdom_of_Kartli-Kakheti), English Wikipedia contributors,
CC BY-SA 4.0, checked 2026-12-24). The owner approved this transfer. The western Georgian rows keep their own borders.

### 8.10 England excluding Ireland (1691–1706)

The [1700 audit](atlas-year-audits/1700.md) uses the owner-approved component selections below. All geometries come from
Seshat's Cliopatria v0.2.0 (CC BY 4.0). [Component checks](atlas-year-audits/1700/components.csv) give the feature indices,
coordinate hashes, inside and outside probes and distances to the nearest edge for §§8.10–8.24. Each rule requires a unique
containing polygon and at least 100 m clearance. The closest probe is over 4 km inside. Areas here precede the coast snap.
A rule's optional `years` constrains the displayed step, including when a series borrows a different year's row. A straddling
step fails the build. The rules in §§8.5, 8.6 and 8.8 are now explicitly restricted to their original windows.

`england-1691` excludes the whole 90,604 km² component containing Dublin from England's 1691–1705 row and the 1706
step of the 1706–08 row. Cardiff stays with London. Scotland takes precedence as described in §8.15.

### 8.11 Ireland from the England rows (1691–1708)

`ireland-1691` selects only the Dublin polygon from the two rows in §8.10. Belfast lies on the same component. The separate
Irish crown continues through the change of mainland sovereign title in 1707. The earlier England row still groups the islands.

### 8.12 Great Britain before the source changes its name (1707–08)

`britain-1707` takes the complement of §8.11 on the last England row. Great Britain starts at the 1707 snapshot after the
union on 1 May. Edinburgh and London now share this selection. The Irish selection remains distinct.

### 8.13 Ireland on the first Great Britain row (1709–56)

`ireland-1709` takes the one 90,622 km² component containing Dublin. The 1709 row edge changes the source title and geometry,
not the date of the union. This window ends with the row. The later 1799–1800 window remains governed by §8.5.

### 8.14 Great Britain on its first named row (1709–56)

`britain-1709` uses the complement of §8.13. The Dublin check and pin must agree with the Irish selection. Neither series
extends automatically into the 1757 row. See §8.6 for the later handover to the United Kingdom.

### 8.15 Scotland before the union (1691–1706)

`scotland-1691` borrows the final Scottish row (1602–08, feature 8548) in `rowsAt`. It removes the 3,518 km² component
containing Belfast and gives the rest precedence over England. This supplies the missing land boundary and avoids a second
claim in Ulster. The generalisation puts Berwick in Scotland in error. No modern line or hand-drawn correction was used.

### 8.16 Brandenburg and its dependencies (1700–17)

`brandenburg_electorate-1700` keeps the complement of the Königsberg component of Brandenburg-Prussia. The remainder includes
Berlin, western possessions and a Gold Coast outlier. The 1702 royal row overlaps 122,601 km² of this source composite.
Selecting both would duplicate Berlin. Neither this rule nor §8.17 uses that row.

### 8.17 Prussia from the composite (1700–17)

`ducal_prussia-1700` selects the 38,668 km² polygon containing Königsberg (20.50° E, 54.71° N). The 1701 royal title is
a dated label on that component. It does not change the electoral lands. The source's next composite row in 1718 contains
only an African remnant and is excluded.

### 8.18 Electoral Saxony (1700–01)

`saxony-1700` selects the 32,669.81 km² Dresden polygon. It equals the separate Saxon row of 1699. The fourth field of
this `rowsAt` step specifies the Commonwealth source for these years alone. Adding the name to the series as a whole would
also select the Commonwealth in 1791–93, overlapping the existing Saxon steps.

### 8.19 Polish–Lithuanian Commonwealth (1700–01)

`commonwealth-1700` takes the complement of §8.18. Warsaw remains in the Commonwealth. A shared ruler does not make
Dresden part of that state. The source continues the grouping at the next row edge.

### 8.20 Portugal excluding the Muscat duplicate (1700–05)

`portugal-1700` removes the detached 4,585.99 km² component containing the land probe at 58.73° E, 23.32° N. It lies
entirely in the Yarubid row. The Portuguese aggregate omits it too. Lisbon remains the home capital throughout this
component window. At the 1706 source edge the earlier aggregate series resumes.

### 8.21 Dutch Cape Colony (1700–20)

`dutch_cape-1700` takes the 25,721 km² polygon around Cape Town from the six components named Dutch Cape Coast.
The VOC settlement in southern Africa is distinct from the WIC holdings in §8.22.

### 8.22 Dutch Gold Coast (1700–20)

`dutch_gold_coast-1700` uses the complement of §8.21. Inland Elmina is a control. The West African remainder still
encloses English Cape Coast Castle. There is no separate castle polygon to remove through this selector.

### 8.23 Lorraine (1700–01)

`lorraine-1700` checks the component at Nancy and gives the complete ducal row precedence over France. The raw overlap is
13,631 km². The selection reflects restoration in 1697 and carries no change to other French neighbours.

### 8.24 Comtat Venaissin (1700–01)

`comtat-1700` checks the Carpentras area and retains the complete papal territory over the French claim (2,319 km²).
The 1677–1701 source interval is split before 1700 so the new precedence can apply only in the two approved years.

### 8.25 Papal Comtat Venaissin (1600–01)

For this and §§8.26–39 see the [1600 review and dated sources](atlas-year-audits/1600.md). The [rule ledger](atlas-year-audits/1600/rules.csv) identifies **every** component check by its exact geometry-fixes ID, source index, dates, SHA-256, interior point, minimum distance, action and precedence. [Dependencies](atlas-year-audits/1600/dependencies.csv) includes retained components, their areas and comparison with neighbouring outlines. All are adaptations of Cliopatria v0.2.0, CC BY 4.0. No guessed line. Indices start at zero.

Keep 7544 whole over France 8480, which covers all 2,320.898 km². The county was papal. The competing Dutch fragment at Orange is outside the home selection. This rule expires before the separate §8.24 interval.

### 8.26 Dutch Republic (1600–01)

Only 8516.2. Keep the 35,402 km² home area including Amsterdam and Ostend. Component 0 near Pulicat anticipates a Dutch holding. Component 1 is Orange, the stadholder's separate principality. No Orange border is supplied independently.

### 8.27 Ottoman Chios (1600–01)

8504 takes precedence over Genoa where the two overlap on Chios (26.02 E, 38.32 N). The island capitulated in 1566. Genoese row 8241 spans that change. Outside this interval the disputed face remains.

### 8.28 Japan before the shogunate (1600–02)

Exclude components 0–3 from both 8503 and 8550. The remaining land goes to the transition series. In 1600–01, 8523 remains independently selectable with normal handling of the six intersections. In 1602 only 8550 supplies Japan. No rule equates the two polygons to the armies at Sekigahara.

### 8.29 Tokugawa shogunate (1603–08)

Continue the four component exclusions on 8550 after the change of government. Ieyasu's appointment and Edo seat begin in 1603. No edit to 1609 or the Osaka campaign years.

### 8.30 Ryukyu (1600–08)

Use the complement of the Japanese selections in §§8.28–29. The four polygons have identical counterparts in both sources. Their approximate areas from south to north are 405, 431, 2,184 and 1,372 km². Shuri belongs here. Stop at the next source change in 1609.

### 8.31 Scotland (1595–1608)

In 8358 and 8548 exclude only component 0 in north-east Ireland. Its area is 3,516.262 km² and its geometry is identical across the two steps. The restriction ends before any later borrowing of 8548.

### 8.32 England and Wales (1595–1608)

Remove parts 1 and 3 of 8481 and parts 0 and 3 of 8525 and 8542 from England. Keep Wales and the source's Man component. The accession of James VI in England in 1603 does not cause a merger.

### 8.33 Kingdom of Ireland (1595–1608)

Start with the three main Irish parts from §8.32 in their own years. Seven checked `derive.row` additions restore detached Antrim and the north-east from §8.31 in each step, plus 8547.10 (1,026.457 km² around Cork) in 1602–08. The Kinsale expedition conferred no province. Dungannon, Armagh and Baltimore still lack land coverage here. No reconstructed wartime frontier. Earlier and later runs remain separate.

### 8.34 Kingdom of Portugal (1600–08)

Use 8253 at its last year, 1581, with priority over the shared peninsula. Its mainland is exactly reproduced in 8206 and 8862. Preserve 222.73 km² outside the union mainland at the coast. Madeira and the Azores match the Portuguese aggregates on both sides. Retain the Muscat group, omit the 68,798 km² Arabian interior component 2 and remove Bahrain component 1 from 1602. The point at Lisbon is unchanged.

### 8.35 Spain (1600–08)

Use the remainder of 8540 and 8547 after Portuguese precedence. Exclude components 0–4, 10–11 and 19 in 8540 and 0–4, 10–12 and 20 in 8547. Those parts cover the Portuguese island and Gulf groups, the southern Netherlands and, on the second row, Cork. Neither a shared ruler nor an occupation elsewhere in Europe joins this selection to the Austrian Habsburgs.

### 8.36 Spanish Netherlands (1600–08)

Use 8540.19 and 8547.20 as the distinct southern group under Albert and Isabella. Brussels and Antwerp select it. No border transfer after Nieuwpoort or at the start of the siege of Ostend.

### 8.37 Portuguese Ceylon (1600–08)

Only 8535.59, containing Colombo and Galle. Its 19,015.394 km² are disjoint from 8509. That interior wrongly titled Portuguese Ceylon in the source is inseparable into Kandy and Jaffna. Keep one geographic selection there.

### 8.38 Other Portuguese possessions (1600–08)

From 8535 retain 22–24, 26–33, 41, 44–58, 60–63 and 65–71. Separate geographic components include the Brazilian coast, Atlantic islands, African and Indian Ocean holdings, Malacca and Macao. Keep the two 8511 components in their own series. Flags on reach and timing, especially Goa, Ambon and Timor, are in A3 of the audit.

### 8.39 Spanish overseas possessions (1600–08)

Keep the other 52 parts of 8535, excluding every part in §§8.37–38. These include the American mainland group, the Caribbean, Canaries and Philippines. The union of the three complementary sets recovers all 91 original parts exactly. The parent series resumes in 1609.

### 8.40 Scotland (1399–1401)

Exclude Man (6168.0, 766.41 km²) from the five parts of the Kingdom of Scotland, 1314–1474. Its lordship under the English crown does not justify drawing Scotland there. Leave the local gap. Retain the other four parts. The rule and those in §§8.41–45 pin the source hashes and select whole parts by an interior point with a 10 m minimum clearance. All use the same three display years and zero-based part numbers. See [1400, A3–A5](atlas-year-audits/1400.md), [part bounds and WGS84 areas](atlas-year-audits/1400/components.csv) and [ownership on both sides of the window](atlas-year-audits/1400/probes.csv).

### 8.41 England (1399–1401)

Exclude 6795.2 (Brest area, 7,123.34 km²) after its return in 1397 and 6795.5 (eastern Ireland, 3,839.05 km²) for separate selection. Keep the four remaining parts of the 1395–1401 source row including Calais and the English possessions in Gascony. Removing a returned enclave leaves a gap where the Breton outline does not cover it.

### 8.42 English Pale (1399–1401)

Select only 6795.5. Dublin is in this component. The item refers to the Lordship of Ireland, the geometry only to its eastern core. Preserve the surrounding gaps and the unmodified English source step outside the window. No all-Ireland outline is available here.

### 8.43 Crown of Aragon (1399–1401)

Exclude 6744.0 (Malta) and 6744.1 (Sicily) from the eight parts of the 1395–1401 row. Keep 6744.2–7 including Iberian, Balearic and Sardinian land. The Sardinian parts represent the inherited extent alongside Arborea.

### 8.44 Kingdom of Sicily (1399–1401)

Exclude each of 6744.2–7 by a checked point. This leaves 6744.0 (474.63 km²) and 6744.1 (22,421.28 km²) under Maria and Martin. Palermo and Mdina test the two surviving parts. Together the complementary selectors account for all eight source parts exactly once. Naples remains a separate selection.

### 8.45 Kingdom of Cyprus (1399–1401)

Remove the Antalya part 6531.2 (793.18 km²) after its surrender in 1373. Keep the island and Corycus components of the 1363–1486 row. The raw inclusion of the coastal enclave does not guarantee that the mapped town falls inside the final coast. Do not extend the enclave to force that result.

For §§8.46–8.63 see the [1300 decisions](atlas-year-audits/1300/decisions.md) and [component measurements](atlas-year-audits/1300/components.csv). Each edit covers only 1300. The source positions and component numbers start at zero. Areas are WGS84 before fitting the coast. Checked interior points and source hashes are in `geometry-fixes.json`. Selections revert to the pre-existing series rules on both sides.

### 8.46 Scotland (5996.0, 1300)

Keep 5996.1 and the other island components. Exclude Man during English intervention. The Scottish selection does not settle the allegiance of individual castles. The checked component measures 766.41 km².

### 8.47 England (5990.4, 1300)

Keep the British and Gascon portions, including the disputed continental holdings. Remove the Irish component from England so it can have its own selection. The checked component measures 37,337.20 km².

### 8.48 Lordship of Ireland (5990.4, 1300)

Select only this component for the lordship. It approximates the extent of the lordship, including liberties, without claiming effective English government across Ireland. Dublin tests the selection. The checked component measures 37,337.20 km².

### 8.49 Crown of Aragon (6041.0, 1300)

Exclude Malta here. Include it with Frederick's Sicily. The checked component measures 474.63 km².

### 8.50 Crown of Aragon (6041.1, 1300)

Exclude Sicily here. The crown's dynastic connection did not make Frederick's government a mainland province. The checked component measures 22,421.28 km².

### 8.51 Crown of Aragon (6041.2, 1300)

Exclude the Ibiza component here. Use Majorca's own outline, avoiding duplicate coverage. The checked component measures 1,122.82 km².

### 8.52 Crown of Aragon (6041.3, 1300)

Exclude the Mallorca component here. Use the separate kingdom's row 5887. The checked component measures 4,810.15 km².

### 8.53 Crown of Aragon (6041.4, 1300)

Exclude Menorca here. The transfer in §8.62 gives the island to the restored kingdom. Keep 6041.5 for Aragon. The checked component measures 992.97 km².

### 8.54 Kingdom of Sicily (6041.2, 1300)

Remove Ibiza from the Sicilian selection. The island belongs to the Majorca group. The checked component measures 1,122.82 km².

### 8.55 Kingdom of Sicily (6041.3, 1300)

Remove Mallorca from the Sicilian selection. Row 5887 supplies it independently. The checked component measures 4,810.15 km².

### 8.56 Kingdom of Sicily (6041.4, 1300)

Remove Menorca from the Sicilian selection, with a separate donor check in §8.62. The checked component measures 992.97 km².

### 8.57 Kingdom of Sicily (6041.5, 1300)

Remove Iberia from this selection. The two remaining parts are Sicily and Malta. Palermo and Mdina test them. The Angevin mainland uses row 5961. The checked component measures 92,504.86 km².

### 8.58 Empire of Trebizond (6008.1, 1300)

Exclude the Crimean part. A title to the Perateia gives insufficient support for this extent. Keep the Black Sea coast around Trebizond. The checked component measures 1,331.13 km².

### 8.59 Kingdom of Bohemia (5981.2, 1300)

Exclude the detached Polish component. Wenceslaus's coronation does not establish Bohemian administration throughout it. Retain the two other parts and leave Kraków unassigned. The checked component measures 26,610.86 km².

### 8.60 Majapahit (6000.0, 1300)

Select only eastern Java. Do not extend an early government to Sumatra and adjacent islands on the strength of the later literary list. Six other components are excluded. The checked component measures 78,236.53 km².

### 8.61 Genoa (5935.0, 1300)

Remove Chios before the Zaccaria occupation. The remaining six parts keep their inherited treatment, including the contested land with Pisa. The checked component measures 1,348.46 km².

### 8.62 Kingdom of Majorca (6041.4, 1300)

Add the complete Menorca polygon to the three components of Majorca. The other five donor components are outside the extraction box. Keep the donor exclusions in §§8.53 and 8.56. The checked donor measures 992.97 km².

### 8.63 Byzantium (5935.0, 1300)

Add the complete Chios polygon to Byzantium before the Zaccaria acquisition. The six other Genoese parts lie outside the box. Genoa excludes this part under §8.61. The checked donor measures 1,348.46 km².

### 8.64 England (5200.1, 1200)

Keep only the British component of the Angevin row (148,823.04 km²). London is inside, Dublin and Rouen outside. No extra division of the March is drawn. The checked interior point is (-1.5668936, 52.9563599). The row hash is `6dfa95120a9d949bd9fb773d4293c4e9a840a66e720a4c06c9a8f99e37a32fc2`. See the [1200 component inventory](atlas-year-audits/1200/components.csv) and [decision 4](atlas-year-audits/1200/decisions.md).

### 8.65 Lordship of Ireland (5200.2, 1200)

Keep the separate Irish polygon (30,998.86 km²) for the lordship. It includes Dublin. It cannot resolve the limits of local government, and neither the later 1300 outline nor the Pale supplies land. The checked interior point is (-7.0330030, 53.3608265). The row hash is `6dfa95120a9d949bd9fb773d4293c4e9a840a66e720a4c06c9a8f99e37a32fc2`. See the [1200 component inventory](atlas-year-audits/1200/components.csv) and [decision 4](atlas-year-audits/1200/decisions.md).

### 8.66 Angevin lands (5200.0, 1200)

Keep the whole continental polygon (243,319.44 km²), including Rouen and Bordeaux. John’s French fiefs get a descriptive selection. These three mutually exclusive selectors exhaust the source once. The checked interior point is (1.1709674, 46.4801998). The row hash is `6dfa95120a9d949bd9fb773d4293c4e9a840a66e720a4c06c9a8f99e37a32fc2`. See the [1200 component inventory](atlas-year-audits/1200/components.csv) and [decision 4](atlas-year-audits/1200/decisions.md).

### 8.67 Kingdom of Norway (5167.0, 1199–1201)

Exclude the northern Scottish mainland polygon (9,979.36 km²). Retain the distinct islands, including Orkney and Shetland. The exclusion does not assign that land to Scotland. The checked interior point is (-4.3892662, 58.2503815). The row hash is `772fe7b51ea6f15dc9d91796bfc78bd9a1cfdd8668089ae4cde5b08ad0ffad80`. See the [1200 component inventory](atlas-year-audits/1200/components.csv) and [decision 4](atlas-year-audits/1200/decisions.md).

### 8.68 England (4744.1, 1100–1105)

Keep the British part of Norman England (148,864.24 km² before conflation). Henry took the English throne in 1100. The Channel separates this land from Robert's after his return. The checked point is (−1.5668799, 52.9563599). Marcher authority and the Scottish frontier remain approximate. The 1099–1146 donor has hash `ec6b4a43895e02dd368b12a47297e71b3ea9cc11364d7f9708d9c42bc1d85e32`. See [decision 4](atlas-year-audits/1100/decisions.md) and [components](atlas-year-audits/1100/components.csv).

### 8.69 Normandy (4744.0, 1100–1105)

Use only the continental part of the same pinned row as §8.68 (37,909.95 km²). Robert Curthose resumed government. The 1101 invasion and Alton agreement leave the two selections separate. Stop before Tinchebray. The checked point is (0.0419184, 49.1175117). No extra territory for claims in Maine. See [decision 4](atlas-year-audits/1100/decisions.md).

### 8.70 León and Castile (4727.1, 1099–1101)

Retain the western component (245,201.92 km²) for Alfonso VI. The source combines governments and does not resolve counties within this polygon. The checked point is (−5.4017568, 41.6517944). The 1099–1110 donor has hash `6006d1c6dfaed98f1314a4160a4a3e026c83c1ef3500571384516116e9822f59`. See [decision 5](atlas-year-audits/1100/decisions.md) and [components](atlas-year-audits/1100/components.csv).

### 8.71 Valencia (4727.0, 1099–1101)

Keep the separate eastern component (11,946.49 km²) of §8.70 for Jimena following Rodrigo's death. Stop before the 1102 evacuation. The checked point is (−0.7242601, 39.8699894). Support from Alfonso does not settle local administration. The extent is approximate. See [decision 5](atlas-year-audits/1100/decisions.md) and [donor checks](atlas-year-audits/1100/donors.csv).

### 8.72 Kingdom of León (4023.0, 990–1009)

Use the whole source component on the existing neutral series. This is a dated selection in `unlinked-series.json`, with no clipping rule in `geometry-fixes.json`. The point at (−5.57032, 42.60003) lies inside. The extent represents a composite realm across the 999 succession. Portuguese county autonomy, raids at Astorga and Compostela and uncertain recovery dates limit what the fill can show. The two endpoints follow the source row. Keep the 1199–1201 return separate and leave §8.70 on its own series. See [decision 6](atlas-year-audits/1000/decisions.md#6-france-low-countries-burgundies-and-iberia) and the [coast comparison](atlas-year-audits/1000/donor-area-leon.csv).

### 8.73 Coverage between year audits (2026-12-31)

The `timeline-` rules in `geometry-fixes.json` identify whole components to omit by zero-based index. Each rule pins the input geometry by SHA-256 and checks that the retained component contains its named capital. The original source includes separate occupation or overseas components beyond the dates for which they can be used here. Examples include the US row extending into southern Vietnam through 2005 and the French row including Algeria through 2023. The rules also cover the UK, Australia and Portugal. A state missing from the source can still leave a blank.

The US, Canada, Angola, Zaire and the Democratic Republic of the Congo use `keepSourceBorder`. Projecting those vertices onto modern borders broke long shared lines, leaving Washington in the Canadian face and Luanda in the Congolese face. The builder still aligns the historical neighbours with each other and the coast. It checks the spherical distance of the rounded coast point before a snap. A candidate in northern Canada measured 15,002.65 m after projection and exceeded the 15 km limit.

The earlier Monaco selection has no separate face in 1853–69, 1871–72 and 1915–19 once the French rows are present. Its 1848–1935 source polygon ends at 7.2334° E, west of the capital at 7.407° E in the gazetteer. No replacement boundary was inferred. The checker records narrow gaps and retraced edges with their complete lines and time limits. The postwar Denmark series reuses the known Greenland coastal hairpin.

### 8.74 Kingdom of Asturias at 900 CE

The [900 audit](atlas-year-audits/900.md) checked the whole Cliopatria 3342.0 component in northwestern Iberia. The approved local build covered 879–909. The timeline expansion already gives the same [four fitted rings](atlas-year-audits/900/installed/main-asturias.csv) for 878–909, preceded by six steps starting in 724. Keep the existing series and its Q231392 item. At Oviedo the selection changes from the Visigoths in 723 to Asturias in 724 and ends after 909. The neutral Kingdom of León first appears in 990. This comparison adds no geometry rule or exception.

## 9. Islands with no owner (2026-12-06)

**The fault (finding A4a, systemic S3).** Cliopatria's polygons are generalised, so an island off a state's coast is often in nobody's
polygon and was drawn a shade lighter than the mainland beside it.

**The rule** (`ISLAND_NEAR_M`, `ISLAND_MIN_KM2`, `ISLAND_MAX_KM2` in `build-history.js`; the owner's decision 4). In an epoch of
states, after the labelling and the sliver rule, a land piece that is a WHOLE closed coast ring of the core, claimed by no row of the
epoch, of 30 to 5,000 km², goes to the ONE state that owns every claimed coast within 30 km of it (coast vertex to coast vertex). It
is never assigned:

- when the coasts within reach belong to two different states, or to a contested or nested piece — a strait two states share;
- when ANY Cliopatria row alive in the epoch holds the island's interior, a polity Folio does not draw included: the island is
  somebody's, and nobody Folio shows;
- through another assigned island: the rule runs once, so no chain walks out to sea;
- to or from a people, a culture, an extent or a front (they are conflated alone), nor in a border pack.

**Only states count**: unclaimed mainland coast within 30 km does not stop an assignment. **The cap** is 5,000 km²: of the islands the
audit found unowned off a state's coast the largest were 636 km² (Dahlak), 514 (Djerba) and 478 (Samos); 5,000 is under Crete (8,300),
Corsica (8,700), Cyprus (9,250), Hainan (33,000) and Taiwan (36,000), each of which a source row must claim. **The floor** is 30 km²,
the audit's own threshold, chosen before the build to keep the file in budget; smaller islands stay as they were (not measured without
the floor).

**Measured.** Over the 496 epochs: 211,963 candidate island-epochs, 56,120 assigned (5.92 million km²-epochs, about 113 islands an
epoch), 1,415 refused as shared and 1,749 because a Cliopatria row Folio does not draw holds them. At 100 CE, 120 islands (13,690 km²):
Rome 45, Han 31, Parthia 13, Mahan 13, the Goths 4, Aksum 3, Anurādhapura 3, Funan 3 and five others one each. Coast rings of 30 km² and
over whose interior point no face holds, 100 CE (boxes of this session, lon/lat):

| box | before | after | still unowned |
|---|---|---|---|
| Rome's seas (−10..42 E, 30..47 N) | 66 of 99 (7,563 km²) | 24 of 99 (2,401 km²) | Krk 406, Karpathos 300, Korčula 299, and 21 Aegean and Adriatic islands over 30 km from a claimed coast or between two |
| Han's coast (105..125 E, 17..41 N) | 45 of 57 | 14 of 57 | Taiwan (over the cap), the Yaeyama and Batanes islands, Penghu |
| the Red Sea (32..44 E, 12..30 N) | 15 of 15 (1,895 km²) | 9 of 15 (958 km²) | the Farasan islands 387 and 153, and seven others |

`history.bin` went from 10,550,216 to 10,742,504 bytes (10.74 MB of the 12 MB stop rule) with the two `add` fixes and the Xiongnu's
clip in the same build; the four `file://` twins total 10.9 MB of 12. `check-history.js` passes with no invariant changed.

**What it is not.** It is an inference from distance, not a source, and it can be wrong where an island's holder is a state Cliopatria
does not draw at all, or draws without the island, while another state's coast is within 30 km. The second refusal above removes the
cases the source knows about; the rest are drawn in the class every face has, approximate. An island that formed later (Chongming, 7th
century on) is assigned like any other: the coast is today's (finding D2).
