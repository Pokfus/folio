# Korea — a 1000-card running order

All 1,000 planned cards in `korea` are written. This running order records each card’s number, topic
and deck, with the answer after a dash where the wording differs.

It is the sixteenth of these and the eleventh history collection. Read `docs/greece-card-plan.md` first
if this is the first plan you have met; the mechanics are identical and are not repeated here.

---

## How to use this (the whole point of the file)

**The next card to write is the lowest `ko-NNN` not yet in `data.js`.**

    node -e "global.window={};require('./data.js');const h=new Set(window.CARD_DATA.map(c=>c.id));for(let i=1;i<=1000;i++){const id='ko-'+String(i).padStart(3,'0');if(!h.has(id)){console.log(id);break}}"

Look the number up below, research it, write it, and add it with the deck id this file gives:

    node .claude/add-card.js <card.json> <deckId>

**Always pass the deck id.** Without one `add-card.js` falls back to the first leaf in the whole tree,
which is in China.

There is deliberately **no progress file**. `data.js` says what exists and this file says what is
planned; the next card is whatever falls between them, so the two can never come to disagree about
where the work had got to.

The padding above is right for every id but the last: the ids are `ko-001` … `ko-999`, then `ko-1000`.

## What a line in this list is, and is not

A line is a **subject to research**, not a fact to assert and not necessarily the finished answer term.
`ko-421 King Sejong` is already an answer term; `ko-280 Whether Balhae was a Korean state` is an argument
to describe, and the card's actual answer — the word that gets blanked — is chosen while writing it, from
what the sources will support.

So: **a topic may be renamed, split, merged or dropped when the research is done.** When that happens,
change the line here in the same commit as the card, and say so — this file is only useful while it is
true.

The one thing that must not happen is a card written to fill a slot. The house rule stands: never invent
a date, a name or a definition. If a topic cannot be sourced, say so and replace the line.

## Making the collection

**The collection does not exist yet and this plan creates it** — the node, its tree, its `COLL_THEME`
hue and its `COLLECTION_ICON` row all ship with the file.

**The id is `korea` and the card prefix is `ko-`**, free of every existing prefix and no prefix of any of
them. **It goes in the History section**, which is `sectionOf`'s default, so no table entry is needed.

**The hue is `#A2726C`, a muted clay**, MEASURED in CIELAB against all twenty-two hues on the shelf
inside the band they occupy (L\* 28–55, chroma 7–62), as every hue above it was. It stands **23.3 from
World History's sepia, 23.6 from Psychology's plum and 24.0 from the Mandarin decks' red**, at L\* 53 and
chroma 21, and 4.1:1 against white — clear of the shelf's **median nearest-neighbour distance of 22.7**
and nearly double its **tightest existing pair of 12.9**. It is one step off its own family's optimum
(`#a87872`, 23.9, at the very top of the lightness band), given up for contrast, which is the trade
Psychology's comment records.

**The whole-wheel optimum is the magenta again, at 32.4, and it is rejected for the fifth time** on the
grounds the Dinosaurs comment states as a standing note: at chroma 62 it is the loudest thing that could
go on a shelf whose register is muted throughout. That note said the next collection should expect to
argue for a distance nearer the median than the maximum, and this one does not have to — but only
because the family it lands in is the one nobody had swept.

**The aptness is real, and two families that would have been MORE apt were measured and refused.** This
is roughly the colour of *hwangto*, the red-ochre loess of Korean soil, of Joseon earthenware and of the
oiled pillars of a hanok; it is also the muted end of the taegeuk's own red, and the sweep of that whole
hue band (15°–40°) returns this candidate as its best, so aptness and measurement agree here rather than
being traded off. What does not survive is **Goryeo celadon**, whose best in-band candidate at a real
chroma of 18–30 scores **19.4 — and its nearest neighbour is Biology's dark forest green, not Egypt's
malachite**, which is the collision nobody would have predicted; and **indigo *jjok***, whose best muted
candidate scores **22.4** against a French language deck. Both are below the median. A grey-green at
chroma 7 scores 27.4 and a periwinkle at chroma 62 scores 24.0, and neither is the colour it is named
after. **The wheel is nearly full**, and what is left of it is narrow.

**It gets a `COLLECTION_ICON` row and a new symbol, `taegeuk`** — the circle divided by an S, which is
the device at the centre of the Korean flag. Two other marks were considered and neither survives the
size a deck row draws at: a **hanok roof** with upswept eaves is, at 28px, China's pagoda, which sits
directly beside it on this shelf, and a **moon jar** is a circle.

**Two things make the drawn mark Korean rather than generally East Asian, and one of them is the part to
keep.** It carries **no dots** — those belong to the Taoist *taijitu* — and its dividing S runs on an
axis **tilted 33° off the horizontal**, which is roughly how the device sits on the flag, red above the
curve and blue below it. Four orientations were
rendered at 24, 28, 34 and 64px beside the pagoda, the globe, the torii, the coin and the compass, and
the vertical-axis version reads most crisply at the smallest size **and is the Chinese arrangement**,
which on a shelf carrying a pagoda is the one reading to avoid. The tilt costs a little legibility at
24px and buys the whole point of the mark.

## What this collection is about, and the five scope decisions

**It is the history of the Korean peninsula from the Palaeolithic to the present, and after 1948 that
means both states.** Five thousand years of one country and eighty of two is an awkward shape for a
collection and it is the true one; the plan's job is to stop the last eighty crowding out the rest, and
to stop the rest being written as a prologue to them.

**First: North Korea gets thirty-five cards and is not a curiosity.** `ko-dprk` is the same size as
`ko-rok`, because the DPRK is a state of twenty-six million people with seventy-five years of history,
and because the alternative — a handful of cards about nuclear weapons and a dynasty — is the caricature
rather than the history. **The evidence problem is carded rather than worked around**: `ko-813`,
`ko-814` and `ko-815` are about what can be known, how defector testimony is used and what information
control does to the record, so a reader meets the epistemics before the claims.

**Second: NO STATE'S ACCOUNT OF ITS OWN ACTIONS IS REPEATED AS ESTABLISHED FACT, and this collection has
four states doing it.** The rule is the Russia plan's and it works harder here than anywhere on the
shelf. The DPRK's official history — the Baekdu bloodline, the guerrilla record, the origins of the war
— is a state's account and is carded as one (`ko-698` on the record of Kim Il-sung's guerrilla activity,
`ko-819` on North Korean historiography, `ko-820` on reading North Korean sources). So is the ROK's older
anti-communist historiography, and so is the **Japanese colonial scholarship** that shaped how Korean
history was written for a generation (`ko-726`, `ko-727`, with `ko-728` on the postcolonial revision).
And so are the **Chinese state's claims about Goguryeo** through the Northeast Project (`ko-133`).
**Carding a dispute is not adjudicating it** —
but where the scholarship outside the disputing states has reached a conclusion, the card says what that
is, and where it has not, it says that instead.

**Third: the colonial period is carded from inside Korea, and the two hardest subjects are carded
directly.** Forced labour (`ko-677`) and the **comfort women system** (`ko-681`, with `ko-682` on the
historical record specifically) are not footnotes and not left out. They are live diplomacy between Seoul
and Tokyo, which is exactly why the card gives the documented record, the range of estimates with whose
they are, and the shape of the argument — and does not settle the present-day dispute. **The colonial
modernity debate** (`ko-684`) is carded as the historiographical argument it is: growth figures and
brutality are not alternatives, and a card that uses one to answer the other has taken a side by
changing the subject.

**Fourth: the Korean War's contested facts are given as contested.** Origins, casualty figures and
atrocities are all argued about, and the atrocities were committed on both sides — `ko-752` the war's
origins, `ko-777` No Gun Ri, `ko-778` the Bodo League massacre, `ko-779` the killings in the north. The
standing rule: **give the
range, name whose it is, and never state the highest or lowest figure flat.** Civilian deaths in this war
are estimated across a very wide band and the band is the fact.

**Fifth: the culture deck is 120 cards and is not decoration.** `ko-culture` carries the language and
Hangul, religion, art, literature, music, food and daily life — including the contemporary Korean Wave,
which is the reason a large share of this collection's readers will have arrived. **It sits last and it
is carded as culture rather than as export**: `ko-1000` is the Korean diaspora, not a chart position.

## Allocation

| Deck | Subdeck | Cards | Range |
|---|---|---|---|
| Early Korea | The land and its people | 20 | ko-001–020 |
|  | Prehistoric Korea | 25 | ko-021–045 |
|  | Gojoseon | 25 | ko-046–070 |
|  | The commanderies and the proto-Three Kingdoms | 20 | ko-071–090 |
| The Three Kingdoms | The Three Kingdoms period | 15 | ko-091–105 |
|  | Goguryeo | 30 | ko-106–135 |
|  | Baekje | 25 | ko-136–160 |
|  | Silla | 25 | ko-161–185 |
|  | Gaya | 15 | ko-186–200 |
|  | Religion, art and society | 15 | ko-201–215 |
| Unified Silla and Balhae | The unification wars | 20 | ko-216–235 |
|  | Unified Silla | 30 | ko-236–265 |
|  | Balhae | 15 | ko-266–280 |
|  | The fall of Silla and the Later Three Kingdoms | 10 | ko-281–290 |
| Goryeo | The founding of Goryeo | 20 | ko-291–310 |
|  | Goryeo government and society | 25 | ko-311–335 |
|  | Goryeo Buddhism and culture | 30 | ko-336–365 |
|  | The military regimes and the Mongol invasions | 20 | ko-366–385 |
|  | Late Goryeo | 15 | ko-386–400 |
| Early Joseon | The founding of Joseon | 20 | ko-401–420 |
|  | Sejong and the fifteenth century | 30 | ko-421–450 |
|  | The Confucian state | 25 | ko-451–475 |
|  | Science, technology and learning | 20 | ko-476–495 |
|  | The Imjin War | 25 | ko-496–520 |
| Later Joseon | Recovery and the Manchu invasions | 20 | ko-521–540 |
|  | Factional politics and the late Joseon court | 25 | ko-541–565 |
|  | Silhak and new learning | 20 | ko-566–585 |
|  | Society and economy in later Joseon | 25 | ko-586–610 |
|  | Crisis and opening | 20 | ko-611–630 |
| Empire, Colony and Division | The Korean Empire and annexation | 25 | ko-631–655 |
|  | Colonial rule | 30 | ko-656–685 |
|  | Resistance and the independence movement | 25 | ko-686–710 |
|  | Colonial society and its legacies | 20 | ko-711–730 |
|  | Liberation and division | 20 | ko-731–750 |
| The Korean War and the Two Koreas | The Korean War | 35 | ko-751–785 |
|  | North Korea | 35 | ko-786–820 |
|  | South Korea | 35 | ko-821–855 |
|  | Division, diplomacy and reunification | 25 | ko-856–880 |
| Korean Culture and Society | The Korean language and Hangul | 25 | ko-881–905 |
|  | Religion and belief | 20 | ko-906–925 |
|  | Art, architecture and craft | 25 | ko-926–950 |
|  | Literature, music and performance | 25 | ko-951–975 |
|  | Food, family and daily life | 25 | ko-976–1000 |

Deck totals: Early Korea 90 · The Three Kingdoms 125 · Unified Silla and Balhae 75 · Goryeo 110 · Early Joseon 120 · Later Joseon 110 · Empire, Colony and Division 120 · The Korean War and the Two Koreas 130 · Korean Culture and Society 120. **1000.**

## What the weighting is arguing

Six decks take the peninsula from the Palaeolithic to the Sino-Japanese War and hold **630 cards**; the
next two take it from the Gabo Reforms of 1894 to the present and hold **250**; the culture deck holds
**120** and belongs to no century. So a third of the chronological running order is spent on a hundred
and thirty of the five thousand years, and it is worth saying out loud why rather than letting the
numbers imply it.

**The record is not flat and a plan that pretends it is teaches a shape the sources cannot support.**
For the fourth century there are a handful of stelae, a Chinese annal and an archaeology; for the
twentieth there are two states' archives, a war fought by twenty countries, and a scholarship still
being argued. A collection that gave Goguryeo and the Park Chung-hee era the same thirty cards would
either invent detail about the one or throw it away about the other.

**And a modern deck is not the same as a modern bias.** What this plan refuses is not the weighting but
the direction of reading: the earlier decks are not a run-up. `ko-291 Goryeo` is not there to explain
`ko-424 Hangul`, and Silla's bone-rank system is not carded because it prefigures anything. Each period
is written as a place people lived in.

The one deck whose size is arithmetic rather than judgement is **The Three Kingdoms at 125**, the
largest pre-modern deck on the shelf. It is four polities, not one: Goguryeo, Baekje, Silla and Gaya
each get their own subdeck, and twenty-five to thirty cards apiece is thinner than it looks.

## Six decisions this plan forced on the tree

**One: Gaya is a subdeck, not a paragraph inside Silla.** Fifteen cards, beside Goguryeo's thirty and
twenty-five each for Baekje and Silla. The period's own name comes from the *Samguk sagi* — *samguk* is *three
kingdoms* — so filing Gaya under the kingdom that absorbed it would let a twelfth-century title decide a
fourth-century tree. It is small because the evidence is small, not because it is an appendix.

**Two: Balhae shares a deck with Unified Silla and the deck is named for both.** The alternative names
are the argument: calling the period *Northern and Southern States* asserts that Balhae was Korean, and
calling it *Unified Silla* asserts that the unification was complete. `ko-279` cards how Korean, Chinese
and Russian historiography each place Balhae, and `ko-280` cards the question itself — **whether Balhae
was a Korean state is a line in the list, not an assumption in the deck names.**

**Three: Joseon is split at the Imjin War, not at a reign.** Five centuries is too long for one deck and
the obvious cut is dynastic; the cut this plan takes is the one the society experienced. Early Joseon
runs to 1598 and Later Joseon opens on the recovery and the Manchu invasions, so the seven years that
emptied the countryside and burned the registers sit at the seam rather than in the middle of a deck.

**Four: culture is a deck at the end, and period-specific culture stays in its period.** `ko-culture`
carries what runs across the whole history — the language, the food, the family, the religions, the
diaspora. What belongs to one century stays there: the Three Kingdoms' Buddhism and tomb art are
`ko-201`–`ko-215`, Goryeo's celadon and the Tripitaka are in `ko-goryeo-culture`, Sejong's instruments
are in his own subdeck. **The test is whether a card would read the same in any century.** If it would,
it is culture; if it would not, it is history and stays put.

**Five: North and South get thirty-five cards each, and the relation between them gets twenty-five of
its own.** Inter-Korean relations filed under either state becomes that state's account of them, which
is exactly what the second scope rule forbids; `ko-reunification` is where the division, the summits,
the Kaesong complex and the family reunions live, and it is a subdeck rather than a tail on `ko-rok`.

**Six: the collection opens on the land and not on a founding myth.** `ko-land` is twenty cards of
geography, seas, mountains and where the people came from. Dangun is at `ko-047`, in Gojoseon, where he
belongs — and he is carded as **the story in one of its two thirteenth-century sources** (`ko-047`, the
*Jewang ungi*; the *Samguk yusa* is `ko-088`), as **a historical claim** (`ko-048`) and as **a modern
national symbol** (`ko-061`), because those are different subjects and running them together is how a
foundation myth gets taught as a date. (`ko-047` was first written as the general concept **foundation
myth**; that card was REMOVED on request in Sep 2026 and its line replaced. The *Jewang ungi* card was
written in Oct 2026, on request, and the deck is whole again. The glossary term `Foundation_myth` stays,
other cards linking it.)

## History, not commemoration — and the pulls

The standing rules apply and one of them does more work here than anywhere on the shelf: **no state's
account of its own actions is repeated as established fact, in any direction.** Four states are making
such accounts about this peninsula and all four are carded as accounts. **A contested figure is given as
a range with whose it is**, never the highest or lowest stated flat — the Korean War's civilian dead and
the number of women taken into the comfort stations are both estimated across very wide bands, and in
both cases the band is the fact. **Modern scholars are capped at two per collection**, and this
collection spends **one**: `ko-703 Sin Chaeho and nationalist history`, because his account became a
political programme. The second is deliberately unspent — the other historiographical cards name
schools, states and projects rather than people, which is the right level for them.

Five pulls will bend a card if nobody is watching for them.

**The national pull.** Korean history is conventionally written as the history of a single *minjok*, one
people continuous from Dangun to the present, and that framing is itself a product of the colonial
period it was forged against. It is a subject here (`ko-060`, `ko-061`, `ko-701`, `ko-703`), not a
voice. **Write about the peninsula's states, not about a nation that outlives them all.**

**The colonial pull, which runs both ways.** Japanese colonial scholarship argued that Korea was
stagnant, factional and dependent, and needed Japan to modernise it; the postcolonial answer inverted
each claim. Both are carded (`ko-726`–`ko-728`), and **the answer to a colonial thesis is the evidence,
not the mirror image.** `ko-684` on colonial modernity is the sharpest case: growth figures and
brutality are not alternatives, and a card that answers one with the other has changed the subject.

**The two states' pull.** Both Koreas write the twentieth century as their own legitimacy, and each has
a whole apparatus for it. `ko-857` cards the two claims side by side; `ko-819` and `ko-820` card DPRK
historiography and how to read a North Korean source; the ROK's older anti-communist historiography is
in `ko-726`'s neighbourhood and in `ko-725` on the reckoning with collaborators that did not happen.

**The Korean Wave pull.** A great many readers will arrive from `ko-974` and `ko-975`, and the
temptation is to write the previous nine hundred cards as their prologue. Refuse it. `ko-971`–`ko-975`
are five cards in a deck of a hundred and twenty, and the culture deck ends on `ko-1000 The Korean
diaspora` rather than on a chart position.

**The bridge pull.** Korea is routinely described as a bridge between China and Japan — a formula that
makes a country's history a fact about its neighbours'. Transmission is real and is carded where it
happened (Baekje and the Japanese court, the Tripitaka, printing, Neo-Confucianism), **but a card whose
subject is what Korea passed on has to be a card about Korea passing it on**, not about the recipient.

## Names, romanisation and dates

**Revised Romanization is the default** — Joseon, Goryeo, Silla, Gaya, Gyeongju, Jeju, Hangul — because
it is what South Korean institutions, museums and signage now use and what a reader will meet if they
look anything up. **McCune–Reischauer is what most of the scholarship is written in** (Chosŏn, Koryŏ,
Kyŏngju), so a card citing an older work will meet the other spelling in its own citation; that is
fine and is not to be silently normalised inside a quoted title.

**The exception is a name overwhelmingly established in English, which keeps its English form**: Seoul,
Pyongyang, Syngman Rhee, Park Chung-hee, Kim Il-sung, Yi Sun-sin, Chun Doo-hwan. **The rule is what a
reader will recognise, not what a table says**, and where the two spellings are both current the card
gives the other one once and moves on.

