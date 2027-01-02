# Russia — the 1000-card plan

**25 Dec 2026:** `ru-001`–`ru-100` are audited (`docs/full-audits/ru-001-100.md`); 16 answers went back to the plain term of their line.

**31 Dec 2026:** `ru-101`–`ru-200` are audited (`docs/full-audits/ru-101-200.md`); nine answers changed: `ru-103` Mongol tribute, `ru-110` Teutonic Order, `ru-123` Tokhtamysh–Timur war, `ru-124` breakup of the Golden Horde, `ru-131` move of the metropolitan see to Moscow, `ru-139` white-stone Kremlin, `ru-145` monastic colonisation, `ru-178` Crimean Khanate, `ru-190` Sigismund von Herberstein.

**31 Dec 2026:** `ru-201`–`ru-300` are audited (`docs/full-audits/ru-201-300.md`); 16 answers changed, mostly back to the line's own words: `ru-201` military reforms of Ivan IV, `ru-203` annexation of the Khanate of Kazan, `ru-208` Livonian Order, `ru-218` abolition of the oprichnina, `ru-219` Tsarevich Ivan Ivanovich, `ru-229` founding of the Moscow Patriarchate, `ru-241` Polish occupation of Moscow, `ru-244` First Militia, `ru-245` Minin and Pozharsky, `ru-246` liberation of Moscow in 1612, `ru-248` election of Michael Romanov, `ru-258` enserfment of the Russian peasants, `ru-261` Nikonian reforms, `ru-280` Peter's seizure of power, `ru-289` founding of Saint Petersburg, `ru-290` building of Saint Petersburg. The table of answer terms under "What carried this batch — `ru-201` to `ru-300`" is the record of 2026-11-08 and gives the older ones.

**31 Dec 2026:** `ru-301`–`ru-400` are audited (`docs/full-audits/ru-301-400.md`); 14 answers changed, mostly back to the line's own words: `ru-301` abolition of the Moscow Patriarchate, `ru-304` Petrine nobility, `ru-305` Petrine industry, `ru-306` Ural ironworks, `ru-307` Petrine cultural reforms, `ru-311` Tsarevich Alexei Petrovich, `ru-314` cost of the Petrine reforms, `ru-315` image of Peter the Great, `ru-321` Conditions of 1730, `ru-347` philosophes, `ru-356` founding of Sevastopol and Odesa, `ru-377` French Revolution, `ru-380` assassination of Paul I, `ru-394` annexation of Bessarabia. The table of answer terms under "What carried this batch — `ru-301` to `ru-400`" is the record of 2026-11-12 and gives the older ones.

The running order for the `col-42` Russia collection. Every card has a number, a topic and a deck,
fixed in advance, so the collection can be grown one card at a time across many sessions without
anyone having to remember where it had got to.

Not part of the site.

## How to use this (the whole point of the file)

**"Generate the next Russia card" means: take the lowest `ru-NNN` that is not yet in `data.js`, read
its topic and deck from the list below, research it, and add it.**

    node -e "global.window={};require('./data.js');const h=new Set(window.CARD_DATA.map(c=>c.id));
      for(let i=1;i<=1000;i++){const id='ru-'+String(i).padStart(3,'0');
      if(!h.has(id)){console.log('next:',id);break}}"

There is deliberately **no separate progress file**. `data.js` is the record of what exists, this file
is the record of what is planned, and the next card is whatever falls between them — so the two can
never disagree about where the work has got to.

Then write the card to the rules in CLAUDE.md ("Generating cards & glossary entries") and add it with:

    node .claude/add-card.js <card.json> <deckId>

**Always pass the deck id.** `add-card.js` falls back to the first leaf in the whole tree when it is
omitted, which is `cn-myth`, in the China collection.

Note that the numbering runs past 999, so ids are **not** all the same length: `ru-001` … `ru-999`,
then `ru-1000`. The command above pads to three digits, which is right for every id but the last.

## What a line in this list is, and is not

A line is a **subject to research**, not a fact to assert and not necessarily the finished answer
term. `ru-400 Battle of Borodino` is already an answer term; `ru-025 Slavic paganism` is an area, and
the card's actual answer — the word that gets blanked — is chosen while writing it, from what the
sources will support.

So: **a topic may be renamed, split, merged or dropped when the research is done.** Some will turn out
to be thinner than they look, and a few will turn out to be two cards. When that happens, change the
line here in the same commit as the card, and say so — this file is only useful while it is true.

The one thing that must not happen is a card written to fill a slot. The house rule stands: never
invent a date, a name or a definition. If a topic cannot be sourced, say so and replace the line.

Card ids run `ru-001` … `ru-1000`, in the order below. Numbering follows the tree, and the first seven
decks follow chronology, so their running order is roughly chronological — which also means an early
card and a late card in the same deck sort together on the study page, since cards are ordered by
`cardYears(answerDate)` and not by id. The last two decks are thematic and their order is a reading
order rather than a claim about dates.

## Allocation

| Deck | Subdeck | Cards | Range |
|---|---|---|---|
| Rus' | Before Rus' | 35 | ru-001–035 |
| | Kievan Rus' | 55 | ru-036–090 |
| | The Mongol conquest and the Golden Horde | 35 | ru-091–125 |
| | The rise of Moscow | 35 | ru-126–160 |
| Muscovy | Ivan III and Vasily III | 30 | ru-161–190 |
| | Ivan the Terrible | 35 | ru-191–225 |
| | The Time of Troubles | 25 | ru-226–250 |
| | The first Romanovs | 25 | ru-251–275 |
| The Russian Empire | Peter the Great | 40 | ru-276–315 |
| | From Peter to Catherine | 25 | ru-316–340 |
| | Catherine the Great | 40 | ru-341–380 |
| The Nineteenth Century | Alexander I and the war with Napoleon | 35 | ru-381–415 |
| | Nicholas I | 25 | ru-416–440 |
| | The Great Reforms | 40 | ru-441–480 |
| The End of the Empire | Late imperial Russia | 30 | ru-481–510 |
| | 1905 and the fall of the monarchy | 40 | ru-511–550 |
| Revolution and the Soviet Union | 1917 | 35 | ru-551–585 |
| | The Civil War and the making of the USSR | 30 | ru-586–615 |
| | Stalin | 40 | ru-616–655 |
| | The Great Patriotic War | 35 | ru-656–690 |
| | The Soviet Union after Stalin | 25 | ru-691–715 |
| Russia since 1985 | *(flat)* | 35 | ru-716–750 |
| Land, Peoples and Faith | The Russian land | 35 | ru-751–785 |
| | The peoples of Russia | 50 | ru-786–835 |
| | The Orthodox Church | 40 | ru-836–875 |
| Society, Ideas and Culture | Society and everyday life | 30 | ru-876–905 |
| | Russian thought | 20 | ru-906–925 |
| | Russian literature | 40 | ru-926–965 |
| | Art, architecture and music | 35 | ru-966–1000 |

Deck totals: Rus' 160 · Muscovy 115 · The Russian Empire 105 · The Nineteenth Century 100 ·
The End of the Empire 70 · Revolution and the Soviet Union 165 · Russia since 1985 35 ·
Land, Peoples and Faith 125 · Society, Ideas and Culture 125. **1000.**

## What the weighting is arguing

**The pre-Petrine centuries keep 275 cards, better than a quarter of the collection.** A Russian
history course usually opens with a paragraph on Rus', a paragraph on the Mongols and a page on Ivan
the Terrible, and then starts properly with Peter. Eight hundred years is not a prologue: the
institutions that Peter reformed, the church that Stalin persecuted and the frontier that Russia is
still arguing about were all made in them.

**The twentieth century gets 200 and not more** — 165 for the Soviet Union and 35 for everything
since 1985. It is the best-taught stretch of Russian history there is, it is where the accessible
sources are thickest, and it is the part of the collection most in danger of eating the rest. A
reader who wants the Eastern Front in depth is served by a war collection; this is the history of a
country.

**A quarter of the collection — 250 cards — sits outside the narrative altogether**, and 50 of those
are the peoples of Russia. See the decision below; it is the most important one in this file.

**Rus' gets 160 and the Kievan subdeck alone gets 55.** Partly for the reason above, and partly
because this is the period a reader is most likely to arrive at with something already fixed in their
head, from one national story or another. It needs room to be told as a period rather than as a
claim.

**The Orthodox Church gets a 40-card subdeck of its own.** For most of the thousand years this
collection covers, the Church was the largest institution in the country after the state, and for
some of them it was not clearly second. Distributing it through the reigns would leave the icon, the
monastery, the schism and the parish priest as footnotes to politics.

## Six decisions this plan forced on the tree

Written down because they were made here, not in the tree, and the reasoning is invisible from the
tree itself.

**Rus' is covered as the polity it was, and is never called "early Russia".** This is the hardest
decision in the file and the one most likely to be quietly undone by a card written in a hurry.
Kievan Rus' is the shared inheritance of three modern nations — Russia, Ukraine and Belarus — and the
proposition that it is the first chapter of a Russian national story is a claim made in the present,
by interested parties, about a state that had no idea any of the three existed. So the cards describe
a Slavic and Varangian polity centred on Kyiv, using the names its own sources use, and **the modern
claim on that inheritance is itself a card** (`ru-090 The inheritance of Rus'`) rather than an
unexamined assumption in the ninety before it. The collection is called Russia because that is the
country whose history it follows forward; it does not follow that everything upstream of Russia was
Russia.

**Nothing outside the Russian core is an "and the rest" deck.** `ru-peoples` gets 50 cards — the
largest subdeck in the collection — because Russia has been a multinational empire for longer than it
has been anything else, and the usual course treats the Tatars, the peoples of the Caucasus, the
Kazakhs, the Siberian nations, the Poles, the Finns and the Jews of the Pale as things that happen at
the edges of a Russian story. The mechanisms get cards too, not just the peoples: the *yasak*, the
Pale of Settlement, Russification, *korenizatsiya*, the deportations. This mirrors the rule in
`docs/world-history-card-plan.md` about running one chronological spine through Europe and hanging
everything else off it as an excursion.

**Some of the most important things in this collection happened to other people, and they are in it.**
The Circassian expulsions, the Holodomor and the Kazakh famine, Katyn, the deportation of the Chechens
and the Crimean Tatars, the Baltic annexations, Hungary in 1956 and Prague in 1968, the wars in
Chechnya, and Ukraine since 2014 all have cards. They are written as what happened, from the
scholarship, not as episodes in anybody's national achievement and not as an indictment either. A
collection that leaves them out is not a shorter history of Russia; it is a different and false one.

**The Church has a subdeck; Russian thought has a small one.** `ru-thought` is 20 cards — the
Slavophiles and Westernisers, populism, the religious philosophers, Eurasianism — because these
arguments run across every reign and reading them inside one is what makes each reign look like a
personality. It is deliberately small: most Russian thinking about Russia is done in the novels, and
`ru-literature` is twice its size.

**Literature is one subdeck of 40, not one per period.** Russian literature is read as a canon, the
same call the Rome plan makes about Latin. The authors and works live in `ru-literature`; the events
live in the narrative decks, and Pushkin's death is cross-listed to Nicholas I because the censorship
is the point of it.

**The deck breaks at 1985, not 1991.** *Perestroika*, *glasnost*, Chernobyl and the nationalities
crisis are the beginning of what happened next rather than the end of the Brezhnev era, and putting
the August Coup in a different deck from the reforms that led to it teaches the collapse as a
surprise.

## Dates, names and spellings

Three conventions, fixed here so that thirty sessions do not each decide them again.

**Dates.** Russia used the Julian calendar until February 1918, so its dates run behind the Western
ones — twelve days in the nineteenth century, thirteen in the twentieth. The October Revolution
happened in November. **A card gives the date in the style the event is normally cited in and says
which**, and for the revolutionary year gives both (25 October / 7 November 1917). Never silently
convert one into the other; the two dates are both true and the discrepancy is a fact worth teaching.

**Names.** Modern places take the form current English-language scholarship uses — Kyiv, Lviv,
Kharkiv for the modern cities. Historical entities keep the name the scholarship on *them* uses, so
the polity is "Kievan Rus'" and the card says outright that its capital is the city now called Kyiv.
**A spelling is not an argument and must not be made to do one silently**; where the choice carries
weight, the card says so in a clause rather than making the point by orthography.

**Transliteration.** One system throughout, and the familiar English form of a name that has one —
Tchaikovsky, Trotsky, Dostoevsky — since a reader searching for the card will type what they have seen
before. `GLOSSARY_ALIASES` is the place to catch the variants.

## History, not archaeology — and the two other pulls

**The rule itself lives in CLAUDE.md** ("FOLIO IS A HISTORY SITE, NOT AN ARCHAEOLOGY SITE") and the
site-wide rewrite pass is `docs/history-focus-plan.md`. Do not restate either here; what follows is
only what is specific to this collection.

The archaeology pull bites on `ru-before` and on the early half of `ru-kievan`, where the evidence is
kurgans, hoards and birch bark, and it comes with a companion this collection has to name:
**`ru-031 The Normanist controversy` is the Russian equivalent of Greece's Spartan mirage.** Whether
the Rus' were Scandinavians has been argued since the eighteenth century, was a matter of state policy
under Stalin, and is still not a neutral question. The card is about the evidence and about the
argument; it does not settle it, and a card that quietly picks a side while sounding neutral is worse
than one that picks a side openly.

Two other pulls are stronger here than the archaeological one:

**Great men.** Russian history is taught as a queue of tsars and general secretaries, and the tree
above concedes that a reign is a real unit of periodisation — five subdecks are named after one
person. The safeguard is the rule the Rome plan uses: **no person is the subject of a run of cards.**
Where several cards carry one name they are events, offices, laws and works, not episodes of a
biography, and the 250 thematic cards have almost no personal names in them at all.

**The state's own account.** Every state writes a flattering history and Russia's has been rewritten
more often and more completely than most — under Nicholas I, under Stalin, and again in the last
fifteen years. The accessible material reflects that, in both directions: a great deal of what is
easily reachable in English about modern Russia is advocacy, from one government or another. The rule
is the site's ordinary one applied strictly — **write what reputable scholarship and intergovernmental
record support, name a disputed thing as disputed, and never repeat any state's account of its own
actions as established fact.** That applies to the Russian state and equally to the states that oppose
it.

**Modern scholars are capped at two in the thousand and the plan spends none of them.** Nothing
happened to Russia's past that Evans did to Bronze Age Crete. The two places one was nearly earned are
the Normanist argument and the opening of the Soviet archives after 1991, and both are better told as
what changed than as who changed it.

## Sourcing, and one thing that has got harder

Russian history is well served in English: a large open scholarly literature, digitised primary
sources, and the whole nineteenth-century reference shelf on the Internet Archive. Three warnings
worth having in advance.

**Soviet statistics are artefacts, not measurements.** Production figures, harvest returns, census
results and casualty totals were produced by a system with reasons to shape them, and several were
falsified outright — the 1937 census most famously. A card giving a Soviet figure says whose figure it
is and, where the scholarship gives a range, gives the range.

**Many Russian archives have closed since 2022**, and some of the best work of the 1990s and 2000s
rests on documents that cannot now be re-examined. That is not a reason to avoid it — it is the
scholarship, and it was peer-reviewed — but where a claim turns on a single archival citation the card
should be written to what the argument establishes rather than to the document.

**Casualty figures for the twentieth century are contested and the disagreements are large.** Soviet
war dead, famine mortality and Gulag deaths all have live scholarly ranges, and picking the highest or
lowest number and stating it flat is the commonest way this material goes wrong. Give the range and
name whose it is.

## Living beside the other collections

**World History is the survey and never waits for this collection.** Russia and the USSR run through
`wh-586`–`wh-600` (the steppe empires), the age of revolutions, both world wars and the whole Cold War
deck, at survey altitude. The rule in `docs/world-history-card-plan.md` cuts both ways: ten sentences
on the Russian Revolution is a different card from ten sentences on the July Days.

**The Cold War is the pair to watch**, and `docs/us-card-plan.md` now exists, so here is the table this
paragraph used to ask for:

| subject | here | in `col-41` United States |
|---|---|---|
| the origins of the Cold War | a Soviet reading of encirclement and of what the war had cost | `us-856` — an American reading of an ally that did not leave the countries it had liberated |
| the Cuban Missile Crisis | `ru-706` — a Soviet decision and a Soviet retreat | `us-888` — thirteen days in Washington, and the concession that was kept quiet |
| the space race | Sputnik and Gagarin as Soviet achievements | `us-877` — Sputnik as an American shock, and what it did to schools and budgets |
| the arms race | Soviet strategic doctrine and its costs | `us-865`, `us-874`, `us-878` — deterrence, brinkmanship and the military-industrial complex |

Neither collection carries the other's card. `ru-706` is about a Soviet decision and a Soviet retreat,
not about thirteen days in Washington.

One pair already exists: **`ru-274 Treaty of Nerchinsk` and `cnh-546 Treaty of Nerchinsk`** in
`docs/china-card-plan.md` — Russia's first treaty with China and the limit of its Amur expansion on one
side, the Kangxi settlement of a frontier the Qing had just secured on the other.

**And `docs/ww2-card-plan.md` cards the same war from the other altitude**, which is the largest overlap
this collection has with anything:

| subject | here | there |
|---|---|---|
| the Eastern Front | `ru-656`–`ru-690` — the Great Patriotic War, a Soviet national experience and its memory | `ww2-261`–`ww2-400` — the theatre where the European war was decided |
| Katyn | `ru-658` — a Soviet crime and a Soviet lie maintained for fifty years | `ww2-155`, `ww2-326` — an atrocity, and the discovery that broke the Allied coalition's Polish policy |
| the Holocaust | `ru-671` — the Holocaust in the Soviet Union, from the Soviet side | `ww2-731`–`ww2-790` — the whole of it |

That plan's rule about the four pulls is this one's rule generalised, and its national-memory section
names the Great Patriotic War among the versions to card as a **subject** rather than write in.

## Cross-listing

A card may belong to several decks; `subtreeCardIds` dedupes with a `Set` at every branch, so the
collection total stays honest. Each card is listed **once** below, in its primary deck. Cross-list a
second home at writing time where it genuinely earns one — the obvious cases:

- `ru-938 The death of Pushkin` → also `ru-nicholas-i`, where the censorship is
- `ru-443 The emancipation of the serfs` → also `ru-society`, which is where serfdom is taught
- `ru-156 Andrei Rublev`, `ru-157 The Trinity icon` → also `ru-church`
- `ru-262 The Raskol`, `ru-263 The Old Believers` → also `ru-church`
- `ru-638 The Holodomor`, `ru-674 The deportation of the punished peoples` → also `ru-peoples`
- `ru-484 The Trans-Siberian Railway` → also `ru-land`
- `ru-712 The Soviet dissident movement`, `ru-964 Samizdat` → each other's decks

Do not cross-list wholesale. A deck that contains everything relevant is a deck nobody finishes.

## Glossary

The site rule stands: **a new card ships with a cited glossary entry for its own answer term, in the
same commit** (`docs/card-glossary-pairing.md`).

This collection starts with a head start no other has had. Phase 3 of the glossary citation pass wrote
every country in the world, so **all eighteen post-Soviet successor states are already there and
already cited** — Russia, Ukraine, Belarus, the three Baltic states, the three in the Caucasus, the
five in Central Asia, plus Poland, Finland and Mongolia. What is missing is everything historical:
there is no `Rus'`, no `Tsar`, no `Serfdom`, no `Boyar`, no `Bolshevik`. Write those **cited from the
start**, at the `GLOSS_SRC_TARGET` bar of 2, rather than opening a backlog to be closed later.

Two glossary-specific cautions follow from the naming rules above. A term whose surface is an ordinary
English word — `Soviet`, `Duma`, `Thaw`, `Terror` — needs `GLOSSARY_CASESENSITIVE` or a narrower head
word, or it will auto-link inside sentences that do not mean it. And a term with a well-known variant
spelling needs its alias written the day the term ships, not the day someone notices the link failing.

## Changes made while writing

Recorded here because the file is only useful while it is true.

**2026-09-05, `ru-001`–`ru-010` written.** Two lines were renamed when the research settled what the
answer term actually is. **`ru-006` "Scythian gold" is now "Scythian gold and the animal style"** —
"Scythian gold" is a subject rather than a term a reader could be asked for, and the thing the gold
*is* has a name of its own that the scholarship uses and the glossary can head. **`ru-009` "Greek
colonies on the northern Black Sea" is now "Olbia and the Greek colonies of the northern Black Sea"**,
for the same reason: a card blanks one word, and the collective subject is carried by the background
around the one city that Herodotus and Strabo both describe. The other eight lines stand as written.

That batch also confirmed the file's warning about Rus' from the other end: the first ten cards are
about the western steppe, the Cimmerians, the Scythians, the Sarmatians and the Greek cities of the
Crimean coast, and not one of them is about anybody who would have recognised the word Russia. The
glossary entries were written to match — `Cimmerians`, `Scythians`, `Sarmatians`, `Kurgan`,
`Animal_style`, `Eurasian_Steppe`, `Pontic-Caspian_steppe`, `Pastoral_nomadism` and
`Bosporan_Kingdom` are all new; `Olbia` already existed, cited, from the glossary pass.

**2026-09-17, `ru-011`–`ru-020` written** — the Goths, the Huns, the Avars, the Bulgars, Volga
Bulgaria, the Khazars, the Khazar Correspondence, Itil, the Magyars and the Pechenegs, which finishes
the steppe-neighbours half of `ru-before`. **One line was renamed and one answer term is not the
line's own words.**

**`ru-017` "The Khazar conversion to Judaism" is now "The Khazar Correspondence."** A card blanks one
word, and the conversion is not a word a reader can be asked for; what the conversion is *known from*
is, and it is the term a reader meets again. The card is therefore about the evidence — the letters
Hasdai ibn Shaprut and King Joseph exchanged, recovered in the 16th century, and the different
account in the Cairo Genizah fragment — with al-Mas'udi's third dating and the *Kuzari*'s fourth
beside them. This is the shape `ww2-140` takes with the Hossbach Memorandum: **a line naming a
PROCESS usually wants the document the process is known through.**

**`ru-018`'s answer is `Itil` and its glossary key is `Atil`.** The house rule keys a term on the
Wikipedia article slug, and the article is *Atil*; the translation the card rests on writes Itil, and
so does most of the literature, so the term carries `Itil` as its first alias and the card blanks
that form. A reader clicking "Itil" meets a popup headed "Atil" whose first clause says both, which
is the honest way round.

### What carried the batch, and what to reuse

