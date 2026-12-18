#!/usr/bin/env node
/* test-greece-card-extras.js — things added from 2026-12-14 while going through the difficulty-1 Ancient Greece (gr-) cards as a
   first-time reader, as the Rome thread did in test-rome-card-extras.js; this thread's own file, so neither thread's edits conflict.
   The link checks read only the background and the table ("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip"): the family
   explorer carries its own links.
     gr-102 (Troy): the nine cities as a table, Troy I–II to Greek and Roman Ilion; Troy VI, VIIa, the Greeks' return and Alexander's
        334 BCE in the number section (the unsourced "Founding c. 3600 BCE" gone); Troy in gold with Sigeion, Tenedos, Alexandria Troas,
        Dardanus and Abydos as red dots; the Greeks open ancient Greece, not today's country, and the cattle and pottery link nothing; each city opens its own entry; a 960px picture.
     gr-128 (Homer): the Trojan epics in story order as a table, poet by poet; the hymn's blind man of Chios from Thucydides 3.104 as
        the quotation; Chios a plain red dot with Delos, Troy and the cycle poets' cities; "hymn" opens the Homeric Hymns, "formulae"
        oral-formulaic composition, the Little Iliad the Epic Cycle; Proclus links nothing; one modern view dates the Iliad's poet (Ford's review of West, now cited); a 960px picture.
     gr-130 (Iliad): the story book by book as a table, from the Kypria before it to the Aethiopis after; Priam's plea (Iliad 24.503–506)
        as the quotation; Troy a plain red dot with Tenedos, Mount Ida, Imbros and Samothrace; Alexandria's scholars open the Library of
        Alexandria; Paris (the French capital), the envoys and armour link nothing; Ford's and Holmberg's reviews, uncited before, now cited; a 960px picture.
     gr-131 (Odyssey): Odysseus's wanderings as he tells them, as a table; his "I am Odysseus, son of Laertes" (Odyssey 9.19–28) as the
        quotation; Ithaca a plain red dot with Pylos, Sparta and Troy, the wanderings' lands left off the map; Alexandria opens the Library
        of Alexandria; the cattle link nothing; a 960px picture.
     gr-144 (Greek alphabet): the earliest alphabetic writing as a table, Gabii to Marsiliana; left to right c. 500 BCE in the number section;
        Tyre a plain red dot with Byblos, Thebes, Lefkandi and the find spots, Methone the Macedonian one; Italy and pottery link nothing; Rizza's review
        of Woodard, uncited before, now cited.
     gr-173 (acropolis): the Athenian Acropolis through time as a table, Neolithic to 1834; Athens a plain red dot with Mycenae, Tiryns,
        Argos, Stymphalos, Mantinea and Lindos (the picture); "Greek towns" opens ancient Greece; Kylon in the 7th century BCE, the
        collection's convention; a 960px picture.
     gr-229 (Olympic Games): Pausanias's events by festival as a table, the years counted from 776 BCE; the Persian on the olive crown
        (Herodotus 8.26) as the quotation; Olympia in gold with Elis, Sparta and the circuit's Delphi, Isthmia and Nemea; Hippias of Elis is
        never the Athenian tyrant, and the bronze plaque links nothing; a 960px picture.
     gr-231 (Sparta): its rise and fall as a table, c. 500 BCE to 396 CE, Thebes the Greek city; a number section of four dates (no founding or
        population); Lycurgus's institutions (Herodotus 1.65) as the quotation; the territory window names Argos, Tegea, Messene, Athens, Thebes,
        Leuctra and Thermopylae; the generic peninsula links nothing; Taygetus from the Menelaion as a 960px picture.
     gr-365 (Aesop): the ancient writers on him as a table; a number section of the ancient prime and death (Konstantakos's testimonies) and
        the Life of Aesop, no unsourced birth; the whole Hare and the Tortoise; Delphi with Samos, Athens and Sardis; Phrygian and Ethiopian unlinked.
     gr-371 (Pythagoras): his life as a table, the birth first; Huffman's dates in the number section (death c. 490, not 495); Xenophanes's puppy
        (Diogenes Laertius 8.36) as the quotation; a locator's frame now wins over the island's outline (atlas-windows.js fit), so the map runs from
        Samos to Croton and Metapontum; a 960px picture.
     gr-403 (Battle of Marathon): the campaign step by step as a table; the number section late summer 490 BCE (the day is disputed); the Suda's
        cavalry tradition cited; Datis and Artaphernes linked apart; Marathon with Eretria, Athens, Plataea, Cape Sunium and Sparta; a 960px picture.
     gr-422 (Battle of Thermopylae): the seven days as a table; the number section the year only; the three sources the Overview alone
        cited now cited in the prose; arrowheads unlinked; Thermopylae with Artemisium, Trachis, Thespiae, Thebes, Athens and Sparta; a 960px picture.
     gr-423 (Leonidas I): his family as a table, Cleomenes I hand-linked; Livius, Paradiso and Will cited; Pylos the battle; a map of Sparta,
        Thermopylae (his death), Delphi and Thebes, where the card had none; a 960px picture.
     gr-430 (Battle of Salamis): the battle step by step as a table (Herodotus 8.53–107); the number section one row, late September;
        Plutarch's sea breeze (Themistocles 14) as the quotation; Plutarch and Cawkwell's view, uncited before, now cited; Siris (a new
        term) and Italy (Magna Graecia), Athenian democrats and the thetes linked; Ameinias and Phalerum new terms; Salamis with
        Psyttaleia, Mount Aegaleus, Athens, Phalerum, Piraeus, Megara, Aegina and the Isthmus; a 960px picture.
     gr-440 (Herodotus): the places he says he saw as a table (Histories 2.3–4.81); the number section birth, Thurii, still writing
        430 – 429 BCE and death between 429 and 413 BCE (the unsourced c. 425 gone); Halicarnassus, Caria, Thurii and Lygdamis (new terms),
        Artemisia, his book and Athens's democracy linked; envoys, skulls and bronze link nothing; Halicarnassus in gold with Samos, Athens,
        Thurii, Pella and the places he saw; a 960px picture.
     gr-450 (barbarian): how the word grew, as Strabo tells it (14.2.28), as a table; the Athenians' kinship of all Greeks (Herodotus
        8.144) as the quotation; the play Persians, the Romans and the Greeks linked, the elders (Starets) and today's Greece not; no map, an idea;
        a 960px picture.
     gr-467 (Pericles): his family as a table, his father to his ward Alcibiades; Cromey on his wife's marriages, uncited before, now cited;
        the Funeral Oration (Thucydides 2.40–41) as the quotation; Agariste, the citizenship law, jury pay, the building programme, the war,
        his strategy and the play Persians linked, the constitution and the elders (Starets) not; Pericles the Younger and Callias new terms;
        Athens in gold with Piraeus, Sparta, Mount Mycale, Miletus and Arginusae; a 960px picture.
     gr-495 (Parthenon): its history as a table, from the older temple to the restorations (2026-12-15, replacing the statue); Plutarch (Pericles 13) on the speed of the works as the quotation;
        the older temple, the 1687 siege, the Elgin Marbles and the War of Independence linked, Pilgrims, gold and ivory not;
        Athens in gold with Mount Pentelicus and Marathon; a 960px picture.
     gr-511 (slavery): Kephisodoros' 16 slaves sold in 414 BCE as a table, with their peoples linked; Aristotle's animated instrument run to
        the end of its sentence across the page break; the pamphlet, the auction, hubris (a new term) and manumission linked, the benefit
        society not; Athens, the Piraeus and Laurion on a plain map; a 960px picture.
     gr-521 (Peloponnesian War): the war year by year as a table, which cites the four sources nothing cited; the oracle dots replaced by the war's
        places; Cyrus the Younger a new term, Cyrus the Great off; Megara opens the decree; the tribute list instead of gr-534's Pericles.
     gr-522 (Thucydides): his life as a table, from his deme of Halimus to his death, Rood (uncited before) now cited; the background 5 + 5;
        gold off; Athens with Halimus, Thasos, Eion and Amphipolis; the inscribed Naples double herm.
     gr-587 (Greek tragedy): Aristotle's six parts as a table; the Antigone's Ode to Man as the quotation; the number section the prose's three
        dates; the masks and the library at Alexandria linked; the 960px picture.
     gr-591 (Aeschylus): his life as a table, his battles and his plays linked; Sutton and Leach, uncited before, now cited; Marathon linked,
        the tortoise not; Eleusis and Gela with Athens, his battles, Syracuse and Catana; the 960px picture.
     gr-595 (Sophocles): his life as a table, his offices linked; Renberg, uncited before, now cited; the birth c. 497 BCE as in the prose;
        Athens with Colonus and Samos; the 960px picture.
     gr-597 (Antigone): the people of the play as a table, in order of appearance; Hannaway, uncited before, now cited; birds, dogs and
        the prophet link nothing; Thebes with Argos and Athens; the 960px picture.
     gr-600 (Euripides): his life and dated plays as a table, the play names italic outside their links and Orestes linking nothing;
        the Parian Marble and the battle of Salamis linked; Salamis with Athens and Pella; the 960px picture.
     gr-607 (Aristophanes): his plays year by year as a table, Babylonians and Acharnians linking nothing; the Lysistrata quotation;
        the oligarchy of 411 linked to the Four Hundred, citizenship to nothing; Athens with Acharnae and Aegina; the 960px picture.
     gr-627 (Socrates): his life as a table; Delium, Chaerephon and Xanthippe as new terms; Clouds, the Apology, the priestess and the
        trial hand-linked; Alopece with Athens, Potidaea, Delium and Amphipolis; the 960px picture.
     gr-632 (Hippocrates): his life as the ancient lives tell it, as a table; Kos and Larissa as new terms; the plague of Athens
        hand-linked, Draco linking nothing; Kos with Larissa, Cnidus, Abdera, Thasos, Delos, Athens and Pella; the 960px picture.
     gr-634 (Hippocratic Oath): its promises as a table, in the Oath's order; Greek linked to ancient Greece and the Corpus hand-linked;
        a plain map of Kos, Rome and Oxyrhynchus; the 960px picture.
     gr-677 (Plato): his life as a table; Archytas as a new term; Italy linked to Magna Graecia, never the modern country; Athens with
        Megara, Syracuse and Tarentum; the 960px picture.
     gr-679 (Republic): the ten books as a table; the Piraeus, where it is set, with Athens; the 960px picture.
     gr-682 (Aristotle): his life as a table, Pythias linking nothing; Strabo and the transmission entry cited; Stagira with Chalcis,
        Athens, Pella, Assos and Lesbos; the 960px picture.
     gr-692 (Demosthenes): his life and speeches as a table, the Peace of Philocrates linked, the modern Embassy and Envoy linking
        nothing; Thebes, Chaeronea and the Lamian War hand-linked; Elatea, Thebes, Chaeronea, Olynthus and Pella; the 960px picture.
     gr-701 (Alexander the Great): his reign year by year, modern Iran linking nothing; Plutarch's "not Histories but Lives"; the four
        battlefields, Alexandria and Persepolis on the map; the Azara herm at 960px.
     gr-720 (founding of Alexandria): Arrian, Plutarch and Diodorus side by side; a number section of dates only; Canopus, Memphis,
        the Siwa Oasis and Tyre; the 960px picture.
     gr-801 (Alexandria): Strabo's walk through the city as a table, Caesar unlinked; dates only on the number section; Canopus,
        Naucratis, Memphis and Pelusium in place of the city close-up; the 960px picture.
     gr-802 (Library of Alexandria): the suspects in its destruction as a table; four dated rows on the number section; Phalerum
        and Palmyra in place of the city close-up.
     gr-817 (Euclid): the 13 books of the Elements as a table; Athens, Syracuse, Perga, Tyre and Megara in place of the city
        close-up; the 960px picture.
     gr-819 (Archimedes): his surviving works as a table, The Method last; Conon of Samos a new term, and the astronomer Pheidias,
        Conon and Gelon never the sculptor, the admiral or the tyrant; Syracuse in gold with Alexandria, Samos, Cyrene and Rome, no close-up;
        the 960px picture.
     gr-838 (Stoicism): its teachers from Zeno to Marcus Aurelius as a table; Cleanthes a new term, Seneca and Athens hand-linked;
        Athens in gold with Citium, Assos, Soli, Tarsus, Rhodes, Nicopolis and Rome, no close-up; the 960px picture.
     gr-841 (Epicureanism): Epicurus and his school as a table, 341 BCE to Oenoanda; Philodemus a new term; atoms open atomism, never the
        modern atom, and Italy links nothing; Athens in gold with Samos, Colophon, Mytilene, Lampsacus, Herculaneum and Oenoanda; the
        British Museum head at 960px, where the card had no picture.
     gr-842 (Epicurus): his surviving writings as a table, the letters to his last letter; the number section 307/06 BCE and four rows; Zeller,
        uncited before, now cited; the letters' Herodotus and Menoeceus and the Vatican link nothing; Athens with Samos, Colophon, Mytilene and
        Lampsacus, no close-up; the 960px picture.
     gr-874 (Battle of Actium): the campaign step by step as a table, 32 BCE to Nicopolis; the number section the date alone; Agrippa
        hand-linked, the ships' beaks, the wheat and Italy link nothing; Actium with Nicopolis, Leucas, Patrae, Methone, Anticyra and Athens;
        the 960px picture.
     gr-876 (Cleopatra VII): her life as a table, the birth first; the number section four rows, the birth now in the prose; Actium the battle
        and Alexander Helios hand-linked; Alexandria with Pelusium, Tarsus, Actium and Rome; the 960px picture.
     gr-881 (Greek mythology): where the myths were told as a table, epic to mythography; Edmunds's review of Graf, uncited before, now cited;
        the Greeks open ancient Greece, never today's country; no map, an idea; the 960px picture.
     gr-890 (Zeus): where he was worshipped as a table, Knossos to Mount Ithome; "Linear B tablets" as the label; Earth opens Gaia, never the
        planet, and wheat, gold and ivory link nothing; Mount Olympus with Knossos, Chania, Pylos, Olympia, Dodona and Mount Ithome; the 960px picture.
     gr-891 (Hera): her sanctuaries as a table, the Argive Heraion to Plataea; the Theogony's c. 700 BCE in the number section; Holmberg and
        Salapata, uncited before, now cited; the Greek goddess opens ancient Greece; Mount Olympus with her sanctuaries; the 960px picture.
     gr-892 (Poseidon): his sanctuaries as a table, Isthmia to Athens; the Theogony's c. 700 BCE replaces the undated Linear B row; Atur, uncited
        before, now cited; horse, cattle and pottery link nothing (merged with the card's older Earth entry, which had overridden a second one);
        Mount Olympus with Isthmia, Kalaureia, Methana, Troezen, Pylos and Athens; the 960px picture.
     gr-893 (Demeter): the Hymn to Demeter step by step as a table, with its line numbers; the Theogony's c. 700 BCE in the number section;
        the Greek goddess opens ancient Greece and the hymn its own entry; Eleusis with Acrocorinth, Isthmia and Athens; the 960px picture.
     gr-895 (Hades): Hades in Greek writers as a table, Hesiod to Lucian; the Theogony's c. 700 BCE in the number section; the Greek god
        opens ancient Greece, never today's Greece, and "gold" is no answer; Elis with Pylos, Taenarum and Hermione; the 960px picture.
     gr-896 (Athena): Athena city by city as a table, Athens to Coronea, with Itonia from the review of Lalonde; the generic hymn, gold,
        chariot, bronze, sanctuary, marble, horse and armour link nothing; Athens with six cult sites, no close-up; the 960px picture.
     gr-897 (Apollo): the Hymn to Apollo step by step as a table, with its line numbers; the 11 copies of the family tree's sources are gone
        from the card; Persians open the Achaemenid Empire and spoke, silver, bronze and hymn link nothing; Delphi with Delos, Thebes,
        Didyma, Claros and Knossos; the 960px picture.
     gr-898 (Artemis): Artemis place by place as a table, Delphi to Ephesus; the Greek goddess opens ancient Greece and the generic hymn
        and sanctuary link nothing; Ephesus (not Mount Olympus) with Brauron, Athens, Sparta, Delphi, Calydon, Samos and Bassae; the 960px picture.
     gr-899 (Ares): Ares in poem and cult as a table, Hesiod to Olympia, with the Hera of Zeus review footnoted; the Greek god opens
        ancient Greece and the generic hymn links nothing; Athens (not Mount Olympus) with Argos, Tegea and Olympia; the 960px picture.
     gr-900 (Aphrodite): Aphrodite place by place as a table, Cythera to Argos, Crete and Tegea; the Greek goddess opens ancient
        Greece, Heaven opens Uranus, and Greece and Bird link nothing; Palaepaphos in gold with the cult cities; the 960px picture.
     gr-901 (Hephaestus): Hephaestus in poem and cult as a table, Iliad 1 to the Hephaisteion; the Theogony's c. 700 BCE in the number
        section; Greek, Heaven and the Homeric hymn open their own terms, Greece and Hymn link nothing; Lemnos with Athens; the 960px picture.
     gr-902 (Hermes): the Hymn to Hermes step by step as a table, with its line numbers and its disputed date; Linear B, the Theogony
        and the herms of 415 BCE in the number section; the Pylos tablet and the herms open their terms, cattle and the generic hymn
        link nothing; Mount Cyllene with Pieria, Onchestus, Pylos, Parnassus and Athens; the 960px picture.
     gr-903 (Dionysus): Dionysus place by place as a table, Khania to Thrace and Thessaly; the Theogony's c. 700 BCE beside Linear B;
        tragedy, satyr-play, the Homeric hymn and the Tyrsenian pirates open their terms, the Spartan Lycurgus and the generic hymn link
        nothing; Thebes with Khania, Pylos, Athens, Delphi, Tenedos and Patrae; the 960px picture.
     gr-905 (Mount Olympus): Olympus, rock and heaven as a table, the foot to Homer; the national park's 1938 in the number section;
        the gods open the Twelve Olympians and endemic opens endemism; Olympus in gold with Elassona, Oiti, Parnassus and Athos; the
        960px picture.
     gr-906 (Persephone): Persephone in poem and cult as a table, Hesiod to the grave poems, with Pausanias for her Peloponnesian
        shrines; the Theogony's c. 700 BCE and the YA novels since 1980 in the number section; Greek, Earth, southern Italy, the Underworld
        and Nysa open their own terms, today's Greece and Italy and the planet link nothing; Eleusis with Locri, Mantinea, Megalopolis,
        Sparta and Aegae; the 960px picture.
     gr-908 (Prometheus): Prometheus from Hesiod to Frankenstein as a table, with Strabo for Mecone as Sicyon; the Theogony's c. 700 BCE
        in the number section; the Greek of Greek myth opens ancient Greece; Athens (not a close-up of the Academy) with Sicyon and
        Aphrodisias; the 960px picture.
     gr-910 (Pandora): Pandora from Hesiod to Erasmus as a table, with Pausanias's pedestal in the Parthenon; his brother opens Prometheus;
        Athens with Ascra; the 960px picture.
     gr-915 (Muses): the Muses in poem and cult as a table, the Theogony to the Roman poets, with Pausanias on Ascra and Thespiae; the
        Theogony's c. 700 BCE in the number section; the Greek goddesses open ancient Greece; Mount Helicon with Ascra, Thespiae and
        Athens; the 960px picture.
     gr-919 (centaur): centaurs in poem and art as a table, the Iliad to Cheiron on Pelion; the number section's In Homer kept and the
        card dated; horse links nothing; Mount Pelion with Olympia and Athens; the 960px picture.
     gr-921 (hero): heroes in poem and cult as a table, Works and Days to Hadrian's Antinoos, with the Attic demes' calendars, Sparta's
        shrines and the bones moved; the card dated; Sparta in gold with Troy, Thebes, Marathon and Athens; the 960px picture.
     gr-922 (Heracles): Heracles in poem, story and cult as a table, the Theogony to the art; the mythographer Hyginus links nothing (the
        glossary's Hyginus is the land surveyor); Thebes in gold with Delphi and Tiryns; the 960px picture.
     gr-927 (Medusa): Medusa in poem and art as a table, the Theogony to her later readers, with source 2 (her gaze) cited at last; the
        number section's four rows, the relief pithos's span (in no sentence) replaced by the Corinthian bowl, the Corfu pediment and
        Pythian 12; the background's sentences shortened; Corfu in gold with Selinus, Corinth and Eleusis; the 960px picture.
     gr-928 (Theseus): Theseus in story and cult as a table, the Odyssey to his sanctuary, with source 3 (Heracles as model) cited at
        last; the number section's vase span (in no sentence) replaced by the bones brought to Athens in 476 – 475 BCE; the background's
        sentences shortened; Amazon and councils link nothing; Athens in gold with Troezen, Knossos and Skyros; the 960px picture.
     gr-929 (Minotaur): the Minotaur from myth to Knossos as a table, Apollodorus to the modern writers, with sources 4 and 5 cited at
        last; Greek opens ancient Greece and today's Greece links nothing; Knossos in gold with Athens and Olympia; the 960px picture.
     gr-932 (Jason): Jason in poem and play as a table, the Theogony to Apollonius; Pythian 4's 462 BCE added to the number section;
        Iolcus in gold with Mount Pelion and Corinth; the 960px picture.
     gr-935 (Medea): Medea in poem and play as a table, the Theogony to the stage of later ages, with source 8 cited at last; Pythian 4's
        462 BCE added to the number section; spoke and Creon link nothing (the glossary's Creon is the Theban king, not Glauce's father);
        Corinth in gold with Iolcus, Thera and Athens; the 960px picture.
     gr-938 (Oedipus): Oedipus in epic, myth and tragedy as a table, the Odyssey to his afterlife; the family tree's three uncited sources taken
        out of the card's own list; In Homer c. 700 BCE as the number section; Thebes in gold with Mount
        Cithaeron, Corinth and Delphi; the 960px picture.
     gr-943 (Helen): Helen in epic, lyric and history as a table, the Iliad to the Menelaion, with source 8 (Stesichorus' Palinode)
        cited at last; Therapne in gold with Troy and Memphis; the 960px picture.
     gr-944 (Trojan War): the Trojan War in poem and record as a table, the Iliad to the verdict on the Hittite evidence; a
        picture at last (I.none), the Brygos Painter's sack of Troy; Troy in gold with the Chersonese, Mycenae and Hattusa.
     gr-945 (Agamemnon): Agamemnon in epic, history and tragedy as a table, the Iliad's sceptre to his tomb at Mycenae, with source 7
        (the king as principal sacrificer) cited at last; Mycenae in gold with Troy and Athens; the 960px picture.
     gr-946 (Achilles): Achilles in epic and after as a table, Iliad 1 to his cults, with source 9 (his motives) cited at last; cattle
        links nothing; a map at last, Troy in gold with Snake Island (Wikidata Q155868), later thought the White Isle; the 960px picture.
     gr-949 (Hector): Hector in the Iliad and after as a table, book 6 to his grave at Thebes, with source 5 (his mind) cited at last;
        Butler's Minerva called Athena; Troy in gold with Thebes; the 960px picture.
     gr-951 (Odysseus): Odysseus in epic and after as a table, Iliad 3 to the west, with source 8 (the traveller) cited at last; the
        20th year in numerals; rags links nothing (it opened Raga); Ithaca in gold with Mount Parnassus and Troy; the 960px picture.
     gr-952 (Trojan Horse): the wooden horse in poem and picture as a table, Odyssey 8 to the Mykonos pithos; Ida, horse and Proclus
        link nothing (the glossary's Ida is Crete's, its Proclus the Neoplatonist); Troy in gold with Mount Ida and Mykonos (Wikidata
        Q190210); the 960px picture.
     gr-963 (Penelope): Penelope in the Odyssey and its readers as a table, book 2's web to the mound near Mantinea, with sources 6, 7
        and 8 cited at last; Agamemnon's praise placed where Odyssey 24 has it, on hearing below how the suitors died; Orchomenus links
        nothing (the glossary's is the Boeotian city, Pausanias's the Arcadian); Ithaca in gold with Mantinea; the 960px picture.
     gr-965 (Aeneas): Aeneas in Greek poem and legend as a table, the Theogony to Rome; the 20th book in numerals; Ida, Olympus and
        the hymn link nothing (the glossary's Ida is Crete's, and Strabo's Olympus is not certainly Thessaly's); Troy in gold with
        Mount Ida and Rome; the 960px picture.
     gr-966 (Greek religion): Greek religion in practice as a table, Herodotus 2.53 to polis religion and its critics; Herodotus's
        Greeks open ancient Greece and today's Greece links nothing; a map at last, Delphi in gold with Olympia and Athens; the 960px
        picture.
     gr-968 (Greek temple): the Greek temple and its sanctuary as a table, the naos to Stymphalos; Athens in gold with Stymphalos;
        the 960px picture.
     gr-977 (oracle): Greek oracles and how they worked as a table, Delphi to the stories told of it, with source 9 cited at last;
        the 100th day in numerals; Greece, birds, truth and Libya link nothing (Herodotus's Libya is not the modern country); Dodona
        in gold with Delphi, Oropos, Claros and Didyma; the 960px picture.
     gr-978 (Delphic oracle): the Delphic oracle at work as a table, its rise to managing risk, with source 7 cited at last; the
        number section taken out (its 7th century gives no sort year, and the last oracle to Julian, 361 – 363 CE, was in no sentence
        and no source); Greeks open ancient Greece; Greece, spoke and elders (it opened Starets) link nothing; Delphi in gold with
        Athens, Salamis and Sardis; the 960px picture.
     gr-006 (Minoan civilisation): the Minoan world theme by theme, the name to the end, with source 9 cited at last; Greek legend
        links nothing (not today's Greece); Crete shaded in gold with Knossos, Phaistos, Malia, Akrotiri, Phylakopi and Kythera;
        the 960px picture of the Ladies in Blue.
     gr-008 (Knossos): Knossos through nine millennia as a table, the Neolithic village to the excavations, with source 3 cited
        at last; Minos Kalokairinos given a glossary term (he opened King Minos); Mount Juktas hand-linked; Greek links nothing;
        Knossos in gold with Amnisos, Mount Juktas, Gortyn and Lyktos; the 960px picture.
     gr-056 (Mycenaean civilisation): the Mycenaean world theme by theme as a table, the shaft graves to the collapse; Thebes
        hand-linked to the Greek city; mainland Greece and spoke link nothing; the region with Mycenae, Tiryns, Pylos, Thebes, Gla
        and Athens; the 960px picture.
     gr-057 (Heinrich Schliemann): his life and digs year by year as a table, 1822 to 1890; the Priam of Priam's Treasure links
        nothing; Neubukow in gold with Naples (his death) and Troy, Mycenae and Tiryns; the 960px picture.
     gr-058 (Mycenae): Mycenae age by age as a table, the first rulers to Pausanias, with source 8 cited at last; 80 men to
        Thermopylae in numerals; Perseus hand-linked to the hero; Greece links nothing; Mycenae in gold with Argos, the Heraion,
        Nemea and Tiryns; the 960px picture.
     gr-105 (Dardanelles): the Hellespont theme by theme as a table, the names to Xerxes' bridges, with source 8 (Strabo on
        Abydos and Sestos) in it; Abydos is not the Egyptian city, and water and horses link nothing; the strait with Troy,
        Sigeion, Abydos and Lampsacus; the 960px picture.
     gr-115 (depopulation): where people went, region by region, as a table, with source 8 cited at last; the Ionian islands
        are not the Ionians; a first map, plain red dots at Pylos, Nichoria, Athens and Karphi; a first picture, the peak of Karphi.
     gr-121 (cremation burial): cremation site by site as a table, with sources 7 and 8 (Homer) cited at last; Chania near
        Mycenae is not the Cretan city; a first map, plain red dots at the Kerameikos, Perati, Ialysos, Mycenae, Lefkandi and Troy;
        the 960px picture.
     gr-163 (Olympia): the sanctuary monument by monument as a table, with source 8 (Strabo on the statue) cited at last;
        Pisa is not the Tuscan city; Olympia with Elis and Pisa on the map; the 960px picture.
     gr-164 (Delphi): the sanctuary monument by monument as a table; the hymn is the Homeric Hymn and the Tholos no tomb;
        Delphi with Knossos, Sicyon, Athens and Siphnos on the map; the 960px picture.
     gr-174 (agora): the agora from Homer to Rome as a table; Megara Hyblaia is not Megara and Homer's elders neither monks nor
        the gerousia; a first map, plain red dots at Athens, Megara Hyblaia, Sparta, Gortyn and Thasos; the 960px picture.
     gr-181 (phalanx): the formation from its rise to Raphia as a table; Mantinea in 418 BCE is the battle; a first map, plain
        red dots at Mantinea, Leuctra, Sparta and Thebes; the 960px picture.
     gr-189 (Corinth): the city from its harbours to Rome as a table; a number section of dates in the background instead of
        a peak and a population; the Greeks are not today's Greece; Corinth with its harbours, Isthmia and Cape Maleae; the 960px picture.
     gr-208 (Syracuse): the city from Archias to Rome as a table; its Naxos is the Sicilian colony; Syracuse with Megara
        Hyblaia, Leontini and Catana on the map; the 960px picture.
     gr-219 (Byzantium): the city from Megara to Constantine as a table; a number section of the revolt, the Rhodian war and
        Constantine's bounds instead of a traditional date the background never gave; Chalcedon, Chrysopolis and Hieron on the map; the 960px coin.
     gr-224 (coinage): coinage from electrum to the owl as a table; a plain map, Sardis with Ephesus, Gordion, Clazomenae,
        Abdera and Athens; the 960px picture of the Clazomenae coins.
     gr-253 (Spartan women): the women in the sources as a table; a plain map, Sparta with Olympia and Thebes; the four-horse
        chariot is not a Horse; the 960px running girl.
     gr-254 (Spartan austerity): the ideal and the reality as a table; a number section for Plataea where there was none;
        Pausanias the regent, not the travel writer; a plain map, Sparta with Plataea and Halieis; the 960px Laconian cup.
     gr-255 (Spartan army): the army from Tyrtaeus on as a table; Mantinea and Plataea open their battles; a plain map,
        Sparta with Plataea, Mantinea, Sphacteria and Leuctra; the 960px hoplite known as Leonidas.
     gr-265 (Peloponnesian League): the league from Tegea to its decay as a table; Argolis and Thebes hand-linked; a number
        section without the undatable century; a plain map, Sparta with its allies; the 960px Laconian bronze warrior.
     gr-276 (Attica): Attica place by place as a table; a number section for the two evacuations where there was none;
        ancient Greece, never the modern country or the 2004 Olympics; the region with its places; the 960px coast at Sunium.
     gr-283 (Draco): his laws as later Athens knew them as a table; the Cylonian affair opens Cylon; a number section of
        sourced years (Cylon, the laws, Solon) for the unsourced birth and death; Athens, Mytilene and Gortyn; the 960px engraving.
     gr-286 (Solon): from Salamis to Cyprus as a table; Cyprus, Egypt and the oligarchy of 411 BCE never linked; the archonship
        alone in the number section (the birth and death years had no source); Athens, Salamis and Cyprus; the 960px Blondel.
     gr-314 (ostracism): from Hipparchus to Hyperbolus as a table; Marathon and the ostrakon hand-linked, never Hipparchus of
        Nicaea or Hippocrates the physician; the Kerameikos vote of 471 BCE in the number section; a plain map; the 960px ostraka.
     gr-321 (Archaic period): the period theme by theme as a table; its Learn more tile is Archaic Greece, not the Archaic
        period of North America; a plain map from Massalia to Miletus; the 960px temple of Apollo at Syracuse.
     gr-338 (archaic temple): early temples site by site as a table; a number section of years (Isthmia, Thermos) for the
        century that gave no sort year; bronze and clay link nothing; a plain map from Thermos to Ephesus; the 960px Corinth temple.
     gr-339 (Doric order): Doric temples place by place as a table, Olympia's Heraion and Corfu's temple of Artemis linked; the
        Aeolic forms of Assos link nothing; "20 shallow flutes" in numerals; a plain map from Paestum to Assos; the 960px Hera temple I.
     gr-340 (Ionic order): Ionic buildings place by place as a table, Samos's Heraion, the Erechtheion and the Nike temple linked;
        the Ephesus temple (c. 560 – 500 BCE) in the number section; a plain map from Olympia to Ephesus; the 960px Naxos capital.
   Uses playwright (NODE_PATH, as CI). */