**Korean names are family name first** — Kim Il-sung is Kim; Yi Sun-sin is Yi — and the card should not
invert them to suit English word order. The surname **Yi** is romanised *Lee* by most of the people who
carry it and *Rhee* by one of them; use the form the person used.

**Dates before 1896 are lunar-calendar dates converted, and the conversion is not always clean.** Joseon
used the Chinese lunisolar calendar until the Gregorian calendar was adopted on 1 January 1896, so a
day-precise date from before then may be a lunar date presented as if it were Gregorian. **Where a
source gives a lunar date, say so or give the year alone**; a spuriously precise day is the same fault
as an invented one. Reign years are given as reign years where that is how the source counts.

**A period name is a convention and several of these are contested.** *Three Kingdoms* undercounts,
*Unified Silla* overstates, *Later Three Kingdoms* is a window of barely forty years, and the *Korean
Empire* of 1897–1910 is a thirteen-year state that most narratives fold into the annexation. Use them —
they are what the reader will meet — and card the convention where it does work (`ko-091`, `ko-280`).

## Sourcing

**Measured from this sandbox on 2026-08-28** — hosts move, so re-measure rather than trusting this list,
exactly as `docs/citation-plan.md`'s survey says.

**What answers with real content.** The Office of the Historian's recognition guide has
`history.state.gov/countries/korea` — which carries 1882 for the Treaty of Amity and Commerce and
**1905 for the end of diplomatic relations, with the date the American legation closed** — and
`countries/korea-south`; its Korean War milestone at `/milestones/1945-1952/korean-war` is real prose.
**There is no page for North Korea, and that absence is itself the fact the guide records**: the United
States has never recognised the DPRK, so a state whose whole history is in the modern decks is invisible
to Phase 3's most reliable source, exactly as `Taiwan` was. The **National Museum of Korea** serves
English pages under `www.museum.go.kr/site/eng/`; **38 North** answers for DPRK analysis; `archive.org`
answers and is searchable through `advancedsearch.php`.

**Two more 200-status error documents, which is the trap this survey exists for.** `www.jstor.org`
returns **200 with a 3 KB "Client Challenge"** page, and `muse.jhu.edu` returns **200 with "Verification
required!"** — so a script checking status codes will record both as reachable and every citation
written from them will be a citation nobody can open. **Grep the body for a word the article must
contain**, as the artefact plan's archive.org rule already says.

**What is shut.** `db.history.go.kr` (the National Institute of Korean History's database) answers
**400**; `english.cha.go.kr` and `www.khs.go.kr/eng` refuse the connection though the Korea Heritage
Service's root answers; `www.ohchr.org` is **403**, which closes the UN Commission of Inquiry report on
the DPRK; `www.tandfonline.com` is 403; `www.loc.gov` item paths are 403; `whc.unesco.org` is 403, as
already recorded. `folkency.nfm.go.kr` and `www.nl.go.kr` answer 200 and serve a JavaScript shell with
no prose in the HTML.

**The loss that matters most is `digitalarchive.wilsoncenter.org`, which refuses the connection.** The
Wilson Center's digital archive is the standard open collection of translated Soviet, Chinese and
North Korean documents on the war and on the DPRK, and without it the modern decks lose their best
primary source. **Say so on the card rather than reaching for a weaker claim**: where the document
cannot be opened, the card describes what the scholarship says about it and cites the scholarship.

**Two cautions specific to this collection.** A paywalled article is usually open at its **Europe PMC**
copy or in a university repository — the route `docs/glossary-citation-plan.md` records — and an
archive.org identifier must be **curled before it is cited**, never written from memory. And the
out-of-copyright Western books on Korea (Hulbert, Griffis, Gale and their contemporaries) are on
archive.org in full and are **evidence about their authors at least as much as about Korea**: they were
written by missionaries and by men in the employ of one government or another during the years the
peninsula was being taken, and a card that cites one is citing a colonial-era source. Use them for what
they witnessed, name what they were, and do not let them carry a judgement.

## What the first ten found (Sep 2026)

`ko-001`–`ko-010`, the whole of `ko-land`'s opening, are geography rather than events, and that decided
where they could be sourced from. Six findings are worth carrying into `ko-011` and beyond.

**Two open works reach subjects no statistical profile does, and both were found by accident.** The
*International Journal of Korean History* serves its **entire back run as open PDFs** under
`ijkh.khistory.org/upload/pdf/` — it carried early-Joseon local administration, Manchuria's place in
Korean history, and Jurchen-Manchu historiography, and it is the closest thing this sandbox has to a
Korean-studies library. And **Gari Ledyard's "Cartography in Korea"** (*The History of Cartography*
vol. 2 bk 2) is free in full from the University of Chicago Press at
`press.uchicago.edu/books/HOC/HOC_V2_B2/HOC_VOLUME2_Book2_chapter10.pdf` — 110 pages on Korean
geographical thought, the eight provinces, Mount Baekdu, geomancy and the siting of Hanyang. Reach for
both before searching.

**The national meteorological agency is unreachable and its own English climate page is not.**
`www.kma.go.kr` refuses the connection, and `web.archive.org`'s copy of `/eng/biz/climate_01.jsp`
carries the annual means, the precipitation totals, the changma's onset and length, the winter share and
the typhoon count — the whole national climate in one screen, from the body that measures it.

**More is shut than the plan's own survey recorded.** `www.mdpi.com` is 403, which closes a large
Korean-authored open-access literature on urban and heritage subjects; `koreascience.kr`, `accesson.kr`
(the *Korea Journal* archive), `www.kostat.go.kr` and the Korean government hosts generally refuse the
connection. What answers: `pubs.usgs.gov`, `data.un.org`, `api.worldbank.org` and `data.worldbank.org`,
`history.state.gov`, `digitallibrary.un.org`, `archive.org`, `press.uchicago.edu`, `nautilus.org`,
`www.kida.re.kr`, and the open science publishers — Frontiers, PLOS, Copernicus, Springer Nature's own
journals and Europe PMC.

**A figure a state reports and a figure an outside body can verify are different figures, and this
collection will meet that constantly.** `ko-008` is the first case: North Korea's magnesite is put at
about six billion tonnes by a South Korean study and called the world's second largest, while the USGS
says North Korean reserves cannot be verified from outside and its own world table lists no figure for
the country at all. The card gives both and names whose each is. Expect the same shape on every DPRK
number.

**A card whose answer is a place still needs an editorial choice of what the place IS.** Seven of the
ten plan lines were subjects rather than answer terms, and the answers chosen — Taebaek Mountains,
Baekdudaegan, Changma, Manchuria, Yellow Sea, magnesite, Eight Provinces — are recorded in the running
order above, with the line reworded to name them.

**And two of the ten had to be researched around a gap rather than into one.** No openable source here
states that the eight provinces were fixed in 1413 or replaced in 1896, so `ko-009` carries neither date
and rests instead on what Ledyard and the *IJKH* do state — the 1402 *P'altodo*, Taejong's
reorganisation of counties and prefectures, the 1424–25 survey of all 334 districts, the 1432
monograph. **Write the card round what the sources bear**; a date nobody can check is the one thing the
apparatus exists to prevent.

## What the second ten found (Sep 2026)

`ko-011`–`ko-020` finish `ko-land`, and they leave the geography behind half way through: the last six
are population, language, frontier and periodisation, which are argued about rather than measured. Five
findings.

**A plan line can name a topic that cannot be written, and the honest answer is to replace it.**
`ko-012` was *The origins of the name Korea*, and it cannot be carded here: the three natural answer
terms are already taken by cards further on (`ko-291` Goryeo, `ko-401` Joseon, `ko-634` the Korean
Empire), and the modern split between *Hanguk* in the South and *Chosŏn* in the North is in nothing
openable from this sandbox — `iias.asia` is behind Cloudflare and a full-text search of Europe PMC
returns bibliography and no prose. It was replaced by **the Han River**, which no line anywhere in the
thousand covered and which is the largest basin in the country. **The naming question belongs on
`ko-291`**, where Goryeo is the subject and the word's route into European languages is part of it.

**Three of Phase 3's habits do not transfer, and the replacements are the useful part.** `science.org`
is 403, so *Science Advances* is read at its **PMC copy**; `www.mdpi.com` is 403, so *Animals*,
*Plants* and *Entropy* are read the same way; and `link.springer.com` and `nature.com` behave
differently from each other, `nature.com` answering in full. **A DOI that 403s is usually open one host
over** — resolve the PMCID with `search?query=DOI:"…"&resultType=core` at Europe PMC and cite that.
`brill.com` refuses its own DOI and serves the article at `brill.com/view/journals/…/article-p1_1.xml`.

**The *IJKH* back run is now the collection's spine and it is worth searching by Crossref rather than by
hand.** `api.crossref.org/journals/1598-2041/works` lists the whole journal with titles and DOIs, which
is how the Koryŏ–Khitan article behind `ko-016` and the Marxist-historiography article behind `ko-020`
were found; the PDF then sits at `ijkh.khistory.org/upload/pdf/ijkh-<vol>-<iss>-<page>.pdf`.

**A disputed island is keyed under the neutral name and reached by both partisan ones.** The card
answers **Dokdo**, which is what a reader of a Korea collection will meet; the glossary term is
`Liancourt_Rocks` with `Dokdo` and `Takeshima` as aliases, because the glossary is shared with the Japan
collection and a term is deck-agnostic by rule. The same reasoning does NOT apply to the rivers: the
card and the term both head **Amnok River**, with `Yalu` an alias, since that is Folio's own name for it
and the plan's own line says so.

**And `Periodization` is the first term this collection has added that is not about Korea.** The card is
about Korean periodisation and the term had to be written about periodisation, which is what a shared
glossary means; it takes the geological time spiral for its picture and says nothing about Goryeo. Expect
more of these: `Chronology`-shaped concepts arrive through a national collection and belong to nobody.

**Nine more terms shipped with them** — `Koreans`, `Han_River_(Korea)`, `West_Liao_River`,
`Koreanic_languages`, `Goryeo_long_wall`, `Amnok_River`, `Jeju_Island`, `Liancourt_Rocks` and
`Periodization` — with `Pyongyang` reused, which the batch-1 finding about checking first had already
taught. **`Han_River_(Korea)` carries the parenthetical deliberately**: a parenthetical key claims no
bare name (`bareTaken` in `buildGlossIndex`), so it cannot capture the Chinese Han River or the Han
dynasty, and it is reached by `Hangang` and by hand-written links.

**One card ships without a picture and the reason is stated rather than hidden.** `ko-013` *Koreans* has
no illustration: what Commons offers for a people is a shop rack of hanbok, a Seoul shopping alley or a
politically specific crowd, and none of the three depicts the Koreans of both states without privileging
one costume, one city or one moment. A population pyramid exists for each state separately and for
neither together. **Ship without one and say so**, rather than installing a picture that makes a claim
the card does not.

## What the third ten found (Sep 2026)

`ko-021`–`ko-030` open `ko-prehistory`, and the batch was decided by one discovery.

**THE WHOLE BACK RUN OF *ASIAN PERSPECTIVES* IS OPEN, AND IT IS THE SPINE OF EVERY PREHISTORY CARD THIS
COLLECTION WILL WRITE.** The University of Hawai'i Press journal — the leading English-language journal
on East Asian archaeology — deposits its articles in **ScholarSpace**, the university's repository, and
they are free PDFs. `muse.jhu.edu`, which its DOIs resolve to, is shut here; the repository is not.
Search it through its DSpace API rather than its web UI, which is a JavaScript app:
`scholarspace.manoa.hawaii.edu/server/api/discover/search/objects?query=<terms>` returns items with
their UUIDs, `…/server/api/core/items/<uuid>` gives the durable **handle**, and
`…/server/api/core/items/<uuid>/bundles` leads to the PDF. **Cite the handle**
(`https://hdl.handle.net/10125/<n>`), which is permanent and resolves to a real item page, rather than
the bitstream UUID, which is not. *Asian Perspectives* 54, no. 1 (2015) is a whole special issue on
Korean prehistory and carried five of this batch's sources on its own.

**Two card answers were renamed to keep an adjacent pair from being one word apart.** The plan's
ko-023/ko-024 and ko-029/ko-030 each pair a period with the pottery it is named after, so the obvious
answers would have been *Jeulmun period* beside *Jeulmun pottery* and *Mumun period* beside *Mumun
pottery* — two cards in a row whose blanks differ by a single word. They ship as **Jeulmun period** and
**comb-pattern pottery**, **Korean Bronze Age** and **Mumun pottery**, which is also how the literature
in fact talks: *jeulmun* means comb-pattern, and both cards say so.

**A DIG DATE IN A DATE LINE IS THE FAULT `CLAUDE.md` WARNS ABOUT AND IT FIRED HERE.** `ko-022`'s date
line opened with `Found | 1978`, which is right about the discovery and made the card sort at **1978
CE**, at the wrong end of a deck running from 350,000 BP — `cardYears` reads the largest plain year it
can find. It now reads `Deposits | up to c. 350,000 BP`, and `ko-026` lost its `Excavated | from the
1960s` for the same reason, both discovery facts living in the abstract where the history-focus rule
puts them. **Read a new card's sort year back through `cardYears` before committing it**; nothing in the
pipeline reports this.

**The genuine disagreement in this deck is whether Bronze Age farming grew out of Neolithic farming, and
it is carded rather than settled.** Counting pit houses against radiocarbon dates shows sedentary
millet-growing settlements rising through the late fourth millennium BCE and almost vanishing from
central and southern Korea after the late third, which is evidence for a break; a comparable decline in
Japan at the same time has been linked to a wider northern Eurasian downturn. `ko-023`, `ko-025`,
`ko-027` and `ko-028` all state the two models and say which way the counts point.

**Ten more glossary terms shipped with the cards** — `Paleolithic_Korea`, `Jeongok-ri`,
`Jeulmun_pottery_period`, `Comb-pattern_pottery`, `Pit-house`, `Amsa-dong`, `Foxtail_millet`,
`Paddy_field`, `Bronze_Age_Korea` and `Mumun_pottery`. Three of them are **general terms that arrived
through a Korean card** and are written generally, as `Periodization` was in the batch before:
`Pit-house`, `Paddy_field` and `Foxtail_millet` belong to nobody. `Paleolithic_Korea` follows the
existing `Neolithic_China` and `Bronze_Age_Italy` pattern rather than a Wikipedia slug, and is spelled
the American way to match `Paleolithic`, with `Palaeolithic Korea` as an alias — the spelling switch
carries `palaeo`/`paleo` both ways, so a reader sees whichever they have chosen.

## What the fourth ten found (Sep 2026)

`ko-031`–`ko-040` finish the Bronze Age half of `ko-prehistory` and open the Early Iron Age. **The
*Asian Perspectives* back run at ScholarSpace is still carrying the deck** — Bale and Ko on craft
production at Daepyeong, Kisung Yi on Bronze Age burial, Nelson on Songgungni — and it was joined by
two hosts worth keeping. **Copernicus publishes the ISPRS Archives openly**, and a 2025 paper on
digital documentation at Gochang is the only openable work found that states the 2000 World Heritage
inscription, `whc.unesco.org` being 403 here; **`nature.com` serves *Nature Communications*** and
carried the 2026 whale paper the Bangudae panel rests on. Against them, `science.org`, `www.mdpi.com`
and `link.springer.com` are all shut, the last serving a 3 KB "Client Challenge" with a 200 status.

**A GENERAL GLOSSARY TERM WRITTEN FOR ONE CONTINENT BREAKS THE MOMENT ANOTHER COLLECTION LINKS TO IT.**
`Dolmen` already existed, cited and inside the length band — and it described the European Neolithic
and nothing else, because Europe is where Folio had met dolmens before. Korea holds among the highest
densities of them in the world and `ko-033` is a card about exactly that, so the term was **rewritten**
rather than left: it now says what a dolmen is, gives Europe's earliest chambers and its reopening
practice, and names Korea's Bronze Age form, on four sources. **Before pairing a card with a term that
already exists, read the term** — `add-glossary.js` overwrites in silence, and a term that is right
about one continent reads as a definition rather than as a regional account.

**THE DIG-DATE FAULT FIRED AGAIN AND WAS CAUGHT BEFORE IT SHIPPED.** `ko-036`'s date line was drafted
with `Found | 1975`, the year the Songguk-ri slab tomb was discovered, which would have sorted a
Bronze Age card at 1975 CE exactly as `ko-022` sorted at 1978 in the batch before. Reading every card's
sort year back through the real `cardYears` is now the last thing done before `add-card.js` is run; all
ten come back negative, from −6000 for the shell midden to −300 for the two iron cards.

**Two more pairs of adjacent answers were renamed apart.** `ko-033` and `ko-034` would have been
*dolmen* beside *Korean dolmen sites*, and `ko-037` and `ko-038` *cast ironware* beside *Early Iron
Age*; they ship as **dolmen** / **Gochang** and **cast iron** / **Early Iron Age**. `ko-038` could not
take *proto-Three Kingdoms*, which `ko-077` holds, and `ko-040` was kept as **rock art** in general
with Bangudae reserved for `ko-041`.

**`ko-035` ships with no picture and the reason is that none exists.** Commons holds no photograph of a
Korean stone cist — every cist on it is European — and a German slab grave on a Korea card would say
something the card does not. The glossary term `Stone_cist` is deck-agnostic and takes one, since there
the European example is simply an example. The other nine cards are illustrated, and the contact sheet
earned its place again: the only Commons file named for the Liaoning dagger type is a **museum text
panel**, which passes every licence and size test and is a photograph of a paragraph.

**Nine more glossary terms shipped with the cards** — `Daepyeong`, `Liaoning_bronze_dagger`,
`Gochang_Dolmen_Site`, `Stone_cist`, `Songgungni`, `Cast_iron`, `Early_Iron_Age_Korea`, `Shell_midden`
and `Rock_art` — plus the `Dolmen` rewrite above. Four of them are **general terms that arrived through
a Korean card**, on the pattern the batch before established: `Stone_cist`, `Cast_iron`, `Shell_midden`
and `Rock_art` are written for anybody, each closing on what Korea's own evidence looks like.

## What the fifth ten found (Sep 2026)

`ko-041`–`ko-050` close `ko-prehistory` and open `ko-gojoseon`, and they are the first cards in this
collection whose subject is a written record rather than a site. That changed where the sources came
from. The *Asian Perspectives* back run still carries the archaeology — Park on buffer-zone trade,
Blackmore on the Han–Ye division, Rhee and colleagues on what crossed to Japan — but the Gojoseon and
Dangun cards rest on the ***International Journal of Korean History***, whose whole run is open, and
which is best searched through **`api.crossref.org/journals/1598-2041/works`** rather than by hand.
Nine of its articles are cited here. Against them, `journals.openedition.org` is behind the Anubis wall
again, `www.journals.uchicago.edu` is 403, and JSTOR, De Gruyter and Project MUSE all answer a challenge
page with a 200 status, which rules out the one modern monograph on the *Samguk yusa*.