**The spine is four open sources and it will carry the next twenty cards too.** Léger's 1884 French
translation of the *Chronique dite de Nestor* is the Primary Chronicle in an edition whose copyright
has expired, and it carries the Obri proverb, the Khazar sword tribute, the 915 and 968 Pecheneg
entries, Sviatoslav's skull cup and the 985 Bulgar campaign. **Bury's *A History of the Eastern Roman
Empire* (1912) is the structural narrative** for the Khazars' neighbours, the Magyars' two steppe
homes and the Pechenegs' eight tribes, all of it drawn from *De administrando imperio*, which has no
open English translation. **Sprenger's 1841 al-Mas'udi** is the Arabic geography of the lower Volga —
Itil in three parts, the nine judges, the Khwarezmian guard, the Volga Bulgar conversion. And the
**ancient-DNA literature is open and excellent**: Gnecchi-Ruscone 2022 on the Avar elite, the same
author's 2025 PNAS paper on the Huns, and Maróti 2022 on all three of Huns, Avars and Magyars at
once.

**A Russian-language journal registers its metadata in Russian, so cite the work in Russian.**
`check-citations.js` reported three mismatches against Crossref for *Археология Евразийских степей*,
because the citations had been written from the journal's own English article pages. Crossref is not
wrong there and the `CROSSREF_WRONG` table is the wrong instrument: the article's own title IS
Russian, and CLAUDE.md's rule already says to cite a foreign-language work untranslated. Rewritten in
Cyrillic, all three match. **Expect this on every Russian, Ukrainian and Tatar journal this collection
reaches for.**

**AND RULE 6 OF `check-cards.js` CANNOT SEE ANY OF THEM, WHICH IS A GAP THIS COLLECTION WILL WIDEN.**
Its `LANGS` table keys on journal-name patterns per language and has no Cyrillic row at all, so two
Russian sources on one card pass in silence. `ru-018` is such a card and the judgement is deliberate:
Samosdelka is published by its own excavator in Russian and nowhere else, so both papers are his and
both are in that language. **The fix is NOT a single "Cyrillic" row** — Cyrillic is Russian,
Ukrainian, Bulgarian and Serbian at once, and `wh-448` already cites a Ukrainian journal, so the
table would conflate four languages the way its own header warns against. It wants a row per language,
which is a tool change with its own measuring to do; measured on 2026-09-17, exactly two cards in the
corpus would be reported.

**The locator span rule bites hardest here.** A `people` or `state` card with an authored `area` is
drawn on the personal atlas only for the years its own date line names, and BOTH ends bind
(`test-date-line.js` section 4) — so a date line written in centuries draws nothing a reader will
ever see. Every one of these ten states two readable years, which meant declining to assert an end
date that could not be sourced: the Pechenegs are drawn 830–972 rather than to their real end,
because Bury gives the westward move "early in the ninth century" and the chronicle gives 972, and
nothing openable gave the rest. **A narrow honest window beats a wide invented one.**

**Curta's negative finding is the most useful thing in the batch** and is why `ru-013` is what it is:
early Avar belt fittings are absent from the lands north, east and south of the Carpathians beyond a
couple of pieces, so the Avar dominion over eastern Europe that the Primary Chronicle's proverb
implies is a historians' inference the archaeology does not support. The card carries the proverb AND
the finding, which is this file's rule about a state's account of itself applied to a chronicle's.

**One alias is a known future collision.** `Pannonian_Avars` claims the surfaces "Avars" and "Avar",
which are also the names of a people of Dagestan — and `ru-peoples` will card the Caucasus. When that
card is written, the Dagestani term needs a narrower head word and its own alias list, and this one's
may need trimming; `check-gloss-links.js` is what will report it.

The glossary entries were written to match: `Pannonian_Avars`, `Bulgars`, `Volga_Bulgaria`,
`Khazar_Correspondence`, `Atil`, `Magyars` and `Pechenegs` are all new, cited at the bar and
illustrated. **`Goths`, `Huns` and `Khazars` already existed**, cited, from earlier collections — so
three of the ten cards satisfied the pairing rule without a new term, which is the head start this
file predicted the collection would NOT have and does, wherever World History has been there first.

**2026-09-17, `ru-021`–`ru-030` written** — Proto-Slavic, the Sclaveni, the East Slavs, the Vyatichi,
Slavic paganism, Perun, the Merya, the Balts, the Varangians and the Rus' people, which finishes
`ru-before` except for its last five cards. **Two lines were renamed and one was left exactly as it
stood, against this file's own prediction.**

**`ru-024` "The East Slavic tribes" is now "The Vyatichi."** A card blanks one word and a dozen tribal
names is not one; the chronicle's own list belongs in the background, and the one tribe it says most
about — a founder called Vyatko, a funeral rite described in the present tense, a tribute in silver
per plough, three campaigns to subdue it — is the term a reader meets again. **`ru-027` "The
Finno-Ugric peoples of the forest" is now "The Merya,"** for the same reason one step further: the
chronicle lists fifteen such peoples, and the Merya is the one with a reconstructed language, a
4th-century notice under another name and an archaeology that can be mapped.

**`ru-025` stands as written, which is worth recording because this file warned it would not.** The
line was flagged at the top as "an area" whose answer would have to be chosen while writing. It
turned out that *Slavic paganism* is itself a term the scholarship heads and the glossary can carry,
so the line and the answer are the same words. **A line flagged as too broad is still worth testing
before it is narrowed.**

### What carried this batch, and what the next twenty will want

**Two ancient works carry six of the ten cards and both are open.** Mierow's 1915 *Getica* gives
Jordanes' Venethi, Antes and Sclaveni as three names for one stock, the Sclaveni's bounds from
Noviodunum and Lake Mursianus to the Dniester and the Vistula, the Aesti on the shore of Ocean, and
Ermanaric's northern peoples; Dewing's Loeb *Wars* VII.14 gives Procopius' ethnography — one god who
makes the lightning, no fate, rivers and nymphs, scattered hovels, no single ruler, one tongue, and
the older name Spori — plus Chilbudius and the raids that made the Danube crossable at will. **Both
are cited twice on some cards at different page ranges**, which `check-cards.js` allows because its
first rule counts ancient authors apart and caps at two.

**The chronicle is now the collection's spine rather than one source among four.** Léger's pagination
matters, so it is recorded here: the Varangian Sea and the sons of Japheth at 2, the tribal and
tribute-paying lists at 7–8, Radim and Vyatko and the funeral rite at 9–10, the 859 tribute at 14,
Rurik's towns at 16, the 907 oath by Perun and Volos at 24, Igor's treaty at 41, Sviatoslav and the
Vyatichi at 51, Vladimir's idols at 64 and 66, the destruction of the Kyiv idol at 96–97, and
Monomakh's road to Rostov through Vyatichi country at 251.

**Four Russian-language journals are open and answer, and three of them are one journal.** *Вопросы
ономастики* carries the reconstruction of Merya from substrate toponymy, the Mari–Merya–Muroma
ethnonyms, Jordanes' forest-zone peoples and the Baltic hydronymy of the upper Dnieper and middle
Oka; *Stratum plus*, *History: Facts and Symbols*, *Archaeology and Early History of Ukraine* and
*Locus* carry the temple rings, the upper Oka as a contested frontier, the Zbruch idol and the
argument over where the Rhos ruler sat. **Crossref holds the ENGLISH article title and the Russian
journal title for all of them**, so the citation is written that way round and matches; this is the
same journal-metadata rule the last batch found, from the other side.

**A `region` locator was authored for the first time in this collection.** `ru-024` is drawn as a
dashed wash over the upper and middle Oka rather than as a dot, because the Vyatichi are a people and
a dot in the middle of a river basin is the false precision the dashed shape exists to avoid. Its
date line had to be extended to `to c. 1150 CE` for the reason the last batch recorded: a `people`
card with an authored area is drawn only between the two years its own date line yields, so the wash
would otherwise have stopped in 982 while the card's own prose ran to the twelfth century.

**Four of the ten carry no locator at all, and that is the answer rather than a gap.** Proto-Slavic
has a disputed homeland and a wash would settle it; the East Slavs and Slavic paganism are spread
across the whole East European Plain; and the Varangians are men on a route rather than a place, so
the honest mark would have been Constantinople, which says something about the guard and nothing
about the people. **Ask what a reader could stand on, and take the empty answer when there is one.**

**Two pictures needed a caption that argues with them.** The Zbruch pillar is the most reproduced
image of Slavic paganism there is and its antiquity has been contested since 2011, so the caption
says so and the card gives the dispute a sentence; and the Radziwiłł miniature of Perun's idol is a
Christian illustrator's guess five centuries after the event, which the caption states rather than
letting the drawing pass as a witness.

**One thing was measured and not acted on.** The glossary term `Coinage` is tagged greece and
anatolia, so `check-gloss-links.js` reports `ru-024`'s "a silver coin" as a cross-region auto-link.
The term's own description is a general definition of coined money and the link is right in sense;
the tags record where the western series began, not what the term is about. **Left as it is.**

The glossary entries were written to match: `Proto-Slavic`, `Sclaveni`, `East_Slavs`, `Vyatichi`,
`Slavic_paganism`, `Perun`, `Merya`, `Balts`, `Varangians` and `Rus'_people` are all new, cited at
the bar and illustrated — **ten new terms for ten cards, with no head start at all this time**, which
is what this file predicted and the last batch did not deliver. Two aliases are deliberate and worth
knowing: `East_Slavs` claims the adjective "East Slavic", and `Rus'_people` does NOT claim the bare
"Rus'", which `Kievan_Rus'` already carries in its curly-apostrophe form. **This collection writes the
ethnonym with a STRAIGHT apostrophe** — the corpus is mixed, but `ru-001`–`ru-020` are straight and a
card's bolded answer term has to match its own `answer` field exactly.

**2026-09-17, `ru-031`–`ru-040` written** — the Normanist controversy, Staraya Ladoga, Gnyozdovo and
the two trade routes, which **finishes `ru-before` at its full 35 cards**, and then Kievan Rus',
Rurik, the Primary Chronicle, the calling of the Varangians and Novgorod, which opens `ru-kievan`.
**Two lines were retitled, one answer term was narrowed, and one card needed no glossary term at
all.**

**`ru-034` is now "The route from the Varangians to the Greeks."** The word *trade* was this file's
and not the chronicle's: the passage at Léger 4–5 calls it simply the road from the Varangians to the
Greeks, and that is also the title of the English article the glossary key follows. **Where a line
paraphrases a source's own phrase, prefer the phrase.**

**`ru-039` stands exactly as written, and that is worth recording because it looked like a
retitle.** "The calling of the Varangians" reads like a description rather than a term, and the
obvious candidate was *Invitation of the Varangians* — which turns out to be a REDIRECT to an
English article titled *Calling of the Varangians*. **Check which of two names the encyclopedia
actually heads before assuming the plan's wording is the loose one.**

**`ru-040` "Novgorod in the ninth century" is answered by `Novgorod` alone**, keyed on the article
slug `Veliky_Novgorod` with the bare name as its first alias. The line's own subject is the ninth
century and the card keeps it — the likeliest history of the name is that both the Slavonic
*Хълмъгородъ* and the Norse *Hólmgarðr* belonged first to the centre now called Rurik's Hillfort, two
kilometres upstream, and were carried over to the city beside it, with Hedeby passing its name to
Schleswig as the parallel. **A bare `Novgorod` alias was measured before it was claimed**: twelve
occurrences in the corpus, none of them inside *Nizhny Novgorod* or *Novgorod-Seversky*. `ru-147`
(the annexation of Nizhny Novgorod) will need its own term or a hand-written link when it is written.

**`ru-036` needed no new glossary term, and this is the shape to check for FIRST.** `Kievan_Rus'` has
been a cited term at the bar since the citation pass, so the pairing rule was already satisfied —
and `add-glossary.js` overwrites in silence, so writing one would have replaced a four-source
description with a three-sentence one. **Grep the glossary keys before the research, not after.**

### What carried this batch

**Four open works carry eight of the ten cards.** Shchavelev's survey of the tenth-century towns in
*Shagi / Steps* is the spine: of 25 town names in the chronicle only Kyiv, Vyshgorod, Vruchiy and
Rodnya can be confidently placed in that century (45); Ladoga's Norse *Aldeigjuborg* is the only
oikonym in eastern Europe built to the standard Scandinavian X + borg pattern, first written in a
skaldic poem of about 1010 (47); *Hólmgarðr* belonged first to Rurik's Hillfort and was transferred,
on the Hedeby–Schleswig model (47–48); and Gnyozdovo — the largest tenth-century complex in the lands
of the Rus' and an almost unreadable ninth-century farmstead before that — is named in no source, so
*Sýrnesgarðr* and the treatise's *Miliniska* are both hypotheses (40, 48). Musin and Stanisławski in
*Przegląd Archeologiczny* give Ladoga's post-and-plank halls (after 880, floors of the 920s and 930s,
the large building of the 940s with balances, weights and wooden figures), the trade-diaspora reading
of them, and the tenth-century pottery chronology for Novgorod and the hillfort (176, 207–208).
Howard-Johnston's "Rus and Khazars" gives the dirham evidence, the fur argument, Gotland as the
financial centre, and the **six or seven hectares** of the hillfort's fortified core in the middle of
the ninth century (383–385, 389). And Montgomery's translation of Ibn Faḍlān gives the Rūsiyyah at
the Atil, the ten-thousand-dirham neck bands and the merchants' prayer (5, 7, 8, 10) — plus, on p. 3,
the sentence that let `ru-031` be written at all: *I am neither a Normanist nor an anti-Normanist.*

**The Bonn corpus edition of `De administrando imperio` is open and is the primary source for the
Dnieper road.** Bekker's 1840 *De thematibus et de administrando imperio* carries chapter 9 whole at
pp. 74–80, Greek with a Latin translation facing — the monoxyla coming down from Nemogardas,
Miliniska, Teliutza, Tzernegoga and Vousegrade, the gathering below Kyiv, and the named cataracts with
their glosses (*Gelandri*, "the noise of the rapid"; *Neaset*, where the pelicans nest in the stones).
**Look for the nineteenth-century corpus edition before writing a Byzantine work off as untranslated.**

**Fomin and Isakova in the *RUDN Journal of Russian History* is the historiography, and it has to be
read for what it establishes rather than for the side it takes.** Its author is an anti-Normanist;
what the article documents, and what `ru-031` and `Normanist_controversy` rest on, is Schlözer's
five-volume *Nestor* (Göttingen, 1802–1809) deriving *Rus'* from Roslagen, Ewers answering it in 1808
and again in 1814 and 1826, the demonstration that Roslagen is a late name where Uppland was earlier
*Sialand*, the "convincing silence" of the sagas about Rurik against their memory of Rollo, the Swede
Petreius first claiming Rurik for Sweden in 1614–1615, and — the sharpest thing in it — that the
charge of *Russian national pride* was introduced into the argument by Schlözer himself (153–156).

**A student-section article was found, read and REFUSED.** *Norman Theory and the Formation of Russian
Statehood* (RUDN Journal of Public Administration, 2023) is open, on subject, and dates the beginning
of East Slavic statehood to "the beginning of the VIth century" in its own abstract. **Read the source
before citing it**; a peer-reviewed journal's student section is not the bar this collection is held to.

**Crossref registers Márta Font's article under its printed CYRILLIC byline.** The Slavia Antiqua
piece on the early Slavs in the Primary Chronicle is printed «МАРТА ФоНТ» over a Russian title, and
`check-citations.js` reported the Latin form as a mismatch on three cards. The citation was corrected
to **Марта Фонт** — the byline the work carries. This is the last batch's journal-metadata rule met
from a third side: the title, the journal name AND the author all follow the printing.

**Two cards carry no locator, and both refusals are about disagreement rather than absence.** A
controversy has no place a reader could stand, so `ru-031` has none; and `ru-037` has none because the
chronicle's two recensions seat Rurik at two different towns, so a dot would settle what the card says
is unsettled. `ru-034` and `ru-035` are routes rather than places and are marked at their cruces
instead — the **Dnieper rapids** and **Bulgar** — which is the honest answer to "is there somewhere a
reader could stand?" for a road hundreds of miles long.

**And one locator name had to be set by hand.** `add-locators.js` defaults the dot's label to the
card's own answer term, which for `ru-039` gave a dot labelled *Calling of the Varangians* — a place
called an event. Passing `name` fixed it. **Read the tool's own report line for every locator it
writes**; a wrong label draws perfectly.

**Three pictures needed a caption that argues with them, and a fourth needed no date at all.** The
Prokudin-Gorsky plate of Staraya Ladoga shows a collapsed rubble rampart rather than a fortress, so
the caption says the walls were then in ruin; the 1805 engraving of Rurik sits above a plinth bearing
his name and title, so the caption says no contemporary description of him survives and every portrait
is an invention; and Kivshenko's painting of the calling is dated in the caption to 1889, a thousand
years after the meeting it imagines. The fourth is the Black Chamber at Bolgar, whose standing
building is much later than the ninth-century traffic — so the caption says the photograph was taken
in 1886 **on the site of** the market rather than dating the building at all. **Where a date cannot
be sourced, say where rather than when.**

**`upload.wikimedia.org` and `api.php` both rate-limited hard in the middle of the picture pass, and
`commons.wikimedia.org/w/thumb.php?f=<FILE>&width=N` was what still served.** Three candidates could
not be looked at by either of the routes the contact sheet tries; that one fetched all three on the
first attempt. **It is in CLAUDE.md's own list of fallbacks and it is the one that worked.**

**One thing was measured and not acted on, for the second batch running.** `check-gloss-links.js`
reports `ru-035`'s "coins" as a cross-region link to `Coinage`, tagged greece and anatolia. The term
is a general definition of coined money and the link is right in sense. **Left as it is**, exactly as
on `ru-024`.

The glossary entries were written to match: `Normanist_controversy`, `Staraya_Ladoga`, `Gnyozdovo`,
`Route_from_the_Varangians_to_the_Greeks`, `Volga_trade_route`, `Rurik`, `Primary_Chronicle`,
`Calling_of_the_Varangians` and `Veliky_Novgorod` are all new, cited at the bar and illustrated —
**nine new terms for ten cards**, the tenth being `Kievan_Rus'` above. `Normanist_controversy` is keyed
on a REDIRECT rather than an article title, deliberately: English Wikipedia heads the subject
*Anti-Normanism*, which names one side of a two-sided argument, and the controversy is what the
literature calls it — Montgomery capitalises it. Its aliases carry *Normanist theory*, *Normanism*,
*anti-Normanism* and *Norman theory*, so every surface reaches it. `Staraya_Ladoga` deliberately does
NOT claim the bare "Ladoga", which is a lake.

**2026-09-17, `ru-041`–`ru-050` written** — Oleg, the seizure of Kyiv, the treaties, the raids on
Constantinople, Igor, Olga, her baptism, Sviatoslav, the end of Khazaria and the Danube dominion.
**Five of the ten lines are answered by something other than their own words, and the reasons are
four different rules.** `ru-041` is **Oleg the Wise**, which is what the encyclopedia heads the
article — *Oleg of Novgorod*, the plan's own wording, is a redirect to it, which is `ru-039`'s
finding from the other side. `ru-042` "The seizure of Kyiv" is **Askold and Dir**, the thing the
event was about, because `Kyiv` has been a cited glossary term since the geography collection and
the line therefore had no term of its own left to teach — the `ww2-133` shape, a line named after
something the glossary already holds wanting the moment rather than the name. `ru-047` "The baptism
of Olga" is **De Ceremoniis**, `ww2-140`'s shape: a line naming a process wants the document the
process is known through, and here the document's SILENCE is the card, the one contemporary
Byzantine record of the visit describing two receptions to the coin and never mentioning a baptism
or a year. `ru-050` "Sviatoslav's Balkan campaigns" is **Pereyaslavets**, the town the campaigns
were about and the one the prince said was the centre of his lands.

**AND `ru-044` IS THE FIFTH FOR A DIFFERENT REASON: ITS ANSWER TERM ALREADY EXISTED, CITED AND
ILLUSTRATED.** "The Rus' raids on Constantinople" is answered by **`Greek fire`**, which decided the
largest of them, and `Greek_fire` has been a three-source glossary term with a picture since long
before this collection — so the pairing rule was satisfied and `add-glossary.js` would have
overwritten it in silence, exactly as it nearly did to `Kievan_Rus'` on the last batch. **It was
found by accident**: a sweep measuring bare-alias surfaces printed `gloss:Greek_fire`, where the
grep that should have caught it had searched the keys for `greek fire` with a SPACE and the keys use
an UNDERSCORE. **Grep the glossary keys in their own slug form** — `answer.replace(/ /g, "_")` — or
the check silently answers no for every multi-word term there is.

**`ru-044` IS ALSO THE ONLY CARD IN THE BATCH MARKED `undatable`.** Its date line carries the years
of the RAIDS, 860, 907 and 941, because that is what the card is about; Greek fire is conventionally
dated to the 670s, so the sort year is one arbitrary moment inside the term rather than a date the
term is given. It is rated 2, so it is the only card here the minigames can reach, which is the only
place the flag bites.

**RULE 1 REPORTED FIVE OF THE TEN AND FOUR OF THE FIVE WERE THE CHECKER MISREADING A MEDIEVAL
WITNESS.** This stretch of the collection rests on four texts written between the 820s and the
1110s, and three passages of any one of them tripped `check-cards.js`'s cap on an author cited in
more than two of a card's sources. That list exists precisely to separate six passages of one
witness from six pages of one scholar, so `leo the deacon`, `liudprand of cremona` and
`constantine vii porphyrogenitus` were added to its `ANCIENT` alternation, on the Ibn Battuta
precedent and with the same whole-name anchoring that makes such an addition safe. **The fourth is
not a person at all and is the interesting one**: the Primary Chronicle is anonymous, so its
citations open on the work's own title, and `authorOf` read *Chronique dite de Nestor* as an author —
the fault the tool already guards against for a title in QUOTES and cannot see through an
ITALICISED one. It joins the anonymous works the list already carries by title. **The fifth finding
was real**: Howard-Johnston stood in three of `ru-049`'s six sources and two of his page references
were merged into one citation. Rule 1 now reads zero over the whole corpus.

**ONE SOURCE WAS OPENED, READ AND REFUSED, WHICH IS THE SECOND TIME IN THREE BATCHES.** Pivén's
"The Anthroponym of Prince Oleg Veshchy as a Possible Legacy of the Venetians" (*Izvestiya of Altai
State University* 2022, `10.14258/izvasu(2022)5-09`) is open, peer-reviewed and squarely on the
subject, and it argues that Oleg's name is a Slavic demonym from Ologost — modern Wolgast — rather
than a form of Old Norse *Helgi*. That is a heterodox etymology, and citing it for the name would
put a card's weight on a marginal position when Howard-Johnston's Helgo/Oleg equation carries the
same point from the mainstream. **An open source on the exact subject is not therefore a source for
the claim you want.**

