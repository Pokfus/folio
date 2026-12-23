# Follow-up on cards 1–600 in six history collections

23 December 2026. This pass covers the ten changes to card presentation and audit rules. The previous
batch reports record the original research. This pass checked structured fields and changed selected
content. It did not re-open every source for every background.

| Collection | Questions changed | Data sections changed | Pictures added | Pictures replaced | No picture yet |
|---|---:|---:|---:|---:|---:|
| World History | 14 | 73 | 4 | 10 | 0 |
| Ancient Greece | 19 | 40 | 20 | 3 | 62 |
| Ancient Rome | 16 | 87 | 19 | 5 | 43 |
| China | 70 | 115 | 150 | 3 | 82 |
| Ancient Egypt | 18 | 28 | 150 | 0 | 90 |
| United States | 31 | 99 | 1 | 0 | 6 |
| **Total** | **168** | **442** | **344** | **21** | **283** |

## Tables and sources

Of the 3,600 cards, 1,101 have authored tables and 2,499 use comparisons that read the current data on
linked cards. The comparison links lead to the cards with the supporting references. Every listed source
in these six batches had at least one reference, including those in tables, dates or other sections.
Across the rest of the site 335 cards lost 398 uncited entries. The reference check verifies numbering.
It cannot establish that a cited work supports the claim.

## Chronology decisions

- Use the same chronology for the Old Kingdom and the Middle Kingdom across World History and Ancient
  Egypt. See the revised pins in the collection chronologies. For the Rosetta decree, Bevan gives
  27 March 196 BCE on the Egyptian calendar conversion used here.
- The year is lost on the Parian Marble. Give the range 540–520 BCE on the Greek theatre card and
  identify 534 BCE as an estimate. See the Rotstein citation on both cards.
- Ptolemy I took Egypt as satrap in 323 BCE. Bevan, chapter II, distinguishes the literary tradition
  following the defeat in 306 BCE from the Egyptian regnal count beginning in 305 BCE. Shared rule
  from 285 BCE did not mark his death. Both timelines use the Egyptian count and the later of
  the two possible death years. Both data sections give 283 or 282 BCE.
- The earliest pottery dates the start of the Jōmon period in both collections. See Cooke et al.
  on both cards. Late and Final Jōmon remain separate phases.
- Keep genuinely different scopes explicit. Alexander ruled Macedon before he took Egypt. The
  Macartney embassy left Britain in 1792, while its visit to the Chinese court was in 1793.
  A regional Neolithic period covers a shorter span than the worldwide survey.
- Dates that differ by calendar, place or the event chosen to mark an era need a source check.
  Run `node .claude/test-card-standards.js --timelines` to see these leads.
  A common year alone cannot establish that service ended with death.

## Image review still open

The following cards lacked a verified, distinct, freely licensed illustration after review. Some
search results depicted a homonym, a different period or a different place. For example, the plan
found for the tomb of Ibi at Deir el-Gebrawi depicts a different tomb from TT36. Retry with
`node .claude/review-card-images.js eg-001:eg-600` for the relevant range, inspect candidates and
install reviewed entries with `add-images.js`. The command skips cards since illustrated.

### gr (62)

- `gr-169` warrior burial
- `gr-175` polites
- `gr-176` phyle
- `gr-177` phratry
- `gr-178` genos
- `gr-205` oikist
- `gr-207` Battus
- `gr-227` weight standard
- `gr-242` krypteia
- `gr-245` Spartan dual kingship
- `gr-247` gerousia
- `gr-249` apella
- `gr-250` agoge
- `gr-251` syssitia
- `gr-252` kleros
- `gr-256` mora
- `gr-257` hippeis
- `gr-258` iron money
- `gr-259` Hyacinthia
- `gr-267` Cleomenes I
- `gr-268` Demaratus
- `gr-269` Thornax
- `gr-270` Socles
- `gr-281` Eupatridae
- `gr-285` Hektemoroi
- `gr-288` Solon's property classes
- `gr-289` Pentakosiomedimnoi
- `gr-290` Zeugitai
- `gr-292` Council of Four Hundred
- `gr-296` Athenian party strife after Solon
- `gr-300` Hippias
- `gr-304` Alcmaeonids
- `gr-305` Fall of the Peisistratids
- `gr-306` Spartan intervention at Athens
- `gr-307` Isagoras
- `gr-308` Cleisthenes of Athens
- `gr-313` isonomia
- `gr-315` naukrary
- `gr-352` iambus
- `gr-357` Mimnermus
- `gr-364` skolion
- `gr-383` Persian conquest of Lydia
- `gr-393` Histiaeus
- `gr-431` Eurybiades
- `gr-491` trierarchy
- `gr-493` nautikos ochlos
- `gr-535` Cleon
- `gr-549` Argive alliance
- `gr-557` Gylippus
- `gr-561` Decelean War
- `gr-562` epiteichismos
- `gr-566` Lichas
- `gr-567` Colonus
- `gr-569` Five Thousand
- `gr-570` Athenian fleet at Samos
- `gr-573` decree of Demophantus
- `gr-575` trial of the generals
- `gr-578` siege of Athens
- `gr-579` surrender of Athens
- `gr-581` Thirty Tyrants
- `gr-582` Critias
- `gr-585` amnesty of 403