**THE PLAN'S TWO-SCHOLAR CAP DECIDED A CARD, AND IT DECIDED IT AGAINST THE OBVIOUS ANSWER.** `ko-048`,
"the Dangun myth as history", wants to be a card about **Ch'oe Namsŏn**, who built an account of Korean
origins around Dangun under colonial rule; there is an open article about exactly that. But this plan
spends its one scholar on `ko-703` and says the remaining historiographical cards should name schools,
states and projects rather than people. So `ko-047` takes the general concept, **foundation myth**, and
`ko-048` takes **Dangun** himself, with Ch'oe Namsŏn cited and described in a clause rather than carded. (That
`ko-047` was REMOVED on request in Sep 2026 and its line replaced with the *Jewang ungi*, written Oct 2026 —
see the sixth scope decision. The work's own text, its 1287 memorial and its colophons are open in the
National Institute of Korean History's database, `db.history.go.kr/id/mujw_…`, which answered in Oct 2026,
and the chronicle and gazetteer entries on its author are open in `db.itkc.or.kr/dir/node?dataId=…`.)
**Read the collection's own scope rules before choosing an answer term**; the cap is not a style
preference, it is what keeps a history collection from becoming a historiography one.

**A MYTH'S OWN NARRATIVE TURNED OUT TO BE THE HARDEST THING TO CITE.** Everything openable about Dangun
is about how the figure has been USED — the era counted from 2333 BCE, the national foundation day, the
religion founded in 1909 — and nothing reachable tells the story. What tells it is **Hulbert's *The
Passing of Korea*, 1906, on archive.org**, which sets out the bear, the tiger, the garlic, the cave and
the twenty-one days as they were then told, and flags them as legend in the same breath. That is the
artefact pass's rule arriving in another subject: **where the modern synthesis is shut, the standard
period work is open, and for a traditional story a period telling is the right kind of source anyway.**

**`ko-045`'s answer term is the concept the rest of the deck rests on.** An *archaeological culture* is a
named bundle of artefact types, invented in Europe early in the 20th century and brought into Korean
archaeology by Japanese colonial scholars; because the people of the past cannot be read off their
objects, the name came to stand for a whole way of life and then for a real ethnic group. A guest
editor's introduction in the *IJKH* says so outright, and a critical review in *Asian Perspectives*
shows the criteria dividing central Korea between two "peoples" failing under examination. Carding the
concept is the honest way to give the reader the tool the previous twenty-four cards were using.

**Three cards ship with no picture and the reason is the same each time: the subject has no view.**
`ko-042` is a region spanning four countries, `ko-043` a corridor, `ko-045` a concept — and what Commons
offers for the first two is satellite scenes, Admiralty charts and, twice over, a **museum text panel**,
which is the fault the contact sheet caught in the batch before and caught again here. The other seven
are illustrated, `ko-041` by a full-size replica of the Bangudae panel rather than the cliff itself,
since at the size a card draws a picture the original reads as a bare rock face and the replica reads as
whales and boats. The card says it is a replica.

**Ten more glossary terms shipped with the cards** — `Bangudae`, `Northeast_Asia`, `Liaodong`,
`Yayoi_period`, `Archaeological_culture`, `Gojoseon`, `Foundation_myth`, `Dangun`, `Shiji` and
`Liao_River`. Four are **general terms that arrived through a Korean card**, which is now the settled
pattern of this collection: `Northeast_Asia`, `Archaeological_culture`, `Foundation_myth` and
`Yayoi_period` are written for anybody, and `Shiji` will be wanted by the China collection before long.

**One plan line is left needing attention.** `ko-058` is "The Han conquest of Gojoseon" and `ko-059` "The
fall of Wanggeom-seong", which are the same event twice; whoever writes that batch will have to split
them or drop one, and `ko-050` has taken the Liao River rather than Wanggeom-seong partly to leave that
name free.

## What the sixth ten found (Sep 2026)

`ko-051`–`ko-060` take the Gojoseon deck through to the Han conquest, and they are the batch in which
the collection's own scope rules did the most work.

**THE PLAN'S OWN LINE HAD TO BE SPLIT, AND THE BATCH BEFORE THIS ONE SAW IT COMING.** `ko-058` is "The
Han conquest of Gojoseon" and `ko-059` "The fall of Wanggeom-seong", which as written are the same
event twice. They ship as **Emperor Wu of Han** — who ordered the war and why, and what the commanderies
that followed were — and **Wanggeom-seong**, which is about the CAPITAL: the one clause of the *Shiji*
that names it, the identification with Pyongyang, and the household register and seals that make the
identification stick. Two cards on one event work only if one of them is about a place.

**THE HARDEST SOURCING PROBLEM WAS THE EIGHT PROHIBITIONS, AND IT WAS SOLVED BY A SECOND HULBERT.** No
modern openable work sets out Chosŏn's law code; DBpia is paywalled, the *Korea Journal* is open access
and serves no full text this sandbox can read, and the *Journal of Gojoseon & Dangun Studies* is behind
the same wall. **Hulbert's *The History of Korea*, vol. 1 of 1905, is on Project Gutenberg** and gives
all three surviving articles — death for murder in the manner of the crime, grain for injury in a brawl,
enslavement for theft with a redemption payment — and says plainly that the other five were never
recorded. The same volume carries the Gija tradition, King Jun's flight and the Yan frontier. **When the
modern literature is shut, ask whether the period work is on Gutenberg rather than only on archive.org**;
the Gutenberg HTML also carries page anchors, which is how these citations got their page numbers.

**AND THAT NEARLY BROKE A RULE THE PIPELINE CHECKS.** `ko-053` first shipped with three Hulbert
citations of five, which `check-cards.js` refuses as one witness carrying a card; the third was
re-pointed to the *Asian Perspectives* account of King Jun's displacement. **A period source that
answers everything is exactly the one to watch the concentration on.** The same pass caught a worse
fault by hand: the second Hulbert citation had been reused from the existing `hulbert` entry, whose page
range 337–38 belongs to a different claim entirely — the passage the card actually rests on is page 70.
**A reused source key carries its page numbers with it, and they will be wrong.**

**A GLOSSARY KEY WAS DELIBERATELY NOT GIVEN ITS BARE NAME.** `Yan_(state)` is keyed with the
parenthetical, which claims no bare surface, and takes "state of Yan" and "Yan state" as aliases
instead. Measured over the shipped corpus, 33 of 34 bare occurrences of *Yan* are the state and the 34th
is **Yan'an** in a China geography card — and the auto-linker's boundary test treats an apostrophe as a
boundary, so claiming the bare name would have put one wrong link on a card nobody was editing. Losing
"the Yan" as a link is the cheaper half of that trade.

**Two figures were removed for being uncited rather than for being wrong.** Emperor Wu's reign dates and
Yan's destruction in 222 BCE are both uncontroversial and neither is in any source this batch can open,
so the card and the term say "at the end of the 2nd century BCE" and "late 3rd century BCE" instead. A
date line is not marker-cited, which makes it the easiest place in a card to assert something nothing
carries.

**Ten more glossary terms shipped with the cards** — `Yemaek`, `Eight_prohibitions`, `Gija`,
`Wiman_Joseon`, `Gijun`, `Yan_(state)`, `Knife_money`, `Emperor_Wu_of_Han`, `Wanggeom-seong` and
`Minjok`. Three will be wanted by other collections before long: `Yan_(state)`, `Knife_money` and
`Emperor_Wu_of_Han` are China's as much as Korea's, and are written so.

**`ko-052` and `ko-055` ship with no picture.** A law code and a displaced king have nothing to
photograph, and Commons holds no image of either. `ko-053` does have one, and it is the find of the
batch: a **1927 photograph of the tomb shown for Gija outside Pyongyang**, from a Japanese survey series,
whose own caption says the enclosure holds his cap and sword rather than his bones.

## What the seventh ten found (Sep 2026)

`ko-061`–`ko-070` finish the Gojoseon deck, and the sources changed shape again: this is the first
batch carried mostly by the *International Journal of Korean History* and by two Asian Perspectives
pieces that are not research articles at all — a **book review** and an **obituary**. McBride's review
of Byington's *The Ancient State of Puyŏ* is the only openable account of Buyeo found anywhere, and it
carries the Songhua setting, the Xituanshan antecedent, the 346 CE destruction and the Goguryeo and
Baekje claims on its name. **A review of a book you cannot open is not a substitute for the book, but
where the book is shut it is a citable summary by a specialist** — and it must be cited as a review, of
that book, by that reviewer, which is what the entry says.

**THE NORTH'S CLAIM IS CARDED AS A CLAIM, AND THE DATE LINE IS WHERE THAT NEARLY WENT WRONG.**
`ko-062` first shipped with a row reading `Claimed date | c. 3000 BCE`, which `cardYears` reads, so the
card sorted at 3000 BCE — at the very head of the deck, with Folio's own chronology quietly asserting
the DPRK's dating of Gojoseon. It now sorts at **1993**, the year of the excavation, which is the date
the card is actually about. **A date line is an assertion about when the card's subject happened, and on
a card about a claim that is the year the claim was made.**

**Five of the ten had to be lengthened and five date lines had to be rewritten**, all for the same
underlying reason: a card about a concept or a people has fewer hard numbers in it than a card about an
object, and both the word count and the sort year come under pressure. Four rows had a label and no
figure at all — "Succeeds the Liaoning type", "Becomes Baekje" — and were turned into unlabelled
continuation lines, which is what `date-line.js` requires and what reads better anyway.

**ko-065 takes a concept the plan did not name, and it costs a later card.** "Buyeo society and
kingship" has no openable source for the four animal-named offices or the harvest festival, and what the
reachable literature does carry is Byington's central argument: Buyeo as **secondary state formation**,
a state pushed into being by the Yan and Han incursions beside it, in two phases, with its migration
legends re-read as later claims to legitimacy rather than as memories of arrival. That is a better card
than a list of offices nothing supports — but it means **`ko-078`, "State formation in early Korea",
must take a different answer term when it is written**, the way `ko-058` and `ko-059` had to be split.

**`ko-067` and `ko-068` ship as *Samhan* and *Mahan*, one letter apart, deliberately.** The
adjacent-answers rule exists to stop a reader meeting two blanks whose answers differ trivially in
MEANING; these two are the pair the cards exist to distinguish — the three Han collectively, and the
largest of them — and each question says which is wanted. Recording it here so the next session does not
"fix" it.

**Ten more glossary terms shipped with the cards** — `Taejonggyo`, `Tomb_of_Dangun`,
`Korean-style_bronze_dagger`, `Buyeo`, `Secondary_state_formation`, `Okjeo`, `Samhan`, `Mahan`, `Soguk`
and `Dongyi`. `Soguk`'s alias list was cut back before it shipped: "small polity" is ordinary English and
would have auto-linked in any collection describing any small polity anywhere, which is `Life_(biology)`'s
lesson in another subject.

**`ko-065` and `ko-066` ship with no picture.** A concept has nothing to photograph, and Commons holds no
image of the north-eastern coastal strip that the Okjeo occupied. The find of the batch is `ko-070`'s: a
printed page of the **Wei Zhi**, the section of the *Sanguozhi* that carries the account of the eastern
peoples and is the single source most of this deck rests on.

## What the eighth ten found (Sep 2026)

`ko-071`–`ko-080` open `ko-commanderies`, and the batch's finding is about the SOURCE BASE rather than
about any one card. Six or seven works had been carrying most of the Gojoseon deck, which is the
concentration the Greece audit warns about; this batch deliberately went looking for new ones and found
four, of which two are the batch's best sources. De Benedittis on the hybridization of Nangnang culture
(*IJKH* 27.1) carries the archaeology of the Lelang tombs, the lacquer, the census households and the
colonial survey history in one article; Dayang O and Gimin Kim on Chinbŏn (*IJKH* 31.1) quotes the
*Hanshu* passage naming all four commanderies and sets out the northern, southern and migration theories
of where Chinbŏn stood. **DOAJ is what found both** — searching it by subject returns IJKH articles with
their direct PDF paths attached, which is faster than the Crossref journal listing and turns up the
2025 and 2026 issues the listing buries.

**TWO OF THE FOUR NEW SOURCES ARE DELIBERATELY NOT ABOUT KOREA.** `ko-078` is *the chiefdom* and `ko-080`
is *prestige goods*, and both are anthropological concepts rather than Korean facts — so they are cited
to Junker on Philippine chiefdoms and D'Altroy's comments on complex early societies in Asia, which
define the terms in general and are what a deck-agnostic glossary entry needs. **A concept card takes a
source about the concept, not a source about the collection.** The Korean half of each card is carried by
the Korean works beside them, and Pak's review of Barnes's *State Formation in Korea* supplies the
chiefdom-to-state framework as it was actually applied to Joseon, Jin, Goguryeo, the Samhan, Gaya,
Baekje and Silla.

**THE PLAN'S `ko-080` WAS RENAMED, AND `ko-078` COULD NOT TAKE THE TERM THE PLAN IMPLIED.** Batch 7 spent
*secondary state formation* on `ko-065`, and this file said then that `ko-078` would need a different
answer term; it takes **the chiefdom**, which is the concept the whole argument is conducted in. That
pushed `ko-079` off *chiefdoms to kingdoms* as an answer and onto **Xuantu**, the commandery whose
pressure is the strongest published explanation of how Goguryeo became a kingdom — which is the same card
in a Korean coat. `ko-080` then had nothing left to say about kingship that its sources carry, so the
line is now *Kingship and prestige goods in early Korea* and the answer is **prestige goods**: how a
leader without a bureaucracy made himself one is a question the archaeology can actually answer.

**FOUR OF THE TEN SHIP WITHOUT A PICTURE, WHICH IS THE MOST OF ANY BATCH HERE, AND THE CONTACT SHEET IS
WHY.** `ko-078` and `ko-080` are concepts whose every concrete example is a picture that belongs to
another card — a gold crown is the Silla deck's, a lacquer basket is `ko-073`'s. `ko-076` *Micheon* has
no portrait, no monument and no openable image of the 314 conquest; the Goguryeo capital photographs
Commons offers are a municipal park and, at Wunu Mountain City, **three site interpretation panels**,
which is the same fault the sheet caught twice in earlier batches. `ko-079` *Xuantu* had a map, and it was
rejected for saying less than `ko-071`'s map standing two cards away — a hatched ellipse on a blank base —
though it is good enough for the glossary term, where nothing stands beside it. **A picture is rejected
against its neighbours, not on its own.**

**AND THE DUPLICATE-PICTURE CHECK EARNED ITS KEEP AGAIN.** `ko-077`'s first picture was the bird-shaped
proto-Three Kingdoms vessel, which `ko-067` *Samhan* already carries — the two cards are about
overlapping subjects, so the same search returns the same object. `check-cards.js` refused it, and the
replacement is better than the original: 1st-century iron tools from Gimhae, Jecheon and Gyeongju, which
illustrate the sentence the card actually makes about iron spreading through the period.

**AND THE AUTO-LINK AUDIT CANNOT SEE THE FAULT IT IS CLOSEST TO.** `check-gloss-links.js` reports 161
findings over the whole corpus, and neither the ten new cards nor the ten new terms account for one of
them — the count is identical before and after. But `Lacquerware` still needed rewriting: `gc-018`
*Shanxi* says Pingyao's lacquerware "is still made", which auto-links into a term whose third sentence
talked only about Korean tombs. That is batch 4's `Dolmen` finding exactly, and **the audit is blind to
it, because it matches on a term's TAGS** and this one is tagged `asia, china` rather than `korea`.
What found it was a direct sweep of what each new surface actually matches across the corpus, which is
two minutes of work and should be the last step of any batch that adds a general term: **ask which cards
in other collections will now link to it, and read the term as one of those readers.**

**Ten more glossary terms shipped with the cards** — `Han_commanderies`, `Lelang`, `Lacquerware`,
`Bronze_mirror`, `Lelang_location_debate`, `Micheon_of_Goguryeo`, `Proto-Three_Kingdoms_period`,
`Chiefdom`, `Xuantu_Commandery` and `Prestige_goods`. **`Lelang_location_debate` has no Wikipedia article
behind it**, unlike most keys here, and is named for the argument rather than for a person because the
collection's two-scholar cap is spent on `ko-703` and the plan asks the remaining historiographical cards
to name schools, states and projects. A `Sekino_Tadashi` card would have been the obvious alternative and
is exactly what that rule exists to prevent.

## What the ninth ten found (Sep 2026)

`ko-081`–`ko-090` finish `ko-commanderies`, and four of them are about TEXTS rather than events — the
*Samguk sagi*, the *Samguk yusa*, the *Sanguozhi* and the practice of reading them. That is where the
batch's findings are.

**TWO ADJACENT CARDS COULD NOT BOTH BE NAMED FOR THEIR BOOK.** The plan gives `ko-087` the *Samguk
sagi* and `ko-088` the *Samguk yusa*, whose titles differ by one word — exactly what the
adjacent-answers rule exists to prevent, and worse than batch 7's *Samhan*/*Mahan* pair, where the two
cards exist to distinguish those names. So `ko-088` is answered by **Iryeon**, the monk who compiled the
*yusa*, and the book has a glossary entry of its own without being any card's answer. **A card about a
work can be carded through its maker when the title is the problem.**

**A DATE LINE THAT NAMES A PERSON DATES THE CARD TO THAT PERSON.** `ko-087` first shipped with a second
row reading `Compiler | Kim Busik, 1075 – 1151`, and `cardYears` takes the minimum, so the card about a
book completed in 1145 sorted at **1075**, thirty years before it was written. The row is now an
unlabelled continuation with no years in it. This is the fourth distinct way a date line has produced a
wrong sort year in this collection — after a dig date, a claimed date and a stray era marker — and the
answer is the same each time: **read the sort year back through `cardYears` before committing.**
`ko-083` was caught in the same pass: `357 and 408 CE` yields only 408, because an era marker carries
leftwards across a RANGE and not across "and". Written `357 CE and 408 CE` it yields both.

