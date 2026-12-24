/* families.js — THE FAMILY TREES, one shared graph per family (2026-12-12, on request: "ensure family trees for card subjects in the
   same family are linked so that behind the scenes they refer to the same family tree rather than duplicating the trees for each card").
   AUTHORED by hand (no generator); validated by `node .claude/check-families.js` (CI). Lazy bundle `families`, read by the card's
   Family section (cardFamilyHTML / mountCardFamily in app.js), never at boot. 📖 docs/family-trees.md.

   A card points into this file with its LIGHT field `family: "<family id>:<person id>"` — Jupiter's card is "roman-gods:jupiter", Mars's
   "roman-gods:mars" — and both draw the SAME graph, centred on their own subject. A relation is written ONCE, on the child:
     people:  { id: { n: "Name", k: "Glossary_key", parents: [ids], adopted: [ids], grandparents: [ids], doubt: true, full: true, note: "…" } }
       parents       the parents the sources name (one where only one is named — Minerva from Jupiter's head)
       adopted       adoptive parents (drawn dashed)
       grandparents  a grandchild whose parent is not named (Drusilla); drawn dotted
       doubt         the parentage is a variant ("in some accounts", "by report"); its lines are dashed
       full          this person's own tree (two generations up and down) has been researched; any other person shows only what
                     someone else's tree recorded, and the section says so
       note          one short phrase about the person, shown under the name
       k             the glossary term the name opens; only an explicit key links (two people may share a name)
       src           the family `sources` (0-based indices) whose CITED PASSAGE names this person, read off the passage, never guessed;
                     drawn as footnote markers behind the name (2026-12-15, on request). Absent where no cited passage names them
       life          a REAL historical person's years (2026-12-19, on request), shown under the name as "10 BCE – 54 CE (63)":
                     { b: birth year, d: death year } (negative = BCE; either may be absent where unknown), c: true where the birth
                     year is approximate ("c."), ac: true where only the age is (birthday unknown), age: the age at death where the
                     birthday fell after the death date in the last year. Never on a god or a legendary figure; never guessed
     unions:  [{ a, b, kind: "married" | "partner", note }] — a couple who did not marry and had children needs no row: the shared child joins them
     notes:   [{ about: [ids], text }] — where the ancient sources disagree; shown when one of `about` is in focus
     sources: the family's own citations, listed in the card's Sources section; each person's `src` points into this list */
