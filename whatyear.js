/* WHAT YEAR? — the daily game's own pool of dated historical events.
   `window.WHATYEAR = [{ y: <year, negative for BCE>, d: "<MM-DD>", s: ["<state>", …], e: "<one sentence>" }]`, the sibling of
   `truefalse.js` and `quotes.js`: a minigame with a pool of its own rather than one drawn from the cards.

   WHY IT IS NOT BUILT ON THE CARDS (Aug 2026, on request). It was, and the card corpus is the wrong shape
   for it twice over. A card names a TERM and this game wants an EVENT — Timeline already had to call the
   cards "events" in its own prose and be slightly wrong about it. And the game needs FIVE things sharing
   one exact year, which is a demand almost no corpus of terms meets: of 409 cards only 19 years carried
   five, and once the minigames were narrowed to well-known terms only ONE did, so the game would have
   asked about c. 700 BCE every day for ever. An event pool is the natural material, and it is cheap:
   fifteen years of five to eight events each is a few kilobytes.

   THE RULES FOR AN ENTRY, all of which the game or the house style forces:

   · ONE SENTENCE, plain text, and NO MARKUP. The clue list renders through `esc()`, so an `<i>` around a
     book title prints as the characters. Write the title bare: `Common Sense`, not `<i>Common Sense</i>`.
     This is the one place on the site where a title is not italicised, and it is a rendering fact rather
     than a change of mind about the house style.
   · IT MAY NOT NAME ITS OWN YEAR, or any year — the year is the answer. It may not name a nearby one
     either: "weeks after the peace signed the previous December" is fine, "signed in December 1814" is
     the puzzle solved for the reader.
   · THE EVENT IS DATED TO THE YEAR AND THE DATING IS NOT IN DISPUTE. A guessing game cannot be built on a
     contested date, so nothing here rests on one; where an event is conventionally dated, say the thing
     that happened rather than the anniversary it acquired.
   · IT IS RECOGNISABLE. The game shows five clues and asks for a year with three guesses, so a reader who
     recognises none of the five has no way in. This is the same reasoning behind `card.difficulty` and the
     minigames' pool filter: a round dealt cold has to be answerable cold.
   · `d` IS A SORT KEY AND IS NEVER SHOWN. All five clues in a puzzle share one year, so the only order
     they can be listed in is the order they HAPPENED — and that needs a month and a day, which this pool
     did not record until Aug 2026 (on request: "the historical events should be listed in chronological
     order (where possible)"). It is `"MM-DD"`, or `"MM"` where only the month is settled, and it sorts
     the day's five in `dailyWhatYear`. It does not break the no-year rule above: nothing renders it.
     **OMIT IT RATHER THAN GUESS.** Seven of the 98 entries carry none — the sack of Zhongdu (May or
     June, depending on the source), four of 1517's Ottoman entries, the finding of the Dead Sea Scrolls
     (winter 1946–47) and 1960's seventeen independences, which is a whole year rather than a day — and
     they sort after everything datable. A made-up day would read exactly like a researched one, which is
     the fault the "never invent a date" rule exists to prevent; an entry at the end of the list is
     merely unordered, which costs the reader nothing.
   · A YEAR NEEDS AT LEAST `WY_EVENTS` (5) ENTRIES or the game skips it — silently, since it simply never
     appears in the ring. Adding a sixth or seventh to a year that already has five is not waste: the game
     draws five at random, so the extras are what stop a repeated year being a repeated puzzle.
   · `s` LISTS EVERY STATE THE SENTENCE NAMES OR PLAINLY INVOLVES, and a round never shows one state twice
     (Dec 2026, on request: "every state should be mentioned at most once per question, so that every one
     of the five events of that year covers a different place and event"). The draw picks five entries
     whose `s` lists share no name (`wyDisjoint`), so Hastings (England, Normandy) and Edward's death
     (England) are never dealt together. An entry about no state at all — a comet — carries `s: []` and
     fits beside anything. Spell a state the same way every time within a year; the names are only ever
     compared with each other. A YEAR MUST HOLD AT LEAST ONE SUCH SET OF FIVE, and `test-difficulty.js`
     checks it; a year that cannot is not dealt.
   · A SENTENCE MAY RUN LONGER THAN A HEADLINE — up to about thirty words — so a clue can say where and
     who as well as what (same request), but it is still one sentence.

   THIRTY-SEVEN YEARS since Dec 2026 (fifteen before), each with at least five events from five different
   states. Every one was checked against a reference source when it was written; the house rule against
   inventing dates binds here exactly as it binds a card. The years run from the 11th century to the
   20th, and each year's five reach past whichever country the year is famous in.

   NOT TRANSLATED, like every content file written since the `MULTILANG` gate went up. When translations
   resume this pool belongs in `i18n/games-<lang>.js` beside the other two, keyed by its English sentence
   — NOT inline here, which is the mistake `quotes.js` made once and paid 27 KB → 312 KB for.
   A lazy bundle since Nov 2026 (docs/eager-path.md). */