**THE SOURCE BASE WIDENED AGAIN, AND THE ROUTE WAS THE SAME ONE.** Searching DOAJ and the Crossref
journal listing by subject produced three more *IJKH* articles that carry cards on their own: Bonggeun
Kim on the Hagoseongja earthen fortress (`ko-081`), Sebastian Müller on the monumental mounds at
Gyeongju (`ko-085`), and Maurizio Riotto on the monk Ariyabalma, which is nominally about a Silla pilgrim
and is in fact the batch's best account of **how the three early Korean sources are read against each
other** — it supplies the *Samguk sagi*'s completion in 1145, Iryeon's dates, the five books of the
*yusa* and the *Haedong goseung jeon* of 1215. **An article about one obscure figure can be the best
available account of the method used to study him.**

**AND THREE CLAIMS WERE CUT BECAUSE THE SOURCES DID NOT CARRY THEM.** A first draft of `ko-087` described
the *Samguk sagi*'s internal arrangement into annals, treatises and biographies on the Chinese model;
none of the openable sources says so, and it now claims only the annals, which they do. A draft of
`ko-088` explained the *Samguk yusa* by the Mongol invasions citing an article that never mentions the
book — Kim Soo-ja's does, in one sentence, and carries it now. And `ko-086` was drafted saying that
*shamanism* is a modern term borrowed from Siberian ethnography that no ancient source uses, which is
true and is in nothing openable; what Nelson's review of the Korean literature does say is that the
resemblance between these bronzes and present-day shamans' equipment is an interesting observation
needing more systematic evidence, and that is both citable and a better sentence. **The plausible
sentence you cannot cite is the one to rewrite, not to keep.**

**Eleven glossary terms shipped with the ten cards** — one more than the pairing rule requires, because
`Samguk_yusa` deserves an entry whether or not a card is named for it. **The surface sweep that batch 8
made a standing step came up clean**: of the new terms only `Armour` reaches outside Korea, and its 18
matches in the Greece and Rome collections are all genuine, with the Korean detail a trailing example
rather than the sentence's subject. **`Armoury` and `armourer` do not match**, the auto-linker's boundary
test requiring a non-letter after the surface — which is why a first count of 19 Greek hits was really 18.

**Four cards ship without a picture** — `ko-081`, `ko-084`, `ko-087`, `ko-090`. Commons has no photograph
of a Korean iron ingot, no image of the Hagoseongja fortress, nothing of the *Samguk sagi* above 750
pixels, and nothing at all for a method. The one that stings is the ingot, since the object is the card.

## What the tenth ten found (Sep 2026)

`ko-091`–`ko-100` open `ko-tk`, and the batch is unusual in that eight of its ten answer terms are
CONCEPTS, PRACTICES OR CLASSES OF OBJECT rather than people, places or events — investiture, the
tributary system, indirect rule, genealogy, the epitaph, the wooden tablet. That is what a period
overview deck is made of, and it produced the batch's two findings.

**EIGHT OF TEN FIRST SORTED AS TIMELESS, WHICH WOULD HAVE EMPTIED THE DECK'S CHRONOLOGY.** A concept
card ships with no date line and `cardStartYear` returns 0, which is right for `ko-078 chiefdom` sitting
among dated cards and wrong when it is most of a deck. Four of the eight turned out to have a real
anchor their sources state — Baekje's capital at Hanseong to 475, the Tang epitaphs after 660, the Wa in
the Chinese records from about 200, the Seongsan tablets of the 6th and 7th centuries — so they carry a
date line AND `undatable: true`, which is the `ko-073 lacquerware` shape: the deck orders them, and
Timeline still never asks a reader to place a practice. **Before accepting a timeless card, ask whether
the SOURCES date the thing even though the term does not.**

**THE ADJACENT-ANSWERS RULE AND THE PAIRING RULE BOTH CHANGED A CARD.** `ko-098` was going to be
*aristocracy*, and `Aristocracy` already exists — cited to Aristotle and Polybius, and linked from
eleven Greece and Rome cards. Pairing with it was allowed and would have been wrong in the other
direction: a Korean card would send its reader to a Greek constitutional theory. The card takes
**genealogy** instead, which is what the evidence is actually about. **A term that already exists
satisfies the pairing rule only if it says what the new card needs.**

**THE SURFACE SWEEP CAUGHT TWO TERMS BEFORE THEY SHIPPED, WHICH IS THE FIRST TIME IT HAS PAID IN
ADVANCE.** `Epitaph` was drafted with its second and third sentences about Korean exiles in Tang China,
and five cards in the Greece, Rome and World History collections use the word for a Greek verse epitaph
or the inscription of Ahiram. `Genealogy` was worse: eleven cards outside Korea use it, ten of them for
Hesiod's *Theogony* and the heroic pedigrees of Argos and Acragas. Both were rewritten so the general
sentence comes second and the Korean evidence third. **The lesson is batch 8's, arriving one step
earlier: sweep the surfaces BEFORE installing, not after.**

**Ten glossary terms shipped with the cards.** Four have pictures and four cards carry one: the
peninsula in 476, Samnyeon Sanseong, the Tomb of King Jangsu and two Silla wooden tablets. Six cards
ship without, all of them concepts — investiture, tribute, indirect rule, genealogy, the epitaph and Wa
have nothing to photograph that is not another card's picture.

**Three sources here are new and all three came from the same `IJKH` back run** — Nguyen Thi My Hanh on
tributary activity, Jong-Rok Lee on the sumyoje inscriptions, and Nari Kang on the Seongsan Fortress
tablets, with Junkyu Kim on Baekje's expansion, Dongmin Lim on the Ye family epitaphs and Kiheinarichika
Ueda on Koguryŏ diaspora genealogies. **The journal is now carrying the collection**, and the two
routes into it are DOAJ by subject and `api.crossref.org/journals/1598-2041/works`.

## What the eleventh to twentieth tens found (Nov 2026)

`ko-101`–`ko-200` were written in one session as ten parallel batches of ten, finishing `ko-tk` and filling
`ko-goguryeo`, `ko-baekje`, `ko-silla` and `ko-gaya`, with 92 glossary terms. Four findings.

**THE PRIMARY TEXTS ARE OPEN, ON WIKISOURCE.** `db.history.go.kr` still answers 400, but the literary Chinese
of the *Samguk sagi*, the *Samguk yusa*, the Chinese dynastic histories and the *Nihon shoki* is on
`zh.wikisource.org` (and the *Samguk sagi* on `ko.wikisource.org`), and Aston's *Nihongi* is on archive.org.
**The validator has no chip for Classical Chinese**, so these are tagged `[in Chinese]`, as earlier cards were.
The Encyclopedia of Korean Culture (`encykorea.aks.ac.kr`, searched through `/autocomplete?query=`) answers
with signed articles; its authors' names are Revised Romanization of the Hangul, not a form they chose.

**SCHOLARSPACE IS NOW BEHIND A BROWSER CHALLENGE.** Every `hdl.handle.net/10125/…` link (*Asian
Perspectives*) returns a 200 "Checking your browser" page, so no new citation was taken from it. **The
IJKH back run now carries the collection alone**; its tables of contents are at `/current/?vol=N&no=M`.

**FIVE PLANNED SUBJECTS WERE ALREADY ANSWERS ELSEWHERE, AND EACH CARD TOOK A NARROWER TERM.** `Goguryeo–Sui
War` is `cnh-351`, `Hakusukinoe` is `jp-081` (the Korean card answers *Battle of Baekgang*), `toraijin` is
`jp-055`, `retainer sacrifice` is `eg-064`, and the Gwansan battle was claimed by one batch and given up by
the other. **Two answers repeat across collections by design** — `ko-136 Baekje` beside `jp-054`, and
`ko-104 corvée` beside `cnh-717` — because each is the deck's own subject.

**LIVES WITH TRADITIONAL AGES.** The *Samguk sagi*'s reign counts run a year off the Gwanggaeto Stele's, Taejo
of Goguryeo is given 119 years, and the epitaph of King Muryeong counts his age the Korean way; the person
template computes Western ages from the dates, so where the two disagree the card's text names the source's
figure and the date line keeps the computed one. **The Atlas `places` ids were not derived for these cards**:
`migrate-places.js` needs `--fetch` for new Korean toponyms, and that run regenerates unrelated global files.

## What the twenty-first to thirtieth tens found (Dec 2026)

`ko-201`–`ko-300` were written in one session as ten parallel batches of ten, finishing `ko-tk-culture`
and filling `ko-unification`, `ko-unifiedsilla`, `ko-balhae`, `ko-latertk` and the first ten of
`ko-goryeo-found`, with 93 new glossary terms. **68 of the hundred lines were retitled** — most of these
decks were planned as abstract subjects ("The limits of unification", "Balhae culture"), and each card took
a named thing the sources carry instead. Four findings.

**THE SOURCE BAR IS TIERED BY DIFFICULTY**, not the authoring spec's flat 5–8: `add-card.js` wants 9 sources
at difficulty 1, 8 at 2, 7 at 3, 6 at 4 and 5 at 5. A writer briefed only from the spec meets it as a refusal.

**A LOCATOR IS ADDED AFTER THE CARD.** `add-card.js` refuses `{title, zoom}` without a fetched `at`;
`import-batch.js` strips it and runs `add-locators.js`, which refuses a person's card whose dot is labelled
with the person (give `name`, the place). Two sites have no locator on purpose: Maeso Fortress (disputed)
and the Tianmenling ridge (not securely located); Daewangam and the Longtoushan tombs found no coordinate.

**TWO PARALLEL BATCHES CHOSE THE SAME TERM TWICE** — Kim Heonchang's rebellion (`ko-265`, `ko-281`) and
Princess Jeonghye (`ko-269`, `ko-275`) — because adjacent decks plan overlapping subjects; `ko-281` became
King Hyegong and `ko-269` Gyeru. **Cross-check every batch's answers before importing any.** The
*Samguk sagi*, cited chapter by chapter, tripped `check-cards.js`'s modern-author rule, so Kim Busik and
Iryeon now stand with Sima Qian and Ban Gu in its `ANCIENT` list.

**HOSTS.** The *Goryeosa* and *Goryeosa jeoryo* are on zh.wikisource at `高麗史/卷一` (Arabic-numeral
paths are empty), the *Song gaoseng zhuan* at `宋高僧傳/卷04` and the *Samguk sagi* at `三國史記/卷12`
(not `卷第十二`). metmuseum.org now serves a security checkpoint, ich.unesco.org and sacred-texts.com a
challenge page, and the English Wikipedia API rate-limits ten writers at once. `migrate-places.js` without
`--fetch` still rewrites unrelated collections' places and the registry: keep only the new cards' rows and
rebuild `card-places.js` and `glossary-places.js` with `--install`.

## What the thirty-first to fortieth tens found (Dec 2026)

`ko-301`–`ko-400` were written in one session as ten parallel batches of ten, finishing `ko-goryeo-found` and
filling `ko-goryeo-state`, `ko-goryeo-culture`, `ko-goryeo-mongol` and `ko-goryeo-late`, with 94 new glossary
terms. **71 lines carry their answer after a dash** (`Goryeo's early institutions — Gukjagam`); `ko-364` was
first drafted as *Maehyang* and became *Nomupyeon* when the first could not reach its source bar. Four findings.

**ONE SOURCE PER NON-ENGLISH LANGUAGE.** The audit gate now refuses a second `[in Korean]` or `[in Chinese]`
source on a new card (`S.lang-cap`), so the habit of the earlier tens — three Encyclopedia of Korean Culture
articles and two *Goryeosa* chapters — is refused, and each card is one encyclopedia article, one primary text
and English for the rest. **The open English literature on Goryeo is thin**: Hulbert (1905), the Library of
Congress country studies on archive.org, Henthorn's *Korea: The Mongol Invasions* (1963), the IJKH back run and a
few open journal articles carry most of it, so most of these cards sit at difficulty 4–5. The gate also caps
an abstract's mean sentence at 28.5 words, which with the 270-word floor leaves a narrow band.

**IJKH THROTTLES A CRAWL.** `ijkh.khistory.org` reset every connection after the writers had walked its
tables of contents; the PDFs were read before that and stay cited. Fetch the one article, not the index.

**NAMES THE GUARDS MISREAD.** *An Hyang* tripped the leading-article rule (now in `ARTICLE_IS_NAME`, beside An
Lushan), and Goryeo writers named in a citation's author line (Jeong Ji-sang, Yi Gyubo) can trip the
modern-scholar check, so those cards name the role instead. **About half these answers have no English
Wikipedia article** — the Goryeo institutions are mostly carded nowhere in English — and four links were set by
hand (`ko-354`, `ko-355`, `ko-363`, `ko-374`). The Atlas `places` ids were again not derived.

## What the forty-first to fiftieth tens found (Dec 2026)

`ko-401`–`ko-500` were written in one session as ten parallel batches of ten, filling `ko-joseon-found`,
`ko-sejong`, `ko-confucian` and `ko-joseon-science` and opening `ko-imjin`, with 87 new glossary terms. **The lead
fixed every answer in the brief before the writers began**, so no two batches chose the same term; one still
drifted onto another's (`ko-422` tried *Veritable Records of Sejong*, which `ko-442` had taken, and became
*Yeomillak*). **71 lines carry their answer after a dash.** Four findings.

**TWO WRITERS WROTE TO THE REPO BY PASSING `--dry-run` TO TOOLS THAT HAVE NONE.** `add-glossary.js` and
`import-batch.js` ignore the flag and write; only `add-card.js` has a dry run. The stray writes were caught in the
working tree and reverted before anything was committed. **Brief a writer never to run either tool at all.**

**THREE FIXED ANSWERS COULD NOT REACH THE SOURCE BAR AND WERE REPLACED**: *Gongbeop* (no open English source;
KCI and koreascience refuse this proxy), *Honcheonsigye* (its only open English source redates it, the rest are
Korean papers) → *Heumgyeonggak*, and *hwacha* (no open English scholarship names it) → *chongtong*. *Panokseon*
reached the bar only with two English news reports beside Rockstein's Naval War College study, so it is the one card
here where the modern scholarship is under half.

**`sillok.history.go.kr` SERVES A FIREWALL PAGE**, so the Annals are cited from the Wikisource year pages
(`朝鮮王朝實錄/世宗實錄/…`). The modern-scholar guard matches any source author's SURNAME, so Joseon men named
Kim, Jeong or Sin (Kim Jong-seo, Jeong In-ji, Sin Suk-ju) were described by office where a source by a modern Kim,
Jeong or Sin was cited. *An Gyeon* joined *An Hyang* in `ARTICLE_IS_NAME`.

**EXISTING TERMS WERE REUSED**: Joseon, Hangul (which lost its *Hunminjeongeum* alias to the new term),
Gyeongbokgung, Taejo of Joseon, Sadae, Jurchen people, Cheugugi, Ōei Invasion (alias *Gihae Eastern Expedition*),
Toyotomi Hideyoshi, Imjin War, Siege of Busanjin and Veritable Records of Sejong. `Six_Garrisons` is the Northern
Wei towns, so Joseon's took `Six_Garrisons_of_Joseon`. Only Gyeongbokgung's Atlas place was added.

## What the fifty-first to sixtieth tens found (Dec 2026)

`ko-501`–`ko-600` finish the Imjin War, cover the Manchu invasions, court factions and Silhak,
and open the society and economy deck. Of the 100 answer terms, 97 are
new to the glossary. Yi Sun-sin and the Battle of Noryang share entries with `jp-400` and `jp-401`.
The embassies to the Qing in `ko-532` use `Joseon_missions_to_China`, which already has the alias
*yeonhaengsa* for `cnh-797`. Use *Prince Sado* in the prose since *sado* also means the Japanese
tea ceremony. An Jeong-bok joins An Hyang and An Gyeon in `ARTICLE_IS_NAME`.

`ko-601`–`ko-700` finish the society and economy deck, cover the opening of Korea, the Korean
Empire and colonial rule, and begin the resistance deck. These cards
add 79 glossary terms, revise 16 and share five unchanged entries. The Imo Incident in `ko-625`
is the soldiers’ revolt of 1882. The death of Crown Prince Sado in 1762 retains the separate
entry *Imo tragedy*. The Righteous Army movement in `ko-651` covers the years from 1895 to 1910,
while *righteous armies* also covers volunteers who fought during the Imjin War.

`ko-701`–`ko-800` finish the resistance deck, cover colonial society, division and the Korean War,
and open the North Korea deck. The 100 answers add 90 glossary terms and
update ten shared entries. The Manchurian guerrilla faction uses the existing `Guerrilla_faction` entry,
which also covers the name *partisan faction*.

The three changes of control in Seoul in `ko-757`, `ko-761` and `ko-766` have separate entries. For
September 1950 the date of the recapture follows the end of street fighting on 28 September.
The handover to the civilian government took place the following day. The estimates in `ko-776`
distinguish civilian deaths from total deaths. The Sinchon figure in `ko-779` is the North Korean
government’s claim. Accounts differ on responsibility for the killings.

`ko-801`–`ko-900` finish the North Korea deck, cover South Korea and inter-Korean relations,
and begin the language and Hangul deck. The 100 answers add 82 glossary terms and update
18 shared entries.

`ko-804` covers the famine and `ko-805` explains why estimates of excess deaths vary.
`ko-838` covers the Gwangju Uprising and `ko-839` the killing of civilians during its suppression.
`ko-882` examines the disputed Altaic hypothesis alongside the Koreanic family in `ko-015`.
`ko-887` explains the names of the alphabet in both states. Its invention is in `ko-424`
and the book explaining the letters is in `ko-425`.

`ko-901`–`ko-1000` finish the language and Hangul deck and fill the last four decks on religion,
art, literature and performance, and daily life. Each answer adds a glossary entry.

`ko-909` uses *gut ritual* to distinguish the ceremony from the anatomical term. The holiday
offerings in `ko-914` are a particular form of the ancestral rites in `ko-464`. The two ceramics
cards `ko-928` and `ko-929` explain how glazes and slips work, building on celadon, inlay and
buncheong in `ko-350`, `ko-351` and `ko-494`. The final card traces the migration and settlement
of the Korean diaspora. Its independence activism appears in `ko-708`.

## Living beside the other collections

**Six card titles are shared with collections already planned, and every one of them is deliberate.**
Three with Japan — `ko-646`/`jp-648` *The Japanese protectorate over Korea*, `ko-664`/`jp-716`
*Industrialisation in colonial Korea*, `ko-686`/`jp-721` *The Korean independence movement* — one with
the Second World War (`ko-856`/`ww2-957` *The division of Korea*), and two with World History
(`ko-291`/`wh-540` *Goryeo*, `ko-424`/`wh-725` *Hangul*).

**Write the pair deliberately, from the side the collection is about.** Japan's `jp-716` is a card about
what the Japanese empire built and why; Korea's `ko-664` is a card about what it did to the country it
was built in, and the two are not the same card with the nouns moved. The World History pair is
different again: `wh-540` and `wh-725` are one card each on a subject Korea gives twenty and
twenty-five, so the Korean versions are narrower and the World History ones are the survey.