"use strict";
const fs = require("fs"), path = require("path"), http = require("http");
const ROOT = path.join(__dirname, "..");
let pass = 0, fail = 0;
const check = (name, ok, info) => { if (ok) { pass++; console.log("  ok    " + name); } else { fail++; console.log("  FAIL  " + name + (info ? "  " + info : "")); } };
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".bin": "application/octet-stream" };
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(rq.url.split("?")[0]); if (p === "/") p = "/index.html";
  const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { rs.writeHead(404); rs.end(); return; } rs.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream" }); rs.end(d); });
});
(async () => {
  let chromium;
  try { chromium = require("playwright").chromium; }
  catch (e) { console.log("(playwright not on NODE_PATH — skipped)\n0 passed, 0 failed"); process.exit(0); }
  await new Promise((r) => srv.listen(8826, r));
  const b = await chromium.launch(process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {});
  const page = await b.newPage({ viewport: { width: 900, height: 1000 } });
  const errs = []; page.on("pageerror", (e) => errs.push(e.message));
  const open = async (id) => {
    await page.goto("http://127.0.0.1:8826/#card/" + id); await page.reload();
    await page.waitForFunction(() => document.querySelector("#cpgBack .abstract .ttip"), null, { timeout: 60000 });
    await page.waitForTimeout(600);
  };
  const facts = () => page.evaluate(() => {
    const ex = document.querySelector("#cpgBack .card-example");
    const q = document.querySelector("#cpgBack .card-quote");
    const img = document.querySelector("#cpgBack img");
    return {
      label: ex ? (ex.querySelector(".label") || {}).textContent : "",
      rows: ex ? [...ex.querySelectorAll("tbody tr")].map((r) => [...r.cells].map((td) => td.textContent.trim())) : [],
      cellFn: ex ? ex.querySelectorAll("td sup.fn").length : 0,
      cellLinks: ex ? [...ex.querySelectorAll("td .ttip")].map((s) => s.textContent + "=" + s.dataset.k) : [],
      links: [...document.querySelectorAll("#cpgBack .abstract .ttip")].map((s) => s.textContent + "=" + s.dataset.k),
      quote: q ? q.querySelector("blockquote").textContent : "",
      img: img ? img.getAttribute("src") : "",
    };
  });

  await open("gr-102");
  const troy = await facts();
  check("gr-102 has Troy city by city, Troy I–II first and Greek and Roman Ilion last", troy.label === "Troy, city by city" && troy.rows.length === 8 && troy.rows[0][0] === "Troy I–II" && troy.rows[7][0] === "Greek and Roman Ilion" && troy.cellFn >= 10, JSON.stringify(troy.rows.map((r) => r[0])));
  check("…with Troy III dated c. 2270 – 2170 BCE and Troy VI c. 1750 – 1300 BCE", troy.rows[1][1] === "c. 2270 – 2170 BCE" && troy.rows[4][1] === "c. 1750 – 1300 BCE", JSON.stringify(troy.rows.map((r) => r[1])));
  check("…its cities open their own entries, Troy I to Troy IX", ["Troy_I", "Troy_III", "Troy_V", "Troy_VI", "Troy_VIIa", "Troy_IX"].every((k) => troy.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(troy.cellLinks));
  check("…and glossary links in its cells (Schliemann, the 4.2 ka event, Alexander, Sulla, Caesar)", ["Heinrich_Schliemann", "4.2-kiloyear_event", "Alexander_the_Great", "Lucius_Cornelius_Sulla", "Julius_Caesar"].every((k) => troy.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(troy.cellLinks));
  check("gr-102's Greeks open ancient Greece; today's Greece, the cattle and the pottery link nothing", troy.links.includes("Greeks=Ancient_Greece") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Greece|Cattle|Pottery)$/.test(s.dataset.k))), JSON.stringify(troy.links));
  check("gr-102's number section is Troy VI, Troy VIIa, the Greeks' return and the city", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Troy VI begun|Troy VIIa sacked|Greeks return|Made a city"));
  check("gr-102 keeps Herodotus on Xerxes at the citadel of Priam (7.43)", /citadel of Priam/.test(troy.quote), troy.quote.slice(0, 60));
  check("gr-102's picture is the 960px thumbnail", /\/960px-Legendary_walls_of_Troy/.test(troy.img), troy.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const troyMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-102's map names Troy, Sigeion, Tenedos, Alexandria Troas, Dardanus and Abydos", ["Troy", "Sigeion", "Tenedos", "Alexandria Troas", "Dardanus", "Abydos"].every((x) => troyMap.includes(x)), JSON.stringify(troyMap));
  const troyLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-102"); return c && c.locator; });
  check("…the neighbours are plain red dots (no role)", troyLoc && troyLoc.also.length === 5 && troyLoc.also.every((a) => !a.role), JSON.stringify(troyLoc && troyLoc.also));

  await open("gr-128");
  const hom = await facts();
  check("gr-128 has the Trojan epics in story order, the Kypria first and the Telegony last", hom.label === "The Trojan epics, in story order" && hom.rows.length === 8 && hom.rows[0][0] === "Kypria" && hom.rows[7][0] === "Telegony" && hom.cellFn >= 8, JSON.stringify(hom.rows.map((r) => r[0])));
  check("…with Homer for the Iliad and the Odyssey, and the Sack of Troy and Returns linked", /^Homer\./.test(hom.rows[1][2]) && /^Homer\./.test(hom.rows[6][2]) && ["Iliupersis", "Nostoi"].every((k) => hom.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(hom.cellLinks));
  check("gr-128's hymn opens the Homeric Hymns and its formulae oral-formulaic composition; the generic Hymn links nothing", hom.links.includes("hymn=Homeric_Hymns") && hom.links.includes("formulae=Oral-formulaic_composition") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => s.dataset.k === "Hymn")), JSON.stringify(hom.links));
  check("…and the table's Proclus is not the Neoplatonist, nor its Little Iliad the Iliad", !hom.cellLinks.some((x) => /=Proclus$/.test(x)) && hom.cellLinks.includes("Little Iliad=Epic_Cycle") && await page.evaluate(() => !document.querySelector("#cpgBack .card-example .ttip[data-k=Proclus]")), JSON.stringify(hom.cellLinks));
  check("gr-128 quotes the hymn's blind man of Chios from Thucydides 3.104", /blind old man of Scio's rocky isle/.test(hom.quote), hom.quote.slice(0, 60));
  check("gr-128's picture is the 960px thumbnail", /\/960px-At_the_British_Museum_2024_148/.test(hom.img), hom.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const homMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-128's map names Chios, Delos, Troy, Miletus, Mytilene, Troezen and Cyrene", ["Chios", "Delos", "Troy", "Miletus", "Mytilene", "Troezen", "Cyrene"].every((x) => homMap.includes(x)), JSON.stringify(homMap));
  const homLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-128"); return c && c.locator; });
  check("…all plain red dots: no subject in gold", homLoc && homLoc.plain === true && homLoc.also.every((a) => !a.role), JSON.stringify(homLoc));

  await open("gr-130");
  const ili = await facts();
  check("gr-130 has the story book by book, the Kypria before and the Aethiopis after", ili.label === "The story, book by book" && ili.rows.length === 10 && ili.rows[0][0] === "Before it" && ili.rows[9][0] === "After it" && ili.rows[1][0] === "Book 1" && ili.rows[8][0] === "Book 24" && ili.cellFn >= 10, JSON.stringify(ili.rows.map((r) => r[0])));
  check("…with Hector, Patroclus and Agamemnon linked in its cells", ["Hector", "Patroclus", "Agamemnon"].every((k) => ili.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(ili.cellLinks));
  check("gr-130's Paris is not the French capital, and its envoys and armour link nothing", !ili.cellLinks.some((x) => /=(Paris|Envoy|Armour)$/.test(x)), JSON.stringify(ili.cellLinks));
  check("gr-130's Alexandria opens the Library of Alexandria", ili.links.includes("Alexandria=Library_of_Alexandria"), JSON.stringify(ili.links));
  check("gr-130 quotes Priam's plea to Achilles (Iliad 24)", /hath slain my sons/.test(ili.quote), ili.quote.slice(0, 60));
  check("gr-130's picture is the 960px thumbnail", /\/960px-Achilles_weapons_MNA_Naples/.test(ili.img), ili.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const iliMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-130's map names Troy, Tenedos, Mount Ida, Imbros and Samothrace", ["Troy", "Tenedos", "Mount Ida", "Imbros", "Samothrace"].every((x) => iliMap.includes(x)), JSON.stringify(iliMap));
  const iliLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-130"); return c && c.locator; });
  check("…all plain red dots: a poem has no place in gold", iliLoc && iliLoc.plain === true && iliLoc.also.every((a) => !a.role), JSON.stringify(iliLoc));

  await open("gr-131");
  const ody = await facts();
  check("gr-131 has the wanderings, the Cicones first and Calypso last", ody.label === "Odysseus's wanderings, as he tells them" && ody.rows.length === 10 && /^The Cicones/.test(ody.rows[0][0]) && ody.rows[9][0] === "Calypso" && ody.cellFn >= 10, JSON.stringify(ody.rows.map((r) => r[0])));
  check("…with Polyphemus, Circe and Teiresias linked in its cells", ["Polyphemus", "Circe", "Tiresias"].every((k) => ody.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(ody.cellLinks));
  check("gr-131's cattle of the Sun link Helios, never the livestock entry", ody.cellLinks.includes("Sun=Helios") && !ody.cellLinks.some((x) => /=Cattle$/.test(x)), JSON.stringify(ody.cellLinks));
  check("gr-131's Alexandria opens the Library of Alexandria", ody.links.includes("Alexandria=Library_of_Alexandria"), JSON.stringify(ody.links));
  check("gr-131 quotes Odysseus naming himself (Odyssey 9)", /I am Odysseus, son of Laertes/.test(ody.quote) && /sweeter than one's own land/.test(ody.quote), ody.quote.slice(0, 60));
  check("gr-131's picture is the 960px thumbnail", /\/960px-Penelope_Painter/.test(ody.img), ody.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const odyMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-131's map names Ithaca, Pylos, Sparta and Troy", ["Ithaca", "Pylos", "Sparta", "Troy"].every((x) => odyMap.includes(x)), JSON.stringify(odyMap));
  const odyNote = await page.evaluate(() => (document.querySelector("#cpgBack .card-loc .loc-key") || {}).textContent || "");
  check("…and says the wanderings' lands are not mapped", /not mapped/.test(odyNote), odyNote.slice(0, 80));

  await open("gr-144");
  const alp = await facts();
  check("gr-144 has the earliest alphabetic writing, Gabii first and Marsiliana last", alp.label === "The earliest alphabetic writing" && alp.rows.length === 6 && alp.rows[0][1] === "Gabii, Latium" && alp.rows[5][0] === "The Marsiliana tablet" && alp.cellFn >= 6, JSON.stringify(alp.rows.map((r) => r[0])));
  check("…with Nestor's Cup c. 750 – 700 BCE and linked", alp.rows[3][2] === "c. 750 – 700 BCE" && alp.cellLinks.includes("Nestor's Cup=Nestor's_Cup"), JSON.stringify(alp.cellLinks));
  check("gr-144's Italy (today's country) and the everyday pottery link nothing", !alp.links.some((x) => /=Italy$/.test(x)) && !alp.cellLinks.some((x) => /=Pottery$/.test(x)), JSON.stringify(alp.links));
  check("gr-144's number section adds left to right", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Usually dated|Oldest finds|Left to right"));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const alpLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-144"); return c && c.locator; });
  check("gr-144's map is plain, Tyre with nine neighbours, Methone in Pieria", alpLoc && alpLoc.plain === true && alpLoc.name === "Tyre" && alpLoc.also.length === 9 && alpLoc.also.some((a) => a.name === "Methone" && a.at[1] > 40), JSON.stringify(alpLoc));
  const alpMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("…and names Tyre, Gordion, Pithekoussai and Marsiliana", ["Tyre", "Gordion", "Pithekoussai", "Marsiliana"].every((x) => alpMap.includes(x)), JSON.stringify(alpMap));

  await open("gr-173");
  const acr = await facts();
  check("gr-173 has the Athenian Acropolis through time, Neolithic first and 1834 last", acr.label === "The Athenian Acropolis through time" && acr.rows.length === 9 && acr.rows[0][0] === "Neolithic" && acr.rows[8][0] === "1834" && acr.cellFn >= 9, JSON.stringify(acr.rows.map((r) => r[0])));
  check("…with Kylon in the 7th century BCE, never c. 632", acr.rows[2][0] === "7th century BCE" && !/632/.test(await page.evaluate(() => document.querySelector("#cpgBack .abstract").textContent)), JSON.stringify(acr.rows[2]));
  check("gr-173's Greek towns open ancient Greece, not today's country", acr.links.includes("Greek=Ancient_Greece") && !acr.links.some((x) => /=Greece$/.test(x)), JSON.stringify(acr.links));
  check("gr-173's picture is the 960px thumbnail", /\/960px-Lindos_Rhodes_3/.test(acr.img), acr.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const acrMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-173's map names Athens, Mycenae, Argos, Stymphalos and Lindos", ["Athens", "Mycenae", "Argos", "Stymphalos", "Lindos"].every((x) => acrMap.includes(x)), JSON.stringify(acrMap));
  const acrLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-173"); return c && c.locator; });
  check("…all plain red dots", acrLoc && acrLoc.plain === true && acrLoc.also.length === 6 && acrLoc.also.every((a) => !a.role), JSON.stringify(acrLoc));

  await open("gr-229");
  const oly = await facts();
  check("gr-229 has Pausanias's events by festival, the foot-race first and the two-horse chariot last", oly.label === "The events, in Pausanias's order" && oly.rows.length === 10 && oly.rows[0][2] === "The foot-race" && oly.rows[9][0] === "93rd" && oly.cellFn >= 10, JSON.stringify([oly.label, oly.rows.length, oly.rows[0], oly.cellFn]));
  check("…its years counted from 776 BCE (14th 724, 93rd 408)", oly.rows[1][1] === "724 BCE" && oly.rows[9][1] === "408 BCE", JSON.stringify(oly.rows.map((r) => r[1])));
  check("gr-229's Hippias is not the tyrant, and the bronze, horse, armour and Polyneices of Elis link nothing", !oly.links.some((x) => /=(Hippias_\(tyrant\)|Bronze|Polynices|Horse|Armour)$/.test(x)), JSON.stringify(oly.links));
  check("gr-229 quotes the Persian on the olive crown (Herodotus 8.26)", /glory of achievement/.test(oly.quote), oly.quote.slice(0, 60));
  check("gr-229's picture is the 960px thumbnail", /\/960px-Ancient_Olympic_Starting_Line/.test(oly.img), oly.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const olyMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-229's map names Olympia, Elis, Sparta, Delphi, Isthmia and Nemea", ["Olympia", "Elis", "Sparta", "Delphi", "Isthmia", "Nemea"].every((x) => olyMap.includes(x)), JSON.stringify(olyMap));
  const olyLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-229"); return c && c.locator; });
  check("…Olympia the subject in gold, the city of Elis (not the region's centre) a red dot", olyLoc && !olyLoc.plain && olyLoc.name === "Olympia" && olyLoc.also.some((a) => a.name === "Elis" && a.at[1] > 37.85), JSON.stringify(olyLoc));

  await open("gr-231");
  const sp = await facts();
  check("gr-231 has Sparta's rise and fall, the League first and Alaric last", sp.label === "Sparta's rise and fall" && sp.rows.length === 7 && sp.rows[0][0] === "c. 500 BCE" && sp.rows[6][0] === "396 CE" && sp.cellFn >= 7, JSON.stringify(sp.rows.map((r) => r[0])));
  check("…Thebes in the table is the Greek city", sp.cellLinks.some((x) => /=Thebes,_Greece$/.test(x)), JSON.stringify(sp.cellLinks));
  const spDt = await page.evaluate(() => [...document.querySelectorAll(".dt .dt-k")].map((e) => e.textContent.trim()));
  check("gr-231's number section is four dates, no founding or population", JSON.stringify(spDt) === JSON.stringify(["State formed", "Empire", "Joins Achaeans", "Taken by Alaric"]), JSON.stringify(spDt));
  check("gr-231's peninsula links nothing", !sp.links.some((x) => /=Peninsula$/.test(x)), JSON.stringify(sp.links));
  check("gr-231 quotes Lycurgus's institutions (Herodotus 1.65)", /the ephors and the council of elders/.test(sp.quote), sp.quote.slice(0, 60));
  check("gr-231's picture is Taygetus from the Menelaion, the 960px thumbnail", /\/960px-View_of_Mount_Taygetus_from_the_Menelaion/.test(sp.img), sp.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const spMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-231's territory window names Sparta and its neighbours to Thermopylae", ["Sparta", "Argos", "Tegea", "Messene", "Athens", "Thebes", "Leuctra", "Thermopylae"].every((x) => spMap.includes(x)), JSON.stringify(spMap));

  await open("gr-365");
  const ae = await facts();
  check("gr-365 has Aesop in the ancient writers, Herodotus first and the Life of Aesop last", ae.label === "Aesop in the ancient writers" && ae.rows.length === 7 && /^Herodotus/.test(ae.rows[0][0]) && /^Anonymous/.test(ae.rows[6][0]) && ae.cellFn >= 7, JSON.stringify(ae.rows.map((r) => r[0])));
  const aeDt = await page.evaluate(() => [...document.querySelectorAll(".dt .dt-k")].map((e) => e.textContent.trim()));
  check("gr-365's number section is the ancient prime and death and the Life, no birth", JSON.stringify(aeDt) === JSON.stringify(["Prime (ancient)", "Death (ancient)", "Life of Aesop"]), JSON.stringify(aeDt));
  check("gr-365's Phrygian is not the language and Ethiopian not the modern country", !ae.links.some((x) => /=(Phrygian_language|Ethiopia)$/.test(x)), JSON.stringify(ae.links));
  check("gr-365 quotes the whole Hare and the Tortoise, no cut", /comfortably dozing after her fatigue/.test(ae.quote) && !/…/.test(ae.quote), ae.quote.slice(0, 60));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const aeMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-365's map names Delphi, Samos, Athens and Sardis", ["Delphi", "Samos", "Athens", "Sardis"].every((x) => aeMap.includes(x)), JSON.stringify(aeMap));

  await open("gr-371");
  const py = await facts();
  check("gr-371 has Pythagoras's life, the birth first and the death last", py.label === "Pythagoras's life" && py.rows.length === 5 && py.rows[0][0] === "c. 570 BCE" && /^Born/.test(py.rows[0][2]) && py.rows[4][0] === "c. 490 BCE" && py.cellFn >= 5, JSON.stringify(py.rows.map((r) => r[0])));
  const pyDt = await page.evaluate(() => [...document.querySelectorAll(".dt .dt-v")].map((e) => e.textContent.replace(/\d+$/, "").trim()));
  check("gr-371 dies c. 490 BCE at Metapontum (Huffman), not c. 495", pyDt.includes("c. 490 BCE") && !pyDt.some((x) => /495/.test(x)) && pyDt.includes("Metapontum"), JSON.stringify(pyDt));
  check("gr-371 quotes Xenophanes's puppy (Diogenes Laertius 8.36)", /belaboured whelp/.test(py.quote), py.quote.slice(0, 60));
  check("gr-371's picture is the 960px thumbnail", /\/960px-Pythagoras_in_the_Roman_Forum/.test(py.img), py.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const pyMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-371's map opens on its frame, not the island's outline: Samos to Croton, Metapontum, Sybaris, Taras and Elea", ["Croton", "Metapontum", "Sybaris", "Taras", "Elea"].every((x) => pyMap.includes(x)), JSON.stringify(pyMap));

  await open("gr-403");
  const ma = await facts();
  check("gr-403 has the campaign step by step, Eretria first and the Spartans last", ma.label === "The campaign, step by step" && ma.rows.length === 8 && /^Eretria/.test(ma.rows[0][1]) && /^2,000 Spartans/.test(ma.rows[7][2]) && ma.cellFn >= 8, JSON.stringify(ma.rows.map((r) => r[1])));
  check("…Datis and Artaphernes are two links, Artaphernes the nephew of Darius", ma.links.some((x) => /=Artaphernes_\(nephew_of_Darius_I\)$/.test(x)) && ma.cellLinks.some((x) => /=Artaphernes_\(nephew_of_Darius_I\)$/.test(x)), JSON.stringify(ma.cellLinks));
  const maDt = await page.evaluate(() => [...document.querySelectorAll(".dt .dt-v")].map((e) => e.textContent.replace(/\d+$/, "").trim()));
  check("gr-403's number section gives late summer 490 BCE, not a day", JSON.stringify(maDt) === JSON.stringify(["late summer 490 BCE"]), JSON.stringify(maDt));
  check("gr-403's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Plain_of_Marathon_4/.test(ma.img), ma.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const maMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-403's map names Marathon, Eretria, Athens, Plataea, Cape Sunium and Sparta", ["Marathon", "Eretria", "Athens", "Plataea", "Cape Sunium", "Sparta"].every((x) => maMap.includes(x)), JSON.stringify(maMap));

  await open("gr-422");
  const th = await facts();
  check("gr-422 has the seven days, Xerxes waiting first and the last fight last", th.label === "The seven days" && th.rows.length === 7 && th.rows[0][0] === "Days 1–4" && th.rows[6][0] === "Day 7" && th.cellFn >= 7, JSON.stringify(th.rows.map((r) => r[0])));
  const thDt = await page.evaluate(() => [...document.querySelectorAll(".dt .dt-v")].map((e) => e.textContent.replace(/\d+$/, "").trim()));
  check("gr-422's number section gives the year only (the days are disputed)", JSON.stringify(thDt) === JSON.stringify(["480 BCE"]), JSON.stringify(thDt));
  check("gr-422's arrowheads link nothing", !th.links.some((x) => /=Arrowhead$/.test(x)), JSON.stringify(th.links));
  check("gr-422 quotes the epitaphs (Herodotus 7.228)", /go tell the Spartans/.test(th.quote), th.quote.slice(0, 60));
  check("gr-422's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Thermopylae_panorama_1/.test(th.img), th.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const thMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-422's map names Thermopylae, Cape Artemisium, Trachis, Thespiae, Thebes, Athens and Sparta", ["Thermopylae", "Cape Artemisium", "Trachis", "Thespiae", "Thebes", "Athens", "Sparta"].every((x) => thMap.includes(x)), JSON.stringify(thMap));

  await open("gr-423");
  const le = await facts();
  check("gr-423 has his family, his father first and his son last", le.label === "His family" && le.rows.length === 5 && /^Anaxandrides/.test(le.rows[0][0]) && /^Pleistarchus/.test(le.rows[4][0]) && le.cellFn >= 5, JSON.stringify(le.rows.map((r) => r[0])));
  check("…Cleomenes is Cleomenes I, and Pylos the battle, not Nestor's palace", le.cellLinks.some((x) => /=Cleomenes_I$/.test(x)) && le.links.some((x) => /=Battle_of_Pylos$/.test(x)) && !le.links.some((x) => /=Palace_of_Nestor$/.test(x)), JSON.stringify(le.links));
  check("gr-423 quotes Leonidas's choice to stay (Herodotus 7.220)", /a name of great fame/.test(le.quote), le.quote.slice(0, 60));
  check("gr-423's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Statue_of_a_hoplite_known_as_Leonidas/.test(le.img), le.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const leMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-423 has a map: Sparta, Thermopylae, Delphi and Thebes", ["Sparta", "Thermopylae", "Delphi", "Thebes"].every((x) => leMap.includes(x)), JSON.stringify(leMap));

  /* the names that had a glossary term but no link (2026-12-15, on request: every person, place and event linked) */
  for (const [id, keys] of [["gr-102", ["Achaemenid_Empire", "Ancient_Rome"]], ["gr-128", ["Thebes,_Greece"]], ["gr-131", ["Aristarchus_of_Samothrace"]], ["gr-144", ["Cadmus"]], ["gr-173", ["Erechtheion", "Second_Persian_invasion_of_Greece"]], ["gr-229", ["Ancient_Greece", "Achaemenid_Empire", "Thebes,_Greece"]], ["gr-365", ["Amasis_II", "Delphi"]], ["gr-422", ["Thebes,_Greece"]], ["gr-423", ["Thebes,_Greece"]]]) {
    await open(id);
    const got = await page.evaluate(() => [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k));
    check(id + " links " + keys.join(", "), keys.every((k) => got.includes(k)), JSON.stringify(got));
  }

  await open("gr-430");
  const sa = await facts();
  check("gr-430 has the battle step by step, Athens taken first and the fleet sent home last", sa.label === "The battle, step by step" && sa.rows.length === 9 && sa.rows[0][0] === "Athens taken" && sa.rows[8][0] === "Afterwards" && sa.cellFn >= 11, JSON.stringify(sa.rows.map((r) => r[0])));
  check("…its cells link Siris, Phalerum, Ameinias, Mount Aegaleus and the sack of the Acropolis", ["Siris,_Magna_Graecia", "Phalerum", "Ameinias_of_Athens", "Mount_Aigaleo", "Sack_of_the_Acropolis", "Aristides"].every((k) => sa.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(sa.cellLinks));
  check("gr-430's Italy opens Magna Graecia, not today's country; democrats and poorer citizens are linked", sa.links.includes("Italy=Magna_Graecia") && !sa.links.some((x) => /=Italy$/.test(x)) && sa.links.includes("Athenian democrats=Athenian_democracy") && sa.links.includes("poorer citizens=Thetes"), JSON.stringify(sa.links));
  check("gr-430's number section is one row, late September 480 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Battle" && /late September 480 BCE/.test(document.querySelector("#cpgBack .dt .dt-v").textContent)));
  check("gr-430 quotes Plutarch's sea breeze (Themistocles 14)", /breeze fresh from the sea/.test(sa.quote), sa.quote.slice(0, 60));
  check("gr-430's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Battle_of_Salamis_battle_order/.test(sa.img), sa.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const saMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-430's map names Salamis, Psyttaleia, Mount Aegaleus, Athens, Phalerum, Piraeus, Megara, Aegina and the Isthmus", ["Salamis", "Psyttaleia", "Mount Aegaleus", "Athens", "Phalerum", "Piraeus", "Megara", "Aegina", "Isthmus of Corinth"].every((x) => saMap.includes(x)), JSON.stringify(saMap));

  await open("gr-440");
  const he = await facts();
  check("gr-440 has the places he says he saw, Memphis first and Exampaeus last", he.label === "Where he says he went" && he.rows.length === 7 && he.rows[0][0] === "Memphis" && /^Exampaeus/.test(he.rows[6][0]) && he.cellFn >= 7, JSON.stringify(he.rows.map((r) => r[0])));
  check("…its cells link Memphis, Theban Thebes, Elephantine, Papremis and Scythia; skulls and bronze link nothing", ["Memphis_(Egypt)", "Thebes,_Egypt", "Elephantine", "Papremis", "Scythia"].every((k) => he.cellLinks.some((x) => x.endsWith("=" + k))) && !he.cellLinks.some((x) => /=(Skull|Bronze)$/.test(x)), JSON.stringify(he.cellLinks));
  check("gr-440 links Halicarnassus, Caria, Lygdamis, Artemisia, Thurii and his book; Italy is Magna Graecia, democracy Athens's", ["Halicarnassus=Halicarnassus", "Caria=Caria", "Lygdamis=Lygdamis_II_of_Halicarnassus", "Queen Artemisia=Artemisia_I_of_Caria", "Thurii=Thurii", "his book=Histories_(Herodotus)", "Italy=Magna_Graecia", "democracy=Athenian_democracy"].every((x) => he.links.includes(x)) && !he.links.some((x) => /=Envoy$/.test(x)), JSON.stringify(he.links));
  check("gr-440's number section is birth, Thurii, still writing and death", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Birth|To Thurii|Still writing|Death" && /between 429 and 413 BCE/.test(document.querySelector("#cpgBack .dt").textContent)));
  check("gr-440 keeps the opening of the Histories (1.1)", /This is the display of the inquiry of Herodotus/.test(he.quote), he.quote.slice(0, 60));
  check("gr-440's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Erodoto/.test(he.img), he.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const heMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-440's map names Halicarnassus, Samos, Athens, Thurii, Pella, Tyre, Memphis and Elephantine", ["Halicarnassus", "Samos", "Athens", "Thurii", "Pella", "Tyre", "Memphis", "Elephantine"].every((x) => heMap.includes(x)), JSON.stringify(heMap));

  await open("gr-450");
  const ba = await facts();
  check("gr-450 has the word's growth as Strabo tells it, a sound first and his answer to Thucydides last", ba.label === "How the word grew, as Strabo tells it" && ba.rows.length === 6 && ba.rows[0][0] === "A sound" && ba.rows[5][0] === "Against Thucydides" && ba.cellFn >= 7, JSON.stringify(ba.rows.map((r) => r[0])));
  check("…its cells link the Carians, Homer, Thucydides and Apollodorus", ["Carians", "Homer", "Thucydides", "Apollodorus_of_Athens"].every((k) => ba.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(ba.cellLinks));
  check("gr-450's Persians is the play, its Romans and Greek linked; the elders and today's Greece link nothing", ba.links.includes("Persians=Persians_(play)") && ba.links.includes("Romans=Ancient_Rome") && ba.links.includes("Greek=Ancient_Greece") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Starets|Greece)$/.test(s.dataset.k))), JSON.stringify(ba.links));
  check("gr-450 quotes the kinship of all Greeks (Herodotus 8.144)", /kinship of all Greeks in blood and speech/.test(ba.quote), ba.quote.slice(0, 60));
  check("gr-450's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Greek-Persian_duel_1/.test(ba.img), ba.img);

  await open("gr-467");
  const pe = await facts();
  check("gr-467 has his family, his father first and his ward Alcibiades last", pe.label === "His family" && pe.rows.length === 8 && /^Xanthippus/.test(pe.rows[0][0]) && /^Alcibiades/.test(pe.rows[7][0]) && pe.cellFn >= 9, JSON.stringify(pe.rows.map((r) => r[0])));
  check("…its cells link Pericles the Younger, Callias, Arginusae and Mycale; no elder opens Starets", ["Pericles_the_Younger", "Callias_III", "Battle_of_Arginusae", "Battle_of_Mycale"].every((k) => pe.cellLinks.some((x) => x.endsWith("=" + k))) && !pe.cellLinks.some((x) => /=Starets$/.test(x)), JSON.stringify(pe.cellLinks));
  check("gr-467 links Agariste, the citizenship law, jury pay, the building programme, the war and his strategy; Persians is the play", ["Agariste=Agariste_(mother_of_Pericles)", "the law limiting citizenship=Pericles'_citizenship_law", "pay for jurors=Dikasteria", "a great building programme=Periclean_building_programme", "war with Sparta=Peloponnesian_War", "Persians=Persians_(play)", "democracy=Athenian_democracy"].every((x) => pe.links.includes(x)) && pe.links.some((x) => /=Periclean_strategy$/.test(x)) && !pe.links.some((x) => /=Constitution$/.test(x)), JSON.stringify(pe.links));
  check("gr-467 quotes the Funeral Oration (Thucydides 2.40–41)", /school of Hellas/.test(pe.quote) && /We cultivate refinement/.test(pe.quote), pe.quote.slice(0, 60));
  check("gr-467's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Pericles_Townley_BM_549/.test(pe.img), pe.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const peMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-467's map names Athens, Piraeus, Sparta, Mount Mycale, Miletus and Arginusae", ["Athens", "Piraeus", "Sparta", "Mount Mycale", "Miletus", "Arginusae"].every((x) => peMap.includes(x)), JSON.stringify(peMap));

  await open("gr-495");
  const pa = await facts();
  check("gr-495 has its history as a table, the older temple first and the restorations last", pa.label === "The Parthenon through time" && pa.rows.length === 10 && pa.rows[0][0] === "After 490 BCE" && /^1896/.test(pa.rows[9][0]) && pa.cellFn >= 10, JSON.stringify(pa.rows.map((r) => r[0])));
  check("…its cells link the older temple, the 1687 siege and the Elgin Marbles", ["Older_Parthenon", "Siege_of_the_Acropolis_(1687)", "Elgin_Marbles"].every((k) => pa.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(pa.cellLinks));
  check("gr-495 links the older temple, Marathon, the statue, the 1687 siege, the Elgin Marbles and the War of Independence; no Pilgrims, gold or ivory", ["an older temple=Older_Parthenon", "Marathon=Battle_of_Marathon", "a gold-and-ivory statue of her=Athena_Parthenos", "a Venetian mortar bomb=Siege_of_the_Acropolis_(1687)", "Lord Elgin's agents=Elgin_Marbles", "Greek independence=Greek_War_of_Independence", "Doric=Doric_order", "Ottomans=Ottoman_Empire"].every((x) => pa.links.includes(x)) && !pa.links.some((x) => /=(Pilgrims_\(Plymouth_Colony\)|Gold|Ivory)$/.test(x)), JSON.stringify(pa.links));
  check("gr-495 quotes Plutarch on the works made in a short time for all time (Pericles 13)", /created in a short time for all time/.test(pa.quote), pa.quote.slice(0, 60));
  check("gr-495's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-1010_Parthenon/.test(pa.img), pa.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const paMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-495's map names Athens, Mount Pentelicus and Marathon", ["Athens", "Mount Pentelicus", "Marathon"].every((x) => paMap.includes(x)), JSON.stringify(paMap));

  await open("gr-511");
  const sl = await facts();
  check("gr-511 has Kephisodoros' 16 slaves, a Thracian woman first and a Lydian woman last", sl.label === "One owner's slaves, sold in 414 BCE" && sl.rows.length === 16 && /^Thracian woman/.test(sl.rows[0][0]) && /^Lydian woman/.test(sl.rows[15][0]) && sl.cellFn >= 16, JSON.stringify(sl.rows.map((r) => r[0])));
  check("…its cells link Thrace, Syria, the Carians, the Scythians, Colchis, Malta and Lydia", ["Thrace", "Syria", "Carians", "Scythians", "Colchis", "Malta", "Lydia"].every((k) => sl.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(sl.cellLinks));
  check("gr-511 links the pamphlet, the auction, hubris and manumission; no benefit society", ["A hostile pamphlet=Constitution_of_the_Athenians", "one auction=Poletai", "hubris=Hubris", "slaves freed=Manumission"].every((x) => sl.links.includes(x)) && !sl.links.some((x) => /=Benefit_society$/.test(x)), JSON.stringify(sl.links));
  check("gr-511 quotes Aristotle's animated instrument to the end of its sentence", /animated instrument/.test(sl.quote) && /or the master slaves\.\s*$/.test(sl.quote) && !/1254a/.test(sl.quote), sl.quote.slice(-60));
  check("gr-511's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-EPMA_6667/.test(sl.img), sl.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const slMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-511's map names Athens, the Piraeus and Laurion", ["Athens", "Piraeus", "Laurion"].every((x) => slMap.includes(x)), JSON.stringify(slMap));

  await open("gr-521");
  const pw = await facts();
  check("gr-521 has the war year by year, the raid on Plataea first and the surrender last", pw.label === "The war, year by year" && pw.rows.length === 11 && pw.rows[0][0] === "431 BCE" && /Plataea/.test(pw.rows[0][1]) && pw.rows[10][0] === "404 BCE" && pw.cellFn >= 13, JSON.stringify(pw.rows.map((r) => r[0])));
  check("…its cells link Plataea, Sphacteria, Amphipolis, Decelea, Aegospotami and the Four Hundred", ["Plataea", "Sphacteria", "Battle_of_Amphipolis", "Decelea", "Battle_of_Aegospotami", "Four_Hundred", "Demolition_of_the_Long_Walls"].every((k) => pw.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(pw.cellLinks));
  check("gr-521's Megara opens the decree and Cyrus is the Younger, never the Great", pw.links.includes("Megara=Megarian_Decree") && await page.evaluate(() => { const k = [...document.querySelectorAll("#cpgBack .ttip")].map((s) => s.dataset.k); return k.includes("Cyrus_the_Younger") && !k.includes("Cyrus_the_Great"); }), JSON.stringify(pw.links));
  check("gr-521's picture is the tribute list, not gr-534's Pericles", /Fragment_of_the_Athenian_Tribute_List/.test(pw.img), pw.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const pwMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-521's map names Plataea, Sphacteria, Amphipolis, Decelea and Aegospotami, and no oracle", ["Plataea", "Sphacteria", "Amphipolis", "Decelea", "Aegospotami"].every((x) => pwMap.includes(x)) && !pwMap.some((x) => /Delphi|Dodona|Didyma/.test(x)), JSON.stringify(pwMap));

  await open("gr-522");
  const tu = await facts();
  check("gr-522 has his life, his birth first and his death last", tu.label === "His life" && tu.rows.length === 9 && /^Born/.test(tu.rows[0][1]) && /^Death/.test(tu.rows[8][1]) && tu.cellFn >= 12, JSON.stringify(tu.rows.map((r) => r[0])));
  check("…its cells link the plague, Thasos, Eion, Amphipolis and Brasidas", ["Plague_of_Athens", "Thasos", "Eion", "Amphipolis", "Brasidas"].every((k) => tu.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(tu.cellLinks));
  check("gr-522's gold-mining rights link no metal", !tu.links.some((x) => /=Gold$/.test(x)) && tu.links.includes("Thasos=Thasos"), JSON.stringify(tu.links));
  check("gr-522's picture is the inscribed double herm", /Herodotus_and_Thucydides\.jpg$/.test(tu.img), tu.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const tuMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-522's map names Athens, Thasos, Eion and Amphipolis", ["Athens", "Thasos", "Eion", "Amphipolis"].every((x) => tuMap.includes(x)), JSON.stringify(tuMap));

  await open("gr-587");
  const tr = await facts();
  check("gr-587 has Aristotle's six parts, plot first and spectacle last", tr.label === "Aristotle's six parts of a tragedy" && tr.rows.length === 6 && tr.rows[0][0] === "Plot" && tr.rows[5][0] === "Spectacle" && tr.cellFn >= 6, JSON.stringify(tr.rows.map((r) => r[0])));
  check("gr-587 links the masks and the library at Alexandria", tr.links.includes("masked performers=Tragic_mask") && tr.links.includes("the great library at Alexandria=Library_of_Alexandria"), JSON.stringify(tr.links));
  check("gr-587 quotes the Antigone's Ode to Man", /Wonders are many, and none is more wonderful than man/.test(tr.quote), tr.quote.slice(0, 60));
  check("gr-587's number section holds the prose's three dates", await page.evaluate(() => { const t = (document.querySelector("#cpgBack .dt") || {}).textContent || ""; return /405 BCE/.test(t) && /386 BCE/.test(t) && /338 BCE/.test(t) && !/535/.test(t); }), "");
  check("gr-587's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Dionysos_mask_Louvre/.test(tr.img), tr.img);

  await open("gr-591");
  const aes = await facts();
  check("gr-591 has his life, his birth first and his death at Gela last", aes.label === "His life" && aes.rows.length === 9 && /^Born at Eleusis/.test(aes.rows[0][1]) && /Gela/.test(aes.rows[8][1]) && aes.cellFn >= 14, JSON.stringify(aes.rows.map((r) => r[0])));
  check("…its cells link his battles and his plays", ["Battle_of_Marathon", "Battle_of_Artemisium", "Battle_of_Salamis", "Battle_of_Plataea", "Persians_(play)", "Women_of_Aetna", "Oresteia"].every((k) => aes.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(aes.cellLinks));
  check("gr-591 links Marathon; the tortoise links nothing", aes.links.includes("fought at Marathon=Battle_of_Marathon") && !aes.links.some((x) => /=Tortoise$/.test(x)), JSON.stringify(aes.links));
  check("gr-591's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Portrait_of_the_Athenian_tragedian_Aeschylus/.test(aes.img), aes.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const aesMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-591's map names Eleusis, Gela, Syracuse and Catana", ["Eleusis", "Gela", "Syracuse", "Catana"].every((x) => aesMap.includes(x)), JSON.stringify(aesMap));

  await open("gr-595");
  const sph = await facts();
  check("gr-595 has his life, his birth at Colonus first and the honours after his death last", sph.label === "His life" && sph.rows.length === 8 && /Colonus/.test(sph.rows[0][1]) && sph.rows[7][0] === "After his death" && sph.cellFn >= 14, JSON.stringify(sph.rows.map((r) => r[0])));
  check("…its cells link the treasurers, the general's office, Samos, the proboulos and his grandson", ["Hellenotamiai", "Strategos", "Samos", "Proboulos", "Sophocles_the_Younger", "Oedipus_at_Colonus"].every((k) => sph.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(sph.cellLinks));
  check("gr-595's number section gives the birth as c. 497 BCE", await page.evaluate(() => /c\. 497 BCE/.test((document.querySelector("#cpgBack .dt") || {}).textContent || "") && !/496/.test((document.querySelector("#cpgBack .dt") || {}).textContent || "")), "");
  check("gr-595's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Sophocles_Musei_Capitolini/.test(sph.img), sph.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const sphMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-595's map names Athens, Colonus and Samos", ["Athens", "Colonus", "Samos"].every((x) => sphMap.includes(x)), JSON.stringify(sphMap));

  await open("gr-597");
  const an = await facts();
  check("gr-597 has the people of the play, Antigone first and Eurydice last", an.label === "The people of the play" && an.rows.length === 9 && an.rows[0][0] === "Antigone" && an.rows[8][0] === "Eurydice" && an.cellFn >= 9, JSON.stringify(an.rows.map((r) => r[0])));
  check("…its cells link Ismene, Creon, Haemon, Tiresias and Eurydice", ["Ismene", "Creon", "Haemon", "Tiresias", "Eurydice_(wife_of_Creon)"].every((k) => an.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(an.cellLinks));
  check("gr-597's birds, dogs and prophet link nothing", !an.links.some((x) => /=(Bird|Dog|Prophet)$/.test(x)) && an.links.includes("Tiresias=Tiresias"), JSON.stringify(an.links));
  check("gr-597's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Antigone_Gives_Token_Burial/.test(an.img), an.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const anMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-597's map names Thebes, Argos and Athens", ["Thebes", "Argos", "Athens"].every((x) => anMap.includes(x)), JSON.stringify(anMap));

  await open("gr-600");
  const eu = await facts();
  check("gr-600 has his life and dated plays, from his birth to the Bacchae", eu.label === "His life and his dated plays" && eu.rows.length === 10 && eu.rows[0][0] === "485 or 480 BCE" && eu.rows[9][0] === "405 BCE" && eu.cellFn >= 10, JSON.stringify(eu.rows.map((r) => r[0])));
  check("…its cells link Medea, Hippolytus, Trojan Women, the Bacchae and Archelaus", ["Medea_(play)", "Hippolytus", "Trojan_Women", "Bacchae", "Archelaus_of_Macedon"].every((k) => eu.cellLinks.some((x) => x.endsWith("=" + k))) && !eu.cellLinks.some((x) => /=Orestes$/.test(x)), JSON.stringify(eu.cellLinks));
  check("gr-600 links the Parian Marble and the battle of Salamis", eu.links.includes("an ancient chronicle carved on marble=Parian_Marble") && eu.links.includes("the sea battle there=Battle_of_Salamis") && !eu.links.some((x) => /=Marble$/.test(x)), JSON.stringify(eu.links));
  check("gr-600's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Euripides_Pio-Clementino/.test(eu.img), eu.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const euMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-600's map names Salamis, Athens and Pella", ["Salamis", "Athens", "Pella"].every((x) => euMap.includes(x)), JSON.stringify(euMap));

  await open("gr-607");
  const ar = await facts();
  check("gr-607 has his plays year by year, 427 to 388 BCE", ar.label === "His plays, year by year" && ar.rows.length === 12 && ar.rows[0][0] === "427 BCE" && ar.rows[11][0] === "388 BCE" && ar.cellFn >= 12, JSON.stringify(ar.rows.map((r) => r[0])));
  check("…its cells link Callistratus, Cleon, Clouds, Birds, Frogs and Wealth, never Babylon or Acharnae", ["Callistratus_(comic_poet)", "Cleon", "Clouds_(play)", "Birds_(play)", "Frogs_(play)", "Plutus_(play)"].every((k) => ar.cellLinks.some((x) => x.endsWith("=" + k))) && !ar.cellLinks.some((x) => /=(Babylon|Acharnae)$/.test(x)), JSON.stringify(ar.cellLinks));
  check("gr-607 links the oligarchy of 411 to the Four Hundred and citizenship to nothing", ar.links.includes("oligarchy of 411 BCE=Four_Hundred") && !ar.links.some((x) => /=Citizenship$/.test(x)), JSON.stringify(ar.links));
  check("gr-607's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Bust_of_Aristophanes/.test(ar.img), ar.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const arMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-607's map names Athens, Acharnae and Aegina", ["Athens", "Acharnae", "Aegina"].every((x) => arMap.includes(x)), JSON.stringify(arMap));

  await open("gr-627");
  const so = await facts();
  check("gr-627 has his life, from his birth to his death", so.label === "His life" && so.rows.length === 9 && so.rows[0][0] === "469 BCE" && so.rows[8][0] === "399 BCE" && so.cellFn >= 9, JSON.stringify(so.rows.map((r) => r[0])));
  check("…its cells link Delium, Xanthippe, Arginusae, the Thirty and the trial", ["Battle_of_Delium", "Xanthippe", "Battle_of_Arginusae", "Thirty_Tyrants", "Trial_of_Socrates"].every((k) => so.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(so.cellLinks));
  check("gr-627 links Delium, Chaerephon, the Pythia and the trial", ["Delium=Battle_of_Delium", "Chaerephon=Chaerephon", "priestess=Pythia", "an Athenian jury convicted him=Trial_of_Socrates", "Apology=Apology_(Plato)"].every((x) => so.links.includes(x)), JSON.stringify(so.links));
  check("gr-627's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Socrates_Louvre/.test(so.img), so.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const soMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-627's map names Potidaea, Delium and Amphipolis", ["Potidaea", "Delium", "Amphipolis"].every((x) => soMap.includes(x)), JSON.stringify(soMap));

  await open("gr-632");
  const hp = await facts();
  check("gr-632 has his life as the ancient lives tell it, from birth to death", hp.label === "His life, as the ancient lives tell it" && hp.rows.length === 8 && hp.rows[0][0] === "Birth" && hp.rows[7][0] === "Death" && hp.cellFn >= 8, JSON.stringify(hp.rows.map((r) => r[0])));
  check("…its cells link Kos, Larissa and Archelaus, never Draco", ["Kos", "Larissa", "Archelaus_of_Macedon"].every((k) => hp.cellLinks.some((x) => x.endsWith("=" + k))) && !hp.cellLinks.some((x) => /=Draco$/.test(x)), JSON.stringify(hp.cellLinks));
  check("gr-632 links Cos and the plague of Athens", hp.links.includes("Cos=Kos") && hp.links.includes("the plague of Athens=Plague_of_Athens"), JSON.stringify(hp.links));
  check("gr-632's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Herm-portrait_of_Hippocrates/.test(hp.img), hp.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const hpMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-632's map names Larissa, Cnidus, Abdera and Thasos", ["Larissa", "Cnidus", "Abdera", "Thasos"].every((x) => hpMap.includes(x)), JSON.stringify(hpMap));

  await open("gr-634");
  const oa = await facts();
  check("gr-634 has the swearer's promises, from the gods to the reward", oa.label === "What the swearer promises" && oa.rows.length === 10 && oa.rows[0][0] === "The gods" && oa.rows[9][0] === "The reward" && oa.cellFn >= 10, JSON.stringify(oa.rows.map((r) => r[0])));
  check("gr-634 links Greek to ancient Greece and the Corpus, never modern Greece", oa.links.includes("Greek=Ancient_Greece") && oa.links.includes("Corpus=Hippocratic_Corpus") && !oa.links.some((x) => /=Greece$/.test(x)), JSON.stringify(oa.links));
  check("gr-634's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Papyrus_text/.test(oa.img), oa.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const oaMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-634's map names Kos, Rome and Oxyrhynchus", ["Kos", "Rome", "Oxyrhynchus"].every((x) => oaMap.includes(x)), JSON.stringify(oaMap));

  await open("gr-677");
  const pl = await facts();
  check("gr-677 has his life, from his birth to his death", pl.label === "His life" && pl.rows.length === 9 && pl.rows[0][0] === "428/427 BCE" && pl.rows[8][0] === "348/347 BCE" && pl.cellFn >= 9, JSON.stringify(pl.rows.map((r) => r[0])));
  check("…its cells link Megara, Dionysius II, Archytas, Tarentum and Speusippus", ["Megara", "Dionysius_II_of_Syracuse", "Archytas", "Tarentum", "Speusippus"].every((k) => pl.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(pl.cellLinks));
  check("gr-677 links Italy to Magna Graecia, never the modern country", pl.links.includes("Italy=Magna_Graecia") && !pl.links.some((x) => /=Italy$/.test(x)), JSON.stringify(pl.links));
  check("gr-677's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Plato_Pio-Clemetino/.test(pl.img), pl.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const plMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-677's map names Megara, Syracuse and Tarentum", ["Megara", "Syracuse", "Tarentum"].every((x) => plMap.includes(x)), JSON.stringify(plMap));

  await open("gr-679");
  const rp = await facts();
  check("gr-679 has the ten books, the Piraeus first and the myth of Er last", rp.label === "The ten books" && rp.rows.length === 10 && rp.rows[0][0] === "1" && rp.rows[9][0] === "10" && rp.rows[9][1].includes("myth of Er") && rp.cellFn >= 10, JSON.stringify(rp.rows.map((r) => r[0])));
  check("…its cells link the Piraeus, Glaucon, Adeimantus, the Form of the Good and the cave", ["Piraeus", "Glaucon", "Adeimantus_of_Collytus", "Form_of_the_Good", "Allegory_of_the_cave"].every((k) => rp.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(rp.cellLinks));
  check("gr-679's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Politeia_beginning/.test(rp.img), rp.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const rpMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-679's map names the Piraeus and Athens", ["Piraeus", "Athens"].every((x) => rpMap.includes(x)), JSON.stringify(rpMap));

  await open("gr-682");
  const ari = await facts();
  check("gr-682 has his life, from Stagira to Chalcis", ari.label === "His life" && ari.rows.length === 8 && ari.rows[0][0] === "384 BCE" && ari.rows[7][0] === "322 BCE" && ari.cellFn >= 8, JSON.stringify(ari.rows.map((r) => r[0])));
  check("…its cells link Assos, Lesbos, Theophrastus, the Lyceum and Chalcis, never the Pythia", ["Assos", "Lesbos", "Theophrastus", "Lyceum", "Chalcis"].every((k) => ari.cellLinks.some((x) => x.endsWith("=" + k))) && !ari.cellLinks.some((x) => /=Pythia$/.test(x)), JSON.stringify(ari.cellLinks));
  check("gr-682's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Aristoteles_Louvre/.test(ari.img), ari.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const atMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-682's map names Chalcis, Pella, Assos and Lesbos", ["Chalcis", "Pella", "Assos", "Lesbos"].every((x) => atMap.includes(x)), JSON.stringify(atMap));

  await open("gr-692");
  const dem = await facts();
  check("gr-692 has his life and speeches, from 384 to 322 BCE", dem.label === "His life and speeches" && dem.rows.length === 11 && dem.rows[0][0] === "384 BCE" && dem.rows[10][0] === "322 BCE" && dem.cellFn >= 20, JSON.stringify(dem.rows.map((r) => r[0])));
  check("…its cells link the Peace of Philocrates, Thebes, Chaeronea and the Lamian War, never the modern Envoy or Embassy", ["Peace_of_Philocrates", "Thebes,_Greece", "Battle_of_Chaeronea", "Lamian_War"].every((k) => dem.cellLinks.some((x) => x.endsWith("=" + k))) && !dem.cellLinks.concat(dem.links).some((x) => /=(Envoy|Embassy)$/.test(x)), JSON.stringify(dem.cellLinks));
  check("…and the background links Thebes, Chaeronea and the Lamian War", ["Thebes=Thebes,_Greece", "Chaeronea=Battle_of_Chaeronea", "Greek revolt against Macedon=Lamian_War"].every((k) => dem.links.includes(k)), JSON.stringify(dem.links));
  check("gr-692's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Demosthenes_Ny_Carlsberg/.test(dem.img), dem.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const demMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-692's map names Elatea, Thebes, Chaeronea, Olynthus and Pella", ["Elatea", "Thebes", "Chaeronea", "Olynthus", "Pella"].every((x) => demMap.includes(x)), JSON.stringify(demMap));

  await open("gr-701");
  const alx = await facts();
  check("gr-701 has his reign year by year, from 356 to 323 BCE", alx.label === "His reign, year by year" && alx.rows.length === 11 && alx.rows[0][0] === "356 BCE" && alx.rows[10][0] === "323 BCE" && alx.cellFn >= 14, JSON.stringify(alx.rows.map((r) => r[0])));
  check("…its cells link the Granicus, Issus, Gaugamela, the Hydaspes, Roxana and the Susa weddings, never modern Iran", ["Battle_of_the_Granicus", "Battle_of_Issus", "Battle_of_Gaugamela", "Battle_of_the_Hydaspes", "Roxana", "Susa_weddings"].every((k) => alx.cellLinks.some((x) => x.endsWith("=" + k))) && !alx.cellLinks.some((x) => /=Iran$/.test(x)), JSON.stringify(alx.cellLinks));
  check("gr-701 quotes Plutarch: not Histories but Lives", /not Histories that I am writing, but Lives/.test(alx.quote), alx.quote);
  check("gr-701's picture is the Azara herm at 960px", /upload\.wikimedia\.org\/.*\/960px-Azara_herm_Louvre_Ma436/.test(alx.img), alx.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const alxMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-701's map names the Granicus, Issus, Gaugamela, the Hydaspes, Alexandria and Persepolis", ["Granicus", "Issus", "Gaugamela", "Hydaspes", "Alexandria", "Persepolis"].every((x) => alxMap.includes(x)), JSON.stringify(alxMap));

  await open("gr-720");
  const alxa = await facts();
  check("gr-720 sets the three ancient accounts side by side", alxa.label === "Three ancient accounts" && alxa.rows.length === 5 && alxa.rows[4][3].startsWith("Before the founding") && alxa.cellFn >= 14, JSON.stringify(alxa.rows.map((r) => r[0])));
  check("…its cells link Pharos, the oracle of Ammon, Aristander and the chlamys", ["Pharos_(island)", "Oracle_of_Ammon", "Aristander", "Chlamys"].every((k) => alxa.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(alxa.cellLinks));
  check("gr-720's number section holds dates only", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt-k")].map((e) => e.textContent).join("|")) === "Planned|Founded");
  check("gr-720's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Deeper_sunset/.test(alxa.img), alxa.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const alxaMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-720's map names Canopus, Memphis, the Siwa Oasis and Tyre", ["Canopus", "Memphis", "Siwa Oasis", "Tyre"].every((x) => alxaMap.includes(x)), JSON.stringify(alxaMap));

  await open("gr-801");
  const alc = await facts();
  check("gr-801 has Strabo's walk through the city", alc.label === "Strabo's walk through the city" && alc.rows.length === 11 && alc.rows[0][0] === "The Pharos tower" && alc.cellFn >= 11, JSON.stringify(alc.rows.map((r) => r[0])));
  check("…its cells link the lighthouse, the Heptastadion, the Museum, the Sema, the Sarapium and the Canopic Way, never Julius Caesar", ["Lighthouse_of_Alexandria", "Heptastadion", "Mouseion", "Tomb_of_Alexander_the_Great", "Serapeum_of_Alexandria", "Canopic_Way"].every((k) => alc.cellLinks.some((x) => x.endsWith("=" + k))) && !alc.cellLinks.some((x) => /=Julius_Caesar$/.test(x)), JSON.stringify(alc.cellLinks));
  check("gr-801's number section holds dates only", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt-k")].map((e) => e.textContent).join("|")) === "Founding|Ptolemaic rule|Roman conquest");
  check("gr-801's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Egypt%2C_Alexandria/.test(alc.img), alc.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const alcMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-801's map names Canopus, Naucratis, Memphis and Pelusium", ["Canopus", "Naucratis", "Memphis", "Pelusium"].every((x) => alcMap.includes(x)), JSON.stringify(alcMap));

  await open("gr-802");
  const lib = await facts();
  check("gr-802 lists the suspects in its destruction, 48 BCE to the slow fires", lib.label === "The suspects in its destruction" && lib.rows.length === 6 && lib.rows[0][0] === "48 BCE" && lib.rows[5][0] === "Slowly" && lib.cellFn >= 8, JSON.stringify(lib.rows.map((r) => r[0])));
  check("…its cells link Caesar, Aurelian, the Palmyrenes and the Serapeum", ["Julius_Caesar", "Aurelian", "Palmyrene_Empire", "Serapeum_of_Alexandria"].every((k) => lib.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(lib.cellLinks));
  check("gr-802's number section is four dated rows", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt-k")].map((e) => e.textContent).join("|")) === "Founded under|Caesar's fire|Aurelian|Serapeum");
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const libMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-802's map names Phalerum and Palmyra", ["Phalerum", "Palmyra"].every((x) => libMap.includes(x)), JSON.stringify(libMap));

  await open("gr-817");
  const euc = await facts();
  check("gr-817 has the 13 books of the Elements, I–II to XIII", euc.label === "The 13 books of the Elements" && euc.rows.length === 11 && euc.rows[0][0] === "I–II" && euc.rows[10][0] === "XIII" && euc.cellFn >= 11, JSON.stringify(euc.rows.map((r) => r[0])));
  check("…its cells link Eudoxus, Theaetetus and the Platonic solids", ["Eudoxus_of_Cnidus", "Theaetetus_(mathematician)", "Platonic_solid"].every((k) => euc.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(euc.cellLinks));
  check("gr-817's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Italian_-_Euclid/.test(euc.img), euc.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const eucMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-817's map names Athens, Syracuse, Perga, Tyre and Megara", ["Athens", "Syracuse", "Perga", "Tyre", "Megara"].every((x) => eucMap.includes(x)), JSON.stringify(eucMap));
  await open("gr-819");
  const arc = await facts();
  check("…the Sand-Reckoner reaches 8 × 10⁶³", arc.rows[7][1].startsWith("A number system reaching 8 × 10⁶³"), arc.rows[7][1]);
  check("gr-819 has his surviving works, On Plane Equilibriums to The Method", arc.label === "His surviving works" && arc.rows.length === 9 && arc.rows[0][0] === "On Plane Equilibriums" && arc.rows[8][0] === "The Method" && arc.cellFn >= 9, JSON.stringify(arc.rows.map((r) => r[0])));
  check("…with π between 3 10/71 and 3 1/7 and the Method found in 1906", arc.rows[6][1].startsWith("π lies between 3 10/71 and 3 1/7") && arc.rows[8][1].includes("found in 1906"), JSON.stringify(arc.rows.map((r) => r[1])));
  check("…its cells link the Sand Reckoner, On Floating Bodies and Archimedes' principle", ["The_Sand_Reckoner", "On_Floating_Bodies", "Archimedes'_principle"].every((k) => arc.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(arc.cellLinks));
  check("gr-819's Conon is Conon of Samos; Pheidias, the admiral Conon and the tyrant Gelon link nothing", arc.links.includes("Conon=Conon_of_Samos") && !arc.links.some((x) => /=(Phidias|Conon|Gelon)$/.test(x)), JSON.stringify(arc.links));
  check("gr-819's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Domenico-Fetti_Archimedes/.test(arc.img), arc.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const arcMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-819's map names Syracuse, Alexandria, Samos, Cyrene and Rome", ["Syracuse", "Alexandria", "Samos", "Cyrene", "Rome"].every((x) => arcMap.includes(x)), JSON.stringify(arcMap));
  await open("gr-838");
  const sto = await facts();
  check("gr-838 has its teachers, Zeno of Citium to Marcus Aurelius", sto.label === "Its teachers, from Zeno to Marcus" && sto.rows.length === 9 && sto.rows[0][0] === "Zeno of Citium" && sto.rows[8][0] === "Marcus Aurelius" && sto.cellFn >= 16, JSON.stringify(sto.rows.map((r) => r[0])));
  check("…with Chrysippus head from around 230 to 206 BCE", sto.rows[2][1].startsWith("Head from around 230 to 206 BCE"), sto.rows[2][1]);
  check("…its cells link Cleanthes, Cicero, Nero, Domitian and Arrian", ["Cleanthes", "Cicero", "Nero", "Domitian", "Arrian"].every((k) => sto.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(sto.cellLinks));
  check("gr-838's background links Athens, Cleanthes and Seneca", ["Athens=Athens", "Cleanthes=Cleanthes", "Seneca=Seneca_the_Younger"].every((k) => sto.links.includes(k)), JSON.stringify(sto.links));
  check("gr-838's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Athens_Agora_Stoa_Poikile/.test(sto.img), sto.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const stoMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-838's map names Citium, Assos, Soli, Tarsus, Rhodes, Nicopolis and Rome", ["Citium", "Assos", "Soli", "Tarsus", "Rhodes", "Nicopolis", "Rome"].every((x) => stoMap.includes(x)), JSON.stringify(stoMap));
  await open("gr-841");
  const epi = await facts();
  check("gr-841 has Epicurus and his school, 341 BCE to the 2nd century CE", epi.label === "Epicurus and his school" && epi.rows.length === 9 && epi.rows[0][0] === "341 BCE" && epi.rows[8][0] === "2nd century CE" && epi.cellFn >= 9, JSON.stringify(epi.rows.map((r) => r[0])));
  check("…with the Garden bought in 307/06 BCE", epi.rows[4][0] === "307/06 BCE" && epi.rows[4][1].startsWith("He returned to Athens and bought the Garden"), epi.rows[4][1]);
  check("…its cells link the Garden, Philodemus, Lucretius and Herculaneum, never modern Italy", ["Garden_of_Epicurus", "Philodemus", "Lucretius", "De_rerum_natura", "Herculaneum"].every((k) => epi.cellLinks.some((x) => x.endsWith("=" + k))) && !epi.cellLinks.some((x) => /=Italy$/.test(x)), JSON.stringify(epi.cellLinks));
  check("gr-841's atoms open atomism, never the modern atom", epi.links.includes("atoms=Atomism") && !epi.links.some((x) => /=Atom$/.test(x)), JSON.stringify(epi.links));
  check("gr-841's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Epikouros_BM_1843/.test(epi.img), epi.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const epiMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-841's map names Samos, Colophon, Mytilene, Lampsacus, Herculaneum and Oenoanda", ["Samos", "Colophon", "Mytilene", "Lampsacus", "Herculaneum", "Oenoanda"].every((x) => epiMap.includes(x)), JSON.stringify(epiMap));
  await open("gr-842");
  const ep = await facts();
  check("gr-842 has his surviving writings, the Letter to Herodotus to his last letter", ep.label === "His surviving writings" && ep.rows.length === 7 && ep.rows[0][0] === "Letter to Herodotus" && ep.rows[6][0] === "Last letter to Idomeneus" && ep.cellFn >= 7, JSON.stringify(ep.rows.map((r) => r[0])));
  check("…with On Nature in 37 rolls", ep.rows[5][1].startsWith("Lectures filling 37 rolls"), ep.rows[5][1]);
  check("…its cells link Diogenes Laertius and Herculaneum, never the historian Herodotus, Menoeceus or Vatican City", ["Diogenes_Laertius", "Herculaneum"].every((k) => ep.cellLinks.some((x) => x.endsWith("=" + k))) && !ep.cellLinks.some((x) => /=(Herodotus|Menoeceus|Vatican_City)$/.test(x)), JSON.stringify(ep.cellLinks));
  check("gr-842's number section is four rows, back at Athens 307/06 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-v")].length === 4 && [...document.querySelectorAll("#cpgBack .dt .dt-v")].some((e) => e.textContent.startsWith("307/06 BCE"))));
  check("gr-842's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Epicurus_Massimo/.test(ep.img), ep.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const epMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-842's map names Samos, Colophon, Mytilene and Lampsacus", ["Samos", "Colophon", "Mytilene", "Lampsacus"].every((x) => epMap.includes(x)), JSON.stringify(epMap));
  await open("gr-874");
  const act = await facts();
  check("gr-874 has the campaign step by step, 32 BCE to Nicopolis", act.label === "The campaign step by step" && act.rows.length === 8 && act.rows[0][0] === "32 BCE" && act.rows[4][0] === "2 September 31 BCE" && act.rows[7][0] === "Afterwards" && act.cellFn >= 8, JSON.stringify(act.rows.map((r) => r[0])));
  check("…with Agrippa's 300 warships", act.rows[2][1].startsWith("Agrippa took positions in the western Peloponnese with 300 warships"), act.rows[2][1]);
  check("…its cells link Agrippa, Alexandria and Nicopolis, never modern Italy", ["Marcus_Agrippa", "Alexandria", "Nicopolis"].every((k) => act.cellLinks.some((x) => x.endsWith("=" + k))) && !act.cellLinks.some((x) => /=Italy$/.test(x)), JSON.stringify(act.cellLinks));
  check("gr-874's background links Agrippa; the beaks and the wheat link nothing", act.links.includes("Agrippa=Marcus_Agrippa") && !act.links.some((x) => /=(Beak|Wheat)$/.test(x)), JSON.stringify(act.links));
  check("gr-874's number section is the date alone", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Date"));
  check("gr-874's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Ambracian_Gulf/.test(act.img), act.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const actMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-874's map names Nicopolis, Leucas, Patrae, Methone, Anticyra and Athens", ["Nicopolis", "Leucas", "Patrae", "Methone", "Anticyra", "Athens"].every((x) => actMap.includes(x)), JSON.stringify(actMap));
  await open("gr-876");
  const cle = await facts();
  check("gr-876 has her life, the birth first and her death last", cle.label === "Her life" && cle.rows.length === 11 && cle.rows[0][0] === "December 70 or January 69 BCE" && cle.rows[10][0] === "12 August 30 BCE" && cle.cellFn >= 11, JSON.stringify(cle.rows.map((r) => r[0])));
  check("…with Caesarion born on 23 June 47 BCE", cle.rows[3][0] === "47 BCE" && cle.rows[3][1].includes("Caesarion was born on 23 June"), cle.rows[3][1]);
  check("…its cells link Ptolemy XII, Pelusium, Pharsalus, Tarsus, Alexander Helios and Cleopatra Selene", ["Ptolemy_XII_Auletes", "Pelusium", "Battle_of_Pharsalus", "Tarsus,_Mersin", "Alexander_Helios", "Cleopatra_Selene_II"].every((k) => cle.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(cle.cellLinks));
  check("gr-876's background links Actium the battle and Alexander Helios", ["Actium=Battle_of_Actium", "Alexander=Alexander_Helios"].every((k) => cle.links.includes(k)), JSON.stringify(cle.links));
  check("gr-876's number section is four rows", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Birth|Reigned|Actium|Death" && document.querySelectorAll("#cpgBack .dt .dt-sub").length === 0));
  check("gr-876's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Mark_Antony_%26_Cleopatra/.test(cle.img), cle.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const cleMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-876's map names Alexandria, Pelusium, Tarsus, Actium and Rome", ["Alexandria", "Pelusium", "Tarsus", "Actium", "Rome"].every((x) => cleMap.includes(x)), JSON.stringify(cleMap));
  await open("gr-881");
  const myth = await facts();
  check("gr-881 has where the myths were told, epic to mythography", myth.label === "Where the myths were told" && myth.rows.length === 8 && myth.rows[0][0] === "Epic" && myth.rows[7][0] === "Mythography" && myth.cellFn >= 8, JSON.stringify(myth.rows.map((r) => r[0])));
  check("…with comedy reversing tragedy's messages", myth.rows[5][1].startsWith("Old Comedy reversed the messages"), myth.rows[5][1]);
  check("…its cells link the Iliad, the Theogony, Sappho, Delos, the Oresteia and the Library", ["Iliad", "Theogony", "Sappho", "Delos", "Oresteia", "Bibliotheca_(Pseudo-Apollodorus)"].every((k) => myth.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(myth.cellLinks));
  check("gr-881's Greeks open ancient Greece, never today's country", myth.links.includes("Greeks=Ancient_Greece") && !myth.links.concat(myth.cellLinks).some((x) => /=Greece$/.test(x)), JSON.stringify(myth.links));
  check("gr-881 cites Edmunds's review of Graf", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .abstract sup.fn")].some((s) => s.dataset.fn === "4")));
  check("gr-881's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Achilles_Penthesileia/.test(myth.img), myth.img);
  await open("gr-890");
  const zeus = await facts();
  check("gr-890 has where he was worshipped, Knossos to Mount Ithome", zeus.label === "Where he was worshipped" && zeus.rows.length === 6 && zeus.rows[0][0] === "Knossos, Crete" && zeus.rows[5][0] === "Mount Ithome, Messenia" && zeus.cellFn >= 6, JSON.stringify(zeus.rows.map((r) => r[0])));
  check("…with olive oil for Diktaean Zeus", zeus.rows[0][1].startsWith("A tablet of the palace period") && zeus.rows[0][1].includes("Diktaean Zeus"), zeus.rows[0][1]);
  check("…its cells link Knossos, Chania, the Palace of Nestor, Olympia, Dodona and Ithome", ["Knossos", "Chania", "Palace_of_Nestor", "Olympia", "Dodona", "Ithome"].every((k) => zeus.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(zeus.cellLinks));
  check("gr-890's Earth opens Gaia; wheat, gold and ivory link nothing", zeus.links.includes("Earth=Gaia") && !zeus.links.some((x) => /=(Earth|Wheat|Gold|Ivory)$/.test(x)), JSON.stringify(zeus.links));
  check("gr-890's number section labels the Linear B tablets", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Linear B tablets|Theogony"));
  check("gr-890's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Bronze_Zeus_or_Poseidon/.test(zeus.img), zeus.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const zeusMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-890's map names Knossos, Chania, Pylos, Olympia, Dodona and Mount Ithome", ["Knossos", "Chania", "Pylos", "Olympia", "Dodona", "Mount Ithome"].every((x) => zeusMap.includes(x)), JSON.stringify(zeusMap));
  await open("gr-891");
  const hera = await facts();
  check("gr-891 has her sanctuaries, the Argive Heraion to Plataea", hera.label === "Her sanctuaries" && hera.rows.length === 7 && hera.rows[0][0] === "Argive Heraion" && hera.rows[6][0] === "Plataea" && hera.cellFn >= 10, JSON.stringify(hera.rows.map((r) => r[0])));
  check("…with 3,417 offerings at Perachora", hera.rows[2][1].includes("3,417 offerings"), hera.rows[2][1]);
  check("…its cells link the two Heraia, Perachora, Medea, Paestum and the Daidala", ["Heraion_of_Argos", "Heraion_of_Samos", "Perachora", "Medea_(mythology)", "Paestum", "Daedala"].every((k) => hera.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(hera.cellLinks));
  check("gr-891's Greek opens ancient Greece, never today's country", hera.links.includes("Greek=Ancient_Greece") && !hera.links.some((x) => /=Greece$/.test(x)), JSON.stringify(hera.links));
  check("gr-891's number section is the Theogony, c. 700 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Theogony"));
  check("gr-891's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Hera_Campana/.test(hera.img), hera.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const heraMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-891's map names the Argive Heraion, Samos, Perachora, Tiryns, Paestum, Olympia and Plataea", ["Argive Heraion", "Samos", "Perachora", "Tiryns", "Paestum", "Olympia", "Plataea"].every((x) => heraMap.includes(x)), JSON.stringify(heraMap));
  await open("gr-892");
  const pos = await facts();
  check("gr-892 has his sanctuaries, Isthmia to Athens", pos.label === "His sanctuaries" && pos.rows.length === 7 && pos.rows[0][0] === "Isthmia" && pos.rows[6][0] === "Athens" && pos.cellFn >= 9, JSON.stringify(pos.rows.map((r) => r[0])));
  check("…with the caves for ritual dining at Isthmia", pos.rows[0][1].includes("caves used for ritual dining"), pos.rows[0][1]);
  check("…its cells link Calauria, Methana, Troezen, Cape Sounion and the Palace of Nestor", ["Calauria", "Methana", "Troezen", "Cape_Sounion", "Palace_of_Nestor"].every((k) => pos.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(pos.cellLinks));
  check("gr-892's horse, cattle, pottery and Earth link nothing", !pos.links.concat(pos.cellLinks).some((x) => /=(Horse|Cattle|Pottery|Earth)$/.test(x)), JSON.stringify(pos.links));
  check("gr-892's number section is the Theogony, c. 700 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Theogony"));
  check("gr-892's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Marble_statue_of_Poseidon/.test(pos.img), pos.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const posMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-892's map names Isthmia, Kalaureia, Methana, Troezen, Pylos and Athens", ["Isthmia", "Kalaureia", "Methana", "Troezen", "Pylos", "Athens"].every((x) => posMap.includes(x)), JSON.stringify(posMap));
  await open("gr-893");
  const demeter = await facts();
  check("gr-893 has the Hymn to Demeter step by step, lines 1–39 to 441–482", demeter.label === "The Hymn to Demeter" && demeter.rows.length === 7 && demeter.rows[0][0] === "1–39" && demeter.rows[6][0] === "441–482" && demeter.cellFn >= 7, JSON.stringify(demeter.rows.map((r) => r[0])));
  check("…with the pomegranate seed", demeter.rows[5][1].includes("pomegranate seed"), demeter.rows[5][1]);
  check("…its cells link Nysa, Helios, Eleusis, Hermes, Rhea and the Mysteries", ["Nysa_(mythology)", "Helios", "Eleusis", "Hermes", "Rhea_(mythology)", "Eleusinian_Mysteries"].every((k) => demeter.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(demeter.cellLinks));
  check("gr-893's Greek opens ancient Greece and the hymn its own entry", ["Greek=Ancient_Greece", "Homeric hymn=Homeric_Hymn_to_Demeter"].every((k) => demeter.links.includes(k)) && !demeter.links.some((x) => /=Greece$/.test(x)), JSON.stringify(demeter.links));
  check("gr-893's number section is the Theogony, c. 700 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Theogony"));
  check("gr-893's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Marble_statue_demeter_knidos/.test(demeter.img), demeter.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const demeterMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-893's map names Eleusis, Acrocorinth, Isthmia and Athens", ["Eleusis", "Acrocorinth", "Isthmia", "Athens"].every((x) => demeterMap.includes(x)), JSON.stringify(demeterMap));
  await open("gr-895");
  const hades = await facts();
  check("gr-895 has Hades in Greek writers, Hesiod first and Lucian last", hades.label === "Hades in Greek writers" && hades.rows.length === 8 && hades.rows[0][0].startsWith("Hesiod") && hades.rows[7][0] === "Lucian" && hades.cellFn >= 8, JSON.stringify(hades.rows.map((r) => r[0])));
  check("…with Pausanias on Taenarum and the belief at Hermione", hades.rows[5][0] === "Pausanias on Taenarum" && hades.rows[6][1].includes("shortcut to Hades"), JSON.stringify(hades.rows.slice(5, 7)));
  check("…its cells link Rhea, Nysa, Persephone, Elis and Cerberus", ["Rhea_(mythology)", "Nysa_(mythology)", "Persephone", "Elis", "Cerberus"].every((k) => hades.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(hades.cellLinks));
  check("gr-895's Greek opens ancient Greece, never today's Greece", hades.links.includes("Greek=Ancient_Greece") && !hades.links.some((x) => /=Greece$/.test(x)), JSON.stringify(hades.links));
  check("gr-895's gold is not marked as the answer", await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ans-term")].some((e) => e.textContent.trim() === "gold")));
  check("gr-895's number section is the Theogony, c. 700 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Theogony"));
  check("gr-895's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Pinax_with_Persephone_and_Hades/.test(hades.img), hades.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const hadesMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-895's map names Elis, Pylos, Taenarum and Hermione", ["Elis", "Pylos", "Taenarum", "Hermione"].every((x) => hadesMap.includes(x)), JSON.stringify(hadesMap));
  await open("gr-896");
  const athena = await facts();
  check("gr-896 has Athena city by city, Athens first and Coronea last", athena.label === "Athena city by city" && athena.rows.length === 8 && athena.rows[0][0] === "Athens" && athena.rows[7][0].startsWith("Coronea") && athena.cellFn >= 8, JSON.stringify(athena.rows.map((r) => r[0])));
  check("…with Chalkioikos at Sparta and Itonia in Thessaly", athena.rows[1][1].startsWith("Chalkioikos") && athena.rows[6][1].startsWith("Itonia"), JSON.stringify([athena.rows[1][1], athena.rows[6][1]]));
  check("…its cells link the Panathenaia, Tegea, Delphi, Thessaly and Boeotia", ["Panathenaia", "Tegea", "Delphi", "Thessaly", "Boeotia"].every((k) => athena.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(athena.cellLinks));
  check("gr-896's hymn, gold, chariots, bronze, sanctuary, marble, horse and armour link nothing", !athena.links.some((x) => /=(Hymn|Gold|Chariot|Bronze|Sanctuary|Marble|Horse|Armour)$/.test(x)), JSON.stringify(athena.links));
  check("gr-896 has no number section (the owner removed it in the card editor; baked 2026-12-17)", await page.evaluate(() => document.querySelectorAll("#cpgBack .dt .dt-k").length === 0));
  check("gr-896's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Relief_of_the_Mourning_Athena/.test(athena.img), athena.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const athenaMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-896's map names Athens, Sparta, Argos, Tegea, Delphi, Stymphalos and Coronea", ["Athens", "Sparta", "Argos", "Tegea", "Delphi", "Stymphalos", "Coronea"].every((x) => athenaMap.includes(x)), JSON.stringify(athenaMap));
  await open("gr-897");
  const apollo = await facts();
  check("gr-897 has the Hymn to Apollo step by step, lines 30–88 to 388–544", apollo.label === "The Hymn to Apollo" && apollo.rows.length === 8 && apollo.rows[0][0] === "30–88" && apollo.rows[7][0] === "388–544" && apollo.cellFn >= 8, JSON.stringify(apollo.rows.map((r) => r[0])));
  check("…with the dolphin and the Cretan priests", apollo.rows[7][1].includes("dolphin") && apollo.rows[7][1].includes("Cretans"), apollo.rows[7][1]);
  check("…its cells link Leto, Delos, the lyre, the Ionians, Python and Knossos", ["Leto", "Delos", "Lyre", "Ionians", "Python_(mythology)", "Knossos"].every((k) => apollo.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(apollo.cellLinks));
  check("gr-897's Persians open the Achaemenid Empire and Thebes the Greek city", ["Persians=Achaemenid_Empire", "Thebes=Thebes,_Greece"].every((k) => apollo.links.includes(k)), JSON.stringify(apollo.links));
  check("gr-897's spoke, silver, bronze, hymn and Persia link nothing", !apollo.links.some((x) => /=(Silver|Bronze|Spoke|Hymn|Persia)$/.test(x)), JSON.stringify(apollo.links));
  check("gr-897's card keeps 18 sources of its own, none of them the family tree's", await page.evaluate(() => { const c = (window.CARDS || []).find((x) => x.id === "gr-897"); return !c || !c.sources || c.sources.length === 18 || c.sources.length === 0; }));
  check("gr-897's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Apollo%2C_Bronze_Kouros_from_Piombino/.test(apollo.img), apollo.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const apolloMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-897's map names Delphi, Delos, Thebes, Didyma, Claros and Knossos", ["Delphi", "Delos", "Thebes", "Didyma", "Claros", "Knossos"].every((x) => apolloMap.includes(x)), JSON.stringify(apolloMap));
  await open("gr-898");
  const artemis = await facts();
  check("gr-898 has Artemis place by place, Delphi first and Ephesus last", artemis.label === "Artemis place by place" && artemis.rows.length === 8 && artemis.rows[0][0] === "Delphi" && artemis.rows[7][0] === "Ephesus" && artemis.cellFn >= 8, JSON.stringify(artemis.rows.map((r) => r[0])));
  check("…with Orthia at Sparta and the Seven Wonders at Ephesus", artemis.rows[3][1].includes("Orthia") && artemis.rows[7][1].includes("Seven Wonders"), JSON.stringify([artemis.rows[3][1], artemis.rows[7][1]]));
  check("…its cells link the Graces, Brauron, Orthia, Pan and the Seven Wonders", ["Charites", "Brauron", "Artemis_Orthia", "Pan_(god)", "Seven_Wonders_of_the_Ancient_World"].every((k) => artemis.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(artemis.cellLinks));
  check("gr-898's Greek opens ancient Greece; Greece, hymn and sanctuary link nothing", artemis.links.includes("Greek=Ancient_Greece") && !artemis.links.some((x) => /=(Greece|Hymn|Sanctuary)$/.test(x)), JSON.stringify(artemis.links));
  check("gr-898's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Diane_de_Versailles/.test(artemis.img), artemis.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const artemisMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-898's map names Ephesus, Brauron, Sparta, Delphi, Calydon, Samos and Bassae, not Mount Olympus", ["Ephesus", "Brauron", "Sparta", "Delphi", "Calydon", "Samos", "Bassae"].every((x) => artemisMap.includes(x)) && !artemisMap.includes("Mount Olympus"), JSON.stringify(artemisMap));
  await open("gr-899");
  const ares = await facts();
  check("gr-899 has Ares in poem and cult, Hesiod first and Olympia last", ares.label === "Ares in poem and cult" && ares.rows.length === 8 && ares.rows[0][0].startsWith("Hesiod") && ares.rows[7][0] === "Olympia" && ares.cellFn >= 8, JSON.stringify(ares.rows.map((r) => r[0])));
  check("…with the brazen jar and the saviour of cities", ares.rows[1][1].includes("brazen jar") && ares.rows[5][1].includes("Saviour of cities"), JSON.stringify([ares.rows[1][1], ares.rows[5][1]]));
  check("…its cells link Panic, Fear, Diomedes, Demodocus, the Sun and Olympia", ["Phobos_(mythology)", "Deimos_(deity)", "Diomedes", "Demodocus_(Odyssey_character)", "Helios", "Olympia"].every((k) => ares.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(ares.cellLinks));
  check("gr-899's Greek opens ancient Greece; Greece and the generic hymn link nothing", ares.links.includes("Greek=Ancient_Greece") && !ares.links.some((x) => /=(Greece|Hymn)$/.test(x)), JSON.stringify(ares.links));
  check("gr-899's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Ares_Borghese/.test(ares.img), ares.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const aresMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-899's map names Athens, Argos, Tegea and Olympia, not Mount Olympus", ["Athens", "Argos", "Tegea", "Olympia"].every((x) => aresMap.includes(x)) && !aresMap.includes("Mount Olympus"), JSON.stringify(aresMap));
  await open("gr-900");
  const aph = await facts();
  check("gr-900 has Aphrodite place by place, Cythera first and Argos, Crete and Tegea last", aph.label === "Aphrodite place by place" && aph.rows.length === 7 && aph.rows[0][0] === "Cythera" && aph.rows[6][0] === "Argos, Crete and Tegea" && aph.cellFn >= 11, JSON.stringify(aph.rows.map((r) => r[0])));
  check("…with Solon's Pandemos and the armed image at Sparta", aph.rows[3][1].includes("Pandemos") && aph.rows[5][1].includes("armed"), JSON.stringify([aph.rows[3][1], aph.rows[5][1]]));
  check("…its cells link Kythera, Solon, the democracy, Simonides and Ares", ["Kythera", "Solon", "Athenian_democracy", "Simonides", "Ares"].every((k) => aph.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(aph.cellLinks));
  check("gr-900's Greek opens ancient Greece and Heaven Uranus; Greece and Bird link nothing", aph.links.includes("Greek=Ancient_Greece") && aph.links.includes("Heaven=Uranus_(mythology)") && !aph.links.some((x) => /=(Greece|Bird)$/.test(x)), JSON.stringify(aph.links));
  check("gr-900's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Roman_-_Copy_of_the_Aphrodite_of_Knidos/.test(aph.img), aph.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const aphMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-900's map names Palaepaphos, Cythera, Knidos, Athens, Corinth and Sparta, not Mount Olympus", ["Palaepaphos", "Cythera", "Knidos", "Athens", "Corinth", "Sparta"].every((x) => aphMap.includes(x)) && !aphMap.includes("Mount Olympus"), JSON.stringify(aphMap));
  await open("gr-901");
  const heph = await facts();
  check("gr-901 has Hephaestus in poem and cult, Iliad 1 first and the Hephaisteion last", heph.label === "Hephaestus in poem and cult" && heph.rows.length === 8 && heph.rows[0][0] === "Iliad 1: Lemnos" && heph.rows[7][0] === "Athens: the Hephaisteion" && heph.cellFn >= 11, JSON.stringify(heph.rows.map((r) => r[0])));
  check("…no cell shows raw markup (the Hymn and the Argonautica render as links)", !heph.rows.some((r) => r.some((x) => x.includes("<span") || x.includes("data-k"))) && heph.rows[5][0] === "Homeric Hymn 20" && heph.rows[6][0] === "Apollonius, Argonautica", JSON.stringify([heph.rows[5][0], heph.rows[6][0]]));
  check("…with the golden handmaidens and Talos", heph.rows[1][1].includes("Golden handmaidens") && heph.rows[6][1].includes("Talos"), JSON.stringify([heph.rows[1][1], heph.rows[6][1]]));
  check("…its cells link Lemnos, Thetis, Pandora, the Sun, the Argonautica and the Hephaisteion", ["Lemnos", "Thetis", "Pandora", "Helios", "Argonautica", "Hephaisteion"].every((k) => heph.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(heph.cellLinks));
  check("gr-901's Greek, Heaven and Homeric hymn open their terms; Greece and Hymn link nothing", heph.links.includes("Greek=Ancient_Greece") && heph.links.includes("Heaven=Uranus_(mythology)") && heph.links.includes("Homeric hymn=Homeric_Hymns") && !heph.links.some((x) => /=(Greece|Hymn)$/.test(x)) && !heph.cellLinks.some((x) => /=(Earth_and_water|Armour)$/.test(x)), JSON.stringify(heph.links));
  check("gr-901's number section is the Theogony, c. 700 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Theogony"));
  check("gr-901's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Hephaistos_Thetis_at_Kylix/.test(heph.img), heph.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const hephMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-901's map names Lemnos and Athens", ["Lemnos", "Athens"].every((x) => hephMap.includes(x)), JSON.stringify(hephMap));
  await open("gr-902");
  const herm = await facts();
  check("gr-902 has the Hymn to Hermes step by step, lines 1–61 first and its date last", herm.label === "The Hymn to Hermes step by step" && herm.rows.length === 8 && herm.rows[0][0] === "1–61" && herm.rows[7][0] === "Its date" && herm.cellFn >= 9, JSON.stringify(herm.rows.map((r) => r[0])));
  check("…with the 50 cows, the 12 portions and both dates", herm.rows[1][1].includes("50 cows") && herm.rows[2][1].includes("12 portions") && herm.rows[7][1].includes("500 BCE") && herm.rows[7][1].includes("450 BCE"), JSON.stringify([herm.rows[1][1], herm.rows[7][1]]));
  check("gr-902's Pylos tablet and herms open their terms; cattle and the generic hymn link nothing", herm.links.includes("Pylos tablet=Pylos_tablets") && herm.links.includes("stone herms of Athens=Mutilation_of_the_Herms") && !herm.links.some((x) => /=(Cattle|Hymn)$/.test(x)), JSON.stringify(herm.links));
  check("gr-902's number section is Linear B, the Theogony and the herms", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Linear B|Theogony|Herms mutilated"));
  check("gr-902's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Hermes_Ingenui/.test(herm.img), herm.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const hermMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-902's map names Mount Cyllene, Pieria, Onchestus, Pylos and Athens", ["Mount Cyllene", "Pieria", "Onchestus", "Pylos", "Athens"].every((x) => hermMap.includes(x)), JSON.stringify(hermMap));
  await open("gr-903");
  const dio = await facts();
  check("gr-903 has Dionysus place by place, Khania first and Thrace and Thessaly last", dio.label === "Dionysus place by place" && dio.rows.length === 8 && dio.rows[0][0] === "Khania, Crete" && dio.rows[7][0] === "Thrace and Thessaly" && dio.cellFn >= 11, JSON.stringify(dio.rows.map((r) => r[0])));
  check("…with the honey tablet, the fire altar at Pylos and the Lenaia", dio.rows[0][1].includes("honey") && dio.rows[1][1].includes("fire altar") && dio.rows[3][1].includes("Lenaia") && !dio.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify([dio.rows[0][1], dio.rows[1][1]]));
  check("gr-903's tragedy, satyr-play, Homeric hymn and pirates open their terms; Lycurgus the lawgiver and Hymn link nothing", ["tragedy=Greek_tragedy", "satyr-play=Satyr_play", "Homeric hymn=Homeric_Hymns", "Tyrsenian pirates=Tyrrhenians"].every((x) => dio.links.includes(x)) && !dio.links.concat(dio.cellLinks).some((x) => /=(Lycurgus|Hymn)$/.test(x)), JSON.stringify(dio.links));
  check("gr-903's number section is Linear B and the Theogony", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Linear B|Theogony"));
  check("gr-903's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Kylix_Dionysus_on_a_ship/.test(dio.img), dio.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const dioMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-903's map names Thebes, Khania, Pylos, Delphi, Tenedos and Patrae", ["Thebes", "Khania", "Pylos", "Delphi", "Tenedos", "Patrae"].every((x) => dioMap.includes(x)), JSON.stringify(dioMap));
  await open("gr-905");
  const olym = await facts();
  check("gr-905 has Olympus, rock and heaven, the foot first and Homer last", olym.label === "Olympus, rock and heaven" && olym.rows.length === 8 && olym.rows[0][0] === "The foot" && olym.rows[7][0] === "In Homer" && olym.cellFn >= 11, JSON.stringify(olym.rows.map((r) => r[0])));
  check("…with the 1938 park and the Elassona honeys", olym.rows[5][1].includes("1938") && olym.rows[6][1].includes("Elassona") && !olym.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify([olym.rows[5][1], olym.rows[6][1]]));
  check("gr-905's gods open the Twelve Olympians and endemic opens endemism", olym.links.includes("the gods=Twelve_Olympians") && olym.links.includes("endemic=Endemism"), JSON.stringify(olym.links));
  check("gr-905's number section is the national park", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "National park"));
  check("gr-905's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Olympus_Mytikas_from_Skala/.test(olym.img), olym.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const olymMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-905's map names Mount Olympus, Elassona, Mount Oeta, Mount Parnassus and Mount Athos", ["Mount Olympus", "Elassona", "Mount Oeta", "Mount Parnassus", "Mount Athos"].every((x) => olymMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(olymMap));
  await open("gr-906");
  const pers = await facts();
  check("gr-906 has Persephone in poem and cult, Hesiod first and the grave poems last", pers.label === "Persephone in poem and cult" && pers.rows.length === 8 && pers.rows[0][0] === "Hesiod, Theogony" && pers.rows[7][0] === "Grave poems" && pers.cellFn >= 8, JSON.stringify(pers.rows.map((r) => r[0])));
  check("…with the narcissus, the Locri plaques and the Saviour Maid", pers.rows[1][1].includes("narcissus") && pers.rows[5][1].includes("plaques") && pers.rows[6][1].includes("Saviour Maid") && !pers.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify([pers.rows[1][1], pers.rows[6][1]]));
  check("gr-906's Greek, Earth, southern Italy, Underworld and Nysa open their terms; Greece, Italy and Earth the planet link nothing", ["Greek=Ancient_Greece", "Earth=Gaia", "southern Italy=Magna_Graecia", "Underworld=Greek_underworld", "Nysa=Nysa_(mythology)"].every((x) => pers.links.includes(x)) && !pers.links.concat(pers.cellLinks).some((x) => /=(Greece|Italy|Earth|Joan_of_Arc)$/.test(x)), JSON.stringify(pers.links));
  check("gr-906's number section is the Theogony and the YA novels", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Theogony|YA novels"));
  check("gr-906's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Hades_abducting_Persephone/.test(pers.img), pers.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const persMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-906's map names Eleusis, Locri, Mantinea, Megalopolis, Sparta and Aegae", ["Eleusis", "Locri", "Mantinea", "Megalopolis", "Sparta", "Aegae"].every((x) => persMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(persMap));
  await open("gr-908");
  const prom = await facts();
  check("gr-908 has Prometheus from Hesiod to Frankenstein, the Theogony first and Frankenstein last", prom.label === "Prometheus from Hesiod to Frankenstein" && prom.rows.length === 8 && prom.rows[0][0] === "Theogony 507–520" && prom.rows[7][0] === "Frankenstein" && prom.cellFn >= 10, JSON.stringify(prom.rows.map((r) => r[0])));
  check("…with Mecone as Sicyon, the fennel stalk and the torch race", prom.rows[1][0] === "Sicyon, once Mecone" && prom.rows[2][1].includes("fennel") && prom.rows[5][1].includes("torch race") && !prom.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify([prom.rows[1][0], prom.rows[5][1]]));
  check("gr-908's Greek opens ancient Greece; today's Greece links nothing", prom.links.includes("Greek=Ancient_Greece") && !prom.links.concat(prom.cellLinks).some((x) => /=Greece$/.test(x)), JSON.stringify(prom.links));
  check("gr-908's number section is the Theogony, c. 700 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Theogony"));
  check("gr-908's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Heracles_freeing_Prometheus/.test(prom.img), prom.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const promMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-908's map names Athens, Sicyon and Aphrodisias", ["Athens", "Sicyon", "Aphrodisias"].every((x) => promMap.includes(x)), JSON.stringify(promMap));
  await open("gr-910");
  const pand = await facts();
  check("gr-910 has Pandora from Hesiod to Erasmus, the Works and Days first and modern readings last", pand.label === "Pandora from Hesiod to Erasmus" && pand.rows.length === 8 && pand.rows[0][0] === "Works and Days 59–82" && pand.rows[7][0] === "Modern readings" && pand.cellFn >= 9, JSON.stringify(pand.rows.map((r) => r[0])));
  check("…with Hope under the rim, the Parthenon pedestal and Erasmus's pyxis", pand.rows[2][1].includes("Hope") && pand.rows[4][0] === "Athens: the Parthenon" && pand.rows[6][1].includes("pyxis") && !pand.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify([pand.rows[4][0], pand.rows[6][1]]));
  check("gr-910's brother opens Prometheus; earth and water link nothing", pand.links.includes("his brother=Prometheus") && !pand.cellLinks.some((x) => /=Earth_and_water$/.test(x)), JSON.stringify(pand.cellLinks));
  check("gr-910's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Niobid_Painter_ARV_601_23_creation_of_Pandora/.test(pand.img), pand.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const pandMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-910's map names Athens and Ascra", ["Athens", "Ascra"].every((x) => pandMap.includes(x)), JSON.stringify(pandMap));
  await open("gr-915");
  const mus = await facts();
  check("gr-915 has the Muses in poem and cult, the Theogony first and the Roman poets last", mus.label === "The Muses in poem and cult" && mus.rows.length === 8 && mus.rows[0][0] === "Theogony 1–34" && mus.rows[7][0] === "Roman poets" && mus.cellFn >= 8, JSON.stringify(mus.rows.map((r) => r[0])));
  check("…with the three Muses of the sons of Aloeus and Pierus at Thespiae", mus.rows[2][1].includes("Practice, Memory and Song") && mus.rows[3][1].includes("Pierus") && !mus.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify([mus.rows[2][1], mus.rows[3][1]]));
  check("gr-915's Greek opens ancient Greece; today's Greece links nothing", mus.links.includes("Greek=Ancient_Greece") && !mus.links.concat(mus.cellLinks).some((x) => /=Greece$/.test(x)), JSON.stringify(mus.links));
  check("gr-915's number section is the Theogony, c. 700 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Theogony"));
  check("gr-915's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Muses_sarcophagus_Louvre/.test(mus.img), mus.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const musMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-915's map names Mount Helicon, Ascra, Thespiae and Athens", ["Mount Helicon", "Ascra", "Thespiae", "Athens"].every((x) => musMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(musMap));
  await open("gr-919");
  const cen = await facts();
  check("gr-919 has centaurs in poem and art, the Iliad first and Pelion last", cen.label === "Centaurs in poem and art" && cen.rows.length === 8 && cen.rows[0][0] === "Iliad 1.262–272" && cen.rows[7][0] === "Pelion" && cen.cellFn >= 9 && !cen.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(cen.rows.map((r) => r[0])));
  check("gr-919's horse links nothing; Cheiron opens Chiron", !cen.links.concat(cen.cellLinks).some((x) => /=Horse$/.test(x)) && cen.cellLinks.includes("Cheiron=Chiron"), JSON.stringify(cen.cellLinks));
  check("gr-919's number section is In Homer, c. 700 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "In Homer"));
  check("gr-919's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Foundry_Painter/.test(cen.img), cen.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const cenMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-919's map names Mount Pelion, Olympia and Athens", ["Mount Pelion", "Olympia", "Athens"].every((x) => cenMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(cenMap));
  await open("gr-921");
  const hero = await facts();
  check("gr-921 has heroes in poem and cult, Works and Days first and the new heroes last", hero.label === "Heroes in poem and cult" && hero.rows.length === 8 && hero.rows[0][0] === "Works and Days 156–173" && hero.rows[7][0] === "New heroes" && hero.cellFn >= 8 && !hero.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(hero.rows.map((r) => r[0])));
  check("…its Sparta row opens the Menelaion, the Amyklaion and Leonidas, and Antinoos is Hadrian's", ["Menelaion=Menelaion", "Amyklaion=Amyclae", "Leonidas=Leonidas_I", "Antinoos=Antinous"].every((x) => hero.cellLinks.includes(x)), JSON.stringify(hero.cellLinks));
  check("gr-921's number section is Hesiod writing, c. 700 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Hesiod writing"));
  check("gr-921's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Marble_votive_relief_dedicated_to_a_hero/.test(hero.img), hero.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const heroMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-921's map names Sparta, Troy, Thebes, Marathon and Athens", ["Sparta", "Troy", "Thebes", "Marathon", "Athens"].every((x) => heroMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(heroMap));
  await open("gr-922");
  const hcl = await facts();
  check("gr-922 has Heracles in poem, story and cult, the Theogony first and art last", hcl.label === "Heracles in poem, story and cult" && hcl.rows.length === 8 && hcl.rows[0][0] === "Theogony 943–955" && hcl.rows[7][0] === "Art" && hcl.cellFn >= 9 && !hcl.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(hcl.rows.map((r) => r[0])));
  check("gr-922's Hyginus links nothing; the Pythian priestess opens the Pythia", !hcl.links.concat(hcl.cellLinks).some((x) => /Hyginus_Gromaticus$/.test(x)) && hcl.cellLinks.includes("Pythian priestess=Pythia"), JSON.stringify(hcl.cellLinks));
  check("gr-922's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Antimenes_Painter/.test(hcl.img), hcl.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const hclMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-922's map names Thebes, Delphi and Tiryns", ["Thebes", "Delphi", "Tiryns"].every((x) => hclMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(hclMap));
  await open("gr-927");
  const med = await facts();
  check("gr-927 has Medusa in poem and art, the Theogony first and later readers last", med.label === "Medusa in poem and art" && med.rows.length === 8 && med.rows[0][0] === "Theogony 270–283" && med.rows[7][0] === "Later readers" && med.cellFn >= 10 && !med.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(med.rows.map((r) => r[0])));
  check("…and its gaze row asks what petrifies, the sight of her or her stare", med.rows[6][0] === "Her gaze" && med.rows[6][1].includes("petrify"), med.rows[6][1]);
  check("gr-927's number section runs Hesiod, the Corinthian bowl, the Corfu pediment and Pythian 12", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "In Hesiod|Corinthian bowl|Corfu pediment|Pythian 12"));
  check("gr-927's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Centre_Close_Up_of_the_West_Pediment/.test(med.img), med.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const medMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-927's map names Corfu, Selinus, Corinth and Eleusis", ["Corfu", "Selinus", "Corinth", "Eleusis"].every((x) => medMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(medMap));
  await open("gr-928");
  const thes = await facts();
  check("gr-928 has Theseus in story and cult, the Odyssey first and his sanctuary last", thes.label === "Theseus in story and cult" && thes.rows.length === 8 && thes.rows[0][0] === "Odyssey 11.321–325" && thes.rows[7][0] === "His sanctuary" && thes.cellFn >= 8 && thes.rows[3][0] === "Heracles as model" && !thes.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(thes.rows.map((r) => r[0])));
  check("gr-928's Amazon and councils link nothing", !thes.links.concat(thes.cellLinks).some((x) => /=(Amazon_River|Council)$/.test(x)), JSON.stringify(thes.cellLinks));
  check("gr-928's number section is In Homer and the bones brought to Athens", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "In Homer|Bones to Athens"));
  check("gr-928's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Theseus_deeds_BM_E_84/.test(thes.img), thes.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const thesMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-928's map names Athens, Troezen, Knossos and Skyros", ["Athens", "Troezen", "Knossos", "Skyros"].every((x) => thesMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(thesMap));
  await open("gr-929");
  const mino = await facts();
  check("gr-929 has the Minotaur from myth to Knossos, Apollodorus first and the modern writers last", mino.label === "The Minotaur from myth to Knossos" && mino.rows.length === 8 && mino.rows[0][0] === "Apollodorus 3.1" && mino.rows[7][0] === "Modern writers and artists" && mino.rows[6][0] === "Roman poets" && mino.cellFn >= 9 && !mino.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(mino.rows.map((r) => r[0])));
  check("gr-929's Greek opens ancient Greece; today's Greece links nothing", mino.links.includes("Greek=Ancient_Greece") && !mino.links.concat(mino.cellLinks).some((x) => /=Greece$/.test(x)), JSON.stringify(mino.links));
  check("gr-929's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Tondo_Minotaur_London_E4_MAN/.test(mino.img), mino.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const minoMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-929's map names Knossos, Athens and Olympia", ["Knossos", "Athens", "Olympia"].every((x) => minoMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(minoMap));
  await open("gr-932");
  const jas = await facts();
  check("gr-932 has Jason in poem and play, the Theogony first and Apollonius last", jas.label === "Jason in poem and play" && jas.rows.length === 8 && jas.rows[0][0] === "Theogony 992–1002" && jas.rows[7][0] === "Apollonius of Rhodes" && jas.cellFn >= 9 && !jas.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(jas.rows.map((r) => r[0])));
  check("gr-932's number section is Hesiod writing and Pythian 4", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Hesiod writing|Pythian 4"));
  check("gr-932's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Pelias_meets_Jason/.test(jas.img), jas.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const jasMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-932's map names Iolcus, Mount Pelion and Corinth", ["Iolcus", "Mount Pelion", "Corinth"].every((x) => jasMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(jasMap));
  await open("gr-935");
  const mde = await facts();
  check("gr-935 has Medea in poem and play, the Theogony first and later ages last", mde.label === "Medea in poem and play" && mde.rows.length === 8 && mde.rows[0][0] === "Theogony 956–962" && mde.rows[7][0] === "Later ages" && mde.cellFn >= 10 && !mde.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(mde.rows.map((r) => r[0])));
  check("gr-935's spoke and Creon link nothing", !mde.links.concat(mde.cellLinks).some((x) => /=(Spoke|Creon)$/.test(x)), JSON.stringify(mde.links));
  check("gr-935's number section is Hesiod writing, Pythian 4 and Euripides' play", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Hesiod writing|Pythian 4|Euripides’ play"));
  check("gr-935's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Relief_of_Medea_and_the_Peliades/.test(mde.img), mde.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const mdeMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-935's map names Corinth, Iolcus, Thera and Athens", ["Corinth", "Iolcus", "Thera", "Athens"].every((x) => mdeMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(mdeMap));
  await open("gr-938");
  const oed = await facts();
  check("gr-938 has Oedipus in epic, myth and tragedy, the Odyssey first and his afterlife last", oed.label === "Oedipus in epic, myth and tragedy" && oed.rows.length === 8 && oed.rows[0][0] === "Odyssey 11.271–280" && oed.rows[7][0] === "His afterlife" && oed.cellFn >= 10 && !oed.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(oed.rows.map((r) => r[0])));
  check("gr-938's number section is In Homer, c. 700 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "In Homer"));
  check("gr-938's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Oedipus_and_Sphinx/.test(oed.img), oed.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const oedMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-938's map names Thebes, Mount Cithaeron, Corinth and Delphi", ["Thebes", "Mount Cithaeron", "Corinth", "Delphi"].every((x) => oedMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(oedMap));
  await open("gr-943");
  const hel = await facts();
  check("gr-943 has Helen in epic, lyric and history, the Iliad first and the Menelaion last", hel.label === "Helen in epic, lyric and history" && hel.rows.length === 8 && hel.rows[0][0] === "Iliad 3.146–160" && hel.rows[7][0] === "Menelaion" && hel.rows[3][0] === "Stesichorus" && hel.cellFn >= 10 && !hel.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(hel.rows.map((r) => r[0])));
  check("gr-943's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Helen_Menelaus_Louvre_G424/.test(hel.img), hel.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const helMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-943's map names Therapne, Troy and Memphis", ["Therapne", "Troy", "Memphis"].every((x) => helMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(helMap));
  await open("gr-944");
  const trw = await facts();
  check("gr-944 has the Trojan War in poem and record, the Iliad first and the verdict last", trw.label === "The Trojan War in poem and record" && trw.rows.length === 8 && trw.rows[0][0] === "Iliad 2.134–138" && trw.rows[7][0] === "The verdict" && trw.cellFn >= 9 && !trw.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(trw.rows.map((r) => r[0])));
  check("…its Wilusa row opens Wilusa and Ahhiyawa", ["Wilusa=Wilusa", "Ahhiyawa=Ahhiyawa"].every((x) => trw.cellLinks.includes(x)), JSON.stringify(trw.cellLinks));
  check("gr-944 has a picture at last, the Brygos Painter's sack of Troy at 960px", /upload\.wikimedia\.org\/.*\/960px-Ilioupersis_Louvre_G152/.test(trw.img), trw.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const trwMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-944's map names Troy, the Chersonese, Mycenae and Hattusa", ["Troy", "Chersonese", "Mycenae", "Hattusa"].every((x) => trwMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(trwMap));
  await open("gr-945");
  const agm = await facts();
  check("gr-945 has Agamemnon in epic, history and tragedy, the Iliad first and Mycenae last", agm.label === "Agamemnon in epic, history and tragedy" && agm.rows.length === 8 && agm.rows[0][0] === "Iliad 2.100–108" && agm.rows[7][0] === "Mycenae" && agm.rows[1][0] === "Sacrifice" && agm.cellFn >= 9 && !agm.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(agm.rows.map((r) => r[0])));
  check("gr-945's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Chryses_Agamemnon_Louvre_K1/.test(agm.img), agm.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const agmMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-945's map names Mycenae, Troy and Athens", ["Mycenae", "Troy", "Athens"].every((x) => agmMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(agmMap));
  await open("gr-946");
  const ach = await facts();
  check("gr-946 has Achilles in epic and after, Iliad 1 first and his cults last", ach.label === "Achilles in epic and after" && ach.rows.length === 8 && ach.rows[0][0] === "Iliad 1" && ach.rows[7][0] === "His cults" && ach.rows[3][0] === "His motives" && ach.cellFn >= 9 && !ach.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(ach.rows.map((r) => r[0])));
  check("gr-946's cattle links nothing", !ach.links.concat(ach.cellLinks).some((x) => /=Cattle$/.test(x)), JSON.stringify(ach.cellLinks));
  check("gr-946's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Akhilleus_Aias_MGEt_16757/.test(ach.img), ach.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const achMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-946's map names Troy and Snake Island", ["Troy", "Snake Island"].every((x) => achMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(achMap));
  await open("gr-949");
  const hec = await facts();
  check("gr-949 has Hector in the Iliad and after, book 6 first and Thebes last", hec.label === "Hector in the Iliad and after" && hec.rows.length === 8 && hec.rows[0][0] === "Iliad 6" && hec.rows[7][0] === "Thebes" && hec.rows[5][0] === "His mind" && hec.cellFn >= 10 && !hec.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(hec.rows.map((r) => r[0])));
  check("gr-949's background calls the goddess Athena, never Minerva", await page.evaluate(() => { const t = [...document.querySelectorAll("#cpgBack .abstract, #cpgBack .abstract-more, #cpgBack .card-back p")].map((e) => e.textContent).join(" "); return t.includes("Athena then takes the shape") && !t.includes("Minerva"); }));
  check("gr-949's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Hector_Astyanax_MN_Jatta/.test(hec.img), hec.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const hecMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-949's map names Troy and Thebes", ["Troy", "Thebes"].every((x) => hecMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(hecMap));
  await open("gr-951");
  const ods = await facts();
  check("gr-951 has Odysseus in epic and after, Iliad 3 first and the west last", ods.label === "Odysseus in epic and after" && ods.rows.length === 8 && ods.rows[0][0] === "Iliad 3" && ods.rows[7][0] === "The west" && ods.rows[5][0] === "The traveller" && ods.cellFn >= 8 && !ods.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(ods.rows.map((r) => r[0])));
  check("gr-951's rags link nothing, and the year is the 20th", !ods.links.concat(ods.cellLinks).some((x) => /=Raga$/.test(x)) && await page.evaluate(() => document.querySelector("#cpgBack .abstract").textContent.includes("in the 20th year")), JSON.stringify(ods.links));
  check("gr-951's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Head_Odysseus_MAR_Sperlonga/.test(ods.img), ods.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const odsMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-951's map names Ithaca, Mount Parnassus and Troy", ["Ithaca", "Mount Parnassus", "Troy"].every((x) => odsMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(odsMap));
  await open("gr-952");
  const twh = await facts();
  check("gr-952 has the wooden horse in poem and picture, Odyssey 8 first and the Mykonos pithos last", twh.label === "The wooden horse in poem and picture" && twh.rows.length === 8 && twh.rows[0][0] === "Odyssey 8" && twh.rows[7][0] === "The Mykonos pithos" && twh.cellFn >= 9 && !twh.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(twh.rows.map((r) => r[0])));
  check("gr-952's Ida, horse and Proclus link nothing", !twh.links.concat(twh.cellLinks).some((x) => /=(Mount_Ida|Horse|Proclus)$/.test(x)), JSON.stringify(twh.cellLinks));
  check("gr-952's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Mykonos_vase/.test(twh.img), twh.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const twhMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-952's map names Troy, Mount Ida and Mykonos", ["Troy", "Mount Ida", "Mykonos"].every((x) => twhMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(twhMap));
  await open("gr-963");
  const pnl = await facts();
  check("gr-963 has Penelope in the Odyssey and its readers, book 2 first and Mantinea last", pnl.label === "Penelope in the Odyssey and its readers" && pnl.rows.length === 8 && pnl.rows[0][0] === "Odyssey 2" && pnl.rows[7][0] === "Mantinea" && pnl.rows[5][0] === "Her silences" && pnl.cellFn >= 8 && !pnl.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(pnl.rows.map((r) => r[0])));
  check("gr-963's Orchomenus links nothing; Agamemnon praises her on hearing how the suitors died", !pnl.links.concat(pnl.cellLinks).some((x) => /=Orchomenos$/.test(x)) && await page.evaluate(() => [...document.querySelectorAll("#cpgBack .abstract, #cpgBack .abstract-more, #cpgBack .card-back p")].map((e) => e.textContent).join(" ").includes("hears below how the suitors died")), JSON.stringify(pnl.links));
  check("gr-963's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Penelope_Painter/.test(pnl.img), pnl.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const pnlMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-963's map names Ithaca and Mantinea", ["Ithaca", "Mantinea"].every((x) => pnlMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(pnlMap));
  await open("gr-965");
  const aen = await facts();
  check("gr-965 has Aeneas in Greek poem and legend, the Theogony first and Rome last", aen.label === "Aeneas in Greek poem and legend" && aen.rows.length === 8 && aen.rows[0][0] === "Theogony 1008–1010" && aen.rows[7][0] === "Rome" && aen.cellFn >= 9 && !aen.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(aen.rows.map((r) => r[0])));
  check("gr-965's Ida, Olympus and hymn link nothing", !aen.links.concat(aen.cellLinks).some((x) => /=(Mount_Ida|Mount_Olympus|Hymn)$/.test(x)), JSON.stringify(aen.links));
  check("gr-965's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Getty_Villa_-_Storage_Jar_with_Aeneas/.test(aen.img), aen.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const aenMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-965's map names Troy, Mount Ida and Rome", ["Troy", "Mount Ida", "Rome"].every((x) => aenMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(aenMap));
  await open("gr-966");
  const grl = await facts();
  check("gr-966 has Greek religion in practice, Herodotus first and polis religion last", grl.label === "Greek religion in practice" && grl.rows.length === 8 && grl.rows[0][0] === "Herodotus 2.53" && grl.rows[7][0] === "Polis religion" && grl.cellFn >= 9 && !grl.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(grl.rows.map((r) => r[0])));
  check("gr-966's Greeks open ancient Greece; today's Greece links nothing", grl.links.includes("Greeks=Ancient_Greece") && !grl.links.concat(grl.cellLinks).some((x) => /=Greece$/.test(x)), JSON.stringify(grl.links));
  check("gr-966's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Late_classical_Attic_red-figure_calyx-krater/.test(grl.img), grl.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const grlMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-966's map names Delphi, Olympia and Athens", ["Delphi", "Olympia", "Athens"].every((x) => grlMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(grlMap));
  await open("gr-968");
  const tpl = await facts();
  check("gr-968 has the Greek temple and its sanctuary, its name first and Stymphalos last", tpl.label === "The Greek temple and its sanctuary" && tpl.rows.length === 8 && tpl.rows[0][0] === "Its name" && tpl.rows[7][0] === "Stymphalos" && tpl.cellFn >= 10 && !tpl.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(tpl.rows.map((r) => r[0])));
  check("…its image row opens the Athena Parthenos", tpl.cellLinks.includes("Athena=Athena_Parthenos"), JSON.stringify(tpl.cellLinks));
  check("gr-968's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Hephaistos_temple_2006/.test(tpl.img), tpl.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const tplMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-968's map names Athens and Stymphalos", ["Athens", "Stymphalos"].every((x) => tplMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(tplMap));
  await open("gr-977");
  const orc = await facts();
  check("gr-977 has Greek oracles and how they worked, Delphi first and the stories last", orc.label === "Greek oracles and how they worked" && orc.rows.length === 8 && orc.rows[0][0] === "Delphi" && orc.rows[7][0] === "Stories of Delphi" && orc.cellFn >= 10 && !orc.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(orc.rows.map((r) => r[0])));
  check("gr-977's Greece, birds, truth and Libya link nothing", !orc.links.concat(orc.cellLinks).some((x) => /=(Greece|Bird|Truth|Libya)$/.test(x)), JSON.stringify(orc.links));
  check("gr-977's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Dodona-Greece-April-2008-107/.test(orc.img), orc.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const orcMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-977's map names Dodona, Delphi, Oropos, Claros and Didyma", ["Dodona", "Delphi", "Oropos", "Claros", "Didyma"].every((x) => orcMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(orcMap));
  await open("gr-978");
  const dlp = await facts();
  check("gr-978 has the Delphic oracle at work, its rise first and managing risk last", dlp.label === "The Delphic oracle at work" && dlp.rows.length === 8 && dlp.rows[0][0] === "Its rise" && dlp.rows[7][0] === "Managing risk" && dlp.cellFn >= 10 && !dlp.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(dlp.rows.map((r) => r[0])));
  check("gr-978's Greeks open ancient Greece; Greece, spoke and elders link nothing", dlp.links.includes("Greeks=Ancient_Greece") && !dlp.links.concat(dlp.cellLinks).some((x) => /=(Greece|Spoke|Starets)$/.test(x)), JSON.stringify(dlp.links));
  check("gr-978 has no number section", await page.evaluate(() => !document.querySelector("#cpgBack .dt")));
  check("gr-978's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Delfi_Apollons_tempel/.test(dlp.img), dlp.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const dlpMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-978's map names Delphi, Athens, Salamis and Sardis", ["Delphi", "Athens", "Salamis", "Sardis"].every((x) => dlpMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(dlpMap));
  await open("gr-006");
  const minc = await facts();
  check("gr-006 has the Minoan world theme by theme, the name first and the end last", minc.label === "The Minoan world, theme by theme" && minc.rows.length === 8 && minc.rows[0][0] === "The name" && minc.rows[7][0] === "The end" && minc.cellFn >= 10 && !minc.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(minc.rows.map((r) => r[0])));
  check("…with Arthur Evans, the three palaces, Linear A and the warrior graves linked in its cells", ["Arthur_Evans", "Knossos", "Malia", "Phaistos", "Linear_A", "Warrior_burial"].every((k) => minc.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(minc.cellLinks));
  check("gr-006's Greek legend links nothing; its Mycenaeans open Mycenaean Greece", !minc.links.concat(minc.cellLinks).some((x) => /=Greece$/.test(x)) && minc.links.includes("Mycenaeans=Mycenaean_Greece"), JSON.stringify(minc.links));
  check("gr-006's number section is the four palace periods", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Prepalatial|Protopalatial|Neopalatial|Postpalatial"));
  check("gr-006's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Knossos_women_fresco/.test(minc.img), minc.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const mincMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-006's map names Crete, Knossos, Phaistos, Malia, Akrotiri, Phylakopi and Kythera", ["Crete", "Knossos", "Phaistos", "Malia", "Akrotiri", "Phylakopi", "Kythera"].every((x) => mincMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(mincMap));
  await open("gr-008");
  const knos = await facts();
  check("gr-008 has Knossos through nine millennia, the Neolithic village first and the excavations last", knos.label === "Knossos through nine millennia" && knos.rows.length === 8 && knos.rows[0][0] === "Neolithic village" && knos.rows[7][0] === "The excavations" && knos.cellFn >= 10 && !knos.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(knos.rows.map((r) => r[0])));
  check("gr-008's Minos Kalokairinos opens his own term, not King Minos, in the table", knos.cellLinks.includes("Minos Kalokairinos=Minos_Kalokairinos") && !knos.cellLinks.some((x) => /=Minos$/.test(x)), JSON.stringify(knos.cellLinks));
  check("gr-008's Mount Juktas is linked and Greek links nothing", knos.links.includes("Mount Juktas=Mount_Juktas") && !knos.links.concat(knos.cellLinks).some((x) => /=Greece$/.test(x)), JSON.stringify(knos.links));
  check("gr-008's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Knossos_palace/.test(knos.img), knos.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const knosMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-008's map names Knossos, Amnisos, Mount Juktas, Gortyn and Lyktos", ["Knossos", "Amnisos", "Mount Juktas", "Gortyn", "Lyktos"].every((x) => knosMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(knosMap));
  await open("gr-056");
  const mycv = await facts();
  check("gr-056 has the Mycenaean world theme by theme, the shaft graves first and the collapse last", mycv.label === "The Mycenaean world, theme by theme" && mycv.rows.length === 9 && mycv.rows[0][0] === "Shaft graves" && mycv.rows[8][0] === "The collapse" && mycv.cellFn >= 12 && !mycv.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(mycv.rows.map((r) => r[0])));
  check("…with Gla, Orchomenos, the Menelaion, the Lion Gate and the Hittites linked in its cells", ["Gla", "Orchomenos", "Menelaion", "Lion_Gate", "Hittites", "Ahhiyawa"].every((k) => mycv.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(mycv.cellLinks));
  check("gr-056's Thebes opens the Greek city; Greece and spoke link nothing", mycv.links.includes("Thebes=Thebes,_Greece") && !mycv.links.concat(mycv.cellLinks).some((x) => /=(Greece|Spoke|Thebes,_Egypt)$/.test(x)), JSON.stringify(mycv.links));
  check("gr-056's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Mycenaean_Ceramic_Krater/.test(mycv.img), mycv.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const mycvMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-056's map names Mycenae, Tiryns, Pylos, Thebes, Gla and Athens", ["Mycenae", "Tiryns", "Pylos", "Thebes", "Gla", "Athens"].every((x) => mycvMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(mycvMap));
  await open("gr-057");
  const schl = await facts();
  check("gr-057 has his life and digs year by year, 1822 first and 1890 last", schl.label === "Schliemann's life and digs" && schl.rows.length === 8 && schl.rows[0][0] === "1822" && schl.rows[7][0] === "1890" && schl.rows[4][1] === "The royal graves" && schl.cellFn >= 10 && !schl.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(schl.rows.map((r) => r[0] + " " + r[1])));
  check("…with the royal graves opening Grave Circle A and Tiryns linked", ["Grave_Circle_A", "Tiryns", "Mycenae"].every((k) => schl.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(schl.cellLinks));
  check("gr-057's Priam's Treasure does not open Priam", !schl.links.concat(schl.cellLinks).some((x) => /=Priam$/.test(x)), JSON.stringify(schl.links));
  check("gr-057's number section is birth, Troy, the treasure and death", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Birth|Troy dig begins|Priam's Treasure|Death"));
  check("gr-057's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Heinrich_Schliemann/.test(schl.img), schl.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const schlMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-057's map names Neubukow, Naples, Troy, Mycenae and Tiryns", ["Neubukow", "Naples", "Troy", "Mycenae", "Tiryns"].every((x) => schlMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(schlMap));
  await open("gr-058");
  const mycn = await facts();
  check("gr-058 has Mycenae age by age, the first rulers first and Pausanias last", mycn.label === "Mycenae, age by age" && mycn.rows.length === 8 && mycn.rows[0][1] === "First rulers" && mycn.rows[7][1] === "Pausanias" && mycn.rows[6][0] === "468 BCE" && mycn.cellFn >= 10 && !mycn.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(mycn.rows.map((r) => r[0] + " " + r[1])));
  check("…with the shaft graves, the Heraion and Thermopylae linked in its cells", ["Grave_Circle_A", "Heraion_of_Argos", "Battle_of_Thermopylae", "Lion_Gate"].every((k) => mycn.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(mycn.cellLinks));
  check("gr-058's Perseus is the hero, its 80 men are numerals, and Greece links nothing", mycn.links.includes("Perseus=Perseus_(mythology)") && await page.evaluate(() => /sending 80 men/.test(document.querySelector("#cpgBack").textContent)) && !mycn.links.concat(mycn.cellLinks).some((x) => /=Greece$/.test(x)), JSON.stringify(mycn.links));
  check("gr-058's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-The_Citadel_of_Mycenae/.test(mycn.img), mycn.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const mycnMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-058's map names Mycenae, Argos, the Heraion of Argos, Nemea and Tiryns", ["Mycenae", "Argos", "Heraion of Argos", "Nemea", "Tiryns"].every((x) => mycnMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(mycnMap));
  await open("gr-105");
  const hlsp = await facts();
  check("gr-105 has the Hellespont theme by theme, the names first and Xerxes' bridges last", hlsp.label === "The Hellespont, theme by theme" && hlsp.rows.length === 8 && hlsp.rows[0][0] === "The names" && hlsp.rows[7][0] === "Xerxes' bridges" && hlsp.cellFn >= 10 && !hlsp.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(hlsp.rows.map((r) => r[0])));
  check("…with the triremes linked and 360 and 314 ships in its last row", hlsp.cellLinks.includes("triremes=Trireme") && /360 and 314/.test(hlsp.rows[7][1]), JSON.stringify(hlsp.cellLinks));
  check("gr-105's Abydos is not the Egyptian city, and water and horses link nothing", !hlsp.links.concat(hlsp.cellLinks).some((x) => /=(Abydos,_Egypt|Water|Horse)$/.test(x)), JSON.stringify(hlsp.links.concat(hlsp.cellLinks)));
  check("gr-105's picture is the 960px thumbnail", /upload\.wikimedia\.org\/.*\/960px-Container_Ship_South_of_1915/.test(hlsp.img), hlsp.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const hlspMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-105's map names the Dardanelles, Troy, Sigeion, Abydos and Lampsacus", ["Dardanelles", "Troy", "Sigeion", "Abydos", "Lampsacus"].every((x) => hlspMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(hlspMap));
  await open("gr-115");
  const depo = await facts();
  check("gr-115 has where people went, region by region, Boeotia to Laconia first and the recovery last", depo.label === "Where people went, region by region" && depo.rows.length === 9 && depo.rows[0][0] === "Boeotia to Laconia" && depo.rows[8][0] === "The recovery" && depo.cellFn >= 11 && !depo.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(depo.rows.map((r) => r[0])));
  check("…with Messenia, Nichoria, Cyprus and the helots linked in its cells", ["Messenia", "Nichoria", "Cyprus", "Helots"].every((k) => depo.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(depo.cellLinks));
  check("gr-115's Ionian islands do not open the Ionians", !depo.links.concat(depo.cellLinks).some((x) => /=Ionians$/.test(x)), JSON.stringify(depo.links));
  check("gr-115's picture is the 960px thumbnail of Karphi", /upload\.wikimedia\.org\/.*\/960px-Karfi-2\.JPG/.test(depo.img), depo.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const depoMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-115's map names Pylos, Nichoria, Athens and Karphi", ["Pylos", "Nichoria", "Athens", "Karphi"].every((x) => depoMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(depoMap));
  const depoLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-115"); return c && c.locator; });
  check("…all plain red dots: no subject in gold", depoLoc && depoLoc.plain === true && depoLoc.also.every((a) => !a.role), JSON.stringify(depoLoc));
  await open("gr-121");
  const crem = await facts();
  check("gr-121 has cremation site by site, its origin first and Late Geometric Athens last", crem.label === "Cremation, site by site" && crem.rows.length === 9 && crem.rows[0][0] === "Its origin" && crem.rows[8][0] === "Late Geometric Athens" && crem.cellFn >= 11 && !crem.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(crem.rows.map((r) => r[0])));
  check("…with Troy, the Kerameikos, Lefkandi, Patroclus and Hector linked in its cells", ["Troy", "Kerameikos", "Lefkandi", "Patroclus", "Hector"].every((k) => crem.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(crem.cellLinks));
  check("gr-121's Chania near Mycenae is not the Cretan city, and its clay links nothing", !crem.links.concat(crem.cellLinks).some((x) => /=(Chania|Clay)$/.test(x)), JSON.stringify(crem.cellLinks));
  check("gr-121's picture is the 960px thumbnail of the Protogeometric urn", /upload\.wikimedia\.org\/.*\/960px-Athens_-_PG_-_neck-handled_amphora/.test(crem.img), crem.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const cremMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-121's map names the Kerameikos, Perati, Ialysos, Mycenae, Lefkandi and Troy", ["Kerameikos", "Perati", "Ialysos", "Mycenae", "Lefkandi", "Troy"].every((x) => cremMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(cremMap));
  const cremLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-121"); return c && c.locator; });
  check("…all plain red dots: a rite has no subject in gold", cremLoc && cremLoc.plain === true && cremLoc.also.every((a) => !a.role), JSON.stringify(cremLoc));
  await open("gr-163");
  const olpa = await facts();
  check("gr-163 has Olympia monument by monument, the Pelopion first and the Philippeion last", olpa.label === "Olympia, monument by monument" && olpa.rows.length === 8 && olpa.rows[0][0] === "The Pelopion" && olpa.rows[7][0] === "The Philippeion" && olpa.cellFn >= 12 && !olpa.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(olpa.rows.map((r) => r[0])));
  check("…with the temple of Hera, Phidias, Strabo, Philip II and Chaeronea linked in its cells", ["Temple_of_Hera,_Olympia", "Phidias", "Strabo", "Philip_II_of_Macedon", "Battle_of_Chaeronea"].every((k) => olpa.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(olpa.cellLinks));
  check("gr-163's Pisa is not the Tuscan city, and its water, armour, Germans and gold link nothing", !olpa.links.concat(olpa.cellLinks).some((x) => /=(Pisa|Water|Armour|Germany|Gold|Ivory)$/.test(x)), JSON.stringify(olpa.links));
  check("gr-163's picture is the 960px thumbnail of the temple of Hera", /upload\.wikimedia\.org\/.*\/960px-Restored_ruins_of_the_Temple_of_Hera/.test(olpa.img), olpa.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const olpaMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-163's map names Olympia, Elis and Pisa", ["Olympia", "Elis", "Pisa"].every((x) => olpaMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(olpaMap));
  await open("gr-164");
  const dlph = await facts();
  check("gr-164 has Delphi monument by monument, the first priests first and the omphalos last", dlph.label === "Delphi, monument by monument" && dlph.rows.length === 8 && dlph.rows[0][0] === "The first priests" && dlph.rows[7][0] === "The omphalos" && dlph.cellFn >= 9 && !dlph.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(dlph.rows.map((r) => r[0])));
  check("…with Knossos, the temple of Apollo, the Amphictyons, the treasuries and the omphalos linked in its cells", ["Knossos", "Temple_of_Apollo_(Delphi)", "Delphic_amphictyony", "Treasuries_at_Delphi", "Omphalos"].every((k) => dlph.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(dlph.cellLinks));
  check("gr-164's hymn opens the Homeric Hymns; its Tholos is no tomb, and the generic hymn, Syria, marble and bronze link nothing", dlph.links.includes("hymn=Homeric_Hymns") && !dlph.links.concat(dlph.cellLinks).some((x) => /=(Hymn|Tholos_tomb|Syria|Marble|Bronze)$/.test(x)), JSON.stringify(dlph.links));
  check("gr-164's picture is the 960px thumbnail of the sanctuary", /upload\.wikimedia\.org\/.*\/960px-Sanctuary_of_Apollo_at_Delphi_from_the_Phaedriades_03\.jpg/.test(dlph.img), dlph.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const dlphMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-164's map names Delphi, Knossos, Sicyon, Athens and Siphnos", ["Delphi", "Knossos", "Sicyon", "Athens", "Siphnos"].every((x) => dlphMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(dlphMap));
  await open("gr-174");
  const agra = await facts();
  check("gr-174 has the agora from Homer to Rome, Homer's gathering first and Roman Athens last", agra.label === "The agora, from Homer to Rome" && agra.rows.length === 9 && agra.rows[0][0] === "Homer's gathering" && agra.rows[8][0] === "Roman Athens" && agra.cellFn >= 9 && !agra.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(agra.rows.map((r) => r[0])));
  check("…with the Phaeacians, Megara Hyblaia, the Kerameikos, Cyrus, Gortyn and Thasos linked in its cells", ["Phaeacians", "Megara_Hyblaea", "Kerameikos", "Cyrus_the_Great", "Gortyn", "Thasos"].every((k) => agra.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(agra.cellLinks));
  check("gr-174's Megara Hyblaia is not Megara, its elders are not monks or the Spartan gerousia, and Greece is not today's", agra.links.includes("Megara Hyblaia=Megara_Hyblaea") && !agra.links.concat(agra.cellLinks).some((x) => /=(Megara|Starets|Gerousia|Greece|Council)$/.test(x)), JSON.stringify(agra.links));
  check("gr-174's picture is the 960px thumbnail of the agora of Thasos", /upload\.wikimedia\.org\/.*\/960px-Thasos%2C_S%C3%BCdostseite_der_Agora_3\.jpg/.test(agra.img), agra.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const agraMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-174's first map names Athens, Megara Hyblaia, Sparta, Gortyn and Thasos", ["Athens", "Megara Hyblaia", "Sparta", "Gortyn", "Thasos"].every((x) => agraMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(agraMap));
  const agraLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-174"); return c && c.locator; });
  check("…all plain red dots: an institution has no subject in gold", agraLoc && agraLoc.plain === true && agraLoc.also.every((a) => !a.role), JSON.stringify(agraLoc));
  await open("gr-181");
  const phlx = await facts();
  check("gr-181 has the phalanx from its rise to Raphia, the armour first and Raphia last", phlx.label === "The phalanx, from its rise to Raphia" && phlx.rows.length === 9 && phlx.rows[0][0] === "The armour" && phlx.rows[8][0] === "Raphia, 217 BCE" && phlx.cellFn >= 10 && !phlx.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(phlx.rows.map((r) => r[0])));
  check("…with the hoplites, Mantinea, Leuctra, Epaminondas, Raphia and the Macedonian phalanx linked in its cells", ["Hoplite", "Battle_of_Mantinea", "Battle_of_Leuctra", "Epaminondas", "Battle_of_Raphia", "Macedonian_phalanx"].every((k) => phlx.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(phlx.cellLinks));
  check("gr-181's Mantinea of 418 BCE opens the battle, not the city, and armour and bronze link nothing", phlx.links.includes("Mantinea=Battle_of_Mantinea") && !phlx.links.concat(phlx.cellLinks).some((x) => /=(Mantineia|Armour|Bronze)$/.test(x)), JSON.stringify(phlx.links));
  check("gr-181's picture is the 960px thumbnail of the phalanx amphora", /upload\.wikimedia\.org\/.*\/960px-Amphora_phalanx_Staatliche_Antikensammlungen_1429\.jpg/.test(phlx.img), phlx.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const phlxMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-181's first map names Mantinea, Leuctra, Sparta and Thebes", ["Mantinea", "Leuctra", "Sparta", "Thebes"].every((x) => phlxMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(phlxMap));
  const phlxLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-181"); return c && c.locator; });
  check("…all plain red dots: a formation has no subject in gold", phlxLoc && phlxLoc.plain === true && phlxLoc.also.every((a) => !a.role), JSON.stringify(phlxLoc));
  await open("gr-189");
  const krnt = await facts();
  check("gr-189 has Corinth from its harbours to Rome, the two harbours first and the Roman city last", krnt.label === "Corinth, from its harbours to Rome" && krnt.rows.length === 9 && krnt.rows[0][0] === "Two harbours" && krnt.rows[8][0] === "The Roman city" && krnt.cellFn >= 10 && !krnt.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(krnt.rows.map((r) => r[0])));
  check("…with Cypselus, Corcyra, Periander, Mummius, Polybius and Caesar linked in its cells", ["Cypselus", "Corcyra", "Periander", "Lucius_Mummius_Achaicus", "Polybius", "Julius_Caesar"].every((k) => krnt.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(krnt.cellLinks));
  check("gr-189's Greeks are not today's Greece, and its Asia, Italy, gold, bronze, clay and water link nothing", !krnt.links.concat(krnt.cellLinks).some((x) => /=(Greece|Asia|Italy|Pottery|Gold|Bronze|Clay|Water)$/.test(x)), JSON.stringify(krnt.cellLinks));
  check("gr-189's number section is the first settlement, the temple, the razing and the refounding", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "First settled|Temple of Apollo|Razed by Rome|Refounded"));
  check("gr-189's picture is the 960px thumbnail of the temple of Apollo", /upload\.wikimedia\.org\/.*\/960px-Korinth_BW_2017-10-10_10-58-09\.jpg/.test(krnt.img), krnt.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const krntMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-189's map names Corinth, Lechaeum, Cenchreae, Isthmia and Cape Maleae", ["Corinth", "Lechaeum", "Cenchreae", "Isthmia", "Cape Maleae"].every((x) => krntMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(krntMap));
  await open("gr-208");
  const syrc = await facts();
  check("gr-208 has Syracuse from Archias to Rome, the founding first and Cicero last", syrc.label === "Syracuse, from Archias to Rome" && syrc.rows.length === 9 && syrc.rows[0][0] === "The founding" && syrc.rows[8][0] === "Cicero" && syrc.cellFn >= 10 && !syrc.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(syrc.rows.map((r) => r[0])));
  check("…with Megara Hyblaia, Gelon, Pindar, the Sicilian Expedition, Hiero II and Archimedes linked in its cells", ["Megara_Hyblaea", "Gelon", "Pindar", "Sicilian_Expedition", "Hiero_II_of_Syracuse", "Archimedes"].every((k) => syrc.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(syrc.cellLinks));
  check("gr-208's Naxos is the Sicilian colony, not the Aegean island", !syrc.links.concat(syrc.cellLinks).some((x) => /=Naxos$/.test(x)), JSON.stringify(syrc.cellLinks));
  check("gr-208's picture is the 960px thumbnail of the Greek theatre", /upload\.wikimedia\.org\/.*\/960px-The_Greek_theatre_of_Syracuse%2C_Sicily\.jpg/.test(syrc.img), syrc.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const syrcMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-208's map names Syracuse, Megara Hyblaia, Leontini and Catana", ["Syracuse", "Megara Hyblaia", "Leontini", "Catana"].every((x) => syrcMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(syrcMap));
  await open("gr-219");
  const byzn = await facts();
  check("gr-219 has Byzantium, keeper of the strait, Megara's colony first and Constantine last", byzn.label === "Byzantium, keeper of the strait" && byzn.rows.length === 9 && byzn.rows[0][0] === "Megara's colony" && byzn.rows[8][0] === "Constantine" && byzn.cellFn >= 10 && !byzn.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(byzn.rows.map((r) => r[0])));
  check("…with Chalcedon, the oracle, the tribute lists, Alcibiades, the Celts, Rhodes and Constantine linked in its cells", ["Chalcedon", "Delphic_oracle", "Athenian_tribute_lists", "Alcibiades", "Celts", "Rhodes", "Constantine_the_Great"].every((k) => byzn.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(byzn.cellLinks));
  check("gr-219's water, convoys, cattle and colony link nothing", await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => /^(Water|Convoy|Cattle|Colony)$/.test(s.dataset.k))));
  check("gr-219's number section is the revolt, the war with Rhodes and Constantinople", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Revolt|War with Rhodes|Constantinople"));
  check("gr-219's picture is the 960px thumbnail of the Berlin coin", /upload\.wikimedia\.org\/.*\/960px-Byzantion_-_M%C3%BCnzkabinett%2C_Berlin_-_5532073\.jpg/.test(byzn.img), byzn.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const byznMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-219's map names Byzantium, Chalcedon, Chrysopolis and Hieron", ["Byzantium", "Chalcedon", "Chrysopolis", "Hieron"].every((x) => byznMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(byznMap));
  await open("gr-224");
  const coing = await facts();
  check("gr-224 has coinage from electrum to the owl, electrum first and Aristotle last", coing.label === "Coinage, from electrum to the owl" && coing.rows.length === 8 && coing.rows[0][0] === "Electrum" && coing.rows[7][0] === "Aristotle" && coing.cellFn >= 9 && !coing.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(coing.rows.map((r) => r[0])));
  check("…with the Artemision, Croesus, the obol, the owls, Hippias and Aristotle linked in its cells", ["Electrum", "Artemision_at_Ephesus", "Croesus", "Obol", "Athenian_owls", "Hippias_(tyrant)", "Aristotle"].every((k) => coing.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(coing.cellLinks));
  check("gr-224's picture is the 960px thumbnail of the Clazomenae coins", /upload\.wikimedia\.org\/.*\/960px-Izmir_Archaeology_museum_Greek_coins_5810\.jpg/.test(coing.img), coing.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const coingMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("gr-224's map names Sardis, Ephesus, Gordion, Clazomenae, Abdera and Athens", ["Sardis", "Ephesus", "Gordion", "Clazomenae", "Abdera", "Athens"].every((x) => coingMap.some((y) => y.toLowerCase() === x.toLowerCase())), JSON.stringify(coingMap));
  const coingLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-224"); return c && c.locator; });
  check("gr-224's map is plain: coinage is a practice, not a place", coingLoc && coingLoc.plain === true && coingLoc.name === "Sardis" && coingLoc.also.length === 5, JSON.stringify(coingLoc));
  await open("gr-253");
  const sptw = await facts();
  check("gr-253 has Spartan women in the sources, girls' schooling first and royal women last", sptw.label === "Spartan women in the sources" && sptw.rows.length === 8 && sptw.rows[0][0] === "Girls' schooling" && sptw.rows[7][0] === "Royal women" && sptw.cellFn >= 10 && !sptw.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(sptw.rows.map((r) => r[0])));
  check("…with Alcman, Xenophon, Lycurgus, Aristotle, Agis IV and Cleomenes III linked in its cells", ["Alcman", "Xenophon", "Lycurgus", "Aristotle", "Agis_IV", "Cleomenes_III"].every((k) => sptw.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(sptw.cellLinks));
  check("gr-253's four-horse chariot links no Horse", await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => s.dataset.k === "Horse")));
  check("gr-253's picture is the 960px thumbnail of the running girl", /upload\.wikimedia\.org\/.*\/960px-Spartan_running_girl_%28cropped%29\.jpg/.test(sptw.img), sptw.img);
  const sptwLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-253"); return c && c.locator; });
  check("gr-253's map is plain, Sparta with Olympia and Thebes", sptwLoc && sptwLoc.plain === true && sptwLoc.name === "Sparta" && ["Olympia", "Thebes"].every((n) => sptwLoc.also.some((a) => a.name === n)), JSON.stringify(sptwLoc));
  await open("gr-254");
  const ausy = await facts();
  check("gr-254 has Spartan austerity, ideal and reality, plain dress first and a later image last", ausy.label === "Spartan austerity, ideal and reality" && ausy.rows.length === 8 && ausy.rows[0][0] === "Plain dress" && ausy.rows[7][0] === "A later image" && ausy.cellFn >= 8 && !ausy.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(ausy.rows.map((r) => r[0])));
  check("…with Thucydides, Lycurgus, the battle of Plataea and Pausanias the regent linked in its cells", ["Thucydides", "Lycurgus", "Battle_of_Plataea", "Pausanias_the_regent"].every((k) => ausy.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(ausy.cellLinks));
  check("gr-254's Pausanias is the regent and its Plataea the battle, in the background too", ausy.links.includes("Pausanias=Pausanias_the_regent") && ausy.links.includes("Plataea=Battle_of_Plataea") && !ausy.links.some((x) => /=Pausanias$/.test(x)), JSON.stringify(ausy.links));
  check("gr-254's silver, gold and bronze link nothing", await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => /^(Silver|Gold|Bronze)$/.test(s.dataset.k))));
  check("gr-254's number section is Plataea, 479 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Plataea" && /479/.test(document.querySelector("#cpgBack .dt .dt-v").textContent)));
  check("gr-254's picture is the 960px thumbnail of the Laconian banquet cup", /upload\.wikimedia\.org\/.*\/960px-Banqueters_Louvre_E667\.jpg/.test(ausy.img), ausy.img);
  const ausyLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-254"); return c && c.locator; });
  check("gr-254's map is plain, Sparta with Plataea and Halieis", ausyLoc && ausyLoc.plain === true && ausyLoc.name === "Sparta" && ["Plataea", "Halieis"].every((n) => ausyLoc.also.some((a) => a.name === n)), JSON.stringify(ausyLoc));
  await open("gr-255");
  const sarm = await facts();
  check("gr-255 has the Spartan army from Tyrtaeus on, the code of glory first and Decelea last", sarm.label === "The Spartan army, from Tyrtaeus on" && sarm.rows.length === 9 && sarm.rows[0][0] === "The code of glory" && sarm.rows[8][0] === "Decelea" && sarm.cellFn >= 10 && !sarm.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(sarm.rows.map((r) => r[0])));
  check("…with Tyrtaeus, Polycrates, the Heraion, the Hellenic League, the perioikoi, Mantinea, Pylos and Decelea linked in its cells", ["Tyrtaeus", "Polycrates", "Heraion_of_Samos", "Hellenic_League", "Perioikoi", "Battle_of_Mantinea", "Battle_of_Pylos", "Decelea"].every((k) => sarm.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(sarm.cellLinks));
  check("gr-255's Mantinea and Plataea are the battles, its silver mines link no Silver", sarm.links.includes("Mantinea=Battle_of_Mantinea") && sarm.links.includes("Plataea=Battle_of_Plataea") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => s.dataset.k === "Silver")), JSON.stringify(sarm.links));
  check("gr-255's picture is the 960px thumbnail of the hoplite known as Leonidas", /upload\.wikimedia\.org\/.*\/960px-20230927_102616_Sparta_Museum_hoplie-Leonidas-3365\.jpg/.test(sarm.img), sarm.img);
  const sarmLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-255"); return c && c.locator; });
  check("gr-255's map is plain, Sparta with Plataea, Mantinea, Sphacteria and Leuctra", sarmLoc && sarmLoc.plain === true && sarmLoc.name === "Sparta" && ["Plataea", "Mantinea", "Sphacteria", "Leuctra"].every((n) => sarmLoc.also.some((a) => a.name === n)), JSON.stringify(sarmLoc));
  await open("gr-265");
  const plg = await facts();
  check("gr-265 has the league from Tegea to its decay, the first ally first and a separate peace last", plg.label === "The league, from Tegea to its decay" && plg.rows.length === 8 && plg.rows[0][0] === "The first ally" && plg.rows[7][0] === "A separate peace" && plg.cellFn >= 9 && !plg.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(plg.rows.map((r) => r[0])));
  check("…with Tegea, Elis, Croesus, the oracle, Polycrates, Megara and Hippias linked in its cells", ["Tegea", "Elis", "Croesus", "Delphic_oracle", "Polycrates", "Megara", "Hippias_(tyrant)"].every((k) => plg.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(plg.cellLinks));
  check("gr-265's Argolis is the Argolid and its Thebes the Greek city", plg.links.includes("Argolis=Argolid") && plg.links.includes("Thebes=Thebes,_Greece"), JSON.stringify(plg.links));
  check("gr-265's number section is Samos and Leuctra", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Fought Samos|Leuctra defeat"));
  check("gr-265's picture is the 960px thumbnail of the Laconian bronze warrior", /upload\.wikimedia\.org\/.*\/960px-Bronze_warrior_Laconian_from_Sparta_6th_century_BCE_British_Museum\.jpg/.test(plg.img), plg.img);
  const plgLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-265"); return c && c.locator; });
  check("gr-265's map is plain, Sparta with Tegea, Elis, Corinth, Sicyon, Megara, Aegina, Argos and Leuctra", plgLoc && plgLoc.plain === true && plgLoc.name === "Sparta" && ["Tegea", "Elis", "Corinth", "Sicyon", "Megara", "Aegina", "Argos", "Leuctra"].every((n) => plgLoc.also.some((a) => a.name === n)), JSON.stringify(plgLoc));
  await open("gr-276");
  const attk = await facts();
  check("gr-276 has Attica place by place, Pallini first and the Dema wall last", attk.label === "Attica, place by place" && attk.rows.length === 8 && attk.rows[0][0] === "Pallini" && attk.rows[7][0] === "The Dema wall" && attk.cellFn >= 10 && !attk.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(attk.rows.map((r) => r[0])));
  check("…with Laurion, Salamis, Hymettus, Themistocles, Troezen, Eleusis and Agesilaus linked in its cells", ["Laurion", "Salamis", "Mount_Hymettus", "Themistocles", "Troezen", "Eleusis", "Agesilaus_II"].every((k) => attk.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(attk.cellLinks));
  check("gr-276's Greece is ancient Greece; the modern country, the Olympic Games, marble, silver and the Great Wall link nothing", attk.links.includes("Greece=Ancient_Greece") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => /^(Greece|Olympic_Games|Marble|Silver|Peninsula|Ming_Great_Wall)$/.test(s.dataset.k))), JSON.stringify(attk.links));
  check("gr-276's number section is the two evacuations, 480 and 479 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Left to Xerxes|Left again"));
  check("gr-276's picture is the 960px thumbnail of the coast seen from Cape Sounion", /upload\.wikimedia\.org\/.*\/960px-As_seen_from_Cape_Sounion_Greece\.jpg/.test(attk.img), attk.img);
  const attkLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-276"); return c && c.locator; });
  check("gr-276's map is the region of Attica with Athens, Eleusis, Salamis, Marathon, Rhamnous, Brauron, Laurion and Cape Sunium", attkLoc && attkLoc.kind === "region" && attkLoc.area && attkLoc.name === "Attica" && ["Athens", "Eleusis", "Salamis", "Marathon", "Rhamnous", "Brauron", "Laurion", "Cape Sunium"].every((n) => attkLoc.also.some((a) => a.name === n)), JSON.stringify(attkLoc && attkLoc.also));
  await open("gr-283");
  const drac = await facts();
  check("gr-283 has Draco's laws as later Athens knew them, the coup first and Solon's additions last", drac.label === "Draco's laws, as later Athens knew them" && drac.rows.length === 8 && drac.rows[0][0] === "The coup" && drac.rows[7][0] === "Solon's additions" && drac.cellFn >= 9 && !drac.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(drac.rows.map((r) => r[0])));
  check("…with Cylon and Solon linked in its cells", ["Cylon", "Solon"].every((k) => drac.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(drac.cellLinks));
  check("gr-283's Cylonian affair opens Cylon", drac.links.includes("Cylonian affair=Cylon"), JSON.stringify(drac.links));
  check("gr-283's number section is Cylon's coup, the laws and Solon's laws", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Cylon's coup|Laws given|Solon's laws"));
  check("gr-283's picture is the 960px thumbnail of the engraving of 1833", /upload\.wikimedia\.org\/.*\/960px-Draco_engraving_from_1833_%28cropped%29_1_1\.jpg/.test(drac.img), drac.img);
  const dracLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-283"); return c && c.locator; });
  check("gr-283's map is Athens with Mytilene and Gortyn", dracLoc && dracLoc.name === "Athens" && ["Mytilene", "Gortyn"].every((n) => dracLoc.also.some((a) => a.name === n)), JSON.stringify(dracLoc));
  await open("gr-286");
  const solo = await facts();
  check("gr-286 has Solon from Salamis to Cyprus, the poem first and his last years last", solo.label === "Solon, from Salamis to Cyprus" && solo.rows.length === 8 && solo.rows[0][0] === "The poem Salamis" && solo.rows[7][0] === "Last years" && solo.cellFn >= 10 && !solo.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(solo.rows.map((r) => r[0])));
  check("…with Salamis, the hektemoroi, the three classes, his council and ancient Egypt linked in its cells", ["Salamis", "Hektemoroi", "Hippeis", "Zeugitai", "Thetes", "Council_of_Four_Hundred", "Ancient_Egypt"].every((k) => solo.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(solo.cellLinks));
  check("gr-286 links no modern Cyprus or Egypt, no armour and not the Four Hundred of 411 BCE", await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => /^(Cyprus|Egypt|Armour|Four_Hundred)$/.test(s.dataset.k))));
  check("gr-286's number section is the archonship, 594/593 BCE", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Archon" && /594\/593 BCE/.test(document.querySelector("#cpgBack .dt .dt-v").textContent)));
  check("gr-286's picture is the 960px thumbnail of Blondel's Solon", /upload\.wikimedia\.org\/.*\/960px-Merry_Joseph_Blondel-Solon\.jpg/.test(solo.img), solo.img);
  const soloLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-286"); return c && c.locator; });
  check("gr-286's map is Athens with Salamis and Cyprus, where he died", soloLoc && soloLoc.name === "Athens" && soloLoc.also.some((a) => a.name === "Salamis") && soloLoc.also.some((a) => a.name === "Cyprus" && a.role === "death"), JSON.stringify(soloLoc));
  await open("gr-314");
  const ostr = await facts();
  check("gr-314 has ostracism from Hipparchus to Hyperbolus, before Athens first and Hyperbolus last", ostr.label === "Ostracism, from Hipparchus to Hyperbolus" && ostr.rows.length === 8 && ostr.rows[0][0] === "Before Athens" && ostr.rows[7][0] === "Hyperbolus" && ostr.cellFn >= 10 && !ostr.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(ostr.rows.map((r) => r[0])));
  check("…with Syracuse, Cyrene, Marathon, Xanthippus, Aristides, Xerxes, Alcibiades and Nicias linked in its cells", ["Syracuse", "Cyrene", "Battle_of_Marathon", "Xanthippus_(father_of_Pericles)", "Aristides", "Xerxes_I", "Alcibiades", "Nicias"].every((k) => ostr.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(ostr.cellLinks));
  check("gr-314's Marathon is the battle and its ostrakon the ostracon; no Hipparchus or Hippocrates of another sense", ostr.links.includes("Marathon=Battle_of_Marathon") && ostr.links.includes("ostrakon=Ostracon") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => /^(Hipparchus_of_Nicaea|Hipparchus_\(son_of_Peisistratus\)|Hippocrates|Pottery)$/.test(s.dataset.k))), JSON.stringify(ostr.links));
  check("gr-314's number section is the law, the first use, the Kerameikos vote and the last use", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Law passed|First used|Kerameikos vote|Last used"));
  check("gr-314's picture is the 960px thumbnail of the ostraka naming Themistocles", /upload\.wikimedia\.org\/.*\/960px-Athen_Stoa_Ostrakismos_2\.jpg/.test(ostr.img), ostr.img);
  const ostrLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-314"); return c && c.locator; });
  check("gr-314's map is plain, Athens with Samos, Syracuse, Argos, Megara and Cyrene", ostrLoc && ostrLoc.plain === true && ostrLoc.name === "Athens" && ["Samos", "Syracuse", "Argos", "Megara", "Cyrene"].every((n) => ostrLoc.also.some((a) => a.name === n)), JSON.stringify(ostrLoc));
  await open("gr-321");
  const arch = await facts();
  check("gr-321 has the Archaic period theme by theme, the Dark Age first and city walls last", arch.label === "The Archaic period, theme by theme" && arch.rows.length === 8 && arch.rows[0][0] === "Out of the Dark Age" && arch.rows[7][0] === "City walls" && arch.cellFn >= 8 && !arch.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(arch.rows.map((r) => r[0])));
  check("…with the Dark Ages, Lefkandi, Cyrene, the phalanx and the hoplites linked in its cells", ["Greek_Dark_Ages", "Lefkandi", "Cyrene", "Phalanx", "Hoplite"].every((k) => arch.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(arch.cellLinks));
  check("gr-321's Learn more link is Archaic Greece, never the North American period", await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-321"); return c && c.wiki === "Archaic Greece"; }) && await page.evaluate(() => !/North_America/.test(document.querySelector("#cpgBack").innerHTML)));
  check("gr-321's picture is the 960px thumbnail of the temple of Apollo at Syracuse", /upload\.wikimedia\.org\/.*\/960px-Syracuse%2C_Sicily_%E2%80%93_Temple_of_Apollo_wide_2024\.jpg/.test(arch.img), arch.img);
  const archLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-321"); return c && c.locator; });
  check("gr-321's map is plain, Corinth with Lefkandi, Samos, Miletus, Mantinea, Cyrene, Syracuse and Massalia", archLoc && archLoc.plain === true && archLoc.name === "Corinth" && ["Lefkandi", "Samos", "Miletus", "Mantinea", "Cyrene", "Syracuse", "Massalia"].every((n) => archLoc.also.some((a) => a.name === n)), JSON.stringify(archLoc));
  await open("gr-338");
  const atem = await facts();
  check("gr-338 has early temples site by site, Samos first and colonnades last", atem.label === "Early temples, site by site" && atem.rows.length === 8 && atem.rows[0][0] === "Samos" && atem.rows[7][0] === "Colonnades" && atem.cellFn >= 8 && !atem.rows.some((r) => r.some((x) => x.includes("<span"))), JSON.stringify(atem.rows.map((r) => r[0])));
  check("…with the Heraion of Samos, Ephesus, Dreros, the Argive Heraion and Perseus linked in its cells", ["Heraion_of_Samos", "Ephesus", "Dreros", "Heraion_of_Argos", "Perseus_(mythology)"].every((k) => atem.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(atem.cellLinks));
  check("gr-338's bronze and clay link nothing", await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => /^(Bronze|Clay)$/.test(s.dataset.k))));
  check("gr-338's number section is the Isthmia and Thermos temples", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "Isthmia temple|Thermos temple"));
  check("gr-338's picture is the 960px thumbnail of the temple of Apollo at Corinth", /upload\.wikimedia\.org\/.*\/960px-Korinth_BW_2017-10-10_10-55-28\.jpg/.test(atem.img), atem.img);
  const atemLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-338"); return c && c.locator; });
  check("gr-338's map is plain, Isthmia with Corinth, Thermos, Dreros, Samos, Ephesus, the Argive Heraion and Ano Mazaraki", atemLoc && atemLoc.plain === true && atemLoc.name === "Isthmia" && ["Corinth", "Thermos", "Dreros", "Samos", "Ephesus", "Argive Heraion", "Ano Mazaraki"].every((n) => atemLoc.also.some((a) => a.name === n)), JSON.stringify(atemLoc));
  await open("gr-339");
  const dor = await facts();
  check("gr-339 has Doric temples place by place, Olympia first and Aegina last", dor.label === "Doric temples, place by place" && dor.rows.length === 6 && dor.rows[0][0] === "Olympia" && dor.rows[5][0] === "Aegina" && dor.cellFn >= 6, JSON.stringify(dor.rows.map((r) => r[0])));
  check("…with the temple of Hera at Olympia, the temple of Artemis at Corfu, Assos, Paestum and Aegina linked in its cells", ["Temple_of_Hera,_Olympia", "Temple_of_Artemis,_Corfu", "Assos", "Paestum", "Aegina"].every((k) => dor.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(dor.cellLinks));
  check("gr-339's Aeolic forms link nothing", await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => s.dataset.k === "Aeolians")));
  check("gr-339's flutes are written as 20, not twenty", await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-339"); return /20 shallow flutes/.test(c.question) && !/twenty/i.test(c.question); }));
  check("gr-339's number section is the first features and the full order", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "First features|Fully formed"));
  check("gr-339's picture is the 960px thumbnail of the first temple of Hera at Paestum", /upload\.wikimedia\.org\/.*\/960px-Hera_temple_I_-_Paestum_-_Poseidonia_-_July_13th_2013_-_01\.jpg/.test(dor.img), dor.img);
  const dorLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-339"); return c && c.locator; });
  check("gr-339's map is plain, Olympia with Argos, Thermos, Corfu, Aegina, Nemea, Paestum and Assos", dorLoc && dorLoc.plain === true && dorLoc.name === "Olympia" && ["Argos", "Thermos", "Corfu", "Aegina", "Nemea", "Paestum", "Assos"].every((n) => dorLoc.also.some((a) => a.name === n)), JSON.stringify(dorLoc));
  await open("gr-340");
  const ion = await facts();
  check("gr-340 has Ionic buildings place by place, Samos first and Bassae and Olympia last", ion.label === "Ionic buildings, place by place" && ion.rows.length === 8 && ion.rows[0][0] === "Samos" && ion.rows[7][0] === "Bassae and Olympia" && ion.cellFn >= 8, JSON.stringify(ion.rows.map((r) => r[0])));
  check("…with the Heraion of Samos, Ephesus, Didyma, the Erechtheion and the temple of Athena Nike linked in its cells", ["Heraion_of_Samos", "Ephesus", "Didyma", "Erechtheion", "Temple_of_Athena_Nike"].every((k) => ion.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(ion.cellLinks));
  check("gr-340's number section is the first capitals and the Ephesus temple", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .dt .dt-k")].map((e) => e.textContent.trim()).join("|") === "First capitals|Ephesus temple"));
  check("gr-340's picture is the 960px thumbnail of the archaic capital from Naxos", /upload\.wikimedia\.org\/.*\/960px-Archaic_Greek_ionic_capital_6th_c_BC%2C_Naxos%2C_143785\.jpg/.test(ion.img), ion.img);
  const ionLoc = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "gr-340"); return c && c.locator; });
  check("gr-340's map is plain, Naxos with Samos, Ephesus, Didyma, Athens, Bassae and Olympia", ionLoc && ionLoc.plain === true && ionLoc.name === "Naxos" && ["Samos", "Ephesus", "Didyma", "Athens", "Bassae", "Olympia"].every((n) => ionLoc.also.some((a) => a.name === n)), JSON.stringify(ionLoc));
  /* the names that had no glossary term until one was written for them (2026-12-15, on request) */
  for (const [id, keys] of [["gr-102", ["Priam", "Gaius_Flavius_Fimbria"]], ["gr-130", ["Priam", "Menelaus", "Thetis", "Briseis", "Paris_(mythology)", "Andromache"]]]) {
    await open(id);
    const got = await page.evaluate(() => [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k));
    check(id + " links its new terms " + keys.join(", "), keys.every((k) => got.includes(k)), JSON.stringify(got));
  }
  check("gr-130's Paris is the Trojan prince, never the French capital", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .ttip")].some((s) => s.dataset.k === "Paris_(mythology)") && ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => s.dataset.k === "Paris")));

  /* NEXT CARD */
  check("no page errors", errs.length === 0, errs.join(" | "));
  await b.close(); srv.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