**TWO SENTENCES WERE WRITTEN AND THEN UNWRITTEN BECAUSE THE SOURCE TO HAND DID NOT CARRY THEM, and
the second repair made a better card.** `ru-049` closed on the Sarkel site being excavated before
the Don was dammed — true as far as I know and carried by nothing I had read, so it was replaced by
the Vyatichi's silver coin a plough, which Léger does carry. `ru-050` said Pereyaslavets is not
Preslav and its site is argued over; neither Léger nor Theotokis says so. What they DO each say is
the honest version: **the chronicle writes Pereyaslavets where Leo the Deacon's account of the same
war calls the city Preslav**, so the card now describes what the two traditions NAME rather than
adjudicating between them. **Where a claim needs a source you have not read, say what your sources
say instead** — it is usually the sharper sentence.

**THE OPEN SOURCES THAT CARRY THIS STRETCH.** Léger's chronicle remains the spine (Oleg at 17–18 and
22–25, his death at 30, Igor at 32–34 and 42, Olga at 42–48, Sviatoslav at 49–50, 53–54 and 59–60).
Beside it: **Constantine VII's *De administrando imperio*** in Bekker's Bonn edition, whose ninth
chapter names Sviatoslav son of Ingor at Novgorod — the one contemporary trace of two of these
princes — and whose forty-second tells how Sarkel was built, kilns and river-gravel lime and all;
**his *De cerimoniis*** in Reiske's Bonn edition, pages 594–598, the two receptions of the
archontissa of Rus'; **Leo the Deacon** in Hase's Bonn edition, for the portrait of Sviatoslav in the
boat, the Dorostolon terms and the twenty-two thousand of sixty thousand; **Liudprand of Cremona**,
Wright's 1930 translation, pages 184–186, whose stepfather was in Constantinople when the fleet of
941 arrived; **Siwko** on the 944 treaty's preamble; **Fylypchuk** arguing that the Chronicon
Bruxellense's precise 18 June 860 is a late compiler's work and not a contemporary note;
**Floria** on how the sixteenth century rewrote Olga and the emperor; **Theotokis** for the
mercenary clauses of 911 and 944 in translation; and **Howard-Johnston** throughout.

**A BARE "Oleg" ALIAS COSTS ONE WRONG LINK AND IT IS MEASURED.** Thirteen surfaces in the corpus
carry the bare name; twelve are this Oleg and the thirteenth is `gw-509`, the Moscow capital card,
where Yuri Dolgoruki entertains "Sviatoslaf and Oleg" in 1147 — Oleg Sviatoslavich, two centuries
later. The alias is claimed anyway, on `Cell_(biology)`'s trade, and **the later princes of that name
in this plan's own running order will need their own terms or a hand-written `data-k`**.
`Igor_of_Kiev`, `Olga_of_Kiev` and `Sviatoslav_I` claim their bare names with no cost at all, every
surface measured being the right man; `Askold_and_Dir` deliberately does not claim the bare **Dir**,
which is three characters and a word in several languages.

**AND CROSSREF HOLDS A DIFFERENT ROMANISATION OF ONE BYLINE, WHICH IS NOT A DEPOSIT ERROR.**
*Slovene* prints Floria's name as **Boris N. Florya** on its own first page and gives *Florya B. N.*
as its own recommended citation; Crossref carries **Boris Floria**. Neither is a misspelling of
Флоря, so the `CROSSREF_WRONG` row added for it says in terms that it is not a claim Crossref is
wrong about the man — it records that Folio follows the spelling a reader meets at the top of the PDF
the citation points at.

**TWO WORD-COUNT TRAPS COST A ROUND EACH.** Nine of the ten cards were refused first time over the
**60-word cap on a `why` answer**, which is easy to overrun when the answer has a measurement and a
reason in it. And `check-style`'s number-word rule caught "twenty-five envoys" in `ru-045`'s QUESTION
and could not see the same words in its ABSTRACT, because it reads `data.js` and not `data-extra/`:
four abstracts carried a hyphenated tens-and-units number and were fixed through `fix-field.js`.
**Sweep your own abstracts for that rule by hand** — the checker cannot.

**2026-09-17, `ru-051`–`ru-060` written** — Vladimir, his pagan reform, the conversion, the Byzantine
marriage, the Tithe Church, Boris and Gleb, Yaroslav, the Russkaya Pravda, Saint Sophia and the
metropolitanate. All ten sit in `ru-kievan`, which now holds 25 cards.

**FIVE OF THE TEN LINES ARE ANSWERED BY SOMETHING OTHER THAN THEIR OWN WORDS, AND ONE OF THEM WAS
DECIDED BY WHAT THE SOURCES WOULD CARRY RATHER THAN BY A RULE.** `ru-052` "Vladimir's pagan reform" has
no article of its own (checked: *Pantheon of Vladimir* and *Vladimir's pagan reform* are both missing on
English Wikipedia), and `Perun` is `ru-026` while `Slavic_paganism` is `ru-025`, so the reform's
remaining teachable term had to be one of the other five deities of the chronicle's list. **The first
choice was `Mokosh` and it was wrong, measurably.** She is the only female deity of the six and the most
interesting on paper; what settled it is that **nothing openable carries her** — Máchal's *Slavic
Mythology*, the standard older survey and the one open work with chapters on the Rus' deities, has
chapters on Perun, Dazbog, Svarog, Chors, Veles and Stribog and **does not mention Mokosh once**, and a
DOAJ and Crossref sweep returns only Russian linguistic-culture papers about the modern CONCEPT of
Makosh. **`Dazhbog` has a dedicated open article** (Kutarev in *Studia mythologica Slavica* 24) and a
Máchal chapter, so the card is his. **Check that a deity can be cited to the bar before choosing it as
an answer term**: a name in a chronicle list is not a literature.

`ru-054` "The choice of faiths" is **`Anna Porphyrogenita`**, for two reasons at once. There is no
article for the chronicle's own story — *Choice of faith*, *Testing of the faiths* and *Philosopher's
Speech* are all missing — and the outside record of the same events is a marriage bargain rather than a
comparison of religions: Theotokis has Basil II, facing the Phokades and Skleroi, buy six thousand
troops with the hand of a purple-born princess. **The card keeps the chronicle's four embassies as what
the chronicle SAYS and sets the Greek record beside it**, which is a sharper card than either alone, and
it is the plan's line honoured rather than dropped.

`ru-055` "The baptism of Kyiv" is **`Church of the Tithes`**, because the baptism itself is
`ru-053`'s answer under its own name and the line had no term left of its own — the `ww2-133` shape
again. `ru-059` and `ru-060` take the article titles rather than the plan's wording (*Saint Sophia
Cathedral, Kyiv* for "Saint Sophia Cathedral in Kyiv"; *Metropolis of Kyiv*, the redirect target of
*Metropolitanate of Kiev*, for "The metropolitanate of Kyiv").

**`ru-053`'s ANSWER TERM IS AUTHORED BRITISH AND THAT COST A `SPELL_PAIRS` ROW** — the `sovietis`
finding one word over. Folio's prose writes *Christianisation* (four surfaces on the World History
cards, none with a z), the -ise/-ize family is two-way, and the table had **no `christianis` row at
all** — so whichever spelling the card stored was the one BOTH readers saw, and a reader typing the
other into the cloze box would have been marked wrong. **`check-spelling-corpus.js` could not see it
either**, since that tool measures the corpus against `SPELL_PAIRS` and a family absent from the table
is a family it never asks about. One row added, the card converted to the s form, and the glossary key
left on the real Wikipedia slug `Christianization_of_Kievan_Rus'` with the British form as an alias —
`Paleolithic`'s own arrangement.

**`add-card.js` AND `set-date-line.js` DISAGREE ABOUT WHAT A DATE LINE MAY CONTAIN, AND THE LOOSER ONE
IS THE DOOR A NEW CARD GOES THROUGH.** `ru-056` shipped with the label *First translation*, 17
characters, which `add-card.js` accepted and `set-date-line.js` then REFUSED on the same field: the
shared module's `buildDateLine` checks `LABEL_MAX` and its `isDateList`, which is the half `add-card.js`
calls, checks the row count and the value length and **never the label**. Measured over the corpus,
**154 shipped cards carry a label over 16 characters** — so closing the gap in `isDateList` is a
content pass of its own, because `test-date-line.js` runs that predicate over every card and would fail
all 154. Recorded rather than fixed; `ru-056`'s line was rewritten as *Relics moved | 1072 and 1115*.

**THE BATCH'S OPEN SOURCES, all fetched and read.** Léger's chronicle carries nearly all of it and the
pages are worth having: **64–65** the six idols and Vladimir's household, **67** the 983 sacrifice,
**69** the Muslim Bulgars, **89–90** the envoys' report and the boyars' argument from Olga,
**91** the siege of Kherson and the demand for the emperors' sister, **96** the Kherson spoils and the
bronze horses standing before the Mother of God, **100** the twelve sons and their towns, **101** the
stone church and its Greek architects, **103** the tithe and the curse laid inside it, **108** Vladimir's
death and Anna's, **121** Anastasius made the Polish king's treasurer, **128** Saint Sophia founded in
1037 and Yaroslav's books, **132** Ilarion made metropolitan, **137** Yaroslav's death and marble
coffin, **189** the church called Desyatinnaya, and **290** Léger's own note on Dajbog and the Igor Tale.
Beside it: **Thietmar of Merseburg** (Kurze 1889, VIII.72–73 pp. 236–237 for Vladimir, Helena and
Reinbern; IX.31–32 pp. 257–258 for Bolesław in Kyiv and the Sophia that burnt in 1017), **the
Chronicle of Novgorod** in Michell and Forbes (pp. 1–2 — the whole 1016 campaign and, on p. 2, the
notice that *St Sophia was founded at Kiev* in **1017**), **Kluchevsky**'s *History of Russia* vol. 1
(pp. 145–166 and 171 — the Pravda's two versions, the vira tariff, Vladimir's Church Ordinance and
Yaroslav's agreement with Ilarion), **Máchal**'s *Slavic Mythology* (pp. 293–302), **Kutarev** on
Dazhbog, **Kroczak** in *Studia Ceranea* 6 on Ilarion and *On Law and Grace*, **Babie** in the
*Ecclesiastical Law Journal* on the metropolitanate, **Vinogradov** in *Slovene* on the Boris and Gleb
translations, **Joukovskaia** in *Quaestio Rossica* on Tolochko's Short Pravda thesis, **Zakharova** in
ΔΧΑΕ on Saint Sophia's wall paintings, **Bulanin** in *Slovene* on the several baptisms of Rus', and
**Theotokis** and the *De administrando imperio* carried over from the last batch.

**THE NOVGOROD CHRONICLE'S PAGINATION IS NOT MACHINE-READABLE AND THE ANSWER IS THE FACING HEAD.** Its
running heads are OCR'd as `.;2.'        THE  CHRONICLE  OF  NOVGOROD`, so a page map built on a digit
finds nothing and one built on the readable heads extrapolates over the gaps — on Léger the same
approach put the Desyatinnaya notice on p. 180 when the garbled head above it plainly reads 189.
**Pin a page by reading the nearest printed head, not by interpolating**, which is two lines of Python
and is the only thing that catches it.

**TWO MEDIEVAL WITNESSES WENT INTO `check-cards.js`'s `ANCIENT`**, the same two shapes the last batch
added: `thietmar of merseburg`, a contemporary of the events he reports, and `the chronicle of
novgorod`, an anonymous work whose citations open on an italicised title that `authorOf` reads as an
author called "The Chronicle of Novgorod 1016–1471". Rule 6 also fired once, on `ru-059` — two
sources in Greek, both of them the SAME Zakharova article, whose journal title is Greek while the
article carries an English title and abstract. **Merging the two page citations into one is the right
answer rather than a `SAME_LANGUAGE_OK` row**: the card cites one work twice, which is what the merge
says, and a declaration would have excused a second Greek work that is not there.

**FOUR CLAIMS WERE WRITTEN AND THEN CUT FOR WANT OF A SOURCE THAT CARRIED THEM.** `ru-056`'s opening
called Boris and Gleb "the first native saints of Rus'" and cited Kroczak, who **does not mention them
at all** — the sentence now says they were venerated within a generation, which Vinogradov's account
of the translations does carry. `ru-054`'s first sentence cited Babie for Anna's parentage, which Babie
never gives, and her date line carried a birth date of 13 March 963 that no open source here states:
both went, the line now reading *Died | between 1008 and 1011*, which is Léger p. 108. `ru-055`'s date
line claimed the church was destroyed in 1240, which none of its sources covers, and its first sentence
called it "the first stone church of Rus'", which is an inference rather than a quotation. **Audit the
marker-to-source mapping sentence by sentence before committing**: `add-sources.js` checks that every
source is referenced and every marker resolves, and passes a marker pointing at a source that says
something else.

**A BARE YEAR UNDER 1000 IS NOT A DATE `cardYears` CAN READ, AND SIX OF THIS BATCH'S TEN SHIPPED THAT
WAY.** `cardYears`' plain-number rule is `\b(1\d{3}|20\d{2})\b`, so a first-millennium year reaches
it only through the era rule — which needs `CE` beside the digits. Everything from `ru-030` to `ru-050`
writes it (`839 CE`, `c. 879 – 912 CE`), and this batch stopped because most of its dates are in the
second millennium and parse without one; the effect is that a card's sort year was silently taken from
whichever LATER row happened to be readable. **`ru-051` Vladimir sorted at 1015, his DEATH**, the reign
row `980 – 1015` yielding only its closing year and `988 or 989` yielding nothing at all; `ru-052`
Dazhbog sorted at **1114** off the Hypatian Codex rather than at 980; `ru-060` at **1051** rather than
988. **Three yielded no year at all** — `ru-053`, `ru-055` and `ru-058` — which is the only part
`test-date-line.js` can see, since its assertion is that a card stating a date yields A year and not
that the year is the right one. **So a date line whose rows are all pre-1000 FAILS LOUDLY and one with
a later row beside them fails silently**, which is the worse half and the reason to read the sort year
back after writing any date line on this collection: two lines of Node against `cardYears`, as
CLAUDE.md's own date-line bullet says.
· **The era marker reaches only the year it FOLLOWS**, so an alternative-year row is written
  `988 CE or 989 CE`; with the era once, the earlier figure is simply dropped and the card sorts a year
  late. The RANGE form is the exception and carries leftwards: `989 – 996 CE` gives both.
· **`ru-058`'s rows were centuries only** — *Yaroslav and his sons, 11th century* over *late 13th
  century* — and a century is unreadable in either direction, so the row now states the span the
  century MEANS, `1000 – 1100`, per CLAUDE.md's rule. The card sorts at 1000, which is inside the
  century its sources give and asserts no precision they have not got.
· **AND REWRITING THROUGH `set-date-line.js` SHORTENED FOUR LABELS `add-card.js` HAD ACCEPTED.**
  *Novgorod's idols cast down* (25), *Cult of Perun ended* (19), *First native head* (17) and *Second
  native head* (18) are all over `LABEL_MAX`; `add-card.js` calls `isDateList`, which checks the VALUES
  and never the label, where `buildDateLine` checks both. That divergence is the gap this plan recorded
  last batch — 154 shipped cards carry an over-long label — and it is worth knowing that **any card
  put back through `set-date-line.js` pays it off on the way past**.

**2026-09-17, `ru-061`–`ru-070` written** — the Caves monastery, Ilarion's sermon, the two languages,
the birch bark letters, the druzhina, the towns, the slave trade, the coinage and the rota system. All
ten sit in `ru-kievan`, which now holds 35 cards.

**TWO LINES WERE RETITLED AND BOTH FOR REASONS THE PLAN'S OWN RULE ASKS FOR.** `ru-062` was
*Hilarion of Kyiv* and is now answered by the **`Sermon on Law and Grace`**, because `ru-060` The
metropolitanate of Kyiv already spends much of its prose on Ilarion's elevation of 1051 and on the
sermon itself — the `ww2-133` shape, a line named after a person an earlier card has already carded.
`ru-068` was *The trade of Rus'* and is now **The slave trade of Rus'**, answered by **`Saqaliba`**:
the two trade ROUTES are `ru-034` and `ru-035`, the silver is `ru-069`, and what was left of the line
was the commodity nobody else cards. The plan's line is changed to match the card rather than the card
left to contradict it.

**THE SAQALIBA CARD IS THE `Mokosh` LESSON WITH A HAPPY ENDING, AND THE SEARCH THAT FOUND IT IS THE
REUSABLE PART.** The first draft was written from the etymology — Greek *sklavos* to Arabic
*ṣaqāliba* to the European word for a slave — and **not one source in hand carried it**:
Kluchevsky has the commodities, Howard-Johnston the routes, Montgomery the Volga market, and none of
them the word. Two searches settled it, and the order matters: DOAJ on the bare term returned seven
records of which three are on point, and Crossref on `saqaliba Slavic slaves Islamic world trade`
returned **Marek Jankowiak twice, both open**. The IJMES piece opens on Cambridge Core without a
paywall and carries the definition, the palatial demand, Ibn Fadlan at Bulgar in 921, the Prague
market forty years later, the 400,000 dirhams and the shift of the route from Iraq to the Samanids
after about 900 — a whole card in four pages. **Ask the bare term of DOAJ before assuming a word has
no literature**; the multi-word DOAJ queries that failed earlier in the batch returned zero every time.

**AND `ru-063` IS THE OPPOSITE OUTCOME, WHICH IS WORTH RECORDING BECAUSE IT CHANGED THE CARD.** The
obvious first sentence of an Old East Slavic card is its periodisation — seventh or eighth century to
the thirteenth or fourteenth, then Russian and Ruthenian — and **nothing openable states it**. Four
searches (DOAJ on *Old East Slavic*, on *Ruthenian language divergence* and on *Old Novgorod dialect*,
Crossref on the periodisation and on diglossia in Kievan Rus') returned dialect dictionaries, a 1975
*Russian Review* article behind a paywall and nothing else. So the card was rewritten to claim only
what the sources carry: Keipert's East Slavonic recension of the eleventh to thirteenth centuries,
Galinskaya's vьxe, Saltovskaia's suffixes, Temchin's Ruthenian, Nikolaev's Germanic names and
Mikheev's Lucca graffiti — and the date line says *Written record, 11th – 13th century* rather than
asserting a span. **A card can be at the bar and still not be able to say the one thing an encyclopedia
opens with.**

**THE HOSTS THIS BATCH MEASURED, since the last one's list is the kind that goes stale.** OPEN and
carrying real text: `volsu.ru` (Vestnik VolGU ser. 4 and the Lower Volga Archaeological Bulletin, three
articles), `czasopisma.uni.lodz.pl` (Studia Ceranea, PDF by `citation_pdf_url`), `slovene.ru`,
`slavistica` at `zurnalai.vu.lt`, `voprosy-onomastiki` at `journals.urfu.ru`, `mics.org.ua`
(City: History, Culture, Society), `arheologia.com.ua`, `fis.uni-bamberg.de`, `historickycasopis.sk`,
`oajournals.fupress.net` (Studi Slavistici), `18384`-DOIs at `mgou`, and **`cambridge.org`, which
serves Jankowiak's IJMES article in full**. SHUT or walled: `journal.fi` (an Anubis bot wall, so
Yurayong's SUSA paper cannot be read at all), `link.springer.com` (a JavaScript client challenge),
`doiserbia.nb.rs` (connection reset), `revistas.usal.es` (SSL certificate failure, twice), `mdpi.com`
(403), and `septentrio.uit.no` at the DOI's own address (404).

**AND `upload.wikimedia.org` IS BUSY RATHER THAN SHUT, WHICH COST THE PICTURE PASS ITS AFTERNOON.**
`api.php` returned an empty body for three searches in a row at three-second spacing and answered at
twenty. **Space a Commons pass at twenty seconds a request and expect a batch of ten to take four
minutes**, which is cheaper than concluding the host is closed.

**HALF OF THAT WAS NOT A RATE LIMIT AT ALL, AND THIS PARAGRAPH SAID IT WAS.** `Special:FilePath`
returned a *Wikimedia Error* page for four of five files and it was recorded here as throttling, on the
evidence that an eighteen-second gap did not help. It did not help because **Wikimedia now serves a
thumbnail only at a width from a FIXED LIST** — 20, 40, 60, 120, 250, 330, 500, 960, 1280, 1920,
3840 — and answers anything else **400**, with the list one request away at `w.wiki/GHai`. The
afternoon's `?width=900`, `?width=800` and `?width=640` are all off it; `1280` was served on first
request for every file wide enough to have one. **So a Commons fetch that fails is a SIZE question
before it is a rate question: read the error body.** A 400 names the rule and a 429 says *too many
requests*, and the two were being treated alike.

**A FILE NARROWER THAN THE WIDTH ASKED FOR HAS NO THUMBNAIL, WHICH IS THE OTHER HALF OF THAT RULE.**
MediaWiki will not upscale, so `iiurlwidth=1280` on an 829-pixel original hands back the ORIGINAL url
under `thumburl`, flagged `thumbnail_unscaled` in the tracking query — and the original is the one path
that really was rate-limited here. **Drop to the next listed width DOWN** (500 for the Liubech
miniature and the Novgorod wall, each under 960), which both served at once.

**AND THE `src` GOES THROUGH TWO CORRECTIONS THAT ARE EASY TO MISS.** The API's `url` and `thumburl`
carry a `?utm_source=…&utm_campaign=imageinfo` **tracking query**, which is stripped; and `thumburl`
now names the host **`thumb.wikimedia.org`**, where the 3,400-odd pictures already shipped use
`upload.wikimedia.org` with an identical path after it. The host is rewritten to the corpus's own, the
shard and the filename being the API's own strings either way — which is what the rule against
hand-building a `src` is actually about.

**NINE OF THE TEN CARRY A PICTURE AND THE TWO REFUSALS ARE DIFFERENT SHAPES.** `ru-068` **Saqaliba**
has one after all: Commons' own `Category:Saqaliba` holds a panel of the **Gniezno door** of about 1170
showing Adalbert of Prague pleading for captives standing bound — a CONTEMPORARY object on the card's
own subject, where the category's alternatives are a 1909 painting and a 19th-century slave-market
canvas, both of them imaginings. **Read the category before writing a subject off**; the search that
preceded it returned nothing usable. What was refused there is `File:02019 1103 Eiserne Fesseln…`, iron
fetters of the 11th and 12th centuries and perfectly on point, whose `author` field names **the author
of the 1985 book the plate was scanned from** rather than the photographer — so the credit line would
have named the wrong person, which is the fault `fix-image-credits.js` exists to prevent.
`ru-070` **rota system** has none and is recorded as picture-not-found: the Russian Wikipedia article
*Лествичное право* carries **no image at all**, and the one Commons candidate is a contributor's SVG
whose six-part legend (dead, incumbent, predecessor, undisplaceable, excluded) cannot ride in a caption,
so a reader would meet grey and crossed rectangles with no key. **An article with no picture of its own
is evidence that its subject has no conventional depiction**, not a gap to be filled with a diagram.

**AND `check-style.js` COULD NOT SEE ANY OF THIS BATCH'S PROSE, WHICH IS THE BIGGEST FINDING HERE.**
Its `FILES` list was written when a card's abstract lived in `data.js`, and the card split moved
`abstract`, `why` and `image` into `data-extra/<collection>.js` — so from the split until this batch the
checker swept a card's question, answer and date line and **reported a clean pass over the majority of
the site's text**. It is the fault the artefact and the glossary splits each had and each fixed, arriving
a third time in the one file nobody thought to add. The directory is now READ rather than listed, so a
collection added later is swept with nobody remembering; `--fix` is as safe there as on `data.js`, the
citation mask already matching the card-shaped `"sources":[…]` these files write.
**261 findings were standing in the heavy halves the day it was added** — every collection that has
shipped a card — of which **33 were this batch's own**, all of rule 1 and rule 2: *eleventh to
thirteenth centuries* for *11th to 13th*, *twenty-five envoys* for *25*, *nine hundred and sixty* for
*960*. They were repaired through the sanctioned writers, which took **five** of them, because no single
tool can reach all five fields: `add-sources.js` for the abstract, `add-questions.js --partial` for the
extras, `add-card-links.js` for the why-answers, `add-images.js` for a caption and `fix-field.js` for the
first question — **and `fix-field.js` reads `data.js` alone, so since the split it cannot reach an
abstract at all**, which it refuses rather than mis-writes. **An ELLIPTICAL ordinal is not a rule-2
finding and must be carried by hand**: the century word stands only after the first of a pair, so *the
early 9th century and the early eleventh* passes the checker and numbers one half of its own sentence.
The remaining 228 findings are a content pass of their own, per collection, and are not this batch's.

**A DATE LINE READ BACK, AS THIS COLLECTION'S OWN RULE NOW REQUIRES.** All ten sort years were checked
against `cardYears` after writing, by slicing it out of app.js on the markers `test-date-line.js` uses,
and all ten are the intended year: `ru-064` at 988 off *from 988 CE*, `ru-067` at 900 off
*c. 900 – 950 CE*, `ru-068` at 921 off the Bulgar market, `ru-069` at 980 off Vladimir's coins.
**The slice needs the whole `DEEP_MAG` block**, not `cardYears` alone: three separate attempts failed on
`_SY_DASH`, `deepNum` and `ADMIN_EDITS` in turn, and `_SY_DASH` is indented, so a `^const` anchor misses
it.

**`check-questions.js` CAUGHT TWO BLANKS AT THE END OF A SENTENCE THAT `add-card.js` HAD TAKEN**, on
`ru-061` and `ru-069`. Both were third phrasings whose final clause ended on the answer, which reads
perfectly and is exactly what the mid-sentence rule exists to stop; `add-questions.js --partial`
replaces a card's extras in place, so the repair is one batch rather than a rewrite. **Run
`check-questions.js` after a batch even when every card was accepted.**

### What carried this batch — `ru-071` to `ru-080`

**Two lines were answered by something other than their own words, on rules this file already holds.**
`ru-075` *The fragmentation of Rus'* is a PROCESS line, and `ww2-129`'s rule is that such a line wants
the moment the process became visible rather than a paraphrase of it: the card is answered by
**`Mstislav I of Kiev`**, whose death in 1132 is the conventional end of a Rus' held together from one
seat, and **the running order above was retitled to match the card** rather than left to contradict it.
`ru-078` *Novgorod's northern empire* is `ru-042`'s shape — a line naming a thing wants the thing it was
about — and is answered by **`Yugra`**, the land on both flanks of the northern Urals that was the
furthest place the republic drew tribute from.

**AND `ru-073` HAS NO ENGLISH WIKIPEDIA ARTICLE AT ALL**, which decides its glossary key rather than its
answer term: *Instruction of Vladimir Monomakh* and *Testament of Vladimir Monomakh* are both missing,
and a Wikipedia search for the Pouchenie returns the article on the man. So the key is the slug form of
the answer term, `Instruction_of_Vladimir_Monomakh`, which is `Sermon_on_Law_and_Grace`'s own
arrangement one batch earlier. **Check whether a work has an article before assuming the key is a real
slug.**

**THE DATE-LINE READ-BACK EARNED ITS PLACE THIS BATCH AND CAUGHT THREE SORT YEARS.** The loudest was
`ru-076` **Novgorod Republic**, which sorted at **862** — its first row read *Princely town |
862 – 1136 CE*, Burov's own framing, and `cardYears` takes the minimum, so a card about a republic
founded in 1136 filed itself two centuries before `ru-036 Kievan Rus'`. **A row stating a date about the
PRECEDING state takes the card's sort year with it**, and the fix is in the DATE LINE rather than in the
parser: 862 moved into the prose, where it already was. `ru-075` sorted at 1088 off an uncited *At
Novgorod* row and `ru-077` carried an uncited 1478; both were cut back to what the sources say, which is
1125 and 1136. All ten were then read back against `cardYears` and all ten are the intended year.

**THE BARE ALIASES WERE MEASURED AND THREE OF FOUR WERE REFUSED.** `Monomakh` was claimed: all 21
surfaces in the corpus are Vladimir Monomakh, read one at a time. `Mstislav` was **not**, although all
seven present surfaces are his — Mstislav of Tmutarakan is already in the collection's own period and
Mstislav Davidovich is in the Novgorod chronicle, so the alias would be right today and wrong within
twenty cards; `Neville_Chamberlain`'s precedent. `Liubech` and `Suzdal` were refused for the other
reason: both are the TOWN rather than the council or the principality, and `ru-057`'s locator is already
Liubech.

**A LOOP THAT GREPS A TOOL'S OUTPUT CAN HIDE A CRASH, AND THIS ONE DID.** The ten glossary terms were
first added with a wrong path — `add-glossary.js` had been pointed at `b8/gout/` where the generator
writes `b8/cards/gout/` — and every run died with an ENOENT stack trace that the loop's
`grep -E "^(added|ERROR|…)"` swallowed whole. The output was ten term names and nothing else, which
reads exactly like ten silent successes. **Check the DIFF, not the loop**: `git diff --stat glossary.js`
showed nothing, which is what caught it.

**`check-gloss-links.js` NO LONGER FINISHES OVER THE WHOLE CORPUS** — 3,903 terms and 13,237 surfaces,
still running at twenty minutes — so run it `--card=<id>`, which answers in a second or two. Its one
finding here is the proxy working as designed and is the RIGHT link: `ru-079` auto-links *Vyatichi* to
the `Vyatichi` term, which is tagged `europe` against a card tagged `russia`.

**A `region` LOCATOR'S `at` IS COMPUTED, NOT FETCHED**, there being no article to read a region's centre
off, so the rule that a coordinate is never typed binds on the RING instead: both authored rings were
checked by point-in-polygon against coordinates fetched from Wikipedia — Salekhard and Khanty-Mansiysk
inside `Yugra`, Sarkel and Crimea inside `Desht-i Qipchaq`, and Kyiv, Moscow and Novgorod outside it.
The Cuman ring deliberately overlaps `ru-020`'s Patzinakia, which is what displacing a people looks
like; overlap is a fault in a WAR block and a fact in a locator.

**AND `ru-073` CARRIES NO LOCATOR, WHICH IS A DECISION.** A book of precepts whose author says he wrote
it sitting in his sledge has nowhere a reader could stand, so it takes `ru-063`'s and `ru-066`'s answer
rather than `ru-038`'s — the Primary Chronicle gets Kyiv because it was compiled there, and this does
not.

**A GARBLED CROSSREF TITLE IS A BILINGUAL RECORD, NOT A WRONG DOI.** Osypenko's Cuman article is
registered in English as *"Four reminiscences of ancient Rus' chronicles about first Rus' and Cumans
contacts in the of the century"* — words simply missing — and DOAJ holds the same broken string, so
**completing it would have been composing a title**. The citation gives the Ukrainian title the journal
prints, under the English journal name Crossref registers; `check-citations.js` reports it as a title
differing while the author matches and sends it to the eye, which is the documented right answer.

**THE HOSTS THIS BATCH MEASURED.** OPEN and serving real text: `lsej.org.ua` (a PDF at the DOI itself),
`nauka-dialog.ru`, `slavica-petropolitana.spbu.ru`, `journals.rudn.ru` (PDF by `viewFile`),
`goldhorde.ru`, `slovene.ru` (four papers), `zenodo.org`, `vestnik-pses.kemsu.ru`,
`periodicals.karazin.ua`, `history.jes.su`, `slavras.ru`, `scrisla.gpntbsib.ru`, `humanities.fa.ru`,
`journals.ed.ac.uk`, `journals.rcsi.science`, `oriental-world.org.ua`, `qr.urfu.ru`, `journalec.com` and
`historickycasopis.sk` again. SHUT or walled: `nbpublish.com` (a CAPTCHA page), `akjournals.com` (403),
`brill.com` (403), `elibrary.ru` (403), `old-rus-imli.ru` (401), `degruyterbrill.com` (**202 with an
empty body**, which is a wall wearing a success code), `digilib.phil.muni.cz` (a challenge page) and
`journals.openedition.org` (404 at the DOI's own address). **And `russian-history.ru` resets the
connection while `history.jes.su` and `slavras.ru`, the same academy's other journals, answer 200** —
so a refusal from one Russian Academy host says nothing about its siblings.

**THE CHECKERS' OWN COUNT, since `check-style.js` can now see the heavy halves.** This batch introduced
**ten** findings and every one was repaired the same day: seven in `data-extra/ru.js`, one in `data.js`
and two in `glossary-extra.js`, all of rule 1 and rule 2 — *eleventh century* for *11th*,
*eighty-three journeys* for *83*. Four writers were needed, which is the split doing its work:
`add-sources.js` for the abstracts and the two glossary descriptions, `fix-field.js` for the question,
`add-card-links.js` for a why-question. `ru.js` is back to the ten findings it carried before, which are
the 228 pre-existing ones and not this batch's.

### What carried this batch — `ru-081` to `ru-090`

**Three lines are answered by a TERM rather than by their own wording, which is the rule the earlier
batches established rather than anything new.** `ru-087` *The architecture of Rus'* is answered by
**`cross-in-square`**: the collection had already carded Saint Sophia (`ru-059`), the Church of the
Tithes (`ru-055`) and, in this batch, the Nerl church, so what the line had left to teach was the PLAN
all three were built on — a word a reader meets again in every Orthodox country. `ru-089` *Rus' and
Byzantium* is answered by **`Varangian Guard`**, the treaties being `ru-043`, the raids `ru-044` and
the metropolitanate `ru-060`: what was left of the relationship was the men who went south and stayed.
And `ru-090` *The inheritance of Rus'* is answered by **`All-Russian nation`**, which is that claim
under the name the literature gives it; the plan's own scope decision asks for the modern claim to be
carded rather than assumed, and a claim with a name can be described impartially where "the
inheritance" can only be argued about.

**THE SOURCES THAT CARRY THE BATCH, and the two archive.org editions that carry most of it.** Magnus's
1915 Oxford edition of the Tale of Igor's Campaign is the find: its Introduction is a 60-page survey of
Rus' history to the Mongols with the printed page numbers listed in its own Contents (§10 *The four
great princes* at xx, §13 *The fall of Kiev and rise of Suzdal & Moscow* at xxiv), so it cites like a
monograph, and the poem itself sits at pp. 1–48 with running heads that give the page. **Cite the
Introduction AUTHOR-FIRST and the poem TITLE-FIRST** — the Introduction is Magnus's own scholarship and
its locators are lower-case roman, which is exactly the front-matter shape `fix-citation-form.js`
tests for. Léger's Primary Chronicle carried Polotsk end to end (Rogvolod and Rogneda at 61, Izyaslav
seated at 100, the Nemiga and the Kyiv rising at 141–2 and 147, Vseslav's death at 215, Monomakh's
campaigns against the town at 251) and Yaroslav's testament at 137; the Michell and Forbes Novgorod
chronicle carried the march on Kyiv and the siege of Novgorod at 26–7, Vsevolod's princes at 30–1 and
Galich at 18. The modern half is Kuznetsov twice (ISTORIYA on Vsevolod 1169–1183, DGVE on the fifty
years against Chernigov), Noha twice (the Kyivan chronicle's wars for the capital, and its image of
Andrey), Kezha on the bells, Uzhankov and Leonova on the Tale, Theotokis on mercenaries in imperial
service, Vinogradov on the middle Byzantine church type, Skvortsov and Sedov on white stone, Solntsev
on the Nerl church's date, and Radzik, Moysiyenko and Fylypchuk on the inheritance.