**The glossary is nearly empty for this subject and that is the useful finding.** Checked against the
live `glossary.js` when this plan was written: **not one of the thousand topics matched an existing
key.** What existed nearby was `North_Korea`, `South_Korea`, `Seoul`, `Japan`, `China`, `Mongolia`,
`Longshan_culture` and `Rice_domestication` — five of them country terms from Phase 3 of the citation
pass — and there was no `Korea`, which was the first thing `ko-001` needed. (`Seoul` was missed off
that list and was there all along, which is why `ko-010` reuses it rather than writing a second one:
**the pairing rule is satisfied by a term that already exists, so CHECK before running
`add-glossary.js`, which overwrites in silence.**) Every other term this collection uses is written
from nothing, at the bar, in the same commit as its card. `ko-001`–`ko-010` added nine: `Korea`,
`Korean_Peninsula`, `Taebaek_Mountains`, `Baekdudaegan`, `Changma`, `Manchuria`, `Yellow_Sea`,
`Magnesite` and `Eight_Provinces_of_Korea`. Expect the glossary to grow faster here than anywhere
since Greece.

**Two surface collisions to watch when writing those terms.** `Han` is the Chinese dynasty, the Han
commanderies, the Han River through Seoul and the *han* of Korean aesthetics; `Jin` is already two
different Chinese states in the tree. **Give the narrower thing its own key and let the broader one take
the short alias**, and use `GLOSSARY_CASESENSITIVE` where a one-word Korean term is also an everyday
English word.

**The Library already holds the Joseon curriculum.** The *Analects*, the *Book of Rites*, the *Book of
Documents* and the *Classic of Poetry* are all on Folio's shelf, and they are exactly the texts a Joseon
examination candidate spent his life on. **`card.quote` is worth reaching for in `ko-confucian` and
`ko-sejong`** — a card about the examination curriculum can quote the curriculum. There is no Korean
text in the Library; if one is ever added, the front matter rule applies and `docs/library-books.md` is
where its findings go.

---
# The list

## Early Korea

### The land and its people — `ko-land`

    ko-001  Korea
    ko-002  The Korean peninsula
    ko-003  The Taebaek Mountains and the shape of the peninsula
    ko-004  The Baekdudaegan, Korea's mountain spine
    ko-005  The Korean climate and the changma
    ko-006  Manchuria and Korea's position on the continent
    ko-007  The Yellow Sea and the seas around Korea
    ko-008  Korea's natural resources, and magnesite
    ko-009  The Eight Provinces and the regions of Korea
    ko-010  Seoul and its setting
    ko-011  Pyongyang and its setting
    ko-012  The Han River and Korea's largest basin
    ko-013  The Korean people
    ko-014  The origins of the Korean population, and the West Liao River
    ko-015  Koreanic, the Korean language and its relatives
    ko-016  Korea's historical borders, and the Goryeo long wall
    ko-017  The Amnok and Duman rivers
    ko-018  Jeju Island
    ko-019  Dokdo and the islands question
    ko-020  How Korean history is periodised

### Prehistoric Korea — `ko-prehistory`

    ko-021  The Palaeolithic in Korea
    ko-022  Jeongok-ri and the Korean hand axe
    ko-023  The Korean Neolithic, the Jeulmun period
    ko-024  Jeulmun, or comb-pattern, pottery
    ko-025  Neolithic settlement in Korea, and the pit house
    ko-026  Amsa-dong
    ko-027  Early agriculture in Korea, and foxtail millet
    ko-028  The arrival of rice in Korea, and the paddy field
    ko-029  The Korean Bronze Age
    ko-030  Mumun pottery
    ko-031  Bronze Age society in Korea — Daepyeong
    ko-032  Korean bronze daggers — the Liaoning bronze dagger
    ko-033  Dolmens
    ko-034  The Korean dolmen sites — Gochang
    ko-035  Bronze Age burial in Korea — the stone cist
    ko-036  The Songgungni culture — Songgungni
    ko-037  The introduction of iron to Korea — cast iron
    ko-038  Iron Age Korea — the Early Iron Age
    ko-039  Shell middens and coastal life — the shell midden
    ko-040  Rock art in Korea
    ko-041  Bangudae petroglyphs — Bangudae
    ko-042  Prehistoric Korea and its neighbours — Northeast Asia
    ko-043  Contacts with the Liaodong region — Liaodong
    ko-044  Contacts with the Japanese archipelago — the Yayoi period
    ko-045  What archaeology can and cannot say about early Korea — the archaeological culture

### Gojoseon — `ko-gojoseon`

    ko-046  Gojoseon
    ko-047  The Jewang ungi and the Dangun story — Jewang ungi
    ko-048  The Dangun myth as history — Dangun
    ko-049  Gojoseon in the Chinese sources — the Shiji
    ko-050  The location of Gojoseon — the Liao River
    ko-051  Gojoseon society, and the Ye and Maek — Yemaek
    ko-052  The eight prohibitions — the eight prohibitions
    ko-053  Gija Joseon and the Gija tradition — Gija
    ko-054  Wiman Joseon — Wiman Joseon
    ko-055  Wiman's seizure of power — King Jun
    ko-056  Gojoseon and the Yan state — Yan
    ko-057  Gojoseon's trade — knife money
    ko-058  The Han conquest of Gojoseon — Emperor Wu of Han
    ko-059  The fall of Wanggeom-seong — Wanggeom-seong
    ko-060  Gojoseon in Korean national memory — minjok
    ko-061  Dangun in modern Korea — Taejonggyo
    ko-062  The Gojoseon debate in North and South — the Tomb of Dangun
    ko-063  Bronze culture and the Gojoseon question — the slender bronze dagger
    ko-064  Buyeo — Buyeo
    ko-065  Buyeo society and kingship — secondary state formation
    ko-066  Okjeo and Dongye — Okjeo
    ko-067  The Samhan — the Samhan
    ko-068  Mahan, Jinhan and Byeonhan — Mahan
    ko-069  Samhan society — the soguk
    ko-070  The early Korean states compared — the Dongyi

### The commanderies and the proto-Three Kingdoms — `ko-commanderies`

    ko-071  The Han commanderies — the Han commanderies
    ko-072  Lelang — Lelang
    ko-073  Lelang's archaeology — lacquerware
    ko-074  Chinese influence through the commanderies — the bronze mirror
    ko-075  The commanderies in Korean historiography — the Lelang location debate
    ko-076  The fall of the commanderies — Micheon
    ko-077  The proto-Three Kingdoms period — the proto-Three Kingdoms period
    ko-078  State formation in early Korea — the chiefdom
    ko-079  Chiefdoms to kingdoms — Xuantu
    ko-080  Kingship and prestige goods in early Korea — prestige goods
    ko-081  Walled sites and the earthen fortress — the earthen fortress
    ko-082  The horse-riding peoples of the north — the Xianbei
    ko-083  Early Korean warfare — armour
    ko-084  Early Korean metalworking — the iron ingot
    ko-085  Early Korean tombs — the wooden-chamber tomb
    ko-086  Shamanism in early Korea — shamanism
    ko-087  The Samguk sagi as a source — the Samguk sagi
    ko-088  The Samguk yusa as a source — Iryeon
    ko-089  Chinese records of early Korea — the Sanguozhi
    ko-090  The problems of the early Korean sources — source criticism

## The Three Kingdoms

### The Three Kingdoms period — `ko-tk`

    ko-091  The Three Kingdoms of Korea — the Three Kingdoms of Korea
    ko-092  The rise of the three kingdoms — indirect rule
    ko-093  Chinese-language sources for the Three Kingdoms — the epitaph
    ko-094  Warfare between the three kingdoms — the mountain fortress
    ko-095  Diplomacy with China — investiture
    ko-096  The tributary system — the tributary system
    ko-097  The three kingdoms and Japan — the Wa
    ko-098  Aristocratic society in the Three Kingdoms — genealogy
    ko-099  Kingship and the royal tomb — sumyoje
    ko-100  Administration and the written record — the wooden tablet
    ko-101  The introduction of Buddhism to Korea — Sundo
    ko-102  The introduction of Confucian learning to Korea — the Five Classics
    ko-103  Writing and Chinese characters in Korea — the Imsin Seogiseok
    ko-104  The Three Kingdoms economy — corvée
    ko-105  Why there were three kingdoms — the Sobaek Mountains

### Goguryeo — `ko-goguryeo`

    ko-106  Goguryeo
    ko-107  The founding of Goguryeo — Jolbon
    ko-108  Jumong and the Goguryeo foundation myth
    ko-109  Early Goguryeo expansion — Taejo of Goguryeo
    ko-110  Goguryeo and the Han commanderies — the Goguryeo–Wei War
    ko-111  King Gwanggaeto
    ko-112  The Gwanggaeto Stele
    ko-113  King Jangsu
    ko-114  Anhak Palace and the move to Pyongyang
    ko-115  Goguryeo at its height
    ko-116  Goguryeo's northern frontier — the Mohe
    ko-117  Goguryeo government — the daedaero
    ko-118  Goguryeo society — the gyeongdang
    ko-119  Goguryeo's military — the cataphract
    ko-120  Goguryeo fortresses
    ko-121  Goguryeo tomb murals
    ko-122  What the tomb murals show
    ko-123  King Sosurim and the coming of Buddhism
    ko-124  King Yeongyang and the Sui invasions
    ko-125  The Battle of Salsu
    ko-126  Eulji Mundeok
    ko-127  The Tang invasions of Goguryeo
    ko-128  Yeon Gaesomun
    ko-129  The siege of Ansi Fortress
    ko-130  The siege of Pyongyang and the fall of Goguryeo
    ko-131  Anseung and the Goguryeo restoration movement
    ko-132  The Tomb of King Tongmyong and Goguryeo's legacy
    ko-133  The Northeast Project and the Goguryeo dispute
    ko-134  Achasan and Goguryeo's forts on the Han
    ko-135  The Northern and Southern States period and Goguryeo in Korean identity

### Baekje — `ko-baekje`

    ko-136  Baekje
    ko-137  Wiryeseong and the founding of Baekje
    ko-138  Onjo and the Baekje foundation myth
    ko-139  Pungnaptoseong and Hanseong Baekje
    ko-140  The Liaoxi claim and Baekje's fourth-century expansion
    ko-141  King Geunchogo
    ko-142  Baekje and the Chinese southern dynasties — the Liang Zhigongtu
    ko-143  King Gaero and the fall of Hanseong
    ko-144  The move to Ungjin
    ko-145  The move to Sabi
    ko-146  King Muryeong
    ko-147  The Tomb of King Muryeong
    ko-148  Baekje government — the jwapyeong
    ko-149  Baekje society — the Great Eight Families
    ko-150  Baekje Buddhism
    ko-151  The Seosan Buddha Triad
    ko-152  The Baekje Gilt-bronze Incense Burner
    ko-153  Baekje architecture
    ko-154  Baekje and Japan
    ko-155  Baekje's transmission of Buddhism to Japan
    ko-156  Wani and the transmission of writing to Japan
    ko-157  Baekje's alliance politics — the Naje alliance
    ko-158  The fall of Baekje
    ko-159  Boksin and the Baekje restoration movement
    ko-160  The Battle of Baekgang

### Silla — `ko-silla`

    ko-161  Silla
    ko-162  Jinhan and the founding of Silla
    ko-163  Bak Hyeokgeose and the Silla foundation myth
    ko-164  Early Silla kingship: the maripgan
    ko-165  Kim Al-ji and the Silla royal houses
    ko-166  The bone-rank system
    ko-167  King Beopheung
    ko-168  Heungnyunsa and the adoption of Buddhism in Silla
    ko-169  Ichadon's martyrdom
    ko-170  King Jinheung
    ko-171  Kim Muryeok and the Han River basin
    ko-172  The Jinheung stelae
    ko-173  The hwarang
    ko-174  Silla government — the Hwabaek
    ko-175  Silla society — the nobi
    ko-176  Queen Seondeok
    ko-177  Cheomseongdae
    ko-178  Silla gold crowns
    ko-179  Silla tombs — Daereungwon
    ko-180  Silla Buddhism — Wongwang
    ko-181  Hwangnyongsa
    ko-182  Queen Jindeok and the Tang alliance
    ko-183  Kim Chunchu
    ko-184  Kim Yusin
    ko-185  The Battle of Hwangsanbeol and why Silla won

### Gaya — `ko-gaya`

    ko-186  Gaya
    ko-187  The Gaya confederacy — Ara Gaya
    ko-188  Geumgwan Gaya
    ko-189  Daegaya
    ko-190  Gaya iron — Byeonhan
    ko-191  Gaya's trade networks — the Nakdong River
    ko-192  Gaya pottery — stoneware
    ko-193  Gaya tombs
    ko-194  Gaya and Japan — Sue ware
    ko-195  The Mimana controversy
    ko-196  Gaya's absorption by Silla — Guhyeong
    ko-197  Gaya in the sources — the Garakguk-gi
    ko-198  Gimhae and Gaya archaeology
    ko-199  Why Gaya did not become a kingdom — confederation
    ko-200  Gaya's legacy — the gayageum

### Religion, art and society — `ko-tk-culture`

    ko-201  Ado and the spread of Buddhism in the Three Kingdoms
    ko-202  The Yeonga Buddha
    ko-203  The Pensive Bodhisattva
    ko-204  Jeongnimsa
    ko-205  Sodo, the sacred precincts of the Han
    ko-206  The Sijomyo, the founder's shrine
    ko-207  The Analects in the Three Kingdoms
    ko-208  The Taehak
    ko-209  The geomungo
    ko-210  Ureuk
    ko-211  The gogok, the comma-shaped jewel
    ko-212  Granulation in Silla goldwork
    ko-213  The Roof-end Tile with Human Face Motif
    ko-214  Ssireum in the Goguryeo tomb murals
    ko-215  The wonhwa, Silla's women leaders of youth

## Unified Silla and Balhae

### The unification wars — `ko-unification`

    ko-216  The unification of the peninsula
    ko-217  The Silla-Tang alliance
    ko-218  The Baekje–Tang War
    ko-219  Yeon Namsaeng and the fall of Goguryeo
    ko-220  The Protectorate General to Pacify the East
    ko-221  The Silla-Tang War
    ko-222  The Battle of Maeso Fortress
    ko-223  The Battle of Gibeolpo
    ko-224  Soburi Province
    ko-225  The Taedong River as Silla's frontier
    ko-226  Tamna, the kingdom outside the unification
    ko-227  The Paegang garrison
    ko-228  Gameunsa
    ko-229  The Manpasikjeok, the flute of the unified kingdom
    ko-230  The Gyerim Area Command: Silla as a Tang province
    ko-231  Bodeok, the refugee kingdom at Geumma-jeo
    ko-232  The Nine Oath Banners and the absorption of the conquered
    ko-233  The Middle Period of Silla
    ko-234  Donggung Palace and Wolji Pond
    ko-235  Iltong samhan, the claim of unification

### Unified Silla — `ko-unifiedsilla`

    ko-236  Unified Silla
    ko-237  King Munmu
    ko-238  Daewangam, the underwater tomb of King Munmu
    ko-239  King Sinmun
    ko-240  The Jipsabu
    ko-241  The nine provinces
    ko-242  The five secondary capitals
    ko-243  Nogeup
    ko-244  The Silla village documents
    ko-245  Gyeongju
    ko-246  The bangni system
    ko-247  Sumptuary law: Heungdeok's edict of 834
    ko-248  The true-bone aristocracy (jingol)
    ko-249  The yukdupum, head-rank six
    ko-250  Choe Chiwon
    ko-251  The bingonggwa, Tang's examination for foreigners
    ko-252  The Dokseo sampumgwa
    ko-253  Hyecho and the Silla pilgrims to India
    ko-254  Wonhyo
    ko-255  Uisang
    ko-256  Hwaeom Buddhism in Korea
    ko-257  Bulguksa
    ko-258  Seokguram
    ko-259  The Seokgatap and Dabotap
    ko-260  The Pure Land movement in Silla
    ko-261  Seon enters Korea
    ko-262  The Nine Mountain Schools
    ko-263  Cheonghaejin
    ko-264  Jang Bogo
    ko-265  Kim Heonchang's rebellion

### Balhae — `ko-balhae`

    ko-266  Balhae
    ko-267  The Battle of Tianmenling and the founding of Balhae
    ko-268  Dae Joyeong
    ko-269  Gyeru and the Goguryeo claim of Balhae's kings
    ko-270  The Three Departments and Six Ministries in Balhae
    ko-271  The Heishui Mohe
    ko-272  Sanggyeong
    ko-273  Mu of Balhae and the Tang war
    ko-274  Kraskino and the Japan road
    ko-275  Princess Jeonghye and her epitaph
    ko-276  The Longtoushan Tombs
    ko-277  Dongdan
    ko-278  Dae Gwanghyeon
    ko-279  The Balhaego
    ko-280  The Shoku Nihongi and Balhae's Goguryeo name

### The fall of Silla and the Later Three Kingdoms — `ko-latertk`

    ko-281  King Hyegong and the start of Silla's decline
    ko-282  The rebellion of Wonjong and Aeno
    ko-283  The hojok, local strongmen
    ko-284  The Later Three Kingdoms
    ko-285  Later Baekje and Gyeon Hwon
    ko-286  Taebong and Gung Ye
    ko-287  The Battle of Gochang
    ko-288  The Battle of Illicheon
    ko-289  King Gyeongsun and the surrender of Silla
    ko-290  Crown Prince Maui and the end of Silla

## Goryeo

### The founding of Goryeo — `ko-goryeo-found`

    ko-291  Goryeo
    ko-292  Wang Geon
    ko-293  Sin Sung-gyeom and the coup of 918
    ko-294  The Ten Injunctions
    ko-295  Queen Janghwa and Goryeo's marriage politics
    ko-296  The sasimgwan and the absorption of Silla
    ko-297  Seogyeong and the northern expansion
    ko-298  Cauly: the naming of Goryeo and the word Korea
    ko-299  King Gwangjong
    ko-300  The slave review act
    ko-301  The introduction of the civil service examination — Gwageo
    ko-302  King Seongjong of Goryeo
    ko-303  Choe Seungno's memorial — Simu 28-jo
    ko-304  The Confucian reorganisation of the Goryeo state — Twelve Mok
    ko-305  Goryeo's early institutions — Gukjagam
    ko-306  The capital at Gaegyeong
    ko-307  Goryeo and the Khitan — Manbu Bridge incident
    ko-308  The Khitan invasions — Goryeo–Khitan War
    ko-309  Seo Hui's diplomacy
    ko-310  The Battle of Gwiju

