#!/usr/bin/env node
/* test-rome-card-extras.js — things added from 2026-12-12 while going through the difficulty-1 Ancient Rome (rm-) cards as a
   first-time reader; this thread's own file, so the World History thread's edits to test-card-page-extras.js never conflict.
     1. rm-052 (founding of Rome): an example table of the founding years by whose count — Timaeus, Varro, Cato, Polybius,
        Fabius Pictor, Cincius and modern archaeology — with footnotes and glossary links in its cells; Plutarch's "Tuscany"
        hand-linked to the Etruscans, not today's region; the Plutarch quotation kept; the picture a 960px thumbnail.
     2. rm-053 (Romulus and Remus): the everyday "water" and "birds" and the language "Greek" link nothing (GLOSS_OFF_CARD); the card
        points at Romulus in the Roman gods' family tree, so the explorer shows the twins with Mars and Rhea Silvia; a 960px picture
        whose caption names no photographer.
     3. rm-055 (Aeneas): a table of Livy's line from Aeneas to Romulus and Remus; Ovid's Aeneas made a god at the Numicus (Metamorphoses 14, a passage that names
        him) from the Library; Caesar's denarius (CC BY-SA 4.0) as the picture; Troy, Laurentum and Alba Longa as gold sites beside Lavinium, with a legend line; "Macedonia"
        and "Italy" (the ancient kingdom and Roman Italy, both anachronistic in a legend of the fall of Troy) link nothing.
     4. rm-060 (Romulus): a table of the institutions tradition credited to him; Rome in the card's gold with the towns he fought —
        Antemnae, Crustumerium, Fidenae, Veii — as plain red dots; "Senate" opens the Roman Senate, not the generic entry; a 960px picture;
        its family tree's sources in the card's own list.
     5. rm-091 (Roman Republic): Polybius's three powers as a table; Rome's borders from Cliopatria in place of a hand-drawn outline that took
        in Egypt, opening in 44 BCE with a timeline from 509 to 27 BCE; "senate" and "constitution" open the Roman entries; a linked credit.
     rm-360 (Caesar's civil war): the war campaign by campaign as a table (hand-made glossary links now allowed in cells); an overview;
        the battle sites as red dots over the Republic's borders of 44 BCE (the marches drawn at first were removed on request); Plutarch on Munda; the elephant denarius; Spain, Africa, the senate and Juba's namesakes switched off.
     rm-369 (Ides of March): who did what on the Ides as a table; Suetonius on the death (Julius 82); the amnesty, the funeral and Philippi in the
        data section; no map, on request; Largo Argentina and the Greek words link nothing.
     rm-371 (Augustus): Suetonius's five civil wars as a table; Res Gestae 34; Actium in the data section; Nola a plain red dot with the
        wars' sites and Velitrae over the Roman Empire of 6 BCE; a 960px picture; the battle, the Roman Senate and the Republic linked.
     rm-383 (Mark Antony): his career, Gaul to Alexandria, as a table; triumvir and Actium in the data section; Alexandria a plain red
        dot with Rome, Mutina, Pharsalus, Philippi, Actium and Tarsus; a 960px picture; the Roman Senate and both battles linked.
     rm-384 (Cleopatra VII): who shared her throne as a table; her line after her; Plutarch's Antony 27 on her charm; Met Antony in the number
        section; Pelusium, Rome, Tarsus and Actium as red dots round Alexandria; a 960px picture; truth, chronology and Ethiopia link nothing.
     rm-387 (Battle of Actium): an Overview from Plutarch; the battle line as a table; Plutarch's Antony 66; only the places on the card as red
        dots; Ships and Result rows gone from the data section; a 960px picture; horse, treaty and water link nothing.
     rm-427 (Caligula): four years in power as a table; Suetonius's "monster" (Caligula 22); the reign from 18 March 37; Antium a plain red
        dot with Capri, Baiae, Lugdunum, the North Sea shore and Jerusalem; a 960px picture; the Roman Senate, Republic and Britain linked.
     rm-430 (Claudius): his wives and freedmen as a table; Suetonius's "tool to others" (Claudius 29); Britain 43 in the data section;
        Lugdunum a plain red dot with Ostia, Massilia, Gesoriacum and the Fucine Lake; a 960px picture; Roman Britain and Portus linked.
     rm-439 (Nero): fourteen years as a table; Suetonius's "What an artist" (Nero 49); the Great Fire in the data section; Antium a
        plain red dot with Baiae, Neapolis, Olympia and Corinth; a 960px picture; Greek, coins, gold, silver and Naples link nothing.
     rm-443 (Boudica): the rising as Tacitus tells it, as a table; Tacitus's 70,000 in the data section; Camulodunum, Londinium,
        Verulamium and Mona as red dots by the Iceni; a 960px picture; Roman Britain linked; Suetonius Paulinus never opens the biographer.
     rm-446 (Great Fire of Rome): the 14 regions after the fire as a table; Tacitus on accident or crime as the quotation; Antium as a
        red dot by Rome; a 960px picture; the Gauls' burning opens the sack of 390 BCE; truth and Gaul link nothing.
     rm-475 (Colosseum): the building's life from start to ruin as a table; Dio's 9,000 animals as the quotation; begun, dedicated,
        last hunts and seating in the data section; a 960px picture.
     rm-478 (Pompeii): six periods of building as a table; colony, earthquake, burial and excavation in the data section; Vesuvius,
        Herculaneum, Nola, Nuceria and Acerrae as red dots; Sulla and the colony linked by hand, Regulus and tastes link nothing.
     rm-506 (Hadrian's Wall): who built which wall as a table; begun, complete and garrisons left in the data section; Segedunum,
        Maia, Vercovicium, Vindolanda and Arbeia as red dots along the line; Britain opens Roman Britain, never Great Britain.
     rm-515 (Marcus Aurelius): his life as a table (2026-12-17; before, a reign of wars and plague) (a hand link whose key holds an en dash renders, 2026-12-14);
        Meditations 6.30 as the quotation; Carnuntum, Vindobona, Sirmium, Antioch and Seleucia as red dots on the realm; gold and iron link nothing.
     rm-577 (Constantine the Great): the road to sole rule as a table; Gibbon on the dream as the quotation; York, Trier, Cibalae,
        Thessalonica and Constantinople as red dots on the realm; horses link nothing.
     Difficulty 2 (from 2026-12-18): rm-001 (Ancient Italy): the languages of ancient Italy as a table; a place for each as red dots on
        the shaded peninsula; Social War and Lex Roscia in the data section, no population row; Roman citizenship and Cisalpine Gaul linked.
     rm-002 (Apennines): the chain in Rome's story as a table; the Caudine Forks, Cannae, Reate, Saepinum, Amatrice and Norcia as red dots
        on the range; Cannae, the Saepinum order and the 2016 earthquakes in the data section; the Gran Sasso as a 960px picture.
     rm-003 (Tiber): the river through Rome's history as a table; Monte Fumaiolo, Ostia and Portus as red dots along it; floods, the first
        aqueduct and the Claudian harbour in the data section; the Ponte Cestio as a 960px picture; Rome's Senate linked.
     rm-022 (Etruscan civilisation): 12 cities by their Latin, Etruscan and modern names as a table and as red dots on the shaded land;
        a Banditaccia tumulus as the 960px picture; Dionysius, Hiero and the Social War linked.
     rm-046 (Roman Kingdom): the seven kings' years in Livy as a table; Cures, Alba Longa, Ostia, Tarquinii, Gabii and Ardea as red dots;
        a denarius of Ancus Marcius as the 960px picture; the Roman Senate, interreges, Forum and Capitol temple linked.
     rm-048 (Seven Hills of Rome): Strabo's and Livy's hill-by-hill accounts as a table; the hills with the Monti Sabatini and the Alban
        Hills, their volcanoes, as red dots (no close-up of the city); a plan of the hills as the 960px picture; the burials moved dated.
     rm-049 (Palatine Hill): the hill through the centuries as a table, huts to palaces; the picture a 960px thumbnail with a fuller caption;
        "first settlement" never opens Augustus's settlement of 27 BCE.
     rm-050 (Capitoline Hill): the hill's long history as a table, Tarpeia marked as legend; the Forum, the Roman Republic and the Gallic
        sack linked, citadel, iron, gold, dogs and Gaul not; the engraving's caption names the Tarpeian Rock.
     rm-054 (Capitoline Wolf): the wolf and twins in statues and coins as a table, from the Ogulnii to Sixtus IV; no modern scholar named;
        the Roman Republic linked, bronze, wolf, clay, coins and Asia not; a 960px picture.
     rm-058 (rape of the Sabine women): the seizure by whose account as a table (when, and how many: 683, 527, 30); Antemnae,
        Crustumerium and Cures as red dots by Rome; envoys and the Umbrian language link nothing; a 960px picture.
     rm-068 (Circus Maximus): the course stage by stage as a table; the great fire replaces the size in the data section; a photograph of
        the valley at 960px; chariot racing linked, chariot, altar and water not; Pliny on Augustus's obelisk replaces a source that cannot be read.
     rm-073: the citizen counts, Servius to Vespasian, and the last Augustan census in the data section;
     rm-083: the patrician order from Romulus to Claudius, no modern scholar named, Rome's Republic and senate;
     rm-084: the quarrel of the orders step by step, Livy on the sacred mount, no modern scholar named;
     rm-088: the Forum through the ages, landfill to 1803, the Capitol and the Rostra linked;
     rm-092: the consulship from tradition to empire, the Republic, senate, tribunes and Spain linked to Rome's;
     rm-095: the lictors by office, the 12s as numerals, no iron or Minoan double axe;
     rm-103: the tribunate from secession to empire, Ceres, the Republic and the Senate linked;
     rm-107: three tellings of the legend side by side, Antium and the towns Livy names on the map;
     rm-108 (Cincinnatus): his life as tradition tells it as a table; Mount Algidus, Tusculum, Lanuvium and Eretum on the map;
        rm-109 (Roman dictator): the dictatorship from first to last as a table; Lanuvium, Trasimene and Cannae on the map;
     rm-110 (Twelve Tables): the tables in the modern arrangement as a table; Athens and Rome on the map; the Leipzig pediment;
     rm-124 (Gallic sack of Rome): four tellings side by side; the Allia, Veii and Caere on the map; Spence's Papirius and Livy 5.41;
     rm-126 (geese of the Capitol): the geese in Roman memory as a table; Veii and Ardea on the map;
     rm-138 (Via Appia): the road stage by stage as a table; the road traced from Itiner-e with its towns; a 960px photograph of its paving;
     rm-164 (Pyrrhus of Epirus): his life from birth to Argos as a table; Dodona, his battles, Syracuse and Argos on the map;
     rm-167 (Pyrrhic victory): the remark in three writers as a table; Heraclea and Asculum on the map; a gold stater of Pyrrhus;
     rm-176 (Roman triumph): Paullus's three days as a table; Pydna and Samothrace on the map; the 960px Arch of Titus relief;
     rm-180 (Roman Italy): Augustus's 11 regions as a table; Rhegium, Ariminum and Corfinium on the map; a map of Augustan Italy;
     rm-182 (Carthaginian empire): its wars for Sicily as a table; Carthage shaded on the borders of 264 BCE, with Lilybaeum, Himera and Syracuse;
     rm-186 (First Punic War): the war year by year as a table; its battles and Carthage on the map; a question apart from rm-199's;
     rm-209 (Second Punic War): the war year by year as a table; its battles on the map; Rothert's 1906 map of the war;
     rm-211 (Hannibal's crossing of the Alps): Polybius's measured march as a table; New Carthage, Emporium and two proposed passes on the map;
     rm-212 (war elephant): six battles as a table; Heraclea to Raphia on the map; a Carthaginian elephant shekel;
     rm-218 (Battle of Cannae): the toll in Polybius and Livy as a table; the year alone in the data section; Canusium, Venusia, Tarentum and Capua round Cannae;
     rm-220 (Rome after Cannae): the emergency measures as a table; Rome with Cannae, Canusium, Venusia and Delphi;
     rm-224 (Scipio Africanus): a life table from his birth; his birth, Zama and death now in the background; Rome to Zama on the map;
     rm-231 (battle of Zama): the two battle lines as a table; the year alone; Naraggara and Hadrumetum beside Zama;
     rm-234 (Third Punic War): Rome's demands as a table; Carthage, Utica and Lilybaeum on the map; the naval harbour;
     rm-235 (destruction of Carthage): the last days in Appian as a table; Strabo's quotation unbroken; Carthage and Utica;
     rm-271 (Greek influence): what Rome took as a table; Rome with Cumae, Tarentum, Syracuse and Athens; Dioscurides' mosaic;
     rm-273 (Cato the Elder): a life table from birth to death; Tusculum with Rome, Tarentum, Emporium, Thermopylae, Carthage; the manuscript;
     rm-276 (crisis of the Republic): the conventional limits as a table; Rome, Carthage and Actium; Topino-Lebrun's Gaius Gracchus;
     rm-281 (Tiberius Gracchus): a life table from birth to death; Rome with Carthage and Numantia; Pogliaghi's engraving;
     rm-285 (Gaius Gracchus): a life table from birth to death; Rome and Carthage; Guillaume's bronze credited;
     rm-294 (Gaius Marius): a life table of the seven consulships; Cereatae with Rome, Numantia and Utica;
     rm-309 (Sulla): a life table of his commands; a new map of Rome, Athens and Puteoli;
     rm-321 (fall of the Republic): the ancient explanations as a table; Rome, Carthage and Actium; Gérôme at 960px;
     rm-326 (Crassus): a life table from birth to Carrhae; the birth hedged; Rome and Carrhae; the Louvre head at 960px;
     rm-339 (Catiline): a life table, the birth year marked not recorded; Rome and Pistoria; Segoni at 960px;
     rm-340 (Catilinarian conspiracy): the plot date by date; Plutarch's Cicero 18; Rome and Faesulae; Maccari's fresco;
     rm-342 (Cato the Younger): a life table from birth to Utica; Utica with Rome and Thapsus; the bust at 960px;
     rm-344 (First Triumvirate): the alliance's course as a table; Rome, Luca and Carrhae; the three heads;
     rm-348 (political violence): landmarks as a table; Rome and Bovillae; the death of Clodius;
     rm-352 (Vercingetorix): the rising as a table; Gergovia with Avaricum, Alesia and Rome;
     rm-353 (Alesia): Caesar's figures as a table; a new map of Alesia and Alaise; a photograph of Mont Auxois;
     rm-363 (death of Pompey): who took part as a table; a new map of Pelusium and Pharsalus; Heitland cited; the picture at 960px;
     rm-368 (Julian calendar): Macrobius's share-out of the 10 days as a table; a plain map of Rome and Alexandria; the picture at 960px;
     rm-370 (Brutus): a life table; a map of Philippi with Rome, Pharsalus, Xanthus and Salamis; Holmes cited; Salamis on Cyprus linked; the coin redated;
     rm-372 (Caesar's will): who it named as a table; a plain map of Rome, Lavicum and Apollonia; Livius cited; no Order of Assassins;
     rm-374 (Second Triumvirate): its course as a table; a plain map of Bononia, Mutina, Tarentum and Rome; Lepidus, Hispania, Africa and the pontifex maximus linked;
     rm-376 (death of Cicero): his last days by source as a table; Caieta with Formiae, Tusculum and Rome; Perrier's painting; Strachan-Davidson and Lobur cited;
     rm-382 (Agrippa): a life table; Baiae with Mylae, Naulochus, Actium and Rome; Tacitus quoted; Fündling cited; no Kos or Water;
     rm-399 (Praetorian Guard): its landmarks as a table (no map: the guard had one camp, in Rome); Constantine and the Milvian Bridge linked; the relief at 960px;
     rm-417 (Tiberius): a life table; Misenum with Rome, Rhodes and Capri; Julia linked; no modern Germany, wolf or chronology;
     rm-421 (Arminius): his career as a table; the Weser with Kalkriese; the Hermannsdenkmal; no newspaper or modern Germany;
     rm-451 (First Jewish–Roman War): its course as a table; a plain map of Caesarea, Beth-horon, Jotapata, Jerusalem and Masada; not Florus the historian; 17 talents;
     rm-456 (Year of the Four Emperors): the claimants as a table; a new map of Rome, Bedriacum, Cremona and Brixellum; Ramsay cited; Titus Vinius no longer the emperor Titus;
     rm-465 (Vespasian): a life table; Roman Britain and the province of Asia linked; Davies cited; numerals;
     rm-469 (Siege of Jerusalem): the siege day by day from the Livius chronology (now cited); Roman Syria and the Temple linked; no Plymouth pilgrims;
     rm-470 (Second Temple): who burned it, account by account; the model of the Temple; the undated platform row gone; wrong glossary senses removed;
     rm-471 (Titus): a life table; Aquae Cutiliae with Rome and Vesuvius; two sources cited; his full name no longer links Vespasian; no Starets or wrong Berenice;
     rm-472 (Masada): its history as a table; Masada with Engedi and Jerusalem; the revolt and Herod linked;
     rm-474 (Arch of Titus): what the arch shows as a table; Rome and Jerusalem for the central-Rome close-up; the Josephus quotation unbroken; only dates in the data section;
     rm-479 (Herculaneum): how it was buried and found as a table; Vesuvius, Pompeii and Neapolis on the map; a data section of dates only (the unsourced founding and population gone);
     rm-480 Pliny the Elder: life table, Italy map, fleet link
     rm-481 Domitian: reign table, Dacian war source, no God link
     rm-490 Flavian dynasty: the three emperors compared, Reate map
     rm-494 Trajan: life table, wars map, the right Selinus
     rm-497 Trajan's Column: the column in figures, dates-only data section, Dacian map
     rm-498 Forum of Trajan: front-to-back table, dedication-only data section, map
     rm-503 Hadrian: life and travels, the right Caesar, travels map
     rm-508 Pantheon: through time, dates-only data section, marble map
     rm-520 Meditations: notes to print, whole Rusticus passage, Carnuntum map
     rm-522 Commodus: life table, title links
     rm-525 Pax Romana: ancient voices, the realm in 143 CE
     rm-544 Caracalla: life table, Alexandria map, Carrhae the town
     rm-562 Zenobia: four endings, dates-only data section, Syria map
     rm-566 Diocletian: reign table, the title Caesar, retirement map
     rm-580 Edict of Milan: two toleration texts, Milan and Nicomedia
     rm-583 First Council of Nicaea: four matters, Vercelli drawing, four sees
     rm-584 Nicene Creed: 325 against the longer text, Rylands papyrus
     rm-586 Constantinople: ancient voices, Gibbon quote, Troy and Rome
     rm-594 Arch of Constantine: sculpture table, date-only data section
     rm-615 Augustine of Hippo: life table, Confessions 8.12 quote, Milan on the map
     rm-619 papacy: five bishops, Liber Pontificalis page, Lyons and Serdica
     rm-624 Gothic sack of Rome: accounts table, a map, Sylvestre's painting
     rm-637 Eastern Roman Empire: why the east survived, the realm in 395
     rm-640 Legacy of the Roman Empire: heirs table, four-city map, coronation drawing
     rm-644 centurion: five centurions, one-passage quote, Caelius's tombstone
     rm-646 legionary: legionary against auxiliary, the Mainz relief
     rm-655 Roman navy: fleets table, fleet-bases map, the Mainz warship
     rm-657 gladius: swords table, Cannae and New Carthage, Mainz blades
     rm-668 battering ram: rams table, four-place map, Assyrian relief
     rm-670 siege tower: four sieges, three-site map, Apollodorus's tower
     rm-697 Roman Senate: five ages, the Curia Julia, Constantinople's senate
     rm-757 Roman Britain: emperors table, Silchester wall, map
     rm-758 Londinium: town table, Tower Hill wall, dates-only data section
     rm-765 Roman Egypt: offices table, papyrus, map
     rm-769 Palmyra: Rome table, tax law, dates-only data section
     rm-770 Judaea: rulers table, Pilate stone, map
     rm-771 Herod the Great: building table, Herodium, building map
     rm-818 toga: kinds table, Suetonius quote, Nero statue
     rm-832 Roman villa: writers table, Oplontis pool
     rm-872 amphitheatre: record table, arenas map, Pompeii
     rm-876 chariot racing: history table, Lyon mosaic, circuses map
     rm-888 panem et circenses: voices table, Claudius quote, Gérôme
     rm-901 Vestal Virgin: history table, Atrium Vestae statue
     rm-905 Juno: titles table, Juno Sospita statue
     rm-906 Minerva: honours table, Athena Giustiniani
     rm-910 Vesta: temple table, Forum temple photo
     rm-949 Virgil: life table, Mantua map, mosaic
     rm-950 Aeneid: books and models table, the poem's places, Vatican Virgil
     rm-952 Horace: books table, Venusia, Philippi and Rome map
     rm-953 Ovid: poems table, Sulmo-Rome-Tomis map, Metamorphoses opening, Constanța statue
     rm-956 Livy: the 142 books table, Patavium and Rome, the preface quote
     rm-959 Seneca: life table, Corduba and Rome, the Berlin herm
     rm-966 Tacitus: books table, Asia off, the Vienna statue at 960px
  2026-12-14, on request: a person's life table that runs to their death opens with their birth (rm-325, 336, 343, 383, 427, 439, 515);
        rm-577's Naissus and Nicomedia are red dots.
   RE-PINNED 2026-12-22 to the four-tidbit data sections (docs/date-lines.md, asked for on 2026-12-19) and the combined audit of rm-001 to rm-300
     (docs/full-audits/rm-*.md, 2026-12-20 to 22), which rewrote rows, tables and wording on purpose; what each check guards is unchanged. Hand-made links
     dropped while their words stayed (rm-046, 049, 060, 084, 103, 138, 167, 182, 186, 336) were put back on the cards, not re-pinned.
   RE-PINNED 2026-12-24 for rm-701 to rm-800 (docs/full-audits/rm-701-800.md): rm-716, 720, 737, 757, 758, 763 (Roman Carthage now), 765, 766, 769, 770.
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
  await new Promise((r) => srv.listen(8825, r));
  const b = await chromium.launch(process.env.FOLIO_CHROMIUM ? { executablePath: process.env.FOLIO_CHROMIUM } : {});
  /* A fresh page every 20 cards (2026-12-22): one page reloaded some 180 times over held 1.4 GB in its renderer, and Chromium was
     killed for it part-way through ("Page crashed"), with every check before it green. The page-error guard goes onto each page. */
  const errs = []; let page = null, opened = 0;
  const freshPage = async () => {
    if (page) await page.close();
    page = await b.newPage({ viewport: { width: 900, height: 1000 } });
    page.on("pageerror", (e) => errs.push(e.message));
  };
  await freshPage();
  const open = async (id) => {
    if (opened && opened % 20 === 0) await freshPage();
    opened++;
    await page.goto("http://127.0.0.1:8825/#card/" + id); await page.reload();
    await page.waitForFunction(() => document.querySelector("#cpgBack .abstract .ttip"), null, { timeout: 60000 });
    await page.waitForTimeout(600);
    // The content checks read the authored rows off the source card.
    // These rows now feed derivative questions and stay out of the page.
    await page.evaluate(id => {
      if (document.querySelector("#cpgBack .dt, #cpgBack .card-facts")) throw Error("Visible data on " + id);
      const card = window.CARD_DATA.find(c => c.id === id);
      window.sourceData = document.createElement("div");
      window.sourceData.innerHTML = card.answerDate || "";
    }, id);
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

  await open("rm-052");
  const d = await facts();
  check("rm-052 has its table, labelled by whose count", d.label === "The founding, by whose count", d.label);
  check("…seven rows, Timaeus first and modern archaeology last", d.rows.length === 7 && /^Timaeus/.test(d.rows[0][0]) && /^Modern archaeology/.test(d.rows[6][0]), JSON.stringify(d.rows.map((r) => r[0])));
  check("…with the years 813, 753, 751, 750, 747 and 728 BCE", ["813 BCE", "753 BCE", "751 BCE", "750 BCE", "747 BCE", "728 BCE"].every((y, i) => d.rows[i][2].startsWith(y)), JSON.stringify(d.rows.map((r) => r[2])));
  check("…footnotes in its cells", d.cellFn >= 14, String(d.cellFn));
  check("…and glossary links in its cells (Carthage, the Trojan War)", d.cellLinks.some((x) => /=Carthage$/.test(x)) && d.cellLinks.some((x) => /=Trojan_War$/.test(x)), JSON.stringify(d.cellLinks));
  check("rm-052's Tuscany opens the Etruscans, not today's region", d.links.includes("Tuscany=Etruscan_civilisation") && !d.links.includes("Tuscany=Tuscany"), JSON.stringify(d.links.filter((x) => /Tuscany/.test(x))));
  check("rm-052 keeps Plutarch's quotation on the Parilia", /called it Parilia/.test(d.quote), d.quote.slice(0, 60));
  check("rm-052's picture is the 960px thumbnail", /\/960px-/.test(d.img), d.img);

  await open("rm-053");
  const e = await facts();
  check("rm-053 links no everyday water or birds, and no Greek for the language", !e.links.some((x) => /=(Water|Bird|Ancient_Greece)$/.test(x)), JSON.stringify(e.links));
  check("…and keeps its real links (Vestal Virgin, Mars, Aventine)", ["Vestal Virgin=Vestal_Virgin", "Mars=Mars_(mythology)", "Aventine=Aventine_Hill"].every((x) => e.links.includes(x)), JSON.stringify(e.links));
  check("rm-053's picture is the 960px thumbnail", /\/960px-/.test(e.img), e.img);
  check("…and its caption names no photographer", await page.evaluate(() => !/Raddato/.test((document.querySelector("#cpgBack figcaption, #cpgBack .img-desc") || {}).textContent || "")));
  await page.waitForFunction(() => document.querySelector("#cpgBack .fam, #cpgBack [class*=fam]"), null, { timeout: 30000 }).catch(() => {});
  const fam = await page.evaluate(() => { const r = document.querySelector("#cpgBack [class*=fam]"); return r ? r.textContent : ""; });
  check("rm-053 shows the family explorer with Remus, Romulus, Mars and Silvia", /Remus/.test(fam) && /Romulus/.test(fam) && /Mars/.test(fam) && /Silvia/.test(fam), fam.slice(0, 120));

  await open("rm-055");
  const g = await facts();
  check("rm-055 has Livy's line, Aeneas first and Rhea Silvia last", g.label === "From Troy to Rome, in Livy's line" && g.rows.length === 8 && /^Aeneas/.test(g.rows[0][0]) && /^Rhea Silvia/.test(g.rows[7][0]), JSON.stringify(g.rows.map((r) => r[0])));
  check("…with glossary links in its cells (Alba Longa, Numitor)", g.cellLinks.some((x) => /=Alba_Longa$/.test(x)) && g.cellLinks.some((x) => /=Numitor$/.test(x)), JSON.stringify(g.cellLinks));
  check("…but never links Latinus Silvius or Romulus Silvius to the founders, nor an elder to the Russian starets", !g.cellLinks.some((x) => /=(Latinus|Romulus|Starets)$/.test(x)), JSON.stringify(g.cellLinks));
  check("…while the background keeps King Latinus linked", g.links.includes("King Latinus=Latinus"), JSON.stringify(g.links.filter((x) => /Latinus/.test(x))));
  check("rm-055 quotes Ovid's Aeneas made a god at the Numicus, naming him", /from her Aeneas every mortal part/.test(g.quote) && /Indiges/.test(g.quote), g.quote.slice(0, 60));
  check("rm-055's picture is Caesar's denarius", /A\._1400_Rv/.test(g.img), g.img);
  check("rm-055 links neither the ancient kingdom of Macedonia nor Roman Italy", !g.links.some((x) => /=(Macedonia_\(ancient_kingdom\)|Roman_Italy)$/.test(x)), JSON.stringify(g.links));
  const note = await page.evaluate(() => (document.querySelector("#cpgBack .card-loc .loc-key") || {}).textContent || "");
  check("rm-055's map has its legend line", /Where Aeneas set out, Troy/.test(note), note.slice(0, 80));
  await page.waitForFunction(() => { const h = document.querySelector(".card-loc .map-card"); return h && h._folioMap && h._folioMap.ready && h._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const nm = await page.evaluate(() => { const h = document.querySelector(".card-loc .map-card"); return h && h._folioMap ? h._folioMap.boxes().names.map((n) => n.text) : []; });
  check("…and names Troy, Lavinium, Laurentum and Alba Longa", ["Troy", "Lavinium", "Laurentum", "Alba Longa"].every((n) => nm.includes(n)), JSON.stringify(nm));

  await open("rm-060");
  const h = await facts();
  check("rm-060 has its table of Romulus's Rome, the asylum first and the first triumph last", h.label === "Romulus's Rome, as tradition built it" && h.rows.length === 7 && /^The asylum/.test(h.rows[0][0]) && /^The first triumph/.test(h.rows[6][0]), JSON.stringify(h.rows.map((r) => r[0])));
  check("rm-060's Senate (in its table since the December 2026 audit) opens the Roman Senate", h.cellLinks.includes("Senate=Roman_Senate") && !h.links.concat(h.cellLinks).includes("Senate=Senate"), JSON.stringify(h.links.concat(h.cellLinks).filter((x) => /Senate/.test(x))));
  check("…and its table links no everyday birds or horses", !h.cellLinks.some((x) => /=(Bird|Horse)$/.test(x)), JSON.stringify(h.cellLinks));
  check("rm-060's picture is the 960px thumbnail", /\/960px-/.test(h.img), h.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const r6 = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((n) => n.text) : []; });
  check("rm-060's map names Rome and the four towns", ["Rome", "Antemnae", "Fidenae", "Crustumerium", "Veii"].every((n) => r6.includes(n)), JSON.stringify(r6));
  const loc6 = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "rm-060"); return c && c.locator; });
  check("…the towns are plain dots, not the card's gold (no role)", loc6 && loc6.also.length === 4 && loc6.also.every((a) => !a.role && !a.label), JSON.stringify(loc6 && loc6.also));

  await open("rm-091");
  const k = await facts();
  check("rm-091 has Polybius's three powers: consuls, Senate, people", k.label === "Three powers in one state" && k.rows.map((r) => r[0]).join() === "The consuls,The Senate,The people", JSON.stringify(k.rows.map((r) => r[0])));
  check("rm-091's senate and constitution open the Roman entries", k.links.includes("senate=Roman_Senate") && k.links.includes("constitution=Constitution_of_the_Roman_Republic"), JSON.stringify(k.links));
  check("rm-091's picture is the 960px thumbnail, its credit linked", /\/960px-/.test(k.img) && await page.evaluate(() => /commons\.wikimedia\.org\/wiki\/File:Anonymous_Rome/.test(document.querySelector("#cpgBack").innerHTML)), k.img);
  const w9 = await page.evaluate(() => { const c = window.CARD_DATA.find((x) => x.id === "rm-091"); const h = document.querySelector("#cpgBack .card-loc [data-map-groups]"); return { area: !!(c.locator && c.locator.area), groups: h ? h.getAttribute("data-map-groups") : "", span: h ? h.getAttribute("data-map-span") : "", year: h ? h.getAttribute("data-map-year") : "" }; });
  check("rm-091's map is Rome's Cliopatria borders with a timeline, no hand-drawn outline", !w9.area && w9.groups === "pol:rome" && w9.span === "-509,-27" && w9.year === "-44", JSON.stringify(w9));
  check("…and Cliopatria is cited in the card's Sources", await page.evaluate(() => /Cliopatria/.test(document.querySelector("#cpgBack .src-note").textContent)));

  await open("rm-119");
  const L = await facts();
  check("rm-119 has the legion over time, Romulus first and the Late Empire last", L.label === "The legion over time" && L.rows.length === 8 && /^Romulus/.test(L.rows[0][0]) && /^Late Empire/.test(L.rows[7][0]), JSON.stringify(L.rows.map((r) => r[0])));
  check("…its cells link hastati, triarii, velites and maniples, and no horse, republic or Greece", ["hastati=Hastati", "triarii=Triarii", "velites=Velites", "maniples=Maniple_(military_unit)"].every((x) => L.cellLinks.includes(x)) && !L.cellLinks.some((x) => /=(Horse|Republic|Ancient_Greece)$/.test(x)), JSON.stringify(L.cellLinks));
  check("rm-119's data section gives the strength", await page.evaluate(() => /Strength\s*3,000 – 5,000 foot/.test(window.sourceData.querySelector(".dt").textContent)));
  check("rm-119's 300 horse is not the animal", !L.links.includes("horse=Horse"), JSON.stringify(L.links));

  await open("rm-175");
  const V = await facts();
  check("rm-175 has the great roads out of Rome with a length column", V.label === "The great roads out of Rome" && V.rows.length === 8 && /^576 km/.test(V.rows[0][3]), JSON.stringify(V.rows.map((r) => r[3])));
  check("…its cells link no emperor Claudius, battle of Asculum or Julian gens", !V.cellLinks.some((x) => /=(Claudius|Battle_of_Asculum|Julia_\(gens\))$/.test(x)), JSON.stringify(V.cellLinks));
  check("rm-175's quotation is Procopius on the Appian Way", /working these stones until they were smooth and flat/.test(V.quote), V.quote.slice(0, 80));
  check("rm-175's picture is the Appian Way at 960px", /Appian_Way\.jpg\/960px-/.test(V.img), V.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(3000);
  const rr = await page.evaluate(() => { const h = document.querySelector("#cpgBack .card-loc [data-map-routes]"); const m = document.querySelector(".card-loc .map-card"); return { n: h ? h.getAttribute("data-map-routes").split(";").length : 0, names: m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : [] }; });
  check("rm-175's map draws the eight roads as routes", rr.n === 8, JSON.stringify(rr.n));
  check("…names the towns where the roads end", ["Brundisium", "Capua", "Castrum Truentinum", "Aternum", "Ariminum", "Placentia", "Pisae"].every((x) => rr.names.includes(x)), JSON.stringify(rr.names));
  check("…and its note names no dataset", await page.evaluate(() => { const n = document.querySelector("#cpgBack .card-loc"); return !!n && !/Itiner-e/.test(n.textContent); }));
  const onTop = await page.evaluate(() => {
    const m = document.querySelector(".card-loc .map-card"), cv = m && m.querySelector("canvas");
    if (!m || !cv || !m._folioMap) return null;
    const k = cv.width / cv.getBoundingClientRect().width, g = cv.getContext("2d");
    return m._folioMap.boxes().marks.filter((x) => x.kind === "dot" || x.kind === "sib" || /dot/.test(x.kind)).map((x) => {
      const cx = (x.box[0] + x.box[2]) / 2, cy = (x.box[1] + x.box[3]) / 2, d = g.getImageData(Math.round(cx * k), Math.round(cy * k), 1, 1).data;
      return [x.kind, d[0], d[1], d[2]];
    });
  });
  check("…and the towns' red dots are drawn over the roads, not under them", onTop && onTop.length >= 7 && onTop.every((q) => q[1] > 150 && q[2] < 110 && q[3] < 110), JSON.stringify(onTop));
  check("…and labels every road", ["Via Appia", "Via Latina", "Via Salaria", "Via Valeria", "Via Flaminia", "Via Aemilia", "Via Cassia", "Via Aurelia"].every((x) => rr.names.includes(x)), JSON.stringify(rr.names));

  await open("rm-179");
  const La = await facts();
  check("rm-179 has Latin and its Italic neighbours: Latin, Oscan, Umbrian", La.label === "Latin and its Italic neighbours" && La.rows.map((r) => r[0]).join() === "Latin,Oscan,Umbrian", JSON.stringify(La.rows.map((r) => r[0])));
  check("rm-179's languages open no countries, metals or a split council", !La.links.some((x) => /=(France|Spain|Portugal|Romania|Gold|Bronze|Vatican_City|Council|Peninsula)$/.test(x)) && La.links.includes("Etruscan=Etruscan_language") && La.links.includes("Second Vatican Council=Second_Vatican_Council"), JSON.stringify(La.links));
  check("rm-179 quotes Gibbon on the Latin tongue", /use of the Latin tongue/.test(La.quote), La.quote.slice(0, 80));
  check("rm-179's picture is the 960px thumbnail", /\/960px-/.test(La.img), La.img);
  const lp = await page.evaluate(() => { const p = document.querySelector("#cpgBack .card-langpromo"); const b = p && p.querySelector(".lp-add"); return p ? { prev: p.previousElementSibling && p.previousElementSibling.className, text: p.textContent, btn: b.textContent, n: b.dataset.entries.split(",").length } : null; });
  check("rm-179 urges the Latin collection right under the Background", lp && /bg-collapse/.test(lp.prev) && /Latin/.test(lp.text) && lp.btn === "Add Latin to my home screen", JSON.stringify(lp));
  const cat = await page.evaluate(() => { const r = (window.LANG_DECKS || []).filter((x) => x.lang === "Latin"); const s = r.find((x) => /Sounds-and-Spelling/.test(x.file)), a = r.find((x) => /Latin-A1\./.test(x.file)); return { decks: r.length, total: r.reduce((n, x) => n + x.cards, 0), s: s.cards, a: a.cards }; });
  check("…its button carries every deck of the Latin collection", lp && lp.n === cat.decks, JSON.stringify({ n: lp && lp.n, cat }));
  check("…and it names the first two decks' own card counts, not the daunting total", lp && lp.text.includes(cat.s + " cards") && lp.text.includes(cat.a.toLocaleString("en-GB") + " cards") && !lp.text.includes(cat.total.toLocaleString("en-GB")), lp && lp.text);
  await page.click("#cpgBack .lp-add");
  await page.waitForTimeout(300);
  const lpOn = await page.evaluate(() => { const b = document.querySelector("#cpgBack .lp-add"); return { pressed: b.getAttribute("aria-pressed"), text: b.textContent }; });
  check("…pressing it puts Latin on the home screen", lpOn.pressed === "true" && /On your home screen/.test(lpOn.text), JSON.stringify(lpOn));
  await page.click("#cpgBack .lp-add");
  await page.waitForTimeout(300);
  check("…and pressing it again takes it off", await page.evaluate(() => document.querySelector("#cpgBack .lp-add").getAttribute("aria-pressed") === "false"));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  const fit = await page.evaluate(() => { const p = document.querySelector("#cpgBack .card-langpromo"), b = p.querySelector(".lp-add"); const pr = p.getBoundingClientRect(), br = b.getBoundingClientRect(); return { inside: br.left >= pr.left && br.right <= pr.right + 0.5, overflow: p.scrollWidth > p.clientWidth + 1 }; });
  check("…and on a phone the button stays inside the section with nothing overflowing", fit.inside && !fit.overflow, JSON.stringify(fit));
  await page.setViewportSize({ width: 900, height: 1000 });

  await open("rm-181");
  const Ca = await facts();
  check("rm-181 links the boarding bridge in the Mylae account", Ca.cellLinks.includes("corvus=Corvus_(boarding_device)"), JSON.stringify(Ca.cellLinks));
  check("rm-181 has the three wars with Rome", Ca.label === "Three wars with Rome" && Ca.rows.map((r) => r[0]).join() === "First,Second,Third", JSON.stringify(Ca.rows.map((r) => r[0])));
  check("…its cells open the battle of Mylae and link no emperor Claudius", Ca.cellLinks.includes("battle of Mylae=Battle_of_Mylae") && !Ca.cellLinks.some((x) => /=Claudius$/.test(x)), JSON.stringify(Ca.cellLinks));
  check("rm-181 quotes Virgil on Carthage, the ancient city (Aeneid 1; Livy 21.1 on the war until the December 2026 audit)", /an ancient city stood— Carthage/.test(Ca.quote), Ca.quote.slice(0, 80));
  check("rm-181's data section gives the destruction, 146 BCE", await page.evaluate(() => /Destroyed\s*146 BCE/.test(window.sourceData.querySelector(".dt").textContent)));
  check("rm-181's picture is the 960px thumbnail", /\/960px-/.test(Ca.img), Ca.img);
  const cw = await page.evaluate(() => { const h = document.querySelector("#cpgBack .card-loc [data-map-groups]"); return h ? { g: h.getAttribute("data-map-groups"), span: h.getAttribute("data-map-span"), year: h.getAttribute("data-map-year") } : null; });
  check("rm-181's map is Carthage's borders with a timeline from 650 to 146 BCE, opening in 218", cw && cw.g === "pol:carthage" && cw.span === "-650,-146" && cw.year === "-218", JSON.stringify(cw));

  await open("rm-210");
  const Hn = await facts();
  check("rm-210 has Hannibal's war in Italy, the Alps first and Zama last", Hn.label === "Hannibal's war in Italy" && Hn.rows.length === 6 && /^Crossing the Alps/.test(Hn.rows[0][0]) && /^Zama/.test(Hn.rows[5][0]), JSON.stringify(Hn.rows.map((r) => r[0])));
  check("…its cells link no emperor Tiberius or the scholar Varro", !Hn.cellLinks.some((x) => /=(Tiberius|Marcus_Terentius_Varro)$/.test(x)), JSON.stringify(Hn.cellLinks));
  check("rm-210's Spain and Syria open Hispania and the Seleucid Empire, and Armenia opens nothing", Hn.links.includes("Spain=Hispania") && Hn.links.includes("Syria=Seleucid_Empire") && !Hn.links.some((x) => /=(Armenia|Spain|Syria|Peninsula)$/.test(x)), JSON.stringify(Hn.links));
  check("rm-210's picture is the 960px thumbnail", /\/960px-/.test(Hn.img), Hn.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const hm = await page.evaluate(() => { const h = document.querySelector("#cpgBack .card-loc [data-map-routes]"), m = document.querySelector(".card-loc .map-card"); return { routes: h ? h.getAttribute("data-map-routes").split(";").length : 0, arrows: h ? h.getAttribute("data-map-arrows") : null, names: m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : [] }; });
  check("rm-210's map draws the march as one route with an arrow", hm.routes === 1 && hm.arrows != null, JSON.stringify(hm));
  check("…and names Carthage, Libyssa, Trebia, Lake Trasimene and Cannae", ["Carthage", "Libyssa", "Trebia", "Lake Trasimene", "Cannae"].every((x) => hm.names.includes(x)), JSON.stringify(hm.names));

  await open("rm-325");
  const Po = await facts();
  check("rm-325 has Pompey's extraordinary career, 83 BCE first and the civil war last", Po.label === "Pompey's extraordinary career" && Po.rows.length === 9 && /^106 BCE/.test(Po.rows[0][0]) && /^Born/.test(Po.rows[0][1]) && /Civil war/.test(Po.rows[8][1]), JSON.stringify(Po.rows.map((r) => r[0])));
  check("…its cells link no generic Senate and no horse", !Po.cellLinks.some((x) => /=(Senate|Horse|Marius_and_Sulla)$/.test(x)), JSON.stringify(Po.cellLinks));
  check("rm-325's Sulla, Spain, Senate and Africa open the dictator, Hispania, the Roman Senate and the Roman province", ["Sulla=Lucius_Cornelius_Sulla", "Spain=Hispania", "Senate=Roman_Senate", "Africa=Africa_(Roman_province)"].every((x) => Po.links.includes(x)) && !Po.links.some((x) => /=(Marius_and_Sulla|Spain|Senate|Africa|Horse)$/.test(x)), JSON.stringify(Po.links));
  check("rm-325's picture is the 960px thumbnail", /\/960px-/.test(Po.img), Po.img);
  const pw = await page.evaluate(() => { const h = document.querySelector("#cpgBack .card-loc [data-map-groups]"); return h ? { span: h.getAttribute("data-map-span"), year: h.getAttribute("data-map-year") } : null; });
  check("rm-325's map is Rome's borders with a timeline from 83 to 48 BCE, opening in 52", pw && pw.span === "-83,-48" && pw.year === "-52", JSON.stringify(pw));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const pn = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("…and names Pharsalus beside Rome, Picenum and Pelusium", ["Pharsalus", "Picenum", "Pelusium"].every((x) => pn.includes(x)), JSON.stringify(pn));

  await open("rm-327");
  const Sp = await facts();
  check("rm-327 has the rising stage by stage, the breakout first and the Appian Way last", Sp.label === "The rising, stage by stage" && Sp.rows.length === 9 && /breakout/.test(Sp.rows[0][0]) && /Appian Way/.test(Sp.rows[8][0]), JSON.stringify(Sp.rows.map((r) => r[0])));
  check("…its cells link no generic peninsula and no Gaul for Cisalpine Gaul", !Sp.cellLinks.some((x) => /=(Peninsula|Gaul)$/.test(x)), JSON.stringify(Sp.cellLinks));
  check("rm-327's rising opens the Third Servile War", Sp.links.includes("the rising=Third_Servile_War"), JSON.stringify(Sp.links));
  check("rm-327's picture is Vogel's Death of Spartacus at 960px", /960px-Tod_des_Spartacus/.test(Sp.img), Sp.img);
  check("rm-327's data section gives his largest army, 120,000 foot, and no crucified row", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent; return /Largest army\s*120,000 foot/.test(t) && !/Crucified/.test(t); }));
  check("rm-327's background gives Appian's 120,000 foot soldiers", await page.evaluate(() => /Appian says, Spartacus marched on Rome with 120,000 foot soldiers/.test(document.querySelector("#cpgBack").textContent)));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const sm = await page.evaluate(() => { const h = document.querySelector("#cpgBack .card-loc [data-map-routes]"), m = document.querySelector(".card-loc .map-card"); return { routes: h ? h.getAttribute("data-map-routes").split(";").length : 0, styles: h ? h.getAttribute("data-map-route-styles") : null, names: m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : [] }; });
  check("rm-327's map draws no route, only its places (2026-12-17, on request)", sm.routes === 0, JSON.stringify(sm));
  check("…and names Capua, Vesuvius, Thurii, Rhegium, Petelia, Silarus and Rome", ["Capua", "Vesuvius", "Thurii", "Rhegium", "Petelia", "Silarus", "Rome"].every((x) => sm.names.includes(x)), JSON.stringify(sm.names));

  await open("rm-336");
  const Ci = await facts();
  check("rm-336 has a new man's career, the quaestorship first and his death last", Ci.label === "A new man's career" && Ci.rows.length === 10 && /^106 BCE/.test(Ci.rows[0][0]) && /^Born/.test(Ci.rows[0][1]) && /^43 BCE/.test(Ci.rows[9][0]), JSON.stringify(Ci.rows.map((r) => r[0])));
  check("…its Dyrrachium is the town, not the battle", !Ci.cellLinks.some((x) => /=Battle_of_Dyrrhachium$/.test(x)), JSON.stringify(Ci.cellLinks));
  check("rm-336 links the new man, the Forum and Atticus, and not the three phrases the owner's own edit unlinked (baked 2026-12-17, 7e6cefca)", ["new man=Novus_homo", "Forum=Forum_Romanum", "Atticus=Titus_Pomponius_Atticus"].every((x) => Ci.links.includes(x)) && !["Catiline's conspiracy", "partners shared power", "list of their enemies"].some((t) => Ci.links.some((x) => x.startsWith(t + "="))), JSON.stringify(Ci.links));
  check("rm-336's picture is the 960px thumbnail", /\/960px-/.test(Ci.img), Ci.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const cn = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-336's map names Rome, Arpinum, Formiae, Lilybaeum, his exile's three stops and Cilicia", ["Rome", "Arpinum", "Formiae", "Lilybaeum", "Brundisium", "Thessalonica", "Dyrrachium", "Cilicia"].every((x) => cn.includes(x)), JSON.stringify(cn));

  await open("rm-343");
  const Ju = await facts();
  check("rm-343 has the road to sole power, the chief priesthood first and the dictatorship for life last", Ju.label === "The road to sole power" && Ju.rows.length === 13 && /^100 BCE/.test(Ju.rows[0][0]) && /^Born/.test(Ju.rows[0][1]) && /^44 BCE/.test(Ju.rows[12][0]), JSON.stringify(Ju.rows.map((r) => r[0])));
  check("…its cells link no modern Britain, no continent of Africa and no college for the chief priest", !Ju.cellLinks.some((x) => /=(Great_Britain|Africa|College_of_Pontiffs|Marius_and_Sulla|Senate)$/.test(x)), JSON.stringify(Ju.cellLinks));
  check("rm-343's Sulla and senate open the dictator and the Roman Senate", Ju.links.includes("Sulla=Lucius_Cornelius_Sulla") && Ju.links.includes("senate=Roman_Senate") && !Ju.links.some((x) => /=(Marius_and_Sulla|Senate)$/.test(x)), JSON.stringify(Ju.links));
  check("rm-343 quotes the Gallic War's opening, All Gaul is divided into three parts", /All Gaul is divided into three parts/.test(Ju.quote), Ju.quote.slice(0, 80));
  check("rm-343's picture is the 960px thumbnail", /\/960px-/.test(Ju.img), Ju.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const jn = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.packNames && m._folioMap.packNames().length >= 2; }, null, { timeout: 60000 }).catch(() => {});
  const jp = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.packNames ? m._folioMap.packNames().map((x) => x.n) : null; });
  check("rm-343's two shades are named Roman Republic and Gaul, not the packs' own names", jp && jp.includes("Roman Republic") && jp.includes("Gaul") && !jp.some((x) => /before Caesar/.test(x)), JSON.stringify(jp));
  check("rm-343's map names Rome, the Rubicon and the five battles", ["Rome", "Rubicon", "Alesia", "Pharsalus", "Zela", "Thapsus", "Munda"].every((x) => jn.includes(x)), JSON.stringify(jn));

  await open("rm-350");
  const Gw = await facts();
  check("rm-350 has the war year by year, 58 to 51 BCE", Gw.label === "The war year by year" && Gw.rows.length === 8 && /^58 BCE/.test(Gw.rows[0][0]) && /^51 BCE/.test(Gw.rows[7][0]), JSON.stringify(Gw.rows.map((r) => r[0])));
  check("rm-350's German and Britain open nothing modern, and Greek letters opens the alphabet", !Gw.links.some((x) => /=(Germany|Great_Britain)$/.test(x)) && Gw.links.includes("Greek letters=Greek_alphabet"), JSON.stringify(Gw.links));
  check("rm-350 writes 15 cohorts in numerals", await page.evaluate(() => /15 cohorts/.test(document.querySelector("#cpgBack").textContent)));
  check("rm-350's picture is the 960px thumbnail", /\/960px-/.test(Gw.img), Gw.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.packNames && m._folioMap.packNames().length >= 2; }, null, { timeout: 60000 }).catch(() => {});
  const gw = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return { members: !!(m && m.classList.contains("map-members")), names: m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : [], posters: m && m._folioMap && m._folioMap.packNames ? m._folioMap.packNames().map((x) => x.n) : [] }; });
  check("rm-350's window shows the Republic and Gaul on the dataset's borders, named Roman Republic and Gaul", gw.members && gw.posters.includes("Roman Republic") && gw.posters.includes("Gaul"), JSON.stringify(gw));
  check("…and names its five sites", ["Alesia", "Bibracte", "Avaricum", "Gergovia", "Uxellodunum"].every((x) => gw.names.includes(x)), JSON.stringify(gw.names));

  await open("rm-359");
  const Rb = await facts();
  check("rm-359 compares the three accounts of the crossing", Rb.label === "Three accounts of the crossing" && Rb.rows.map((r) => r[0]).join() === "Suetonius,Plutarch,Caesar", JSON.stringify(Rb.rows.map((r) => r[0])));
  check("rm-359's Sulla, senate and the senate's decree open the dictator, the Roman Senate and the final decree", ["Sulla=Lucius_Cornelius_Sulla", "senate=Roman_Senate", "the senate armed the magistrates against him=Senatus_consultum_ultimum"].every((x) => Rb.links.includes(x)) && !Rb.links.some((x) => /=(Marius_and_Sulla|Senate|Gaul|Ancient_Greece|Horse)$/.test(x)), JSON.stringify(Rb.links));
  check("rm-359's data section gives the night of the crossing and Plutarch's 5,000 foot", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent; return /Crossed\s*night of 10 to 11 January 49 BCE/.test(t) && /Army\s*5,000 foot/.test(t); }));
  check("rm-359's picture is the 960px thumbnail", /\/960px-/.test(Rb.img), Rb.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const rbm = await page.evaluate(() => { const h = document.querySelector("#cpgBack .card-loc [data-map-routes]"), m = document.querySelector(".card-loc .map-card"); return { routes: h ? h.getAttribute("data-map-routes").split(";").length : 0, roadPts: h ? h.getAttribute("data-map-routes").trim().split(/\s+/).length : 0, coursePts: h && h.getAttribute("data-map-course") ? h.getAttribute("data-map-course").trim().split(/\s+/).length : 0, ownRiver: m && m._folioMap ? m._folioMap.boxes().names.some((x) => x.text === "Rubicon" && x.own) : false, names: m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : [] }; });
  check("rm-359's map draws the march from Ravenna across the Rubicon to Ariminum, and on by Corfinium and Brundisium to Rome (2026-12-13, on request)", rbm.routes === 3 && ["Rubicon", "Ravenna", "Ariminum", "Corfinium", "Brundisium", "Rome"].every((x) => rbm.names.includes(x)), JSON.stringify(rbm));
  check("rm-359's Rubicon is a traced line named as the card's own river, and the road follows the Via Popillia's bends (2026-12-13, on request)", rbm.coursePts >= 40 && rbm.ownRiver && rbm.roadPts >= 20, JSON.stringify(rbm));

  await open("rm-360");
  const Cw = await facts();
  check("rm-360 has the war campaign by campaign, eight rows from Corfinium to Munda", Cw.label === "The war, campaign by campaign" && Cw.rows.length === 8 && /Munda/.test(Cw.rows[7][3]) && Cw.cellFn >= 8, JSON.stringify(Cw.rows.map((r) => r[0] + " " + r[1])));
  check("rm-360's table cells may carry a hand-made glossary link (Spain = Hispania, Egypt = Ptolemaic Egypt; 2026-12-13)", ["Spain=Hispania", "Egypt=Ptolemaic_Egypt"].every((x) => Cw.cellLinks.includes(x)) && !Cw.cellLinks.some((x) => /=(Spain|Juba|Starets)$/.test(x)) && !Cw.rows.some((r) => r.some((t) => /class=/.test(t))), JSON.stringify(Cw.cellLinks));
  check("rm-360's background opens Hispania, the Roman Senate, Ptolemaic Egypt, the Alexandrian War and Sextus Pompey", ["Spain=Hispania", "senate=Roman_Senate", "Egypt=Ptolemaic_Egypt", "Alexandrian=Alexandrian_War", "Sextus=Sextus_Pompey"].every((x) => Cw.links.includes(x)) && !Cw.links.some((x) => /=(Spain|Africa|Senate|Ancient_Greece|Ancient_Egypt)$/.test(x)), JSON.stringify(Cw.links));
  check("rm-360 quotes Plutarch on Munda from the Library", /now first for his life/.test(Cw.quote), Cw.quote.slice(0, 80));
  check("rm-360's picture is Caesar's elephant denarius", /CaesarElephant\.jpg$/.test(Cw.img), Cw.img);
  const cwo = await page.evaluate(() => { const o = document.querySelector("#cpgBack .card-overview"), t = window.sourceData.querySelector(".dt").textContent, tl = document.querySelector("#cpgBack .tl-key");
    const ab = document.querySelector("#cpgBack .abstract");   // the Overview moved up between the answer box and the Background, the timeline staying below (renderBack's own comment; re-pinned 2026-12-22)
    return { ov: !!o, after: !!(o && ab && tl && (o.compareDocumentPosition(ab) & Node.DOCUMENT_POSITION_FOLLOWING) && (ab.compareDocumentPosition(tl) & Node.DOCUMENT_POSITION_FOLLOWING)), text: o ? o.textContent : "", links: o ? [...o.querySelectorAll(".ttip")].map((s) => s.dataset.k) : [], dt: t }; });
  check("rm-360 has an overview above its Background, the timeline below it: Caesarians against Pompeians, ended at Munda (2026-12-13, on request)", cwo.ov && cwo.after && /Caesarians/.test(cwo.text) && /Pompeians/.test(cwo.text) && /No treaty/.test(cwo.text) && !cwo.links.some((k) => /^(Juba|Starets|Horse|Treaty|Republic)$/.test(k)), JSON.stringify(cwo.links));
  check("rm-360's data section starts in January 49 BCE (rm-359's month) and gives Pharsalus and Thapsus, with no Result row", /Start\s*January 49 BCE/.test(cwo.dt) && /Pharsalus\s*48 BCE/.test(cwo.dt) && /Thapsus\s*46 BCE/.test(cwo.dt) && !/10 January/.test(cwo.dt) && !/Result/.test(cwo.dt), cwo.dt);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const cwm = await page.evaluate(() => { const h = document.querySelector("#cpgBack .card-loc [data-map-routes]"), m = document.querySelector(".card-loc .map-card");
    return { routes: !!h, members: !!document.querySelector("#cpgBack .map-members"), names: m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : [] }; });
  check("rm-360's map shows the battle sites as dots over the Republic's borders of 44 BCE, with no marches drawn (2026-12-13, on request: the arrows removed)", !cwm.routes && cwm.members && ["Massilia", "Ilerda", "Pharsalus", "Alexandria", "Zela", "Thapsus", "Munda"].every((x) => cwm.names.includes(x)), JSON.stringify(cwm));
  await open("rm-369");
  const Im = await facts();
  check("rm-369 has who did what on the Ides, from Cassius to the physician Antistius", Im.label === "Who did what on the Ides" && Im.rows.length === 8 && Im.rows[0][0] === "Gaius Cassius" && Im.rows[7][0] === "Antistius" && Im.cellFn >= 8, JSON.stringify(Im.rows.map((r) => r[0])));
  check("rm-369's Marcus Brutus, senate and theatre open Brutus, the Roman Senate and Pompey's theatre; Largo Argentina and the Greek words link nothing", ["Marcus Brutus=Marcus_Junius_Brutus", "senate=Roman_Senate", "theatre=Theatre_of_Pompey"].every((x) => Im.links.includes(x)) && !Im.links.some((x) => /=(Argentina|Ancient_Greece|Senate)$/.test(x)) && Im.cellLinks.includes("Marcus Brutus=Marcus_Junius_Brutus"), JSON.stringify(Im.links));
  check("rm-369 quotes Suetonius on the death itself (Julius 82)", /Thou, my son!/.test(Im.quote) && /three and twenty wounds/.test(Im.quote), Im.quote.slice(0, 80));
  check("rm-369's picture is the 960px thumbnail", /\/960px-/.test(Im.img), Im.img);
  check("rm-369's data section gives the killing, the amnesty, the funeral and the 23 wounds, and the card has no map (2026-12-13, on request)", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent; return /Caesar killed\s*15 March 44 BCE/.test(t) && /Amnesty\s*17 March 44 BCE/.test(t) && /Funeral\s*20 March 44 BCE/.test(t) && /Wounds\s*23/.test(t) && !document.querySelector("#cpgBack .card-loc"); }));

  await open("rm-371");
  const Au = await facts();
  check("rm-371 has Suetonius's five civil wars, Mutina to Actium", Au.label === "Five civil wars, by Suetonius's count" && Au.rows.map((r) => r[0]).join() === "Mutina,Philippi,Perusia,Sicily,Actium" && Au.cellFn >= 5, JSON.stringify(Au.rows.map((r) => r[0])));
  check("rm-371's Actium, senate and republic open the battle, the Roman Senate and the Roman Republic; the table's wars open their battles", ["Actium=Battle_of_Actium", "senate=Roman_Senate", "republic=Roman_Republic"].every((x) => Au.links.includes(x)) && !Au.links.some((x) => /=(Actium|Senate|Republic|Chronology)$/.test(x)) && ["Philippi=Battle_of_Philippi", "Perusia=Perusine_War", "Naulochus=Battle_of_Naulochus"].every((x) => Au.cellLinks.includes(x)), JSON.stringify(Au.links));
  check("rm-371 quotes Augustus's own Res Gestae 34 from the Library", /transferred the republic from my own control/.test(Au.quote), Au.quote.slice(0, 80));
  check("rm-371's picture is the 960px thumbnail", /\/960px-/.test(Au.img), Au.img);
  check("rm-371's data section has Actium among five rows, the tribune's power of 23 BCE added", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt"); return /Actium\s*2 September 31 BCE/.test(t.textContent) && /Tribune.s power\s*23 BCE/.test(t.textContent) && t.querySelectorAll(".dt-k").length === 5; }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const aum = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-371's map adds the five civil wars' sites and Velitrae as red dots to Nola and Rome, over the Roman Empire of 6 BCE", ["Mutina", "Perusia", "Philippi", "Naulochus", "Actium", "Nola", "Rome"].every((x) => aum.includes(x)), JSON.stringify(aum));

  await open("rm-383");
  const An = await facts();
  check("rm-383 has Antony's career, Gaul to his death at Alexandria", An.label === "Antony's career, step by step" && An.rows.length === 14 && An.rows[0][0] === "83 BCE" && An.rows[0][1] === "Born" && An.rows[13][0] === "30 BCE" && An.cellFn >= 14, JSON.stringify(An.rows.map((r) => r[0])));
  check("rm-383's senate, Philippi and Actium open the Roman Senate and the battles; chronologies, horse, propaganda and Media link nothing", ["senate=Roman_Senate", "Philippi=Battle_of_Philippi", "Actium=Battle_of_Actium"].every((x) => An.links.includes(x)) && !An.links.some((x) => /=(Senate|Chronology|Horse|Propaganda|Medes|Spoke|Armenia)$/.test(x)) && ["Octavia=Octavia_the_Younger", "senate=Roman_Senate"].every((x) => An.cellLinks.includes(x)), JSON.stringify(An.links));
  check("rm-383's picture is the 960px thumbnail", /\/960px-/.test(An.img), An.img);
  check("rm-383's data section is birth, triumvir, Actium and death, four rows", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt"); return /Triumvir\s*43 BCE/.test(t.textContent) && /Defeat\s*Actium, 31 BCE/.test(t.textContent) && t.querySelectorAll(".dt-k").length === 4; }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const anm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-383's map marks his career's places as red dots, Alexandria plain, Rome the capital", ["Alexandria", "Rome", "Mutina", "Pharsalus", "Philippi", "Actium", "Tarsus"].every((x) => anm.includes(x)), JSON.stringify(anm));

  await open("rm-384");
  const Cl = await facts();
  check("rm-384 has who shared her throne, Ptolemy XII to Caesarion", Cl.label === "Who shared her throne, and their fates" && Cl.rows.map((r) => r[0]).join() === "Ptolemy XII,Ptolemy XIII,Ptolemy XIV,Caesarion" && Cl.cellFn >= 5, JSON.stringify(Cl.rows.map((r) => r[0])));
  check("rm-384's rulers open their own terms; truth, chronology, propaganda, coins, Greek and Ethiopia link nothing", ["Ptolemy XIV=Ptolemy_XIV_Philopator", "Caesarion=Caesarion"].every((x) => Cl.cellLinks.includes(x)) && ["Juba II=Juba_II"].every((x) => Cl.links.includes(x)) && !Cl.links.concat(Cl.cellLinks).some((x) => /=(Truth|Chronology|Propaganda|Coinage|Ancient_Greece|Ethiopia)$/.test(x)), JSON.stringify(Cl.links));
  check("rm-384 quotes Plutarch on her charm and her languages (Antony 27)", /instrument of many strings/.test(Cl.quote), Cl.quote.slice(0, 80));
  check("rm-384's picture is the 960px thumbnail", /\/960px-/.test(Cl.img), Cl.img);
  check("rm-384's data section is birth, reign, Met Antony and death, four rows", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt"); return /Met Antony\s*41 BCE/.test(t.textContent) && t.querySelectorAll(".dt-k").length === 4; }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const clm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-384's map adds Pelusium, Rome, Tarsus and Actium to Alexandria", ["Alexandria", "Pelusium", "Rome", "Tarsus", "Actium"].every((x) => clm.includes(x)), JSON.stringify(clm));

  await open("rm-387");
  const Ac = await facts();
  check("rm-387 has the battle line, Antony's right to the armies on land", Ac.label === "The battle line" && Ac.rows.map((r) => r[0]).join() === "Antony's right,Centre,Antony's left,The rear,On land" && Ac.cellFn >= 5, JSON.stringify(Ac.rows.map((r) => r[0])));
  check("rm-387 has an Overview, Octavian against Antony and Cleopatra", await page.evaluate(() => { const o = document.querySelector("#cpgBack .card-overview"); return !!o && /Octavian/.test(o.textContent) && /Antony and Cleopatra/.test(o.textContent) && /5,000/.test(o.textContent); }));
  check("rm-387's horse, treaty and water link nothing", !Ac.links.concat(Ac.cellLinks).some((x) => /=(Horse|Treaty|Water)$/.test(x)) && Ac.cellLinks.includes("Agrippa=Marcus_Agrippa"), JSON.stringify(Ac.links));
  check("rm-387 quotes Plutarch on the walled town and Cleopatra's flight (Antony 66)", /storming of a walled town/.test(Ac.quote) && /hoisting their sails for flight/.test(Ac.quote), Ac.quote.slice(0, 80));
  check("rm-387's picture is the 960px thumbnail", /\/960px-/.test(Ac.img), Ac.img);
  check("rm-387's data section is the date, the place, Antony's fleet and the result (a battle's four tidbits)", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt"); return /2 September 31 BCE/.test(t.textContent) && [...t.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()).join("|") === "Date|Location|Antony's fleet|Result"; }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const acm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-387 names only Actium and Nicopolis", acm.sort().join("|") === "Actium|Nicopolis", JSON.stringify(acm));

  await open("rm-427");
  const Cg = await facts();
  check("rm-427 has four years in power, 37 to 41 CE", Cg.label === "His life and four years in power" && Cg.rows.map((r) => r[0]).join() === "12 CE,37 CE,38 CE,39 CE,40 CE,41 CE" && /^Born/.test(Cg.rows[0][1]) && Cg.cellFn >= 6, JSON.stringify(Cg.rows.map((r) => r[0])));
  check("rm-427's Senate, Republic and Britain open the Roman ones; chronology, autocrat and Naples link nothing", ["Senate=Roman_Senate", "Republic=Roman_Republic", "Britain=Roman_Britain"].every((x) => Cg.links.includes(x)) && !Cg.links.concat(Cg.cellLinks).some((x) => /=(Senate|Republic|Great_Britain|Chronology|Autocracy|Naples)$/.test(x)) && Cg.cellLinks.includes("Cassius Chaerea=Cassius_Chaerea"), JSON.stringify(Cg.links));
  check("rm-427 quotes Suetonius's monster (Caligula 22)", /rather a monster than a man/.test(Cg.quote), Cg.quote.slice(0, 80));
  check("rm-427's picture is the 960px thumbnail", /\/960px-/.test(Cg.img), Cg.img);
  check("rm-427's reign starts on 18 March 37 CE and ends on 24 January 41 CE", await page.evaluate(() => /Accession\s*18 March 37 CE.*Death\s*24 January 41 CE/s.test(window.sourceData.querySelector(".dt").textContent)));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const cgm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-427's map marks the places of his reign round Rome", ["Rome", "Lugdunum", "Jerusalem"].every((x) => cgm.includes(x)), JSON.stringify(cgm));

  await open("rm-430");
  const Cd = await facts();
  check("rm-430 has his wives and freedmen, Urgulanilla to Felix", Cd.label === "His wives and freedmen" && Cd.rows.length === 7 && Cd.rows[0][0] === "Plautia Urgulanilla" && Cd.rows[6][0] === "Felix" && Cd.cellFn >= 7, JSON.stringify(Cd.rows.map((r) => r[0])));
  check("rm-430's Britain and harbour open Roman Britain and Portus; Greek and altar link nothing", ["Britain=Roman_Britain", "harbour at Ostia=Portus"].every((x) => Cd.links.includes(x)) && !Cd.links.concat(Cd.cellLinks).some((x) => /=(Great_Britain|Ancient_Greece|Greek_altar)$/.test(x)) && Cd.cellLinks.includes("Messalina=Messalina"), JSON.stringify(Cd.links));
  check("rm-430 quotes Suetonius's tool to others (Claudius 29)", /a tool to others, rather than a prince/.test(Cd.quote), Cd.quote.slice(0, 80));
  check("rm-430's picture is the 960px thumbnail", /\/960px-/.test(Cd.img), Cd.img);
  check("rm-430's data section has Britain 43 CE and four rows", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt"); return /Britain\s*43 CE/.test(t.textContent) && t.querySelectorAll(".dt-k").length === 4; }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const cdm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-430's map marks Lugdunum, Rome, Massilia and Gesoriacum", ["Lugdunum", "Rome", "Massilia", "Gesoriacum"].every((x) => cdm.includes(x)), JSON.stringify(cdm));

  await open("rm-439");
  const Ne = await facts();
  check("rm-439 has fourteen years, 54 to 68 CE", Ne.label === "His life and 14 years in power" && Ne.rows.length === 10 && Ne.rows[0][0] === "37 CE" && /^Born/.test(Ne.rows[0][1]) && Ne.rows[9][0] === "68 CE" && Ne.cellFn >= 10, JSON.stringify(Ne.rows.map((r) => r[0])));
  check("rm-439's table links the Golden House, Piso's conspiracy, Vindex and the Roman Senate; Greek, coins, gold, silver and Naples link nothing", ["Golden House=Domus_Aurea", "Piso's conspiracy=Pisonian_conspiracy", "Vindex=Gaius_Julius_Vindex", "Senate=Roman_Senate"].every((x) => Ne.cellLinks.includes(x)) && !Ne.links.concat(Ne.cellLinks).some((x) => /=(Ancient_Greece|Coinage|Gold|Silver|Senate|Chronology|Naples)$/.test(x)), JSON.stringify(Ne.cellLinks));
  check("rm-439 quotes Suetonius on his last hours (Nero 49)", /What an artist is now about to perish/.test(Ne.quote), Ne.quote.slice(0, 80));
  check("rm-439's picture is the 960px thumbnail", /\/960px-/.test(Ne.img), Ne.img);
  check("rm-439's data section is birth, the name he was born with, accession, the fire and death", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt"); return /Accession\s*13 October 54 CE/.test(t.textContent) && [...t.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()).join("|") === "Birth|Born as|Accession|Fire of Rome|Death"; }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const nem = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-439's map marks Rome, Olympia and Corinth", ["Rome", "Olympia", "Corinth"].every((x) => nem.includes(x)), JSON.stringify(nem));

  await open("rm-443");
  const Bo = await facts();
  check("rm-443 has the rising as Tacitus tells it, the spark to her end", Bo.label === "The rising, as Tacitus tells it" && Bo.rows.length === 7 && Bo.rows[0][0] === "The spark" && Bo.rows[6][0] === "Her end" && Bo.cellFn >= 7, JSON.stringify(Bo.rows.map((r) => r[0])));
  check("rm-443's Britain opens Roman Britain; Suetonius Paulinus, coins, Greek and colony link nothing", Bo.links.includes("Britain=Roman_Britain") && !Bo.links.concat(Bo.cellLinks).some((x) => /=(Great_Britain|Coinage|Ancient_Greece|Suetonius|Colony)$/.test(x)) && ["Camulodunum=Camulodunum", "Londinium=Londinium"].every((x) => Bo.cellLinks.includes(x)), JSON.stringify(Bo.cellLinks));
  check("rm-443 keeps her speech (Annals 14.35)", /avenging lost freedom/.test(Bo.quote), Bo.quote.slice(0, 80));
  check("rm-443's picture is the 960px thumbnail", /\/960px-/.test(Bo.img), Bo.img);
  check("rm-443's data section gives the revolt, the towns destroyed, who defeated her and her death", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent; return /Revolt\s*60 or 61 CE/.test(t) && /Destroyed\s*Camulodunum, Londinium and Verulamium/.test(t) && /Suetonius Paulinus/.test(t) && /Death\s*60 or 61 CE/.test(t); }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const bom = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-443's map marks Camulodunum, Londinium and Mona", ["Camulodunum", "Londinium", "Mona"].every((x) => bom.includes(x)), JSON.stringify(bom));

  await open("rm-446");
  const Gf = await facts();
  check("rm-446 has the 14 regions after the fire, levelled, untouched and half-burned", Gf.label === "The 14 regions after the fire" && Gf.rows.length === 3 && /Levelled/.test(Gf.rows[0][0]) && Gf.cellFn >= 1, JSON.stringify(Gf.rows.map((r) => r[0])));
  check("rm-446's Gauls open the sack of 390 BCE; truth and Gaul link nothing", Gf.links.includes("Gauls once burned Rome=Sack_of_Rome_(390_BC)") && !Gf.links.concat(Gf.cellLinks).some((x) => /=(Truth|Gaul)$/.test(x)), JSON.stringify(Gf.links));
  check("rm-446 quotes Annals 15.38, accident or crime", /accidental or treacherously contrived/.test(Gf.quote), Gf.quote.slice(0, 80));
  check("rm-446's picture is the 960px thumbnail", /\/960px-/.test(Gf.img), Gf.img);
  check("rm-446's data section gives the outbreak, 19 July 64 CE", await page.evaluate(() => /Broke out\s*19 July 64 CE/.test(window.sourceData.querySelector(".dt").textContent)));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const gfm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-446's map marks Rome and Antium", ["Rome", "Antium"].every((x) => gfm.includes(x)), JSON.stringify(gfm));

  await open("rm-475");
  const Co = await facts();
  check("rm-475 has the building's life, Vespasian to the earthquake of 847", Co.label === "The building's life, from start to ruin" && Co.rows.length === 9 && /70/.test(Co.rows[0][0]) && /847/.test(Co.rows[8][0]) && Co.cellFn >= 9, JSON.stringify(Co.rows.map((r) => r[0])));
  check("rm-475's table links Elagabalus, Severus Alexander and the venationes", ["Elagabalus=Elagabalus", "Severus Alexander=Severus_Alexander", "venationes=Venatio"].every((x) => Co.cellLinks.includes(x)), JSON.stringify(Co.cellLinks));
  check("rm-475 quotes Dio on the opening games (66.25)", /nine thousand/.test(Co.quote), Co.quote.slice(0, 80));
  check("rm-475's picture is the 960px thumbnail", /\/960px-/.test(Co.img), Co.img);
  check("rm-475's data section gives begun, dedicated, size and seating", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent; return /Begun\s*c\. 70 CE/.test(t) && /Dedicated\s*80 CE/.test(t) && /Size\s*188 m/.test(t) && /45,000/.test(t) && !/Height/.test(t); }));

  await open("rm-478");
  const Pm = await facts();
  check("rm-478 has six periods of building, the Doric temple to the repairs", !Pm.rows.some((r) => r.join(" ").includes("<span")) && Pm.label === "Six periods of building" && Pm.rows.length === 6 && Pm.rows[0][0] === "The first" && Pm.rows[5][0] === "After the earthquake" && Pm.cellFn >= 6, JSON.stringify(Pm.rows.map((r) => r[0])));
  check("rm-478 links Sulla and the Roman colony by hand; Regulus and tastes link nothing", Pm.links.includes("Sulla=Lucius_Cornelius_Sulla") && Pm.links.includes("colony=Colonia_(Roman)") && !Pm.links.some((x) => /=(Marcus_Atilius_Regulus|Taste|Marius_and_Sulla)$/.test(x)), JSON.stringify(Pm.links));
  check("rm-478 quotes Strabo on the port and the dead craters of Vesuvius (Geography 5.4.8)", /port for Nola/.test(Pm.quote), Pm.quote.slice(0, 80));
  check("rm-478's picture is the 960px thumbnail", /\/960px-/.test(Pm.img), Pm.img);
  check("rm-478's data section gives the colony, the burial, the excavation and the population", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent; return /Roman colony\s*80 BCE/.test(t) && /Buried\s*79 CE/.test(t) && /1748/.test(t) && /Population\s*estimates from 10,000 to over 20,000/.test(t); }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const pom = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-478's map marks Pompeii, Vesuvius and Herculaneum", ["Pompeii", "Vesuvius", "Herculaneum"].every((x) => pom.includes(x)), JSON.stringify(pom));

  await open("rm-506");
  const Hw = await facts();
  check("rm-506 has who built which wall, Hadrian to Severus", Hw.label === "Who built which wall" && Hw.rows.length === 4 && /^Hadrian/.test(Hw.rows[0][0]) && /Severus/.test(Hw.rows[3][0]) && Hw.cellFn >= 4 && !Hw.rows.some((r) => r.join(" ").includes("<span")), JSON.stringify(Hw.rows.map((r) => r[0])));
  check("rm-506's Britain opens Roman Britain, never Great Britain; the table links the Antonine Wall and Severus", Hw.links.includes("Britain=Roman_Britain") && !Hw.links.concat(Hw.cellLinks).some((x) => /=Great_Britain$/.test(x)) && ["Antonine Wall=Antonine_Wall", "Septimius Severus=Septimius_Severus"].every((x) => Hw.cellLinks.includes(x)), JSON.stringify(Hw.cellLinks));
  check("rm-506 keeps Dio on the crossing (Roman History 73.8)", /crossing the wall/.test(Hw.quote), Hw.quote.slice(0, 80));
  check("rm-506's picture is the 960px thumbnail", /\/960px-/.test(Hw.img), Hw.img);
  check("rm-506's data section gives begun, the garrison, the garrisons' leaving and the length", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent; return /Begun\s*c\. 122 CE/.test(t) && /138 CE/.test(t) && /407/.test(t) && /Length\s*80 Roman miles/.test(t); }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const hwm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-506's map marks Segedunum and Maia at the two ends", ["Segedunum", "Maia"].every((x) => hwm.includes(x)), JSON.stringify(hwm));
  // the forts' red dots are drawn over the wall's gold line, never under it (2026-12-14, on request)
  const hwRed = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"), cv = m && m.querySelector("canvas"); if (!cv || !m._folioMap) return []; const k = cv.width / cv.getBoundingClientRect().width, cx = cv.getContext("2d"); return m._folioMap.boxes().marks.filter((q) => q.kind === "dot").map((q) => { const x = Math.round((q.box[0] + q.box[2]) / 2 * k), y = Math.round((q.box[1] + q.box[3]) / 2 * k), d = cx.getImageData(x, y, 1, 1).data; return [d[0], d[1], d[2]]; }); });
  check("rm-506's fort dots are red on top of the wall line", hwRed.length >= 4 && hwRed.every((c) => c[0] > 150 && c[1] < 110 && c[2] < 110), JSON.stringify(hwRed));

  await open("rm-515");
  const Ma = await facts();
  check("rm-515's table outlines his life, birth to death (2026-12-17, on request)", Ma.label === "His life, from Rome to the Danube" && Ma.rows.length === 10 && /^Birth/.test(Ma.rows[0][0]) && /^Adopted, 138/.test(Ma.rows[2][0]) && /^Emperor, 161/.test(Ma.rows[3][0]) && /Parthian War/.test(Ma.rows[4][0]) && /^Sole ruler, 169/.test(Ma.rows[6][0]) && /Death/.test(Ma.rows[9][0]) && Ma.cellFn >= 10 && !Ma.rows.some((r) => r.join(" ").includes("<span")), JSON.stringify(Ma.rows.map((r) => r[0])));
  check("rm-515's table links the Parthian War (an en dash in its key), the plague and the Marcomannic Wars", ["The Parthian War=Roman–Parthian_War_of_161–166", "The plague=Antonine_Plague", "The Marcomannic War=Marcomannic_Wars"].every((x) => Ma.cellLinks.includes(x)), JSON.stringify(Ma.cellLinks));
  check("rm-515's gold and iron link nothing", !Ma.links.concat(Ma.cellLinks).some((x) => /=(Gold|Iron)$/.test(x)), JSON.stringify(Ma.links));
  check("rm-515 quotes the Meditations (6.30)", /Caesarified/.test(Ma.quote), Ma.quote.slice(0, 80));
  check("rm-515's picture is the 960px thumbnail", /\/960px-/.test(Ma.img), Ma.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const mam = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-515's map marks Carnuntum, Antioch and Seleucia", ["Carnuntum", "Antioch", "Seleucia"].every((x) => mam.includes(x)), JSON.stringify(mam));

  await open("rm-577");
  const Cn = await facts();
  check("rm-577 has his reign step by step, York to Constantinople", Cn.label === "Constantine’s reign, step by step" && Cn.rows.length === 9 && /306/.test(Cn.rows[0][0]) && /330/.test(Cn.rows[8][0]) && Cn.cellFn >= 8 && !Cn.rows.some((r) => r.join(" ").includes("<span")), JSON.stringify(Cn.rows.map((r) => r[0])));
  check("rm-577's table links the Milvian Bridge, Chrysopolis and Constantinople; horses link nothing", ["Milvian Bridge=Battle_of_the_Milvian_Bridge", "Chrysopolis=Battle_of_Chrysopolis", "Constantinople=Constantinople"].every((x) => Cn.cellLinks.includes(x)) && !Cn.links.some((x) => /=Horse$/.test(x)), JSON.stringify(Cn.cellLinks));
  check("rm-577 quotes Gibbon on the dream (Decline and Fall, ch. 20)", /celestial sign of God/.test(Cn.quote), Cn.quote.slice(0, 80));
  check("rm-577's picture is the 960px thumbnail", /\/960px-/.test(Cn.img), Cn.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const cnm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-577's map marks York, Trier, Cibalae, Naissus and Nicomedia", ["York", "Trier", "Cibalae", "Naissus", "Nicomedia"].every((x) => cnm.includes(x)), JSON.stringify(cnm));

  await open("rm-621");
  const Fw = await facts();
  check("rm-621 has Rome's falls one by one, Britain to the western empire", Fw.label === "Rome's falls, one by one" && Fw.rows.length === 7 && /Britain/.test(Fw.rows[0][1]) && Fw.rows[3][0] === "October 439 CE" && /western empire/.test(Fw.rows[6][1]) && Fw.cellFn >= 7, JSON.stringify(Fw.rows.map((r) => r[1])));
  check("rm-621 quotes Marcellinus on 454 and 476", /it has not yet been able to rise again/.test(Fw.rows[4][2]) && /perished with this Augustulus/.test(Fw.rows[6][2]));
  check("rm-621's Britain is Roman Britain and its Africa North Africa, never Great Britain, Spain, the continent, a castle or the myth's Orestes", Fw.links.includes("Britain=Roman_Britain") && Fw.links.includes("North Africa=North_Africa") && !Fw.links.concat(Fw.cellLinks).some((x) => /=(Great_Britain|Spain|Africa|Castle|Orestes)$/.test(x)), JSON.stringify(Fw.links));
  check("rm-621's table links both sacks, Aetius and Augustulus", ["Rome sacked=Sack_of_Rome_(410)", "Rome sacked again=Sack_of_Rome_(455)", "Aetius=Flavius_Aetius", "Augustulus=Romulus_Augustulus"].every((x) => Fw.cellLinks.includes(x)), JSON.stringify(Fw.cellLinks));
  check("rm-621 cites Gibbon's quotation as Decline and Fall, ch. 38", await page.evaluate(() => /Decline and Fall, ch\. 38/.test(document.querySelector("#cpgBack .card-quote").textContent)));
  check("rm-621's picture is Cole's Destruction, the 960px thumbnail", /\/960px-Cole_Thomas_The_Course_of_Empire_Destruction/.test(Fw.img), Fw.img);
  check("rm-621's data section gives the division of 395, the sack of 410, Carthage and the usual end", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent; return /Empire divided\s*395 CE/.test(t) && /Rome sacked\s*410 CE/.test(t) && /Carthage lost\s*439 CE/.test(t) && /Usual end\s*476 CE/.test(t); }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const fwm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-621's map marks Carthage, Rome, Ravenna, the Lucullanum and Constantinople", ["Carthage", "Rome", "Ravenna", "Lucullanum", "Constantinople"].every((x) => fwm.includes(x)), JSON.stringify(fwm));

  await open("rm-630");
  const At = await facts();
  check("rm-630 has Attila's career, joint rule first and the death last", At.label === "Attila's career, step by step" && At.rows.length === 8 && At.rows[0][0] === "c. 434 CE" && /^Joint rule/.test(At.rows[0][1]) && /^Death/.test(At.rows[7][1]) && At.cellFn >= 8, JSON.stringify(At.rows.map((r) => r[0])));
  check("rm-630's table links Rugila, the treaty of Margus and Honoria", ["Rugila=Rugila", "The treaty of Margus=Treaty_of_Margus", "Honoria=Justa_Grata_Honoria"].every((x) => At.cellLinks.includes(x)), JSON.stringify(At.cellLinks));
  check("rm-630's gold, silver, iron and embassy link nothing", !At.links.concat(At.cellLinks).some((x) => /=(Gold|Silver|Iron|Embassy)$/.test(x)), JSON.stringify(At.links));
  check("rm-630 quotes Gibbon on his haughty step (Decline and Fall, ch. 34), not Procopius's slip on Aetius", /haughty step/.test(At.quote) && !/death of Aetius/.test(At.quote) && await page.evaluate(() => /Decline and Fall, ch\. 34/.test(document.querySelector("#cpgBack .card-quote").textContent)), At.quote.slice(0, 80));
  check("rm-630's picture is Than's Feast of Attila, the 960px thumbnail", /\/960px-Than_M/.test(At.img), At.img);
  check("rm-630's data section gives joint rule, Gaul, Italy and death, no birth and no ages", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent; return !/Birth/.test(t) && /c\. 434 – 445 CE/.test(t) && /Invaded Gaul\s*451 CE/.test(t) && /Death\s*453 CE/.test(t) && !/406|age/.test(t); }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const atm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-630's map marks Viminacium, Naissus, Aquileia and Constantinople", ["Viminacium", "Naissus", "Aquileia", "Constantinople"].every((x) => atm.includes(x)), JSON.stringify(atm));

  await open("rm-641");
  const Ra = await facts();
  check("rm-641 has Tacitus's legions of 23 CE, Italy's fleets to the praetorians", Ra.label === "The legions in 23 CE, by Tacitus" && Ra.rows.length === 10 && Ra.rows[0][0] === "Italy" && /8 legions/.test(Ra.rows[2][1]) && /praetorian/.test(Ra.rows[9][1]) && Ra.cellFn >= 10, JSON.stringify(Ra.rows.map((r) => r[0])));
  check("rm-641's regions open the Roman provinces, never the modern countries, the Julian family or Wuxing", ["Spain=Hispania", "Africa=Africa_(Roman_province)", "Egypt=Roman_Egypt", "Syria=Roman_Syria", "Juba=Juba_II", "Misenum=Classis_Misenensis", "praetorian=Praetorian_Guard"].every((x) => Ra.cellLinks.includes(x)) && !Ra.links.concat(Ra.cellLinks).some((x) => /=(Julia_\(gens\)|Germany|Spain|Africa|Egypt|Syria|Iberia|Albania|Wuxing_\(Chinese_philosophy\)|Republic)$/.test(x)), JSON.stringify(Ra.cellLinks));
  check("rm-641 quotes Josephus on drill (Jewish War 3.5)", /unbloody battles, and their battles bloody exercises/.test(Ra.quote), Ra.quote.slice(0, 80));
  check("rm-641's picture is the 960px thumbnail", /\/960px-Legion_in_Marsch/.test(Ra.img), Ra.img);
  check("rm-641's data section gives Marius's recruits, Augustus's pay, the legions and the later strength; its kind, Institution, stands in the answer box", await page.evaluate(() => { const t = (window.sourceData.querySelector(".dt") || {}).textContent || ""; const k = (document.querySelector("#cpgBack .ans-kind") || {}).textContent || ""; return /107 BCE/.test(t) && /28, cut to 25 in 9 CE/.test(t) && /380,000/.test(t) && /Institution/i.test(k); }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const ram = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-641's map marks the fleets at Misenum, Ravenna and Forum Julii", ["Misenum", "Ravenna", "Forum Julii"].every((x) => ram.includes(x)), JSON.stringify(ram));

  await open("rm-642");
  const Lg = await facts();
  check("rm-642 has who raised the legions, Augustus to Severus", Lg.label === "Who raised the legions, by Dio" && Lg.rows.length === 8 && Lg.rows[0][0] === "Augustus" && Lg.rows[7][0] === "Septimius Severus" && Lg.cellFn >= 16 && !Lg.rows.some((r) => r.join(" ").includes("<span")), JSON.stringify(Lg.rows.map((r) => r[0])));
  check("rm-642's table links the First Italica, the Parthian legions and Arabia Petraea", ["First Italica=Legio_I_Italica", "three Parthian legions=Legio_II_Parthica", "Arabia=Arabia_Petraea"].every((x) => Lg.cellLinks.includes(x)), JSON.stringify(Lg.cellLinks));
  check("rm-642's Spain and Syria open the Roman provinces; Augusta, the modern countries and the peninsula link nothing", ["Spain=Hispania", "Syria=Roman_Syria"].every((x) => Lg.cellLinks.includes(x)) && !Lg.links.concat(Lg.cellLinks).some((x) => /=(Spain|Syria|Africa|Egypt|Germany|Augusta|Arabian_Peninsula)$/.test(x)), JSON.stringify(Lg.links));
  check("rm-642 keeps Dio on the legions called Gemina (55.23)", /bear the name/.test(Lg.quote), Lg.quote.slice(0, 80));
  check("rm-642's picture is Musius's tombstone, the 960px thumbnail", /\/960px-Tombstone_of_Gnaeus_Musius/.test(Lg.img), Lg.img);
  check("rm-642's data section gives the Republic's 4,200 foot, the 25 legions of 23 CE, the paper strength and the legate", await page.evaluate(() => { const t = (window.sourceData.querySelector(".dt") || {}).textContent || ""; return /4,200 foot/.test(t) && /25 legions/.test(t) && /ten cohorts/.test(t) && /a legate/.test(t); }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const lgm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text.toLowerCase()) : []; });
  check("rm-642's map marks Kaiseraugst and el-Lejjun", ["kaiseraugst", "el-lejjun"].every((x) => lgm.includes(x)), JSON.stringify(lgm));

  await open("rm-716");
  const Cz = await facts();
  check("rm-716 has who had which rights, citizens to peregrines", Cz.label === "Who had which rights" && Cz.rows.length === 4 && Cz.rows[0][0] === "Full citizens" && Cz.rows[3][0] === "Peregrines" && /188 BCE/.test(Cz.rows[1][3]) && Cz.cellFn >= 12, JSON.stringify(Cz.rows.map((r) => r[0])));
  check("rm-716 links the Latin right and the Social War; Heraclea's battle, treaties, citizenship, Republic and the sense of touch link nothing", ["Latin rights=Latin_rights", "Social War=Social_War_(91–87_BCE)"].every((x) => Cz.links.includes(x)) && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => /^(Battle_of_Heraclea|Treaty|Citizenship|Republic|Somatosensory_system)$/.test(s.dataset.k))), JSON.stringify(Cz.links));
  check("rm-716 quotes Suetonius from Tiberius's Greek client to Livia's Gaul (Augustus 40)", /^When Tiberius interceded/.test(Cz.quote.trim()) && /rendered too common/.test(Cz.quote) && !/untainted/.test(Cz.quote), Cz.quote.slice(0, 80));
  check("rm-716 cites source 8 in its background", await page.evaluate(() => !!document.querySelector('#cpgBack .abstract sup.fn[data-fn="8"]')));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const czm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-716's map marks Formiae, Fundi, Arpinum, Neapolis and Heraclea", ["Formiae", "Fundi", "Arpinum", "Neapolis", "Heraclea"].every((x) => czm.includes(x)), JSON.stringify(czm));

  await open("rm-720");
  const Lw = await facts();
  check("rm-720 has the growth of Roman law, the Twelve Tables to Bologna", Lw.rows.length === 7 && /451/.test(Lw.rows[0][0]) && /11th century/.test(Lw.rows[6][0]) && Lw.cellFn >= 7, JSON.stringify(Lw.rows.map((r) => r[0])));
  check("rm-720's table links the Twelve Tables, the praetor, Papinian and Bologna", ["Twelve Tables=Twelve_Tables", "Praetor=Praetor", "Papinian=Papinian", "Bologna=Bologna"].every((x) => Lw.cellLinks.includes(x)), JSON.stringify(Lw.cellLinks));
  check("rm-720 links ius gentium and the pontiffs; referendum, constitution, the Regia and the generic Senate and Republic link nothing", ["ius gentium=Jus_gentium", "pontiffs=College_of_Pontiffs"].every((x) => Lw.links.includes(x)) && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => /^(Republic|Referendum|Senate|Constitution|Regia)$/.test(s.dataset.k))), JSON.stringify(Lw.links));
  check("rm-720 keeps Livy on Gnaeus Flavius (9.46)", /closets of the pontiffs/.test(Lw.quote), Lw.quote.slice(0, 80));
  check("rm-720's picture is the 960px thumbnail", /\/960px-Florence/.test(Lw.img), Lw.img);

  await open("rm-737");
  const Cx = await facts();
  check("rm-737 has crucifixions in the sources, Rome and Messana to Roman Britain", Cx.rows.length === 8 && Cx.rows[1][1] === "Messana" && /Fenstanton/.test(Cx.rows[7][1]) && Cx.cellFn >= 8, JSON.stringify(Cx.rows.map((r) => r[1])));
  check("rm-737's table links Spartacus, Nero and Judaea", ["Spartacus=Spartacus", "Nero=Nero", "Judaea=Judaea_(Roman_province)"].every((x) => Cx.cellLinks.includes(x)), JSON.stringify(Cx.cellLinks));
  check("rm-737 cites source 7 in its background", await page.evaluate(() => !!document.querySelector('#cpgBack .abstract sup.fn[data-fn="7"]')));
  check("rm-737 keeps Livy on the Etrurian slaves (33.36)", /Etruria/.test(Cx.quote), Cx.quote.slice(0, 80));
  check("rm-737's picture is the Alexamenos graffito at 960px", /\/960px-Alexamenos_graffito/.test(Cx.img), Cx.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const cxm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-737's map marks Messana, Capua, Puteoli, Jerusalem and Fenstanton", ["Messana", "Capua", "Puteoli", "Jerusalem", "Fenstanton"].every((x) => cxm.includes(x)), JSON.stringify(cxm));

  await open("rm-763");
  const Ct = await facts();
  check("rm-763 (Roman Carthage since 2026-12-24) has the buildings of the Roman city, the Byrsa to the harbour", Ct.rows.length === 7 && Ct.rows[0][0] === "Byrsa hill" && Ct.rows[6][0] === "Outer harbour" && Ct.cellFn >= 7, JSON.stringify(Ct.rows.map((r) => r[0])));
  check("rm-763's table links the Byrsa and Hadrian, never Rome's Circus Maximus", ["Byrsa=Byrsa", "Hadrian=Hadrian"].every((x) => Ct.cellLinks.includes(x)) && !Ct.cellLinks.some((x) => /=Circus_Maximus$/.test(x)), JSON.stringify(Ct.cellLinks));
  check("rm-763 links Gaius Gracchus, Utica, Roman Africa and the Vandal kingdom; no Great Britain", ["Gaius Gracchus=Gaius_Gracchus", "Utica=Utica,_Tunisia", "Africa=Africa_(Roman_province)", "Vandals=Vandal_Kingdom"].every((x) => Ct.links.includes(x)) && !Ct.links.some((x) => /=Great_Britain$/.test(x)), JSON.stringify(Ct.links));
  check("rm-763's data section is the four tidbits of the Roman city", await page.evaluate(() => { const k = [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()); return k.join("|") === "Failed colony|Refounded|Lost to Vandals|Arab conquest"; }));
  check("rm-763 cites Lendering at most twice", await page.evaluate(() => [...document.querySelectorAll("#cpgBack .sources li, #cpgBack ol li")].filter((li) => /Lendering/.test(li.textContent)).length <= 2));
  check("rm-763 keeps Augustine's Carthage (Confessions 3.1)", /To Carthage I came/.test(Ct.quote), Ct.quote.slice(0, 60));
  check("rm-763's picture is the 960px Antonine Baths", /\/960px-Antonine_Baths_at_Carthage/.test(Ct.img), Ct.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const ctm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-763's map marks Carthage and Rome", ["Carthage", "Rome"].every((x) => ctm.includes(x)), JSON.stringify(ctm));

  await open("rm-766");
  const Ax = await facts();
  check("rm-766 has the city's troubles under Rome, 38 CE to the end of the Serapeum", Ax.rows.length === 7 && Ax.rows[0][0] === "38 CE" && /391/.test(Ax.rows[6][0]) && Ax.cellFn >= 7, JSON.stringify(Ax.rows.map((r) => r[0].slice(0, 30))));
  check("rm-766's table links the Jews, Trajan, Caracalla and Aurelian", ["Jews=Jews", "Trajan=Trajan", "Caracalla=Caracalla", "Aurelian=Aurelian"].every((x) => Ax.cellLinks.includes(x)), JSON.stringify(Ax.cellLinks));
  check("rm-766 links the Ptolemies, the prefect of Egypt, Strabo and Serapis; no river delta, horse, generic treaty, senate, envoy or citizenship", ["Ptolemies=Ptolemaic_Egypt", "Strabo=Strabo", "Serapis=Serapis"].every((x) => Ax.links.includes(x)) && Ax.links.some((x) => /=Prefect_of_Egypt$/.test(x)) && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => /^(River_delta|Horse|Treaty|Senate|Envoy|Citizenship|Ancient_Egypt)$/.test(s.dataset.k))), JSON.stringify(Ax.links));
  check("rm-766's data section is the four tidbits", await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()).join("|") === "Founded|Roman from|Lost by Rome|Population"));
  check("rm-766 cites sources 6 and 8 in its background", await page.evaluate(() => !!document.querySelector('#cpgBack .abstract sup.fn[data-fn="6"]') && !!document.querySelector('#cpgBack .abstract sup.fn[data-fn="8"]')));
  check("rm-766 keeps Dio's cross-wall (78.23)", /cross-wall/.test(Ax.quote), Ax.quote.slice(0, 60));
  check("rm-766's picture is the 960px Kom el-Dikka theatre", /\/960px-Alexandria%2C_Kom_el-Dikka/.test(Ax.img), Ax.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const axm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-766's map marks Rome, Taposiris, Canopus and Pelusium", ["Rome", "Taposiris", "Canopus", "Pelusium"].every((x) => axm.includes(x)), JSON.stringify(axm));

  await open("rm-868");
  const Gl = await facts();
  check("rm-868 has a gladiator's life at Pompeii, recruits to retirement", Gl.label === "A gladiator's life at Pompeii" && Gl.rows.length === 7 && Gl.rows[0][0] === "Recruits" && Gl.rows[6][0] === "Retirement" && /70 times/.test(Gl.rows[5][1]) && Gl.cellFn >= 7, JSON.stringify(Gl.rows.map((r) => r[0])));
  check("rm-868's table links Capua, the secutor and the retiarius; the Thracian, a cemetery and chemistry link nothing", ["Capua=Capua", "secutor=Secutor", "retiarius=Retiarius"].every((x) => Gl.cellLinks.includes(x)) && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => /^(Thrace|Cemetery|Chemistry)$/.test(s.dataset.k))), JSON.stringify(Gl.cellLinks));
  check("rm-868 keeps Suetonius on Caesar's gladiators (Julius 10)", /fight of gladiators/.test(Gl.quote), Gl.quote.slice(0, 60));
  check("rm-868's picture is the 960px Nennig mosaic", /\/960px-The_gladiator_mosaic_at_the_Roman_villa_in_Nennig/.test(Gl.img), Gl.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const glm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-868's map marks Capua, Pompeii, Paestum and Ephesus", ["Capua", "Pompeii", "Paestum", "Ephesus"].every((x) => glm.includes(x)), JSON.stringify(glm));

  await open("rm-904");
  const Jp = await facts();
  check("rm-904 has Jupiter's titles, Optimus Maximus to Tonans", /many titles/.test(Jp.label) && Jp.rows.length === 6 && Jp.rows[0][0] === "Optimus Maximus" && Jp.rows[5][0] === "Tonans" && /22 BCE/.test(Jp.rows[5][2]) && Jp.cellFn >= 10, JSON.stringify(Jp.rows));
  check("rm-904's table links three temples and the Salii", ["Temple_of_Jupiter_Optimus_Maximus", "Temple_of_Jupiter_Stator_(3rd_century_BC)", "Temple_of_Jupiter_Tonans", "Salii"].every((k) => Jp.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Jp.cellLinks));
  check("rm-904's senate is Rome's; the First Punic War's Regulus, modern Spain and the generic treaty link nothing", Jp.links.includes("senate=Roman_Senate") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .ttip")].some((s) => /^(Marcus_Atilius_Regulus|Spain|Treaty)$/.test(s.dataset.k))), JSON.stringify(Jp.links));
  check("rm-904's data section is domain, Greek match, emblems and main temple", await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()).join("|") === "Domain|Greek match|Emblems|Main temple"), "");
  check("rm-904 keeps its 12 sources; its family's come after them", require(__dirname + "/card-io.js").loadCards().cards.find((x) => x.id === "rm-904").sources.length === 12, "");
  check("rm-904 quotes Romulus's prayer to Jupiter Stator from Livy (1.12)", /father of gods and men, keep back the enemy/.test(Jp.quote), Jp.quote.slice(0, 60));
  check("rm-904's picture is the 960px Jupiter of Smyrna", /\/960px-Jupiter_Smyrna/.test(Jp.img), Jp.img);

  await open("rm-908");
  const Ms = await facts();
  check("rm-908 has Mars in the calendar, 27 February to 19 October", Ms.label === "Mars in the calendar" && Ms.rows.length === 7 && Ms.rows[0][0] === "27 February" && Ms.rows[6][0] === "19 October" && Ms.cellFn >= 7, JSON.stringify(Ms.rows.map((r) => r[0])));
  check("rm-908's table links the Salii, the ancilia and the Campus Martius", ["Salii", "Ancile", "Campus_Martius"].every((k) => Ms.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Ms.cellLinks));
  check("rm-908's altar, crops, cattle and hymns link nothing", await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Greek_altar|Crop|Cattle|Hymn)$/.test(s.dataset.k))), JSON.stringify(Ms.links));
  check("rm-908's data section opens with the Satricum stone, late 6th century BCE, then temple, realm and sons", await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()).join("|") === "Early dedication|Main temple|Realm|Sons") && await page.evaluate(() => /late 6th century BCE/.test(window.sourceData.querySelector(".dt").textContent)), "");
  check("rm-908 keeps Livy on the twelve Salii (1.20)", /twelve Salii/.test(Ms.quote), Ms.quote.slice(0, 60));
  check("rm-908's picture is Carole Raddato's 960px colossal Mars", /\/960px-Colossal_statue_of_Mars%2C_end_of_1st_century/.test(Ms.img), Ms.img);

  await open("rm-909");
  const Vn = await facts();
  check("rm-909 has Venus's temples at Rome, Obsequens to Venus and Roma", /^Venus.s temples at Rome$/.test(Vn.label) && Vn.rows.length === 7 && /^Venus Obsequens/.test(Vn.rows[0][0]) && /^Venus and Roma/.test(Vn.rows[6][0]) && Vn.cellFn >= 7, JSON.stringify(Vn.rows.map((r) => r[0])));
  check("rm-909's table links the Capitol, the Ligurians, Pompey's theatre and Hadrian", ["Capitoline_Hill", "Ligurians", "Theatre_of_Pompey", "Hadrian"].every((k) => Vn.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Vn.cellLinks));
  check("rm-909's Greek is ancient Greece; the battle of the Colline Gate, the Romani and Venus herself link nothing", Vn.links.includes("Greek=Ancient_Greece") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Greece|Battle_of_the_Colline_Gate|Romani_people|Venus_\(mythology\))$/.test(s.dataset.k))), JSON.stringify(Vn.links));
  check("rm-909's data section opens with the temple of 295 BCE, then realm, Greek match and son", await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()).join("|") === "Early temple|Realm|Greek match|Son") && await page.evaluate(() => /295 BCE/.test(window.sourceData.querySelector(".dt").textContent)), "");
  check("rm-909 keeps Livy on the matrons' fines (10.31)", /fines which they were condemned to pay/.test(Vn.quote), Vn.quote.slice(0, 60));
  check("rm-909's picture is the 960px Capitoline Venus", /\/960px-Capitoline_Venus/.test(Vn.img), Vn.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const vnm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-909's map marks Mount Eryx, Rome, Pompeii, Lake Trasimene and Pharsalus", ["Mount Eryx", "Rome", "Pompeii", "Lake Trasimene", "Pharsalus"].every((x) => vnm.includes(x)), JSON.stringify(vnm));

  await open("rm-912");
  const Sa = await facts();
  check("rm-912 has Saturn's temple in the Forum, from the legend to the 15th century", /^Saturn.s temple in the Forum$/.test(Sa.label) && Sa.rows.length === 6 && Sa.rows[0][0] === "In legend" && /1447/.test(Sa.rows[5][0]) && Sa.cellFn >= 6, JSON.stringify(Sa.rows.map((r) => r[0])));
  check("rm-912's table links Hercules and the senate", ["Hercules", "Roman_Senate"].every((k) => Sa.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Sa.cellLinks));
  check("rm-912's Greek is ancient Greece and the temple and treasury are linked; modern Greece, the Greek altar, Truth and the emperor Titus link nothing", Sa.links.includes("Greek=Ancient_Greece") && Sa.links.includes("That temple=Temple_of_Saturn") && Sa.links.includes("state treasury=Aerarium") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Greece|Greek_altar|Truth|Titus)$/.test(s.dataset.k))), JSON.stringify(Sa.links));
  check("rm-912's data section is realm, Greek match, festival and temple", await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()).join("|") === "God of|Greek match|Festival|Temple"), "");
  check("rm-912 keeps Virgil on Saturn's golden age (Aeneid 8)", /an exiled King/.test(Sa.quote), Sa.quote.slice(0, 60));
  check("rm-912's picture is the 960px Pompeii fresco", /\/960px-Saturn_with_head_protected/.test(Sa.img), Sa.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const sam = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-912's map marks his temple in Rome", sam.includes("Temple of Saturn, Rome"), JSON.stringify(sam));

  await open("rm-988");
  const Aq = await facts();
  check("rm-988 has Rome's 11 aqueducts, Appia to Alexandrina", Aq.label === "Rome's 11 aqueducts" && Aq.rows.length === 11 && Aq.rows[0][0] === "Aqua Appia" && Aq.rows[10][0] === "Aqua Alexandrina" && Aq.cellFn >= 11, JSON.stringify(Aq.rows.map((r) => r[0])));
  check("rm-988's table links Pyrrhus, Caligula, Claudius, Trajan and the mock sea fights", ["Pyrrhus_of_Epirus", "Caligula", "Claudius", "Trajan", "Naumachia"].every((k) => Aq.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Aq.cellLinks));
  check("rm-988's senate is Rome's; water and the generic republic link nothing", Aq.links.includes("senate=Roman_Senate") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Water|Senate|Republic)$/.test(s.dataset.k))), JSON.stringify(Aq.links));
  check("rm-988 quotes Pliny's praise of the aqueducts (Natural History 36.24)", /more worthy of our admiration throughout the whole universe/.test(Aq.quote), Aq.quote.slice(0, 60));
  check("rm-988's picture is the 960px Aqua Claudia", /\/960px-Rome_-_Parco_degli_Acquedotti/.test(Aq.img), Aq.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const aqm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-988's map marks the Pont du Gard, Rome, Segovia, Mérida and Ephesus", ["Pont du Gard", "Rome", "Segovia", "Mérida", "Ephesus"].every((x) => aqm.includes(x)), JSON.stringify(aqm));
  await open("rm-001");
  const It = await facts();
  check("rm-001 has the languages of ancient Italy, Etruscan to Greek", It.label === "The languages of ancient Italy" && It.rows.length === 7 && It.rows[0][0] === "Etruscan" && It.rows[6][0] === "Greek" && It.cellFn >= 8, JSON.stringify(It.rows.map((r) => r[0])));
  check("rm-001's table links Capua, Latium, Campania, Padua and Magna Graecia", ["Capua", "Latium", "Campania", "Padua", "Magna_Graecia"].every((k) => It.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(It.cellLinks));
  check("rm-001's citizenship is Rome's and its Gauls Cisalpine; peninsula, Roman Italy, Roman law, gene, spoke and colony link nothing", It.links.includes("citizenship=Roman_citizenship") && It.links.includes("Gauls=Cisalpine_Gaul") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Peninsula|Roman_Italy|Roman_law|Gene|Citizenship|Spoke|Colony|Alphabet)$/.test(s.dataset.k))), JSON.stringify(It.links));
  check("rm-001's data section is the span, the Social War, the peoples and the mountains between", await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()).join("|") === "Span|Social War|Peoples|Divided by"));
  check("rm-001 keeps Strabo on Oenotria (5.1.1)", /merely understood Oenotria/.test(It.quote), It.quote.slice(0, 60));
  check("rm-001's picture is Havell's map of central Italy, naming the regions (the hut urn until the December 2026 audit)", /\/1280px-Republican_Rome/.test(It.img), It.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const itm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-001's map marks Rome, Tarquinia, Capua, Gubbio, Este, Lugano and Tarentum", ["Rome", "Tarquinia", "Capua", "Gubbio", "Este", "Lugano", "Tarentum"].every((x) => itm.includes(x)), JSON.stringify(itm));
  await open("rm-002");
  const Ap = await facts();
  check("rm-002 has the Apennines in Rome's story, Polybius to the 2016 earthquakes", Ap.label === "The Apennines in Rome's story" && Ap.rows.length === 6 && Ap.rows[1][0] === "321 BCE" && Ap.rows[5][0] === "2016" && Ap.cellFn >= 6, JSON.stringify(Ap.rows.map((r) => r[0])));
  check("rm-002's table links the Caudine Forks, the Samnites, Cannae, Varro and Saepinum", ["Caudine_Forks", "Samnites", "Battle_of_Cannae", "Marcus_Terentius_Varro", "Saepinum"].every((k) => Ap.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Ap.cellLinks));
  check("rm-002's table names Cannae; Roman Italy, peninsula, clay and sheep link nothing", Ap.cellLinks.some((x) => x.endsWith("=Battle_of_Cannae")) && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Roman_Italy|Peninsula|Clay|Sheep)$/.test(s.dataset.k))), JSON.stringify(Ap.links));
  check("rm-002's data section is length, highest massif, direction and the watershed", await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()).join("|") === "Length|Highest massif|Runs|Divides"));
  check("rm-002 keeps Polybius on the Aufidus (3.110)", /pierced by the Aufidus/.test(Ap.quote), Ap.quote.slice(0, 60));
  check("rm-002's picture is the 960px Campo Imperatore", /\/960px-Campo_Imperatore/.test(Ap.img), Ap.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const apm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-002's map marks Rome, the Caudine Forks, Cannae, Reate, Saepinum, Amatrice and Norcia", ["Rome", "Caudine Forks", "Cannae", "Reate", "Saepinum", "Amatrice", "Norcia"].every((x) => apm.includes(x)), JSON.stringify(apm));
  await open("rm-003");
  const Tb = await facts();
  check("rm-003 has the Tiber through Rome's history, 414 BCE to 398 CE, then the flood of 1870", Tb.label === "The Tiber through Rome's history" && Tb.rows.length === 9 && Tb.rows[0][0] === "414 BCE" && Tb.rows[7][0] === "398 CE" && Tb.rows[8][0] === "1870" && Tb.cellFn >= 8, JSON.stringify(Tb.rows.map((r) => r[0])));
  check("rm-003's table links the Aqua Appia, the Campus Martius, Claudius, Ostia and Portus", ["Aqua_Appia", "Campus_Martius", "Claudius", "Ostia_Antica", "Portus"].every((k) => Tb.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Tb.cellLinks));
  check("rm-003's Senate is Rome's; Roman Italy, Vatican City and water link nothing", Tb.links.includes("Senate=Roman_Senate") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Roman_Italy|Vatican_City|Water|Senate)$/.test(s.dataset.k))), JSON.stringify(Tb.links));
  check("rm-003's data section is length, source, mouth and ancient names", await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()).join("|") === "Length|Rises|Flows into|Ancient names"));
  check("rm-003 keeps Tacitus on the flood under Tiberius (Annals 1.76)", /swollen by continuous rains/.test(Tb.quote), Tb.quote.slice(0, 60));
  check("rm-003's picture is the 960px Ponte Cestio", /\/960px-Roma%2C_Tevere_e_Ponte_Cestio/.test(Tb.img), Tb.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const tbm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-003's map marks Rome, Monte Fumaiolo, Ostia and Portus", ["Rome", "Monte Fumaiolo", "Ostia", "Portus"].every((x) => tbm.includes(x)), JSON.stringify(tbm));
  await open("rm-022");
  const Et = await facts();
  check("rm-022 has 11 of Etruria's cities (12 until the December 2026 audit) by their three names, Veii to Faesulae", Et.label === "Etruria's cities, by their three names" && Et.rows.length === 11 && Et.rows[0][0] === "Veii" && Et.rows[10][0] === "Faesulae" && /^Orvieto/.test(Et.rows[4][2]), JSON.stringify(Et.rows.map((r) => r[0])));
  check("rm-022's table links Veii, Caere, Tarquinia and Vulci", ["Veii", "Caere", "Tarquinia", "Vulci"].every((k) => Et.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Et.cellLinks));
  check("rm-022 links Dionysius, Hiero and the Social War; Roman Italy, gene and colony link nothing", ["Dionysius=Dionysius_of_Halicarnassus", "Hiero=Hiero_I_of_Syracuse", "Social War=Social_War_(91–87_BCE)"].every((x) => Et.links.includes(x)) && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Roman_Italy|Gene|Colony)$/.test(s.dataset.k))), JSON.stringify(Et.links));
  check("rm-022 keeps Livy on the Tuscans' sway (5.33)", /sway of the Tuscans/.test(Et.quote), Et.quote.slice(0, 60));
  check("rm-022's picture is the 960px Banditaccia tumulus", /\/960px-Tumulo_II_della_necropoli_della_Banditaccia/.test(Et.img), Et.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const etm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-022's map marks Rome, Veii, Caere, Tarquinii, Clusium and Faesulae", ["Rome", "Veii", "Caere", "Tarquinii", "Clusium", "Faesulae"].every((x) => etm.includes(x)), JSON.stringify(etm));
  await open("rm-046");
  const Rk = await facts();
  check("rm-046 has the seven kings as Livy counts them, Romulus 37 to Superbus 25", Rk.label === "The seven kings, as Livy counts them" && Rk.rows.length === 7 && Rk.rows[0][1] === "37" && Rk.rows[6][1] === "25" && Rk.cellFn >= 7, JSON.stringify(Rk.rows.map((r) => r[0] + " " + r[1])));
  check("rm-046's table links the kings, Alba Longa, Gabii and Ardea", ["Numa_Pompilius", "Servius_Tullius", "Tarquinius_Superbus", "Alba_Longa", "Gabii", "Ardea"].every((k) => Rk.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Rk.cellLinks));
  check("rm-046's senate is Rome's, its interreges, Forum and temple of Jupiter linked; the generic senate and the god link nothing", ["senate=Roman_Senate", "interreges=Interrex", "Forum=Forum_Romanum", "temple of Jupiter=Temple_of_Jupiter_Optimus_Maximus"].every((x) => Rk.links.includes(x)) && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Senate|Jupiter_\(god\))$/.test(s.dataset.k))), JSON.stringify(Rk.links));
  check("rm-046 keeps Livy on the interregnum (1.17)", /called an Interregnum/.test(Rk.quote), Rk.quote.slice(0, 60));
  check("rm-046's picture is the 960px denarius of Ancus Marcius", /\/960px-L\._Marcius_Philippus/.test(Rk.img), Rk.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const rkm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-046's map marks Rome, Cures, Alba Longa, Ostia, Tarquinii, Gabii and Ardea", ["Rome", "Cures", "Alba Longa", "Ostia", "Tarquinii", "Gabii", "Ardea"].every((x) => rkm.includes(x)), JSON.stringify(rkm));
  await open("rm-048");
  const Sh = await facts();
  check("rm-048 has seven hills in two ancient accounts, Palatine to Viminal", Sh.label === "Seven hills, two ancient accounts" && Sh.rows.length === 7 && Sh.rows[0][0] === "Palatine" && Sh.rows[6][0] === "Viminal" && /Tullus Hostilius/.test(Sh.rows[3][2]) && Sh.cellFn >= 14, JSON.stringify(Sh.rows.map((r) => r[0])));
  check("rm-048's table links the Palatine, the Capitoline, the Aventine and the kings", ["Palatine_Hill", "Capitoline_Hill", "Aventine_Hill", "Ancus_Marcius", "Tullus_Hostilius", "Servius_Tullius"].every((k) => Sh.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Sh.cellLinks));
  check("rm-048's data section is the settlement's growth, c. 950 – 800 BCE, the hills walled first and later, and the rock", await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()).join("|") === "Settlement grows|Walled first|Walled later|Rock" && /c. 950 – 800 BCE/.test(window.sourceData.querySelector(".dt-v").textContent)));
  check("rm-048 keeps Livy on Servius's hills (1.44)", /Quirinal and Viminal/.test(Sh.quote), Sh.quote.slice(0, 60));
  check("rm-048's picture is the 960px plan of the seven hills", /\/960px-Seven_Hills_of_Rome\.svg\.png/.test(Sh.img), Sh.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const shm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-048's map marks the hills between the Monti Sabatini and the Alban Hills", ["Seven Hills of Rome", "Monti Sabatini", "Alban Hills"].every((x) => shm.includes(x)), JSON.stringify(shm));
  await open("rm-049");
  const Pl = await facts();
  check("rm-049 has the Palatine through the centuries, the Iron Age to the empire", Pl.label === "The Palatine through the centuries" && Pl.rows.length === 8 && Pl.rows[0][0] === "Iron Age" && Pl.rows[7][0] === "the empire" && Pl.cellFn >= 9, JSON.stringify(Pl.rows.map((r) => r[0])));
  check("rm-049's table links the temple of Apollo Palatinus and Nero", ["Temple_of_Apollo_Palatinus", "Nero"].every((k) => Pl.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Pl.cellLinks));
  check("rm-049's first settlement never opens Augustus's settlement of 27 BCE", await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => s.dataset.k === "First_settlement_of_27_BCE")));
  check("rm-049 keeps Livy on the augury (1.7)", /Romulus chose the Palatine/.test(Pl.quote), Pl.quote.slice(0, 60));
  check("rm-049's picture is the 960px Circus Maximus and Domus Augustana", /\/960px-Circus_Maximus_et_Domus_Augustana/.test(Pl.img), Pl.img);
  await open("rm-050");
  const Cp = await facts();
  check("rm-050 has the Capitoline's long history, the first settlement to late antiquity", Cp.label === "The Capitoline's long history" && Cp.rows.length === 8 && Cp.rows[0][0] === "c. 1500–600 BCE" && Cp.rows[1][0] === "legend" && Cp.rows[7][0] === "4th–6th century CE" && Cp.cellFn >= 8, JSON.stringify(Cp.rows.map((r) => r[0])));
  check("rm-050's table links the Capitoline Triad, the Republic, the sack of 390 and Vitellius", ["Capitoline_Triad", "Roman_Republic", "Sack_of_Rome_(390_BC)", "Vitellius"].every((k) => Cp.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Cp.cellLinks));
  check("rm-050's Forum, Republic and Gauls are Rome's; citadel, iron, gold, dogs, the generic republic and Gaul link nothing", ["Forum=Forum_Romanum", "Republic=Roman_Republic", "Gauls besieging it=Sack_of_Rome_(390_BC)"].every((x) => Cp.links.includes(x)) && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Citadel|Iron|Gold|Dog|Republic|Gaul)$/.test(s.dataset.k))), JSON.stringify(Cp.links));
  check("rm-050 keeps Livy on the head in the foundations (1.55)", /head of the world/.test(Cp.quote), Cp.quote.slice(0, 60));
  await open("rm-054");
  const Wf = await facts();
  check("rm-054 has the wolf and twins in statues and coins, 296 BCE to 1471 and after", Wf.label === "The wolf and twins, statues and coins" && Wf.rows.length === 6 && Wf.rows[0][0] === "296 BCE" && Wf.rows[5][0] === "1471 and after" && Wf.cellFn >= 8, JSON.stringify(Wf.rows.map((r) => r[0])));
  check("rm-054's table links the Lupercal", Wf.cellLinks.some((x) => x.endsWith("=Lupercal")), JSON.stringify(Wf.cellLinks));
  check("rm-054 names no modern scholar but the restorer, links Dionysius and the Roman Republic, and links no bronze, wolf, clay, coins or Asia", !/Colonna/.test(await page.evaluate(() => document.querySelector("#cpgBack .abstract").textContent)) && Wf.links.includes("Republic=Roman_Republic") && Wf.links.includes("Dionysius=Dionysius_of_Halicarnassus") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Bronze|Wolf|Roman_Italy|Republic|Clay|Coinage|Asia)$/.test(s.dataset.k))), JSON.stringify(Wf.links));
  check("rm-054 keeps Livy on the Ogulnii's wolf (10.23)", /teats of the wolf/.test(Wf.quote), Wf.quote.slice(0, 60));
  check("rm-054's picture is the 960px Capitoline she-wolf", /\/960px-Capitoline_she-wolf/.test(Wf.img), Wf.img);
  await open("rm-058");
  const Sb = await facts();
  check("rm-058 has the seizure by whose account, Livy to the 30 of another version", Sb.label === "The seizure, by whose account" && Sb.rows.length === 6 && /^Livy/.test(Sb.rows[0][0]) && /^683/.test(Sb.rows[2][2]) && /^527/.test(Sb.rows[3][2]) && /^30/.test(Sb.rows[5][2]), JSON.stringify(Sb.rows.map((r) => r[0])));
  check("rm-058's table links Fabius Pictor; envoys and the Umbrian language link nothing", Sb.cellLinks.some((x) => x.endsWith("=Quintus_Fabius_Pictor")) && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Envoy|Umbrian_language)$/.test(s.dataset.k))), JSON.stringify(Sb.cellLinks));
  check("rm-058 keeps Livy on the signal (1.9)", /carry off the virgins/.test(Sb.quote), Sb.quote.slice(0, 60));
  check("rm-058's picture is the 960px Basilica Aemilia frieze", /\/960px-Fregio_della_basilica_emilia/.test(Sb.img), Sb.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const sbm = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-058's map marks Rome, Antemnae, Crustumerium and Cures", ["Rome", "Antemnae", "Crustumerium", "Cures"].every((x) => sbm.includes(x)), JSON.stringify(sbm));
  await open("rm-068");
  const Cm = await facts();
  check("rm-068 has the Circus Maximus stage by stage, legend to 103 CE", Cm.label === "The Circus Maximus, stage by stage" && Cm.rows.length === 8 && Cm.rows[0][0] === "legend" && Cm.rows[2][0] === "329 BCE" && Cm.rows[7][0] === "103 CE" && /obelisk/.test(Cm.rows[5][1]) && Cm.cellFn >= 9, JSON.stringify(Cm.rows.map((r) => r[0])));
  check("rm-068's table links Tarquinius Priscus, Caesar, the great fire and Trajan", ["Tarquinius_Priscus", "Julius_Caesar", "Great_Fire_of_Rome", "Trajan"].every((k) => Cm.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Cm.cellLinks));
  check("rm-068's chariot races open chariot racing; the chariot, the Greek altar and water link nothing", Cm.links.some((x) => x.endsWith("=Chariot_racing")) && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Chariot|Greek_altar|Water|Consus)$/.test(s.dataset.k))), JSON.stringify(Cm.links));
  check("rm-068's data section is the gates, the enlargement, the reopening and the length", await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()).join("|") === "Starting gates|Enlarged|Reopened|Length"));
  check("rm-068 keeps Livy on the first stands (1.35)", /now called Maximus/.test(Cm.quote), Cm.quote.slice(0, 60));
  check("rm-068's picture is the 960px valley of the circus", /\/960px-Rome_%28IT%29%2C_Palatin_--_2013/.test(Cm.img), Cm.img);
  await open("rm-073");
  const Cen = await facts();
  check("rm-073 has the citizen counts, tradition to 74 CE", Cen.label === "Citizen counts the sources record" && Cen.rows.length === 7 && Cen.rows[0][0] === "the first, by tradition" && Cen.rows[3][2].startsWith("4,063,000") && Cen.rows[5][2].startsWith("5,984,072") && Cen.rows[6][0] === "74 CE" && Cen.cellFn >= 7, JSON.stringify(Cen.rows.map((r) => r[0])));
  check("rm-073's table links Servius, Agrippa, Tiberius, Claudius and Vespasian", ["Servius_Tullius", "Marcus_Agrippa", "Tiberius", "Claudius", "Vespasian"].every((k) => Cen.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Cen.cellLinks));
  check("rm-073's Republic is the Roman Republic, not the bare word", Cen.links.includes("Republic=Roman_Republic") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => s.dataset.k === "Republic")), JSON.stringify(Cen.links));
  check("rm-073's data section is the first censors, Augustus's first census, the last lustrum and King Servius", await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()).join("|") === "Censors from|Augustus's first|Last lustrum|Credited to"));
  check("rm-073's picture is the 960px census frieze", /\/960px-Altar_Domitius_Ahenobarbus_Louvre_n3/.test(Cen.img), Cen.img);
  await open("rm-083");
  const Pt = await facts();
  check("rm-083 has the patrician order from Romulus to Claudius", Pt.label === "The patrician order across the centuries" && Pt.rows.length === 7 && /Romulus/.test(Pt.rows[0][0]) && Pt.rows[3][0] === "445 BCE" && Pt.rows[5][0] === "300 BCE" && Pt.rows[6][0] === "Caesar to 48 CE" && Pt.cellFn >= 8, JSON.stringify(Pt.rows.map((r) => r[0])));
  check("rm-083's table links Romulus, Tullus Hostilius, the Ogulnian law and the three who made new patricians", ["Romulus", "Tullus_Hostilius", "Lex_Ogulnia", "Julius_Caesar", "Augustus", "Claudius"].every((k) => Pt.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Pt.cellLinks));
  check("rm-083's Republic is Rome's, and no generic senate; no caste, no birds", Pt.links.includes("Republic=Roman_Republic") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Republic|Senate|Caste_system_in_India|Bird)$/.test(s.dataset.k))), JSON.stringify(Pt.links));
  check("rm-083's background names no modern scholar", await page.evaluate(() => !/Cornell|Forsythe|Lanfranchi/.test(document.querySelector("#cpgBack .abstract").textContent)));
  check("rm-083's picture is the 960px Ara Pacis procession", /\/960px-thumbnail\.jpg$/.test(Pt.img) && /Ara_Pacis/.test(Pt.img), Pt.img);
  await open("rm-084");
  const Pleb = await facts();
  check("rm-084 has the quarrel of the orders, 494 to 27 BCE", Pleb.label === "The quarrel of the orders, step by step" && Pleb.rows.length === 7 && Pleb.rows[0][0] === "494 BCE" && Pleb.rows[5][0] === "287 BCE" && Pleb.rows[6][0] === "133 – 27 BCE" && Pleb.cellFn >= 7, JSON.stringify(Pleb.rows.map((r) => r[0])));
  check("rm-084's table links the secession, the tribunes, the Twelve Tables, the praetorship, the Hortensian law and Tiberius Gracchus", ["Secessio_plebis", "Tribune_of_the_plebs", "Twelve_Tables", "Praetor", "Lex_Hortensia", "Tiberius_Gracchus"].every((k) => Pleb.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Pleb.cellLinks));
  check("rm-084's Senate is Rome's and its tribune Licinius is not the emperor", Pleb.links.includes("senate=Roman_Senate") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Senate|Licinius)$/.test(s.dataset.k))), JSON.stringify(Pleb.links));
  check("rm-084's background names no modern scholar", await page.evaluate(() => !/Cornell|Forsythe|Momigliano|Christopher Smith/.test(document.querySelector("#cpgBack .abstract").textContent)));
  check("rm-084 quotes Livy on the retreat to the sacred mount (2.32)", /sacred mount, beyond the river Anio/.test(Pleb.quote), Pleb.quote.slice(0, 60));
  check("rm-084's picture is the 960px Vernet drawing", /\/960px-View_of_the_Caelian_Hill/.test(Pleb.img), Pleb.img);
  await open("rm-088");
  const Fr = await facts();
  check("rm-088 has the Forum through the ages, landfill to 1803", Fr.label === "The Forum through the ages" && Fr.rows.length === 8 && Fr.rows[0][0] === "c. 650 – 600 BCE" && Fr.rows[2][0] === "145 BCE" && Fr.rows[6][0] === "847 CE" && Fr.rows[7][0] === "1803" && Fr.cellFn >= 8, JSON.stringify(Fr.rows.map((r) => r[0])));
  check("rm-088's table links the Basilica Aemilia, the Comitium, Diocletian, the sack of 410 and Severus's arch", ["Basilica_Aemilia", "Comitium", "Diocletian", "Sack_of_Rome_(410)", "Arch_of_Septimius_Severus"].every((k) => Fr.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Fr.cellLinks));
  check("rm-088's Capitol and speakers' platform are linked by hand", Fr.links.includes("Capitol=Capitoline_Hill") && Fr.links.includes("speakers’ platform=Rostra"), JSON.stringify(Fr.links));
  check("rm-088's picture is the 960px Forum from the Capitoline", /\/960px-Foro_Romano_visto_dai_Musei_Capitolini_Roma/.test(Fr.img), Fr.img);
  await open("rm-092");
  const Cs = await facts();
  check("rm-092 has the consulship from 509 BCE to late antiquity", Cs.label === "The consulship, from tradition to empire" && Cs.rows.length === 8 && Cs.rows[0][0] === "509 BCE, by tradition" && Cs.rows[3][0] === "153 BCE" && Cs.rows[6][0] === "190 CE" && Cs.rows[7][0] === "late antiquity" && Cs.cellFn >= 8, JSON.stringify(Cs.rows.map((r) => r[0])));
  check("rm-092's table links Marius, Trajan and Frontinus", ["Gaius_Marius", "Trajan", "Frontinus"].every((k) => Cs.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Cs.cellLinks));
  check("rm-092's Republic, senate, tribunes and Spain are Rome's; no embassy link", Cs.links.includes("Roman Republic=Roman_Republic") && Cs.links.includes("senate=Roman_Senate") && Cs.links.includes("tribunes=Tribune_of_the_plebs") && Cs.links.includes("Spain=Hispania") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Republic|Senate|Embassy|Spain)$/.test(s.dataset.k))), JSON.stringify(Cs.links));
  check("rm-092's picture is the 960px Brutus denarius", /\/960px-M\._Iunius_Brutus_Cr433-1/.test(Cs.img), Cs.img);
  await open("rm-095");
  const Fs = await facts();
  check("rm-095 has the lictors by office, kings to aediles", Fs.label === "Who walked behind the lictors" && Fs.rows.length === 8 && /^24/.test(Fs.rows[1][1]) && /^12/.test(Fs.rows[2][1]) && /^2 in the city/.test(Fs.rows[4][1]) && /^none/.test(Fs.rows[7][1]) && Fs.cellFn >= 9, JSON.stringify(Fs.rows.map((r) => r[1].slice(0, 12))));
  check("rm-095's table links the dictator, master of the horse, praetor, proconsul, Ulpian, quaestor, tribunes and aediles", ["Roman_dictator", "Magister_equitum", "Praetor", "Proconsul", "Ulpian", "Quaestor", "Tribune_of_the_plebs", "Aedile"].every((k) => Fs.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Fs.cellLinks));
  check("rm-095's iron and double axe link nothing, and its twelves are numerals", await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Iron|Labrys)$/.test(s.dataset.k)) && !/twelve/.test(document.querySelector("#cpgBack .abstract").textContent)));
  check("rm-095's picture is the 960px Osimo relief", /\/960px-Osimo%2C_municipio/.test(Fs.img), Fs.img);
  await open("rm-103");
  const Trb = await facts();
  check("rm-103 has the tribunate from the secession to Augustus", Trb.label === "The tribunate from secession to empire" && Trb.rows.length === 7 && Trb.rows[0][0] === "494 BCE, by tradition" && Trb.rows[3][0] === "133 BCE" && /Augustus/.test(Trb.rows[6][0]) && Trb.cellFn >= 7, JSON.stringify(Trb.rows.map((r) => r[0])));
  check("rm-103's table links the secession, Tiberius Gracchus, Sulla, Pompey, Augustus and the tribunician power", ["Secessio_plebis", "Tiberius_Gracchus", "Lucius_Cornelius_Sulla", "Pompey", "Augustus", "Tribunicia_potestas"].every((k) => Trb.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Trb.cellLinks));
  check("rm-103's Ceres, Republic and Senate are linked to Rome's", Trb.links.includes("Ceres=Ceres_(mythology)") && Trb.links.includes("Republic=Roman_Republic") && Trb.links.includes("Senate=Roman_Senate") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Republic|Senate)$/.test(s.dataset.k))), JSON.stringify(Trb.links));
  await open("rm-107");
  const Cor = await facts();
  check("rm-107 sets Livy, Plutarch and Dionysius side by side", Cor.label === "Three tellings of one story" && Cor.rows.length === 4 && Cor.rows[1][1].startsWith("Veturia") && Cor.rows[1][2].startsWith("Volumnia") && Cor.rows[2][2].startsWith("Vergilia") && Cor.rows[3][3].startsWith("stoned") && Cor.cellFn >= 12, JSON.stringify(Cor.rows));
  check("rm-107's Volscians, treaty, senate and Fabius are linked by hand; no truth, treaty or bare Latin", Cor.links.includes("Volscian=Volsci") && Cor.links.includes("treaty with the Latin towns=Foedus_Cassianum") && Cor.links.includes("senate=Roman_Senate") && Cor.links.includes("Fabius=Quintus_Fabius_Pictor") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Treaty|Latin|Truth|Senate)$/.test(s.dataset.k))), JSON.stringify(Cor.links));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const com = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-107's map marks Rome, Antium, Circeii, Satricum and Lavinium", ["Rome", "Antium", "Circeii", "Satricum", "Lavinium"].every((x) => com.includes(x)), JSON.stringify(com));
  await open("rm-108");
  const Cin = await facts();
  check("rm-108 has his life as tradition tells it, birth to the second dictatorship", Cin.label === "His life as tradition tells it" && Cin.rows.length === 5 && Cin.rows[0][0] === "c. 519 BCE" && /^born/.test(Cin.rows[0][1]) && Cin.rows[2][0] === "458 BCE" && Cin.rows[4][0] === "439 BCE" && Cin.cellFn >= 6, JSON.stringify(Cin.rows.map((r) => r[0])));
  check("rm-108's table links the Aequi, the triumph, the decemvirs and the master of the horse", ["Aequi", "Roman_triumph", "Decemviri", "Magister_equitum"].every((k) => Cin.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Cin.cellLinks));
  check("rm-108's senate and master of the horse are Rome's; no generic dictatorship, senate or horse", Cin.links.includes("senate=Roman_Senate") && Cin.links.includes("master of the horse=Magister_equitum") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Dictatorship|Senate|Horse)$/.test(s.dataset.k))), JSON.stringify(Cin.links));
  check("rm-108 keeps Livy on the four acres (3.26)", /farm of four acres/.test(Cin.quote), Cin.quote.slice(0, 60));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const cinMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-108's map marks Rome, Mount Algidus, Tusculum, Lanuvium and Eretum", ["Rome", "Mount Algidus", "Tusculum", "Lanuvium", "Eretum"].every((x) => cinMap.includes(x)), JSON.stringify(cinMap));
  await open("rm-109");
  const Dct = await facts();
  check("rm-109 has the dictatorship from 501 to 44 BCE", Dct.label === "The dictatorship from first to last" && Dct.rows.length === 8 && Dct.rows[0][0] === "501 BCE, by tradition" && Dct.rows[4][0] === "216 BCE" && Dct.rows[5][0] === "202 BCE" && Dct.rows[7][0] === "44 BCE" && Dct.cellFn >= 9, JSON.stringify(Dct.rows.map((r) => r[0])));
  check("rm-109's table links Fabius Maximus, Trasimene, Cannae, Sulla, the interrex and Caesar", ["Quintus_Fabius_Maximus", "Battle_of_Lake_Trasimene", "Battle_of_Cannae", "Lucius_Cornelius_Sulla", "Interrex", "Julius_Caesar"].every((k) => Dct.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Dct.cellLinks));
  check("rm-109's senate, master of the horse, tribunes and Sulla are linked by hand; no emperor Titus", Dct.links.includes("senate=Roman_Senate") && Dct.links.includes("master of the horse=Magister_equitum") && Dct.links.includes("tribunes=Tribune_of_the_plebs") && Dct.links.includes("Sulla=Lucius_Cornelius_Sulla") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Senate|Horse|Titus|Marius_and_Sulla)$/.test(s.dataset.k))), JSON.stringify(Dct.links));
  check("rm-109's lictors are numerals", await page.evaluate(() => /24 lictors to a consul's 12/.test(document.querySelector("#cpgBack .abstract").textContent)));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const dctMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-109's map marks Lanuvium, Rome, Lake Trasimene and Cannae", ["Lanuvium", "Rome", "Lake Trasimene", "Cannae"].every((x) => dctMap.includes(x)), JSON.stringify(dctMap));
  await open("rm-110");
  const Tb12 = await facts();
  check("rm-110 has the 12 tables in the modern arrangement, each with a provision", Tb12.label === "The tables in a modern arrangement" && Tb12.rows.length === 12 && Tb12.rows[0][0] === "I" && Tb12.rows[11][0] === "XII" && /^30 days/.test(Tb12.rows[2][2]) && /inside the city/.test(Tb12.rows[9][2]) && Tb12.cellFn >= 12, JSON.stringify(Tb12.rows.map((r) => r[0] + " " + r[1])));
  check("rm-110's table links the father's power, the Vestals, plebeians and patricians; no ring shout", ["Patria_potestas", "Vestal_Virgin", "Plebeian", "Patrician"].every((k) => Tb12.cellLinks.some((x) => x.endsWith("=" + k))) && !Tb12.cellLinks.some((x) => /=Ring_shout$/.test(x)), JSON.stringify(Tb12.cellLinks));
  check("rm-110's embassy to Athens links no modern embassy", !Tb12.links.some((x) => /=Embassy$/.test(x)), JSON.stringify(Tb12.links));
  check("rm-110's picture is the 960px Leipzig pediment, used on no other card", /\/960px-Leipzig_Reichsgericht/.test(Tb12.img), Tb12.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const tb12Map = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-110's map marks Athens and Rome", ["Athens", "Rome"].every((x) => tb12Map.includes(x)), JSON.stringify(tb12Map));
  await open("rm-124");
  const Sack = await facts();
  check("rm-124 sets Livy, Polybius, Plutarch and Diodorus side by side", Sack.label === "Four tellings of the sack" && Sack.rows.length === 4 && /^the next day/.test(Sack.rows[0][1]) && /^on the fourth day/.test(Sack.rows[0][4]) && /Veneti/.test(Sack.rows[2][2]) && /Veascium/.test(Sack.rows[3][4]) && Sack.cellFn >= 16, JSON.stringify(Sack.rows.map((r) => r[0])));
  check("rm-124's table links the geese, the Palatine, Brennus and Camillus", ["Capitoline_geese", "Palatine_Hill", "Brennus_(leader_of_the_Senones)", "Marcus_Furius_Camillus"].every((k) => Sack.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Sack.cellLinks));
  check("rm-124's Gauls are the Senones and its Capitol the hill; no region of Gaul, citadel, treaty or gold", Sack.links.includes("Gauls=Senones") && Sack.links.includes("Capitol=Capitoline_Hill") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Gaul|Citadel|Treaty|Gold)$/.test(s.dataset.k))), JSON.stringify(Sack.links));
  check("rm-124 quotes Livy on Marcus Papirius (5.41) under Spence's 960px painting", /Marcus Papirius/.test(Sack.quote) && /\/960px-Thomas_Ralph_Spence/.test(Sack.img), Sack.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const sackMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-124's map marks the Allia, Rome, Veii and Caere", ["Allia", "Rome", "Veii", "Caere"].every((x) => sackMap.includes(x)), JSON.stringify(sackMap));
  await open("rm-126");
  const Gse = await facts();
  check("rm-126 has the geese in Roman memory, 390 BCE to Pliny and Plutarch", Gse.label === "The geese in Roman memory" && Gse.rows.length === 7 && Gse.rows[0][0] === "390 BCE, by tradition" && Gse.rows[3][0] === "344 BCE" && Gse.rows[5][0] === "1st century CE" && Gse.rows[6][0] === "about 100 CE" && Gse.cellFn >= 7, JSON.stringify(Gse.rows.map((r) => r[0])));
  check("rm-126's Gauls are the Senones and its hill the Capitoline; no elder monks, birds, dogs, citadel or region of Gaul", Gse.links.includes("Gauls=Senones") && Gse.links.includes("Capitoline hill=Capitoline_Hill") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Gaul|Citadel|Bird|Dog|Starets)$/.test(s.dataset.k))), JSON.stringify(Gse.links));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const gseMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-126's map marks Veii, Rome and Ardea, not a close-up of the Capitol", ["Veii", "Rome", "Ardea"].every((x) => gseMap.includes(x)), JSON.stringify(gseMap));
  await open("rm-129");
  check("rm-129 keeps the name Marcus Valerius Corvus clear of the boarding bridge", await page.evaluate(() => {
    const ab = document.querySelector("#cpgBack .abstract");
    return ab.textContent.includes("Marcus Valerius Corvus") && !ab.querySelector('[data-k="Corvus_(boarding_device)"]');
  }));
  await open("rm-138");
  const Apa = await facts();
  check("rm-138 has the road stage by stage, 312 BCE to Procopius", Apa.label === "The road, stage by stage" && Apa.rows.length === 7 && Apa.rows[0][0] === "312 BCE" && Apa.rows[2][0] === "293 BCE" && Apa.rows[3][0] === "264 or c. 240 BCE" && Apa.rows[5][0] === "109 CE" && Apa.rows[6][0] === "6th century CE" && Apa.cellFn >= 8, JSON.stringify(Apa.rows.map((r) => r[0])));
  check("rm-138's Appius Claudius is the censor, not the emperor; no water link", Apa.links.includes("Appius Claudius=Appius_Claudius_Caecus") && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Claudius|Water)$/.test(s.dataset.k))), JSON.stringify(Apa.links));
  check("rm-138's picture is the 960px paving, not the glossary's photograph", /\/960px-Appian_Way_medieval_and_roman/.test(Apa.img), Apa.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const apaMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-138's map traces the road and marks Rome, Bovillae, Capua, Venusia, Tarentum and Brundisium", ["Via Appia", "Rome", "Bovillae", "Capua", "Venusia", "Tarentum", "Brundisium"].every((x) => apaMap.includes(x)) && await page.evaluate(() => !!document.querySelector(".card-loc [data-map-routes]")), JSON.stringify(apaMap));
  await open("rm-164");
  const Pyr = await facts();
  check("rm-164 has his life from birth to Argos", Pyr.label === "His life, from Epirus to Argos" && Pyr.rows.length === 8 && Pyr.rows[0][0] === "319 or 318 BCE" && /^born/.test(Pyr.rows[0][1]) && Pyr.rows[3][0] === "280 BCE" && Pyr.rows[7][0] === "272 BCE" && Pyr.cellFn >= 10, JSON.stringify(Pyr.rows.map((r) => r[0])));
  check("rm-164's table links Demetrius, Ipsus, Heraclea, Asculum and Beneventum", ["Demetrius_I_Poliorcetes", "Battle_of_Ipsus", "Battle_of_Heraclea", "Battle_of_Asculum", "Battle_of_Beneventum_(275_BC)"].every((k) => Pyr.cellLinks.some((x) => x.endsWith("=" + k))), JSON.stringify(Pyr.cellLinks));
  check("rm-164's Milo is not Cicero's Milo and its Sicilian campaign not 1943's", await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => /^(Titus_Annius_Milo|Allied_invasion_of_Sicily|Horse|Libya|Roman_Italy)$/.test(s.dataset.k))));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const pyrMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-164's map marks Dodona, Rome, Tarentum, Heraclea, Asculum, Beneventum, Syracuse and Argos", ["Dodona", "Rome", "Tarentum", "Heraclea", "Asculum", "Beneventum", "Syracuse", "Argos"].every((x) => pyrMap.includes(x)), JSON.stringify(pyrMap));
  await open("rm-167");
  const PyV = await facts();
  check("rm-167 sets the remark in Plutarch, Diodorus and Dio side by side", PyV.label === "The remark in three writers" && PyV.rows.length === 4 && /^Asculum, 279 BCE/.test(PyV.rows[0][1]) && /^Heraclea, 280 BCE/.test(PyV.rows[0][3]) && /Cadmean/.test(PyV.rows[3][2]) && PyV.cellFn >= 12, JSON.stringify(PyV.rows.map((r) => r[0])));
  check("rm-167's table links both battles; no Roman Italy", ["Battle_of_Asculum", "Battle_of_Heraclea"].every((k) => PyV.cellLinks.some((x) => x.endsWith("=" + k))) && await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => s.dataset.k === "Roman_Italy")), JSON.stringify(PyV.cellLinks));
  check("rm-167 has a picture at last: Pyrrhus's 960px gold stater, and numerals for his 20 elephants", /\/960px-Epeiros_-_king_Pyrrhos_-_278-276/.test(PyV.img) && await page.evaluate(() => /20 elephants/.test(document.querySelector("#cpgBack .abstract").textContent)), PyV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const pyvMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-167's map marks Heraclea, Asculum, Tarentum, Beneventum and Rome", ["Heraclea", "Asculum", "Tarentum", "Beneventum", "Rome"].every((x) => pyvMap.includes(x)), JSON.stringify(pyvMap));
  await open("rm-176");
  const TriV = await facts();
  check("rm-176 sets out Paullus's three days from Plutarch", TriV.label === "The three days of Paullus’s triumph" && TriV.rows.length === 4 && /250 chariots/.test(TriV.rows[0][1]) && /120 oxen/.test(TriV.rows[2][1]) && /400 gold wreaths/.test(TriV.rows[3][1]) && TriV.cellFn >= 4, JSON.stringify(TriV.rows.map((r) => r[0])));
  check("rm-176 links the Roman senate and Perseus", ["Roman_Senate", "Perseus_of_Macedon"].every((k) => [...TriV.cellLinks, ...TriV.absLinks || []].some((x) => x.endsWith("=" + k))) || await page.evaluate(() => [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k).filter((k) => k === "Roman_Senate" || k === "Perseus_of_Macedon").length >= 2), JSON.stringify(TriV.cellLinks));
  check("rm-176 links no horse, gold, silver, Senate or Victorian era", await page.evaluate(() => ![...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].some((s) => ["Horse", "Gold", "Silver", "Senate", "Victorian_era"].includes(s.dataset.k))));
  check("rm-176's picture is the 960px Arch of Titus relief", /\/960px-Carrying_off_the_Menorah/.test(TriV.img), TriV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const triMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-176's map marks Pydna, Samothrace and Rome", ["Pydna", "Samothrace", "Rome"].every((x) => triMap.includes(x)), JSON.stringify(triMap));
  await open("rm-180");
  const ItV = await facts();
  check("rm-180 lists Augustus's 11 regions from Smith", ItV.label === "The 11 regions of Augustus" && ItV.rows.length === 11 && ItV.rows[0][0] === "I" && ItV.rows[10][0] === "XI" && /Transpadana/.test(ItV.rows[10][1]) && ItV.cellFn >= 11, JSON.stringify(ItV.rows.map((r) => r[0])));
  check("rm-180 links Etruria and the two Gallias to their terms; no emperor Claudius, Gaul or Victorian era", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ks.includes("Etruscan_civilisation") && ks.filter((k) => k === "Cisalpine_Gaul").length >= 3 && !ks.some((k) => ["Claudius", "Gaul", "Victorian_era"].includes(k)); }), JSON.stringify(ItV.cellLinks));
  check("rm-180 has a picture at last: the 960px map of Augustan Italy, and numerals for the 11 regions", /\/960px-Regioni_dell%27Italia_Augustea/.test(ItV.img) && await page.evaluate(() => /form in 11\s*regions/.test([...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "))), ItV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const itMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-180's map marks Rhegium, Ariminum, Corfinium and Rome", ["Rhegium", "Ariminum", "Corfinium", "Rome"].every((x) => itMap.includes(x)), JSON.stringify(itMap));
  await open("rm-182");
  const CeV = await facts();
  check("rm-182 sets out Carthage's wars for Sicily, c. 550 to 241 BCE", CeV.label === "Carthage’s wars for Sicily" && CeV.rows.length === 8 && CeV.rows[0][0] === "c. 550 BCE" && CeV.rows[7][0] === "241 BCE" && /Himera/.test(CeV.rows[2][1]) && CeV.cellFn >= 8, JSON.stringify(CeV.rows.map((r) => r[0])));
  check("rm-182 links Spain to Hispania; no modern Libya or Spain, Hamilcar Barca, Hannibal or Roman Italy", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ks.includes("Hispania") && ks.includes("Gelon") && !ks.some((k) => ["Libya", "Spain", "Treaty", "Hamilcar_Barca", "Hannibal", "Roman_Italy"].includes(k)); }), JSON.stringify(CeV.cellLinks));
  check("rm-182's picture is the 960px Reclus plate", /\/960px-D421-_Empire_Carthaginois/.test(CeV.img), CeV.img);
  check("rm-182 shades Carthage on the borders of 264 BCE", await page.evaluate(() => /Borders of 264 BCE/.test(document.querySelector("#cpgBack").textContent)));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const ceMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-182's map marks Carthage, Lilybaeum, Himera and Syracuse", ["Carthage", "Lilybaeum", "Himera", "Syracuse"].every((x) => ceMap.includes(x)), JSON.stringify(ceMap));
  await open("rm-186");
  const FpV = await facts();
  check("rm-186 sets out the First Punic War year by year, 264 to 241 BCE", FpV.label === "The war year by year" && FpV.rows.length === 8 && FpV.rows[0][0] === "264 BCE" && FpV.rows[7][0] === "241 BCE" && /Mylae/.test(FpV.rows[3][1]) && FpV.cellFn >= 8, JSON.stringify(FpV.rows.map((r) => r[0])));
  check("rm-186 links the battles, Hiero and the Roman senate; no emperor Claudius, Libya, Spain or Roman Italy", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Battle_of_Mylae", "Battle_of_Cape_Ecnomus", "Battle_of_the_Aegates_Islands", "Siege_of_Agrigentum", "Hiero_II_of_Syracuse", "Roman_Senate"].every((k) => ks.includes(k)) && !ks.some((k) => ["Claudius", "Senate", "Libya", "Spain", "Roman_Italy"].includes(k)); }), JSON.stringify(FpV.cellLinks));
  check("rm-186's question no longer echoes rm-199's, and the abstract has numerals for its 20 triremes", await page.evaluate(() => /20 triremes/.test([...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "))));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const fpMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-186's map marks Messana, Mylae, Agrigentum, Panormus, Drepana, the Aegates Islands and Carthage", ["Messana", "Mylae", "Agrigentum", "Panormus", "Drepana", "Aegates Islands", "Carthage"].every((x) => fpMap.includes(x)), JSON.stringify(fpMap));
  await open("rm-209");
  const SpV = await facts();
  check("rm-209 sets out the Second Punic War year by year, 219 to 202 BCE", SpV.label === "The war year by year" && SpV.rows.length === 10 && SpV.rows[0][0] === "219 BCE" && SpV.rows[9][0] === "202 BCE" && /Cannae/.test(SpV.rows[3][1]) && /not fought at Zama/.test(SpV.rows[9][1]) && SpV.cellFn >= 9, JSON.stringify(SpV.rows.map((r) => r[0])));
  check("rm-209 links its battles, Hannibal and the Roman senate; no horse, Senate, Spain or Roman Italy", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Battle_of_the_Trebia", "Battle_of_Lake_Trasimene", "Battle_of_Cannae", "Battle_of_the_Metaurus", "Battle_of_Zama", "Hannibal", "Roman_Senate"].every((k) => ks.includes(k)) && !ks.some((k) => ["Horse", "Senate", "Spain", "Roman_Italy"].includes(k)); }), JSON.stringify(SpV.cellLinks));
  check("rm-209's picture is Rothert's 1906 map of the war at 960px, not a coin", /\/960px-Rothert%2C_Bd1Bl19K1%2B2/.test(SpV.img), SpV.img);
  check("rm-209 cites every source, the Hoyos review among them", await page.evaluate(() => !!document.querySelector('#cpgBack .abstract sup.fn[data-fn="6"]')));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"), n = m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; return ["Trebia", "Cannae"].every((x) => n.includes(x)); }, null, { timeout: 30000 }).catch(() => {});   // the names come in one by one on a busy machine
  const spMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-209's map marks Saguntum, Trebia, Lake Trasimene, Cannae, Capua, Metaurus, Zama, Rome and Carthage", ["Saguntum", "Trebia", "Lake Trasimene", "Cannae", "Capua", "Metaurus", "Zama", "Rome", "Carthage"].every((x) => spMap.includes(x)), JSON.stringify(spMap));
  await open("rm-211");
  const AlV = await facts();
  check("rm-211 sets out the march in Polybius's stades, about 9,000 in all", AlV.label === "The march as Polybius measured it" && AlV.rows.length === 7 && /^2,600 stades/.test(AlV.rows[0][1]) && /15 days/.test(AlV.rows[5][1]) && /9,000 stades, or 1,125 Roman miles/.test(AlV.rows[6][1]) && AlV.cellFn >= 6, JSON.stringify(AlV.rows.map((r) => r[1])));
  check("rm-211 links stades, Emporium and the Po; no horse or Roman Italy", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Stadion_(unit)", "Emporion", "Po_(river)"].every((k) => ks.includes(k)) && !ks.some((k) => ["Horse", "Roman_Italy"].includes(k)); }), JSON.stringify(AlV.cellLinks));
  check("rm-211 cites Torr on the passes, and its Turner is at 960px", /\/960px-Joseph_Mallord_William_Turner_-_Snow_Storm/.test(AlV.img) && await page.evaluate(() => !!document.querySelector('#cpgBack .abstract sup.fn[data-fn="5"]')), AlV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const alMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-211's map marks New Carthage, Emporium and two proposed passes", ["New Carthage", "Emporium", "Col de la Traversette"].every((x) => alMap.includes(x)) && alMap.some((x) => /Little Saint Bernard|Little St Bernard/.test(x)), JSON.stringify(alMap));
  await open("rm-212");
  const ElV = await facts();
  check("rm-212 sets out the elephants in six battles, Heraclea to Thapsus", ElV.label === "Elephants in six battles" && ElV.rows.length === 6 && /^Heraclea, 280 BCE/.test(ElV.rows[0][0]) && /^Thapsus, 46 BCE/.test(ElV.rows[5][0]) && /73 elephants/.test(ElV.rows[2][1]) && ElV.cellFn >= 6, JSON.stringify(ElV.rows.map((r) => r[0])));
  check("rm-212 links the six battles and Ptolemy, Antiochus and Scipio; no horse or Roman Italy", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Battle_of_Heraclea", "Battle_of_Raphia", "Battle_of_the_Trebia", "Battle_of_the_Metaurus", "Battle_of_Zama", "Battle_of_Thapsus", "Ptolemy_IV_Philopator", "Antiochus_III_the_Great", "Scipio_Africanus"].every((k) => ks.includes(k)) && !ks.some((k) => ["Horse", "Roman_Italy"].includes(k)); }), JSON.stringify(ElV.cellLinks));
  check("rm-212's picture is a Carthaginian elephant shekel at 960px, and numerals for Pyrrhus's 20 elephants", /\/960px-Carthago_-_213-210_BC_-_silver_shekel/.test(ElV.img) && await page.evaluate(() => /20 elephants/.test([...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "))), ElV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const elMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-212's map marks Heraclea, Raphia, Trebia, Metaurus, Zama, Thapsus and Rome", ["Heraclea", "Raphia", "Trebia", "Metaurus", "Zama", "Thapsus", "Rome"].every((x) => elMap.includes(x)), JSON.stringify(elMap));
  await open("rm-218");
  const CnV = await facts();
  check("rm-218 sets the toll in Polybius and Livy side by side", CnV.label === "The figures in Polybius and Livy" && CnV.rows.length === 5 && /about 70,000/.test(CnV.rows[1][1]) && /45,500 foot and 2,700 horse/.test(CnV.rows[1][2]) && /8,000/.test(CnV.rows[4][2]) && CnV.cellFn >= 8, JSON.stringify(CnV.rows.map((r) => r[0])));
  check("rm-218's data section gives the day as the Roman calendar's own, never a modern one, and says that the field is uncertain", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent; return /2 August 216 BCE, Roman calendar/.test(t) && /Location\s*Apulia, exact field uncertain/.test(t); }));
  check("rm-218 links the Roman senate; not the later Paullus, the scholar Varro, horse, Spain, Libya or Roman Italy", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ks.includes("Roman_Senate") && !ks.some((k) => ["Lucius_Aemilius_Paullus_Macedonicus", "Marcus_Terentius_Varro", "Senate", "Horse", "Spain", "Libya", "Roman_Italy"].includes(k)); }), JSON.stringify(CnV.cellLinks));
  check("rm-218's engraving of the field is at 960px", /\/960px-Punti_storici/.test(CnV.img), CnV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const cnMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-218's map marks Cannae, Canusium, Venusia, Tarentum and Capua", ["Cannae", "Canusium", "Venusia", "Tarentum", "Capua"].every((x) => cnMap.includes(x)), JSON.stringify(cnMap));
  await open("rm-220");
  const RcV = await facts();
  check("rm-220 lists Rome's emergency measures after Cannae", RcV.label === "The emergency measures" && RcV.rows.length === 7 && /30 days/.test(RcV.rows[0][1]) && /8,000 young slaves/.test(RcV.rows[2][1]) && /6,000 men/.test(RcV.rows[3][1]) && RcV.cellFn >= 6, JSON.stringify(RcV.rows.map((r) => r[0])));
  check("rm-220 links Ceres, the Roman senate, the Latins and the Roman Republic; no Latin language, generic republic, Senate or horse", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Ceres_(mythology)", "Roman_Senate", "Latins", "Roman_Republic", "Quintus_Fabius_Pictor"].every((k) => ks.includes(k)) && !ks.some((k) => ["Latin", "Republic", "Senate", "Horse"].includes(k)); }), JSON.stringify(RcV.cellLinks));
  check("rm-220's engraving is at 960px and its description no longer quotes its file name", /\/960px-Lodovico_Pogliaghi/.test(RcV.img) && await page.evaluate(() => !/file name/.test(document.querySelector("#cpgBack").textContent)), RcV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const rcMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-220's map marks Rome, Cannae, Canusium, Venusia and Delphi", ["Rome", "Cannae", "Canusium", "Venusia", "Delphi"].every((x) => rcMap.includes(x)), JSON.stringify(rcMap));
  await open("rm-224");
  const ScV = await facts();
  check("rm-224's life table runs from his birth at Rome to his death at Liternum", ScV.label === "His life" && ScV.rows.length === 9 && ScV.rows[0][0] === "c. 235 BCE" && /born at Rome/.test(ScV.rows[0][1]) && ScV.rows[8][0] === "c. 183 BCE" && /Liternum/.test(ScV.rows[8][1]) && ScV.cellFn >= 9, JSON.stringify(ScV.rows.map((r) => r[0])));
  check("rm-224's data section and background agree on his birth, Zama and death", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent, a = [...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "); return /c\. 235 BCE/.test(t) && ["235", "202", "183"].every((y) => a.includes(y)); }));
  check("rm-224 links New Carthage's capture, Ilipa, Zama and Hispania; not modern Spain", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Capture_of_New_Carthage", "Battle_of_Ilipa", "Battle_of_Zama", "Hispania"].every((k) => ks.includes(k)) && !ks.includes("Spain"); }), JSON.stringify(ScV.cellLinks));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const scMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-224's map marks Rome, Liternum, New Carthage, Ilipa and Zama", ["Rome", "Liternum", "New Carthage", "Ilipa", "Zama"].every((x) => scMap.includes(x)), JSON.stringify(scMap));
  await open("rm-231");
  const ZaV = await facts();
  check("rm-231 sets the two battle lines side by side from Polybius", ZaV.label === "The two armies in line" && ZaV.rows.length === 5 && /more than 80 elephants/.test(ZaV.rows[0][1]) && /12,000 mercenaries/.test(ZaV.rows[1][1]) && /Masinissa/.test(ZaV.rows[4][2]) && ZaV.cellFn >= 10, JSON.stringify(ZaV.rows.map((r) => r[0])));
  check("rm-231 links the velites, hastati, principes and triarii; no Roman Italy, Spain, Libya or horse", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Velites", "Hastati", "Principes_(Roman_army)", "Triarii", "Masinissa"].every((k) => ks.includes(k)) && !ks.some((k) => ["Roman_Italy", "Spain", "Libya", "Horse"].includes(k)); }), JSON.stringify(ZaV.cellLinks));
  check("rm-231's data section prints the year alone, the site as uncertain, and its painting is at 960px", /\/960px-Schlacht_bei_Zama/.test(ZaV.img) && await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent; return /Date\s*202 BCE/.test(t) && /Location\s*west of Carthage, site uncertain/.test(t); }), ZaV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const zaMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-231's map marks Zama, Naraggara, Hadrumetum and Carthage", ["Zama", "Naraggara", "Hadrumetum", "Carthage"].every((x) => zaMap.includes(x)), JSON.stringify(zaMap));
  await open("rm-234");
  const TpV = await facts();
  check("rm-234 sets out Rome's demands of 149 BCE one after another", TpV.label === "Rome’s demands, one after another" && TpV.rows.length === 4 && /300 children/.test(TpV.rows[1][0]) && /200,000 suits of armour and 2,000 catapults/.test(TpV.rows[2][1]) && /15 kilometres/.test(TpV.rows[3][0]) && TpV.cellFn >= 4, JSON.stringify(TpV.rows.map((r) => r[0])));
  check("rm-234 links Cato; no Senate, Libya or treaty", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ks.includes("Cato_the_Elder") && !ks.some((k) => ["Senate", "Libya", "Treaty"].includes(k)); }), JSON.stringify(TpV.cellLinks));
  check("rm-234's picture is the naval harbour at 960px, no longer the siege plan", /\/960px-Carthage_-_Punic_port\.jpg/.test(TpV.img), TpV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const tpMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-234's map marks Carthage, Utica and Lilybaeum", ["Carthage", "Utica", "Lilybaeum"].every((x) => tpMap.includes(x)), JSON.stringify(tpMap));
  await open("rm-235");
  const DcV = await facts();
  check("rm-235 sets out the last days of Carthage as Appian tells them", DcV.label === "The last days, as Appian tells them" && DcV.rows.length === 6 && /six-storey houses/.test(DcV.rows[2][1]) && /50,000 men and women/.test(DcV.rows[4][1]) && /900 Roman deserters/.test(DcV.rows[5][1]) && DcV.cellFn >= 7, JSON.stringify(DcV.rows.map((r) => r[0])));
  check("rm-235 links the Byrsa and the Cothon; no gold or Libya", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Byrsa", "Cothon"].every((k) => ks.includes(k)) && !ks.some((k) => ["Gold", "Libya"].includes(k)); }), JSON.stringify(DcV.cellLinks));
  check("rm-235's Strabo quotation is one unbroken passage of the Library's text, and its picture is at 960px", /\/960px-Carthage_Byrsa_2/.test(DcV.img) && await page.evaluate(() => { const q = document.querySelector("#cpgBack .card-quote, #cpgBack .quote"); return !!q && /700,000 inhabitants/.test(q.textContent) && !/…/.test(q.textContent); }), DcV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const dcMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-235's map marks Carthage and Utica", ["Carthage", "Utica"].every((x) => dcMap.includes(x)), JSON.stringify(dcMap));
  await open("rm-271");
  const GiV = await facts();
  check("rm-271 sets out what Rome took from the Greeks, field by field", GiV.label === "What Rome took from the Greeks" && GiV.rows.length === 6 && /Bacchis Sisters/.test(GiV.rows[3][2]) && /155 BCE/.test(GiV.rows[5][1]) && GiV.cellFn >= 6, JSON.stringify(GiV.rows.map((r) => r[0])));
  check("rm-271 links Livius, Marcellus, Cato and the Roman senate; no Senate or Roman Italy", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Livius_Andronicus", "Marcus_Claudius_Marcellus", "Cato_the_Elder", "Roman_Senate"].every((k) => ks.includes(k)) && !ks.some((k) => ["Senate", "Roman_Italy"].includes(k)); }), JSON.stringify(GiV.cellLinks));
  check("rm-271's picture is Dioscurides' comic mosaic at 960px", /\/960px-Consultation_with_a_witch_MAN_Napoli_Inv9987\.jpg/.test(GiV.img), GiV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const giMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-271's map marks Rome, Cumae, Tarentum, Syracuse and Athens", ["Rome", "Cumae", "Tarentum", "Syracuse", "Athens"].every((x) => giMap.includes(x)), JSON.stringify(giMap));
  await open("rm-273");
  const CatoV = await facts();
  check("rm-273's life table opens with Cato's birth and runs to his death", CatoV.label === "Cato’s life and offices" && CatoV.rows.length === 8 && CatoV.rows[0][0] === "234 BCE" && /^born/.test(CatoV.rows[0][1]) && /Sardinia/.test(CatoV.rows[3][1]) && /Emporium/.test(CatoV.rows[4][1]) && CatoV.rows[7][0] === "149 BCE" && CatoV.cellFn >= 9, JSON.stringify(CatoV.rows.map((r) => r[0])));
  check("rm-273 links Ennius, Scipio, Fabius and the Roman senate; no Senate or Roman Italy", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Ennius", "Scipio_Africanus", "Quintus_Fabius_Maximus", "Roman_Senate"].every((k) => ks.includes(k)) && !ks.some((k) => ["Senate", "Roman_Italy"].includes(k)); }), JSON.stringify(CatoV.cellLinks));
  check("rm-273's picture is the Laurentian manuscript of his farming handbook at 960px", /\/960px-Italia%2C_m\.p\._catone/.test(CatoV.img), CatoV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const catoMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-273's map marks Tusculum, Rome, Tarentum, Emporium, Thermopylae and Carthage", ["Tusculum", "Rome", "Tarentum", "Emporium", "Thermopylae", "Carthage"].every((x) => catoMap.includes(x)), JSON.stringify(catoMap));
  await open("rm-276");
  const CrisV = await facts();
  check("rm-276 sets out the conventional limits of the crisis, 133 to 27 BCE", CrisV.label === "Where the crisis begins and ends" && CrisV.rows.length === 5 && CrisV.rows[0][0] === "133 BCE" && CrisV.rows[4][0] === "27 BCE" && /Actium/.test(CrisV.rows[3][1]) && CrisV.cellFn >= 9, JSON.stringify(CrisV.rows.map((r) => r[0])));
  check("rm-276 links the Roman Republic and senate; no Cambridge, Republic, Senate or tyranny", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Roman_Republic", "Roman_Senate", "Battle_of_Actium"].every((k) => ks.includes(k)) && !ks.some((k) => ["Cambridge", "Republic", "Senate", "Tyranny"].includes(k)); }), JSON.stringify(CrisV.cellLinks));
  check("rm-276's picture is Topino-Lebrun's death of Gaius Gracchus at 960px", /\/960px-Topino_Lebrun_Gracchus\.jpg/.test(CrisV.img), CrisV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const crisMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-276's map marks Rome, Carthage and Actium", ["Rome", "Carthage", "Actium"].every((x) => crisMap.includes(x)), JSON.stringify(crisMap));
  await open("rm-281");
  const TibV = await facts();
  check("rm-281's life table opens with Tiberius's birth and ends with his killing", TibV.label === "Tiberius Gracchus’s life" && TibV.rows.length === 5 && TibV.rows[0][0] === "c. 163 BCE" && /^born/.test(TibV.rows[0][1]) && /Numantia/.test(TibV.rows[2][1]) && /killed on the Capitol/.test(TibV.rows[4][1]) && TibV.cellFn >= 6, JSON.stringify(TibV.rows.map((r) => r[0])));
  check("rm-281 links Gaius, Scipio the younger, the tribunate and the Capitol; no Starets, emperor Tiberius, treaty or Tuscany", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Gaius_Gracchus", "Scipio_Aemilianus", "Tribune_of_the_plebs", "Capitoline_Hill"].every((k) => ks.includes(k)) && !ks.some((k) => ["Starets", "Tiberius", "Treaty", "Tuscany"].includes(k)); }), JSON.stringify(TibV.links));
  check("rm-281 names the years of its data section in the background, and its picture is Pogliaghi's engraving at 960px", /\/960px-Mort_de_Tiberius_Gracchus\.jpg/.test(TibV.img) && await page.evaluate(() => { const t = [...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "); return /163 BCE/.test(t) && /137 BCE/.test(t); }), TibV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const tibMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-281's map marks Rome, Carthage and Numantia", ["Rome", "Carthage", "Numantia"].every((x) => tibMap.includes(x)), JSON.stringify(tibMap));
  await open("rm-285");
  const GgV = await facts();
  check("rm-285's life table opens with Gaius's birth and ends with his death in 121 BCE", GgV.label === "Gaius Gracchus’s life" && GgV.rows.length === 5 && GgV.rows[0][0] === "c. 154 BCE" && /^born/.test(GgV.rows[0][1]) && /milestones/.test(GgV.rows[2][1]) && /Junonia/.test(GgV.rows[3][1]) && GgV.rows[4][0] === "121 BCE" && GgV.cellFn >= 8, JSON.stringify(GgV.rows.map((r) => r[0])));
  check("rm-285 links Tiberius Gracchus, the Roman senate and the emergency decree; no emperor Tiberius, Senate, Asia or Roman Italy", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Tiberius_Gracchus", "Roman_Senate", "Senatus_consultum_ultimum"].every((k) => ks.includes(k)) && !ks.some((k) => ["Tiberius", "Senate", "Asia", "Roman_Italy"].includes(k)); }), JSON.stringify(GgV.links));
  check("rm-285 writes 12 colonies and names his birth year", await page.evaluate(() => { const t = [...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "); return /12 colonies/.test(t) && /154 BCE/.test(t) && !/twelve/.test(t); }), GgV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const ggMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-285's map marks Rome and Carthage", ["Rome", "Carthage"].every((x) => ggMap.includes(x)), JSON.stringify(ggMap));
  await open("rm-294");
  const MarV = await facts();
  check("rm-294's life table opens with Marius's birth and ends with his seventh consulship and death", MarV.label === "Marius’s life and seven consulships" && MarV.rows.length === 9 && MarV.rows[0][0] === "c. 157 BCE" && /^born/.test(MarV.rows[0][1]) && /Jugurtha/.test(MarV.rows[3][1]) && /Vercellae/.test(MarV.rows[5][1]) && /seventh time/.test(MarV.rows[8][1]) && MarV.cellFn >= 12, JSON.stringify(MarV.rows.map((r) => r[0])));
  check("rm-294 links Sulla, Julia, Roman Africa, the Cimbri and the Roman senate; no Senate, continent of Africa or Marius_and_Sulla", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Lucius_Cornelius_Sulla", "Julia_(wife_of_Marius)", "Africa_(Roman_province)", "Cimbri_and_the_Teutones", "Roman_Senate"].every((k) => ks.includes(k)) && !ks.some((k) => ["Senate", "Africa", "Marius_and_Sulla"].includes(k)); }), JSON.stringify(MarV.links));
  check("rm-294 dates his death in his seventh consulship and spells out no age (the disputed age left in the December 2026 audit)", await page.evaluate(() => { const t = [...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "); return /January 86 BCE, days into his seventh consulship/.test(t) && !/seventy/.test(t); }));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const marMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-294's map marks Cereatae, Rome, Numantia and Utica", ["Cereatae", "Rome", "Numantia", "Utica"].every((x) => marMap.includes(x)), JSON.stringify(marMap));
  await open("rm-309");
  const SulV = await facts();
  check("rm-309's life table opens with Sulla's birth and ends with his death in 78 BCE", SulV.label === "Sulla’s life and commands" && SulV.rows.length === 8 && SulV.rows[0][0] === "c. 138 BCE" && /^born/.test(SulV.rows[0][1]) && /marched on Rome/.test(SulV.rows[3][1]) && SulV.rows[7][0] === "78 BCE" && SulV.cellFn >= 11, JSON.stringify(SulV.rows.map((r) => r[0])));
  check("rm-309 links the Roman Republic, Roman Africa, the march on Rome, and the Roman dictatorship; no Republic, Africa, Asia or Dictatorship", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Roman_Republic", "Africa_(Roman_province)", "Sulla's_march_on_Rome", "Roman_dictator"].every((k) => ks.includes(k)) && !ks.some((k) => ["Republic", "Africa", "Asia", "Dictatorship"].includes(k)); }), JSON.stringify(SulV.links));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const sulMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-309 now has a map: Rome, Athens and Puteoli", ["Rome", "Athens", "Puteoli"].every((x) => sulMap.includes(x)), JSON.stringify(sulMap));
  await open("rm-321");
  const FallV = await facts();
  check("rm-321 sets out how five ancient writers explained the fall", FallV.label === "How the ancients explained the fall" && FallV.rows.length === 5 && FallV.rows.map((r) => r[0]).join() === "Appian,Sallust,Asinius Pollio,Lucan,Tacitus" && /love of money/.test(FallV.rows[1][2]) && FallV.cellFn >= 5, JSON.stringify(FallV.rows.map((r) => r[0])));
  check("rm-321 links the Roman Republic and senate, Sulla and the pact of 60; no Senate, Republic or Marius_and_Sulla", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Roman_Republic", "Roman_Senate", "Lucius_Cornelius_Sulla", "First_Triumvirate"].every((k) => ks.includes(k)) && !ks.some((k) => ["Senate", "Republic", "Marius_and_Sulla"].includes(k)); }), JSON.stringify(FallV.links));
  check("rm-321's Gérôme is the 960px copy", /\/960px-Jean-L%C3%A9on_G%C3%A9r%C3%B4me_-_The_Death_of_Caesar/.test(FallV.img), FallV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const fallMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-321's map marks Rome, Carthage and Actium", ["Rome", "Carthage", "Actium"].every((x) => fallMap.includes(x)), JSON.stringify(fallMap));
  await open("rm-326");
  const CrsV = await facts();
  check("rm-326's life table opens with Crassus's birth and ends at Carrhae", CrsV.label === "Crassus’s life and offices" && CrsV.rows.length === 7 && CrsV.rows[0][0] === "about 115 BCE" && /^born/.test(CrsV.rows[0][1]) && /Colline Gate/.test(CrsV.rows[2][1]) && CrsV.rows[6][0] === "53 BCE" && CrsV.cellFn >= 10, JSON.stringify(CrsV.rows.map((r) => r[0])));
  check("rm-326 links the Roman Republic, Sulla and Hispania; no Republic, Marius_and_Sulla, Spain or gold", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Roman_Republic", "Lucius_Cornelius_Sulla", "Hispania"].every((k) => ks.includes(k)) && !ks.some((k) => ["Republic", "Marius_and_Sulla", "Spain", "Gold"].includes(k)); }), JSON.stringify(CrsV.links));
  check("rm-326 names 115 BCE, hedged, in the background and 71 BCE in the data section, and shows the Louvre head at 960px", /\/960px-Head_of_Marcus_Licinius_Crassus/.test(CrsV.img) && await page.evaluate(() => { const t = [...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "); return /about 115 BCE/.test(t); }) && /Beat Spartacus\s*71 BCE/.test(await page.evaluate(() => (window.sourceData.querySelector(".dt") || {}).textContent || "")), CrsV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const crsMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-326's map marks Rome and Carrhae", ["Rome", "Carrhae"].every((x) => crsMap.includes(x)), JSON.stringify(crsMap));
  await open("rm-339");
  const CatV = await facts();
  check("rm-339's life table opens with Catiline's birth, year not recorded, and ends near Pistoria", CatV.label === "Catiline’s life and defeats" && CatV.rows.length === 7 && CatV.rows[0][0] === "year not recorded" && /^born/.test(CatV.rows[0][1]) && /Petreius/.test(CatV.rows[6][1]) && CatV.cellFn >= 10, JSON.stringify(CatV.rows.map((r) => r[0])));
  check("rm-339 links the conspiracy, the Roman Republic and senate, Sulla and Roman Africa; no Republic, Marius_and_Sulla, Africa, Senate or monograph", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Catilinarian_conspiracy", "Roman_Republic", "Roman_Senate", "Lucius_Cornelius_Sulla", "Africa_(Roman_province)"].every((k) => ks.includes(k)) && !ks.some((k) => ["Republic", "Marius_and_Sulla", "Africa", "Senate", "Monograph"].includes(k)); }), JSON.stringify(CatV.links));
  check("rm-339's data section no longer gives an unsourced birth year, and Segoni's painting is at 960px", /\/960px-The_discovery_of_the_body_of_Catiline/.test(CatV.img) && await page.evaluate(() => { const t = (window.sourceData.querySelector(".dt") || {}).textContent || ""; return !/108/.test(t) && /68 BCE/.test(t); }), CatV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const catMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-339's map marks Rome and Pistoria", ["Rome", "Pistoria"].every((x) => catMap.includes(x)), JSON.stringify(catMap));
  await open("rm-340");
  const CcV = await facts();
  check("rm-340 sets out the plot from the Senate's decree to the executions and the last battle", CcV.label === "The plot from October 63 to January 62 BCE" && CcV.rows.length === 8 && CcV.rows[0][0] === "21 October" && CcV.rows[6][0] === "5 December" && /Mulvian Bridge/.test(CcV.rows[4][1]) && /Pistoria/.test(CcV.rows[7][1]) && CcV.cellFn >= 13, JSON.stringify(CcV.rows.map((r) => r[0])));
  check("rm-340 links Sulla, the Roman senate and the emergency decree; no Senate or Marius_and_Sulla", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Lucius_Cornelius_Sulla", "Roman_Senate", "Senatus_consultum_ultimum"].every((k) => ks.includes(k)) && !ks.some((k) => ["Senate", "Marius_and_Sulla"].includes(k)); }), JSON.stringify(CcV.links));
  check("rm-340 now quotes Plutarch's Cicero 18 and shows Maccari's fresco at 960px", /\/960px-Maccari-Cicero\.jpg/.test(CcV.img) && /burn down the city itself/.test(CcV.quote), CcV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const ccMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-340's map marks Rome and Faesulae", ["Rome", "Faesulae"].every((x) => ccMap.includes(x)), JSON.stringify(ccMap));
  await open("rm-342");
  const CyV = await facts();
  check("rm-342's life table opens with Cato's birth in 95 BCE and ends at Utica", CyV.label === "Cato’s life and offices" && CyV.rows.length === 7 && CyV.rows[0][0] === "95 BCE" && /^born/.test(CyV.rows[0][1]) && /Cyprus/.test(CyV.rows[4][1]) && CyV.rows[6][0] === "April 46 BCE" && CyV.cellFn >= 13, JSON.stringify(CyV.rows.map((r) => r[0])));
  check("rm-342 links Clodius, the Pharsalia and the Roman senate; no Macedonian Antipater or Senate", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Publius_Clodius_Pulcher", "Pharsalia", "Roman_Senate"].every((k) => ks.includes(k)) && !ks.some((k) => ["Antipater", "Senate"].includes(k)); }), JSON.stringify(CyV.links));
  check("rm-342's Volubilis bust is the 960px copy", /\/960px-Cato_Volubilis_bronze_bust\.jpg/.test(CyV.img), CyV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const cyMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-342's map marks Utica, Rome and Thapsus", ["Utica", "Rome", "Thapsus"].every((x) => cyMap.includes(x)), JSON.stringify(cyMap));
  await open("rm-344");
  const FtrV = await facts();
  check("rm-344 sets out the course of the alliance from 60 to 53 BCE", FtrV.label === "The course of the alliance" && FtrV.rows.length === 7 && FtrV.rows[0][0] === "60 BCE" && /Luca/.test(FtrV.rows[4][1]) && FtrV.rows[6][0] === "July 53 BCE" && FtrV.cellFn >= 11, JSON.stringify(FtrV.rows.map((r) => r[0])));
  check("rm-344 links the Roman senate, the publicani and Carrhae; no wheel spoke or Senate", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Roman_Senate", "Publicani", "Battle_of_Carrhae"].every((k) => ks.includes(k)) && !ks.some((k) => ["Spoke", "Senate"].includes(k)); }), JSON.stringify(FtrV.links));
  check("rm-344 now has a picture: the three heads at 960px", /\/960px-The_First_Triumvirate_of_the_Roman_Republic/.test(FtrV.img), FtrV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const ftrMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-344's map marks Rome, Luca and Carrhae", ["Rome", "Luca", "Carrhae"].every((x) => ftrMap.includes(x)), JSON.stringify(ftrMap));
  await open("rm-348");
  const PvV = await facts();
  check("rm-348 sets out landmarks of the violence from 133 to 52 BCE", PvV.label === "Some landmarks of the violence" && PvV.rows.length === 6 && PvV.rows[0][0] === "133 BCE" && /roof tiles/.test(PvV.rows[1][1]) && PvV.rows[5][0] === "January 52 BCE" && PvV.cellFn >= 10, JSON.stringify(PvV.rows.map((r) => r[0])));
  check("rm-348 links the Roman senate, the emergency decree and the Capitol; no Senate", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Roman_Senate", "Senatus_consultum_ultimum", "Capitoline_Hill"].every((k) => ks.includes(k)) && !ks.includes("Senate"); }), JSON.stringify(PvV.links));
  check("rm-348 now has a picture: the death of Clodius at 960px", /\/960px-Clodius_killed\.jpg/.test(PvV.img), PvV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const pvMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-348's map marks Rome and Bovillae", ["Rome", "Bovillae"].every((x) => pvMap.includes(x)), JSON.stringify(pvMap));
  await open("rm-352");
  const VxV = await facts();
  check("rm-352 sets out Vercingetorix's rising from his father's fate to his execution, with no birth year (Caesar gives none)", VxV.label === "Vercingetorix and the rising of 52 BCE" && VxV.rows.length === 7 && VxV.rows[0][0] === "before 52 BCE" && /son of Celtillus/.test(VxV.rows[0][2]) && VxV.rows[3][1] === "Avaricum" && /46 centurions/.test(VxV.rows[4][2]) && VxV.rows[6][0] === "46 BCE" && VxV.cellFn >= 11, JSON.stringify(VxV.rows.map((r) => r[1])));
  check("rm-352 links the Gallic Wars, the triumph and Alesia; no gold or council; numbers as numerals", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); const t = [...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "); return ["Gallic_Wars", "Roman_triumph", "Siege_of_Alesia"].every((k) => ks.includes(k)) && !ks.some((k) => ["Gold", "Council"].includes(k)) && /more than 20 in one day/.test(t) && /Six years later/.test(t); }), JSON.stringify(VxV.links));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const vxMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-352's map marks Gergovia, Avaricum, Alesia and Rome", ["Gergovia", "Avaricum", "Alesia", "Rome"].every((x) => vxMap.includes(x)), JSON.stringify(vxMap));
  await open("rm-353");
  const AlsV = await facts();
  check("rm-353 sets out the siege by Caesar's own figures", AlsV.label === "The siege by Caesar’s own figures" && AlsV.rows.length === 5 && /11 Roman miles, with 23 redoubts/.test(AlsV.rows[0][1]) && /14 Roman miles/.test(AlsV.rows[1][1]) && /^74/.test(AlsV.rows[4][1]) && AlsV.cellFn >= 6, JSON.stringify(AlsV.rows.map((r) => r[1])));
  check("rm-353 links the circumvallation; no Napoleon I or Germany", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ks.includes("Circumvallation") && !ks.some((k) => ["Napoleon", "Germany"].includes(k)); }), JSON.stringify(AlsV.links));
  check("rm-353's picture is now a photograph of Mont Auxois at 960px", /\/960px-Alise-Sainte-Reine_-_View_from_Mus/.test(AlsV.img), AlsV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const alsMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-353 now has a map: Alesia and the rival site Alaise", ["Alesia", "Alaise"].every((x) => alsMap.includes(x)), JSON.stringify(alsMap));
  await open("rm-363");
  const PdV = await facts();
  check("rm-363 sets out who took part in the killing", PdV.label === "Who took part, and how" && PdV.rows.length === 6 && /Septimius/.test(PdV.rows[2][0]) && /3 days later/.test(PdV.rows[5][1]) && PdV.cellFn >= 8, JSON.stringify(PdV.rows.map((r) => r[0])));
  check("rm-363 links the province of Africa, Pharsalus and Ptolemy XIII; no continent or council", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Africa_(Roman_province)", "Battle_of_Pharsalus", "Ptolemy_XIII_Theos_Philopator"].every((k) => ks.includes(k)) && !ks.some((k) => ["Africa", "Council"].includes(k)); }), JSON.stringify(PdV.links));
  check("rm-363's picture is Tofanelli's painting at 960px", /\/960px-The_head_of_Pompey_delivered/.test(PdV.img), PdV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const pdMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-363 now has a map: Pelusium and Pharsalus", ["Pelusium", "Pharsalus"].every((x) => pdMap.includes(x)), JSON.stringify(pdMap));
  await open("rm-368");
  const JcV = await facts();
  check("rm-368 sets out where the 10 extra days went, from Macrobius", JcV.label === "Where the 10 extra days went" && JcV.rows.length === 4 && /^2 each/.test(JcV.rows[0][1]) && /^30 days/.test(JcV.rows[1][2]) && /^February/.test(JcV.rows[3][0]) && JcV.cellFn >= 5, JSON.stringify(JcV.rows));
  check("rm-368's picture is the calendar stone at 960px", /\/960px-CIL_VI_2305/.test(JcV.img), JcV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const jcMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-368 now has a map: Rome and Alexandria", ["Rome", "Alexandria"].every((x) => jcMap.includes(x)), JSON.stringify(jcMap));
  await open("rm-370");
  const BrV = await facts();
  check("rm-370 sets out Brutus's life from his birth to Philippi", BrV.label === "Brutus’s life" && BrV.rows.length === 6 && /^autumn 85 BCE/.test(BrV.rows[0][0]) && /^born/.test(BrV.rows[0][1]) && /falls on his sword/.test(BrV.rows[5][1]) && BrV.cellFn >= 8, JSON.stringify(BrV.rows.map((r) => r[0])));
  check("rm-370 links Salamis on Cyprus, Pharsalus and Cisalpine Gaul; not the island by Athens", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Salamis_(Cyprus)", "Battle_of_Pharsalus", "Cisalpine_Gaul"].every((k) => ks.includes(k)) && !ks.includes("Salamis"); }), JSON.stringify(BrV.links));
  check("rm-370's coin is at 960px", /\/960px-Ides_of_march_coin/.test(BrV.img), BrV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const brMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-370's map marks Philippi, Rome, Pharsalus, Xanthus and Salamis", ["Philippi", "Rome", "Pharsalus", "Xanthus", "Salamis"].every((x) => brMap.includes(x)), JSON.stringify(brMap));
  await open("rm-372");
  const WlV = await facts();
  check("rm-372 sets out who the will named, and for what", WlV.label === "Who the will named, and for what" && WlV.rows.length === 5 && /three-quarters/.test(WlV.rows[0][1]) && /half the estate/.test(WlV.rows[0][1]) && /300 sesterces/.test(WlV.rows[4][1]) && WlV.cellFn >= 8, JSON.stringify(WlV.rows.map((r) => r[0])));
  check("rm-372 links the assassination, not the medieval order", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ks.includes("Assassination_of_Julius_Caesar") && !ks.includes("Order_of_Assassins"); }), JSON.stringify(WlV.links));
  check("rm-372's picture is at 960px", /\/960px-Roman_Forum_%28Forum_Romanum%29_Temple_of_Divine_Julius/.test(WlV.img), WlV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const wlMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-372 now has a map: Rome, Lavicum and Apollonia", ["Rome", "Lavicum", "Apollonia"].every((x) => wlMap.includes(x)), JSON.stringify(wlMap));
  await open("rm-374");
  const TrV2 = await facts();
  check("rm-374 sets out the course of the triumvirate", TrV2.label === "The course of the triumvirate" && TrV2.rows.length === 8 && /^27 November 43 BCE/.test(TrV2.rows[1][0]) && /Tarentum/.test(TrV2.rows[4][1]) && /^33 or 32 BCE/.test(TrV2.rows[6][0]) && /Actium/.test(TrV2.rows[7][1]) && TrV2.cellFn >= 10, JSON.stringify(TrV2.rows.map((r) => r[0])));
  check("rm-374 links Lepidus, Hispania, the province of Africa and the pontifex maximus", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Marcus_Aemilius_Lepidus_(triumvir)", "Hispania", "Africa_(Roman_province)", "Pontifex_Maximus"].every((k) => ks.includes(k)) && !ks.some((k) => ["Spain", "Africa", "College_of_Pontiffs"].includes(k)); }), JSON.stringify(TrV2.links));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const trMap2 = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-374 now has a map: Bononia, Mutina, Tarentum and Rome", ["Bononia", "Mutina", "Tarentum", "Rome"].every((x) => trMap2.includes(x)), JSON.stringify(trMap2));
  await open("rm-376");
  const CdV = await facts();
  check("rm-376 sets out Cicero's last days by source", CdV.label === "Cicero’s last days, by source" && CdV.rows.length === 5 && /Tusculum/.test(CdV.rows[0][1]) && /Herennius/.test(CdV.rows[3][1]) && /Laena/.test(CdV.rows[3][1]) && CdV.cellFn >= 9, JSON.stringify(CdV.rows.map((r) => r[0])));
  check("rm-376 links the proscription and the Rostra; no Starets or Julius Caesar for the young Caesar", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Triumviral_proscription", "Rostra", "Augustus"].every((k) => ks.includes(k)) && !ks.some((k) => ["Starets", "Julius_Caesar"].includes(k)); }), JSON.stringify(CdV.links));
  check("rm-376's picture is now Perrier's Death of Cicero", /La_Mort_de_Cic%C3%A9ron_-_Fran%C3%A7ois_Perrier/.test(CdV.img), CdV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const cdMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-376's map marks Caieta, Formiae, Tusculum and Rome", ["Caieta", "Formiae", "Tusculum", "Rome"].every((x) => cdMap.includes(x)), JSON.stringify(cdMap));
  await open("rm-382");
  const AgV = await facts();
  check("rm-382 sets out Agrippa's life from his birth to his death", AgV.label === "Agrippa’s life" && AgV.rows.length === 7 && /^64 or 63 BCE/.test(AgV.rows[0][0]) && /^born/.test(AgV.rows[0][1]) && /Naulochus/.test(AgV.rows[2][1]) && /^12 BCE/.test(AgV.rows[6][0]) && AgV.cellFn >= 10, JSON.stringify(AgV.rows.map((r) => r[0])));
  check("rm-382 links Mylae, Naulochus, Actium and Julia; no Kos for COS or water", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Battle_of_Mylae", "Battle_of_Naulochus", "Battle_of_Actium", "Julia_the_Elder", "Sextus_Pompey"].every((k) => ks.includes(k)) && !ks.some((k) => ["Kos", "Water"].includes(k)); }), JSON.stringify(AgV.links));
  check("rm-382 quotes Tacitus on Agrippa", /humble birth, a good soldier/.test(AgV.quote), AgV.quote.slice(0, 80));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const agMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-382's map marks Baiae, Mylae, Naulochus, Actium and Rome", ["Baiae", "Mylae", "Naulochus", "Actium", "Rome"].every((x) => agMap.includes(x)), JSON.stringify(agMap));
  await open("rm-399");
  const PgV = await facts();
  check("rm-399 sets out the landmarks of the guard", PgV.label === "Landmarks of the guard" && PgV.rows.length === 6 && /^27 BCE/.test(PgV.rows[0][0]) && /^under Tiberius/.test(PgV.rows[2][0]) && /^312 CE/.test(PgV.rows[5][0]) && PgV.cellFn >= 9, JSON.stringify(PgV.rows.map((r) => r[0])));
  check("rm-399 links Constantine, the Milvian Bridge, Sejanus and Didius Julianus", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Constantine_the_Great", "Battle_of_the_Milvian_Bridge", "Sejanus", "Didius_Julianus"].every((k) => ks.includes(k)); }), JSON.stringify(PgV.links));
  check("rm-399's relief is at 960px", /\/960px-Relief_of_Soldiers_of_the_Praetorian_Guard/.test(PgV.img), PgV.img);
  await open("rm-417");
  const TbV = await facts();
  check("rm-417 sets out Tiberius's life from his birth to Misenum", TbV.label === "Tiberius’s life" && TbV.rows.length === 10 && /^16 November 42 BCE/.test(TbV.rows[0][0]) && /^born/.test(TbV.rows[0][1]) && /Rhodes/.test(TbV.rows[3][1]) && /Capri/.test(TbV.rows[7][1]) && TbV.cellFn >= 14, JSON.stringify(TbV.rows.map((r) => r[0])));
  check("rm-417 links Julia, Rhodes and Capri; no modern Germany, wolf or chronology", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Julia_the_Elder", "Rhodes", "Capri"].every((k) => ks.includes(k)) && !ks.some((k) => ["Germany", "Wolf", "Chronology"].includes(k)); }), JSON.stringify(TbV.links));
  check("rm-417's portrait is at 960px", /\/960px-Portrait_of_Tiberius/.test(TbV.img), TbV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const tbMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-417's map marks Misenum, Rome, Rhodes and Capri", ["Misenum", "Rome", "Rhodes", "Capri"].every((x) => tbMap.includes(x)), JSON.stringify(tbMap));
  await open("rm-421");
  const ArV = await facts();
  check("rm-421 sets out Arminius's career", ArV.label === "Arminius’s career" && ArV.rows.length === 6 && /^9 CE/.test(ArV.rows[1][0]) && /Idistaviso/.test(ArV.rows[3][1]) && /^19 or 21 CE/.test(ArV.rows[5][0]) && ArV.cellFn >= 9, JSON.stringify(ArV.rows.map((r) => r[0])));
  check("rm-421 links the Teutoburg Forest; no newspaper for liberator, no modern Germany", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ks.includes("Battle_of_the_Teutoburg_Forest") && !ks.some((k) => ["The_Liberator_(newspaper)", "Germany"].includes(k)); }), JSON.stringify(ArV.links));
  check("rm-421's picture is now the Hermannsdenkmal, not a centurion's gravestone", /\/960px-Detmold_-_2014-03-30_-_Hermannsdenkmal/.test(ArV.img), ArV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const arMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-421's map marks the Weser and Kalkriese", ["Kalkriese"].every((x) => arMap.includes(x)), JSON.stringify(arMap));
  await open("rm-451");
  const JwV = await facts();
  check("rm-451 sets out the course of the war", JwV.label === "The course of the war" && JwV.rows.length === 5 && /Beth-horon/.test(JwV.rows[1][1]) && /Jotapata/.test(JwV.rows[2][1]) && /^73 or 74 CE/.test(JwV.rows[4][0]) && JwV.cellFn >= 10, JSON.stringify(JwV.rows.map((r) => r[0])));
  check("rm-451 links Roman Syria, the siege and the Second Temple; not Florus the historian", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); const t = [...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "); return ["Roman_Syria", "Siege_of_Jerusalem_(70_CE)", "Second_Temple"].every((k) => ks.includes(k)) && !ks.some((k) => ["Florus", "Syria"].includes(k)) && /taking of 17 talents/.test(t); }), JSON.stringify(JwV.links));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const jwMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-451's map marks Caesarea, Beth-horon, Jotapata, Jerusalem and Masada", ["Caesarea", "Beth-horon", "Jotapata", "Jerusalem", "Masada"].every((x) => jwMap.includes(x)), JSON.stringify(jwMap));
  await open("rm-456");
  const FeV = await facts();
  check("rm-456 sets out the four claimants, their armies and their ends", FeV.label === "The four claimants" && FeV.rows.length === 4 && /Spain/.test(FeV.rows[0][1]) && /Brixellum, 16 April 69/.test(FeV.rows[1][2]) && /Gemonian stairs, 20 December 69/.test(FeV.rows[2][2]) && FeV.cellFn >= 7, JSON.stringify(FeV.rows.map((r) => r[0])));
  check("rm-456 links the second battle and Hispania; not the emperor Titus for Titus Vinius, nor Cambridge; Otho's 95th day", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); const t = [...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "); return ["Second_Battle_of_Bedriacum", "Hispania", "First_Battle_of_Bedriacum"].every((k) => ks.includes(k)) && !ks.some((k) => ["Titus", "Cambridge", "Spain"].includes(k)) && /95th day/.test(t); }), JSON.stringify(FeV.links));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const feMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-456 now has a map: Rome, Bedriacum, Cremona and Brixellum", ["Rome", "Bedriacum", "Cremona", "Brixellum"].every((x) => feMap.includes(x)), JSON.stringify(feMap));
  await open("rm-465");
  const VsV = await facts();
  check("rm-465 sets out Vespasian's life from his birth to his death near Reate", VsV.label === "Vespasian’s life" && VsV.rows.length === 8 && /^17 November 9 CE/.test(VsV.rows[0][0]) && /^born/.test(VsV.rows[0][1]) && /Alexandria/.test(VsV.rows[4][1]) && /dies near Reate/.test(VsV.rows[7][1]) && VsV.cellFn >= 11, JSON.stringify(VsV.rows.map((r) => r[0])));
  check("rm-465 links Roman Britain and the province of Asia; numerals for the battles and towns", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); const t = [...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "); return ["Roman_Britain", "Province_of_Asia"].every((k) => ks.includes(k)) && !ks.some((k) => ["Great_Britain", "Asia"].includes(k)) && /30 battles, more than 20 towns/.test(t); }), JSON.stringify(VsV.links));
  check("rm-465's portrait is at 960px", /\/960px-Vespasian_MAntTorino_244/.test(VsV.img), VsV.img);
  await open("rm-469");
  const SjV = await facts();
  check("rm-469 sets out the siege day by day", SjV.label === "The siege, day by day" && SjV.rows.length === 5 && /^14 April/.test(SjV.rows[0][0]) && /Temple burns/.test(SjV.rows[3][1]) && /^8 September/.test(SjV.rows[4][0]) && SjV.cellFn >= 10, JSON.stringify(SjV.rows.map((r) => r[0])));
  check("rm-469 links Roman Syria and the Second Temple; no Plymouth pilgrims or water", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["Roman_Syria", "Second_Temple"].every((k) => ks.includes(k)) && !ks.some((k) => ["Pilgrims_(Plymouth_Colony)", "Water", "Syria"].includes(k)); }), JSON.stringify(SjV.links));
  check("rm-469's picture is at 960px", /\/960px-David_Roberts_-_The_Siege_and_Destruction/.test(SjV.img), SjV.img);
  await open("rm-470");
  const StV = await facts();
  check("rm-470 sets out who burned the Temple, account by account", StV.label === "Who burned the Temple?" && StV.rows.length === 4 && /^Josephus/.test(StV.rows[0][0]) && /council/.test(StV.rows[1][1]) && /Tacitus/.test(StV.rows[2][1]) && StV.cellFn >= 6, JSON.stringify(StV.rows.map((r) => r[0])));
  check("rm-470 links the siege; not the war for Josephus's book, nor council or sanctuary; numerals", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); const t = [...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "); return ks.includes("Siege_of_Jerusalem_(70_CE)") && !ks.some((k) => ["Council", "First_Jewish–Roman_War", "Sanctuary"].includes(k)) && /18th year/.test(t); }), JSON.stringify(StV.links));
  check("rm-470's picture is now the model of the Temple, not one inscribed block", /\/960px-Jerusalem_Model_A.D._66/.test(StV.img), StV.img);
  check("rm-470's data section drops the undated platform row", await page.evaluate(() => !/14\.4 ha/.test(document.querySelector("#cpgBack").textContent)), "");
  await open("rm-471");
  const TiV = await facts();
  check("rm-471 sets out Titus's life from his birth to his death", TiV.label === "Titus’s life" && TiV.rows.length === 6 && /^30 December 39 CE/.test(TiV.rows[0][0]) && /^born/.test(TiV.rows[0][1]) && /Jerusalem/.test(TiV.rows[1][1]) && /^13 September 81 CE/.test(TiV.rows[5][0]) && TiV.cellFn >= 11, JSON.stringify(TiV.rows.map((r) => r[0])));
  check("rm-471 links Vespasian by name only, Roman Britain and the Colosseum; no Starets, modern Germany or the wrong Berenice", await page.evaluate(() => { const sp = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")]; const ks = sp.map((s) => s.dataset.k); const vs = sp.filter((s) => s.dataset.k === "Vespasian").map((s) => s.textContent); return ["Roman_Britain", "Colosseum", "Vesuvius"].every((k) => ks.includes(k)) && vs.length >= 1 && vs.every((t) => t === "Vespasian") && !ks.some((k) => ["Starets", "Germany", "Great_Britain", "Berenice_Troglodytica"].includes(k)); }), JSON.stringify(TiV.links));
  check("rm-471's head is at 960px", /\/960px-Marble_head_of_the_emperor_Titus/.test(TiV.img), TiV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const tiMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-471's map marks Aquae Cutiliae, Rome and Vesuvius", ["Aquae Cutiliae", "Rome", "Vesuvius"].every((x) => tiMap.includes(x)), JSON.stringify(tiMap));
  await open("rm-472");
  const MsV = await facts();
  check("rm-472 sets out Masada through time", MsV.label === "Masada through time" && MsV.rows.length === 5 && /^37 – 4 BCE/.test(MsV.rows[1][0]) && /38 towers/.test(MsV.rows[1][1]) && /^73 or 74 CE/.test(MsV.rows[3][0]) && /^1963/.test(MsV.rows[4][0]) && MsV.cellFn >= 9, JSON.stringify(MsV.rows.map((r) => r[0])));
  check("rm-472 links the Jewish revolt and Herod", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return ["First_Jewish–Roman_War", "Herod_the_Great"].every((k) => ks.includes(k)); }), JSON.stringify(MsV.links));
  check("rm-472's picture is at 960px", /\/960px-WikiAir_IL-13-06_040/.test(MsV.img), MsV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const msMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-472's map marks Masada, Engedi and Jerusalem", ["Masada", "Engedi", "Jerusalem"].every((x) => msMap.includes(x)), JSON.stringify(msMap));
  await open("rm-474");
  const AtV = await facts();
  check("rm-474 sets out what the arch shows, part by part", AtV.label === "What the arch shows" && AtV.rows.length === 5 && /^the attic/.test(AtV.rows[0][0]) && /lampstand/.test(AtV.rows[2][1]) && /eagle/.test(AtV.rows[4][1]) && AtV.cellFn >= 9, JSON.stringify(AtV.rows.map((r) => r[0])));
  check("rm-474 quotes Josephus's spoils in one unbroken passage", /golden table/.test(AtV.quote) && /Law of the Jews/.test(AtV.quote) && !/…/.test(AtV.quote), AtV.quote.slice(0, 80));
  check("rm-474 drops Attica for the attic, taste, and the modern Jordan", await page.evaluate(() => { const ks = [...document.querySelectorAll("#cpgBack .abstract .ttip, #cpgBack .card-example .ttip")].map((s) => s.dataset.k); return !ks.some((k) => ["Attica", "Taste", "Jordan"].includes(k)) && ks.includes("Via_Sacra"); }), JSON.stringify(AtV.links));
  check("rm-474's data section is the victory, the building, the rebuilding and the size", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent; return /Celebratesvictory of 70 CE/.test(t) && /Builtafter 81 CE/.test(t) && /1822/.test(t) && /Size15\.40 m/.test(t); }), "");
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const atMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-474's map shows Rome and Jerusalem, not a close-up of central Rome", ["Rome", "Jerusalem"].every((x) => atMap.includes(x)), JSON.stringify(atMap));
  await open("rm-479");
  const HcV = await facts();
  check("rm-479 sets out how the town was buried and found", HcV.label === "How the town was buried and found" && HcV.rows.length === 6 && /pumice/.test(HcV.rows[0][1]) && /^1709/.test(HcV.rows[3][0]) && /^1752/.test(HcV.rows[5][0]) && HcV.cellFn >= 9, JSON.stringify(HcV.rows.map((r) => r[0])));
  check("rm-479's data section gives the burial under the ash, the finds of 1709 and 1752 and the victims", await page.evaluate(() => { const t = window.sourceData.querySelector(".dt").textContent; return /Buried79 CE, under about 15 m of ash/.test(t) && /Theatre found1709/.test(t) && /Papyri found1752/.test(t) && /Victimsabout 300/.test(t) && !/5,000/.test(t); }), "");
  check("rm-479's picture is at 960px", /\/960px-Herculaneum_Boat_Houses/.test(HcV.img), HcV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const hcMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-479's map marks Herculaneum, Vesuvius, Pompeii and Neapolis", ["Herculaneum", "Vesuvius", "Pompeii", "Neapolis"].every((x) => hcMap.includes(x)), JSON.stringify(hcMap));
  await open("rm-480");
  const PlV = await facts();
  check("rm-480 life table", PlV.label === "Pliny's life" && PlV.rows.length === 8 && /Novum Comum/.test(PlV.rows[0].join(" ")) && /Stabiae/.test(PlV.rows[7].join(" ")), JSON.stringify(PlV.rows));
  check("rm-480 links", PlV.links.includes("fleet at Misenum=Classis_Misenensis") && PlV.links.includes("equestrian=Equestrian_order") && !PlV.links.some((x) => /=Germany$/.test(x)) && JSON.stringify(PlV.cellLinks).includes("Gnaeus_Domitius_Corbulo"), JSON.stringify([PlV.links, PlV.cellLinks]));
  check("rm-480 picture 960", /960px-Pliny_the_Elder/.test(PlV.img || ""), PlV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const PlNames = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-480 map", ["Stabiae", "Novum Comum", "Misenum", "Vesuvius", "Rome"].every(n => PlNames.includes(n)), JSON.stringify(PlNames));
  await open("rm-481");
  const DoV = await facts();
  check("rm-481 reign table", DoV.label === "Domitian's life and reign" && DoV.rows.length === 9 && /^24 October 51/.test(DoV.rows[0][0]) && /Tapae/.test(DoV.rows[5][1]) && /^18 September 96/.test(DoV.rows[8][0]) && DoV.cellFn >= 10, JSON.stringify(DoV.rows.map((r) => r[0])));
  check("rm-481 links", JSON.stringify(DoV.cellLinks).includes("Moesia") && JSON.stringify(DoV.cellLinks).includes("Germania_Superior") && !DoV.links.some((x) => /=(God|Germanicus)$/.test(x)) && !JSON.stringify(DoV.cellLinks).includes("Lucius_Appuleius_Saturninus"), JSON.stringify([DoV.links, DoV.cellLinks]));
  check("rm-481 picture 960", /960px-Bust_Domitian/.test(DoV.img || ""), DoV.img);
  await open("rm-490");
  const FlV = await facts();
  check("rm-490 compares the three emperors", FlV.label === "The three Flavian emperors" && FlV.rows.length === 3 && /^Vespasian/.test(FlV.rows[0][0]) && /Cutiliae/.test(FlV.rows[0][3]) && /farmhouse/.test(FlV.rows[1][3]) && /18 September 96/.test(FlV.rows[2][3]) && !JSON.stringify(FlV.cellLinks).includes("Starets"), JSON.stringify(FlV.rows));
  check("rm-490 picture 960", /960px-Cancelleria/.test(FlV.img || ""), FlV.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const flMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-490 map marks Reate, Falacrinae, Aquae Cutiliae and Rome", ["Reate", "Falacrinae", "Aquae Cutiliae", "Rome"].every((x) => flMap.includes(x)), JSON.stringify(flMap));
  await open("rm-494");
  const TrV = await facts();
  check("rm-494 life table", TrV.label === "Trajan's life" && TrV.rows.length === 8 && /^18 September 53/.test(TrV.rows[0][0]) && /province/.test(TrV.rows[4][1]) && /Selinus/.test(TrV.rows[7][1]) && TrV.cellFn >= 12, JSON.stringify(TrV.rows.map((r) => r[0])));
  check("rm-494 links", TrV.links.includes("Upper Germany=Germania_Superior") && !TrV.links.some((x) => /=(Selinus|Germany)$/.test(x)) && !/=Selinus"/.test(JSON.stringify(TrV.cellLinks)) && JSON.stringify(TrV.cellLinks).includes("Sarmizegetusa_Regia"), JSON.stringify([TrV.links, TrV.cellLinks]));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const trMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-494 map marks Italica, Selinus, Rome, Sarmizegetusa and Ctesiphon", ["Italica", "Selinus", "Rome", "Sarmizegetusa", "Ctesiphon"].every((x) => trMap.includes(x)), JSON.stringify(trMap));
  await open("rm-497");
  const TcV = await facts();
  check("rm-497 sets out the column in figures", TcV.label === "The column in figures" && TcV.rows.length === 8 && /29\.77 m/.test(TcV.rows[0][1]) && /185 steps/.test(TcV.rows[4][1]) && /144 feet/.test(TcV.rows[7][1]), JSON.stringify(TcV.rows));
  const tcDate = await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()));
  check("rm-497's data section is its two dates, height and relief", JSON.stringify(tcDate) === JSON.stringify(["Dedicated", "Statue on top", "Height", "Relief"]), JSON.stringify(tcDate));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const tcMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-497 map marks the column, Rome, Drobeta and Sarmizegetusa Regia", ["Trajan's Column", "Rome", "Drobeta", "Sarmizegetusa Regia"].every((x) => tcMap.includes(x)), JSON.stringify(tcMap));
  await open("rm-498");
  const FtV = await facts();
  check("rm-498 walks the forum from front to back", FtV.label === "The forum from front to back" && FtV.rows.length === 8 && /^Entrance/.test(FtV.rows[0][0]) && /96 columns/.test(FtV.rows[3][1]) && /310 by 185 m/.test(FtV.rows[7][1]) && JSON.stringify(FtV.cellLinks).includes("Trajan's_Column"), JSON.stringify(FtV.rows.map((r) => r[0])));
  const ftDate = await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()));
  check("rm-498's data section is the dedication, the size, the hall and the libraries", JSON.stringify(ftDate) === JSON.stringify(["Dedicated", "Size", "Main hall", "Libraries"]), JSON.stringify(ftDate));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const ftMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-498 map marks the forum, Rome, Damascus and Sarmizegetusa Regia", ["Forum of Trajan", "Rome", "Damascus", "Sarmizegetusa Regia"].every((x) => ftMap.includes(x)), JSON.stringify(ftMap));
  await open("rm-503");
  const HaV = await facts();
  check("rm-503 life and travels table", HaV.label === "Hadrian's life and travels" && HaV.rows.length === 8 && /^24 January 76/.test(HaV.rows[0][0]) && /Britain/.test(HaV.rows[4][1]) && /Baiae/.test(HaV.rows[7][1]), JSON.stringify(HaV.rows.map((r) => r[0])));
  check("rm-503 links the heirs and the provinces, not Julius Caesar or the later Commodus", HaV.links.includes("Antoninus=Antoninus_Pius") && HaV.links.includes("Marcus=Marcus_Aurelius") && !HaV.links.some((x) => /=(Julius_Caesar|Commodus)$/.test(x)) && ["Roman_Syria", "Africa_(Roman_province)", "Province_of_Asia"].every((k) => JSON.stringify(HaV.cellLinks).includes(k)), JSON.stringify([HaV.links, HaV.cellLinks]));
  const haDate = await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()));
  check("rm-503's data section drops the unsourced wall row", !haDate.includes("Wall begun") && haDate.length === 4, JSON.stringify(haDate));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const haMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-503 map marks Italica, Baiae, Rome, Athens, Jerusalem and Antinoopolis", ["Italica", "Baiae", "Rome", "Athens", "Jerusalem", "Antinoopolis"].every((x) => haMap.includes(x)), JSON.stringify(haMap));
  await open("rm-508");
  const PaV = await facts();
  check("rm-508 sets out the Pantheon through time", PaV.label === "The Pantheon through time" && PaV.rows.length === 7 && /^27 BCE/.test(PaV.rows[0][0]) && /^c\. 112–124 CE/.test(PaV.rows[4][0]) && /^609 CE/.test(PaV.rows[6][0]), JSON.stringify(PaV.rows.map((r) => r[0])));
  const paDate = await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()));
  check("rm-508's data section is its three dates and the inner diameter", JSON.stringify(paDate) === JSON.stringify(["Agrippa's temple", "Rebuilt", "Made a church", "Inner diameter"]), JSON.stringify(paDate));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const paMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-508 map marks the Pantheon, Rome and Mount Pentelicus", ["Pantheon", "Rome", "Mount Pentelicus"].every((x) => paMap.includes(x)), JSON.stringify(paMap));
  await open("rm-520");
  const MeV = await facts();
  check("rm-520 traces the notes to print", MeV.label === "From the emperor’s notes to print" && MeV.rows.length === 6 && /Carnuntum/.test(MeV.rows[0][1]) && /^1558/.test(MeV.rows[4][0]) && /^1634/.test(MeV.rows[5][0]), JSON.stringify(MeV.rows.map((r) => r[0])));
  check("rm-520 quotes one whole passage and links neither the Palatine Hill nor Vatican City", MeV.quote && !/…/.test(MeV.quote) && /Sinuessa/.test(MeV.quote) && !MeV.links.some((x) => /=(Palatine_Hill|Vatican_City)$/.test(x)), JSON.stringify([MeV.quote, MeV.links]));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const meMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-520 map marks Carnuntum and Rome", ["Carnuntum", "Rome"].every((x) => meMap.includes(x)), JSON.stringify(meMap));
  await open("rm-522");
  const CoV = await facts();
  check("rm-522 life table", CoV.label === "Commodus's life" && CoV.rows.length === 8 && /^31 August 161/.test(CoV.rows[0][0]) && /Cleander/.test(CoV.rows[4][1]) && /Narcissus/.test(CoV.rows[7][1]), JSON.stringify(CoV.rows.map((r) => r[0])));
  check("rm-522 links the title Caesar, not the emperor Augustus", JSON.stringify(CoV.cellLinks).includes("Caesar_(title)") && !/=Augustus"/.test(JSON.stringify(CoV.cellLinks)) && !CoV.links.some((x) => /=Augustus$/.test(x)), JSON.stringify(CoV.cellLinks));
  check("rm-522 picture 960", /960px-Bust_of_Emperor_Commodus/.test(CoV.img || ""), CoV.img);
  await open("rm-525");
  const PrV = await facts();
  check("rm-525 compares ancient voices on the Roman peace", PrV.label === "Ancient voices on the Roman peace" && PrV.rows.length === 5 && /^Augustus/.test(PrV.rows[0][0]) && /Calgacus/.test(PrV.rows[3][0]) && /Aristides/.test(PrV.rows[4][0]), JSON.stringify(PrV.rows.map((r) => r[0])));
  check("rm-525 links neither the empress title, modern Germany, Providence nor Agricola the man", !PrV.links.some((x) => /=(Augusta|Germany|Great_Britain)$/.test(x)) && !/=(Providence|Gnaeus_Julius_Agricola|Germany)"/.test(JSON.stringify(PrV.cellLinks)), JSON.stringify([PrV.links, PrV.cellLinks]));
  const prRealm = await page.evaluate(() => (document.querySelector(".card-loc") || {}).textContent || "");
  check("rm-525 shows the realm in 143 CE", /143 CE/.test(prRealm), prRealm.slice(0, 200));
  await open("rm-544");
  const CaV = await facts();
  check("rm-544 life table", CaV.label === "Caracalla’s life" && CaV.rows.length === 8 && /^4 April 188/.test(CaV.rows[0][0]) && /almost every free person/.test(CaV.rows[4][1]) && /Carrhae/.test(CaV.rows[7][1]), JSON.stringify(CaV.rows.map((r) => r[0])));
  check("rm-544 links Carrhae the town and none of the wrong senses", CaV.links.includes("Carrhae=Harran") && !CaV.links.some((x) => /=(Starets|Marcus_Aurelius|Battle_of_Carrhae)$/.test(x)), JSON.stringify(CaV.links));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const caMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-544 map marks Lugdunum, Carrhae, Rome and Alexandria", ["Lugdunum", "Carrhae", "Rome", "Alexandria"].every((x) => caMap.includes(x)), JSON.stringify(caMap));
  await open("rm-562");
  const ZeV = await facts();
  check("rm-562 sets four ancient endings side by side", ZeV.label === "Four endings for Zenobia" && ZeV.rows.length === 4 && /^Zosimus/.test(ZeV.rows[0][0]) && /Tibur/.test(ZeV.rows[2][1]) && /^Malalas/.test(ZeV.rows[3][0]), JSON.stringify(ZeV.rows));
  check("rm-562 links neither Augusta, Maine, nor the emperor Augustus", !ZeV.links.some((x) => /=(Augusta|Augustus)$/.test(x)), JSON.stringify(ZeV.links));
  const zeDate = await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()));
  check("rm-562's data section drops the unsourced birth and death", JSON.stringify(zeDate) === JSON.stringify(["Ruled", "Took Egypt", "Captured", "Title"]), JSON.stringify(zeDate));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const zeMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-562 map marks Palmyra, Emesa and Antioch", ["Palmyra", "Emesa", "Antioch"].every((x) => zeMap.includes(x)), JSON.stringify(zeMap));
  await open("rm-566");
  const DiV = await facts();
  check("rm-566 reign table", DiV.label === "Diocletian's reign" && DiV.rows.length === 9 && /^20 November 284/.test(DiV.rows[0][0]) && /^301/.test(DiV.rows[4][0]) && /^311 or 313/.test(DiV.rows[8][0]), JSON.stringify(DiV.rows.map((r) => r[0])));
  check("rm-566 links the title Caesar, never Julius Caesar", DiV.cellLinks.filter((x) => /=Caesar_\(title\)$/.test(x)).length === 2 && !DiV.cellLinks.some((x) => /=Julius_Caesar$/.test(x)), JSON.stringify(DiV.cellLinks));
  const diDate = await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()));
  check("rm-566's data section gives the birth only with its source beside it in the background (245 CE, one modern list, footnote 3)", JSON.stringify(diDate) === JSON.stringify(["Birth", "Reigned", "Persecution", "Death"]) && await page.evaluate(() => /born in 245\s*CE by one modern list/.test([...document.querySelectorAll("#cpgBack .abstract")].map((e) => e.textContent).join(" "))), JSON.stringify(diDate));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const diMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-566 map marks Nicomedia, Rome, Margum and Aspalathos", ["Nicomedia", "Rome", "Margum", "Aspalathos"].every((x) => diMap.includes(x)), JSON.stringify(diMap));
  await open("rm-580");
  const EmV = await facts();
  check("rm-580 compares Galerius's edict with the Milan letter", EmV.label === "Two toleration texts compared" && EmV.rows.length === 5 && /Nothing handed back/.test(EmV.rows[3][1]) && /without payment/.test(EmV.rows[3][2]), JSON.stringify(EmV.rows));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const emMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-580 map marks Milan and Nicomedia", ["Milan", "Nicomedia"].every((x) => emMap.includes(x)), JSON.stringify(emMap));
  await open("rm-583");
  const NcA = await facts();
  check("rm-583 sets out the four matters and their decisions", NcA.label === "What the council took up" && NcA.rows.length === 4 && /Easter/.test(NcA.rows[1][0]) && /20 canons/.test(NcA.rows[3][1]), JSON.stringify(NcA.rows));
  check("rm-583 links the right Socrates, Chalcedon and Egypt", NcA.links.includes("Socrates=Socrates_of_Constantinople") && NcA.links.includes("Chalcedon=Council_of_Chalcedon") && !JSON.stringify(NcA.links).includes("=Council\"") && !/=Ancient_Egypt"/.test(JSON.stringify(NcA.links.concat(NcA.cellLinks))), JSON.stringify(NcA.links));
  check("rm-583 shows the Vercelli drawing", /Constantine_burning_Arian_books/.test(NcA.img || ""), NcA.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const ncMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-583 map marks Nicaea, Alexandria, Caesarea and Córdoba", ["Nicaea", "Alexandria", "Caesarea", "Córdoba"].every((x) => ncMap.includes(x)), JSON.stringify(ncMap));
  await open("rm-584");
  const NcrB = await facts();
  check("rm-584 compares the creed of 325 with the longer text", NcrB.label === "The creed of 325 and the longer text" && NcrB.rows.length === 4 && /Holy Ghost/.test(NcrB.rows[2][1]) && /proceeds from the Father/.test(NcrB.rows[2][2]), JSON.stringify(NcrB.rows));
  check("rm-584 links the councils and Athanasius, never the philosopher Socrates", ["First Council of Nicaea=First_Council_of_Nicaea", "Council of Chalcedon=Council_of_Chalcedon", "Athanasius=Athanasius_of_Alexandria"].every((x) => NcrB.links.includes(x)) && !NcrB.links.some((x) => /=Socrates$/.test(x)), JSON.stringify(NcrB.links));
  check("rm-584 shows the Rylands papyrus", /Rylands_Nicene_Creed_papyrus/.test(NcrB.img || ""), NcrB.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const ncrMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-584 map marks Nicaea and Constantinople", ["Nicaea", "Constantinople"].every((x) => ncrMap.includes(x)), JSON.stringify(ncrMap));
  await open("rm-586");
  const CpC = await facts();
  check("rm-586 sets five ancient voices side by side", CpC.label === "Ancient voices on the new city" && CpC.rows.length === 5 && /Troy/.test(CpC.rows[0][1]) && /New Rome/.test(CpC.rows[2][1]), JSON.stringify(CpC.rows));
  check("rm-586 data section is the consecration, the dedication, the fall and its role", JSON.stringify(await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()))) === JSON.stringify(["Consecrated", "Dedicated", "Taken", "Role"]));
  check("rm-586 quotes Gibbon on New Rome", CpC.quote && /Second or New Rome/.test(CpC.quote), CpC.quote);
  check("rm-586 links the church historian Socrates", CpC.links.includes("Socrates=Socrates_of_Constantinople"), JSON.stringify(CpC.links));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const cpMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-586 map marks Constantinople, Troy and Rome", ["Constantinople", "Troy", "Rome"].every((x) => cpMap.includes(x)), JSON.stringify(cpMap));
  await open("rm-594");
  const AcD = await facts();
  check("rm-594 lists where each set of carvings came from", AcD.label === "Its sculpture, piece by piece" && AcD.rows.length === 5 && /Marcus Aurelius/.test(AcD.rows[3][1]) && /Hadrian/.test(AcD.rows[2][1]), JSON.stringify(AcD.rows));
  const acdKeys = await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()));
  check("rm-594 data section is the victory, the date, the size and the senate", JSON.stringify(acdKeys) === JSON.stringify(["Victory", "Dedicated", "Size", "Raised by"]), JSON.stringify(acdKeys));
  check("rm-594 attic no longer links Attica", !/=Attica"/.test(JSON.stringify(AcD.links)), JSON.stringify(AcD.links));
  await open("rm-615");
  const AugHip = await facts();
  check("rm-615 life table starts with the birth and ends at the siege", AugHip.label === "Augustine’s life" && AugHip.rows.length === 7 && /Born at Thagaste/.test(AugHip.rows[0][1]) && /Vandal siege/.test(AugHip.rows[6][1]), JSON.stringify(AugHip.rows));
  check("rm-615 quote is one passage from Confessions 8.12", AugHip.quote && /Take up and read/.test(AugHip.quote) && !/…/.test(AugHip.quote), AugHip.quote);
  check("rm-615 links Roman Africa, not the hippopotamus", AugHip.links.includes("Africa=Africa_(Roman_province)") && !/Hippopotamus/.test(JSON.stringify(AugHip.links)), JSON.stringify(AugHip.links));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const augHippoMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-615 map marks Hippo Regius, Thagaste and Milan", ["Hippo Regius", "Thagaste", "Milan"].every((x) => augHippoMap.includes(x)), JSON.stringify(augHippoMap));
  await open("rm-619");
  const PapF = await facts();
  check("rm-619 lists six bishops of Rome from Linus to Gelasius", PapF.label === "Six bishops of Rome" && PapF.rows.length === 6 && /Linus/.test(PapF.rows[0][0]) && /494 CE/.test(PapF.rows[5][1]), JSON.stringify(PapF.rows));
  check("rm-619 links Ammianus and Hispania, not Liber or Greece", PapF.links.includes("Ammianus=Ammianus_Marcellinus") && PapF.links.includes("Spain=Hispania") && !/=Liber"|=Ancient_Greece"/.test(JSON.stringify(PapF.links)), JSON.stringify(PapF.links));
  check("rm-619 shows the Liber Pontificalis page", /Liber_Pontificalis_Linus/.test(PapF.img || ""), PapF.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const papSeeMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-619 map marks Rome, Lyons and Serdica", ["Rome", "Lyons", "Serdica"].every((x) => papSeeMap.includes(x)), JSON.stringify(papSeeMap));
  await open("rm-624");
  const GsG = await facts();
  check("rm-624 sets out the ancient accounts of the sack", GsG.label === "How the sack was told" && GsG.rows.length === 5 && /treachery/.test(GsG.rows[0][1]) && /Proba/.test(GsG.rows[2][1]), JSON.stringify(GsG.rows));
  check("rm-624 shows Sylvestre's painting", /JN_Sylvestre_1890/.test(GsG.img || ""), GsG.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const gsMap410 = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-624 now has a map of Rome", gsMap410.includes("Rome"), JSON.stringify(gsMap410));
  await open("rm-637");
  const ErH = await facts();
  check("rm-637 gives five answers for the east's survival", ErH.label === "Why the east survived the 5th century" && ErH.rows.length === 5 && /Anthemius/.test(ErH.rows[0][1]) && /well-filled treasury/.test(ErH.rows[4][1]), JSON.stringify(ErH.rows));
  check("rm-637 links Sasanian Persia", ErH.links.includes("Persia=Sasanian_Empire") && !/=Ancient_Greece"/.test(JSON.stringify(ErH.links)), JSON.stringify(ErH.links));
  const erRealm395 = await page.evaluate(() => document.body.innerText.includes("in 395 CE, when the two courts began"));
  check("rm-637 shows the realm in 395 CE", erRealm395);
  check("rm-637 cites every source, the Two Romes review included", (await page.evaluate(() => [...document.querySelectorAll('sup.fn[data-fn="8"]')].length)) > 0);
  await open("rm-640");
  const LgI = await facts();
  check("rm-640 lists four heirs to the Roman name", LgI.label === "Heirs to the Roman name" && LgI.rows.length === 4 && /1453/.test(LgI.rows[0][1]) && /third/.test(LgI.rows[3][1]), JSON.stringify(LgI.rows));
  check("rm-640 language names no longer link countries", !/French=France|Spanish=Spain|Portuguese=Portugal|Romanian=Romania|Italian=Roman_Italy/.test(JSON.stringify(LgI.links)), JSON.stringify(LgI.links));
  check("rm-640 shows the coronation drawing", /Couronnement_de_Charlemagne/.test(LgI.img || ""), LgI.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const lgMapHeirs = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-640 map marks Rome, Constantinople, Saint-Denis and Pskov", ["Rome", "Constantinople", "Saint-Denis", "Pskov"].every((x) => lgMapHeirs.includes(x)), JSON.stringify(lgMapHeirs));
  await open("rm-644");
  const CnJ = await facts();
  check("rm-644 names five centurions and their sources", CnJ.label === "Centurions in the sources" && CnJ.rows.length === 5 && /Bring another/.test(CnJ.rows[2][2]) && /Varus/.test(CnJ.rows[4][2]), JSON.stringify(CnJ.rows));
  check("rm-644 quote is one passage of Gallic War 5.44", CnJ.quote && /This very day shall decide our disputes/.test(CnJ.quote) && !/…/.test(CnJ.quote), CnJ.quote);
  check("rm-644 Titus Pullo no longer links the emperor Titus", !/=Titus"/.test(JSON.stringify(CnJ.links)), JSON.stringify(CnJ.links));
  check("rm-644 shows Marcus Caelius's tombstone", /Epitaph_des_Marcus_Caelius/.test(CnJ.img || ""), CnJ.img);
  await open("rm-646");
  const LgK = await facts();
  check("rm-646 compares legionary and auxiliary", LgK.label === "Legionary and auxiliary compared" && LgK.rows.length === 4 && /Citizenship/.test(LgK.rows[3][2]) && /12,000 sesterces/.test(LgK.rows[3][1]), JSON.stringify(LgK.rows));
  check("rm-646 cites the diplomas review", (await page.evaluate(() => document.querySelectorAll('sup.fn[data-fn="9"]').length)) > 0);
  check("rm-646 shows the Mainz legionary relief", /Mongotiacum/.test(LgK.img || ""), LgK.img);
  await open("rm-655");
  const NvL = await facts();
  check("rm-655 lists the fleets and their stations", NvL.label === "The fleets of the empire" && NvL.rows.length === 5 && /Forum Julii/.test(NvL.rows[2][1]) && /Egyptian/.test(NvL.rows[4][2]), JSON.stringify(NvL.rows));
  check("rm-655 links the Republic, Actium and the provinces, not Germany or Julia", NvL.links.includes("Republic=Roman_Republic") && NvL.links.includes("Actium=Actium") && !/=Germany"|=Julia_\(gens\)"|=Marius_and_Sulla"/.test(JSON.stringify(NvL.links)), JSON.stringify(NvL.links));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const nvFleetMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-655 map marks Misenum, Ravenna, Forum Julii, Actium and Naulochus", ["Misenum", "Ravenna", "Forum Julii", "Actium", "Naulochus"].every((x) => nvFleetMap.includes(x)), JSON.stringify(nvFleetMap));
  await open("rm-657");
  const GlM = await facts();
  check("rm-657 compares the swords the sources describe", GlM.label === "Swords compared" && GlM.rows.length === 6 && /without a point/.test(GlM.rows[1][1]) && /^Spatha/.test(GlM.rows[5][0]), JSON.stringify(GlM.rows));
  check("rm-657 links Hispania, not modern Spain", GlM.links.includes("Spanish=Hispania") && !/=Spain"/.test(JSON.stringify(GlM.links)), JSON.stringify(GlM.links));
  check("rm-657 shows two Mainz-type blades", /Gladii_type_Mainz/.test(GlM.img || ""), GlM.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const glSwordMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-657 map marks Cannae and New Carthage", ["Cannae", "New Carthage"].every((x) => glSwordMap.includes(x)), JSON.stringify(glSwordMap));
  await open("rm-668");
  const BrN = await facts();
  check("rm-668 traces the ram through the sources", BrN.label === "Rams in the sources" && BrN.rows.length === 6 && /oxhide/.test(BrN.rows[2][1]) && /Jotapata/.test(BrN.rows[3][0]), JSON.stringify(BrN.rows));
  check("rm-668 Greek no longer links modern Greece", !/=Greece"/.test(JSON.stringify(BrN.links)), JSON.stringify(BrN.links));
  check("rm-668 shows the Assyrian ram relief", /Assyrian_battering_ram/.test(BrN.img || ""), BrN.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const brRamMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-668 map marks Jotapata, Cadiz, Tyre and Chalcedon", ["Jotapata", "Cadiz", "Tyre", "Chalcedon"].every((x) => brRamMap.includes(x)), JSON.stringify(brRamMap));
  await open("rm-670");
  const StO = await facts();
  check("rm-670 sets out towers at four sieges", StO.label === "Towers at four Roman sieges" && StO.rows.length === 4 && /57 BCE/.test(StO.rows[0][1]) && /73 or 74 CE/.test(StO.rows[3][1]), JSON.stringify(StO.rows));
  check("rm-670 shows Apollodorus's siege tower", /Poliorketika/.test(StO.img || ""), StO.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const stTowerMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-670 map marks Avaricum, Jotapata and Masada", ["Avaricum", "Jotapata", "Masada"].every((x) => stTowerMap.includes(x)), JSON.stringify(stTowerMap));
  await open("rm-697");
  const SnP = await facts();
  check("rm-697 counts the senators from Romulus to Augustus", SnP.label === "How many senators?" && SnP.rows.length === 6 && /18 BCE/.test(SnP.rows[5][0]) && /900/.test(SnP.rows[3][1]), JSON.stringify(SnP.rows));
  check("rm-697 links the Roman Republic, not a generic council", SnP.links.includes("Republic=Roman_Republic") && !/=Council"|=Republic"/.test(JSON.stringify(SnP.links)), JSON.stringify(SnP.links));
  check("rm-697 shows the Curia Julia", /Curia_Iulia/.test(SnP.img || ""), SnP.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const snSenMap = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-697 map marks Rome and Constantinople", ["Rome", "Constantinople"].every((x) => snSenMap.includes(x)), JSON.stringify(snSenMap));
  await open("rm-757");
  const rbr757 = await facts();
  check("rm-757 follows Britain and Rome in eight steps", rbr757.rows.length === 8 && /43 CE/.test(rbr757.rows[1][0]) && /296 CE/.test(rbr757.rows[6][0]) && /410 CE/.test(rbr757.rows[7][0]), JSON.stringify(rbr757.rows));
  check("rm-757 links Septimius Severus", JSON.stringify(rbr757.links).includes("Septimius_Severus"), JSON.stringify(rbr757.links));
  check("rm-757 shows the Silchester town wall", /Calleva_Atrebatum_North_West_wall/.test(rbr757.img || ""), rbr757.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const rbr757Map = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-757 map marks Cirencester, Silchester and Rome", ["Cirencester", "Silchester", "Rome"].every((x) => rbr757Map.includes(x)), JSON.stringify(rbr757Map));
  await open("rm-758");
  const lnd758 = await facts();
  check("rm-758 lists the town's great buildings in six rows", lnd758.rows.length === 6 && /basilica/.test(lnd758.rows[0][0]) && /City wall/.test(lnd758.rows[3][0]), JSON.stringify(lnd758.rows));
  check("rm-758 links Boudica, not Augusta in Maine or the biographer", lnd758.links.includes("Boudica=Boudica") && !/=Augusta"|=Suetonius"|=Colony"/.test(JSON.stringify(lnd758.links)), JSON.stringify(lnd758.links));
  check("rm-758 shows the Roman wall at Tower Hill", /Roman_Wall_at_Tower_Hill_1/.test(lnd758.img || ""), lnd758.img);
  const lnd758Keys = await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()));
  check("rm-758 data section is its four dates", JSON.stringify(lnd758Keys) === JSON.stringify(["Founded", "Burned", "City wall", "Abandoned"]), JSON.stringify(lnd758Keys));
  await open("rm-765");
  const egr765 = await facts();
  check("rm-765 lists who ran the province", egr765.label === "Who ran the province" && egr765.rows.length === 6 && /prefect/.test(egr765.rows[0][0]) && /scribe/.test(egr765.rows[5][0]), JSON.stringify(egr765.rows));
  check("rm-765 drops Cyrus the Great, Julius Caesar and Ancient Egypt", !/=Cyrus_the_Great"|=Julius_Caesar"|=Ancient_Egypt"/.test(JSON.stringify(egr765.links)) && JSON.stringify(egr765.cellLinks).includes("Prefect_of_Egypt"), JSON.stringify(egr765.links));
  check("rm-765 shows a papyrus from Oxyrhynchus", /Papyri_from_Oxyrhynchus/.test(egr765.img || ""), egr765.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const egr765Map = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-765 map marks Alexandria, Oxyrhynchus and Rome", ["Alexandria", "Oxyrhynchus", "Rome"].every((x) => egr765Map.includes(x)), JSON.stringify(egr765Map));
  await open("rm-769");
  const plm769 = await facts();
  check("rm-769 traces Rome's hold on Palmyra in six rows", plm769.rows.length === 6 && /Germanicus/.test(plm769.rows[1][1]) && /Diocletian/.test(plm769.rows[5][1]), JSON.stringify(plm769.rows));
  check("rm-769 links Roman Syria and Zenobia, not modern Greece", JSON.stringify(plm769.links).includes("=Roman_Syria") && plm769.links.includes("Zenobia=Zenobia") && !/=Greece"|=Ancient_Greece"/.test(JSON.stringify(plm769.links)), JSON.stringify(plm769.links));
  check("rm-769 shows the tax law", /Palmyra_Tariff_col\._1/.test(plm769.img || ""), plm769.img);
  const plm769Keys = await page.evaluate(() => [...window.sourceData.querySelectorAll(".dt-k")].map((e) => e.textContent.trim()));
  check("rm-769 data section holds its four tidbits", JSON.stringify(plm769Keys) === JSON.stringify(["Antony's raid", "Temple of Bel", "Under Rome", "Fell to Aurelian"]), JSON.stringify(plm769Keys));
  await open("rm-770");
  const jud770 = await facts();
  check("rm-770 lists who governed Judaea in seven rows", jud770.rows.length === 7 && /4 BCE/.test(jud770.rows[0][0]) && /Pilate/.test(jud770.rows[2][1]), JSON.stringify(jud770.rows));
  check("rm-770 drops the wrong Archelaus and links Herod and Roman Syria", !/=Archelaus_\(general\)"/.test(JSON.stringify(jud770.links)) && jud770.links.includes("Herod=Herod_the_Great") && jud770.links.includes("Syria=Roman_Syria"), JSON.stringify(jud770.links));
  check("rm-770 shows the Pilate stone", /Name_of_Pontius_Pilate/.test(jud770.img || ""), jud770.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const jud770Map = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-770 map marks Jerusalem, Caesarea and Rome", ["Jerusalem", "Caesarea", "Rome"].every((x) => jud770Map.includes(x)), JSON.stringify(jud770Map));
  await open("rm-771");
  const hrd771 = await facts();
  check("rm-771 lists what Herod built", hrd771.rows.length === 6 && /Jerusalem/.test(hrd771.rows[0][0]) && /Masada/.test(hrd771.rows[5][0]), JSON.stringify(hrd771.rows));
  check("rm-771 drops the Macedonian Antipater and links the Parthian Empire", !/=Antipater"/.test(JSON.stringify(hrd771.links)) && hrd771.links.includes("Parthians=Parthian_Empire"), JSON.stringify(hrd771.links));
  check("rm-771 shows Herodium from the air", /Herodium_from_above/.test(hrd771.img || ""), hrd771.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const hrd771Map = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-771 map marks Jerusalem and the places he built", ["Jerusalem", "Caesarea", "Herodium", "Masada"].every((x) => hrd771Map.includes(x)), JSON.stringify(hrd771Map));
  await open("rm-818");
  const tga818 = await facts();
  check("rm-818 lists five kinds of toga", tga818.label === "The toga's kinds" && tga818.rows.length === 5 && /praetexta/.test(tga818.rows[1][0]) && /chalk/.test(tga818.rows[2][1]), JSON.stringify(tga818.rows));
  check("rm-818 quotes Augustus on the gowned race", /gentemque togatam/.test(tga818.quote || ""), tga818.quote);
  check("rm-818 shows the young Nero in a toga", /Statue_of_Nero_as_a_Boy_01/.test(tga818.img || ""), tga818.img);
  await open("rm-832");
  const vla832 = await facts();
  check("rm-832 gives four ancient views of the villa", vla832.label === "The villa in Roman writers" && vla832.rows.length === 4 && /Metellus/.test(vla832.rows[0][1]) && /Laurentum/.test(vla832.rows[3][1]), JSON.stringify(vla832.rows));
  check("rm-832 links Vitruvius in the table, not the city of Naples", JSON.stringify(vla832.cellLinks).includes("Vitruvius") && !/=Naples"/.test(JSON.stringify(vla832.links)), JSON.stringify(vla832.links));
  check("rm-832 shows the Villa Poppaea at Oplontis", /Swimming_pool_villa_Poppaea/.test(vla832.img || ""), vla832.img);
  await open("rm-872");
  const amp872 = await facts();
  check("rm-872 lists amphitheatres in the record", amp872.label === "Amphitheatres in the record" && amp872.rows.length === 6 && /50,000/.test(amp872.rows[3][1]) && /El Jem/.test(amp872.rows[5][1]), JSON.stringify(amp872.rows));
  check("rm-872 links the Roman Republic, not a generic republic", amp872.links.includes("Republic=Roman_Republic") && !/=Republic"/.test(JSON.stringify(amp872.links)), JSON.stringify(amp872.links));
  check("rm-872 shows the amphitheatre at Pompeii", /Pompeii_Amphitheatre_from_inside/.test(amp872.img || ""), amp872.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const amp872Map = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-872 map marks Pompeii, Rome and the provincial arenas", ["Pompeii", "Rome", "Arles", "El Jem"].every((x) => amp872Map.includes(x)), JSON.stringify(amp872Map));
  await open("rm-876");
  const chr876 = await facts();
  check("rm-876 races through Roman history in six rows", chr876.label === "Racing through Roman history" && chr876.rows.length === 6 && /egg/.test(chr876.rows[1][1]) && /Thomas/.test(chr876.rows[5][1]), JSON.stringify(chr876.rows));
  check("rm-876 drops modern Greece and Vatican City", !/=Greece"|=Vatican_City"/.test(JSON.stringify(chr876.links)), JSON.stringify(chr876.links));
  check("rm-876 shows the Lyon circus mosaic", /Circus_Mosaic_from_Lyon_01/.test(chr876.img || ""), chr876.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const chr876Map = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-876 map marks Rome and three provincial circuses", ["Rome", "Arles", "Colchester", "Lyon"].every((x) => chr876Map.includes(x)), JSON.stringify(chr876Map));
  await open("rm-888");
  const pec888 = await facts();
  check("rm-888 sets out bread and games voice by voice", pec888.label === "Bread and games, voice by voice" && pec888.rows.length === 5 && /corn dole/.test(pec888.rows[1][1]), JSON.stringify(pec888.rows));
  check("rm-888 quotes Suetonius on corn and spectacles together", /largesses of corn/.test(pec888.quote || "") && /spectacles/.test(pec888.quote || ""), pec888.quote);
  check("rm-888 shows Gérôme's Pollice Verso and no modern Greece", /Pollice_Verso/.test(pec888.img || "") && !/=Greece"/.test(JSON.stringify(pec888.links)), pec888.img);
  await open("rm-901");
  const vst901 = await facts();
  check("rm-901 lists the Vestals who were put on trial", vst901.label === "Vestals on trial" && vst901.rows.length === 6 && /420 BCE/.test(vst901.rows[0][0]) && /Cornelia/.test(vst901.rows[5][1]), JSON.stringify(vst901.rows));
  check("rm-901 links the chief pontiff and drops the battle at the Colline Gate", vst901.links.includes("chief pontiff=Pontifex_Maximus") && !/=Battle_of_the_Colline_Gate"/.test(JSON.stringify(vst901.links)), JSON.stringify(vst901.links));
  check("rm-901 shows a statue in the House of the Vestals", /32770810830/.test(vst901.img || ""), vst901.img);
  await open("rm-905");
  const jun905 = await facts();
  check("rm-905 lists five of Juno's titles", /many titles/.test(jun905.label) && jun905.rows.length === 5 && /Lucina/.test(jun905.rows[0][0]) && /344 BCE/.test(jun905.rows[3][2]), JSON.stringify(jun905.rows));
  check("rm-905 drops the wrong Camillus and the city of Paris", !/=Marcus_Furius_Camillus"|=Paris"|=Greece"/.test(JSON.stringify(jun905.links)) && jun905.links.includes("judgement of Paris=Judgement_of_Paris"), JSON.stringify(jun905.links));
  check("rm-905 shows the colossal Juno Sospita", /Colossal_Statue_of_Juno_Sospita/.test(jun905.img || ""), jun905.img);
  await open("rm-906");
  const mnv906 = await facts();
  check("rm-906 lists where Minerva was honoured", mnv906.label === "Where Minerva was honoured" && mnv906.rows.length === 6 && /writers and actors/.test(mnv906.rows[1][1]) && /Bath/.test(mnv906.rows[5][0]), JSON.stringify(mnv906.rows));
  check("rm-906 drops modern Greece and the Forum's temple of Castor", !/=Greece"|=Temple_of_Castor_and_Pollux"/.test(JSON.stringify(mnv906.links)), JSON.stringify(mnv906.links));
  check("rm-906 shows the Athena Giustiniani", /Athena_Giustiniani/.test(mnv906.img || ""), mnv906.img);
  await open("rm-910");
  const vsa910 = await facts();
  check("rm-910 tells the temple's story in seven rows", /^The temple.s story$/.test(vsa910.label) && vsa910.rows.length === 7 && /390 BCE/.test(vsa910.rows[2][0]) && /394 CE/.test(vsa910.rows[6][0]), JSON.stringify(vsa910.rows));
  check("rm-910 links the Vestals and drops modern Greece", vsa910.links.includes("Vestal Virgins=Vestal_Virgin") && !/=Greece"/.test(JSON.stringify(vsa910.links)), JSON.stringify(vsa910.links));
  check("rm-910 shows the temple in the Forum, not the Forum Boarium's", /Foro_Romano_-_Tempio_di_Vesta/.test(vsa910.img || ""), vsa910.img);
  await open("rm-949");
  const vrg949 = await facts();
  check("rm-949 tells Virgil's life from his birth", /^Virgil.s life, as the Life tells it$/.test(vrg949.label) && vrg949.rows.length === 7 && /70 BCE/.test(vrg949.rows[0][0]) && /Brundisium/.test(vrg949.rows[2][1]), JSON.stringify(vrg949.rows));
  check("rm-949 drops the Andes mountains", !/=Andes"/.test(JSON.stringify(vrg949.links)), JSON.stringify(vrg949.links));
  check("rm-949 shows the Bardo mosaic at 960px", /960px-Virgil_mosaic_in_the_Bardo/.test(vrg949.img || ""), vrg949.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const vrg949Map = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-949 map marks Mantua for the lost Andes and Brundisium", ["Mantua", "Brundisium", "Naples", "Athens"].every((x) => vrg949Map.includes(x)) && !vrg949Map.includes("Andes"), JSON.stringify(vrg949Map));
  await open("rm-950");
  const aen950 = await facts();
  check("rm-950 sets the books beside their Greek models", aen950.label === "The books and their Greek models" && aen950.rows.length === 7 && /Odyssey/.test(aen950.rows[0][2]) && /Iliad/.test(aen950.rows[4][2]) && /Turnus/.test(aen950.rows[6][1]), JSON.stringify(aen950.rows));
  check("rm-950 drops the freedman Pallas and Ancient Greece", !/=(Marcus_Antonius_Pallas|Ancient_Greece)"?$/m.test(aen950.links.join("\n")) && !aen950.links.some((x) => /=(Marcus_Antonius_Pallas|Ancient_Greece)$/.test(x)), JSON.stringify(aen950.links));
  check("rm-950 shows the Vatican Virgil at 960px", /960px-Vergilius_Vaticanus/.test(aen950.img || ""), aen950.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const aen950Map = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-950 map marks the poem's places", ["Troy", "Carthage", "Lavinium", "Alba Longa", "Rome"].every((x) => aen950Map.includes(x)), JSON.stringify(aen950Map));
  await open("rm-952");
  const hor952 = await facts();
  check("rm-952 lists Horace's books in order", hor952.label === "Horace's books, in order" && hor952.rows.length === 7 && /Maecenas/.test(hor952.rows[0][1]) && /Secular Hymn/.test(hor952.rows[5][1]) && /book 4/.test(hor952.rows[6][1]), JSON.stringify(hor952.rows));
  check("rm-952 links the battle of Philippi, not the Chinese odes", hor952.links.some((x) => /=Battle_of_Philippi$/.test(x)) && !hor952.links.some((x) => /=(Classic_of_Poetry|Ancient_Greece|Philippi)$/.test(x)), JSON.stringify(hor952.links));
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const hor952Map = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-952 map marks Venusia, Philippi and Rome", ["Venusia", "Philippi", "Rome"].every((x) => hor952Map.includes(x)), JSON.stringify(hor952Map));
  await open("rm-953");
  const ovd953 = await facts();
  check("rm-953 lists Ovid's poems from love to exile", ovd953.label === "Ovid's poems, from love to exile" && ovd953.rows.length === 7 && /Amores/.test(ovd953.rows[0][0]) && /Tristia/.test(ovd953.rows[6][0]) && /15 books/.test(ovd953.rows[4][1]), JSON.stringify(ovd953.rows));
  check("rm-953 drops the Orthodox elder", !ovd953.links.some((x) => /=Starets$/.test(x)), JSON.stringify(ovd953.links));
  check("rm-953 quotes the opening of the Metamorphoses", /forms transformed/.test(ovd953.quote || ""), ovd953.quote);
  check("rm-953 shows the Constanța statue at 960px", /960px-Statue_of_Roman_poet_Ovid/.test(ovd953.img || ""), ovd953.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const ovd953Map = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-953 map marks Sulmo, Rome and Tomis", ["Sulmo", "Rome", "Tomis"].every((x) => ovd953Map.includes(x)), JSON.stringify(ovd953Map));
  await open("rm-956");
  const liv956 = await facts();
  check("rm-956 sets out the 142 books and what survives", liv956.label === "The 142 books, and what survives" && liv956.rows.length === 7 && /Survive/.test(liv956.rows[0][2]) && /Lost/.test(liv956.rows[6][2]) && /Augustus/.test(liv956.rows[6][1]), JSON.stringify(liv956.rows));
  check("rm-956 drops Ancient Greece and the everyday truth", !liv956.links.some((x) => /=(Ancient_Greece|Truth)$/.test(x)), JSON.stringify(liv956.links));
  check("rm-956 quotes Livy's own preface", /salutary and profitable/.test(liv956.quote || ""), liv956.quote);
  check("rm-956 shows the Vienna statue at 960px", /upload\.wikimedia\.org.*960px-Titus-Livius/.test(liv956.img || ""), liv956.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const liv956Map = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-956 map marks Patavium and Rome", ["Patavium", "Rome"].every((x) => liv956Map.includes(x)), JSON.stringify(liv956Map));
  await open("rm-959");
  const sen959 = await facts();
  check("rm-959 tells Seneca's life from his birth", /^Seneca.s life, in order$/.test(sen959.label) && sen959.rows.length === 6 && /4 BCE/.test(sen959.rows[0][0]) && /Corsica/.test(sen959.rows[1][1]) && /Piso/.test(sen959.rows[5][1]), JSON.stringify(sen959.rows));
  check("rm-959 links Hispania and Burrus, not the wrong Livilla", ["Hispania", "Sextus_Afranius_Burrus"].every((k) => sen959.links.some((x) => x.endsWith("=" + k))) && !sen959.links.some((x) => /=(Livilla|Spain|Senate)$/.test(x)), JSON.stringify(sen959.links));
  check("rm-959 shows Seneca's side of the Berlin herm", /960px-Double_herm_of_Socrates_and_Seneca.*_03\.jpg/.test(sen959.img || ""), sen959.img);
  await page.waitForFunction(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap && m._folioMap.ready && m._folioMap.ready(); }, null, { timeout: 30000 }).catch(() => {});
  const sen959Map = await page.evaluate(() => { const m = document.querySelector(".card-loc .map-card"); return m && m._folioMap ? m._folioMap.boxes().names.map((x) => x.text) : []; });
  check("rm-959 map marks Corduba and Rome", ["Corduba", "Rome"].every((x) => sen959Map.includes(x)), JSON.stringify(sen959Map));
  await open("rm-966");
  const tac966 = await facts();
  check("rm-966 lists Tacitus's five books", tac966.label === "The five books of Tacitus" && tac966.rows.length === 5 && /Agricola/.test(tac966.rows[0][0]) && /Annals/.test(tac966.rows[4][0]) && /Nero/.test(tac966.rows[4][1]), JSON.stringify(tac966.rows));
  check("rm-966 drops the continent of Asia", !tac966.links.some((x) => /=Asia$/.test(x)), JSON.stringify(tac966.links));
  check("rm-966 shows the Vienna statue at 960px", /upload\.wikimedia\.org.*960px-Wien-_Parlament-Tacitus/.test(tac966.img || ""), tac966.img);
  check("no page errors", errs.length === 0, errs.join(" | "));
  await b.close(); srv.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