**A DATE THAT IS DISPUTED IS A DATE LINE THAT SAYS SO, AND IT STILL HAS TO YIELD A SORT YEAR.**
`ru-088`'s own build year is argued over — Solntsev's paper is about exactly that — so its date line
reads *Andrey's reign | 1157 – 1177 CE* and *Begun | 12th century, year disputed*: the first row gives
`cardYears` something to sort on and the second says in the card's own voice that the year is open. A
line of nothing but the second row would have shipped a card that STATES a date and cannot be ordered
by it, which is what `test-date-line.js` exists to catch.

**AND ONE CARD SHIPS WITH AN EMPTY DATE LINE AND `undatable: true`, WHICH IS THE HONEST ANSWER RATHER
THAN A GAP.** `ru-090`'s subject is a present-day argument: Radzik's own finding is that the idea
"developed through multiple historical phases rather than originating from a single formulation point",
so there is no year to print. The cost is stated rather than hidden — `cardStartYear` returns 0, so in
a date sort the card files as timeless — and `undatable` keeps Timeline from asking a reader to place
it, which is exactly the flag's own case (*a term not located in time at all*).

**`Anna Comnena` IS NOW IN `check-cards.js`'s `ANCIENT` LIST, AND THE REASON IS WORTH KNOWING BECAUSE
IT IS A DIFFERENT RULE FROM THE SIX NAMES ABOVE HER.** The six medieval witnesses added by the
`ru-041`–`ru-060` batches were added for rule 1, the citation-count rule: three passages of Leo the
Deacon are three passages of one witness. Anna Comnena tripped **rule 2** instead — a modern scholar
named in a question — because `ru-089` asks about the axe-bearing barbarians of the Alexiad and names
her. The same list answers both rules, so one row fixed it; the whole-name anchoring is what makes it
safe, the corpus citing several living scholars called Anna and none of them Comnena.

**TWO CROSSREF ROWS WERE DECLARED, ONE PER TABLE, AND BOTH ARE PRECEDENTS THE FILE ALREADY HELD.**
Quaestio Rossica deposited Uzhankov's byline with a **Cyrillic А** in place of the Latin A and spelled
the given name *Aleksandr* where the journal's own page prints *Aleksander*, which is the Kharlamov row
one journal over — so `CROSSREF_WRONG` carries it, read off the article's own Authors line. And
*Studia Białorutenistyczne* numbers volume 10 as its 2016 volume, in its own metadata and in the DOI
it minted (`sb.2016.10.55`), while Crossref holds a published-print date of **11 January 2017**: the
Vestnik VolSU rows are the same fault, a January deposit of the previous year's volume, so it goes in
`CROSSREF_YEAR_WRONG`. **Neither was added before reading the article's own byline and volume page.**

**A ONE-WITNESS NOTE IS WORTH FIXING WHEN IT IS THIS BATCH'S OWN.** `ru-084` first shipped with four of
its six sources being Léger, which `check-cards.js` reports as a note rather than a violation — and
rightly, since four passages of one chronicle is not four scholars' opinions. It was still the worst
concentration in the collection, so the Léger citations were consolidated into two and Magnus's
Introduction and Leonova's article brought in, which took it to two of six. **The fix is to find
another source, never to drop a claim the chronicle is the only witness for.**

**AND THE BATCH'S OWN `check-style` FINDINGS WERE ALL ONE RULE.** Nineteen century-words across six
cards — *twelfth century* for *12th*, *fourteenth, fifteenth or sixteenth* for *14th, 15th or 16th* —
repaired through four writers, since the prose lives in three different places: `add-sources.js` for the
abstracts, `add-card-links.js` for the why-answers, `add-questions.js` for an extra phrasing (NOT
`fix-field.js`, which wants a STRING field and refuses the `questions` array), and `fix-field.js` for
`ru-090`'s own question. The corpus-wide count fell from 336 findings to 322, which is the batch's
nineteen minus the ones that were double-counted per ordinal in one context.

**`check-gloss-links.js --card=ru-089` REPORTS ONE LINK AND IT IS THE RIGHT ONE.** "Varangian" resolves
to the `Varangians` term, tagged `europe` against a card tagged `byzantium` — which is `ru-079`'s
`Vyatichi` finding exactly, the proxy working as designed. The one REAL finding it turned up was worth
having: the Alexiad's **Immortals** are a Byzantine palace regiment named after the Achaemenid ones, and
the word was auto-linking to the Persian term, tagged `iran`. There is no Folio term for the Byzantine
regiment, so neither a hand-written link nor a narrower alias was available and the sentence was
reworded — which is the third of the tool's three fixes and the right one when the phrase really does
belong to somebody else.

**TEN CARDS SHIP WITHOUT A PICTURE, AND SO DO `ru-071`–`ru-080`.** Twenty of the collection's ninety are
now uncaptioned; `add-card.js`'s own candidate lists show why the pass has to be its own batch rather
than a by-product. For an abstraction the search returns furniture — "cross-in-square" offered a magic
square, a Ljubljana postcard and a Cornish pub — and for a principality it offers 19th-century
provincial maps of the wrong governorate. Two candidates are worth going back for: the 1899 photograph
of the Nerl church for `ru-088`, and the *Prince Dmitry (Vsevolod Yurievich)* portrait for `ru-082`,
both public domain and both plainly of their subject. **Look at each before installing it.**


### What carried this batch — `ru-091` to `ru-100`

The first ten of `ru-horde`, and the first batch in the collection whose subjects were **already
carded in World History**. `wh-593 Genghis Khan`, `wh-594 Mongol Empire` and `wh-598 Golden Horde`
exist, with the glossary terms they pair with; so do `ru-012 Huns` / `wh-589` and `ru-016 Khazars` /
`wh-592`, which is the precedent. **A SHARED ANSWER TERM IS WRITTEN AS A DELIBERATE PAIR, NOT
AVOIDED** — the Biology plan's rule for its eighteen shared titles, applied here: World History tells
the empire through Marco Polo and the relay posts, and these three tell it as the power that arrived
in Rus', so `ru-091` turns on the chronicler who did not know who the attackers were and `ru-092` on
the two commanders sent round the Caspian. **AND THE TERM IS WRITTEN ONCE**: `Mongol_Empire`,
`Genghis_Khan` and `Golden_Horde` were reused untouched, which is `ru-036`'s rule (`add-glossary.js`
overwrites in silence, so the keys were grepped in their own slug form first). `Mongol_conquests`,
`Chinggisids` and `Pax_Mongolica` exist too and were left alone.