### Goryeo government and society — `ko-goryeo-state`

    ko-311  Goryeo government — Dobyeongmasa
    ko-312  The Goryeo bureaucracy — Eosadae
    ko-313  The Goryeo aristocracy — Gyeongwon Yi clan
    ko-314  The examination system in Goryeo — jwaju
    ko-315  Hereditary privilege and the protection appointment — eumseo
    ko-316  The Goryeo land system — minjeon
    ko-317  The Jeonsigwa
    ko-318  Goryeo taxation — joun
    ko-319  Goryeo local administration — Five Circuits and Two Frontier Regions
    ko-320  Goryeo's special administrative districts — bugok
    ko-321  Goryeo society and status — baekjeong
    ko-322  Slavery in Goryeo — Cheonja sumobeop
    ko-323  Women and property in Goryeo — Son Byeon
    ko-324  Marriage and family in Goryeo — namgwi yeoga
    ko-325  Goryeo law — Goryeo Code
    ko-326  The Goryeo military — Two Armies and Six Divisions
    ko-327  The Goryeo economy — Sangpyeongchang
    ko-328  Goryeo trade — Byeongnando
    ko-329  Foreign merchants at Byeongnando — Song merchants
    ko-330  Goryeo currency — eunbyeong
    ko-331  Goryeo agriculture — Mun Ik-jeom
    ko-332  Goryeo cities — Namgyeong
    ko-333  Goryeo and the Song — Gaoli tujing
    ko-334  Goryeo and the Jurchen — Jin dynasty
    ko-335  Yun Gwan's northern campaign

### Goryeo Buddhism and culture — `ko-goryeo-culture`

    ko-336  Buddhism in Goryeo — Five Doctrinal and Two Meditation Schools
    ko-337  The state and the Buddhist church in Goryeo — seunggwa
    ko-338  Buddhist monasteries and their wealth — sawonjeon
    ko-339  Uicheon
    ko-340  The Cheontae school
    ko-341  Jinul
    ko-342  Korean Seon Buddhism — Ganhwa Seon
    ko-343  The Tripitaka Koreana
    ko-344  The first Tripitaka and its destruction — Chojo Daejanggyeong
    ko-345  The carving of the second Tripitaka — Daejang Dogam
    ko-346  Haeinsa
    ko-347  Goryeo woodblock printing — Gyojang
    ko-348  Movable metal type in Goryeo — Sangjeong gogeum yemun
    ko-349  The Jikji
    ko-350  Goryeo celadon
    ko-351  The invention of inlaid celadon — sanggam
    ko-352  Goryeo Buddhist painting
    ko-353  Goryeo metalwork — ipsa
    ko-354  Goryeo lacquer and inlay — najeon
    ko-355  Goryeo architecture — Muryangsujeon
    ko-356  Goryeo literature — Gajeon
    ko-357  Chinese-language poetry in Goryeo — Yi Gyubo
    ko-358  Goryeo vernacular song — Cheongsan byeolgok
    ko-359  The Samguk sagi and Kim Busik
    ko-360  The Samguk yusa and Iryeon
    ko-361  Historical writing in Goryeo — Haedong goseungjeon
    ko-362  Confucian academies in Goryeo — Twelve Assemblies
    ko-363  Geomancy and prophecy in Goryeo — Myocheong's Rebellion
    ko-364  Folk religion in Goryeo — Nomupyeon
    ko-365  The Palgwanhoe and Yeondeunghoe

### The military regimes and the Mongol invasions — `ko-goryeo-mongol`

    ko-366  The Goryeo military coup of 1170
    ko-367  The Goryeo military regimes
    ko-368  The Choe house — Choe U
    ko-369  Choe Chungheon
    ko-370  Government under the military rulers — Gyojeong Dogam
    ko-371  Popular rebellions under the military regimes — Mangi–Mangsoi rebellion
    ko-372  Manjeok's slave rebellion
    ko-373  The Mongol invasions of Korea
    ko-374  The first Mongol invasion of Korea — Siege of Guju
    ko-375  The move to Ganghwa Island — Gangdo
    ko-376  Resistance on Ganghwa — Battle of Cheoin
    ko-377  The devastation of the Mongol invasions — Jalairtai
    ko-378  The Sambyeolcho rebellion
    ko-379  Goryeo's submission to the Mongols — Wonjong
    ko-380  Goryeo under Mongol overlordship — Jeongdong Haengseong
    ko-381  Royal marriages with the Yuan — Princess Jeguk
    ko-382  The Mongol expeditions against Japan — Mongol invasions of Japan
    ko-383  Korean participation in the Japan expeditions — Kim Bang-gyeong
    ko-384  Mongol influence on Goryeo culture — Mongolpung
    ko-385  The cost of the Mongol period — gongnyeo

### Late Goryeo — `ko-goryeo-late`

    ko-386  King Gongmin
    ko-387  Gongmin's reforms — Jeonmin Byeonjeong Dogam
    ko-388  The anti-Yuan turn — Ssangseong Prefecture
    ko-389  Sin Don
    ko-390  The Red Turban invasions of Korea — Red Turban invasions of Goryeo
    ko-391  Japanese pirate raids on Korea — wokou
    ko-392  Choe Museon and Korean gunpowder
    ko-393  The rise of the Neo-Confucian scholars — sinjin sadaebu
    ko-394  Neo-Confucianism enters Korea — Yi Saek
    ko-395  An Hyang
    ko-396  Jeong Mongju
    ko-397  Yi Seong-gye's rise — Battle of Hwangsan
    ko-398  The Wihwado retreat
    ko-399  The fall of Goryeo — Gongyang
    ko-400  Why Goryeo fell — Gwajeon law

## Early Joseon

### The founding of Joseon — `ko-joseon-found`

    ko-401  Joseon
    ko-402  The founding of Joseon
    ko-403  Yi Seong-gye
    ko-404  Jeong Dojeon
    ko-405  The Neo-Confucian design of the Joseon state — Joseon gyeongguk jeon
    ko-406  The naming of Joseon — Hwaryeong
    ko-407  The move to Hanyang
    ko-408  The building of Seoul — Fortress Wall of Seoul
    ko-409  Gyeongbokgung
    ko-410  The Strife of Princes
    ko-411  King Taejong
    ko-412  Taejong's centralisation — Yukjo jikgyeje
    ko-413  The abolition of private armies — sabyeong
    ko-414  The household tally system — hopae
    ko-415  Joseon's relations with Ming China — jocheonsa
    ko-416  Sadae diplomacy
    ko-417  Joseon and the Jurchen — Jurchens
    ko-418  The northern frontier and the six garrisons — Yukjin
    ko-419  Joseon and Japan in the fifteenth century — Treaty of Gyehae
    ko-420  The three ports

### Sejong and the fifteenth century — `ko-sejong`

    ko-421  King Sejong — Sejong the Great
    ko-422  Sejong's reign — Yeomillak
    ko-423  The Hall of Worthies — Jiphyeonjeon
    ko-424  The invention of Hangul
    ko-425  The Hunminjeongeum
    ko-426  Why Hangul was created — Dongguk jeongun
    ko-427  Opposition to Hangul — Choe Malli
    ko-428  The early use of Hangul — Yongbieocheonga
    ko-429  Hangul's design — Hunminjeongeum Haerye
    ko-430  Sejong's astronomical instruments — Ganui
    ko-431  The rain gauge — cheugugi
    ko-432  The self-striking water clock — Jagyeongnu
    ko-433  Joseon calendar reform — Chiljeongsan
    ko-434  Sejong's agricultural manual — Nongsa jikseol
    ko-435  Sejong's music reform — Jeongganbo
    ko-436  Bak Yeon
    ko-437  Joseon printing under Sejong — Gabinja
    ko-438  Sejong's northern campaigns — Choe Yun-deok
    ko-439  The Tsushima expedition — Gihae Eastern Expedition
    ko-440  Sejong's law reforms — sambokje
    ko-441  Jang Yeongsil
    ko-442  Sejong's legacy — Veritable Records of Sejong
    ko-443  King Sejo
    ko-444  Sejo's usurpation — Gyeyu Jeongnan
    ko-445  The six martyred ministers — Sayuksin
    ko-446  The Gyeongguk daejeon
    ko-447  King Seongjong of Joseon
    ko-448  The completion of the Joseon state — Gukjo oryeui
    ko-449  Fifteenth-century Joseon culture — Dongmunseon
    ko-450  Joseon's golden age and its limits — Hungu

### The Confucian state — `ko-confucian`

    ko-451  Neo-Confucianism in Joseon
    ko-452  The Confucian remaking of Korean society — Samgang haengsildo
    ko-453  The yangban
    ko-454  The yangban's privileges — yuhyangso
    ko-455  The Joseon status system — yangcheon system
    ko-456  The jungin
    ko-457  Commoners in Joseon — sangmin
    ko-458  Slavery in Joseon — sanobi
    ko-459  The civil service examination in Joseon — mungwa
    ko-460  The Joseon examination curriculum — Four Books
    ko-461  The Sungkyunkwan
    ko-462  Local Confucian academies — seowon
    ko-463  The hyanggyo
    ko-464  Ancestral rites in Joseon — jesa
    ko-465  Confucian funerals and mourning — Family Rituals
    ko-466  The change in women's status in Joseon — Naehun
    ko-467  Inheritance and lineage in Joseon — bunjaegi
    ko-468  Lineage organisation — jokbo
    ko-469  The Joseon household register — hojeok
    ko-470  Confucian law and punishment — Great Ming Code
    ko-471  The Joseon bureaucracy — Uijeongbu
    ko-472  Saheonbu
    ko-473  Royal lectures — Gyeongyeon
    ko-474  The Veritable Records of the Joseon Dynasty — Annals of the Joseon Dynasty
    ko-475  Historians and the record in Joseon — sagwan

### Science, technology and learning — `ko-joseon-science`

    ko-476  Joseon science — Gwansanggam
    ko-477  Joseon astronomy — Heumgyeonggak
    ko-478  Korean star charts — Cheonsang Yeolcha Bunyajido
    ko-479  Joseon cartography — Dongguk jido
    ko-480  The Gangnido map
    ko-481  Joseon medicine — Hyangyak jipseongbang
    ko-482  The Donguibogam
    ko-483  Heo Jun
    ko-484  Joseon agriculture and its manuals — Geumyang japrok
    ko-485  Joseon metallurgy — lead-silver separation method
    ko-486  Joseon shipbuilding — panokseon
    ko-487  Joseon firearms — chongtong
    ko-488  Movable type in Joseon — Gyemija
    ko-489  Joseon book culture — Gyoseogwan
    ko-490  Joseon mathematics — Sanhak gyemong
    ko-491  Joseon music theory — Akhak gwebeom
    ko-492  Joseon painting of the fifteenth century — Dohwaseo
    ko-493  An Gyeon
    ko-494  Joseon ceramics in the fifteenth century — buncheong
    ko-495  The royal kilns — Bunwon

### The Imjin War — `ko-imjin`

    ko-496  The Imjin War
    ko-497  Japan's invasion of Korea in 1592 — Siege of Busanjin
    ko-498  Toyotomi Hideyoshi's aims in Korea
    ko-499  Joseon's unpreparedness — Battle of Chungju
    ko-500  The fall of Seoul and Pyongyang — Seonjo
    ko-501  Yi Sun-sin
    ko-502  The turtle ship
    ko-503  The naval campaign of 1592 — Yi Sun-sin’s first naval campaign
    ko-504  The Battle of Hansan Island
    ko-505  The righteous armies
    ko-506  Monk-soldiers in the Imjin War — Joseon monk soldiers
    ko-507  The Ming intervention — Ming intervention in Korea
    ko-508  The Battle of Pyongyang
    ko-509  The siege of Jinju
    ko-510  The Imjin War peace negotiations
    ko-511  The second invasion of 1597 — Jeongyu War
    ko-512  Yi Sun-sin's dismissal and return — Yi Sun-sin’s reinstatement
    ko-513  The Battle of Myeongnyang
    ko-514  The Battle of Noryang
    ko-515  The end of the Imjin War — Japanese withdrawal from Korea
    ko-516  The Imjin War's cost to Korea — human cost of the Imjin War
    ko-517  Korean captives taken to Japan — Korean captives in Japan
    ko-518  Korean potters in Japan
    ko-519  The Imjin War's effect on Japan and Ming China — East Asian aftermath of the Imjin War
    ko-520  The Imjin War in Korean memory — Nanjung ilgi

## Later Joseon

### Recovery and the Manchu invasions — `ko-manchu`

    ko-521  Joseon after the Imjin War — postwar Joseon
    ko-522  Rebuilding the country — Changdeokgung
    ko-523  Gwanghaegun
    ko-524  Gwanghaegun's foreign policy
    ko-525  The deposition of Gwanghaegun — Injo Restoration
    ko-526  King Injo
    ko-527  The first Manchu invasion — First Manchu invasion of Korea
    ko-528  The second Manchu invasion — Second Manchu invasion of Korea
    ko-529  The siege of Namhansanseong
    ko-530  Joseon's surrender to the Qing — surrender at Samjeondo
    ko-531  The hostage princes — Joseon hostage princes
    ko-532  Joseon and the Qing after 1637 — yeonhaengsa
    ko-533  The northern expedition plan
    ko-534  Loyalty to the fallen Ming — Daebodan
    ko-535  Joseon's sense of itself after the invasions — Little China
    ko-536  Population and economy after the wars — Gyeongsin famine
    ko-537  The land survey and tax reform — yangjeon
    ko-538  The Daedongbeop
    ko-539  Military reorganisation in later Joseon — Five Military Commands
    ko-540  Seventeenth-century Joseon society — jongbeop

### Factional politics and the late Joseon court — `ko-factions`

    ko-541  Factionalism in Joseon — bungdang politics
    ko-542  The origins of the Joseon factions — dispute over the personnel secretaryship
    ko-543  The Easterners and Westerners
    ko-544  The Southerners and Northerners
    ko-545  The Noron and Soron
    ko-546  The rites controversies — Yesong controversies
    ko-547  Factional purges — Gisa reversal
    ko-548  The literati purges of the sixteenth century — literati purges
    ko-549  Jo Gwang-jo
    ko-550  King Sukjong
    ko-551  Sukjong's court and its reversals — hwanguk
    ko-552  Jang Huibin
    ko-553  King Yeongjo
    ko-554  The policy of impartiality — Tangpyeong policy
    ko-555  Prince Sado — Crown Prince Sado
    ko-556  The death of Prince Sado — Imo tragedy
    ko-557  King Jeongjo
    ko-558  Jeongjo's reforms — Jangyongyeong
    ko-559  Hwaseong Fortress
    ko-560  The Kyujanggak
    ko-561  Jeongjo's death and its aftermath — Sunjo
    ko-562  In-law politics — sedo politics
    ko-563  The Andong Kim clan
    ko-564  The weakening of the monarchy — Heonjong
    ko-565  Court politics and the Joseon state's capacity — Border Defence Council

### Silhak and new learning — `ko-silhak`

    ko-566  Silhak
    ko-567  The origins of practical learning — Yi Su-gwang
    ko-568  Yu Hyeongwon
    ko-569  Yi Ik
    ko-570  Land reform proposals in later Joseon — yeojeon system
    ko-571  The Northern Learning school — Northern Learning
    ko-572  Bak Jiwon
    ko-573  Bak Jega
    ko-574  Hong Daeyong
    ko-575  Jeong Yagyong
    ko-576  Jeong Yagyong's exile and writings — Dasan Chodang
    ko-577  Mongmin simseo
    ko-578  Silhak and statecraft — Gyeongse yupyo
    ko-579  Silhak geography and history — An Jeong-bok
    ko-580  Kim Jeongho and the Daedongyeojido — Daedongyeojido
    ko-581  Western learning in Joseon — Seohak
    ko-582  Catholicism enters Korea — Yi Seung-hun
    ko-583  The Korean Catholic community — Myeongnyebang community
    ko-584  The persecution of Catholics in Joseon — Sinyu Persecution
    ko-585  Silhak's limits and legacy — Yeoyudang jeonseo

### Society and economy in later Joseon — `ko-lateeconomy`

    ko-586  The later Joseon economy — Sinhae tonggong
    ko-587  Commercial agriculture in Joseon — red ginseng
    ko-588  New crops in Joseon — sweet potato
    ko-589  Rural markets — jangsi
    ko-590  Joseon merchants — Kaesong merchants
    ko-591  The gongin
    ko-592  Mining in later Joseon — silver mining in Joseon
    ko-593  Handicraft production in Joseon — brass casting in Joseon
    ko-594  Money in later Joseon — Sangpyeong Tongbo
    ko-595  The decline of slavery in Joseon — nobi jongmobeop
    ko-596  The abolition of public slavery — emancipation of the gongnobi
    ko-597  Social mobility in later Joseon — surname adoption in Joseon
    ko-598  The purchase of yangban status — gongmyeongcheop
    ko-599  Population growth in later Joseon
    ko-600  Village society in Joseon — hyangyak
    ko-601  Popular culture in later Joseon — Namsadang nori
    ko-602  Pansori
    ko-603  Talchum and mask dance — talchum
    ko-604  Genre painting — pungsokhwa
    ko-605  Kim Hongdo
    ko-606  Sin Yunbok
    ko-607  Vernacular fiction in Joseon — Tale of Hong Gildong
    ko-608  The Tale of Chunhyang
    ko-609  Women's writing in Joseon — Hanjungnok
    ko-610  Joseon's shifting social order — Yangbanjeon

### Crisis and opening — `ko-opening`

    ko-611  The nineteenth-century crisis in Joseon — samjeong
    ko-612  Peasant unrest in nineteenth-century Korea — minran
    ko-613  The Hong Gyeongnae rebellion
    ko-614  The 1862 peasant uprisings — Imsul uprisings
    ko-615  Donghak
    ko-616  Choe Jeu
    ko-617  The Daewongun — Heungseon Daewongun
    ko-618  The Daewongun's reforms — suppression of the seowon
    ko-619  The persecution of 1866 — Byeongin persecution
    ko-620  The French and American expeditions to Korea
    ko-621  Joseon's isolation policy — cheokhwabi
    ko-622  Queen Min
    ko-623  The Treaty of Ganghwa
    ko-624  The opening of Korea — Korea–United States Treaty of 1882
    ko-625  The Imo Incident
    ko-626  The Gapsin Coup
    ko-627  Kim Ok-gyun and the enlightenment party
    ko-628  Chinese and Japanese rivalry in Korea — Convention of Tientsin
    ko-629  The Donghak Peasant Revolution
    ko-630  The First Sino-Japanese War and Korea — First Sino-Japanese War

## Empire, Colony and Division