### rm (43)

- `rm-025` Etruscan league
- `rm-104` sacrosanctity
- `rm-105` concilium plebis
- `rm-111` decemvirate
- `rm-135` Lex Hortensia
- `rm-144` praefectura
- `rm-171` socii
- `rm-172` formula togatorum
- `rm-177` evocatio
- `rm-183` Carthaginian constitution
- `rm-267` Roman provincial system
- `rm-268` publicani
- `rm-272` philhellenism
- `rm-275` sumptuary law
- `rm-277` latifundium
- `rm-278` decline of the Italian smallholder
- `rm-279` slavery in Italian agriculture
- `rm-286` lex frumentaria
- `rm-288` extortion court
- `rm-291` optimates and populares
- `rm-296` capite censi
- `rm-306` Italian demand for citizenship
- `rm-307` lex Julia
- `rm-308` enfranchisement of Italy
- `rm-315` Marian terror
- `rm-322` revolt of Lepidus
- `rm-329` consulship of 70 BCE
- `rm-330` restoration of the tribunate
- `rm-341` debate on the conspirators
- `rm-345` Caesar's first consulship
- `rm-357` Titus Annius Milo
- `rm-358` sole consulship
- `rm-375` triumviral proscription
- `rm-406` ludi saeculares
- `rm-420` Percennius
- `rm-422` Gnaeus Calpurnius Piso
- `rm-424` Macro
- `rm-434` Pallas
- `rm-468` adlectio
- `rm-482` delator
- `rm-489` Stephanus
- `rm-571` capitatio-iugatio
- `rm-591` colonate

### cnh (82)

- `cnh-067` Basic Annals of Yin
- `cnh-070` Shang bronze inscriptions
- `cnh-125` zongfa
- `cnh-128` Zhou reckoning of the year
- `cnh-134` Gonghe regency
- `cnh-206` Meng Tian
- `cnh-211` Shaqiu plot
- `cnh-212` fall of the Qin
- `cnh-219` Han founding settlement
- `cnh-235` Discourses on Salt and Iron
- `cnh-247` acting emperor
- `cnh-264` Filial and Incorrupt
- `cnh-266` Partisan Prohibitions
- `cnh-287` tuntian
- `cnh-288` nine-rank system
- `cnh-290` Records of the Three Kingdoms
- `cnh-296` zhantian
- `cnh-298` menfa
- `cnh-299` qingtan
- `cnh-301` Disaster of Yongjia
- `cnh-328` Hou Jing rebellion
- `cnh-332` equal-field system
- `cnh-340` fubing
- `cnh-341` Shen Yue
- `cnh-346` Kaihuang Code
- `cnh-348` jinshi
- `cnh-352` Sui long walls
- `cnh-358` Xuanwu Gate Incident
- `cnh-359` Zhenguan era
- `cnh-360` Tang Code
- `cnh-361` koufentian
- `cnh-362` zuyongdiao
- `cnh-363` Zhengshitang
- `cnh-364` mingjing
- `cnh-365` Battle of Yinshan
- `cnh-366` Anxi Protectorate
- `cnh-368` West Market
- `cnh-379` Three Fanzhen of Hebei
- `cnh-381` two-tax system
- `cnh-382` Yang Yan
- `cnh-383` Liu Yan
- `cnh-390` regulated verse
- `cnh-414` Bureau of Military Affairs
- `cnh-416` Battle of Gaoliang River
- `cnh-417` Chanyuan Treaty
- `cnh-419` Alliance Conducted at Sea
- `cnh-420` Emperor Tianzuo of Liao
- `cnh-426` Qingli Reforms
- `cnh-427` palace examination
- `cnh-435` Dongjing Meng Hua Lu
- `cnh-436` jiaozi
- `cnh-440` Kaibao Canon
- `cnh-446` Jingkang incident
- `cnh-452` Treaty of Shaoxing
- `cnh-458` Mengliang lu
- `cnh-461` Battle of Tangdao
- `cnh-463` Battle of Xiangyang
- `cnh-467` Li Yuanhao
- `cnh-469` Tangut Tripitaka
- `cnh-470` Battle of Haoshuichuan
- `cnh-476` Battle of Hubudagang
- `cnh-477` Da Qi
- `cnh-478` Meng'an mouke
- `cnh-482` Siege of Caizhou
- `cnh-486` Bayan of the Baarin
- `cnh-488` Four-class system
- `cnh-489` Xingsheng
- `cnh-490` Semu
- `cnh-502` Northern Yuan
- `cnh-505` lijia system
- `cnh-506` Hu Weiyong case
- `cnh-508` Grand Secretariat
- `cnh-521` haijin
- `cnh-522` Single whip law
- `cnh-524` Huizhou merchants
- `cnh-529` Sanyan
- `cnh-531` Donglin movement
- `cnh-532` Wei Zhongxian
- `cnh-544` Battle of Penghu
- `cnh-553` literary inquisition
- `cnh-558` White Lotus Rebellion
- `cnh-595` Shanghai massacre

