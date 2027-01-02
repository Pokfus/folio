# `docs/` — the index

**Every file here, what it holds, and whether it is finished.**

## The rule this directory exists for

**Rules live in `CLAUDE.md`; reasoning lives here.** `CLAUDE.md` is prepended to every session and is
the only operational memory a cloud session gets, so it carries what a change must not break — the
rules, the choke points, the invariants, and each suite's "re-run after touching X" list. What it
cannot afford to carry is the *argument*: why a rule is shaped that way, the fault that produced it,
the three approaches tried first, the measured figures. That is what these files are for, and each is
reached from `CLAUDE.md` by an imperative pointer:

> **📖 `docs/atlas.md` — READ BEFORE TOUCHING THE ATLAS, ITS DATA OR ITS ROUTES.**

When you split something out, the pointer is not optional and neither is its imperative: a file nobody
is told to read is a file nobody reads. `node .claude/check-docs.js` checks both directions — every
pointer resolves to a real file, and every file here is either pointed at or listed below as
deliberately unreferenced.

**Nothing in this directory is part of the site.** None of it is fetched, linked or served.

---

## How the app is wired — the reference files

Reached from the matching bullet in `CLAUDE.md`'s "How the app is wired". Read the pointer's file
before changing the thing it names.

| file | what it holds |
|---|---|
| `reference.md` | **The full CLAUDE.md of Sep 2026, moved here verbatim** (930 KB) when CLAUDE.md was cut to its rules to save tokens. Never read whole — grep it for a name. |
| `card-authoring.md` | The complete, self-contained spec for writing a card and its glossary term, with a worked example — also the prompt pasted into ChatGPT; its output is loaded by `.claude/import-batch.js`. |
| `modern-scholars-audit.md` | The history and geography cards whose backgrounds still name a modern scholar (2026-12-05, 1,039 candidates by `.claude/scholar-names.js --list`, to read and fix), and why the rule slipped. |
| `answer-steer-audit.md` | The cards that avoided their famous answer because another collection or the glossary held it ("`ww2-133`'s rule"), listed for rewriting after the 2026-11-26 rule that an answer is unique within its collection only. |
| `atlas.md` | The Atlas as built (Atlas v2, since Phase 5 it IS `#map`): addresses and old links, the render path, the generated data, the study layer, the card-window fallback, reader data, and the "re-run after touching" table. |
| `library-feature.md` | The reading room — the shelf, the bilingual columns, the ink, the highlights, a book's own pictures, the per-book licence reasoning. |
| `community-decks.md` | The nine phases of community decks, every guard, and the faults that shipped silently. |
| `daily-study.md` | The pooled review, per-deck limits, the three orders, the reader's own groups and the deck rows. |
| `date-lines.md` | The card date line — the three parsing faults that yield a wrong sort year, and the whole-deck conversion. |
| `date-questions.md` | Writing a date question by hand: the rules, good and bad examples, the tool. An unwritten one is hidden. |
| `fact-questions.md` | Writing a fact question by hand (everything in a data section that is not a date): the rules, the shorter answer, the row not asked, the tool. |
| `eager-path.md` | The eager load path and the splits taken off it — the artefact pool, the cards, the glossary, then the glossary's definitions and the card question pool — and the loader trap the card split left behind. |
| `scheduler.md` | The day boundary, the SM-2 port, FSRS and its optimiser, load balancing, burying. |
| `minigames.md` | The nine daily games, their pools, and the faults a one-day test cannot see. |
| `source-footnotes.md` | The citation apparatus on all four surfaces — markers, numbering, the fold. |
| `study-records.md` | Flags, Set due date, Forget, the card browser, the per-review log and the statistics. |
| `media.md` | Pictures and clips on cards and terms — the frame, the viewer, the source gate. |
| `reader-settings.md` | Spark, text size, motion, contrast, units, spelling, i18n, sound, the dormant TTS; the Settings page as compacted (Nov 2026). |
| `chrome-navigation.md` | Repaints, page transitions, the phone swipe, the walkthrough and coach marks. |
| `home-page.md` | The home page's running order, the daily quote, the review banner. |
| `study-page.md` | The study page's furniture — the grade bar and its fold, undoing a grade, the phone's gloss popup. |
| `accounts-sync.md` | Accounts, the progress blob and its reconcile, the friends table, admin gating, and the cloud content overlay. |
| `admin-editor.md` | The admin editor's tabs — the Dashboard's two halves and what RLS lets it ask, what each later tab had to learn, and Save to the card files (`/api/admin-save`, 2026-12-17). |
| `changelog-and-version.md` | The changelog's and the version line's own reasoning — the length rules, the title ceiling, what belongs in it and what does not. |
| `collections-page.md` | The Collections page — the tab bar, the declared sections, the Planned fold, the shelf rows and their size figures. |
| `whiteboard.md` | The floating marker — the fling, the snap home, the pass-through, the stylus split. |
| `reliquary.md` | Artefact chests, the showcase, the collector's badges. |
| `card-difficulty.md` | The 1–5 rating, the community rating, and `undatable`. |
| `map-cards.md` | The geography format — a shape on a globe as the question. |
| `family-trees.md` | `families.js` (one shared graph per family) and the card's `family` pointer — the Family explorer on god, hero and ruler cards (`cardFamilyHTML`, `famMount`). |
| `war-cards.md` | `card.war` — the two sides of a war shaded on a card's globe and on the reader's own atlas. |
| `library-books.md` | Per-book findings for all 91 — how each edition is set, what pairs, the licence ground. |
| `library-importer.md` | `.claude/fetch-book.js` (and `.claude/ocr-vote.js`) — the 26 layouts, the extraction faults, the per-book options. |
| `library-audit.md` | The Library audit of Nov 2026 and the standing procedure it left: the emendation table and its lock, the house form, the two glossary-link rules and the reviewed switch-offs, the catalogue checker, the `year` rule, **what to do with a new book** (`book-checks.js`), the books that still need a proof-read, twelve suggestions. |
| `library-audiobook-plan.md` | **A plan, not built (Dec 2026)**: the Library as audiobooks — the device voice for every book, baked Studio narration book by book, sentence-level pause / jump / start-anywhere, and the pronunciation lexicons that say a Chinese, Sanskrit or Egyptian name properly in an English voice. Five UI designs in `mockups/library-audiobook/`. |
| `library-audit-books.md` | The audit's findings book by book (generated from the reviewers' verdicts): rows applied and held, links switched off, the faults that repeat, how the sampled pages read. Grep it for a book id. |
| `library-card-quotes.md` | Where a card could quote a shelved book (generated by `find-card-quotes.js`, 2026-11-27): 1,300 cards whose own sources cite a book on the shelf and carry no quotation, by collection and by book. Places to look, never passages. |
| `library-glossary-candidates.md` | The names the Library's books use that the glossary cannot answer, read and sorted (Nov 2026): ~200 entries worth writing, the forms that only need an alias on an existing entry, and the classes left out. Raw list: `book-gloss-candidates.js`. |
| `lang-decks.md` | The community and language decks' generators, and every pipeline's findings. |
| `russian-decks-plan.md` | The plan for the Russian language decks (TORFL A1–C2 + phrases): word source, lemma order, stress, aspect pairs, the as-built findings per level. Alphabet, A1–C2 and phrases are built. |
| `turkish-decks-plan.md` | The plan for the Turkish language decks (A1–C1 + phrases): sources checked, the card, the pitfalls, the build order, the decisions, and (§9) what the beginner pass of Nov 2026 changed. |
| `arabic-decks-plan.md` | The Arabic language decks (Modern Standard Arabic): the alphabet, A1 to C1 and a phrases deck are built (lower levels frozen: rules found later are gated); word source, the vowelled card, right-to-left markup, the fold, the count and sentence rules, next levels; §7 the Nov 2026 record, pin and order (`arabic-fix.js`). |
| `hausa-decks-plan.md` | The plan for the Hausa language decks (Boko alphabet, A1–B1 assembled to CEFR from thin sources, phrases): the owner's decisions, what Wiktionary lacks and the hand glosses, the card, the findings. Complete: alphabet, A1, A2 (439 notes) and phrases (90); no B1, the source used up. |
| `persian-decks-plan.md` | The plan for the Persian (Farsi) language decks (alphabet, A1–C1 assembled to CEFR, phrases): sources, the card, right-to-left, the findings. Complete: alphabet, A1–C1 and phrases are built. |
| `hindi-decks-plan.md` | The plan for the Hindi language decks (Devanagari alphabet, A1–C1 assembled to CEFR, phrases): the owner's decisions, sources, the card, the findings. Complete: alphabet, A1 to C1 and phrases are built. |
| `polish-decks-plan.md` | The plan for the Polish language decks (CEFR A1–C2 assembled, phrases): the defaults taken, sources, the card, the findings. A1 to C1 and the phrases deck are built. |
| `bengali-decks-plan.md` | The plan for the Bengali language decks (Bangla-script alphabet, A1–C1 assembled to CEFR, phrases), the Hindi set's sister: decisions, sources, the card, the findings. All seven decks are built (C1 622 words, the sources exhausted; phrases 107). |
| `telugu-decks-plan.md` | The plan for the Telugu language decks (alphabet, A1–C1 assembled to CEFR, phrases): the decisions carried over from Hindi, sources, the card, the findings. Complete: alphabet, A1–C1 and phrases are built. |
| `greek-decks-plan.md` | The plan for the Greek language decks (alphabet, A1–C1 assembled to CEFR): the decisions taken from the Hindi precedent, sources, the card, the findings. Complete: alphabet, A1–C1 and phrases are built. |
| `dutch-decks-plan.md` | The plan for the Dutch language decks (A1–C1 assembled to CEFR, no alphabet deck, IPA on every card): the decisions, sources, the card, the findings. Complete: all five levels and the phrases deck. |
| `swedish-decks-plan.md` | The plan for the Swedish language decks (A1–C1 assembled to CEFR): the decisions taken from the Hindi and Greek precedent, sources, the card, the findings. A1 is built. |
| `danish-decks-plan.md` | The plan for the Danish language decks (A1–C1 assembled to CEFR, Swedish's pipeline adapted): the decisions, sources, the card, the findings. Complete: all five levels and the phrases deck. |
| `norwegian-decks-plan.md` | The plan for the Norwegian (Bokmål) language decks (A1–C1 assembled to CEFR), Swedish's pipeline adapted: the decisions, sources, the card (en/ei/et), the findings. Complete: all five levels and the phrases deck. |
| `irish-decks-plan.md` | The plan for the Irish (Gaeilge) language decks (A1–C1 assembled to CEFR, phrases): the decisions, sources (Wiktionary, the Irish Wikipedia counted, Tatoeba), the card, the findings (the initial mutations, phrase-shaped table cells, the irregular verbs). Complete: A1 to C1 and the phrases deck are built. |
| `hungarian-decks-plan.md` | The plan for the Hungarian language decks (alphabet, A1–C1 assembled to CEFR): the decisions taken from the Greek precedent, sources, the card, the findings (the shifted verb tables, the subtitles' õ/û). Complete: alphabet, A1–C1 and phrases are built. |
| `urdu-decks-plan.md` | The plan for the Urdu language decks (alphabet, A1–C1 assembled to CEFR, phrases), adapted from Hindi's: the decisions, sources, the right-to-left card, the findings. Built: the alphabet, A1–B2 and the phrases; no C1 (§10). §11, the Nov 2026 beginner pass: the alphabet's sounds quoted from pinned sources, the vowel marks on the cards, a record, pinned ids and an order. |
| `romanian-decks-plan.md` | The plan for the Romanian language decks (A1–C2 assembled to CEFR, phrases): decisions, sources, the card, the findings (the cedilla fold, bare spellings). Complete: A1 to C2 and the phrases deck are built. |
| `vietnamese-decks-plan.md` | The plan for the Vietnamese language decks (alphabet and tones, A1–C1 assembled to CEFR, phrases): the decisions, sources, the card, the findings (syllable segmentation, the tone fold). Alphabet-and-tones, A1–C1 and the phrases deck are built. |
| `swahili-decks-plan.md` | The plan for the Swahili language decks (A1–C1 assembled to CEFR): decisions, sources (two corpora counted, a verb parser), the card, the findings. A1 to C1 and the phrases deck are built. |
| `latin-decks-plan.md` | The plan for the Latin language decks (A1–C1 assembled to a CEFR scope, ordered by the DCC Latin Core list, phrases and mottos): the owner's decisions, sources, the card, the findings, the classical count. All six decks (A1–C1 and the phrases and mottos deck, from Wikipedia's List of Latin phrases) are built; §12 is the beginner pass of 2026-11-27 (a seventh deck, Sounds and spelling; the record, the pinned ids, the order). |
| `thai-decks-plan.md` | The plan for the Thai language decks (Thai alphabet, A1–C1 assembled to CEFR, phrases): the decisions, sources, the card, the word cut, the findings. Alphabet and A1 are built. |
| `tamil-decks-plan.md` | The plan for the Tamil language decks (alphabet, A1–C1 assembled to CEFR, phrases), built in Hindi's shape: sources, the card, the findings (sandhi, case cells, homographs). Alphabet and A1 are built. |
| `bulgarian-decks-plan.md` | The plan for the Bulgarian language decks (alphabet, A1–C1 assembled to CEFR, phrases): the decisions taken from Ukrainian, sources, the card (definite forms, count form, aorist), the findings. Complete: alphabet, A1 to C1 and phrases are built. |
| `ukrainian-decks-plan.md` | The plan for the Ukrainian language decks (alphabet, A1–C1 assembled to CEFR): the decisions, sources, the card, the findings (the Russian in the subtitle list, stress, the apostrophe, aspect pairs). Complete: alphabet, A1 to C1 and phrases are built. |
| `zulu-decks-plan.md` | The plan for the Zulu language decks (noun classes and sounds, A1–B1 assembled to CEFR): the owner's decisions, the thin sources, the card, the findings. All four decks are built (B1 at 778 notes, the source used up), plus a 99-note phrases deck; no B2 (no source). |
| `cantonese-decks-plan.md` | The plan for the Cantonese language decks (spoken Hong Kong Cantonese, traditional characters, Jyutping; a Jyutping and Tones deck, A1–C1 assembled to CEFR, phrases): the decisions, the non-Wiktionary sources (CC-CEDICT, CC-Canto, HKCanCor, Tatoeba), the card, the findings. Complete: the sounds deck, A1–C1 (B2 and C1 short of 1,500: the spoken corpus is used up) and a 347-expression phrases deck. |
| `amharic-decks-plan.md` | The plan for the Amharic language decks (fidäl alphabet, A1–B1 assembled to CEFR from thin sources): the decisions, the script and the key, the homophone letters, the affixes, the findings. Complete: the fidäl deck, A1, A2, B1 (494 notes, the source used up; no B2) and a 200-note phrases deck. |
| `khmer-decks-plan.md` | The plan for the Khmer (Cambodian) language decks (Khmer alphabet, A1–C1 assembled to CEFR, phrases): the decisions, sources, the card, the word cut, the romanisation read off Wiktionary's pages, the findings. Alphabet, A1, A2, B1 and the phrases deck are built. |
| `yoruba-decks-plan.md` | The plan for the Yoruba language decks (alphabet and tones, A1–B1 assembled to CEFR from thin sources): the decisions, the toned spelling as the card, the frequency shared out by the marked articles, the findings. Complete: the alphabet, A1–B1 and a 123-note phrases deck; no B2 (no source). |
| `mongolian-decks-plan.md` | The plan for the Mongolian language decks (Cyrillic alphabet, A1–B1 assembled to CEFR from thin sources): the decisions, the untagged form-of pages, the lemma frequency through case and verb endings, the strict example match, the findings. Complete: the alphabet, A1, A2, B1 and a 2,357-note phrases deck; no B2 (no source). |
| `somali-decks-plan.md` | The plan for the Somali language decks (alphabet, A1–A2 assembled to CEFR from the shelf's thinnest sources, phrases): the owner's decisions, the hand glosses, the frequency counted over suffixed forms, the card, the findings. Complete: alphabet, A1, A2 (439 notes) and phrases (90); no B1, the source used up. |
| `oldenglish-decks-plan.md` | The plan for the Old English language decks (an alphabet and pronunciation deck, then frequency Levels 1–4 counted over Ælfric's prose): the session's decisions, sources, the card, the findings. Alphabet and Level 1 are built. |
| `tagalog-decks-plan.md` | The plan for the Tagalog language decks (A1–C1 assembled to CEFR, phrases): decisions, sources, the card (marked spelling, verb aspects, root), the findings (pointers written as prose, linker forms, two frequency lists). A1 to C1 and phrases are built. |
| `hebrew-decks-plan.md` | The plan for the Hebrew language decks (alphabet with the vowel points, A1–C1 assembled to CEFR): decisions, sources, the card (unpointed and pointed, binyan), the findings (two spellings of every form, one pointed word per card, the prefixes). Complete: alphabet, A1–C1 and phrases are built. |
| `finnish-decks-plan.md` | The plan for the Finnish language decks (alphabet of sounds, A1–C1 assembled to CEFR): the decisions taken from the Hungarian precedent, sources, the card, the findings (clean table tags, the participle read off the perfect, case notes inside glosses, spoken-Finnish sentences). Complete: alphabet, A1–C1 and phrases. |
| `icelandic-decks-plan.md` | The plan for the Icelandic language decks (alphabet of sounds, A1–C1 assembled to CEFR), Norwegian's pipeline adapted: the decisions, sources (BÍN for the verbs' present), the card, the findings (the mis-encoded subtitle list, the pronoun tables). Complete: the alphabet, all five levels and the phrases deck. |
| `czech-decks-plan.md` | The plan for the Czech language decks: A1 and A2 from the OFFICIAL word list of the permanent-residence exam (NPI ČR's Soupis lexikálních jednotek), Polish's pipeline adapted; the A1 grammar-word supplement, the card, the findings (every conjugation box, borrowed tables, reflexives, pointers). Built: A1 and A2, B1 assembled on the Threshold Level's themes, B2 on Vantage's and C1 on the CEFR's own C1 description; a phrases deck in four subdecks. |
| `lao-decks-plan.md` | The plan for the Lao language decks (Lao alphabet, A1–B1 assembled to CEFR, phrases): the decisions taken from Thai, sources, the card, the romanisation read off the IPA, the Wikipedia frequency count, the words Wiktionary lacks. Alphabet, A1–B1 and phrases are built; B1 used up Wiktionary's Lao. |
| `navajo-decks-plan.md` | The plan for the Navajo language decks (alphabet and sounds, A1–B1 assembled to CEFR, phrases): the owner's decisions, Wiktionary's rich entries against a thin corpus, the two-corpus count, the card, the findings. Complete: alphabet, A1, A2 (579 notes), B1 (307) and 145 phrases; the counted words ran out after A1. |
| `serbian-decks-plan.md` | The plan for the Serbian language decks (alphabet, A1–C1 assembled to CEFR, Cyrillic with the Latin beneath): decisions, sources, the card (Wiktionary's accent marks, Ekavian), the findings (two entries per word, Serbo-Croatian's country tags, Ijekavian partners, untagged persons, imperfectives filed as forms). Complete: alphabet, A1–C1 and phrases. |
| `japanese-decks-plan.md` | The plan for the Japanese language decks (JLPT N5–N1, kana, phrases, idioms — built Oct 2026): sources, deck design, app changes, the owner's answers, what building it changed, and §11, the Nov 2026 beginner pass (first words, N5 kanji, kana fronts, verb forms, N5's order, pinned card ids). |
| `tests.md` | What each of the regression suites guards, and the silence it was written for. |
| `wikipedia-links-audit.md` | The Oct 2026 pass that found each card's dedicated Wikipedia article for the "Learn more" box: counts, and the cards a human must decide. Generated by `.claude/find-wiki-links.js`; the data is `.claude/wiki-links.json`. Glossary terms have their own resolver, `.claude/gloss-wiki.js` (ledger `.claude/gloss-wiki.json` → `glossary-wiki.js`), whose header is the doc. |
| `mockups/learn-more-designs.html` (+ `.js`, `.png`) | Six mock-ups of the "Learn more" Wikipedia link at the foot of a card, below the Sources fold (Oct 2026); open the file in a browser. The chosen design is implemented in `buildBack`. |
| `mockups/chest-meter-designs/` | Six tablet and six phone designs for the home page's nine-games chest indicator, light and night (Oct 2026); `shots/<device>-detail.png` is the comparison. T4 (tablet) and P4 (phone) are implemented in `sweepRowHTML` / `.sweep-rail`. |
| `mockups/collection-intro.html` | Four designs (Dec 2026, not built) for the first-session page of a collection or deck (`PAGES.order`): an introduction with charts of its cards by difficulty, kind, deck and century, the order choice below. Real Ancient Greece figures; open in a browser. |
| `mockups/collection-intro-v2.html` | Round 2 (Dec 2026, not built): three designs combining the chosen parts of the first round — chips, deck difficulty bars, cards by century, kinds ring — with a daily-load section (new cards and reviews a day) and the order choice. |

## The card plans — one per collection

Each is a fixed 1000-card running order, so a collection can be grown one card at a time over many
sessions. **The next card to write is the lowest id not yet in `data.js`.** Read the plan's own scope
argument before writing for that collection — getting it wrong makes a claim without noticing.

| file | collection | prefix |
|---|---|---|
| `world-history-card-plan.md` | World History (`col-8`) | `wh-` |
| `greece-card-plan.md` | Ancient Greece (`col-13`) | `gr-` |
| `rome-card-plan.md` | Ancient Rome (`col-40`) | `rm-` |
| `us-card-plan.md` | United States (`col-41`) | `us-` |
| `russia-card-plan.md` | Russia (`col-42`) | `ru-` |
| `india-card-plan.md` | India (`col-43`) | `in-` |
| `china-card-plan.md` | China (`china`) | `cnh-` |
| `egypt-card-plan.md` | Ancient Egypt (`egypt`) | `eg-` |
| `ww2-card-plan.md` | The Second World War (`ww2`) | `ww2-` |
| `ww1-card-plan.md` | The First World War (`ww1`) | `ww1-` |
| `great-britain-card-plan.md` | Great Britain (`greatbritain`) | `gb-` |
| `middle-ages-card-plan.md` | The Middle Ages (`middleages`) | `ma-` |
| `netherlands-card-plan.md` | The Netherlands (`netherlands`) | `nl-` |
| `architecture-card-plan.md` | Architecture (`arch`) | `arch-` |
| `middleearth-card-plan.md` | Middle-earth (`middleearth`) — the first whose subject is fiction | `mid-` |
| `westeros-card-plan.md` | Westeros (`westeros`) — the second whose subject is fiction | `wes-` |
| `coldwar-card-plan.md` | The Cold War (`coldwar`) | `cw-` |
| `vikingage-card-plan.md` | The Viking Age (`vikingage`) | `vk-` |
| `japan-card-plan.md` | Japan (`japan`) | `jp-` |
| `psychology-card-plan.md` | Psychology (`psych`) — the first that is not history | `ps-` |
| `philosophy-card-plan.md` | Philosophy (`phil`) | `ph-` |
| `biology-card-plan.md` | Biology (`bio`) | `bio-` |
| `dinosaurs-card-plan.md` | Dinosaurs (`dino`) — **DORMANT** since 2026-11-12, its cards renumbered into Palaeontology | `dino-` |
| `palaeontology-card-plan.md` | Palaeontology (`paleo`) — replaced Dinosaurs; its appendix is the `dino-` → `pal-` table | `pal-` |
| `astronomy-card-plan.md` | Astronomy (`astro`) | `astro-` |
| `economics-card-plan.md` | Economics (`econ`) | `ec-` |
| `korea-card-plan.md` | Korea (`korea`) | `ko-` |
| `france-card-plan.md` | France (`france`) | `fr-` |
| `mesopotamia-card-plan.md` | Ancient Mesopotamia (`mesopotamia`) | `me-` |
| `art-card-plan.md` | Visual Art (`art`) — a TIMELINE tree; the artwork card format is built | `art-` |
| `geography-card-plan.md` | Geography (`geo-us`) — **not** a 1000-card plan | `geo-` |
| `world-geography-card-plan.md` | World Geography (`geo-world`) — 571 cards: countries and capitals by population, plus the water, mountains and largest-islands decks | `gw-` |
| `china-geography-card-plan.md` | China (`geo-china`) — 58 cards, sorted by population | `gc-` |
| `india-geography-card-plan.md` | India (`geo-india`) — 190 planned: states and union territories, capitals (both waiting for India's admin-1 in the Atlas), other great cities, water, mountains | `gin-` |
| `japan-geography-card-plan.md` | Japan (`geo-japan`) — 274 planned (2026-12-10; 1 card, Tokyo): the 47 prefectures and 47 capitals on the `japan-prefectures` layer of the lazy admin-1 file, 100 other cities, water, mountains | `gjp-` |
| `europe-geography-card-plan.md` | Europe (`geo-europe`) — 308 planned (2026-12-19, no cards): 55 countries and 53 capitals, twins of World Geography's (UN M49 regions), 100 non-capital cities by UN WUP 2025, 50 water, 50 mountains | `geu-` |
| `asia-geography-card-plan.md` | Asia (`geo-asia`) — 303 planned (2026-12-19, no cards): 52 countries and 51 capitals, twins of World Geography's (UN M49 regions), 100 non-capital cities by UN WUP 2025, 50 water, 50 mountains | `gas-` |
| `africa-geography-card-plan.md` | Africa (`geo-africa`) — 318 planned (2026-12-19, no cards): 56 countries and 62 capitals, twins of World Geography's (UN M49 regions), 100 non-capital cities by UN WUP 2025, 50 water, 50 mountains | `gaf-` |
| `north-america-geography-card-plan.md` | North America (`geo-north-america`) — 276 planned (2026-12-19, no cards): 38 countries and 38 capitals, twins of World Geography's (UN M49 regions), 100 non-capital cities by UN WUP 2025, 50 water, 50 mountains | `gna-` |
| `south-america-geography-card-plan.md` | South America (`geo-south-america`) — 168 planned (2026-12-19, no cards): 13 countries and 15 capitals, twins of World Geography's (UN M49 regions), 60 non-capital cities by UN WUP 2025, 40 water, 40 mountains | `gsa-` |
| `oceania-geography-card-plan.md` | Oceania (`geo-oceania`) — 156 planned (2026-12-19, no cards): 24 countries and 24 capitals, twins of World Geography's (UN M49 regions), 28 non-capital cities by UN WUP 2025, 40 water, 40 mountains | `goc-` |
| `historical-states-card-plan.md` | Historical States (`geo-states`) — 137 planned in seven period decks: a state of the past highlighted on the Atlas at the year of its greatest extent as the question (the `past-states` map layer), its history as the answer; what is in, what is left out and why | `hs-` |
| `russia-geography-card-plan.md` | Russia (`geo-russia`) — 163 map cards sorted by population, plus the water and mountains decks (`gru-801`–`940`) | `gru-` |
| `flags-card-plan.md` | The flags (`flags-world`) — the first deck of the Flags collection (`flags`); 233 cards, the answer side is its twin's | `fl-` |
| `flags-draw-card-plan.md` | Draw the flags (`flags-draw`) — the Flags deck run backwards; the reader draws the flag and judges themselves | `fd-` |

`china-card-findings.md` is China's per-card research log; the other thirty-three keep theirs in their own plan
or in the citation plans. `node .claude/test-card-plans.js` checks every plan against `data.js`.

## Content passes — the finished ones

Kept because the *findings* are reusable, not because there is work left. Read one before starting a
pass of the same shape: what a source will bear, which hosts answer, which routes keep paying.

| file | state |
|---|---|
| `citation-plan.md` | **Complete** — the cards, at 5 citations each. |
| `glossary-audit.md` | Current term register, individual reviews, priorities, baseline and handover. |
| `glossary-citation-plan.md` | **Historical pass complete** — all glossary terms, batches G1–G11, P1–P7, C0–C12, D1–D3, N1–N10. |
| `artefact-citation-plan.md` | **Complete** — all 200 artefacts at 3 works each; the second hundred was written cited rather than cited afterwards. Its reachable-host survey is the reusable half. |
| `glossary-length-plan.md` | Historical length pass and current 100–120 word standard. See the live audit for exceptions. |
| `units-plan.md` | **Complete** — metric first with the imperial in brackets, across cards and glossary. |
| `card-glossary-pairing.md` | **Complete** — every shipped card's answer term has a glossary entry. The rule stays in force. |
| `artefact-expansion-plan.md` | **Complete** — the pool is 200, at 116 common / 52 rare / 25 epic / 7 legendary, which is the rarity budget's target shape exactly. Its value now is the findings: forty-odd batches of measured host reachability, the search order that emerged, and the two PDF ciphers. |
| `why-questions-plan.md` | **Complete** — every card in the History and Science sections carries three authored why-questions. **Run `node .claude/why-count.js` for the figure rather than quoting one**: this row stated 1,458 and the corpus has grown past it twice since. The rule stays in force: a new card ships with its own set. Its batch log records which seam each collection offers. |
| `audit-2026-08-08.md` | **Closed** — a whole-project sweep; all four batches shipped. |
| `user-decks-plan.md` | **Phases 0–4 shipped.** Only Phase 5 (the paid tier) is still a proposal. Superseded as a reference by `community-decks.md`. |
| `history-focus-plan.md` | **Complete** — all 45 flagged cards, batches F1–F5, shipped 2026-08-06. The rule it produced is in `CLAUDE.md` (a card is about the past it names, not the dig). Card ids in it are the pre-renumbering ones. |
| `geography-background-plan.md` | The World geography backgrounds, written out of the US recognition guide and therefore about American diplomacy rather than about the country. **FINISHED (checked 2026-10-23): both the country half (G1–G20) and the capital half (C1–C39); `node .claude/gw-audit.js` reports 0 on all four rules across 468 cards.** **Run it for the figures rather than quoting any.** The four rules, why it cannot be a find-and-replace, and the batches. |

## Content passes — with work still open

| file | what is left |
|---|---|
| `truefalse-citation-plan.md` | The daily True-or-False pool, at three different sources per statement (Oct 2026). **Closed (2026-10-23): all 216 statements carry three or more sources and `node .claude/check-truefalse.js` is clean.** The four statements no open source could carry (the terracotta well, Columbus and the US mainland, Chang'an's size, the penny from a skyscraper) were removed, not cited falsely; the plan keeps the finding for each. The Giza-builders statement stands, cited. Run the script for the standing rather than quoting one. |
| `book-text-plan.md` | Correcting errors baked into the Library's source texts. **Largely closed (2026-10-23): `node .claude/book-audit.js` reports 0 findings on all 84 files**; batch E56 cleared the Chaucer, Journey and Boethius scan damage. What the shelf still lacks is blocked on edition or licence facts, not on work (see `library-gaps.md`). |
| `atlas-v1-archive.md` | ARCHIVE: the v1 Atlas's documentation as it stood when Phase 5 deleted v1 (render path, eras, timeline, the personal atlas, the map editor). Read only to learn why something was once so; no rule in it applies to shipped code. |
| `atlas-rewrite-plan.md` | Rewriting every place popup to a card's standard, with citations. |
| `atlas-borders-audit.md` | Every state, people and war on the Atlas: sources for dated, changing borders, ranked easy → impossible, and the batches. |
| `atlas-borders-cliopatria.md` | Research note behind the borders audit: every entity matched against Cliopatria and historical-basemaps, row by row. |
| `atlas-borders-states-wars.md` | Research note behind the borders audit: the source catalogue (OHM, AWMC, Royce, Shepherd…) and the states and wars ratings. |
| `atlas-borders-cultures.md` | Research note behind the borders audit: dated-site and polygon sources for every people and culture. |
| `atlas-v2-design.md` | Atlas v2: the ground-up redesign (goal scenarios, WebGL2 topology engine, time model, taxonomy, the owner's answers) and the phased build plan with an as-built note per phase — Phase 1 (the present-day earth, `#map2`) complete 2026-10-09, Phase 2 (time) 2026-10-10, Phase 3a (the places registry and the migration) 2026-10-11; the frame gate's rules live in §7. |
| `atlas-v2-build.md` | Atlas v2: how to run the build pipeline (`.claude/atlas-build/`) in order, where its caches live, how to add a source, how the credits page and the `file://` twins are generated, every checker and every CI job, what to do when the OSM pin goes stale. |
| `atlas-places-report.md` | Atlas v2: GENERATED by `.claude/migrate-places.js` (Phase 3a) — every card's `locator`, `war` and `map` resolved into the `places` field: counts per collection, the unresolved toponyms, the ambiguous matches (listed, none chosen), the war sides and map keys that resolve to nothing, the glossary places; never edit by hand. |
| `atlas-v2-coverage.md` | Atlas v2: GENERATED by `build-history.js --install` — what the historical layer covers century by century (the polities alive, the share of land outside Antarctica they cover, the contested and nested shares) and where it is thin; never edit by hand. |
| `atlas-v2-polity-qids.md` | Atlas v2: GENERATED by `audit-polity-names.js --qid-table` — the polities whose Wikidata item (and English Wikipedia title) was the wrong thing (Han dynasty → Chauhan), what each was changed to and on what evidence, the ones left unresolved, and the ones kept in doubt; never edit by hand. |
| `atlas-v2-border-audit.md` | Atlas v2: the border audit of 2026-10-16 — why the Roman Kingdom's earliest borders miss Rome (Cliopatria's polygon, then the D1 snap), every card-linked polity's seat against its faces at every step with the cause of each failure (source / clip / snap / other), the ring-scale cap on the snaps, the source faults awaiting the owner's decision, the `seats` rule of `check-history.js`, and (§7) the Roman Kingdom's geometry correction of 2026-10-18 (`geometry-fixes.json`, the one adaptation of Cliopatria's data) with the text of the upstream issue. READ BEFORE REBUILDING `history.bin`, TOUCHING A SNAP TOLERANCE OR ADDING A GEOMETRY FIX. |
| `atlas-year-audits/<year>.md` | Atlas: one audit per year of the page as it looks that year (borders, places out of time, uncovered land, water, labels), with the findings table, the owner's decisions and what is systemic. **📖 READ `atlas-year-audits/100.md` "What is systemic" BEFORE AUDITING ANOTHER YEAR.** First: 100 CE (2026-12-05). |
| `atlas-v2-historical-coastlines.md` | Atlas v2 (2026-10-18): the dated land-change layer as built — the Zuiderzee polders as water until the year each fell dry, the lake-island winding fault it was found behind, every row's sourced date and CBS geometry with its honest accuracy — and the research on historical coastlines across the whole range: every candidate source with its licence quoted (GEBCO, ETOPO, Spratt & Lisiecki, Lambeck, ICE-6G_C, PaleoDEM, the Deltares maps, Global Surface Water), accuracy per era, the byte and build cost, the recommendation and what will not be drawn. READ BEFORE TOUCHING THE LAYER OR PROPOSING ANY COAST BY YEAR. |
| `atlas-v2-admin1-layer.md` | Atlas v2: the design (2026-10-30; built for India 2026-11-14/15: the file, the card windows, the Atlas page and the registry) for more countries' states and provinces as a lazy `admin1.bin` in `history.bin`'s format, conflated onto the committed core — shaded in card windows and drawn on the Personal Atlas without rebuilding `topology.bin`; India first; the measured trial of admin-1 for every country. |
| `atlas-v2-border-packs.md` | Atlas v2: border packs (2026-11-20) — a state's borders for a card window as a small lazy file built by `build-history.js --pack`, never a `history.bin` rebuild; the recipe (`add-border.js`), the engine path, what packs are not part of, and why history.bin's rebuild looked non-reproducible |
| `atlas-relief-fine-plan.md` | Atlas: the plan (2026-12-05, not started) for a third relief level — a 7.5″ hillshade from Copernicus GLO-90 below the 15″ detail tiles — every step, the budgets, the licence duties; the trial it rests on is in `.claude/atlas-build/trial-relief-fine/` |
| `atlas-land-cover-options.md` | Atlas: options (2026-12-05, exploration only) for a land-cover look (vegetation, snow, deserts) — the sources, the anachronism problem on a history atlas, colour against the Spotlight states, sizes and file counts, the renderer path; recommends biomes |
| `deploy.md` | What Cloudflare Pages publishes (2026-12-05): `.cloudflare/build.sh` copies the site into `dist/` without `.claude/`, `docs/` and the root Markdown, so they stop being public and stop counting against the 20,000-file limit; the owner's one-time Pages setting |
| `atlas-v2-card-windows.md` | Atlas v2 Phase 4: the inventory of every map drawn inside a card or a game (map cards, locator windows, war windows, editor previews, the glossary pin, Find-it), what each draws, which suites guard it and which v2 primitive replaces it; `startCardGlobe`'s contract; what has no engine primitive. |
| `atlas-v2-phase5-plan.md` | Atlas v2 Phase 5, the swap: the inventory written before any deletion (what `#map` loses and what replaces it, every retired file with its size and who still read it, the dependencies the grep found — Find it's pool, `mapAlt`, the countries meter, the build inputs — the reader-data audit, the order of commits, the `file://` twin arithmetic, the test mapping, the as-built totals) |
| `glossary-atlas-windows.md` | Glossary Atlas windows (2026-10-23, built the same day): the buttonless, pannable map in a glossary popup for a term that IS a location (never an event, a person or a thing), a state or a people shaded at the year of its greatest extent, never writing the Personal Atlas — §0 as built, then the analysis: the 1,814 location terms sorted by how easily each one's place is found (six tiers, every term listed). |
| `glossary-expansion-plan.md` | Three jobs asked for together — audit, expansion, and the terms still to write. |
| `library-gaps.md` | What the 29 shelved books are missing and what can still be added. |
| `refinements-plan.md` | ~60 items from one request, batched. |
| `refinements-2026-08-27.md` | Thirty-five items from one request: what shipped, the four faults the fixes uncovered at scale, the four answers to "suggest a way", and a plan for the nine not built. |
| `mandarin-review.md` | **Nov 2026: "The beginner pass"** — Level 1 put in a teaching order, the other levels by frequency, card ids pinned, and three new decks (pinyin and tones, character parts, first phrases). Before that: the Mandarin collection measured end to end and then repaired: why a downloaded deck never saw a fix, the cards a speech engine misreads, the polyphones teaching one of two readings, the unanswerable reverse cards, the Idioms deck — and, for the three of twelve items that could not be finished, exactly where they stop and why. **Oct 2026: the small known faults are closed** (嗯's reading, 野 and 裤子's traditional fields, the orphaned example blocks); the deck-order hand pass is read through HSK Level 6 and is NOT continued into Levels 7–9 (owner's decision, 2026-10-23). |
| `combined-audit.md` | The one audit that joins all the others (Dec 2026): 100 cards of one collection per thread, every check, the owner's advance approval, how parallel threads share files, and what each history, geography and science collection adds. |
| `greece-refinement-audit.md` | The Sep 2026 refinement of all 1,000 Ancient Greece cards: the settled rules, the 105 batches and their state, and the ledger of what each batch changed, refused and read by eye. **Open.** |
| `greece-full-audit.md` | The Dec 2026 report-only audit of all 1,000 Ancient Greece cards, every difficulty: findings per rule and difficulty, per card in 40 batches of 25, glossary links in the wrong sense, every source URL curled, a 30-card source sample, the decisions it needs and an order for fix threads. **Report only; a snapshot.** |
| `greece-chronology.md` | The dates and spellings the Ancient Greece collection commits to, with the pins `greece-audit.js` checks. |
| `wh-refinement-audit.md` | The Oct 2026 refinement of all 1,000 World History cards: the rules (Greece's, plus deep time), the 100 batches with their baseline finding counts, glossary candidates and the ledger. **Open.** |
| `wh-chronology.md` | The dates and conventions the World History collection commits to, with the pins `wh-audit.js` checks. |
| `rome-refinement-audit.md` | The Oct 2026 refinement of all 1,000 Ancient Rome cards: the rules (Greece's, plus tradition against fact), the 100 batches with their baseline finding counts, pictures to redo, glossary candidates and the ledger. **Open.** |
| `rome-chronology.md` | The dates, conventions (AUC, consular and legendary years) and spellings the Ancient Rome collection commits to, with the pins `rm-audit.js` checks. |
| `china-refinement-audit.md` | The Nov 2026 refinement of all 1,000 China cards: the rules (Greece's, plus legend against history), the Chinese-name and spelling rules, the myth register, the 100 batches with their baseline finding counts, pictures to redo and the ledger. **Open.** |
| `china-chronology.md` | The dates, conventions (traditional and reconstructed dates, the Chronology Project, 841 BCE) and house spellings the China collection commits to, with the pins `cnh-audit.js` checks and the table `check-cnh-spellings.js` reads. |
| `egypt-refinement-audit.md` | The Nov 2026 refinement of all 1,000 Ancient Egypt cards: the rules (Greece's, plus a construct chronology, dynasties as dates and Greek legend against history), Egypt's sources rule, the myth register, the 100 batches with their source and finding counts, pictures to redo and the ledger. **Open.** |
| `egypt-chronology.md` | The dates, conventions (Shaw's conventional chronology, ranges before 664 BCE, radiocarbon, modern labels) and house spellings (Egyptian head words, Greek forms as aliases) the Ancient Egypt collection commits to, with the pins `eg-audit.js` checks. |
| `greece-audit-2026-09.md` | The 500-card Ancient Greece audit: what passed, what was fixed, and what is still open — the Athens deck's register and the coverage gaps. **The Rutter concentration, its loudest finding, is CLEARED**: no `gr-` card cites that course website in more than two of its sources. The translator-first citation sweep (150 `James Legge` and 154 `Édouard Chavannes` openings on 145 cards, plus 71 glossary citations) is **deliberately not being done** (owner's decision, 2026-10-23). |
| `learning-science.md` | What the learning-science literature says works and does not, and twenty proposals for Folio. **Thirteen shipped Sep 2026; seven still proposals.** |
| `i18n-gaps.md` | The translation audit. **Largely moot while `MULTILANG = false`** — read it as the plan to resume, not work in hand. |
| `card-pictures-plan.md` | The cards with no illustration, measured rather than guessed. **Run the commands in it rather than quoting its figures.** The four-tool pipeline and which step is the slow one, what the Commons crawl found, why the review step cannot be skipped — and the finding that came out of it: **116 cards whose answer names no glossary term at all**, 99 of them in one newly merged collection, which is a pairing-rule gap rather than a picture one. |

---

**Adding a file here?** Give it an H1 that says what it is, a "read this before …" line under it, add
a row above, and put an imperative `📖` pointer in `CLAUDE.md` at the bullet it belongs to. Then run
`node .claude/check-docs.js`.
| `timeline-designs.html` | Design exploration (Oct 2026): six candidate timeline sections for a card (the card beside its two neighbours each way), on three real test cards, viewable per device and theme. Open in a browser; not part of the site. |