### The Korean Empire and annexation — `ko-empire`

    ko-631  The Gabo Reforms
    ko-632  The assassination of Queen Min — Eulmi Incident
    ko-633  The king's flight to the Russian legation — Agwan Pacheon
    ko-634  The Korean Empire
    ko-635  Emperor Gojong — Gojong of Korea
    ko-636  The Gwangmu Reforms
    ko-637  Modernisation under the Korean Empire — Gyeongin Line
    ko-638  The Independence Club
    ko-639  Seo Jaepil
    ko-640  The Independent newspaper
    ko-641  Korea between Russia and Japan — Nishi–Rosen Agreement
    ko-642  The Russo-Japanese War and Korea
    ko-643  The 1904 protocol
    ko-644  The Taft-Katsura memorandum
    ko-645  The Eulsa Treaty of 1905
    ko-646  The Japanese protectorate over Korea
    ko-647  Ito Hirobumi as resident-general — Itō Hirobumi
    ko-648  The Hague Secret Emissary Affair
    ko-649  The abdication of Gojong
    ko-650  The disbanding of the Korean army
    ko-651  The Righteous Army movement
    ko-652  An Junggeun — Ahn Jung-geun
    ko-653  The assassination of Ito Hirobumi
    ko-654  The annexation of 1910 — Japan–Korea Treaty of 1910
    ko-655  How the annexation was justified and contested — legality of the annexation of Korea

### Colonial rule — `ko-colonialrule`

    ko-656  Japanese colonial rule in Korea
    ko-657  The Government-General of Korea
    ko-658  The military police period — military rule in colonial Korea
    ko-659  The land survey of 1910 to 1918 — Land Survey Project
    ko-660  Colonial land ownership — tenant farming in colonial Korea
    ko-661  The Oriental Development Company
    ko-662  Colonial economic policy in Korea — Company Ordinance
    ko-663  The rice export policy — Rice Production Increase Plan
    ko-664  Industrialisation in colonial Korea — Chōsen Nitrogen Fertiliser Company
    ko-665  Colonial infrastructure in Korea — Gyeongbu Line
    ko-666  Colonial education policy — Korean Education Ordinance
    ko-667  The Japanese language in Korean schools — common schools in colonial Korea
    ko-668  Colonial law and policing — police summary judgement in Korea
    ko-669  The colonial press in Korea — Dong-A Ilbo
    ko-670  The cultural rule period
    ko-671  Korean business under colonial rule — Gyeongseong Spinning and Weaving Company
    ko-672  Korean labour under colonial rule — Wonsan general strike
    ko-673  Migration out of colonial Korea — emigration from colonial Korea
    ko-674  Koreans in Japan — Zainichi Koreans
    ko-675  Koreans in Manchuria — Gando
    ko-676  The wartime mobilisation of Korea — National Mobilization Law
    ko-677  Forced labour — Korean forced labour
    ko-678  The name-change policy — Sōshi-kaimei
    ko-679  Shinto shrine worship in Korea
    ko-680  Conscription of Koreans — conscription of Koreans into the Japanese military
    ko-681  The comfort women system
    ko-682  The historical record of the comfort women — Kim Hak-sun
    ko-683  Colonial collaboration — chinilpa
    ko-684  The debate over colonial modernity — colonial modernisation theory
    ko-685  What the colonial period did to Korea — colonial legacy in Korea

### Resistance and the independence movement — `ko-resistance`

    ko-686  The Korean independence movement
    ko-687  The March First Movement
    ko-688  The Declaration of Independence of 1919 — Korean Declaration of Independence
    ko-689  The suppression of the March First Movement — Jeamni massacre
    ko-690  The Provisional Government in Shanghai — Provisional Government of the Republic of Korea
    ko-691  Syngman Rhee and the Provisional Government
    ko-692  Kim Ku
    ko-693  Armed resistance in Manchuria — Battle of Bongo-dong
    ko-694  The Battle of Cheongsanri
    ko-695  The Korean Liberation Army
    ko-696  Communist resistance in Korea — Communist Party of Korea
    ko-697  Kim Il-sung's guerrilla activity — Battle of Pochonbo
    ko-698  The historical record of Kim Il-sung's activity — Northeast Anti-Japanese United Army
    ko-699  Student movements in colonial Korea — June Tenth Movement
    ko-700  The Gwangju Student Movement of 1929
    ko-701  Cultural nationalism — cultural nationalism in Korea
    ko-702  The Korean Language Society
    ko-703  Sin Chaeho and nationalist history — Sin Chaeho
    ko-704  Religion and resistance in colonial Korea — religious resistance in colonial Korea
    ko-705  Christianity in colonial Korea
    ko-706  Women in the independence movement — women in the Korean independence movement
    ko-707  Yu Gwan-sun
    ko-708  Diaspora activism — Korean diaspora activism
    ko-709  The independence movement's divisions — divisions in the Korean independence movement
    ko-710  What the independence movement achieved — achievements of the Korean independence movement

### Colonial society and its legacies — `ko-colonialsociety`

    ko-711  Colonial cities in Korea
    ko-712  Colonial Seoul — Gyeongseong
    ko-713  Everyday life under colonial rule — everyday life in colonial Korea
    ko-714  Modern culture in colonial Korea
    ko-715  Cinema and popular culture in colonial Korea — cinema in colonial Korea
    ko-716  Modern Korean literature
    ko-717  Yi Kwang-su
    ko-718  The new woman in Korea
    ko-719  Education and the colonial elite — education in colonial Korea
    ko-720  Health and population under colonial rule — population growth in colonial Korea
    ko-721  Famine and hardship in colonial Korea — food shortages in colonial Korea
    ko-722  Korean identity under colonial rule — Korean identity under Japanese rule
    ko-723  The colonial legacy in South Korea
    ko-724  The colonial legacy in North Korea
    ko-725  Collaborators and the reckoning that did not happen — Banmin Teugwi
    ko-726  Colonial-era historiography — Korean historiography under Japanese rule
    ko-727  The Japanese colonial view of Korean history — colonial view of Korean history
    ko-728  Postcolonial revision of that history — internal development theory
    ko-729  Japan-Korea disputes over the colonial period — Japan–South Korea claims agreement
    ko-730  Apologies, treaties and unfinished business — Kim–Obuchi Joint Declaration

### Liberation and division — `ko-division`

    ko-731  The liberation of Korea in 1945 — Liberation Day in Korea
    ko-732  The Japanese surrender in Korea
    ko-733  The 38th parallel
    ko-734  Who drew the 38th parallel — Dean Rusk and Charles Bonesteel
    ko-735  The Soviet occupation of the north — Soviet occupation of northern Korea
    ko-736  The American occupation of the south — United States Army Military Government in Korea
    ko-737  The People's Republic of Korea and its suppression — People’s Republic of Korea
    ko-738  The Moscow agreement and trusteeship — Moscow agreement on Korea
    ko-739  The trusteeship controversy — anti-trusteeship movement in Korea
    ko-740  The US-Soviet Joint Commission — American–Soviet Joint Commission on Korea
    ko-741  Political violence in the south before 1950 — political violence in southern Korea
    ko-742  The Jeju Uprising
    ko-743  The Yeosu-Suncheon rebellion
    ko-744  The rise of Syngman Rhee — Jeongeup speech
    ko-745  The rise of Kim Il-sung — Kim Il-sung
    ko-746  The 1948 elections in the south — South Korean Constituent Assembly election
    ko-747  The founding of the Republic of Korea — inauguration of the Republic of Korea
    ko-748  The founding of the Democratic People's Republic of Korea — proclamation of the Democratic People’s Republic of Korea
    ko-749  Land reform north and south — land reform in Korea
    ko-750  How Korea came to be divided — separate governments in Korea

## The Korean War and the Two Koreas

### The Korean War — `ko-war`

    ko-751  The Korean War
    ko-752  The origins of the Korean War
    ko-753  Border clashes before June 1950 — 38th parallel clashes
    ko-754  The decision to invade — Kim Il-sung’s invasion plan
    ko-755  The Soviet and Chinese role in the decision — Stalin’s telegram to Mao
    ko-756  The invasion of 25 June 1950 — North Korean invasion of South Korea
    ko-757  The fall of Seoul in 1950 — first fall of Seoul
    ko-758  The United Nations response — United Nations Command
    ko-759  The Pusan Perimeter
    ko-760  The Incheon landing
    ko-761  The recapture of Seoul
    ko-762  The advance to the Yalu
    ko-763  The Chinese intervention — Chinese intervention in the Korean War
    ko-764  The retreat from the north — United Nations retreat from North Korea
    ko-765  The Chosin Reservoir — Battle of the Chosin Reservoir
    ko-766  The second fall of Seoul
    ko-767  The war of attrition — war of attrition in Korea
    ko-768  The air war over Korea
    ko-769  The bombing of North Korea
    ko-770  Prisoners of war in Korea — Korean War prisoners
    ko-771  The POW repatriation dispute — voluntary repatriation
    ko-772  The armistice negotiations — Korean armistice negotiations
    ko-773  The Korean Armistice Agreement
    ko-774  Why there was no peace treaty — Geneva Conference on Korea
    ko-775  The Demilitarized Zone — Korean Demilitarized Zone
    ko-776  Civilian casualties in the Korean War — civilian casualties of the Korean War
    ko-777  The No Gun Ri killings — No Gun Ri massacre
    ko-778  The Bodo League massacre
    ko-779  Atrocities in the north — Sinchon massacre
    ko-780  Refugees and displacement in the Korean War — Hungnam evacuation
    ko-781  The Korean War's cost to Korea — economic cost of the Korean War
    ko-782  Foreign forces in the Korean War — 1st Commonwealth Division
    ko-783  The Korean War and the Cold War — NSC-68
    ko-784  The Korean War in Korean memory — South Korea’s Truth and Reconciliation Commission
    ko-785  The Korean War as the forgotten war — Korean War Veterans Memorial

### North Korea — `ko-dprk`

    ko-786  The Democratic People's Republic of Korea — North Korea
    ko-787  Kim Il-sung's consolidation of power — Manchurian guerrilla faction
    ko-788  The purges of the 1950s — purge of the domestic faction
    ko-789  The August Faction Incident
    ko-790  North Korea between Moscow and Beijing — North Korea’s twin alliances
    ko-791  Juche
    ko-792  What Juche means in practice — on-the-spot guidance
    ko-793  The North Korean state — Supreme People’s Assembly
    ko-794  The Workers' Party of Korea
    ko-795  The songbun system — songbun
    ko-796  The North Korean economy — North Korea’s planned economy
    ko-797  The Chollima movement
    ko-798  North Korea's early industrial growth — Three-Year Reconstruction Plan
    ko-799  The economic divergence between north and south — economic divergence of the two Koreas
    ko-800  Agriculture and collectivisation in North Korea — collectivisation of agriculture in North Korea
    ko-801  The cult of personality — North Korean cult of personality
    ko-802  The Kim family succession — Kim dynasty
    ko-803  Kim Jong-il
    ko-804  The Arduous March famine — Arduous March
    ko-805  The scale of the famine — North Korean famine mortality
    ko-806  The rise of markets in North Korea — jangmadang
    ko-807  Kim Jong-un
    ko-808  North Korea's military — Korean People’s Army
    ko-809  The North Korean nuclear programme
    ko-810  The nuclear crises and negotiations — Agreed Framework
    ko-811  North Korea's foreign relations — North Korean foreign relations
    ko-812  Human rights in North Korea
    ko-813  The evidence about North Korea
    ko-814  Defectors as sources — North Korean defector testimony
    ko-815  Information control in North Korea
    ko-816  North Korean society — social stratification in North Korea
    ko-817  Daily life in North Korea — inminban
    ko-818  North Korean culture and art — North Korean revolutionary art
    ko-819  North Korean historiography
    ko-820  Reading North Korean sources — Rodong Sinmun

### South Korea — `ko-rok`

    ko-821  The Republic of Korea
    ko-822  Syngman Rhee's presidency — First Republic of South Korea
    ko-823  Authoritarian rule under Rhee — authoritarian rule under Syngman Rhee
    ko-824  The April Revolution of 1960 — April Revolution
    ko-825  The Second Republic — Second Republic of South Korea
    ko-826  Park Chung-hee's coup — May 16 coup
    ko-827  The Park Chung-hee era
    ko-828  Export-led industrialisation — Miracle on the Han River
    ko-829  The five-year plans — South Korea’s five-year plans
    ko-830  The chaebol
    ko-831  The Saemaul Undong
    ko-832  Normalisation with Japan in 1965 — Treaty on Basic Relations between Japan and South Korea
    ko-833  Korean troops in Vietnam — South Korean intervention in Vietnam
    ko-834  The Yushin Constitution
    ko-835  Repression under Yushin — Yushin emergency decrees
    ko-836  The assassination of Park Chung-hee
    ko-837  Chun Doo-hwan's coup — December 12 coup
    ko-838  The Gwangju Uprising
    ko-839  The suppression of Gwangju — Gwangju massacre
    ko-840  The democracy movement in South Korea — South Korean democracy movement
    ko-841  The June Struggle of 1987 — June Democratic Struggle
    ko-842  Democratisation — Sixth Republic of South Korea
    ko-843  The 1988 Seoul Olympics — Seoul Olympics
    ko-844  The South Korean labour movement
    ko-845  Kim Young-sam and civilian government — Kim Young-sam’s civilian government
    ko-846  The 1997 financial crisis — South Korean financial crisis of 1997
    ko-847  Kim Dae-jung
    ko-848  The Sunshine Policy
    ko-849  South Korean politics since 2000 — party alternation in South Korea
    ko-850  Presidential impeachments — presidential impeachment in South Korea
    ko-851  South Korea's economy today — South Korean economy
    ko-852  Inequality and social change in South Korea — labour market dualism in South Korea
    ko-853  Demographic change and the birth rate — South Korea’s fertility decline
    ko-854  South Korea's global position — South Korea as a middle power
    ko-855  South Korean civil society

### Division, diplomacy and reunification — `ko-reunification`

    ko-856  The division of Korea
    ko-857  The two states' claims to legitimacy — rival claims to represent Korea
    ko-858  Inter-Korean relations
    ko-859  Incidents at the DMZ — Korean axe murder incident
    ko-860  The 1972 joint communique — July 4 South–North Joint Communiqué
    ko-861  The 1991 Basic Agreement — Inter-Korean Basic Agreement
    ko-862  The 2000 inter-Korean summit — first inter-Korean summit
    ko-863  Later inter-Korean summits — inter-Korean summits of 2007 and 2018
    ko-864  The Kaesong Industrial Complex
    ko-865  Family reunions — inter-Korean family reunions
    ko-866  The six-party talks
    ko-867  North Korea and the United States — North Korea–United States relations
    ko-868  North Korea and China — China–North Korea relations
    ko-869  North Korea and Russia — North Korea–Russia relations
    ko-870  South Korea and the United States — South Korea–United States alliance
    ko-871  South Korea and Japan — Japan–South Korea relations
    ko-872  Korea and China today — China–South Korea relations
    ko-873  Separated families — Korea’s separated families
    ko-874  North Korean defectors in the south — North Korean defectors in South Korea
    ko-875  Reunification policy in the south — South Korea’s reunification policy
    ko-876  Reunification in North Korean policy — North Korea’s reunification policy
    ko-877  The German comparison — German reunification as a precedent for Korea
    ko-878  The costs of reunification — costs of Korean reunification
    ko-879  Public opinion on reunification — South Korean public opinion on reunification
    ko-880  Korea's unfinished division — continuing division of Korea

## Korean Culture and Society

### The Korean language and Hangul — `ko-language`

    ko-881  The Korean language
    ko-882  Korean's linguistic classification — Altaic hypothesis
    ko-883  Korean grammar
    ko-884  Korean honorifics
    ko-885  Korean dialects
    ko-886  North and South Korean language difference — differences between North and South Korean
    ko-887  Hangul — names of the Korean alphabet
    ko-888  The Hangul alphabet's structure — design of the Hangul alphabet
    ko-889  Hangul syllable blocks
    ko-890  Hangul and literacy
    ko-891  The spread of Hangul
    ko-892  Hangul's official adoption — official adoption of Hangul
    ko-893  Hangul Day
    ko-894  Hanja
    ko-895  The role of Chinese characters in Korean — Korean mixed script
    ko-896  Idu and early Korean writing — idu
    ko-897  Sino-Korean vocabulary
    ko-898  Loanwords in Korean
    ko-899  Romanisation of Korean
    ko-900  Revised Romanization and McCune-Reischauer — Revised Romanization and McCune–Reischauer
    ko-901  Korean names
    ko-902  Korean surnames and clans — bon-gwan
    ko-903  Korean personal names — Korean given names
    ko-904  Korean typography and calligraphy — Hangul typography
    ko-905  Korean language policy today — South Korean language policy

### Religion and belief — `ko-religion`

    ko-906  Religion in Korea
    ko-907  Korean shamanism
    ko-908  The mudang
    ko-909  Gut rituals — gut ritual
    ko-910  Buddhism in Korea today — Buddhism in Korea
    ko-911  The Jogye Order
    ko-912  Korean temple life
    ko-913  Confucianism as a living tradition — Korean Confucianism
    ko-914  Ancestral rites today — charye
    ko-915  Christianity in Korea
    ko-916  The growth of Korean Protestantism — Protestantism in Korea
    ko-917  Korean Catholicism — Catholic Church in Korea
    ko-918  Korean new religions
    ko-919  Cheondogyo
    ko-920  Won Buddhism
    ko-921  Religion in North Korea
    ko-922  Religion and politics in South Korea — Christian activism in South Korea
    ko-923  Korean funerals
    ko-924  Geomancy and pungsu — pungsu
    ko-925  Belief and everyday life in Korea — Korean folk beliefs

### Art, architecture and craft — `ko-art`

    ko-926  Korean art
    ko-927  Korean ceramics
    ko-928  Celadon and its technique — celadon glaze
    ko-929  Buncheong ware — buncheong slip decoration
    ko-930  Joseon white porcelain
    ko-931  The moon jar
    ko-932  Korean painting
    ko-933  Korean landscape painting
    ko-934  Jeong Seon and true-view landscape — true-view landscape painting
    ko-935  Korean folk painting — minhwa
    ko-936  Korean calligraphy
    ko-937  Korean Buddhist art
    ko-938  Korean sculpture
    ko-939  Korean metalwork
    ko-940  Korean textiles and embroidery — bojagi
    ko-941  Hanbok
    ko-942  Korean furniture
    ko-943  Korean architecture
    ko-944  The hanok
    ko-945  Ondol heating — ondol
    ko-946  Korean palaces — Joseon royal palaces
    ko-947  Korean fortresses
    ko-948  Korean gardens
    ko-949  Korea's UNESCO World Heritage sites — World Heritage Sites in South Korea
    ko-950  Korean art in the twentieth century — Korean video art