window.WHATYEAR = [
  /* ---------- 1066 ---------- */
  { y: 1066, d: "01-05", s: ["England"], e: "Edward the Confessor died childless at Westminster and the English council, the Witan, chose Harold Godwinson to succeed him as king." },
  { y: 1066, d: "09-25", s: ["England", "Norway"], e: "Harold Godwinson destroyed a Norwegian invasion at Stamford Bridge, killing King Harald Hardrada." },
  { y: 1066, d: "10-14", s: ["England", "Normandy"], e: "William of Normandy defeated and killed King Harold at the Battle of Hastings, opening the Norman conquest of England." },
  { y: 1066, d: "04", s: [], e: "A bright comet, later identified as Halley's, crossed the skies of Europe and Asia for weeks and was taken almost everywhere as an omen." },
  { y: 1066, d: "08", s: ["Normandy"], e: "Duke William of Normandy gathered an invasion fleet at the mouth of the Dives and waited for weeks for a wind to carry it across the Channel." },
  { y: 1066, d: "06-07", s: ["Obotrites"], e: "A pagan uprising among the Slavic Obotrites on the Baltic killed their Christian prince Gottschalk and drove out the missionaries he had brought in." },
  { y: 1066, d: "12-30", s: ["Granada"], e: "A mob in the Muslim taifa kingdom of Granada killed the Jewish vizier Joseph ibn Naghrela and massacred much of the city's Jewish community." },

  /* ---------- 1215 ---------- */
  { y: 1215, d: "06-15", s: ["England"], e: "King John sealed Magna Carta at Runnymede on the Thames under pressure from his rebel barons." },
  { y: 1215, d: "08-24", s: ["Papacy", "England"], e: "Pope Innocent III annulled Magna Carta within weeks, calling it a charter extorted from the English king by force." },
  { y: 1215, d: "11-11", s: ["Papacy"], e: "The Fourth Lateran Council met in Rome, defined the doctrine of transubstantiation and called Christendom to a new crusade." },
  { y: 1215, s: ["Mongol Empire", "Jin dynasty"], e: "Mongol armies under Genghis Khan sacked Zhongdu, the Jin capital that stood where Beijing stands now." },
  { y: 1215, d: "07-25", s: ["Holy Roman Empire"], e: "The young Frederick II of Hohenstaufen was crowned king of the Romans at Aachen and took the cross there." },
  { y: 1215, s: ["County of Toulouse"], e: "Dominic of Caleruega gathered his first community of preachers at Toulouse, the beginning of the Dominican order." },

  /* ---------- 1453 ---------- */
  { y: 1453, d: "05-29", s: ["Ottoman Empire", "Byzantine Empire"], e: "Ottoman forces under Mehmed II took Constantinople after a siege of seven weeks and the Byzantine Empire came to an end." },
  { y: 1453, d: "05-29", s: ["Byzantine Empire"], e: "Constantine XI, the last Byzantine emperor, was killed in the fighting on the walls of his capital." },
  { y: 1453, d: "07-17", s: ["France", "England"], e: "French artillery destroyed an English army at Castillon, effectively ending the Hundred Years' War." },
  { y: 1453, d: "07-09", s: ["Mainz"], e: "Scribes in Mainz finished the Giant Bible by hand, in the city where Gutenberg was building his press." },
  { y: 1453, d: "10-28", s: ["Bohemia"], e: "Ladislaus the Posthumous was crowned king of Bohemia in Prague, ending an interregnum of fourteen years." },
  { y: 1453, d: "01-06", s: ["Austria"], e: "Emperor Frederick III confirmed the forged Privilegium Maius, raising the Habsburg dukes of Austria to the rank of archdukes." },
  { y: 1453, d: "11", s: ["Joseon"], e: "In Korea, Prince Suyang seized power in the Gyeyu coup and had the chief state councillor Kim Jong-seo killed." },

  /* ---------- 1492 ---------- */
  { y: 1492, d: "01-02", s: ["Spain", "Emirate of Granada"], e: "Granada surrendered to Ferdinand and Isabella, ending almost eight centuries of Muslim rule in Iberia." },
  { y: 1492, d: "03-31", s: ["Spain"], e: "The Alhambra Decree ordered the Jews of Spain to convert to Christianity or leave the country within four months." },
  { y: 1492, d: "10-12", s: ["Spain"], e: "Christopher Columbus, sailing for the Spanish crowns, made landfall on a Bahamian island whose people called it Guanahani." },
  { y: 1492, d: "04-08", s: ["Florence"], e: "Lorenzo de' Medici, called the Magnificent, died at his villa at Careggi, ending an ascendancy over Florence of more than two decades." },
  { y: 1492, d: "08-11", s: ["Papacy"], e: "The Valencian cardinal Rodrigo Borgia was elected pope in Rome and took the name Alexander VI." },
  { y: 1492, d: "06-07", s: ["Poland"], e: "Casimir IV, king of Poland and grand duke of Lithuania for more than four decades, died at Grodno." },
  { y: 1492, s: ["Muscovy"], e: "Ivan III of Muscovy founded the fortress of Ivangorod on the Narva, facing the castle of the Livonian Order across the river." },
  { y: 1492, s: ["Nuremberg"], e: "Martin Behaim finished in Nuremberg the oldest surviving terrestrial globe, a world with no Americas on it." },

  /* ---------- 1517 ---------- */
  { y: 1517, d: "10-31", s: ["Saxony"], e: "Martin Luther set out ninety-five theses against the sale of indulgences at Wittenberg, in electoral Saxony." },
  { y: 1517, s: ["Ottoman Empire", "Mamluk Sultanate"], e: "Ottoman armies under Selim I entered Cairo and brought down the Mamluk Sultanate that had ruled Egypt for more than two centuries." },
  { y: 1517, s: ["Ottoman Empire"], e: "The last Abbasid caliph in Cairo was deported with his family to Constantinople." },
  { y: 1517, s: ["England"], e: "A third outbreak of the sweating sickness swept England and emptied the colleges of Oxford and Cambridge." },
  { y: 1517, s: ["Portugal", "Ming dynasty"], e: "A Portuguese fleet under Fernão Peres de Andrade reached Canton, carrying Tomé Pires as the first European envoy to Ming China." },
  { y: 1517, d: "03-16", s: ["Papacy"], e: "The Fifth Lateran Council closed in Rome, having met for five years without reforming the abuses it had been called to address." },
  { y: 1517, d: "09", s: ["Spain"], e: "The young Charles of Habsburg landed on the coast of Asturias to take up the crowns of Castile and Aragon." },

  /* ---------- 1776 ---------- */
  { y: 1776, d: "07-04", s: ["United States"], e: "The Continental Congress adopted the Declaration of Independence in Philadelphia." },
  { y: 1776, d: "01-10", s: ["United States", "Britain"], e: "Thomas Paine published Common Sense, arguing for a clean break between the American colonies and Britain." },
  { y: 1776, d: "03-09", s: ["Britain"], e: "Adam Smith published An Inquiry into the Nature and Causes of the Wealth of Nations in London." },
  { y: 1776, d: "12-25", s: ["United States", "Hesse-Kassel"], e: "George Washington crossed the Delaware at night and captured the Hessian garrison at Trenton." },
  { y: 1776, d: "09-17", s: ["Spain"], e: "Spanish soldiers and Franciscan friars founded the presidio and mission that grew into San Francisco." },
  { y: 1776, d: "03-28", s: ["Russia"], e: "Catherine the Great licensed Prince Pyotr Urusov to stage plays and operas in Moscow, the founding of the Bolshoi Theatre." },
  { y: 1776, d: "05-12", s: ["France"], e: "Louis XVI dismissed his reforming finance minister Turgot, whose plans to free the grain trade and abolish forced labour had made him enemies at court." },

  /* ---------- 1789 ---------- */
  { y: 1789, d: "07-14", s: ["France"], e: "A Paris crowd stormed the Bastille, the royal fortress-prison in the east of the city, and killed its governor." },
  { y: 1789, d: "06-20", s: ["France"], e: "Deputies of the Third Estate swore the Tennis Court Oath not to disperse until France had a constitution." },
  { y: 1789, d: "08-26", s: ["France"], e: "The National Constituent Assembly proclaimed the Declaration of the Rights of Man and of the Citizen." },
  { y: 1789, d: "04-30", s: ["United States"], e: "George Washington was sworn in as the first president of the United States at Federal Hall in New York." },
  { y: 1789, d: "04-28", s: ["Britain"], e: "Fletcher Christian seized the British ship Bounty in the Pacific and set Captain Bligh adrift in an open boat." },
  { y: 1789, d: "04-07", s: ["Ottoman Empire"], e: "Selim III became Ottoman sultan in the middle of a war with Russia and Austria and set out to remake his army on European lines." },
  { y: 1789, d: "01-30", s: ["Vietnam", "Qing dynasty"], e: "The Tây Sơn emperor Quang Trung routed a Qing army at Ngọc Hồi and Đống Đa and retook Thăng Long, the city that is now Hanoi." },

  /* ---------- 1815 ---------- */
  { y: 1815, d: "04-10", s: ["Dutch East Indies"], e: "Mount Tambora erupted on Sumbawa in the Dutch East Indies, the largest volcanic eruption in recorded history." },
  { y: 1815, d: "02-26", s: ["France"], e: "Napoleon escaped from his exile on Elba and marched on Paris to begin the Hundred Days." },
  { y: 1815, d: "06-18", s: ["France", "Britain", "Prussia"], e: "Wellington and Blücher defeated Napoleon at Waterloo, south of Brussels." },
  { y: 1815, d: "06-09", s: ["Austria"], e: "The Congress of Vienna signed its Final Act in the Habsburg capital and redrew the map of Europe." },
  { y: 1815, d: "01-08", s: ["United States", "Britain"], e: "Andrew Jackson's men threw back a British assault at New Orleans, weeks after the peace had been signed in Ghent." },
  { y: 1815, d: "09-26", s: ["Austria", "Prussia", "Russia"], e: "Austria, Prussia and Russia bound themselves together in the Holy Alliance." },
  { y: 1815, d: "12-16", s: ["Portugal", "Brazil"], e: "Brazil was raised from a colony to a kingdom, in a United Kingdom of Portugal, Brazil and the Algarves ruled from Rio de Janeiro." },

  /* ---------- 1865 ---------- */
  { y: 1865, d: "04-09", s: ["United States"], e: "Robert E. Lee surrendered the Army of Northern Virginia to Ulysses S. Grant at Appomattox Court House." },
  { y: 1865, d: "04-14", s: ["United States"], e: "Abraham Lincoln was shot at Ford's Theatre in Washington and died the next morning." },
  { y: 1865, d: "08-12", s: ["Britain"], e: "Joseph Lister dressed a boy's compound fracture with carbolic acid in Glasgow, the first antiseptic surgery." },
  { y: 1865, d: "02-08", s: ["Austria"], e: "Gregor Mendel read his paper on plant hybridisation to the natural history society of Brno, in the Austrian Empire." },
  { y: 1865, d: "11-26", s: ["Britain"], e: "Lewis Carroll published Alice's Adventures in Wonderland." },
  { y: 1865, d: "05-01", s: ["Brazil", "Argentina", "Uruguay", "Paraguay"], e: "Brazil, Argentina and Uruguay signed the Treaty of the Triple Alliance against Paraguay, binding themselves to fight until its government fell." },
  { y: 1865, d: "07-14", s: ["Switzerland"], e: "Edward Whymper's party made the first ascent of the Matterhorn, and four of its seven men fell to their deaths on the way down." },

  /* ---------- 1914 ---------- */
  { y: 1914, d: "06-28", s: ["Austria-Hungary"], e: "Gavrilo Princip shot Archduke Franz Ferdinand, heir to the Austro-Hungarian throne, and his wife in Sarajevo." },
  { y: 1914, d: "07-28", s: ["Austria-Hungary", "Serbia"], e: "Austria-Hungary declared war on Serbia and the First World War began." },
  { y: 1914, d: "08-04", s: ["Germany", "Belgium", "Britain"], e: "German troops crossed into neutral Belgium and Britain declared war on Germany." },
  { y: 1914, d: "08-15", s: ["Panama"], e: "The Panama Canal opened to shipping with the passage of the cargo ship Ancon." },
  { y: 1914, d: "08-26", s: ["Germany", "Russia"], e: "A German army surrounded and destroyed the Russian Second Army at Tannenberg in East Prussia." },
  { y: 1914, d: "10-29", s: ["Ottoman Empire", "Russia"], e: "Ottoman warships under German command shelled Russian ports on the Black Sea, bringing the Ottoman Empire into the war." },
  { y: 1914, d: "04-21", s: ["United States", "Mexico"], e: "American sailors and marines landed at Veracruz and occupied the Mexican port for seven months." },

  /* ---------- 1945 ---------- */
  { y: 1945, d: "01-27", s: ["Soviet Union", "Poland"], e: "The Red Army reached Auschwitz in occupied Poland and freed the prisoners left behind there." },
  { y: 1945, d: "02-04", s: ["United States", "Britain", "Soviet Union"], e: "Roosevelt, Churchill and Stalin met at Yalta to settle the shape of postwar Europe." },
  { y: 1945, d: "05-07", s: ["Germany"], e: "Germany surrendered unconditionally at Reims and the war in Europe ended." },
  { y: 1945, d: "08-06", s: ["United States", "Japan"], e: "An American bomber dropped an atomic bomb on Hiroshima, the first ever used in war." },
  { y: 1945, d: "09-02", s: ["Japan", "United States"], e: "Japan signed the instrument of surrender aboard the USS Missouri in Tokyo Bay." },
  { y: 1945, d: "09-02", s: ["Vietnam"], e: "Ho Chi Minh read out a declaration of independence in Hanoi and proclaimed the Democratic Republic of Vietnam." },
  { y: 1945, d: "03-22", s: ["Egypt", "Iraq", "Transjordan", "Lebanon", "Saudi Arabia", "Syria"], e: "Egypt, Iraq, Transjordan, Lebanon, Saudi Arabia and Syria founded the Arab League at a meeting in Cairo." },

  /* ---------- 1947 ---------- */
  { y: 1947, d: "08-14", s: ["India", "Pakistan", "Britain"], e: "British India was partitioned and India and Pakistan became independent dominions, setting millions of refugees moving across the new border." },
  { y: 1947, d: "03-12", s: ["United States"], e: "Harry Truman told Congress that the United States would support free peoples resisting subjugation." },
  { y: 1947, s: ["Mandatory Palestine"], e: "Bedouin shepherds found the first of the Dead Sea Scrolls in a cave at Qumran." },
  { y: 1947, d: "10-14", s: ["United States"], e: "Chuck Yeager flew a Bell X-1 rocket plane past the speed of sound over the Mojave Desert." },
  { y: 1947, d: "12-30", s: ["Romania"], e: "King Michael of Romania was forced by the communist government to abdicate and leave the country." },
  { y: 1947, d: "06-25", s: ["Netherlands"], e: "The diary Anne Frank had kept in hiding in Amsterdam was published there by her father, the only one of the family to survive." },
  { y: 1947, d: "05-03", s: ["Japan"], e: "Japan's postwar constitution came into force, renouncing war and making the emperor a symbol of the state." },

  /* ---------- 1960 ---------- */
  { y: 1960, d: "10-01", s: ["Nigeria", "Britain"], e: "Nigeria, Africa's most populous country, became independent of Britain." },
  { y: 1960, d: "06-30", s: ["Congo", "Belgium"], e: "The Belgian Congo became independent and slid within weeks into mutiny, secession and civil war." },
  { y: 1960, d: "03-21", s: ["South Africa"], e: "South African police fired on a crowd protesting against the pass laws at Sharpeville and killed dozens of people." },
  { y: 1960, d: "05-16", s: ["United States"], e: "Theodore Maiman built the first working laser at Hughes Research Laboratories in California." },
  { y: 1960, d: "05-01", s: ["Soviet Union", "United States"], e: "A Soviet missile brought down an American U-2 spy plane and its pilot was captured alive." },
  { y: 1960, d: "09-14", s: ["Iraq", "Iran", "Kuwait", "Saudi Arabia", "Venezuela"], e: "Iraq, Iran, Kuwait, Saudi Arabia and Venezuela founded OPEC at a meeting in Baghdad." },
  { y: 1960, d: "05-22", s: ["Chile"], e: "The most powerful earthquake ever recorded struck southern Chile near Valdivia." },

  /* ---------- 1969 ---------- */
  { y: 1969, d: "07-20", s: ["United States"], e: "Neil Armstrong stepped onto the Moon while hundreds of millions watched." },
  { y: 1969, d: "08-15", s: ["United States"], e: "Half a million people gathered for a music festival on a dairy farm near Bethel, in New York state." },
  { y: 1969, d: "03-02", s: ["France", "Britain"], e: "Concorde, built jointly by France and Britain, made its first flight, from Toulouse." },
  { y: 1969, d: "09-01", s: ["Libya"], e: "A group of young army officers led by Muammar Gaddafi overthrew King Idris of Libya in a bloodless coup." },
  { y: 1969, d: "03-02", s: ["China", "Soviet Union"], e: "Chinese and Soviet troops clashed on Zhenbao Island in the Ussuri River, bringing the two communist powers close to war." },
  { y: 1969, d: "03-17", s: ["Israel"], e: "Golda Meir became prime minister of Israel, the first woman to lead its government." },
  { y: 1969, d: "06-28", s: ["United States"], e: "A police raid on the Stonewall Inn in New York set off days of protest." },

  /* ---------- 1989 ---------- */
  { y: 1989, d: "11-09", s: ["East Germany"], e: "East Germany opened its border crossings and crowds broke through the Berlin Wall." },
  { y: 1989, d: "06-04", s: ["China"], e: "The Chinese army cleared the protesters out of Tiananmen Square in Beijing, killing hundreds or more." },
  { y: 1989, d: "03-12", s: ["Switzerland"], e: "Tim Berners-Lee circulated a proposal at CERN, near Geneva, for what became the World Wide Web." },
  { y: 1989, d: "11-17", s: ["Czechoslovakia"], e: "Riot police beat students marching in Prague and the Velvet Revolution began." },
  { y: 1989, d: "03-24", s: ["United States"], e: "The tanker Exxon Valdez ran aground in Prince William Sound and spilled crude oil into Alaskan waters." },
  { y: 1989, d: "02-15", s: ["Soviet Union", "Afghanistan"], e: "The last Soviet troops left Afghanistan after nine years of war." },
  { y: 1989, d: "01-07", s: ["Japan"], e: "Emperor Hirohito died after more than sixty years on the throne and his son Akihito succeeded him." },
  { y: 1989, d: "12-25", s: ["Romania"], e: "Nicolae Ceaușescu and his wife Elena were tried by a military court and shot, days after the uprising against them began in Timișoara." },

  /* ---------- 1519 ---------- */
  { y: 1519, d: "11-08", s: ["Spain", "Aztec Empire"], e: "Hernán Cortés and his Spanish force entered Tenochtitlan, the island capital of the Aztecs, and were received by Moctezuma." },
  { y: 1519, d: "09-20", s: ["Spain", "Portugal"], e: "The Portuguese navigator Ferdinand Magellan sailed from Sanlúcar with five ships in the service of Spain, looking for a western route to the Spice Islands." },
  { y: 1519, d: "06-28", s: ["Holy Roman Empire", "Spain"], e: "The electors at Frankfurt chose Charles of Spain as Holy Roman Emperor over Francis I of France." },
  { y: 1519, d: "05-02", s: ["France"], e: "Leonardo da Vinci died at Amboise on the Loire, in the manor house the French king had given him." },
  { y: 1519, d: "01-01", s: ["Swiss Confederacy"], e: "Huldrych Zwingli began preaching at the Grossmünster in Zurich, the start of the Reformation in Switzerland." },
  { y: 1519, d: "07", s: ["Saxony"], e: "Martin Luther and Johann Eck debated the authority of the pope for days in the castle at Leipzig." },
  { y: 1519, d: "01", s: ["Kabul"], e: "Babur, the ruler of Kabul, stormed the fortress of Bajaur on the first of his expeditions towards India." },

  /* ---------- 1588 ---------- */
  { y: 1588, d: "08-08", s: ["Spain", "England"], e: "English fireships broke the formation of the Spanish Armada off Calais and the fleet was beaten at Gravelines and driven north around Scotland." },
  { y: 1588, d: "12-23", s: ["France"], e: "Henry III of France had the Duke of Guise, leader of the Catholic League, murdered by his guards in the château of Blois." },
  { y: 1588, d: "04-04", s: ["Denmark"], e: "The ten-year-old Christian IV became king of Denmark and Norway on the death of his father, beginning a reign of sixty years." },
  { y: 1588, d: "10-01", s: ["Persia"], e: "Abbas I took the throne of Safavid Persia, beginning the reign that made Isfahan his capital and the empire's high point." },
  { y: 1588, s: ["Japan"], e: "Toyotomi Hideyoshi ordered the sword hunt, disarming Japan's peasants and fixing the line between farmers and warriors." },
  { y: 1588, d: "01-24", s: ["Poland", "Austria"], e: "The Polish chancellor Jan Zamoyski defeated and captured Archduke Maximilian of Austria, a rival claimant to the Polish throne, at Byczyna." },

  /* ---------- 1648 ---------- */
  { y: 1648, d: "01-30", s: ["Spain", "Dutch Republic"], e: "In the Peace of Münster Spain recognised the independence of the Dutch Republic after eighty years of war." },
  { y: 1648, d: "10-24", s: ["Holy Roman Empire", "France", "Sweden"], e: "The Peace of Westphalia ended the Thirty Years' War in the Holy Roman Empire, with gains in territory for France and Sweden." },
  { y: 1648, d: "08-26", s: ["France"], e: "Barricades went up across Paris after the arrest of a popular judge of the Parlement, opening the revolt known as the Fronde." },
  { y: 1648, d: "05", s: ["Zaporozhian Cossacks", "Poland-Lithuania"], e: "Bohdan Khmelnytsky's Cossacks and their Crimean Tatar allies routed a Polish-Lithuanian army at Zhovti Vody, opening a great uprising in Ukraine." },
  { y: 1648, d: "08-08", s: ["Ottoman Empire"], e: "The Ottoman sultan Ibrahim was deposed by the janissaries and religious leaders and replaced by his six-year-old son Mehmed IV." },
  { y: 1648, d: "06", s: ["Russia"], e: "A riot against a new salt tax raged through Moscow for days, and the young Tsar Alexis gave up his hated chief minister Morozov to calm it." },
  { y: 1648, s: ["Mughal Empire"], e: "Shah Jahan moved his court into the newly completed Red Fort of Shahjahanabad, his walled capital at Delhi." },

  /* ---------- 1683 ---------- */
  { y: 1683, d: "09-12", s: ["Ottoman Empire", "Austria", "Poland"], e: "A relief army led by John III Sobieski of Poland broke the Ottoman siege of Vienna in a single day's battle on the slopes of the Kahlenberg." },
  { y: 1683, s: ["Qing dynasty", "Kingdom of Tungning"], e: "Zheng Keshuang, the last ruler of the Zheng family's kingdom on Taiwan, surrendered the island to the Qing after the loss of his fleet at Penghu." },
  { y: 1683, d: "09-06", s: ["France"], e: "Jean-Baptiste Colbert, who had run Louis XIV's finances, navy and manufactures for two decades, died in Paris." },
  { y: 1683, d: "10-06", s: ["Pennsylvania"], e: "Families from Krefeld in the Rhineland landed at Philadelphia and founded Germantown, the first German settlement in English America." },
  { y: 1683, d: "06", s: ["England"], e: "A Whig plot to murder Charles II and his brother James at the Rye House in Hertfordshire was exposed, and its alleged leaders were executed." },

  /* ---------- 1707 ---------- */
  { y: 1707, d: "05-01", s: ["England", "Scotland"], e: "The Acts of Union took effect and England and Scotland became one Kingdom of Great Britain with a single parliament at Westminster." },
  { y: 1707, d: "03-03", s: ["Mughal Empire"], e: "Aurangzeb, the last of the great Mughal emperors, died in the Deccan after almost fifty years on the throne." },
  { y: 1707, d: "12-16", s: ["Japan"], e: "Mount Fuji erupted for the last time to date, covering the plain around Edo in ash, weeks after a great earthquake had struck Japan." },
  { y: 1707, d: "05-23", s: ["Sweden"], e: "Carl Linnaeus, who would give the living world its two-part Latin names, was born in Småland in southern Sweden." },
  { y: 1707, d: "04-15", s: ["Swiss Confederacy"], e: "The mathematician Leonhard Euler was born in Basel, the son of a Protestant pastor." },
  { y: 1707, d: "04-25", s: ["Spain", "Portugal"], e: "A Bourbon army under the Duke of Berwick crushed an Anglo-Portuguese force at Almansa in the War of the Spanish Succession." },

  /* ---------- 1757 ---------- */
  { y: 1757, d: "06-23", s: ["Britain", "Bengal"], e: "Robert Clive's East India Company army defeated the Nawab of Bengal, Siraj ud-Daulah, at Plassey, beginning British rule in India." },
  { y: 1757, d: "12-05", s: ["Prussia", "Austria"], e: "Frederick the Great routed a much larger Austrian army at Leuthen in Silesia with an oblique attack on its flank." },
  { y: 1757, s: ["Qing dynasty"], e: "The Qianlong emperor confined Western trade to the single port of Canton, the beginning of the Canton system." },
  { y: 1757, d: "01-05", s: ["France"], e: "Robert-François Damiens stabbed Louis XV with a penknife at Versailles and was later executed with appalling cruelty." },
  { y: 1757, d: "01", s: ["Durrani Empire", "Mughal Empire"], e: "Ahmad Shah Durrani, the Afghan king, took Delhi and plundered the Mughal capital for weeks." },
  { y: 1757, d: "11-05", s: ["Prussia", "France", "Holy Roman Empire"], e: "Frederick the Great's Prussians routed a French and Imperial army in barely an hour and a half at Rossbach." },

  /* ---------- 1804 ---------- */
  { y: 1804, d: "12-02", s: ["France"], e: "Napoleon crowned himself emperor of the French in Notre-Dame in the presence of the pope." },
  { y: 1804, d: "01-01", s: ["Haiti"], e: "Jean-Jacques Dessalines proclaimed the independence of Haiti, the first state founded by a successful revolt of enslaved people." },
  { y: 1804, d: "05-14", s: ["United States"], e: "Meriwether Lewis and William Clark set out up the Missouri River to find a route across the continent to the Pacific." },
  { y: 1804, d: "07-11", s: ["United States"], e: "Vice-President Aaron Burr mortally wounded Alexander Hamilton in a duel at Weehawken, New Jersey." },
  { y: 1804, d: "02", s: ["Serbia", "Ottoman Empire"], e: "Serbs meeting at Orašac chose Karađorđe to lead a rising against the janissaries who ruled them in the sultan's name." },
  { y: 1804, d: "02-21", s: ["Britain"], e: "Richard Trevithick's steam locomotive hauled iron and passengers along the Penydarren tramway in Wales, the first railway journey by locomotive." },
  { y: 1804, d: "02-12", s: ["Prussia"], e: "The philosopher Immanuel Kant died in Königsberg, the Prussian city he had hardly ever left." },

  /* ---------- 1848 ---------- */
  { y: 1848, d: "02-24", s: ["France"], e: "Louis-Philippe abdicated after three days of fighting in Paris and France became a republic for the second time." },
  { y: 1848, d: "02-21", s: ["Britain"], e: "Karl Marx and Friedrich Engels published the Communist Manifesto as a pamphlet in London." },
  { y: 1848, d: "07-19", s: ["United States"], e: "The first women's rights convention in the United States met at Seneca Falls, New York, and called for women's right to vote." },
  { y: 1848, d: "03-13", s: ["Austria"], e: "Prince Metternich resigned and fled Vienna in disguise as revolution reached the Austrian capital." },
  { y: 1848, d: "05-18", s: ["German Confederation"], e: "An elected national parliament for the German states met in St Paul's Church in Frankfurt to write a constitution for a united Germany." },
  { y: 1848, d: "03-15", s: ["Hungary"], e: "Students and writers in Pest read out twelve demands and the poet Sándor Petőfi's National Song, starting the Hungarian revolution." },
  { y: 1848, d: "02-02", s: ["United States", "Mexico"], e: "The Treaty of Guadalupe Hidalgo ended the war between the United States and Mexico and gave the United States California and the Southwest." },
  { y: 1848, d: "01-24", s: ["United States"], e: "James Marshall found flakes of gold at John Sutter's sawmill in California, setting off the gold rush." },

  /* ---------- 1861 ---------- */
  { y: 1861, d: "03-03", s: ["Russia"], e: "Alexander II signed the manifesto emancipating the serfs of the Russian Empire, some twenty million people." },
  { y: 1861, d: "04-12", s: ["United States"], e: "Confederate batteries opened fire on Fort Sumter in Charleston Harbor and the American Civil War began." },
  { y: 1861, d: "03-17", s: ["Italy"], e: "A parliament in Turin proclaimed the Kingdom of Italy, with Victor Emmanuel II as its first king." },
  { y: 1861, d: "12-14", s: ["Britain"], e: "Prince Albert died at Windsor Castle, and Queen Victoria wore mourning for the rest of her life." },
  { y: 1861, d: "11", s: ["Qing dynasty"], e: "In the Xinyou coup the widowed consort Cixi and Prince Gong seized power from the regents of the boy emperor of China." },
  { y: 1861, d: "06-25", s: ["Ottoman Empire"], e: "Abdulaziz became Ottoman sultan on the death of his brother Abdulmejid." },

  /* ---------- 1868 ---------- */
  { y: 1868, d: "01-03", s: ["Japan"], e: "An imperial decree in Kyoto announced the restoration of direct rule by the emperor, ending more than two and a half centuries of the Tokugawa shogunate." },
  { y: 1868, d: "07-09", s: ["United States"], e: "The Fourteenth Amendment, guaranteeing citizenship and equal protection of the laws, was ratified in the United States." },
  { y: 1868, d: "09-30", s: ["Spain"], e: "Isabella II of Spain fled into exile in France after a revolt of generals and admirals known as the Glorious Revolution." },
  { y: 1868, d: "10-10", s: ["Cuba", "Spain"], e: "Carlos Manuel de Céspedes freed the enslaved workers on his sugar estate and called for Cuban independence from Spain, beginning the Ten Years' War." },
  { y: 1868, d: "12-03", s: ["Britain"], e: "William Gladstone became prime minister of Britain for the first time." },
  { y: 1868, d: "10-01", s: ["Siam"], e: "The fifteen-year-old Chulalongkorn became king of Siam, beginning a reign that would modernise the kingdom and keep it independent." },

  /* ---------- 1871 ---------- */
  { y: 1871, d: "01-18", s: ["Germany", "France"], e: "The German Empire was proclaimed in the Hall of Mirrors at Versailles, with William I of Prussia as emperor." },
  { y: 1871, d: "10-08", s: ["United States"], e: "The Great Chicago Fire burned for two days, destroying several square miles of the city and leaving a third of its people homeless." },
  { y: 1871, d: "11-10", s: [], e: "Henry Morton Stanley found the missing explorer David Livingstone at Ujiji, on the shore of Lake Tanganyika." },
  { y: 1871, s: ["Italy"], e: "The Italian government moved to Rome, taken from the pope the year before, and made it the capital of the kingdom." },
  { y: 1871, d: "08-29", s: ["Japan"], e: "The Meiji government abolished Japan's feudal domains and replaced them with prefectures run from Tokyo." },
  { y: 1871, d: "02-24", s: ["Britain"], e: "Charles Darwin published The Descent of Man in London, applying his theory of evolution to human beings." },

  /* ---------- 1898 ---------- */
  { y: 1898, d: "02-15", s: ["United States", "Spain", "Cuba"], e: "The American battleship Maine blew up in the harbour of Havana, in Spanish Cuba, and the United States went to war with Spain." },
  { y: 1898, d: "09-18", s: ["France", "Britain"], e: "A French expedition at Fashoda on the Upper Nile faced down a British force under Kitchener, until France backed down." },
  { y: 1898, d: "09-21", s: ["Qing dynasty"], e: "The empress dowager Cixi ended the Guangxu emperor's Hundred Days' Reform with a coup and confined him to an island palace in Beijing." },
  { y: 1898, d: "09-10", s: ["Austria-Hungary", "Switzerland"], e: "Empress Elisabeth of Austria was stabbed to death by an Italian anarchist on the lakeside at Geneva." },
  { y: 1898, d: "07-30", s: ["Germany"], e: "Otto von Bismarck, the first chancellor of the German Empire, died at Friedrichsruh." },
  { y: 1898, d: "12-26", s: ["France"], e: "Marie and Pierre Curie announced to the French Academy of Sciences the discovery of a new element, radium." },
  { y: 1898, d: "07-07", s: ["United States", "Hawaii"], e: "The United States annexed Hawaii, five years after American businessmen had overthrown its queen." },

  /* ---------- 1905 ---------- */
  { y: 1905, d: "01-22", s: ["Russia"], e: "Imperial troops fired on a peaceful march of workers to the Winter Palace in St Petersburg, the Bloody Sunday that set off a revolution." },
  { y: 1905, d: "05-27", s: ["Japan", "Russia"], e: "Admiral Tōgō's Japanese fleet destroyed the Russian Baltic Fleet at Tsushima, which had sailed halfway round the world to meet it." },
  { y: 1905, d: "06-30", s: ["Switzerland"], e: "Albert Einstein, a clerk at the patent office in Bern, sent off his paper on the electrodynamics of moving bodies, the special theory of relativity." },
  { y: 1905, d: "06-07", s: ["Norway", "Sweden"], e: "The Norwegian parliament dissolved the union with Sweden, and Norway became a fully independent kingdom." },
  { y: 1905, d: "10-16", s: ["British India"], e: "The British partition of Bengal took effect over mass protest, and the boycott of British goods it provoked spread across India." },
  { y: 1905, d: "09-02", s: ["Qing dynasty"], e: "The Qing court abolished the imperial civil service examinations, which had chosen China's officials for some thirteen centuries." },
  { y: 1905, d: "03-31", s: ["Germany", "Morocco"], e: "Kaiser Wilhelm II landed at Tangier and declared his support for the sultan of Morocco, challenging French ambitions there." },
  { y: 1905, d: "12-09", s: ["France"], e: "France passed the law separating the churches and the state, the foundation of French secularism." },

  /* ---------- 1912 ---------- */
  { y: 1912, d: "04-15", s: ["Britain"], e: "The British liner Titanic struck an iceberg on her maiden voyage and sank in the North Atlantic with the loss of some fifteen hundred lives." },
  { y: 1912, d: "01-01", s: ["China"], e: "Sun Yat-sen was sworn in at Nanjing as provisional president of the new Republic of China." },
  { y: 1912, d: "07-30", s: ["Japan"], e: "Emperor Meiji died in Tokyo, ending a reign in which Japan had turned itself into a modern industrial power." },
  { y: 1912, d: "02-14", s: ["United States"], e: "Arizona joined the Union, weeks after New Mexico, completing the forty-eight contiguous states." },
  { y: 1912, d: "01-06", s: ["Germany"], e: "Alfred Wegener first presented his theory of continental drift to the Geological Association in Frankfurt." },
  { y: 1912, d: "11-28", s: ["Albania", "Ottoman Empire"], e: "Ismail Qemali raised the flag at Vlorë and declared Albania independent of the Ottoman Empire." },
  { y: 1912, d: "10-08", s: ["Montenegro", "Ottoman Empire"], e: "Montenegro declared war on the Ottoman Empire and the First Balkan War began." },

  /* ---------- 1917 ---------- */
  { y: 1917, d: "03-15", s: ["Russia"], e: "Nicholas II abdicated after strikes and mutinies in Petrograd, ending three centuries of Romanov rule." },
  { y: 1917, d: "04-06", s: ["United States", "Germany"], e: "The United States declared war on Germany after a renewed U-boat campaign and the intercepted Zimmermann telegram." },
  { y: 1917, d: "11-02", s: ["Britain"], e: "The British foreign secretary Arthur Balfour declared his government's support for a national home for the Jewish people in Palestine." },
  { y: 1917, d: "12-06", s: ["Finland"], e: "The parliament of Finland declared the country's independence from Russia's collapsing empire." },
  { y: 1917, d: "02-05", s: ["Mexico"], e: "Mexico adopted the constitution that came out of its revolution, with land reform and workers' rights written into it." },
  { y: 1917, d: "05-13", s: ["Portugal"], e: "Three shepherd children at Fátima in Portugal said that the Virgin Mary had appeared to them, the first of six reported visions." },
  { y: 1917, d: "12-06", s: ["Canada"], e: "A munitions ship exploded in the harbour of Halifax, Nova Scotia, killing some two thousand people in the largest man-made blast before the atomic bomb." },

  /* ---------- 1929 ---------- */
  { y: 1929, d: "10-29", s: ["United States"], e: "Prices on the New York Stock Exchange collapsed on Black Tuesday, the worst day of the Wall Street Crash." },
  { y: 1929, d: "02-11", s: ["Italy", "Holy See"], e: "Mussolini and the papacy signed the Lateran Treaty, creating the Vatican City as a sovereign state." },
  { y: 1929, d: "01-06", s: ["Yugoslavia"], e: "King Alexander suspended the constitution and dissolved parliament in the Kingdom of the Serbs, Croats and Slovenes, soon renamed Yugoslavia." },
  { y: 1929, d: "02", s: ["Soviet Union"], e: "Leon Trotsky was expelled from the Soviet Union and shipped to exile in Turkey, leaving Stalin unchallenged." },
  { y: 1929, d: "12-31", s: ["British India"], e: "At Lahore the Indian National Congress raised the flag of independence and committed itself to complete self-rule." },
  { y: 1929, d: "05-16", s: ["United States"], e: "The first Academy Awards were handed out at a private dinner at a Hollywood hotel." },

  /* ---------- 1936 ---------- */
  { y: 1936, d: "07-17", s: ["Spain"], e: "Army officers rose against the Spanish Republic and the Spanish Civil War began." },
  { y: 1936, d: "03-07", s: ["Germany"], e: "German troops marched into the demilitarised Rhineland in defiance of the Treaty of Versailles." },
  { y: 1936, d: "12-11", s: ["Britain"], e: "Edward VIII abdicated the British throne to marry the American divorcée Wallis Simpson." },
  { y: 1936, d: "05-05", s: ["Italy", "Ethiopia"], e: "Italian troops entered Addis Ababa and Mussolini proclaimed the conquest of Ethiopia." },
  { y: 1936, d: "12-12", s: ["China"], e: "Chiang Kai-shek was seized at Xi'an by his own generals and held until he agreed to join the communists against Japan." },
  { y: 1936, d: "08-19", s: ["Soviet Union"], e: "Zinoviev, Kamenev and fourteen other old Bolsheviks went on trial in Moscow, the first of Stalin's great show trials." },
  { y: 1936, d: "08", s: ["Germany", "United States"], e: "The American sprinter Jesse Owens won four gold medals at the Olympic Games in Berlin." },

  /* ---------- 1949 ---------- */
  { y: 1949, d: "04-04", s: ["United States", "Canada", "Britain", "France", "Netherlands", "Belgium", "Luxembourg", "Norway", "Denmark", "Iceland", "Italy", "Portugal"], e: "Twelve countries of North America and Western Europe signed the North Atlantic Treaty in Washington and founded NATO." },
  { y: 1949, d: "10-01", s: ["China"], e: "Mao Zedong proclaimed the People's Republic of China from the Gate of Heavenly Peace in Beijing." },
  { y: 1949, d: "08-29", s: ["Soviet Union"], e: "The Soviet Union exploded its first atomic bomb at a test site in Kazakhstan, ending the American monopoly." },
  { y: 1949, d: "05-23", s: ["West Germany"], e: "The Basic Law was proclaimed in Bonn and the Federal Republic of Germany was founded in the western zones of occupation." },
  { y: 1949, d: "12-27", s: ["Indonesia", "Netherlands"], e: "The Netherlands transferred sovereignty over the Dutch East Indies to the United States of Indonesia after four years of war." },
  { y: 1949, d: "06-08", s: ["Britain"], e: "George Orwell published Nineteen Eighty-Four in London." },
  { y: 1949, d: "07", s: ["South Africa"], e: "South Africa's new National Party government banned marriage between white people and people of other races, among the first laws of apartheid." },

  /* ---------- 1956 ---------- */
  { y: 1956, d: "07-26", s: ["Egypt"], e: "Gamal Abdel Nasser announced in Alexandria that Egypt was nationalising the Suez Canal Company." },
  { y: 1956, d: "10-29", s: ["Israel", "Egypt", "Britain", "France"], e: "Israel invaded the Sinai, and Britain and France followed with landings at the Suez Canal, until American pressure forced them out." },
  { y: 1956, d: "10-23", s: ["Hungary", "Soviet Union"], e: "A student demonstration in Budapest grew into a national uprising against Soviet rule, crushed by Soviet tanks within weeks." },
  { y: 1956, d: "02-25", s: ["Soviet Union"], e: "Nikita Khrushchev denounced Stalin's crimes in a secret speech to the Communist Party congress in Moscow." },
  { y: 1956, d: "03-02", s: ["Morocco", "France"], e: "France recognised the independence of Morocco." },
  { y: 1956, d: "01-01", s: ["Sudan"], e: "Sudan became independent of the joint British and Egyptian rule it had lived under for more than half a century." },
  { y: 1956, d: "12-20", s: ["United States"], e: "The Montgomery bus boycott ended after more than a year when the city's buses were desegregated by order of the Supreme Court." },
  { y: 1956, d: "03-23", s: ["Pakistan"], e: "Pakistan adopted its first constitution and became an Islamic republic." },

  /* ---------- 1962 ---------- */
  { y: 1962, d: "10-22", s: ["United States", "Soviet Union", "Cuba"], e: "John F. Kennedy told Americans that Soviet nuclear missiles had been found in Cuba and announced a naval quarantine of the island." },
  { y: 1962, d: "07-05", s: ["Algeria", "France"], e: "Algeria became independent of France after eight years of war." },
  { y: 1962, d: "10-20", s: ["China", "India"], e: "Chinese troops attacked across the disputed Himalayan border with India and the Sino-Indian War began." },
  { y: 1962, d: "08-06", s: ["Jamaica"], e: "Jamaica became independent, the first of Britain's Caribbean colonies to do so." },
  { y: 1962, d: "10-11", s: ["Holy See"], e: "Pope John XXIII opened the Second Vatican Council in St Peter's Basilica." },
  { y: 1962, d: "08-05", s: ["South Africa"], e: "Nelson Mandela was arrested at a roadblock near Howick in Natal, after more than a year in hiding." },
  { y: 1962, d: "10-09", s: ["Uganda"], e: "Uganda became independent of Britain." },

  /* ---------- 1979 ---------- */
  { y: 1979, d: "01-16", s: ["Iran"], e: "The shah left Iran for the last time, and within weeks Ayatollah Khomeini returned from exile to lead the revolution." },
  { y: 1979, d: "05-04", s: ["Britain"], e: "Margaret Thatcher became Britain's first woman prime minister." },
  { y: 1979, d: "12-24", s: ["Soviet Union", "Afghanistan"], e: "Soviet troops began to pour into Afghanistan, opening a war that would last nine years." },
  { y: 1979, d: "03-26", s: ["Egypt", "Israel", "United States"], e: "Anwar Sadat and Menachem Begin signed a peace treaty between Egypt and Israel on the White House lawn." },
  { y: 1979, d: "01-07", s: ["Vietnam", "Cambodia"], e: "Vietnamese troops took Phnom Penh and drove the Khmer Rouge from power in Cambodia." },
  { y: 1979, d: "07-19", s: ["Nicaragua"], e: "Sandinista guerrillas entered Managua, two days after the dictator Anastasio Somoza had fled Nicaragua." },
  { y: 1979, d: "06-02", s: ["Poland", "Holy See"], e: "John Paul II returned to his native Poland as pope and said mass for vast crowds in Warsaw's Victory Square." },
  { y: 1979, d: "07-16", s: ["Iraq"], e: "Saddam Hussein became president of Iraq and purged the ruling party within days." },
  { y: 1979, d: "03-28", s: ["United States"], e: "A reactor at the Three Mile Island nuclear plant in Pennsylvania partly melted down." },

  /* ---------- 1991 ---------- */
  { y: 1991, d: "12-26", s: ["Soviet Union"], e: "The Soviet Union was formally dissolved, the day after Mikhail Gorbachev resigned as its president." },
  { y: 1991, d: "01-17", s: ["Iraq", "Kuwait", "United States"], e: "An American-led coalition began bombing Iraq to drive its army out of occupied Kuwait." },
  { y: 1991, d: "06-25", s: ["Slovenia", "Croatia", "Yugoslavia"], e: "Slovenia and Croatia declared their independence from Yugoslavia and the Yugoslav Wars began." },
  { y: 1991, d: "06-17", s: ["South Africa"], e: "South Africa's parliament repealed the Population Registration Act, the law that had sorted every citizen by race." },
  { y: 1991, d: "06-15", s: ["Philippines"], e: "Mount Pinatubo in the Philippines erupted in the second-largest volcanic eruption of the century." },
  { y: 1991, d: "07-24", s: ["India"], e: "India's finance minister Manmohan Singh presented a budget that opened the economy, ending decades of licences and controls." },
  { y: 1991, d: "08-06", s: ["Switzerland"], e: "Tim Berners-Lee put the first website on the open internet from CERN, near Geneva." },
  /* ---------- kept from the first pool: entries that share a state with another in their year ---------- */
  { y: 1066, d: "09-27", s: ["Normandy"], e: "A Norman fleet sailed from the mouth of the Somme to begin the conquest of England." },
  { y: 1215, d: "05-17", s: ["England"], e: "Rebel barons entered London and took the city, and Robert Fitzwalter led them as Marshal of the Army of God." },
  { y: 1453, d: "10-19", s: ["France", "England"], e: "Bordeaux fell to the French and England lost almost everything it still held in France." },
  { y: 1492, d: "08-03", s: ["Spain"], e: "Christopher Columbus sailed west from Palos with three ships to look for a route to Asia." },
  { y: 1517, s: ["Ottoman Empire"], e: "The Ottoman Empire annexed Egypt, the Levant and the Hejaz, taking custody of Mecca and Medina." },
  { y: 1776, d: "02-17", s: ["Britain"], e: "Edward Gibbon published the first volume of The History of the Decline and Fall of the Roman Empire." },
  { y: 1789, d: "05-05", s: ["France"], e: "The Estates-General of France met at Versailles for the first time in 175 years." },
  { y: 1789, d: "08-28", s: ["Britain"], e: "William Herschel discovered Enceladus, a moon of Saturn, from his garden observatory at Slough." },
  { y: 1815, d: "06-22", s: ["France"], e: "Napoleon abdicated for the second time, four days after his last battle." },
  { y: 1865, d: "12-06", s: ["United States"], e: "The Thirteenth Amendment was ratified and slavery was abolished throughout the United States." },
  { y: 1865, d: "06-19", s: ["United States"], e: "Union troops proclaimed emancipation at Galveston, on the day now kept as Juneteenth." },
  { y: 1914, d: "09-06", s: ["France", "Britain", "Germany"], e: "A French and British stand on the Marne halted the German advance on Paris." },
  { y: 1914, d: "12-25", s: ["Germany", "Britain"], e: "German and British soldiers left their trenches to meet in no man's land on Christmas Day." },
  { y: 1945, d: "08-09", s: ["United States", "Japan"], e: "A second atomic bomb was dropped on Nagasaki three days after the first." },
  { y: 1945, d: "06-26", s: ["United States"], e: "Fifty nations signed the Charter of the United Nations at San Francisco." },
  { y: 1947, d: "06-05", s: ["United States"], e: "George Marshall proposed American aid for European recovery in a speech at Harvard." },
  { y: 1947, d: "12-16", s: ["United States"], e: "Bell Labs demonstrated the first working transistor." },
  { y: 1947, d: "04-15", s: ["United States"], e: "Jackie Robinson took the field for the Brooklyn Dodgers and broke baseball's colour bar." },
  { y: 1969, d: "10-29", s: ["United States"], e: "The first message was sent between two computers over the ARPANET." },
  { y: 1969, d: "02-09", s: ["United States"], e: "The Boeing 747 flew for the first time." },
];