window.FAMILIES = {
"greek-gods": {
  "title": "The Greek gods",
  "people": {
    "gaia": {"n":"Gaia","k":"Gaia","note":"the earth","src":[0]},
    "uranus": {"n":"Uranus","k":"Uranus_(mythology)","note":"the sky, born of Gaia alone","src":[0]},
    "oceanus": {"n":"Oceanus","parents":["gaia","uranus"],"src":[0]},
    "coeus": {"n":"Coeus","k":"Coeus","parents":["gaia","uranus"],"src":[0]},
    "crius": {"n":"Crius","parents":["gaia","uranus"],"src":[0]},
    "hyperion": {"n":"Hyperion","parents":["gaia","uranus"],"src":[0]},
    "iapetus": {"n":"Iapetus","parents":["gaia","uranus"],"src":[0]},
    "theia": {"n":"Theia","parents":["gaia","uranus"],"src":[0]},
    "rhea": {"n":"Rhea","k":"Rhea_(mythology)","parents":["gaia","uranus"],"src":[0]},
    "themis": {"n":"Themis","parents":["gaia","uranus"],"src":[0]},
    "mnemosyne": {"n":"Mnemosyne","parents":["gaia","uranus"],"src":[0]},
    "phoebe": {"n":"Phoebe","k":"Phoebe_(Titaness)","parents":["gaia","uranus"],"src":[0]},
    "tethys": {"n":"Tethys","parents":["gaia","uranus"],"src":[0]},
    "cronus": {"n":"Cronus","k":"Cronus","parents":["gaia","uranus"],"src":[0]},
    "hestia": {"n":"Hestia","k":"Hestia","parents":["cronus","rhea"],"src":[0]},
    "demeter": {"n":"Demeter","k":"Demeter","parents":["cronus","rhea"],"src":[0]},
    "zeus": {"n":"Zeus","k":"Zeus","parents":["cronus","rhea"],"src":[0]},
    "hades": {"n":"Hades","k":"Hades","parents":["cronus","rhea"],"src":[0]},
    "poseidon": {"n":"Poseidon","k":"Poseidon","parents":["cronus","rhea"],"note":"the Earth-Shaker","src":[0]},
    "leto": {"n":"Leto","k":"Leto","parents":["coeus","phoebe"],"src":[0]},
    "hera": {"n":"Hera","k":"Hera","parents":["cronus","rhea"],"src":[0]},
    "aphrodite": {"n":"Aphrodite","k":"Aphrodite","parents":["uranus"],"note":"from the sea foam, in Hesiod","src":[0,11]},
    "amphitrite": {"n":"Amphitrite","src":[0]},
    "maia": {"n":"Maia","src":[0]},
    "semele": {"n":"Semele","src":[0]},
    "alcmene": {"n":"Alcmene","src":[0]},
    "apollo": {"n":"Apollo","k":"Apollo","parents":["zeus","leto"],"full":true,"src":[0,1,2,3,5,6,7]},
    "artemis": {"n":"Artemis","k":"Artemis","parents":["zeus","leto"],"note":"Apollo's sister, his twin in Apollodorus","src":[0,6]},
    "athena": {"n":"Athena","k":"Athena","parents":["zeus"],"note":"born from Zeus's head","src":[0]},
    "ares": {"n":"Ares","k":"Ares","parents":["zeus","hera"],"src":[0]},
    "hebe": {"n":"Hebe","k":"Hebe_(mythology)","parents":["zeus","hera"],"src":[0]},
    "eileithyia": {"n":"Eileithyia","k":"Eileithyia","parents":["zeus","hera"],"src":[0]},
    "hephaestus": {"n":"Hephaestus","k":"Hephaestus","parents":["hera"],"note":"born of Hera alone, in Hesiod","src":[0,12]},
    "persephone": {"n":"Persephone","k":"Persephone","parents":["zeus","demeter"],"src":[0]},
    "triton": {"n":"Triton","parents":["poseidon","amphitrite"],"src":[0]},
    "phobos": {"n":"Phobos","k":"Phobos_(mythology)","parents":["ares","aphrodite"],"note":"Panic","src":[0]},
    "deimos": {"n":"Deimos","parents":["ares","aphrodite"],"note":"Fear","src":[0]},
    "harmonia": {"n":"Harmonia","parents":["ares","aphrodite"],"src":[0]},
    "hermes": {"n":"Hermes","k":"Hermes","parents":["zeus","maia"],"src":[0]},
    "dionysus": {"n":"Dionysus","k":"Dionysus","parents":["zeus","semele"],"src":[0]},
    "heracles": {"n":"Heracles","k":"Heracles","parents":["zeus","alcmene"],"src":[0]},
    "coronis": {"n":"Coronis","src":[1,2]},
    "cyrene": {"n":"Cyrene","src":[3]},
    "creusa": {"n":"Creusa"},
    "calliope": {"n":"Calliope","src":[6]},
    "hecuba": {"n":"Hecuba","src":[7]},
    "autonoe": {"n":"Autonoe","src":[7]},
    "asclepius": {"n":"Asclepius","k":"Asclepius","parents":["apollo","coronis"],"src":[1,2,8,9]},
    "aristaeus": {"n":"Aristaeus","k":"Aristaeus","parents":["apollo","cyrene"],"src":[3,4,7]},
    "ion": {"n":"Ion","k":"Ion_(mythology)","parents":["apollo","creusa"],"src":[10]},
    "orpheus": {"n":"Orpheus","k":"Orpheus","parents":["apollo","calliope"],"doubt":true,"note":"in some accounts","src":[6]},
    "linus": {"n":"Linus","k":"Linus_of_Thrace","parents":["apollo","calliope"],"doubt":true,"note":"in some accounts","src":[6]},
    "troilus": {"n":"Troilus","k":"Troilus","parents":["apollo","hecuba"],"doubt":true,"note":"in some accounts","src":[7]},
    "machaon": {"n":"Machaon","k":"Machaon_(mythology)","parents":["asclepius"],"src":[8]},
    "podalirius": {"n":"Podalirius","k":"Podalirius","parents":["asclepius"],"src":[8]},
    "hygieia": {"n":"Hygieia","k":"Hygieia","parents":["asclepius"],"src":[9]},
    "actaeon": {"n":"Actaeon","k":"Actaeon","parents":["aristaeus","autonoe"],"src":[7]},
    "geleon": {"n":"Geleon","parents":["ion"],"src":[10]},
    "aegicores": {"n":"Aegicores","parents":["ion"],"src":[10]}
  },
  "unions": [
    {"a":"zeus","b":"hera","kind":"married","note":"brother and sister"},
    {"a":"hades","b":"persephone","kind":"married"}
  ],
  "notes": [
    {"about":["uranus","gaia"],"text":"In Hesiod Earth bears Heaven, her own partner, without a father."},
    {"about":["aphrodite"],"text":"In the Iliad Aphrodite is instead the daughter of Zeus and Dione."},
    {"about":["hephaestus"],"text":"In the Iliad Hephaestus is the son of Zeus and Hera."},
    {"about":["apollo","orpheus","linus","asclepius","ion"],"text":"Apollo has no attested wife; Orpheus and Linus are usually sons of Oeagrus, Asclepius's mother is Arsinoe in a Messenian version, and Ion is the son of Xuthus outside Euripides."}
  ],
  "sources": [
    "Hesiod, <i>Theogony</i> 126–138, 188–206, 404–408, 453–458, 912–944, trans. Hugh G. Evelyn-White (1914), Theoi Classical Texts Library, https://www.theoi.com/Text/HesiodTheogony.html. [Open access]",
    "<i>Homeric Hymn</i> 16, <i>To Asclepius</i> 1–4, trans. Hugh G. Evelyn-White (1914), Theoi Classical Texts Library, https://www.theoi.com/Text/HomericHymns3.html. [Open access]",
    "Apollodorus, <i>Library</i> 3.10.3, trans. James G. Frazer (1921), Theoi Classical Texts Library, https://www.theoi.com/Text/Apollodorus3.html. [Open access]",
    "Apollonius Rhodius, <i>Argonautica</i> 2.500–510, trans. R. C. Seaton (1912), Theoi Classical Texts Library, https://www.theoi.com/Text/ApolloniusRhodius2.html. [Open access]",
    "Pindar, <i>Pythian</i> 9.59–65, trans. Diane Arnson Svarlien (1990), Perseus Digital Library, https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0162:book=P.:poem=9. [Open access]",
    "Euripides, <i>Ion</i> 1555–1568, trans. Robert Potter (1938), Perseus Digital Library, https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0110:card=1553. [Open access]",
    "Apollodorus, <i>Library</i> 1.3.2 and 1.4.1, trans. James G. Frazer (1921), Theoi Classical Texts Library, https://www.theoi.com/Text/Apollodorus1.html. [Open access]",
    "Apollodorus, <i>Library</i> 3.12.5 and 3.4.4, trans. James G. Frazer (1921), Theoi Classical Texts Library, https://www.theoi.com/Text/Apollodorus3.html. [Open access]",
    "Homer, <i>Iliad</i> 2.729–732, trans. A. T. Murray (1924), Perseus Digital Library, https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0134:book=2:card=729. [Open access]",
    "Pausanias, <i>Description of Greece</i> 1.23.4, trans. W. H. S. Jones (1918), Theoi Classical Texts Library, https://www.theoi.com/Text/Pausanias1B.html. [Open access]",
    "Herodotus, <i>Histories</i> 5.66, trans. A. D. Godley (1920), Perseus Digital Library, https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126:book=5:chapter=66. [Open access]",
    "Homer, <i>Iliad</i> 5.370–374, trans. A. T. Murray (1924), Perseus Digital Library, https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0134:book=5:card=370. [Open access]",
    "Homer, <i>Iliad</i> 1.571–579, trans. A. T. Murray (1924), Perseus Digital Library, https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0134:book=1:card=568. [Open access]"
  ]
},
"thebes": {
  "title": "The royal house of Thebes",
  "people": {
    "labdacus": {"n":"Labdacus","k":"Labdacus","src":[2]},
    "menoeceus": {"n":"Menoeceus","k":"Menoeceus","src":[0]},
    "laius": {"n":"Laius","k":"Laius","parents":["labdacus"],"src":[0,2,3]},
    "jocasta": {"n":"Jocasta","k":"Jocasta","parents":["menoeceus"],"note":"called Epicaste in Homer","src":[0,1,3]},
    "polybus": {"n":"Polybus","k":"Polybus_of_Corinth","note":"king of Corinth","src":[0]},
    "oedipus": {"n":"Oedipus","k":"Oedipus","parents":["laius","jocasta"],"adopted":["polybus"],"full":true,"src":[0,1,3,4]},
    "euryganeia": {"n":"Euryganeia","k":"Euryganeia","note":"daughter of Hyperphas, in the Oedipodea","src":[0,3]},
    "eteocles": {"n":"Eteocles","k":"Eteocles","parents":["oedipus","jocasta"],"src":[0,2,3]},
    "polynices": {"n":"Polynices","k":"Polynices","parents":["oedipus","jocasta"],"src":[0,2,3,4]},
    "antigone": {"n":"Antigone","k":"Antigone","parents":["oedipus","jocasta"],"src":[0]},
    "ismene": {"n":"Ismene","k":"Ismene","parents":["oedipus","jocasta"],"src":[0]},
    "thersander": {"n":"Thersander","k":"Thersander_(Epigoni)","parents":["polynices"],"src":[2,3]},
    "adrastus": {"n":"Adrastus","parents":["polynices"],"src":[4]},
    "timeas": {"n":"Timeas","parents":["polynices"],"src":[4]},
    "laodamas": {"n":"Laodamas","parents":["eteocles"],"src":[2,3]}
  },
  "unions": [
    {"a":"oedipus","b":"jocasta","kind":"married","note":"his mother"},
    {"a":"oedipus","b":"euryganeia","kind":"married","note":"in the Oedipodea"}
  ],
  "notes": [
    {"about":["oedipus","jocasta","euryganeia","eteocles","polynices","antigone","ismene"],"text":"Homer's Epicaste hangs herself as soon as the truth is known, so Pausanias, following the Oedipodea, makes Euryganeia the mother of the four children; tragedy and Apollodorus make it Jocasta."}
  ],
  "sources": [
    "Apollodorus, <i>The Library</i> 3.5.7–9, trans. James George Frazer, Loeb Classical Library (London: William Heinemann, 1921), Perseus Digital Library, https://www.perseus.tufts.edu/hopper/text?doc=Apollod.%203.5. [Open access]",
    "Homer, <i>Odyssey</i> 11.271–280, trans. A. T. Murray, Loeb Classical Library (Cambridge, MA: Harvard University Press, 1919), Perseus Digital Library, https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0136%3Abook%3D11. [Open access]",
    "Apollodorus, <i>Library</i> 3.5.5, 3.6.1 and 3.7.2–3.7.3, trans. James G. Frazer (1921), Theoi Classical Texts Library, https://www.theoi.com/Text/Apollodorus3.html. [Open access]",
    "Pausanias, <i>Description of Greece</i> 9.5.10–9.5.14, trans. W. H. S. Jones (1918), Theoi Classical Texts Library, https://www.theoi.com/Text/Pausanias9A.html. [Open access]",
    "Pausanias, <i>Description of Greece</i> 2.20.5, trans. W. H. S. Jones (1918), Theoi Classical Texts Library, https://www.theoi.com/Text/Pausanias2B.html. [Open access]"
  ]
},
"roman-gods": {
  "title": "The Roman gods",
  "people": {
    "caelus": {"n":"Caelus","k":"Caelus","src":[0,1,4]},
    "terra": {"n":"Terra","k":"Terra_(mythology)","src":[1]},
    "saturn": {"n":"Saturn","k":"Saturn_(mythology)","parents":["caelus","terra"],"src":[0,1,2,4,6]},
    "ops": {"n":"Ops","k":"Ops","parents":["caelus","terra"],"src":[1,2]},
    "jupiter": {"n":"Jupiter","k":"Jupiter_(god)","parents":["saturn","ops"],"full":true,"src":[0,1,3,4,5,6]},
    "juno": {"n":"Juno","k":"Juno_(mythology)","parents":["saturn","ops"],"src":[1,2,3,4,6]},
    "neptune": {"n":"Neptune","k":"Neptune_(mythology)","parents":["saturn","ops"],"src":[1]},
    "pluto": {"n":"Pluto","k":"Pluto_(god)","parents":["saturn","ops"],"src":[1]},
    "ceres": {"n":"Ceres","k":"Ceres_(mythology)","parents":["saturn","ops"],"src":[1,2]},
    "vesta": {"n":"Vesta","k":"Vesta_(mythology)","parents":["saturn","ops"],"src":[1,2,7]},
    "maia": {"n":"Maia","src":[1,4]},
    "latona": {"n":"Latona","src":[1,4]},
    "alcmena": {"n":"Alcmena","src":[4,5]},
    "semele": {"n":"Semele","src":[5]},
    "dione": {"n":"Dione","k":"Dione_(mythology)","src":[1,4]},
    "silvia": {"n":"Silvia","k":"Rhea_Silvia","src":[7]},
    "penelope": {"n":"Penelope","src":[4]},
    "mars": {"n":"Mars","k":"Mars_(mythology)","parents":["jupiter","juno"],"src":[1,4,6,7]},
    "vulcan": {"n":"Vulcan","k":"Vulcan_(mythology)","parents":["jupiter","juno"],"src":[1,4]},
    "minerva": {"n":"Minerva","k":"Minerva","parents":["jupiter"],"note":"born from Jupiter's head","src":[1,4,6]},
    "mercury": {"n":"Mercury","k":"Mercury_(mythology)","parents":["jupiter","maia"],"src":[1,4]},
    "apollo": {"n":"Apollo","k":"Apollo","parents":["jupiter","latona"],"src":[1,4]},
    "diana": {"n":"Diana","k":"Diana_(mythology)","parents":["jupiter","latona"],"src":[1,4]},
    "hercules": {"n":"Hercules","k":"Hercules","parents":["jupiter","alcmena"],"src":[4,5]},
    "liber": {"n":"Liber","k":"Liber","parents":["jupiter","semele"],"note":"the Greek Bacchus","src":[5]},
    "venus": {"n":"Venus","k":"Venus_(mythology)","parents":["jupiter","dione"],"src":[1,3,4]},
    "romulus": {"n":"Romulus","k":"Romulus","parents":["mars","silvia"],"src":[7]},
    "remus": {"n":"Remus","k":"Remus","parents":["mars","silvia"],"src":[7]},
    "aeneas": {"n":"Aeneas","k":"Aeneas","parents":["venus"]},
    "aesculapius": {"n":"Aesculapius","k":"Asclepius","parents":["apollo"],"src":[4]},
    "anteros": {"n":"Anteros","k":"Anteros","parents":["mars","venus"],"note":"Cicero's third Cupid","src":[4]},
    "pan": {"n":"Pan","k":"Pan_(god)","parents":["mercury","penelope"],"src":[4]}
  },
  "unions": [
    {"a":"jupiter","b":"juno","kind":"married","note":"brother and sister"}
  ],
  "notes": [
    {"about":["jupiter","saturn","ops","caelus","terra","mars","vulcan","juno"],"text":"Hyginus makes Saturn and Ops children of Aether and Terra where Cicero names Caelus, and Ovid has Juno conceive Mars alone (Hyginus Vulcan) without Jupiter."}
  ],
  "sources": [
    "Cicero, <i>On the Nature of the Gods</i> 2.63–64, trans. H. Rackham (1933), LacusCurtius, https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cicero/de_Natura_Deorum/2A*.html. [Open access]",
    "Hyginus, <i>Fabulae</i>, Preface, trans. Mary Grant (1960), Theoi Classical Texts Library, https://www.theoi.com/Text/HyginusFabulae1.html. [Open access]",
    "Ovid, <i>Fasti</i> 6.285–288, trans. James G. Frazer (1931), Theoi Classical Texts Library, https://www.theoi.com/Text/OvidFasti6.html. [Open access]",
    "Virgil, <i>Aeneid</i> 1.46–47 and 1.254–257, trans. H. Rushton Fairclough (1916), Theoi Classical Texts Library, https://www.theoi.com/Text/VirgilAeneid1.html. [Open access]",
    "Cicero, <i>On the Nature of the Gods</i> 3.42, 3.53, 3.55–3.60, trans. H. Rackham (1933), LacusCurtius, https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cicero/de_Natura_Deorum/3A*.html. [Open access]",
    "Hyginus, <i>Fabulae</i> 155, Sons of Jove, trans. Mary Grant (1960), Theoi Classical Texts Library, https://www.theoi.com/Text/HyginusFabulae4.html. [Open access]",
    "Ovid, <i>Fasti</i> 5.229–258, trans. James G. Frazer (1931), Theoi Classical Texts Library, https://www.theoi.com/Text/OvidFasti5.html. [Open access]",
    "Ovid, <i>Fasti</i> 3.11–48, trans. James G. Frazer (1931), Theoi Classical Texts Library, https://www.theoi.com/Text/OvidFasti3.html. [Open access]"
  ]
},
"ptolemies-julio-claudians": {
  "title": "The last Ptolemies and the Julio-Claudians",
  "people": {
    "ptolemy-ix": {"n":"Ptolemy IX Soter","k":"Ptolemy_IX_Soter","src":[3,6],"life":{"b":-143,"c":true,"d":-81}},
    "ptolemy-xii": {"n":"Ptolemy XII Auletes","k":"Ptolemy_XII_Auletes","parents":["ptolemy-ix"],"src":[0,1,3,6,7,8],"life":{"b":-117,"c":true,"d":-51}},
    "cleopatra-vii": {"n":"Cleopatra VII","k":"Cleopatra_VII","parents":["ptolemy-xii"],"full":true,"note":"mother uncertain","src":[0,1,2,3,5,6,7],"life":{"b":-69,"d":-30}},
    "berenice-iv": {"n":"Berenice IV","k":"Berenice_IV","parents":["ptolemy-xii"],"note":"Cleopatra's sister or half-sister","src":[6,8],"life":{"b":-76,"c":true,"d":-55}},
    "arsinoe-iv": {"n":"Arsinoe IV","k":"Arsinoe_IV","parents":["ptolemy-xii"],"src":[1,2,6,7],"life":{"d":-41}},
    "ptolemy-xiii": {"n":"Ptolemy XIII","k":"Ptolemy_XIII_Theos_Philopator","parents":["ptolemy-xii"],"src":[1,2,6,7],"life":{"b":-61,"c":true,"d":-47}},
    "ptolemy-xiv": {"n":"Ptolemy XIV","k":"Ptolemy_XIV_Philopator","parents":["ptolemy-xii"],"src":[1,2,6,7],"life":{"b":-59,"c":true,"d":-44}},
    "julius-caesar": {"n":"Julius Caesar","k":"Julius_Caesar","src":[0,1,2,3,6,7],"life":{"b":-100,"d":-44,"age":55}},
    "mark-antony": {"n":"Mark Antony","k":"Mark_Antony","src":[0,1,2,3,4,5,10,11],"life":{"b":-83,"d":-30}},
    "octavia": {"n":"Octavia","k":"Octavia_the_Younger","src":[0,1,11],"life":{"b":-69,"d":-11,"ac":true}},
    "caesarion": {"n":"Caesarion","k":"Caesarion","parents":["cleopatra-vii","julius-caesar"],"doubt":true,"note":"Caesar's son by report","src":[0,1,2],"life":{"b":-47,"d":-30}},
    "alexander-helios": {"n":"Alexander Helios","k":"Alexander_Helios","parents":["cleopatra-vii","mark-antony"],"note":"a twin","src":[0,1,2],"life":{"b":-40}},
    "cleopatra-selene-ii": {"n":"Cleopatra Selene II","k":"Cleopatra_Selene_II","parents":["cleopatra-vii","mark-antony"],"note":"a twin","src":[0,1,2,4],"life":{"b":-40}},
    "ptolemy-philadelphus": {"n":"Ptolemy Philadelphus","parents":["cleopatra-vii","mark-antony"],"src":[0,1,2],"life":{"b":-36}},
    "juba-ii": {"n":"Juba II","k":"Juba_II","src":[0,1,2,4],"life":{"b":-48,"c":true,"d":23}},
    "ptolemy-of-mauretania": {"n":"Ptolemy of Mauretania","k":"Ptolemy_of_Mauretania","parents":["cleopatra-selene-ii","juba-ii"],"src":[4],"life":{"d":40}},
    "drusilla": {"n":"Drusilla","grandparents":["cleopatra-vii"],"note":"called Cleopatra's granddaughter by Tacitus, parents unnamed","src":[5]},
    "tiberius-claudius-nero": {"n":"Tiberius Claudius Nero","k":"Tiberius_Claudius_Nero_(father_of_Tiberius_Caesar)","src":[10],"life":{"b":-85,"c":true,"d":-33}},
    "livia": {"n":"Livia","k":"Livia","src":[0,10,11],"life":{"b":-58,"d":29}},
    "drusus": {"n":"Drusus the Elder","k":"Nero_Claudius_Drusus","parents":["tiberius-claudius-nero","livia"],"src":[0,9,10,11],"life":{"b":-38,"d":-9}},
    "antonia-minor": {"n":"Antonia Minor","k":"Antonia_Minor","parents":["mark-antony","octavia"],"src":[0,9,10,11],"life":{"b":-36,"d":37}},
    "claudius": {"n":"Claudius","k":"Claudius","parents":["drusus","antonia-minor"],"full":true,"src":[0,5,9,10,11,12],"life":{"b":-10,"d":54}},
    "germanicus": {"n":"Germanicus","k":"Germanicus","parents":["drusus","antonia-minor"],"note":"Claudius's elder brother","src":[0,10,11],"life":{"b":-15,"d":19}},
    "livilla": {"n":"Livilla","k":"Livilla","parents":["drusus","antonia-minor"],"src":[10],"life":{"b":-13,"c":true,"d":31}},
    "urgulanilla": {"n":"Plautia Urgulanilla","k":"Plautia_Urgulanilla","src":[9,10]},
    "aelia-paetina": {"n":"Aelia Paetina","k":"Aelia_Paetina","src":[9,10]},
    "messalina": {"n":"Messalina","k":"Messalina","src":[9,10],"life":{"d":48}},
    "agrippina": {"n":"Agrippina the Younger","k":"Agrippina_the_Younger","src":[0,9,10,12],"life":{"b":15,"d":59,"age":43}},
    "claudius-drusus": {"n":"Claudius Drusus","parents":["claudius","urgulanilla"],"note":"died a boy","src":[9,10]},
    "claudia": {"n":"Claudia","parents":["claudius","urgulanilla"],"note":"disowned","src":[9,10]},
    "claudia-antonia": {"n":"Claudia Antonia","k":"Claudia_Antonia","parents":["claudius","aelia-paetina"],"src":[9,10],"life":{"b":30,"c":true,"d":66}},
    "claudia-octavia": {"n":"Claudia Octavia","k":"Claudia_Octavia","parents":["claudius","messalina"],"src":[9,10],"life":{"b":40,"c":true,"d":62}},
    "britannicus": {"n":"Britannicus","k":"Britannicus","parents":["claudius","messalina"],"src":[9,10,12],"life":{"b":41,"d":55,"age":13}},
    "nero": {"n":"Nero","k":"Nero","parents":["agrippina"],"adopted":["claudius"],"src":[0,9,10,12],"life":{"b":37,"d":68,"age":30}},
    "poppaea": {"n":"Poppaea","src":[10],"life":{"b":30,"d":65,"ac":true}},
    "claudia-augusta": {"n":"Claudia Augusta","parents":["nero","poppaea"],"note":"died an infant","src":[10],"life":{"b":63,"d":63}}
  },
  "unions": [
    {"a":"cleopatra-vii","b":"ptolemy-xiii","kind":"married","note":"brother and sister, co-rulers under their father's will"},
    {"a":"cleopatra-vii","b":"ptolemy-xiv","kind":"married","note":"brother and sister, married at Caesar's command"},
    {"a":"cleopatra-vii","b":"julius-caesar","kind":"partner","note":"not her husband in Roman law"},
    {"a":"cleopatra-vii","b":"mark-antony","kind":"partner","note":"called her husband by some writers"},
    {"a":"claudius","b":"urgulanilla","kind":"married","note":"divorced"},
    {"a":"claudius","b":"aelia-paetina","kind":"married","note":"divorced"},
    {"a":"claudius","b":"messalina","kind":"married","note":"put to death after marrying Gaius Silius"},
    {"a":"claudius","b":"agrippina","kind":"married","note":"Claudius's niece"},
    {"a":"nero","b":"claudia-octavia","kind":"married","note":"childless"}
  ],
  "notes": [
    {"about":["cleopatra-vii","caesarion","ptolemy-xii"],"text":"Her mother is uncertain — Strabo says only Auletes' eldest daughter was legitimate, while one modern genealogy thinks that her mother was probably Cleopatra V, her father's wife — so her mother's side is left open; Caesarion's father is Caesar only by report."},
    {"about":["claudius","nero","claudia-octavia","claudia-antonia"],"text":"No child of his own blood is recorded as leaving children — Octavia's marriage to Nero was childless and Suetonius names none for Antonia's two husbands — so his one attested grandchild comes through the adoption of Nero."}
  ],
  "sources": [
    "Plutarch, <i>Antony</i>, in <i>Plutarch's Lives</i>, vol. 9, trans. Bernadotte Perrin, Loeb Classical Library (London: William Heinemann; Cambridge, MA: Harvard University Press, 1920), https://archive.org/details/plutarchs-lives-in-11-volumes.-vol.-9-loeb-101. [Open access]",
    "Chris Bennett, “Cleopatra VII,” <i>Egyptian Royal Genealogy</i>, 2001–2007, archived by Tyndale House, https://www.instonebrewer.com/TyndaleSites/Egypt/ptolemies/cleopatra_vii.htm. [Open access]",
    "Cassius Dio, <i>Roman History</i> 42.35.4–5, 42.44.1–4, 49.41.1–3, 51.15.5–6 and 51.21.8, Loeb Classical Library, LacusCurtius, https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/home.html. [Open access]",
    "Strabo, <i>Geography</i> 17.1.11, trans. H. C. Hamilton and W. Falconer (London: George Bell, 1903), ToposText, https://topostext.org/work/144. [Open access]",
    "Suetonius, <i>Caligula</i> 26.1, Loeb Classical Library (1914), LacusCurtius, https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Caligula*.html. [Open access]",
    "Tacitus, <i>Histories</i> 5.9, Loeb Classical Library vol. 3 (1931), LacusCurtius, https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Tacitus/Histories/5A*.html. [Open access]",
    "Chris Bennett, “Ptolemy XII,” <i>Egyptian Royal Genealogy</i>, 2001–2007, archived by Tyndale House, https://www.instonebrewer.com/TyndaleSites/Egypt/ptolemies/ptolemy_xii.htm. [Open access]",
    "Chris Bennett, “Ptolemy XIV,” <i>Egyptian Royal Genealogy</i>, 2001–2007, archived by Tyndale House, https://www.instonebrewer.com/TyndaleSites/Egypt/ptolemies/ptolemy_xiv.htm. [Open access]",
    "Chris Bennett, “Berenice IV,” <i>Egyptian Royal Genealogy</i>, 2001–2007, archived by Tyndale House, https://www.instonebrewer.com/TyndaleSites/Egypt/ptolemies/berenice_iv.htm. [Open access]",
    "Jona Lendering, “Claudius,” Livius.org, accessed 30 October 2026, https://www.livius.org/articles/person/claudius/. [Open access]",
    "Suetonius, <i>Claudius</i> 1.1, 1.6, 3.2, 11.3, 26.2–3, 27.1–2 and 39.2, <i>Tiberius</i> 4.3 and <i>Nero</i> 35.1–3, Loeb Classical Library (1914), LacusCurtius, https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/home.html. [Open access]",
    "Plutarch, <i>Life of Antony</i> 87.3, Loeb Classical Library vol. 9 (1920), LacusCurtius, https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Antony*.html. [Open access]",
    "Tacitus, <i>Annals</i> 12.25–26, Loeb Classical Library vol. 4 (1937), LacusCurtius, https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Tacitus/Annals/12A*.html. [Open access]"
  ]
},
"uruk-kings": {
  "title": "The early kings of Uruk",
  "people": {
    "lugalbanda": {"n":"Lugalbanda","k":"Lugalbanda","note":"divine hero, king of Uruk","src":[0,1,2]},
    "ninsun": {"n":"Ninsun","k":"Ninsun","note":"goddess","src":[0,1,2]},
    "gilgamesh": {"n":"Gilgamesh","k":"Gilgamesh","parents":["lugalbanda","ninsun"],"full":true,"note":"king of Uruk","src":[0,1,2]},
    "ur-nungal": {"n":"Ur-Nungal","parents":["gilgamesh"],"note":"king of Uruk, also read Ur-lugal","src":[0]},
    "utul-kalamma": {"n":"Utul-kalamma","parents":["ur-nungal"],"note":"king of Uruk","src":[0]}
  },
  "unions": [
    {"a":"lugalbanda","b":"ninsun","kind":"married"}
  ],
  "notes": [
    {"about":["gilgamesh","lugalbanda"],"text":"The Sumerian poems make Gilgamesh the son of Ninsun and Lugalbanda, but the Sumerian king list names his father as a lillu-demon, a high priest of Kullab. The king list names Ur-Nungal as his son and Utul-kalamma as Ur-Nungal's son, with no mother for either."}
  ],
  "sources": [
    "Thorkild Jacobsen, <i>The Sumerian King List</i>, Assyriological Studies 11 (Chicago: University of Chicago Press, 1939), 90–91, https://isac-assets.s3.amazonaws.com/isac-publications/as11.pdf?VersionId=FEqKER.nJakCKcK5diDmCxAfld5HjVsA. [Open access]",
    "Samuel Noah Kramer, <i>The Sumerians: Their History, Culture, and Character</i> (Chicago: University of Chicago Press, 1963), 191, https://isac-assets.s3.amazonaws.com/isac-publications/sumerians.pdf?VersionId=uz4oGrMGRZ5wEhNBEr6TNUvfaMl8wQFo. [Open access]",
    "“Gilgamesh and Huwawa, Version A,” in J. A. Black et al., <i>The Electronic Text Corpus of Sumerian Literature</i>, c.1.8.1.5, lines 90–91 (Oxford, 1998–2006), https://etcsl.orinst.ox.ac.uk/section1/tr1815.htm. [Open access]"
  ]
},
"egyptian-gods": {
  "title": "The Egyptian gods of Heliopolis",
  "people": {
    "shu": {"n":"Shu","k":"Shu_(Egyptian_god)","note":"god of air","src":[1,2]},
    "tefnut": {"n":"Tefnut","k":"Tefnut","note":"goddess of moisture","src":[1,2]},
    "geb": {"n":"Geb","k":"Geb","parents":["shu","tefnut"],"note":"god of the earth","src":[0,1,2]},
    "nut": {"n":"Nut","k":"Nut_(goddess)","parents":["shu","tefnut"],"note":"goddess of the sky","src":[0,1,2]},
    "osiris": {"n":"Osiris","k":"Osiris","parents":["geb","nut"],"note":"god of the dead","src":[0,1,2]},
    "isis": {"n":"Isis","k":"Isis","parents":["geb","nut"],"src":[0,1,2]},
    "set": {"n":"Seth","k":"Set_(deity)","parents":["geb","nut"],"src":[0,1,2]},
    "nephthys": {"n":"Nephthys","k":"Nephthys","parents":["geb","nut"],"src":[0,1,2]},
    "horus": {"n":"Horus","k":"Horus","parents":["osiris","isis"],"src":[0]},
    "anubis": {"n":"Anubis","k":"Anubis","parents":["osiris","nephthys"],"full":true,"note":"in Plutarch's account","src":[0]}
  },
  "unions": [{"a":"geb","b":"nut","kind":"married","note":"brother and sister"},{"a":"osiris","b":"isis","kind":"married"},{"a":"set","b":"nephthys","kind":"married"}],
  "notes": [{"about":["anubis","osiris","nephthys"],"text":"Plutarch makes Anubis the son of Nephthys by Osiris, who took her for Isis; Nephthys, the wife of Seth, exposed the child for fear of him, and Isis found him with the help of dogs. Plutarch also gives the five children of Rhea (Nut) different fathers, where the Heliopolitan genealogy makes Geb the father of all four."}],
  "sources": [
    "Plutarch, <i>Isis and Osiris</i> 12, 14, in <i>Moralia</i>, vol. 5, trans. Frank Cole Babbitt, Loeb Classical Library 306 (Cambridge, MA: Harvard University Press, 1936), 31–39, https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Moralia/Isis_and_Osiris*/A.html. [Open access]",
    "W. Max Müller, <i>Egyptian Mythology</i>, in <i>The Mythology of All Races</i>, vol. 12, ed. Louis Herbert Gray (Boston: Marshall Jones, 1918), 215–16, https://archive.org/details/mythologyofallra12gray. [Open access]",
    "Jenny Hill, “The Ennead,” Ancient Egypt Online, accessed 19 November 2026, https://ancientegyptonline.co.uk/ennead/. [Open access]"
  ]
}
};