### eg (90)

- `eg-016` African cattle pastoralism
- `eg-020` Kom K and Kom W
- `eg-024` Levantine corridor
- `eg-025` state formation
- `eg-032` contracted burial
- `eg-039` Cemetery U
- `eg-041` Maadi
- `eg-047` year label
- `eg-064` retainer sacrifice
- `eg-082` Palermo Stone
- `eg-084` epagomenal days
- `eg-113` Heit el-Ghurab
- `eg-115` Diary of Merer
- `eg-117` Khentkaus I
- `eg-135` Overseer of Upper Egypt
- `eg-139` 4.2-kiloyear event
- `eg-142` 7th Dynasty of Egypt
- `eg-153` Societal collapse
- `eg-162` Teaching for King Merykara
- `eg-163` Eloquent Peasant
- `eg-202` Tale of the Shipwrecked Sailor
- `eg-203` Middle Egyptian
- `eg-216` Mysteries of Osiris
- `eg-219` Papyrus Brooklyn 35.1446
- `eg-227` Against Apion
- `eg-230` Salitis
- `eg-235` 16th Dynasty of Egypt
- `eg-237` Quarrel of Apophis and Seqenenre
- `eg-247` Tjaru
- `eg-249` Sharuhen
- `eg-256` Autobiography of Ahmose Pen-Nekhebet
- `eg-267` Annals of Thutmose III
- `eg-269` Djehuty
- `eg-287` Amenemhab
- `eg-304` North Riverside Palace
- `eg-313` Henotheism
- `eg-316` South Tombs Cemetery
- `eg-330` Zannanza
- `eg-332` Edict of Horemheb
- `eg-334` Inscription of Mes
- `eg-335` Osarseph
- `eg-359` Battle of Perire
- `eg-367` Libu
- `eg-373` Abbott Papyrus
- `eg-379` Papyrus Anastasi I
- `eg-381` Papyrus Harris 500
- `eg-382` Late Ramesside Letters
- `eg-383` Deir el-Medina absence register
- `eg-386` Nauri Decree
- `eg-396` Sacred lake
- `eg-418` Autobiography of Ineni
- `eg-424` Naunakhte
- `eg-425` Papyrus Salt 124
- `eg-432` Pentawere
- `eg-434` Beautiful Festival of the Valley
- `eg-439` Thebaid
- `eg-445` El Hiba
- `eg-451` Meshwesh
- `eg-481` Amara West
- `eg-484` Napata
- `eg-499` Battle of Eltekeh
- `eg-504` Amanirenas
- `eg-513` Rhodopis
- `eg-516` circumnavigation of Africa
- `eg-517` fall of Assyria
- `eg-524` Tomb of Ibi
- `eg-525` donation stela
- `eg-526` Petition of Peteese
- `eg-536` ancient Egyptian law
- `eg-539` Inaros II
- `eg-541` Rhampsinit
- `eg-543` Mibtahiah
- `eg-552` Mentor of Rhodes
- `eg-555` Instruction of Ankhsheshonq
- `eg-557` Khabash
- `eg-559` Sonchis of Sais
- `eg-560` Mazaces
- `eg-572` Library of Alexandria
- `eg-573` Lighthouse of Alexandria
- `eg-574` Agathocles of Egypt
- `eg-577` Papyrus Revenue Laws
- `eg-579` Crocodilopolis
- `eg-580` Zenon Archive
- `eg-581` cleruchy
- `eg-588` Great Theban Revolt
- `eg-589` Horwennefer
- `eg-591` Raphia Decree
- `eg-597` House of Life
- `eg-598` Manetho
- `eg-599` Temple of Onias

### us (6)

- `us-219` Thomas Preston
- `us-309` Tenth Amendment
- `us-310` Ninth Amendment
- `us-483` State of Missouri v. Celia, a Slave
- `us-487` ring shout
- `us-520` quilt code