**THREE LINES ARE ANSWERED BY `siege of X` WHERE THE PLAN WROTE `sack of X`, AND ONE OF THE THREE HAD
NO CHOICE.** *The sack of Kyiv in 1240* cannot be answered by **sack of Kyiv**: that surface is
already claimed, as an alias, by `Sack_of_Kiev_(1169)` — `ru-081`, nine batches back — so the answer
is **siege of Kyiv** keyed on the article slug `Siege_of_Kiev_(1240)`, with `siege of Kyiv` and `siege
of Kiev` as its aliases (`ru-018`'s `Atil`/`Itil` arrangement). Ryazan and Vladimir took the same form
for consistency and because *Siege of Ryazan* and *Siege of Vladimir* are what the encyclopedia heads
them, with `sack of Ryazan` carried as an alias. **The plan's own lines are unchanged**: a line is a
subject to research, and these three subjects have not moved.

**THE TWO PRIMARY SOURCES CARRY THE WHOLE BATCH AND BOTH ARE PAGE-MAPPED.** The **Novgorod First
Chronicle** in Michell and Forbes (1914), the edition `ru-071`–`ru-090` already use: the Kalka is
pp. 64–66 and the invasion of 1237–38 pp. 81–84, read off the running heads, with the chronicle's own
index confirming both. What it gives is exact where the modern literature is general — the demand for
*one-tenth of everything: of men and Knyazes and horses*, the princes' answer that *only when none of
us remain then all will be yours*, **Ryazan invested on 16 December and taken on the 21st**, the
tonsure inside the Church of the Holy Mother of God, the grand prince run down on the Sit with *God
knows how he died*, and the turn for home *within 100 versts of Novgorod*. **The second is
`journeyofwilliam00ruys` on archive.org**, Rockhill's Hakluyt volume of 1900, which despite its title
prints **Carpini's own narrative** (pp. 1–32) and **Benedict the Pole's** (pp. 33–39) as well as
Rubruck's. Carpini pp. 3–4 is the ride to Kyiv and the sentence the invasion cards need — the greater
part of the men of Rus' killed or taken, so that nobody could resist Lithuanian raiders; p. 12 is the
skulls and bones lying *like cattle-dung*; pp. 8 and 10–11 are Batu, more powerful than any prince but
the emperor, the two fires, and **the linen tents that had belonged to the king of Hungary**, which
ties `ru-094` to `ru-099` in one line of eyewitness prose. **Both are cited author-first or
title-first and never by their translator**, and `the chronicle of novgorod` was already in
`check-cards.js`'s `ANCIENT`. **CARPINI AND BENEDICT ARE NOT, AND THAT IS WORTH KNOWING BEFORE THE NEXT
BATCH**: `John of Pian de Carpine` yields the surname *Carpine* to rule 1's last-token mechanism, so a
card citing him in **three** of its sources would be reported as resting on one modern scholar, and a
question naming him would trip rule 2. No card here does either — `ru-094` is the heaviest at two — so
nothing was added to the list; a card that wants a third passage of him needs the row first.

**THE MODERN HALF IS ONE JOURNAL, AND IT IS THE JOURNAL OF RECORD.** *Golden Horde Review*
(`goldhorde.ru`, ISSN 2313-6197) is open access throughout, Crossref-registered with full given names,
and publishes exactly this subject: Astaykin on the Kalka's geography, Pow on Jebe's last campaign,
Stavitsky on the Volga Bulgar battle, Vorotyntsev twice on Ryazan, Fomina on the dioceses, Galimov on
the hierarchy, Gorsky on the summonses of 1242–43, Halperin on the state of the English-language
field, Ivanov on the archaeology of the Jochid steppe, Drobyshev on Mongol imperial ideas in Russian
sources, Pochekaev on the Yasa, Luniak on the western imagination of Batu, and Somer, Kurstjens and
Szabó on 1241. **Search it by ISSN rather than by free text**: `api.crossref.org/journals/2313-6197/works`
with `query.bibliographic` answers in one request where a corpus-wide search returns Ryazan medical
journals. Two things about its records. **Every one carries a PHANTOM AUTHOR ENTRY** — an element with
an empty name — which is the journal's registration quirk and not a fault; the shipped `ru-074`
citation of Seleznev has it too and passes `check-citations.js`. And **an English abstract is not
guaranteed**: Narozhnyi's 2017 piece on the limits of the 13th-century catastrophe has none on the
journal's site, so it was dropped rather than cited for what its title implies.

**FOUR FINDINGS ABOUT GETTING AT SOURCES, MEASURED HERE.** `akjournals.com` answers **403**, so
Hautala's *Acta Orientalia* article on the beginning of the western campaign — the obvious source for
the 1235 council that voted it — is shut, and the council is therefore not claimed on any card in this
batch. `czasopisma.uni.lodz.pl` (Sebők, *Faces of War*) and `archeologickerozhledy.cz` (Dobai on the
Mohi encampments) are both open with a PDF and a Creative Commons line. **`en.wikipedia.org/w/api.php`
RETURNS 429 ON A FAST SWEEP** — the BUSY state `check-reach.js` records — and since a foreground
`sleep` is blocked in this sandbox the answer is `curl --retry 4 --retry-delay 6 --retry-all-errors`,
which waits inside curl. And **`api.crossref.org/works/<doi>` is what turns a page byline of initials
into a Chicago given name**: the journal prints *A.A. Astaykin* and Crossref holds *Andrey A.
Astaykin*, while for Pochekaev and Galimov it holds initials too, so those are cited as initials
rather than expanded — the one place a fabricated given name hides.

**TWO CARDS SHIP WITH NO LOCATOR AND THE REASON IS A DISPUTE, NOT A GAP.** `ru-094` Batu Khan and
`ru-100` Golden Horde both want **Sarai**, and Sarai has no published coordinate to fetch: the English
article carries none, its Wikidata item (Q477152) has no `P625`, and Selitrennoye — the village at the
site usually identified with Sarai-Batu — has none either. That is not an accident of the data.
Folio's own `Golden_Horde` term says the written sources use the name for more than one place and that
the excavated sites have not settled which was meant, so **a gold dot labelled *Sarai* would assert an
identification the card itself declines to make**. The other eight carry one, all fetched: Karakorum,
Burkhan Khaldun, the Kalka, Torzhok, Old Ryazan (Wikidata Q4439776, the historic site rather than the
modern city 50 km away), Vladimir, Kyiv and Mohi.

**`ru-098` STATES THE YEAR AND NOT THE DAY, WHICH IS THE HONEST FORM.** The chronicles give different
days for the fall of Kyiv and nothing openable from here adjudicates between them, so the date line
reads *Taken | 1240 CE* over *Papal mission | February 1246 CE* — the second row being a date the
sources do fix, and the card's real evidence. `cardYears` reads 1240 and 1246 and the card sorts at
1240. **Every sort year in the batch was read back against `cardYears`** and the run is 1206, 1162,
1223, 1237, 1237, 1237, 1238, 1240, 1241, 1242; `ru-092` sorts at his birth, which is right for a
person, and the collection's `CE`-on-every-date rule was followed throughout even though every year
here is over 1000 and parses as a plain number.

**`check-questions.js` CAUGHT A PHRASING NOTHING ELSE WOULD HAVE.** `ru-091`'s first extra opened
*Its soldiers counted in tens and ten thousands, the ___ …* — a possessive pronoun whose only
antecedent is the hidden answer, which is three words saying nothing until the reader has read past
the blank. It was rewritten to open on *An army counted in tens and ten thousands*, through
**`add-questions.js`**, which is the writer for an extra phrasing where `fix-field.js` refuses an
array.

**AND ONE AUTO-LINK WAS JUDGED AND KEPT.** `check-gloss-links.js --card=ru-092` reports *coin* →
`Coinage`, a term tagged `greece` and `anatolia` on a card tagged `asia`. Read, the link is right: the
term's own first sentence is a general definition of what coinage is, and its Greek and Anatolian tags
describe where the western series began rather than what the word means. A reader who taps it from a
sentence about who could strike coin in his own name gets the definition they wanted.

**TEN MORE CARDS AND SEVEN MORE TERMS SHIP WITHOUT A PICTURE, and this batch has an unusually strong
lead for the pass that fixes it.** The **Illustrated Chronicle of Ivan the Terrible** (the *Litsevoy
letopisny svod*, 1560s–70s) illustrates the invasion episode by episode — Ryazan, Vladimir, the Sit,
Kyiv — in miniatures that are public domain by age and are on Commons; so does the western manuscript
tradition for Legnica and Mohi. Each is a picture OF the card's own subject rather than furniture, so
the fetch is worth making, but it is a fetch-and-look pass on thirty or forty candidates and belongs
in its own batch. Thirty of the collection's hundred cards are now uncaptioned.


### What carried this batch — `ru-101` to `ru-200`

A hundred cards in one session (2026-11-07): the rest of `ru-horde`, all of `ru-moscow-rise`, all of
`ru-ivan-iii` and the first ten of `ru-ivan-iv`, written by ten parallel research passes of ten cards
each into JSON batches and imported serially with `import-batch.js`, so `data.js` never saw two
writers. **Every line's SUBJECT stands, so the list below is unchanged**; where the answer term is not
the line's own words it is recorded here (the `ru-096` rule):

| line | answer term | line | answer term |
|---|---|---|---|
| ru-103 | vykhod | ru-145 | Northern Thebaid |
| ru-110 | Livonian Order | ru-147 | Principality of Nizhny Novgorod-Suzdal |
| ru-111 | Swedish–Novgorodian Wars | ru-148 | Muscovite War of Succession |
| ru-114 | Algirdas | ru-150 | Dmitry Shemyaka |
| ru-116 | Berke | ru-152 | Isidore of Kiev |
| ru-118 | Diocese of Sarai | ru-153 | autocephaly |
| ru-119 | tamga | ru-158 | Boyar Duma |
| ru-123 | Battle of the Terek River | ru-163 | Battle of Shelon |
| ru-124 | Edigu | ru-164 | Marfa Boretskaya |
| ru-125 | Khanate of Kazan | ru-165 | Principality of Tver |
| ru-126 | Grand Principality of Moscow | ru-167 | Great Horde |
| ru-127 | Moscow | ru-169 | sovereign of all Rus' |
| ru-131 | Metropolis of Kiev and all Rus' | ru-173 | service class people |
| ru-134 | Mikhail of Tver | ru-178 | Mengli Giray |
| ru-137 | Black Death in Russia | ru-182 | non-possessors |
| ru-139 | Moscow Kremlin Wall | ru-185 | Pskov Republic |
| ru-142 | siege of Moscow | ru-186 | Grand Principality of Ryazan |
| ru-187 | siege of Smolensk | ru-189 | prikaz |
| ru-190 | Rerum Moscoviticarum Commentarii | ru-192 | Elena Glinskaya |
| ru-193 | boyar rule | ru-194 | coronation of Ivan IV |
| ru-196 | Moscow uprising of 1547 | | |

**FOUR ANSWER CLASHES WERE CAUGHT BEFORE IMPORT, AND THE CHECK IS WORTH REPEATING FOR ANY PARALLEL
BATCH.** Two passes both reached for *Principality of Tver* (`ru-134`, `ru-165`) and two for *Great
Horde* (`ru-124`, `ru-167`); `ru-164` first answered *veche*, which `ru-077` already does; and `ru-119`
first answered *yam*, whose surface the Egyptian `Yam_(Nubia)` term already owns. Each was rewritten
(Mikhail of Tver, Edigu, Marfa Boretskaya, tamga). **`ru-203` WILL CLASH WITH `ru-125`**: *Khanate of
Kazan* is now taken, so the annexation wants *conquest of Kazan* or the siege of 1552.

**FOUR GLOSSARY KEYS ARE NOT ARTICLE SLUGS**, because English Wikipedia has no article: `Boyar_rule`,
`Diocese_of_Sarai`, `Vykhod` and `Mongol_census`; `Boyar_Duma` and `Tatar_yoke` are redirects. Nothing builds a link from a glossary key, so they
work; they are listed so a later pass can re-key them if an article appears.

**THE SOURCES ARE MOSTLY RUSSIAN-LANGUAGE OPEN ACCESS**, cited with ` [in Russian]`: cyberleninka
copies of Vestnik and university journals, plus *Golden Horde Review*, against an English spine of
the Novgorod chronicle, Kluchevsky in Hogarth's translation, Herberstein in Major's Hakluyt volumes
and Fletcher in Bond's. **Herberstein and Fletcher are not in `check-cards.js`'s `ANCIENT` list**, so
the questions avoid naming them; adding both would be the honest fix. `ru-109`'s Henry of Livonia
links an archive.org upload of Brundage's 1961 translation whose copyright status wants a look.

**`migrate-places.js` RUN UNDER WIKIDATA RATE LIMITING DROPPED UNRELATED REGISTRY ROWS** (Tarsus and
others) and changed a Greek card; the drift was reverted, the new cards' derived ids kept, and
`card-places.js` and `glossary-places.js` rebuilt with `--install`. Read `git status` after a migration.


### What carried this batch — `ru-201` to `ru-300`

A hundred cards in one session (2026-11-08): the rest of `ru-ivan-iv`, all of `ru-troubles`, all of
`ru-first-romanovs` and the first 25 of `ru-peter`, written the same way as the last hundred (ten
parallel passes of ten, each validated by a trial import in its own worktree, then imported serially).
**Every line's SUBJECT stands, so the list below is unchanged**; where the answer term is not the
line's own words it is recorded here (the `ru-096` rule):

| line | answer term | line | answer term |
|---|---|---|---|
| ru-201 | Decree on Service | ru-245 | Kuzma Minin |
| ru-203 | Sviyazhsk | ru-246 | Dmitry Pozharsky |
| ru-204 | Astrakhan Khanate | ru-247 | Zemsky Sobor |
| ru-205 | Anthony Jenkinson | ru-248 | Ipatiev Monastery |
| ru-208 | Duchy of Courland and Semigallia | ru-250 | pustosh |
| ru-209 | Truce of Yam-Zapolsky | ru-252 | Michael Romanov |
| ru-215 | Moscow fire of 1571 | ru-255 | Alexis Mikhailovich |
| ru-218 | zemshchina | ru-258 | urochnye leta |
| ru-219 | Ivan Ivanovich | ru-261 | Great Moscow Synod |
| ru-220 | Andrey Kurbsky | ru-265 | Solovetsky Monastery uprising |
| ru-221 | Richard Chancellor | ru-273 | Ivan Moskvitin |
| ru-224 | Khanate of Sibir | ru-275 | Feodor III |
| ru-225 | Illustrated Chronicle of Ivan the Terrible | ru-277 | Sophia Alekseyevna |
| ru-229 | Patriarch Job | ru-278 | Moscow uprising of 1682 |
| ru-230 | Dmitry of Uglich | ru-279 | Crimean campaigns |
| ru-231 | St George's Day | ru-280 | Fyodor Shaklovity |
| ru-232 | Russian famine of 1601–1603 | ru-284 | Streltsy uprising of 1698 |
| ru-234 | Polish–Muscovite War | ru-289 | Peter and Paul Fortress |
| ru-239 | Ingrian War | ru-290 | Vasilyevsky Island |
| ru-241 | Seven Boyars | ru-291 | Imperial Russian Navy |
| ru-242 | Władysław IV Vasa | ru-296 | Russian Empire |
| ru-244 | Prokopy Lyapunov | | |

**THE CLASHES WERE STEERED BEFORE THE PASSES STARTED**, from the answers already taken: *Khanate of
Kazan* (`ru-125`), *streltsy* (`ru-200`), *Livonian Order* (`ru-110`), *mestnichestvo* (`ru-160`),
*Ivan the Terrible* (`ru-191`), *Saint Petersburg* (`gru-004`), *Battle of Moscow* (`ww2-280`) and
*collegium* (`rm-813`) are all owned elsewhere, which is why several lines above answer a neighbour of
their subject. **`ru-274` Treaty of Nerchinsk deliberately shares its answer with `cnh-546`**, as the
pairing table above asks. Three glossary terms already existed and were not rewritten
(`Anthony_Jenkinson`, `Treaty_of_Nerchinsk`, `Peter_the_Great`), so 97 are new.

**NON-ARTICLE GLOSSARY KEYS**: `Decree_on_Service` and `Urochnye_leta` have no English article.
**Eight Wikipedia links were set by hand** (`"manual": true` in `wiki-links.json`: ru-215, 223, 231,
234, 253, 268, 284, 298) because the resolver found a disambiguation page, nothing, or — for
St George's Day — the wrong saint's day.

**THE SOURCE BAR IS TIERED BY DIFFICULTY FOR THIS COLLECTION TOO** (`srcTargetFor`: difficulty 1 needs
9 sources … 5 needs 5), which the spec's "5 to 8" does not say; most cards carry 6–8. The spine is the
same as before — Kluchevsky (Hogarth), Fletcher and Horsey (Bond), Bain, Schuyler, Waliszewski,
Platonov, Olearius, Korb, Perry — plus cyberleninka articles `[in Russian]`. Sources that disagree on a
date (Avvakum's burning, Andrusovo's signing, Mazepa's death, Yermak's death) are named in each card's
`notes` and the card says what it follows.

**`migrate-places.js` DROPPED UNRELATED REGISTRY ROWS AGAIN** (Tarsus and others, and a Greek card):
reverted as before, the new cards' derived ids kept, and `card-places.js` and `glossary-places.js`
rebuilt with `--install`. **Make this the standing order after any batch**: run the migration, then
`git checkout` everything it touched outside the new cards before rebuilding the two indexes.

### What carried this batch — `ru-301` to `ru-400`

A hundred cards in one session (2026-11-12): the rest of `ru-peter`, all of `ru-empresses`, all of
`ru-catherine` and the first twenty of `ru-alexander-i`, written as before by ten parallel passes of ten,
each checked against the real guards by a dry-run validator (`add-card.js --dry-run`, `add-glossary.js`
in a throwaway copy) and imported serially. **Every line's SUBJECT stands, so the list below is
unchanged**; where the answer term is not the line's own words it is recorded here (the `ru-096` rule):

| line | answer term | line | answer term |
|---|---|---|---|
| ru-301 | Spiritual Regulation | ru-302 | soul tax |
| ru-303 | recruit levy | ru-304 | Decree on Single Inheritance |
| ru-305 | possessional peasants | ru-306 | Nikita Demidov |
| ru-307 | Petrine assemblies | ru-311 | Tsarevich Alexei |
| ru-313 | Russo-Persian War of 1722–1723 | ru-314 | household census of 1710 |
| ru-315 | Bronze Horseman | ru-321 | konditsii |
| ru-323 | War of the Polish Succession | ru-328 | moratorium on the death penalty |
| ru-330 | Moscow University | ru-335 | Seven Years' War |
| ru-337 | raid on Berlin | ru-342 | coronation of Catherine II |
| ru-345 | Free Economic Society | ru-347 | Denis Diderot |
| ru-356 | Sevastopol | ru-371 | Treaty of Georgievsk |
| ru-377 | Second Partition of Poland | ru-380 | Mikhailovsky Castle |
| ru-385 | War of the Third Coalition | ru-390 | Continental System |
| ru-394 | Bessarabia Governorate | ru-399 | 1812 Battle of Smolensk |

**THE CLASHES STEERED THIS TIME**: *Most Holy Synod* (`ru-300`), *Table of Ranks* (`ru-297`), *beard tax*
(`ru-285`), *Zaporozhian Sich* (`ru-271`), *enlightened absolutism* (`wh-752`), *Voltaire* (`wh-749`) and
*Battle of Smolensk* (`ww2-272`) are owned elsewhere. **`ru-377` answers the Second Partition of Poland
for the theme "Catherine and the French Revolution"** (the 1793 treaty's preamble blames "the fatal
revolution in France"), and `ru-380` answers Mikhailovsky Castle because English Wikipedia has no article
on the assassination. `Alexander_I_of_Russia` already existed, so 99 glossary terms are new.

**NON-ARTICLE GLOSSARY KEYS**: `Spiritual_Regulation`, `Soul_tax`, `Decree_on_Single_Inheritance`,
`Possessional_peasants`, `Petrine_assemblies`, `Law_of_succession_of_1722`, `Household_census_of_1710`,
`Era_of_palace_revolutions`, `Konditsii`, `Bironovshchina`, `Coup_of_1741`, `Coup_of_1762`,
`Manifesto_on_the_Freedom_of_the_Nobility`, `Coronation_of_Catherine_II`, `Legislative_Commission`,
`Secularisation_of_church_lands_in_Russia`, `Provincial_reform_of_1775` and `Charter_to_the_Towns`;
`Civil_script` is a section redirect. **Six Wikipedia links were set by hand** (`"manual": true`:
ru-321, 366, 382, 384, 395, 399), where the resolver found the article only as a search suggestion.

**DATES**: person, war, battle and city templates were written from each pass's sidecar with
`set-person-dates.js` and `set-template-dates.js`; Julian/Gregorian choices and every disagreement
between sources are in each card's `notes`. **Russian names** for all hundred were added to
`.claude/russia-names.json` by hand and are NOT yet checked against Wikidata's Russian labels.

**`migrate-places.js` WAS RUN OFFLINE** (`--fetch` was rate-limited by Wikidata) and drifted unrelated
files as before; reverted per the standing order, keeping only `ru-356`'s derived city. The other
locators' places are not yet derived — a later `--fetch` run will add them. **`atlas/data/wars.js` was
already stale on the base commit** (Greek and Roman date-line changes; `migrate-places.js --check` fails
on it) and was left untouched.

### What carried this batch — `ru-401` to `ru-500`

A hundred cards in one session (2026-11-12): the rest of `ru-alexander-i`, all of `ru-nicholas-i` and
`ru-reforms`, and the first twenty of `ru-late-empire`, written as before by ten parallel passes of ten,
each checked by a dry-run validator (`add-card.js --dry-run`, `add-glossary.js` in a throwaway copy, and a
clash check against every answer in every collection) and imported serially. **Every line's SUBJECT
stands, so the list below is unchanged**; where the answer term is not the line's own words it is
recorded here (the `ru-096` rule):

| line | answer term | line | answer term |
|---|---|---|---|
| ru-401 | Council at Fili | ru-402 | Moscow fire of 1812 |
| ru-403 | Battle of Maloyaroslavets | ru-405 | Military Gallery of the Winter Palace |
| ru-406 | War of the Sixth Coalition | ru-408 | Battle of Paris (1814) |
| ru-409 | Polish–Saxon crisis | ru-412 | Semyonovsky Regiment mutiny |
| ru-415 | Fyodor Kuzmich | ru-419 | Southern Society |
| ru-420 | Nerchinsk katorga | ru-424 | cast-iron statute |
| ru-425 | Digest of Laws of the Russian Empire | ru-427 | Organic Statute of the Kingdom of Poland |
| ru-430 | Circassian expulsions | ru-433 | Convention of Balta Liman |
| ru-434 | Surrender at Világos | ru-440 | Sevastopol Sketches |
| ru-443 | Editing Commissions | ru-446 | krugovaya poruka |
| ru-448 | Judicial reform of Alexander II | ru-449 | jury trial |
| ru-450 | Municipal Statute of 1870 | ru-451 | Conscription in the Russian Empire |
| ru-452 | University Statute of 1863 | ru-453 | Temporary Rules on the Press |
| ru-456 | Ems Ukaz | ru-458 | Emirate of Bukhara |
| ru-462 | Convention of Peking | ru-468 | Russian nihilist movement |
| ru-481 | 1897 Russian census | ru-482 | Russian tariff of 1891 |
| ru-485 | Branobel | ru-486 | St Petersburg textile strike of 1896 |
| ru-487 | Peasants' Land Bank | ru-490 | Russian invasion of Manchuria |
| ru-499 | Statute of 14 August 1881 | | |

**TWO ANSWERS ARE DELIBERATELY SHARED**, as `ru-274` shares Nerchinsk with `cnh-546`: `ru-436` *Crimean
War* with `wh-809` and `ru-493` *Russo-Japanese War* with `wh-847` — the survey card and the Russian-side
card. **THE CLASHES STEERED**: *Congress of Vienna* (`wh-766`), *Emancipation reform of 1861* (`wh-811`),
*Revolutions of 1848* (`wh-773`), *Vladivostok* (`gru-527`), *Russian Empire* (`ru-296`), *Manchuria*
(`ko-006`), *Censorship* (`rm-117`), *Obshchina* (`ru-886`) and *Pogrom* (`ru-821`). *Russification* is
`ru-455`'s, so `ru-427` answers the Organic Statute; the May Laws are left for `ru-510`. `Imam_Shamil`,
`Crimean_War`, `Russo-Japanese_War` and `Conscription_in_the_Russian_Empire` already existed, so 96
glossary terms are new.

**NON-ARTICLE GLOSSARY KEYS**: `Editing_Commissions`, `Redemption_payments`, `Krugovaya_poruka`,
`Municipal_Statute_of_1870`, `University_Statute_of_1863`, `Temporary_Rules_on_the_Press`,
`Russian_tariff_of_1891`, `Saint_Petersburg_textile_strike_of_1896`, `Russian_revolutionary_terrorism`,
`Counter-reforms`, `Pogroms_of_1881–1884`, `Cast-iron_statute`, `Semyonovsky_Regiment_mutiny` and
`Statute_of_14_August_1881`; `Polish–Saxon_crisis`, `Decembrists` and `Emancipation_Manifesto` are
redirects. **Six Wikipedia links were set by hand** (`"manual": true`: ru-402, 419, 430, 431, 492, 498) —
`ru-419`'s resolver hit was an unrelated American magazine called *Southern Society*. `ru-409` has no
link (its title redirects to `wh-766`'s Congress of Vienna).

**DATES**: 12 person and 21 war/battle/city templates from each pass's sidecar; Julian/Gregorian choices
and every disagreement between sources are in each card's `notes`. **Russian names** for all hundred are
in `.claude/russia-names.json`, from the Russian Wikipedia titles, except `ru-409`, `ru-480` and `ru-490`
(no Russian article; descriptive) and `ru-430`, written «Выселение черкесов» to match the English answer
rather than Russian Wikipedia's «мухаджирство» ("migration") framing.

**`migrate-places.js` RUN OFFLINE AGAIN** and drifted `data-extra/in.js`, `wars.js` and the report:
reverted per the standing order, keeping only the new cards' derived Port Arthur (`ru-492`, `ru-494`), and
`card-places.js` and `glossary-places.js` rebuilt with `--install`. `check-places.js` still fails one
check (history.bin/`wars.js` in step) exactly as on the base commit.

### What carried this batch — `ru-501` to `ru-600`

A hundred cards in one session (2026-11-13): the rest of `ru-late-empire`, all of `ru-last-years` and
`ru-revolution`, and the first fifteen of `ru-civil-war`, written as before by ten parallel passes of ten,
each checked by a dry-run validator (`add-card.js --dry-run`, `add-glossary.js` in a sandbox copy, and a
clash check against every answer, glossary key and alias in every collection and against the other passes)
and imported serially. **Every line's SUBJECT stands, so the list below is unchanged**; where the answer
term is not the line's own words it is recorded here (the `ru-096` rule):

| line | answer term | line | answer term |
|---|---|---|---|
| ru-501 | Emancipation of Labour | ru-504 | Mensheviks |
| ru-508 | Kadets | ru-510 | May Laws |
| ru-516 | Saint Petersburg Soviet | ru-520 | Vyborg Manifesto |
| ru-526 | Dmitry Bogrov | ru-528 | Beilis affair |
| ru-530 | Alexei Nikolaevich | ru-531 | Period Preparatory to War |
| ru-532 | Russian general mobilisation | ru-535 | Battle of Galicia |
| ru-537 | Mogilev | ru-539 | War Industries Committees |
| ru-540 | Russian prisoners of war | ru-542 | Zemgor |
| ru-543 | Felix Yusupov | ru-545 | Volynsky Regiment |
| ru-547 | Grand Duke Michael Alexandrovich | ru-548 | ministerial leapfrog |
| ru-554 | sealed train | ru-559 | Kerensky offensive |
| ru-561 | State and Revolution | ru-564 | Moscow Soviet |
| ru-565 | Petrograd Red Guard | ru-569 | cruiser Aurora |
| ru-576 | Russian Constituent Assembly election | ru-577 | Russian Constituent Assembly |
| ru-578 | Supreme Council of the National Economy | ru-579 | Decree on Separation of Church and State |
| ru-582 | Kremlin Senate | ru-583 | Ipatiev House |
| ru-584 | Communist International | ru-585 | uneven and combined development |
| ru-588 | military specialists | ru-595 | Green armies |
| ru-600 | Atamanshchina | | |

**THREE ANSWERS ARE DELIBERATELY SHARED**, as `ru-436` shares the Crimean War with `wh-809`: `ru-505`
*Vladimir Lenin* with `wh-897`, `ru-586` *Russian Civil War* with `wh-899` and `ru-587` *Red Army* with
`ww2-267` — the Russian-side card beside the survey or the war card; their glossary terms already existed,
so 97 terms are new. **THE CLASHES STEERED**: *Bolsheviks* (`wh-898`), *July Crisis* (`wh-874`), *Red Guards*
(`cnh-671`, whose glossary key is the Chinese term), *White Terror* (`cnh-694`, `pea-137`), *Winter Palace*
(`ru-333`), *Stavka* (`ww2-285`), *Pskov* (`gru-566`), *Great Retreat* (`cnh-627`), *Nicholas II* (`ru-498`)
and *Grigori Rasputin* (`ru-529`, kept for its own line). `ru-542` answers Zemgor because the Central Asian
revolt of 1916 is `ru-815`'s; `ru-600` answers *Atamanshchina* and says the word was also used of Red and
Green warlords.

**NON-ARTICLE GLOSSARY KEYS**: `October_general_strike`, `Period_Preparatory_to_War`,
`Russian_general_mobilisation_of_1914`, `Russian_prisoners_of_war_in_World_War_I`, `Ministerial_leapfrog`,
`First_coalition_government`, `First_All-Russian_Congress_of_Soviets`, `Petrograd_Red_Guard` and
`Military_specialists`; `Potemkin_mutiny`, `Third_Duma`, `Stolypin's_necktie` and `Moscow_Soviet` are
redirects. Nine Wikipedia links were marked CHECK by the resolver and all point at the right article
(`ru-525`'s is the Stolypin article its redirect lands on); none was set by hand.

**DATES**: 17 person and 6 battle/war templates from the passes' sidecars; every 1917 date gives both
calendars, everything after February 1918 is New Style, and each card's `notes` record the choice and
every disagreement between sources (Bloody Sunday's toll, the Cheka's 6,300 against Melgunov's 50,000,
Makhno's birth year). `ru-586` carries no casualty row because the open range spans 1914–1922. **Russian
names** for all hundred are in `.claude/russia-names.json`; ru-531, 532, 540, 548, 557, 565 and 585 are
renderings, the rest Russian Wikipedia titles. Nine questions were reworded after import (five opened on a
pronoun only the answer resolves, three named an eyewitness the scholar rule reads as a scholar, one opened
on a number word).

**`migrate-places.js` RUN OFFLINE AGAIN**: it changed only the new cards' places (Omsk, Chelyabinsk,
Arkhangelsk) and drifted the report and indexes, reverted per the standing order before
`card-places.js` and `glossary-places.js` were rebuilt with `--install`; `check-places.js` passes 31 of 31.

### What carried this batch — `ru-601` to `ru-700`

A hundred cards in one session (2026-11-19): the rest of `ru-civil-war`, all of `ru-stalin` and
`ru-great-patriotic-war`, and the first ten of `ru-after-stalin`, written as before by ten parallel passes of
ten, each checked by a dry-run validator (`add-card.js --dry-run`, `add-glossary.js` in a sandbox copy, and a
clash check against every answer in every collection and against the other passes) and imported serially.
**Every line's SUBJECT stands, so the list below is unchanged**; where the answer term is not the line's own
words it is recorded here (the `ru-096` rule):

| line | answer term | line | answer term |
|---|---|---|---|
| ru-601 | pogroms of 1918–1921 | ru-603 | White émigrés |
| ru-604 | Treaty of Tartu | ru-608 | Red Army invasion of Georgia |
| ru-613 | Treaty on the Creation of the USSR | ru-614 | 1924 Constitution of the Soviet Union |
| ru-617 | Georgian affair | ru-619 | Gorki Leninskiye |
| ru-620 | Lenin's Mausoleum | ru-621 | Lenin Enrolment |
| ru-624 | United Opposition | ru-625 | Ramón Mercader |
| ru-628 | Great Break | ru-629 | Material balance planning |
| ru-634 | Soviet collectivisation | ru-640 | Internal passport |
| ru-644 | special settlements | ru-650 | Tukhachevsky affair |
| ru-652 | Stalin’s cult of personality | ru-653 | Stalin Constitution |
| ru-654 | Franco-Soviet Treaty of Mutual Assistance | ru-660 | State continuity of the Baltic states |
| ru-662 | Defence of Brest Fortress | ru-663 | Yelnya offensive |
| ru-664 | First Battle of Kiev | ru-669 | Central Headquarters of the Partisan Movement |
| ru-670 | Reichskommissariat Ostland | ru-671 | Black Book of Soviet Jewry |
| ru-673 | German mistreatment of Soviet prisoners of war | ru-674 | Punished peoples |
| ru-679 | ALSIB | ru-682 | Battle of Radzymin |
| ru-683 | Prague offensive | ru-685 | rape during the occupation of Germany |
| ru-687 | Soviet war dead | ru-688 | Trudarmiya |
| ru-689 | Soviet women in World War II | ru-690 | Immortal Regiment |
| ru-691 | Soviet famine of 1946–1947 | ru-692 | Eastern Bloc |
| ru-694 | Zhdanovshchina |  |  |

**TWENTY-FOUR ANSWERS ARE DELIBERATELY SHARED**, far more than in any earlier batch, because the Great Patriotic
War deck covers the same war as `ww2-261`–`ww2-400` (the plan's table above): `ru-616` *Joseph Stalin* (`wh-901`), `ru-638` *Holodomor* (`wh-903`), `ru-645` *Great Purge* (`wh-904`), `ru-650` *Tukhachevsky affair* (`ww2-269`), `ru-655` *Molotov-Ribbentrop Pact* (`ww2-127`, `wh-917`), `ru-657` *Soviet invasion of Poland* (`ww2-146`), `ru-658` *Katyn massacre* (`ww2-155`), `ru-659` *Winter War* (`ww2-159`), `ru-661` *Operation Barbarossa* (`wh-924`, `ww2-261`), `ru-664` *First Battle of Kiev* (`ww2-274`), `ru-665` *evacuation of Soviet industry* (`ww2-864`), `ru-666` *Battle of Moscow* (`ww2-280`), `ru-667` *Siege of Leningrad* (`wh-925`, `ww2-276`), `ru-668` *Road of Life* (`ww2-278`), `ru-672` *Babi Yar* (`ww2-745`), `ru-673` *German mistreatment of Soviet prisoners of war* (`ww2-289`), `ru-675` *Deportation of the Crimean Tatars* (`ww2-807`), `ru-676` *Battle of Stalingrad* (`wh-926`, `ww2-301`), `ru-677` *Operation Uranus* (`ww2-305`), `ru-678` *Battle of Kursk* (`ww2-336`), `ru-680` *Arctic convoys* (`ww2-320`), `ru-681` *Operation Bagration* (`ww2-347`), `ru-684` *Battle of Berlin* (`wh-939`, `ww2-381`), `ru-687` *Soviet war dead* (`ww2-390`). Each is written from
the Soviet side and its memory, with three questions that avoid the existing card's angles, and uses the existing
glossary term; the steer is recorded in each card's `notes`. **If the owner would rather these were distinct
terms, these are the cards to revisit.** 74 glossary terms are new. `ru-638` and `ru-674` are cross-listed to `ru-peoples`, as the
Cross-listing section asks.

**DATES**: 6 person and 17 battle/war templates from the passes' sidecars (two results shortened, Moscow's end
given as January 1942 and Radzymin's date as the counter-attack of 3 August 1944); every contested figure (famine,
Gulag, Terror, war dead, the rapes of 1945) is a range with its owner in the background, and each card's
`notes` record the choices. **Russian names** for all hundred are in `.claude/russia-names.json`; ru-604, 624,
629, 660, 671, 673 and 694 are renderings, ru-640's is unconfirmed, the rest Russian Wikipedia titles. Two questions were reworded
after import (an abbreviation "No." read as a sentence break). Twelve Wikipedia links were marked CHECK and all
point at the right article; none was set by hand. `migrate-places.js` drifted only the report, reverted;
`check-places.js` passes 31 of 31.

### What carried this batch — `ru-701` to `ru-800`

A hundred cards in one session (2026-11-26): the rest of `ru-after-stalin`, all of `ru-federation` and `ru-land`,
and the first fifteen of `ru-peoples`, written as before by ten parallel passes of ten, each checked by a dry-run
validator (`add-card.js --dry-run`, `add-glossary.js` in a sandbox copy that now also carries `app.js`, and a clash
check) and imported serially. **Every line's SUBJECT stands, so the list below is unchanged**; where the answer term
is not the line's own words it is recorded here (the `ru-096` rule):

| line | answer term | line | answer term |
|---|---|---|---|
| ru-708 | October 1964 Plenum | ru-712 | Soviet dissidents |
| ru-715 | Uskorenie | ru-721 | Jeltoqsan |
| ru-722 | Baltic Way | ru-726 | Declaration of State Sovereignty of the RSFSR |
| ru-731 | Gaidar reforms | ru-732 | voucher privatisation |
| ru-734 | 1993 Russian constitutional crisis | ru-735 | Constitution of Russia |
| ru-737 | 1996 Russian presidential election | ru-738 | 1998 Russian financial crisis |
| ru-741 | power vertical | ru-742 | Gazprom |
| ru-743 | NTV | ru-744 | Alexei Navalny |
| ru-749 | Sanctions against Russia | ru-750 | memory law |
| ru-764 | Don River | ru-766 | Yenisei |
| ru-767 | Lena River | ru-769 | Lake Baikal |
| ru-775 | zapovednik | ru-776 | three-field system |
| ru-777 | Kursk Magnetic Anomaly | ru-778 | Samotlor field |
| ru-779 | Urengoy gas field | ru-780 | Baikal–Amur Mainline |
| ru-781 | Moscow Metro | ru-783 | posad |
| ru-784 | Great Abatis Line | ru-785 | Moscow Time |
| ru-786 | 2021 Russian census | ru-790 | inorodtsy |
| ru-791 | Ilminsky system | ru-794 | Chuvash |
| ru-795 | Mordvins | ru-796 | Udmurts |

**THE RULE CHANGED DURING THIS BATCH (2026-11-26, the owner's): AN ANSWER IS UNIQUE WITHIN ITS COLLECTION, NEVER
ACROSS THE SITE.** The passes were first briefed, as every earlier batch here was, to steer away from any answer
another collection owned, and thirteen cards came back on a lesser term (Operation Whirlwind, Operation Anadyr, the
1969 border conflict, the Brezhnev Doctrine, the Sinatra Doctrine, the New Union Treaty, Resolution ES-11/1,
Memorial, natural zones of Russia, continental climate, the Black Sea and Baltic Fleets, Nevsky Prospect). All
thirteen were rewritten to the plain, most famous term, written from the Soviet or Russian side: *Hungarian
Revolution of 1956* (`ru-701`, also `wh-958`), *Cuban Missile Crisis* (`ru-706`, also `us-888`, `wh-961`),
*Sino-Soviet split* (`ru-707`, also `cnh-668`), *Prague Spring* (`ru-711`, also `wh-965`), *Revolutions of 1989*
(`ru-724`), *Dissolution of the Soviet Union* (`ru-728`, also `wh-987`), *Sanctions against Russia* (`ru-749`, also
`eep-057`), *memory law* (`ru-750`, also `ww2-997`), *Geography of Russia* (`ru-751`), *Climate of Russia* (`ru-762`),
*Black Sea* (`ru-771`), *Baltic Sea* (`ru-772`) and *Saint Petersburg* (`ru-782`, also `gru-004`). The glossary terms
written for the old answers stay (each is named in its card's background). **The earlier ledgers' "clashes steered"
against OTHER collections are the old practice, not a rule; `add-card.js` now refuses only a twin inside the same
collection** (`--allow-twin` for two different things that share a name). The same-collection steers stand:
*Moscow* (`ru-127`) → the Moscow Metro, *Russification* (`ru-455`) → the Ilminsky system, *Russian Empire* (`ru-296`)
→ inorodtsy, *Era of Stagnation* (`ru-710`) → Uskorenie, *Trans-Siberian Railway* (`ru-484`) → the BAM, and the
*Great Abatis Line* kept by the frontier line (`ru-784`) with the forests line answering the zapovednik. Other
shares with other collections: *Soviet–Afghan War* (`wh-969`) and the natural features the geography map cards
answer (East European Plain, Ural Mountains, Volga, Don River, Lena River, Lake Baikal, Caspian Sea, White Sea).
85 glossary terms are new; `Memorial_(society)` is case-sensitive so the ordinary word does not link.

**NON-ARTICLE GLOSSARY KEYS**: `October_1964_Plenum`, `Power_vertical` (a redirect to a broader article) and
`Natural_zones_of_Russia` (no card answers it since the rewrite). `ru-708` has no Wikipedia link (no dedicated article); the links marked CHECK all point at the right article, and
`ru-749`'s was set by hand to the sanctions article rather than the broader "Sanctions involving Russia". **Two Russian Wikipedia titles carry a year in brackets**; the Russian names
fold it into the phrase («Президентские выборы в России 1996 года»), as earlier cards do.

**DATES**: 7 person, 7 war and 1 city templates from the passes' sidecars, the war lines with a **Troops** row
(`set-template-dates.js` now takes `troops`), never casualties; the invasion of Ukraine has no End row and its result
reads "Ongoing as of November 2026". Every contested figure (Afghan, Chechen, Karabakh and Donbas dead, Chernobyl's
toll, the 1993 shooting, the 2021 census) is a range or carries its owner, and the 2008 war is written to the EU
fact-finding mission's findings and flagged as disputed. **`check-cards.js` (report only) lists six findings left
standing**: five "scholar" hits that are historical actors or places (Suslov, Putin, Yeltsin, the Venice Commission, Asian Russia) and `ru-739`
citing Human Rights Watch in 3 of 7 sources.

**`migrate-places.js --fetch` WAS STOPPED BY WIKIDATA RATE LIMITING** after an hour; the offline run it fed drifted
every collection's places, so all of it was reverted per the standing order. The new cards' locators (Chernobyl,
Almaty, Stepanakert, the White House, Viskuli, Minsk, the rivers and others) carry no derived `places` yet — a later
`--fetch` run will add them.

### What carried this batch — `ru-801` to `ru-900`

A hundred cards in one session (2026-11-26): the last 35 of `ru-peoples`, all 40 of `ru-church` and the first 25 of
`ru-society`, written by ten parallel passes of ten, each checked by a dry-run validator (`add-card.js --dry-run`,
`add-glossary.js` in a sandbox copy) and imported serially. Written under the new rule (an answer is unique within the
collection only), so no line was steered for another collection's sake; the steers below are all inside Russia or to a
term with a Wikipedia article. **Every line's SUBJECT stands, so the list below is unchanged**; where the answer term is
not the line's own words it is recorded here (the `ru-096` rule):

| line | answer term | line | answer term |
|---|---|---|---|
| ru-802 | Nenets | ru-804 | Russian conquest of Siberia |
| ru-806 | North Caucasus | ru-809 | Dagestan |
| ru-810 | Georgia within the Russian Empire | ru-811 | Erivan Governorate |
| ru-812 | Baku Governorate | ru-815 | Central Asian revolt of 1916 |
| ru-819 | History of the Jews in the Russian Empire | ru-820 | Shtetl |
| ru-823 | Jewish Colonisation Association | ru-824 | Jewish Autonomous Oblast |
| ru-825 | Western Krai | ru-828 | Russification of Finland |
| ru-829 | Baltic Governorates | ru-830 | Soviet people |
| ru-832 | Autonomous Soviet Socialist Republic | ru-834 | parade of sovereignties |
| ru-835 | ethnic groups in Russia | ru-838 | Byzantine commonwealth |
| ru-839 | Divine Liturgy | ru-842 | Novgorod school |
| ru-843 | Kirillo-Belozersky Monastery | ru-844 | Hesychasm |
| ru-847 | Passion bearer | ru-851 | Tented roof |
| ru-852 | Znamenny chant | ru-853 | Russian Orthodox bell ringing |
| ru-854 | White clergy | ru-855 | Josephites |
| ru-856 | Ober-Procurator | ru-857 | Bespopovtsy |
| ru-858 | Doukhobors | ru-863 | Local Council of 1917–1918 |
| ru-864 | Patriarch of Moscow and all Rus' | ru-866 | seizure of church valuables |
| ru-868 | anti-religious campaign of 1928–1941 | ru-870 | Bishops' Council of 1943 |
| ru-872 | Council for Religious Affairs | ru-873 | Millennium of the Christianization of Rus' |
| ru-874 | Law on Freedom of Conscience and Religious Associations | ru-875 | Holy Rus' |
| ru-876 | Social estates in the Russian Empire | ru-877 | Decree on the Abolition of Estates and Civil Ranks |
| ru-878 | Russian nobility | ru-879 | usadba |
| ru-881 | Yuri's Day | ru-882 | revision list |
| ru-883 | Barshchina | ru-884 | kholop |
| ru-885 | serf theatre | ru-887 | selo |
| ru-888 | izba | ru-889 | Maslenitsa |
| ru-890 | volost | ru-891 | merchant guild |
| ru-894 | Nizhny Novgorod Fair | ru-895 | Ivanovo |
| ru-896 | Ministry of National Education | ru-897 | likbez |
| ru-900 | vodka |  |  |

**Same-collection steers**: *Treaty of Georgievsk* (`ru-371`) → Georgia within the Russian Empire; *Pale of Settlement*
(`ru-370`) → the history of the Jews; *korenizatsiya* (`ru-615`) → Soviet people; *Third Rome* (`ru-183`) → the
Byzantine commonwealth; *Northern Thebaid* (`ru-145`) → Kirillo-Belozersky; *Boris and Gleb* (`ru-056`) → passion
bearer; *Stoglav*, the non-possessors and Joseph of Volokolamsk (`ru-199`, `182`, `180`) → the Josephites; the *Most
Holy Synod* and *Spiritual Regulation* (`ru-300`, `301`) → the Ober-Procurator; *Old Believers* and *Raskol*
(`ru-263`, `262`) → the Bespopovtsy; *Official Nationality* (`ru-422`) → Holy Rus'; the *three-field system*
(`ru-776`) → Maslenitsa for the peasant year. `ru-876` and `ru-877` were kept apart (the estates, then their abolition
in 1917) so the two do not twin.

**GLOSSARY**: 90 terms are new. **Non-article keys**: `Meshchane` (no English article) and `Barshchina` (a section
redirect to Corvée); `usadba` has no term. The term written as `Josephites` was a disambiguation page and was re-keyed
to `Possessors`, with Josephites as its alias. Several terms are keyed to the article title with the card's answer as
an alias (`Secular_clergy`, `Procurator_(Russia)`, `Jadid`, `History_of_the_Jews_in_Russia`,
`Autonomous_republics_and_oblasts_of_the_Soviet_Union`, the 1958–1964 campaign, the 1000th anniversary). Skipped as
already present: Russian conquest of Siberia, Chechens, Dagestan, Population transfer in the Soviet Union, Eastern
Orthodox Church, Pogrom, Jewish Autonomous Oblast, Yuri's Day, Ivanovo.

**WIKIPEDIA LINKS**: nine set by hand in `wiki-links.json` (`ru-819`, `855`, `863`, `866`, `868`, `870`, `871`, `873`,
`885`), where the answer is not the article's title. No dedicated article: `ru-854`, `879`, `881`, `883`, `892`.

**DATES**: person templates for Seraphim of Sarov, John of Kronstadt and Patriarch Tikhon (New Style, from Wikipedia;
Seraphim's birth year is 1754 in some sources and 1759 in others) and a war template for the 1916 revolt (start and
result only: no source opened gives a single end date). **Sources** are mostly Russian-language peer-reviewed articles,
since several English hosts refused this session. Each was opened and is cited ` [in Russian]`. Contested figures (the Chechen
deportation count, the Soviet anti-religious arrests, Solovki prisoner numbers, Soviet literacy) carry their owner.
`check-cards.js` (report only) finds nothing new in this batch. The new locators carry no derived `places` yet, as with
the last batch.


### What carried this batch — `ru-901` to `ru-1000`

The last hundred cards, in one session (2026-11-26/27): the last ten of `ru-society` and all of `ru-thought`,
`ru-literature` and `ru-arts`. **The collection is complete: 1000 plan lines, 1000 cards.** Written as before by ten
parallel passes of ten, each checked by a dry-run validator (`add-card.js --dry-run`, `add-glossary.js` in a sandbox
copy) and imported serially. **Every line's SUBJECT stands, so the list below is unchanged**; where the answer term is
not the line's own words it is recorded here (the `ru-096` rule):

| line | answer term | line | answer term |
|---|---|---|---|
| ru-901 | Domostroy | ru-902 | Zhenotdel |
| ru-903 | byt | ru-905 | shortage economy |
| ru-915 | Nikolay Mikhaylovsky | ru-918 | Pan-Slavism |
| ru-921 | Russian religious renaissance | ru-934 | Death of the Poet |
| ru-952 | Tolstoyan movement | ru-955 | thick journal |
| ru-956 | Silver Age | ru-968 | Russian wooden architecture |
| ru-970 | Kazan Cathedral | ru-973 | Dmitry Levitzky |
| ru-978 | Peter the Great Interrogating the Tsarevich Alexei | ru-980 | Palekh miniature |
| ru-986 | Khrushchevka | ru-988 | Mayakovskaya |
| ru-991 | Mighty Handful | ru-995 | Mariinsky Ballet |
| ru-1000 | Soviet montage |  |  |

**Same-collection steers**: *Narodniks* and its neighbours (`ru-468`–`473`) → Mikhaylovsky for populism as an ideology;
*Moscow Metro* (`ru-781`) → Mayakovskaya for the metro as art; *Saint Petersburg* (`ru-782`) and Rastrelli (`ru-332`) →
Kazan Cathedral for the city's neoclassicism; *Soviet women in World War II* (`ru-689`) → the Zhenotdel; the *Potemkin
mutiny* (`ru-514`) → Soviet montage rather than *Battleship Potemkin*. **One deliberate twin**: `ru-933` answers
*Bronze Horseman* (Pushkin's poem) beside `ru-315` (Falconet's statue), added with `--allow-twin`; every phrasing
names the poem, its glossary term is `The_Bronze_Horseman_(poem)` with no alias, and its Wikipedia link was set by hand.

**GLOSSARY**: 99 terms are new; `Nikolay_Karamzin` already existed. Keyed to the article title with the answer as an
alias: `Westernizer`, `Russian_Religious_Renaissance`, `Old_East_Slavic_literature`, `Literary_realism` (Russian
realism), `A_Hero_of_Our_Time`, `The_Government_Inspector` (case-sensitive), `Empire_style` (Russian Empire style),
`Silver_Age_of_Russian_Poetry`, `Kazan_Cathedral,_Saint_Petersburg`, `The_Five_(composers)`, `Soviet_montage_theory`.
`Thick_journal` is a section redirect, not an article.

**WIKIPEDIA LINKS**: four set by hand (`ru-908`, `933`, `956`, `978`). No dedicated article: `ru-903`, `940`, `955`,
`966`, `971`.

**DATES**: 38 person templates (New Style, checked against the English Wikipedia infoboxes; Akhmatova's death place is
Domodedovo; Levitan's birth reads "1860, disputed" after a 2023 archival study; the guessed career rows of Mussorgsky
and Tchaikovsky were dropped). Dates inside the backgrounds stay Old Style where that is how they are cited (the
*Cherry Orchard* premiere, Solovyov's lecture, the Pushkin duel), and the cards say so. **Sources** are again mostly
Russian-language peer-reviewed articles on cyberleninka, each opened and cited ` [in Russian]`, with old translations
and memoirs on archive.org and museum pages (Kizhi, Fabergé, Hillwood); Project Gutenberg, UNESCO and the Wikipedia
API refused or rate-limited this session. `add-card.js`'s source bar by difficulty (1 → 9 … 4 → 6) moved a few
difficulties (Pushkin and Gogol to 2, Malevich and Glinka to 3). **`check-cards.js` (report only) lists three new
findings left standing**: two "scholar" hits that are a character and a historical actor (Sonya Marmeladova in
`ru-947`, Prince Vyazemsky in `ru-930`) and `ru-969` citing the Kizhi museum in 3 of 8 sources. Locators were added for
Kizhi, Kazan Cathedral, Moscow State University, Mayakovskaya, the Mariinsky Theatre and Palekh; they carry no
derived `places` yet, as with the last two batches.

---

# The list

## Rus'

### Before Rus' — `ru-before`

    ru-001  The Eurasian steppe
    ru-002  The Pontic–Caspian steppe
    ru-003  Steppe nomadism
    ru-004  The Cimmerians
    ru-005  The Scythians
    ru-006  Scythian gold and the animal style
    ru-007  Scythian kurgans
    ru-008  The Sarmatians
    ru-009  Olbia and the Greek colonies of the northern Black Sea
    ru-010  The Bosporan Kingdom
    ru-011  The Goths in the Black Sea steppe
    ru-012  The Huns
    ru-013  The Avars
    ru-014  The Bulgars
    ru-015  Volga Bulgaria
    ru-016  The Khazars
    ru-017  The Khazar conversion to Judaism
    ru-018  Itil
    ru-019  The Magyars
    ru-020  The Pechenegs
    ru-021  The origin of the Slavs
    ru-022  The Slavic migrations
    ru-023  East Slavs
    ru-024  The Vyatichi
    ru-025  Slavic paganism
    ru-026  Perun
    ru-027  The Merya
    ru-028  The Balts
    ru-029  The Varangians
    ru-030  The Rus' people
    ru-031  The Normanist controversy
    ru-032  Staraya Ladoga
    ru-033  Gnyozdovo
    ru-034  The route from the Varangians to the Greeks
    ru-035  The Volga trade route

### Kievan Rus' — `ru-kievan`

    ru-036  Kievan Rus'
    ru-037  Rurik
    ru-038  Primary Chronicle
    ru-039  The calling of the Varangians
    ru-040  Novgorod in the ninth century
    ru-041  Oleg of Novgorod
    ru-042  The seizure of Kyiv
    ru-043  The Rus'–Byzantine treaties
    ru-044  The Rus' raids on Constantinople
    ru-045  Igor of Kyiv
    ru-046  Olga of Kyiv
    ru-047  The baptism of Olga
    ru-048  Sviatoslav I
    ru-049  The destruction of Khazaria
    ru-050  Sviatoslav's Balkan campaigns
    ru-051  Vladimir the Great
    ru-052  Vladimir's pagan reform
    ru-053  The Christianisation of Kievan Rus'
    ru-054  The choice of faiths
    ru-055  The baptism of Kyiv
    ru-056  Boris and Gleb
    ru-057  Yaroslav the Wise
    ru-058  Russkaya Pravda
    ru-059  Saint Sophia Cathedral in Kyiv
    ru-060  The metropolitanate of Kyiv
    ru-061  Kyiv Pechersk Lavra
    ru-062  Hilarion of Kyiv
    ru-063  Old East Slavic
    ru-064  Church Slavonic
    ru-065  Birch bark letters
    ru-066  Druzhina
    ru-067  The towns of Rus'
    ru-068  The slave trade of Rus'
    ru-069  The coinage of Rus'
    ru-070  The rota system of succession
    ru-071  The Council of Liubech
    ru-072  Vladimir Monomakh
    ru-073  The Instruction of Vladimir Monomakh
    ru-074  The Cumans
    ru-075  Mstislav the Great and the fragmentation of Rus'
    ru-076  Novgorod Republic
    ru-077  The Novgorod veche
    ru-078  Novgorod's northern empire
    ru-079  Vladimir-Suzdal
    ru-080  Andrey Bogolyubsky
    ru-081  The sack of Kyiv in 1169
    ru-082  Vsevolod the Big Nest
    ru-083  Galicia–Volhynia
    ru-084  The Principality of Polotsk
    ru-085  The Principality of Chernigov
    ru-086  The Tale of Igor's Campaign
    ru-087  The architecture of Rus'
    ru-088  Church of the Intercession on the Nerl
    ru-089  Rus' and Byzantium
    ru-090  The inheritance of Rus'

### The Mongol conquest and the Golden Horde — `ru-horde`

    ru-091  The Mongol Empire
    ru-092  Genghis Khan
    ru-093  Battle of the Kalka River
    ru-094  Batu Khan
    ru-095  The Mongol invasion of Rus'
    ru-096  The sack of Ryazan
    ru-097  The sack of Vladimir
    ru-098  The sack of Kyiv in 1240
    ru-099  The Mongol invasion of Central Europe
    ru-100  Golden Horde
    ru-101  Sarai
    ru-102  Yarlyk
    ru-103  The Mongol tribute
    ru-104  The Mongol census of Rus'
    ru-105  Baskak
    ru-106  The Tatar yoke
    ru-107  Alexander Nevsky
    ru-108  Battle of the Neva
    ru-109  Battle on the Ice
    ru-110  The Teutonic Order in the Baltic
    ru-111  The Swedish crusades against Novgorod
    ru-112  Daniel of Galicia
    ru-113  Grand Duchy of Lithuania
    ru-114  The Lithuanian expansion into Rus'
    ru-115  Union of Krewo
    ru-116  The Islamisation of the Golden Horde
    ru-117  Uzbeg Khan
    ru-118  The Horde and the Russian Church
    ru-119  What the Mongol conquest did to Rus'
    ru-120  The Great Troubles of the Horde
    ru-121  Mamai
    ru-122  Tokhtamysh
    ru-123  Timur and the Horde
    ru-124  The breakup of the Golden Horde
    ru-125  The successor khanates

### The rise of Moscow — `ru-moscow-rise`

    ru-126  The rise of Moscow
    ru-127  The founding of Moscow
    ru-128  Daniel of Moscow
    ru-129  Yury of Moscow
    ru-130  Ivan Kalita
    ru-131  The move of the metropolitan see to Moscow
    ru-132  Metropolitan Peter
    ru-133  Metropolitan Alexius
    ru-134  Moscow and Tver
    ru-135  The Tver uprising of 1327
    ru-136  Simeon the Proud
    ru-137  The Black Death in Rus'
    ru-138  Dmitry Donskoy
    ru-139  The stone Kremlin of 1367
    ru-140  Battle of the Vozha River
    ru-141  Battle of Kulikovo
    ru-142  Tokhtamysh's sack of Moscow
    ru-143  Sergius of Radonezh
    ru-144  Trinity Lavra of St Sergius
    ru-145  The monastic colonisation of the north
    ru-146  Vasily I
    ru-147  The annexation of Nizhny Novgorod
    ru-148  The Muscovite Civil War
    ru-149  Vasily II
    ru-150  The blinding of Vasily II
    ru-151  The Council of Florence
    ru-152  The rejection of the union of the churches
    ru-153  The autocephaly of the Russian Church
    ru-154  Moscow and the fall of Constantinople
    ru-155  Theophanes the Greek
    ru-156  Andrei Rublev
    ru-157  Trinity
    ru-158  The Muscovite court
    ru-159  Boyar
    ru-160  Mestnichestvo

## Muscovy

### Ivan III and Vasily III — `ru-ivan-iii`

    ru-161  Ivan III
    ru-162  The gathering of the Russian lands
    ru-163  The annexation of Novgorod
    ru-164  The end of the Novgorod Republic
    ru-165  The annexation of Tver
    ru-166  Great Stand on the Ugra River
    ru-167  The end of the Tatar yoke
    ru-168  Sophia Palaiologina
    ru-169  The title sovereign of all Rus'
    ru-170  The double-headed eagle
    ru-171  Sudebnik of 1497
    ru-172  Pomestie
    ru-173  The Muscovite service state
    ru-174  Moscow Kremlin
    ru-175  Dormition Cathedral
    ru-176  Aristotele Fioravanti
    ru-177  The Muscovite–Lithuanian wars
    ru-178  Muscovy and the Crimean Khanate
    ru-179  The Judaisers
    ru-180  Joseph of Volokolamsk
    ru-181  Nil Sorsky
    ru-182  The possessors and the non-possessors
    ru-183  Third Rome
    ru-184  Vasily III
    ru-185  The annexation of Pskov
    ru-186  The annexation of Ryazan
    ru-187  The capture of Smolensk
    ru-188  Maximus the Greek
    ru-189  The Muscovite chancelleries
    ru-190  Foreign accounts of Muscovy

### Ivan the Terrible — `ru-ivan-iv`

    ru-191  Ivan the Terrible
    ru-192  The regency of Elena Glinskaya
    ru-193  The boyar rule of the 1540s
    ru-194  The coronation of 1547
    ru-195  Tsar
    ru-196  The Moscow fire and riot of 1547
    ru-197  The Chosen Council
    ru-198  Sudebnik of 1550
    ru-199  Stoglav
    ru-200  Streltsy
    ru-201  Muscovite military reform in the 1550s
    ru-202  Siege of Kazan
    ru-203  The annexation of the Khanate of Kazan
    ru-204  The annexation of Astrakhan
    ru-205  The opening of the Volga
    ru-206  Saint Basil's Cathedral
    ru-207  Livonian War
    ru-208  The fall of the Livonian Order
    ru-209  Muscovy against Poland–Lithuania and Sweden
    ru-210  Union of Lublin
    ru-211  Oprichnina
    ru-212  Oprichnik
    ru-213  The massacre of Novgorod
    ru-214  Metropolitan Philip
    ru-215  The burning of Moscow in 1571
    ru-216  Devlet I Giray
    ru-217  Battle of Molodi
    ru-218  The end of the Oprichnina
    ru-219  The death of the Tsarevich Ivan
    ru-220  The correspondence with Kurbsky
    ru-221  The English discovery of Muscovy
    ru-222  Muscovy Company
    ru-223  Yermak
    ru-224  The beginning of the conquest of Siberia
    ru-225  The reign of Ivan IV in retrospect

### The Time of Troubles — `ru-troubles`

    ru-226  Time of Troubles
    ru-227  Feodor I
    ru-228  Boris Godunov
    ru-229  The founding of the Moscow Patriarchate
    ru-230  The death of Tsarevich Dmitry
    ru-231  St George's Day and the binding of the peasants
    ru-232  The famine of 1601–1603
    ru-233  False Dmitry I
    ru-234  The Polish intervention
    ru-235  Vasily IV
    ru-236  The Bolotnikov rebellion
    ru-237  False Dmitry II
    ru-238  The Tushino camp
    ru-239  The Swedish intervention
    ru-240  Battle of Klushino
    ru-241  The Polish occupation of Moscow
    ru-242  The candidacy of Władysław for the Russian throne
    ru-243  Patriarch Hermogenes
    ru-244  The first militia
    ru-245  Minin and Pozharsky
    ru-246  The liberation of Moscow in 1612
    ru-247  The Zemsky Sobor of 1613
    ru-248  The election of Michael Romanov
    ru-249  Truce of Deulino
    ru-250  What the Troubles cost

### The first Romanovs — `ru-first-romanovs`

    ru-251  House of Romanov
    ru-252  Michael of Russia
    ru-253  Patriarch Filaret
    ru-254  Smolensk War
    ru-255  Alexis of Russia
    ru-256  Salt Riot
    ru-257  Sobornoye Ulozheniye
    ru-258  The completion of serfdom
    ru-259  Copper Riot
    ru-260  Patriarch Nikon
    ru-261  The Nikonian reforms
    ru-262  Raskol
    ru-263  Old Believers
    ru-264  Avvakum
    ru-265  The siege of the Solovetsky Monastery
    ru-266  Khmelnytsky Uprising
    ru-267  Pereiaslav Agreement
    ru-268  The Russo-Polish War of 1654–1667
    ru-269  Truce of Andrusovo
    ru-270  Cossacks
    ru-271  Zaporozhian Sich
    ru-272  Stepan Razin
    ru-273  The Russian advance to the Pacific
    ru-274  Treaty of Nerchinsk
    ru-275  Feodor III and the abolition of mestnichestvo

## The Russian Empire

### Peter the Great — `ru-peter`

    ru-276  Peter the Great
    ru-277  The regency of Sophia Alekseyevna
    ru-278  The streltsy uprising of 1682
    ru-279  The Crimean campaigns of Golitsyn
    ru-280  Peter's seizure of power
    ru-281  The German Quarter
    ru-282  The Azov campaigns
    ru-283  Grand Embassy
    ru-284  The streltsy revolt of 1698
    ru-285  The beard tax
    ru-286  Great Northern War
    ru-287  Charles XII
    ru-288  Battle of Narva
    ru-289  The founding of Saint Petersburg
    ru-290  The building of the new capital
    ru-291  The founding of the Russian navy
    ru-292  Battle of Poltava
    ru-293  Ivan Mazepa
    ru-294  Pruth River Campaign
    ru-295  Treaty of Nystad
    ru-296  The proclamation of the Russian Empire
    ru-297  Table of Ranks
    ru-298  The Petrine collegia
    ru-299  Governing Senate
    ru-300  Most Holy Synod
    ru-301  The abolition of the patriarchate
    ru-302  The Russian poll tax
    ru-303  Petrine conscription
    ru-304  The Petrine nobility
    ru-305  Russian industry under Peter
    ru-306  The Ural ironworks
    ru-307  Peter's cultural decrees
    ru-308  The civil script
    ru-309  Russian Academy of Sciences
    ru-310  Kunstkamera
    ru-311  Tsarevich Alexei Petrovich
    ru-312  The law of succession of 1722
    ru-313  Peter's Persian campaign
    ru-314  What the Petrine reforms cost
    ru-315  Peter the Great in Russian memory

### From Peter to Catherine — `ru-empresses`

    ru-316  The era of palace revolutions
    ru-317  Catherine I
    ru-318  Supreme Privy Council
    ru-319  Peter II
    ru-320  Anna of Russia
    ru-321  The conditions of 1730
    ru-322  Bironovshchina
    ru-323  Russia and the War of the Polish Succession
    ru-324  The Russo-Turkish War of 1735–1739
    ru-325  Ivan VI
    ru-326  Elizabeth of Russia
    ru-327  The coup of 1741
    ru-328  Elizabeth's suspension of the death penalty
    ru-329  Mikhail Lomonosov
    ru-330  The founding of Moscow University
    ru-331  Imperial Academy of Arts
    ru-332  Bartolomeo Rastrelli
    ru-333  Winter Palace
    ru-334  Russian Baroque
    ru-335  Russia in the Seven Years' War
    ru-336  Battle of Kunersdorf
    ru-337  The Russian occupation of Berlin
    ru-338  Peter III
    ru-339  The manifesto on the freedom of the nobility
    ru-340  The coup of 1762

### Catherine the Great — `ru-catherine`

    ru-341  Catherine the Great
    ru-342  Catherine's accession
    ru-343  Nakaz
    ru-344  The Legislative Commission
    ru-345  Enlightened absolutism in Russia
    ru-346  The secularisation of church lands
    ru-347  Catherine and the philosophes
    ru-348  Grigory Orlov
    ru-349  Grigory Potemkin
    ru-350  The Russo-Turkish War of 1768–1774
    ru-351  Battle of Chesma
    ru-352  Treaty of Küçük Kaynarca
    ru-353  The annexation of the Crimean Khanate
    ru-354  New Russia
    ru-355  Potemkin village
    ru-356  The founding of Sevastopol and Odesa
    ru-357  The Russo-Turkish War of 1787–1792
    ru-358  Alexander Suvorov
    ru-359  Fyodor Ushakov
    ru-360  Partitions of Poland
    ru-361  The first partition of Poland
    ru-362  Kościuszko Uprising
    ru-363  The third partition of Poland
    ru-364  Pugachev's Rebellion
    ru-365  Yemelyan Pugachev
    ru-366  The destruction of the Zaporozhian Sich
    ru-367  The provincial reform of 1775
    ru-368  Charter to the Nobility
    ru-369  Charter to the Towns
    ru-370  Pale of Settlement
    ru-371  The beginning of Russian rule in Georgia
    ru-372  Russian America
    ru-373  Russian-American Company
    ru-374  Alexander Radishchev
    ru-375  Nikolay Novikov
    ru-376  Freemasonry in Russia
    ru-377  Catherine and the French Revolution
    ru-378  Paul I
    ru-379  The Pauline laws
    ru-380  The assassination of Paul I

## The Nineteenth Century

### Alexander I and the war with Napoleon — `ru-alexander-i`

    ru-381  Alexander I
    ru-382  The Unofficial Committee
    ru-383  Mikhail Speransky
    ru-384  The ministerial reform of 1802
    ru-385  Russia in the Third Coalition
    ru-386  Battle of Austerlitz
    ru-387  Battle of Eylau
    ru-388  Battle of Friedland
    ru-389  Treaties of Tilsit
    ru-390  Russia and the Continental System
    ru-391  Finnish War
    ru-392  Grand Duchy of Finland
    ru-393  The Russo-Turkish War of 1806–1812
    ru-394  The annexation of Bessarabia
    ru-395  The Russo-Persian War of 1804–1813
    ru-396  Treaty of Gulistan
    ru-397  French invasion of Russia
    ru-398  Mikhail Kutuzov
    ru-399  Battle of Smolensk, 1812
    ru-400  Battle of Borodino
    ru-401  The abandonment of Moscow
    ru-402  The fire of Moscow
    ru-403  The retreat from Moscow
    ru-404  Battle of Berezina
    ru-405  The Patriotic War of 1812 in Russian memory
    ru-406  Russia in the War of the Sixth Coalition
    ru-407  Battle of Leipzig
    ru-408  The Russian entry into Paris
    ru-409  Russia at the Congress of Vienna
    ru-410  Congress Poland
    ru-411  Holy Alliance
    ru-412  Alexander I's later years
    ru-413  Military settlements
    ru-414  Alexey Arakcheyev
    ru-415  The death of Alexander I

### Nicholas I — `ru-nicholas-i`

    ru-416  Nicholas I
    ru-417  Decembrist revolt
    ru-418  The Decembrists
    ru-419  The Northern and Southern Societies
    ru-420  The punishment of the Decembrists
    ru-421  Third Section
    ru-422  Official Nationality
    ru-423  Sergey Uvarov
    ru-424  Censorship under Nicholas I
    ru-425  The codification of Russian law
    ru-426  November Uprising
    ru-427  The Russification of Congress Poland
    ru-428  Caucasian War
    ru-429  Imam Shamil
    ru-430  The Circassian expulsions
    ru-431  The Russo-Persian War of 1826–1828
    ru-432  The Russo-Turkish War of 1828–1829
    ru-433  Russia and the revolutions of 1848
    ru-434  The Russian intervention in Hungary
    ru-435  Petrashevsky Circle
    ru-436  Crimean War
    ru-437  Siege of Sevastopol
    ru-438  Battle of Sinop
    ru-439  Treaty of Paris of 1856
    ru-440  What the Crimean War showed

### The Great Reforms — `ru-reforms`

    ru-441  Alexander II
    ru-442  The Great Reforms
    ru-443  Emancipation reform of 1861
    ru-444  The Emancipation Manifesto
    ru-445  Redemption payments
    ru-446  The commune after emancipation
    ru-447  Zemstvo
    ru-448  The judicial reform of 1864
    ru-449  Trial by jury in Russia
    ru-450  The municipal reform of 1870
    ru-451  The Milyutin military reforms
    ru-452  The education reforms of the 1860s
    ru-453  The censorship reform of 1865
    ru-454  January Uprising
    ru-455  Russification in the western provinces
    ru-456  The Valuev Circular and the Ems Decree
    ru-457  The Russian conquest of Central Asia
    ru-458  The Khanate of Khiva and the Emirate of Bukhara
    ru-459  The Great Game
    ru-460  Alaska Purchase
    ru-461  Treaty of Aigun
    ru-462  The founding of Vladivostok
    ru-463  The Russo-Turkish War of 1877–1878
    ru-464  Siege of Plevna
    ru-465  Treaty of San Stefano
    ru-466  Congress of Berlin
    ru-467  Intelligentsia
    ru-468  Russian nihilism
    ru-469  Nikolay Chernyshevsky
    ru-470  Narodniks
    ru-471  Going to the people
    ru-472  Land and Liberty
    ru-473  Narodnaya Volya
    ru-474  Russian revolutionary terrorism
    ru-475  Vera Zasulich
    ru-476  The assassination of Alexander II
    ru-477  Alexander III
    ru-478  The counter-reforms
    ru-479  Konstantin Pobedonostsev
    ru-480  The pogroms of 1881–1884

## The End of the Empire

### Late imperial Russia — `ru-late-empire`

    ru-481  The Russian Empire in 1900
    ru-482  Russian industrialisation
    ru-483  Sergei Witte
    ru-484  Trans-Siberian Railway
    ru-485  Foreign capital in Russian industry
    ru-486  The Russian working class
    ru-487  The Russian peasantry in 1900
    ru-488  The Russian famine of 1891–1892
    ru-489  The Franco-Russian Alliance
    ru-490  Russian expansion into Manchuria
    ru-491  Chinese Eastern Railway
    ru-492  Port Arthur
    ru-493  Russo-Japanese War
    ru-494  Siege of Port Arthur
    ru-495  Battle of Mukden
    ru-496  Battle of Tsushima
    ru-497  Treaty of Portsmouth
    ru-498  Nicholas II
    ru-499  The Russian autocracy at the turn of the century
    ru-500  Okhrana
    ru-501  Russian Marxism
    ru-502  Georgi Plekhanov
    ru-503  Russian Social Democratic Labour Party
    ru-504  Bolsheviks and Mensheviks
    ru-505  Vladimir Lenin
    ru-506  What Is to Be Done?
    ru-507  Socialist Revolutionary Party
    ru-508  Constitutional Democratic Party
    ru-509  Union of the Russian People
    ru-510  The Jewish question in late imperial Russia

### 1905 and the fall of the monarchy — `ru-last-years`

    ru-511  Russian Revolution of 1905
    ru-512  Bloody Sunday
    ru-513  Georgy Gapon
    ru-514  The Potemkin mutiny
    ru-515  The October general strike
    ru-516  The Petersburg Soviet of 1905
    ru-517  October Manifesto
    ru-518  The Fundamental Laws of 1906
    ru-519  State Duma
    ru-520  The First and Second Dumas
    ru-521  The coup of June 1907
    ru-522  The Third Duma
    ru-523  Pyotr Stolypin
    ru-524  The Stolypin agrarian reform
    ru-525  Stolypin's necktie
    ru-526  The assassination of Stolypin
    ru-527  Lena massacre
    ru-528  Beilis trial
    ru-529  Grigori Rasputin
    ru-530  Haemophilia in the Russian royal family
    ru-531  Russia and the July Crisis
    ru-532  Russia enters the First World War
    ru-533  Battle of Tannenberg
    ru-534  First Battle of the Masurian Lakes
    ru-535  The Galician campaign of 1914
    ru-536  The Great Retreat of 1915
    ru-537  Nicholas II takes command
    ru-538  Brusilov offensive
    ru-539  The Russian war economy
    ru-540  Russian casualties in the First World War
    ru-541  Progressive Bloc
    ru-542  The Russian home front in 1916
    ru-543  The murder of Rasputin
    ru-544  February Revolution
    ru-545  The Petrograd garrison mutiny
    ru-546  The abdication of Nicholas II
    ru-547  The end of the Romanov dynasty
    ru-548  Why the monarchy fell
    ru-549  Russian Provisional Government
    ru-550  Dual power

## Revolution and the Soviet Union

### 1917 — `ru-revolution`

    ru-551  Order No. 1
    ru-552  Petrograd Soviet
    ru-553  Alexander Kerensky
    ru-554  The return of Lenin
    ru-555  April Theses
    ru-556  The April Crisis
    ru-557  The first coalition government
    ru-558  The First All-Russian Congress of Soviets
    ru-559  The June offensive
    ru-560  July Days
    ru-561  Lenin in hiding
    ru-562  Kornilov affair
    ru-563  Lavr Kornilov
    ru-564  The Bolshevik majority in the soviets
    ru-565  Red Guards
    ru-566  Military Revolutionary Committee
    ru-567  Leon Trotsky
    ru-568  October Revolution
    ru-569  The storming of the Winter Palace
    ru-570  The Second All-Russian Congress of Soviets
    ru-571  Decree on Peace
    ru-572  Decree on Land
    ru-573  Sovnarkom
    ru-574  Cheka
    ru-575  Felix Dzerzhinsky
    ru-576  Russian Constituent Assembly
    ru-577  The dissolution of the Constituent Assembly
    ru-578  The nationalisation of Russian industry
    ru-579  The decree separating church and state
    ru-580  Treaty of Brest-Litovsk
    ru-581  The Left SR uprising
    ru-582  The move of the capital to Moscow
    ru-583  The execution of the Romanov family
    ru-584  The Russian Revolution and the world
    ru-585  Explaining 1917

### The Civil War and the making of the USSR — `ru-civil-war`

    ru-586  Russian Civil War
    ru-587  Red Army
    ru-588  Trotsky and the Red Army
    ru-589  White movement
    ru-590  Anton Denikin
    ru-591  Alexander Kolchak
    ru-592  Pyotr Wrangel
    ru-593  Czechoslovak Legion
    ru-594  The Allied intervention in the Russian Civil War
    ru-595  The Greens and the peasant war
    ru-596  Nestor Makhno
    ru-597  War communism
    ru-598  Prodrazvyorstka
    ru-599  Red Terror
    ru-600  White Terror
    ru-601  The pogroms of the Civil War
    ru-602  Russian famine of 1921–1922
    ru-603  The white emigration
    ru-604  The independence of Finland and the Baltic states
    ru-605  Polish–Soviet War
    ru-606  Battle of Warsaw
    ru-607  Peace of Riga
    ru-608  The Soviet reconquest of Ukraine and the Caucasus
    ru-609  Basmachi movement
    ru-610  Kronstadt rebellion
    ru-611  Tambov Rebellion
    ru-612  New Economic Policy
    ru-613  The founding of the Soviet Union
    ru-614  The Soviet constitution of 1924
    ru-615  Korenizatsiya

### Stalin — `ru-stalin`

    ru-616  Joseph Stalin
    ru-617  Lenin's last years
    ru-618  Lenin's Testament
    ru-619  The death of Lenin
    ru-620  The cult of Lenin
    ru-621  The succession struggle in the 1920s
    ru-622  Left Opposition
    ru-623  Socialism in one country
    ru-624  The defeat of Trotsky
    ru-625  The exile and murder of Trotsky
    ru-626  Right Opposition
    ru-627  Nikolai Bukharin
    ru-628  First five-year plan
    ru-629  Soviet central planning
    ru-630  Gosplan
    ru-631  Soviet industrialisation
    ru-632  Magnitogorsk
    ru-633  Dnieper Hydroelectric Station
    ru-634  Collectivisation in the Soviet Union
    ru-635  Dekulakisation
    ru-636  Kolkhoz
    ru-637  Soviet famine of 1930–1933
    ru-638  Holodomor
    ru-639  Kazakh famine of 1930–1933
    ru-640  The Soviet internal passport
    ru-641  Stakhanovite movement
    ru-642  Gulag
    ru-643  White Sea–Baltic Canal
    ru-644  Soviet forced labour
    ru-645  Great Purge
    ru-646  Moscow Trials
    ru-647  The assassination of Sergei Kirov
    ru-648  NKVD Order No. 00447
    ru-649  Nikolai Yezhov
    ru-650  The purge of the Red Army
    ru-651  Lavrentiy Beria
    ru-652  The cult of Stalin
    ru-653  The Soviet constitution of 1936
    ru-654  Soviet foreign policy in the 1930s
    ru-655  Molotov–Ribbentrop Pact

### The Great Patriotic War — `ru-great-patriotic-war`

    ru-656  Great Patriotic War
    ru-657  The Soviet invasion of Poland
    ru-658  Katyn massacre
    ru-659  Winter War
    ru-660  The Soviet annexation of the Baltic states
    ru-661  Operation Barbarossa
    ru-662  The Soviet Union in June 1941
    ru-663  Battle of Smolensk, 1941
    ru-664  The first battle of Kyiv
    ru-665  The evacuation of Soviet industry
    ru-666  Battle of Moscow
    ru-667  Siege of Leningrad
    ru-668  The Road of Life
    ru-669  Soviet partisans
    ru-670  The German occupation of Soviet territory
    ru-671  The Holocaust in the Soviet Union
    ru-672  Babi Yar
    ru-673  Soviet prisoners of war in German captivity
    ru-674  The deportation of the punished peoples
    ru-675  The deportation of the Crimean Tatars
    ru-676  Battle of Stalingrad
    ru-677  Operation Uranus
    ru-678  Battle of Kursk
    ru-679  Lend-Lease to the Soviet Union
    ru-680  Arctic convoys
    ru-681  Operation Bagration
    ru-682  The Warsaw Uprising and the Red Army
    ru-683  The Soviet advance into Central Europe
    ru-684  Battle of Berlin
    ru-685  Red Army crimes in 1945
    ru-686  Soviet–Japanese War
    ru-687  Soviet casualties in the Second World War
    ru-688  The Soviet home front
    ru-689  Soviet women in the war
    ru-690  The memory of the Great Patriotic War

### The Soviet Union after Stalin — `ru-after-stalin`

    ru-691  The Soviet Union in 1945
    ru-692  The Sovietisation of Eastern Europe
    ru-693  The Soviet atomic bomb project
    ru-694  Late Stalinism
    ru-695  Doctors' plot
    ru-696  The death of Stalin
    ru-697  Nikita Khrushchev
    ru-698  On the Cult of Personality and Its Consequences
    ru-699  De-Stalinisation
    ru-700  Khrushchev Thaw
    ru-701  The Hungarian Revolution of 1956
    ru-702  Virgin Lands campaign
    ru-703  Sputnik 1
    ru-704  Yuri Gagarin
    ru-705  The Soviet space programme
    ru-706  The Cuban Missile Crisis
    ru-707  Sino-Soviet split
    ru-708  The fall of Khrushchev
    ru-709  Leonid Brezhnev
    ru-710  Era of Stagnation
    ru-711  The Prague Spring and the Brezhnev Doctrine
    ru-712  The Soviet dissident movement
    ru-713  Andrei Sakharov
    ru-714  Soviet–Afghan War
    ru-715  The Soviet economy in the 1980s

## Russia since 1985 — `ru-federation`

    ru-716  Mikhail Gorbachev
    ru-717  Perestroika
    ru-718  Glasnost
    ru-719  Chernobyl disaster
    ru-720  Congress of People's Deputies of the Soviet Union
    ru-721  The nationalities crisis in the Soviet Union
    ru-722  The Baltic independence movements
    ru-723  The Nagorno-Karabakh conflict
    ru-724  The revolutions of 1989 and the Soviet Union
    ru-725  Boris Yeltsin
    ru-726  The Russian declaration of sovereignty
    ru-727  1991 Soviet coup attempt
    ru-728  Dissolution of the Soviet Union
    ru-729  Belovezha Accords
    ru-730  Commonwealth of Independent States
    ru-731  Shock therapy
    ru-732  Russian privatisation in the 1990s
    ru-733  Russian oligarchs
    ru-734  The Russian constitutional crisis of 1993
    ru-735  The Russian Constitution of 1993
    ru-736  First Chechen War
    ru-737  The Russian presidential election of 1996
    ru-738  The Russian financial crisis of 1998
    ru-739  Second Chechen War
    ru-740  Vladimir Putin
    ru-741  The Russian state under Putin
    ru-742  Russian oil and gas as state power
    ru-743  The Russian news media since 1991
    ru-744  Russian opposition politics
    ru-745  Russo-Georgian War
    ru-746  The annexation of Crimea
    ru-747  The war in Donbas
    ru-748  The Russian invasion of Ukraine
    ru-749  The international response to the invasion
    ru-750  The uses of the Russian past

## Land, Peoples and Faith

### The Russian land — `ru-land`

    ru-751  The geography of Russia
    ru-752  East European Plain
    ru-753  Ural Mountains
    ru-754  Siberia
    ru-755  The Russian Far East
    ru-756  Caucasus
    ru-757  The Russian Arctic
    ru-758  Permafrost
    ru-759  Taiga
    ru-760  Tundra
    ru-761  Chernozem
    ru-762  The climate of Russia
    ru-763  Volga
    ru-764  Don
    ru-765  Dnieper
    ru-766  The Ob and the Yenisei
    ru-767  Lena
    ru-768  Amur
    ru-769  Lake Baikal
    ru-770  Caspian Sea
    ru-771  Russia and the Black Sea
    ru-772  Russia and the Baltic Sea
    ru-773  White Sea
    ru-774  Northern Sea Route
    ru-775  The forests of Russia
    ru-776  Russian agriculture
    ru-777  Russian mineral wealth
    ru-778  Russian oil
    ru-779  Russian natural gas
    ru-780  Russian railways
    ru-781  Moscow
    ru-782  Saint Petersburg
    ru-783  The Russian provincial town
    ru-784  Settlement and the Russian frontier
    ru-785  The size of Russia

### The peoples of Russia — `ru-peoples`

    ru-786  The peoples of Russia
    ru-787  Russians
    ru-788  Ukrainians
    ru-789  Belarusians
    ru-790  The Russian Empire as a multinational state
    ru-791  Russification
    ru-792  Volga Tatars
    ru-793  Bashkirs
    ru-794  Chuvash people
    ru-795  The Mordvins and the Mari
    ru-796  The Komi and the Udmurts
    ru-797  Kalmyks
    ru-798  Buryats
    ru-799  Yakuts
    ru-800  Evenks
    ru-801  Chukchi people
    ru-802  Nenets people
    ru-803  Indigenous peoples of Siberia
    ru-804  The Siberian peoples under Russian rule
    ru-805  Yasak
    ru-806  The peoples of the North Caucasus
    ru-807  Chechens
    ru-808  Circassians
    ru-809  The peoples of Dagestan
    ru-810  Georgia under Russian rule
    ru-811  Armenia under Russian rule
    ru-812  Azerbaijan under Russian rule
    ru-813  Kazakhs
    ru-814  Russian Turkestan
    ru-815  The Central Asian revolt of 1916
    ru-816  Islam in Russia
    ru-817  Jadidism
    ru-818  Buddhism in Russia
    ru-819  Jews in the Russian Empire
    ru-820  The shtetl
    ru-821  Pogrom
    ru-822  General Jewish Labour Bund
    ru-823  Jewish emigration from the Russian Empire
    ru-824  Soviet Jewish policy
    ru-825  Poles in the Russian Empire
    ru-826  Baltic Germans
    ru-827  Volga Germans
    ru-828  Finland under Russian rule
    ru-829  The Baltic peoples under Russian rule
    ru-830  Soviet nationality policy
    ru-831  Republics of the Soviet Union
    ru-832  The autonomous republics
    ru-833  Population transfer in the Soviet Union
    ru-834  National movements in the late Soviet Union
    ru-835  The peoples of the Russian Federation

### The Orthodox Church — `ru-church`

    ru-836  Russian Orthodox Church
    ru-837  Eastern Orthodoxy
    ru-838  The Byzantine inheritance in Russia
    ru-839  The Orthodox liturgy
    ru-840  Russian icons
    ru-841  Iconostasis
    ru-842  The Russian schools of icon painting
    ru-843  The Russian monastery
    ru-844  Russian monasticism
    ru-845  Solovetsky Monastery
    ru-846  Valaam Monastery
    ru-847  Russian saints
    ru-848  Foolishness for Christ
    ru-849  Russian church architecture
    ru-850  Onion dome
    ru-851  The tent-roofed church
    ru-852  Russian Orthodox church music
    ru-853  Russian church bells
    ru-854  The Russian parish clergy
    ru-855  Church and state in Muscovy
    ru-856  The Church under the Holy Synod
    ru-857  The Old Believers after the schism
    ru-858  Russian religious sects
    ru-859  Starets
    ru-860  Optina Monastery
    ru-861  Seraphim of Sarov
    ru-862  John of Kronstadt
    ru-863  The Russian church council of 1917–1918
    ru-864  The restoration of the patriarchate
    ru-865  Patriarch Tikhon
    ru-866  The Bolshevik campaign against religion
    ru-867  League of Militant Atheists
    ru-868  The destruction of churches under Soviet rule
    ru-869  Cathedral of Christ the Saviour
    ru-870  The Church and the Second World War
    ru-871  Khrushchev's anti-religious campaign
    ru-872  The Church in the late Soviet Union
    ru-873  The millennium of the baptism of Rus'
    ru-874  The Russian Orthodox Church since 1991
    ru-875  Orthodoxy and Russian identity

## Society, Ideas and Culture

### Society and everyday life — `ru-society`

    ru-876  Russian society
    ru-877  The estates of the Russian Empire
    ru-878  The Russian nobility
    ru-879  The Russian country estate
    ru-880  Serfdom in Russia
    ru-881  The origins of Russian serfdom
    ru-882  The serf economy
    ru-883  Barshchina and obrok
    ru-884  Household serfs
    ru-885  Serf theatres and serf artists
    ru-886  Obshchina
    ru-887  The Russian village
    ru-888  The Russian peasant household
    ru-889  The peasant year
    ru-890  Peasant customary law
    ru-891  The Russian merchant estate
    ru-892  Meshchane
    ru-893  Raznochintsy
    ru-894  Russian towns before the railways
    ru-895  The Russian factory settlement
    ru-896  Education in the Russian Empire
    ru-897  Literacy in Russia
    ru-898  Banya
    ru-899  Russian cuisine
    ru-900  Vodka and the Russian state
    ru-901  The Russian family
    ru-902  Women in Russian society
    ru-903  Soviet everyday life
    ru-904  Communal apartment
    ru-905  Shortage in the Soviet economy

### Russian thought — `ru-thought`

    ru-906  Russian philosophy
    ru-907  Slavophilia
    ru-908  Westernisers
    ru-909  Pyotr Chaadayev
    ru-910  Alexander Herzen
    ru-911  Vissarion Belinsky
    ru-912  Mikhail Bakunin
    ru-913  Russian anarchism
    ru-914  Peter Kropotkin
    ru-915  Narodnichestvo
    ru-916  Russian liberalism
    ru-917  Russian conservatism
    ru-918  Panslavism
    ru-919  Nikolay Danilevsky
    ru-920  Vladimir Solovyov
    ru-921  Russian religious philosophy
    ru-922  Vekhi
    ru-923  Marxism–Leninism
    ru-924  Eurasianism
    ru-925  The Russian idea

### Russian literature — `ru-literature`

    ru-926  Russian literature
    ru-927  Old Russian literature
    ru-928  Russian folklore
    ru-929  Bylina
    ru-930  Nikolay Karamzin
    ru-931  Alexander Pushkin
    ru-932  Eugene Onegin
    ru-933  The Bronze Horseman
    ru-934  The death of Pushkin
    ru-935  Mikhail Lermontov
    ru-936  A Hero of Our Time
    ru-937  Nikolai Gogol
    ru-938  Dead Souls
    ru-939  The Government Inspector
    ru-940  Russian realism
    ru-941  Ivan Turgenev
    ru-942  Fathers and Sons
    ru-943  Superfluous man
    ru-944  Ivan Goncharov
    ru-945  Nikolay Nekrasov
    ru-946  Fyodor Dostoevsky
    ru-947  Crime and Punishment
    ru-948  The Brothers Karamazov
    ru-949  Leo Tolstoy
    ru-950  War and Peace
    ru-951  Anna Karenina
    ru-952  Tolstoy's later thought
    ru-953  Anton Chekhov
    ru-954  The Cherry Orchard
    ru-955  The Russian thick journal
    ru-956  Silver Age of Russian poetry
    ru-957  Russian symbolism
    ru-958  Vladimir Mayakovsky
    ru-959  Anna Akhmatova
    ru-960  Osip Mandelstam
    ru-961  Mikhail Bulgakov
    ru-962  Boris Pasternak
    ru-963  Socialist realism
    ru-964  Samizdat
    ru-965  Aleksandr Solzhenitsyn

### Art, architecture and music — `ru-arts`

    ru-966  Russian art
    ru-967  Russian architecture
    ru-968  The wooden architecture of the Russian north
    ru-969  Kizhi Pogost
    ru-970  The neoclassical architecture of Saint Petersburg
    ru-971  Russian Empire style
    ru-972  Russian Revival architecture
    ru-973  Russian portrait painting
    ru-974  Peredvizhniki
    ru-975  Ilya Repin
    ru-976  Vasily Surikov
    ru-977  Isaac Levitan
    ru-978  Russian history painting
    ru-979  Pavel Tretyakov
    ru-980  Russian decorative art
    ru-981  Fabergé egg
    ru-982  Russian avant-garde
    ru-983  Kazimir Malevich
    ru-984  Wassily Kandinsky
    ru-985  Constructivism
    ru-986  Soviet architecture
    ru-987  Stalinist architecture
    ru-988  Moscow Metro
    ru-989  Russian music
    ru-990  Mikhail Glinka
    ru-991  The Five
    ru-992  Modest Mussorgsky
    ru-993  Nikolai Rimsky-Korsakov
    ru-994  Pyotr Ilyich Tchaikovsky
    ru-995  Russian ballet
    ru-996  Ballets Russes
    ru-997  Igor Stravinsky
    ru-998  Sergei Rachmaninoff
    ru-999  Dmitri Shostakovich
    ru-1000 Russian and Soviet cinema