### Literature, music and performance — `ko-literature`

    ko-951  Korean literature
    ko-952  Hyangga
    ko-953  Goryeo songs
    ko-954  Sijo
    ko-955  Gasa
    ko-956  Classical Korean prose
    ko-957  The Nine Cloud Dream — Guunmong
    ko-958  Korean vernacular novels
    ko-959  Modern Korean literature after 1945 — South Korean literature
    ko-960  Korean poetry in the twentieth century — modern Korean poetry
    ko-961  Korean literature since division — Korean division literature
    ko-962  North Korean literature
    ko-963  Korean traditional music — gugak
    ko-964  Korean court music
    ko-965  Folk music and minyo — minyo
    ko-966  Samulnori
    ko-967  Korean traditional instruments — traditional Korean instruments
    ko-968  Pansori as performance — pansori performance
    ko-969  Korean dance
    ko-970  Korean theatre — Korean mask theatre
    ko-971  Korean cinema
    ko-972  Korean cinema's international rise — Parasite
    ko-973  Korean television drama
    ko-974  K-pop
    ko-975  The Korean Wave

### Food, family and daily life — `ko-daily`

    ko-976  Korean food — Korean cuisine
    ko-977  Rice in Korean life — rice in Korean cuisine
    ko-978  Kimchi
    ko-979  Kimjang
    ko-980  Korean fermentation — fermentation in Korean cuisine
    ko-981  Jang and Korean sauces — jang
    ko-982  Korean soups and stews
    ko-983  Korean barbecue
    ko-984  Korean street food
    ko-985  Korean temple food
    ko-986  Royal court cuisine — Korean royal court cuisine
    ko-987  Korean drinks — traditional Korean drinks
    ko-988  Korean tea culture
    ko-989  The Korean family
    ko-990  Kinship and lineage today — Korean lineages
    ko-991  Marriage in Korea
    ko-992  Education and the exam in South Korea — College Scholastic Ability Test
    ko-993  Hagwon and private education — hagwon
    ko-994  Work and company life in Korea — South Korean workplace culture
    ko-995  Korean cities today — Seoul Capital Area
    ko-996  Housing in Korea — South Korean apartment complexes
    ko-997  Korean sport — sport in South Korea
    ko-998  Korean festivals
    ko-999  Seollal and Chuseok
    ko-1000  The Korean diaspora


---

# The batch findings, moved out of `CLAUDE.md` (2026-09-11)

**READ BEFORE WRITING A `ko-` CARD.** The account of `ko-001`–`ko-100` as it stood in `CLAUDE.md` until
it was moved here verbatim: what carried each batch of ten, which hosts answer and which are shut, the
four distinct routes to a wrong sort year, and the content decisions worth re-reading rather than
re-making. The RULES it produced stay in `CLAUDE.md`.

**Its first ten are geography rather than events, and that shaped the
sourcing**: what carried them was UNdata and the World Bank for figures, the Office of the Historian
for the modern diplomacy, open marine and earth science (Frontiers, Copernicus, PLOS, PMC) for the
seas, the mountains and the monsoon, the USGS Minerals Yearbooks for the minerals, and — the two finds
worth carrying furthest — **the *International Journal of Korean History* serves its whole back run as
open PDFs at `ijkh.khistory.org/upload/pdf/`**, and **Ledyard's "Cartography in Korea" is free in full
from the University of Chicago Press**, both of which reach subjects no statistical profile does. Two
hosts to save the next session: `www.kma.go.kr` refuses the connection but its English climate page is
on `web.archive.org` and is the national figures in one screen, and `www.mdpi.com`, `koreascience.kr`,
`accesson.kr` and every Korean government host outside `pubs.usgs.gov`'s reach are shut.
**`ko-011`–`ko-020` leave geography behind half way and meet the walls that go with argument.**
`science.org` and `www.mdpi.com` are 403, so *Science Advances*, *Animals*, *Plants* and *Entropy* are
cited at their **PMC copies** — **a DOI that 403s is usually open one host over**, resolved with
`search?query=DOI:"…"&resultType=core` at Europe PMC — and `brill.com` refuses its own DOI while
serving the article at `brill.com/view/journals/…/article-p1_1.xml`. The *IJKH* is now the
collection's spine and is searched through **`api.crossref.org/journals/1598-2041/works`** rather than
by hand. Two content decisions in that batch are recorded in the plan and are the kind to re-read
rather than re-make: **`ko-012` could not be written as planned and was replaced** (the naming
question's three answer terms are taken by later cards and the *Hanguk*/*Chosŏn* split is in nothing
openable), and **a disputed island is keyed under the neutral name** — `Liancourt_Rocks`, reached by
`Dokdo` and `Takeshima` — because the glossary is shared with the Japan collection, while the rivers
keep Folio's own `Amnok_River` with `Yalu` an alias.
**`ko-021`–`ko-030` opened the prehistory deck on one find that changes the rest of it: the WHOLE BACK
RUN OF *ASIAN PERSPECTIVES* IS OPEN**, deposited by the University of Hawai'i Press in its own
repository, where the Project MUSE copies its DOIs resolve to are shut. Search it through the DSpace
API rather than the JavaScript web UI —
`scholarspace.manoa.hawaii.edu/server/api/discover/search/objects?query=…`, then `…/core/items/<uuid>`
for the durable handle — and **cite the handle** (`hdl.handle.net/10125/<n>`), never the bitstream
UUID. Volume 54, no. 1 (2015) is a special issue on Korean prehistory and carried five sources by
itself. That batch also relearned a fault this file already warns about: **`ko-022`'s date line opened
`Found | 1978` and the card sorted at 1978 CE**, at the wrong end of a deck running from 350,000 BP, so
**read a new card's sort year back through `cardYears` before committing it** — and it renamed two
answer terms so that no two adjacent cards differ by one word (`Jeulmun period` beside `comb-pattern
pottery`, `Korean Bronze Age` beside `Mumun pottery`).
**`ko-031`–`ko-040` finish the Bronze Age and open the Iron Age on two more open hosts** — **Copernicus
serves the ISPRS Archives**, whose 2025 paper on Gochang is the only openable work found that states the
2000 World Heritage inscription (`whc.unesco.org` is 403), and **`nature.com` serves *Nature
Communications***; `link.springer.com` joins the walls, with a 3 KB "Client Challenge" under a 200
status. Its finding is about the GLOSSARY rather than the sources: **a general term written for one
continent breaks the moment another collection links to it.** `Dolmen` already existed, cited and in
band, and described the European Neolithic and nothing else — so a Korean dolmen card would have linked
to a definition that excluded it, and the term was rewritten to say what a dolmen is, keep Europe's
earliest chambers and its reopening practice, and name Korea's Bronze Age form. **Read a term before
pairing a card with it**, `add-glossary.js` overwriting in silence. The dig-date fault fired again and
was caught in draft (`ko-036` drafted `Found | 1975`), which is what makes reading every new card's sort
year back through `cardYears` the last step before `add-card.js`; and **`ko-035` ships with no picture
because Commons has no photograph of a Korean stone cist** — every cist on it is European — while the
deck-agnostic `Stone_cist` term takes one, since there the European example is simply an example.
**`ko-041`–`ko-050` close the prehistory deck and open Gojoseon, and are the first cards here whose
subject is a WRITTEN RECORD rather than a site.** The *IJKH* carries them — nine of its articles, found
through `api.crossref.org/journals/1598-2041/works` — while `journals.openedition.org` is behind the
Anubis wall again, `www.journals.uchicago.edu` is 403, and JSTOR, De Gruyter and Project MUSE each
answer a challenge page under a 200 status. Two findings are worth carrying. **THE COLLECTION'S
TWO-SCHOLAR CAP DECIDED A CARD**: `ko-048` wanted to be a card about Ch'oe Namsŏn, who built an account
of Korean origins around Dangun under colonial rule, and the plan spends its one scholar on `ko-703` and
asks the other historiographical cards to name schools and projects rather than people — so `ko-047`
takes the general **foundation myth** and `ko-048` takes **Dangun**, with Ch'oe Namsŏn cited and
described rather than carded. **Read a collection's own scope rules before choosing an answer term.**
And **a myth's own NARRATIVE was the hardest thing to cite**: everything openable about Dangun is about
how the figure has been used, so the story itself — the bear, the tiger, the garlic, the cave — comes
from **Hulbert's *The Passing of Korea*, 1906, on archive.org**, which tells it and calls it legend in
the same breath. Three cards ship with no picture because their subjects have no view — a region, a
corridor and a concept — and the contact sheet caught a **museum text panel** twice more.
**`ko-051`–`ko-060` take Gojoseon to the Han conquest and are carried by a SECOND HULBERT.** No
openable modern work sets out Chosŏn's eight prohibitions — DBpia is paywalled, the *Korea Journal* is
open access and serves no full text here, and the *Journal of Gojoseon & Dangun Studies* is shut — but
**Hulbert's *The History of Korea*, vol. 1 of 1905, is on Project Gutenberg**, gives all three
surviving articles, and carries the Gija tradition, King Jun's flight and the Yan frontier besides;
its HTML edition has page anchors, which is where those citations' page numbers come from. **When the
modern literature is shut, ask whether the period work is on Gutenberg and not only on archive.org.**
Three findings go with it. **A period source that answers everything is the one to watch the
concentration on**: `ko-053` first shipped three Hulbert citations of five and `check-cards.js` refused
it. **A REUSED SOURCE KEY CARRIES ITS PAGE NUMBERS, AND THEY WILL BE WRONG** — the second Hulbert
citation was reused from the existing `hulbert` entry, whose 337–38 belongs to another claim, where the
passage the card rests on is page 70. And **a key may be deliberately denied its bare name**:
`Yan_(state)` claims no bare surface and takes "state of Yan" instead, because 33 of the 34 bare
occurrences of *Yan* in the corpus are the state and the 34th is **Yan'an**, which the auto-linker's
boundary test would have matched.
**`ko-061`–`ko-070` FINISH THE GOJOSEON DECK ON A BOOK REVIEW AND AN OBITUARY.** McBride's *Asian
Perspectives* review of Byington's *The Ancient State of Puyŏ* is the only openable account of Buyeo
found anywhere and carries four of that card's claims; Falkenhausen's obituary of Hyung Il Pai is
another. **Where the book itself is shut, a specialist's review of it is a citable summary** — cited
as a review, of that book, by that reviewer, never as the book. Three findings go with it. **A DATE
LINE IS AN ASSERTION, AND ON A CARD ABOUT A CLAIM IT IS THE YEAR THE CLAIM WAS MADE**: `ko-062` first
shipped `Claimed date | c. 3000 BCE`, which `cardYears` parses, so the card sorted at the head of the
deck with Folio's own chronology quietly asserting the DPRK's dating of Gojoseon; it sorts at **1993**,
the year of the excavation. **A card about a concept or a people has fewer figures in it than a card
about an object**, so five of the ten needed lengthening and four date-line rows had a label and no
number — turned into unlabelled continuation lines, which is what `date-line.js` requires. And
**`ko-065` spends a later card's answer term**: "Buyeo society and kingship" has no openable source for
the four animal-named offices, where the literature does carry Byington's *secondary state formation*
argument — so `ko-078` must take a different term, the way `ko-058` and `ko-059` had to be split.
**`ko-071`–`ko-080` OPEN `ko-commanderies` BY WIDENING THE SOURCE BASE ON PURPOSE.** Six or seven works
had come to carry most of the Gojoseon deck, which is the concentration the Greece audit warns about, so
this batch went looking: **DOAJ, searched by subject, returns IJKH articles with their direct PDF paths
attached** and finds the issues the Crossref journal listing buries. It produced the two works the batch
rests on — de Benedittis on the hybridization of Nangnang culture (the Lelang tombs, the lacquer, the
census households and the colonial survey history in one article) and O and Kim on Chinbŏn (the *Hanshu*
passage naming all four commanderies, and the northern, southern and migration theories of where it
stood). Three findings. **A CONCEPT CARD TAKES A SOURCE ABOUT THE CONCEPT, NOT ABOUT THE COLLECTION**:
`ko-078` *chiefdom* and `ko-080` *prestige goods* are cited to Junker on Philippine chiefdoms and to
D'Altroy on complex early societies, which is also what their deck-agnostic glossary entries need.
**A PICTURE IS REJECTED AGAINST ITS NEIGHBOURS** — `ko-079`'s Xuantu map says less than `ko-071`'s map
standing two cards away and was dropped from the card while being kept on the glossary term, where
nothing stands beside it — and **four of the ten ship with no picture**, the Wunu Mountain City
photographs turning out to be three site interpretation panels, the same fault the sheet has caught
twice before. And **the duplicate-picture check earned its keep again**: `ko-077` first took the
bird-shaped vessel `ko-067` already carries, two cards on overlapping subjects returning one object from
one search, and the replacement — 1st-century iron tools — illustrates the card's own sentence better.
**`ko-081`–`ko-090` FINISH THE DECK ON FOUR CARDS ABOUT TEXTS, AND THE DATE LINE WENT WRONG A FOURTH
WAY.** `ko-087` is about a book completed in 1145 and sorted at **1075**, because a second row read
`Compiler | Kim Busik, 1075 – 1151` and `cardYears` takes the MINIMUM — after a dig date, a claimed
date and a stray era marker, this is the fourth distinct route to a wrong sort year here, and the
answer is always to read it back through `cardYears` before committing. `ko-083` was caught in the
same pass: **an era marker carries leftwards across a RANGE and not across "and"**, so `357 and 408
CE` yields only 408. Three further findings. **THE ADJACENT-ANSWERS RULE FORCED A CARD TO BE NAMED FOR
A PERSON**: the *Samguk sagi* and *Samguk yusa* differ by one word, so `ko-088` is answered by
**Iryeon**, who compiled the second, and the book gets a glossary entry without being any card's
answer. **THE PLAUSIBLE SENTENCE YOU CANNOT CITE IS THE ONE TO REWRITE**, and three were: the *Samguk
sagi*'s arrangement into annals, treatises and biographies, the *yusa*'s Mongol context cited to an
article that never mentions it, and *shamanism* as a term borrowed from Siberian ethnography — each
replaced by what an openable work actually says, and the third is a better sentence for it. And **the
surface sweep batch 8 made standing came up clean**, with one measurement worth keeping: `Armoury` and
`armourer` do NOT match the surface `armour`, the auto-linker requiring a non-letter after it, so a
first count of 19 Greek hits was really 18.
**`ko-091`–`ko-100` OPEN `ko-tk`, AND EIGHT OF THE TEN FIRST SORTED AS TIMELESS.** A period-overview
deck is made of concepts — investiture, tribute, indirect rule, genealogy, the epitaph, the wooden
tablet — and a concept card ships with no date line, which `cardStartYear` reads as 0. That is right
for one card among dated neighbours and **wrong when it is most of a deck**: four of the eight turned
out to have an anchor their SOURCES state, so they carry a date line AND `undatable: true`, which is
the `ko-073 lacquerware` shape. **Before accepting a timeless card, ask whether the sources date the
thing even though the term does not.** Two more findings. **A TERM THAT ALREADY EXISTS SATISFIES THE
PAIRING RULE ONLY IF IT SAYS WHAT THE NEW CARD NEEDS**: `ko-098` was going to be *aristocracy*, and
`Aristocracy` exists — cited to Aristotle and Polybius and linked from eleven Greece and Rome cards —
so pairing with it would have sent a Korean reader to Greek constitutional theory; the card takes
**genealogy** instead. And **the surface sweep paid IN ADVANCE for the first time**: `Epitaph` and
`Genealogy` were both drafted Korea-first, and five and eleven cards outside Korea respectively use
those words — for a Greek verse epitaph, the inscription of Ahiram, Hesiod's *Theogony*, the heroic
pedigrees of Argos. Both were rewritten before installing rather than after.

---

## The Korea bullet as it stood in CLAUDE.md (2026-09-12)

**Read this before writing a `ko-` card.** CLAUDE.md keeps the rules; this is its summary of the plan
verbatim, with the measured sourcing findings and the deck ids it named.

- `docs/korea-card-plan.md` — the **1000-card running order for the Korea collection** (`korea`): every
card's number, topic and deck, fixed in advance across 9 decks and 43 leaf decks. The sixteenth of the
planned collections, the eleventh history one, and the fifth to **create its own collection** — node,
tree, `COLL_THEME` hue and a new `ICON_SYMBOLS` mark (`taegeuk`) ship with the plan. **Read its five
scope decisions before writing anything**, of which three carry the most weight: **North Korea gets
thirty-five cards and is not a curiosity** (the same size as South Korea, with `ko-813`–`ko-815` and
`ko-819`–`ko-820` carding the evidence problem and how to read a DPRK source, so a reader meets the
epistemics before the claims); **four states are making accounts of their own actions here** — the
DPRK's official history, the ROK's older anti-communist historiography, the Japanese colonial
scholarship that shaped how Korean history was written for a generation, and the Chinese Northeast
Project — and all four are carded as accounts; and **the hardest colonial subjects are carded
directly**, forced labour and the comfort women system with the documented record and the range of
estimates, without settling the present-day dispute. Its **Sourcing section is measured rather than
assumed** and carries two more 200-status error documents (`jstor.org` serves a 3 KB "Client
Challenge"; `muse.jhu.edu` serves "Verification required!"), the finding that the recognition guide
has **no page for North Korea** because the United States has never recognised it, and the loss that
matters most — `digitalarchive.wilsoncenter.org` refuses the connection here. **Almost none of its
thousand topics matched an existing glossary key**, so expect the glossary to grow faster here than
anywhere since Greece — `ko-001`–`ko-100` alone added ninety-eight terms. **The plan's claim that NOT ONE
matched was wrong by one, and the exception is the useful half**: `Seoul` was already a cited term, so
`ko-010` reuses it — **the pairing rule is satisfied by a term that already exists, and
`add-glossary.js` overwrites in silence, so CHECK before running it.** The next card to write is the
lowest `ko-NNN` not yet in `data.js`; the index table under "THE SIXTEEN PLANNED COLLECTIONS" is the
lookup. **`ko-001` to `ko-100` have shipped** (Sep 2026) — the whole of `ko-early`, and the opening of
`ko-tk` — so the
collection is live and its 38 empty decks are coming-soon automatically, `isComingSoon` being true for
a node holding no card.
**📖 `docs/korea-card-plan.md` — READ BEFORE WRITING A `ko-` CARD.** Besides the plan itself it now
carries the batch account of `ko-001`–`ko-100`: which sources carried each batch, the open hosts found
(the *International Journal of Korean History*'s whole back run, *Asian Perspectives*' repository
copies, Hulbert on Gutenberg and archive.org) and the ones that are shut, the four distinct routes to a
wrong sort year, and the content decisions — the two-scholar cap deciding a card, a disputed island
keyed under the neutral name, a general glossary term rewritten when a second continent linked to it.
Not part of the site.
